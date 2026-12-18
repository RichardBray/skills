---
name: title-research
description: Research real top-performing YouTube titles with Firecrawl Alexandria, drop off-topic viral results, extract the winning patterns, generate candidates, then rank long-form titles with the title-score skill. Use when the user wants YouTube title ideas, title inspiration from what is already working, or asks to "research titles". For a finished script's titles and description, use script-to-titles.
user-invocable: true
argument-hint: "[video topic] e.g. 'convex firecrawl web scraping tutorial'"
---

# title-research

Generate YouTube titles by mining what actually performs, not by guessing.

Pipeline: **research -> extract patterns -> generate -> score -> report**.

Depends on:

- Firecrawl MCP: `alexandria_library_search` (free) and `alexandria_library_read`
- the `title-score` skill, installed as a sibling directory of this one

Paths below are relative to **this skill's base directory**, not the user's project:

```bash
SKILL_DIR=<absolute path of the directory containing this SKILL.md>
SCORE="$SKILL_DIR/../title-score/scripts/score.py"
```

If `$SCORE` does not exist, `title-score` is not installed. Say so and stop before Step 4 rather than reporting unscored long-form titles as ranked.

When the user handed you a finished script and wants the description too, switch to `script-to-titles`. It uses this research and adds the channel's packaging rules. If `title-research.md` already exists beside that script, do not spend the credits again.

## Step 1: Research top titles

Prefer Alexandria. Pass one `conversationId` through every later Firecrawl call in the run. Keep a run to about 30 to 60 credits and read `creditsCost` on the result. If a call rejects an option, re-read the contract (`alexandria_library_search`, then `cat` the `/library/...md` file) and use the options it names.

The CLI on some machines rejects `--options` (v1.19.6 does; 1.31.0 accepts it). Check `firecrawl --version` before `firecrawl scrape <provider>/<capability> --options`. If the flag is missing, use the MCP tools.

Options below were checked on 18 Dec 2026.

1. **Competitor titles.** 2 or 3 calls to `youtube-com` / `videos/search_videos`: the subject, the angle, the phrase people type. Use `sort: "view_count"`, `upload_date: "month"` or `"year"`, `type: "video"` or `"shorts"`, and `max_results` around 20. Repeat one query with `sort: "relevance"`.
2. **Drop off-topic rows before you extract a pattern.** View-ranked search mixes in unrelated viral videos. A view-ranked search for "claude code free local" returned a 1.16M-view Shorts tutorial about 3D styles that had nothing to do with the query. Keep a row only when it shares the tool, the task or the search phrase. Record `title | channel | views | age`.
3. **Cross-check.** `scrapecreators` / `youtube/search` with `intitle:"the phrase"` when YouTube's own search is loose. `type` is `videos` or `shorts`. `sortBy` is only `relevance` or `popular`. For Shorts, omit `uploadDate` and set `includeExtras` to `"true"` to get views. About 1 credit when charged.
4. **Own channel, when the video is for @Firecrawl_dev.** `videos/channel_videos` or `videos/channel_shorts` (`sort: "popular"` for Shorts) with `channel: "@Firecrawl_dev"`. Note which angles are ahead on views. Packaging rules for that channel live in `script-to-titles`.
5. **Search phrasing.** `firecrawl-trends` / `trends/related_queries` with `property: "youtube"`, one `keyword`, `time: "today 3-m"`, `geo: "US"` unless the video is for another country. Drop unrelated rising queries. They are co-searches, not synonyms. `trends/interest_over_time` with `property: "youtube"` and up to 5 keywords. A 0 with no data means too little volume, not zero demand.
6. **Optional.** `dataforseo` / `keywords/search-volume` once, batched (38 credits a call, so skip it when the YouTube phrasing is already clear). For a news topic, `trends/trending_now`, `news-ycombinator-com` / `posts/search`, and a GitHub releases lookup. Read those contracts first. An outlier check compares a video with the same channel's same-format uploads of a similar age. About 2x those peers is a candidate and 4x or more is a clear breakout. Skip it when the budget is tight.

Fallback when Alexandria is unavailable:

```bash
python3 "$SKILL_DIR/scripts/research.py" "web scraping AI" --sort views
```

That script scrapes YouTube search with `firecrawl interact` and falls back to `firecrawl search site:youtube.com ...`, which returns titles and no views. Run 2 or 3 query variants. Say that this fallback was used and which sources were missing. If both the Alexandria calls and the script fail, tell the user. Do not invent data.

## Step 2: Extract winning patterns

From the titles you kept, note concrete formulas, for example:

- "Use AI To Scrape ANYTHING" -> [VERB] + [TECH] + To + [VERB] + ANYTHING
- "This AI Agent Can Scrape ANYTHING (100% Automatic)" -> This X Can Y (promise)
- "AI Web Scraping Is Insanely Good" -> X Is Insanely Good
- "How To Scrape Any Website With X" -> How To + task + With + tech
- "in 10 Minutes" / "in 100 Lines" -> concrete effort qualifier
- CAPS emphasis words: ANY, ANYTHING, FREE

Ignore patterns that only showed up on rows you dropped as off-topic.

## Step 3: Generate candidates

Apply the patterns to the user's video. Rules:

- Honor hard constraints (for example "must include Convex", no clickbait lies).
- Generate 10 to 15 candidates across at least 4 distinct patterns.
- Keep each title truthful to the actual video.
- Reuse power words and number qualifiers from the real winners only when they are true of this video.
- For a long on @Firecrawl_dev, follow `script-to-titles`: 50 characters or fewer, the searched tool does a task with a real number, and no "(with Firecrawl)" suffix unless Firecrawl is the subject. Do not lead with "Firecrawl <feature>:".
- For a Short, only a top list ("5 Top MCP Servers...") or a how-to ("How to ..."). Put the searched phrase first.

## Step 4: Score and rank

Long-form only:

```bash
printf '%s\n' "Title 1" "Title 2" ... | python3 "$SCORE" -
```

Iterate once: shorten toward a concrete task and a real number, then re-score. `title-score` rewards length up to 90 characters, so do not keep a longer title just because the number went up.

Do not rank Shorts with this scorer. It was fitted on long-form titles. Order Shorts by format and by how well they match the search phrasing from Step 1.

## Step 5: Report

Table:

| # | Score | Chars | Title | Inspired by (real video + views) |

For a Short, put "n/a" in Score and say the order is not from `title-score`.

Note which sub-scores help or hurt each long-form title, say the score is a heuristic (see the title-score skill), and recommend the top 1 or 2 with one line tying the title to the video. If they also want a description, hand off to `script-to-titles` rather than inventing one here.

## Honesty

- Never present an invented title as a real video. Every inspiration comes from Step 1.
- Never cite a video you dropped as off-topic.
- If view counts are unavailable, say so.
- The final score is the title-score approximation, not vidIQ, and it is not a Shorts rank.
