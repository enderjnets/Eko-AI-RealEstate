"""One tick of «comment HOME → one Instagram Private Reply».

The client in `instagram_api` is exempt from the content-gate sweep on the
grounds that the caller decides who gets a DM. This is that caller, so every
rule that protects the person on the other end lives here:

* Never twice. One row per comment (`uq_ig_reply_org_comment`), one `sent`
  row per person and post (`uq_ig_one_dm_per_person_post`), a re-check right
  before each send, and a commit after each send so a crash cannot repeat one.
  Only a send that provably never left (rate limit, no connection) is retried;
  every other failure is `failed`, and an ambiguous one (`outcome_unknown`)
  counts as a DM for that person and post from then on. A row is marked
  `sending` and committed before the call, so a crash mid-send is found on the
  next tick and closed as `outcome_unknown` rather than sent again.
* Never to someone who did not ask. Only posts whose caption carries the CTA,
  only comments that say HOME, never our own account.
* Never a backlog. `since_at` is written once, when the state row is created.
  The reply window counts from the comment, not the post, so an old CTA post
  keeps its promise: a comment older than the window is recorded as expired,
  and a pending row that ages out expires instead of going late.
"""
from __future__ import annotations

import hashlib
import logging
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta

from sqlalchemy import func, select, update
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.models import (
    AgentSettings,
    ContentPublication,
    InstagramCommentReply,
    InstagramDmState,
    PublicationPlatform,
    ReplyStatus,
)
from app.services.content_studio import caption_carries_brokerage, not_our_rail
from app.services.fair_housing import find_violations
from app.services.instagram_api import (
    Comment,
    CommentGone,
    GraphError,
    InstagramApi,
    Media,
    MessagingDisabled,
    NotSent,
    RateLimited,
    TokenDead,
)
from app.services.instagram_rules import (
    build_link,
    caption_has_cta,
    comment_asks_for_home,
    render_dm,
    short_link,
)
from app.services.ops_alert import send_operator_alert
from app.services.tenant_context import get_org_id

log = logging.getLogger(__name__)

MAX_ATTEMPTS = 3
FAILURE_STREAK = 3
SEND_PAUSE = timedelta(minutes=30)
READ_FAILURE_ALERT_AT = 15
COMMENT_REREAD_EVERY = timedelta(minutes=10)
_ID_MAX = 64
_MESSAGE_ID_MAX = 128
_REASON_MAX = 32
_ERROR_MAX = 1000
_CONFIG_ALERT_EVERY = timedelta(hours=24)

SENDING = "sending"
OUTCOME_UNKNOWN = "outcome_unknown"

_Row = InstagramCommentReply

#: (org_id, media_id) -> (comments_count, when its comments were last read). Per
#: process and harmless to lose: the worst case is one extra read.
_comment_reads: dict[tuple[int, str], tuple[int, datetime]] = {}


@dataclass
class TickResult:
    seen: int = 0
    sent: int = 0
    skipped: int = 0
    failed: int = 0
    pending: int = 0
    stopped: str | None = None


@dataclass
class _State:
    org_id: int
    since_at: datetime
    token_dead_at: datetime | None
    token_fingerprint: str | None
    first_dm_alerted_at: datetime | None
    cap_alerted_at: datetime | None
    failures_alerted_at: datetime | None
    config_alert_key: str | None
    config_alerted_at: datetime | None
    sends_paused_until: datetime | None
    read_failures: int


def _gives_a_dm():
    """A row that means this person already got, or may have got, a DM."""
    return (_Row.status == ReplyStatus.SENT) | (
        (_Row.status == ReplyStatus.FAILED) & (_Row.reason == OUTCOME_UNKNOWN)
    )


def fingerprint(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()[:12]


async def poll_and_reply(
    db: AsyncSession,
    *,
    api: InstagramApi | None = None,
    now: datetime | None = None,
) -> TickResult:
    now = now or datetime.now(UTC)
    if now.tzinfo is None:
        raise ValueError("poll_and_reply needs a timezone-aware `now`")
    s = get_settings()

    if not s.IG_COMMENT_DM_ENABLED:
        return TickResult(stopped="disabled")
    if await not_our_rail():
        return TickResult(stopped="not_our_rail")
    if not s.IG_ACCESS_TOKEN or not s.IG_USER_ID:
        return TickResult(stopped="disabled")
    org_id = get_org_id()
    if org_id is None:
        return TickResult(stopped="not_our_rail")

    state = await _load_state(db, org_id, now)
    result = TickResult()
    result.failed += await _close_crashed_sends(db, org_id)

    token_fp = fingerprint(s.IG_ACCESS_TOKEN)
    if state.token_dead_at is not None:
        if state.token_fingerprint == token_fp:
            result.stopped = "token_dead"
            result.pending = await _count_pending(db, org_id)
            return result
        await _set_state(db, state, token_dead_at=None, token_fingerprint=token_fp)
        await db.commit()
        log.info("instagram comment DM: token replaced, resuming org=%s", org_id)

    blocked = await _template_blocked(db, state, now)
    if blocked:
        result.stopped = blocked
        result.pending = await _count_pending(db, org_id)
        return result

    owns_api = api is None
    if api is None:
        api = InstagramApi(s.IG_ACCESS_TOKEN, s.IG_USER_ID, s.IG_GRAPH_VERSION)
    try:
        await _run(db, api, state, now, result)
    finally:
        if owns_api:
            await api.aclose()

    result.pending = await _count_pending(db, org_id)
    log.debug(
        "instagram comment DM tick org=%s seen=%d sent=%d skipped=%d failed=%d "
        "pending=%d stopped=%s",
        org_id, result.seen, result.sent, result.skipped, result.failed,
        result.pending, result.stopped,
    )
    return result


async def _run(
    db: AsyncSession, api: InstagramApi, state: _State, now: datetime, result: TickResult
) -> None:
    s = get_settings()
    window_start = now - timedelta(days=s.IG_REPLY_WINDOW_DAYS)

    permalinks: dict[str, str] = {}
    read_error: GraphError | None = None
    try:
        media = await api.recent_media(s.IG_MEDIA_LOOKBACK)
    except TokenDead:
        await _token_died(db, state, now)
        result.stopped = "token_dead"
        return
    except RateLimited as exc:
        result.stopped = "rate_limited"
        read_error = exc
        media = []
    except GraphError as exc:
        # An API that just failed a read would fail the sends too, and each of
        # those costs a pending row an attempt or, on a timeout, its only one.
        log.warning("instagram comment DM: reading media failed code=%s", exc.code)
        result.stopped = "read_failed"
        read_error = exc
        media = []

    for m in media:
        permalinks[m.id] = m.permalink
    for m in media:
        if result.stopped:
            break
        if not caption_has_cta(m.caption, s.IG_CTA_PHRASE):
            continue
        cache_key = (state.org_id, m.id)
        cached = _comment_reads.get(cache_key)
        if (
            cached is not None
            and cached[0] == m.comments_count
            and now - cached[1] < COMMENT_REREAD_EVERY
        ):
            continue
        try:
            comments = await api.comments(m.id)
        except TokenDead:
            await _token_died(db, state, now)
            result.stopped = "token_dead"
            return
        except RateLimited as exc:
            result.stopped = "rate_limited"
            read_error = exc
            break
        except GraphError as exc:
            log.warning(
                "instagram comment DM: reading comments of media=%s failed code=%s",
                m.id, exc.code,
            )
            read_error = exc
            continue
        result.seen += len(comments)
        await _record(db, state, m, comments, window_start, result)
        await db.commit()
        _comment_reads[cache_key] = (m.comments_count, now)

    await _count_read_failures(db, state, now, read_error)

    expired = await db.execute(
        update(_Row)
        .where(
            _Row.org_id == state.org_id,
            _Row.status == ReplyStatus.PENDING,
            _Row.commented_at < window_start,
        )
        .values(status=ReplyStatus.SKIPPED, reason="expired")
        .execution_options(synchronize_session=False)
    )
    result.skipped += expired.rowcount or 0
    await db.commit()

    if result.stopped is None:
        if state.sends_paused_until is not None and now < state.sends_paused_until:
            result.stopped = "paused"
        else:
            await _deliver_pending(db, api, state, now, permalinks, result)

    if state.first_dm_alerted_at is None and await _any_sent(db, state.org_id):
        if await send_operator_alert(
            "Instagram: primer DM automático enviado",
            "El primer DM de «comenta HOME» ya salió. Revisa la tabla "
            "instagram_comment_replies y el DM en la bandeja de @denverhomestory.",
        ):
            await _set_state(db, state, first_dm_alerted_at=now)
            await db.commit()


async def _record(
    db: AsyncSession,
    state: _State,
    media: Media,
    comments: list[Comment],
    window_start: datetime,
    result: TickResult,
) -> None:
    s = get_settings()
    org_id = state.org_id
    media_id = media.id
    owner = (media.username or "").casefold()
    seen = set(
        (
            await db.execute(
                select(_Row.comment_id).where(_Row.org_id == org_id, _Row.media_id == media_id)
            )
        ).scalars()
    )
    taken = set(
        (
            await db.execute(
                select(_Row.ig_user_id).where(
                    _Row.org_id == org_id,
                    _Row.media_id == media_id,
                    (_Row.status == ReplyStatus.PENDING) | _gives_a_dm(),
                )
            )
        ).scalars()
    )

    for c in sorted(comments, key=lambda c: (c.timestamp, c.id)):
        if c.id in seen:
            continue
        if max(len(c.id), len(c.user_id), len(media_id)) > _ID_MAX:
            log.warning("instagram comment DM: id longer than %d, ignored: %s", _ID_MAX, c.id[:80])
            continue

        status, reason = ReplyStatus.PENDING, None
        if c.user_id == s.IG_USER_ID or (owner and (c.username or "").casefold() == owner):
            status, reason = ReplyStatus.SKIPPED, "own_account"
        elif c.timestamp < state.since_at:
            status, reason = ReplyStatus.SKIPPED, "before_since"
        elif not comment_asks_for_home(c.text):
            status, reason = ReplyStatus.SKIPPED, "not_home"
        elif c.timestamp < window_start:
            status, reason = ReplyStatus.SKIPPED, "expired"
        elif c.user_id in taken:
            status, reason = ReplyStatus.SKIPPED, "duplicate"

        inserted = (
            await db.execute(
                pg_insert(_Row)
                .values(
                    org_id=org_id,
                    comment_id=c.id,
                    media_id=media_id,
                    ig_user_id=c.user_id,
                    username=c.username,
                    text=c.text,
                    commented_at=c.timestamp,
                    matched=status is ReplyStatus.PENDING,
                    status=status,
                    reason=reason,
                    attempts=0,
                )
                .on_conflict_do_nothing(constraint="uq_ig_reply_org_comment")
                .returning(_Row.id)
            )
        ).scalar_one_or_none()
        seen.add(c.id)
        if inserted is None:
            continue
        if status is ReplyStatus.PENDING:
            taken.add(c.user_id)
        else:
            result.skipped += 1
            log.info("instagram comment DM: comment=%s skipped reason=%s", c.id, reason)


async def _deliver_pending(
    db: AsyncSession,
    api: InstagramApi,
    state: _State,
    now: datetime,
    permalinks: dict[str, str],
    result: TickResult,
) -> None:
    s = get_settings()
    org_id = state.org_id
    rows = (
        await db.execute(
            select(_Row.id, _Row.comment_id, _Row.media_id, _Row.ig_user_id, _Row.attempts)
            .where(_Row.org_id == org_id, _Row.status == ReplyStatus.PENDING)
            .order_by(_Row.commented_at, _Row.id)
        )
    ).all()
    if not rows:
        return
    pieces = await _pieces_by_permalink(
        db, {permalinks[r.media_id] for r in rows if r.media_id in permalinks}
    )

    streak = 0
    for row in rows:
        attempts_last_hour = await _deliveries_since(db, org_id, now - timedelta(hours=1))
        if attempts_last_hour >= s.IG_COMMENT_DM_MAX_PER_HOUR:
            result.stopped = "cap"
            await _cap_alert(db, state, now, s.IG_COMMENT_DM_MAX_PER_HOUR)
            return

        if await _person_already_has_dm(db, org_id, row.media_id, row.ig_user_id):
            await _update_row(db, row.id, status=ReplyStatus.SKIPPED, reason="duplicate")
            await db.commit()
            result.skipped += 1
            log.info("instagram comment DM: comment=%s skipped reason=duplicate", row.comment_id)
            continue

        piece_id = pieces.get(permalinks.get(row.media_id, ""))
        utm = f"piece-{piece_id}" if piece_id is not None else f"ig-{row.media_id}"
        body = render_dm(s.IG_COMMENT_DM_TEXT, short_link(s.IG_COMMENT_DM_SHORT_URL, utm))

        claimed = (
            await db.execute(
                update(_Row)
                .where(
                    _Row.id == row.id,
                    _Row.status == ReplyStatus.PENDING,
                    _Row.reason.is_(None),
                )
                .values(reason=SENDING, last_attempt_at=now)
                .returning(_Row.id)
                .execution_options(synchronize_session=False)
            )
        ).scalar_one_or_none()
        await db.commit()
        if claimed is None:
            log.info("instagram comment DM: comment=%s claimed elsewhere, skipped", row.comment_id)
            continue
        try:
            message_id = await api.send_private_reply(row.comment_id, body)
        except RateLimited:
            await _update_row(db, row.id, reason=None)
            await db.commit()
            log.warning("instagram comment DM: rate limited, sends stop for this tick")
            result.stopped = "rate_limited"
            return
        except NotSent as exc:
            # The network is down for every row alike: record this attempt and
            # stop, rather than spend one attempt on each pending row.
            attempts = row.attempts + 1
            if attempts >= MAX_ATTEMPTS:
                await _fail(db, row.id, attempts, str(exc), reason=None)
                result.failed += 1
            else:
                await _update_row(
                    db, row.id, reason=None, attempts=attempts, error=str(exc)[:_ERROR_MAX]
                )
                await db.commit()
            log.warning("instagram comment DM: no connection, sends stop for this tick")
            result.stopped = "network"
            return
        except MessagingDisabled:
            await _update_row(db, row.id, reason=None)
            await db.commit()
            result.stopped = "messaging_disabled"
            await _config_alert(
                db,
                state,
                now,
                "messaging_disabled",
                "Instagram: mensajes directos desactivados para la app",
                "Instagram rechaza los DM automáticos: la cuenta no permite que "
                "herramientas conectadas envíen mensajes. En la app de Instagram, "
                "Configuración > Mensajes y respuestas a historias > Controles de "
                "mensajes > Herramientas conectadas, activa «Permitir acceso a los "
                "mensajes». Los comentarios quedan pendientes y salen solos al "
                "arreglarlo, mientras sigan dentro de los 7 días.",
            )
            return
        except TokenDead:
            await _update_row(db, row.id, reason=None)
            await db.commit()
            await _token_died(db, state, now)
            result.stopped = "token_dead"
            return
        except CommentGone as exc:
            await _fail(db, row.id, row.attempts + 1, str(exc), reason=None)
            result.failed += 1
            streak += 1
        except GraphError as exc:
            # SendOutcomeUnknown, a 5xx, Graph codes 1/2 and anything else: none
            # of them proves the DM did not reach the person.
            await _fail(db, row.id, row.attempts + 1, str(exc), reason=OUTCOME_UNKNOWN)
            result.failed += 1
            streak += 1
        except Exception as exc:  # noqa: BLE001
            log.exception("instagram comment DM: unexpected error sending comment=%s",
                          row.comment_id)
            await _fail(
                db, row.id, row.attempts + 1, f"unexpected: {exc!r}", reason=OUTCOME_UNKNOWN
            )
            result.failed += 1
            streak += 1
        else:
            streak = 0
            if await _mark_sent(db, row.id, row.comment_id, message_id, now):
                result.sent += 1
                log.info("instagram comment DM: comment=%s sent", row.comment_id)
            else:
                result.skipped += 1

        if streak >= FAILURE_STREAK:
            # Whatever is failing every row (a Meta outage, a template Graph
            # rejects) would fail the rest too, and an ambiguous failure may
            # still have delivered: stop instead of walking the whole queue.
            result.stopped = "failure_streak"
            await _set_state(db, state, sends_paused_until=now + SEND_PAUSE)
            await db.commit()
            log.warning(
                "instagram comment DM: %d failed sends in a row, sends paused until %s",
                streak, state.sends_paused_until.isoformat(),
            )
            await _failures_alert(
                db,
                state,
                now,
                "Instagram: varios fallos seguidos al enviar DMs",
                f"{streak} DMs seguidos acabaron en `failed` en el mismo tic y los envíos "
                f"se pausan {int(SEND_PAUSE.total_seconds() // 60)} minutos; los comentarios "
                "siguen registrándose como pendientes. Mira la columna `error` de "
                "instagram_comment_replies.",
            )
            return


async def _mark_sent(
    db: AsyncSession, row_id: int, comment_id: str, message_id: str, now: datetime
) -> bool:
    message_id = (message_id or "")[:_MESSAGE_ID_MAX]
    try:
        await _update_row(
            db,
            row_id,
            status=ReplyStatus.SENT,
            reason=None,
            message_id=message_id,
            sent_at=now,
            error=None,
        )
        await db.commit()
        return True
    except IntegrityError:
        await db.rollback()
        log.warning(
            "instagram comment DM: comment=%s sent, but a sent row for the same person "
            "and post already exists; recorded as duplicate",
            comment_id,
        )
        await _update_row(
            db,
            row_id,
            status=ReplyStatus.SKIPPED,
            reason="duplicate",
            message_id=message_id,
            error="DM accepted by Instagram after another row had already sent one",
        )
        await db.commit()
        return False


async def _fail(
    db: AsyncSession, row_id: int, attempts: int, error: str, *, reason: str | None
) -> None:
    await _update_row(
        db,
        row_id,
        status=ReplyStatus.FAILED,
        reason=reason,
        attempts=attempts,
        error=error[:_ERROR_MAX],
    )
    await db.commit()


async def _close_crashed_sends(db: AsyncSession, org_id: int) -> int:
    closed = await db.execute(
        update(_Row)
        .where(
            _Row.org_id == org_id,
            _Row.status == ReplyStatus.PENDING,
            _Row.reason == SENDING,
        )
        .values(
            status=ReplyStatus.FAILED,
            reason=OUTCOME_UNKNOWN,
            error="the tick stopped mid-send; the DM may have gone out",
        )
        .execution_options(synchronize_session=False)
    )
    await db.commit()
    count = closed.rowcount or 0
    if count:
        log.warning("instagram comment DM: %d crashed send(s) closed as outcome_unknown", count)
    return count


async def _update_row(db: AsyncSession, row_id: int, **values) -> None:
    if values.get("reason") is not None:
        values["reason"] = values["reason"][:_REASON_MAX]
    await db.execute(
        update(_Row)
        .where(_Row.id == row_id)
        .values(**values)
        .execution_options(synchronize_session=False)
    )


async def _template_blocked(db: AsyncSession, state: _State, now: datetime) -> str | None:
    s = get_settings()
    template = s.IG_COMMENT_DM_TEXT
    try:
        probe = render_dm(template, build_link(s.IG_COMMENT_DM_URL, "ig-0"))
    except ValueError:
        await _config_alert(
            db,
            state,
            now,
            f"bad_template:{fingerprint(template)}",
            "Instagram: el texto del DM no tiene {link}",
            "IG_COMMENT_DM_TEXT no lleva el marcador {link}; no se envía ningún DM "
            f"hasta corregirlo (plantilla {fingerprint(template)}).",
        )
        return "bad_template"
    violations = find_violations(probe)
    if violations:
        phrases = ", ".join(sorted({v["phrase"] for v in violations}))
        await _config_alert(
            db,
            state,
            now,
            f"fair_housing:{fingerprint(template)}",
            "Instagram: el texto del DM no pasa Fair Housing",
            f"IG_COMMENT_DM_TEXT contiene frases prohibidas en publicidad de vivienda: "
            f"{phrases}. No se envía ningún DM hasta corregirlo "
            f"(plantilla {fingerprint(template)}).",
        )
        return "fair_housing"

    line = (
        await db.execute(
            select(AgentSettings.brokerage_line).where(AgentSettings.org_id == state.org_id)
        )
    ).scalar_one_or_none() or ""
    if caption_carries_brokerage(probe, line):
        return None
    if line.strip():
        missing = (
            f"IG_COMMENT_DM_TEXT no contiene la línea de correduría de Ajustes («{line}»)."
        )
    else:
        missing = "No hay línea de correduría en Ajustes para esta organización."
    await _config_alert(
        db,
        state,
        now,
        f"no_brokerage:{fingerprint(template)}",
        "Instagram: el DM no lleva la línea de correduría",
        "La Regla 6.10 de Colorado exige que la publicidad identifique la correduría, "
        f"y el DM con enlace cuenta como publicidad. {missing} No se envía ningún DM "
        f"hasta corregirlo (plantilla {fingerprint(template)}).",
    )
    return "no_brokerage"


async def _count_read_failures(
    db: AsyncSession, state: _State, now: datetime, error: GraphError | None
) -> None:
    if error is None:
        if state.read_failures:
            await _set_state(db, state, read_failures=0)
            await db.commit()
        return
    await _set_state(db, state, read_failures=state.read_failures + 1)
    await db.commit()
    if state.read_failures < READ_FAILURE_ALERT_AT:
        return
    await _config_alert(
        db,
        state,
        now,
        f"read_failed:{error.code}",
        "Instagram: no se pueden leer los comentarios",
        "Los DM de «comenta HOME» no están saliendo: la lectura de posts o comentarios "
        f"de Instagram falla desde hace {state.read_failures} tics seguidos. Último error "
        f"de Graph: código {error.code}, «{error.message[:300]}».",
    )


async def _token_died(db: AsyncSession, state: _State, now: datetime) -> None:
    await _set_state(
        db,
        state,
        token_dead_at=now,
        token_fingerprint=fingerprint(get_settings().IG_ACCESS_TOKEN),
    )
    await db.commit()
    log.error("instagram comment DM: token rejected (190), stopping org=%s", state.org_id)
    if not await send_operator_alert(
        "Instagram: token caído, los DM están parados",
        "Instagram rechazó IG_ACCESS_TOKEN (error 190: caducado o revocado). Los DM "
        "de «comenta HOME» están parados. Genera un token nuevo, ponlo en el .env "
        "del VPS y redespliega: al ver un token distinto se reanuda solo y despacha "
        "los pendientes que sigan dentro de los 7 días.",
    ):
        log.error("instagram comment DM: the token-dead alert was not delivered")


async def _cap_alert(db: AsyncSession, state: _State, now: datetime, cap: int) -> None:
    if state.cap_alerted_at is not None and state.cap_alerted_at > now - timedelta(hours=24):
        return
    if await send_operator_alert(
        "Instagram: freno por hora alcanzado",
        f"Se intentaron {cap} DMs en la última hora (IG_COMMENT_DM_MAX_PER_HOUR; "
        "cuenta también los envíos de resultado dudoso). "
        "El resto queda pendiente y sale en la hora siguiente.",
    ):
        await _set_state(db, state, cap_alerted_at=now)
        await db.commit()


async def _config_alert(
    db: AsyncSession, state: _State, now: datetime, key: str, subject: str, body: str
) -> None:
    # A configuration problem holds every tick until a person fixes it, and the
    # operator budget is three a day across the whole install: the same problem
    # alerts once a day, a different one at once.
    if (
        state.config_alert_key == key
        and state.config_alerted_at is not None
        and state.config_alerted_at > now - _CONFIG_ALERT_EVERY
    ):
        return
    if await send_operator_alert(subject, body):
        await _set_state(db, state, config_alert_key=key, config_alerted_at=now)
        await db.commit()


async def _failures_alert(
    db: AsyncSession, state: _State, now: datetime, subject: str, body: str
) -> None:
    last = state.failures_alerted_at
    if last is not None and last > now - timedelta(hours=24):
        return
    if await send_operator_alert(subject, body):
        await _set_state(db, state, failures_alerted_at=now)
        await db.commit()


async def _load_state(db: AsyncSession, org_id: int, now: datetime) -> _State:
    await db.execute(
        pg_insert(InstagramDmState)
        .values(org_id=org_id, since_at=now)
        .on_conflict_do_nothing(index_elements=[InstagramDmState.org_id])
    )
    await db.commit()
    row = (
        await db.execute(
            select(
                InstagramDmState.since_at,
                InstagramDmState.token_dead_at,
                InstagramDmState.token_fingerprint,
                InstagramDmState.first_dm_alerted_at,
                InstagramDmState.cap_alerted_at,
                InstagramDmState.failures_alerted_at,
                InstagramDmState.config_alert_key,
                InstagramDmState.config_alerted_at,
                InstagramDmState.sends_paused_until,
                InstagramDmState.read_failures,
            ).where(InstagramDmState.org_id == org_id)
        )
    ).one()
    return _State(org_id, *row)


async def _set_state(db: AsyncSession, state: _State, **values) -> None:
    await db.execute(
        update(InstagramDmState)
        .where(InstagramDmState.org_id == state.org_id)
        .values(**values)
        .execution_options(synchronize_session=False)
    )
    for key, value in values.items():
        setattr(state, key, value)


async def _count_pending(db: AsyncSession, org_id: int) -> int:
    return (
        await db.execute(
            select(func.count())
            .select_from(_Row)
            .where(_Row.org_id == org_id, _Row.status == ReplyStatus.PENDING)
        )
    ).scalar_one()


async def _deliveries_since(db: AsyncSession, org_id: int, since: datetime) -> int:
    """Attempts that may have put a DM in someone's inbox, confirmed or not."""
    return (
        await db.execute(
            select(func.count())
            .select_from(_Row)
            .where(
                _Row.org_id == org_id,
                _Row.last_attempt_at > since,
                _gives_a_dm(),
            )
        )
    ).scalar_one()


async def _any_sent(db: AsyncSession, org_id: int) -> bool:
    return (
        await db.execute(
            select(_Row.id)
            .where(_Row.org_id == org_id, _Row.status == ReplyStatus.SENT)
            .limit(1)
        )
    ).first() is not None


async def _person_already_has_dm(
    db: AsyncSession, org_id: int, media_id: str, ig_user_id: str
) -> bool:
    return (
        await db.execute(
            select(_Row.id)
            .where(
                _Row.org_id == org_id,
                _Row.media_id == media_id,
                _Row.ig_user_id == ig_user_id,
                _gives_a_dm(),
            )
            .limit(1)
        )
    ).first() is not None


async def _pieces_by_permalink(db: AsyncSession, permalinks: set[str]) -> dict[str, int]:
    if not permalinks:
        return {}
    rows = (
        await db.execute(
            select(ContentPublication.external_url, ContentPublication.piece_id)
            .where(
                ContentPublication.platform == PublicationPlatform.INSTAGRAM,
                ContentPublication.external_url.in_(permalinks),
            )
            .order_by(ContentPublication.id)
        )
    ).all()
    out: dict[str, int] = {}
    for url, piece_id in rows:
        out.setdefault(url, piece_id)
    return out
