---
name: motion-blue-glass
description: Flashy 2.5D "blue glass" motion graphics for vertical Shorts - a deep-blue field (royal or near-black "night"), dark app cards receding in depth with a trucking camera and real depth of field, frosted-glass stat cards that count up, glossy white app-icon squircles sliding in with "+" between, glass timer rings, giant numerals, walls of floating screens, typed command cards. HTML/CSS with a hand-rolled perspective camera, rendered frame-exact to HEVC for Beacon. Also covers the style's hard-cut transitions, minimal on-screen text, the film look to grade it with, and the sound effects for its cuts and landings. Use when the user wants "the blue motion graphics", glassy/Apple-keynote-style tech graphics, or to restyle a Short's graphics in this look. For a cinematic 3D intro use motion-3d-diorama; for flat colourful 2D UI use motion-2d-pop.
---

# motion-blue-glass

Built from two reference reels by one tech creator (Instagram DggLbUDB12S and DgbeKYPgGa_, the blue sections only), then used for every graphic of fc-local (`~/client-videos/firecrawl/shorts/firecrawl-local-explainer`, `media/bg/`) in the darker **night** palette the user asked for ("a bit of a darker blue, maybe even a black, so blacky blue").

## The look

- **Field**: a vertical blue gradient with a soft radial glow from the top, a deeper pool at the bottom, film grain, a vignette and a slow diagonal sheen. `royal` (the creator's #1846d6 → #0b2a9e) or `night` (#0b1a4f → #030820, the user's choice: use night unless told otherwise).
- **Depth**: every element sits in a 3D world (x, y, z) seen by a moving camera (`cam.x/y/z`) through a 1400 px perspective; anything off the focus plane is blurred by distance (`dof`). The camera is always drifting (truck, dolly or tilt), so no frame is still.
- **Pieces**: dark app cards with traffic-light bars (real screenshots inside), frosted glass cards (`.glass`, backdrop blur, white rim, inner highlight), glossy white squircle icons (`.icon`, real logos), glass pills with a white numbered dot, giant numerals (600 weight, tight tracking), SVG rings that draw.
- **Motion**: things land already moving: rise out of depth with ease-out-quint, pop with a soft overshoot (`back`), resolve from blur. Numbers count up (`toLocaleString`) and the "+" or "×" lands last.

## Minimal text (the user's rule)

"The text is minimal, only the necessary text shows." The narration carries the words, so a graphic shows **things**, not sentences:
- **No titles or headlines** restating the line being said. The first fc-local pass had a title on every beat and the user called it too much text.
- Keep only text that *is* the content: a number (`37×`, `1,300+`, `1,000`), a product or logo name under its icon, a real command, a one- or two-word label on a stat ("faster", "data providers").
- Prefer a struck-out card, a counter, a logo or a cursor to a caption.

## Render route: Beacon first, headless Chrome if it falls short

Try Beacon's own motion-graphics tools first: read `beacon://docs/motion-graphics`, then build the beat with `motion_code` / `motion_render` (and `motion_style` for the look), so the graphic is made, rendered and placed inside Beacon, where the user can see and change it. Keep this skill's look, timing and minimal-text rules; only the renderer changes. Check the perspective camera, depth blur and `backdrop-filter` glass survive Beacon's renderer.

Fall back to this skill's headless-Chrome scripts (below) when Beacon can't do the beat: the look doesn't match the approved style, a feature is missing, or the render fails or comes out wrong. Say which route each beat took and why. Beacon-first is untested on this style so far (the Reddit Short, 2026-12-16, was all headless Chrome): note what worked here.

## Files

- `template/index.html`: the engine (CSS, `mk`, `place`, camera, `words`/`reveal`, `ring`, easings, boot). Open as `index.html#<scene>-<half|full>[-night]`. `half` draws the top 1080x960 over an avatar in the bottom half; `full` draws 1080x1920.
- `template/scenes.js`: example scenes (`workflow`, `icons`, `timer`, `stat`, `number`, `screens`). Each is `{dur, full?, build(){ ...mk()...; return t=>{ ...place()... } }}`.
- `template/assets/`: logos (Claude, OpenAI, Cursor, Firecrawl) and sample screenshots; replace with the video's own.
- `scripts/stills.ts <page.html#hash> <outdir> t1 t2…`: PNG stills for checking.
- `scripts/render.sh <page.html> <hash> <seconds> <out.mp4>`: renders frame-exact at 30 fps to HEVC (one at a time: the renderer uses a fixed debugging port).
- The fc-local set (`media/bg/scenes.js`) has ten more recipes: laptop and `$0` with a struck API-key pill, giant numeral plus icon plus file card, three cards struck out then a fly-through to a `37×` glass stat, typed command cards, icon row panning to a glass MCP icon, a wall of pages sucked into a terminal that turns to markdown, browser card plus JS badge plus Chrome icon, pills rising into a glass cloud, and a count to `1,000`.

## Layout: mix halves and full pages

The reference reels alternate, and so should the video: about half the beats as **half-and-half** (graphic in the top 1080x960, presenter below) and the rest full page, never three full pages in a row. In fc-local, wide or single-row beats went half (icon rows, a numeral plus an icon, command cards, a browser card, a counter), and beats that need the height or a big moment stayed full (the 37× stat fly-through, the wall of pages into a terminal, pills rising into a cloud, the first beat after the intro).
- Half: render `#<scene>-half-night` and place it on a track **below** the Avatar track, with the avatar clip at scale 1, y -540 over the bottom half. Keep content between y -400 and +400.
- Full: render `-full-night`, on a track above the Avatar track.
- `full: true` in a scene forces full whatever the hash says: leave it off any scene that may go half.

## Workflow

1. Copy `template/` into the project's `media/bg/`, put the video's screenshots and logos in `assets/`, and write a fresh `scenes.js`: one scene per beat, its `dur` the beat's exact length on the timeline.
2. Read the narration's word times (`transcript_get` with `format: "words"`) and set each entrance on its word (scene-local seconds = word time − beat start). Things land **on** the word, not after it.
3. Check stills at two or three times per scene (`stills.ts`), fix, then `render.sh` each into `media/bg-<scene>-v1.mp4` (new name per revision: Beacon caches by name).
4. Place full-page beats on a track above the Avatar track (the avatar is hidden), half beats on a track below it with the avatar at scale 1, y -540.
5. Never cut to an empty frame: something is on screen and moving from the beat's first frame (the first fc-local icons beat opened on a second of empty blue). A camera panning along a row follows each element as it lands (sum of eased steps), not one long linear pan that overshoots into empty space.
6. Grade with the film look below and look at it with `frames_sheet`.

## Transitions: hard cuts

Measured frame by frame at 26 cuts in the two reels: **every one is a hard cut**, with no wipes, whips or dissolves. What makes it feel smooth:
- The incoming graphic is already moving on its first frame (mid-dolly, mid-rise, coming out of blur), so the cut lands on motion.
- Cuts sit on a spoken word, about every 1.5–3 s.
- The presenter alternates: half-and-half (graphic over presenter), then full-face, then a full-page graphic. Don't run two full-page beats with the same composition back to back.
- No fades in or out on the graphics (also the user's standing rule). Keep any approved special transition (the punch-glitch out of a 3D intro) and cut everything else.

## Film look

Put Beacon's `film-look` effect on every blue-glass clip (`effect_add` type `film-look`). The tuned "blue pop" values (the white rims and numbers bloom slightly, the blues get deeper):

```
strength 1, exposure 0.04, warmth -0.25, tint -0.02, fade 0, contrast 1.15, saturation 1.25,
grain 0.09, grainSize 0.6, halation 0.35, halationSize 9, vignette 0.28,
splitTone 0.2, shadowHue 220, highlightHue 210, highlightStrength 0.6
```

Not the avatar's warm house grade: that one turns the blue field teal-green.

## Sound effects

Measured at the reference cuts (onset strength on the music-only stem): reel 1 has a short, soft, low-mid whoosh at nearly every cut, peaking 0.1–0.3 s before it; reel 2 almost none. Neither uses booms. So: a quiet whoosh into each graphic cut, plus a soft UI pop where a key thing lands. The fc-local set (approved 2026-12-16):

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

## Music

Music runs under the whole video, so it lives in the video skill, not here: see `avatar-short-beacon` §10, "Music that pairs with the blue-glass look".
