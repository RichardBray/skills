---
name: motion-blue-glass
description: Flashy 2.5D "blue glass" motion graphics for vertical Shorts - a deep-blue field (royal or near-black "night"), dark app cards receding in depth with a trucking camera and real depth of field, frosted-glass stat cards that count up, glossy white app-icon squircles sliding in with "+" between, glass timer rings, giant numerals, walls of floating screens, typed command cards. HTML/CSS with a hand-rolled perspective camera, rendered frame-exact to HEVC for Beacon. Also covers the style's hard-cut transitions, minimal on-screen text, the film look to grade it with, and the music to pair it with. Use when the user wants "the blue motion graphics", glassy/Apple-keynote-style tech graphics, or to restyle a Short's graphics in this look. For a cinematic 3D intro use motion-3d-diorama; for flat colourful 2D UI use motion-2d-pop.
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

## Music

Both reels run music under the voice (separated with Demucs and measured with librosa in the scratchpad's `ref-blue/`):
- Reel 1: **~123 BPM, drum-led groove** (81 % of the energy percussive), D, a deep sub-bass, minimal tech-house/minimal-techno feel, quiet and steady with no drops.
- Reel 2: a **soft, bass-heavy ambient electronic pad** (mostly sustained, 21 % percussive), F#, chill/future-bass mood.
- Closest Epidemic tracks by measured profile: **"Tundra" by Twelwe** (minimal techno, 120 BPM) for reel 1, and **"Caracal" by Leah Ryder** (chillwave/electro, 80 BPM) for reel 2. Search `SearchRecordings` with "minimal techno groove" or "minimal deep house" at BPM 118–128, or "ambient chill electronic sub bass" at 70–82, no vocals. Downloading costs money: ask the user first.
- Mix it low under the narration (the avatar skill's 0.075 volume), one track for the whole Short.
