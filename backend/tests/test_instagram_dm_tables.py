"""Instagram comment-DM tables: dedup, one DM per person per post, tenant isolation."""
from __future__ import annotations

import os
from datetime import UTC, datetime

import pytest
from sqlalchemy import select, text
from sqlalchemy.exc import IntegrityError

from app.db.base import get_bypass_session_factory, get_session_factory
from app.models.instagram_dm import InstagramCommentReply, ReplyStatus
from app.services.tenant_context import org_scope

ORG = 1


@pytest.fixture
def database_url() -> str:
    url = os.environ.get("DATABASE_URL", "")
    if not url:
        pytest.skip("DATABASE_URL not set — estos tests necesitan Postgres vivo")
    return url


async def _limpiar() -> None:
    async with get_bypass_session_factory()() as db:
        await db.execute(text("DELETE FROM instagram_comment_replies"))
        await db.commit()


def _row(
    comment_id: str,
    *,
    org_id: int = ORG,
    media_id: str = "m1",
    ig_user_id: str = "u1",
    status: ReplyStatus = ReplyStatus.PENDING,
) -> InstagramCommentReply:
    return InstagramCommentReply(
        org_id=org_id,
        comment_id=comment_id,
        media_id=media_id,
        ig_user_id=ig_user_id,
        username="someone",
        text="HOME",
        commented_at=datetime.now(UTC),
        matched=True,
        status=status,
    )


@pytest.mark.asyncio
async def test_same_comment_cannot_be_stored_twice(database_url: str) -> None:
    await _limpiar()
    try:
        async with get_bypass_session_factory()() as db:
            db.add(_row("c1"))
            await db.commit()
        async with get_bypass_session_factory()() as db:
            db.add(_row("c1", ig_user_id="u2"))
            with pytest.raises(IntegrityError):
                await db.commit()
    finally:
        await _limpiar()


@pytest.mark.asyncio
async def test_second_sent_dm_to_same_person_on_same_post_is_refused(
    database_url: str,
) -> None:
    await _limpiar()
    try:
        async with get_bypass_session_factory()() as db:
            db.add(_row("c1", status=ReplyStatus.SENT))
            await db.commit()
        async with get_bypass_session_factory()() as db:
            db.add(_row("c2", status=ReplyStatus.SENT))
            with pytest.raises(IntegrityError):
                await db.commit()
        # One sent plus one skipped for the same person and post is fine.
        async with get_bypass_session_factory()() as db:
            db.add(_row("c3", status=ReplyStatus.SKIPPED))
            await db.commit()
    finally:
        await _limpiar()


@pytest.mark.asyncio
async def test_rows_are_invisible_to_another_org(database_url: str) -> None:
    await _limpiar()
    try:
        async with get_bypass_session_factory()() as db:
            await db.execute(
                text(
                    "INSERT INTO organizations (id, name, slug) "
                    "VALUES (2, 'Other', 'other-ig-test') ON CONFLICT (id) DO NOTHING"
                )
            )
            await db.commit()
        with org_scope(1):
            async with get_session_factory()() as db:
                db.add(_row("c1"))
                await db.commit()
        with org_scope(1):
            async with get_session_factory()() as db:
                assert len((await db.execute(select(InstagramCommentReply))).all()) == 1
        with org_scope(2):
            async with get_session_factory()() as db:
                assert (await db.execute(select(InstagramCommentReply))).all() == []
    finally:
        await _limpiar()


def test_blank_dm_text_and_url_fall_back_to_the_defaults() -> None:
    from app.config import Settings

    s = Settings(IG_COMMENT_DM_TEXT="", IG_COMMENT_DM_URL="  ")
    assert "{link}" in s.IG_COMMENT_DM_TEXT
    # It offers recorded sales, not a value: the sales report prices nothing.
    assert "sold for" in s.IG_COMMENT_DM_TEXT and "worth" not in s.IG_COMMENT_DM_TEXT
    assert s.IG_COMMENT_DM_URL.startswith("https://www.denverhomestory.com/")


@pytest.mark.parametrize("blank", ["", "   "])
def test_blank_cta_phrase_falls_back_to_the_default(blank: str) -> None:
    from app.config import Settings

    assert Settings(IG_CTA_PHRASE=blank).IG_CTA_PHRASE == "comment home"
