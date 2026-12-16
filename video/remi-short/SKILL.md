---
name: remi-short
description: Make a vertical 9:16 talking-head Short starring Remi, the recruiter-style AI UGC creator in ~/fc/videos/remi, from a script. Covers her look rules (no freckles, no chain, no glasses, matte iPhone skin), picking an outfit and setting, making new start frames on Nano Banana 2 from her approved refs, her American voice (via remi-voiceover), and lip-synced clips on Happy Wan. Use when the user hands over a script for Remi, asks for a new Remi video, frame, outfit or setting, or asks to redo one.
---

# Remi Short

Everything lives in `~/fc/videos/remi/`. Start every video from `library/`, never from scratch:

| Path | What |
|---|---|
| `library/character.md` | Who she is, her face, and the hard look rules. Read it before writing any prompt. |
| `library/wardrobe.md` | Her default outfit, approved alternates and banned items. |
| `library/refs/face_ref.png` | Clean face reference (1150 x 1150, cut from the approved home selfie). No freckles, no chain. Pass it to Nano Banana for identity. |
| `library/refs/face_crop.jpg` | Close face crop (800 x 800) from the same frame, for checking identity and skin. |
| `library/refs/character_sheet.jpg` | Two-panel sheet: the approved home selfie plus the face crop. A quick look at the approved Remi, not a generated turnaround. |
| `library/stills/home_selfie.png` | **Canonical reference.** The approved Dec 9 2026 start frame (1536 x 2752, Nano Banana 2, 2k). Every new frame should match this face, skin and phone look. |
| `library/floor_plan.png` and `floor_plan.py` | Her flat's layout and camera positions (cameras 1 to 5). The source of truth for every room still. Re-render with `python3 floor_plan.py out.png` (needs Pillow, e.g. `~/.local/share/mise/installs/python/3.14.7/bin/python3`). |
| `library/prompts/` | The exact prompts for each still (`prompt_desk_wide.txt`, `_window`, `_kitchen`, `_sofa`, `_car`). Copy one, change only framing and setting. |
| `library/dont_use/` | Rejected frames and old refs, kept only as "don't do this" examples. Never pass them to a model. See `dont_use/README.md`. |

Approved stills (all `nano_banana_flash`, 1536 x 2752, black crew-neck tee, no freckles/chain/glasses; `home_selfie.png` Dec 9 2026, the rest made on Dec 9 2026 with `home_selfie.png` and `refs/face_ref.png` as refs, 2 credits each, no rerolls needed):

| Still | Shot | Notes |
|---|---|---|
| `home_selfie.png` | Front-camera selfie at arm's length, chest-up, straight to camera, in her flat: exposed brick wall, one colourful framed art print on the left, warm floor lamp on the right, daylight | Default setting for every talking head. Plain black crew-neck tee. Known flaw: faint garbled text along the bottom of the art print mat. Fine at phone size; if a shot pushes in on the print, re-roll or edit it out. |
| `desk_wide.png` | Cam 2: phone propped on a tripod, waist-up, same brick wall, art print left, lamp right, side table with books | **Tier-list and overlay frame.** Her face sits in the upper half so a board can cover the lower torso. Same art-print text flaw as the selfie (garbled "...PER LENDON"). |
| `window_mug.png` | Cam 3: chest-up selfie at the tall window, holding a white mug, rooftops and brick outside | Storytime, quiet or morning-coffee takes. No art print in this frame. |
| `kitchen_counter.png` | Cam 4: waist-up, leaning on the counter, kettle and mug, window over the sink | Memes and reactions. |
| `sofa_selfie.png` | Cam 5: chest-up, sitting on the arm of the grey sofa, mustard cushions, beige throw, books and a trailing plant above | Casual, off-duty takes. The wall here is plain, not brick. |
| `car_selfie.png` | Parked hatchback, driver's seat, chest-up, flat grey daylight, brick street outside | Second format from the recruiter research. Flaw: the seatbelt hangs by the door, not across her body, and the lower frame is the steering wheel. Fine for a talking head, re-roll if a shot needs the belt on. |
| green screen | **Not made yet.** Remi cut out over a job listing or screenshot | Second most common format in the research. Do the composite in the edit (Beacon), not in the model. |
| office meeting room | Tried on Dec 9 2026, not approved (`dont_use/office_freckles_nb2.jpg`): it picked up freckles from the old face ref | Remake from `refs/face_ref.png` only if the user asks for an office. |

## Variations

Each one is a re-dressed or re-set version of `home_selfie.png`. Make it once, get approval, and save it to `library/stills/` with a suffix, for example `home_selfie_white_shirt.png`, so the next video reuses it.

- **New outfit:** edit `home_selfie.png` with only the clothing changed (see `wardrobe.md`), passing `refs/face_ref.png` as a second ref.
- **Camera angles:** the floor plan has cams 1 to 5. For a new angle, add the camera to `floor_plan.py` first, then make the still.
- **Car or other setting:** a new still from `refs/face_ref.png` with the full look block from `character.md`.
- **Expression:** keep "knowing and direct, slight half-smile, mouth closed" for start frames. A start frame with an open mouth or big smile makes the clip over-animated.

## Workflow

Work in a new folder per video: `~/fc/videos/remi/<slug>/` with `tts/` for voice takes. Log every job id and cost in `<slug>/jobs.txt`, like `test-02/jobs.txt`.

1. **Script.** Recruiter voice, first person, 13 to 14 s for a 15 s clip (about 45 to 50 words). Open with a hook like "Recruiter hat on." and end on a soft CTA like "Want me to show you how?". Say "Firecrawl" plainly.
2. **Start frame.** Reuse `library/stills/home_selfie.png` (or an approved variation) as is. Only make a new one for a new outfit or setting. Show the user the new frame and get approval before any video.
3. **Voiceover.** Use the `remi-voiceover` skill (ElevenLabs v4, voice Hallie). It gives `voice.mp3` at about 13.8 s.
4. **Clip.** `scripts/gen.py clip OUT.mp4 START.png voice.mp3 "prompt"` runs Happy Wan at 9:16, 720p, 15 s with the frame and voice as references. It prices the job first and stops above the cost guard (32 credits by default). Happy Wan makes its own audio track lip-synced to your voice ref: keep that track in place, don't shift it.
5. **Finish.** `scripts/gen.py finish RAW.mp4 OUT.mp4` does a 2-pass loudnorm to -14 LUFS (true peak -1.5) with a limiter, and keeps the video stream untouched. Then `scripts/sheet.sh OUT.mp4` for a contact sheet. Check the face against `home_selfie.png`, the skin (no shine, no freckles), the neck (no chain) and the mouth (not over-animated).
6. **Report** the path, length, credits spent and what you checked. Say you haven't listened to it.

The full end-to-end run that made test-02 (3 voice takes, Whisper pick, speed cap, cost guard, Happy Wan, loudness, contact sheet) is `scripts/make_test02_reference.py`, a verbatim copy of `~/fc/videos/remi/test-02/make_test02.py`. Copy it into the new video folder and change `D`, the script path and the start frame if you want the one-shot version.

## Silent tier-list recipe (test-03, Dec 9 2026, Maya's best-performing format)

Maya's top reels were silent tier lists (4,761 and 1,626 views). Remi's version, 30s, no voice, mouth closed:

1. **Clip:** `REMI_MAX_CLIP=60 gen.py silent OUT.mp4 stills/desk_wide.png 30 "$(cat library/prompts/prompt_tierlist_clip.txt)"`. Happy Wan, 9:16, 720p, `--start-image` (allowed because there is no audio ref, and it holds the frame better than `--image`) and `--generate_audio false`. A 30s clip is one job at 60 credits (15s is 30). The prompt has a per-second reaction timeline and "mouth stays closed, never speaks".
2. **Expect the timeline to slip.** Happy Wan does not follow the second marks. On test-03 the whole 4 to 18s stretch was frowning, and the smiles only came at about 18 to 30s. **Watch the raw clip first (a 2 fps contact sheet with timestamps) and then set the logo drop times to the real reactions**, not to the prompt.
3. **Overlay:** `library/tierlist_template/overlay.py` draws the hook box, the S/A/C/F board, the logo pop-in and fly-to-row, the labels and the end text on a transparent 1080x1920 30fps video (Pillow, mise python). Edit `DROPS` (landing time, tier, logo file, label), the title and `END_FROM`. Logos are 172px tiles in `logos/`; Maya's real ones are in `~/fc/videos/maya/tier-list-freelance-apps/logos/`.
4. **Beacon:** the transparent overlay must be **ProRes 4444** (`ffmpeg -i overlay.mov -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le overlay_prores.mov`). Beacon has no qtrle decoder. Drive the stable app's bundled `beacon-mcp` over stdio with `library/tierlist_template/bmcp.py` (one session per call: `project_open` first): `project_create` 1080x1920 30fps standalone, `media_import` the clip, `track_add` "Motion graphics" then `media_import` the overlay with `track` set to the track **id**, `export_start` (`audio: false`) and poll `job_status`. The 720x1280 clip fills the 1080x1920 canvas on its own. `frame_capture` adds a PNG to the media bin, so use it sparingly.
5. **Rules:** rows must stay truthful, Firecrawl last in S, no burned-in captions, no AI label on screen, no music (Richard adds it).

## Prompts

**Still (new frame):** start from `test-02/prompt_home_nb2.txt`, which is copied into `character.md`. Keep these blocks in order: identity, skin, framing, setting, look. Always include, word for word:

- "Small gold hoop earrings only. NO necklace, NO chain, bare neck and collarbone. NO glasses."
- "Skin: matte, natural skin with NO shine, no glossy highlights on the forehead, nose or cheeks, no oily or dewy sheen. Real texture: visible pores, slight unevenness of tone, tiny natural imperfections, fine baby hairs along the hairline. Natural, unglossed lips with slight texture. Absolutely NO freckles."
- "Look: an unretouched iPhone front-camera photo, flat soft even lighting (not dewy, no specular highlights), slight phone-camera softness, a little sensor noise and slight JPEG compression, background mostly in focus, true-to-life colours, no studio lighting, no cinematic grade, no heavy bokeh, no beauty filter, no airbrushing. No text, no logos, no watermark, no captions."

**Clip (Happy Wan):** the approved test-02 prompt:

> Vertical 9:16 natural iPhone front-camera selfie talking head. The woman in the reference image speaks directly into the lens, lip-synced to the provided audio, with a subtle, knowing expression. Calm delivery, minimal head movement, natural blinks, small natural mouth movements, no exaggerated mouth shapes. Phone held at arm's length, very slight handheld feel. Same room: exposed brick wall, colourful framed art print, warm lamp to the side, daylight. Matte natural skin with real texture, no shine, no freckles, no glasses, no necklace. No text, no captions, no logos.

Change only the "Same room" sentence for a new setting.

## Models and costs (Higgsfield CLI, Dec 2026)

| Job | Model id | Settings | Cost |
|---|---|---|---|
| Stills and edits | `nano_banana_flash` (this is "Nano Banana 2") | 9:16, 2k, png, refs via `--image` | 2 credits |
| Talking-head clip | `happy_wan` | 9:16, 720p, 15 s, `--image START --audio VOICE` | 30 credits |
| Locked-frame clip (fallback) | `seedance_2_5` | `--mode omni_reference --start-image START`, 720p, 15 s | about 105 credits |
| Voice | `elevenlabs_v4` | see `remi-voiceover` | about 1.15 credits a take |

Other video options priced on Dec 9 2026 for 15 s: `wan3_0` 22.5 (test-01, looked very AI), `happy_wan_prime` 45, `happy_horse_video` 37.5 (no audio input), `magi_2` 37.5 (1080p only), `seedance_2_0` 67.5.

## Hairstyle rule

Remi changes hairstyle every 3 to 4 reels (wigs, braids, twists, afro or puff, silk press, locs, bantu knots, headwraps). Same hair for the whole batch. Log each reel's style in the table in `library/wardrobe.md`, and check the log before starting a video: if the batch already has 3 to 4 reels, propose a new style and make a hair-swap test still first (edit prompt template and style list are in `wardrobe.md`). Never swap anything but the hair, and the look rules still apply to every style (no freckles, no chain, no glasses, matte skin). Current batch 1 hair: long natural coily curls (the library stills).

## Rules learned the hard way

- **No freckles, no chain, no glasses. Ever.** The old character sheet and `test-01/face_ref.png` have all three, and any frame made from them brings freckles back (the office frame did). Only use `refs/face_ref.png` for identity.
- **Nano Banana 2 is `nano_banana_flash`.** There is no `nano_banana_2` id, and asking for it fell back to the original `nano_banana` (768 x 1344, 1 credit), which wasted a run. Check the job's `job_type` and the output size (1536 x 2752 at 2k 9:16).
- **`nano_banana_3` looks too shiny.** Glossy, dewy skin that reads as AI. Richard rejected it on Dec 9 2026. Use `nano_banana_flash` with the matte skin block.
- **iPhone look beats studio look.** Test-01 (Wan 3.0, glossy studio-lit still, shallow bokeh) "looks very AI". The front-camera selfie prompt, flat light and background in focus is what got "absolutely perfect".
- **Happy Wan drifts.** It takes the frame as a reference, not a locked first frame (`start_image` can't be combined with an audio ref). On test-02 her face came out a bit slimmer and more model-like, the room got rebuilt, and the mouth was a bit animated. Richard still loved it. If he wants her locked to the frame, use Seedance 2.5 `omni_reference` (about 105 credits) and ask first.
- **Cost guard.** Always run `higgsfield generate cost` with the exact same args before `generate create`, and stop if it's above the expected price. `gen.py` does this.
- **Never print URLs or tokens into logs.** Job JSON has signed CDN URLs. `gen.py` strips URLs from what it prints.
- **One take, one job.** Don't re-run a finished job to re-download it: read `result_url` with `higgsfield --json generate get <id>`.

## Scripts

- `scripts/gen.py`: `still`, `edit`, `clip`, `finish` and `cost` (run it with no arguments for usage). Higgsfield CLI wrapper: forces 9:16, prices every job first, stops above the guard, strips URLs from output.
- `scripts/sheet.sh <clip.mp4>`: a contact sheet of six frames for checking a clip.
- `scripts/make_test02_reference.py`: the one-shot test-02 pipeline, for reference.
