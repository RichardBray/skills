#!/bin/zsh
# Duration and opening words of a voice file (local Whisper, free).
set -e
f="$1"
model="$HOME/.cache/whisper/ggml-base.en.bin"
tmp=$(mktemp -d)
ffprobe -v error -show_entries format=duration -of csv=p=0 "$f" | xargs printf "duration: %.1fs\n"
ffmpeg -v error -y -i "$f" -ar 16000 -ac 1 "$tmp/a.wav"
whisper-cli -m "$model" -f "$tmp/a.wav" -np 2>/dev/null | sed 's/^\[[^]]*\] *//' | head -${2:-3}
rm -rf "$tmp"
