# model-video-test-suite

Benchmarks to run before drafting a YouTube script about a new AI model or a model comparison. Automatic tests, tests to suggest and wait on, an integrity checklist, and the files that must exist before `script.md`.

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

Writes the bench under `~/client-videos/firecrawl/<slug>/bench/`, plus `scoreboard.md`, `claims.md`, and `brief.md`, before anyone drafts `script.md`.
