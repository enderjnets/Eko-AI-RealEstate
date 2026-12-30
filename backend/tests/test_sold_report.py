"""The sold-homes report: which house, which sales, and what the email may say.

No database and no network. The registry is a fake that answers like Denver's:
the point is every case where the right outcome is to send NO figures.
"""
from __future__ import annotations

import copy
from datetime import date

import pytest

from app.services import sold_report as sr

TODAY = date(2026, 12, 25)
MSG = "I'd like to know what my property is worth. The home: "


def house(parid: str, nbr: int, name: str, **kw) -> dict:
    return {
        "PARID": parid, "SITE_NBR": nbr, "SITE_DIR": "S", "SITE_NAME": name,
        "SITE_MODE": "BLVD", "SITE_MORE": None, "D_CLASS_CN": "SFR Grade C",
        "LAND_SQFT": 6250, "AREA_ABG": 1000, "FBSMT_SQFT": 500, "BED_RMS": 3,
        "FULL_B": 1, "HLF_B": 1, "CCYRBLT": 1954, "NBHD_1_CN": "MAR LEE", **kw,
    }


def sale(parid: str, price: int, md: int = 1101, rec: int = 20261105, **kw) -> dict:
    return {
        "PARID": float(parid), "SALE_YEAR": 2026, "SALE_MONTHDAY": md,
        "RECEPTION_DATE": rec, "SALE_PRICE": price, **kw,
    }


HOME = house("0000000000001", 1951, "LOWELL")
NEAR = [house(f"000000000001{i}", 2000 + i, "KNOX") for i in range(3)]


class Registry:
    def __init__(self, homes=None, sales=None, near=None):
        self.homes = homes if homes is not None else [HOME]
        self.sales = sales if sales is not None else [
            sale("0000000000010", 400000), sale("0000000000011", 415000),
        ]
        self.near = near if near is not None else NEAR
        self.asked: list[tuple[str, str]] = []

    async def __call__(self, layer: str, where: str, fields: str) -> list[dict]:
        self.asked.append((where, fields))
        if layer == sr.SALES_LAYER:
            return copy.deepcopy(self.sales)
        return copy.deepcopy(self.homes if "SITE_NBR" in where else self.near)


async def build(address: str, reg: Registry):
    return await sr.build_report(address, today=TODAY, query=reg)


@pytest.mark.parametrize("text,want", [
    (MSG + "1951 S Lowell Blvd", "1951 S Lowell Blvd"),
    ("Quiero vender. La casa: 1951 S Lowell Blvd, Denver", "1951 S Lowell Blvd, Denver"),
    (MSG + "1951 S Lowell Blvd, Denver.", "1951 S Lowell Blvd, Denver"),
    (MSG + "Wash Park", None),
    ("I'm looking to buy. What I'm looking for: 3 beds under 600k", None),
    ("I'd like to know what my property is worth.", None),
    (None, None),
])
def test_only_a_home_with_a_street_number_enters_this_lane(text, want) -> None:
    assert sr.address_in(text) == want


@pytest.mark.parametrize("typed", [
    "1951 S Lowell Blvd", "1951 south lowell boulevard, Denver, CO 80219",
    "1951 S. Lowell", "1951 S LOWELL BLVD Denver Colorado",
])
@pytest.mark.asyncio
async def test_the_ways_a_person_types_one_address(typed: str) -> None:
    out = await build(typed, Registry())
    assert out.status == "ready"
    assert [c.price for c in out.comps] == [400000, 415000]


@pytest.mark.parametrize("typed,reason", [
    ("1951 S Lowell Blvd, Lakewood", "outside_denver"),
    ("1951 S Lowell Blvd, 80013", "outside_denver"),
    ("1951 S Lowell Blvd Apt 4", "unit"),
    ("1951 S Lowell Blvd #4", "unit"),
    ("1951 N Lowell Blvd", "not_found"),
    ("1951 S Lowell St", "not_found"),
    ("1951 S Pearl St", "not_found"),
])
@pytest.mark.asyncio
async def test_an_address_we_cannot_stand_behind_gets_no_figures(typed, reason) -> None:
    out = await build(typed, Registry())
    assert (out.status, out.reason, out.comps) == ("fallback", reason, [])


@pytest.mark.asyncio
async def test_north_and_south_are_asked_about_never_guessed() -> None:
    twin = house("0000000000002", 1951, "LOWELL", SITE_DIR="N")
    out = await build("1951 Lowell Blvd", Registry(homes=[HOME, twin]))
    assert (out.status, out.reason) == ("fallback", "ambiguous")
    assert (await build("1951 S Lowell Blvd", Registry(homes=[HOME, twin]))).status == "ready"
    # The only match is the southern one: still not an answer.
    assert (await build("1951 Lowell Blvd", Registry(homes=[HOME]))).reason == "ambiguous"
    assert (await build("1951 Lowell Blvd", Registry(homes=[twin]))).status == "ready"


@pytest.mark.parametrize("bad", [
    sale("0000000000011", 415000, md=1230),                  # dated in the future
    sale("0000000000011", 415000, md=231),                   # not a date
    sale("0000000000011", 415000, md=501, rec=20260505),     # older than 183 days
    sale("0000000000011", 415000, rec=20270105),             # not recorded yet
    sale("0000000000001", 415000),                           # the home itself
    sale("0000000000010", 400000),                           # same house twice
])
@pytest.mark.asyncio
async def test_one_good_sale_is_not_a_comparison(bad: dict) -> None:
    out = await build("1951 S Lowell Blvd", Registry(sales=[sale("0000000000010", 400000), bad]))
    assert (out.status, out.reason) == ("fallback", "few_sales")


@pytest.mark.parametrize("flip", [False, True])
@pytest.mark.asyncio
async def test_a_house_resold_the_same_day_counts_once_at_the_final_price(flip) -> None:
    deeds = [sale("0000000000010", 377000),
             sale("0000000000010", 390000, rec=20261106)]
    reg = Registry(sales=[*(reversed(deeds) if flip else deeds), sale("0000000000011", 415000)])
    out = await build("1951 S Lowell Blvd", reg)
    assert [c.price for c in out.comps] == [390000, 415000]


@pytest.mark.parametrize("change", [
    {"AREA_ABG": 1300}, {"CCYRBLT": 1990}, {"D_CLASS_CN": "RESIDENTIAL-ROWHOUSE"},
    {"NBHD_1_CN": "RUBY HILL"}, {"AREA_ABG": None}, {"CCYRBLT": None},
])
@pytest.mark.asyncio
async def test_a_different_house_is_not_a_comparable(change: dict) -> None:
    near = [NEAR[0], {**NEAR[1], **change}]
    out = await build("1951 S Lowell Blvd", Registry(near=near))
    assert out.reason == "few_sales"


@pytest.mark.asyncio
async def test_missing_optional_details_do_not_break_it() -> None:
    near = [{**h, "FBSMT_SQFT": None, "LAND_SQFT": None, "BED_RMS": None,
             "FULL_B": None, "HLF_B": None} for h in NEAR]
    out = await build("1951 S Lowell Blvd", Registry(near=near))
    assert out.status == "ready"
    _, text, html = sr.render(out, lang="en", agents="")
    assert "None" not in text + html


@pytest.mark.asyncio
async def test_owner_names_are_never_requested() -> None:
    reg = Registry()
    await build("1951 S Lowell Blvd", reg)
    assert len(reg.asked) == 3
    for _, fields in reg.asked:
        assert not {"OWNER", "CO_OWNER", "GRANTOR", "GRANTEE", "*"} & set(fields.split(","))


@pytest.mark.asyncio
async def test_a_neighbourhood_with_an_apostrophe_is_quoted() -> None:
    reg = Registry(homes=[{**HOME, "NBHD_1_CN": "O'NEIL"}])
    await build("1951 S Lowell Blvd", reg)
    assert "O''NEIL" in reg.asked[1][0]


@pytest.mark.parametrize("lang", ["en", "es"])
@pytest.mark.asyncio
async def test_the_report_says_the_sales_and_never_a_value(lang: str) -> None:
    out = await build("1951 S Lowell Blvd", Registry())
    subject, text, html = sr.render(out, lang=lang, agents="Natalia or Robbie")
    for body in (text, html):
        assert "$400,000" in body and "$415,000" in body
        assert "TEST SAMPLE" not in body
    asked = "What have you updated since you bought it?" if lang == "en" else "¿Qué has reformado desde que la compraste?"
    assert asked in text and asked in html
    assert "City and County of Denver" in text
    low = (subject + text).lower()
    for claim in ("your home is worth", "tu casa vale", "estimated value", "guarantee"):
        assert claim not in low


@pytest.mark.asyncio
async def test_the_fallback_has_no_dollar_sign_and_escapes_what_they_typed() -> None:
    out = await build("99 <b>Nowhere</b> St", Registry(homes=[]))
    _, text, html = sr.render(out, lang="en", agents="")
    assert "$" not in text + html
    assert "<b>Nowhere" not in html
    assert "What have you updated since you bought it?" in text


@pytest.mark.parametrize("text,want", [
    ("No thanks", True), ("Not interested.", True), ("no, gracias", True),
    ("We redid the kitchen in 2021", False),
    ("No updates, but we want to sell in March", False),
    ("Not interested in selling before spring, but call me", False), ("", False),
])
def test_a_plain_no_is_told_apart_from_an_answer(text: str, want: bool) -> None:
    assert sr.is_plain_no(text) is want
