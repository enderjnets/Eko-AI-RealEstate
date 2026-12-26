"""The writer's instructions must never reach a caption.

Piece 200 was published on three networks with "First line under 125 chars:" in
it, and piece 230 reached the approval screen with a second wording.
"""

from __future__ import annotations

import pytest

from app.services.content_studio import text_violations


def _leaks(**fields: str) -> list[dict[str, str]]:
    base = {"hook": None, "script": None, "caption": None, "scenes": None}
    return [
        v for v in text_violations(**{**base, **fields}) if v["category"] == "leaked_instruction"
    ]


@pytest.mark.parametrize(
    "caption",
    [
        "Try the numbers yourself. First line under 125 chars: $4,000 in rent.",
        "Move the slider to test it.\nThe first line is under 125 characters.",
        "La primera frase tiene menos de 125 caracteres.",
        "Caption: Denver from above.",
        "Denver from above.\nCTA: follow us",
    ],
)
def test_instructions_in_a_caption_are_refused(caption: str) -> None:
    assert _leaks(caption=caption)


def test_the_hook_is_read_too() -> None:
    assert _leaks(hook="Hook: Denver from above")[0]["where"] == "hook"


@pytest.mark.parametrize(
    "caption",
    [
        "In 1922, five friends climbed a 14,000-foot mountain.",
        "Clara, our host, is an AI-generated character.",
        "First line of the railroad, 125 years ago.",
        "Comment HOME and we'll DM you a free look at what your Denver home is worth.",
        "Photos: Library of Congress. Sources: Denver Public Library.",
    ],
)
def test_real_captions_pass(caption: str) -> None:
    assert _leaks(caption=caption) == []
