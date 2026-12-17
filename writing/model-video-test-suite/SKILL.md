---
name: model-video-test-suite
description: >-
  Use whenever preparing or writing a YouTube script about a new AI model or
  model comparison: defines which benchmark tests to run automatically before
  drafting, which to suggest, the test-integrity checklist, and the pre-draft
  review packet.
---
# model-video-test-suite

This suite applies only to a new coding or agent LLM, or a head-to-head model comparison. Do not run its coding bug-fix or one-shot build benches for a non-model plugin or a published research-behavior study.

When a published or third-party benchmark already exists and Richard still needs his own Firecrawl or Mac comparison, lead with the verified external scoreboard and name whose audit or harness it came from. Leave `[results: TBD]` or `[results: UNRUN]` only on the unrun Mac arms.

Run the automatic benches below before drafting. Voice and file format come from `richard-script-style`. Drafting uses `longs-5min-writer` or `video-script`. Section headings for a model video are `Intro`, `Exp`, `Tests`, `Demo`, `Outro`, from `richard-script-style`.

Video folder: `~/client-videos/firecrawl/<slug>/`. Benchmarks live in `<video-folder>/bench/`. Wrap long runs with `caffeinate` so the Mac does not sleep.

## 1. Run automatically before drafting

Do these before any draft of `script.md`. Do not wait to be asked.

### Real post-cutoff open-source bug fix
- 1-2 bugs. 3 runs each for the new model, Sonnet, and Opus.
- Fresh `git init` at the pre-fix tree. No network. No shared caches.
- Grade with held-back PR tests.
- Capture pass/fail, cost, seconds, turns, output tokens, and tool-call batching.

### Saved one-shot builds
- 2-3 saved builds, for example a kanban with automated checks, a 3D scene or game in a single HTML file, and a landing page.
- Capture screenshots.
- Auto-generate `bench/gallery/page.html`.

### Firecrawl web test
Run this when Firecrawl is part of the video.
- 3 runs per setup. No shell.
- Setups: new model + Firecrawl local, new model + WebFetch, Opus + WebFetch.

### Automated transcript and quality audit
- Leak and cheating check. If a task leaked, void it and drop it immediately.
- Summary-honesty check against the grader.
- Code-cleanliness review across the fixes.

## 2. Suggest to the creator

Do not run these automatically. Offer them and wait.
- Subjective visual or taste tests.
- Computer-use demos.
- High-cost Opus or Max runs.
- Demos that show real accounts or keys.

## 3. Test-integrity checklist
- Offline sandbox.
- Fresh `git init` with no future history.
- No shared caches.
- Void rate-limited or timed-out runs.
- `caffeinate` on for the run.
- The same billing and config profile on the Opus runs and the Sonnet runs.
- Transcript audit passed.

## 4. Outputs before drafting `script.md`
All of these exist before `script.md` is written:
- `bench/README.md`
- `bench/results.csv`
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

The review packet handed over with the draft is the audited scoreboard (a multi-row table may run past one screen), a claims check (green or amber tick plus the source), the must-say camera caveats, and the recording-day checks (peak versus off-peak price, and the live count on `alexandria.firecrawl.dev/tools` that day).
