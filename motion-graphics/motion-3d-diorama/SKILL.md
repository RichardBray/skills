---
name: motion-3d-diorama
scope: org:firecrawl
default_scope: org:firecrawl
metadata:
  version: "0.1.0"
description: Make heavy-3D cinematic motion graphics for a Beacon video (a Short's intro or any beat) in Three.js/WebGL, studied from a reference reel - one persistent 3D miniature world the camera flies through, matte gold objects with neon status outlines, bloom, depth of field, grain, light streaks, motion-blurred whips, titles that reveal letter by letter and glass UI chips - rendered frame-exact in headless Chromium and laid into the halves layout under the presenter. Use when the user asks for 3D motion graphics, "make it like this reel", a cinematic intro, or to redo a section's graphics "massively improved". For the flat beige paper cards and emoji scenes use the gfx kit in avatar-short-beacon.
---

# motion-3d-diorama

Approved on `~/client-videos/firecrawl/shorts/firecrawl-local-explainer/fc-local.beproj` (2026-12-16), the 0–7 s intro: the user said "This is fantastic... I have no notes." Its source is `media/gfx3d/` there, and `template/` here is a copy of it: start every new piece from it.

Order: **reference → style breakdown → plan (the user approves) → build → stills → full render → place in Beacon → transitions and sound.**

## Render route: Beacon first, headless Chrome if it falls short

Try Beacon's own motion-graphics tools first: read `beacon://docs/motion-graphics`, then build the beat with `motion_code` / `motion_render` (and `motion_style` for the look), so the graphic is made, rendered and placed inside Beacon, where the user can see and change it. Keep this skill's look, timing and minimal-text rules; only the renderer changes. The docs list three.js; check the post stack (bloom, depth of field, motion blur, grade pass) and the halves projection shift survive Beacon's renderer before building a whole section on it.

Fall back to this skill's headless-Chrome scripts (below) when Beacon can't do the beat: the look doesn't match the approved style, a feature is missing, or the render fails or comes out wrong. Say which route each beat took and why. Beacon-first is untested on this style so far (the Reddit Short, 2026-12-16, was all headless Chrome): note what worked here.

## 1. Study a reference

- The user sends an Instagram or TikTok link. `uvx yt-dlp -o <scratchpad>/ref/ref.%(ext)s <url>` works for public posts. A post marked "isn't available to everyone" needs the user's login: ask them to run yt-dlp themselves (`! uvx yt-dlp --cookies-from-browser <browser> ...`) or to send another reel. Reading their browser cookies yourself is blocked.
- Look at it three ways: a contact sheet every 1.5 s (`ffmpeg -vf "fps=1/1.5,scale=180:-1,tile=8x4"`), five full-size frames, and a strip of frames 0.2 s apart across one beat (it shows how titles and chips animate).
- Write the breakdown back to the user in five lines: the world, the look, the titles, the UI chips, the layout. The approved reel (a bakery run by computer vision) was: one continuous 3D miniature the camera never leaves; dark warm amber, matte gold figures, neon outlines whose colour carries meaning (green/yellow/red); heavy bloom, depth of field, streaks, grain; two-line cream titles revealing letter by letter out of a blur, the second line in a status colour; dark glass chips that start as a dot and stretch into a pill; 3D on top and the presenter below, full-screen 3D for big moves.

## 2. Plan before building

The user asks for the plan first. Get word times with `transcript_get` (format `words`) and give a table: time, words, camera and action, title/chip. Rules that made the approved one work:

- **One world** for the whole section; beats are camera moves inside it, not new scenes. Build it from the script's metaphor (the web as a counter of glowing website pages, a gold mannequin as the AI scraper, a cloud server tower, a gold laptop).
- **Colour = meaning**: orange (Firecrawl, working), red (cost, bad), green (local, good). Outlines change colour on the spoken word.
- A **freeze + whip** on the turn ("But…"): the world stops, then a motion-blurred camera whip to the answer, full screen.
- **Minimal text** (the user's rule for every motion graphic): the narration carries the words, so show things, not sentences. At most one short title for the whole section's key idea (not one per line), and chips carry one live number (pages counting, credits climbing). Never restate each spoken line on screen. A made-up counter is illustrative: say so to the user.
- Ask two things in the plan: how it meets the rest of the video's style (the approved answer: dark 3D for the intro only, a hard deliberate Punch Glitch into the beige graphics) and captions (the user said no).

## 3. Build (template/)

`template/src.js` is the scene (bundled to `bundle.js`), `template/index.html` the chips and streaks over it (its `.title` element is still there for the one title a section may need; the fc-local titles were stripped for minimal text). Copy the folder to `<project>/media/gfx3d/`.

- **Deterministic**: `window.__frame(t)` sets everything from `t` (timeline seconds); no clocks, no random per frame (seed arrays once). A frozen stretch uses `tt = t < freeze ? t : (t < resume ? freeze : t)`.
- **Look recipe** (keep these): ACES tone mapping exposure 1.15, background `#0b0603`, `FogExp2(0x160b05, .038)`, `RoomEnvironment` at intensity .28 for metal reflections, gold `MeshStandardMaterial` (`0xc98a3c`, metalness .9, roughness .3), warm key spotlight with shadows, pendant bulbs with point lights, reflective dark floor plus a faint grid, 600 additive dust points.
- **Neon outlines**: `Line2` + `LineMaterial` (width 3–4 px, `toneMapped = false`, colour multiplied past 1 so bloom catches it): `setGlow(material, colour, k)`, k .6 dim to 3.2 hot.
- **Post**: `RenderPass` → `BokehPass` (focus = camera-to-target distance each frame, aperture .0035; .001 during whips) → `UnrealBloomPass(1.05, .55, .82)` → a 16-tap directional motion-blur pass (amount `.09·sin²` across the whip) → `OutputPass` → grade pass (vignette centred on the subject, grain, slight warm curve).
- **Halves layout**: the subject must sit in the top half. Shift the projection after `updateProjectionMatrix()`: `camera.projectionMatrix.elements[9] = -halfK` (halfK .5 puts the look-at point 480 px above centre; 0 for full screen), then refresh `projectionMatrixInverse`. Animate halfK to 0 for full-screen beats.
- **Camera**: keyframes of (position, target), eased (`eio` for moves, `eio4` for whips, `eo` for the settle); a small arc in y during a whip. Keep the hero object whole in frame: check stills, then pull back.
- **Titles** (`.title`, `data-a`/`data-b` = shown from/to, each `.ln` with `data-at`): letters reveal 0.03 s apart over 0.22 s (opacity, 14 px blur, 18 px rise). Line 1 96 px cream gradient, line 2 84 px in `.or`/`.rd`/`.gr`. Block bottom at y 840 (top half). The gradient must sit on each letter span: on the line it vanishes once letters are inline-blocks.
- **Chips** (`.chip.c-or|c-rd|c-gr`, `data-w` = final width): pop from a 92 px dot (0.14 s), stretch to width (0.32 s), text fades in. Numbers update in `overlay(t)`.
- Hide titles and chips during full-screen whips.
- Canvas text (laptop screen) can use the page's `S` font after `document.fonts.ready`; redraw the canvas and set `needsUpdate` per frame.

## 4. Look, then render

- `bun scripts/stills.ts <dir>/index.html <outdir> 0.3 1.2 2.2 3.0 ...` renders chosen seconds (about 0.6 s a frame) and prints page errors. Crop the top halves into one sheet (`crop=1080:960:0:0`) and judge: is the hero (figure, laptop) whole? Is the action in the top half? Do outlines read?
- `scripts/render3d.sh <dir> <seconds> <project>/media/gfx3d-<name>-v1.mp4` bundles, renders every frame at 30 fps (7 s ≈ 2 min) and encodes. Bump the version in the file name for each re-render (Beacon caches by name).

## 5. Place in Beacon

- Add a track **below the Avatar track** (`track_add` index 1, above Narration) and import the render at the section start, transform y 0, scale 1. The bottom-half avatar (scale 1, y -540) covers the lower half; remove the avatar for full-screen beats (split and remove the piece).
- Remove what the 3D replaces (old intro words, cut-outs, top-half screens) and any tracks left empty.
- Into the next section: the user's `yours-punch-glitch`, 0.35 s, on the next clip's start (`edit_addTransition` with `clip`). Hold the 3D clip's last frame 0.4 s under it (`clip_extendFrame`) or the glitch reveals black.
- Sound, sparingly: one boom at 25 % on the cost/hit word, a short air whoosh at 20 % into the whip, a glitch thud at 25 % on the punch-glitch.
- Check with `frames_sheet` across the section and the cut after it, then `comment_remove` the user's comment.

See `gotchas.md` for the traps.

## Film look

Grade the rendered 3D clip in Beacon with `film-look` so the gold and neon bloom: a CineStill-style warm halation look.

```
strength 1, exposure 0.03, warmth 0.35, tint 0.02, fade 0.04, contrast 1.08, saturation 1.15,
grain 0.1, grainSize 0.8, halation 0.45, halationSize 10, vignette 0.22,
splitTone 0.18, shadowHue 210, highlightHue 35, highlightStrength 0.6
```

Keep the in-render grade pass light when this is on, or grain and vignette double up.

## Sound effects

The approved intro used three Epidemic effects at 25 % (the user's level for impacts): "Boom Low Hit" on the first hard beat (the cost line), "Whoosh Air Short" peaking just before the freeze-and-whip, and "Glitch Impact Thud" on the punch-glitch out of the 3D. Booms and thuds suit the 3D world's weight; keep UI pops for the 2D/glass sections. Place each so its peak lands on the frame (start = moment − peak) and keep it to three or four effects across an intro.

## Related

`motion-blue-glass` (glassy blue 2.5D, hard cuts, its music notes) and `motion-2d-pop` (flat colourful UI with a pixel mascot) cover the rest of a video's graphics.

