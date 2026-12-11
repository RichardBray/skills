#!/usr/bin/env python3
"""Find frames where agent-browser recorded the page at a smaller scale (right third blank).
usage: squish_check.py rec.webm [rec2.webm ...]"""
import sys, glob, subprocess, tempfile
from PIL import Image, ImageStat
for f in sys.argv[1:]:
    d = tempfile.mkdtemp()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-vf", "fps=5", f"{d}/%04d.png"], check=True)
    fs = sorted(glob.glob(d + "/*.png"))
    bad = []
    for i, p in enumerate(fs):
        im = Image.open(p).convert("L"); w, h = im.size
        if ImageStat.Stat(im.crop((int(w * 2 / 3), 0, w, h))).stddev[0] < 3:
            bad.append(i / 5)
    print(f, f"{len(fs)/5:.1f}s", "squished:", f"{bad[0]}-{bad[-1]}s ({len(bad)} frames)" if bad else "none")
