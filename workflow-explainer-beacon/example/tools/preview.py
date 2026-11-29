# uv run --with pillow python preview.py <video-folder>: composites every scene (without hl layers) into preview/sheet.png
import json, sys, os
from PIL import Image
os.chdir(sys.argv[1]); os.makedirs('preview', exist_ok=True)
n = len(json.load(open('scenes.json'))); ims = []
for i in range(n):
    b = Image.open(f's{i}-base.png').convert('RGBA')
    for id, x, y, w, h in json.load(open(f'rects-s{i}.json')):
        if id != 'hl': b.alpha_composite(Image.open(f's{i}-{id}.png').convert('RGBA'), (x, y))
    b.save(f'preview/full-s{i}.png'); ims.append(b.resize((360, 640)))
sh = Image.new('RGB', (360 * n, 640)); [sh.paste(im, (k * 360, 0)) for k, im in enumerate(ims)]; sh.save('preview/sheet.png')
