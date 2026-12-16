// Scenes for the blue-glass engine (index.html). Each: {dur, full?, build(){ make elements with mk(); return t=>{ move them with place() } }}
// ---------- scenes: build() makes the elements once, returns frame(t) ----------
var SCENES={
// 1. a row of dark app cards receding in depth, the camera trucking along it; step pills on a curved path; title by word
workflow:{dur:4.2,build(){
  const shots=['shot3.jpg','shot4.jpg','term.jpg','shot5.jpg','shot7.jpg'];
  const cards=shots.map((s,i)=>mk(`<div class="bar"><i></i><i></i><i></i></div><img src="${A}${s}" style="height:calc(100% - 34px)">`,'card',300,380));
  const labels=['Install','Init','Crawl','Claude','Search'];
  const pills=labels.map((l,i)=>mk(`<b>${i+1}</b>${l}`,'pill',0,64));
  const path=mk(`<svg width="1700" height="200" style="overflow:visible"><path id="pp" d="M0 120 C 300 40, 500 190, 850 110 S 1400 40, 1700 120" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-dasharray="1900" stroke-dashoffset="1900"/></svg>`,'',1700,200);
  const ghost=mk('','title ghost',1080,100); ghost.textContent='Every step, every prompt';
  const title=mk('','title',1080,100); const ws=words(title,'The entire workflow');
  return t=>{
    cam.x=lerp(-230,110,eio(seg(t,0,4.2))); cam.z=lerp(-60,0,eo(seg(t,0,4.2))); cam.y=0; cam.focus=lerp(60,260,seg(t,0,4.2));
    cards.forEach((c,i)=>{const a=eo5(seg(t,.05+i*.12,.75+i*.12));place(c,{x:-420+i*235,y:70+lerp(60,0,a),z:i*140,ry:-24,o:a})});
    place(path,{x:220,y:300,z:150,o:seg(t,.6,1)}); path.querySelector('path').style.strokeDashoffset=1900*(1-eo(seg(t,.6,2.4)));
    pills.forEach((p,i)=>{p._w=p.offsetWidth;const a=back(seg(t,.9+i*.22,1.3+i*.22));place(p,{x:-430+i*235,y:[290,255,330,280,255][i],z:150+i*40,s:Math.max(.01,a),o:seg(t,.9+i*.22,1.05+i*.22)})});
    place(ghost,{x:cam.x*.6,y:-330,z:900,o:.9,blur:9});
    place(title,{x:cam.x,y:-270,z:0,blur:0}); reveal(ws,t,.5);
  }}},
// 2. glossy app icons slide in one by one with a + between, the camera panning with them
icons:{dur:3.8,build(){
  const defs=[['claude-o.svg','Claude Code'],['cursor.svg','Cursor'],['openai.svg','ChatGPT'],['logo-orange.svg','one MCP',true]];
  const ic=defs.map(([f,l,g])=>{const d=mk(`<img src="${A}${f}"><div class="lbl" style="top:300px">${l}</div>`,'icon'+(g?' glass':''),280,280);return d});
  const plus=[0,1,2].map(()=>{const d=mk('+','',60,60);d.style.cssText+=';font-size:64px;font-weight:300;text-align:center;line-height:60px;opacity:.7';return d});
  return t=>{
    const step=.62, k=i=>eo5(seg(t,.15+i*step,.65+i*step));
    const target=Math.min(3,(t-.15)/step); cam.x=lerp(-40,3*380,eio(seg(t,.4,3.3))); cam.y=-40; cam.z=0; cam.focus=0;
    ic.forEach((d,i)=>{const a=k(i);place(d,{x:i*380+lerp(260,0,a),y:-20,z:lerp(-260,0,a),ry:lerp(-30,0,a),o:seg(t,.15+i*step,.3+i*step)})});
    plus.forEach((d,i)=>place(d,{x:i*380+190,y:-30,z:0,o:seg(t,.45+(i+1)*step,.6+(i+1)*step)*.8}));
  }}},
// 3. a tilted media card and a glass timer ring that draws while its number counts
timer:{dur:3.4,build(){
  const card=mk(`<div class="bar"><i></i><i></i><i></i></div><img src="${A}term.jpg" style="height:calc(100% - 34px);object-position:left top">`,'card',380,460);
  const disc=mk(ring(190)+`<div style="position:absolute;inset:20px;border-radius:50%"></div><div class="num" style="position:absolute;left:0;right:0;top:150px;text-align:center;font-size:150px;font-weight:500;letter-spacing:-.03em">0.0<small style="font-size:52px;margin-left:10px;font-weight:500">sec</small></div>`,'glass',420,420);
  disc.style.borderRadius='50%';
  const ws=words(mk('','title',1080,100),'33 pages crawled');
  const title=ws[0].parentNode;
  return t=>{
    cam.x=lerp(-60,40,seg(t,0,3.4)); cam.y=0; cam.z=lerp(-80,0,eo(seg(t,0,3.4))); cam.focus=0;
    const a=eo5(seg(t,.05,.7)); place(card,{x:-200,y:lerp(140,40,a),z:60,ry:14,rz:-2,o:a});
    const b=back(seg(t,.35,.9)); place(disc,{x:190,y:40,z:-20,s:Math.max(.01,b),o:seg(t,.35,.5)});
    const p=eo(seg(t,.6,2.4)); disc.querySelector('.arc').style.strokeDashoffset=2*Math.PI*190*(1-p);
    disc.querySelector('.num').firstChild.textContent=(1.4*p).toFixed(1);
    place(title,{x:0,y:-330,z:0,blur:0}); reveal(ws,t,1.2);
  }}},
// 4. a frosted stat card over a blurred page
stat:{dur:3.2,build(){
  const page=mk(`<img src="${A}shot7.jpg" style="width:100%;display:block">`,'card',640,700);
  const g=mk(`<div class="num" style="font-size:170px;font-weight:600;letter-spacing:-.035em;line-height:1;margin-top:46px">0</div><div style="font-size:50px;font-weight:500;margin-top:8px">data providers</div>`,'glass',560,330);
  return t=>{
    cam.x=0; cam.y=lerp(30,-10,seg(t,0,3.2)); cam.z=lerp(-40,30,eio(seg(t,0,3.2))); cam.focus=-120;
    place(page,{x:60,y:60,z:420,ry:-10,o:eo(seg(t,0,.4))});
    const b=back(seg(t,.2,.75)); place(g,{x:-20,y:0,z:-120,s:Math.max(.01,b),o:seg(t,.2,.35)});
    const n=Math.round(1300*eo(seg(t,.45,1.9))); g.querySelector('.num').textContent=n.toLocaleString('en-US')+(t>1.85?'+':'');
  }}},
// 5. full screen: a huge numeral and its label (chapter card)
number:{dur:2.2,full:true,build(){
  const n=mk('1','',700,900); n.style.cssText+=';font-size:760px;font-weight:600;line-height:900px;text-align:center;letter-spacing:-.04em;text-shadow:0 30px 80px rgba(0,10,80,.45)';
  const l=mk('Install','',800,140); l.style.cssText+=';font-size:120px;font-weight:500;text-align:center;line-height:140px';
  return t=>{
    cam.x=0; cam.y=0; cam.z=lerp(0,70,seg(t,0,2.2)); cam.focus=0;
    const a=eo5(seg(t,0,.45)); place(n,{x:0,y:lerp(-60,-140,eo(seg(t,0,2.2))),z:0,s:lerp(1.12,1,a),o:a,blur:(1-a)*20});
    const b=eo5(seg(t,.18,.6)); place(l,{x:0,y:lerp(470,400,b),z:0,o:b,blur:(1-b)*14});
  }}},
// 6. a wall of screens floating at different depths; the camera dollies in on the hero screen
screens:{dur:4.0,build(){
  const S=[['shot1.jpg',-520,-260,700],['shot6.jpg',520,-300,800],['term2.jpg',-560,250,520],['shot8.jpg',560,280,600],['shot2.jpg',0,-420,1100],['term.jpg',0,20,0]];
  const els=S.map(([f,x,y,z],i)=>{const hero=i===S.length-1;const w=hero?620:520,h=hero?400:340;return {el:mk(`<div class="bar"><i></i><i></i><i></i></div><img src="${A}${f}" style="height:calc(100% - 34px)">`,'card',w,h),x,y,z,hero}});
  const ws=words(mk('','title',1080,100),'On your own machine');
  return t=>{
    cam.x=lerp(-80,20,eio(seg(t,0,4))); cam.y=lerp(30,0,seg(t,0,4)); cam.z=lerp(-420,-40,eio(seg(t,0,4))); cam.focus=0;
    els.forEach((s,i)=>{const a=eo5(seg(t,i*.07,.7+i*.07));place(s.el,{x:s.x,y:s.y+lerp(80,0,a),z:s.z,ry:s.hero?lerp(-18,-6,seg(t,0,4)):(s.x<0?16:-16),o:a})});
    place(ws[0].parentNode,{x:cam.x,y:-330,z:-40,blur:0}); reveal(ws,t,1.3);
  }}},
};
