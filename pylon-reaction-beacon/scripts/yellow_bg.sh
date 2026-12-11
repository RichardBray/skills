#!/bin/bash
# Swap a MAGI-2 green-screen Pylon clip's background for flat yellow (Beacon ignores video alpha).
# usage: yellow_bg.sh in.mp4 out.mp4 [hex=FFD23F]
set -euo pipefail
IN=$1; OUT=$2; HEX=${3:-FFD23F}
SZ=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=s=x:p=0 "$IN")
FPS=$(ffprobe -v error -select_streams v -show_entries stream=r_frame_rate -of csv=p=0 "$IN")
# MAGI's green drifts between 0x00B140 and 0x02B436; sample a corner if a key leaves a halo.
ffmpeg -loglevel error -y -i "$IN" -f lavfi -i "color=c=0x$HEX:s=$SZ:r=$FPS" \
  -filter_complex "[0:v]colorkey=0x02B436:0.28:0.08,despill=type=green[k];[1:v][k]overlay=shortest=1,format=yuv420p" \
  -c:v libx264 -crf 12 -preset fast "$OUT"
echo "$OUT"
