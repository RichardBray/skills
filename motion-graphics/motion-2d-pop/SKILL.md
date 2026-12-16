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

## Render route: Beacon first, headless Chrome if it falls short

Try Beacon's own motion-graphics tools first: read `beacon://docs/motion-graphics`, then build the beat with `motion_code` / `motion_render` (and `motion_style` for the look), so the graphic is made, rendered and placed inside Beacon, where the user can see and change it. Keep this skill's look, timing and minimal-text rules; only the renderer changes. Check the pops, stars and pixel mascot render crisp.

Fall back to this skill's headless-Chrome scripts (below) when Beacon can't do the beat: the look doesn't match the approved style, a feature is missing, or the render fails or comes out wrong. Say which route each beat took and why. Beacon-first is untested on this style so far (the Reddit Short, 2026-12-16, was all headless Chrome): note what worked here.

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

## Sound effects

The 2D reels pop: a bubbly click on each tile, badge or avatar landing (staggered pops can share one click every 2–3 items rather than one each), key presses while a prompt types, a dull pop when a toggle flips off or something is struck out, a glass pop for the one big landing of a beat, and a soft whoosh into a backdrop change. Same library and rules as `motion-blue-glass` (its "Sound effects" section has the Epidemic ids and each effect's peak offset):

| Effect (Epidemic) | id | length | peak at | use |
|---|---|---|---|---|
| Designed, Whoosh, Soft Resonant | 3eb43b90-168b-404b-b6c2-28c69e53754b | 0.58 s | 0.31 s | whoosh into a cut |
| Swooshes, Whoosh, Short, Deep Reversed, Dry | 14f0f3a4-cc2b-4d8b-b453-49fd070c591d | 0.88 s | 0.49 s | whoosh into a cut (swells, alternate with the one above) |
| User Interface, Click, Pops, Glass, UI, Pops | 9da883ac-6b03-4df0-b8e6-cd85c7c926a5 | 0.66 s | 0.62 s | a glass card, stat or hero icon landing |
| User Interface, Click, UI Buttons, Bubbly, Select | 7cce069c-4a3a-4746-b5c8-94a653fab587 | 0.20 s | 0.06 s | small icons, badges, pills popping in |
| User Interface, Alert, Pops, Dull, Swallow, Pops | 3ff28fbf-c2a8-4de2-8917-e5522f31301b | 0.28 s | 0.05 s | a strike-through, something switching off |
| Computers, Keyboard & Mouse, Keyboard, Small, Bluetooth, Typing, Short, Key Presses 01 | 0a6c168c-0bf2-4fe0-9bd2-ff7afd0b74af | 1.08 s | 0.42 s | text typing itself |

Rules (placing them in Beacon):
- **Start = moment − peak.** Each effect's loudest point must hit the frame: a whoosh peaks about 0.12 s *before* the cut it leads into, a pop peaks *on* the landing frame (the time you set in `scenes.js`), typing starts as the characters start.
- **Volumes 13–25 %**: whooshes 0.15, pops 0.2–0.22, typing 0.15 (`props.audio.volume`; a clip_add needs the whole audio group: `{volume, gain: 1, normalize: false, muted: false}` and `media: {stream: 0}`).
- **Two tracks** ("SFX whoosh", "SFX UI"); effects that overlap go on separate tracks.
- **Sparing**: the user cut more than half of one early pass. Whooshes into graphic cuts are what the reference does; if it feels busy, thin the pops first, never stack two effects on one moment, and skip a whoosh between two beats that share a layout.
- Download with `DownloadSoundEffect` (WAV), save as `media/audio/<Name> (Epidemic Sound).wav`, `media_import`, then add every cue in one `script` call (one undo step).
