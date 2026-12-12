from dataclasses import dataclass
from datetime import datetime

import httpx

_TS = "%Y-%m-%dT%H:%M:%S%z"
_RATE_CODES = {4, 17, 32, 613}
_GONE_CODES = {100, 10, 551}


class GraphError(Exception):
    def __init__(self, code: int, message: str):
        super().__init__(f"Graph error {code}: {message}")
        self.code = code
        self.message = message


class TokenDead(GraphError):
    pass


class MessagingDisabled(GraphError):
    pass


class RateLimited(GraphError):
    pass


class CommentGone(GraphError):
    pass


@dataclass(frozen=True)
class Media:
    id: str
    caption: str | None
    permalink: str
    timestamp: datetime
    comments_count: int


@dataclass(frozen=True)
class Comment:
    id: str
    text: str
    user_id: str
    username: str | None
    timestamp: datetime


def _parse_ts(value: str) -> datetime:
    return datetime.strptime(value, _TS)


class InstagramApi:
    def __init__(
        self,
        token: str,
        ig_user_id: str,
        version: str,
        client: httpx.AsyncClient | None = None,
    ):
        self._ig_user_id = ig_user_id
        self._base = f"https://graph.facebook.com/{version}"
        self._headers = {"Authorization": f"Bearer {token}"}
        self._owns_client = client is None
        self._client = client or httpx.AsyncClient(timeout=20.0)

    async def aclose(self) -> None:
        if self._owns_client:
            await self._client.aclose()

    async def _request(
        self, method: str, url: str, *, sending: bool = False, **kwargs
    ) -> dict:
        resp = await self._client.request(
            method, url, headers=self._headers, timeout=20.0, **kwargs
        )
        try:
            body = resp.json()
        except ValueError:
            body = None
        err = body.get("error") if isinstance(body, dict) else None
        if isinstance(err, dict):
            raise self._map_error(int(err.get("code") or 0), str(err.get("message", "")), sending)
        if resp.status_code >= 400 or not isinstance(body, dict):
            raise GraphError(resp.status_code, resp.text[:200])
        return body

    @staticmethod
    def _map_error(code: int, message: str, sending: bool) -> GraphError:
        if code == 190:
            return TokenDead(code, message)
        if code == 200 and "Direct Messaging" in message:
            return MessagingDisabled(code, message)
        if code in _RATE_CODES:
            return RateLimited(code, message)
        if sending and code in _GONE_CODES:
            return CommentGone(code, message)
        return GraphError(code, message)

    async def recent_media(self, limit: int) -> list[Media]:
        body = await self._request(
            "GET",
            f"{self._base}/{self._ig_user_id}/media",
            params={
                "fields": "id,caption,permalink,timestamp,comments_count",
                "limit": limit,
            },
        )
        return [
            Media(
                id=m["id"],
                caption=m.get("caption"),
                permalink=m["permalink"],
                timestamp=_parse_ts(m["timestamp"]),
                comments_count=int(m.get("comments_count", 0)),
            )
            for m in body.get("data", [])
        ]

    async def comments(self, media_id: str, max_items: int = 500) -> list[Comment]:
        out: list[Comment] = []
        url: str | None = f"{self._base}/{media_id}/comments"
        params: dict | None = {"fields": "id,text,timestamp,username,from", "limit": 50}
        while url and len(out) < max_items:
            body = await self._request("GET", url, params=params)
            for c in body.get("data", []):
                sender = c.get("from") or {}
                if not sender.get("id"):
                    continue
                username = sender.get("username") or c.get("username")
                out.append(
                    Comment(
                        id=c["id"],
                        text=c.get("text", ""),
                        user_id=str(sender["id"]),
                        username=username[:100] if username else None,
                        timestamp=_parse_ts(c["timestamp"]),
                    )
                )
                if len(out) >= max_items:
                    break
            url = body.get("paging", {}).get("next")
            params = None
        return out

    async def send_private_reply(self, comment_id: str, text: str) -> str:
        body = await self._request(
            "POST",
            f"{self._base}/{self._ig_user_id}/messages",
            sending=True,
            json={"recipient": {"comment_id": comment_id}, "message": {"text": text}},
        )
        return str(body["message_id"])
