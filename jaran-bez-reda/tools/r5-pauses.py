#!/usr/bin/env python3
"""Round 5: inner pauses per line, before (the picked raw take) and after (the line's span in assets/audio/vo.wav, i.e. after
atempo 1.1, EQ, squeeze, levelling). A pause = a run of 10 ms frames whose peak is under -40 dBFS, inside the speech (first to last
frame over -40). Prints the longest pause and every pause >= 0.06 s, plus the gap before "brate" where the line has one
(Scribe word times in the take, the silent run between the previous word and "brate").   python3 tools/r5-pauses.py"""
import json, subprocess, numpy as np, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(f, a=None, b=None):
    args = ["ffmpeg", "-v", "error"] + (["-ss", str(a), "-to", str(b)] if a is not None else []) + ["-i", f, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(args, capture_output=True).stdout, dtype=np.float32)
def pauses(x):
    pk = np.array([20 * np.log10(np.max(np.abs(x[i:i + 480])) + 1e-9) for i in range(0, len(x) - 480, 480)])
    on = np.where(pk > -40)[0]
    if not len(on): return []
    a, b = on[0], on[-1]; out, k = [], a
    while k <= b:
        if pk[k] <= -40:
            g = k
            while g <= b and pk[g] <= -40: g += 1
            out.append((round(k / 100, 2), round((g - k) / 100, 2))); k = g
        else: k += 1
    return out
T = open(f"{ROOT}/timing.js").read(); T = json.loads(re.search(r"window\.Z\.T = (\{.*\});", T).group(1))
for lid, ln in T["lines"].items():
    if lid.startswith("fx"): continue
    raw, film = pauses(load(f"{ROOT}/snimak/r5/{lid}.mp3")), pauses(load(f"{ROOT}/assets/audio/vo.wav", ln["start"], ln["end"]))
    f = lambda P: (f"max {max([d for _, d in P], default=0):.2f}  [" + ", ".join(f"{t:.2f}+{d:.2f}" for t, d in P if d >= 0.06) + "]")
    print(f"{lid}  raw {f(raw)}   film {f(film)}")
