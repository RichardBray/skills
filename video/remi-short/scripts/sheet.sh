#!/bin/zsh
# Contact sheet of a clip: 6 evenly spaced frames in one row, for checking face, skin, neck and mouth.
set -e
in="$1"; out="${2:-${1:r}_sheet.jpg}"
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
ffmpeg -v error -y -i "$in" -vf "fps=6/$d,scale=260:-1,tile=6x1" -frames:v 1 "$out"
echo "$out"
