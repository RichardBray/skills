#!/bin/bash
# bake-hook.sh <video-folder> <clip.mp4> <LEN> <tA> <tB> <tD> [speed=1] [darken=0]
# Bakes intro/hook-v1.mp4: clip scaled to cover 1080x1920 (speed <1 = faster, e.g. 0.9), held on its last
# frame if short, s0-a/b/d faded in at tA/tB/tD at their rects-s0.json positions, top optionally darkened
# (use when the sky behind the hook text is bright), and a 0.3 s hblur whip into s1-base ending at LEN.
set -e
cd "$1"; CLIP=$2; LEN=$3; TA=$4; TB=$5; TD=$6; SP=${7:-1}; DK=${8:-0}
read AX AY BX BY DX DY < <(python3 -c "import json;r={x[0]:x for x in json.load(open('rects-s0.json'))};print(r['a'][1],r['a'][2],r['b'][1],r['b'][2],r['d'][1],r['d'][2])")
WH=$(python3 -c "print(round($LEN-0.3,3))")
G=""; [ "$DK" = 1 ] && G=",format=yuv444p,geq=lum='lum(X,Y)*(0.3+0.7*min(1,max(0,(Y-200)/650)))':cb='128+(cb(X,Y)-128)*(0.3+0.7*min(1,max(0,(Y-200)/650)))':cr='128+(cr(X,Y)-128)*(0.3+0.7*min(1,max(0,(Y-200)/650)))'"
ffmpeg -loglevel error -y -i "$CLIP" -framerate 30 -loop 1 -i s0-a.png -framerate 30 -loop 1 -i s0-b.png -framerate 30 -loop 1 -i s0-d.png -framerate 30 -loop 1 -t 2 -i s1-base.png -filter_complex "
[0:v]setpts=${SP}*PTS,fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,tpad=stop_mode=clone:stop_duration=2,trim=0:${LEN},setpts=PTS-STARTPTS${G}[v];
[1:v]format=rgba,fade=in:st=${TA}:d=0.12:alpha=1[a];[2:v]format=rgba,fade=in:st=${TB}:d=0.12:alpha=1[b];[3:v]format=rgba,fade=in:st=${TD}:d=0.12:alpha=1[d];
[v][a]overlay=${AX}:${AY}:shortest=1[v1];[v1][b]overlay=${BX}:${BY}:shortest=1[v2];[v2][d]overlay=${DX}:${DY}:shortest=1,format=yuv420p,fps=30,settb=1/30[h];
[4:v]scale=1080:1920,setsar=1,format=yuv420p,fps=30,settb=1/30[s1];
[h][s1]xfade=transition=hblur:duration=0.3:offset=${WH},trim=0:${LEN},setpts=PTS-STARTPTS[out]" -map "[out]" -an -c:v libx264 -crf 16 -pix_fmt yuv420p -r 30 intro/hook-v1.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 intro/hook-v1.mp4
ffmpeg -loglevel error -y -i intro/hook-v1.mp4 -vf "fps=4,scale=170:-1,tile=11x2" -frames:v 1 intro/hook-sheet.png
