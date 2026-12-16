#!/bin/sh
# usage: render3d.sh <gfx3d-dir> <seconds> <out.mp4>
# Bundles src.js (needs <dir>/node_modules/three), renders every frame at 30 fps, encodes HEVC.
set -e
D=$(cd "$1" && pwd); SECS=$2; OUT=$3
FF=/Users/robray/beacon/packages/engine/third-party/out/bin/ffmpeg
[ -e "$D/node_modules/three" ] || { mkdir -p "$D/node_modules"; ln -sfn "${THREE_DIR:-/Users/robray/fc/alexandria-us-flythrough/node_modules/three}" "$D/node_modules/three"; }
(cd "$D" && bun build src.js --outfile bundle.js --format=iife --minify >/dev/null)
rm -rf "$D/frames"
bun "$(dirname "$0")/../../../video/short-edit-beacon/scripts/render-html.ts" "$D/index.html" "$D/frames" "$SECS" 30
"$FF" -v error -y -framerate 30 -i "$D/frames/f%04d.png" -c:v hevc_videotoolbox -q:v 80 -tag:v hvc1 -pix_fmt yuv420p "$OUT"
rm -rf "$D/frames"; echo "$OUT"
