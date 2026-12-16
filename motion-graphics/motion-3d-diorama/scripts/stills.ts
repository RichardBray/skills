import { readdirSync } from "node:fs"; import { homedir } from "node:os";
const [page, out, ...times] = process.argv.slice(2);
const cache=`${homedir()}/Library/Caches/ms-playwright`;const dir=readdirSync(cache).filter(d=>d.startsWith("chromium_headless_shell-")).sort().at(-1)!;const sub=readdirSync(`${cache}/${dir}`).find(d=>d.startsWith("chrome-headless-shell"))!;
const port=9336;const proc=Bun.spawn([`${cache}/${dir}/${sub}/chrome-headless-shell`,"--headless","--hide-scrollbars","--allow-file-access-from-files",`--remote-debugging-port=${port}`,"about:blank"],{stderr:"ignore",stdout:"ignore"});
let tg:any[]=[];for(let i=0;i<50&&!tg.length;i++){await Bun.sleep(200);try{tg=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).filter((x:any)=>x.type==="page")}catch{}}
const ws=new WebSocket(tg[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const P=new Map();
ws.onmessage=e=>{const m=JSON.parse(String(e.data));if(m.id&&P.has(m.id)){P.get(m.id)(m.result);P.delete(m.id)}else if(m.method==="Runtime.exceptionThrown"||(m.method==="Runtime.consoleAPICalled"&&m.params.type!=="log"))console.log(JSON.stringify(m.params).slice(0,500))};
const send=(method:string,params:any={})=>new Promise<any>(r=>{const i=++id;P.set(i,r);ws.send(JSON.stringify({id:i,method,params}))});
await send("Emulation.setDeviceMetricsOverride",{width:1080,height:1920,deviceScaleFactor:1,mobile:false});
await send("Runtime.enable");await send("Page.enable");await send("Page.navigate",{url:`file://${page}`});await Bun.sleep(2500);
for(const t of times){const t0=Date.now();const r=await send("Runtime.evaluate",{expression:`try{window.__frame(${t});'ok'}catch(e){String(e.stack)}`});if(r.result.value!=="ok")console.log(r.result.value);
const {data}=await send("Page.captureScreenshot",{format:"png"});await Bun.write(`${out}/s${t}.png`,Buffer.from(data,"base64"));console.log(t,Date.now()-t0,"ms");}
ws.close();proc.kill();
