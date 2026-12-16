// Firecrawl Local intro, 0–7 s. Dark warm 3D diorama of "the web".
// window.__frame(t) renders timeline second t (deterministic).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';

const W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - x, 3);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eio4 = x => x < .5 ? 8 * x ** 4 : 1 - Math.pow(-2 * x + 2, 4) / 2;
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.getElementById('gl').appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0603);
scene.fog = new THREE.FogExp2(0x160b05, 0.038);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.28;
const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 200);

// ---------- materials ----------
const gold = new THREE.MeshStandardMaterial({ color: 0xc98a3c, metalness: .9, roughness: .3, emissive: 0x1c0b02 });
const darkWood = new THREE.MeshStandardMaterial({ color: 0x2a170b, roughness: .55, metalness: .25 });
const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a100a, roughness: .4, metalness: .7 });
const ORANGE = new THREE.Color(1, .36, .1), RED = new THREE.Color(1, .14, .1), GREEN = new THREE.Color(.35, 1, .45), DIM = new THREE.Color(.55, .3, .14);
const lineMats = [];
function neon(points, width = 4, closed = false) {
  const g = new LineGeometry(); const p = [];
  const pts = closed ? [...points, points[0]] : points;
  pts.forEach(v => p.push(v.x, v.y, v.z)); g.setPositions(p);
  const m = new LineMaterial({ color: 0xffffff, linewidth: width, transparent: true, depthWrite: false });
  m.toneMapped = false; m.resolution.set(W, H); lineMats.push(m);
  const l = new Line2(g, m); l.computeLineDistances(); return l;
}
const setGlow = (m, c, k) => m.color.setRGB(c.r * k, c.g * k, c.b * k);
function rrect(w, h, r, n = 6) {
  const pts = []; const cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI], [w / 2 - r, -h / 2 + r, 1.5 * Math.PI]];
  for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI / 2; pts.push(V(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0)); }
  return pts;
}

// ---------- lights ----------
scene.add(new THREE.AmbientLight(0x3a1e0c, .9));
const key = new THREE.SpotLight(0xffb36a, 120, 40, .75, .7, 1.4); key.position.set(-2, 9, 6); key.target.position.set(0, 1, 0);
key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key, key.target);
for (const x of [-6, -1, 4, 11]) {
  const p = new THREE.PointLight(0xffa04a, 9, 9, 1.6); p.position.set(x, 4.1, .4); scene.add(p);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(.09, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.2, 1) }));
  bulb.position.copy(p.position); scene.add(bulb);
  const cord = neon([V(x, 4.15, .4), V(x, 12, .4)], 1.2); setGlow(cord.material, DIM, .5); scene.add(cord);
}
const towerLight = new THREE.PointLight(0xff4a1a, 0, 20, 1.2); towerLight.position.set(0, 7, -12); scene.add(towerLight);

// ---------- floor ----------
const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: 0x120a05, roughness: .32, metalness: .5 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const grid = new THREE.GridHelper(120, 80, 0x3d2512, 0x24150a); grid.position.y = .002;
grid.material.transparent = true; grid.material.opacity = .45; scene.add(grid);

// ---------- counter (the web) ----------
const counter = new THREE.Mesh(new RoundedBoxGeometry(18, 1, 2.2, 4, .06), darkWood); counter.position.set(0, .5, 0);
counter.castShadow = counter.receiveShadow = true; scene.add(counter);
const counterEdge = neon(rrect(18, 2.2, .06).map(v => V(v.x, 1.005, v.y)), 3, true); scene.add(counterEdge);
const counterFront = neon([V(-9, .06, 1.1), V(9, .06, 1.1)], 2.5); scene.add(counterFront);

// website pages as textures
function pageTex(i) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 420; const x = c.getContext('2d');
  x.fillStyle = '#1d120a'; x.fillRect(0, 0, 320, 420);
  x.fillStyle = '#2c1b0e'; x.fillRect(0, 0, 320, 34);
  ['#ff6a4a', '#ffb04a', '#7fd86a'].forEach((col, k) => { x.fillStyle = col; x.beginPath(); x.arc(18 + k * 16, 17, 5, 0, 7); x.fill(); });
  x.fillStyle = '#3a2412'; x.fillRect(70, 10, 200, 14);
  const r = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const lay = i % 3;
  r(24, 58, 180 + (i * 37) % 80, 22, '#f0c890');
  if (lay === 0) { r(24, 100, 272, 120, '#4a2c14'); for (let k = 0; k < 6; k++) r(24, 240 + k * 24, 272 - (k * 41 + i * 13) % 110, 10, '#7a5230'); }
  if (lay === 1) { for (let k = 0; k < 4; k++) r(24 + (k % 2) * 140, 100 + Math.floor(k / 2) * 110, 128, 96, '#4a2c14'); for (let k = 0; k < 3; k++) r(24, 330 + k * 22, 250 - k * 50, 10, '#7a5230'); }
  if (lay === 2) { for (let k = 0; k < 11; k++) r(24, 100 + k * 26, 272 - (k * 53 + i * 7) % 140, 10, '#7a5230'); r(24, 100, 6, 280, '#ff7a3a'); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const SLABS = [];
const N = 9;
for (let i = 0; i < N; i++) {
  const g = new THREE.Group(); const x = -7 + i * 1.75;
  g.position.set(x, 1.95, 0); g.rotation.x = -.12;
  const back = new THREE.Mesh(new RoundedBoxGeometry(1.36, 1.76, .06, 3, .05), darkMetal); back.position.z = -.035; back.castShadow = true; g.add(back);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 1.68), new THREE.MeshBasicMaterial({ map: pageTex(i), transparent: true }));
  face.position.z = .002; g.add(face);
  const edge = neon(rrect(1.4, 1.8, .07).map(v => V(v.x, v.y, .01)), 3.5, true); g.add(edge);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .5, 8), darkMetal); stand.position.set(0, -1.05, -.05); g.add(stand);
  scene.add(g);
  SLABS.push({ g, face, edge, x, home: g.position.clone(), homeRot: g.rotation.x });
}

// ---------- mannequin (the AI scraper) ----------
function capsule(r, l) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 14), gold); m.castShadow = true; return m; }
const man = new THREE.Group();
const hips = new THREE.Group(); hips.position.y = .95; man.add(hips);
const legL = new THREE.Group(), legR = new THREE.Group();
[legL, legR].forEach((L, k) => { L.position.set(k ? .13 : -.13, 0, 0); const c = capsule(.1, .72); c.position.y = -.46; L.add(c); hips.add(L); });
const torso = capsule(.23, .5); torso.position.y = .52; hips.add(torso);
const head = new THREE.Mesh(new THREE.SphereGeometry(.2, 24, 18), gold); head.position.y = 1.18; head.castShadow = true; hips.add(head);
const armL = new THREE.Group(), armR = new THREE.Group();
[armL, armR].forEach((A, k) => { A.position.set(k ? .33 : -.33, .82, 0); const c = capsule(.075, .55); c.position.y = -.32; A.add(c); hips.add(A); });
const scanner = new THREE.Mesh(new RoundedBoxGeometry(.16, .1, .26, 2, .03), darkMetal); scanner.position.set(0, -.66, .1); armR.add(scanner);
const beam = new THREE.Mesh(new THREE.ConeGeometry(.5, 2.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, .55, .15), transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
beam.position.set(0, -1.76, 0); armR.add(beam);
man.position.set(-9, 1.0, -1.7); scene.add(man);
const shelf = new THREE.Mesh(new RoundedBoxGeometry(18, .12, .9, 2, .04), darkWood); shelf.position.set(0, .94, -1.7); scene.add(shelf); // walkway behind counter

// ---------- cloud tower ----------
const tower = new THREE.Group(); tower.position.set(0, 0, -15);
const slits = [];
for (let k = 0; k < 6; k++) {
  const b = new THREE.Mesh(new RoundedBoxGeometry(3.2, 1.15, 2.2, 3, .06), darkMetal); b.position.y = .6 + k * 1.22; tower.add(b);
  for (let s = 0; s < 3; s++) { const sl = new THREE.Mesh(new THREE.BoxGeometry(2.4, .05, .02), new THREE.MeshBasicMaterial({ color: 0xffffff })); sl.position.set(0, .6 + k * 1.22 + (s - 1) * .22, 1.111); tower.add(sl); slits.push(sl); }
}
const cloud = new THREE.Group(); cloud.position.y = 8.6;
[[0, 0, 0, 1.2], [-1.2, -.35, .1, .85], [1.25, -.3, 0, .9], [-.5, .55, -.2, .8], [.6, .5, .1, .75]].forEach(([x, y, z, r]) => {
  const s = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshStandardMaterial({ color: 0x3a2214, roughness: .35, metalness: .6, emissive: 0x220a04 }));
  s.position.set(x, y, z); cloud.add(s);
});
tower.add(cloud);
const cloudRing = neon(rrect(4.4, 2.4, 1.1, 10).map(v => V(v.x, v.y + 8.6, 1.3)), 4, true); tower.add(cloudRing);
scene.add(tower);
const TOP = V(0, 8.6, -14.2);

// beams slab -> cloud
const BEAMS = SLABS.map((s, i) => {
  const a = s.home.clone().add(V(0, .9, 0));
  const ctrl = V(lerp(a.x, TOP.x, .5), 7.5, lerp(a.z, TOP.z, .45));
  const curve = new THREE.QuadraticBezierCurve3(a, ctrl, TOP);
  const pts = curve.getPoints(40);
  const line = neon(pts, 2.5); line.visible = false; scene.add(line);
  const pk = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 1.2, .5) }));
  pk.visible = false; scene.add(pk);
  return { curve, pts, line, pk };
});

// ---------- laptop ----------
const desk = new THREE.Mesh(new RoundedBoxGeometry(3.4, .9, 2.6, 4, .06), darkWood); desk.position.set(11.6, .45, 1.2); desk.castShadow = desk.receiveShadow = true; scene.add(desk);
const deskEdge = neon(rrect(3.4, 2.6, .06).map(v => V(v.x + 11.6, .905, v.y + 1.2)), 3, true); scene.add(deskEdge);
const laptop = new THREE.Group(); laptop.position.set(11.5, .9, 1.25); laptop.rotation.y = -.18; scene.add(laptop);
const base = new THREE.Mesh(new RoundedBoxGeometry(1.7, .07, 1.15, 3, .03), gold); base.position.y = .035; base.castShadow = true; laptop.add(base);
const lidPivot = new THREE.Group(); lidPivot.position.set(0, .07, -.57); laptop.add(lidPivot);
const lid = new THREE.Mesh(new RoundedBoxGeometry(1.7, 1.1, .05, 3, .02), gold); lid.position.y = .55; lid.castShadow = true; lidPivot.add(lid);
const scrC = document.createElement('canvas'); scrC.width = 640; scrC.height = 400; const sx = scrC.getContext('2d');
const scrTex = new THREE.CanvasTexture(scrC); scrTex.colorSpace = THREE.SRGBColorSpace;
const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.56, .97), new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false }));
screen.position.set(0, .55, .027); lidPivot.add(screen);
const flameImg = new Image(); flameImg.src = 'logo-orange.svg';
function drawScreen(glow, n, total) {
  sx.fillStyle = '#120a05'; sx.fillRect(0, 0, 640, 400);
  sx.save(); sx.globalAlpha = .25 + .75 * glow; sx.shadowColor = '#ff6a1a'; sx.shadowBlur = 40 * glow;
  if (flameImg.complete) sx.drawImage(flameImg, 40, 70, 130, 185);
  sx.restore();
  sx.fillStyle = `rgba(255,236,210,${.4 + .6 * glow})`; sx.font = '600 40px S'; sx.fillText('firecrawl-local', 200, 120);
  sx.font = '400 26px S'; sx.fillStyle = '#c99a6a'; sx.fillText('crawling on this machine', 200, 160);
  for (let k = 0; k < total; k++) {
    const on = k < n; sx.fillStyle = on ? '#6fe08a' : '#3a2412';
    sx.fillRect(200 + (k % 9) * 44, 200 + Math.floor(k / 9) * 44, 34, 30);
  }
  sx.fillStyle = '#6fe08a'; sx.font = '600 30px S'; if (n) sx.fillText(`${n} pages ✓`, 200, 350);
  scrTex.needsUpdate = true;
}
const laptopLight = new THREE.PointLight(0xff7a2a, 0, 6, 1.5); laptopLight.position.set(11.5, 1.6, 2.2); scene.add(laptopLight);

// ---------- dust ----------
const dN = 600, dPos = new Float32Array(dN * 3), dSeed = [];
for (let i = 0; i < dN; i++) { dSeed.push([Math.random() * 34 - 10, Math.random() * 9, Math.random() * 22 - 16, Math.random()]); }
const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: new THREE.Color(2, 1.1, .5), size: .035, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false }));
scene.add(dust);

// ---------- post ----------
const composer = new EffectComposer(renderer);
composer.setPixelRatio(1); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 6, aperture: .0035, maxblur: .012 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 1.05, .55, .82);
composer.addPass(bloom);
const mblur = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, dir: { value: new THREE.Vector2(1, .3) }, amt: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 dir; uniform float amt; varying vec2 vUv;
    void main(){ vec4 c=vec4(0.); for(int i=0;i<16;i++){ float k=float(i)/15.-.5; c+=texture2D(tDiffuse, vUv+dir*amt*k); } gl_FragColor=c/16.; }`
});
composer.addPass(mblur);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, seed: { value: 0 }, halfK: { value: .5 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float seed; uniform float halfK; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))+seed)*43758.5453); }
    void main(){ vec4 c=texture2D(tDiffuse,vUv);
      vec2 cc = vec2(.5, mix(.5, .75, halfK*2.)); vec2 d=(vUv-cc)*vec2(1., 1.6);
      c.rgb *= 1. - .55*smoothstep(.25, .95, length(d));
      c.rgb += (h(vUv*vec2(1080.,1920.))-.5)*.07;
      c.rgb = pow(c.rgb, vec3(.98,1.0,1.06));
      gl_FragColor=c; }`
});
composer.addPass(grade);

// ---------- camera path ----------
const KEYS = [
  [0.0, V(-12.8, 4.9, 10.8), V(-5.4, 2.25, -1.1)],
  [2.4, V(-3.4, 4.6, 10.6), V(2.2, 2.25, -1.2)],
  [4.05, V(3.2, 7.8, 10.5), V(0, 3.6, -6.5)],
];
function camAt(t) {
  let p, q;
  if (t < 2.4) { const k = eio(seg(t, 0, 2.4)) * .85 + seg(t, 0, 2.4) * .15; p = KEYS[0][1].clone().lerp(KEYS[1][1], k); q = KEYS[0][2].clone().lerp(KEYS[1][2], k); }
  else if (t < 4.2) { const k = eio(seg(t, 2.4, 4.05)); p = KEYS[1][1].clone().lerp(KEYS[2][1], k); q = KEYS[1][2].clone().lerp(KEYS[2][2], k); }
  else {
    const A = KEYS[2][1].clone().add(V(.15, .05, -.1)), At = KEYS[2][2];
    const B = V(14.2, 3.0, 8.4), Bt = V(10.6, 1.5, .6);
    const C = V(13.4, 2.6, 7.0), Ct = V(10.9, 1.55, .7);
    if (t < 4.45) { const k = seg(t, 4.2, 4.45); p = KEYS[2][1].clone().lerp(A, k); q = At.clone(); }
    else if (t < 5.0) { const k = eio4(seg(t, 4.45, 5.0)); p = A.clone().lerp(B, k); p.y += Math.sin(k * Math.PI) * 1.5; q = At.clone().lerp(Bt, k); }
    else { const k = eo(seg(t, 5.0, 7.0)); p = B.clone().lerp(C, k); q = Bt.clone().lerp(Ct, k); }
  }
  return [p, q];
}

// ---------- overlay ----------
const $ = id => document.getElementById(id);
function letters(el) { const txt = el.textContent; el.textContent = ''; return [...txt].map(ch => { const s = document.createElement('span'); s.textContent = ch; s.className = 'l'; el.appendChild(s); return s; }); }
const TITLES = [...document.querySelectorAll('.title')].map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b, lines: [...el.querySelectorAll('.ln')].map(ln => ({ at: +ln.dataset.at, ls: letters(ln) })) }));
const CHIPS = [...document.querySelectorAll('.chip')].map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b, body: el.querySelector('.body'), sub: el.querySelector('.sub') }));
function overlay(t) {
  const hide = t >= 4.2 && t < 5.0;
  for (const T of TITLES) {
    const on = !hide && t >= T.a && t < T.b; T.el.style.display = on ? 'block' : 'none'; if (!on) continue;
    for (const L of T.lines) L.ls.forEach((s, i) => { const k = eo(seg(t, L.at + i * .03, L.at + i * .03 + .22)); s.style.opacity = k; s.style.filter = `blur(${(1 - k) * 14}px)`; s.style.transform = `translateY(${(1 - k) * 18}px)`; });
  }
  for (const C of CHIPS) {
    const on = !hide && t >= C.a && t < C.b; C.el.style.display = on ? 'flex' : 'none'; if (!on) continue;
    const p = eo(seg(t, C.a, C.a + .14)), w = eo(seg(t, C.a + .1, C.a + .42));
    C.el.style.transform = `translateX(-50%) scale(${.3 + .7 * p})`; C.el.style.opacity = p;
    C.el.style.width = `${lerp(92, +C.el.dataset.w, w)}px`; C.body.style.opacity = seg(t, C.a + .3, C.a + .5);
  }
  const tt = Math.min(t, 4.2);
  $('n1').textContent = Math.max(1, Math.round(lerp(1, 27, seg(tt, 1.6, 2.9))));
  $('n2').textContent = Math.round(lerp(0, 4860, eio(seg(tt, 3.2, 4.15)))).toLocaleString('en-US');
  document.querySelectorAll('.streak').forEach((s, i) => { s.style.transform = `translateX(${Math.sin(t * .6 + i * 2) * 120 + (i ? -80 : 60)}px) rotate(${i ? -9 : -14}deg)`; s.style.opacity = hide ? 0 : .55 + .25 * Math.sin(t * 1.3 + i); });
}

// ---------- frame ----------
window.__frame = function (t) {
  const tt = t < 4.2 ? t : (t < 5.0 ? 4.2 : t);   // the world freezes on "But"
  // mannequin walk + scan
  const mx = tt < 2.4 ? lerp(-7.6, .8, seg(tt, 0, 2.4)) : lerp(.8, 8.6, eio(seg(tt, 2.4, 3.5)));
  man.position.x = mx; man.visible = t < 5.0;
  const ph = tt * 9;
  legL.rotation.x = Math.sin(ph) * .5; legR.rotation.x = -Math.sin(ph) * .5;
  armL.rotation.x = -Math.sin(ph) * .4; armR.rotation.x = -1.25 + Math.sin(ph * 2) * .05;
  hips.position.y = .95 + Math.abs(Math.cos(ph)) * .04;
  beam.material.opacity = .1 + .03 * Math.sin(tt * 30);
  // slabs
  SLABS.forEach((s, i) => {
    const scanned = seg(mx, s.x - .3, s.x + .5);
    const red = eio(seg(tt, 3.0 + i * .05, 3.35 + i * .05));
    const fly = t < 5.0 ? 0 : eio(seg(t, 5.55 + i * .085, 6.35 + i * .085));
    const green = seg(t, 5.3 + i * .05, 5.6 + i * .05);
    const c = DIM.clone().lerp(ORANGE, scanned).lerp(RED, red).lerp(GREEN, green);
    setGlow(s.edge.material, c, lerp(.6, 3.2, Math.max(scanned, green)) * (1 + .25 * red));
    // fly into laptop screen
    const dst = V(11.5 + Math.sin(-.18) * 0, 1.6, 1.0);
    if (fly > 0) {
      const ctrl = V(9.2 - (i % 3) * .5, 3.3 + (i % 3) * .35, 3.6 + (i % 2) * .6);
      const curve = new THREE.QuadraticBezierCurve3(s.home, ctrl, dst);
      s.g.position.copy(curve.getPoint(fly));
      const sc = lerp(.85, .05, Math.pow(fly, 2.2)); s.g.scale.setScalar(sc);
      s.g.rotation.set(lerp(s.homeRot, 0, fly), lerp(0, -.3, fly), lerp(0, .6, fly) * Math.sin(i));
      s.g.visible = fly < .995;
    } else { s.g.position.copy(s.home); s.g.scale.setScalar(1); s.g.rotation.set(s.homeRot, 0, 0); s.g.visible = true; }
  });
  // beams to the cloud
  BEAMS.forEach((b, i) => {
    const d = eo(seg(tt, 2.55 + i * .07, 3.15 + i * .07));
    b.line.visible = d > 0 && t < 5.0;
    if (b.line.visible) {
      const n = Math.max(2, Math.round(d * 40) + 1); const p = [];
      b.pts.slice(0, n).forEach(v => p.push(v.x, v.y, v.z)); b.line.geometry.setPositions(p);
      const red = seg(tt, 3.0 + i * .05, 3.35 + i * .05);
      setGlow(b.line.material, ORANGE.clone().lerp(RED, red), 1.8);
    }
    b.pk.visible = d >= 1 && t < 5.0;
    if (b.pk.visible) b.pk.position.copy(b.curve.getPoint(((tt - 3.1) * 1.4 + i * .13) % 1));
  });
  const red = seg(tt, 3.0, 3.6);
  slits.forEach((s, k) => s.material.color.setRGB(lerp(1.2, 4.5, red) * (.7 + .3 * Math.sin(k * 1.7 + tt * 6)), lerp(.5, .5, red) * .9, lerp(.25, .2, red)));
  towerLight.intensity = lerp(2, 30, seg(tt, 2.6, 3.6));
  setGlow(cloudRing.material, ORANGE.clone().lerp(RED, red), lerp(.6, 3, seg(tt, 2.8, 3.4)));
  // static neon
  setGlow(counterEdge.material, ORANGE, lerp(1.1, .7, seg(t, 5, 6)));
  setGlow(counterFront.material, ORANGE, .9);
  setGlow(deskEdge.material, ORANGE.clone().lerp(GREEN, seg(t, 6.3, 6.8)), lerp(.5, 2.4, seg(t, 4.6, 5.4)));
  // laptop
  lidPivot.rotation.x = lerp(Math.PI / 2 - .02, -.22, eo(seg(t, 4.85, 5.55)));
  const arrived = SLABS.filter((s, i) => t >= 5.0 && seg(t, 5.55 + i * .085, 6.35 + i * .085) > .97).length;
  drawScreen(seg(t, 5.2, 5.7), Math.round(arrived * 27 / N), 27);
  laptopLight.intensity = lerp(0, 10, seg(t, 5.2, 5.8)) * (1 + .15 * Math.sin(t * 20) * seg(t, 5.5, 6.6));
  // dust
  for (let i = 0; i < dN; i++) { const [x, y, z, r] = dSeed[i]; dPos[i * 3] = x + Math.sin(t * .3 + r * 9) * .4; dPos[i * 3 + 1] = (y + t * (.08 + r * .1)) % 9; dPos[i * 3 + 2] = z + Math.cos(t * .25 + r * 7) * .4; }
  dGeo.attributes.position.needsUpdate = true;
  // camera + halves offset (action in the top half except during the whip)
  const [p, q] = camAt(t);
  camera.position.copy(p); camera.lookAt(q); camera.fov = 38; camera.updateProjectionMatrix();
  const halfK = t < 4.2 ? .5 : (t < 5.0 ? lerp(.5, 0, eo(seg(t, 4.2, 4.42))) + lerp(0, .5, eio(seg(t, 4.72, 5.0))) : .5);
  camera.projectionMatrix.elements[9] = -halfK;   // shift image up: subject sits in the top half
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  bokeh.uniforms.focus.value = p.distanceTo(q);
  bokeh.uniforms.aperture.value = t >= 4.2 && t < 5.0 ? .001 : .0035;
  const wk = seg(t, 4.45, 5.0); mblur.uniforms.amt.value = .09 * Math.pow(Math.sin(Math.PI * wk), 2);
  grade.uniforms.seed.value = (t * 30) % 97; grade.uniforms.halfK.value = halfK;
  composer.render();
  overlay(t);
};
document.fonts.ready.then(() => { window.__ready = true; window.__frame(0); });
