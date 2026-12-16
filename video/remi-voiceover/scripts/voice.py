#!/usr/bin/env python3
"""Remi voiceover takes on Higgsfield ElevenLabs v4, Whisper-checked and fitted to the clip.

  voice.py SCRIPT.txt TTS_DIR [VOICE_NAME ...]     default voice: Hallie

Writes TTS_DIR/<Name>.mp3 (+ .json) per take and TTS_DIR/../voice.mp3 for the pick.
Env: REMI_TARGET (seconds, default 13.8), REMI_MAX_TTS (credits per take guard, default 2).
Never prints URLs or tokens.
"""
import json, os, re, subprocess, sys, urllib.request

TARGET = float(os.environ.get("REMI_TARGET", 13.8))
MAX_TTS = float(os.environ.get("REMI_MAX_TTS", 2))
CAP = 1.15
KNOWN = {"Hallie": "10274bf1-fb93-554f-b59f-d620a920fd36"}


def hf(args, t=900):
    p = subprocess.run(["higgsfield"] + args, capture_output=True, text=True, timeout=t)
    return p.returncode, (p.stdout + p.stderr).strip()


def sh(c):
    return subprocess.run(c, shell=True, capture_output=True, text=True)


def nourl(s, n=400):
    return re.sub(r"https?://\S+", "<url>", s)[:n]


def dur(f):
    return float(sh(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"').stdout.strip() or 0)


def words(s):
    return re.findall(r"[a-z']+", s.lower().replace("fire crawl", "firecrawl"))


def whisper(f):
    sh(f'ffmpeg -y -v error -i "{f}" -ar 16000 -ac 1 /tmp/remi_w16.wav')
    r = sh("whisper-cli -m ~/.cache/whisper/ggml-base.en.bin -f /tmp/remi_w16.wav -nt -np 2>/dev/null")
    return " ".join(r.stdout.split())


def voice_ids(names):
    ids = {n: KNOWN[n] for n in names if n in KNOWN}
    if len(ids) < len(names):
        _, vl = hf(["--json", "voices", "list", "--size", "100"])
        items = json.loads(vl)
        items = items if isinstance(items, list) else next(v for v in items.values() if isinstance(v, list))
        for v in items:
            if v["name"] in names:
                ids.setdefault(v["name"], v["id"])
    missing = [n for n in names if n not in ids]
    if missing:
        sys.exit(f"voices not found: {missing}")
    return ids


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    script = open(sys.argv[1]).read().strip()
    tts = sys.argv[2]
    names = sys.argv[3:] or ["Hallie"]
    os.makedirs(tts, exist_ok=True)
    takes = []
    for name, vid in voice_ids(names).items():
        args = ["elevenlabs_v4", "--dialogue", json.dumps([{"text": script, "voice_id": vid, "voice_type": "preset"}])]
        rc, o = hf(["generate", "cost"] + args, 300)
        m = re.search(r"([\d.]+)\s*credits", o)
        if rc != 0 or not m or float(m.group(1)) > MAX_TTS:
            sys.exit(f"STOP: TTS cost check for {name}: {nourl(o, 200)}")
        rc, o = hf(["--json", "generate", "create"] + args + ["--wait", "--wait-timeout", "10m"])
        url = re.search(r'"result_url":\s*"([^"]+)"', o)
        if rc != 0 or not url:
            sys.exit(f"TTS failed for {name}: {nourl(o)}")
        url = url.group(1)
        ext = url.split("?")[0].rsplit(".", 1)[-1]
        f = f"{tts}/{name}.{ext}"
        open(f, "wb").write(urllib.request.urlopen(url, timeout=300).read())
        open(f"{tts}/{name}.json", "w").write(o)
        t = whisper(f)
        w1, w2 = words(script), words(t)
        ok = sum(1 for a, b in zip(w1, w2) if a == b)
        takes.append(dict(name=name, file=f, dur=dur(f), exact=w1 == w2))
        print(f"TAKE {name} {dur(f):.2f}s match {ok}/{len(w1)} cost {m.group(1)} | {t}", flush=True)
    good = [t for t in takes if t["exact"]] or takes
    best = min(good, key=lambda t: abs(t["dur"] - TARGET))
    tempo = min(max(best["dur"] / TARGET, 1.0), CAP)
    out = os.path.join(os.path.dirname(os.path.abspath(tts)), "voice.mp3")
    sh(f'ffmpeg -y -v error -i "{best["file"]}" -af "atempo={tempo:.3f},loudnorm=I=-16:TP=-1.5:LRA=11" -ar 44100 -b:a 192k "{out}"')
    print(f"PICK {best['name']} tempo {tempo:.3f} -> {out} {dur(out):.2f}s | {whisper(out)}")


if __name__ == "__main__":
    main()
