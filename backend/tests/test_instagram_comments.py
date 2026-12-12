"""One tick of «comment HOME → one Instagram DM», against real Postgres.

The DMs go to real people, so what these pin down is: never twice, never to
someone who did not ask, never a backlog. The Graph API is a fake that records
every call; alerts are counted by subject because several can fire in one test.
"""
from __future__ import annotations

import dataclasses
import logging
import os
from datetime import UTC, datetime, timedelta

import pytest
from sqlalchemy import select, text

from app.config import get_settings
from app.db.base import get_bypass_session_factory, get_session_factory
from app.models import (
    AgentSettings,
    ContentKind,
    ContentLanguage,
    ContentPiece,
    ContentPublication,
    ContentStatus,
    InstagramCommentReply,
    InstagramDmState,
    PublicationPlatform,
    ReplyStatus,
)
from app.services import instagram_comments
from app.services.instagram_api import (
    Comment,
    CommentGone,
    GraphError,
    Media,
    MessagingDisabled,
    NotSent,
    RateLimited,
    SendOutcomeUnknown,
    TokenDead,
)
from app.services.instagram_comments import poll_and_reply
from app.services.tenant_context import org_scope

ORG = 1
OURS = "17840000000000001"
OWNER = "denverhomestory"
NOW = datetime(2026, 12, 11, 18, 0, tzinfo=UTC)
CTA = "Croke-Patterson, 1890. Comment HOME and I'll send you the link."
PERMALINK = "https://www.instagram.com/reel/Dgyjf6TsiG6/"
PIECE_ID = 212
BROKERAGE = "Engel & Voelkers · Each office independently owned and operated"
#: What org 1 keeps in Settings: the DM's "Voelkers" must satisfy this "Völkers".
BROKERAGE_SETTING = "Engel & Völkers"


@pytest.fixture
def database_url() -> str:
    url = os.environ.get("DATABASE_URL", "")
    if not url:
        pytest.skip("DATABASE_URL not set — estos tests necesitan Postgres vivo")
    return url


@pytest.fixture(autouse=True)
def _configured(monkeypatch: pytest.MonkeyPatch) -> None:
    s = get_settings()
    monkeypatch.setattr(s, "IG_COMMENT_DM_ENABLED", True, raising=False)
    monkeypatch.setattr(s, "CONTENT_ORG_ID", ORG, raising=False)
    monkeypatch.setattr(s, "IG_ACCESS_TOKEN", "token-a", raising=False)
    monkeypatch.setattr(s, "IG_USER_ID", OURS, raising=False)
    monkeypatch.setattr(s, "IG_COMMENT_DM_MAX_PER_HOUR", 60, raising=False)
    monkeypatch.setattr(s, "IG_REPLY_WINDOW_DAYS", 7, raising=False)
    monkeypatch.setattr(s, "IG_CTA_PHRASE", "comment home", raising=False)


class _Avisos:
    def __init__(self, acepta: bool = True) -> None:
        self.acepta = acepta
        self.enviados: list[tuple[str, str]] = []

    async def __call__(self, subject: str, body: str) -> bool:
        self.enviados.append((subject, body))
        return self.acepta

    def con(self, palabra: str) -> list[tuple[str, str]]:
        return [a for a in self.enviados if palabra.lower() in a[0].lower()]


@pytest.fixture
def avisos(monkeypatch: pytest.MonkeyPatch) -> _Avisos:
    fake = _Avisos()
    monkeypatch.setattr(instagram_comments, "send_operator_alert", fake)
    return fake


class _FakeApi:
    def __init__(
        self,
        media: list[Media] | None = None,
        comments: dict[str, list[Comment]] | None = None,
    ) -> None:
        self.media = media or []
        self.by_media = comments or {}
        #: media id -> comments_count to report; otherwise the real count.
        self.counts: dict[str, int] = {}
        self.errors: dict[str, Exception] = {}
        self.fail_all: Exception | None = None
        self.media_error: Exception | None = None
        self.comment_errors: dict[str, Exception] = {}
        self.reply: str | None = None
        self.before_send = None
        self.media_calls = 0
        self.comment_calls: list[str] = []
        self.sent: list[tuple[str, str]] = []
        self.attempted: list[str] = []
        self.closed = False

    async def recent_media(self, limit: int) -> list[Media]:
        self.media_calls += 1
        if self.media_error is not None:
            raise self.media_error
        return [
            dataclasses.replace(
                m, comments_count=self.counts.get(m.id, len(self.by_media.get(m.id, [])))
            )
            for m in self.media
        ]

    async def comments(self, media_id: str, max_items: int = 500) -> list[Comment]:
        self.comment_calls.append(media_id)
        if media_id in self.comment_errors:
            raise self.comment_errors[media_id]
        return list(self.by_media.get(media_id, []))

    async def send_private_reply(self, comment_id: str, text: str) -> str:
        self.attempted.append(comment_id)
        if self.before_send is not None:
            await self.before_send(comment_id)
        if self.fail_all is not None:
            raise self.fail_all
        if comment_id in self.errors:
            raise self.errors[comment_id]
        self.sent.append((comment_id, text))
        return f"mid-{comment_id}" if self.reply is None else self.reply

    async def aclose(self) -> None:
        self.closed = True

    @property
    def calls(self) -> int:
        return self.media_calls + len(self.comment_calls) + len(self.attempted)


def _media(
    media_id: str = "m1",
    *,
    caption: str | None = CTA,
    permalink: str = PERMALINK,
    age: timedelta = timedelta(days=1),
) -> Media:
    return Media(
        id=media_id,
        caption=caption,
        permalink=permalink,
        timestamp=NOW - age,
        comments_count=1,
        username=OWNER,
    )


def _comment(
    comment_id: str,
    *,
    user: str = "u1",
    text_: str = "HOME",
    at: datetime | None = None,
    username: str | None = None,
) -> Comment:
    return Comment(
        id=comment_id,
        text=text_,
        user_id=user,
        username=username or f"user_{user}",
        timestamp=at or NOW - timedelta(minutes=30),
    )


async def _limpiar() -> None:
    instagram_comments._comment_reads.clear()
    async with get_bypass_session_factory()() as db:
        await db.execute(text("DELETE FROM instagram_comment_replies"))
        await db.execute(text("DELETE FROM instagram_dm_state"))
        await db.execute(
            text("DELETE FROM content_publications WHERE piece_id = :p"), {"p": PIECE_ID}
        )
        await db.execute(text("DELETE FROM content_pieces WHERE id = :p"), {"p": PIECE_ID})
        await db.commit()


async def _correduria(line: str | None) -> str | None:
    """Set org 1's brokerage line; returns the previous one."""
    async with get_bypass_session_factory()() as db:
        row = (
            await db.execute(select(AgentSettings).where(AgentSettings.org_id == ORG))
        ).scalar_one_or_none()
        if row is None:
            row = AgentSettings(org_id=ORG)
            db.add(row)
        previous = row.brokerage_line
        row.brokerage_line = line
        await db.commit()
        return previous


@pytest.fixture
async def limpio(database_url: str):
    # Other test files leave their own line on org 1; this one pins its own.
    previous = await _correduria(BROKERAGE_SETTING)
    await _limpiar()
    yield
    await _limpiar()
    await _correduria(previous)


async def _estado(since: datetime = NOW - timedelta(hours=2)) -> None:
    async with get_bypass_session_factory()() as db:
        db.add(InstagramDmState(org_id=ORG, since_at=since))
        await db.commit()


async def _leer_estado() -> InstagramDmState | None:
    async with get_bypass_session_factory()() as db:
        return (
            await db.execute(select(InstagramDmState).where(InstagramDmState.org_id == ORG))
        ).scalar_one_or_none()


async def _filas() -> dict[str, InstagramCommentReply]:
    async with get_bypass_session_factory()() as db:
        rows = (await db.execute(select(InstagramCommentReply))).scalars().all()
        return {r.comment_id: r for r in rows}


async def _fila(
    comment_id: str,
    *,
    status: ReplyStatus,
    user: str = "u1",
    media_id: str = "m1",
    at: datetime | None = None,
    sent_at: datetime | None = None,
    reason: str | None = None,
) -> None:
    async with get_bypass_session_factory()() as db:
        db.add(
            InstagramCommentReply(
                org_id=ORG,
                comment_id=comment_id,
                media_id=media_id,
                ig_user_id=user,
                username="someone",
                text="HOME",
                commented_at=at or NOW - timedelta(minutes=30),
                matched=True,
                status=status,
                reason=reason,
                sent_at=sent_at,
            )
        )
        await db.commit()


async def _tic(api: _FakeApi, now: datetime = NOW) -> instagram_comments.TickResult:
    with org_scope(ORG):
        async with get_session_factory()() as db:
            return await poll_and_reply(db, api=api, now=now)


@pytest.mark.asyncio
async def test_disabled_does_nothing_and_calls_no_api(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(get_settings(), "IG_COMMENT_DM_ENABLED", False, raising=False)
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    result = await _tic(api)

    assert result.stopped == "disabled"
    assert api.calls == 0
    assert await _leer_estado() is None
    assert await _filas() == {}
    assert avisos.enviados == []


@pytest.mark.asyncio
async def test_disabled_when_token_is_empty(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(get_settings(), "IG_ACCESS_TOKEN", "", raising=False)
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    assert (await _tic(api)).stopped == "disabled"
    assert api.calls == 0


@pytest.mark.asyncio
async def test_other_org_is_not_our_rail(limpio: None, avisos: _Avisos) -> None:
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    with org_scope(2):
        async with get_session_factory()() as db:
            result = await poll_and_reply(db, api=api, now=NOW)
    assert result.stopped == "not_our_rail"
    assert api.calls == 0


@pytest.mark.asyncio
async def test_first_tick_sets_since_and_ignores_older_comments(
    limpio: None, avisos: _Avisos
) -> None:
    """Review Focus 5: the CTA can arrive after the comments did."""
    api = _FakeApi([_media()], {"m1": [_comment("old", at=NOW - timedelta(minutes=10))]})

    first = await _tic(api)

    estado = await _leer_estado()
    assert estado is not None and estado.since_at == NOW
    filas = await _filas()
    assert filas["old"].status is ReplyStatus.SKIPPED
    assert filas["old"].reason == "before_since"
    assert api.sent == []
    assert first.sent == 0

    api.by_media["m1"].append(_comment("new", user="u2", at=NOW + timedelta(minutes=5)))
    second = await _tic(api, NOW + timedelta(minutes=10))

    assert [c for c, _ in api.sent] == ["new"]
    assert second.sent == 1
    estado = await _leer_estado()
    assert estado is not None and estado.since_at == NOW, "since_at was rewritten"


@pytest.mark.asyncio
async def test_home_comment_on_cta_post_gets_one_dm_with_piece_utm(
    limpio: None, avisos: _Avisos
) -> None:
    async with get_bypass_session_factory()() as db:
        db.add(
            ContentPiece(
                id=PIECE_ID,
                org_id=ORG,
                kind=ContentKind.GENERATED,
                language=ContentLanguage.EN,
                status=ContentStatus.PUBLISHED,
                hook="Croke-Patterson",
            )
        )
        await db.flush()
        db.add(
            ContentPublication(
                org_id=ORG,
                piece_id=PIECE_ID,
                platform=PublicationPlatform.INSTAGRAM,
                external_url=PERMALINK,
            )
        )
        await db.commit()
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1", text_="HOME 🏡")]})

    result = await _tic(api)

    assert len(api.sent) == 1
    comment_id, body = api.sent[0]
    assert comment_id == "c1"
    assert "utm_content=piece-212" in body
    assert "intent=value" in body
    assert body.index("utm_content") < body.index("#consult")
    assert BROKERAGE in body
    fila = (await _filas())["c1"]
    assert fila.status is ReplyStatus.SENT
    assert fila.matched is True
    assert fila.message_id == "mid-c1"
    assert fila.sent_at == NOW
    assert result.sent == 1 and result.pending == 0
    assert len(avisos.con("primer")) == 1


@pytest.mark.asyncio
async def test_post_without_publication_match_falls_back_to_media_utm(
    limpio: None, avisos: _Avisos
) -> None:
    await _estado()
    api = _FakeApi([_media("m9", permalink="https://www.instagram.com/reel/other/")],
                   {"m9": [_comment("c1")]})

    await _tic(api)

    assert "utm_content=ig-m9" in api.sent[0][1]


@pytest.mark.asyncio
async def test_post_without_cta_is_never_read(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi(
        [
            _media("plain", caption="home sweet home"),
            _media("nocap", caption=None),
            _media("m1"),
        ],
        {
            "plain": [_comment("p1")],
            "nocap": [_comment("n1")],
            "m1": [_comment("c1")],
        },
    )

    await _tic(api)

    assert api.comment_calls == ["m1"]
    assert [c for c, _ in api.sent] == ["c1"]


@pytest.mark.asyncio
async def test_same_person_three_times_one_dm(limpio: None, avisos: _Avisos) -> None:
    """Review Focus 4."""
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("c3", at=NOW - timedelta(minutes=10)),
                _comment("c1", at=NOW - timedelta(minutes=30)),
                _comment("c2", at=NOW - timedelta(minutes=20)),
            ]
        },
    )

    result = await _tic(api)

    assert [c for c, _ in api.sent] == ["c1"]
    filas = await _filas()
    assert filas["c1"].status is ReplyStatus.SENT
    for dup in ("c2", "c3"):
        assert filas[dup].status is ReplyStatus.SKIPPED
        assert filas[dup].reason == "duplicate"
    assert result.sent == 1 and result.skipped == 2


@pytest.mark.asyncio
async def test_duplicates_are_decided_on_insert_while_sends_are_held(
    limpio: None, avisos: _Avisos
) -> None:
    """Without this, a rate-limited tick would queue three DMs for one person."""
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("c1", at=NOW - timedelta(minutes=30)),
                _comment("c2", at=NOW - timedelta(minutes=20)),
                _comment("c3", at=NOW - timedelta(minutes=10)),
            ]
        },
    )
    api.fail_all = RateLimited(4, "Application request limit reached")

    result = await _tic(api)

    assert result.stopped == "rate_limited"
    filas = await _filas()
    assert filas["c1"].status is ReplyStatus.PENDING
    assert [filas[c].reason for c in ("c2", "c3")] == ["duplicate", "duplicate"]
    assert result.pending == 1


@pytest.mark.asyncio
async def test_own_account_comment_is_skipped(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("ours", user=OURS)]})

    await _tic(api)

    assert api.sent == []
    fila = (await _filas())["ours"]
    assert fila.status is ReplyStatus.SKIPPED
    assert fila.reason == "own_account"
    assert fila.matched is False


@pytest.mark.asyncio
async def test_comment_by_the_owner_username_is_skipped(limpio: None, avisos: _Avisos) -> None:
    """`from.id` is app-scoped and may never equal IG_USER_ID; the username still matches."""
    await _estado()
    api = _FakeApi(
        [_media()], {"m1": [_comment("ours", user="scoped-999", username="DenverHomeStory")]}
    )

    await _tic(api)

    assert api.attempted == []
    fila = (await _filas())["ours"]
    assert (fila.status, fila.reason, fila.matched) == (
        ReplyStatus.SKIPPED,
        "own_account",
        False,
    )


@pytest.mark.asyncio
async def test_old_cta_post_still_answers_a_fresh_home(limpio: None, avisos: _Avisos) -> None:
    """Spec §6bis: Croke's caption keeps its promise after day 7."""
    await _estado()
    api = _FakeApi([_media(age=timedelta(days=30))], {"m1": [_comment("c1")]})

    result = await _tic(api)

    assert [c for c, _ in api.sent] == ["c1"]
    assert result.sent == 1


@pytest.mark.asyncio
async def test_home_comment_older_than_the_window_is_expired(
    limpio: None, avisos: _Avisos
) -> None:
    await _estado(since=NOW - timedelta(days=30))
    api = _FakeApi(
        [_media(age=timedelta(days=20))],
        {
            "m1": [
                _comment("late", user="u1", at=NOW - timedelta(days=8)),
                _comment("chat", user="u2", text_="nice", at=NOW - timedelta(days=8)),
            ]
        },
    )

    result = await _tic(api)

    assert api.attempted == []
    filas = await _filas()
    assert (filas["late"].status, filas["late"].reason) == (ReplyStatus.SKIPPED, "expired")
    assert filas["chat"].reason == "not_home"
    assert result.skipped == 2


@pytest.mark.asyncio
async def test_old_post_never_answers_comments_from_before_since(
    limpio: None, avisos: _Avisos
) -> None:
    """Review Focus 5 holds once old posts are read: no backlog from before the switch."""
    await _estado(since=NOW - timedelta(hours=1))
    api = _FakeApi(
        [_media(age=timedelta(days=30))],
        {"m1": [_comment("before", at=NOW - timedelta(days=2))]},
    )

    await _tic(api)

    assert api.attempted == []
    assert (await _filas())["before"].reason == "before_since"


@pytest.mark.asyncio
async def test_not_home_is_recorded_and_skipped(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1", text_="love this hometown")]})

    await _tic(api)

    assert api.sent == []
    fila = (await _filas())["c1"]
    assert (fila.status, fila.reason, fila.matched) == (ReplyStatus.SKIPPED, "not_home", False)


@pytest.mark.asyncio
async def test_second_tick_does_not_resend(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    await _tic(api)
    again = await _tic(api, NOW + timedelta(minutes=1))

    assert [c for c, _ in api.sent] == ["c1"]
    assert again.sent == 0 and again.skipped == 0
    assert len(await _filas()) == 1
    assert len(avisos.con("primer")) == 1


@pytest.mark.asyncio
async def test_hourly_cap_leaves_rest_pending_then_sends_next_hour(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(get_settings(), "IG_COMMENT_DM_MAX_PER_HOUR", 2, raising=False)
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment(f"c{n}", user=f"u{n}", at=NOW - timedelta(minutes=40 - n))
                for n in range(1, 6)
            ]
        },
    )

    first = await _tic(api)

    assert [c for c, _ in api.sent] == ["c1", "c2"]
    assert (first.stopped, first.sent, first.pending) == ("cap", 2, 3)
    assert (await _filas())["c3"].status is ReplyStatus.PENDING
    assert len(avisos.con("freno")) == 1

    # Same hour again: still held.
    await _tic(api, NOW + timedelta(minutes=5))
    assert len(api.sent) == 2

    # Next hour: sends resume and hit the cap again; the alert waits a day.
    later = await _tic(api, NOW + timedelta(minutes=61))

    assert [c for c, _ in api.sent] == ["c1", "c2", "c3", "c4"]
    assert (later.stopped, later.sent, later.pending) == ("cap", 2, 1)
    assert len(avisos.con("freno")) == 1, "the cap alert repeated within 24 h"

    api.by_media["m1"] += [
        _comment(f"d{n}", user=f"v{n}", at=NOW + timedelta(hours=24, minutes=n))
        for n in range(2)
    ]
    next_day = await _tic(api, NOW + timedelta(hours=25))

    assert next_day.stopped == "cap"
    assert len(avisos.con("freno")) == 2


@pytest.mark.asyncio
async def test_comment_gone_marks_failed_and_continues(limpio: None, avisos: _Avisos) -> None:
    """Review Focus 2."""
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("gone", user="u1", at=NOW - timedelta(minutes=30)),
                _comment("ok", user="u2", at=NOW - timedelta(minutes=20)),
            ]
        },
    )
    api.errors["gone"] = CommentGone(100, "comment does not exist")

    result = await _tic(api)

    filas = await _filas()
    assert filas["gone"].status is ReplyStatus.FAILED
    assert "comment does not exist" in (filas["gone"].error or "")
    assert filas["gone"].reason is None, "a deleted comment is not an ambiguous send"
    assert filas["ok"].status is ReplyStatus.SENT
    assert (result.sent, result.failed) == (1, 1)

    api.errors.clear()
    await _tic(api, NOW + timedelta(minutes=1))
    assert api.attempted.count("gone") == 1, "a failed comment was retried"


@pytest.mark.asyncio
async def test_send_outcome_unknown_is_failed_and_never_retried(
    limpio: None, avisos: _Avisos
) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.errors["c1"] = SendOutcomeUnknown(0, "send outcome unknown: ReadTimeout()")

    await _tic(api)
    api.errors.clear()
    await _tic(api, NOW + timedelta(minutes=1))

    fila = (await _filas())["c1"]
    assert fila.status is ReplyStatus.FAILED
    assert fila.reason == "outcome_unknown"
    assert "outcome unknown" in (fila.error or "")
    assert api.attempted == ["c1"]


@pytest.mark.asyncio
@pytest.mark.parametrize(
    "error",
    [
        GraphError(2, "Service temporarily unavailable"),
        GraphError(1, "An unknown error occurred"),
        GraphError(502, "Bad Gateway"),
    ],
)
async def test_ambiguous_send_error_is_terminal(
    limpio: None, avisos: _Avisos, error: GraphError
) -> None:
    """Ruling A: a 5xx or a transient code does not prove the DM stayed home."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.errors["c1"] = error

    await _tic(api)
    api.errors.clear()
    await _tic(api, NOW + timedelta(minutes=1))

    fila = (await _filas())["c1"]
    assert (fila.status, fila.reason) == (ReplyStatus.FAILED, "outcome_unknown")
    assert error.message in (fila.error or "")
    assert api.attempted == ["c1"]


@pytest.mark.asyncio
async def test_not_sent_retries_then_fails_at_three(limpio: None, avisos: _Avisos) -> None:
    """Only a connection that was never made is retried."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.errors["c1"] = NotSent(0, "connect failed: nope")

    for minute in range(3):
        result = await _tic(api, NOW + timedelta(minutes=minute))
        assert result.stopped == "network"
        fila = (await _filas())["c1"]
        assert fila.attempts == minute + 1
        assert fila.reason is None
    assert fila.status is ReplyStatus.FAILED

    await _tic(api, NOW + timedelta(minutes=5))
    assert len(api.attempted) == 3


@pytest.mark.asyncio
async def test_second_home_after_an_ambiguous_send_is_a_duplicate(
    limpio: None, avisos: _Avisos
) -> None:
    """Ruling B, insert-time: the first DM may already be in their inbox."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1", at=NOW - timedelta(minutes=30))]})
    api.errors["c1"] = SendOutcomeUnknown(0, "send outcome unknown: ReadTimeout()")
    await _tic(api)

    api.errors.clear()
    api.by_media["m1"].append(_comment("c2", at=NOW - timedelta(minutes=5)))
    await _tic(api, NOW + timedelta(minutes=1))

    fila = (await _filas())["c2"]
    assert (fila.status, fila.reason) == (ReplyStatus.SKIPPED, "duplicate")
    assert api.attempted == ["c1"]


@pytest.mark.asyncio
async def test_pre_send_recheck_treats_outcome_unknown_as_sent(
    limpio: None, avisos: _Avisos
) -> None:
    """Ruling B, send-time."""
    await _estado()
    await _fila("maybe", status=ReplyStatus.FAILED, reason="outcome_unknown",
                at=NOW - timedelta(hours=1))
    await _fila("pend", status=ReplyStatus.PENDING)
    api = _FakeApi([], {})

    await _tic(api)

    fila = (await _filas())["pend"]
    assert (fila.status, fila.reason) == (ReplyStatus.SKIPPED, "duplicate")
    assert api.attempted == []


@pytest.mark.asyncio
async def test_row_is_marked_sending_and_committed_before_the_call(
    limpio: None, avisos: _Avisos
) -> None:
    """Ruling C: what a crash mid-send leaves behind must already be on disk."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    seen: list[tuple[ReplyStatus, str | None]] = []

    async def mirar(comment_id: str) -> None:
        fila = (await _filas())[comment_id]
        seen.append((fila.status, fila.reason))

    api.before_send = mirar

    await _tic(api)

    assert seen == [(ReplyStatus.PENDING, "sending")]
    fila = (await _filas())["c1"]
    assert (fila.status, fila.reason) == (ReplyStatus.SENT, None)


@pytest.mark.asyncio
async def test_crashed_send_is_closed_as_outcome_unknown_at_start_of_tick(
    limpio: None, avisos: _Avisos
) -> None:
    """Ruling C: a row left `sending` is never sent again, nor is its person DMed."""
    await _estado()
    await _fila("crashed", status=ReplyStatus.PENDING, reason="sending",
                at=NOW - timedelta(hours=1))
    api = _FakeApi([_media()], {"m1": [_comment("again", at=NOW - timedelta(minutes=5))]})

    result = await _tic(api)

    filas = await _filas()
    assert (filas["crashed"].status, filas["crashed"].reason) == (
        ReplyStatus.FAILED,
        "outcome_unknown",
    )
    assert (filas["again"].status, filas["again"].reason) == (ReplyStatus.SKIPPED, "duplicate")
    assert api.attempted == []
    assert result.failed == 1


@pytest.mark.asyncio
async def test_send_errors_that_keep_the_row_pending_clear_sending(
    limpio: None, avisos: _Avisos
) -> None:
    """Otherwise the next tick would close a row that provably never left."""
    for error in (
        RateLimited(4, "Application request limit reached"),
        MessagingDisabled(200, "This app is not allowed Direct Messaging"),
        TokenDead(190, "Error validating access token"),
    ):
        await _limpiar()
        await _estado()
        api = _FakeApi([_media()], {"m1": [_comment("c1")]})
        api.fail_all = error

        await _tic(api)

        fila = (await _filas())["c1"]
        assert (fila.status, fila.reason) == (ReplyStatus.PENDING, None), type(error)


@pytest.mark.asyncio
async def test_three_failures_in_a_row_alert_once_a_day(
    limpio: None, avisos: _Avisos
) -> None:
    await _estado()
    comments = [
        _comment(f"c{n}", user=f"u{n}", at=NOW - timedelta(minutes=40 - n)) for n in range(4)
    ]
    api = _FakeApi([_media()], {"m1": comments})
    for c in comments:
        api.errors[c.id] = CommentGone(100, "gone")

    await _tic(api)
    api.by_media["m1"] = [
        _comment(f"d{n}", user=f"v{n}", at=NOW + timedelta(minutes=n)) for n in range(3)
    ]
    for c in api.by_media["m1"]:
        api.errors[c.id] = CommentGone(100, "gone")
    second = await _tic(api, NOW + timedelta(minutes=31))

    assert second.stopped == "failure_streak"
    assert len(avisos.con("fallos")) == 1


@pytest.mark.asyncio
async def test_token_dead_stops_alerts_once_and_resumes_with_new_token(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.fail_all = TokenDead(190, "Error validating access token")

    first = await _tic(api)

    assert first.stopped == "token_dead"
    assert (await _filas())["c1"].status is ReplyStatus.PENDING
    estado = await _leer_estado()
    assert estado is not None and estado.token_dead_at == NOW
    assert estado.token_fingerprint and len(estado.token_fingerprint) == 12

    calls = api.calls
    second = await _tic(api, NOW + timedelta(minutes=1))
    assert second.stopped == "token_dead"
    assert api.calls == calls, "a dead token still reached the API"
    assert len(avisos.con("token")) == 1

    # Same token, still dead.
    api.fail_all = None
    assert (await _tic(api, NOW + timedelta(minutes=2))).stopped == "token_dead"

    monkeypatch.setattr(get_settings(), "IG_ACCESS_TOKEN", "token-b", raising=False)
    resumed = await _tic(api, NOW + timedelta(minutes=3))

    assert resumed.stopped is None
    assert [c for c, _ in api.sent] == ["c1"]
    estado = await _leer_estado()
    assert estado is not None and estado.token_dead_at is None
    assert len(avisos.con("token")) == 1


@pytest.mark.asyncio
async def test_pending_older_than_window_expires(limpio: None, avisos: _Avisos) -> None:
    """Review Focus 3: a pending row aging out while the token is dead is never sent late."""
    await _estado(since=NOW - timedelta(days=30))
    await _fila("old", status=ReplyStatus.PENDING, at=NOW - timedelta(days=7, minutes=1))
    await _fila("fresh", status=ReplyStatus.PENDING, user="u2",
                at=NOW - timedelta(days=6, hours=23))
    api = _FakeApi([], {})

    result = await _tic(api)

    filas = await _filas()
    assert (filas["old"].status, filas["old"].reason) == (ReplyStatus.SKIPPED, "expired")
    assert [c for c, _ in api.sent] == ["fresh"]
    assert result.skipped == 1


@pytest.mark.asyncio
async def test_fair_housing_violation_blocks_sending(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        get_settings(),
        "IG_COMMENT_DM_TEXT",
        "Perfect for families! Start here: {link}\n\n" + BROKERAGE,
        raising=False,
    )
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    first = await _tic(api)
    second = await _tic(api, NOW + timedelta(minutes=1))

    assert first.stopped == second.stopped == "fair_housing"
    assert api.calls == 0
    assert len(avisos.con("fair housing")) == 1
    assert "perfect for families" in avisos.con("fair housing")[0][1]


@pytest.mark.asyncio
async def test_template_without_the_brokerage_line_sends_nothing(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Colorado 6.10: an override of the DM text must still identify the brokerage."""
    monkeypatch.setattr(
        get_settings(), "IG_COMMENT_DM_TEXT", "Thanks! Start here: {link}", raising=False
    )
    await _estado()
    await _fila("pend", status=ReplyStatus.PENDING)
    api = _FakeApi([_media()], {"m1": [_comment("c1", user="u2")]})

    first = await _tic(api)
    second = await _tic(api, NOW + timedelta(minutes=1))

    assert first.stopped == second.stopped == "no_brokerage"
    assert api.calls == 0
    assert (await _filas())["pend"].status is ReplyStatus.PENDING
    alertas = avisos.con("correduría")
    assert len(alertas) == 1
    assert BROKERAGE_SETTING in alertas[0][1]
    estado = await _leer_estado()
    assert estado is not None and (estado.config_alert_key or "").startswith("no_brokerage:")


@pytest.mark.asyncio
@pytest.mark.parametrize("line", [None, "", "   "])
async def test_empty_brokerage_line_sends_nothing(
    limpio: None, avisos: _Avisos, line: str | None
) -> None:
    await _correduria(line)
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    result = await _tic(api)

    assert result.stopped == "no_brokerage"
    assert api.calls == 0
    assert len(avisos.con("correduría")) == 1


@pytest.mark.asyncio
async def test_default_template_carries_the_brokerage_setting(
    limpio: None, avisos: _Avisos
) -> None:
    """The DM says "Voelkers", the setting says "Völkers": the same firm."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    result = await _tic(api)

    assert result.stopped is None
    assert [c for c, _ in api.sent] == ["c1"]
    assert avisos.con("correduría") == []


@pytest.mark.asyncio
async def test_messaging_disabled_alerts_once(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.fail_all = MessagingDisabled(200, "This app is not allowed Direct Messaging")

    first = await _tic(api)
    second = await _tic(api, NOW + timedelta(minutes=1))

    assert first.stopped == second.stopped == "messaging_disabled"
    assert (await _filas())["c1"].status is ReplyStatus.PENDING
    alertas = avisos.con("mensajes")
    assert len(alertas) == 1
    assert "Herramientas conectadas" in alertas[0][1]


@pytest.mark.asyncio
async def test_existing_sent_row_for_same_person_marks_duplicate(
    limpio: None, avisos: _Avisos
) -> None:
    """Ruling 5: the DB is re-asked right before each send."""
    await _estado()
    await _fila("pend", status=ReplyStatus.PENDING)
    await _fila("done", status=ReplyStatus.SENT, sent_at=NOW - timedelta(hours=3))
    api = _FakeApi([], {})

    result = await _tic(api)

    assert api.attempted == []
    fila = (await _filas())["pend"]
    assert (fila.status, fila.reason) == (ReplyStatus.SKIPPED, "duplicate")
    assert result.skipped == 1


@pytest.mark.asyncio
async def test_race_on_unique_index_marks_duplicate_and_continues(
    limpio: None, avisos: _Avisos
) -> None:
    """Another worker records a sent DM for the same person mid-send: no crash."""
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("c1", user="u1", at=NOW - timedelta(minutes=30)),
                _comment("c2", user="u2", at=NOW - timedelta(minutes=20)),
            ]
        },
    )

    async def rival(comment_id: str) -> None:
        if comment_id == "c1":
            await _fila("rival", status=ReplyStatus.SENT, user="u1", sent_at=NOW)

    api.before_send = rival

    result = await _tic(api)

    filas = await _filas()
    assert (filas["c1"].status, filas["c1"].reason) == (ReplyStatus.SKIPPED, "duplicate")
    assert filas["c1"].message_id == "mid-c1"
    assert filas["c2"].status is ReplyStatus.SENT
    assert result.sent == 1


@pytest.mark.asyncio
async def test_token_dead_on_read_stops_before_any_send(limpio: None, avisos: _Avisos) -> None:
    """Where a dead token really shows up: the first read of the tick."""
    await _estado()
    await _fila("pend", status=ReplyStatus.PENDING)
    api = _FakeApi([_media()], {"m1": []})
    api.media_error = TokenDead(190, "Error validating access token")

    first = await _tic(api)
    second = await _tic(api, NOW + timedelta(minutes=1))

    assert first.stopped == second.stopped == "token_dead"
    assert api.attempted == []
    assert api.media_calls == 1
    estado = await _leer_estado()
    assert estado is not None and estado.token_dead_at == NOW
    assert estado.token_fingerprint and len(estado.token_fingerprint) == 12
    assert (await _filas())["pend"].status is ReplyStatus.PENDING
    assert len(avisos.con("token")) == 1


@pytest.mark.asyncio
async def test_failed_media_read_holds_sends(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    await _fila("pend", status=ReplyStatus.PENDING)
    for error, stopped in (
        (RateLimited(4, "Application request limit reached"), "rate_limited"),
        (GraphError(0, "connect failed"), "read_failed"),
    ):
        api = _FakeApi()
        api.media_error = error

        result = await _tic(api)

        assert result.stopped == stopped
        assert api.attempted == []
        assert result.pending == 1


@pytest.mark.asyncio
async def test_failed_comment_read_skips_only_that_post(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi(
        [_media("bad"), _media("m1")],
        {"bad": [_comment("b1", user="u9")], "m1": [_comment("c1")]},
    )
    api.comment_errors["bad"] = GraphError(1, "unknown error")

    result = await _tic(api)

    assert result.stopped is None
    assert [c for c, _ in api.sent] == ["c1"]
    assert "b1" not in await _filas()


@pytest.mark.asyncio
async def test_reads_failing_fifteen_ticks_alert_once_a_day(
    limpio: None, avisos: _Avisos
) -> None:
    await _estado()
    api = _FakeApi()
    api.media_error = GraphError(2, "Service temporarily unavailable")

    for minute in range(14):
        await _tic(api, NOW + timedelta(minutes=minute))
    estado = await _leer_estado()
    assert estado is not None and estado.read_failures == 14
    assert avisos.con("leer") == []

    for minute in range(14, 30):
        assert (await _tic(api, NOW + timedelta(minutes=minute))).stopped == "read_failed"

    alertas = avisos.con("leer")
    assert len(alertas) == 1, "the read alert repeated within 24 h"
    body = alertas[0][1]
    assert "no están saliendo" in body
    assert "código 2" in body and "Service temporarily unavailable" in body
    estado = await _leer_estado()
    assert estado is not None and estado.config_alert_key == "read_failed:2"
    assert estado.read_failures == 30

    await _tic(api, NOW + timedelta(hours=25))
    assert len(avisos.con("leer")) == 2, "a lasting read failure went silent for good"


@pytest.mark.asyncio
async def test_a_failed_comment_read_counts_as_a_read_failure(
    limpio: None, avisos: _Avisos
) -> None:
    await _estado()
    api = _FakeApi(
        [_media("bad"), _media("m1")],
        {"bad": [_comment("b1", user="u9")], "m1": [_comment("c1")]},
    )
    api.comment_errors["bad"] = GraphError(1, "unknown error")

    result = await _tic(api)

    assert result.stopped is None
    estado = await _leer_estado()
    assert estado is not None and estado.read_failures == 1


@pytest.mark.asyncio
async def test_read_failures_reset_after_a_clean_tick(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.media_error = RateLimited(4, "Application request limit reached")
    for minute in range(3):
        await _tic(api, NOW + timedelta(minutes=minute))
    estado = await _leer_estado()
    assert estado is not None and estado.read_failures == 3

    api.media_error = None
    await _tic(api, NOW + timedelta(minutes=3))

    estado = await _leer_estado()
    assert estado is not None and estado.read_failures == 0


@pytest.mark.asyncio
async def test_unchanged_comment_count_skips_the_comment_read(
    limpio: None, avisos: _Avisos
) -> None:
    """Spec §5.2: one media read a minute, not one comment read per CTA post."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    await _tic(api)
    await _tic(api, NOW + timedelta(minutes=1))
    await _tic(api, NOW + timedelta(minutes=9, seconds=59))

    assert api.comment_calls == ["m1"]
    assert api.media_calls == 3


@pytest.mark.asyncio
async def test_changed_comment_count_reads_again(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    await _tic(api)
    api.by_media["m1"].append(_comment("c2", user="u2", at=NOW))
    await _tic(api, NOW + timedelta(minutes=1))

    assert api.comment_calls == ["m1", "m1"]
    assert [c for c, _ in api.sent] == ["c1", "c2"]


@pytest.mark.asyncio
async def test_comments_are_read_again_after_ten_minutes(
    limpio: None, avisos: _Avisos
) -> None:
    """A deleted comment and a new one leave the count unchanged."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})

    await _tic(api)
    api.by_media["m1"] = [_comment("c2", user="u2", at=NOW)]
    await _tic(api, NOW + timedelta(minutes=10))

    assert api.comment_calls == ["m1", "m1"]
    assert [c for c, _ in api.sent] == ["c1", "c2"]


@pytest.mark.asyncio
async def test_failed_comment_read_is_not_cached(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.comment_errors["m1"] = GraphError(1, "unknown error")

    await _tic(api)
    api.comment_errors.clear()
    await _tic(api, NOW + timedelta(minutes=1))

    assert api.comment_calls == ["m1", "m1"]
    assert [c for c, _ in api.sent] == ["c1"]


@pytest.mark.asyncio
async def test_long_message_id_is_truncated_and_not_resent(
    limpio: None, avisos: _Avisos
) -> None:
    """Ruling 3: a write failing after an accepted send would leave the row pending."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.reply = "x" * 300

    await _tic(api)
    await _tic(api, NOW + timedelta(minutes=1))

    fila = (await _filas())["c1"]
    assert fila.status is ReplyStatus.SENT
    assert fila.message_id == "x" * 128
    assert api.attempted == ["c1"]


@pytest.mark.asyncio
async def test_empty_message_id_is_still_sent(limpio: None, avisos: _Avisos) -> None:
    """Ruling 2."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    api.reply = ""

    await _tic(api)
    await _tic(api, NOW + timedelta(minutes=1))

    fila = (await _filas())["c1"]
    assert fila.status is ReplyStatus.SENT
    assert fila.message_id == ""
    assert api.attempted == ["c1"]


@pytest.mark.asyncio
async def test_routine_tick_summary_is_debug_not_info(
    limpio: None, avisos: _Avisos, caplog: pytest.LogCaptureFixture
) -> None:
    await _estado()
    caplog.set_level(logging.DEBUG, logger=instagram_comments.log.name)

    await _tic(_FakeApi([_media()], {"m1": []}))

    resumen = [r for r in caplog.records if "instagram comment DM tick" in r.getMessage()]
    assert [r.levelno for r in resumen] == [logging.DEBUG]


@pytest.mark.asyncio
async def test_api_is_closed_only_when_the_tick_built_it(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Ruling 9."""
    await _estado()
    injected = _FakeApi([_media()], {"m1": []})
    await _tic(injected)
    assert injected.closed is False

    built: list[_FakeApi] = []

    def factory(token: str, ig_user_id: str, version: str) -> _FakeApi:
        assert (token, ig_user_id) == ("token-a", OURS)
        built.append(_FakeApi([_media()], {"m1": []}))
        return built[-1]

    monkeypatch.setattr(instagram_comments, "InstagramApi", factory)
    with org_scope(ORG):
        async with get_session_factory()() as db:
            await poll_and_reply(db, now=NOW + timedelta(minutes=1))

    assert len(built) == 1 and built[0].closed is True
    assert built[0].media_calls == 1


@pytest.mark.asyncio
async def test_messaging_disabled_still_alerts_after_a_failure_streak_alert(
    limpio: None, avisos: _Avisos
) -> None:
    """Ruling D: configuration alerts no longer share the failure-streak stamp."""
    await _estado()
    comments = [
        _comment(f"c{n}", user=f"u{n}", at=NOW - timedelta(minutes=40 - n)) for n in range(3)
    ]
    api = _FakeApi([_media()], {"m1": comments})
    for c in comments:
        api.errors[c.id] = CommentGone(100, "gone")
    await _tic(api)
    assert len(avisos.con("fallos")) == 1

    api.by_media["m1"].append(_comment("d1", user="v1", at=NOW + timedelta(minutes=1)))
    api.fail_all = MessagingDisabled(200, "This app is not allowed Direct Messaging")
    await _tic(api, NOW + timedelta(minutes=31))

    assert len(avisos.con("mensajes")) == 1


@pytest.mark.asyncio
async def test_config_alert_repeats_for_a_new_key_and_daily_for_the_same(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    s = get_settings()
    await _estado()
    api = _FakeApi()
    monkeypatch.setattr(s, "IG_COMMENT_DM_TEXT", "Perfect for families! {link}", raising=False)
    await _tic(api)
    await _tic(api, NOW + timedelta(hours=1))
    assert len(avisos.con("fair housing")) == 1

    monkeypatch.setattr(s, "IG_COMMENT_DM_TEXT", "Great schools nearby! {link}", raising=False)
    await _tic(api, NOW + timedelta(hours=2))
    assert len(avisos.con("fair housing")) == 2, "a different template did not alert"

    await _tic(api, NOW + timedelta(hours=27))
    assert len(avisos.con("fair housing")) == 3, "the same problem went silent for good"

    estado = await _leer_estado()
    assert estado is not None and (estado.config_alert_key or "").startswith("fair_housing:")
    assert estado.failures_alerted_at is None


@pytest.mark.asyncio
async def test_failure_streak_stops_the_tick_and_leaves_the_rest_pending(
    limpio: None, avisos: _Avisos
) -> None:
    """A Meta outage must not walk the whole queue: ambiguous sends may have delivered."""
    await _estado()
    comments = [
        _comment(f"c{n}", user=f"u{n}", at=NOW - timedelta(minutes=50 - n)) for n in range(5)
    ]
    api = _FakeApi([_media()], {"m1": comments})
    api.fail_all = GraphError(2, "Service temporarily unavailable")

    result = await _tic(api)

    assert result.stopped == "failure_streak"
    assert api.attempted == ["c0", "c1", "c2"]
    filas = await _filas()
    for left in ("c3", "c4"):
        assert (filas[left].status, filas[left].reason) == (ReplyStatus.PENDING, None)
        assert filas[left].attempts == 0
    assert result.pending == 2
    assert len(avisos.con("fallos")) == 1


@pytest.mark.asyncio
async def test_failure_streak_pauses_sends_for_thirty_minutes(
    limpio: None, avisos: _Avisos
) -> None:
    """A lasting Meta error must not burn three pending rows into `failed` every tick."""
    await _estado()
    comments = [
        _comment(f"c{n}", user=f"u{n}", at=NOW - timedelta(minutes=50 - n)) for n in range(5)
    ]
    api = _FakeApi([_media()], {"m1": comments})
    api.fail_all = GraphError(2, "Service temporarily unavailable")

    await _tic(api)

    estado = await _leer_estado()
    assert estado is not None and estado.sends_paused_until == NOW + timedelta(minutes=30)

    api.by_media["m1"].append(_comment("new", user="u9", at=NOW + timedelta(minutes=5)))
    paused = await _tic(api, NOW + timedelta(minutes=10))

    assert paused.stopped == "paused"
    assert api.attempted == ["c0", "c1", "c2"], "a paused tick still sent"
    filas = await _filas()
    assert filas["new"].status is ReplyStatus.PENDING
    for left in ("c3", "c4", "new"):
        assert (filas[left].status, filas[left].attempts) == (ReplyStatus.PENDING, 0)
    assert paused.pending == 3
    assert len(avisos.con("fallos")) == 1

    api.fail_all = None
    resumed = await _tic(api, NOW + timedelta(minutes=30))

    assert resumed.stopped is None
    assert [c for c, _ in api.sent] == ["c3", "c4", "new"]


@pytest.mark.asyncio
async def test_paused_tick_still_closes_crashed_sends_and_expires(
    limpio: None, avisos: _Avisos
) -> None:
    await _estado(since=NOW - timedelta(days=30))
    async with get_bypass_session_factory()() as db:
        await db.execute(
            text(
                "UPDATE instagram_dm_state SET sends_paused_until = :t WHERE org_id = :o"
            ),
            {"t": NOW + timedelta(minutes=20), "o": ORG},
        )
        await db.commit()
    await _fila("crashed", status=ReplyStatus.PENDING, reason="sending", user="u1")
    await _fila("old", status=ReplyStatus.PENDING, user="u2", at=NOW - timedelta(days=8))
    api = _FakeApi([], {})

    result = await _tic(api)

    assert result.stopped == "paused"
    filas = await _filas()
    assert (filas["crashed"].status, filas["crashed"].reason) == (
        ReplyStatus.FAILED,
        "outcome_unknown",
    )
    assert (filas["old"].status, filas["old"].reason) == (ReplyStatus.SKIPPED, "expired")
    assert api.attempted == []


@pytest.mark.asyncio
async def test_comment_gone_counts_toward_the_streak(limpio: None, avisos: _Avisos) -> None:
    await _estado()
    comments = [
        _comment(f"c{n}", user=f"u{n}", at=NOW - timedelta(minutes=50 - n)) for n in range(4)
    ]
    api = _FakeApi([_media()], {"m1": comments})
    api.fail_all = CommentGone(100, "Invalid parameter")

    result = await _tic(api)

    assert result.stopped == "failure_streak"
    assert api.attempted == ["c0", "c1", "c2"]
    assert (await _filas())["c3"].status is ReplyStatus.PENDING


@pytest.mark.asyncio
async def test_not_sent_stops_the_tick_after_one_attempt(limpio: None, avisos: _Avisos) -> None:
    """One network drop must not burn an attempt on every pending row."""
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("c1", user="u1", at=NOW - timedelta(minutes=30)),
                _comment("c2", user="u2", at=NOW - timedelta(minutes=20)),
            ]
        },
    )
    api.fail_all = NotSent(0, "connect failed: nope")

    result = await _tic(api)

    assert result.stopped == "network"
    assert api.attempted == ["c1"]
    filas = await _filas()
    assert (filas["c1"].status, filas["c1"].attempts) == (ReplyStatus.PENDING, 1)
    assert (filas["c2"].status, filas["c2"].attempts) == (ReplyStatus.PENDING, 0)


@pytest.mark.asyncio
async def test_cap_counts_attempts_whose_outcome_is_unknown(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(get_settings(), "IG_COMMENT_DM_MAX_PER_HOUR", 2, raising=False)
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("c1", user="u1", at=NOW - timedelta(minutes=30)),
                _comment("c2", user="u2", at=NOW - timedelta(minutes=20)),
                _comment("c3", user="u3", at=NOW - timedelta(minutes=10)),
            ]
        },
    )
    api.errors["c1"] = SendOutcomeUnknown(0, "send outcome unknown: ReadTimeout()")

    result = await _tic(api)

    assert api.attempted == ["c1", "c2"]
    assert result.stopped == "cap"
    filas = await _filas()
    assert filas["c1"].last_attempt_at == NOW
    assert filas["c3"].status is ReplyStatus.PENDING
    assert len(avisos.con("freno")) == 1


@pytest.mark.asyncio
async def test_claim_is_compare_and_set(limpio: None, avisos: _Avisos) -> None:
    """A row another tick has already claimed is left to that tick."""
    await _estado()
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("c1", user="u1", at=NOW - timedelta(minutes=30)),
                _comment("c2", user="u2", at=NOW - timedelta(minutes=20)),
            ]
        },
    )

    async def otro_tic(comment_id: str) -> None:
        if comment_id == "c1":
            async with get_bypass_session_factory()() as db:
                await db.execute(
                    text(
                        "UPDATE instagram_comment_replies SET reason='sending' "
                        "WHERE comment_id='c2'"
                    )
                )
                await db.commit()

    api.before_send = otro_tic

    await _tic(api)

    assert api.attempted == ["c1"]
    fila = (await _filas())["c2"]
    assert (fila.status, fila.reason, fila.last_attempt_at) == (
        ReplyStatus.PENDING,
        "sending",
        None,
    )


@pytest.mark.asyncio
async def test_comment_exactly_at_since_is_answered(limpio: None, avisos: _Avisos) -> None:
    """Pinned: `commented_at >= since_at` counts. The switch was on at that instant."""
    await _estado(since=NOW - timedelta(hours=1))
    api = _FakeApi(
        [_media()],
        {
            "m1": [
                _comment("at", user="u1", at=NOW - timedelta(hours=1)),
                _comment(
                    "before", user="u2", at=NOW - timedelta(hours=1, microseconds=1)
                ),
            ]
        },
    )

    await _tic(api)

    assert [c for c, _ in api.sent] == ["at"]
    assert (await _filas())["before"].reason == "before_since"


@pytest.mark.asyncio
async def test_db_failure_after_an_accepted_send_is_never_resent(
    limpio: None, avisos: _Avisos, monkeypatch: pytest.MonkeyPatch
) -> None:
    """The crash window, end to end: the claim is on disk, the result is not."""
    await _estado()
    api = _FakeApi([_media()], {"m1": [_comment("c1")]})
    real_update = instagram_comments._update_row
    broken = {"left": 1}

    async def flaky(db, row_id, **values):
        if values.get("status") is ReplyStatus.SENT and broken["left"]:
            broken["left"] -= 1
            raise RuntimeError("database went away")
        return await real_update(db, row_id, **values)

    monkeypatch.setattr(instagram_comments, "_update_row", flaky)

    with pytest.raises(RuntimeError, match="database went away"):
        await _tic(api)

    fila = (await _filas())["c1"]
    assert (fila.status, fila.reason) == (ReplyStatus.PENDING, "sending")
    assert api.attempted == ["c1"]

    result = await _tic(api, NOW + timedelta(minutes=1))

    fila = (await _filas())["c1"]
    assert (fila.status, fila.reason) == (ReplyStatus.FAILED, "outcome_unknown")
    assert api.attempted == ["c1"], "a DM that Instagram accepted was sent again"
    assert result.failed == 1
