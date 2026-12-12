"""Wiring of the Instagram comment DM worker: when it starts, and one tick per org."""
from __future__ import annotations

import asyncio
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
