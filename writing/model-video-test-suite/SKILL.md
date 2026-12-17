---
name: model-video-test-suite
description: >-
  Use whenever preparing or writing a YouTube script about a new coding or
  agent LLM, or a head-to-head model comparison. The default suite is 3 to 4
  visual, screen-recordable tests. A headless benchmark is optional and at
  most one. Includes the integrity checklist and the pre-draft review packet.
---
# model-video-test-suite

This suite applies only to a new coding or agent LLM, or a head-to-head model comparison. Do not run it for a non-model plugin or a published research-behavior study.

The default is a small set of **3 to 4 visual, screen-recordable tests**, where a viewer can see the difference between models on screen. Cap the video there. Do not run a batch of 10 or more dry benchmarks. On the DeepSeek video about 10 tests ran, and only a few visual ones made the final cut.

When a published or third-party benchmark already exists and Richard still needs his own Firecrawl or Mac comparison, lead with the verified external scoreboard and name whose audit or harness it came from. Leave `[results: TBD]` or `[results: UNRUN]` only on the unrun Mac arms.

Voice and file format come from `richard-script-style` (no em-dashes). Drafting uses `longs-5min-writer` or `video-script`. Section headings for a model video are `Intro`, `Exp`, `Tests`, `Demo`, `Outro`.

Video folder: `~/client-videos/firecrawl/<slug>/`. Files live in `<video-folder>/bench/`. Wrap long runs with `caffeinate` so the Mac does not sleep.

## 1. Default suite: 3 to 4 visual tests

Pick 3 to 4 tests from this set before drafting `script.md`. Each one must show a difference a viewer can see immediately. Record the screen or keep screenshots.

- One-shot interactive web app, UI, game, or SVG or canvas visual build.
- Visual layout and design fidelity: the same prompt, both models, the pages on screen.
- A live Firecrawl-powered visual demo, when Firecrawl is part of the video, where the real output renders on screen (new model + Firecrawl local against the comparison arm). Not a shell-only transcript.

One recorded pass per model per test. Repeat a pass only to replace a voided, leaked, rate-limited, or timed-out run. Do not add extra tests to fill a grid.

For every pass, log cost and speed (seconds) next to what is on screen. Build one side-by-side scoreboard. Auto-generate `bench/gallery/page.html` from the screenshots or recordings.

## 2. Optional headless test (at most 1)

A non-visual test is not part of the default suite. Run at most one, and only when it is needed to prove a specific core claim that cannot be shown on screen. Examples: an offline bug fix, or a pure CLI benchmark.

If that one test is an offline bug fix:
- Fresh `git init` at the pre-fix tree. No network. No shared caches.
- Grade with held-back PR tests.
- Capture pass/fail, cost, seconds, turns, output tokens, and tool-call batching.

## 3. Anti-leak hygiene and integrity

- Leak and cheating check on every task. If a task leaked, void it and drop it immediately. Do not replace it with a new test that pushes the suite past the cap.
- Summary-honesty check: the spoken claim matches the grader, or the pixels on screen.
- Void rate-limited or timed-out runs.
- `caffeinate` on for the run.
- The same billing and config profile on every model in the side-by-side.
- The optional bug-fix arm, when it is used: offline sandbox, fresh `git init` with no future history, no shared caches.

## 4. Do not run unless Richard asks

Offer these and wait. They do not count toward the default 3 to 4, and they are not a reason to exceed the cap.
- A second headless or CLI test.
- Extra visual tests past the 3 to 4.
- Computer-use demos.
- High-cost Opus or Max runs beyond the chosen side-by-side.
- Demos that show real accounts or keys.

## 5. Outputs before drafting `script.md`
All of these exist before `script.md` is written:
- `bench/README.md` (which 3 to 4 visuals ran, and the optional headless test if there was one)
- `bench/results.csv` (side-by-side rows with cost and speed)
- `bench/gallery/page.html`
- `scoreboard.md`
- `claims.md` (each spoken claim, the exact source quote or audited run ID, and what you cannot say)
- `brief.md`, with these headings, in this order:
  1. Claim tested
  2. 3 strongest facts
  3. Audited scoreboard (may exceed one screen if it is a multi-row table)
  4. Claims to avoid
  5. 2 to 3 test stories
  6. Working titles / THUMB line / description opening
  7. Beat outline
  8. Word budget
  9. Open decisions

Default path is `~/client-videos/firecrawl/<slug>/`. When Richard is in the loop, get a 2-minute sign-off on `brief.md` before drafting. If the caller already asked for the script in the same pass, or named a different output directory, draft there with `[results: TBD]` or `[results: UNRUN]` on unrun arms, and do not pretend the sign-off happened.

The review packet handed over with the draft is the side-by-side scoreboard (a multi-row table may run past one screen), a claims check (green or amber tick plus the source), the must-say camera caveats, and the recording-day checks (peak versus off-peak price, and the live count on `alexandria.firecrawl.dev/tools` that day).
