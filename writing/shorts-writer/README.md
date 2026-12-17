# shorts-writer

Write short video scripts for a developer-focused tech shorts channel.

## Installation

Install `richard-script-style` alongside this skill. For a Short about an AI model or a model comparison, also install `model-video-test-suite`.

```sh
npx skills add https://github.com/RichardBray/skills --skill shorts-writer
npx skills add https://github.com/RichardBray/skills --skill richard-script-style
```

Model Shorts also need:

```sh
npx skills add https://github.com/RichardBray/skills --skill model-video-test-suite
```

## Usage

```
/shorts-writer [topic]
```

Generates a punchy, lowercase script of about 150 spoken words. Verify the facts first. Open with a direct imperative, an Angus-style curiosity line, or a plain-language assumption-buster, then an honest take on limitations. Firecrawl Shorts end with the comment keyword and `firecrawl.dev/plugins`. Scripts are saved as `.md` files in a new directory named after the topic. The `## test prompt` block is plain text, with no code fences.

