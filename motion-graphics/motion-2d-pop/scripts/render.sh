#!/bin/sh
# usage: render.sh <page.html> <scene-hash> <seconds> <out.mp4>
#   e.g. render.sh media/bg/index.html stat-full-night 3.2 media/bg-stat.mp4
# Renders window.__frame(t) at 30 fps, 1080x1920, encodes HEVC for Beacon. Seconds: the beat's length on the timeline.
set -e
P=$(cd "$(dirname "$1")" && pwd)/$(basename "$1"); H=$2; SECS=$3; OUT=$4
FF=${FF:-/Users/robray/beacon/packages/engine/third-party/out/bin/ffmpeg}
FR=$(mktemp -d)
bun "$(dirname "$0")/../../../video/short-edit-beacon/scripts/render-html.ts" "$P#$H" "$FR" "$SECS" 30
"$FF" -v error -y -framerate 30 -i "$FR/f%04d.png" -c:v hevc_videotoolbox -q:v 80 -tag:v hvc1 -pix_fmt yuv420p "$OUT"
rm -rf "$FR"; echo "$OUT"
