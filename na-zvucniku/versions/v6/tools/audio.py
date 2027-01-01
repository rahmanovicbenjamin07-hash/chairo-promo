"""audio.py lines|mix plan.json: voice trimming + the mix (voices, real sounds, room tones; no music)."""
import json, subprocess, sys, re, numpy as np
SR = 48000
def load(f):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def save(f, x):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", f], input=x.astype(np.float32).tobytes(), check=True)
db = lambda v: 10 ** (v / 20)
def fade(x, a, b):
    x = x.copy(); n = min(len(x), int(a * SR)); m = min(len(x), int(b * SR))
    if n: x[:n] *= np.linspace(0, 1, n)
    if m: x[-m:] *= np.linspace(1, 0, m)
    return x
def voice(q):
    """trim, shorten inner pauses to q.keep, level; returns the audio and the word starts in it"""
    if q.get("crowd"): return np.zeros(int(q["crowd"] * SR)), [0.0]
    x = load(q["f"] + q.get("ext", ".mp3")); words = [w for w in json.load(open(q["f"] + ".json"))["words"]]
    h = int(0.01 * SR); n = len(x) // h; r = np.array([np.sqrt(np.mean(x[i * h:(i + 1) * h] ** 2)) for i in range(n)]); on = r > r.max() * db(-36)
    idx = np.where(on)[0]; a, b = max(0, idx[0] - q.get("head", 2)), min(n, idx[-1] + q.get("tail", 6)); segs = []; i = a; keepn = int(q["keep"] * 100); st = a
    while i < b:
        if not on[i]:
            j = i
            while j < b and not on[j]: j += 1
            if j < b and j - i > keepn + 2:
                k = keepn // 2; segs.append((st, i + k)); st = j - (keepn - k)
            i = j
        else: i += 1
    segs.append((st, b)); out = [fade(x[s * h:e * h], 0.004, 0.006) for s, e in segs]
    def m(t):
        f = t * 100; acc = 0
        for s, e in segs:
            if f < s: return acc / 100
            if f < e: return (acc + f - s) / 100
            acc += e - s
        return acc / 100
    y = np.concatenate(out); act = y[np.abs(y) > 0.01]; y = y * (db(-19) / np.sqrt(np.mean(act ** 2)))
    k = q.get("tempo", 1); return tempo(y, k), [m(w[0]) / k for w in words]
def tempo(x, k):
    """k times faster, same pitch (ffmpeg atempo)"""
    if abs(k - 1) < 1e-3: return x
    y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={k}", "-f", "f32le", "-"], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).astype(np.float64)
    return y
def ir(sec, seed):
    g = np.random.default_rng(seed); n = int(sec * SR); v = g.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / sec); v = np.convolve(v, np.ones(6) / 6, "same"); v[: int(0.012 * SR)] = 0
    return v / np.sqrt(np.sum(v ** 2))
def wet(x, amt, seed=1):
    r = ir(1.1, seed); n = len(x) + len(r) - 1; N = 1 << int(np.ceil(np.log2(n))); return np.concatenate([x, np.zeros(n - len(x))]) + amt * np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(r, N), N)[:n] * 1.6
def add(bus, x, t, pan=0.0):
    i = int(round(t * SR)); 
    if i < 0: x = x[-i:]; i = 0
    x = x[: max(0, bus.shape[0] - i)]; bus[i:i + len(x), 0] += x * np.cos((pan + 1) * np.pi / 4) * 1.414; bus[i:i + len(x), 1] += x * np.sin((pan + 1) * np.pi / 4) * 1.414
def lufs(f):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[-1]
    return float(re.search(r"I:\s+(-?[\d.]+)", r)[1]), float(re.findall(r"Peak:\s+(-?[\d.]+)", r)[-1])
def band(x, lo, hi):
    k = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(k * (f ** 2 / (f ** 2 + lo ** 2)) * (hi ** 4 / (f ** 4 + hi ** 4)), len(x))
def notch(x, g, f0=2400, w=0.85):
    """a standing dip of g dB around f0 (w octaves each side): room for the consonants without ducking, so the shop can't pump"""
    k = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(k * db(-abs(g) * np.exp(-(np.log2(np.maximum(f, 1) / f0) / w) ** 2 / 1.0)), len(x))
def whisper(y, mixv=0.95):
    """half whispered: the voice's own spectrum envelope (LPC 40) driven by noise, with a little of the real voice left in"""
    n = 1200; hop = n // 2; w = np.hanning(n + 1)[:-1]; out = np.zeros(len(y) + n); g = np.random.default_rng(5); p = 40; x = np.concatenate([y, np.zeros(n)]); prev = np.append(0, x[:-1]); pe = x - 0.9 * prev
    for i in range(0, len(y), hop):
        f = pe[i:i + n] * w; r = np.fft.irfft(np.abs(np.fft.rfft(f, 4096)) ** 2)[:p + 1]
        if r[0] < 1e-7: continue
        r[0] *= 1.0005; a = np.linalg.solve(np.array([[r[abs(j - k)] for k in range(p)] for j in range(p)]), r[1:p + 1]); err = max(1e-12, r[0] - a @ r[1:p + 1])
        H = 1 / np.maximum(1e-4, np.abs(np.fft.rfft(np.concatenate([[1], -a]), 2 * n))); z = np.fft.irfft(np.fft.rfft(g.standard_normal(n) * w, 2 * n) * H)[:n] * np.sqrt(err / n); out[i:i + n] += z * np.sqrt(np.sum(f ** 2) / max(1e-12, np.sum(z ** 2)))
    out = out[:len(y)]; out = out * np.sqrt(np.mean(y ** 2) / np.mean(out ** 2)); return out + mixv * band(y, 220, 7000)
def colour(y, fx):
    """one line can have several, in order: "shout+cut:1.2". cut:t = the voice is over at t s (30 ms fade), the line keeps its length. slap is not here: it goes on its own bus (see below)"""
    for q in [v for v in fx.split("+") if v and not v.startswith("slap")]:
        if q.startswith("cut:"): i = int(float(q[4:]) * SR); n = int(0.03 * SR); y = y.copy(); y[i - n:i] *= np.linspace(1, 0, n); y[i:] = 0
        elif q.startswith("lift:"): a, g = [float(v) for v in q[5:].split(":")]; tt = np.arange(len(y)) / SR; y = y * db(g * np.clip((tt - a) / 0.05, 0, 1))   # lift:t:dB = a swallowed end comes up from t s on
        else: y = colour1(y, q)
    return y
def slaps(y, amt, far=1.0):
    """a shout between houses: two single answers from the fronts (left, right) and a short grey tail; duller than the voice. amt = dB of the first one. Returns [(delay s, pan, audio), ...]"""
    g = np.random.default_rng(3); z = band(y, 260, 2600); o = []
    for d, p, k, n in ((0.105, -0.55, 0, 0.018), (0.19, 0.6, -5, 0.03), (0.31, -0.2, -11, 0.09)):
        r = g.standard_normal(int(n * SR)) * np.exp(-np.arange(int(n * SR)) / SR * 4 / n); r /= np.sqrt(np.sum(r ** 2)); N2 = len(z) + len(r) - 1; N3 = 1 << int(np.ceil(np.log2(N2))); w = np.fft.irfft(np.fft.rfft(z, N3) * np.fft.rfft(r, N3), N3)[:N2]
        o.append((d * far, p, w * np.sqrt(np.mean(y ** 2) / np.mean(w ** 2)) * db(amt + k)))
    return o
def colour1(y, fx):
    """tv = out of a TV set / a stadium speaker, muf = from inside the hair, whis = half whispered, watch = the small speaker on his wrist, close = near and quiet"""
    if fx == "whis": z = whisper(y); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "low":   # na-nulu l9b: said behind his hand: the real voice with breath in it and less chest, still every word
        z = band(y, 190, 8000); w = whisper(y, 0); k = lambda v: v / np.sqrt(np.mean(v ** 2)); z = k(z) + 0.45 * k(w); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx.startswith("cloth"):   # pod-peskirom: he talks through the towel on his face: only the edge goes (from about 2.2 kHz up), cloth:0..1 = how much. Every word stays
        k = float(fx[6:] or 1) if ":" in fx else 1; z = y * (1 - k) + k * (band(y, 40, 2600) + 0.16 * y); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "wall":   # na-zvucniku v5: the same speaker for the real takes (spk turned "krava lizala" into "krama lizao"): less drive, less room, more consonants
        rms = lambda v: np.sqrt(np.mean(v ** 2)); z = band(y, 130, 8500); z = z + 0.55 * band(z, 330, 560) + 0.25 * band(z, 150, 240) + 1.3 * band(z, 1300, 5200) - 0.25 * band(z, 620, 850); z = np.tanh(z / rms(z) * 0.2) / 0.2
        g = np.random.default_rng(11); n = int(0.45 * SR); r = g.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / 0.45); r = band(r, 180, 4200); r[:int(0.016 * SR)] = 0; r /= np.sqrt(np.sum(r ** 2)); r *= 0.14
        for d, a in ((0.0, 1.0), (0.011, 0.14), (0.019, -0.1), (0.031, 0.08), (0.047, 0.05)): r[int(d * SR)] += a
        N2 = len(z) + n - 1; M2 = 1 << int(np.ceil(np.log2(N2))); w = np.fft.irfft(np.fft.rfft(z, M2) * np.fft.rfft(r, M2), M2)[:N2]; return w * rms(y) / rms(w[:len(y)])
    if fx.startswith("spk"):   # na-zvucniku: out of the big speaker on the wall: a box (bumps at 190, 430 and 1150 Hz, a dip between), no top above 6 kHz, turned up a little too far, and the ROOM around it (early answers from the walls + 0.45 s of short tail). Every word stays. spk:x = how much room
        k = float(fx[4:] or 1) if ":" in fx else 1; rms = lambda v: np.sqrt(np.mean(v ** 2)); z = band(y, 130, 7000); z = z + 0.8 * band(z, 330, 560) + 0.35 * band(z, 150, 240) + 0.9 * band(z, 1100, 4200) - 0.25 * band(z, 620, 850)
        z = np.tanh(z / rms(z) * 0.3) / 0.3; g = np.random.default_rng(11); n = int(0.45 * SR); r = g.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / 0.45); r = band(r, 180, 4200); r[:int(0.016 * SR)] = 0; r /= np.sqrt(np.sum(r ** 2)); r *= 0.34
        for d, a in ((0.0, 1.0), (0.011, 0.34), (0.019, -0.24), (0.031, 0.2), (0.047, 0.13)): r[int(d * SR)] += a if d == 0 else a * k
        r[1:] *= 1; N2 = len(z) + n - 1; M2 = 1 << int(np.ceil(np.log2(N2))); w = np.fft.irfft(np.fft.rfft(z, M2) * np.fft.rfft(r, M2), M2)[:N2]; return w * rms(y) / rms(w[:len(y)])
    if fx == "soft":   # na-zvucniku: only for his phone: close to the microphone, a little breath in it, no edge; the real voice
        z = band(y, 85, 7500); w = whisper(y, 0); k = lambda v: v / np.sqrt(np.mean(v ** 2)); z = k(z + 0.4 * band(y, 90, 300)) + 0.16 * k(w); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "near":   # quiet and close to the microphone: a little more chest, no hard edge
        z = y + 0.5 * band(y, 90, 300) - 0.25 * (y - band(y, 20, 5000)); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "shout":   # shouted: driven, more edge at 1.5-5 kHz, less chest
        z = band(y, 170, 9000); z = z + 0.9 * band(z, 1500, 5200); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 0.9)
    elif fx == "call":   # called across the street: a little more edge at 1.5-5 kHz, a little less chest, no drive (`shout` is the hard version)
        z = band(y, 150, 10000); z = z + 0.55 * band(z, 1500, 5200)
    elif fx == "phone":   # out of a small phone speaker: narrow band, a slight drive, a little boxy
        z = band(band(y, 520, 3300), 420, 3600); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 0.8); z = band(z + 0.5 * band(z, 1100, 2400), 420, 3900)
    elif fx == "watch":   # a smart watch: no chest, a box resonance, turned up too far; the consonants stay
        z = band(y, 480, 6200); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 0.7); z = band(z + 0.7 * band(z, 1300, 3000), 480, 5600)
    elif fx == "close":   # behind his hand, into the boy's ear: less chest, a little breath in it, still the real voice
        z = band(y, 170, 9000); w = whisper(y, 0); k = lambda v: v / np.sqrt(np.mean(v ** 2)); z = k(z) + 0.3 * k(w)
    elif fx == "glass": z = band(y, 140, 3300) + 0.3 * y   # he stands behind the shop window
    elif fx == "tv": z = band(y, 320, 4200)
    elif fx == "muf": z = band(y, 90, 1500) + 0.16 * y
    else: return y
    return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
mode, plan = sys.argv[1], json.load(open(sys.argv[2]))
if mode == "lines":
    o = {}
    for q in plan["lines"]:
        y, w = voice(q); o[q["id"]] = {"dur": len(y) / SR, "words": w}
    print(json.dumps(o)); sys.exit()
N = int(plan["total"] * SR); vo = np.zeros((N, 2)); fx = np.zeros((N, 2)); over = np.zeros((N, 2)); nd = np.zeros((N, 2)); cache = {}
for q in plan["lines"]:
    y, _ = voice({**q, "tempo": q.get("tempo", 1) * plan.get("speed", 1)}); y = colour(y, q.get("fx", "")) * db(q.get("db", 0)); add(vo, wet(y, q["room"]) if q["room"] else y, q["start"], q.get("pan", 0))
    for sl in [v for v in q.get("fx", "").split("+") if v.startswith("slap:")]:
        for d, p, z in slaps(y, float(sl[5:])): add(nd, z, q["start"] + d, p)   # the echo counts as an effect, not as voice: it must not duck anything
if plan.get("veil"):   # pod-peskirom: the towel over the ear. [[t, muffled 0..1, inside 0..1], ...]: muffled = heard from under the other man's towel, inside = his voice in the warm dark of his own (near, more chest, no top, a hand's breadth of space around it)
    tt = np.arange(N) / SR; m = np.interp(tt, [p[0] for p in plan["veil"]], [p[1] for p in plan["veil"]]); w = np.interp(tt, [p[0] for p in plan["veil"]], [p[2] for p in plan["veil"]]); M = 1 << int(np.ceil(np.log2(N + SR)))
    g = np.random.default_rng(7); r = np.zeros(int(0.05 * SR)); r[int(0.0025 * SR):] = g.standard_normal(len(r) - int(0.0025 * SR)) * np.exp(-np.arange(len(r) - int(0.0025 * SR)) / SR * 90); r /= np.sqrt(np.sum(r ** 2))   # 50 ms of cloth-soft reflections: a tiny space, no room
    fr = np.fft.rfftfreq(M, 1 / SR); RM = lambda v, k: np.sqrt(np.sum(v ** 2 * k) / max(1e-9, np.sum(k)))
    for ch in (0, 1):
        x = vo[:, ch]; mu = band(x, 130, 880) + 0.13 * band(x, 130, 3000); ins = band(x, 60, 2700) + 0.75 * band(x, 80, 330); ins = ins + 0.32 * np.fft.irfft(np.fft.rfft(ins, M) * np.fft.rfft(r, M), M)[:N]
        mu *= db(-1.5) * RM(x, m > 0.99) / max(1e-9, RM(mu, m > 0.99)); ins *= db(5) * RM(x, w > 0.99) / max(1e-9, RM(ins, w > 0.99))   # levels against the plain voice, measured on this very stretch
        o = np.clip(1 - m - w, 0, 1); vo[:, ch] = x * o + mu * m + ins * w
log = []
cnt = {}
for e in plan["ev"]:
    n = cnt[e["k"]] = cnt.get(e["k"], -1) + 1; fr = e["from"]; e["from"] = fr[n % len(fr)] if isinstance(fr, list) else fr
    if e.get("step"): e["db"] += e["step"] * n   # walking away: every step quieter
    if e.get("vary"): e["db"] += [0, -1.6, 0.7, -2.4, -0.6][n % 5]
    if e["f"] not in cache: cache[e["f"]] = load(e["f"])
    x = cache[e["f"]]; s = x[int(e["from"] * SR):int((e["from"] + e["dur"]) * SR)]; pk = np.abs(s).max(); s = fade(s, e.get("fi", 0.004), e.get("fo", 0.04)) * db(e["db"]) / pk
    if e.get("q"): s = np.interp(np.arange(0, len(s) - 1, e["q"]), np.arange(len(s)), s)   # lower / heavier (< 1) or higher
    if e.get("drv"): p0 = np.abs(s).max(); s = np.tanh(s / p0 * e["drv"]) / np.tanh(e["drv"]) * p0   # driven: the body stays up behind the first hit
    if e.get("env"): tt = np.arange(len(s)) / SR; s = s * db(np.interp(tt, [q[0] for q in e["env"]], [q[1] for q in e["env"]]))   # ridden: [[s from its start, dB], ...]
    if e.get("vary"):   # never the same hit twice: a slightly different pitch each time
        q = [1, 1.06, 0.95, 1.1, 0.91, 1.03, 0.97][n % 7]; s = np.interp(np.arange(0, len(s) - 1, q), np.arange(len(s)), s)
    if e.get("hp"): p0 = np.abs(s).max(); s = band(s, e["hp"], 16000); s *= p0 / np.abs(s).max()   # no rumble under a cloth whoosh
    if e.get("lp"): p0 = np.abs(s).max(); s = band(s, 20, e["lp"]); s *= p0 / np.abs(s).max()   # behind glass / down the street
    on35 = int(np.argmax(np.abs(s) > np.abs(s).max() * 0.35)) / SR; hit = on35 if "ph" in e else 0   # log: ph = how long the sound is already there before its cue (-), else how late it speaks (+)
    if e.get("room"): s = wet(s, e["room"], 2)
    if e.get("slap"):
        for d, p, z in slaps(s, e["slap"]): add(nd if e.get("nd") else fx, z, e["t"] - hit + d, p)
    add(over if e.get("over") else nd if e.get("nd") else fx, s, e["t"] - hit, e.get("pan", 0)); log.append((round(e["t"], 3), e["k"], round(-on35 if "ph" in e else on35, 3)))
def loopof(src):   # [file, from s, dur s, speed]: a seamless loop of one real clipper recording
    f, a, d, q = src; cl = load("assets/sfx/" + f)[int(a * SR):int((a + d) * SR)]
    if q != 1: cl = np.interp(np.arange(0, len(cl) - 1, q), np.arange(len(cl)), cl)
    X = int(0.1 * SR); y = cl[:-X].copy(); y[:X] = y[:X] * np.linspace(0, 1, X) + cl[-X:] * np.linspace(1, 0, X); return y / np.sqrt(np.mean(y ** 2))
CL = {k: loopof(v) for k, v in plan["clipsrc"].items()}
for a, b, g, k in plan["clip"]:
    n = int((b - a + 0.03) * SR); loop = CL[k]; add(fx, fade(np.tile(loop, n // len(loop) + 1)[:n] * db(g - 9), 0.03, 0.03), a - 0.015)
kept = np.zeros((N, 2)); bed = np.zeros((N, 2))   # the living shop: its own bus, never ducked (so it can't pump), only cut in the freeze
for k, pts, pan in plan.get("rides", []):   # a clipper that comes closer: [source, [[t, dB, pitch], ...]]
    y = CL[k]; a, b = pts[0][0], pts[-1][0]; n = int((b - a) * SR); tt = np.arange(n) / SR + a; q = np.interp(tt, [p[0] for p in pts], [p[2] for p in pts]); pos = np.cumsum(q); i = pos.astype(int); fr = pos - i; z = y[i % len(y)] * (1 - fr) + y[(i + 1) % len(y)] * fr
    add(fx, fade(z * db(np.interp(tt, [p[0] for p in pts], [p[1] for p in pts]) - 9), 0.01, 0.02), a, pan)
for f, a, b, g in plan["rooms"]:
    x = load(f if f.startswith("assets") else "assets/sfx/" + f)[2 * SR:]; n = int((b - a) * SR); x = np.tile(x, n // len(x) + 1)[:n]; k = np.fft.rfft(x); fr = np.fft.rfftfreq(n, 1 / SR); x = np.fft.irfft(k * (fr / np.sqrt(fr ** 2 + 90 ** 2)), n); x = np.clip(x, -6 * x.std(), 6 * x.std()); add(fx, fade(x / np.sqrt(np.mean(x ** 2)) * db(g), 0.12, 0.1), a)
for f, fr, pts, o in plan.get("beds", []):   # [file, from s, [[t, dB], ...], opt]: a long real sound ridden by an envelope
    x = load("assets/sfx/" + f)[int(fr * SR):]; a, b = pts[0][0], min(plan["total"], pts[-1][0]); n = int((b - a) * SR); q = o.get("q", 1)
    if q != 1: x = np.interp(np.arange(0, len(x) - 1, q), np.arange(len(x)), x)
    if o.get("dur"): x = x[:int(o["dur"] * SR)]
    X = int(o.get("xf", 0.4) * SR)
    while len(x) < n + X: x = np.concatenate([x[:-X], x[-X:] * np.linspace(1, 0, X) + x[:X] * np.linspace(0, 1, X), x[X:]])
    x = x[:n]; x = band(x, o.get("lo", 60), o.get("hi", 12000)); x = notch(x, o["dip"]) if o.get("dip") else x; x = x / np.sqrt(np.mean(x ** 2)); x = o["soft"] * np.tanh(x / o["soft"]) if o.get("soft") else np.clip(x, -5, 5); tt = np.arange(n) / SR + a; x = x * db(np.interp(tt, [p[0] for p in pts], [p[1] for p in pts])); 
    if o.get("aside"):   # he talks to US: the shop steps back (asideDb, measured on this very stretch) and gets duller (asideLp), and is back the moment he turns away
        w = np.zeros(n)
        for p, q2 in o["aside"]: w[max(0, int((p - a) * SR)):max(0, int((q2 - a) * SR))] = 1
        k = int(0.14 * SR); w = np.convolve(np.pad(w, k, "edge"), np.hanning(k) / np.hanning(k).sum(), "same")[k:-k]; m = w > 0.99; dull = band(x, 20, o.get("asideLp", 1700))
        if m.any(): dull *= np.sqrt(np.mean(x[m] ** 2) / np.mean(dull[m] ** 2)) * db(o.get("asideDb", -6))
        x = x * (1 - w) + dull * w
    add(kept if o.get("keep") else bed if o.get("flat") else fx, fade(x, o.get("fi", 0.02), o.get("fo", 0.02)), a, o.get("pan", 0))
if plan.get("mute"):   # a freeze: everything but the voices and the `over` sounds is cut dead, and slams back
    a, b = [int(v * SR) for v in plan["mute"]]; n = int(0.006 * SR); 
    for B in (fx, bed): B[a:a + n] *= np.linspace(1, 0, n)[:, None]; B[a + n:b] = 0; B[b:b + n] *= np.linspace(0, 1, n)[:, None]
fx += over
e = np.abs(vo).max(axis=1); k = int(0.03 * SR); e = np.convolve(e, np.ones(k) / k, "same"); on = (e > 0.02).astype(float)   # duck: the sounds step back only while somebody speaks
on = np.interp(np.arange(N), np.arange(0, N, 240), np.array([on[max(0, i - int(0.05 * SR)):i + int(0.07 * SR)].max() for i in range(0, N, 240)]))   # already down when the word starts
on = np.convolve(on, np.hanning(int(0.16 * SR)) / np.hanning(int(0.16 * SR)).sum(), "same"); fx *= db(-plan.get("duck", 7) * on)[:, None]; fx += bed + kept + nd   # nd: a hit that lands on a word and must still be heard (not ducked)
mix = vo + fx; n = int(0.3 * SR); mix[-n:] *= np.linspace(1, 0, n)[:, None]
save("assets/audio/vo.wav", vo); save("assets/audio/fx.wav", fx)
g = 0.0
for _ in range(4):
    y = mix * db(g); a = np.abs(y).max(1); lim = db(-2.4); w = int(0.004 * SR); need = np.minimum(1, lim / np.maximum(a, 1e-9)); m = np.array([need[max(0, i - w):i + w].min() for i in range(0, N, 24)]); m = np.interp(np.arange(N), np.arange(0, N, 24), m); m = np.convolve(np.pad(m, 240, "edge"), np.ones(481) / 481, "valid")
    m = np.minimum(m, need); save("assets/audio/mix.wav", np.clip(y * m[:, None], -lim, lim)); I, tp = lufs("assets/audio/mix.wav")
    if abs(I + 14.2) < 0.15: break
    g += -14.2 - I
json.dump(sorted(log), open("assets/audio/sfx-events.json", "w")); print(f"mix {I} LUFS, true peak {tp} dBTP, gain {g:.1f} dB")
