"""gaps.py [mix.wav | film.mp4]: the finished mix between the lines: RMS (dB) of every gap in 0.1 s steps; every hole > 0.4 s under -45 dB; clicks (one-sample jumps that no neighbour explains)"""
import json, re, subprocess, sys, numpy as np
SR = 48000; f = sys.argv[1] if len(sys.argv) > 1 else "assets/audio/mix.wav"
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32); T = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing.js").read())[1]); k_ = T.get("speed", 1) or 1; T["total"] /= k_; T["lines"] = {i: dict(v, start=v["start"] / k_, end=v["end"] / k_) for i, v in T["lines"].items()}
d = lambda v: 20 * np.log10(max(1e-6, np.sqrt(np.mean(v ** 2)))); l = [("start", dict(start=0, end=0))] + list(T["lines"].items()) + [("end", dict(start=T["total"], end=0))]
for (a, p), (b, q) in zip(l, l[1:]):
    if q["start"] - p["end"] > .15: print(f"{a}->{b} {p['end']:.2f}-{q['start']:.2f}:", " ".join(f"{d(x[int(t * SR):int((t + .1) * SR)]):.0f}" for t in np.arange(p["end"], q["start"] - .05, .1)))
h = SR // 20; r = [d(x[i:i + h]) for i in range(0, len(x) - h, h)]; i = 0; holes = []
while i < len(r):
    j = i
    while j < len(r) and r[j] < -45: j += 1
    if j - i > 8: holes.append((i / 20, j / 20))
    i = max(j, i + 1)
print("quietest 50 ms", round(min(r[:-8])), "p5/p50 dB", [round(float(np.percentile(r, p))) for p in (5, 50)], "| holes > 0.4 s under -45 dB:", holes)
dd = np.abs(np.diff(x, 2)); loc = np.sqrt(np.convolve(dd ** 2, np.ones(960) / 960, "same")) + 1e-5; c = np.where((dd > .05) & (dd / loc > 14))[0]; o = []
for i in c:
    if not o or i / SR - o[-1] > .02: o.append(round(i / SR, 3))
print("possible clicks:", o)
