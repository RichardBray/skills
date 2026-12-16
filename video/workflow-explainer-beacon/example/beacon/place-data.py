"""Placement data for one 3D-intro video (round 1/2 pipeline), read by place.js.

  python3 place-data.py files <folder> hook setup ask s3 s4 verdict
      Writes <folder>/gen/import-files.json (hook clip, s1..s5 bases, every layer, voices, music.mp3)
      and prints it as JSON for media_import (at: 1000).

  python3 place-data.py js <folder> <config.json>
      config: {"assets": [...], "stage": [...]   # from the media_import result, in file order
               "T0": 725, "LEN": [...6], "VO": [...6], "vo": ["hook", ...6 names],
               "hl": {"2": [end, dur], ...}, "marker": [[scene, t], ...], "success": [[scene, t]],
               "who": {"5": ["s"]}, "hookwho": [tA, tB, tD, whip], "jingle": t, "section": "17 ..."}
      Writes <folder>/gen/place-run.js = "const P=...;" + place.js. Paste it into one Beacon `script` call.
Layers pop with a click except `head` and `hl`; ids listed in `who` get a swish instead.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def files(D, names):
    SC = json.load(open(D + 'scenes.json'))
    f = [D + 'intro/hook-v1.mp4'] + [D + f's{i}-base.png' for i in range(1, 6)]
    for s in SC[1:]:
        f += [D + f"s{s['i']}-{l['id']}.png" for l in s['layers']]
    f += [D + f'voices/t_{n}.mp3' for n in names] + [D + 'music.mp3']
    json.dump(f, open(D + 'gen/import-files.json', 'w'))
    return f


def js(D, c):
    f = json.load(open(D + 'gen/import-files.json'))
    A = dict(zip(f, c['assets']))
    starts, t = [], c['T0']
    for L in c['LEN']:
        starts.append(round(t, 3)); t += L
    SC = json.load(open(D + 'scenes.json'))
    layers = []
    for s in SC[1:]:
        i = s['i']; rects = {r[0]: r[1:] for r in json.load(open(D + f'rects-s{i}.json'))}
        for l in s['layers']:
            x, y, w, h = rects[l['id']]
            layers.append({"s": i, "id": l['id'], "asset": A[D + f"s{i}-{l['id']}.png"], "st": round(starts[i] + l['d'], 3),
                           "x": round(x + w / 2 - 540, 2), "y": round(960 - (y + h / 2), 2), "w": w})
    who = c.get('who', {})
    pop = {str(s['i']): [l['id'] for l in s['layers'] if l['id'] not in ('hl', 'head') and l['id'] not in who.get(str(s['i']), [])] for s in SC[1:]}
    P = dict(T0=c['T0'], END=round(t, 3), starts=starts, LEN=c['LEN'], stage=c['stage'],
             vo=[{"a": A[D + f'voices/t_{n}.mp3'], "d": d} for n, d in zip(c['vo'], c['VO'])],
             hook=A[D + 'intro/hook-v1.mp4'], base=[A[D + f's{i}-base.png'] for i in range(1, 6)], layers=layers,
             music=A[D + 'music.mp3'], hl=c['hl'], marker=c['marker'], success=c.get('success', []), pop=pop, who=who,
             hookwho=c['hookwho'], jingle=c['jingle'], jdur=2.0, section=c['section'])
    open(D + 'gen/place-run.js', 'w').write("const P=" + json.dumps(P) + ";\n" + open(os.path.join(HERE, 'place.js')).read())
    print(starts, round(t, 3), len(layers))


if __name__ == '__main__':
    mode, D = sys.argv[1], os.path.join(os.path.abspath(sys.argv[2]), '')
    os.makedirs(D + 'gen', exist_ok=True)
    if mode == 'files':
        print(json.dumps(files(D, sys.argv[3:])))
    else:
        js(D, json.load(open(sys.argv[3])))
