#!/bin/bash
# fish-lines.sh <video-folder>: records every line in <folder>/voices/lines.tsv (name<TAB>text) in the
# Explainer voice, trims tail silence, writes t_<name>.mp3/.wav and prints length + whisper word times.
set -e
cd "$1/voices"
K=$(fish -l -c 'echo $FISH_AUDIO_API_KEY')
while IFS=$'\t' read n txt; do
  jq -n --arg t "$txt" '{text:$t,reference_id:"3e8a237e7b5d4eaab50bd9e05053d70e",format:"mp3"}' > req-$n.json
  curl -s -o raw_$n.mp3 -w "$n %{http_code}\n" -X POST https://api.fish.audio/v1/tts -H "Authorization: Bearer $K" -H "model: drama-3" -H "Content-Type: application/json" --data @req-$n.json &
done < lines.tsv; wait
cut -f1 lines.tsv | while read n; do
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 raw_$n.mp3)
  S=$(ffmpeg -hide_banner -i raw_$n.mp3 -af silencedetect=n=-40dB:d=0.15 -f null - 2>&1 | awk '/silence_start/{s=$NF} END{print s}')
  L=$(python3 -c "d=$D; s=float('$S' or d); print(round(min(d, s+0.08) if s>d-1.2 else d,3))")
  ffmpeg -loglevel error -y -i raw_$n.mp3 -t $L -af "afade=t=out:st=$(python3 -c "print($L-0.06)"):d=0.06" t_$n.wav
  ffmpeg -loglevel error -y -i t_$n.wav -b:a 192k t_$n.mp3
  ffmpeg -loglevel error -y -i t_$n.wav -ar 16000 -ac 1 w_$n.wav
  echo "== $n $L"; whisper-cli -m ~/.cache/whisper/ggml-base.en.bin -ml 1 -sow -np w_$n.wav 2>/dev/null | grep -E "^\[" | awk '{print substr($1,8,5) $4}' | tr '\n' ' '; echo
done
