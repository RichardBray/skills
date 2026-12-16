---
name: maya-voiceover
description: Generate Maya's voiceover for a Short in her approved Fish Audio voice (British woman, drama-3, calm direction), save it to the video's audio folder, and fix single lines by re-recording and splicing them in. Use when the user hands over a script for Maya, asks for "Maya's voice", a voiceover or VO in that voice, or asks to change, redo or remove a word or line in an existing Maya voiceover.
---

# Maya voiceover

Approved settings. Do not change them unless the user asks:

| Setting | Value |
|---|---|
| Tool | `mcp__fish-audio__text_to_speech` |
| `voice_id` | `b85455e9d73e492d95c554176a8913df` ("British woman accent") |
| `model` | `drama-3` |
| Direction (prefix, verbatim) | `[natural and relaxed, like casually telling a friend something useful; subtle, understated warmth, steady pace, no laughing]` |

## Generate the full voiceover

1. `text` = the direction prefix, a space, then the script verbatim. Keep the user's line breaks. Add nothing else: no extra tags, no `<emphasis>`, no `[pause]`, no laughs. Per-line emotion tags made it "too expressive". Plain `s2.1-pro` without the direction sounded "robotic".
2. Call the tool once. Never call it again for the same text to re-download: that charges again and the `audio_url` stays valid.
3. Save it next to the video project as `audio/voiceover_vN.mp3` (next free N) with `curl -sSL -o`, then `open -R` it.
4. Check it with `scripts/check.sh <file>`. It prints the duration and the opening words. The direction must not be spoken: the transcript should start with the script's first words. Expect about 1.5x the plain-model length (a 38 s script ran about 58 s).
5. Report the path, length and credits charged. Say you have not listened to it.

## Fix one word or line

Never cut a single word out of the audio. The user said it "sounds fake". Re-record the whole sentence instead:

1. Call the tool with the same `voice_id`, `model` and direction prefix, and only the corrected sentence, or the sentences that share its pause boundaries.
2. Run `scripts/splice_line.py <take.mp3> <line.mp3> "<first words of the sentence>" "<first words of the next sentence>" <out.mp3>`. The script:
   - finds the sentence's boundaries in the take with Whisper and silence detection
   - cuts at the middle of the pauses on either side, keeping the original pause lengths
   - matches the new line's loudness to the part it replaces
   - adds 20 ms fades
3. Check the output with `scripts/check.sh` and report. Tell the user to listen at the joins, and offer more takes of the line if the tone differs.

## Requirements

- `ffmpeg`, `ffprobe` and `whisper-cli` (Homebrew whisper-cpp).
- Whisper model at `~/.cache/whisper/ggml-base.en.bin`. If it is missing, download it from `https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en.bin`. Never pay for Fish `speech_to_text` (50 credits per second) to get timings.
