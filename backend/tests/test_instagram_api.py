import json
import logging

import httpx
import pytest

from app.services.instagram_api import (
    CommentGone,
    GraphError,
    InstagramApi,
    MessagingDisabled,
    NotSent,
    RateLimited,
    SendOutcomeUnknown,
    TokenDead,
)

COMMENT = {
    "id": "18118412747061880",
    "text": "Home",
    "timestamp": "2026-12-12T04:47:06+0000",
    "from": {"id": "1475624184658354", "username": "enderjnets"},
    "username": "enderjnets",
}
MEDIA = {
    "id": "17882163717567781",
    "permalink": "https://www.instagram.com/reel/Dgyjf6TsiG6/",
    "media_product_type": "REELS",
    "caption": "hola",
    "timestamp": "2026-12-11T10:00:00+0000",
    "comments_count": 1,
    "username": "denverhomestory",
}


def api(handler):
    client = httpx.AsyncClient(transport=httpx.MockTransport(handler))
    return InstagramApi("TOK123", "999", "v27.0", client=client)


def error(code, message="boom", status=400):
    return httpx.Response(status, json={"error": {"message": message, "code": code}})


async def test_token_travels_in_header_not_url():
    seen = []

    def handler(request):
        assert request.headers["authorization"] == "Bearer TOK123"
        assert "TOK123" not in str(request.url)
        assert "access_token" not in str(request.url)
        seen.append(request)
        return httpx.Response(200, json={"data": [MEDIA, {**MEDIA, "id": "2", "caption": None}]})

    media = await api(handler).recent_media(10)
    assert str(seen[0].url).startswith("https://graph.facebook.com/v27.0/999/media")
    assert seen[0].url.params["limit"] == "10"
    assert media[0].comments_count == 1
    assert media[0].timestamp.tzinfo is not None
    assert media[1].caption is None


async def test_media_carries_the_owner_username():
    seen = []

    def handler(request):
        seen.append(request)
        return httpx.Response(
            200, json={"data": [MEDIA, {k: v for k, v in MEDIA.items() if k != "username"}]}
        )

    media = await api(handler).recent_media(10)
    assert "username" in seen[0].url.params["fields"].split(",")
    assert media[0].username == "denverhomestory"
    assert media[1].username is None


async def test_comments_follow_paging_next():
    nxt = "https://graph.facebook.com/v27.0/m1/comments?after=XYZ&limit=50"
    calls = []

    def handler(request):
        calls.append(str(request.url))
        assert request.headers["authorization"] == "Bearer TOK123"
        if "after=XYZ" in str(request.url):
            return httpx.Response(200, json={"data": [{**COMMENT, "id": "c3"}]})
        return httpx.Response(
            200,
            json={
                "data": [COMMENT, {**COMMENT, "id": "c2"}],
                "paging": {"next": nxt},
            },
        )

    comments = await api(handler).comments("m1")
    assert [c.id for c in comments] == ["18118412747061880", "c2", "c3"]
    assert comments[0].user_id == "1475624184658354"
    assert comments[0].username == "enderjnets"
    assert calls[1] == nxt
    calls.clear()
    assert len(await api(handler).comments("m1", max_items=2)) == 2
    assert len(calls) == 1


async def test_comment_without_from_is_skipped_and_username_falls_back():
    no_from = {k: v for k, v in COMMENT.items() if k != "from"}
    only_id = {**COMMENT, "id": "c9", "from": {"id": "77"}, "username": "top"}
    long_name = {**COMMENT, "id": "c10", "from": {"id": "78", "username": "x" * 150}}

    def handler(request):
        return httpx.Response(200, json={"data": [no_from, only_id, long_name]})

    comments = await api(handler).comments("m1")
    assert [c.id for c in comments] == ["c9", "c10"]
    assert comments[0].username == "top"
    assert len(comments[1].username) == 100


async def test_send_returns_message_id():
    def handler(request):
        assert request.method == "POST"
        assert request.url.path == "/v27.0/999/messages"
        assert request.headers["authorization"] == "Bearer TOK123"
        assert json.loads(request.content) == {
            "recipient": {"comment_id": "c1"},
            "message": {"text": "hi"},
        }
        return httpx.Response(200, json={"recipient_id": "1475624184658354", "message_id": "mid"})

    assert await api(handler).send_private_reply("c1", "hi") == "mid"


async def test_error_mapping():
    dm = "The account owner has disabled access to Instagram Direct Messaging Outside of Instagram App"
    with pytest.raises(TokenDead):
        await api(lambda r: error(190)).recent_media(1)
    with pytest.raises(MessagingDisabled):
        await api(lambda r: error(200, dm)).send_private_reply("c", "t")
    with pytest.raises(RateLimited):
        await api(lambda r: error(4)).comments("m")
    for code in (100, 10, 551):
        with pytest.raises(CommentGone):
            await api(lambda r, c=code: error(c)).send_private_reply("c", "t")
    with pytest.raises(TokenDead):
        await api(lambda r: error(190)).send_private_reply("c", "t")


async def test_other_errors_are_plain_graph_error():
    with pytest.raises(GraphError) as e:
        await api(lambda r: error(100)).comments("m")
    assert type(e.value) is GraphError and e.value.code == 100
    with pytest.raises(GraphError) as e:
        await api(lambda r: error(999, "x")).send_private_reply("c", "t")
    assert type(e.value) is GraphError
    with pytest.raises(GraphError) as e:
        await api(lambda r: error(200, "other")).send_private_reply("c", "t")
    assert type(e.value) is GraphError
    with pytest.raises(GraphError) as e:
        await api(lambda r: httpx.Response(502, text="<html>bad gateway</html>")).recent_media(1)
    assert type(e.value) is GraphError and e.value.code == 502


async def test_send_without_message_id_never_raises():
    def handler(request):
        return httpx.Response(200, json={"recipient_id": "1"})

    assert await api(handler).send_private_reply("c", "t") == ""
    assert await api(lambda r: httpx.Response(200, text="ok")).send_private_reply("c", "t") == ""


@pytest.mark.parametrize("exc", [httpx.ReadTimeout, httpx.ReadError, httpx.RemoteProtocolError])
async def test_send_transport_failure_is_outcome_unknown(exc):
    def handler(request):
        raise exc("x", request=request)

    with pytest.raises(SendOutcomeUnknown) as e:
        await api(handler).send_private_reply("c", "t")
    assert e.value.code == 0


async def test_connect_error_is_not_sent_on_any_call():
    def handler(request):
        raise httpx.ConnectError("nope", request=request)

    for call in (
        lambda a: a.send_private_reply("c", "t"),
        lambda a: a.recent_media(1),
    ):
        with pytest.raises(GraphError) as e:
            await call(api(handler))
        assert type(e.value) is NotSent and e.value.code == 0


async def test_read_transport_error_is_graph_error():
    def handler(request):
        raise httpx.ReadTimeout("slow", request=request)

    with pytest.raises(GraphError) as e:
        await api(handler).comments("m")
    assert type(e.value) is GraphError and e.value.code == 0


async def test_malformed_comment_between_good_ones_is_skipped():
    bad = [
        {"id": "b1", "text": "x", "from": "notadict", "timestamp": COMMENT["timestamp"]},
        {"id": "b2", "text": "x", "from": {"id": "5"}, "timestamp": "garbage"},
        {"text": "x", "from": {"id": "5"}, "timestamp": COMMENT["timestamp"]},
        "junk",
    ]

    def handler(request):
        data = [COMMENT, *bad, {**COMMENT, "id": "c2"}]
        return httpx.Response(200, json={"data": data})

    comments = await api(handler).comments("m")
    assert [c.id for c in comments] == ["18118412747061880", "c2"]


async def test_malformed_media_is_skipped():
    def handler(request):
        no_link = {k: v for k, v in MEDIA.items() if k != "permalink"}
        return httpx.Response(200, json={"data": [no_link, MEDIA]})

    assert [m.id for m in await api(handler).recent_media(5)] == [MEDIA["id"]]


@pytest.mark.parametrize("paging", [None, "x", []])
async def test_paging_null_or_non_dict_ends_pages(paging):
    calls = []

    def handler(request):
        calls.append(1)
        return httpx.Response(200, json={"data": [COMMENT], "paging": paging})

    assert len(await api(handler).comments("m")) == 1
    assert len(calls) == 1


@pytest.mark.parametrize("body", [[1], {"data": None}, {"nodata": 1}])
async def test_unexpected_body_shape_is_graph_error(body):
    with pytest.raises(GraphError) as e:
        await api(lambda r: httpx.Response(200, json=body)).comments("m")
    assert e.value.code == 0


async def test_non_int_error_code_is_graph_error():
    resp = httpx.Response(400, json={"error": {"code": "oops", "message": "m"}})
    with pytest.raises(GraphError) as e:
        await api(lambda r: resp).recent_media(1)
    assert type(e.value) is GraphError and e.value.code == 0


async def test_max_items_truncates_in_the_middle_of_a_page():
    def handler(request):
        data = [{**COMMENT, "id": f"c{i}"} for i in range(5)]
        return httpx.Response(200, json={"data": data, "paging": {"next": "https://x/y?a=1"}})

    comments = await api(handler).comments("m", max_items=3)
    assert [c.id for c in comments] == ["c0", "c1", "c2"]


async def test_hitting_max_items_warns_with_the_media_id_only(caplog):
    nxt = "https://graph.facebook.com/v27.0/m1/comments?after=SECRETCURSOR"

    def handler(request):
        return httpx.Response(
            200,
            json={
                "data": [{**COMMENT, "id": f"c{i}"} for i in range(3)],
                "paging": {"next": nxt},
            },
        )

    with caplog.at_level(logging.WARNING, logger="app.services.instagram_api"):
        assert len(await api(handler).comments("m1", max_items=3)) == 3
        assert len(await api(handler).comments("m2", max_items=2)) == 2

    warned = [r.getMessage() for r in caplog.records if r.levelno == logging.WARNING]
    assert len(warned) == 2
    assert "m1" in warned[0] and "m2" in warned[1]
    assert not any("SECRETCURSOR" in w or "TOK123" in w for w in warned)


async def test_reading_every_comment_does_not_warn(caplog):
    def handler(request):
        return httpx.Response(200, json={"data": [{**COMMENT, "id": f"c{i}"} for i in range(3)]})

    with caplog.at_level(logging.WARNING, logger="app.services.instagram_api"):
        assert len(await api(handler).comments("m1", max_items=3)) == 3

    assert [r for r in caplog.records if r.levelno == logging.WARNING] == []
