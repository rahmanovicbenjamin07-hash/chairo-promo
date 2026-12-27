"""top.py: how loud a viewer hears it: K-weighted loudness (LUFS, 0.4 s) of every line and of the main moments in the finished mix, the loudest places, holes and clicks"""
import json, re, subprocess, numpy as np
Z = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing.js").read())[1]); T, C = Z["lines"], Z["cues"]; SR = 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "assets/audio/mix.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(float)
k = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); hs = np.sqrt((1 + (f / 1500) ** 2 * 10 ** .4) / (1 + (f / 1500) ** 2)); hp = f ** 2 / (f ** 2 + 38 ** 2); y = np.fft.irfft(k * hs * hp, len(x))
def ld(w, h=SR // 50): c = np.concatenate([[0], np.cumsum(y ** 2)]); n = int(w * SR); i = np.arange(0, len(y) - n, h); return 10 * np.log10((c[i + n] - c[i]) / n + 1e-12)
m4, m1 = ld(.4), ld(.1); g = lambda d, a, b: round(float(d[max(0, int(a * 50)):max(int(a * 50) + 1, int(b * 50))].max()), 1)
print("lines, loudest 0.4 s:", " ".join(f"{k}:{g(m4, v['start'], max(v['start'] + .02, v['end'] - .4))}" for k, v in T.items()))
print("moments, loudest 0.1 s:", " ".join(f"{k}:{g(m1, C[k] - .02, C[k] + w)}" for k, w in (("stuck", .2), ("push", .3), ("back4", .35), ("dial", .1), ("ring1", .5), ("ring2", .2), ("halo", .4), ("land", .1), ("thud2", .1), ("thud3", .15), ("slip", .1), ("hang", .2), ("crawl", .5), ("tap", .1), ("hug", .4))))
print("quiet after the slipper, 0.1 s steps:", [round(float(m1[int(t * 50)]), 1) for t in np.arange(C["land"] + .5, T["l10"]["start"] + .05, .1)])
o = []; q = m1.copy()
for _ in range(10): i = int(q.argmax()); o.append((round(i / 50, 2), round(float(q[i]), 1))); q[max(0, i - 15):i + 15] = -99
print("loudest 0.1 s:", o)
h = SR // 20; r = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + h] ** 2)) + 1e-9) for i in range(0, len(x) - h, h)]); n = best = at = 0
for i, v in enumerate(r[:-6]):
    n = n + 1 if v < -45 else 0
    if n > best: best, at = n, i
print(f"longest hole under -45 dB: {best / 20:.2f} s" + (f" at {(at - best + 1) / 20:.2f}" if best else ""), "| quietest 50 ms:", round(float(r[:-6].min()), 1))
d = np.abs(np.diff(x)); e = np.convolve(d, np.ones(480) / 480, "same"); j = np.where((d > .12) & (d > 14 * e))[0]; print("steps that could be clicks:", sorted({round(i / SR, 2) for i in j}))
