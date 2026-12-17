---
name: longs-5min-writer
description: >-
  Use when writing a 5-7 minute long-form YouTube script for Richard's Firecrawl
  channel from a chosen title: requires deep research and hands-on testing
  before drafting, measured word budget (750-900 words), packaging, and a real
  Firecrawl Alexandria tie-in.
---
# longs-5min-writer

Goal: a well-researched script that finishes as a 5-7 min video (~300-440s), so Richard can ship high-substance videos faster each week.
Voice and file format come from `richard-script-style` (read it first, do not duplicate it here).
Based on transcripts of: Claude sabotage (9wjdMEhXXD8, 7:00), Alexandria republish (h9hGvobVeNA, 5:32), Claude skills (g4TIBcxzHxQ, 8:24), RSCode (G7nnbAbpPQ0, 7:21), plus Riemann and Claude Code leaks for news pacing.

## 0. Deep research gate (mandatory before drafting)
Never write a script from a README, tweet, or press summary alone. Before drafting (and again after the first draft if any section lacks substance), run deep research (using Firecrawl Alexandria / web search, or delegate local research and hands-on benchmarking to Rex on Richard's Mac) and save `research.md` in `~/client-videos/firecrawl/<slug>/`.
`research.md` must cover:
1. **Who built it & background:** author's GitHub/profile, other projects they built, how they built this one (tools/harness, architecture choices, key tradeoffs).
2. **Primary-source numbers:** verified stats and benchmarks with exact URLs.
3. **Hands-on Mac tests (for tool/product reviews):** have Rex or Richard run real benchmarks on Richard's Mac, recording medians AND self-correction caveats (e.g. cold startup vs opening a real repo like Firecrawl, what is faster vs what isn't).
4. **Honest limitations found by testing:** missing extensions, broken features, manual setup friction, edge cases.
5. **Community reaction:** top Hacker News / X / Reddit criticisms, maintenance questions, and sharp ironies.
6. **Personal tie-in:** a real angle connecting it to Richard's own workflow (e.g. nvim user, M5 MacBook, or a real tool he built like adfinder).

Only research-backed numbers may be spoken. Every measured claim carries a `[note: ...]` source.

## 1. Start from the title
- Get the title first (<= 50 chars; his <=50 titles had median CTR 5.9% vs 4.65% longer). Real number or stat first, honest to its source.
- The title promise must be said in the first 30s and paid off again in the test/demo.
- Name Firecrawl in the title only when it is the subject. "(with Firecrawl)" added no CTR lift.
- Write the title, a THUMB line (one number or outcome word + fixed Firecrawl flame, no logo-only) and the description opening before the script, then check the script delivers all three.

## 2. Length maths (measured)
- Spoken pace: ~190 wpm.
- Target **750-900 spoken words** in `script.md` (do NOT cap at ~450 words). He riffs ~1.2-1.4x, which lands finished videos at ~5:30-7:30 (e.g. RSCode shipped at ~887 script words -> 7:21 video).
- Cues (`[...]`), `#` headings, and `[note: ...]` lines do not count toward spoken words.

## 3. Section budget (750-900 script words)
Two supported structures depending on the video:
- **Hands-on test / review (RSCode pattern):**
  - Intro (hook + personal aside + roadmap): 100-130 words
  - How it was built (creator, other apps, architecture): 120-150 words
  - Look and feel (first-person install/setup + disclaimer): 140-180 words
  - Performance (real Mac benchmarks + self-correction): 140-170 words
  - Features & honest limits (what's missing, verdict, HN/X tension): 140-170 words
  - Outro (Alexandria pitch, real tool he built, code): 120-150 words
- **News + agent demo (Sabotage / Alexandria pattern):**
  - Intro (hook): 90-110 words
  - Exp (context & proof chain): 200-230 words
  - Demo (max 2-3 tested runs): 290-330 words
  - Outro (verdict, Alexandria, CTA): 120-150 words

Paying off: first concrete proof or real result by ~2:30, clear verdict before the outro.

## 4. Hook (first 4-10 lines, <= 35s)
- **News / hands-on test:** open with a punchy opinion or story take ("vibe coding is getting a bit out of hand / because someone has rebuilt the whole of vs code / in rust"), add a brief personal tangent, then frame the viewer decision ("i tested both side by side in detail... if you still write code by hand, this one is for you").
- **How-to / claim test:** open on the payoff or big claim with a hard number by ~10s, then the question, then "i tested it" / roadmap.
- Flag a drawback early and promise it later ("which we'll come to later on in the video").

## 5. Context, transitions, interrupts
- Tell it as a short chain (who built/said it, what happened, what the proof is). Never name a person or number you have not checked in `research.md`.
- Transitions he uses: "Let's move on to ...", "But first, let's go through exactly how ...", "So what's actually going on here?", "Now the thing about ...".
- Pattern interrupts, one every ~60s: "But here's something super surprising", "And surprise surprise, ...", "Picture this.", "But take a look at this", "In my opinion ...".
- Honest limits and personal disclaimers are core to the voice ("full disclaimer I'm not a vscode user / I mainly use nvim", "close, but not a replacement").

## 6. Demo / hands-on testing
- When the video is a product/tool test, run real side-by-side tests on his Mac and self-correct any misleading startup/headline numbers ("that's at startup, once the Firecrawl repo is open...").
- When the video is an agent demo, test in Claude (Claude Code or desktop with the Firecrawl plugin) showing Alexandria beating model memory/web search on speed, tokens, or accuracy with real run numbers.
- Never invent results or demos. Use `[results: ...]` cues and `[note: ...]` with the measured source. Leave out any demo that cannot be tested before recording.
- Fake names and emails in anything on screen; blur real ones.

## 7. Topic and Firecrawl rules
- AI news, tool tests, and agent workflows (X, Reddit, YouTube, HN) with real research and testing. Claude-first.
- Always say "Firecrawl Alexandria" on first mention, never just "Alexandria". Describe it as a library of data from many different providers (check `alexandria.firecrawl.dev/tools` for the live count; over 1,300 providers as of Dec 2026). Never call it "a library of ready-made skills".
- Say Firecrawl "works inside" the agent (Claude, ChatGPT, Cursor), not a scraping API.
- When referencing a project built with Alexandria in the outro, cite something Richard actually built (e.g. adfinder), not a made-up demo.
- No em-dashes anywhere. No hype words.

## 8. Outro and CTA (last 20-25s)
- Honest verdict, real Alexandria tie-in ("good data is what ai doesn't have"), real built example if relevant, then CTA: `firecrawl.dev/plugins` and code `firecrawl1k` for 1,000 extra credits (verify current credit offer if unsure). End with a closing thought or named next video.

## 9. Description opening (and packaging)
- Line 1-2: plain summary with search words (topic + what was tested). Line 2-3: `firecrawl.dev/plugins` plus code `firecrawl1k`. Then typed timestamps.

## 10. Checklist
- [ ] `research.md` created first with creator background, primary sources, HN/X reaction, honest limits, and real Mac test numbers
- [ ] title <= 50 chars, matches first 30s; THUMB line + description opening written
- [ ] script spoken words 750-900 (~5:30-7:30 finished)
- [ ] every spoken number backed by `research.md` with a `[note: ...]` source; no invented demos or results
- [ ] personal disclaimer/tie-in included; honest limits + clear verdict included
- [ ] "Firecrawl Alexandria" spoken on first mention, live provider count checked (1,300+ as of Dec 2026), code `firecrawl1k`
- [ ] no em-dashes anywhere; saved at `~/client-videos/firecrawl/<slug>/script.md` with `research.md` beside it
