#!/usr/bin/env bash
# Extract audio from a video file and transcribe it with Replicate's
# incredibly-fast-whisper. Writes transcript.txt (plain text) and
# transcript.chunks.json (text + start/end seconds per chunk, for finding
# a timestamp to grab a screenshot from) next to the input video unless an
# output dir is given.
#
# Usage: transcribe.sh <video-file> [output-dir]
#
# Requires: ffmpeg, python3, curl, REPLICATE_API_TOKEN in the environment.
set -euo pipefail

VIDEO="$1"
OUT_DIR="${2:-$(dirname "$VIDEO")}"

if [ -z "${REPLICATE_API_TOKEN:-}" ]; then
  echo "REPLICATE_API_TOKEN is not set" >&2
  exit 1
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

AUDIO="$TMP_DIR/audio.flac"
PAYLOAD="$TMP_DIR/payload.json"
RESULT="$TMP_DIR/result.json"

echo "Extracting audio..." >&2
ffmpeg -y -i "$VIDEO" -ar 16000 -ac 1 -c:a flac "$AUDIO" -loglevel error

echo "Building request payload..." >&2
python3 -c "
import base64, json, sys
with open('$AUDIO', 'rb') as f:
    b64 = base64.b64encode(f.read()).decode()
# vaibhavs10/incredibly-fast-whisper — fast, cheap, good enough for narration.
# Pin the version so results are reproducible; check replicate.com for updates.
payload = {
    'version': 'c6433aab18b7318bbae316495f1a097fc067deef7d59dc2f33e45077ae5956c7',
    'input': {'audio': f'data:audio/flac;base64,{b64}', 'timestamp': 'chunk'},
}
with open('$PAYLOAD', 'w') as out:
    json.dump(payload, out)
"

echo "Transcribing (this blocks until done via Prefer: wait)..." >&2
HTTP_CODE=$(curl -s -X POST https://api.replicate.com/v1/predictions \
  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Prefer: wait" \
  --data-binary "@$PAYLOAD" -o "$RESULT" -w "%{http_code}" --max-time 300)

if [ "$HTTP_CODE" != "200" ] && [ "$HTTP_CODE" != "201" ]; then
  echo "Replicate request failed with HTTP $HTTP_CODE:" >&2
  cat "$RESULT" >&2
  exit 1
fi

mkdir -p "$OUT_DIR"
python3 -c "
import json
d = json.load(open('$RESULT'))
if d.get('status') != 'succeeded':
    raise SystemExit(f\"Transcription did not succeed: {d.get('status')} {d.get('error')}\")
output = d['output']
open('$OUT_DIR/transcript.txt', 'w').write(output['text'].strip())

chunks = [
    {'text': c['text'].strip(), 'start': c['timestamp'][0], 'end': c['timestamp'][1]}
    for c in output.get('chunks', [])
]
with open('$OUT_DIR/transcript.chunks.json', 'w') as f:
    json.dump(chunks, f, indent=2)
"

echo "Wrote $OUT_DIR/transcript.txt and $OUT_DIR/transcript.chunks.json" >&2
