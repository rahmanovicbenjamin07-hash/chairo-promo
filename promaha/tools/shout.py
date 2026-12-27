"""tools/shout.py: "VRATAAA!" for the choir, from free edge voices. The stressed first vowel of "Vrata!" (loud, steady) is held as the last one
   (pitch-synchronous overlap-add, its own pitch line, no slowing down), so it sounds shouted and not like a slowed robot. → assets/vo-choir/<id>.wav + .json"""
import subprocess, json, os, sys, numpy as np
SR = 48000; D = "assets/vo-choir"; os.makedirs(D, exist_ok=True)
def load(f): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
def f0(s):
    s = s - s.mean(); n = len(s); X = np.fft.rfft(s, 2 * n); ac = np.fft.irfft(np.abs(X) ** 2)[:n]; a, b = SR // 420, SR // 70; k = a + int(np.argmax(ac[a:b])); return k, ac[k] / (ac[0] + 1e-9)
def marks(x, a, b):
    """pitch marks on the biggest peak of every period between samples a and b"""
    out = []; i = a; W = int(.03 * SR); p, _ = f0(x[a:a + W]); i = a + int(np.argmax(x[a:a + p]))
    while i < b - W:
        q, v = f0(x[max(0, i - W // 2):i + W // 2]); p = q if v > .4 and .7 < q / p < 1.4 else p; out.append((i, p)); j = i + int(p * .75); i = j + int(np.argmax(x[j:j + int(p * .5)]))
    return out
def grain(x, m, p):
    h = int(p * 1.05); s = x[m - h:m + h]; return s * np.hanning(len(s)), h
def psola(x, mk, dur, pitch, pick, seed):
    g = np.random.default_rng(seed); y = np.zeros(int((dur + .1) * SR)); t = 0.012
    while t < dur:
        u = t / dur; m, p = mk[min(len(mk) - 1, max(0, int(round(pick(u) * (len(mk) - 1)))))]; s, h = grain(x, m, p); f = pitch(u) * (1 + .008 * g.standard_normal()); i = int(t * SR) - h
        if i >= 0: y[i:i + len(s)] += s[:len(y) - i] * (1 + .05 * g.standard_normal())
        t += 1 / f
    return y[:int(dur * SR)]
def tri(v): v = v % 2; return v if v < 1 else 2 - v
def raw(voice, rate, pitch):
    f = f"{D}/raw-{voice}{rate}{pitch}"
    if not os.path.exists(f + ".mp3"): subprocess.run(["python3", "tools/tts.py", voice, rate, f + ".mp3", f + ".json", "Vrata!"], env={**os.environ, "TTS_PITCH": pitch}, check=True)
    return load(f + ".mp3")
def env(x, h): return np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(0, len(x) - h, h)])
def split(x, h):
    r = env(x, h); a = np.where(r > r.max() * .012)[0][0]; pk = a + int(np.argmax(r[a:a + 60])); e = pk
    while r[e] > r.max() * .2: e += 1
    b = e + int(np.argmin(r[e:e + 9])); c = b
    while r[c] < r[b] * 2 + r.max() * .015: c += 1
    return a, pk, e, c      # onset, loudest, end of the stressed vowel, release of the t
def make(id, voice, pitch, P0, hold, seed):
    h = int(.005 * SR); x = raw(voice, "+0%", pitch); a, pk, e, c = split(x, h); v = a
    while f0(x[v * h:v * h + int(.03 * SR)])[1] < .55: v += 1
    mk = marks(x, v * h, (e + 1) * h); src = [m - v * h for m, _ in mk]; dur = (e - v) * h / SR
    def at(u): return np.searchsorted(src, u * dur * SR) / max(1, len(mk) - 1)
    f_ = SR / np.array([p for _, p in mk]); top = np.median(f_[len(f_) // 2:])
    one = psola(x, mk, dur, lambda u: P0 * np.clip(f_[min(len(f_) - 1, int(u * len(f_)))] / top, .72, 1.05), at, seed)
    head = x[max(0, a - 1) * h:v * h + int(.012 * SR)]; tt = x[(e - 1) * h:(c + 5) * h]
    X = raw(voice, "-50%", pitch); A, PK, E_, _ = split(X, h); m0 = marks(X, (A + int((E_ - A) * .45)) * h, (E_ - 4) * h)
    held = psola(X, m0, hold, lambda u: P0 * (1.02 + .10 * np.sin(np.pi * min(1, u * 1.5)) - .20 * max(0, u - .62) / .38 + .012 * np.sin(u * hold * 2 * np.pi * 6)), lambda u: .15 + .7 * tri(u * hold / .19), seed + 1)
    n = len(held); held *= np.interp(np.arange(n) / n, [0, .05, .55, .85, 1], [.5, 1, 1, .7, 0]); k = np.sqrt(np.mean(one[len(one) // 2:] ** 2)); q = k / np.sqrt(np.mean(x[(pk - 6) * h:(pk + 6) * h] ** 2)); held *= 1.1 * k / np.sqrt(np.mean(held[: n // 2] ** 2))
    def cat(p, z, o): o = int(o * SR); w = np.linspace(0, 1, o); return np.concatenate([p[:-o], p[-o:] * (1 - w) + z[:o] * w, z[o:]])
    y = cat(cat(cat(head * q * 1.4, one, .01), tt * q * 1.5, .006), held, .012); y = y / np.abs(y).max() * .7
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", f"{D}/{id}.wav"], input=y.astype(np.float32).tobytes(), check=True)
    json.dump({"words": [[0.0, len(y) / SR, "Vrata"]]}, open(f"{D}/{id}.json", "w")); print(id, round(len(y) / SR, 3), "vowel from", round(len(y) / SR - hold, 3))
G, S, N = "bs-BA-GoranNeural", "hr-HR-SreckoNeural", "sl-SI-RokNeural"
make("l3a", G, "+0Hz", 205, .52, 1); make("l3b", S, "+20Hz", 292, .50, 2); make("l3c", N, "+0Hz", 238, .54, 3)
make("l14a", G, "+0Hz", 222, .66, 4); make("l14b", S, "+20Hz", 318, .64, 5); make("l14c", N, "+0Hz", 256, .68, 6)
make("l14d", S, "+44Hz", 366, .60, 7)   # Haris joins in the second time
