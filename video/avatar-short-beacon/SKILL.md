---
name: avatar-short-beacon
scope: org:firecrawl
default_scope: org:firecrawl
metadata:
  version: "0.1.0"
description: Make a vertical "top N" list Short in Beacon where the presenter is the user's HeyGen photo avatar lip-synced to their own recorded narration - render the avatar (the settings that keep eye contact), keep it on screen only for the hook, list items and closer, fill the rest with full-page graphics, real website scrolls and Higgsfield B-roll, numbered cards with whip-pan transitions, a layered-text intro (words behind and in front of a cut-out of the avatar, a boom per word), the house film-look grade, Epidemic music and sound effects, Auphonic, and a 1.2x export per section. Use when the user wants another AI-avatar or HeyGen Short, a "top 5 MCP servers / top 3 plugins" style list video, or to redo the avatar, intro, music or export of one. For a Short filmed on camera use short-edit-beacon.
---

# avatar-short-beacon

Approved on `~/client-videos/firecrawl/shorts/all-ai-test.beproj` (2026-12-10): Short 1 "top 5 MCP servers for Claude" and Short 2 "top 3 Claude plugins", two sections of one project. The user: "Great, perfect." Open it to copy from: its `media/gfx/` holds the graphics page, fonts and logos, and its tracks show the finished layering.

This skill covers what is particular to avatar Shorts. For screenshots, highlighter wipes, captions, claim checks and thumbnail text follow `short-edit-beacon` (read its `SKILL.md`, `claims-and-assets.md` and `gotchas.md`); this skill's own traps are in `gotchas.md`.

Order: **narration → HeyGen render → layout → cards and graphics → screens and B-roll → intro → transitions → grade → comment rounds → Auphonic → music → sound effects → export.**

## 1. Narration

- The user records the script in Beacon (a `.brec` per take, `microphone.wav` inside) and usually rough-cuts it; one project can hold several Shorts as sections. Rough cut as in `short-edit-beacon` §1, Short by Short.
- The narration is the sound of the video. HeyGen's audio track is thrown away, so the lip sync follows the user's real voice.

## 2. HeyGen avatar

The settings that keep the user's eyes on the lens (each other choice made them drift off it):

- `create_video_from_avatar` with the photo look `47f1d461a3594ea1b10d662501b4dc7a`, `engine {"type":"heygen-avatar-6"}` (Pro, not the Turbo default), `aspectRatio 16:9` (9:16 drifts, and Pro 9:16 came back letterboxed), `resolution 1080p` (the plan refuses 2K), `serviceTier fast` (about 30 s; the normal queue sat 50+ min), **no motion prompt**.
- The look's motion was re-recorded in the HeyGen app on 2026-12-10; that is what fixed eye contact. The digital-twin looks wear a green jumper that doesn't match; don't use them unless asked.
- Audio in: cut the Short's narration to a WAV (`scripts/cut_audio.py <brec> <mediaStart> <seconds> <out.wav>`), then `create_asset_upload(filename, contentType, sizeBytes)` → `scripts/heygen_put.sh <file> <upload_url>` → `complete_asset_upload`. One render per Short; a single re-recorded line (a new closer) gets its own short render (~1 credit) from just that line.
- A short hook test can look right while the full render drifts: judge the full render.
- Place it: `media_import` onto an Avatar track at the narration's start, remove the linked audio clip (`clip_remove` with `linked:false`), and check sync against the narration.

Framing of the 1920x1080 render on the 1080x1920 canvas (Beacon transform, y up; scale 1 = the media's own pixels):

| Shot | Transform |
|---|---|
| Full screen (hook, closer) | scale 1.778, y 0; face at y +249, so zoom about it |
| Bottom half (under a top panel) | scale 1, y -540 |
| Punch-in half | scale 1.12, y -605 |
| Full-screen beat mid-video (one line, e.g. before a card) | scale 1.884, y -15 |

Hook: a slow linear push 1.778 → 1.92 (y 0 → -20) across it. Closer: start at 1.778 and easeOut to 1.9 (y -17), holding the last frame with `clip_extendFrame` if the line runs past the render. If the user moves the avatar down, raise the scale until no black edge shows (1.945 at y -90).

## 3. Layout: the avatar only when needed

The user's direction: "show the avatar only when necessary", filled "tastefully" with B-roll and full-page motion graphics.

- **Full-screen avatar** for the hook, each list item's naming line ("number two is GitHub"), and the closer.
- **Halves** (avatar bottom, a panel top) for short explanations of an item: a 800x711 screenshot panel at y +480, scale 1.35, slow push to 1.42 (`short-edit-beacon` §3).
- **Full page** (no avatar) for everything else: numbered cards, motion graphics, website scrolls, B-roll. Most of the runtime is full page.
- Leave no gap: list every track after each pass; a gap shows black or the avatar where it shouldn't. Fill a short gap by holding a graphic's last frame (`clip_extendFrame`).

## 4. Cards and motion graphics

For heavy-3D cinematic graphics (a reference-reel look: one gold-and-neon 3D world, bloom, depth of field), use the `motion-3d-diorama` skill; it was approved as this kind of Short's intro on fc-local.

`scripts/scenes.html` is the graphics page from the approved project (beige paper look, Suisse Intl, Firecrawl orange `#FA5D19`). Copy it, `lib.js`, `logos/` and the fonts into the new project's `media/gfx/` (the fonts and logos are in the approved project's `media/gfx/logos`), edit the scenes, and render with `scripts/render.sh <gfx-dir> <scene> <seconds> <half|full>`, one at a time.

- **Numbered cards** (`card(n, logo, label, name, header, tLogo)`): the number slams in from the left, the name card from the right `tLogo` seconds later. Set `tLogo` so the name lands as it's said (the user flagged a card arriving a second late). Cards sit inside the TikTok/Reels safe box (x 120-960, below y 250, clear of the TikTok rail x > 780 from y 840); `-full` renders shift them down 60 px.
- **Full-page scenes** that worked: a logo wall of real providers, padlocks unlocking on "private data sources", SQL rows filling, error → stack trace → FIXED stamp, Figma frame → code, sources flowing into Claude "from the source", a Gmail draft with a "check first" stamp, a Notion page filling. Made-up app content gets an "Illustrative" label.
- No fades on motion graphics: they cut in and out (the user's memory). A finished graphic may get a slow push (1 → 1.05) to keep it alive.
- Replace a render with `media_replace` pointing at a **new file name** (Beacon caches by name).

## 5. Website scrolls and B-roll

- **Real product pages beat AI B-roll** wherever the product's UI is the point: the user rejected generated B-roll that "doesn't show databases" (Supabase) and didn't look like Notion, and asked for the real sites. Use the product's own page that shows the thing said: supabase.com/database (its table editor), notion.com/product/docs, figma.com/design (a real design canvas), alexandria.firecrawl.dev/providers/<id> for a provider named in the script (it backs up the claim).
- Capture at 400 CSS px (`short-edit-beacon/scripts/screenshot.sh <out.png> <url> 3000` → 800 px wide), crop with PIL, and place full page: an 800-wide image fills the width at **scale 1.35**. Animate `transform.y` for a slow scroll (top of the image at the top: y = H·1.35/2 - 960), or push in onto one part: if the part sits d px (y-up, at the start scale) from the image's centre, zooming k× and ending at y = -k·d puts it in the middle of the screen; keep the image's edges off-screen (crop the page taller if needed) and check `frame_at` at both ends.
- **B-roll** for moments with no product UI: Higgsfield CLI `higgsfield generate create magi_2 --json --duration 5 --aspect_ratio 9:16 --generate_audio=false --prompt "..."` (12.5 credits, 1080x1920; Happy Wan 20, Seedance 2.5 80). Ask before spending. Generated screens show gibberish text, so keep them to hands, desks, devices.

## 6. The layered-text intro

The user's favourite ("This is great"): over the full-screen hook, big words slam in on the spoken words, some **behind** the avatar and some **in front**, a boom on each.

Tracks, bottom to top, directly above the Avatar track: `Intro text back`, `Intro text back 2`, `Avatar cutout`, `Intro text front`, `Intro text front 2` (two words on one track would overlap).

1. **Cut-out**: `asset_place` the same avatar asset on `Avatar cutout`, starting just after the opening zoom transition (0.3 s in; the user trimmed it so the zoom isn't covered), remove its audio clip, trim it to where the words leave, copy the hook clip's transform, animation (cut to the same point of the push) and film-look, then add `remove-background` (`transparent`, softness 0.3, shrink 0.02). Beacon builds a matte for the whole file (80-100 s): until `job_status` shows the `matte` job done, the back words are hidden.
2. **Words** (text callouts, `edit_addAnnotation` type `callout`, shape `text`, drop-shadow): the number and "TOP" behind, the subject ("MCP / SERVERS", "CLAUDE / PLUGINS") in front, stacked low on the chest. The head covers the middle, so back words sit either side of it with the cap overlapping them. Copy the styles from the approved project's intro clips rather than starting over; the user's final values: the number in Didot 500, yellow `[0.969,0.816,0.22]`, drop-shadow opacity 0.16, at x +312, y +444, landing at 1.25×; "TOP" Anton 232-266, white, high on the left (x -265 to -285, y +640 to +660) so the cap only clips its last letter; front words Anton, white, shadow opacity 0.75, the first at y -256 landing at 1.66× ("MCP" 230, "CLAUDE" 150), the second at y -540 landing at 1.23× ("SERVERS" 160, "PLUGINS" 188). Fit a longer front word by size, not by spilling to the edges.
3. **Motion**: each word starts at scale 2.4, opacity 0 and lands in 0.133 s (easeOut) on its spoken word; all leave together in 0.167 s (easeIn to 0.85, opacity 0). The Claude logo pops in just after they leave (Short 1's sits top right, x +330, y +640, landing at scale 0.2).
4. **Booms**: one per word, alternating "Boom Low Hit" and "Boom Cinematic Hit" (Epidemic), at **25 %** volume (the user halved them from 50 %).

Then a fast **opening transition**: `edit_addTransition` kind `zoom`, 0.35 s, on the hook clip at t 0.

## 7. Transitions

Tasteful, and only where the user asked: the start and the numbered switches.
- Hook → card 1: the user's saved `yours-punch-glitch`, 0.35 s.
- Into each later number card: `whip-pan`, 0.25 s. In halves layouts put it on the top card and the avatar cut at the same time so the frame moves as one.
- Remove one-frame sliver clips at a cut before adding a transition there: next to a 1-frame clip Beacon squeezes the transition to one frame (cards 2 and 3 got 0.033 s whip-pans that way).
- A short air whoosh (~0.2 s before the cut) and a glitch thud on the punch-glitch go with them (§10).

## 8. Grade

The user's house look, from their past long and short videos: `film-look` on **every avatar clip** (not on graphics, screenshots or B-roll), the Shorts values from 3-shorts-new:

```
strength 1, exposure 0.16, warmth 0.58, tint -0.63, fade 0.16, contrast 0.97, saturation 1.28,
grain 0.17, grainSize 1.725, halation 0.16, halationSize 1.365, vignette 0.44,
splitTone 0.53, shadowHue 143, highlightHue 143, highlightStrength 0.46
```

The cut-out copy needs the same film-look or the face changes colour when the words come in.

## 9. Comment rounds

The user leaves **project comments** on clips (`project_describe` lists them, text starting `[clip-id]`): re-read the timeline (they ripple between rounds), do each, look at it, then `comment_remove`. Speech-to-text garbles names ("Lexi Voice" was Supabase): read the clip it's on. When an instruction is unclear, do the likeliest reading and say which reading you took.

## 10. Audio (once the picture is locked)

- **Auphonic**: `auphonic_review` on every narration clip of both Shorts, preset Usual-5 (look the uuid up), Polish on, de-esser 0.2, then `auphonic_apply`. It returns one cleaned clip spanning everything: **split it at the gap between Shorts and remove the middle**, or a trim at the end of one Short silences the next (it happened).
- **Music**: a different Epidemic track per Short (upbeat electronic / synth-pop, no singing). Use the **full mix** (`vocals: true`): `vocals: false` takes the instruments-only stem, which for "Touch Down" was silent for its first 72 s. The user wanted it quiet: their final mix is volume **0.075** with clip gain about **0.5**, flat under the whole Short (talk is near constant, so ducking adds little). If the user may slide where the song starts, use the full-length file (`fit: "edit"` makes a file exactly the clip's length, so it can't be slid).
- **Music that pairs with the blue-glass look** (`motion-blue-glass`): the reference reels' music, separated from the voice and measured, is a quiet, steady **~123 BPM drum-led minimal-techno / minimal-house groove** with a deep sub-bass and no drops (reel 1), or a soft bass-heavy ambient electronic pad (reel 2). Closest Epidemic tracks: **"Tundra" by Twelwe** (minimal techno, 120 BPM; used on fc-local) and "Caracal" by Leah Ryder (chillwave, 80 BPM). Search `SearchRecordings` "minimal techno groove" / "minimal deep house" at BPM 118–128, no vocals. The groove starts at 0 s in Tundra, so it can begin at the top of the Short.
- **Sound effects, sparingly**: the user cut more than half of a first pass (pops on every panel, whooshes on every website scroll). With motion-skill graphics, each motion skill's "Sound effects" section says which effects go on its cuts and landings. Otherwise keep only: the glitch thud on the punch-glitch (25 %), a short air whoosh into each number card (13-25 %), one glass pop on the Claude logo (25 %), and the intro booms (25 %). Everything else silent.

## 11. Export

Each section separately, `export_start` with `from`/`to` = the section's range (read it fresh: the user trims), `speed 1.2`, into `<video folder>/export/<short-slug>.mp4`. Check each with ffprobe (1080x1920, 30 fps, audio present) and say whether captions were in (a hidden Captions track exports without them). Delete old exports only when asked.
