import httpx
import pytest

from app.services.instagram_api import (
    CommentGone,
    GraphError,
    InstagramApi,
    MessagingDisabled,
    RateLimited,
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
}


def api(handler):
    client = httpx.AsyncClient(transport=httpx.MockTransport(handler))
    return InstagramApi("T", "999", "v27.0", client=client)


def error(code, message="boom", status=400):
    return httpx.Response(status, json={"error": {"message": message, "code": code}})


async def test_token_travels_in_header_not_url():
    seen = []

    def handler(request):
        assert request.headers["authorization"] == "Bearer T"
        assert "T" not in str(request.url).replace("graph.facebook.com", "")
        assert "access_token" not in str(request.url)
        seen.append(request)
        return httpx.Response(200, json={"data": [MEDIA, {**MEDIA, "id": "2", "caption": None}]})

    media = await api(handler).recent_media(10)
    assert str(seen[0].url).startswith("https://graph.facebook.com/v27.0/999/media")
    assert seen[0].url.params["limit"] == "10"
    assert media[0].comments_count == 1
    assert media[0].timestamp.tzinfo is not None
    assert media[1].caption is None


async def test_comments_follow_paging_next():
    nxt = "https://graph.facebook.com/v27.0/m1/comments?after=XYZ&limit=50"
    calls = []

    def handler(request):
        calls.append(str(request.url))
        assert request.headers["authorization"] == "Bearer T"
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
        assert request.headers["authorization"] == "Bearer T"
        import json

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
