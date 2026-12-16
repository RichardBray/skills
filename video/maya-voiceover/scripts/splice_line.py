#!/usr/bin/env python3
"""Replace one sentence in a voiceover take with a re-recorded line.

usage: splice_line.py TAKE LINE "first words of sentence" "first words of next sentence" OUT
Use "END" as the next-sentence argument when replacing the last sentence.
"""
import json, os, re, subprocess, sys, tempfile

MODEL = os.path.expanduser("~/.cache/whisper/ggml-base.en.bin")
FADE = 0.02


def run(*a):
    return subprocess.run(a, capture_output=True, text=True, check=True)


def wav(src, dst):
    run("ffmpeg", "-v", "error", "-y", "-i", src, "-ar", "16000", "-ac", "1", dst)


def duration(f):
    return float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f).stdout)


def words(w, tmp):
    out = os.path.join(tmp, "w")
    run("whisper-cli", "-m", MODEL, "-f", w, "-ml", "1", "-oj", "-of", out, "-np")
    segs = json.load(open(out + ".json"))["transcription"]
    res = []
    for s in segs:
        t = re.sub(r"[^a-z']", "", s["text"].lower())
        if t:
            res.append((t, s["offsets"]["from"] / 1000, s["offsets"]["to"] / 1000))
    return res


def silences(w, noise="-38dB", d="0.15"):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", w, "-af", f"silencedetect=noise={noise}:d={d}", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    return list(zip(starts, ends))


def find(ws, phrase):
    # Whisper splits contractions ("They" + "'re"), so match on letters joined across consecutive tokens.
    target = re.sub(r"[^a-z]", "", phrase.lower())
    for i in range(len(ws)):
        acc = ""
        for j in range(i, len(ws)):
            acc += re.sub(r"[^a-z]", "", ws[j][0])
            if acc == target:
                return ws[i][1]
            if not target.startswith(acc):
                break
    sys.exit(f"could not find '{phrase}' in the take")


def pause_around(sil, t):
    best = min(sil, key=lambda s: min(abs(s[1] - t), abs(s[0] - t)))
    return best


def mean_db(f, ss=None, t=None):
    a = ["ffmpeg", "-hide_banner"] + (["-ss", str(ss), "-t", str(t)] if ss is not None else []) + ["-i", f, "-af", "volumedetect", "-f", "null", "-"]
    err = subprocess.run(a, capture_output=True, text=True).stderr
    return float(re.search(r"mean_volume: (-?[\d.]+) dB", err).group(1))


def main():
    take, line, first, nxt, out = sys.argv[1:6]
    tmp = tempfile.mkdtemp()
    tw, lw = os.path.join(tmp, "take.wav"), os.path.join(tmp, "line.wav")
    wav(take, tw); wav(line, lw)
    ws = words(tw, tmp)
    sil = silences(tw, d="0.25")

    s_start = find(ws, first)
    p0 = pause_around(sil, s_start)
    cut_in = p0[1] - 0.09
    if nxt == "END":
        cut_out = duration(take)
    else:
        n_start = find(ws, nxt)
        p1 = pause_around(sil, n_start)
        cut_out = p1[0] + 0.07

    lsil = silences(lw)
    l_end_total = duration(line)
    l_start = lsil[0][1] - 0.05 if lsil and lsil[0][0] < 0.05 else 0.03
    l_end = lsil[-1][0] + 0.05 if lsil and lsil[-1][1] >= l_end_total - 0.05 else l_end_total
    gain = mean_db(tw, cut_in, cut_out - cut_in) - mean_db(lw, l_start, l_end - l_start)

    ln = l_end - l_start
    fc = (f"[0]atrim=0:{cut_in},asetpts=N/SR/TB,afade=t=out:st={cut_in - FADE}:d={FADE}[a];"
          f"[1]atrim={l_start}:{l_end},asetpts=N/SR/TB,volume={gain:.2f}dB,afade=t=in:d={FADE},afade=t=out:st={ln - FADE}:d={FADE}[b];")
    if nxt == "END":
        fc += "[a][b]concat=n=2:v=0:a=1,asetnsamples=n=1152:p=0"
    else:
        fc += f"[0]atrim=start={cut_out},asetpts=N/SR/TB,afade=t=in:d={FADE}[c];[a][b][c]concat=n=3:v=0:a=1,asetnsamples=n=1152:p=0"
    run("ffmpeg", "-v", "error", "-y", "-i", take, "-i", line, "-filter_complex", fc, "-c:a", "libmp3lame", "-b:a", "192k", out)
    print(f"replaced {cut_in:.2f}-{cut_out:.2f}s with line {l_start:.2f}-{l_end:.2f}s at {gain:+.1f} dB -> {out}")


if __name__ == "__main__":
    main()
