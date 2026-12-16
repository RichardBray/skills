# /// script
# dependencies = ["numpy", "scipy", "pillow"]
# ///
"""Paint out white floor shapes MAGI draws under a fallen Pylon (white regions touching the
floor line from above). Works on a folder of PNG frames in place.
usage: ffmpeg -i clip.mp4 dir/%04d.png; uv run fix_white_wedge.py dir [hex=FFD23F]; ffmpeg -framerate 25 -i dir/%04d.png -c:v libx264 -crf 12 -pix_fmt yuv420p out.mp4"""
import sys, glob, numpy as np
from PIL import Image
from scipy import ndimage
hexc = sys.argv[2] if len(sys.argv) > 2 else "FFD23F"
FILL = np.array([int(hexc[i:i+2], 16) for i in (0, 2, 4)])
fixed = 0
for p in sorted(glob.glob(sys.argv[1] + "/*.png")):
    a = np.array(Image.open(p).convert("RGB")).astype(int)
    H, W, _ = a.shape
    dark = a.max(axis=2) < 70
    rows = [y for y in range(int(H * 0.7), H) if dark[y].sum() > W * 0.35]
    if not rows:
        continue
    floor = rows[0]
    lab, _ = ndimage.label(a.min(axis=2) > 185)
    for k in set(np.unique(lab[max(floor - 6, 0):floor, :])) - {0}:
        m = lab == k
        if np.where(m)[0].min() < floor - H * 0.25:  # tall white regions are the cone's stripes
            continue
        a[ndimage.binary_dilation(m, iterations=3) & ~dark] = FILL
        fixed += 1
    Image.fromarray(a.astype(np.uint8)).save(p)
print("patched regions:", fixed)
