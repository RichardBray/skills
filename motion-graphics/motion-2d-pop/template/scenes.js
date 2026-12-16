// Example scenes for the 2D pop engine. Each: {dur, full?, build(){ bg('space'|'orange'|'ink'|'paper'); mk()...; return t=>{ place()... } }}
// Text stays minimal: UI content and names only, never a headline restating the narration.
const LOGOS=['github-c','gmail-c','notion-c','figma-c','chrome-c','docker-c','sentry-c','supabase-c','claude-o','openai','cursor','logo-orange'];
var SCENES={
// 1. the mascot projects a beam onto a video card that slides in
scan:{dur:3,build(){bg('space');const st=stars();
  const m=mascot(14), beam=mk('','beam',520,420);
  const c=mk(`<img src="${A}thumb.jpg" style="width:100%;height:260px;object-fit:cover;display:block;border-radius:20px 20px 0 0"><div style="padding:18px 24px;font-size:30px;font-weight:600;display:flex;gap:14px;align-items:center"><span style="width:44px;height:30px;border-radius:8px;background:#ff2d2d;display:inline-block"></span>Review</div><div class="bar" style="position:absolute;left:24px;right:24px;top:236px;height:6px;border-radius:3px;background:rgba(255,255,255,.3)"><i style="display:block;height:100%;width:0;background:#ff2d2d;border-radius:3px"></i></div>`,'panel',540,350);
  return t=>{st(t); cam.zoom=lerp(1,1.06,seg(t,0,3));
    place(c,{x:lerp(380,130,eo5(seg(t,.1,.6))),y:-40,s:pop(t,.1),o:seg(t,.1,.2),r:-2});
    c.querySelector('.bar i').style.width=(100*seg(t,.8,2.8))+'%';
    place(m,{x:-330,y:lerp(420,230,eo5(seg(t,.3,.7))),o:seg(t,.3,.4),z:5}); m.blink(t);
    place(beam,{x:-140,y:110,r:-120,o:.9*seg(t,.7,.95)*(.85+.15*Math.sin(t*20)),z:4});
  }}},
// 2. a wall of app tiles pops in; the mascot in the middle sweeps a beam that lights them
grid:{dur:3.4,build(){bg('space');const st=stars();
  const T=[];for(let j=0;j<4;j++)for(let i=0;i<5;i++){const d=mk(`<img src="${A}${LOGOS[(i+j*5)%LOGOS.length]}.svg">`,'tile',120,120);T.push({d,x:(i-2)*150,y:(j-1.5)*150})}
  const m=mascot(15), beams=[0,1].map(()=>mk('','beam',380,700));
  return t=>{st(t); cam.zoom=lerp(1.04,1,eo(seg(t,0,3.4)));
    const ang=lerp(-70,70,eio(seg(t,.9,3.2)));
    T.forEach((q,i)=>{const at=.05+((q.x+q.y)/150+5)*.05;const a=Math.atan2(q.x,-(q.y-40))*180/Math.PI;const lit=Math.max(0,1-Math.abs(a-ang)/22)*seg(t,.9,1.1);
      place(q.d,{x:q.x,y:q.y,s:pop(t,at)*(1+.08*lit),o:(.35+.65*Math.max(lit,seg(t,2.9,3.2)))*seg(t,at,at+.1)})});
    place(m,{x:0,y:40,s:pop(t,.6),o:seg(t,.6,.7),z:10}); m.blink(t);
    beams.forEach((b,k)=>place(b,{x:Math.sin((ang+k*180)*Math.PI/180)*350,y:40-Math.cos((ang+k*180)*Math.PI/180)*350,r:ang+k*180,o:.8*seg(t,.9,1.1),z:9}));
  }}},
// 3. a source list: toggles flip on one by one under a cursor
toggles:{dur:3.2,build(){bg('space');const st=stars();
  const L=[['github-c','GitHub'],['gmail-c','Gmail'],['notion-c','Notion'],['figma-c','Figma'],['chrome-c','Web']];
  const p=mk(L.map(([f,n])=>`<div class="row"><img src="${A}${f}.svg">${n}<span class="tog"><i></i></span></div>`).join(''),'panel',640,L.length*92+30);p.style.paddingTop='15px';
  const cur=mk(`<svg width="54" height="54" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#111" stroke-width="1.5"/></svg>`,'',54,54);
  return t=>{st(t); place(p,{x:0,y:20,s:pop(t,0,.4),o:seg(t,0,.1)});
    const tg=[...p.querySelectorAll('.tog')];tg.forEach((g,i)=>{const k=eo(seg(t,.6+i*.45,.75+i*.45));g.style.background=k>.5?'#3b82f6':'#3a3d4a';g.querySelector('i').style.transform=`translateX(${42*k}px)`});
    const i=clamp(Math.floor((t-.45)/.45),0,4);place(cur,{x:270,y:20-(L.length*92)/2+15+46+i*92+lerp(-30,0,eo(seg(t,.45+i*.45,.6+i*.45)))+14,o:seg(t,.4,.5),z:20});
  }}},
// 4. orange: the mascot peeks over a chat box; the prompt types itself
prompt:{dur:3,build(){bg('orange');
  const m=mascot(14,'#e2643a'); const box=mk(`<div style="padding:30px 34px;font-size:38px;min-height:110px"><span class="ty"></span><span class="cur" style="color:#e2643a">|</span></div><div style="display:flex;justify-content:flex-end;padding:0 24px 22px"><span style="width:58px;height:58px;border-radius:16px;background:#e2643a;color:#fff;font-size:34px;display:flex;align-items:center;justify-content:center">↑</span></div>`,'wcard',820,240);
  const ic=['github-c','notion-c','chrome-c'].map(f=>mk(`<img src="${A}${f}.svg">`,'tile',110,110));
  const msg='Find what people say about it';
  return t=>{place(box,{x:0,y:120,s:pop(t,0,.4),o:seg(t,0,.1),z:5});
    place(m,{x:-260,y:lerp(110,-60,eo5(seg(t,.3,.7))),o:1,z:4}); m.blink(t);
    box.querySelector('.ty').textContent=msg.slice(0,Math.round(msg.length*seg(t,.6,2.2))); box.querySelector('.cur').style.opacity=Math.floor(t*3)%2;
    ic.forEach((d,i)=>place(d,{x:-40+i*160,y:-200,s:pop(t,1.2+i*.3),o:.55*seg(t,1.2+i*.3,1.3+i*.3)}));
  }}},
// 5. a laser from the mascot runs down an icon column while a cost counter stays at $0.00
cost:{dur:3,build(){bg('space');const st=stars();
  const m=mascot(15); const col=['github-c','notion-c','chrome-c','gmail-c'].map(f=>mk(`<img src="${A}${f}.svg">`,'tile',110,110));
  const laser=mk('','',420,6);laser.style.cssText+=';background:#fff;border-radius:3px;box-shadow:0 0 18px #8ab4ff,0 0 4px #fff;transform-origin:0 50%';
  const card=mk(`<div class="mono" style="display:flex;align-items:center;justify-content:space-between;padding:0 40px;height:100%"><span style="font-size:28px;opacity:.75;line-height:1.5">API cost<br><span class="n">0</span> pages read</span><span style="font-size:86px;font-weight:700;text-shadow:0 0 24px rgba(140,180,255,.7)">$0.00</span></div>`,'panel',720,190);
  return t=>{st(t);
    place(m,{x:-300,y:-160,s:pop(t,0),o:seg(t,0,.1),z:5}); m.blink(t);
    const row=clamp(Math.floor((t-.6)/.5),0,3);
    col.forEach((d,i)=>place(d,{x:260,y:-330+i*150,s:pop(t,.15+i*.1)*(i===row&&t>.6?1.1:1),o:seg(t,.15+i*.1,.25+i*.1)}));
    const ty=-330+row*150, dx=260-(-220), dy=ty-(-160);
    laser.style.width=Math.hypot(dx,dy)+'px'; laser._w=0; laser._h=0;
    laser.style.transform=`translate(${W/2-220}px,${H/2-160}px) rotate(${Math.atan2(dy,dx)*180/Math.PI}deg)`; laser.style.opacity=seg(t,.6,.7);
    place(card,{x:0,y:260,s:pop(t,.4),o:seg(t,.4,.5)}); card.querySelector('.n').textContent=Math.min(6,Math.floor(seg(t,.6,2.6)*7));
  }}},
// 6. emoji avatars pop in a row; a comment card's quote gets a highlighter sweep
comment:{dur:3,build(){bg('space');const st=stars();
  const cols=['#ff7a3d','#3dd67a','#2cc9c9','#6a8bff','#ff4d4d','#ffc23d','#cfcfcf','#ff6fa8'];
  const av=cols.map(c=>{const d=mk('☺','',86,86);d.style.cssText+=`;border-radius:43px;background:${c};border:5px solid #fff;font-size:52px;text-align:center;line-height:76px;color:#fff;box-sizing:border-box`;return d});
  const card=mk(`<div style="padding:28px 34px"><div style="font-size:26px;color:#888;margin-bottom:14px"><span style="display:inline-block;width:110px;height:20px;border-radius:10px;background:#ddd;vertical-align:middle"></span> · 2mo ago</div><div style="font-size:42px;line-height:1.35;font-weight:500"><span class="hl">Ears get hot and sweaty after a couple hours.</span></div><div style="font-size:26px;color:#e2643a;margin-top:16px">▲ ▼ &nbsp;<span style="color:#888">Reply</span></div></div>`,'wcard',820,300);
  return t=>{st(t);
    av.forEach((d,i)=>place(d,{x:(i-3.5)*104,y:-250,s:pop(t,.05+i*.07),o:seg(t,.05+i*.07,.12+i*.07)}));
    place(card,{x:0,y:70,s:pop(t,.5),o:seg(t,.5,.6)});
    card.querySelector('.hl').style.backgroundSize=(100*eo(seg(t,1.1,2.1)))+'% 100%';
  }}},
// 7. full: red paper under a torn edge, ransom letters slam in one by one
ransom:{dur:2.6,full:true,build(){bg('paper');
  const top=mk('','',1120,700);top.style.cssText+=';background:#141418';const edge=mk('<div class="torn" style="top:0"></div>','',1120,60);
  const L=ransom('LOCAL',230);
  return t=>{cam.zoom=lerp(1,1.04,seg(t,0,2.6));
    place(top,{x:0,y:-1000,o:1}); place(edge,{x:0,y:-640,o:1,r:-1.5});
    L.forEach((d,i)=>{const at=.15+i*.14;const k=back(seg(t,at,at+.22));place(d,{x:(i-2)*200,y:-40+((i%2)?18:-14),r:[-6,4,-3,7,-5][i],s:lerp(2.2,1,clamp(k,0,1.2)),o:seg(t,at,at+.06),z:i})});
  }}},
};
