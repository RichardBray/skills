# 3D-intro video pipeline (Nov 2026 series, videos 9 to 17 in `jobs-hunt-v6.beproj`)

The current way to make a workflow video: a 3D-character intro clip under the hook, then the usual five paper-and-ink steps. About 30 s, one per request, built in one session from pick to export. Status and ideas live in `~/fc/videos/jobs-hunt/explainer-series-plan.md` (read it first); every finished video gets a row in `references/hooks.md`.

## Owner's rules (learned the hard way)

- **Higgsfield for every intro, not Replicate.** One still set, then **one** Seedance take. Don't run a second take unasked (the owner asked "why are you running 2 takes?"); if the take has a glitch, show it and ask before a retake.
- Famous-person intros (from #10): the CEO follows the assistant: Musk for Grok, Sam Altman for ChatGPT, Dario Amodei for Claude (the owner found Musk on a Claude video odd). Pixar caricature only, on MAGI-2 (see Gotchas).
- Pitch 3 to 5 intro options and let the owner pick (AskUserQuestion), together with the assistant (Claude / ChatGPT / Grok) and any data choice. Bundle questions; don't ask one at a time.
- Plain words in hooks: the owner rejected "LLC" as jargon. Keep a locked hook word for word; adding "In five steps." for the sticker cue is fine if you say so.
- Show only clean subjects (doctor, mover, building, bank): screen several and say who was dropped and why. Never show a private person.
- Never claim more than the data says (a short position only where one is confirmed; "example quote" labels; "Not medical/financial advice" pills).
- Show the stills and the script in one question; build only after "approve".

## Steps per video

1. **Folder:** `~/fc/videos/jobs-hunt/<slug>/` with `intro/ raw/ voices/ gen/ preview/`. Copy fonts and logos in: `cp ../ozempic/{SuisseIntl-400.woff2,SuisseIntl-500.woff2,GeistMono-Variable.woff2,logo-orange.svg} . ; cp ../creatine/claude.svg .`, plus `example/gen/render.sh` into `gen/`.
2. **Stills (8 credits):** write `intro/jobs-stills.json` with two prompts: "3D Pixar-style animated film still … Vertical 9:16 frame, the character in the lower half, dark empty space in the top third. No readable text, no logos, no brand names, no people." Run two of each in the background:
   `higgsfield generate create nano_banana_pro --prompt "$P" --aspect_ratio 9:16 --resolution 2k --wait --wait-timeout 10m --json > hf-$N-$t.json` then `curl` the `result_url`, then `hstack` the four into `stills-sheet.png` and show it.
3. **Data (real run):** `alexandria_library_search` → `cat /library/skills/firecrawl/<skill>/SKILL.md`; check option names (`grep -E '^- [a-z_]+ \(' <capability>.md`) and prices (`firecrawl_find_tools` with `includeCosts`) before calling; batch calls in one `alexandria_library_read`. Results over the token limit land in a file: `cp` it to `raw/` and read with `jq`. Write `data.md` (sources, credits, what failed, who was screened out) and `script.md` (Hook, Setup, Ask, step 3, step 4, Verdict, with what is on screen).
4. **Clip (42 credits for 6 s, 63 for 9 s), in the background:**
   `higgsfield generate create seedance_2_5 --mode omni_reference --prompt "$P" --start-image <still> --duration 6 --aspect_ratio 9:16 --resolution 720p --generate_audio false --wait --wait-timeout 20m --json` (`--start-image` needs `--mode omni_reference`). Prompt pattern: "locked-off camera, one continuous shot, no cuts … <gag in 3 beats> … then looks straight at the camera with <expression>. It holds that look at the camera until the end, all in one smooth continuous motion … the top third of the frame stays dark … No text, no logos, no people." Ask for the end look "by the fourth second".
5. **Voice:** write `voices/lines.tsv` (`name<TAB>[casual, upbeat, conversational] text`), reuse the setup take (`creatine/voices/t_setup.mp3` for Claude, `ozempic/voices/t_setup.mp3` for ChatGPT), then `example/tools/fish-lines.sh <folder>`: it records in Explainer, trims, and prints each take's length and Whisper word times. Write numbers as words in the text ("Ninety-nine percent").
6. **Timing:** scene `LEN = voice + ~0.1` (verdict: `+ 2.05` for the jingle); the hook whip starts at `LEN0 - 0.3`; every reveal lands on its word (Whisper times).
7. **Layers:** copy `example/gen/build-3d.mjs` to `gen/build.mjs`, edit `TABS` and the scenes (keep `head`, `tab`, card ids; `hl` + `card hlmode` for marker wipes), `bash gen/render.sh`, then `uv run --with pillow python example/tools/preview.py <folder>` and look at `preview/sheet.png`. Chips right under a heading need `top >= 500`. Don't list a source card for a step whose call failed.
8. **Check the clip frame by frame:** `fps=8` contact sheet, then crop the key beat at full frame rate. Look for one-frame jumps (a character teleporting mid-action) and for when the end look lands. Fixes without a new take: speed up (`setpts` 0.88 to 0.92), or cut a frozen stretch on a locked camera with a 0.1 s crossfade. The look must land at least 0.3 s before the whip.
9. **Bake:** `example/intro/bake-hook.sh <folder> intro/<clip>.mp4 <LEN0> <tA> <tB> <tD> [speed] [darken]` (darken=1 when a bright sky or sun sits behind the hook text). Look at a frame near the end.
10. **Music:** `python3 example/tools/hmcp.py https://www.epidemicsound.com/a/mcp-service/mcp EPIDEMIC_SOUND_API_KEY SearchRecordings '{"query":{"term":"..."},"first":12}'`, pick a no-vocals track no earlier video used (see the plan file), `DownloadRecording` with `{"id":"<id>","options":{"fileType":"MP3","stemType":"FULL"}}` and `curl` the URL in the same call.
11. **Beacon** (MCP tools `mcp__beacon__*`): `project_open ~/fc/videos/jobs-hunt/jobs-hunt-v6.beproj`; `timeline_clips` from the last video's end to confirm it is empty; `T0` = last end + about 15 s.
    `python3 example/beacon/place-data.py files <folder> hook setup ask <s3> <s4> verdict` → `media_import` those files `at: 1000` → write a config JSON (assets and clips from the import, `T0`, `LEN`, `VO`, voice names, `hl` `{scene: [end, dur]}`, `marker`, `success`, `who`, `hookwho` `[tA, tB, tD, whip]`, `jingle`, `section`) → `place-data.py js <folder> <config>` → paste `gen/place-run.js` into one `script` call (30 s). It throws on SFX overlap; move a cue and rerun.
    The track and SFX asset ids at the top of `example/beacon/place.js` are `jobs-hunt-v6.beproj`'s; a new project needs new ones.
12. **Check and export:** `frames_sheet` over the range (24 frames), `export_start` 1080x1920 at 1.0x (`from`/`to` = T0/END), `ffprobe` + `volumedetect` (mean about -18 dB, peak about -1 dB), `open -R`.
13. **Log:** a row in `references/hooks.md` (hook, intro, credits, fixes), the video's status in the plan file, commit `hooks.md`.

## Gotchas

- zsh reads `$ay:s` in an ffmpeg string as a modifier: write positions literally or use `${ay}`.
- `xfade` needs both inputs at a constant rate: add `fps=30,settb=1/30` to each.
- Alexandria: Florida doctors are licensed by FL DOH, not DBPR (scrape the DOH `PractitionerProfilePrintFriendly` page); ACRIS deeds and OpenSanctions can be down or rate-limited (failed calls aren't charged); Fiscal.ai works by `ticker`+`exchange`, not `cusip`; Benzinga needs a paid plan.
- Real people (famous-person intros): Nano Banana Pro draws a named Pixar caricature fine, but Seedance 2.5 refuses the likeness (`nsfw`, refunded). Use `magi_2` instead: `--start-image <still> --duration 6 --aspect_ratio 9:16 --generate_audio false`, 15 credits, 1080p 25 fps; a job can sit in the queue for 30+ min, so if `--wait` times out run `higgsfield generate wait <job id>` instead of a new take. Keep it a caricature, no logos, no words put in their mouth.
- Fish key: `fish -l -c 'echo $FISH_AUDIO_API_KEY'` (the zsh copy is stale). Epidemic and Firecrawl keys are in the env.

## Finding new video ideas

`alexandria_library_search` with `ls /library/skills/firecrawl` lists every workflow skill (247 in Nov 2026, mostly B2B); for a shortlist run `grep -m1 '^description:' <skill>/SKILL.md` and `grep -oE 'alexandria:[a-z0-9.-]+'` for each candidate (free). Pick ones a consumer would care about, pitch a hook and a 3D intro idea per skill, and avoid skills already used (the plan file lists rounds 1 and 2 and the bench).
