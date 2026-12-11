// Body for the Beacon `script` tool (seconds: 30). Fill ASSETS from media_import results and
// edit the BEATS section; everything else is the video-02 recipe. One undo step.
// Coordinates: Beacon transform x/y are canvas pixels from the centre, y up. Image px -> Beacon:
// x = px - 540, y = 960 - py (word_boxes.py prints these).

const A = {
  // screen recordings (H.264 mp4, not webm) and the original reel
  insta: "asset-…", q1: "asset-…",
  // full-screen MAGI clips on yellow (mascot/pylon/anim/yellow)
  shocked: "asset-…", broken: "asset-…",
  // keyed stills (mascot/pylon/keyed)
  deadpan: "asset-…", skeptical: "asset-…", laptop: "asset-…", thinking: "asset-…",
  impressed: "asset-…", clipboard: "asset-…",
  // original creator's audio (insta_audio.sh)
  origAudio: "asset-…",
};
const VO = [ /* [assetId, start, duration] per Fish beat */ ];

const T = (x, y, s, o) => ({ x, y, scaleX: s, scaleY: s, rotation: 0, rotationX: 0, rotationY: 0, opacity: o ?? 1 });
const col = (h, a) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255, a ?? 1];
const add = (track, type, asset, start, dur, ms, props, speed) => {
  const a = { type, start, duration: dur, props: props || {} };
  if (track) a.track = track; if (asset) a.assetId = asset; if (ms !== undefined) a.mediaStart = ms; if (speed) a.speed = speed;
  return beacon.run("clip_add", a);
};

beacon.run("project_settings_set", { background: "#171717", loudnessTarget: -14 });
const tBg = beacon.run("track_add", { name: "Background" });
const tScreen = beacon.run("track_add", { name: "Screen" });

const yellow = (s, d) => add(tBg, "callout", null, s, d, undefined, { callout: { shape: "rectangle", width: 1080, height: 1920, cornerRadius: 0, fill: col("#FFD23F") }, transform: T(0, 0, 1) });
// claude.ai portrait takes: crop the bottom bar (model chip / org badge)
const cropBot = { crop: { left: 0, right: 0, top: 0, bottom: 220 } };
const SCR = (asset, s, d, ms, extra, speed, type) => add(tScreen, type || "video", asset, s, d, ms, Object.assign({ transform: T(0, 0, 1) }, extra || {}), speed);
// MAGI 1440x1440 clip full-screen on its yellow card
const fullClip = (asset, s, d, ms) => { yellow(s, d); return add(tScreen, "video", asset, s, d, ms, { transform: T(0, -60, 0.75) }); };

// Overlapping masks must not share a track: leave `track` out and Beacon stacks them.
const blur = (s, d, x, y, w, h) => add(null, "region", null, s, d, undefined, { region: { kind: "blur", width: w, height: h, cornerRadius: 8, intensity: 1, invert: false, color: [0, 0, 0, 0] }, transform: T(x, y, 1) });
// A fictional label is two clips: an opaque rectangle (rectangles don't draw text) and a text
// callout above it (text callouts have no fill). Match the page's font: Georgia for Claude answers.
const label = (s, d, x, y, w, h, text, size, color, weight) => {
  add(null, "callout", null, s, d, undefined, { callout: { shape: "rectangle", width: w, height: h, cornerRadius: 6, fill: col("#171717") }, transform: T(x, y, 1) });
  add(null, "callout", null, s, d, undefined, { callout: { shape: "text", width: w, height: h, cornerRadius: 0, text: { text, font: "Georgia", weight: weight || 400, italic: false, size, color: col(color), tracking: 0, lineSpacing: 1, align: "left", valign: "center" } }, transform: T(x, y, 1) });
};
const circ = (s, d, x, y, w, h) => add(null, "callout", null, s, d, undefined, { callout: { shape: "sketch", width: w, height: h, cornerRadius: 0, fill: [0, 0, 0, 0], stroke: { color: col("#FF2D2D"), width: 7 }, sketch: { paths: ["M 40 18 C 95 2, 185 6, 194 46 C 200 86, 70 99, 18 74 C -4 56, 12 22, 80 10"], viewBox: [200, 100], drawTime: 0.35 } }, transform: T(x, y, 1) });

// ---- BEATS (video-02 opening as the example) ----
// Original reel, cropped to its player from a 2560x2000 logged-out page recording.
SCR(A.insta, 0, 6.1, 0, { transform: T(538, -332, 1.602), crop: { left: 607, right: 1279, top: 194, bottom: 608 } });
add(null, "audio", A.origAudio, 0, 2.9, 0);
// … screen beats with SCR(), sped-up waits with speed {num:4,den:1}, freezes with type "still" …
// … privacy: blur() over every name/email/handle/source link, label() where a fictional value reads better …

const tP = beacon.run("track_add", { name: "Pylon" });
// Corner peek: bottom-right, cut off by the frame edge, pops up from below.
const corner = (asset, s, d) => { const id = add(tP, "image", asset, s, d, undefined, { transform: T(300, -1400, 0.75) }); beacon.run("animation_add", { clip: id, end: s + 0.25, duration: 0.25, easing: "backOut", to: { "transform.y": -760 } }); return id; };
// Full-screen still on yellow with a slow 12% push-in.
const full = (asset, s, d, sc) => { yellow(s, d); const id = add(tP, "image", asset, s, d, undefined, { transform: T(0, -120, sc) }); beacon.run("animation_add", { clip: id, end: s + d, duration: d, easing: "linear", to: { "transform.scaleX": sc * 1.12, "transform.scaleY": sc * 1.12 } }); return id; };
corner(A.skeptical, 1.4, 4.8);

const tS = beacon.run("track_add", { name: "Score" });
const score = (s, d, text) => {
  const id = add(tS, "callout", null, s, d, undefined, { callout: { shape: "text", width: 600, height: 300, cornerRadius: 0, text: { text, font: "Helvetica Neue", weight: 900, italic: false, size: 230, color: col("#FA5D19"), tracking: 0, lineSpacing: 1, align: "center", valign: "center", outline: { color: col("#000000"), width: 12 } } }, transform: T(0, -260, 0.4) });
  beacon.run("animation_add", { clip: id, end: s + 0.25, duration: 0.25, easing: "backOut", to: { "transform.scaleX": 1, "transform.scaleY": 1 } });
};

const tV = beacon.run("track_add", { name: "VO" });
for (const [a, s, d] of VO) add(tV, "audio", a, s, d, 0);
return "built";
