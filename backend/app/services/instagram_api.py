import logging
from dataclasses import dataclass
from datetime import datetime

import httpx

log = logging.getLogger(__name__)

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


class SendOutcomeUnknown(GraphError):
    """The request may have reached Instagram; the caller must never retry it."""


class NotSent(GraphError):
    """The connection was never made, so nothing reached Instagram: safe to retry."""


@dataclass(frozen=True)
class Media:
    id: str
    caption: str | None
    permalink: str
    timestamp: datetime
    comments_count: int
    username: str | None = None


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
        try:
            resp = await self._client.request(
                method, url, headers=self._headers, timeout=20.0, **kwargs
            )
        except httpx.ConnectError as exc:
            raise NotSent(0, f"connect failed: {exc}") from exc
        except (httpx.TimeoutException, httpx.ReadError, httpx.RemoteProtocolError) as exc:
            if sending:
                raise SendOutcomeUnknown(0, f"send outcome unknown: {exc!r}") from exc
            raise GraphError(0, f"transport error: {exc!r}") from exc
        except httpx.TransportError as exc:
            if sending:
                raise SendOutcomeUnknown(0, f"send outcome unknown: {exc!r}") from exc
            raise GraphError(0, f"transport error: {exc!r}") from exc
        try:
            body = resp.json()
        except ValueError:
            body = None
        err = body.get("error") if isinstance(body, dict) else None
        if isinstance(err, dict):
            try:
                code = int(err.get("code") or 0)
            except (TypeError, ValueError):
                code = 0
            raise self._map_error(code, str(err.get("message", "")), sending)
        if resp.status_code >= 400:
            raise GraphError(resp.status_code, resp.text[:200])
        if not isinstance(body, dict):
            if sending:
                return {}
            raise GraphError(0, "unexpected response body")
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

    @staticmethod
    def _items(body: dict) -> list:
        data = body.get("data")
        if not isinstance(data, list):
            raise GraphError(0, "unexpected response: data is not a list")
        return data

    async def recent_media(self, limit: int) -> list[Media]:
        body = await self._request(
            "GET",
            f"{self._base}/{self._ig_user_id}/media",
            params={
                "fields": "id,caption,permalink,timestamp,comments_count,username",
                "limit": limit,
            },
        )
        out: list[Media] = []
        for m in self._items(body):
            try:
                out.append(
                    Media(
                        id=str(m["id"]),
                        caption=m.get("caption"),
                        permalink=m["permalink"],
                        timestamp=_parse_ts(m["timestamp"]),
                        comments_count=int(m.get("comments_count") or 0),
                        username=m.get("username") or None,
                    )
                )
            except (KeyError, TypeError, ValueError, AttributeError):
                continue
        return out

    async def comments(self, media_id: str, max_items: int = 500) -> list[Comment]:
        out: list[Comment] = []
        url: str | None = f"{self._base}/{media_id}/comments"
        params: dict | None = {"fields": "id,text,timestamp,username,from", "limit": 50}
        left_unread = False
        while url and len(out) < max_items:
            body = await self._request("GET", url, params=params)
            items = self._items(body)
            for i, c in enumerate(items):
                try:
                    sender = c.get("from")
                    if not isinstance(sender, dict) or not sender.get("id"):
                        continue
                    username = sender.get("username") or c.get("username")
                    out.append(
                        Comment(
                            id=str(c["id"]),
                            text=c.get("text") or "",
                            user_id=str(sender["id"]),
                            username=username[:100] if isinstance(username, str) and username
                            else None,
                            timestamp=_parse_ts(c["timestamp"]),
                        )
                    )
                except (KeyError, TypeError, ValueError, AttributeError):
                    continue
                if len(out) >= max_items:
                    left_unread = i + 1 < len(items)
                    break
            paging = body.get("paging")
            nxt = paging.get("next") if isinstance(paging, dict) else None
            url = nxt if isinstance(nxt, str) and nxt else None
            params = None
        if left_unread or (url and len(out) >= max_items):
            log.warning(
                "instagram comments: stopped at max_items=%d for media=%s, the rest unread",
                max_items, media_id,
            )
        return out

    async def send_private_reply(self, comment_id: str, text: str) -> str:
        body = await self._request(
            "POST",
            f"{self._base}/{self._ig_user_id}/messages",
            sending=True,
            json={"recipient": {"comment_id": comment_id}, "message": {"text": text}},
        )
        message_id = body.get("message_id")
        return str(message_id) if message_id else ""
