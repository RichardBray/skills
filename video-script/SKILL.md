---
name: video-script
description: Write, check and improve a YouTube script for the Firecrawl channel using what the channel's own retention and performance data says works. Drafts client-videos/firecrawl/<slug>/script.md in the user's voice and structure, checks the opener, length and middle against the retention rules, scores title options, offers a fact-check, and after publishing links the video to its script so its retention feeds back into the rules. Use when the user asks to write, draft, rework, check or review a video script, fix an intro, or asks "is this script good".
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

## Before writing

Read these first, every time:
- `$SKILL/references/lessons.md`: what the user has corrected and approved in past scripts (how to propose edits, hooks, structure of build videos, voice, Notes). These override the general guidance below where they conflict.
- `references/what-performs.md`: the pitch signals and the **script rules** (hook in lines 1 and 2, no recap opener, worked demos or a live build in the middle, 4 to 6 minutes).
- `data/script-retention.md`: which real openings held viewers and which lost them, with the numbers.
- The three most recent `script.md` files in `$VIDEOS_DIR` (`ls -t`), for the user's structure and voice.

If the topic hasn't been researched yet, gather primary sources first: the repo, docs or announcement, pricing pages for any money claim, and the numbers you plan to say on camera. Never put a number in a script that you haven't read in a source.

## Writing

Create `$VIDEOS_DIR/<short-slug>/script.md`, or edit the existing one, in this shape:

- **Several `# ` title options at the top.** Pitch through a hook (money, free, a pain, a surprising number), never "Feature X explained".
- **`## Intro`** (15 to 35 seconds, 6 to 12 lines):
  - Line 1 is the viewer benefit said plainly ("you can now ...") or one surprising, specific result with a real number ("X cut 80% of Y and it didn't get worse"). The payoff comes in the first sentence, not after a setup.
  - Next, the "but wait" question the viewer would ask, then one roadmap line saying what the video covers ("I'll go through the differences, how to set it up, and when to use each").
  - If there is a catch, name it early and promise it later ("there is a catch, which I'll go through later in this video"), then pay it off.
  - A news story about a person or company can be line 1 only when it is a surprising specific result and the next lines turn to what the viewer can do with it. Frame the video as helping the viewer do or choose something, not as testing whether a claim is true.
  - If the user wants a particular first line (for example "this is X"), keep it and put the hard number in the very next line.
  - Never open by recapping news ("X was just released", "topping the benchmarks", "people are sharing demos", "the official X is now available").
- **`## Exp`:** the explanation, kept short (about 1 to 2 minutes). It opens "but first, what exactly is X?" and answers in one plain sentence that names the product ("it's a single rust binary that ..."). Then:
  - say how it used to be and what is different now ("you'd have to set up docker, a database and a queue, but this doesn't need any of that");
  - pre-empt what viewers already think ("now I know what you're thinking, but this is different");
  - say official numbers once, plainly, and tie each to a use case straight away.
- **`## Build your own`** (build videos only): one numbered step per tutorial branch, written from the real code.
- **`## Demo`:** worked demos as numbered `### 1.`, `### 2.` subsections, or one live build. Leave results as placeholders like `[results: ...]`; never invent them.
  - Demos are prompts typed into the agent (Claude Code first), not raw terminal benchmarks. Show the exact prompt, then react and prove it: a dashboard showing zero credits used, a side by side against the same agent without the tool, or the real numbers from a set of runs. Each demo ends on a proof beat.
  - Announce the use case the user is most excited about ("the use case I'm most excited about is ...") and give it the most time, up to about 40% of the spoken words.
  - Report real numbers even when they differ from the source's, with a one-line honest reason ("mine was smaller, and my prompts were more vague").
  - Turn a limitation into the sign-up moment ("this only works because it used the cloud, so sign up for a free account") instead of a warning.
  - Every demo must be something the user can run: a live site, a repo or branch, or an exact prompt in a named tool. Before writing one, find it (`$VIDEOS_DIR/<slug>/demo`, a tutorial repo, a deployed URL) or ask the user what they'll show. If it doesn't exist yet, say so and offer to build it rather than scripting around it.
  - Run each demo once, or read its code, so the steps, button names and example inputs in the script match what's on screen.
- **Firecrawl Alexandria and the CTA** (last quarter of the video, or inside the demo where the topic exposes a weakness):
  - Say "Firecrawl Alexandria" in full and sell it on breadth with concrete examples (jobs, people and company data, public records, social media, finance, flights): a library of data from many providers, not a scraper. Check the current provider and tool counts before scripting; earlier videos said 500 providers, later ones "over a thousand providers" and "over 6,000 tools".
  - Show something built on it ("take a look at this") rather than only listing categories.
  - Then the sign-up line and the exclusive code for 1,000 extra credits (older scripts said 500), with the URL spoken as written in the script (firecrawl.dev/plugins when the video adds Firecrawl to an agent).
  - Do not add a like, subscribe or comments ask, and no long recap. None of the recent long videos has one.
- **`## Outro`** is optional and short (last 20 to 30 seconds): the Alexandria pitch and code if they are not already covered above, then one line pointing to the next video ("check out the next video") or widening the idea. The last demo can carry the CTA instead.
- **`## Notes`:**
  - for anything demoed or built on camera, "Recording the build" and "Recording the demo" blocks: how to run it, which examples are cached, per-demo gotchas and what to re-check on the day;
  - caveats to say on camera;
  - claims to avoid;
  - key numbers with sources;
  - every source URL, Hacker News threads and X posts.

Voice: short spoken lines, mostly lowercase, one idea per line, `[url]` and `[show ...]` cues for what's on screen. Chatty linking words ("so", "well", "but first", "anyway"), confident statements made once, no hype words. Match the recent scripts, not a polished blog tone.

Length: write about 750 to 850 spoken words (strip cues, headers and bracketed text before counting). He riffs on camera, so the finished video runs about 1.4x longer: the last three long videos ran 5:30 to 7:00 (about 1,200 to 1,500 spoken words). Plan for a 5 to 7 minute finished video, not a strict 4 to 6.

## Checking

Run all of these and report the results plainly:

```bash
python3 "$REPO/scripts/script_check.py" "$VIDEOS_DIR/<slug>/script.md"
```

`script_check.py` is a heuristic fitted to 18 past videos. It is right about most openers but has missed two (Fable 5.1 and the Developer Index), so treat a PASS or WARN on the opener as a prompt to reread the opener against `data/script-retention.md`, not as a verdict. Fix FAILs before recording unless the user decides otherwise.

- Score the title options with the `title-score` skill if it's installed.
- Offer a fact-check with the `delegate` skill: an independent model reads the script against the primary sources and lists anything wrong, misleading or unverifiable. Apply the fixes and add a line to Notes saying what was checked.

## Updating this skill

At the end of every script session, before saying you're done:

1. List what the user changed, rejected or praised in the script (rewritten lines, cut sections, "much better", "doesn't make sense").
2. Turn each into a one-line lesson with its reason, and add it to the right section of `$SKILL/references/lessons.md`, tagged with the video slug. Merge it into an existing lesson if it repeats one; don't add duplicates.
3. If a lesson contradicts a rule in this SKILL.md, fix the rule here as well.
4. Show the user the lessons you added in one short list, then commit in `~/skills` (stage only `video-script/`).

## After the video is published

- Add `"<slug>": "<video_id>"` to `data/script-map.json` (video IDs from `scripts/channel_videos.py`).
- After about two weeks, pull its retention and rerun the comparison:

  ```bash
  python3 "$REPO/scripts/studio_retention.py" <video_id>
  python3 "$REPO/scripts/retention_vs_scripts.py"
  ```

- If it breaks a rule's pattern (a recap opener that held, or a hook that didn't), update `data/script-retention.md` and the rules in `references/what-performs.md`.
- Back up `$REPO` the usual way (it isn't a git repo), and commit any skill changes in `~/skills`.
