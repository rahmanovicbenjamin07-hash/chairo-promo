"""tools/cry.py in.mp3 out.wav out.json len "x:hz x:hz …" [from-to] : one short shout or groan out of a flat free voice. TD-PSOLA: the voice's own periods are laid out again, longer (len = s of the whole word, before the film's 1.2x) and on a new melody (x = 0…1 of the word).
from-to (0…1) = only this part is stretched (the long vowel); the rest keeps its speed. One word, one start time."""
import sys, json, subprocess, numpy as np, wave
SR = 48000; f, o, js, D, mel = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), [tuple(map(float, p.split(":"))) for p in sys.argv[5].split()]
va, vb = map(float, (sys.argv[6] if len(sys.argv) > 6 else "0-1").split("-"))
y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(float)
n = 480; e = np.array([np.sqrt(np.mean(y[i:i + n] ** 2)) for i in range(0, len(y) - n, n)]); on = np.where(e > .03 * e.max())[0]; y = y[max(0, on[0] - 1) * n:(on[-1] + 2) * n]; N = len(y)
# pitch every 5 ms: 70 … 420 Hz, unvoiced = keep the last one
h = 240; W = 2400; P = []; last = SR / 130
for i in range(0, N, h):
    x = y[max(0, i - W // 2):i + W // 2]
    if len(x) > W // 2 and np.abs(x).max() > .02:
        x = x - x.mean(); F = np.fft.rfft(x, 8192); c = np.fft.irfft(np.abs(F) ** 2)[:SR // 70 + 1]; lo = SR // 420; c = c / (c[0] + 1e-9); k = lo + int(np.argmax(c[lo:] * (1 - .00025 * np.arange(len(c) - lo))))
        if c[k] > .4 and .6 < k / last < 1.65 or (c[k] > .7): last = k
    P.append(last)
P = np.convolve(np.pad(P, 2, mode="edge"), np.ones(5) / 5, "valid"); per = lambda s: np.interp(s, np.arange(len(P)) * h, P)
# marks: the strongest peak near every period
m = [int(np.argmax(y[:int(per(0))]))]
while m[-1] + 1.5 * per(m[-1]) < N:
    p = per(m[-1]); a = int(m[-1] + .78 * p); b = int(m[-1] + 1.22 * p); m.append(a + int(np.argmax(y[a:b])))
m = np.array(m); L = int(D * SR); keep = N * (1 - (vb - va)); k = (L - keep) / (N * (vb - va)); ta = va * N; tb = ta + N * (vb - va) * k
src = lambda t: t if t < ta else va * N + (t - ta) / k if t < tb else vb * N + (t - tb)
out = np.zeros(L + 4800); w = np.zeros(L + 4800); t = float(m[0]); mx, mh = zip(*mel)
while t < L - 10:
    j = int(np.argmin(np.abs(m - src(t)))); c = m[j]; p = int(per(c)); q = SR / np.interp(t / L, mx, mh); a, b = max(0, c - p), min(N, c + p); g = y[a:b] * np.hanning(2 * p + 1)[a - c + p:b - c + p]; i = int(t) - (c - a)
    if i >= 0: out[i:i + len(g)] += g[:max(0, len(out) - i)]
    t += q
out = out[:L]; out[-int(.07 * SR):] *= np.linspace(1, 0, int(.07 * SR)) ** 1.5; out[:96] *= np.linspace(0, 1, 96); out *= .7 / np.abs(out).max(); z = np.concatenate([np.zeros(960), out, np.zeros(4800)])
with wave.open(o, "wb") as v: v.setnchannels(1); v.setsampwidth(2); v.setframerate(SR); v.writeframes((z * 32767).astype(np.int16).tobytes())
json.dump({"words": [[.02, .02 + D, "x"]]}, open(js, "w"))
