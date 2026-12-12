"""Instagram comment -> DM: the comments seen, and the per-org watermark.

`UNIQUE(org_id, comment_id)` is what makes a comment processed once. The partial
unique index on sent rows is what makes "one DM per person per post" true even
when two workers race: code that checks first is not enough on its own.

Revision ID: 068_instagram_comment_dm
Revises: 067_content_series
"""

from __future__ import annotations

import os

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision = "068_instagram_comment_dm"
down_revision = "067_content_series"
branch_labels = None
depends_on = None

APP_ROLE = os.environ.get("APP_DB_ROLE", "eko_app")

STATUSES = ("pending", "sent", "failed", "skipped")


def _isolate(table: str, *, sequence: bool) -> None:
    """The same default-deny policy every tenant table here carries."""
    op.execute(f"ALTER TABLE {table} ENABLE ROW LEVEL SECURITY")
    op.execute(f"ALTER TABLE {table} FORCE ROW LEVEL SECURITY")
    op.execute(
        f"""
        CREATE POLICY {table}_tenant_isolation ON {table}
            USING (org_id = NULLIF(current_setting('app.current_org_id', true), '')::bigint)
            WITH CHECK (org_id = NULLIF(current_setting('app.current_org_id', true), '')::bigint)
        """
    )
    op.execute(f"GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE {table} TO {APP_ROLE}")
    if sequence:
        op.execute(f"GRANT USAGE, SELECT ON SEQUENCE {table}_id_seq TO {APP_ROLE}")


def upgrade() -> None:
    status = postgresql.ENUM(*STATUSES, name="ig_reply_status")
    status.create(op.get_bind(), checkfirst=True)

    op.create_table(
        "instagram_comment_replies",
        sa.Column("id", sa.BigInteger(), primary_key=True, autoincrement=True),
        sa.Column(
            "org_id",
            sa.BigInteger(),
            sa.ForeignKey("organizations.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("comment_id", sa.String(length=64), nullable=False),
        sa.Column("media_id", sa.String(length=64), nullable=False),
        sa.Column("ig_user_id", sa.String(length=64), nullable=False),
        sa.Column("username", sa.String(length=100), nullable=True),
        sa.Column("text", sa.Text(), nullable=False),
        sa.Column("commented_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("matched", sa.Boolean(), nullable=False),
        sa.Column(
            "status",
            postgresql.ENUM(*STATUSES, name="ig_reply_status", create_type=False),
            nullable=False,
        ),
        sa.Column("reason", sa.String(length=32), nullable=True),
        sa.Column("attempts", sa.Integer(), server_default="0", nullable=False),
        sa.Column("message_id", sa.String(length=128), nullable=True),
        sa.Column("error", sa.Text(), nullable=True),
        sa.Column("sent_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("last_attempt_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.UniqueConstraint("org_id", "comment_id", name="uq_ig_reply_org_comment"),
    )
    op.create_index(
        "ix_ig_reply_org_status", "instagram_comment_replies", ["org_id", "status"]
    )
    op.execute(
        "CREATE UNIQUE INDEX uq_ig_one_dm_per_person_post "
        "ON instagram_comment_replies (org_id, media_id, ig_user_id) "
        "WHERE status = 'sent'"
    )
    _isolate("instagram_comment_replies", sequence=True)

    op.create_table(
        "instagram_dm_state",
        sa.Column(
            "org_id",
            sa.BigInteger(),
            sa.ForeignKey("organizations.id", ondelete="CASCADE"),
            primary_key=True,
        ),
        sa.Column("since_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("token_dead_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("token_fingerprint", sa.String(length=12), nullable=True),
        sa.Column("first_dm_alerted_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("cap_alerted_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("failures_alerted_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("config_alert_key", sa.String(length=64), nullable=True),
        sa.Column("config_alerted_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("sends_paused_until", sa.DateTime(timezone=True), nullable=True),
        sa.Column("read_failures", sa.Integer(), server_default="0", nullable=False),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
    )
    _isolate("instagram_dm_state", sequence=False)


def downgrade() -> None:
    op.drop_table("instagram_dm_state")
    op.drop_table("instagram_comment_replies")
    postgresql.ENUM(name="ig_reply_status").drop(op.get_bind(), checkfirst=True)
