"""What homes like theirs sold for, mailed to an owner who left an address.

The figures come straight from Denver's public registry (Assessor open data),
read live. Nothing here estimates a value: measured on 329 real sales of
$500-750k, pricing a home from its two closest comparables misses by 13.5 % at
the median, so the report shows recorded sales and stops there.

Every doubt ends in the same place, a short email with no figures: a street
that exists north and south, a condo unit, another city, fewer than two similar
sales, a registry that does not answer. A report about somebody else's house
costs more than no report.

The agency is NOT told when this goes out, only the operator; it is told when
the owner answers (`conversation.py`, `origin="report_reply"`).
"""

from __future__ import annotations

import asyncio
import hashlib
import logging
import re
from collections import Counter
from collections.abc import Awaitable, Callable
from dataclasses import dataclass, field
from datetime import UTC, date, datetime, timedelta
from html import escape
from typing import Any
from zoneinfo import ZoneInfo

import httpx

from app.services.email import send_email
from app.services.email_compliance import (
    MissingPostalAddress,
    build_footer,
    build_footer_html,
    unsubscribe_url,
)
from app.services.fair_housing import find_violations

log = logging.getLogger("app.sold_report")

__all__ = ["address_in", "build_report", "is_plain_no", "render", "send_sold_report"]

BASE = "https://services1.arcgis.com/zdB7qR0BtYrg0Xpl/arcgis/rest/services/"
HOMES_LAYER = "ODC_real_property_residential_characteristics/FeatureServer/50"
SALES_LAYER = "ODC_real_property_sales_and_transfers/FeatureServer/51"
# Both tables also carry people's names. Never ask for them.
HOME_FIELDS = (
    "PARID,SITE_NBR,SITE_DIR,SITE_NAME,SITE_MODE,SITE_MORE,D_CLASS_CN,LAND_SQFT,"
    "AREA_ABG,FBSMT_SQFT,BED_RMS,FULL_B,HLF_B,CCYRBLT,NBHD_1_CN"
)
SALE_FIELDS = "PARID,SALE_YEAR,SALE_MONTHDAY,RECEPTION_DATE,SALE_PRICE"
PAGE = 1000
MAX_ROWS = 5000

WINDOW_DAYS = 183
MIN_COMPS, MAX_COMPS = 2, 3
# The first question about a neighbourhood is slow: on 2026-12-30, 5 of 15 homes
# took 15-18 s, and with a 12 s limit an owner got the email without figures.
LOOKUP_TIMEOUT_SECONDS = 60.0

Query = Callable[[str, str, str], Awaitable[list[dict]]]

# The form writes the address after its own label, in either language.
_LABEL = re.compile(r"(?:The home|La casa):\s*(.+)$", re.IGNORECASE | re.DOTALL)
_DIRS = {"N": "N", "NORTH": "N", "S": "S", "SOUTH": "S",
         "E": "E", "EAST": "E", "W": "W", "WEST": "W"}
_MODES = {
    "ST": "ST", "STREET": "ST", "AVE": "AVE", "AV": "AVE", "AVENUE": "AVE",
    "BLVD": "BLVD", "BOULEVARD": "BLVD", "CIR": "CIR", "CIRCLE": "CIR",
    "CRES": "CRES", "CRESCENT": "CRES", "CT": "CT", "COURT": "CT",
    "DR": "DR", "DRIVE": "DR", "HWY": "HWY", "HIGHWAY": "HWY",
    "LN": "LN", "LANE": "LN", "PKWY": "PKWY", "PARKWAY": "PKWY",
    "PL": "PL", "PLACE": "PL", "RD": "RD", "ROAD": "RD", "WAY": "WAY",
}
_UNIT = {"#", "APT", "APARTMENT", "UNIT", "SUITE", "STE"}
# Suburbs whose street grid continues Denver's, so the same number and street
# can exist on both sides of the line.
_OTHER_CITIES = re.compile(
    r"\b(AURORA|LAKEWOOD|ENGLEWOOD|LITTLETON|ARVADA|WESTMINSTER|THORNTON|"
    r"CENTENNIAL|WHEAT RIDGE|GLENDALE|EDGEWATER|SHERIDAN|COMMERCE CITY|GOLDEN|"
    r"NORTHGLENN|BROOMFIELD|PARKER|LONE TREE|HIGHLANDS RANCH|CASTLE ROCK|"
    r"GREENWOOD VILLAGE|CHERRY HILLS VILLAGE|BRIGHTON|BOULDER|LONGMONT)\b"
)
_PLAIN_NO = re.compile(
    r"\s*(?:no|nope|no,? thanks|no,? thank you|not interested|no,? gracias|"
    r"no me interesa|no estoy interesad[oa])[\s.!]*",
    re.IGNORECASE,
)


@dataclass
class Home:
    parid: str
    address: str
    neighborhood: str
    kind: str
    sqft: int
    built: int
    basement: int | None
    beds: int | None
    baths: float | None
    lot: int | None


@dataclass
class Comp:
    home: Home
    price: int
    sold: date


@dataclass
class Report:
    status: str  # "ready" | "fallback"
    typed: str
    as_of: date
    reason: str | None = None
    home: Home | None = None
    comps: list[Comp] = field(default_factory=list)
    wider: list[int] = field(default_factory=list)


def address_in(message: str | None) -> str | None:
    """The home's address from a form message, or None if this is not that form.

    A neighbourhood ("Wash Park") has no street number and stays with Clara.
    """
    found = _LABEL.search(message or "")
    typed = " ".join(found.group(1).split()).rstrip(" .,") if found else ""
    return typed if re.match(r"\d{1,6}\s+\S", typed) else None


def is_plain_no(text: str | None) -> bool:
    return bool(_PLAIN_NO.fullmatch(text or ""))


def _tokens(text: str) -> list[str]:
    return re.findall(r"[A-Z0-9']+|#", text.upper())


def _title(s: str) -> str:
    return " ".join(w if w in ("N", "S", "E", "W") else w.capitalize() for w in s.split())


def _home(row: dict) -> Home | None:
    if not (row.get("AREA_ABG") and row.get("CCYRBLT") and row.get("NBHD_1_CN")):
        return None
    full, half = row.get("FULL_B"), row.get("HLF_B")
    parts = (row.get(k) for k in ("SITE_NBR", "SITE_DIR", "SITE_NAME", "SITE_MODE"))
    return Home(
        parid=str(row["PARID"]).zfill(13),
        address=_title(" ".join(str(p) for p in parts if p)),
        neighborhood=row["NBHD_1_CN"],
        kind=row.get("D_CLASS_CN") or "",
        sqft=int(row["AREA_ABG"]),
        built=int(row["CCYRBLT"]),
        basement=row.get("FBSMT_SQFT"),
        beds=row.get("BED_RMS"),
        baths=None if full is None and half is None else (full or 0) + 0.5 * (half or 0),
        lot=row.get("LAND_SQFT"),
    )


def _homes(rows: list[dict]) -> dict[str, Home]:
    """By parcel. A parcel with two buildings is dropped: its sale price does
    not belong to either of them."""
    seen = Counter(str(r["PARID"]).zfill(13) for r in rows)
    built = (_home(r) for r in rows if seen[str(r["PARID"]).zfill(13)] == 1)
    return {h.parid: h for h in built if h}


def _matches(row: dict, words: list[str]) -> list[str] | None:
    """The words left after this row's street, or None if it is another street."""
    direction = _DIRS.get(words[0]) if words else None
    name = _tokens(row.get("SITE_NAME") or "")
    # "S Lowell" has a direction; a street called "East" does not.
    starts = ([(1, direction)] if direction else []) + [(0, None)]
    for skip, wanted in starts:
        rest = words[skip:]
        if not name or rest[: len(name)] != name:
            continue
        if wanted and row.get("SITE_DIR") != wanted:
            continue
        rest = rest[len(name):]
        if rest and rest[0] in _MODES:
            if _MODES[rest[0]] != _MODES.get(row.get("SITE_MODE") or ""):
                continue
            rest = rest[1:]
        return rest
    return None


def _sold_on(row: dict) -> date | None:
    try:
        return date(row["SALE_YEAR"], row["SALE_MONTHDAY"] // 100, row["SALE_MONTHDAY"] % 100)
    except (KeyError, TypeError, ValueError):
        return None


def _distance(a: Home, b: Home) -> float | None:
    area, years = abs(b.sqft / a.sqft - 1), abs(a.built - b.built)
    if area > 0.2 or years > 20:
        return None
    return (
        area * 5
        + years / 20
        + abs((a.basement or 0) - (b.basement or 0)) / 800
        + abs((a.lot or 0) - (b.lot or 0)) / 6000
        + abs((a.baths or 0) - (b.baths or 0)) * 0.3
        + abs((a.beds or 0) - (b.beds or 0)) * 0.15
    )


async def _registry(layer: str, where: str, fields: str) -> list[dict]:
    rows: list[dict] = []
    async with httpx.AsyncClient(timeout=LOOKUP_TIMEOUT_SECONDS) as client:
        while True:
            res = await client.post(
                f"{BASE}{layer}/query",
                data={
                    "f": "json", "where": where, "outFields": fields,
                    "returnGeometry": "false", "orderByFields": "OBJECTID",
                    "resultOffset": len(rows), "resultRecordCount": PAGE,
                },
            )
            res.raise_for_status()
            data = res.json()
            # ArcGIS reports a failed query inside a 200.
            if "error" in data or "features" not in data:
                raise RuntimeError(f"registry refused the query: {data.get('error')}")
            page = [f["attributes"] for f in data["features"]]
            rows += page
            if not page or not data.get("exceededTransferLimit"):
                return rows
            if len(rows) >= MAX_ROWS:
                raise RuntimeError("registry returned more rows than expected")


async def build_report(typed: str, *, today: date, query: Query = _registry) -> Report:
    def stop(reason: str) -> Report:
        return Report("fallback", typed, today, reason)

    words = _tokens(typed)
    if not words or not words[0].isdigit():
        return stop("not_found")
    number, words = int(words[0]), words[1:]
    if _UNIT & set(words):
        return stop("unit")

    rows = await query(HOMES_LAYER, f"SITE_NBR={number}", HOME_FIELDS)
    hits = [(r, rest) for r in rows if (rest := _matches(r, words)) is not None]
    if not hits:
        return stop("outside_denver" if _OTHER_CITIES.search(" ".join(words)) else "not_found")
    tail = " ".join(hits[0][1])
    zips = re.findall(r"\b\d{5}\b", tail)
    if _OTHER_CITIES.search(tail) or any(not z.startswith("802") for z in zips):
        return stop("outside_denver")
    # Without a direction, Denver's convention is North. A lone match on the
    # South side is not an answer: its northern twin may be an apartment
    # building this table does not list. Measured with "1000 Pearl St".
    if len(hits) > 1 or (words[0] not in _DIRS and hits[0][0].get("SITE_DIR") not in (None, "N")):
        return stop("ambiguous")
    home = _home(hits[0][0])
    if home is None or not home.kind.startswith(("SFR", "RESIDENTIAL-ROWHOUSE")):
        return stop("not_a_house")

    since = today - timedelta(days=WINDOW_DAYS)
    hood = home.neighborhood.replace("'", "''")
    sales = await query(
        SALES_LAYER,
        f"NBHD_1_CN='{hood}' AND INSTRUMENT IN ('WD','SW') AND SALE_PRICE>150000 "
        f"AND SALE_YEAR>={since.year}",
        SALE_FIELDS,
    )
    # The last deed per house. One can be sold twice the same day (a wholesaler
    # passing it on); the later recording is what the final buyer paid.
    latest: dict[str, tuple[date, int, int]] = {}
    for s in sales:
        parid, sold = str(int(s["PARID"])).zfill(13), _sold_on(s)
        recorded = s.get("RECEPTION_DATE") or 0
        if (
            sold is None
            or not since <= sold <= today
            or not 0 < recorded <= int(today.strftime("%Y%m%d"))
            or parid == home.parid
        ):
            continue
        deed = (sold, recorded, int(s["SALE_PRICE"]))
        latest[parid] = max(deed, latest.get(parid, deed))
    if len(latest) < MIN_COMPS:
        return stop("few_sales")

    ids = ",".join(f"'{p}'" for p in sorted(latest))
    near = _homes(await query(HOMES_LAYER, f"PARID IN ({ids})", HOME_FIELDS))
    same = [
        Comp(h, latest[p][2], latest[p][0])
        for p, h in near.items()
        if p in latest and h.neighborhood == home.neighborhood and h.kind == home.kind
    ]
    ranked = sorted(
        ((d, c.home.parid, c) for c in same if (d := _distance(home, c.home)) is not None),
        key=lambda t: t[:2],
    )
    comps = [c for _, _, c in ranked[:MAX_COMPS]]
    if len(comps) < MIN_COMPS:
        return stop("few_sales")
    wider = sorted(c.price for c in same if abs(c.home.sqft / home.sqft - 1) <= 0.15)
    return Report("ready", typed, today, None, home, comps, wider)


# ── The words ────────────────────────────────────────────────────────────────

_T = {
    "en": {
        "subject": "What homes like yours just sold for",
        "through": "Public records through {d}",
        "yours": "Your home",
        "similar": "Similar homes that sold",
        "sold": "Sold {d}",
        "built": "Built {v}", "sqft": "{v} sq ft above ground",
        "basement": "{v} sq ft finished basement", "beds": "{v} bed", "baths": "{v} bath",
        "lot": "{v} sq ft lot",
        "range": "The {n} most similar recent sales closed between {lo} and {hi}.",
        "equal": "The {n} most similar recent sales all closed at {lo}.",
        "wider": "Look wider: {n} similar-size homes in {hood} sold in the last six months, "
                 "from {lo} to {hi}.",
        "why": "Size and age don't explain every difference in price. Condition, updates and "
               "timing can, and public records don't show them.",
        "limit": "This isn't an appraisal or a price opinion. It uses public records only, so it "
                 "can't see your kitchen, your roof, seller concessions, or the homes for sale "
                 "around you today.",
        "ask": "What have you updated since you bought it?",
        "reply": "Reply with one or two things, and tell us if the details above look right. If "
                 "you're thinking about selling, {who} can show you the homes you'd be competing "
                 "with right now.",
        "who": "our team",
        "source": "Source: City and County of Denver, Assessor open data. Records can contain "
                  "errors or be incomplete, and may include sales that are not typical of the "
                  "market.",
        "listed": "If your home is currently listed with a broker, this is not a solicitation of "
                  "that listing.",
        "fb_subject": "About your home",
        "fb_intro": "Thanks for sending us your address: {a}.",
        "fb_body": "We couldn't put together an automatic comparison of recent sales for it, and "
                   "we'd rather not guess.",
        "fb_dir": "Many Denver streets carry the same name on both sides of the city. Is yours "
                  "North, South, East or West?",
        "fb_reply": "Reply with one or two things and we'll take it from there.",
    },
    "es": {
        "subject": "Por cuánto se vendieron casas como la tuya",
        "through": "Registros públicos hasta el {d}",
        "yours": "Tu casa",
        "similar": "Casas parecidas que se vendieron",
        "sold": "Vendida el {d}",
        "built": "Construida en {v}", "sqft": "{v} pies² sobre el suelo",
        "basement": "{v} pies² de sótano terminado", "beds": "{v} hab.", "baths": "{v} baños",
        "lot": "{v} pies² de terreno",
        "range": "Las {n} ventas recientes más parecidas cerraron entre {lo} y {hi}.",
        "equal": "Las {n} ventas recientes más parecidas cerraron en {lo}.",
        "wider": "Mirando más allá: {n} casas de tamaño similar en {hood} se vendieron en los "
                 "últimos seis meses, desde {lo} hasta {hi}.",
        "why": "El tamaño y la antigüedad no explican todas las diferencias de precio. El estado, "
               "las reformas y el momento pueden hacerlo, y los registros públicos no los muestran.",
        "limit": "Esto no es una tasación ni una opinión de precio. Usa solo registros públicos: no "
                 "ve tu cocina, tu techo, las concesiones del vendedor ni las casas que hoy están "
                 "en venta a tu alrededor.",
        "ask": "¿Qué has reformado desde que la compraste?",
        "reply": "Responde con una o dos cosas y dinos si los datos de arriba son correctos. Si "
                 "estás pensando en vender, {who} puede enseñarte las casas con las que "
                 "competirías ahora mismo.",
        "who": "nuestro equipo",
        "source": "Fuente: City and County of Denver, datos abiertos del Assessor. Los registros "
                  "pueden tener errores o estar incompletos, e incluir ventas que no son típicas "
                  "del mercado.",
        "listed": "Si tu casa ya está en venta con un agente, esto no pretende captar ese "
                  "contrato.",
        "fb_subject": "Sobre tu casa",
        "fb_intro": "Gracias por enviarnos tu dirección: {a}.",
        "fb_body": "No pudimos preparar una comparación automática de ventas recientes, y "
                   "preferimos no adivinar.",
        "fb_dir": "Muchas calles de Denver llevan el mismo nombre a los dos lados de la ciudad. "
                  "¿La tuya es North, South, East o West?",
        "fb_reply": "Responde con una o dos cosas y seguimos desde ahí.",
    },
}
_MESES = "ene feb mar abr may jun jul ago sep oct nov dic".split()


def _usd(n: int) -> str:
    return f"${n:,}"


def _day(d: date, lang: str) -> str:
    if lang == "es":
        return f"{d.day} {_MESES[d.month - 1]} {d.year}"
    return f"{d:%b} {d.day}, {d.year}"


def _facts(h: Home, t: dict) -> str:
    out = [t["sqft"].format(v=f"{h.sqft:,}"), t["built"].format(v=h.built)]
    if h.beds:
        out.append(t["beds"].format(v=h.beds))
    if h.baths:
        out.append(t["baths"].format(v=f"{h.baths:g}"))
    if h.basement:
        out.append(t["basement"].format(v=f"{h.basement:,}"))
    if h.lot:
        out.append(t["lot"].format(v=f"{h.lot:,}"))
    return " · ".join(out)


def render(r: Report, *, lang: str, agents: str) -> tuple[str, str, str]:
    """`(subject, text, html)`, both halves without the legal footer."""
    lang = lang if lang in _T else "en"
    t = _T[lang]
    p = '<p style="margin:0 0 14px;">'
    wrap = ('<div style="max-width:600px;margin:0 auto;font:16px/1.5 Helvetica,Arial,sans-serif;'
            'color:#1d2a36;">')

    if r.status != "ready" or r.home is None:
        lines = [t["fb_intro"].format(a=r.typed), t["fb_body"]]
        if r.reason == "ambiguous":
            lines.append(t["fb_dir"])
        html = wrap + "".join(f"{p}{escape(x)}</p>" for x in lines)
        html += f'{p}<b>{t["ask"]}</b><br>{t["fb_reply"]}</p></div>'
        return t["fb_subject"], "\n\n".join([*lines, f"{t['ask']}\n{t['fb_reply']}"]), html

    prices = [c.price for c in r.comps]
    lo, hi = min(prices), max(prices)
    found = [t["equal" if lo == hi else "range"].format(n=len(prices), lo=_usd(lo), hi=_usd(hi))]
    hood = _title(r.home.neighborhood)
    if len(r.wider) >= 5:
        found.append(t["wider"].format(
            n=len(r.wider), hood=hood, lo=_usd(r.wider[0]), hi=_usd(r.wider[-1])))
    found.append(t["why"])
    where = f"{r.home.address}, Denver · {hood}"
    through = t["through"].format(d=_day(r.as_of, lang))
    reply = t["reply"].format(who=agents or t["who"])

    text = "\n\n".join([
        f"{where}\n{through}",
        f"{t['yours'].upper()}\n{r.home.address}\n{_facts(r.home, t)}",
        t["similar"].upper(),
        *(f"{c.home.address}: {_usd(c.price)}\n{t['sold'].format(d=_day(c.sold, lang))}\n"
          f"{_facts(c.home, t)}" for c in r.comps),
        *found, t["limit"], f"{t['ask']}\n{reply}", f"{t['source']} {t['listed']}",
    ])

    # Stacked cards, not the eight-column table of the printed page: most of
    # these are opened on a phone, and Gmail strips <style> blocks.
    def card(h: Home, price: str, sold: str, bg: str) -> str:
        return (
            f'<div style="background:{bg};border:1px solid #e0e4e8;border-radius:8px;'
            'padding:14px 16px;margin:0 0 10px;">'
            f'<div style="font-size:17px;font-weight:bold;color:#032D52;">{escape(h.address)}</div>'
            + (f'<div style="font-size:22px;font-weight:bold;color:#032D52;">{price}</div>'
               f'<div>{escape(sold)}</div>' if price else "")
            + f'<div style="font-size:14px;color:#4d5a66;">{escape(_facts(h, t))}</div></div>'
        )

    h2 = '<h2 style="font:bold 18px Georgia,serif;color:#032D52;margin:22px 0 8px;">'
    html = (
        wrap
        + '<h1 style="font:bold 26px/1.2 Georgia,serif;color:#032D52;margin:0 0 6px;">'
        f'{escape(t["subject"])}</h1>'
        f'<div style="border-bottom:3px solid #FBB300;padding-bottom:12px;color:#4d5a66;">'
        f'{escape(where)}<br>{escape(through)}</div>'
        f'{h2}{t["yours"]}</h2>{card(r.home, "", "", "#FFF6DC")}'
        f'{h2}{t["similar"]}</h2>'
        + "".join(card(c.home, _usd(c.price), t["sold"].format(d=_day(c.sold, lang)), "#ffffff")
                  for c in r.comps)
        + '<div style="height:8px;"></div>'
        + "".join(f"{p}{escape(x)}</p>" for x in [*found, t["limit"]])
        + '<div style="background:#032D52;color:#ffffff;border-radius:8px;padding:18px 20px;">'
        f'<div style="font:bold 20px Georgia,serif;color:#FBB300;margin-bottom:6px;">{t["ask"]}</div>'
        f'{escape(reply)}</div>'
        f'<p style="font-size:12px;color:#5b6875;margin:16px 0 0;">{t["source"]} {t["listed"]}</p>'
        "</div>"
    )
    return t["subject"], text, html


# ── The sending ──────────────────────────────────────────────────────────────


async def send_sold_report(lead_id: int, *, message: str | None) -> str | None:
    """Mail the report, or the plain email when there is none. Never raises.

    Returns the line the operator's notice carries, or None when this lane does
    not apply, in which case the form is answered and announced as always.
    """
    from app.config import get_settings
    from app.services.tenant_context import get_org_id

    typed = address_in(message)
    s = get_settings()
    if not typed or not s.SOLD_REPORT_ORG_ID or s.SOLD_REPORT_ORG_ID != get_org_id():
        return None
    try:
        return await _compose_and_mail(lead_id, typed, message or "", s.SOLD_REPORT_AGENTS.strip())
    except Exception as exc:  # noqa: BLE001 — the capture already succeeded
        log.error("Lead %d: sold report failed: %s", lead_id, exc)
        return None


async def _compose_and_mail(
    lead_id: int, typed: str, message: str, agents: str
) -> str | None:
    from sqlalchemy import select

    from app.db.base import get_session_factory
    from app.models import AgentSettings, Lead
    from app.models.channel_route import CHANNEL_EMAIL
    from app.services.capture import may_send_automated
    from app.services.lead_traffic import is_noncommercial

    lang = "es" if re.search(r"La casa:", message, re.IGNORECASE) else "en"

    async with get_session_factory()() as db:
        lead = (await db.execute(select(Lead).where(Lead.id == lead_id))).scalar_one_or_none()
        if (
            lead is None
            or not (lead.email or "").strip()
            or lead.human_takeover
            or is_noncommercial(lead.meta)
            or not await may_send_automated(lead, CHANNEL_EMAIL, db)
        ):
            return None
        brokerage = (await db.execute(select(AgentSettings.brokerage_line))).scalars().first()
        try:
            footer = build_footer(lead_id=lead_id, brokerage_line=brokerage, lang=lang)
            footer_html = build_footer_html(lead_id=lead_id, brokerage_line=brokerage, lang=lang)
        except MissingPostalAddress as exc:
            log.info("Lead %d: sold report not sent — %s", lead_id, exc)
            return None

        today = datetime.now(ZoneInfo("America/Denver")).date()
        try:
            report = await asyncio.wait_for(
                build_report(typed, today=today), timeout=LOOKUP_TIMEOUT_SECONDS
            )
        except Exception as exc:  # noqa: BLE001 — the owner still gets an answer
            log.error("Lead %d: registry lookup failed: %s", lead_id, type(exc).__name__)
            report = Report("fallback", typed, today, "registry_down")

        subject, text, html = render(report, lang=lang, agents=agents)
        body = f"{text}\n\n—\n{footer}"
        external_id: str | None = None
        failure: str | None = None
        try:
            sent = await send_email(
                to=lead.email,
                subject=subject,
                body_text=body,
                body_html=html.removesuffix("</div>") + footer_html + "</div>",
                unsubscribe_url=unsubscribe_url(lead_id),
            )
            external_id = str((sent or {}).get("id") or "") or None
            failure = None if external_id else "the provider returned no id"
        except Exception as exc:  # noqa: BLE001
            failure = f"{type(exc).__name__}: {exc}"[:500]
            log.error("Lead %d: sold report send failed: %s", lead_id, failure)

        summary = _summary(report)
        try:
            await _file(
                db, lead, report, message=message, subject=subject, body=body,
                summary=summary, external_id=external_id, failure=failure, lang=lang,
            )
        except Exception as exc:  # noqa: BLE001 — it was mailed; never answer twice
            log.error("Lead %d: sold report not filed: %s", lead_id, exc)
            summary = f"{summary} (NOT filed in the panel)"
    return summary if external_id else f"THE EMAIL FAILED, nothing reached them. {summary}"


def _summary(report: Report) -> str:
    if report.home is None:
        return f"No figures sent for {report.typed} ({report.reason})"
    return f"{report.home.address}: " + "; ".join(
        f"{c.home.address} {_usd(c.price)} ({c.sold.isoformat()})" for c in report.comps
    )


async def _file(
    db: Any, lead: Any, report: Report, *, message: str, subject: str, body: str,
    summary: str, external_id: str | None, failure: str | None, lang: str,
) -> None:
    from sqlalchemy import select

    from app.models import (
        Conversation,
        ConversationStatus,
        Message,
        MessageDirection,
        MessageSender,
        MessageStatus,
    )
    from app.models.channel_route import CHANNEL_EMAIL
    from app.services.delivery import MAX_ATTEMPTS

    # The EMAIL thread, not the form's `web` one: their answer arrives by
    # email, and Clara reads only the thread it lands in. The form's own
    # sentence goes in first so that thread opens with the owner speaking.
    conv = (
        await db.execute(
            select(Conversation)
            .where(
                Conversation.lead_id == lead.id,
                Conversation.channel == CHANNEL_EMAIL,
                Conversation.status == ConversationStatus.ACTIVE,
            )
            .order_by(Conversation.id.desc())
        )
    ).scalars().first()
    if conv is None:
        conv = Conversation(lead_id=lead.id, channel=CHANNEL_EMAIL)
        db.add(conv)
        await db.flush()
    now = datetime.now(UTC)
    digest = hashlib.sha256(f"{message}{now.isoformat()}".encode()).hexdigest()[:16]
    db.add(Message(
        conversation_id=conv.id,
        direction=MessageDirection.INBOUND,
        sender=MessageSender.LEAD,
        content=message,
        external_id=f"sold-report:{lead.id}:{digest}",
        created_at=now,
    ))
    db.add(Message(
        conversation_id=conv.id,
        direction=MessageDirection.OUTBOUND,
        sender=MessageSender.AGENT,
        content=body,
        subject=subject,
        internal=False,
        external_id=external_id,
        delivery_status=MessageStatus.SENT if external_id else MessageStatus.FAILED,
        last_error=failure,
        send_attempts=0 if external_id else MAX_ATTEMPTS,
        fair_housing_flags=find_violations(f"{subject} {body}", lang),
        created_at=now + timedelta(milliseconds=1),
    ))
    lead.meta = {
        **(lead.meta or {}),
        "sold_report": {
            "at": now.isoformat(), "status": report.status, "reason": report.reason,
            "summary": summary, "delivered": bool(external_id),
        },
    }
    await db.commit()
