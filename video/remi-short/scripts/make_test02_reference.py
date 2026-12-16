import subprocess, re, json, os, sys, math, struct
D=os.path.expanduser("~/fc/videos/remi/test-02"); os.chdir(D)
def run(a,t=1500):
    p=subprocess.run(["higgsfield"]+a,capture_output=True,text=True,timeout=t); return p.returncode,(p.stdout+p.stderr).strip()
def sh(c): return subprocess.run(c,shell=True,capture_output=True,text=True)
def nourl(s,n=400): return re.sub(r'https?://\S+','<url>',s)[:n]
def bal(): _,b=run(["--json","account","status"]); return json.loads(b).get("credits")
def dur(f): return float(sh(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"').stdout.strip() or 0)
def result(o):
    m=re.search(r'"result_url":\s*"([^"]+)"',o)
    if m: return m.group(1)
    for j in re.findall(r'"id":\s*"([0-9a-f-]{36})"',o):
        _,o2=run(["--json","generate","get",j]); m=re.search(r'"result_url":\s*"([^"]+)"',o2)
        if m: return m.group(1)
def words(s): return re.findall(r"[a-z']+",s.lower().replace("fire crawl","firecrawl"))
def whisper(f):
    sh(f'ffmpeg -y -v error -i "{f}" -ar 16000 -ac 1 /tmp/w16.wav')
    r=sh('whisper-cli -m ~/.cache/whisper/ggml-base.en.bin -f /tmp/w16.wav -nt -np 2>/dev/null'); return " ".join(r.stdout.split())
SCRIPT=open("../test-01/script.txt").read().strip()
B0=bal(); print("BAL_START",B0)
VOICES={"Sloane":"b57b22a0","Hallie":"10274bf1","Kayla":"5c615d8a"}
_,vl=run(["--json","voices","list","--size","100"]); items=json.loads(vl); items=items if isinstance(items,list) else next(v for v in items.values() if isinstance(v,list))
ids={v["name"]:v["id"] for v in items}
takes=[]
for name in VOICES:
    vid=ids[name]
    rc,o=run(["--json","generate","create","elevenlabs_v4","--dialogue",json.dumps([{"text":SCRIPT,"voice_id":vid,"voice_type":"preset"}]),"--wait","--wait-timeout","10m"])
    if rc!=0: print("TTS FAIL",name,nourl(o)); sys.exit(1)
    meta=re.search(r'"voices":\s*\[(.*?)\]',o,re.S); meta=nourl(meta.group(1),400) if meta else ""
    json.dump(json.loads(o) if o.startswith(("[","{")) else o, open(f"tts_us/{name}.json","w"))
    url=result(o); ext=url.split("?")[0].rsplit(".",1)[-1]
    sh(f'curl -sSL -o "tts_us/{name}.{ext}" "{url}"'); f=f"tts_us/{name}.{ext}"
    t=whisper(f); w1,w2=words(SCRIPT),words(t); ok=sum(1 for a,b in zip(w1,w2) if a==b)
    takes.append(dict(name=name,file=f,dur=dur(f),match=f"{ok}/{len(w1)}",exact=(w1==w2),tx=t,meta=meta))
    print("TAKE",name,round(dur(f),2),"s match",ok,"/",len(w1),"|",t,"| meta:"," ".join(re.findall(r'"(age|gender|accent|language|description|labels)":\s*"?([^",}]*)',meta.replace('\\"','"')).__str__().split())[:300])
B1=bal(); print("TTS_COST",round(B0-B1,2))
good=[t for t in takes if t["exact"]] or takes
best=min(good,key=lambda t:abs(t["dur"]-13.8))
print("PICK",best["name"])
d=best["dur"]; tempo=min(max(d/13.8,1.0),1.15)
sh(f'ffmpeg -y -v error -i "{best["file"]}" -af "atempo={tempo:.3f},loudnorm=I=-16:TP=-1.5:LRA=11" -ar 44100 -b:a 192k voice_us.mp3')
vd=dur("voice_us.mp3"); print("VOICE_US",best["name"],"tempo",round(tempo,3),"dur",round(vd,2),"whisper:",whisper("voice_us.mp3"))
vdur=15 if vd>13.5 else max(5,math.ceil(vd+1))
prompt=("Vertical 9:16 natural iPhone front-camera selfie talking head. The woman in the reference image speaks directly into the lens, lip-synced to the provided audio, with a subtle, knowing expression. Calm delivery, minimal head movement, natural blinks, small natural mouth movements, no exaggerated mouth shapes. Phone held at arm's length, very slight handheld feel. Same room: exposed brick wall, colourful framed art print, warm lamp to the side, daylight. Matte natural skin with real texture, no shine, no freckles, no glasses, no necklace. No text, no captions, no logos.")
open("video_prompt.txt","w").write(prompt)
base=["happy_wan","--prompt",prompt,"--image","start_home_nb2.png","--audio","voice_us.mp3","--aspect_ratio","9:16","--resolution","720p","--duration",str(vdur)]
rc,o=run(["generate","cost"]+base); print("VIDEO_COST_EST",rc,nourl(o,120))
m=re.search(r'([\d.]+)\s*credits',o)
if rc!=0 or not m or float(m.group(1))>32: print("STOP: video cost not as expected"); sys.exit(1)
rc,o=run(["--json","generate","create"]+base+["--wait","--wait-timeout","25m","--wait-interval","10s"],1700)
open("video_job.json","w").write(o)
jid=re.findall(r'"id":\s*"([0-9a-f-]{36})"',o)[:1]; print("VIDEO_JOB",rc,jid)
url=result(o)
if not url: print("NO VIDEO URL",nourl(o,600)); sys.exit(1)
sh(f'curl -sSL -o happy_wan_raw.mp4 "{url}"')
print("RAW",sh('ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration -of compact happy_wan_raw.mp4').stdout.strip())
has_audio="audio" in sh('ffprobe -v error -show_entries stream=codec_type -of csv=p=0 happy_wan_raw.mp4').stdout
def env(f,ofs=0):
    raw=subprocess.run(f'ffmpeg -v error -i "{f}" -ac 1 -ar 8000 -f s16le -',shell=True,capture_output=True).stdout
    n=len(raw)//2; s=struct.unpack(f"<{n}h",raw[:n*2]); hop=80
    return [sum(abs(x) for x in s[i:i+hop])/hop for i in range(0,n-hop,hop)]
offset=0.0
if has_audio:
    a=env("happy_wan_raw.mp4"); b=env("voice_us.mp3")
    def corr(l):
        pairs=[(a[i+l],b[i]) for i in range(len(b)) if 0<=i+l<len(a)]
        if len(pairs)<100: return -1
        ma=sum(p[0] for p in pairs)/len(pairs); mb=sum(p[1] for p in pairs)/len(pairs)
        num=sum((x-ma)*(y-mb) for x,y in pairs); den=math.sqrt(sum((x-ma)**2 for x,_ in pairs)*sum((y-mb)**2 for _,y in pairs)) or 1
        return num/den
    best_l=max(range(-150,151),key=corr); offset=best_l/100; print("AUDIO_IN_RAW: yes, voice starts",offset,"s later than in voice_us.mp3, corr",round(corr(best_l),3))
    print("RAW_WHISPER:",whisper("happy_wan_raw.mp4"))
    print("RAW_LOUD",sh('ffmpeg -hide_banner -i happy_wan_raw.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12 | tr -s " " | tr "\n" " "').stdout[-300:])
    af="happy_wan_raw.mp4"
else:
    print("AUDIO_IN_RAW: none, muxing voice_us.mp3"); af="voice_us.mp3"
# lip-sync was generated against the model's own audio track, so keep it in place (no shift) and just normalise
m1=sh(f'ffmpeg -hide_banner -i "{af}" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1').stdout+sh(f'ffmpeg -hide_banner -i "{af}" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1').stderr
j=json.loads(re.findall(r'\{[^{}]*"input_i"[^{}]*\}',m1)[-1])
ln=f'loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j["input_i"]}:measured_TP={j["input_tp"]}:measured_LRA={j["input_lra"]}:measured_thresh={j["input_thresh"]}:offset={j["target_offset"]}:linear=true'
sh(f'ffmpeg -y -v error -i happy_wan_raw.mp4 -i "{af}" -map 0:v -map 1:a -c:v copy -af "{ln},alimiter=limit=0.84" -ar 48000 -c:a aac -b:a 192k -shortest remi_test_02.mp4')
print("FINAL",sh('ffprobe -v error -show_entries stream=codec_type,width,height:format=duration -of compact remi_test_02.mp4').stdout.strip())
print("FINAL_LOUD",sh('ffmpeg -hide_banner -i remi_test_02.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12 | tr -s " " | tr "\n" " "').stdout[-300:])
sh('ffmpeg -y -v error -i remi_test_02.mp4 -vf "fps=1,scale=240:-1,tile=5x3" -frames:v 1 contact_test02.jpg')
sh('ffmpeg -y -v error -i remi_test_02.mp4 -vf "select=eq(n\\,0),scale=360:-1" -frames:v 1 /tmp/f0.png && ffmpeg -y -v error -i start_home_nb2.png -vf scale=360:-1 /tmp/s0.png && ffmpeg -y -v error -i /tmp/s0.png -i /tmp/f0.png -filter_complex "[0][1]scale2ref=oh*mdar:ih[a][b];[a][b]hstack" -frames:v 1 still_vs_frame0.jpg')
B2=bal(); print("VIDEO_COST",round(B1-B2,2),"TOTAL",round(B0-B2,2),"BAL_END",B2)
with open("jobs.txt","a") as f:
    f.write(f"\nTest-02 video (Dec 9 2026, Richard approved home frame + happy_wan + American voice)\n")
    for t in takes: f.write(f"tts    elevenlabs_v4 voice {t['name']} take {round(t['dur'],2)}s whisper match {t['match']} -> {t['file']}\n")
    f.write(f"pick   {best['name']} atempo {tempo:.3f} loudnorm -16 -> voice_us.mp3 ({vd:.2f}s)\nvideo  happy_wan 720p 9:16 {vdur}s --image start_home_nb2.png --audio voice_us.mp3 job={jid} -> happy_wan_raw.mp4\nfinal  model audio kept in place (measured offset vs drive {offset}s), 2-pass loudnorm -14 + limiter -> remi_test_02.mp4\ncredits tts {round(B0-B1,2)} video {round(B1-B2,2)} total {round(B0-B2,2)} balance {B2}\n")
