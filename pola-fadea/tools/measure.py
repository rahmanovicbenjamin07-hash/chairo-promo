#!/usr/bin/env python3
"""Round 4: prosody numbers per take (nothing is heard): speech span (-45 dB), inner gaps >= 0.12 s, median F0 and p5-p95 range
in semitones (simple YIN on voiced 40 ms frames, 60-400 Hz), F0 sd (st), speech-frame energy sd (dB), the F0 shape in thirds.
    python3 tools/measure.py file.mp3 [...]"""
import sys, subprocess, numpy as np
SR = 16000
def load(f):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
def yin(fr, lo=60, hi=400, th=0.15):
    W = len(fr) // 2; tmax = SR // lo; tmin = SR // hi
    d = np.array([np.sum((fr[:W] - fr[t:t + W]) ** 2) for t in range(tmax + 1)])
    c = d[1:] * np.arange(1, tmax + 1) / (np.cumsum(d[1:]) + 1e-12); c = np.concatenate([[1], c])
    for t in range(tmin, tmax):
        if c[t] < th:
            while t + 1 < tmax and c[t + 1] < c[t]: t += 1
            return SR / t
    return None
for f in sys.argv[1:]:
    x = load(f); hop = 160
    db = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + 320] ** 2)) + 1e-9) for i in range(0, len(x) - 320, hop)])
    on = np.where(db > -45)[0]
    if not len(on): print(f, "silent"); continue
    a, b = on[0], on[-1]
    gaps, run = [], 0
    for k in range(a, b + 1):
        if db[k] < -40: run += 1
        else:
            if run >= 12: gaps.append(f"{(k - run) / 100:.2f}+{run / 100:.2f}")
            run = 0
    f0 = []
    for k in range(a, b + 1):
        if db[k] < -32: continue
        i = k * hop; fr = x[i:i + 800]
        if len(fr) < 800: break
        p = yin(fr)
        if p: f0.append((k, p))
    if len(f0) < 5: print(f, "no f0"); continue
    ks, ps = np.array([k for k, _ in f0]), np.array([p for _, p in f0])
    med = np.median(ps); st = 12 * np.log2(ps / med)
    thirds = [np.median(ps[(ks >= a + (b - a) * q / 3) & (ks < a + (b - a) * (q + 1) / 3)]) if np.any((ks >= a + (b - a) * q / 3) & (ks < a + (b - a) * (q + 1) / 3)) else 0 for q in range(3)]
    e = db[a:b + 1]; e = e[e > -45]
    print(f"{f.split('/candidates/')[-1]:42s} speech {a/100:.2f}-{b/100:.2f} ({(b-a)/100:.2f}s)  F0 med {med:5.0f}  range {np.percentile(st,95)-np.percentile(st,5):4.1f}st  sd {np.std(st):3.1f}st  E-sd {np.std(e):3.1f}dB  shape {thirds[0]:.0f}/{thirds[1]:.0f}/{thirds[2]:.0f}  gaps {' '.join(gaps) or '-'}")
