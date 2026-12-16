# motion-3d-diorama gotchas

- **Headless WebGL works**: Playwright's chrome-headless-shell renders Three.js with bloom and depth of field at 1080x1920 in about 0.6 s a frame. No GPU flags needed.
- **file:// blocks ES module imports**: bundle with `bun build src.js --outfile bundle.js --format=iife` and load `bundle.js` with a plain `<script>`. bun needs `node_modules/three` beside `src.js`: `render3d.sh` symlinks the copy at `~/fc/alexandria-us-flythrough/node_modules/three` (0.186); set `THREE_DIR` if it moves.
- **three 0.186**: `PCFSoftShadowMap` is gone (warns and falls back); use `PCFShadowMap`.
- **The render page must be ready in 1.5 s**: `render-html.ts` waits 1.5 s after load. Keep heavy setup synchronous and load images (the flame SVG) at the top so they're in by then.
- **Gradient text on letter spans**: `background-clip:text` on the line disappears when its letters are separate inline-block spans; put the gradient on `.ln.a .l`.
- **Cone orientation**: `ConeGeometry`'s tip is +y. A beam from a hand along an arm that hangs down needs no rotation, just a position of minus (hand + half the height) in y; rotating it by -90° in x pointed it at the sky as a big gold triangle.
- **Too close by default**: the first camera pass filled the frame with pages and lost the figure and half the laptop. Start wider and higher than feels right; the halves crop makes everything bigger.
- **Things flying into an object** must cross the shot: route their curve's control point between the camera and the target, not off to the side, and keep them big until the last 20 %.
- **Transitions across tracks**: Beacon only sees a cut between clips on one track. A 3D clip on its own track ending where a Full page clip starts has no cut, so put the transition on the incoming clip with `clip` and hold the 3D clip's last frame under it.
- **Beacon may be playing at 2x** when the user watches: tell them to set 1x to judge motion.
