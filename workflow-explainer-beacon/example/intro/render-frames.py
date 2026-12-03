import sys, pathlib
from playwright.sync_api import sync_playwright
# render-frames.py <paper.html> <seconds> [fps=30]: calls window.seek(t) per frame, writes frames/fNNNN.png
page_path, secs = pathlib.Path(sys.argv[1]).resolve(), float(sys.argv[2])
fps = int(sys.argv[3]) if len(sys.argv) > 3 else 30
out = page_path.parent / 'frames'; out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=str(sorted(pathlib.Path.home().glob('Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell'))[-1]))
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto(page_path.as_uri()); pg.evaluate('document.fonts.ready')
    for i in range(round(secs * fps)):
        pg.evaluate(f'window.seek({i / fps})')
        pg.screenshot(path=str(out / f'f{i:04d}.png'))
    b.close()
print(out, round(secs * fps))
