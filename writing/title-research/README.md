# title-research

Generate YouTube titles by mining what actually performs, rather than guessing.

Looks up real YouTube titles with Firecrawl Alexandria (`youtube-com` search,
YouTube trends, and a relevance filter that drops off-topic viral videos),
extracts the patterns that keep showing up, applies them to your video, then
ranks long-form candidates with the [`title-score`](../title-score) skill.
`scripts/research.py` is the fallback when Alexandria is unavailable. Every
suggestion is traceable to a real video, so the output is evidence-backed
instead of invented. For a script's titles and description, use
[`script-to-titles`](../script-to-titles).

## Installation

```sh
npx skills add https://github.com/RichardBray/skills --skill title-research
```

Install `title-score` alongside it - the ranking step calls its scorer.

## Prerequisites

- Firecrawl MCP (`alexandria_library_search` and `alexandria_library_read`), or the `firecrawl` CLI. `scripts/research.py` is the fallback and needs the CLI.
- The `title-score` skill installed as a sibling directory (long-form ranking only).

## Usage

```
/title-research convex firecrawl web scraping tutorial
```

Or run the research step directly (standard library only, no dependencies):

```bash
scripts/research.py "web scraping AI" --sort views
scripts/research.py "convex tutorial" --limit 20 --dump
```

Output is one line per video: `title | channel | views`.

## How it works

Five steps: **research -> extract patterns -> generate -> score -> report**.

The research step calls Firecrawl Alexandria for YouTube search results, then
drops rows that do not share the tool, the task or the search phrase. View
order alone pulls in unrelated viral videos. YouTube search phrasing comes
from `firecrawl-trends` with `property: "youtube"`. When Alexandria is
unavailable, `scripts/research.py` scrapes YouTube with `firecrawl interact`
and falls back to `firecrawl search site:youtube.com ...`, which returns
titles but no view counts. The report says so rather than implying the
numbers are real.

Candidates are generated across at least four distinct patterns. Long-form
titles are scored with `title-score`, tweaked once, and reported with
character counts and a real-video inspiration. Shorts are only a top list or
a how-to, and they are not ranked with `title-score` (that model is
long-form only).

## Accuracy

The final number is the `title-score` approximation, **not the real vidIQ
score** - useful for ranking variants, not for absolute values. See that
skill's README for held-out error rates.
