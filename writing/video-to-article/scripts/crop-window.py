#!/usr/bin/env python3
"""Crop a video frame to the screen recording, dropping the coloured backdrop around it.

Many screen-recording edits sit the recording in a window on a solid or near-solid
background, often with a webcam panel beside it. This finds the recording's box in
each frame (its position moves between shots, so a fixed crop does not work) and
writes it as .webp. The backdrop colour is sampled from the frame's top-left corner
unless --bg is given. A frame with no backdrop around it, such as a zoomed-in
close-up, is written uncropped.

Usage: crop-window.py <frame.png|jpg> <out.webp> [--bg R,G,B] [--tolerance N] [--print]
       --print only prints the ffmpeg crop filter instead of writing the file.

Requires: python3 with Pillow, ffmpeg.
"""
import argparse
import subprocess

from PIL import Image


def longest_run(flags):
    best, start = (0, 0), None
    for i, f in enumerate(flags + [False]):
        if f and start is None:
            start = i
        elif not f and start is not None:
            if i - start > best[1] - best[0]:
                best = (start, i)
            start = None
    return best


def window_box(path, bg=None, tolerance=60, inset=5):
    im = Image.open(path).convert('RGB')
    w, h = im.size
    px = im.load()
    bg = bg or px[8, 8]

    def is_bg(p):
        return sum(abs(a - b) for a, b in zip(p, bg)) <= tolerance

    step = 4
    edge = [px[x, 8] for x in range(0, w, step)] + [px[8, y] for y in range(0, h, step)]
    if sum(map(is_bg, edge)) / len(edge) < 0.5:
        return None
    # The recording's columns are mostly non-backdrop; a webcam panel's are about half,
    # so 0.75 keeps the recording and leaves the webcam out.
    col_cov = [sum(not is_bg(px[x, y]) for y in range(0, h, step)) / len(range(0, h, step)) for x in range(w)]
    x0, x1 = longest_run([c > 0.75 for c in col_cov])
    xs = range(x0, x1, step)
    # Rows are measured inside the recording only, from the first to the last mostly
    # non-backdrop row, because backdrop-coloured UI inside the app would split a
    # longest-run search.
    row_cov = [sum(not is_bg(px[x, y]) for x in xs) / len(xs) for y in range(h)]
    rows = [y for y, r in enumerate(row_cov) if r > 0.6]
    y0, y1 = rows[0], rows[-1] + 1
    # The inset trims the window's rounded corners, where the backdrop shows through.
    return (x0 + inset, y0 + inset, x1 - x0 - 2 * inset, y1 - y0 - 2 * inset)


def main():
    ap = argparse.ArgumentParser(usage=__doc__)
    ap.add_argument('src')
    ap.add_argument('out')
    ap.add_argument('--bg', help='backdrop colour as R,G,B')
    ap.add_argument('--tolerance', type=int, default=60)
    ap.add_argument('--print', action='store_true')
    a = ap.parse_args()
    bg = tuple(int(v) for v in a.bg.split(',')) if a.bg else None
    box = window_box(a.src, bg, a.tolerance)
    vf = [] if box is None else ['-vf', 'crop=%d:%d:%d:%d' % (box[2], box[3], box[0], box[1])]
    if a.print:
        print(vf[1] if vf else 'no backdrop, no crop')
        return
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.src, *vf, '-c:v', 'libwebp', '-quality', '85', a.out], check=True)
    print(a.out, vf[1] if vf else '(no backdrop, written uncropped)')


if __name__ == '__main__':
    main()
