const VOICE="track-0446168e",HLT="track-61682a03",SA="track-17258987",SB="track-746aed43",MUS="track-0ad5d272";
const POP="asset-238463b0",WHO="asset-a9d47ea9",SUC="asset-4089adba",MRK="asset-0a5daa2e",JIN="asset-bd13d232";
const id=r=>typeof r==="string"?r:(r.id||r.clip||r.track||JSON.stringify(r));
const r3=v=>Math.round(v*1000)/1000;
const tf=(x,y,s,o)=>({x,y,scaleX:s,scaleY:s,rotation:0,rotationX:0,rotationY:0,opacity:o});
const AUD=v=>({audio:{gain:1,volume:v,normalize:false,muted:false}});
const POPTO={"transform.scaleX":1,"transform.scaleY":1,"transform.opacity":1};
beacon.run("clip_remove",{clips:P.stage});
const D=P,S=D.starts,E=D.END;
const ends=S.map((s,i)=>r3(s+D.LEN[i]));
D.vo.forEach((v,i)=>beacon.run("clip_add",{type:"audio",assetId:v.a,start:r3(S[i]+0.05),duration:v.d,track:VOICE,props:AUD(1)}));
beacon.run("clip_add",{type:"video",assetId:D.hook,start:S[0],duration:D.LEN[0],props:{transform:tf(0,0,1,1)}});
D.base.forEach((a,k)=>beacon.run("clip_add",{type:"image",assetId:a,start:S[k+1],duration:D.LEN[k+1],props:{transform:tf(0,0,1,1)}}));
for(const l of D.layers){
  const dur=r3(ends[l.s]-l.st);
  if(l.id==="hl"){
    const c=id(beacon.run("clip_add",{type:"image",assetId:l.asset,start:l.st,duration:dur,track:HLT,props:{transform:tf(l.x,l.y,1,1),crop:{left:0,top:0,right:l.w,bottom:0}}}));
    const [e,d]=D.hl[String(l.s)];beacon.run("animation_add",{clip:c,end:r3(S[l.s]+e),duration:d,easing:"easeOut",to:{"crop.right":0}});
  } else {
    const c=id(beacon.run("clip_add",{type:"image",assetId:l.asset,start:l.st,duration:dur,props:{transform:tf(l.x,l.y,0.85,0)}}));
    beacon.run("animation_add",{clip:c,end:r3(l.st+0.24),duration:0.24,easing:"backOut",to:POPTO});
  }
}
beacon.run("clip_add",{type:"audio",assetId:D.music,start:D.T0,duration:r3(E-D.T0),track:MUS,props:AUD(0.075)});
const sf=[];
for(const l of D.layers){
  if((D.pop[String(l.s)]||[]).includes(l.id)) sf.push([l.st,POP,0.197,0.45]);
  if((D.who[String(l.s)]||[]).includes(l.id)) sf.push([l.st,WHO,0.238,0.45]);
}
D.hookwho.forEach(o=>sf.push([r3(S[0]+o),WHO,0.238,0.45]));
D.marker.forEach(([s,o])=>sf.push([r3(S[s]+o),MRK,0.545,0.45]));
D.success.forEach(([s,o])=>sf.push([r3(S[s]+o),SUC,1.207,0.4]));
sf.push([r3(S[5]+D.jingle),JIN,D.jdur,0.5]);
sf.sort((a,b)=>a[0]-b[0]);
const free={A:0,B:0},T={A:SA,B:SB},bad=[];
for(const [t,a,du,v] of sf){
  const k=free.A<=t+0.001?"A":"B"; if(free[k]>t+0.001) bad.push(t);
  free[k]=t+du;
  beacon.run("clip_add",{type:"audio",assetId:a,start:t,duration:du,track:T[k],props:AUD(v)});
}
if(bad.length) throw new Error("sfx overlap "+bad.join(","));
const {tracks}=beacon.query("timeline_clips",{from:D.T0,to:E,type:"image"});let trimmed=0;
for(const tr of tracks)for(const c of tr.clips){if(c.start<D.T0-0.001)continue;const e=ends.find(x=>x>c.start+0.001);if(e&&c.end>e+0.001){beacon.run("clip_trim",{clip:c.id,end:e});trimmed++;}}
beacon.run("section_add",{start:D.T0,end:E,name:P.section});
return {sfx:sf.length,end:E,trimmed};
