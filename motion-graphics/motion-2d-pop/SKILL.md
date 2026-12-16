---
name: motion-2d-pop
description: Flat, very colourful 2D motion graphics for vertical Shorts - navy-to-violet starfields, flat orange and red torn-paper backdrops, an orange pixel mascot that projects light beams onto things, white app-tile grids that light up under a sweeping beam, toggle lists flipping on under a cursor, chat boxes that type, mono cost counters, comment cards with a yellow highlighter sweep, emoji-avatar rows and ransom-note cut-out letters. HTML/CSS rendered frame-exact to HEVC for Beacon, with minimal on-screen text and a film look to grade it. Use when the user wants the 2D colourful style, playful UI-explainer graphics, or a mascot-led explainer. For glassy blue depth use motion-blue-glass; for a cinematic 3D intro use motion-3d-diorama.
---

# motion-2d-pop

Built from two reference reels (Instagram DgQmcBIP_HQ and Dg3mWxhNtOp, the same tech-creator style): a presenter in the bottom half, and above him flat UI graphics that change background colour almost every beat.

## The look

- **Backdrops**, switched per beat with `bg(id)`: `space` (navy to violet, coloured glows, twinkling seeded stars, the default), `orange` (flat warm gradient), `ink` (charcoal with a dot grid), `paper` (red halftone paper, usually under a black band with a torn white edge). A beat that changes the backdrop reads as a new idea.
- **Mascot**: a blocky orange pixel robot (`mascot(px, color)`, an original pixel map in `MAP`, so redraw it there if the video needs another character). It is the "agent": it projects a soft cone (`.beam`) or a laser line onto whatever it is reading, peeks over boxes, blinks. Don't copy a real product's mascot or a game sprite.
- **UI**: white rounded app tiles with real logos (`.tile`), dark panels with rows and toggles (`.panel`, `.row`, `.tog`), white cards (`.wcard`), a mono counter, a yellow highlighter sweep (`.hl` background-size 0→100 %), emoji-avatar circles, ransom letters (`ransom(word)`).
- **Motion**: everything **pops** (`pop(t, at)`: scale overshoot), staggered 50–150 ms; the camera barely moves (a slow 1→1.05 zoom). Beams pulse slightly. Things that "happen" (a toggle, typing, a laser moving down a column, a highlight) carry the beat.

## Minimal text

The user's rule for every motion-graphics skill: only the necessary text. The narration says it, so the graphic shows it:
- No headlines or captions in the graphic (captions, if any, are a separate track).
- Text appears only as UI content (a typed prompt, a source name in a toggle row, a quoted comment, `$0.00`) or as one big ransom word for a title beat.
- Blur or grey-bar names and handles that aren't the point (the reference greys out usernames).

## Files

- `template/index.html`: the engine (backdrops, `mk`, flat `place` with `cam.x/y/zoom`, `pop`, `stars`, `mascot`, `ransom`, easings, boot). Open as `index.html#<scene>-<half|full>`.
- `template/scenes.js`: `scan` (beam onto a video card), `grid` (tile wall lit by a sweeping beam), `toggles` (cursor flips sources on), `prompt` (orange, mascot peeks over a typing chat box), `cost` (laser down an icon column, `$0.00` card), `comment` (avatar row, highlighter sweep), `ransom` (full: red paper, torn edge, letters slam in).
- `template/assets/`: colour logos (GitHub, Gmail, Notion, Figma, Chrome, Docker, Sentry, Supabase, Claude, OpenAI, Cursor, Firecrawl) and `thumb.jpg`.
- `scripts/stills.ts`, `scripts/render.sh <page.html> <hash> <seconds> <out.mp4>`: the same as motion-blue-glass.

## Workflow

1. Copy `template/` into the project's `media/pop/`, add the video's logos and screenshots, write a `scenes.js` with one scene per beat (`dur` = the beat's length on the timeline).
2. Time each pop to its spoken word (`transcript_get` `format: "words"`, word time − beat start).
3. Stills, fix, `render.sh` each beat to `media/pop-<scene>-v1.mp4`. Most beats are `half` (presenter below, avatar track at scale 1, y -540); title beats are `full`.
4. Hard cuts between beats, as in the reels: no wipes or fades, so the next backdrop colour does the work.
5. Grade with the film look below and check with `frames_sheet`.

## Film look

`film-look` on every 2D clip, tuned so the flat colours get richer without going muddy:

```
strength 1, exposure 0.02, warmth 0.05, tint 0, fade 0, contrast 1.1, saturation 1.3,
grain 0.07, grainSize 0.6, halation 0.2, halationSize 6, vignette 0.2,
splitTone 0.12, shadowHue 230, highlightHue 30, highlightStrength 0.5
```
