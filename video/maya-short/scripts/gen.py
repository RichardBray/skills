#!/usr/bin/env python3
"""Replicate jobs for Maya Shorts: Nano Banana 2 stills and Seedance 2.5 clips.

  gen.py still OUT.jpg "prompt" [REF ...]             9:16, 2K, refs passed as image_input in order
  gen.py edit  OUT.jpg "prompt" SRC [REF ...]         edit SRC (still forced to 9:16)
  gen.py clip  OUT.mp4 START.jpg SECONDS "prompt"     Seedance 2.5 image-to-video, 720p, no audio
  gen.py batch JOBS.json                              list of {"kind": still|edit|clip, ...same fields}, 2 at a time

Needs REPLICATE_API_TOKEN. Retries 429s with back-off; never retries other errors.
"""
import base64, json, os, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

TOKEN = os.environ["REPLICATE_API_TOKEN"]
# Replicate's CDN rejects urllib's default user agent (Cloudflare 1010).
HEAD = {"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json", "User-Agent": "maya-short/1.0", "Prefer": "wait=60"}


def req(url, body=None):
    for i in range(8):
        try:
            r = urllib.request.Request(url, json.dumps(body).encode() if body else None, HEAD)
            return json.load(urllib.request.urlopen(r, timeout=300))
        except urllib.error.HTTPError as e:
            if e.code == 402:
                sys.exit("Replicate: 402 Payment Required - top up at replicate.com/account/billing")
            if e.code != 429 or i == 7:
                raise
            time.sleep(15 * (i + 1))


def uri(path):
    mime = "image/png" if path.endswith(".png") else "image/jpeg"
    return f"data:{mime};base64," + base64.b64encode(open(path, "rb").read()).decode()


def run(model, inp, out):
    p = req(f"https://api.replicate.com/v1/models/{model}/predictions", {"input": inp})
    while p["status"] not in ("succeeded", "failed", "canceled"):
        time.sleep(5)
        p = req(p["urls"]["get"])
    if p["status"] != "succeeded":
        return f"{out}: {p['status']} {p.get('error')}"
    o = p["output"][0] if isinstance(p["output"], list) else p["output"]
    data = urllib.request.urlopen(urllib.request.Request(o, headers={"User-Agent": HEAD["User-Agent"]}), timeout=300).read()
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    open(out, "wb").write(data)
    return f"{out}: ok"


def still(out, prompt, refs=()):
    # Always 9:16: "match_input_image" returned 2:3 once and letterboxed the clip made from it.
    return run("google/nano-banana-2", {"prompt": prompt, "image_input": [uri(r) for r in refs],
                                        "aspect_ratio": "9:16", "resolution": "2K", "output_format": "jpg"}, out)


def clip(out, start, seconds, prompt):
    # First frame only: Seedance refuses the character sheet as reference ("may contain real person").
    return run("bytedance/seedance-2.5", {"image": uri(start), "prompt": prompt, "duration": int(seconds),
                                          "resolution": "720p", "aspect_ratio": "adaptive", "generate_audio": False}, out)


def job(j):
    if j["kind"] == "clip":
        return clip(j["out"], j["start"], j["seconds"], j["prompt"])
    refs = ([j["src"]] if j["kind"] == "edit" else []) + j.get("refs", [])
    return still(j["out"], j["prompt"], refs)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    kind, *a = sys.argv[1:]
    if kind == "still":
        print(still(a[0], a[1], a[2:]))
    elif kind == "edit":
        print(still(a[0], a[1], a[2:]))
    elif kind == "clip":
        print(clip(a[0], a[1], a[2], a[3]))
    elif kind == "batch":
        jobs = json.load(open(a[0]))
        with ThreadPoolExecutor(2) as ex:
            for r in ex.map(job, jobs):
                print(r, flush=True)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
