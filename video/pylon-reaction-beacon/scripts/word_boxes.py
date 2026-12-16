#!/usr/bin/env python3
"""Word extents on one text line of a 1080x1920 frame, plus the Beacon box (centre origin, y up)
for a span of words. Use it to place blur/label masks exactly.
usage: word_boxes.py frame.png y0 y1 [first_word_idx last_word_idx] [--gap 5] [--light 120]"""
import sys
from PIL import Image
argv = sys.argv[1:]; opt = {}; args = []
while argv:
    a = argv.pop(0)
    if a.startswith("--"): opt[a] = argv.pop(0)
    else: args.append(a)
gap = int(opt.get("--gap", 5)); light = int(opt.get("--light", 120))
im = Image.open(args[0]).convert("L"); W, H = im.size
y0, y1 = int(args[1]), int(args[2])
cols = [x for x in range(W) if any(im.getpixel((x, y)) > light for y in range(y0, y1))]
segs = []; s = p = cols[0]
for x in cols[1:]:
    if x - p > gap: segs.append((s, p)); s = x
    p = x
segs.append((s, p))
for i, sg in enumerate(segs): print(i, sg)
if len(args) >= 5:
    a, b = int(args[3]), int(args[4])
    x0, x1 = segs[a][0] - 3, segs[b][1] + 3
    print(f"beacon box: x={(x0+x1)/2 - W/2:.0f} y={H/2 - (y0+y1)/2:.0f} width={x1-x0} height={y1-y0+6}")
