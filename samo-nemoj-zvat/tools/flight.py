"""flight.py [out.png]: the slow motion and the crash, measured: per 0.1 s the level of the mix, of all effects and of voices, and the effects in four bands (deep 40-250, shout 250-900, middle 900-2500, crunch 2500-9000 Hz); the peaks after the landing (20 ms); out.png = spectrum over time from 0.4 s before `fling` to `k10`"""
import json, re, subprocess, sys, numpy as np
from PIL import Image, ImageDraw
Z = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing.js").read())[1]); C, T = Z["cues"], Z["lines"]; SR = 48000
L = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(float)
vo, fx, mx = [L(f"assets/audio/{n}.wav") for n in ("vo", "fx", "mix")]; d = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-6)
def bp(x, lo, hi): k = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); k[(f < lo) | (f >= hi)] = 0; return np.fft.irfft(k, len(x))
B = [(40, 250), (250, 900), (900, 2500), (2500, 9000)]; fb = [bp(fx, *b) for b in B]; print("   t    mix   fx  voice | deep shout  mid crunch")
t = C["fling"] - .1; last = None
while t < C["k10"]:
    s = slice(int(t * SR), int((t + .1) * SR)); mark = " ".join(k for k in ("fling", "slow", "land", "thud1", "thud2", "thud3", "slip") if t <= C[k] < t + .1) + (" l9b" if T["l9b"]["start"] < t + .05 < T["l9b"]["end"] else "") + (" l9" if T["l9"]["start"] < t + .05 < T["l9"]["end"] else "")
    print(f"{t:6.2f} {d(mx[s]):5.1f} {d(fx[s]):5.1f} {max(-60, d(vo[s])):5.0f} |" + " ".join(f"{d(b[s]):5.0f}" for b in fb), mark); t += .1
h = int(.01 * SR); a = int((C["land"] - .06) * SR); r = [d(mx[a + i * h:a + i * h + 2 * h]) for i in range(60)]; print("crash, 20 ms every 10 ms:", " ".join(f"{(a + i * h) / SR - C['land']:+.2f}:{v:.0f}" for i, v in enumerate(r)))
pk = [(round((a + i * h) / SR - C["land"] + .01, 2), round(r[i], 1)) for i in range(2, 58) if r[i] == max(r[i - 2:i + 3])]; print("peaks:", pk)
n = 4800; g = np.median([d(mx[i:i + n]) - d((vo + fx)[i:i + n]) for i in range(0, min(len(mx), len(vo)) - n, n)]); w = 480; q = [(round(i / SR, 2), round(d((vo + fx)[i:i + w]) + g - d(mx[i:i + w]), 1)) for i in range(int((C["halo"] - .1) * SR), int(C["k10"] * SR), w)]; print(f"master gain {g:.1f} dB; the limiter takes (10 ms):", "HALO!", max(v for t, v in q if t < C["slow"]), "| flight", max(v for t, v in q if C["slow"] <= t < C["land"] - .02), "| crash", max(v for t, v in q if t >= C["land"]))
kw = np.fft.rfft(mx); f = np.fft.rfftfreq(len(mx), 1 / SR); y = np.fft.irfft(kw * np.sqrt((1 + (f / 1500) ** 2 * 10 ** .4) / (1 + (f / 1500) ** 2)) * f ** 2 / (f ** 2 + 38 ** 2), len(mx)); ph = bp(mx, 280, 9000); print("as heard (K-weighted) / out of a phone (280 Hz up), per 0.1 s from slow:", " ".join(f"{d(y[int(t * SR):int((t + .1) * SR)]):.0f}/{d(ph[int(t * SR):int((t + .1) * SR)]):.0f}" + ("|" if abs(t + .1 - C["land"]) < .05 else "") for t in np.arange(C["land"] - 1.8, C["land"] + .55, .1)))
if len(sys.argv) > 1:
    t0, t1 = C["fling"] - .4, C["k10"]; W, H, n = 1500, 520, 2048; w = np.hanning(n); I = Image.new("RGB", (W, 2 * H + 40), "#111"); D = ImageDraw.Draw(I)
    for j, (x, nm) in enumerate(((mx, "mix"), (fx, "effects only"))):
        ce = np.linspace(t0, t1, W); X = np.array([np.abs(np.fft.rfft(x[int(c * SR) - n // 2:int(c * SR) + n // 2] * w)) for c in ce]).T; f = np.fft.rfftfreq(n, 1 / SR); ys = np.geomspace(60, 10000, H)[::-1]; X = 20 * np.log10(X[np.searchsorted(f, ys)] + 1e-3); X = np.uint8(np.clip((X - X.max() + 62) / 62 * 255, 0, 255)); I.paste(Image.fromarray(X), (0, 20 + j * (H + 20)))
        D.text((4, 4 + j * (H + 20)), nm + "   (60 Hz - 10 kHz, log)", fill="#fff")
        for k in ("fling", "slow", "land", "thud1", "thud2", "thud3", "slip"): q = (C[k] - t0) / (t1 - t0) * W; D.line([(q, 20 + j * (H + 20)), (q, H + 20 + j * (H + 20))], fill="#f55"); D.text((q + 2, 24 + j * (H + 20) + 12 * (["fling", "slow", "land", "thud1", "thud2", "thud3", "slip"].index(k) % 4)), k, fill="#f99")
        for hz in (100, 300, 1000, 3000): q = 20 + j * (H + 20) + int(np.argmin(np.abs(ys - hz))); D.text((2, q - 6), str(hz), fill="#8cf")
    I.save(sys.argv[1])
