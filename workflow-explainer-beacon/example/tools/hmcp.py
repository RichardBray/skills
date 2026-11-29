import json,sys,urllib.request,os
# hmcp.py URL ENVKEY tool '{"args":...}'  -> prints text content
url,envk,tool,args=sys.argv[1:5]
H={"Authorization":"Bearer "+os.environ[envk],"Content-Type":"application/json","Accept":"application/json, text/event-stream"}
def post(body,sid=None):
    h=dict(H); 
    if sid: h["mcp-session-id"]=sid
    r=urllib.request.urlopen(urllib.request.Request(url,json.dumps(body).encode(),h),timeout=600)
    return r.headers.get("mcp-session-id"),r.read().decode()
def parse(t):
    for l in t.splitlines():
        if l.startswith("data: "):
            try:
                d=json.loads(l[6:])
                if "result" in d or "error" in d: return d
            except: pass
    try: return json.loads(t)
    except: return {"raw":t}
sid,_=post({"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"cli","version":"1"}}})
post({"jsonrpc":"2.0","method":"notifications/initialized"},sid)
if tool=="LIST":
    d=parse(post({"jsonrpc":"2.0","id":2,"method":"tools/list"},sid)[1])
    for t in d["result"]["tools"]: print(t["name"],"|",json.dumps(t["inputSchema"].get("properties",{}))[:200])
else:
    d=parse(post({"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":tool,"arguments":json.loads(args)}},sid)[1])
    r=d.get("result",d)
    print("\n".join(c.get("text","") for c in r.get("content",[])) if isinstance(r,dict) and "content" in r else json.dumps(d))
