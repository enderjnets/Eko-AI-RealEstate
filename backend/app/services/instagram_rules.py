import re
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

_HOME_WORD = re.compile(r"\bhome\b", re.IGNORECASE)
_UTM_SOURCE = "instagram"
_UTM_MEDIUM = "dm"
_UTM_CAMPAIGN = "home"


def comment_asks_for_home(text: str) -> bool:
    return _HOME_WORD.search(text) is not None


def _normalize_spaces(text: str) -> str:
    return " ".join(text.split()).casefold()


def caption_has_cta(caption: str | None, phrase: str) -> bool:
    needle = _normalize_spaces(phrase)
    if caption is None or not needle:
        return False
    return needle in _normalize_spaces(caption)


def build_link(base_url: str, utm_content: str) -> str:
    parts = urlsplit(base_url)
    query = parse_qsl(parts.query, keep_blank_values=True)
    query += [
        ("utm_source", _UTM_SOURCE),
        ("utm_medium", _UTM_MEDIUM),
        ("utm_campaign", _UTM_CAMPAIGN),
        ("utm_content", utm_content),
    ]
    return urlunsplit(parts._replace(query=urlencode(query)))


def short_link(base_url: str, utm_content: str) -> str:
    code = utm_content.removeprefix("piece-")
    return f"{base_url}{code}"


def render_dm(template: str, link: str) -> str:
    if "{link}" not in template:
        raise ValueError("DM template must contain the {link} placeholder")
    return template.replace("{link}", link)
