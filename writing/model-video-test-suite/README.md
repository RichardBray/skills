# model-video-test-suite

Benchmarks to run before drafting a YouTube script about a new coding or agent LLM, or a head-to-head model comparison. Do not use the coding bug-fix or one-shot build benches for a non-model plugin or a published research-behavior study. Automatic tests, tests to suggest and wait on, an integrity checklist, and the files that must exist before `script.md`.

Install `richard-script-style` for voice. Draft with `longs-5min-writer` or `video-script`.

## Installation

```sh
npx skills add https://github.com/RichardBray/skills --skill model-video-test-suite
npx skills add https://github.com/RichardBray/skills --skill richard-script-style
```

## Usage

```
/model-video-test-suite
```

Writes the bench under `~/client-videos/firecrawl/<slug>/bench/`, plus `scoreboard.md`, `claims.md`, and `brief.md`, before anyone drafts `script.md`. `brief.md` uses the same ordered headings as `longs-5min-writer`. If the caller already asked for the script in the same pass, or named another directory, draft there and do not pretend the 2-minute sign-off happened. A published bench is spoken as that audit's scoreboard. `[results: TBD]` or `[results: UNRUN]` marks only an unrun Mac arm.
