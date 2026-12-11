#!/bin/bash
# Capture the first N seconds of a public reel's playback audio from a logged-out agent-browser
# page (no cookies, no sign-in). Video comes from `agent-browser record` separately.
# usage: insta_audio.sh <reel url> <out.wav> [seconds=9]
set -euo pipefail
URL=$1; OUT=$2; SEC=${3:-9}; S=pylon-insta-audio
agent-browser --session $S set viewport 1280 1000 1 >/dev/null 2>&1
agent-browser --session $S open "$URL" >/dev/null 2>&1
agent-browser --session $S wait 5000 >/dev/null
agent-browser --session $S find text "Decline optional cookies" click >/dev/null 2>&1 || true
agent-browser --session $S wait 800 >/dev/null
agent-browser --session $S find role button click --name Close >/dev/null 2>&1 || true
agent-browser --session $S eval "(async()=>{const v=document.querySelector('video');v.pause();v.currentTime=0;v.muted=false;const tr=v.captureStream().getAudioTracks();const ch=[];const r=new MediaRecorder(new MediaStream(tr),{mimeType:'audio/webm'});r.ondataavailable=e=>ch.push(e.data);r.start();await v.play();await new Promise(x=>setTimeout(x,${SEC}000));r.stop();v.pause();await new Promise(x=>setTimeout(x,500));const b=new Uint8Array(await new Blob(ch).arrayBuffer());let s='';for(const c of b)s+=String.fromCharCode(c);window.__b64=btoa(s);return b.length})()" >/dev/null
TMP=$(mktemp -d)/a.webm
agent-browser --session $S eval 'window.__b64' | python3 -c "import sys,json,base64;s=sys.stdin.read().strip();s=json.loads(s) if s.startswith('\"') else s;open('$TMP','wb').write(base64.b64decode(s))"
agent-browser --session $S close >/dev/null 2>&1 || true
ffmpeg -loglevel error -y -i "$TMP" -ar 48000 "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
