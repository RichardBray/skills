---
name: rough-cut-beacon
description: Rough cut a long-form (16:9) talking-head video in Beacon through the Beacon MCP tools, the way the user does - lay the recordings out in script order, cut retakes, false starts, fillers and chatter, keep the last full take, tighten pauses, and leave the screens in sync for the user's own screen pass. Uses the video's script.md (usually in ~/client-videos/firecrawl/<slug>/) as a guide, not a transcript. Use when the user asks for a rough cut, to remove retakes / filler words / silences, or to "cut it like the script" on a Beacon project that isn't a Short. For vertical Shorts use short-edit-beacon.
---

# Rough cut in Beacon (long videos)

Approved on the HackerTube video (2026-11-13, `hackertube.beproj`; the user:
"this is perfect", after a few small tweaks that are folded in below).
480 s from 35 min of raw recordings.

Order: **open → read → lay out → read every transcript → cut takes → check →
pauses → joins → look → report**. Edits go straight onto the timeline (the
user reviews there and tweaks by hand); label every step `Rough cut: …` so
each is one undo.

## 1. Open and read

- `project_open` (no path: the project open in the app). `memory_list`:
  follow its `sentences`; `transcript_habits` gives the long-form silence
  threshold (0.5 s on 423 decisions) and "keep the last take".
- Read the whole `script.md`, including the **Outro** (it's near the end,
  after the long middle section; don't stop reading at the last `[show]`).
  Bracketed lines (`[show: …]`, `[source: …]`, `[riff]`) are notes, not
  speech. The user goes off script: the script settles which take wins and
  what order things go in, never whether an off-script riff stays.
- `project_get` with `/assets`: the Media Bin names (`intro`, `exp_1`,
  `harness`, `exp_2`… `outro`) live there, not in `project_describe`.

## 2. Lay out the recordings

- Use every recording in the Media Bin unless the user excludes one (on
  HackerTube: everything but `creator_portal`). Ask if one looks unrelated.
- **Order by the script's sections, not by recording time.** The outro is
  often recorded early but goes last. A name like `exp_35` means **3.5**: it
  goes between `exp_3` and `exp_4` (the user moved it there by hand).
  Sections named after a script part (`harness`) go where that part is.
- Screens on their own bottom track: `track_add` name `Screen` at `index: 0`,
  then `asset_place` each recording at the previous one's end with
  `track: <Screen>`. The first clip a recording makes is its screen, so screen
  → Screen, camera → the track above, audio → the one above that. A
  camera-only recording (intro, outro) goes with `track: <camera track>`.
- Place one at a time and take the next `time` from the result's end: lengths
  aren't the media durations (snapped, camera offset).
- The camera covers the screen for now. The user does the screen pass
  themselves: the job is the spoken flow.

## 3. Read every transcript, then decide

`transcript_get` in chunks of ~450 s (text format). Then plan the whole cut
before touching anything:

- **Keep the last full take** of each line. If the last take trails off or
  stumbles, keep the latest *complete* one ("a small demo… a different
  method." over a later take that stops at "a different").
- **Reworded repeats are retakes too**: two neighbouring lines saying one
  thing in different words. Keep the one that leads into what follows. Watch
  for these inside a kept line as well: "and the results we get, and the
  response when we run that code" (the user cut the first half).
- Cut stutters inside a kept line by word index: "Karpathy used hack-
  carpathy used hacking carpathy used hacker news" → keep from the last
  "carpathy"; "So in my case, I so in my case" → keep the second.
- Cut chatter and fillers: "Wait, it's still recording", "Amen", "Ahem",
  "um", "I just thought something", "okay so I'm gonna stop here", "sorry".
  Keep an off-script line the user clearly meant ("Okay, it's more of a
  better YouTube UI…").
- Two takes of a list or example said differently ("list of products to
  buy" / "gear the viewer needs"): one idea, keep the cleanest take.
- CTA: keep a take that **finishes** ("Don't tell anyone I work with.").
  A later take that adds a line but clips the last word loses.
- Leave doubled words that run together with no gap ("and and", 20 ms
  apart): cutting them chops a word.
- Index boundaries inside a line: check with `transcript_get` `format:
  words` over a 2-4 s window (one call per spot, in parallel). Don't count
  words from the text line by hand for anything past a few words.

## 4. Cut

- One `transcript_cut` with every range (indices from the transcript as read;
  it closes gaps on every track, screens included).
- Re-read `transcript_get` (`pause: 1.5`): every sentence once, in order,
  nothing missing.
- `transcript_removePauses` `min: 0.5`, `keep: 0.3` (the user's long-form
  habit). This also cuts long screen-action silences (terminal running, a page
  loading): say which ones in the report so the user can open them back up
  for the screen pass.
- **Tighten phrase boundaries** (added after claude-sabotage, 2026-12-02).
  0.3 s left between phrases is still loose for the user. On their hand pass
  they ripple-deleted 0.07-0.2 s at almost every comma or full stop ("code ‖
  research ‖ longer tasks ‖ and one where…", "…filter. ‖ This is code that…").
  After the 0.5/0.3 pass, run a second `transcript_removePauses` with `min:
  0.2`, `keep: 0.12`. That takes every phrase gap down to about 0.1-0.15 s,
  inside a sentence and between sentences. Leave dramatic beats the user lands
  on purpose (a question, then "Not exactly.") at the first pass's 0.3 s. Then
  run the joins check below: a tight gap is where a clipped breath or word
  shows up.
- `transcript_joins` `chopped: true` must come back empty:
  - Scraps at the head (bits of the first cut-away takes before the first
    kept word): `timeline_rippleDelete` from 0 to just before that word.
  - A join that chops a short connective ("…new model **but** | this is
    to…"): cut that word with `transcript_cut` (the user did) rather than
    leaving a clipped word.
- `frames_sheet` over the whole timeline (20 frames): camera on screen
  throughout, no black or stray screen frames.

## 4b. Fact pass (added after claude-sabotage, 2026-12-01)

The user's hand pass on claude-sabotage removed lines Claude kept. Before
reporting, read the cut transcript against the script's notes and sources
and cut:

- **Lines that say more than the source.** "they admitted they were wrong"
  (the source said "a mistake"), "each time it finished" (only some of the
  runs did). The script's `[note: …]` lines say what can't be claimed: check
  each kept line against them. A take that is complete but wrong loses to a
  shorter one that's right; if only the wrong take exists, cut it or flag it.
- **A lead-in that says the same as the next line.** "the results were
  exactly the same" followed by "whoever was asking made no difference": keep
  the second.
- **Redundant tails.** "fixed any tiny details. to match the spec word for
  word": keep one.
- **Lead-ins left before a gap** ("and whenever he called this out, ⟨2.8 s⟩
  Claude would admit…"): cut the lead-in instead of leaving the gap.
- **Gaps that removePauses leaves** (3-5 s with untranscribed sound): the user
  closes them by hand. Find them with a words scan (gap > 0.8 s), cut each
  with `transcript_cut` on the lead-in or a `timeline_rippleDelete` placed by
  ear, and check `transcript_joins`; list any you couldn't close.

## 5. Report

- Before → after length.
- What was cut, grouped: retakes (name the big ones), reworded repeats,
  chatter. Keep it short.
- Judgement calls the user might reverse: off-script lines kept, which CTA
  take, any word left doubled, any join left near a word, long screen-action
  pauses that were cut, where an oddly named section was placed.

## Screen pass: split layout (when asked)

Only when the user asks for a screen + camera stretch. The user's house layout
(Firecrawl Local, re-used on anthropic-delete-rules 2026-12-11): the screen
takes ~2/3 on the left, the camera ~1/3 on the right, on an orange grid
background.

- Background: `bg-orange-grid.png` (2400×1350; copy from
  `~/client-videos/firecrawl/firecrawl-local/firecrawl_local.beproj/media/`
  if the project lacks it). Image clip, scale 0.8, on a track at **index 0**
  (below the footage; a "Backgrounds" track above the footage hides it).
  One clip spanning the whole split stretch.
- Screen (3326×2160 recordings): transform x −28.76, y 63.45, scale 0.547;
  crop left 48, top 262, right 648, bottom 48 (48 hides the window's blue
  edge); `round-corners` radius 14.
- Camera (3840×2160, stream 1): transform x 740.19, y 6.27, scale 0.3032;
  crop left 1371.26, top 168.03, right 1346.01, bottom 126.66;
  `round-corners` radius 20 and `film-look` {strength 0.78, exposure −0.34,
  warmth 0.5, tint −0.79, fade 0.16, contrast 1.03, saturation 1.28, grain
  0.0781, grainSize 5, halation 0.16, halationSize 1.365, vignette 0.44,
  splitTone 0.53, shadowHue 143, highlightHue 143, highlightStrength 0.46}.
- Check a frame: a different screen size or camera framing needs the crop
  nudged.

## Gotchas

- `asset_clips` fails with a result-shape error (Beacon MCP bug, 2026-11-13):
  use `asset_place` with `dryRun: true` to see what a recording makes.
- `timeline_rippleDelete` drops any piece left under 0.5 s with the cut, so
  a range ending just before a short clip can take the clip too. Check the
  `changed` list.
- After any edit, word indices shift: re-read before the next
  `transcript_cut`.
- Whisper spells names wrong ("Andrei/Andre", "Firecool", "clawed", "hack and
  use" for Hacker News). That's the transcript, not a bad take.
