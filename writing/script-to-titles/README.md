# script-to-titles

Ranked YouTube titles plus a paste-ready description from a finished script.

Pipeline: read the script, then research before writing anything. Firecrawl Alexandria supplies the channel's own videos, competitor YouTube titles (off-topic viral rows dropped), rising YouTube search phrasing and, for a Short or a search-led long, the titles Google AI Mode cites. `title-research` is the same research. `scripts/research.py` is the fallback when Alexandria is unavailable.

Long-form titles target 50 characters or fewer and lead with the task, the pain or a real number from the demo. Firecrawl stays out of the title unless it is the subject. Each pick is paired with 1 to 3 words of thumbnail text. Long-form candidates are ranked with `title-score`, which was fitted on long-form titles and rewards length, so a higher score on a long title does not override the 50-character rule. Shorts are only a top list or a how-to, and they are not ranked with `title-score`.

The description puts Firecrawl or Firecrawl Alexandria, `https://firecrawl.dev/plugins` and code `FIRECRAWL1K` directly under the hook, then chapters and links. Long-form descriptions have no hashtags. The three titles for YouTube Studio's Test & Compare tool are a separate block, not part of the description.

## Installation

```sh
npx skills add https://github.com/RichardBray/skills --skill script-to-titles
```

Install `title-research` and `title-score` alongside it.

## Prerequisites

- Firecrawl MCP (`alexandria_library_search` and `alexandria_library_read`), or a Firecrawl CLI that can run Alexandria. The research script is the fallback.
- The `title-score` skill installed as a sibling directory, for long-form ranking only.

## Usage

```
/script-to-titles path/to/script.md
```

See SKILL.md for the research calls, the title rules and the description template.
