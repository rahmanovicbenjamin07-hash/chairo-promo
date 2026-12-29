"""quiet.py: measured quiet between replies in vo.wav (below -40 dB of its loudest 20 ms) and F0 per speaker"""
import json, re, subprocess, numpy as np
T = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing.js").read())[1]); SR = 48000; k_ = T.get("speed", 1) or 1; T["lines"] = {i: dict(v, start=v["start"] / k_, end=v["end"] / k_) for i, v in T["lines"].items()}
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "assets/audio/vo.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
h = SR // 100; r = np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(0, len(x) - h, h)]); on = r > r.max() * 10 ** (-32 / 20)
L = list(T["lines"].items())
for (a, p), (b, q) in zip(L, L[1:]):
    if q["start"] < p["end"]: continue
    m = int((p["end"] + p["start"]) * 50); n = int((q["end"] + q["start"]) * 50); seg = on[m:n]; k = 0; best = 0
    i0 = m + max([i for i in range(int(p["end"] * 100) - m + 3) if i < len(seg) and seg[i]] or [0]); i1 = next((m + i for i in range(int(p["end"] * 100) - m, len(seg)) if i > i0 - m and seg[i]), i0)
    print(f"{a}->{b} {(i1 - i0 - 1) / 100:.2f}", end="  ")
print()
def f0(y):
    o = []
    for i in range(0, len(y) - 2048, 960):
        s = y[i:i + 2048] * np.hanning(2048)
        if np.sqrt(np.mean(s ** 2)) < 0.02: continue
        c = np.fft.irfft(np.abs(np.fft.rfft(s, 8192)) ** 2); lo, hi = SR // 320, SR // 65; k = lo + np.argmax(c[lo:hi]);
        if c[k] > 0.45 * c[0]: o.append(SR / k)
    return np.median(o) if o else 0
for k, v in L: print(k, round(f0(x[int(v["start"] * SR):int(v["end"] * SR)])), end="  ")
print()
