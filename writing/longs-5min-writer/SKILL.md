---
name: longs-5min-writer
description: >-
  Use when writing a 5-7 minute long-form YouTube script for Richard's Firecrawl
  channel from a chosen title: requires deep research and hands-on testing
  before drafting, a ~850 spoken-word target (750-900), packaging, and a real
  Firecrawl Alexandria tie-in. For an AI model or model comparison, also use
  model-video-test-suite.
---
# longs-5min-writer

Goal: a well-researched script that finishes as a 5-7 min video (~300-440s), so Richard can ship high-substance videos faster each week.
Voice and file format come from `richard-script-style` (read it first). For any video about an AI model or a model comparison, also read `model-video-test-suite` and finish its 3 to 4 visual tests before drafting.
Install `richard-script-style` alongside this skill. For a model video, also install `model-video-test-suite`.
Based on transcripts of: Claude sabotage (9wjdMEhXXD8, 7:00), Alexandria republish (h9hGvobVeNA, 5:32), Claude skills (g4TIBcxzHxQ, 8:24), RSCode (G7nnbAbpPQ0, 7:21), plus Riemann and Claude Code leaks for news pacing, and the Dec 17 DeepSeek `script.md` for model tests.

## Voice fallback
If `richard-script-style` is not installed, still write like this:
- Lowercase.
- One spoken phrase per line, with a blank line between lines.
- Cues on their own line: `[show: ...]`, `[riff]`, `[note: ...]`.
- No em-dashes. No hype words.
- Say `Firecrawl` for the scraper or search product. Say `Firecrawl Alexandria` on the first mention of the data-provider library.
- Long videos end with code `firecrawl1k`. If the credit amount is not confirmed on the public pages, keep the code and mark the amount in a one-line `[note: ...]`.

## 0. Deep research gate (mandatory before drafting)
Never write a script from a README, tweet, or press summary alone. Before drafting (and again after the first draft if any section lacks substance), run deep research (using Firecrawl Alexandria / web search, or delegate local research and hands-on benchmarking to Rex on Richard's Mac) and save `research.md` in `~/client-videos/firecrawl/<slug>/`.
For a video about an AI model or a model comparison, follow `model-video-test-suite`: run 3 to 4 visual, screen-recordable tests first. A headless or CLI test is optional and at most one, and only when a core claim cannot be shown on screen.
`research.md` must cover:
1. **Who built it & background:** author's GitHub/profile, other projects they built, how they built this one (tools/harness, architecture choices, key tradeoffs).
2. **Primary-source numbers:** verified stats and benchmarks with exact URLs.
3. **Hands-on Mac tests (for tool/product reviews):** have Rex or Richard run real benchmarks on Richard's Mac, recording medians AND self-correction caveats (e.g. cold startup vs opening a real repo like Firecrawl, what is faster vs what isn't).
4. **Honest limitations found by testing:** missing extensions, broken features, manual setup friction, edge cases.
5. **Community reaction:** top Hacker News / X / Reddit criticisms, maintenance questions, and sharp ironies.
6. **Personal tie-in:** a real angle connecting it to Richard's own workflow (e.g. nvim user, M5 MacBook, or a real tool he built like adfinder).

Also save `claims.md` beside `research.md`. Each spoken claim gets the source quote or audited run ID, and a "what you cannot say" line.
When Richard is in the loop, also save `brief.md` before drafting. Use these headings, in this order:
1. Claim tested
2. 3 strongest facts
3. Audited scoreboard (may exceed one screen if it is a multi-row table)
4. Claims to avoid
5. 2 to 3 test stories
6. Working titles / THUMB line / description opening
7. Beat outline
8. Word budget
9. Open decisions

Default path is `~/client-videos/firecrawl/<slug>/`. Get a 2-minute sign-off on `brief.md` before drafting. If the caller already asked for the script in the same pass, or named a different output directory, draft there with `[results: TBD]` or `[results: UNRUN]` on unrun arms, and do not pretend the sign-off happened.

Only research-backed numbers may be spoken. Every measured claim carries a `[note: ...]` source. Notes inside `script.md` stay one line each.

## 1. Start from the title
- Get the title first (<= 50 chars; his <=50 titles had median CTR 5.9% vs 4.65% longer). Real number or stat first, honest to its source.
- Title numbers come from audited runs. A title claim like "just beat Opus" has to survive the caveats. If the caveat kills the claim, change the title.
- The title promise must be said in the first 30s and paid off again in the test/demo.
- Name Firecrawl in the title only when it is the subject. "(with Firecrawl)" added no CTR lift.
- Write the title, a THUMB line (one number or outcome word + fixed Firecrawl flame, no logo-only) and the description opening before the script, then check the script delivers all three.

## 2. Length maths (measured)
- Spoken pace: ~190 wpm.
- Target **~850 spoken words**, inside a **750-900** budget (do NOT cap at ~450 words). He riffs ~1.2-1.4x, which lands finished videos at ~5:30-7:30 (e.g. RSCode shipped at ~887 script words -> 7:21 video).
- Cues (`[...]`), `#` headings, and `[note: ...]` lines do not count toward spoken words.
- Keep `script.md` lean. No 2,000-word notes block inside `script.md`.

## 3. Section budget (750-900 script words)
Three supported structures. Section headings come from `richard-script-style` and are repeated here so the word budget uses the same names.
- **Hands-on test / review (RSCode pattern):** `Intro`, `How it was built`, `Look and feel`, `Performance`, `Features`, `Outro`.
  - Intro (hook + personal aside + roadmap): 100-130 words
  - How it was built (creator, other apps, architecture): 120-150 words
  - Look and feel (first-person install/setup + disclaimer): 140-180 words
  - Performance (real Mac benchmarks + self-correction): 140-170 words
  - Features & honest limits (what's missing, verdict, HN/X tension): 140-170 words
  - Outro (Alexandria pitch, real tool he built, code): 120-150 words
  - The upper bands sum to 950. If the section targets sum past 900, cut Features first, then Look and feel, to stay inside 750-900.
- **News + agent demo (Sabotage / Alexandria pattern):** `Intro`, `Exp`, `Demo`, `Outro`.
  - Intro (hook): 100-120 words
  - Exp (context & proof chain): 220-250 words
  - Demo (max 2-3 tested runs): 300-360 words
  - Outro (verdict, Alexandria, CTA): 130-160 words
  - Aim ~850. These caps can reach it (a fit is about 110 + 240 + 350 + 150) and the upper bands sum to 890, inside 750-900.
- **Model / benchmark test (DeepSeek pattern):** `Intro`, `Exp`, `Tests`, `Demo`, `Outro`.
  - Intro: 100-120 words, no results
  - Exp: ~240 words
  - Tests: ~430 words
  - Demo / tie-in: 150-180 words, results-first
  - Outro: 80-120 words
  - Spoken total stays at or under 900 (aim ~850). If those section targets sum past 900, cut Tests and Demo first.

Paying off: first concrete proof or real result by ~2:30, clear verdict before the outro. Model videos keep the scoreboard out of the intro and show the first audited result in Tests.

## 4. Hook (first 4-10 lines, <= 35s)
- **News / hands-on test:** open with a punchy opinion or story take ("vibe coding is getting a bit out of hand / because someone has rebuilt the whole of vs code / in rust"), add a brief personal tangent, then frame the viewer decision ("i tested both side by side in detail... if you still write code by hand, this one is for you").
- **How-to / claim test:** open on the payoff or big claim with a hard number by ~10s, then the question, then "i tested it" / roadmap. Say "you can now ..." only when it is genuinely new. Check first.
- **Model / benchmark test:** `<lab> just dropped a model that can apparently <beat X> at <Y>` ("deepseek just dropped a model that can apparently beat claude opus at coding"), then the model name, open weights or licence, and the price. Then "people have already used it to do some really cool things", the accusation ("but a lot of people have accused it of benchmaxing / so I ran a bunch of tests"), and a teaser for the trick. No scoreboard results in the intro.
- Flag a drawback early and promise it later ("which we'll come to later on in the video").

## 5. Context, transitions, interrupts
- Tell it as a short chain (who built/said it, what happened, what the proof is). Never name a person or number you have not checked in `research.md`.
- Transitions he uses: "Let's move on to ...", "But first, let's go through exactly how ...", "So what's actually going on here?", "Now the thing about ...".
- Pattern interrupts, one every ~60s: "But here's something super surprising", "And surprise surprise, ...", "Picture this.", "But take a look at this", "In my opinion ...".
- Honest limits and personal disclaimers are core to the voice ("full disclaimer I'm not a vscode user / I mainly use nvim", "close, but not a replacement").

## 6. Demo / hands-on testing
- When the video is a product/tool test, run real side-by-side tests on his Mac and self-correct any misleading startup/headline numbers ("that's at startup, once the Firecrawl repo is open...").
- When the video is an agent demo, test in Claude (Claude Code or desktop with the Firecrawl plugin) showing Alexandria beating model memory/web search on speed, tokens, or accuracy with real run numbers.
- Never invent results or demos. When a run is still pending and the video is not a results-first model test, use `[results: ...]` cues and `[note: ...]` with the measured source. Leave out any demo that cannot be tested before recording.
- When an audited benchmark or web test already exists, lead with that scoreboard plus one sentence on why, and name whose audit or harness it came from. Do not script a live prompt walkthrough with `[results: ...]` stubs for a bench that is already done. When Richard still needs his own Firecrawl or Mac comparison, leave `[results: TBD]` or `[results: UNRUN]` only on those unrun Mac arms.
- A model comparison follows `model-video-test-suite`: 3 to 4 visual tests run, at most 2-3 of them spoken (setup, then the side-by-side scoreboard, then cost and speed, then the honest twist), a `[riff]` with a `[show: ...]` grid, and at least one "not as good as" beat from the data ("cheaper, not smarter"). A headless test is optional and at most one. Never say "beats" or "free" without the caveat.
- Fake names and emails in anything on screen; blur real ones.

## 7. Topic and Firecrawl rules
- AI news, tool tests, and agent workflows (X, Reddit, YouTube, HN) with real research and testing. Claude-first. Model videos use `model-video-test-suite`.
- Say `Firecrawl` when talking about Firecrawl the scraper or search product. Say `Firecrawl Alexandria` on the first mention of the data-provider library, so an intro about scraping does not call the scraper Alexandria. Never say just "Alexandria". Describe the library as data from many different providers. Never call it "a library of ready-made skills".
- Check `alexandria.firecrawl.dev/tools` live on the day of drafting, speak that live tools-page count, and put any disagreeing index figure in a `[note: ...]`. Do not repeat a hardcoded provider count.
- Say Firecrawl "works inside" the agent (Claude, ChatGPT, Cursor), not a scraping API.
- When referencing a project built with Alexandria in the outro, cite something Richard actually built (e.g. adfinder), not a made-up demo.
- No em-dashes anywhere. No hype words.

## 8. Outro and CTA (last 20-25s)
- Honest verdict, real Firecrawl Alexandria tie-in ("good data is what ai doesn't have"), real built example if relevant, then CTA: `firecrawl.dev/plugins` and code `firecrawl1k` (1,000 extra credits). If the code is missing from the public pricing or plugins pages, or sources disagree on the credit count, keep `firecrawl1k` in the spoken lines and mark the credit amount in a one-line `[note: ...]` to recheck before recording. Do not invent another amount, and do not put hedge-y wording in the spoken lines. End with a closing thought or named next video.
- Never drop the outro during a rewrite. `script.md` ends with Firecrawl Alexandria, `firecrawl1k`, and a next-video line. It does not end on a trailing `...`.

## 9. Review packet
Hand this over before recording:
- The audited scoreboard (a multi-row table may run past one screen).
- A claims check: each spoken claim gets a green or amber tick, plus its source.
- Must-say camera caveats.
- Recording-day checks: peak versus off-peak price, and the live Alexandria provider count (`alexandria.firecrawl.dev/tools`).

If Richard is actively editing `script.md`, write this packet and any line suggestions to `script.suggested.md`. Re-read and diff `script.md` before an edit so lines he typed stay put. On "ignore the typos", leave typos alone unless he asks for a typo-only pass, which never rewords.

## 10. Description opening (and packaging)
- Line 1-2: plain summary with search words (topic + what was tested). Line 2-3: `firecrawl.dev/plugins` plus code `firecrawl1k`. Then typed timestamps.
- Reconcile the description with the final cut. A test that was dropped from the script is not listed.

## 11. Mechanical final lint
- [ ] `research.md`, `claims.md`, and `brief.md` are in the video folder. `brief.md` uses the ordered headings in section 0. If the caller asked for the script in the same pass, or named another directory, the draft is there and unrun arms are `[results: TBD]` or `[results: UNRUN]`, with no pretend sign-off
- [ ] Model / benchmark videos: intro is at most 120 spoken words and states no results
- [ ] Spoken words are 750-900 (aim ~850). `script.md` has no 2,000-word notes block
- [ ] Singular and plural match the tests that survived the cut
- [ ] Model videos include an honest "not as good as" beat from the data
- [ ] Scraper or search talk says `Firecrawl`. The data-provider library's first mention is `Firecrawl Alexandria`. The live tools-page count was checked that day, and any disagreeing index figure is in a note. The outro is present, code `firecrawl1k` is in the script, and an unconfirmed credit amount is only in a one-line `[note: ...]`. The file does not end on a trailing `...`
- [ ] Zero em-dashes. No hype words. No stale notes
- [ ] Title is <= 50 characters. Its numbers come from audited runs, and a claim like "just beat Opus" still holds after the caveats. THUMB line is written
- [ ] Every spoken number has a `[note: ...]` source. No invented demos or results. Saved at `~/client-videos/firecrawl/<slug>/script.md`
