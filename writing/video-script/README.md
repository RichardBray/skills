# video-script

Write and check a YouTube script from the channel's retention data and the lessons from past scripts. Needs the firecrawl-data repo.

Install `richard-script-style` alongside this skill. For a video about an AI model or a model comparison, also install `model-video-test-suite`.

## Installation

```sh
npx skills add https://github.com/RichardBray/skills --skill video-script
npx skills add https://github.com/RichardBray/skills --skill richard-script-style
```

Model videos also need:

```sh
npx skills add https://github.com/RichardBray/skills --skill model-video-test-suite
```

## Usage

```
/video-script [topic or existing script folder]
```

Drafts `~/client-videos/firecrawl/<slug>/script.md` after a `research.md` gate. Spoken target is 750-900 words.
