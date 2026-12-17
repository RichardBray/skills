# Skills

A collection of AI agent skills for content creation and developer tooling. Compatible with [Claude Code](https://claude.ai/code) and [Open Code](https://opencode.ai) via [skills.sh](https://skills.sh).

## Layout

Skills sit in category folders; `scripts/link.sh` links each one flat into `~/.claude/skills` and `~/.claude-work/skills`, so its command is still `/<folder-name>`.

| Folder | What's in it |
|--------|--------------|
| `video/` | Editing and making videos (Beacon edits, Shorts, avatars, voiceovers) |
| `motion-graphics/` | Motion-graphics styles, one skill per look |
| `writing/` | Scripts, titles and articles |
| `web/` | Websites and design references |
| `dev/` | Developer tooling |
| `agent/` | Working with the agent |

## Skills

### Content

| Skill | Command | Description |
|-------|---------|-------------|
| Shorts Writer | `/shorts-writer` | Write ~150-word developer tech Shorts: research first, then an imperative, curiosity, or assumption-buster hook. Install `richard-script-style` with it; add `model-video-test-suite` for model videos |
| Richard Script Style | `/richard-script-style` | Richard's voice and format for long videos and Shorts: research first, about 850 spoken words on longs (750-900), Firecrawl Alexandria and code `firecrawl1k` |
| Longs 5min Writer | `/longs-5min-writer` | Write a 5-7 minute Firecrawl YouTube script from a title, after a `research.md` gate and hands-on checks. Install `richard-script-style` with it; add `model-video-test-suite` for model videos |
| Model Video Test Suite | `/model-video-test-suite` | Benchmarks to run before drafting a video about a new AI model or a model comparison: automatic tests, what to suggest, integrity checks, and the pre-draft packet |
| Short Edit | `/short-edit` | Edit a recorded talking-head short: 1.2x speed-up, green-screen paper-cutout animation, phrase captions with logo pops, Shorts title research, descriptions and thumbnails |
| Short Edit (Beacon) | `/short-edit-beacon` | Dress a short inside a Beacon project: rough cut, half/full-screen camera with punch-ins, 400px screenshots with highlighter wipes, motion graphics, B-roll, real logos, middle captions, Auphonic |
| 3D Diorama motion graphics | `/motion-3d-diorama` | Heavy-3D cinematic motion graphics in Three.js from a reference reel: one gold-and-neon miniature world the camera flies through, bloom, depth of field, letter-reveal titles and glass chips, laid under the presenter in Beacon (`motion-graphics/`) |
| Blue glass motion graphics | `/motion-blue-glass` | Flashy 2.5D blue-glass graphics (royal or near-black night): receding app cards, frosted stat cards that count, glossy icon rows, depth of field, hard-cut transitions, minimal text, film look and music notes (`motion-graphics/`) |
| 2D pop motion graphics | `/motion-2d-pop` | Flat colourful 2D UI graphics: starfield and paper backdrops, a pixel mascot with light beams, tile grids, toggles, typing chat boxes, highlighter sweeps, ransom letters (`motion-graphics/`) |
| Avatar Short (Beacon) | `/avatar-short-beacon` | A "top N" list Short presented by a HeyGen photo avatar lip-synced to recorded narration: eye-contact render settings, avatar only when needed, full-page graphics and real website scrolls, layered-text intro with a cut-out avatar, house grade, music, SFX, 1.2x export |
| Pylon Reaction (Beacon) | `/pylon-reaction-beacon` | A ping.with.me-style reaction Short: Pylon the traffic cone tests a creator's reel claim, replicates the steps on screen, blurs real names and emails, reacts with full-screen gags and scores it out of 5 |
| Title Score | `/title-score` | Score a YouTube title 0-100 with a vidIQ-style heuristic breakdown |
| Title Research | `/title-research` | Mine real top-performing YouTube titles for a topic, then generate and rank candidates |
| Video Script | `/video-script` | Write and check a YouTube script from the channel's retention data and past-script lessons, after a `research.md` gate (750-900 spoken words; needs the firecrawl-data repo). Install `richard-script-style` with it; add `model-video-test-suite` for model videos |
| Video to Article | `/video-to-article` | Turn a video into a search-first article with quotable answers, tables, FAQs and screenshots from the video |

### Websites

| Skill | Command | Description |
|-------|---------|-------------|
| Website Reference Curator | `/website-reference-curator` | Collect and maintain the shared library of website references, evidence and components |


### Developer tooling

| Skill | Command | Description |
|-------|---------|-------------|
| Finish Feature | `/finish-feature` | Ship a feature: lint, test, commit, push, PR, review loop, risk-rated PR description |
| Delegate | `/delegate` | Route subtasks to other models (glm, gpt, grok, Claude subagents) with cost/quality routing |

### Working with the agent

| Skill | Command | Description |
|-------|---------|-------------|
| wdyt | `/wdyt` | Give an honest opinion without implementing anything |
| New Project | `/new-project` | Start a project on the usual stack (Astro, React, Electrobun, Rust, Bun) and set up agent-harness |
| Verify | `/verify` | Check a change end to end in the running app with Agent Browser, or computer use for native parts |
| Questions | (auto) | Ask casual clarifying questions before acting on an ambiguous or question-ended request |
| Status update | `/sa` | Where the work stands: repo, check results, what's running, open items. Also on a bare "sa" or "supdt" |

## Installation

Install all skills:
```sh
npx skills add https://github.com/RichardBray/skills
```

Or install individually:
```sh
npx skills add https://github.com/RichardBray/skills --skill tweet
```

`longs-5min-writer`, `shorts-writer`, and `video-script` need `richard-script-style` installed alongside them. When the video is about an AI model or a model comparison, also install `model-video-test-suite`.

```sh
npx skills add https://github.com/RichardBray/skills --skill longs-5min-writer
npx skills add https://github.com/RichardBray/skills --skill richard-script-style
# model videos only
npx skills add https://github.com/RichardBray/skills --skill model-video-test-suite
```

Each skill directory has its own README covering usage, prerequisites and anything it needs beyond installation.

## Working on these skills locally

`scripts/link.sh` symlinks every skill in this repo into `~/.claude/skills` and `~/.claude-work/skills` (or the config dirs you pass it), so edits here are live with no install or sync step. Rerun it after adding a skill. It also removes these skills from the `npx skills` lock file, so `npx skills update` won't overwrite the links with copies from GitHub.

```sh
scripts/link.sh
```

## Usage telemetry (optional, Claude Code only)

`scripts/log-skill-use.sh` is a hook that appends every skill use to `<config-dir>/skill-usage.jsonl`, whether the agent loads the skill or you type `/skill-name`. It takes the config dir as an argument (default `~/.claude`) and needs `jq`. Add it to each config dir's `settings.json`:

```json
"hooks": {
  "PostToolUse": [
    { "matcher": "Skill", "hooks": [{ "type": "command", "command": "/path/to/skills/scripts/log-skill-use.sh ~/.claude" }] }
  ],
  "UserPromptSubmit": [
    { "hooks": [{ "type": "command", "command": "/path/to/skills/scripts/log-skill-use.sh ~/.claude" }] }
  ]
}
```

Then see what you actually use:

```sh
uv run scripts/skill-stats.py                      # ~/.claude and ~/.claude-work, all time
uv run scripts/skill-stats.py --days 30            # recent only
uv run scripts/skill-stats.py --config ~/.claude   # one config dir
```

It also backfills from existing Claude Code transcripts, which are only kept for about 30 days by default, so the log is what builds long-term history. Skills in this repo with no recorded use are listed at the end.
