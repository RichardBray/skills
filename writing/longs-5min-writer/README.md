# longs-5min-writer

Write a 5-7 minute YouTube script for the Firecrawl channel from a chosen title. Deep research and hands-on testing come before the draft.

Read `richard-script-style` first for voice and file format. This skill adds the research gate, the ~850 spoken-word target (750-900), packaging, and the Alexandria tie-in. For a video about an AI model or a model comparison, also use `model-video-test-suite` (3 to 4 visual tests, not a large headless batch).

## Installation

Install `richard-script-style` alongside this skill. For a model video, also install `model-video-test-suite`.

```sh
npx skills add https://github.com/RichardBray/skills --skill longs-5min-writer
npx skills add https://github.com/RichardBray/skills --skill richard-script-style
```

Model videos also need:

```sh
npx skills add https://github.com/RichardBray/skills --skill model-video-test-suite
```

## Usage

```
/longs-5min-writer [title or topic]
```

Saves `script.md`, `research.md`, `claims.md`, and `brief.md` under `~/client-videos/firecrawl/<slug>/`. `brief.md` is the 2-minute sign-off when Richard is in the loop. If the caller already asked for the script in the same pass, or named another directory, draft there and do not pretend the sign-off happened.
