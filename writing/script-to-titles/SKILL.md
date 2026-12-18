---
name: script-to-titles
description: Write ranked YouTube titles and a paste-ready description from a video script. Before writing, checks the channel's own videos, competitor YouTube titles, rising search phrasing and Google AI citations with Firecrawl Alexandria. Use when the user asks for titles and a description for a script, wants "titles + desc", or needs packaging after a script.
user-invocable: true
argument-hint: "[path to script.md]"
---

# script-to-titles

Turn a finished script into ranked titles plus a paste-ready description.

Pipeline: **read script -> research -> generate -> score -> report -> describe**.

Depends on sibling skills:

- `title-research` for the same live research (reuse its `title-research.md` if this script already has one)
- `title-score` (`score.py`) to rank **long-form** candidates only

Resolve the scorer from this file's directory:

```bash
SKILL_DIR=<absolute path of the directory containing this SKILL.md>
SCORE="$SKILL_DIR/../title-score/scripts/score.py"
```

Research uses the Firecrawl MCP tools `alexandria_library_search` (free, read the contract) and `alexandria_library_read` (runs a capability). Pass the same `conversationId` on every later Firecrawl call in the run. If a call errors with the valid options, use those. Do not invent provider names, capability names or inputs.

The CLI on some machines rejects `--options` (v1.19.6 does; 1.31.0 accepts it). Check `firecrawl --version` before `firecrawl scrape <provider>/<capability> --options '...'`. If that flag is rejected, use the MCP tools. If Alexandria is down, run `title-research`'s `scripts/research.py` and say which sources were missing. Filter those rows for topical relevance the same way as Step 2b. The script does not do that itself.

## Defaults

Three standing choices. Use these unless Richard changes them in this file:

- Coupon: `FIRECRAWL1K` for 1,000 extra credits. Older uploads used `FIRECRAWLYT` for 500.
- Long-form descriptions have no hashtags. Shorts end with 4 to 6 hashtags and the last one is `#shorts`.
- A/B titles go in their own block for YouTube Studio's Test & Compare tool. They are not part of the published description.

## Step 1: Read the script first

Read the whole script. Decide whether it is a long or a Short. Extract:

- the real numbers the script can back on camera (use only these in titles)
- conditional claims, with the note ("only keep X if the live run fits"). Keep every title safe under every branch, or flag the condition
- the section headings (these become the description chapters)
- sources and links (these become the description links)
- standing rules in the script (never call X by a nickname, no invented results)
- the tool people will search for (usually Claude) and whether Firecrawl or Firecrawl Alexandria is the subject or only the engine in the demo

## Step 2: Research before any title

Do this after reading the script and before generating candidates. Save the raw rows next to the script as `title-research.md` (not in the skills repo). Record `title | channel | views | age` and which calls failed. Never invent a view count. If a fallback returns titles without views, write "views unavailable".

Keep the run to about 30 to 60 credits. Read `creditsCost` on each result. Planning figures from 18 Dec 2026, not a price list: a `youtube-com` `video_details` call was 5 credits, and two of them together cost 10. The contracts state `dataforseo` `keywords/search-volume` at 38 credits a call whatever the keyword count, `keywords/suggestions` at 24 credits for the default 100, and `scrapecreators` `youtube/search` at 1 credit when it charges. Skip the 38-credit volume call unless two phrasings are tied and absolute volume would decide, and do not stack it on a full set of optional calls.

Re-read a contract with `alexandria_library_search` (`cat` the `/library/...md` file) if you have not confirmed it this run. Options below were checked on 18 Dec 2026.

### 2a. Own channel

Longs: `youtube-com` / `videos/channel_videos` with `channel: "@Firecrawl_dev"`.

Shorts: `youtube-com` / `videos/channel_shorts` with `channel: "@Firecrawl_dev"` and `sort: "popular"`.

The videos tab is newest first, about 30 per page. From the page you got, list the top 10 and the bottom 5 by views with character counts. Views are the baseline unless the user pasted Studio CTR. Say which one you used.

Angles that have won on longs aged 7+ days (Dec 2026, lifetime median views, not age-matched): harness / agent-tool / pain about 8,625 (n=11), news about 8,515 (n=7). Model-release about 4,215 (n=3), Firecrawl or Alexandria feature explainers about 2,895 (n=7), how-to / workflow about 2,115 (n=5). In the top 10, five were "stop paying / free / never hit a limit" and three were news. Feature explainers that lead with "Firecrawl <feature>:" are the weak group. Free, cost and harness longs also beat model-release longs on first-week views (about 8,500 vs about 1,700) and on CTR.

Search-style titles pull YouTube search traffic. "How To Scrape ANY Website With AI (and Firecrawl)" got 44% of its views from search. News titles got under 7% from search and rely on browse. Pick the title shape for the traffic you want.

### 2b. Competitor titles, then drop the off-topic ones

Run 2 or 3 `youtube-com` / `videos/search_videos` calls: the subject, the angle, the phrase people would type. Options: `sort: "view_count"`, `upload_date: "month"` or `"year"`, `type: "video"` or `"shorts"`, `max_results` around 20. Run one of them again with `sort: "relevance"` as a cross-check.

`sort: "view_count"` mixes in loosely related viral videos. On 18 Dec 2026 a view-ranked search for "claude code free local" (past month) returned "How I Make ANY Style of Viral 3D Shorts with Antigravity for Free" (1.16M). Drop a row whose task is different, however large the views. Keep a row only when it shares the tool, the task or the search phrase. If the view-ranked list is mostly off-topic, take patterns from the relevance-sorted call and say the view-ranked list was polluted.

A cheaper cross-check is `scrapecreators` / `youtube/search` with `intitle:"the phrase"`. `type` is `videos` or `shorts` (plural). `sortBy` is only `relevance` or `popular`. For Shorts, omit `uploadDate` (the month filter hides most Shorts) and set `includeExtras` to `"true"` when you need views.

Optional, and only if credits remain: `videos/video_details` on 2 or 3 pattern sources for the description, keywords and chapters. For an outlier check, compare that video with the same channel's other uploads of the same format and a similar age (`videos/channel_videos` or `channel_shorts`), not with the channel's lifetime biggest hit. About 2x those peers is a candidate and 4x or more is a clear breakout. This is the idea in Alexandria's `creator-outlier-research` skill. Do not page a whole channel when the budget is tight. Say so if you skipped it.

### 2c. Search phrasing and demand

`firecrawl-trends` / `trends/related_queries` with `property: "youtube"`, `keyword` set to the main term (no commas), `time: "today 3-m"`, `geo: "US"` unless the video is for another country. Use rising queries people actually type, after you drop unrelated ones. Rising lists are other searches by the same people, not synonyms, and can be led by an unrelated query.

`firecrawl-trends` / `trends/interest_over_time` with `property: "youtube"`, up to 5 `keywords`, `time: "today 3-m"`. Values are relative, 0 to 100. A 0 with `has_data` false means too little data, not zero demand.

Optional: `dataforseo` / `keywords/search-volume` once, batching the candidate phrasings (`location_name: "United States"`, `language_code: "en"`). 38 credits. Skip it when the YouTube phrasing is already clear.

### 2d. What AI answers cite

For a Short, and for a long that is meant to be found by search, call `cloro` / `answers/ai-mode` with `prompt` set to the target query ("best X", "how to X") and `gl: "US"`. Note which video titles it cites and mirror their query shape. `cloro` / `search/google` with `query`, `gl: "US"` and `include.aioverview` is the alternative when you want the AI Overview on the results page. That add-on costs extra. Do not treat "cited in an AI answer" as proof the title caused the views.

### 2e. News only

When the script is a news video, check whether the story is still rising: `firecrawl-trends` / `trends/trending_now` (`geo: "US"`, `hours: 24`), `news-ycombinator-com` / `posts/search`, and `github-com` / `repositories/search_repos` or `firecrawl-github-releases` / `releases/list`. Read each contract before calling. `scrapecreators` / `reddit/search-posts` and `x-com` / `posts/search` are optional phrasing checks, not a default on every video.

## Step 3: Generate candidates

Generate 12 to 15 candidates across 4 or more patterns. Every one must be true to the script.

### Long-form

Target **50 characters or fewer**. Count the characters (spaces and punctuation included) and show the count. On this channel, titles of 50 characters or fewer had a median CTR of 5.9% against 4.65% for longer titles (Dec 2026), and longs aged 7+ days had a median of 6,804 views (n=12) against 3,449 (n=22). The best CTR in that set was "Claude Code Just Leaked 1,379 Secrets On GitHub" at 8.1% and 47 characters.

Up to about 60 is acceptable when a shorter cut would drop the real number or the task. The two strongest longs were 54 and 57 characters and both led with a pain or free angle. Do not drift past that. A 70-character title is not a win just because `title-score` likes length.

Lead with the task, the pain, the free or cost angle, or a news curiosity, and put a real number from the demo in the title. The tool people search for does the work. Firecrawl Alexandria is the engine in the demo, not the topic in the title.

- "Claude Found 22 Web Design Leads for 15 Cents" (45)
- "Claude Found Me 500 Jobs in One Hour" (36)
- "Claude Built a $2,000 Lead List for Free" (40)
- "Don't Pay for Firecrawl: Use the Local Version Instead" (54, Firecrawl is the subject)

Rules:

- Only numbers the script shows on camera. "200 plus skills" stays "200+ Skills". Flag any title that overclaims.
- Do not start with "Firecrawl <feature>:" feature-explainer phrasing. Those are the weakest group on the channel.
- Do not tack "(with Firecrawl)", "(Firecrawl)" or "(thanks to Firecrawl)" on the end. Trailing brand tags did not lift CTR, and the channel name already carries the brand. Name Firecrawl or Firecrawl Alexandria only when it is the subject (a launch, a comparison, or the video is about the product).
- Leave a crowded or secondary model name out when the angle is what people click.
- For a video people will search for, use a "How to ..." title that matches the rising YouTube query. For a news video, do not force "How to".
- The title's promise has to be paid off in the video. A curiosity gap is fine. A false promise is not.
- Prefer the script's own measured multiplier over a borrowed percentage from someone else's case study, when both are on camera.
- Benefit framing still beats a fake challenge. Use "I challenged X" only when the challenge is the premise.
- Use the words people search, not a reworded variant.

Pair each recommended title with thumbnail text of **1 to 3 words**, emotive or numeric. Do not repeat the title. Do not use a model logo as the only words. On this channel, "WE'RE SORRY" (8.1% CTR), "SCRAPE ANYTHING" (6.5%) and "10x BETTER" (6.3%) beat the 4.9% median. Logo-only thumbnails for Opus 5.5 and Fable 5.1 sat at 3.1% and 3.2%. A face did not lift CTR (4.8% with, 5.1% without). The fixed Firecrawl flame stays.

### Shorts

Only two formats:

- Top list of X. "3 Must-Use ChatGPT Plugins You Should Install Now" (49), "5 Top MCP Servers Every Claude Builder Needs" (44).
- How to do X or how to use X. "How to See Every Ad Your Competitor Runs in One Prompt" (54).

Put the main keyword early and match the query shape that AI Mode cites. Across a batch of Shorts, aim for about 50% Alexandria, 25% search and 25% scrape. For a single Short, name which of those three it is.

Do not rank Shorts with `title-score`. The model was fitted on long-form titles (`type="long"`). You may show a score as a side note. It is not the order.

## Step 4: Score long-form, then tighten once

```bash
printf '%s\n' "T1" "T2" ... | python3 "$SCORE" -
```

Skip this step's ranking for a Short.

The score approximates vidIQ. It does not know this channel, and its length feature rewards titles up to 90 characters, so a 70-character title often outscores a 50-character one. Ranking of same-topic pairs is the useful part (about 76%). Absolute scores are off by about 7 points. Say that once.

Iterate once on the top half by shortening toward 50 characters, leading with the task and the real number, and deleting a trailing brand tag. Re-score. If the shorter title loses only because of length, keep the shorter one and say why.

Report the best 10:

`# | Score | Chars | Title | Inspired by (real video + views)`

Every inspiration is a row from Step 2, including its views. Recommend the top 1 or 2 with one line each tying the title to the script.

## Step 5: Description

Keep it short. Hook, the plugins block, a tight summary, chapters and links. Cut anything a viewer will not act on.

Style, in the description text:

- No em dash. Use a comma, a colon or a new line.
- No Oxford comma: "names, titles and company details".
- No colon reveal that exists only to start a list. Write the sentence through.
- Describe Firecrawl Alexandria as a data connector for AI agents. If you name a provider or tool count, read https://alexandria.firecrawl.dev/tools that day. Do not copy 900+ or 1,000 from an older description.
- When a figure has two parts, state both. Never let one number stand in for the other.
- Leave out claims the script flags as unverified or conditional.
- Use each link's final URL, not one that redirects. Check with `curl -sIL -o /dev/null -w '%{url_effective} %{http_code}' URL`. Cite the vendor's own announcement over a press-wire release.

Output the description as one fenced `text` block, plain text, ready to paste. Nothing in that block except the description.

### Long-form

1. Line 1, inside the first 150 characters: the search keyword and the core claim. Name the tool people search for. No "Hey guys" and no "In this video".
2. Line 2: Firecrawl or Firecrawl Alexandria in one sentence (a data connector for AI agents, plus a provider count only if you just read it on https://alexandria.firecrawl.dev/tools) and the plugins link: `https://firecrawl.dev/plugins`.
3. Line 3: `Use code FIRECRAWL1K for 1,000 extra credits.`
4. Two or three short paragraphs, about 150 words together, with the real run numbers only.
5. Chapters. A `Chapters` heading, keyword labels, first line `0:00`, the rest `X:XX` until the edit has real times.
6. Links from the script, final URLs, under a `Links` heading.
7. The social closer, copied as published:

```text
📱 More Links:
💻 GitHub: https://github.com/firecrawl/firecrawl
🐦 X (Twitter): https://x.com/firecrawl_dev
💼 Linkedin: https://linkedin.com/company/firecrawl
```

No hashtags.

### Shorts

One-line hook, then one or two short paragraphs or a numbered setup. Include `https://firecrawl.dev/plugins` and `Use code FIRECRAWL1K for 1,000 extra credits.` End with 4 to 6 hashtags and make `#shorts` the last. No emoji in the Shorts title or the hook.

## Report

1. What Step 2 found: which angles won on the channel, the rising queries you kept, any AI-cited titles, and which sources failed or were skipped for credits.
2. The top-10 table. For a Short, say the order is format and query fit, and that `title-score` was not used to rank.
3. The recommended title, the one-line reason, and its 1 to 3 word thumbnail text.
4. The description block.
5. A separate block, not inside the description, labeled for YouTube Studio Test & Compare, with the top 3 titles, character counts and thumbnail text:

```text
YouTube Studio Test & Compare
1. <title> (<chars>) | thumb: <1-3 words>
2. <title> (<chars>) | thumb: <1-3 words>
3. <title> (<chars>) | thumb: <1-3 words>
```

6. One notes line: placeholders to fill, claims left out, and any views that were unavailable.
