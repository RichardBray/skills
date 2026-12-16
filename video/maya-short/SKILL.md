---
name: maya-short
description: Make a vertical Short starring Maya, the AI character in ~/fc/videos/maya, from a script. Covers picking an outfit, re-dressing the approved stills of her London flat (desk, kitchen, dining table, window, sofa), turning them into Seedance 2.5 clips, her voiceover (via maya-voiceover), and assembling it all in Beacon with Epidemic Sound music. Use when the user hands over a script or shot list for Maya, asks for a new Maya video, scene, outfit or still, or asks to redo a scene in one.
---

# Maya Short

Everything lives in `~/fc/videos/maya/`. Start every video from `library/`, never from scratch:

| Path | What |
|---|---|
| `library/refs/character_sheet.jpg` | Her face and hair. Pass it to Nano Banana for identity. Never pass it to Seedance (see the rules). |
| `library/refs/book_cover.jpg` | The real Seth Godin "This Is Marketing" cover, for any shot with the book. |
| `library/floor_plan.png` and `floor_plan.py` | The flat's layout and camera positions. The source of truth for every image. Re-render with `python3 floor_plan.py out.png` after editing it. |
| `library/stills/*.jpg` | Approved 9:16 stills in the default outfit (cream cardigan, white tee, near-black jeans). |

Approved stills, which are also the camera positions on the plan:

| Still | Shot | Notes |
|---|---|---|
| `desk_over_shoulder` | Behind her right shoulder at the standing desk, window and Shard on the left | Desk A, B and C type shots |
| `desk_head_on` | Straight on from behind the chair, facing the window | Return and CTA shots. Her back stays to the camera. |
| `kitchen_walk` | Locked off by the desk, looking east past the dining table to the kitchen | She walks away. Shows the radiator, sink, oranges and tulips. |
| `coffee_hands` | Her hands at the espresso machine, sink and tap to its left | Hands only |
| `coffee_closeup` | Espresso filling the white mug | No hands |
| `phone_claude_dining` | First-person view of her phone over the oak dining table | Claude app, dark mode, "Used Firecrawl" chip |
| `window_view` | Phone at the window: terraces, the City, the Shard | Filler or opener |
| `desk_over_shoulder_night_dinner.png` | Night, eating from a takeaway bowl at the desk, charcoal hoodie | Late-dinner shots (2k) |
| sofa | **Not made yet.** L-shaped corner sofa in the north-west corner, left of the desk (see the plan) | Make it the first time it's needed, get approval, then add it to `library/stills/` and a camera to the plan |

## Variations

Each one is a re-lit or re-dressed version of a library still. Make it once, get approval, and save it to `library/stills/` with a suffix, for example `desk_over_shoulder_night.jpg`, so the next video reuses it.

- **Night, working late:** the same camera and room, re-lit for night:
  - dark blue-black sky, with the London skyline lit up and the Shard's lights on
  - the desk lamp's warm pool and the monitor glow lighting her
  - the room otherwise dim, with soft reflections of the lamp in the window glass
  - a mug of tea or coffee, maybe a second mug
  - iPhone low-light look: some noise, slightly lifted shadows

  Works for desk over shoulder, desk head-on and the window view (city lights). Clips need "night, lit only by the lamp and the monitor" in the prompt.
- **Reading on the sofa:** she starts the video curled up on the L-shaped corner sofa (north-west corner, left of the desk on the plan) reading the paperback, then gets up and goes to the desk. Make the sofa still first, following the plan: the sofa against the solid wall beside the desk window, the coffee table in front, the window and the Shard view to one side. Her face points down at the book or away from the camera. Then make the clip, for example "she turns a page, closes the book, gets up and walks out of frame towards the desk". Add the sofa camera to `floor_plan.py`.
- **Morning or golden hour:** the same idea as night, with soft low sun across the desk. Keep the overcast default unless asked.

## Workflow

Work in a new folder per video: `~/fc/videos/maya/<slug>/` with `shots/`, `clips/` and `audio/`.

1. **Shot list.** Split the script into lines and give each line a library shot. Keep the story walkable on the plan, for example desk → kitchen → coffee → phone at the table → back at the desk → window.
2. **Outfit.** Suggest three casual London looks for the user to pick from, each one line. Examples: a navy oversized jumper with straight jeans; an olive overshirt over a grey tee with black trousers; a striped Breton top with dark jeans. Make one test still first: an edit of `desk_over_shoulder` in the new outfit, with the character sheet as a reference. Get approval, then re-dress every other still the shot list needs. Skip this step for the default outfit.
3. **Voiceover.** Use the `maya-voiceover` skill. Then get the line timings with local Whisper (`~/.cache/whisper/ggml-base.en.bin`) after tightening pauses (step 6), or plan on the tightened lengths.
4. **Clips.** One Seedance clip per line, and `seconds` = the line's length after tightening, rounded up (30 at most). Don't make 5 s clips and slow them down: under 0.75× it looks like slow motion. Write a `jobs.json` and run `scripts/gen.py batch jobs.json` in the background. Check each clip with `scripts/sheet.sh` and look closely at hands, face, book and screen text.
5. **Prompts.** Start every clip prompt with the camera: "Static tripod shot, the camera does not move", "Almost still, slight handheld" or "Phone propped on the desk". Then "Looks like real footage filmed on an iPhone: iPhone HDR, bright windows slightly overexposed, light sensor noise, natural colour." Then the action. End with "Hands bare, no rings. Everything else stays still and unchanged. No text, no captions."
6. **Beacon.** Do it in this order:
   - Create a project: `project_create` at 1080 × 1920, 30 fps, `standalone: true`, as `<slug>.beproj`.
   - Import the voiceover and run `transcript_removePauses` (`min` 0.4, `keep` 0.25) **before** importing any video. Locking the video track did not protect it: the clips got cut.
   - Import the clips and place them on the line boundaries at 1× with `clip_move` and `clip_trim`. To fit a clip into a slot, trim its end first, then move it, or the move is refused for overlapping.
   - Check each clip's `size` is 716 × 1284. A clip of any other size gets letterboxed, so scale it to cover the frame or remake it from a 9:16 still.
   - Music: Epidemic Sound `SearchRecordings`, then `DownloadRecording` to an MP3 in `audio/`. Import it, trim it to the voiceover, and set `volume_setPoints` to a flat 0.14 with a 1.8 s fade to 0 at the end. Beacon's `music_duck` only works on music added through its own Epidemic panel. Lo-fi at 80–100 BPM tagged hopeful/warm fits ("Carefree Morning" by Rebecca Mardal was approved).
   - Name the tracks Voiceover, Video and Music. Check with `frames_sheet` across the whole video, then `open` the `.beproj`.
7. **Redoing a scene.** Regenerate only that still or clip, import it, remove the old clip and place the new one in its slot. The voiceover and music stay as they are.

## Rules learned the hard way

- **9:16 always.** Every Nano Banana call uses `aspect_ratio: "9:16"`, even for edits. With `match_input_image` it once returned 2:3, and the Seedance clip made from it was letterboxed.
- **Check the plan.** Check every image against `floor_plan.png`, and name what the plan puts in frame:
  - the vertical anthracite radiator on the wall between the desk window and the kitchen window
  - the sink with a slim chrome swan-neck tap left of the espresso machine
  - no kitchen island
  - the full desk: one horizontal monitor on an oak riser, laptop with a USB-C cable to the monitor, lamp, succulent, mouse and felt mat, pen, the book, a mug
  - tilt-and-turn windows with one handle per window
- **Hands:** bare, no rings, no jewellery, smooth skin with no freckles. The models keep adding rings, so check every frame where her hands show.
- **Her face: show it only from a face-forward first frame.** Seedance refuses the character sheet as a reference ("may contain real person"), so if she turns towards the camera mid-clip it invents her face, and that doesn't look like Maya. Either keep her head turned towards the screens and away from the camera, or start from a Nano Banana still (made with her face crops) where her face already fills the frame and she stays facing the camera: that held her identity for an 8 s selfie clip on Higgsfield `seedance_2_5` (`--mode omni_reference --start-image <id>`, 9:16, 1080p, `--generate_audio false`, about 112 credits). Read the clip from the job's `result_url`.
- **Use the model's whole image.** Pasting a region from an edit back into the original left ghosted, doubled objects twice (worktop, book), because edits shift slightly. Only paste if you've checked the alignment close up.
- **Real, lived-in props:** a real book (pass `book_cover.jpg`), a mug with a little coffee, oranges, tulips, her phone. A mug that looks dirty is too much.
- **Screen text in clips:** scrolling text warps and the scroll can loop. Keep the scroll short and slow. For anything that must be legible, suggest screen-replacing with a real recording in the edit.
- **Magi-2 (Higgsfield `magi_2`) for long, still clips.** 1080p only, about 2.5 credits a second (20 s for 50), and it held her face for 20 s of deadpan reactions from a face-forward still. Test with a 5 s clip, not a lower resolution. Resize the start image to exactly 1080 x 1920 first: Nano Banana's 1k output is 768 x 1376, slightly narrower than 9:16, and Magi baked a black vertical line near the right edge into the clip.
- **Night stills come out blotchy.** Nano Banana smooths dark scenes into painterly patches and the clip copies them. Make the still at 2k with brighter warm lamp light, scale it down to 1080 x 1920, then add `unsharp=5:5:0.4,noise=alls=7:allf=u` in ffmpeg before using it as the start frame. Seedance 2.5 with `--bitrate_mode high` kept the detail.
- **No logos on laptop lids.** A closed MacBook's Apple logo glinted like a water drop when her hand moved past it. Ask for "a plain matte laptop with no logo".
- **No 1080p upscales.** Upscaling a 480p draft to 1080p (ByteDance upscale on Higgsfield) left visible artifacts. Use the clip at the resolution it was made at.
- **Replicate:** run two jobs at a time (seven at once hit 429). A 402 means out of credit: stop and tell the user, nothing was charged. `gen.py` handles both.

## Scripts

- `scripts/gen.py`: `still`, `edit`, `clip` and `batch` (run `gen.py` with no arguments for usage). It sets the Cloudflare-safe user agent, forces 9:16, retries rate limits and stops on 402.
- `scripts/sheet.sh <clip.mp4>`: a contact sheet of six frames for checking a clip.
