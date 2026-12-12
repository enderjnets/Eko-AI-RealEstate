# Comenta HOME → DM (Instagram @denverhomestory) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every minute, read new comments on recent @denverhomestory posts whose caption says «Comment HOME», and answer each person who wrote HOME with exactly one Instagram Private Reply DM carrying a UTM-tagged link to the valuation page.

**Architecture:**
- A new in-process background loop in `backend/app/main.py`, built like `_content_publish_loop`. It calls one orchestrator, `services/instagram_comments.py`.
- The orchestrator uses three things:
  - a thin Graph API client (`services/instagram_api.py`);
  - pure rules (`services/instagram_rules.py`);
  - two new tenant tables: `instagram_comment_replies` (one row per comment seen) and `instagram_dm_state` (one row per org: activation time and alert stamps).
- The loop only runs for the content-rail org (`content_studio.not_our_rail`).

**Tech Stack:** FastAPI 0.115, SQLAlchemy 2 async, Alembic, Postgres 16 RLS, httpx 0.27 (already a dependency), pytest + pytest-asyncio.

**Spec:** `docs/superpowers/specs/2026-12-11-instagram-comenta-dm-design.md` (APPROVED 11-dic-2026). Read it before any task.

## Global Constraints

- **Work in a worktree on a new branch from `origin/main`.** Never touch `~/Eko-AI-RealEstate` itself: it is on `fix/cifrar-volcados` and has someone else's uncommitted changes.
  - Create it with `git -C ~/Eko-AI-RealEstate fetch origin && git -C ~/Eko-AI-RealEstate worktree add ~/Eko-AI-RealEstate-ig -b feat/instagram-comment-dm origin/main`.
  - Copy the spec and this plan into the worktree.
- **Never run pytest against production**: not inside `eko-realestate-backend`, and not on the VPS. Use a throwaway Postgres on the Mac or the ROG:
  ```
  docker run -d --rm --name eko-ig-testdb -e POSTGRES_USER=eko -e POSTGRES_PASSWORD=eko -e POSTGRES_DB=eko_realestate -p 55432:5432 postgres:16-alpine
  cd backend && export DATABASE_URL=postgresql+asyncpg://eko:eko@localhost:55432/eko_realestate DATABASE_URL_APP=postgresql+asyncpg://eko_app:eko_app_local_pass@localhost:55432/eko_realestate REDIS_URL=redis://localhost:6379/0 KIMI_API_KEY=x MINIMAX_API_KEY=x WHATSAPP_APP_SECRET=x WHATSAPP_VERIFY_TOKEN=x APP_ENV=test
  alembic upgrade head
  ```
  These are the same env vars CI uses (`.github/workflows`).
- **Don't trust `cat`/`grep` output in this repo** (`rtk` rewrites it; see CLAUDE.md anti-pattern 0). Read files with the Read tool or `sed -n`.
- Graph API base: `https://graph.facebook.com/{IG_GRAPH_VERSION}`, with `IG_GRAPH_VERSION="v27.0"`.
  - Send the token as an `Authorization: Bearer` header, never in the URL, so it can't land in a log line.
- The DM text default is exact copy, approved by Ender. `{link}` is the only placeholder:
  `Thanks for commenting! 🏰 Curious what your Denver home is worth today? Start here, it's free: {link}\n\nEngel & Voelkers · Each office independently owned and operated`
- Link base: `https://www.denverhomestory.com/?intent=value#consult`.
  - Add `utm_source=instagram&utm_medium=dm&utm_campaign=home&utm_content=<x>` **before** the `#`, and keep `intent=value`.
  - `<x>` is `piece-{piece_id}` when `ContentPublication.external_url == media.permalink` (platform `instagram`); otherwise `ig-{media_id}`. This was verified on 11-dic: Buffer stores the reel permalink, e.g. `https://www.instagram.com/reel/Dgyjf6TsiG6/`.
- Rules:
  - A post qualifies only if its caption contains «comment home», case-insensitive.
  - Only posts no older than 7 days.
  - Only comments after `since_at`.
  - At most one DM per (`media_id`, `from.id`).
  - At most 60 DMs per rolling hour.
  - Never comments from our own IG user id.
  - `from.id` does come back on comments: verified 11-dic, comment `18118412747061880` → `from.id=1475624184658354`, the same id as the DM's `recipient_id`.
- Every tenant table gets `org_id` plus the default-deny RLS policy, copied from `_isolate()` in `migrations/versions/20260919_1900_listing_requests.py`. Migration revision: `068_instagram_comment_dm`, `down_revision="067_content_series"`. Check `alembic heads` first; if the head moved, chain onto the real head.
- Code style: ruff, line length 100, comments only for a non-obvious *why*.
- Commits: conventional with scope, ending in the repo's Co-Authored-By line (CLAUDE.md).

## Review Focus

1. **A viral post with more than one page of comments.** Every HOME comment gets its DM, not just the first page. Follow `paging.next` up to 500 comments per post per tick. → test in Task 3.
2. **The comment is deleted, or the user blocks DMs, between reading and sending.** Graph returns an error for that comment. The row becomes `failed` with the error text and is never retried, and other comments keep going. → test in Task 4.
3. **A `pending` comment ages past 7 days** while the token is dead. It becomes `skipped` with reason `expired`, never sent late. → test in Task 4.
4. **The same person comments «HOME» three times on one post in the same tick.** One DM. The other two rows are `skipped` with reason `duplicate`. → test in Task 4.
5. **The caption gets the CTA after comments already exist.** The post starts qualifying, but comments older than `since_at` are still never answered. → test in Task 4.

---

### Task 1: Settings, models and migration

**Files:**
- Modify: `backend/app/config.py`. Add a block next to the `CONTENT_*` settings.
- Create: `backend/app/models/instagram_dm.py`
- Modify: `backend/app/models/__init__.py` (re-export)
- Create: `backend/migrations/versions/20261212_1200_instagram_comment_dm.py`
- Test: `backend/tests/test_instagram_dm_tables.py`

**Interfaces — Produces:**
- Settings (types and defaults):
  - `IG_COMMENT_DM_ENABLED: bool = False`
  - `IG_COMMENT_POLL_SECONDS: int = 60`
  - `IG_ACCESS_TOKEN: str = ""`
  - `IG_USER_ID: str = ""`
  - `IG_GRAPH_VERSION: str = "v27.0"`
  - `IG_COMMENT_DM_URL: str = "https://www.denverhomestory.com/?intent=value#consult"`
  - `IG_COMMENT_DM_TEXT: str = <exact copy from Global Constraints>`
  - `IG_COMMENT_DM_MAX_PER_HOUR: int = 60`
  - `IG_CTA_PHRASE: str = "comment home"`
  - `IG_MEDIA_LOOKBACK: int = 15`
  - `IG_REPLY_WINDOW_DAYS: int = 7`
- `class ReplyStatus(str, enum.Enum)`: `pending`, `sent`, `failed`, `skipped`. Postgres enum name `ig_reply_status`.
- `class InstagramCommentReply(Base)`, table `instagram_comment_replies`:
  - `id` BigInteger PK
  - `org_id` FK organizations, CASCADE
  - `comment_id: str`
  - `media_id: str`
  - `ig_user_id: str`
  - `username: str | None`
  - `text: str`
  - `commented_at: datetime(tz)`
  - `matched: bool`
  - `status: ReplyStatus`
  - `reason: str | None` (`not_home`, `own_account`, `before_since`, `duplicate`, `expired`)
  - `attempts: int = 0`
  - `message_id: str | None`
  - `error: str | None`
  - `sent_at: datetime | None`
  - `created_at` server default now
  - Constraints and indexes:
    - `UNIQUE(org_id, comment_id)`
    - partial unique index `uq_ig_one_dm_per_person_post` on `(org_id, media_id, ig_user_id) WHERE status='sent'`
    - index on `(org_id, status)`
- `class InstagramDmState(Base)`, table `instagram_dm_state`:
  - `org_id` BigInteger PK, FK organizations
  - `since_at: datetime(tz)`
  - `token_dead_at: datetime | None`
  - `token_fingerprint: str | None` (first 12 hex chars of the sha256 of the configured token)
  - `first_dm_alerted_at: datetime | None`
  - `cap_alerted_at: datetime | None`
  - `failures_alerted_at: datetime | None`
  - `updated_at`
  - RLS on both tables.
  - `instagram_dm_state` has no `id` sequence, so skip the sequence GRANT for it.

- [ ] **Step 1: Write the failing tests.** Use the `database_url` skip fixture and bypass-session seeding from `tests/test_content_window_alert.py`, with `ORG = 1`.
  - `test_same_comment_cannot_be_stored_twice`: a second insert with the same `(org_id, comment_id)` raises `IntegrityError`.
  - `test_second_sent_dm_to_same_person_on_same_post_is_refused`: two rows with the same media and user, both `status='sent'` → `IntegrityError`. One `sent` plus one `skipped` → fine.
  - `test_rows_are_invisible_to_another_org`: insert as org 1 through the RLS session (`org_scope(1)`). Under `org_scope(2)` a `select(InstagramCommentReply)` returns 0 rows. Create org 2 with the bypass session if it doesn't exist.
- [ ] **Step 2: Run them; expect a FAIL** (ImportError on `app.models.instagram_dm`).
  `pytest tests/test_instagram_dm_tables.py -v`
- [ ] **Step 3: Implement the settings, the models (re-exported in `models/__init__.py`) and the migration** (create both enums/tables, indexes, `_isolate()` per table; clean `downgrade()`).
- [ ] **Step 4: `alembic upgrade head && alembic downgrade -1 && alembic upgrade head`, then the tests → PASS.**
- [ ] **Step 5: Commit** `feat(db): instagram comment DM tables with tenant isolation`

### Task 2: Pure rules

**Files:**
- Create: `backend/app/services/instagram_rules.py`
- Test: `backend/tests/test_instagram_rules.py`

**Interfaces — Produces:**
- `def comment_asks_for_home(text: str) -> bool`: `HOME` as a whole word, case-insensitive. Punctuation and emoji around it are fine.
- `def caption_has_cta(caption: str | None, phrase: str) -> bool`: case-insensitive. Collapse whitespace so «Comment  HOME» counts. `None` → False.
- `def build_link(base_url: str, utm_content: str) -> str`
- `def render_dm(template: str, link: str) -> str`: raises `ValueError` if `{link}` is missing from the template.

- [ ] **Step 1: Write the failing tests**
  ```python
  @pytest.mark.parametrize("t", ["HOME", "home", "Home!", "Home 🏡", "🏰 HOME", "home.", "I want HOME please"])
  def test_home_counts(t): assert comment_asks_for_home(t)

  @pytest.mark.parametrize("t", ["homes", "hometown", "Homeowner here", "H O M E", "", "😍"])
  def test_not_home(t): assert not comment_asks_for_home(t)

  def test_cta_phrase_case_and_spacing():
      assert caption_has_cta("…Comment  HOME and we'll DM you…", "comment home")
      assert not caption_has_cta("Welcome home to Capitol Hill", "comment home")
      assert not caption_has_cta(None, "comment home")

  def test_link_keeps_query_and_puts_utm_before_fragment():
      assert build_link("https://www.denverhomestory.com/?intent=value#consult", "piece-212") == (
          "https://www.denverhomestory.com/?intent=value&utm_source=instagram&utm_medium=dm"
          "&utm_campaign=home&utm_content=piece-212#consult")

  def test_render_requires_link_placeholder():
      with pytest.raises(ValueError): render_dm("no placeholder", "x")
  ```
- [ ] **Step 2: Run; expect FAIL.** `pytest tests/test_instagram_rules.py -v`
- [ ] **Step 3: Implement.** Use `urllib.parse.urlsplit`/`urlencode`/`urlunsplit` for the link.
- [ ] **Step 4: Run; expect PASS.**
- [ ] **Step 5: Commit** `feat(instagram): rules for HOME comments, CTA captions and DM link`

### Task 3: Graph API client

**Files:**
- Create: `backend/app/services/instagram_api.py`
- Test: `backend/tests/test_instagram_api.py`. Uses `httpx.MockTransport`; no network.

**Interfaces — Produces:**
- `@dataclass(frozen=True) class Media`: `id: str`, `caption: str | None`, `permalink: str`, `timestamp: datetime`, `comments_count: int`
- `@dataclass(frozen=True) class Comment`: `id: str`, `text: str`, `user_id: str`, `username: str | None`, `timestamp: datetime`
- Exceptions, all subclasses of `GraphError(Exception)` with attributes `code: int`, `message: str`:
  - `TokenDead`: code 190.
  - `MessagingDisabled`: code 200, message containing "Direct Messaging".
  - `RateLimited`: codes 4, 17, 32, 613.
  - `CommentGone`: any other error returned by the send call for that comment (codes 100, 10, 551).
- `class InstagramApi:`
  - `__init__(self, token: str, ig_user_id: str, version: str, client: httpx.AsyncClient | None = None)`
  - `async def recent_media(self, limit: int) -> list[Media]`
    - GET `/{ig_user_id}/media?fields=id,caption,permalink,timestamp,comments_count&limit={limit}`
  - `async def comments(self, media_id: str, max_items: int = 500) -> list[Comment]`
    - GET `/{media_id}/comments?fields=id,text,timestamp,username,from&limit=50`, then follow `paging.next`.
  - `async def send_private_reply(self, comment_id: str, text: str) -> str`
    - POST `/{ig_user_id}/messages`, JSON `{"recipient": {"comment_id": …}, "message": {"text": …}}`.
    - Returns `message_id`.

- [ ] **Step 1: Write the failing tests.** Build the `MockTransport` handlers from the real payloads seen on 11-dic: media list, the comment with `from`, the send reply `{"recipient_id": "1475624184658354", "message_id": "…"}`.
  - `test_token_travels_in_header_not_url`: the handler asserts `request.headers["authorization"] == "Bearer T"` and `"T" not in str(request.url)`.
  - `test_comments_follow_paging_next`: page 1 has `paging.next`, page 2 has none → returns 2+1 comments; `max_items=2` → 2.
  - `test_send_returns_message_id`
  - `test_error_mapping`: body `{"error": {"code": 190, …}}` → `TokenDead`. Code 200 with "Instagram Direct Messaging Outside of Instagram App" → `MessagingDisabled`. Code 4 → `RateLimited`. Code 100 on send → `CommentGone`.
- [ ] **Step 2: Run; expect FAIL.**
- [ ] **Step 3: Implement.** Use a 20 s timeout. Parse timestamps of the form `2026-12-12T04:47:06+0000` with `datetime.strptime(…, "%Y-%m-%dT%H:%M:%S%z")`.
- [ ] **Step 4: Run; expect PASS.**
- [ ] **Step 5: Commit** `feat(instagram): Graph API client for media, comments and private replies`

### Task 4: Orchestrator: one tick

**Files:**
- Create: `backend/app/services/instagram_comments.py`
- Test: `backend/tests/test_instagram_comments.py`. Real Postgres, with a fake `InstagramApi` and the `_Avisos` alert fake pattern from `test_content_window_alert.py`.

**Interfaces:**
- Consumes:
  - Task 1 models and settings.
  - Task 2 functions.
  - Task 3 `InstagramApi` / `Media` / `Comment` / exceptions.
  - `content_studio.not_our_rail()`
  - `ops_alert.send_operator_alert(subject, body) -> bool`
  - `fair_housing.find_violations(text) -> list[dict]`
- Produces:
  - `async def poll_and_reply(db: AsyncSession, *, api: InstagramApi | None = None, now: datetime | None = None) -> TickResult`
  - `@dataclass class TickResult`: `seen: int`, `sent: int`, `skipped: int`, `failed: int`, `pending: int`, `stopped: str | None`

**Behaviour, in this order:**
1. Return early (`stopped="disabled"` / `"not_our_rail"`) when the feature is disabled, when `not_our_rail()` gives a reason, or when the token or user id is empty.
2. Load or create `InstagramDmState`. Creating it sets `since_at=now`, and that's the only place `since_at` is ever written.
   - If `token_dead_at` is set, stop with `"token_dead"`. Only a deploy with a new token clears it: clear `token_dead_at` when the configured token's sha256 prefix differs from the one stored in a new column `token_fingerprint: str | None`.
3. Render the DM once with a placeholder link and run `find_violations`. If anything comes back, stop with `"fair_housing"` and alert. The alert fires once per fingerprint of the template.
4. `recent_media(IG_MEDIA_LOOKBACK)`. Keep posts with `timestamp >= now - IG_REPLY_WINDOW_DAYS` and `caption_has_cta`.
5. For each kept post, call `comments()` and insert a row for every unseen `comment_id`:
   - from `IG_USER_ID` → `skipped/own_account`
   - `commented_at < since_at` → `skipped/before_since`
   - not HOME → `skipped/not_home`
   - same `(media, user)` already has a `pending` or `sent` row → `skipped/duplicate`
   - otherwise `pending, matched=True`
   - Use `INSERT … ON CONFLICT DO NOTHING` on `(org_id, comment_id)`.
6. Expire: any `pending` row older than the reply window → `skipped/expired`.
7. Send the `pending` rows, oldest first, while the count of `sent` in the last hour is below `IG_COMMENT_DM_MAX_PER_HOUR`.
   - Link: `utm_content` from the `ContentPublication` permalink match.
   - Success → `sent`, `message_id`, `sent_at`.
   - `CommentGone` → `failed`, with `error`.
   - `RateLimited` → stop the sends for this tick; rows stay `pending`.
   - `MessagingDisabled` → stop and alert once ("activar Herramientas conectadas en la app de Instagram").
   - `TokenDead` → set `token_dead_at`, alert, stop.
   - Any other `GraphError` → `attempts += 1`; at 3 attempts → `failed`.
   - Commit after each send, so a crash can't re-send.
8. Alerts:
   - The first ever `sent` → «Primer DM automático enviado».
   - Cap reached → once per hour, through `cap_alerted_at`.
   - 3 or more `failed` in a row within one tick → once per day, through `failures_alerted_at`.

- [ ] **Step 1: Write the failing tests.** One behaviour each, with names spelled out:
  - `test_disabled_does_nothing_and_calls_no_api`
  - `test_first_tick_sets_since_and_ignores_older_comments` (Review Focus 5)
  - `test_home_comment_on_cta_post_gets_one_dm_with_piece_utm`: seed a `ContentPublication(platform=instagram, external_url=<permalink>, piece_id=212)`. The fake api records the text, which contains `utm_content=piece-212` and the brokerage line.
  - `test_post_without_cta_is_never_read`: the fake asserts `comments()` is not called for it.
  - `test_same_person_three_times_one_dm` (Review Focus 4)
  - `test_own_account_comment_is_skipped`
  - `test_second_tick_does_not_resend`
  - `test_hourly_cap_leaves_rest_pending_then_sends_next_hour`: cap=2, 3 comments → 2 sent and 1 pending; tick at now+61 min → 3 sent; exactly one cap alert.
  - `test_comment_gone_marks_failed_and_continues` (Review Focus 2)
  - `test_token_dead_stops_alerts_once_and_resumes_with_new_token`
  - `test_pending_older_than_window_expires` (Review Focus 3)
  - `test_fair_housing_violation_blocks_sending`: monkeypatch the template to include a phrase that `find_violations` flags. Read `fair_housing.py` to pick a real one.
  - `test_messaging_disabled_alerts_once`
- [ ] **Step 2: Run; expect FAIL.** `pytest tests/test_instagram_comments.py -v`
- [ ] **Step 3: Implement `poll_and_reply` and `TickResult`.**
- [ ] **Step 4: Run; expect PASS.** Then run the full suite once (`pytest -q`) to check nothing else moved.
- [ ] **Step 5: Commit** `feat(instagram): reply to HOME comments with one private DM`

### Task 5: Worker wiring, version, changelog

**Files:**
- Modify: `backend/app/main.py`. Add `_instagram_comments_loop()` next to `_content_publish_loop`, and start it in the lifespan beside `_content_publish_task`, with the same cancel-on-shutdown handling.
- Modify: `.env.example`. Add the `IG_*` keys with empty secrets and a comment pointing to the spec.
- Modify: `frontend/lib/version.ts` and `CHANGELOG.md`. Bump the minor version, per the CLAUDE.md version rule.
- Test: `backend/tests/test_instagram_worker_start.py`

**Interfaces — Consumes:** `poll_and_reply` from Task 4, `run_for_every_org` (`app.services.tenant_context`).

The loop:
- Wait `max(30, IG_COMMENT_POLL_SECONDS)` between ticks.
- Each tick runs `run_for_every_org(lambda db: poll_and_reply(db))`.
- Log at INFO only when `sent` or `failed` > 0.

At startup:
- If `IG_COMMENT_DM_ENABLED` and either `IG_ACCESS_TOKEN` or `IG_USER_ID` is empty, `logger.error` explains it and the loop is not started.
- Log `Instagram comment DM worker started (every %ds, cap %d/h)`.

- [ ] **Step 1: Write the failing tests**
  - `test_worker_not_started_without_token`: call the startup helper `start_instagram_worker() -> asyncio.Task | None` (extract it so it's testable) → None.
  - `test_worker_started_when_configured` → a Task; cancel it.
- [ ] **Step 2: Run; expect FAIL.**
- [ ] **Step 3: Implement**, then run `ruff check app`.
- [ ] **Step 4: Run the tests plus the full suite; expect PASS.**
- [ ] **Step 5: Commit** `feat(instagram): start the comment DM worker; bump version`. Push the branch and open a PR. **Don't merge** without Ender's OK.

### Task 6: Rollout (operations, not code; each step needs Ender's OK where marked)

- [ ] **Step 1: Long-lived token.**
  - Ender copies the app secret from the app's Basic settings to the clipboard; it never goes into chat.
  - Exchange a fresh Graph Explorer token (3 IG permissions) for a 60-day one on the VPS:
    `GET /oauth/access_token?grant_type=fb_exchange_token&client_id=2729755440789421&client_secret=…&fb_exchange_token=…`
    Values are read from files, never echoed.
  - Write `IG_ACCESS_TOKEN` and `IG_USER_ID=17841433322689107` into the VPS `.env`.
  - Create a calendar reminder for day 50.
- [ ] **Step 2: Deploy with `IG_COMMENT_DM_ENABLED=false`** (merge only with Ender's OK, then the usual deploy). Check health.
- [ ] **Step 3: Dry run, 18 or 19-dic.**
  - With Ender's OK, edit the caption of a recent test post to include «Comment HOME», or use a fresh post.
  - Set `IG_COMMENT_DM_ENABLED=true`.
  - **A person with NO role on the app** comments «HOME».
  - Pass means: within 2 min a row `sent` exists in `instagram_comment_replies`, the DM is in that person's inbox, and the link opens the valuation page with the UTMs.
  - Fail means: if the API refuses a no-role recipient, switch the flag off and **leave Croke's caption unchanged** (spec §6 bis).
- [ ] **Step 4: Only if Step 3 passed, and with Ender's OK on the exact text:** edit piece 212's caption to the approved HOME line, in the DB piece and, once the post is in Buffer (~16-dic), in the 3 Buffer posts.
- [ ] **Step 5: Meta App Review in parallel.**
  - Request Advanced Access for `instagram_manage_comments` and `instagram_manage_messages` and go Live.
  - Needed: a privacy policy URL, a screencast and possibly business verification.
  - The webhook endpoint is a later plan, after approval.
