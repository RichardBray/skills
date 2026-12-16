---
name: remi-voiceover
description: Generate Remi's voiceover for a Short in her approved American ElevenLabs v4 voice (Hallie) on the Higgsfield CLI, pick the best take, fit it to the clip length and save it to the video's folder. Use when the user hands over a script for Remi, asks for "Remi's voice", a voiceover or VO in that voice, or asks to redo or tweak a Remi voiceover.
---

# Remi voiceover

Approved settings (Dec 9 2026). Richard said "the voice can be tweaked a bit", so these may change. Don't change them unless the user asks:

| Setting | Value |
|---|---|
| Tool | `higgsfield generate create elevenlabs_v4` |
| Voice | **Hallie**, `voice_id` `10274bf1-fb93-554f-b59f-d620a920fd36`, `voice_type` `preset` (Higgsfield metadata: young, female) |
| Accent | American. Picked by name: the voice list has no accent tags. Richard hasn't confirmed the accent yet. |
| Backups tried | Sloane (`b57b22a0...`), Kayla (`5c615d8a...`). Look up full ids with `higgsfield --json voices list --size 100`. |
| Target length | about 13.8 s for a 15 s Happy Wan clip |
| Speed-up cap | 1.15x (`atempo`), never slow a take down |
| Loudness | -16 LUFS on the voice file (the final video goes to -14 in `remi-short`) |

The CLI only takes the text, voice and type packed into one `--dialogue` JSON setting. Separate `--text` or `--voice_id` flags fail:

```
higgsfield --json generate create elevenlabs_v4 \
  --dialogue '[{"text":"<script>","voice_id":"10274bf1-fb93-554f-b59f-d620a920fd36","voice_type":"preset"}]' \
  --wait --wait-timeout 10m
```

## Generate the voiceover

1. Put the script in `<slug>/script.txt`, verbatim. No tags, no SSML.
2. Run `scripts/voice.py <slug>/script.txt <slug>/tts [Hallie Sloane Kayla]`. Default is Hallie only. It:
   - makes one take per voice (about 1.15 credits each) and saves `tts/<Name>.mp3` plus the job JSON
   - checks each take with local Whisper word by word against the script
   - picks the exact take closest to 13.8 s
   - speeds it up to 13.8 s only if it's longer, capped at 1.15x, normalises to -16 LUFS
   - writes `<slug>/voice.mp3` and prints the length and Whisper transcript
3. Check it with `scripts/check.sh <file>` (duration and opening words).
4. Report the path, length and credits charged. Say you haven't listened to it, and that the accent still needs a listen.

Never call the tool again for the same text to re-download: read `result_url` with `higgsfield --json generate get <id>`.

## Fix one word or line

Re-record the whole sentence with the same voice and splice it, the same way as Maya: `~/skills/video/maya-voiceover/scripts/splice_line.py` works on any take (Whisper boundaries, loudness match, 20 ms fades). Don't cut single words out.

## Requirements

- `higgsfield` CLI logged in, `ffmpeg`, `ffprobe`, `whisper-cli` (Homebrew whisper-cpp).
- Whisper model at `~/.cache/whisper/ggml-base.en.bin`.
