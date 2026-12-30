"""The report's journey: form -> owner's inbox -> their answer -> the agency.

Live Postgres; the registry, the mail provider and the model are patched. What
is defended: the agency is not interrupted until the owner answers, nobody is
left untold, and nobody gets two emails from one button.
"""
from __future__ import annotations

import os
from datetime import date
from unittest.mock import AsyncMock, patch

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy import select, text

from app.db.base import get_bypass_session_factory, get_session_factory
from app.main import app
from app.models import AgentSettings, Conversation, Lead, Message
from app.services._common import ParsedMessage
from app.services.sold_report import Comp, Home, Report
from app.services.tenant_context import org_scope

ORG = 1
MARK = "%@soldreport.test"
AGENCY, OWNER = "agency@example.com", "operator@example.com"


def _home(address: str) -> Home:
    return Home("1", address, "MAR LEE", "SFR Grade C", 1000, 1954, None, 3, 1.5, 6000)


READY = Report(
    "ready", "1951 S Lowell Blvd", date(2026, 12, 25), None, _home("1951 S Lowell Blvd"),
    [Comp(_home("2010 S Knox Ct"), 400000, date(2026, 11, 1)),
     Comp(_home("2011 S Knox Ct"), 415000, date(2026, 11, 2))],
)


@pytest.fixture(autouse=True)
async def _world(monkeypatch: pytest.MonkeyPatch):
    if not os.environ.get("DATABASE_URL"):
        pytest.skip("DATABASE_URL not set — these need live Postgres")
    from app.api.v1.public import reset_rate_limits
    from app.config import get_settings

    for k, v in {
        "POSTAL_ADDRESS": "123 Test Ave, Denver, CO 80200",
        "CONTENT_CTA_URL": "https://example.test", "TURNSTILE_SECRET_KEY": "",
        "OWNER_NOTICE_EMAIL": OWNER, "SOLD_REPORT_ORG_ID": str(ORG),
        "SOLD_REPORT_AGENTS": "Natalia or Robbie",
    }.items():
        monkeypatch.setenv(k, v)
    get_settings.cache_clear()
    reset_rate_limits()
    async with get_bypass_session_factory()() as db:
        cfg = (await db.execute(
            select(AgentSettings).where(AgentSettings.org_id == ORG))).scalar_one_or_none()
        created = cfg is None
        if created:
            cfg = AgentSettings(org_id=ORG)
            db.add(cfg)
        before = None if created else cfg.booking_contact_email
        cfg.booking_contact_email = AGENCY
        await db.commit()
    yield
    async with get_bypass_session_factory()() as db:
        await db.execute(text("DELETE FROM leads WHERE email LIKE :p"), {"p": MARK})
        cfg = (await db.execute(
            select(AgentSettings).where(AgentSettings.org_id == ORG))).scalar_one()
        if created:
            await db.delete(cfg)
        else:
            cfg.booking_contact_email = before
        await db.commit()
    reset_rate_limits()
    get_settings.cache_clear()


class Mail:
    """Every email the app tries to send, whoever sends it."""

    def __init__(self, fail_to: str | None = None):
        self.sent: list[dict] = []
        self.fail_to = fail_to

    async def __call__(self, **kw):
        if kw["to"] == self.fail_to:
            raise RuntimeError("provider down")
        self.sent.append(kw)
        return {"id": f"m-{os.urandom(6).hex()}", "simulated": False}

    def to(self, who: str) -> list[dict]:
        return [m for m in self.sent if m["to"] == who]


def _patched(mail: Mail, build=None):
    from contextlib import ExitStack

    import app.services.calculator_email as ce
    import app.services.conversation as conv
    import app.services.lead_notify as ln
    import app.services.sold_report as sr

    stack = ExitStack()
    for mod in (sr, ln, conv, ce):
        if hasattr(mod, "send_email"):
            stack.enter_context(patch.object(mod, "send_email", new=mail))
    stack.enter_context(patch.object(
        sr, "build_report", new=build or AsyncMock(return_value=READY)))
    stack.enter_context(patch.object(
        ln, "send_operator_telegram", new=AsyncMock(return_value=False)))
    return stack


async def _submit(email: str, message: str, **more) -> None:
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://t") as c:
        r = await c.post("/api/v1/public/leads", json={
            "name": "Pat Doe", "email": email, "message": message, "consent": True,
            "consent_text": "I agree to be contacted.", **more})
        assert r.status_code == 202, r.text


HOME_MSG = "I'm looking to sell. The home: 1951 S Lowell Blvd"


async def _lead(email: str) -> Lead:
    async with get_bypass_session_factory()() as db:
        return (await db.execute(select(Lead).where(Lead.email == email))).scalar_one()


async def _reply(email: str, words: str):
    from app.services.conversation import handle_inbound_message
    from app.services.llm import LLMUnavailable

    with org_scope(ORG), patch(
        "app.services.conversation.generate_reply",
        new=AsyncMock(side_effect=LLMUnavailable("asleep")),
    ), patch(
        "app.services.conversation.classify_intent",
        new=AsyncMock(side_effect=_no_intent),
    ):
        async with get_session_factory()() as db:
            out = await handle_inbound_message(ParsedMessage(
                channel="email", external_id=f"in-{os.urandom(6).hex()}",
                from_identifier=email, from_name=None, content=words,
                subject="Re: What homes like yours just sold for", thread_id=None, extra={},
            ), db)
            await db.commit()
            return out


async def _no_intent(*_a, **_k):
    from app.models.lead import LeadIntent
    from app.services.classifier import IntentResult

    return IntentResult(intent=LeadIntent.OTHER, confidence=0.0)


async def test_the_owner_gets_the_report_and_only_the_operator_is_told() -> None:
    mail, who = Mail(), "a@soldreport.test"
    with _patched(mail):
        await _submit(who, HOME_MSG)
    assert len(mail.to(who)) == 1
    out = mail.to(who)[0]
    assert "$400,000" in out["body_html"] and "Natalia or Robbie" in out["body_text"]
    assert "123 Test Ave" in out["body_html"] and out["unsubscribe_url"]
    assert mail.to(AGENCY) == []
    assert len(mail.to(OWNER)) == 1
    assert "2010 S Knox Ct $400,000" in mail.to(OWNER)[0]["body_text"]
    async with get_bypass_session_factory()() as db:
        rows = (await db.execute(
            select(Message, Conversation.channel)
            .join(Conversation, Message.conversation_id == Conversation.id)
            .join(Lead, Conversation.lead_id == Lead.id)
            .where(Lead.email == who, Message.internal.is_(False), Conversation.channel == "email")
            .order_by(Message.created_at))).all()
    assert [m.direction.value for m, _ in rows] == ["inbound", "outbound"]
    assert rows[1][0].fair_housing_flags == []


async def test_their_answer_reaches_the_agency_once_even_with_the_model_down() -> None:
    mail, who = Mail(), "b@soldreport.test"
    with _patched(mail):
        await _submit(who, HOME_MSG)
        await _reply(who, "We redid the kitchen in 2021 and want to sell in March")
        first = list(mail.to(AGENCY))
        await _reply(who, "Also a new roof")
    assert len(first) == 1
    assert "redid the kitchen" in first[0]["body_text"]
    assert "2010 S Knox Ct $400,000" in first[0]["body_text"]
    assert len([m for m in mail.to(AGENCY) if "homeowner answered" in m["subject"]]) == 1


async def test_a_plain_no_stays_with_the_operator_and_does_not_spend_the_notice() -> None:
    mail, who = Mail(), "c@soldreport.test"
    with _patched(mail):
        await _submit(who, HOME_MSG)
        await _reply(who, "No thanks")
        assert mail.to(AGENCY) == []
        assert len(mail.to(OWNER)) == 2
        assert len(mail.to(who)) == 1  # a no is not answered
        await _reply(who, "Actually, could someone call me?")
    assert len([m for m in mail.to(AGENCY) if "homeowner answered" in m["subject"]]) == 1


async def test_a_silent_registry_still_gets_them_an_answer_without_figures() -> None:
    mail, who = Mail(), "d@soldreport.test"
    with _patched(mail, build=AsyncMock(side_effect=RuntimeError("down"))):
        await _submit(who, HOME_MSG)
    assert len(mail.to(who)) == 1
    assert "$" not in mail.to(who)[0]["body_text"]
    assert "registry_down" in mail.to(OWNER)[0]["body_text"]


async def test_the_person_at_the_form_does_not_wait_for_the_registry() -> None:
    order: list[str] = []

    async def slow(*_a, **_k):
        order.append("registry")
        return READY

    async def spy(scope, receive, send):
        async def note(message):
            if message["type"] == "http.response.body" and not message.get("more_body"):
                order.append("answered")
            await send(message)
        await app(scope, receive, note)

    mail, who = Mail(), "g@soldreport.test"
    with _patched(mail, build=slow):
        async with AsyncClient(transport=ASGITransport(app=spy), base_url="http://t") as c:
            r = await c.post("/api/v1/public/leads", json={
                "email": who, "message": HOME_MSG, "consent": True,
                "consent_text": "I agree to be contacted."})
    assert r.status_code == 202, r.text
    assert order == ["answered", "registry"]
    assert len(mail.to(who)) == 1


async def test_a_failed_email_is_told_as_failed() -> None:
    who = "e@soldreport.test"
    mail = Mail(fail_to=who)
    with _patched(mail):
        await _submit(who, HOME_MSG)
    assert "THE EMAIL FAILED" in mail.to(OWNER)[0]["body_text"]
    assert (await _lead(who)).meta["sold_report"]["delivered"] is False


async def test_the_agency_is_told_when_the_operator_cannot_be() -> None:
    who = "f@soldreport.test"
    mail = Mail(fail_to=OWNER)
    with _patched(mail):
        await _submit(who, HOME_MSG)
    assert len(mail.to(AGENCY)) == 1


@pytest.mark.parametrize("off", ["flag", "neighbourhood", "buyer"])
async def test_every_other_form_goes_the_way_it_always_did(off, monkeypatch) -> None:
    from app.config import get_settings

    message = {
        "flag": HOME_MSG,
        "neighbourhood": "I'm looking to sell. The home: Wash Park",
        "buyer": "I'm looking to buy. What I'm looking for: 3 beds",
    }[off]
    if off == "flag":
        monkeypatch.setenv("SOLD_REPORT_ORG_ID", "0")
        get_settings.cache_clear()
    mail, who = Mail(), f"g{off}@soldreport.test"
    with _patched(mail), patch("app.api.v1.public.answer_the_form", new=AsyncMock()) as clara:
        await _submit(who, message)
    clara.assert_awaited_once()
    assert len(mail.to(AGENCY)) == 1
    assert "sold_report" not in ((await _lead(who)).meta or {})


async def test_an_opted_out_owner_is_not_mailed() -> None:
    from datetime import UTC, datetime

    mail, who = Mail(), "h@soldreport.test"
    async with get_bypass_session_factory()() as db:
        db.add(Lead(org_id=ORG, phone=who, email=who, opted_out_at=datetime.now(UTC)))
        await db.commit()
    with _patched(mail):
        await _submit(who, HOME_MSG)
    assert mail.to(who) == []


CALC = {"rent": 3000, "savings": 60000, "credit": "good", "lang": "en"}


@pytest.mark.parametrize("then", ["home", "buyer"])
async def test_an_old_calculation_does_not_answer_a_new_question(then) -> None:
    """Measured 2026-12-28: an owner asked for sales and got September's
    rent-vs-buy numbers, because the lead still carried that snapshot."""
    mail, who = Mail(), f"i{then}@soldreport.test"
    with _patched(mail), patch("app.api.v1.public.answer_the_form", new=AsyncMock()) as clara:
        await _submit(who, "I'm looking to buy.", calculator=CALC)
        assert [m["subject"] for m in mail.to(who)] == ["Your Denver rent-vs-buy numbers"]
        assert "$60,000" in mail.to(who)[0]["body_html"]
        assert "Unsubscribe" in mail.to(who)[0]["body_html"]
        clara.assert_not_awaited()
        await _submit(who, HOME_MSG if then == "home" else "Can we see a place on Friday?")
    assert (await _lead(who)).calculator_snapshot is not None
    if then == "home":
        assert len(mail.to(who)) == 2 and "$400,000" in mail.to(who)[1]["body_html"]
        clara.assert_not_awaited()
    else:
        assert len(mail.to(who)) == 1
        clara.assert_awaited_once()
