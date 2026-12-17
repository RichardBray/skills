---
name: video-script
description: Write, check and improve a YouTube script for the Firecrawl channel using what the channel's own retention and performance data says works. Requires a research.md gate before drafting, then drafts client-videos/firecrawl/<slug>/script.md in the user's voice at about 750-900 spoken words, checks the opener, length and middle against the retention rules, scores title options, offers a fact-check, and after publishing links the video to its script so its retention feeds back into the rules. Use when the user asks to write, draft, rework, check or review a video script, fix an intro, or asks "is this script good".
user-invocable: true
argument-hint: "<topic or existing script folder> e.g. 'anydoc' or 'check harness-tax'"
---

# video-script

The channel's data and scripts live in the firecrawl-data repo; this skill's own files sit next to this SKILL.md:

```bash
REPO=~/fc/firecrawl-data/youtube
SKILL=<absolute path of the directory containing this SKILL.md>
VIDEOS_DIR=~/client-videos/firecrawl
```

Bare paths below (`data/...`, `references/what-performs.md`, `scripts/...`) are relative to `$REPO`. `$SKILL/references/lessons.md` is this skill's own file.

Install `richard-script-style` alongside this skill. For a video about an AI model or a model comparison, also install `model-video-test-suite` and finish its 3 to 4 visual tests before drafting.

```sh
npx skills add https://github.com/RichardBray/skills --skill video-script
npx skills add https://github.com/RichardBray/skills --skill richard-script-style
```

## Voice fallback

If `richard-script-style` is not installed, still write like this:
- Lowercase.
- One spoken phrase per line, with a blank line between lines.
- Cues on their own line: `[show: ...]`, `[riff]`, `[note: ...]`.
- No em-dashes. No hype words.
- Say `Firecrawl` for the scraper or search product. Say `Firecrawl Alexandria` on the first mention of the data-provider library.
- Long videos end with code `firecrawl1k`. If the credit amount is not confirmed on the public pages, keep the code and mark the amount in a one-line `[note: ...]`.

## Before writing

Read these first, every time:
- `$SKILL/references/lessons.md`: what the user has corrected and approved in past scripts (how to propose edits, hooks, structure of build videos, voice, Notes). These override the general guidance below where they conflict.
- The `richard-script-style` skill, for the current voice, section shapes, and the Dec 15-17 length and CTA rules. Length, research, and the outro in this file match that skill.
- For an AI model or a model comparison, the `model-video-test-suite` skill. Its bench outputs exist before the draft.
- `references/what-performs.md`: the pitch signals and the **script rules** (hook in lines 1 and 2, no recap opener, worked demos or a live build in the middle). That file may still say 4 to 6 minutes. The length target here is 750-900 spoken words (about 5 to 7 minutes once he riffs).
- `data/script-retention.md`: which real openings held viewers and which lost them, with the numbers.
- The three most recent `script.md` files in `$VIDEOS_DIR` (`ls -t`), for the user's structure and voice.

### Deep research gate (mandatory)

Never draft from a README, tweet, or press summary alone. Before writing, and again after the first draft if any beat feels thin, run deep research and save `research.md` beside `script.md` in `$VIDEOS_DIR/<slug>/`.

`research.md` covers:
1. Who built it, their other projects, and how it works (architecture, tools, key tradeoffs).
2. Primary-source numbers, with the exact URL for each figure you might say.
3. HN, X, and Reddit reaction: the sharpest criticism, maintenance questions, and any irony worth saying.
4. Honest limitations found by reading or testing (missing features, broken pieces, manual setup).
5. When the video is a tool or product test: real hands-on benchmarks on the user's Mac. Record medians, and a self-correction when a headline number misleads (cold startup versus opening a real repo).

Only speak numbers verified in that file. Attach a `[note: ...]` source to measured claims. Leave a `[results: ...]` cue when a run is still pending. Invented demos and invented results stay out of the script.

## Writing

Create `$VIDEOS_DIR/<short-slug>/script.md`, or edit the existing one.

**Length.** Target **750-900 spoken words** for a 5-7 minute video. Cues (`[...]`), `#` headings, and `[note: ...]` lines do not count. He riffs, so a script in that range finishes around 5:30-7:30. RSCode shipped at about 887 spoken words and 7:21. The older ~450-word cap is retired. If the script goes over ~900 spoken words, say how long it runs and name the section to cut first.

Two shapes. Use the one that matches the video.

### Build / how-to

- **Several `# ` title options at the top.** Pitch through a hook (money, free, a pain, a surprising number), never "Feature X explained".
- **`## Intro`:**
  - The first two spoken lines carry the hook: the viewer's problem, or a specific surprising fact with a real number.
  - If the user wants a particular first line (for example "this is X"), keep it and put the hard number in the very next line.
  - Never open by recapping news ("X was just released", "topping the benchmarks", "people are sharing demos", "the official X is now available").
- **`## Exp`:** the explanation, kept short. Its first line names the product.
- **`## Build your own`** (build videos only): one numbered step per tutorial branch, written from the real code.
- **`## Demo`:** worked demos as numbered `### 1.`, `### 2.` subsections, or one live build. Leave results as placeholders like `[results]` until the run exists.
  - Every demo must be something the user can run: a live site, a repo or branch, or an exact prompt in a named tool. Before writing one, find it (`$VIDEOS_DIR/<slug>/demo`, a tutorial repo, a deployed URL) or ask the user what they'll show. If it doesn't exist yet, say so and offer to build it rather than scripting around it.
  - Run each demo once, or read its code, so the steps, button names and example inputs in the script match what's on screen.

### Hands-on test / news review

- **`## Intro`:** a punchy opinion or story hook ("vibe coding is getting a bit out of hand / because someone has rebuilt the whole of vs code / in rust"), a short personal tangent, then the side-by-side roadmap ("i tested both side by side in detail"). A true first-person disclaimer goes here or in Look and feel ("full disclaimer I'm not a vscode user / I mainly use nvim"). An opinion hook is not a release recap.
- **`## How it was built`:** who built it, their other projects, and what's different architecturally. Drop launch dates and "X weeks old" lines.
- **`## Look and feel`:** first-person install and setup, including the disclaimer if it was not in the intro.
- **`## Performance`:** real Mac benchmark numbers, then the self-correction when the headline misleads ("that's at startup, once you open a real repo the gap shrinks").
- **`## Features`:** what's actually missing or broken, a clear verdict ("close, but not a replacement"), and the sharpest HN or X tension.

### Outro and Notes (both shapes)

- **`## Outro`:** an honest verdict when the video is a test, then the Firecrawl Alexandria pitch. Say `Firecrawl` for the scraper or search product. Say `Firecrawl Alexandria` on the first mention of the data-provider library. Check `alexandria.firecrawl.dev/tools` live on the day of drafting, speak that live tools-page count, and put any disagreeing index figure in a `[note: ...]`. When you point at something built with it, use a real tool he built (adfinder), not an invented demo. Then `firecrawl.dev/plugins` and code `firecrawl1k` (1,000 extra credits). If the code is missing from the public pricing or plugins pages, or sources disagree on the credit count, keep `firecrawl1k` in the spoken lines and mark the credit amount in a one-line `[note: ...]` to recheck before recording. Do not invent another amount.
- **`## Notes`:**
  - for anything demoed or built on camera, "Recording the build" and "Recording the demo" blocks: how to run it, which examples are cached, per-demo gotchas and what to re-check on the day;
  - caveats to say on camera;
  - claims to avoid;
  - key numbers with sources;
  - every source URL, Hacker News threads and X posts.

Voice: short spoken lines, mostly lowercase, one idea per line, `[url]` and `[show ...]` cues for what's on screen. No em-dashes. Match the recent scripts, not a polished blog tone.

## Checking

Run all of these and report the results plainly:

```bash
python3 "$REPO/scripts/script_check.py" "$VIDEOS_DIR/<slug>/script.md"
```

`script_check.py` is a heuristic fitted to 18 past videos. It lives in firecrawl-data, not in this skill folder. It is right about most openers but has missed two (Fable 5.1 and the Developer Index), so treat a PASS or WARN on the opener as a prompt to reread the opener against `data/script-retention.md`, not as a verdict. Fix FAILs before recording unless the user decides otherwise.

Spoken length target is 750-900 words. This skill folder has no word-cap script. If `script_check.py` still fails a script for passing an old ~450-word or ~458-word cap, that length check is retired. Keep the script inside 750-900 spoken words.

- Score the title options with the `title-score` skill if it's installed.
- Offer a fact-check with the `delegate` skill: an independent model reads the script against the primary sources and lists anything wrong, misleading or unverifiable. Apply the fixes and add a line to Notes saying what was checked.

## Updating this skill

At the end of every script session, before saying you're done:

1. List what the user changed, rejected or praised in the script (rewritten lines, cut sections, "much better", "doesn't make sense").
2. Turn each into a one-line lesson with its reason, and add it to the right section of `$SKILL/references/lessons.md`, tagged with the video slug. Merge it into an existing lesson if it repeats one; don't add duplicates.
3. If a lesson contradicts a rule in this SKILL.md, fix the rule here as well.
4. Show the user the lessons you added in one short list, then commit in `~/skills` (stage only `writing/video-script/`).

## After the video is published

- Add `"<slug>": "<video_id>"` to `data/script-map.json` (video IDs from `scripts/channel_videos.py`).
- After about two weeks, pull its retention and rerun the comparison:

  ```bash
  python3 "$REPO/scripts/studio_retention.py" <video_id>
  python3 "$REPO/scripts/retention_vs_scripts.py"
  ```

- If it breaks a rule's pattern (a recap opener that held, or a hook that didn't), update `data/script-retention.md` and the rules in `references/what-performs.md`.
- Back up `$REPO` the usual way (it isn't a git repo), and commit any skill changes in `~/skills`.
