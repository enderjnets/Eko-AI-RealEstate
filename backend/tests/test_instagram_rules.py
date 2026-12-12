from pathlib import Path

import pytest

from app.config import Settings
from app.services.instagram_rules import (
    build_link,
    caption_has_cta,
    comment_asks_for_home,
    render_dm,
    short_link,
)


@pytest.mark.parametrize(
    "t", ["HOME", "home", "Home!", "Home 🏡", "🏰 HOME", "home.", "I want HOME please"]
)
def test_home_counts(t):
    assert comment_asks_for_home(t)


@pytest.mark.parametrize("t", ["homes", "hometown", "Homeowner here", "H O M E", "", "😍"])
def test_not_home(t):
    assert not comment_asks_for_home(t)


def test_cta_phrase_case_and_spacing():
    assert caption_has_cta("…Comment  HOME and we'll DM you…", "comment home")
    assert not caption_has_cta("Welcome home to Capitol Hill", "comment home")
    assert not caption_has_cta(None, "comment home")


@pytest.mark.parametrize("phrase", ["", "   ", "\n\t"])
def test_blank_cta_phrase_matches_no_caption(phrase):
    assert not caption_has_cta("Comment HOME and we'll DM you", phrase)
    assert not caption_has_cta("", phrase)


def test_link_keeps_query_and_puts_utm_before_fragment():
    assert build_link("https://www.denverhomestory.com/?intent=value#consult", "piece-212") == (
        "https://www.denverhomestory.com/?intent=value&utm_source=instagram&utm_medium=dm"
        "&utm_campaign=home&utm_content=piece-212#consult"
    )


def test_render_requires_link_placeholder():
    with pytest.raises(ValueError):
        render_dm("no placeholder", "x")


def test_short_link_uses_the_piece_number():
    assert short_link("https://www.denverhomestory.com/h/", "piece-212") == (
        "https://www.denverhomestory.com/h/212"
    )


def test_short_link_keeps_the_media_tag():
    assert short_link("https://www.denverhomestory.com/h/", "ig-17882163717567781") == (
        "https://www.denverhomestory.com/h/ig-17882163717567781"
    )


@pytest.mark.parametrize(("code", "param"), [("piece-X", ":piece"), ("ig-X", ":media")])
def test_frontend_short_redirect_adds_the_same_tags_as_the_long_link(code, param):
    next_config = Path(__file__).resolve().parents[2] / "frontend" / "next.config.js"
    long_link = build_link(Settings.model_fields["IG_COMMENT_DM_URL"].default, code)
    path = long_link.removeprefix("https://www.denverhomestory.com").replace("-X#", f"-{param}#")
    assert f'destination: "{path}"' in next_config.read_text()
