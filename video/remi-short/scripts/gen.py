#!/usr/bin/env python3
"""Higgsfield jobs for Remi Shorts: Nano Banana 2 stills and Happy Wan talking-head clips.

  gen.py still  OUT.png "prompt" [REF ...]            nano_banana_flash, 9:16, 2k (png out); refs as --image in order
  gen.py edit   OUT.png "prompt" SRC [REF ...]        same, with SRC as the first ref (edit an approved still)
  gen.py clip   OUT.mp4 START.png VOICE.mp3 "prompt"  happy_wan, 9:16, 720p, 15 s (or shorter for short voice)
  gen.py silent OUT.mp4 START.png SECONDS "prompt"    happy_wan SILENT reaction clip: --start-image (locked first frame), no audio
  gen.py finish RAW.mp4 OUT.mp4                       2-pass loudnorm -14 LUFS / TP -1.5 + limiter, video copied
  gen.py cost   <same args as still|edit|clip>        price only, creates nothing

Every create is priced first with `higgsfield generate cost` and stops if the price is above the guard:
REMI_MAX_STILL (default 2.5 credits) or REMI_MAX_CLIP (default 32; a 30s silent clip is 60, so set REMI_MAX_CLIP=60 for it). Needs the `higgsfield` CLI logged in.
Never prints URLs (signed CDN links) or tokens.
"""
import json, math, os, re, subprocess, sys, urllib.request

MAX_STILL = float(os.environ.get("REMI_MAX_STILL", 2.5))
MAX_CLIP = float(os.environ.get("REMI_MAX_CLIP", 32))


def hf(args, timeout=1800):
    p = subprocess.run(["higgsfield"] + args, capture_output=True, text=True, timeout=timeout)
    return p.returncode, (p.stdout + p.stderr).strip()


def nourl(s, n=400):
    return re.sub(r"https?://\S+", "<url>", s)[:n]


def sh(c):
    return subprocess.run(c, shell=True, capture_output=True, text=True)


def dur(f):
    return float(sh(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"').stdout.strip() or 0)


def still_args(prompt, refs):
    a = ["nano_banana_flash", "--prompt", prompt, "--aspect_ratio", "9:16", "--resolution", "2k"]
    for r in refs:
        a += ["--image", r]
    return a


def clip_args(start, voice, prompt):
    vd = dur(voice)
    seconds = 15 if vd > 13.5 else max(5, math.ceil(vd + 1))
    return ["happy_wan", "--prompt", prompt, "--image", start, "--audio", voice,
            "--aspect_ratio", "9:16", "--resolution", "720p", "--duration", str(seconds)]


def silent_args(start, seconds, prompt):
    # No audio reference, so start_image is allowed (it can't be combined with reference media). generate_audio off.
    return ["happy_wan", "--prompt", prompt, "--start-image", start, "--generate_audio", "false",
            "--aspect_ratio", "9:16", "--resolution", "720p", "--duration", str(int(seconds))]


def price(args):
    rc, o = hf(["generate", "cost"] + args, 300)
    m = re.search(r"([\d.]+)\s*credits", o)
    if rc != 0 or not m:
        sys.exit(f"cost check failed: {nourl(o)}")
    return float(m.group(1))


def result_url(o):
    m = re.search(r'"result_url":\s*"([^"]+)"', o)
    if m:
        return m.group(1)
    for j in re.findall(r'"id":\s*"([0-9a-f-]{36})"', o):
        _, o2 = hf(["--json", "generate", "get", j], 120)
        m = re.search(r'"result_url":\s*"([^"]+)"', o2)
        if m:
            return m.group(1)


def create(args, out, guard):
    c = price(args)
    print(f"cost {c} credits (guard {guard})", flush=True)
    if c > guard:
        sys.exit(f"STOP: {c} credits is above the guard {guard}. Nothing was created.")
    rc, o = hf(["--json", "generate", "create"] + args + ["--wait", "--wait-timeout", "25m", "--wait-interval", "10s"])
    ids = re.findall(r'"id":\s*"([0-9a-f-]{36})"', o)[:1]
    jt = re.findall(r'"job_type":\s*"([^"]+)"', o)[:1]
    url = result_url(o)
    if rc != 0 or not url:
        sys.exit(f"job failed {ids}: {nourl(o, 600)}")
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    open(out, "wb").write(urllib.request.urlopen(url, timeout=600).read())
    open(os.path.splitext(out)[0] + "_job.json", "w").write(o)
    return f"{out}: ok job={ids} job_type={jt} cost={c}"


def finish(raw, out):
    probe = f'ffmpeg -hide_banner -i "{raw}" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null -'
    r = sh(probe)
    j = json.loads(re.findall(r'\{[^{}]*"input_i"[^{}]*\}', r.stdout + r.stderr)[-1])
    ln = (f'loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j["input_i"]}:measured_TP={j["input_tp"]}:'
          f'measured_LRA={j["input_lra"]}:measured_thresh={j["input_thresh"]}:offset={j["target_offset"]}:linear=true')
    r = sh(f'ffmpeg -y -v error -i "{raw}" -map 0:v -map 0:a -c:v copy -af "{ln},alimiter=limit=0.84" -ar 48000 -c:a aac -b:a 192k "{out}"')
    if r.returncode:
        sys.exit(r.stderr[-400:])
    return f"{out}: ok {dur(out):.2f}s, measured in {j['input_i']} LUFS -> -14"


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    kind, *a = sys.argv[1:]
    only_price = kind == "cost"
    if only_price:
        if not a:
            sys.exit(__doc__)
        kind, *a = a
    if kind == "still":
        args, out, guard = still_args(a[1], a[2:]), a[0], MAX_STILL
    elif kind == "edit":
        args, out, guard = still_args(a[1], a[2:]), a[0], MAX_STILL
    elif kind == "clip":
        args, out, guard = clip_args(a[1], a[2], a[3]), a[0], MAX_CLIP
    elif kind == "silent":
        args, out, guard = silent_args(a[1], a[2], a[3]), a[0], MAX_CLIP
    elif kind == "finish" and not only_price:
        print(finish(a[0], a[1]))
        return
    else:
        sys.exit(__doc__)
    if only_price:
        print(f"{kind}: {price(args)} credits (guard {guard})")
    else:
        print(create(args, out, guard))


if __name__ == "__main__":
    main()
