#!/bin/sh
# usage: render.sh <gfx-dir> <scene> <seconds> <half|full>
# Renders scenes.html#<scene> in <gfx-dir> to <gfx-dir>/../gfx-<scene>.mp4 (1080x1920, or the top 1080x960 for half).
# Run one at a time: parallel headless renders stall and can write the wrong scene.
set -e
G=$(cd "$1" && pwd); S=$2; SECS=$3; MODE=$4
SKILLS=$(cd "$(dirname "$0")/../.." && pwd)
FF=${FFMPEG:-/Users/robray/beacon/packages/engine/third-party/out/bin/ffmpeg}
[ -x "$FF" ] || FF=ffmpeg
rm -rf "$G/frames/$S"
bun "$SKILLS/short-edit-beacon/scripts/render-html.ts" "$G/scenes.html#$S" "$G/frames/$S" "$SECS" >/dev/null
if [ "$MODE" = half ]; then VF="-vf crop=1080:960:0:0"; else VF=""; fi
"$FF" -v error -y -framerate 30 -i "$G/frames/$S/f%04d.png" $VF -c:v hevc_videotoolbox -q:v 80 -tag:v hvc1 -pix_fmt yuv420p "$G/../gfx-$S.mp4"
echo "$G/../gfx-$S.mp4"
