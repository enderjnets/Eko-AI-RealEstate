"""Comments on our Instagram posts that ask for a DM, and what we did about each.

One row per comment seen, matched or not, so a comment is never processed twice
and the "why was this skipped" answer is in the database. `instagram_dm_state`
holds the per-org watermark (`since_at`) and the one-shot alert stamps.
"""

from __future__ import annotations

import enum
from datetime import datetime

from sqlalchemy import (
    BigInteger,
    Boolean,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    String,
    Text,
    UniqueConstraint,
    func,
    text,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, pg_enum

__all__ = ["InstagramCommentReply", "InstagramDmState", "ReplyStatus"]


class ReplyStatus(str, enum.Enum):
    PENDING = "pending"
    SENT = "sent"
    FAILED = "failed"
    SKIPPED = "skipped"


class InstagramCommentReply(Base):
    __tablename__ = "instagram_comment_replies"
    __table_args__ = (
        UniqueConstraint("org_id", "comment_id", name="uq_ig_reply_org_comment"),
        # The rule in the database: two workers racing cannot DM the same person
        # twice about the same post.
        Index(
            "uq_ig_one_dm_per_person_post",
            "org_id",
            "media_id",
            "ig_user_id",
            unique=True,
            postgresql_where=text("status = 'sent'"),
        ),
        Index("ix_ig_reply_org_status", "org_id", "status"),
    )

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True)
    org_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False
    )
    comment_id: Mapped[str] = mapped_column(String(64), nullable=False)
    media_id: Mapped[str] = mapped_column(String(64), nullable=False)
    ig_user_id: Mapped[str] = mapped_column(String(64), nullable=False)
    username: Mapped[str | None] = mapped_column(String(100), nullable=True)
    text: Mapped[str] = mapped_column(Text, nullable=False)
    commented_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    matched: Mapped[bool] = mapped_column(Boolean, nullable=False)
    status: Mapped[ReplyStatus] = mapped_column(
        pg_enum(ReplyStatus, name="ig_reply_status"),
        default=ReplyStatus.PENDING,
        nullable=False,
    )
    #: not_home, own_account, before_since, duplicate, expired, outcome_unknown,
    #: and `sending` while a send is in flight.
    reason: Mapped[str | None] = mapped_column(String(32), nullable=True)
    attempts: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    message_id: Mapped[str | None] = mapped_column(String(128), nullable=True)
    error: Mapped[str | None] = mapped_column(Text, nullable=True)
    sent_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    #: When a send was last claimed. Every attempt that may have delivered counts
    #: toward the hourly cap, not only the ones Instagram confirmed.
    last_attempt_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )


class InstagramDmState(Base):
    __tablename__ = "instagram_dm_state"

    org_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey("organizations.id", ondelete="CASCADE"), primary_key=True
    )
    since_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    token_dead_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    #: First 12 hex chars of sha256(token): tells a replaced token from the dead one.
    token_fingerprint: Mapped[str | None] = mapped_column(String(12), nullable=True)
    first_dm_alerted_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    cap_alerted_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    failures_alerted_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    #: Which configuration problem was last alerted (e.g. `fair_housing:<template
    #: fingerprint>`), so a different one alerts at once and the same one daily.
    config_alert_key: Mapped[str | None] = mapped_column(String(64), nullable=True)
    config_alerted_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    #: Set after a failure streak: a lasting Meta error would otherwise turn three
    #: more pending rows into terminal `failed` on every tick.
    sends_paused_until: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    #: Consecutive ticks with a failed media or comment read.
    read_failures: Mapped[int] = mapped_column(
        Integer, nullable=False, default=0, server_default="0"
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )
