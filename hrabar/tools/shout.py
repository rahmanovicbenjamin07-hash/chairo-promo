"""tools/shout.py: "KENANEEE!" from the free Goran voice (method: ../promaha/tools/shout.py). The word is spoken once ("Kenane!"), every voiced period is laid down again on a higher pitch line,
   and the last vowel is held (its own periods, back and forth), so it is a shout and not a slowed-down robot. → assets/vo/l8-shout.wav + .json   python3 tools/shout.py [P0 Hz] [hold s] [out id]"""
import subprocess, json, os, sys, numpy as np
SR = 48000; P0 = float(sys.argv[1]) if len(sys.argv) > 1 else 300; HOLD = float(sys.argv[2]) if len(sys.argv) > 2 else .62; ID = sys.argv[3] if len(sys.argv) > 3 else "l8-shout"
SAY = sys.argv[4] if len(sys.argv) > 4 else "Kenane!"; RATE = sys.argv[5] if len(sys.argv) > 5 else "-10%"; PT = "+40Hz"; f = f"assets/vo/raw-{SAY.strip('!')}{RATE}{PT}"
if not os.path.exists(f + ".mp3"): subprocess.run(["python3", "tools/tts.py", "bs-BA-GoranNeural", RATE, f + ".mp3", f + ".json", SAY], env={**os.environ, "TTS_PITCH": PT}, check=True)
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f + ".mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float); h = int(.005 * SR)
r = np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(0, len(x) - h, h)]); on = np.where(r > r.max() * .02)[0]; a, b = on[0], on[-1]
def f0(s):
    s = s - s.mean(); n = len(s); X = np.fft.rfft(s, 2 * n); ac = np.fft.irfft(np.abs(X) ** 2)[:n]; lo, hi = SR // 420, SR // 80; k = lo + int(np.argmax(ac[lo:hi])); return k, ac[k] / (ac[0] + 1e-9)
v = a
while f0(x[v * h:v * h + int(.03 * SR)])[1] < .6: v += 1
W = int(.03 * SR); mk = []; p, _ = f0(x[v * h:v * h + W]); i = v * h + int(np.argmax(x[v * h:v * h + p]))
while i < b * h - W:
    q, c = f0(x[max(0, i - W // 2):i + W // 2]); p = q if c > .4 and .7 < q / p < 1.4 else p; mk.append((i, p)); j = i + int(p * .75); i = j + int(np.argmax(x[j:j + int(p * .5)]))
mk = np.array(mk); T = (mk[:, 0] - v * h) / SR; end = T[-1]
# the last vowel: AT = where in the voiced part it is held; every held period gets the same level
FR = float(os.environ.get("AT", .9)); rm = lambda s: np.sqrt(np.mean(x[max(0, int((v * h) + s * SR) - h * 2):int((v * h) + s * SR) + h * 2] ** 2)); pk = end * FR; lo, hi = pk - .012, pk + .012; ref = np.sqrt(np.mean(x[int(v * h + .3 * end * SR):int(v * h + .8 * end * SR)] ** 2))
rng = np.random.default_rng(3); dur = pk + HOLD; y = np.zeros(int((dur + .12) * SR)); t = .012; tri = lambda u: (u % 2) if (u % 2) < 1 else 2 - (u % 2)
while t < dur:
    s = t if t < pk else lo + (hi - lo) * tri((t - pk) / .09 + .5); k = int(np.argmin(np.abs(T - s))); m, p = mk[k]; hh = int(p * 1.05); gr = x[m - hh:m + hh] * np.hanning(2 * hh); gr = gr * (ref / np.sqrt(np.mean(x[m - hh:m + hh] ** 2)) if t >= pk else np.interp(t / pk, [.8, 1], [1, ref / np.sqrt(np.mean(x[m - hh:m + hh] ** 2))]))
    u = (t - pk) / HOLD; pit = P0 * (np.interp(t / pk, [0, .35, 1], [.82, .9, 1.06]) if t < pk else 1.06 + .08 * np.sin(np.pi * min(1, u * 1.4)) - .16 * max(0, u - .7) / .3 + .012 * np.sin((t - pk) * 2 * np.pi * 5.6)) * (1 + .007 * rng.standard_normal())
    vol = 1 if t < pk else np.interp(u, [0, .1, .7, 1], [1, 1.15, 1, .1]); q = int(t * SR) - hh
    if q >= 0: y[q:q + 2 * hh] += gr * vol
    t += 1 / pit
hd = x[max(0, a - 1) * h:v * h + int(.012 * SR)].copy(); o = int(.01 * SR); hd[:-o] *= float(os.environ.get("HEAD", 1));   # HEAD = louder first consonant
w = np.linspace(0, 1, o); y = np.concatenate([hd[:-o], hd[-o:] * (1 - w) + y[:o] * w, y[o:int(dur * SR)]]); y = y / np.abs(y).max() * .7
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", f"assets/vo/{ID}.wav"], input=y.astype(np.float32).tobytes(), check=True)
json.dump({"words": [[0.0, len(y) / SR, "Kenaneee"]]}, open(f"assets/vo/{ID}.json", "w")); print(ID, round(len(y) / SR, 3), "s, last vowel from", round(len(hd) / SR + pk, 3), "voiced end", round(end, 3))
