---
name: pylon-reaction-beacon
description: Make a vertical Pylon reaction video (the traffic-cone mascot tests an Instagram/TikTok creator's claim, ping.with.me style) and edit it in Beacon - research the target reel, write and voice Pylon's deadpan lines with Fish, record the replication in the browser with agent-browser, prep Pylon stills and MAGI-2 clips, build the edit with the stable Beacon MCP (original creator's clip and voice, screen takes, corner peeks, full-screen gag beats on yellow, blurs and fictional labels, red circles, SFX, a score), privacy-check and export. Use when Richard asks for another Pylon / faceless reaction video, a "test this reel" video, or a fix to one.
---

# pylon-reaction-beacon

A Pylon reaction video is ~60 s, 1080x1920: the original creator makes a claim, Pylon (deadpan, smug, unimpressed) says "fine, let's test it", replicates the steps on screen, reacts to the results with a gag, names the catch honestly, and scores it "N out of 5", then "What should I test next?". Firecrawl shows up where it naturally helps replicate the steps. One video = one folder in `~/fc/videos/faceless/video-NN-<slug>/` with `BRIEF.md` (if Richard wrote one), `PLAN.md`, `research/`, `vo/`, `rec/`, `anim/`, `build/`.

Worked examples: `references/video-02.md` (Claude, work emails) and `references/video-03.md` (ChatGPT, job search, no-speech creator) , `references/video-04.md` (local app tested with Claude Code in WezTerm, AeroSpace, licence catch) and `references/video-05.md` (YouTube Short, Claude Code plugin on camera, repo hooks) (timeline, SFX ids, mask boxes, what Richard changed). Read them before planning.

## Standing rules (Richard's)

- Casual tone, **no em-dashes** anywhere (plan, chat, files, VO).
- **Never post, publish, upload or schedule.** Never print, log or save secrets or account details (Fish key via `fish -l -c`, never echoed).
- Say **"Firecrawl Alexandria"**, never "ready-made skills". **No pricing talk**: keep credit lines, cost columns and "N credits" stats out of frame (crop or blur).
- Public-facing visuals use **fictional names and masked emails** (`a***@example.com`). Real names/emails never reach the export: blur them, and put a fictional label on top where it reads better. Pylon says so in the VO ("Blurred, obviously.").
- Instagram: logged-out view only (decline optional cookies, close the sign-up box). If it's blocked, say so; never sign in as Richard or scrape cookies.
- Don't change global config (`~/.claude.json`) or touch other Rex sessions.
- **Edit only in Beacon**, with the **stable app's** MCP. Before the first Beacon call, check which binary this session's Beacon server is: `ps -axo pid,ppid,command | grep -E "beacon-mcp|beacon/packages/mcp"` and match the ppid to this session's claude process; it must be `/Applications/Beacon.app/Contents/Resources/app/engine/beacon-mcp`, never `~/beacon` (dev builds stamp a data version the stable app can't open). If it's the dev one, add a project `.mcp.json` in `build/` pointing at the stable binary and tell Richard to start a session there. ffmpeg only prepares assets (format conversion, keying, frame fixes), never composites the edit.
- No burned-in captions (Richard adds them), no AI-generated label, no music. Light SFX only.
- Pylon assets are read-only; new poses/animations go in `~/fc/videos/faceless/mascot/pylon/`.
- Ask before spending (Higgsfield, Fish paid models, anything with credits); state the estimate.

## Assets

- Keyed stills (RGBA, 820 px tall): `~/fc/videos/faceless/mascot/pylon/keyed/` - emo_deadpan, emo_skeptical, emo_thinking, emo_impressed, emo_shocked, emo_broken, pose_laptop, pose_clipboard, pose_clap. (`mascot/pylon/*.png` are the unkeyed 2048 originals.)
- Animations (MAGI-2, 1440x1440, 25 fps, 5.2 s): `mascot/pylon/anim/*.mp4` on green; ready-to-use yellow versions in `mascot/pylon/anim/yellow/` (deadpan_to_shocked: shock pops at 2.6 s; deadpan_to_broken: spiral eyes from 1.0 s, falls 2.6-3.6 s, wedge already fixed). peek_skeptical is unused (Beacon can't composite it over a screen).
- New animation: Higgsfield `magi_2` (cheapest, about 12.5 credits per 5 s, min 4 s, `--start-image` a keyed still composited on flat green #00B140, 1:1, 1080p, `--generate_audio false`). Check `higgsfield generate cost` first and get Richard's OK. Then `scripts/yellow_bg.sh in.mp4 out.mp4` and look at frames; if MAGI drew a white floor shape, run `scripts/fix_white_wedge.py` on its frames.
- Voice: Fish voice `0d472141c45549ff993bb70198a3a89e`, model `s3-pro-free` (free), one mp3 per beat: `fish -l -c 'uv run ~/fc/videos/faceless/tools/fish_tts.py tts --voice 0d472141c45549ff993bb70198a3a89e --model s3-pro-free --text "..." --out vo/beat_NN_name.mp3'`. Keep `vo/beats.tsv` (id, text).

## Beacon facts that cost time on video-02

- **No .webm import**: convert agent-browser takes with `ffmpeg -i x.webm -c:v libx264 -crf 12 -preset fast -pix_fmt yuv420p -r 30 -an x.mp4`.
- **Video alpha is ignored** (ProRes 4444 and HEVC-alpha both show their background; qtrle has no decoder). PNG alpha works. `remove-background` is person-only and erases Pylon. So: stills for anything over a screen, animations full-screen on a matching yellow card.
- Clips on one track can't overlap: give masks/labels no `track` and Beacon stacks them above what's showing.
- A `rectangle` callout draws no text; a `text` callout has no fill. Fictional label = opaque rectangle + text callout (`build_template.js` `label()`).
- `timeline_insertSpace` splits any clip crossing the point (e.g. a whoosh): re-add it whole after.
- `media_replace` swaps a fixed file in place, keeping clip timing.
- SFX: **no pop sounds** (Richard, 11 Dec: overused on videos 02-04; no "Cartoon, Pop" ids, no `sfx_popIns`). Peeks come in silent or with a soft whoosh. `sfx_search` / `sfx_addMany` use Richard's Epidemic key through Beacon; set volume 0.3-0.35, trim long ones.
- Loudness target -14 (`project_settings_set`), export lands around -14.7 LUFS.

## Workflow

1. **Research (free, logged out).** Open the target reel in agent-browser (`--session pylon-research`, `set viewport 1280 1000 2`, absolute screenshot paths). The video is an MSE blob: rebuild the transcript from burned-in captions by stepping `video.currentTime` and `screenshot video`, and read the screens. Note the exact prompts and steps, the creator's handle and length. Look at 2-3 recent ping.with.me reels for pacing if the format needs a refresh.
2. **PLAN.md, then stop for Richard.** Target reel + transcript, the steps to replicate, beat-by-beat script (~14 beats, ~42 s of speech, short deadpan lines, one gag: the shocked and fall clips are the go-to), what to record, privacy risks, costs, questions. Wait for answers before generating or recording anything.
3. **Dry run (not recorded).** Run each prompt once to learn the timing, what personal data appears and the honest catch; pick the score from it.
4. **VO.** Generate the beats with Fish (free model). Make a preview wav with gaps for Richard if he wants to hear it.
5. **Record (agent-browser, 1080x1920).**
   - Logged-in claude.ai: a separate Chrome profile in the video folder that Richard logs into himself (`--user-data-dir=<folder>/chrome-profile --remote-debugging-port=9222`), attach with `agent-browser --session pylon-claude connect 9222`, `set viewport 540 960 2`. **Resize the real window to match** (`Browser.setWindowBounds` to 540x1050 over CDP) or long takes get squished frames; run `scripts/squish_check.py` on every take.
   - Something can resize the real window mid-take (it happened at 74 s on video-03 and squished the rest). Run a watchdog during every take: `( while :; do uv run -q winsize.py 540 1050; sleep 0.7; done ) &`, kill it after `record stop`. Long waits: keep the first minute of steps, then record the finished chat separately by scrolling it (no second paid run).
   - ChatGPT works the same way (Work mode, composer **Plugins** picker, type "fire", pick Firecrawl, `upload 'input[type=file]'` for attachments). Use the composer picker on camera, not the Plugins page (org plugins there can show real names).
   - If `keyboard type` doesn't land in a site's input (Alexandria's search), use `type @ref "text"`.
   - One fresh chat per prompt; type with `keyboard type`, wait until "Stop response" disappears, scroll the answer, stop. Use the connector UI on camera only up to any sign-in page (Richard signs in himself, unrecorded).
   - Logged-out sites (Alexandria etc.) in a separate session at the same viewport.
   - Original reel: record the page playing from 0 with the sign-up box closed (crop to the player in Beacon), and `scripts/insta_audio.sh <url> rec/insta_audio.wav` for the creator's voice. Use only the first line or two; credit the creator in the post caption.
   - Build 1 fps contact sheets of every take and list what must be masked: names, emails, handles, source links, credits text, "Recent artifacts" on the home screen (start takes after it), the model/org badge in the bottom bar (crop 220 px), org skills and other connectors in plugin search dropdowns (crop to the Firecrawl rows).
   - Answers differ run to run: write the reaction and catch lines from the **recorded** run's exact wording, not the dry run's.
6. **Build in Beacon.** `project_create` `build/pylon_NN.beproj` (1080x1920, 30 fps, standalone), `media_import` everything at a high `at` (images with `duration`), then one `script` built from `scripts/build_template.js`: background #171717, screen track, yellow cards, masks, circles, Pylon track (corner peeks pop in with backOut; full-screen stills push in 12%), score, VO. Open on the creator talking with their own audio (~3 s), then Pylon's hook over the muted clip. Speed waits 4x (or 16x for multi-minute waits), freeze key moments with `still` clips. UI at the bottom of a phone screen (composer pickers, attachment chips) is hard to see and sits under the corner Pylon: zoom that clip ~1.3x so it sits mid-frame, and animate `transform.x` to pan to whatever appears next. Alexandria tool cards show credit prices: crop or stop before them. Get mask boxes with `scripts/word_boxes.py <frame> y0 y1 [i j]` on a full-size frame of the exact media time the mask covers; check streaming answers (text still arriving) too.
7. **Check.** `frames_sheet` across the whole video, `frame_at` at full width on every masked moment, then a frame-by-frame privacy pass on the export at the risky ranges (ffmpeg tile of the export). Add SFX, `track_tidy`, `safeAreas_check` (full-screen cards and content-fixed masks are expected flags).
8. **Export** `build/pylon_NN_vN.mp4` with `export_start`, check loudness (`ebur128`) and length, then `open -a /Applications/Beacon.app <beproj>` and `project_open` (no path) if Richard wants to review it in the app. Update PLAN.md with what was built.
9. **Thumbnail** (when asked): the creator's title-card frame with Pylon peeking bottom right and one line of text, built in Beacon and saved with `frame_at`.
