"""Wiring of the Instagram comment DM worker: when it starts, and one tick per org."""
from __future__ import annotations

import asyncio
import logging
import os

import pytest

from app import main
from app.db.base import get_session_factory
from app.services.instagram_comments import TickResult
from app.services.tenant_context import org_scope


@pytest.fixture
def database_url() -> str:
    url = os.environ.get("DATABASE_URL", "")
    if not url:
        pytest.skip("DATABASE_URL not set — estos tests necesitan Postgres vivo")
    return url


def _configure(monkeypatch: pytest.MonkeyPatch, *, token: str, user_id: str) -> None:
    s = main.settings
    monkeypatch.setattr(s, "IG_COMMENT_DM_ENABLED", True, raising=False)
    monkeypatch.setattr(s, "IG_ACCESS_TOKEN", token, raising=False)
    monkeypatch.setattr(s, "IG_USER_ID", user_id, raising=False)


@pytest.mark.asyncio
async def test_worker_not_started_without_token(monkeypatch: pytest.MonkeyPatch) -> None:
    _configure(monkeypatch, token="", user_id="1784")
    assert main.start_instagram_worker() is None
    _configure(monkeypatch, token="t", user_id="")
    assert main.start_instagram_worker() is None


@pytest.mark.asyncio
async def test_worker_not_started_when_disabled(monkeypatch: pytest.MonkeyPatch) -> None:
    _configure(monkeypatch, token="t", user_id="1784")
    monkeypatch.setattr(main.settings, "IG_COMMENT_DM_ENABLED", False, raising=False)
    assert main.start_instagram_worker() is None


@pytest.mark.asyncio
async def test_worker_started_when_configured(monkeypatch: pytest.MonkeyPatch) -> None:
    _configure(monkeypatch, token="t", user_id="1784")
    task = main.start_instagram_worker()
    try:
        assert isinstance(task, asyncio.Task)
    finally:
        assert task is not None
        task.cancel()
        with pytest.raises(asyncio.CancelledError):
            await task


@pytest.mark.asyncio
async def test_two_ticks_for_one_org_run_poll_once(
    database_url: str, monkeypatch: pytest.MonkeyPatch
) -> None:
    running = 0
    peak = 0
    calls = 0

    async def slow_poll(db, **kwargs):  # noqa: ANN001
        nonlocal running, peak, calls
        calls += 1
        running += 1
        peak = max(peak, running)
        await asyncio.sleep(0.3)
        running -= 1
        return TickResult()

    monkeypatch.setattr(main, "poll_and_reply", slow_poll)

    async def one_tick() -> None:
        with org_scope(1):
            async with get_session_factory()() as db:
                await main.instagram_tick_for_org(db)

    await asyncio.gather(one_tick(), one_tick())
    assert calls == 1
    assert peak == 1

    # the lock is released afterwards: a later tick runs again
    await one_tick()
    assert calls == 2


def _count_polls(monkeypatch: pytest.MonkeyPatch, behaviour) -> list[int]:  # noqa: ANN001
    calls: list[int] = []

    async def fake(db, **kwargs):  # noqa: ANN001
        calls.append(1)
        return await behaviour(len(calls))

    monkeypatch.setattr(main, "poll_and_reply", fake)
    return calls


async def _tick() -> None:
    with org_scope(1):
        async with get_session_factory()() as db:
            await main.instagram_tick_for_org(db)


@pytest.mark.asyncio
async def test_lock_released_after_poll_raises(
    database_url: str, monkeypatch: pytest.MonkeyPatch
) -> None:
    async def behaviour(n: int) -> TickResult:
        if n == 1:
            raise RuntimeError("boom")
        return TickResult()

    calls = _count_polls(monkeypatch, behaviour)
    with pytest.raises(RuntimeError):
        await _tick()
    await _tick()
    assert len(calls) == 2


@pytest.mark.asyncio
async def test_lock_released_after_cancellation(
    database_url: str, monkeypatch: pytest.MonkeyPatch
) -> None:
    async def behaviour(n: int) -> TickResult:
        if n == 1:
            await asyncio.sleep(30)
        return TickResult()

    calls = _count_polls(monkeypatch, behaviour)
    task = asyncio.create_task(_tick())
    await asyncio.sleep(0.3)
    task.cancel()
    with pytest.raises(asyncio.CancelledError):
        await task
    await _tick()
    assert len(calls) == 2


@pytest.mark.asyncio
async def test_failed_unlock_invalidates_connection(
    database_url: str, monkeypatch: pytest.MonkeyPatch
) -> None:
    from sqlalchemy.ext.asyncio import AsyncConnection

    async def behaviour(n: int) -> TickResult:
        return TickResult()

    calls = _count_polls(monkeypatch, behaviour)
    real_execute = AsyncConnection.execute
    state = {"failed": False, "invalidated": 0}
    real_invalidate = AsyncConnection.invalidate

    async def flaky(self, statement, *args, **kwargs):  # noqa: ANN001
        if "pg_advisory_unlock" in str(statement) and not state["failed"]:
            state["failed"] = True
            raise RuntimeError("unlock failed")
        return await real_execute(self, statement, *args, **kwargs)

    async def counting(self, *args, **kwargs):  # noqa: ANN001
        state["invalidated"] += 1
        return await real_invalidate(self, *args, **kwargs)

    monkeypatch.setattr(AsyncConnection, "execute", flaky)
    monkeypatch.setattr(AsyncConnection, "invalidate", counting)
    with pytest.raises(RuntimeError):
        await _tick()
    assert state["invalidated"] == 1
    await _tick()
    assert len(calls) == 2


def _warnings(caplog: pytest.LogCaptureFixture) -> list[str]:
    return [
        r.getMessage()
        for r in caplog.records
        if r.levelno == logging.WARNING and "Instagram comment DM worker stopped" in r.getMessage()
    ]


@pytest.mark.parametrize("stop", ["read_failed", "rate_limited", "no_brokerage"])
def test_stop_warns_once_per_change_per_org(
    stop: str, caplog: pytest.LogCaptureFixture, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(main, "_ig_last_stopped", {})
    caplog.set_level(logging.WARNING, logger=main.logger.name)

    for _ in range(3):
        main._log_instagram_tick(1, TickResult(stopped=stop))
    main._log_instagram_tick(2, TickResult(stopped=stop))
    assert len(_warnings(caplog)) == 2, "one per org, not one per tick"

    main._log_instagram_tick(1, TickResult())
    main._log_instagram_tick(1, TickResult(stopped=stop))
    assert len(_warnings(caplog)) == 3, "a stop that comes back warns again"


def test_pause_after_a_streak_is_not_warned_again(
    caplog: pytest.LogCaptureFixture, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(main, "_ig_last_stopped", {})
    caplog.set_level(logging.WARNING, logger=main.logger.name)

    main._log_instagram_tick(1, TickResult(stopped="paused"))

    assert _warnings(caplog) == []
