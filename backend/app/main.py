"""Eko AI Realtors — FastAPI entrypoint."""
from __future__ import annotations

import asyncio
import contextlib
import logging
from collections.abc import Iterator
from typing import Any

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import IntegrityError

from app.api.v1 import (
    analytics,
    auth,
    availability,
    console,
    content,
    conversations,
    discovery,
    health,
    inbox,
    leads,
    options,
    properties,
    public,
    render_jobs,
    team,
    visits,
)
from app.api.v1 import platform as platform_api
from app.api.v1 import settings as settings_api
from app.api.v1.auth import require_admin, require_auth
from app.api.v1.webhooks import email as email_webhook
from app.api.v1.webhooks import sms as sms_webhook
from app.api.v1.webhooks import voice as voice_webhook
from app.api.v1.webhooks import whatsapp as whatsapp_webhook
from app.config import Settings, get_settings
from app.logging_redact import install as install_log_redaction
from app.services.instagram_comments import TickResult, poll_and_reply

settings = get_settings()

logging.basicConfig(
    level=getattr(logging, settings.LOG_LEVEL.upper(), logging.INFO),
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
# Immediately after basicConfig, so no request can be logged before the guard is
# up: `httpx` writes the full request URL at INFO, and Telegram carries the bot
# token in the path. The doorbell of v0.67.10 leaked the live token into
# `docker logs` on its first send.
install_log_redaction()
logger = logging.getLogger(__name__)


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description=(
        "Backend for Eko AI Realtors — the on-prem AI agent for real-estate offices. "
        "WhatsApp 24/7 + lead capture + intent classification + visit booking."
    ),
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url=None,
    # The schema too. Gating only the UI left `/openapi.json` serving the full
    # route and model inventory the DEBUG gate exists to withhold — confirmed
    # 200 on the live host with DEBUG=false.
    openapi_url="/openapi.json" if settings.DEBUG else None,
)



class TenantMiddleware:
    """Pin the acting organization for the whole request.

    Deliberately raw ASGI rather than `@app.middleware("http")`. Starlette's
    BaseHTTPMiddleware runs the downstream app in a *separate* anyio task, so a
    ContextVar set before `call_next` never reaches the endpoint — the org would
    silently stay unset and every request would see zero rows under default-deny.
    A plain ASGI middleware awaits the app in the same task, so the value holds.

    Failing to resolve an org is not an error here: it leaves the value unset,
    and RLS turns that into no rows rather than into everyone's rows.
    """

    def __init__(self, app: Any) -> None:
        self.app = app

    async def __call__(self, scope: Any, receive: Any, send: Any) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        from starlette.requests import Request
        from starlette.responses import JSONResponse

        from app.api.v1.auth import _token_from_request
        from app.services.auth import token_is_impersonating, token_is_superuser
        from app.services.tenant_context import set_org_id
        from app.services.tenant_resolver import (
            TenantUnresolvable,
            active_orgs,
            needs_tenant,
            resolve_org_for_request,
        )

        path = scope.get("path", "")
        if not needs_tenant(path):
            set_org_id(None)
            await self.app(scope, receive, send)
            return
        try:
            token = _token_from_request(Request(scope))
        except Exception:  # noqa: BLE001 — a malformed header must not 500 the request
            token = None

        try:
            org_id = await resolve_org_for_request(path, token)
        except TenantUnresolvable as exc:
            # 503, not 500: the provider should retry, and the operator needs to
            # see this rather than discover it as another agency's leads.
            logger.error("request refused, no organization — %s", exc)
            await JSONResponse(
                {"detail": "tenant routing unavailable"}, status_code=503
            )(scope, receive, send)
            return

        # A token naming a suspended or deleted organization used to sail
        # through: reads returned nothing and writes 500'd on the RLS check.
        # Suspension has to end access, not just stop the background sweeps.
        #
        # Platform operators are exempt. Their token names organization 1 like
        # anyone else's, so suspending client zero — one PATCH, no confirmation
        # — used to 403 every subsequent request from that session including the
        # one that would un-suspend it, with no way back short of psql. An
        # operator's `su` claim is verified by the same signature as the org
        # claim, so trusting it here is not a downgrade.
        if (
            org_id is not None
            and not token_is_superuser(token)
            and not token_is_impersonating(token)
        ):
            status = (await active_orgs()).get(org_id)
            if status is None or status == "suspended":
                set_org_id(None)
                await JSONResponse(
                    {"detail": "organization is not active; sign in again"},
                    status_code=403,
                )(scope, receive, send)
                return

        set_org_id(org_id)
        await self.app(scope, receive, send)


@app.middleware("http")
async def _record_user_activity(request, call_next):
    """Best-effort per-user engagement tracking: after each authenticated request
    to a tracked /api/v1 section, upsert the session-email's UserActivity row. The
    shared office password (no email) is not tracked. Errors here never affect the
    response."""
    response = await call_next(request)
    try:
        from app.api.v1.auth import _token_from_request
        from app.db.base import get_session_factory
        from app.services.activity import client_ip, record_request, section_for_path
        from app.services.auth import decode_token

        path = request.url.path
        if section_for_path(path):  # only tracked dashboard sections
            payload = decode_token(_token_from_request(request))
            email = (payload or {}).get("email")
            if email:
                async with get_session_factory()() as session:
                    await record_request(
                        session,
                        email=email,
                        source=None,  # set at login; never overwrite here
                        path=path,
                        ip=client_ip(request),
                        user_agent=request.headers.get("user-agent"),
                    )
    except Exception as exc:  # noqa: BLE001 — never break a request for telemetry
        logger.debug("activity middleware skipped: %s", exc)
    return response


# Registered LAST on purpose. add_middleware prepends, so the last one added is
# the OUTERMOST — which is what TenantMiddleware has to be. Registered before
# _record_user_activity it ended up inside a BaseHTTPMiddleware, whose call_next
# runs downstream in a separate anyio task; the org bound there never propagated
# back out, so the activity middleware ran with no org and every insert into
# user_activity was rejected and swallowed.
app.add_middleware(TenantMiddleware)

# Nothing here reads a request body larger than a form submission, except the
# one route that imports a client's contact file. One route accepts bodies from
# anonymous callers, there is no reverse proxy — the Cloudflare tunnel points
# straight at uvicorn — and uvicorn imposes no limit of its own, so a 43 MB
# JSON body was accepted, parsed into Python objects and answered 200,
# retaining ~200 MB. A handful of concurrent ones OOMs the single worker and
# takes every tenant's dashboard down with it.
#
# Registered here, between TenantMiddleware and CORS, so the 413 is wrapped by
# CORS. Outside it, a browser saw a bare network error instead of a status it
# could report.
#
# The limit is per path, not global. A single global cap set tight enough for
# the public form silently broke `/api/v1/discovery/upload`, which documents
# FILE_IMPORT_MAX_MB (25 MB by default) and enforces it itself — a realtor's
# 750 KB contact export was refused with no diagnostic.
# Paths whose bodies this middleware must NOT buffer, with the ceiling above
# which it refuses outright. `/api/v1/discovery/upload` is a platform-operator
# file import that documents FILE_IMPORT_MAX_MB and enforces it itself.
#
# Exact match, not a prefix: `startswith` also exempted `/api/v1/discovery/
# uploadZZZ`, which is not a route, so an anonymous caller could make the
# worker buffer megabytes and then answer 404.
#
# And streamed rather than buffered. The exemption is evaluated before any
# authentication — middleware has no session — so buffering it meant an
# anonymous request could make the single worker hold 25 MB before
# `require_platform_admin` got to say 403. The route reads the body itself and
# checks the size, so passing it through costs one copy instead of three.
_STREAM_PATHS: dict[str, int] = {
    "/api/v1/discovery/upload": settings.FILE_IMPORT_MAX_MB * 1024 * 1024,
    # A phone clip. Both layers enforce the same cap and they are NOT redundant:
    # this one reads the declared Content-Length, which is what a browser always
    # sends and therefore the check that actually fires in production; the route
    # counts bytes as they arrive, which is the only guard against a chunked
    # body that declares no length at all. An audit found the commit that
    # lowered this cap claiming the route would be the one to answer. It is not,
    # for any real client — hence `limit_mb` in the 413 below.
    "/api/v1/content/upload": settings.CONTENT_UPLOAD_MAX_MB * 1024 * 1024,
    # The finished video coming back from the render machine. The job id is a
    # QUERY parameter and not part of the path precisely because this table is
    # matched exactly: a parametric path would never match, and the whole video
    # would be buffered in memory before the route saw a byte.
    "/api/v1/internal/render-jobs/result": settings.CONTENT_UPLOAD_MAX_MB * 1024 * 1024,
}
DEFAULT_MAX_BODY_BYTES = 256 * 1024


class BodySizeLimit:
    """Refuse an oversized body before anything materialises it.

    Buffers up to the limit and replays it, rather than letting the request
    through and trying to intercept the response: an ASGI app that has already
    started responding cannot be handed a second response, and the first
    version of this raised inside httpx on any chunked upload it tried to stop.
    """

    def __init__(self, app: object) -> None:
        self.app = app

    @staticmethod
    def _limit_for(path: str) -> int:
        return _STREAM_PATHS.get(path, DEFAULT_MAX_BODY_BYTES)

    @staticmethod
    def _streams(path: str) -> bool:
        return path in _STREAM_PATHS

    async def __call__(self, scope: dict, receive: object, send: object) -> None:
        if scope.get("type") != "http":
            await self.app(scope, receive, send)
            return

        from starlette.responses import JSONResponse

        limit = self._limit_for(scope.get("path", ""))

        declared = None
        for key, value in scope.get("headers", []):
            if key == b"content-length":
                try:
                    declared = int(value)
                except ValueError:
                    declared = None
                break
        if declared is not None and declared > limit:
            # `limit_mb` alongside the token, because THIS is the 413 a browser
            # actually gets. Any client that declares a Content-Length — which
            # is every `xhr.send(file)` — is refused here, before the route's
            # own check ever runs, so the route's message naming the cap is
            # unreachable for the product's only caller. Without a number here
            # the dashboard could only show the raw token `body_too_large`, in
            # English, to a bilingual user.
            await JSONResponse(
                # `max(1, …)`: integer division reports 0 MB for the 256 KB
                # default, and a limit of "0 MB" in a public response is a wrong
                # number, not a small one. Only the upload path reads this field
                # today, but the body is public on every route.
                {"detail": "body_too_large", "limit_mb": max(1, limit // (1024 * 1024))},
                status_code=413,
            )(scope, receive, send)
            return

        if self._streams(scope.get("path", "")):
            # Header-checked above, then handed through untouched. The route
            # owns this body; buffering it here would only add a copy an
            # unauthenticated caller could pay for.
            await self.app(scope, receive, send)
            return

        # Content-Length is a claim, not a measurement, and a chunked request
        # carries none at all. Count what actually arrives.
        chunks: list[bytes] = []
        pending: dict | None = None
        total = 0
        while True:
            message = await receive()
            if message.get("type") != "http.request":
                # A disconnect. Hand it to the app AS a disconnect — replaying
                # it as a complete short body made every hung-up request run to
                # completion, and turned a `ClientDisconnect` into a truncated
                # payload the handler then tried to parse.
                pending = message
                break
            total += len(message.get("body", b""))
            if total > limit:
                await JSONResponse(
                    # `max(1, …)`: integer division reports 0 MB for the 256 KB
                # default, and a limit of "0 MB" in a public response is a wrong
                # number, not a small one. Only the upload path reads this field
                # today, but the body is public on every route.
                {"detail": "body_too_large", "limit_mb": max(1, limit // (1024 * 1024))},
                    status_code=413,
                )(scope, receive, send)
                return
            chunks.append(message.get("body", b""))
            if not message.get("more_body", False):
                break

        body = b"".join(chunks)
        replayed = False

        async def replay() -> dict:
            nonlocal replayed
            if pending is not None:
                return pending
            if replayed:
                # Delegate, do not invent a disconnect. Whatever asks after the
                # body was handed over is a disconnect listener, and Starlette
                # runs one alongside every StreamingResponse: answering it with
                # `http.disconnect` immediately cancels the body generator, so
                # the client gets correct headers and ZERO bytes. That is how
                # the public media route came back 206 with an empty body. The
                # server knows when the client actually left; this does not.
                return await receive()
            replayed = True
            return {"type": "http.request", "body": body, "more_body": False}

        await self.app(scope, replay, send)


app.add_middleware(BodySizeLimit)

# CORS goes on LAST so it ends up OUTSIDE TenantMiddleware. The tenant layer
# answers some requests itself — 403 for a suspended organization, 503 when an
# inbound message cannot be attributed — and those short-circuit responses
# skipped CORS entirely while it was the inner layer. The browser then saw a
# network error instead of a readable status, so the dashboard could not tell
# the user their session had ended.
# CORS: dev allows localhost; production tightens via env.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routers
# Public / unauthenticated: health, webhooks (own signature auth), auth itself.
app.include_router(health.router, prefix="/api/v1", tags=["health"])
app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(whatsapp_webhook.router, prefix="/api/v1/webhooks", tags=["webhooks"])
app.include_router(email_webhook.router, prefix="/api/v1/webhooks", tags=["webhooks"])
app.include_router(sms_webhook.router, prefix="/api/v1/webhooks", tags=["webhooks"])
app.include_router(voice_webhook.router, prefix="/api/v1/webhooks", tags=["webhooks"])

# Nothing in this application reads a request body larger than a form
# submission, and one route accepts bodies from anonymous callers. There is no
# reverse proxy in front of uvicorn — the Cloudflare tunnel points straight at
# it — and uvicorn imposes no limit of its own, so a 43 MB JSON body was
# accepted, parsed into Python objects and answered 200, retaining ~200 MB for
# one request. A handful of concurrent ones OOMs the single worker and takes
# every tenant's dashboard down with it.
#
# Enforced at the ASGI layer so the body is refused BEFORE pydantic
# materialises it, and enforced on the stream as well as the header because
# Content-Length is a claim, not a measurement.
# The public capture form. Mounted with the webhooks rather than below with the
# dashboard API because it shares their contract, not the dashboard's: no
# session, and the organization resolved inside the handler from something in
# the request. It must never acquire `_auth` — the whole point is that a
# stranger on a landing page can reach it.
app.include_router(public.router, prefix="/api/v1/public", tags=["public"])

# Protected data API — require_auth is a no-op unless AUTH_ENABLED.
_auth = [Depends(require_auth)]
# Admin-only — settings + team management (hidden + 403 for members).
_admin = [Depends(require_admin)]
app.include_router(leads.router, prefix="/api/v1/leads", tags=["leads"], dependencies=_auth)
app.include_router(conversations.router, prefix="/api/v1/conversations", tags=["conversations"], dependencies=_auth)
app.include_router(inbox.router, prefix="/api/v1/inbox", tags=["inbox"], dependencies=_auth)
app.include_router(visits.leads_calendar_router, prefix="/api/v1", tags=["calendar"], dependencies=_auth)
app.include_router(visits.visits_router, prefix="/api/v1", tags=["visits"], dependencies=_auth)
app.include_router(settings_api.router, prefix="/api/v1/settings", tags=["settings"], dependencies=_admin)
app.include_router(team.router, prefix="/api/v1/team", tags=["team"], dependencies=_admin)
# Platform operator only — creating/suspending tenants and entering them.
# Its own require_platform_admin dependency is the gate; _admin would let any
# client agency's admin in.
app.include_router(platform_api.router, prefix="/api/v1/platform", tags=["platform"])
app.include_router(options.router, prefix="/api/v1/options", tags=["options"], dependencies=_auth)
app.include_router(properties.router, prefix="/api/v1/properties", tags=["properties"], dependencies=_auth)
app.include_router(properties.lead_matches_router, prefix="/api/v1", tags=["properties"], dependencies=_auth)
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["analytics"], dependencies=_auth)
# Under `_auth`, not `_admin`: /me is what every member uses. The team view
# inside it carries its own require_admin.
app.include_router(availability.router, prefix="/api/v1/availability", tags=["availability"], dependencies=_auth)
app.include_router(console.router, prefix="/api/v1/console", tags=["console"], dependencies=_auth)
app.include_router(content.router, prefix="/api/v1/content", tags=["content"], dependencies=_auth)
# No session dependency: the caller is a process on the render machine, not a
# person. Its guard is `require_worker_token`, attached inside the module, and
# an unset token closes the queue with 503 rather than opening it.
app.include_router(render_jobs.router, prefix="/api/v1/internal/render-jobs", tags=["render"])
app.include_router(discovery.router, prefix="/api/v1/discovery", tags=["discovery"], dependencies=_auth)


# These three run IN the web process, which pins the app to a single uvicorn
# worker. Under `--workers N` each one would sweep every organization
# independently: N copies of every nurture SMS and email to the same lead, and N
# concurrent listings syncs. Nothing enforces the constraint at runtime, so it
# is written here, where someone reaching for --workers will be looking.
#
# The org-status cache in tenant_resolver has the same shape — invalidation is
# per process — but its window is 15 seconds and self-healing, which is minor
# next to duplicate outbound messages. Going multi-worker means moving these
# loops behind a leader lock or into their own service first.
_followups_task: asyncio.Task | None = None
_enrichment_task: asyncio.Task | None = None
_content_studio_task: asyncio.Task | None = None
_content_render_task: asyncio.Task | None = None
_content_publish_task: asyncio.Task | None = None
_instagram_task: asyncio.Task | None = None
_content_window_task: asyncio.Task | None = None
_content_metrics_task: asyncio.Task | None = None
_buffer_metrics_task: asyncio.Task | None = None
_delivery_retry_task: asyncio.Task | None = None
_listings_sync_task: asyncio.Task | None = None
_llm_monitor_task: asyncio.Task | None = None


async def _followups_loop() -> None:
    """Background worker: periodically send due nurture follow-ups (Phase 10)."""
    from app.services.followups import process_due_followups
    from app.services.tenant_context import run_for_every_org

    interval = max(30, settings.FOLLOWUPS_INTERVAL_SECONDS)
    while True:
        try:
            await asyncio.sleep(interval)
            # Per org, not once globally: a worker with no org bound sees zero
            # rows under default-deny RLS and would run forever doing nothing.
            await run_for_every_org(process_due_followups)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Follow-ups worker tick failed: %s", exc)


async def _llm_monitor_loop() -> None:
    """Background worker: keep measuring the LLM safety net, and say when it moves.

    The startup probe answers "is the net there?" once. This answers it again,
    because the failure it guards against is silent decay — a model deleted, a
    docker subnet reassigned, a service that did not come back after a reboot.
    Cheap enough to run often (a local /api/tags listing, no model load); the
    thing that has to stay rare is the email, and that rareness lives in
    `run_monitor_tick`, not in this interval.
    """
    from app.services.buffer_watch import run_buffer_watch_tick
    from app.services.fair_housing_watch import run_fair_housing_tick
    from app.services.landing_analytics import (
        classify_datacenter_visits,
        classify_paired_link_checks,
        classify_publish_previews,
        purge_landing_events,
    )
    from app.services.llm_monitor import run_monitor_tick
    from app.services.render_watch import run_render_watch_tick
    from app.services.tenant_context import run_for_every_org

    interval = max(60, settings.LLM_MONITOR_INTERVAL_SECONDS)
    while True:
        try:
            await asyncio.sleep(interval)
            app.state.llm_fallback = await run_monitor_tick()
            await run_render_watch_tick()
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 — a watchdog that dies is worse than none
            logger.error("LLM monitor tick failed: %s", exc)

        # Rides this loop rather than owning one: same cadence, same "tell the
        # operator once, on a change" contract, and no second task to register,
        # cancel and forget to cancel. Its own try/except, so that a failure in
        # either watch neither hides nor is misattributed to the other — the
        # first version logged "LLM monitor tick failed" for a fair-housing
        # exception and pointed the operator at the wrong module.
        try:
            await run_fair_housing_tick()
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 — same reason as above
            logger.error("Fair Housing watch tick failed: %s", exc)

        # Buffer refusing the token looked like a quiet week for five days
        # (26-sep to 3-oct): the queue inside Buffer kept posting while nothing
        # new reached it. The tick never raises; the try is for symmetry with
        # the others, so a fault here is never logged under their names.
        try:
            await run_buffer_watch_tick()
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 — same reason as above
            logger.error("Buffer watch tick failed: %s", exc)

        # Also rides this loop, and for the plainest of reasons: a DELETE of
        # rows older than a quarter, on an indexed column, in a table that a
        # marketing page writes a handful of rows into per visit. A dedicated
        # task for that would be more machinery than the work. Per-org because
        # the table is under RLS and a sweep with no organization bound would
        # match nothing at all.
        try:
            await run_for_every_org(purge_landing_events)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 — same reason as above
            logger.error("Landing events purge failed: %s", exc)

        # And the same again for the classifier, which is the other half of
        # keeping that table honest: the purge bounds what it costs, this
        # bounds what it claims. It has to run late rather than at ingest —
        # at the moment the beacon lands, a preview fetch and a person who
        # has not scrolled yet are the same row — so a periodic sweep is not
        # a shortcut here, it is the only place the evidence exists.
        try:
            await run_for_every_org(classify_publish_previews)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 — same reason as above
            logger.error("Landing traffic classification failed: %s", exc)

        # The pairing rule, BEFORE the data-centre one, and the order is the
        # rule rather than a detail. This one needs BOTH halves of a pair to
        # still be `unknown`; the data-centre rule is looser on the same rows —
        # a listed city and no scroll, with nothing said about clicks or forms
        # — so running it first takes one half and leaves the other orphaned,
        # `unknown` for ever with no partner left to pair with. Marked whole or
        # not at all. Both write `automated`, so the funnel counts the same
        # either way; only the recorded reason differs.
        #
        # Its own try, for the reason the fair-housing watch has one: a failure
        # here must not be reported as, or hide, a failure of the sweep before
        # it. Different evidence again — two visits in two cities following the
        # same link within a minute, neither of which did anything.
        try:
            await run_for_every_org(classify_paired_link_checks)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 — same reason as above
            logger.error("Paired link-check classification failed: %s", exc)

        # The second classifier, in its own try for the reason the fair-housing
        # watch has one: a failure here must not be reported as, or hide, a
        # failure of the preview sweep. Different rule, different evidence — a
        # data-centre city that scrolled nothing, rather than a visit landing
        # within ninety seconds of its own publication.
        try:
            await run_for_every_org(classify_datacenter_visits)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 — same reason as above
            logger.error("Data-centre traffic classification failed: %s", exc)



async def _content_studio_loop() -> None:
    """Background worker: the daily generated drafts (v0.53), and the
    corrections owed to rejections that already happened.

    Hourly tick rather than a daily one, but the writer self-limits by the
    per-day cap, so a restart never doubles the day's output and a failed tick
    is retried within the hour instead of tomorrow.
    """
    from app.services.content_corrections import correct_rejected
    from app.services.content_writer import generate_draft
    from app.services.tenant_context import run_for_every_org

    interval = max(300, settings.CONTENT_STUDIO_INTERVAL_SECONDS)
    while True:
        try:
            await asyncio.sleep(interval)
        except asyncio.CancelledError:
            raise
        # Corrections BEFORE new drafts, and in their own guard. Before,
        # because a rejection is a piece of work somebody is waiting on and a
        # new draft is not; separately, because these two spend from different
        # budgets and a provider outage in one is no reason for the other not
        # to run. The neighbouring loop learned that the expensive way: one
        # classifier failing took its two siblings with it.
        try:
            await run_for_every_org(correct_rejected)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Content corrections tick failed: %s", exc)
        try:
            await run_for_every_org(generate_draft)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Content studio tick failed: %s", exc)


async def _content_render_loop() -> None:
    """Background worker: lane A renders (v0.54). One clip at a time — ffmpeg
    saturates the cores it gets, so parallel renders are one render at half
    speed twice."""
    from app.services.content_render import enqueue_generated, render_pending
    from app.services.tenant_context import run_for_every_org

    interval = max(60, settings.CONTENT_RENDER_INTERVAL_SECONDS)
    while True:
        try:
            await asyncio.sleep(interval)
            await run_for_every_org(render_pending)
            # Lane B: a written script becomes a video BEFORE a person
            # approves, so what they approve is the video itself. Inert unless
            # the worker is enabled — there is nothing here that can build one.
            await run_for_every_org(enqueue_generated)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Content render tick failed: %s", exc)


async def _content_publish_loop() -> None:
    """Background worker: approved pieces go to the channels (v0.65).

    Every piece it touches was approved by a person, and `publish_piece`
    re-checks that under a lock before anything leaves — the loop's job is
    timing, never permission.
    """
    from app.services.buffer_publisher import publish_approved
    from app.services.tenant_context import run_for_every_org

    interval = max(60, settings.CONTENT_PUBLISH_INTERVAL_SECONDS)
    while True:
        try:
            await asyncio.sleep(interval)
            await run_for_every_org(publish_approved)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Content publish tick failed: %s", exc)


#: Normal outcomes of a tick that deserve a WARNING, once per change of value.
_IG_WARN_STOPS = frozenset(
    {"token_dead", "fair_housing", "bad_template", "no_brokerage", "messaging_disabled",
     "failure_streak", "network", "read_failed", "rate_limited"}
)
_ig_last_stopped: dict[int, str | None] = {}
#: Base of the per-org advisory lock key: first 8 bytes of sha256 of this name.
_IG_LOCK_NAME = "instagram_comment_dm"


def _ig_lock_key(org_id: int) -> int:
    """Fixed int64 per org: sha256(name)[:8] as signed int64, plus org id, wrapped."""
    import hashlib

    base = int.from_bytes(hashlib.sha256(_IG_LOCK_NAME.encode()).digest()[:8], "big")
    key = (base + org_id) % (1 << 64)
    return key - (1 << 64) if key >= (1 << 63) else key


def _log_instagram_tick(org_id: int, result: TickResult) -> None:
    if result.sent > 0 or result.failed > 0:
        logger.info(
            "Instagram comment DM tick: seen=%d sent=%d skipped=%d failed=%d pending=%d",
            result.seen, result.sent, result.skipped, result.failed, result.pending,
        )
    if result.stopped in _IG_WARN_STOPS and result.stopped != _ig_last_stopped.get(org_id):
        logger.warning("Instagram comment DM worker stopped this tick: %s", result.stopped)
    _ig_last_stopped[org_id] = result.stopped


async def instagram_tick_for_org(db: Any) -> None:
    """One org's tick, serialized by a session-level Postgres advisory lock.

    The lock lives on its own autocommit connection, not on `db`: an AsyncSession
    hands its connection back to the pool at every commit, and `poll_and_reply`
    commits several times, so a lock taken through `db` would leak or be unlocked
    from a different connection. A second tick for the same org skips.
    """
    from sqlalchemy import text

    from app.db.base import get_engine
    from app.services.tenant_context import get_org_id

    org_id = get_org_id()
    if org_id is None:
        return
    key = _ig_lock_key(org_id)
    async with get_engine().connect() as lock_conn:
        await lock_conn.execution_options(isolation_level="AUTOCOMMIT")
        got = (
            await lock_conn.execute(text("SELECT pg_try_advisory_lock(:k)"), {"k": key})
        ).scalar()
        if not got:
            logger.info("Instagram comment DM tick skipped for org %s: previous tick still running", org_id)
            return
        try:
            _log_instagram_tick(org_id, await poll_and_reply(db))
        finally:
            try:
                released = (
                    await lock_conn.execute(text("SELECT pg_advisory_unlock(:k)"), {"k": key})
                ).scalar()
            except BaseException:
                # The pool does not release advisory locks on reset. Invalidating
                # closes the backend, and Postgres drops the lock with it.
                logger.warning(
                    "Instagram tick lock for org %s: unlock failed, dropping the connection",
                    org_id,
                )
                await lock_conn.invalidate()
                raise
            if not released:
                logger.warning("Instagram tick lock for org %s was not held at unlock", org_id)


async def _instagram_comments_loop() -> None:
    """Background worker: comment "HOME" on our posts gets one DM.

    Every outcome of `poll_and_reply` is normal, including its `stopped`
    reasons; only an exception here is an error, and it costs one tick.
    """
    from app.services.tenant_context import run_for_every_org

    interval = max(30, settings.IG_COMMENT_POLL_SECONDS)
    for wait in _waits(interval):
        try:
            await asyncio.sleep(wait)
            await run_for_every_org(instagram_tick_for_org)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Instagram comment DM tick failed: %s", exc)


def start_instagram_worker() -> asyncio.Task | None:
    """Start the loop, or say why not. Never starts it half-configured."""
    if not settings.IG_COMMENT_DM_ENABLED:
        return None
    if not settings.IG_ACCESS_TOKEN or not settings.IG_USER_ID:
        logger.error(
            "IG_COMMENT_DM_ENABLED is on but IG_ACCESS_TOKEN or IG_USER_ID is empty: "
            "the Instagram comment DM worker is NOT started"
        )
        return None
    task = asyncio.create_task(_instagram_comments_loop())
    logger.info(
        "Instagram comment DM worker started (every %ds, cap %d/h)",
        max(30, settings.IG_COMMENT_POLL_SECONDS),
        settings.IG_COMMENT_DM_MAX_PER_HOUR,
    )
    return task


async def _content_window_loop() -> None:
    """Background worker: piezas que entraron en su ventana sin aprobar (v0.96).

    Su propio bucle y no un anadido al de publicacion: aquel se para en seco
    cuando `CONTENT_PUBLISH_ENABLED` esta apagado o falta una credencial, y es
    precisamente entonces cuando mas falta hace saber que la cola se quedo sin
    aprobar. Horario porque compara FECHAS.
    """
    from app.services.content_window_alert import alert_due_windows
    from app.services.tenant_context import run_for_every_org

    interval = max(300, settings.CONTENT_WINDOW_ALERT_INTERVAL_SECONDS)
    while True:
        try:
            await asyncio.sleep(interval)
            await run_for_every_org(alert_due_windows)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Content window tick failed: %s", exc)


#: How long a once-a-day worker waits after boot before its first pass. Waiting
#: the whole interval first meant a deploy restarted its clock from zero, so the
#: 24-hour Buffer pass could only run after a full day without a deploy.
FIRST_PASS_AFTER_BOOT_SECONDS = 300


def _waits(interval: int) -> Iterator[int]:
    yield min(FIRST_PASS_AFTER_BOOT_SECONDS, interval)
    while True:
        yield interval


async def _content_metrics_loop() -> None:
    """Background worker: how many people watched what we published (v0.78).

    Six-hourly by default rather than hourly. The counters move slowly after
    the first day, one reading is kept per day anyway, and the quota is a
    shared daily budget — asking more often buys nothing and spends something.
    """
    from app.services.tenant_context import run_for_every_org
    from app.services.video_metrics import snapshot_youtube

    interval = max(3600, settings.CONTENT_METRICS_INTERVAL_SECONDS)
    for wait in _waits(interval):
        try:
            await asyncio.sleep(wait)
            await run_for_every_org(snapshot_youtube)
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Content metrics tick failed: %s", exc)


async def _buffer_metrics_loop() -> None:
    """Background worker: TikTok and Instagram counts, through Buffer (v0.125).

    Its own loop rather than a branch of the six-hourly one above, because the
    right cadence is different and hiding that inside a shared tick is how a
    quota gets spent four times over for the same number. Buffer refreshes
    these about once a day; see `CONTENT_BUFFER_METRICS_INTERVAL_SECONDS`.

    A failure costs the pass, never the process: the next one asks again, and
    nothing was written for the posts it could not read.

    The same daily tick asks Buffer about the FUTURE queued posts
    (`forget_deleted_future`), in its own guard: a metrics read that fails is no
    reason to keep a day that somebody freed in Buffer looking taken. And about
    the recent FAILED posts (`recover_resent_failures`), so one the owner sent
    again from inside Buffer is recorded as published instead of failed for ever.
    """
    from app.services.buffer_publisher import forget_deleted_future, recover_resent_failures
    from app.services.tenant_context import run_for_every_org
    from app.services.video_metrics import snapshot_buffer

    interval = max(3600, settings.CONTENT_BUFFER_METRICS_INTERVAL_SECONDS)
    for wait in _waits(interval):
        await asyncio.sleep(wait)
        for job in (snapshot_buffer, forget_deleted_future, recover_resent_failures):
            try:
                await run_for_every_org(job)
            except asyncio.CancelledError:
                raise
            except Exception as exc:  # noqa: BLE001
                logger.error("Buffer daily tick failed in %s: %s", job.__name__, exc)


async def _enrichment_loop() -> None:
    """Background worker: enrich discovery leads server-side so it never depends on
    the browser. Backfills leads that predate classification / were skipped on re-import."""
    from app.services.enrichment import enrich_pending_leads
    from app.services.tenant_context import run_for_every_org

    interval = max(30, settings.ENRICHMENT_INTERVAL_SECONDS)
    # Accumulated across organizations. Keeping only the last org's result meant
    # a tenant that enriched ten leads was invisible if the next enriched none,
    # and with zero active orgs the value stayed None and the tick raised.
    totals: dict[str, int] = {}

    async def _enrich_one_org(session) -> None:
        one = await enrich_pending_leads(session, limit=10)
        for key, value in one.items():
            if isinstance(value, int):
                totals[key] = totals.get(key, 0) + value

    while True:
        try:
            await asyncio.sleep(interval)
            # Per org, for the same reason as the follow-ups worker.
            await run_for_every_org(_enrich_one_org)
            if totals.get("enriched"):
                logger.info(
                    "Enrichment worker: enriched %d discovery lead(s) across all orgs",
                    totals["enriched"],
                )
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Enrichment worker tick failed: %s", exc)
        finally:
            # In `finally`, so a raising tick does not carry its counts into the
            # next one and report them again.
            totals.clear()


async def _delivery_retry_loop() -> None:
    """Send again the replies whose first attempt did not land.

    Every channel adapter is a single POST. Before this, a Meta 503 or a Twilio
    429 stamped the message FAILED and nothing ever looked at it again — the
    AI's answer to a lead who wrote at midnight was simply gone, with a status
    column as the only trace.
    """
    from app.services.delivery import retry_pending_sends
    from app.services.tenant_context import run_for_every_org

    interval = max(30, settings.DELIVERY_RETRY_INTERVAL_SECONDS)
    totals: dict[str, int] = {}

    async def _retry_one_org(session) -> None:
        one = await retry_pending_sends(session, limit=20)
        for key, value in one.items():
            totals[key] = totals.get(key, 0) + value

    while True:
        try:
            await asyncio.sleep(interval)
            await run_for_every_org(_retry_one_org)
            if totals.get("sent") or totals.get("failed"):
                logger.info(
                    "Delivery retry: %d resent, %d still failing across all orgs",
                    totals.get("sent", 0),
                    totals.get("failed", 0),
                )
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Delivery retry tick failed: %s", exc)
        finally:
            totals.clear()


async def _listings_sync_loop() -> None:
    """Background worker: replicate the MLS feed (RESO / MLS Grid) into `properties`
    on an interval. No-ops with a one-time warning if a real feed is selected but the
    RESO credentials are missing, so it never spins on errors before the token exists."""
    from app.db.base import get_session_factory
    from app.services.listings import sync_listings

    if not settings.LISTINGS_SIMULATED and (
        not settings.RESO_BASE_URL or not settings.RESO_ACCESS_TOKEN
    ):
        logger.warning(
            "Listings sync worker enabled but RESO_BASE_URL/RESO_ACCESS_TOKEN are unset "
            "(LISTINGS_SIMULATED=false) — worker idle until the feed is configured."
        )
        return

    interval = max(60, settings.LISTINGS_SYNC_INTERVAL_SECONDS)
    Session = get_session_factory()
    while True:
        try:
            await asyncio.sleep(interval)
            async with Session() as session:
                result = await sync_listings(session)
            if result["total"]:
                logger.info(
                    "Listings sync worker: %d created, %d updated",
                    result["created"],
                    result["updated"],
                )
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            logger.error("Listings sync worker tick failed: %s", exc)


async def _seed_admin_users() -> None:
    """Ensure each GOOGLE_ADMIN_EMAILS entry exists as an admin in allowed_users so
    bootstrap admins show up in the Team list. Idempotent; promotes an existing row
    to admin if needed. Best-effort — never blocks startup."""
    from sqlalchemy import select

    from app.db.base import get_bypass_session_factory
    from app.models import AllowedUser
    from app.models.organization import DEFAULT_ORG_ID
    from app.services.auth import ROLE_ADMIN

    pinned = settings.google_admin_emails_list
    if not pinned:
        return
    # Bypass: this runs at startup with no request and therefore no org, so an
    # RLS-enforcing session would find no rows and re-insert a duplicate on
    # every boot. The failure was invisible — the exception is swallowed by the
    # caller, so GOOGLE_ADMIN_EMAILS simply never reached the Team list.
    Session = get_bypass_session_factory()
    async with Session() as session:
        for email in pinned:
            # Scoped to the default org on purpose. This runs on a bypass
            # session, so an unfiltered lookup found the row wherever it lived
            # and promoted it — an operator email that a client agency had added
            # to their own team silently became an admin INSIDE that agency,
            # counted by their "cannot remove the last admin" guard. The
            # operator meanwhile signs into org 1 and never sees it.
            row = (
                await session.execute(
                    select(AllowedUser).where(
                        AllowedUser.email == email,
                        AllowedUser.org_id == DEFAULT_ORG_ID,
                    )
                )
            ).scalar_one_or_none()
            if row is None:
                # org_id explicit: a bypass session skips the before_flush stamp.
                session.add(
                    AllowedUser(
                        email=email,
                        role=ROLE_ADMIN,
                        added_by="bootstrap",
                        org_id=DEFAULT_ORG_ID,
                    )
                )
            elif row.role != ROLE_ADMIN:
                row.role = ROLE_ADMIN
            # Commit per email. Email is globally unique, so one address a
            # client agency already claimed used to roll back the whole batch
            # and no pinned admin was seeded at all — swallowed as a warning.
            try:
                await session.commit()
            except IntegrityError:
                await session.rollback()
                logger.warning(
                    "Bootstrap admin %s is already registered to another "
                    "organization and was not seeded",
                    email,
                )



async def _schema_is_empty() -> bool:
    """Whether `organizations` does not exist — i.e. migrations have not run.

    The distinction matters because an unreadable org count means two opposite
    things. Before migrations it means the install is new and there is nothing
    to isolate. Afterwards it means the session that is supposed to bypass RLS
    came back empty, which is the failure the checks exist for.
    """
    try:
        from sqlalchemy import text

        from app.db.base import get_bypass_engine

        async with get_bypass_engine().connect() as conn:
            found = (
                await conn.execute(text("SELECT to_regclass('public.organizations')"))
            ).scalar()
        return found is None
    except Exception:  # noqa: BLE001 — cannot prove it is new, so assume it is not
        return False



async def _startup_isolation_state() -> tuple[bool, list[int], bool]:
    """Probe the three facts the startup refusals are made of.

    Returns (row-level security is not being enforced, the organizations that
    can take traffic, whether that list could be read at all). A function
    rather than inline code so the dangerous combinations can be tested without
    booting a container — the version of this that lived inline shipped twice
    with the wrong condition.
    """
    # How many organizations can actually take traffic — the demo org and any
    # suspended tenant do not count, which is why a plain COUNT(*) was the wrong
    # test: every install has the demo org, so it always read as "more than one".
    org_count_known = True
    try:
        from app.services.tenant_resolver import active_orgs, routable_candidates

        real_orgs = routable_candidates(await active_orgs())
    except Exception as exc:  # noqa: BLE001 — handled below, not swallowed
        # Emphatically not `debug`. This probe runs on the bypass session; if
        # that role does not in fact bypass RLS, default-deny returns no rows
        # and an empty list silently disabled BOTH refusals below — a green
        # boot with RLS off and every agency sharing one dataset.
        real_orgs = []
        org_count_known = await _schema_is_empty()
        if org_count_known:
            # A first boot, before `alembic upgrade` has run. `organizations`
            # does not exist yet, so "no agencies" is the truth rather than a
            # symptom. Refusing here would be fatal in a way nothing could
            # recover: migrations run *after* the container starts, so a
            # crash-loop means the migration that creates the RLS role can
            # never run, and the documented install has no way out.
            logger.info("no organizations table yet; first boot before migrations")
        else:
            logger.error("could not count active organizations: %s", exc)

    # Assert the two database roles are what the isolation design assumes. Both
    # failure modes are silent: an app role that bypasses RLS isolates nothing,
    # and a bypass role that does NOT bypass makes every login deny and every
    # worker sweep zero organizations, with nothing in the logs either way.
    rls_is_off = False
    try:
        from sqlalchemy import text

        from app.db.base import get_bypass_engine, get_engine

        async with get_engine().connect() as conn:
            app_role = (
                await conn.execute(
                    text(
                        "SELECT rolsuper, rolbypassrls FROM pg_roles WHERE rolname = current_user"
                    )
                )
            ).one()
        if app_role.rolsuper or app_role.rolbypassrls:
            message = (
                "🔴 DATABASE_URL_APP connects as a superuser or a BYPASSRLS role. "
                "Row-level security is NOT being enforced and every agency can "
                "read every other agency's data. Point it at a role created with "
                "NOSUPERUSER NOBYPASSRLS."
            )
            # A log line was not enough. `db/base.py` falls back to DATABASE_URL
            # when DATABASE_URL_APP is blank, and that role owns the tables — so
            # one empty environment variable turns every endpoint into a
            # cross-tenant read and write, with this line as the only trace.
            # Refuse to serve more than one agency in that state; a
            # single-customer install has nothing to separate, so it may run.
            rls_is_off = True
            logger.error(message)

        async with get_bypass_engine().connect() as conn:
            bypass_role = (
                await conn.execute(
                    text(
                        "SELECT rolsuper, rolbypassrls FROM pg_roles WHERE rolname = current_user"
                    )
                )
            ).one()
        if not (bypass_role.rolsuper or bypass_role.rolbypassrls):
            logger.error(
                "🔴 The bypass connection cannot bypass RLS. Login will deny every "
                "user and the background workers will process zero organizations, "
                "both silently. Set DATABASE_URL_BYPASS to a role with BYPASSRLS."
            )
    except Exception as exc:  # noqa: BLE001 — a check must not block startup
        logger.warning("database role check skipped: %s", exc)
    return rls_is_off, real_orgs, org_count_known


def _must_refuse_to_serve(
    rls_is_off: bool, real_orgs: list[int], org_count_known: bool
) -> bool:
    """Whether starting up would put agencies inside each other's data.

    A function, not an inline condition, so it can be tested without standing
    up a second database. Two ways to get here: RLS is off and more than one
    agency is active, or RLS is off and we could not find out how many there
    are — which is itself a symptom, since the count is read on the session
    that is supposed to bypass RLS.
    """
    if not rls_is_off:
        return False
    return len(real_orgs) > 1 or not org_count_known


def unguarded_channels(s: Settings) -> dict[str, bool]:
    """Channel → whether an inbound POST would skip signature verification.

    Pulled out of the startup so it can be tested. Inside `_startup` it sits in
    a try/except that logs and continues — correct, because a config check must
    not block a boot, but it also means a mutation of this mapping could not be
    caught from there: the exception path silently produced an empty result.

    `whatsapp` is AND-ed with WHATSAPP_ENABLED because a disabled channel is not
    an injection vector whatever its simulation flag says — the webhook answers
    404 before it reaches verification. Reading the flag alone would crash-loop
    an install that has a legacy whatsapp route and has correctly switched the
    channel off, which is the same mistake as refusing a working one.
    """
    return {
        "sms": s.SMS_SIMULATED,
        "whatsapp": s.WHATSAPP_ENABLED and s.WHATSAPP_SIMULATED,
        "email": s.EMAIL_SIMULATED,
        "voice": s.VOICE_SIMULATED,
    }


async def _whatsapp_credentials_are_routed() -> bool:
    """True if some org supplies its own WhatsApp credentials via channel_routes.

    Without this the guard below reads only the GLOBAL `.env` values and would
    refuse to boot a multi-tenant install that is correctly configured
    per-organization — the shape `channel_routes.credential_ref` exists for.
    Refusing a working configuration is its own outage, so the check has to
    know about the mechanism it is guarding.
    """
    try:
        from sqlalchemy import text as _text

        from app.db.base import get_bypass_session_factory

        async with get_bypass_session_factory()() as session:
            found = await session.execute(
                _text(
                    "SELECT 1 FROM channel_routes "
                    "WHERE channel = 'whatsapp' AND credential_ref IS NOT NULL "
                    "LIMIT 1"
                )
            )
            return found.first() is not None
    except Exception:  # noqa: BLE001
        # No table yet (first boot, before migrations), or the probe failed.
        # Fall back to the strict reading: an install that cannot be shown to
        # have routed credentials is treated as relying on the globals.
        return False


def whatsapp_is_half_configured(s: Settings, *, credentials_are_routed: bool = False) -> str | None:
    """The reason WhatsApp must not start, or None.

    `WHATSAPP_SIMULATED` gates two unrelated things: whether outbound goes to
    Meta, and whether inbound webhooks are HMAC-verified. Turning simulation
    off therefore does not mean "go live" — with an empty app secret it means
    every inbound POST is rejected 403, Meta retries for days and then disables
    the subscription, and the only startup line that mentioned WhatsApp at all
    has just disappeared because simulation is off. The install ends up quieter
    and more broken than before.

    So the half-configured state is refused at boot rather than discovered from
    a customer saying their messages stopped arriving.
    """
    if not s.WHATSAPP_ENABLED or s.WHATSAPP_SIMULATED:
        return None
    if credentials_are_routed:
        # Per-org configuration in `channel_routes`. The globals are allowed to
        # be empty in that shape, and `_validate_refs` covers those rows.
        return None
    missing = [
        name
        for name, value in (
            ("WHATSAPP_APP_SECRET", s.WHATSAPP_APP_SECRET),
            ("WHATSAPP_ACCESS_TOKEN", s.WHATSAPP_ACCESS_TOKEN),
            ("WHATSAPP_PHONE_NUMBER_ID", s.WHATSAPP_PHONE_NUMBER_ID),
        )
        if not (value or "").strip()
    ]
    if not missing:
        return None
    return (
        "WhatsApp is enabled with live sending but " + ", ".join(missing) + " "
        + ("is" if len(missing) == 1 else "are")
        + " empty. Without the app secret every inbound webhook returns 403 "
        "until Meta disables the subscription; without the token and phone "
        "number id nothing can be sent. Set them, or set WHATSAPP_SIMULATED=true, "
        "or set WHATSAPP_ENABLED=false."
    )


@app.on_event("startup")
async def _startup() -> None:
    logger.info(
        "Eko AI Realtors %s starting · env=%s · LLM primary=%s fallback=%s",
        settings.APP_VERSION, settings.APP_ENV, settings.LLM_PRIMARY, settings.LLM_FALLBACK,
    )
    try:
        await _seed_admin_users()
    except Exception as exc:  # noqa: BLE001
        logger.warning("Bootstrap admin seed skipped: %s", exc)
    from app.models.organization import DEFAULT_ORG_ID

    rls_is_off, real_orgs, org_count_known = await _startup_isolation_state()


    # The public capture form is the one route an anonymous stranger can write
    # through, so whether its strongest defence is on belongs in the startup
    # log next to the rest of the security posture — not left for someone to
    # infer from an empty variable.
    if not (settings.TURNSTILE_SECRET or "").strip():
        logger.warning(
            "⚠️  TURNSTILE_SECRET is empty — POST /api/v1/public/leads accepts "
            "submissions with no captcha. The honeypot, the per-IP limit and "
            "the global ceiling still apply, but a determined script outspends "
            "all three. Set it (and NEXT_PUBLIC_TURNSTILE_SITE_KEY, which must "
            "be baked into the frontend build) before advertising the form."
        )

    if settings.GOOGLE_ALLOWED_DOMAIN or settings.google_allowed_emails_list:
        logger.warning(
            "⚠️  GOOGLE_ALLOWED_DOMAIN / GOOGLE_ALLOWED_EMAILS grant member access "
            "to the DEFAULT organization only — they predate multi-tenancy and have "
            "no per-org equivalent. A value left over from a single-tenant install "
            "hands everyone who matches it access to client zero's leads. Manage "
            "access through Settings → Team instead."
        )

    # How many organizations can actually take traffic — the demo org and any
    # suspended tenant do not count, which is why a plain COUNT(*) was the wrong
    # test: every install has the demo org, so it always read as "more than one".
    if settings.AUTH_ENABLED:
        # Checked at boot, not at first login. `_secret()` raises on use and
        # `decode_token` calls it on every request — so a deployment with this
        # unset booted green, kept /api/v1/health green (it needs no tenant),
        # and 500'd every authenticated request. A healthcheck-driven rollout
        # would have reported success while the product was entirely down.
        #
        # The length floor matters as much as the presence: this key alone
        # authenticates the platform-operator claim and the organization claim,
        # so AUTH_SECRET=changeme is a forgeable `su` with nothing underneath.
        if not settings.AUTH_SECRET:
            raise RuntimeError(
                "AUTH_ENABLED is true but AUTH_SECRET is not set. Session tokens "
                "carry the acting organization and the platform-operator claim, "
                "and the key is deliberately no longer derived from "
                "DASHBOARD_PASSWORD. Generate one: openssl rand -hex 32"
            )
        if len(settings.AUTH_SECRET) < 32:
            raise RuntimeError(
                f"AUTH_SECRET is {len(settings.AUTH_SECRET)} characters long. It "
                "is the only thing between a stranger and a forged "
                "platform-operator token; use at least 32. openssl rand -hex 32"
            )

    half_configured = whatsapp_is_half_configured(
        settings,
        credentials_are_routed=(
            await _whatsapp_credentials_are_routed()
            if settings.WHATSAPP_ENABLED and not settings.WHATSAPP_SIMULATED
            else False
        ),
    )
    if half_configured:
        raise RuntimeError(half_configured)

    if _must_refuse_to_serve(rls_is_off, real_orgs, org_count_known):
        # Outside the role check's own try/except on purpose, so the refusal is
        # not swallowed by the handler that logs role-probe failures.
        how_many = (
            f"{len(real_orgs)} agencies are active"
            if org_count_known
            else "the number of active agencies could not be read"
        )
        raise RuntimeError(
            f"Row-level security is not being enforced and {how_many}, so every "
            "agency can read and write the others' data. Point DATABASE_URL_APP "
            "at a NOSUPERUSER NOBYPASSRLS role before serving traffic."
        )

    if not settings.AUTH_ENABLED and (len(real_orgs) > 1 or not org_count_known):
        # Hard failure, not a warning. With auth off there is no token, so every
        # request resolves to the default organization no matter who sent it:
        # agency B's dashboard is unreachable and every write it makes lands in
        # agency A. A warning in a startup log does not stop that, and the flag
        # defaults to false in docker-compose.
        raise RuntimeError(
            f"AUTH_ENABLED=false with {len(real_orgs)} active organizations "
            f"{real_orgs}. Every request would resolve to organization "
            f"{DEFAULT_ORG_ID} regardless of who sent it, so a second agency's "
            "data would be both unreachable and written into the first. Set "
            "AUTH_ENABLED=true."
        )

    if len(real_orgs) > 1:
        # A simulated channel skips signature verification entirely — that is
        # what makes it usable from curl. With a second agency onboarded and a
        # routed destination, anyone who can reach the port and knows an
        # agency's public phone number can POST an inbound message and have it
        # written into that agency's tenant, driving their AI and creating
        # visits. The flags default to true in docker-compose, so this is not a
        # hypothetical misconfiguration; it is the default one.
        #
        # Only channels that actually have a route matter: an unrouted channel
        # cannot be attributed to an agency at all, so the refusal already
        # covers it.
        try:
            from sqlalchemy import select as _select

            from app.db.base import get_bypass_session_factory
            from app.models.channel_route import ChannelRoute

            simulated = unguarded_channels(settings)
            async with get_bypass_session_factory()() as session:
                routed_channels = {
                    c for (c,) in await session.execute(_select(ChannelRoute.channel))
                }
            unguarded = sorted(
                c for c in routed_channels if simulated.get(c)
            )
        except Exception as exc:  # noqa: BLE001 — a check must not block startup
            logger.debug("simulated channel check skipped: %s", exc)
            unguarded = []

        if unguarded:
            raise RuntimeError(
                f"{', '.join(unguarded)} run in SIMULATED mode, which accepts "
                f"unsigned inbound messages, while {len(real_orgs)} agencies "
                "have routed destinations. Anyone who knows an agency's number "
                "could write leads and book visits inside their tenant. Set "
                f"{', '.join(c.upper() + '_SIMULATED' for c in unguarded)}=false "
                "and configure the provider secrets."
            )

        # A second agency without its own provider account is answered from the
        # first agency's number, so their lead replies to the first agency and
        # the rest of the conversation is written into the wrong tenant. Name
        # the agencies still on the shared account rather than saying "check
        # your configuration".
        try:
            from sqlalchemy import select as _select

            from app.db.base import get_bypass_session_factory
            from app.models.channel_route import ChannelRoute

            async with get_bypass_session_factory()() as session:
                owning = {
                    org_id
                    for (org_id,) in await session.execute(
                        _select(ChannelRoute.org_id).where(
                            ChannelRoute.credential_ref.is_not(None)
                        )
                    )
                }
            sharing = [o for o in real_orgs if o != DEFAULT_ORG_ID and o not in owning]
            if sharing:
                logger.warning(
                    "⚠️  organizations %s have no channel route with their own "
                    "credentials, so their replies go out from the default "
                    "organization's number and address. Their leads will answer "
                    "the wrong agency. Set the *_ref columns via "
                    "PATCH /api/v1/platform/routes/{id}/identity.",
                    sharing,
                )
        except Exception as exc:  # noqa: BLE001 — a warning must not block startup
            logger.debug("outbound identity check skipped: %s", exc)

    if settings.AUTH_ENABLED and len(real_orgs) > 1 and not settings.platform_admin_emails_list:
        logger.warning(
            "⚠️  %d client agencies and PLATFORM_ADMIN_EMAILS is empty, so the "
            "shared DASHBOARD_PASSWORD is the only key to the platform routes "
            "and impersonation has no named actor to audit. Set "
            "PLATFORM_ADMIN_EMAILS to the operators' addresses.",
            len(real_orgs),
        )

    if settings.WHATSAPP_ENABLED and settings.is_production and settings.WHATSAPP_SIMULATED:
        # Only when the channel is actually in use. This warning used to fire on
        # every restart of every install, including the ones that will never
        # send a WhatsApp message, and a warning that is always there and never
        # actionable is a warning the operator learns to scroll past.
        logger.warning(
            "⚠️  WHATSAPP_SIMULATED=true AND APP_ENV=production — outbound WhatsApp "
            "will only be LOGGED, not sent to Meta."
        )
    if settings.is_production and not settings.AUTH_ENABLED:
        logger.warning(
            "⚠️  AUTH_ENABLED=false AND APP_ENV=production — the dashboard + data API are OPEN "
            "(no login). Set AUTH_ENABLED=true + DASHBOARD_PASSWORD before exposing customer data."
        )
    # The last-resort LLM. `OLLAMA_ENABLED=true` is intent, not fact: this install
    # carried that flag for twelve weeks while the server was unreachable from the
    # container AND the configured model was not downloaded, and nothing anywhere
    # said so — the only reason nobody was hurt is that no lead wrote in that
    # window. Probed once here, cached, and served on /api/v1/health so the
    # failure is one curl away instead of invisible until a lead pays for it.
    # The timezone every NEW organisation is born with. Never validated until
    # now, and that was survivable while an unusable zone silently became UTC.
    # It is not survivable since v0.56.0: `_resolve_wall_clock` refuses rather
    # than inventing a time, so a typo here means every agency created from
    # this point cannot file a manual appointment (400), the phone assistant
    # will not quote an hour, and SMS replies carry no availability — all of it
    # correct behaviour reacting to a value nobody checked.
    #
    # The sweep that centralised "is this a usable zone" covered the four places
    # that READ one and missed the one that SEEDS it. Loud at startup, where an
    # operator is already watching, rather than at the first booking of a client
    # who has just signed up.
    from app.services.timezones import resolve_zone

    if resolve_zone(settings.DEFAULT_TIMEZONE) is None:
        logger.error(
            "⚠️  DEFAULT_TIMEZONE=%r is not a known IANA zone. Every organisation "
            "created from now on inherits it and will refuse to book or quote "
            "times until its timezone is fixed in Settings. Set it to something "
            "like 'America/Denver'.",
            settings.DEFAULT_TIMEZONE,
        )

    try:
        from app.services.llm import check_fallback_provider

        app.state.llm_fallback = await check_fallback_provider()
    except Exception as exc:  # noqa: BLE001 — a check must not block startup
        # "We could not tell" is reported as broken on purpose. Erring towards
        # the reassuring answer is what let this hide for three months.
        logger.debug("LLM fallback probe raised: %s", exc)
        app.state.llm_fallback = "unreachable"

    if app.state.llm_fallback in ("unreachable", "model-missing"):
        # Only the links this install actually has. Naming Groq on a deployment
        # with no key sends the operator to check something that was never
        # configured, and quoting a GROQ_MODEL the probe never looked at is an
        # assertion nobody measured.
        links = []
        if (settings.GROQ_API_KEY or "").strip():
            links.append(
                f"Groq at {settings.GROQ_BASE_URL} "
                f"(GROQ_API_KEY, GROQ_MODEL={settings.GROQ_MODEL})"
            )
        else:
            links.append("Groq: NOT configured (GROQ_API_KEY is empty)")
        if settings.OLLAMA_ENABLED:
            links.append(
                f"Ollama at {settings.OLLAMA_BASE_URL} "
                f"(OLLAMA_MODEL={settings.OLLAMA_MODEL})"
            )
        else:
            links.append("Ollama: not enabled (OLLAMA_ENABLED=false)")
        logger.error(
            "⚠️  The LLM safety net cannot answer (probe says %s). It is the "
            "whole net, not one provider: %s. If Kimi and MiniMax fail together "
            "(a 429 on a subscription plan is routine), leads get the canned "
            "holding line instead of a reply.",
            app.state.llm_fallback,
            "; ".join(links),
        )

    global _llm_monitor_task
    _llm_monitor_task = asyncio.create_task(_llm_monitor_loop())
    logger.info(
        "LLM fallback monitor started (every %ds)", settings.LLM_MONITOR_INTERVAL_SECONDS
    )

    if settings.FOLLOWUPS_ENABLED:
        global _followups_task
        _followups_task = asyncio.create_task(_followups_loop())
        logger.info("Follow-ups worker started (every %ds)", settings.FOLLOWUPS_INTERVAL_SECONDS)
    if settings.ENRICHMENT_ENABLED:
        global _enrichment_task
        _enrichment_task = asyncio.create_task(_enrichment_loop())
        logger.info("Enrichment worker started (every %ds)", settings.ENRICHMENT_INTERVAL_SECONDS)
    if settings.CONTENT_STUDIO_ENABLED:
        global _content_studio_task
        _content_studio_task = asyncio.create_task(_content_studio_loop())
        logger.info(
            "Content studio started (every %ds, cap %d drafts/day)",
            settings.CONTENT_STUDIO_INTERVAL_SECONDS,
            settings.CONTENT_MAX_DRAFTS_PER_DAY,
        )
    global _instagram_task
    _instagram_task = start_instagram_worker()

    if settings.CONTENT_RENDER_ENABLED:
        global _content_render_task
        _content_render_task = asyncio.create_task(_content_render_loop())
        logger.info(
            "Content render worker started (every %ds)",
            settings.CONTENT_RENDER_INTERVAL_SECONDS,
        )

    if settings.CONTENT_PUBLISH_ENABLED:
        global _content_publish_task
        _content_publish_task = asyncio.create_task(_content_publish_loop())
        from app.services.buffer_publisher import undeliverable_reason

        blocked = undeliverable_reason()
        if blocked:
            # Loud, because the alternative is a worker that ticks forever and
            # publishes nothing while the console shows approved pieces waiting.
            logger.error(
                "Publishing is enabled but nothing can go out: %s", blocked
            )
        logger.info(
            "Content publish worker started (every %ds, cap %d pieces/day, simulated=%s)",
            settings.CONTENT_PUBLISH_INTERVAL_SECONDS,
            settings.CONTENT_PUBLISH_MAX_PER_DAY,
            settings.BUFFER_SIMULATED,
        )

    # Fuera del `if CONTENT_PUBLISH_ENABLED` a proposito: con la publicacion
    # apagada es cuando mas falta hace que alguien sepa que la cola entro en
    # ventana sin aprobar.
    if settings.CONTENT_WINDOW_ALERT_ENABLED:
        global _content_window_task
        _content_window_task = asyncio.create_task(_content_window_loop())
        logger.info(
            "Content window alert started (every %ds)",
            settings.CONTENT_WINDOW_ALERT_INTERVAL_SECONDS,
        )

    if settings.CONTENT_METRICS_ENABLED:
        global _content_metrics_task
        _content_metrics_task = asyncio.create_task(_content_metrics_loop())
        if not settings.YOUTUBE_DATA_API_KEY.strip():
            # Said out loud, because the alternative is a worker that ticks for
            # ever writing nothing while the console shows a column of dashes.
            logger.error(
                "Content metrics are enabled but YOUTUBE_DATA_API_KEY is empty: "
                "no view counts will be read"
            )
        logger.info(
            "Content metrics worker started (every %ds)",
            settings.CONTENT_METRICS_INTERVAL_SECONDS,
        )

        # Same switch, separate task: both are "read how the posts did", and an
        # operator who turns content metrics off means both of them.
        global _buffer_metrics_task
        _buffer_metrics_task = asyncio.create_task(_buffer_metrics_loop())
        if get_settings().BUFFER_SIMULATED:
            logger.info(
                "Buffer metrics worker started but BUFFER_SIMULATED is on: "
                "TikTok and Instagram counts still have to be typed in"
            )
        else:
            logger.info(
                "Buffer metrics worker started (every %ds)",
                settings.CONTENT_BUFFER_METRICS_INTERVAL_SECONDS,
            )

    if settings.DELIVERY_RETRY_ENABLED:
        global _delivery_retry_task
        _delivery_retry_task = asyncio.create_task(_delivery_retry_loop())
        logger.info(
            "Delivery retry worker started (every %ds)",
            settings.DELIVERY_RETRY_INTERVAL_SECONDS,
        )

    if settings.LISTINGS_SYNC_ENABLED:
        global _listings_sync_task
        _listings_sync_task = asyncio.create_task(_listings_sync_loop())
        logger.info(
            "Listings sync worker started (every %ds)", settings.LISTINGS_SYNC_INTERVAL_SECONDS
        )


@app.on_event("shutdown")
async def _shutdown() -> None:
    for task in (_followups_task, _enrichment_task, _delivery_retry_task, _listings_sync_task, _content_studio_task, _content_render_task, _content_publish_task, _instagram_task, _content_window_task, _content_metrics_task, _buffer_metrics_task, _llm_monitor_task):
        if task is not None:
            task.cancel()
            with contextlib.suppress(asyncio.CancelledError):
                await task


@app.get("/")
async def root() -> dict[str, str]:
    """Tiny root endpoint so a healthcheck against / never returns 404."""
    return {"app": settings.APP_NAME, "version": settings.APP_VERSION, "docs": "/docs"}
