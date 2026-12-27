"""audio.py lines|mix plan.json: voice trimming + the mix (voices, real sounds, room tones; no music)."""
import json, os, subprocess, sys, re, numpy as np
SR = 48000
def load(f):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def save(f, x):
    t = f[:-4] + f"-{os.getpid()}.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", t], input=x.astype(np.float32).tobytes(), check=True); os.replace(t, f)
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
    """tv = out of a TV set / a stadium speaker, muf = from inside the hair, whis = half whispered"""
    if fx == "whis": z = whisper(y); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "low":   # na-nulu l9b: said behind his hand: the real voice with breath in it and less chest, still every word
        z = band(y, 190, 8000); w = whisper(y, 0); k = lambda v: v / np.sqrt(np.mean(v ** 2)); z = k(z) + 0.45 * k(w); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "shout":   # shouted: driven, more edge at 1.5-5 kHz, less chest
        z = band(y, 170, 9000); z = z + 0.9 * band(z, 1500, 5200); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 0.9)
    elif fx == "phone":   # out of a small phone speaker: narrow band, a slight drive, a little boxy
        z = band(band(y, 250, 4800), 220, 5000); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 1.0); z = band(z + 0.6 * band(z, 1700, 3600), 240, 5200)   # tried 11 ways: with less below 400 Hz Whisper no longer hears "Dolazim." over the shop
    elif fx == "glass": z = band(y, 140, 3300) + 0.3 * y   # he stands behind the shop window
    elif fx == "tv": z = band(y, 320, 4200)
    elif fx == "muf": z = band(y, 90, 1500) + 0.16 * y
    else: return y
    return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
def kw(x):
    """K-weighting (BS.1770, the two filters at 48 kHz): what the ear calls loud"""
    X = np.fft.rfft(x, len(x) + 4800); z = np.exp(-2j * np.pi * np.fft.rfftfreq(len(x) + 4800, 1 / SR) / SR)
    a = (1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z ** 2) / (1 - 1.69065929318241 * z + 0.73248077421585 * z ** 2); b = (1 - 2 * z + z ** 2) / (1 - 1.99004745483398 * z + 0.99007225036621 * z ** 2)
    return np.fft.irfft(X * a * b, len(x) + 4800)[:len(x)]
def loud(x, w=0.05):
    """loudness of the parts that sound: K-weighted power of the 50 ms frames within 18 dB of the loudest"""
    k = kw(x); h = int(w * SR); p = np.array([np.mean(k[i:i + h] ** 2) for i in range(0, max(1, len(k) - h), h // 2)]); return -0.691 + 10 * np.log10(np.mean(p[p > p.max() * 10 ** -1.8]) + 1e-12)
def ear(x):
    """for the level of a whole line: half the parts that sound, half its loudest 0.4 s (so a short word like "Dolazim." doesn't come out quieter than a sentence)"""
    k = np.concatenate([np.zeros(int(0.2 * SR)), kw(x), np.zeros(int(0.2 * SR))]); c = np.cumsum(np.concatenate([[0], k ** 2])); h = int(0.4 * SR); return 0.5 * loud(x) + 0.5 * (-0.691 + 10 * np.log10(np.max(c[h:] - c[:-h]) / h) - 0.9)
def even(y):
    """a soft hand on the fader inside one line: quiet words up, loud ones down (ratio about 1.7, at most +5 / -4 dB, no pumping)"""
    k = kw(y); n = int(0.09 * SR); w = np.hanning(n); p = np.convolve(k ** 2, w / w.sum(), "same"); L = 10 * np.log10(p + 1e-9); m = loud(y); g = np.clip(-0.42 * (L - m), -4, 5); g[L < m - 20] = 0; w = np.hanning(int(0.12 * SR)); y = y * db(np.convolve(g, w / w.sum(), "same"))
    a, b = int(0.07 * SR), int(0.13 * SR); k = kw(y); q = 10 * np.log10(max(np.mean(k[i:i + 960] ** 2) for i in range(0, a, 480)) + 1e-9); u = np.clip(loud(y) + 2 - q, 0, 5)   # the very first sound of a line ("U subotu") must not be swallowed
    return y * db(np.interp(np.arange(len(y)), [0, a, b], [u, u, 0]))
def clear(y):
    """the free voices are a little dull and the giant's lowest tone (75 Hz) only eats level: out below 80 Hz, a bit less at 300, a bit more at 3 kHz"""
    N = len(y) + 4800; f = np.fft.rfftfreq(N, 1 / SR) + 1e-6; g = f ** 4 / (f ** 4 + 80 ** 4) * db(-1.5 * np.exp(-0.5 * (np.log2(f / 300) / 0.6) ** 2) + 3 * np.exp(-0.5 * (np.log2(f / 3000) / 0.8) ** 2)); return np.fft.irfft(np.fft.rfft(y, N) * g, N)[:len(y)]
mode, plan = sys.argv[1], json.load(open(sys.argv[2]))
if mode == "lines":
    o = {}
    for q in plan["lines"]:
        y, w = voice(q); o[q["id"]] = {"dur": len(y) / SR, "words": w}
    print(json.dumps(o)); sys.exit()
N = int(plan["total"] * SR); vo = np.zeros((N, 2)); fx = np.zeros((N, 2)); over = np.zeros((N, 2)); nd = np.zeros((N, 2)); cache = {}
for q in plan["lines"]:   # tail + 6: the last sound rings out 60 ms longer than the line's time ("Dolazim": without it the m is cut); the times stay as they are
    y, _ = voice({**q, "tail": q.get("tail", 6) + 6}); y = tempo(y, plan.get("speed", 1)); y = even(colour(y if q.get("fx") == "phone" else clear(y), q.get("fx", ""))); y = y * db(-17.5 - ear(y) + q.get("db", 0))   # every line equally loud to the ear, after its treatment
    if q.get("fx") == "shout":   # a street with houses: two short slaps back from the walls, dull, and a little of the space; gone at the cut to the inside (q.cut)
        z = np.concatenate([y, np.zeros(int(0.5 * SR))]); e = band(z, 260, 3000); o = z.copy()
        for d, g in ((0.093, -11), (0.171, -15)): n = int(d * SR); o[n:] += e[:-n] * db(g)
        y = o + (wet(band(z, 300, 3500), 0.10, 3)[:len(z)] - band(z, 300, 3500))
        if q.get("cut"): y = fade(y[:int((q["cut"] - q["start"]) * SR)], 0.002, 0.03)
    add(vo, wet(y, q["room"]) if q["room"] else y, q["start"], q.get("pan", 0))
log = []
cnt = {}
for e in plan["ev"]:
    n = cnt[e["k"]] = cnt.get(e["k"], -1) + 1; fr = e["from"]; e["from"] = fr[n % len(fr)] if isinstance(fr, list) else fr
    if e.get("step"): e["db"] += e["step"] * n   # walking away: every step quieter
    if e.get("vary"): e["db"] += [0, -1.6, 0.7, -2.4, -0.6][n % 5]
    if e["f"] not in cache: cache[e["f"]] = load(e["f"])
    x = cache[e["f"]]; b = e.get("bend") or ([[0, e["q"]]] if e.get("q") else None)
    if b:   # q = another speed; bend = the speed changes on the way: [[s from its start, speed], ...] (down = something gets bigger and heavier, up = smaller)
        n = int(e["dur"] * SR); v = np.interp(np.arange(n) / SR, [p[0] for p in b], [p[1] for p in b]); pos = e["from"] * SR + np.cumsum(v) - v[0]; pos = pos[pos < len(x) - 2]; s = np.interp(pos, np.arange(len(x)), x)
    else: s = x[int(e["from"] * SR):int((e["from"] + e["dur"]) * SR)]
    if e.get("fx"): s = colour(s, e["fx"])
    if e.get("drv"): s = np.tanh(s / np.abs(s).max() * e["drv"])   # a deep thud driven a little: its overtones carry it on a phone speaker
    s = fade(s, e.get("fi", 0.004), e.get("fo", 0.04)); s = s / np.abs(s).max()
    if e.get("env"): tt = np.arange(len(s)) / SR; s = s * db(np.interp(tt, [q[0] for q in e["env"]], [q[1] for q in e["env"]]))   # ridden: [[s from its start, dB], ...]
    if e.get("vary"):   # never the same hit twice: a slightly different pitch each time
        q = [1, 1.06, 0.95, 1.1, 0.91, 1.03, 0.97][n % 7]; s = np.interp(np.arange(0, len(s) - 1, q), np.arange(len(s)), s)
    if e.get("hp"): p0 = np.abs(s).max(); s = band(s, e["hp"], 16000); s *= p0 / np.abs(s).max()   # no rumble under a cloth whoosh
    if e.get("lp"): p0 = np.abs(s).max(); s = band(s, 20, e["lp"]); s *= p0 / np.abs(s).max()   # behind glass / down the street
    if e.get("room"): s = wet(s, e["room"], 2)
    k = kw(s); h = int(0.2 * SR); pw = np.cumsum(np.concatenate([[0], np.concatenate([k, np.zeros(h)]) ** 2])); s = s * db(e["db"] - 3 - (-0.691 + 10 * np.log10(np.max(pw[h:] - pw[:-h]) / h)))   # e.db = how loud its loudest 0.2 s is, LUFS (a line of speech is about -14): one scale for a click and for a gust
    pk = np.abs(s).max(); s = s * min(1, 1.1 / pk); pk = min(pk, 1.1); s = np.tanh(s / 0.8) * 0.8 if pk > 0.8 else s   # a hit may be dense, never spiky
    if "ph" in e: hit = int(np.argmax(np.abs(s) > np.abs(s).max() * 0.35)) / SR
    else: hit = 0
    add(over if e.get("over") else nd if e.get("nd") else fx, s, e["t"] - hit, e.get("pan", 0)); log.append((round(e["t"], 3), e["k"], round(hit, 3), os.path.basename(e["f"]), round(float(20 * np.log10(pk)), 1)))
def loopof(src):   # [file, from s, dur s, speed]: a seamless loop of one real clipper recording
    f, a, d, q = src; cl = load("assets/sfx/" + f)[int(a * SR):int((a + d) * SR)]
    if q != 1: cl = np.interp(np.arange(0, len(cl) - 1, q), np.arange(len(cl)), cl)
    X = int(0.1 * SR); y = cl[:-X].copy(); y[:X] = y[:X] * np.linspace(0, 1, X) + cl[-X:] * np.linspace(1, 0, X); return y / np.sqrt(np.mean(y ** 2))
CL = {k: loopof(v) for k, v in plan["clipsrc"].items()}
for a, b, g, k in plan["clip"]:
    n = int((b - a + 0.03) * SR); loop = CL[k]; add(fx, fade(np.tile(loop, n // len(loop) + 1)[:n] * db(g - 9), 0.03, 0.03), a - 0.015)
bed = np.zeros((N, 2))   # the living shop: its own bus, never ducked (so it can't pump), only cut in the freeze
for k, pts, pan in plan.get("rides", []):   # a clipper that comes closer: [source, [[t, dB, pitch], ...]]
    y = CL[k]; a, b = pts[0][0], pts[-1][0]; n = int((b - a) * SR); tt = np.arange(n) / SR + a; q = np.interp(tt, [p[0] for p in pts], [p[2] for p in pts]); pos = np.cumsum(q); i = pos.astype(int); fr = pos - i; z = y[i % len(y)] * (1 - fr) + y[(i + 1) % len(y)] * fr
    add(fx, fade(z * db(np.interp(tt, [p[0] for p in pts], [p[1] for p in pts]) - 9), 0.01, 0.02), a, pan)
for f, a, b, g in plan["rooms"]:
    x = load(f if f.startswith("assets") else "assets/sfx/" + f)[2 * SR:]; n = int((b - a) * SR); x = np.tile(x, n // len(x) + 1)[:n]; k = np.fft.rfft(x); fr = np.fft.rfftfreq(n, 1 / SR); x = np.fft.irfft(k * (fr / np.sqrt(fr ** 2 + 90 ** 2)), n); x = np.clip(x, -6 * x.std(), 6 * x.std()); add(fx, fade(x / np.sqrt(np.mean(x ** 2)) * db(g), 0.12, 0.1), a)
for f, fr, pts, o in plan.get("beds", []):   # [file, from s, [[t, dB], ...], opt]: a long real sound ridden by an envelope
    x = load("assets/sfx/" + f)[int(fr * SR):]; a, b = pts[0][0], min(plan["total"], pts[-1][0]); n = int((b - a) * SR); q = o.get("q", 1)
    if q != 1: x = np.interp(np.arange(0, len(x) - 1, q), np.arange(len(x)), x)
    X = int(0.4 * SR)
    while len(x) < n + X: x = np.concatenate([x[:-X], x[-X:] * np.linspace(1, 0, X) + x[:X] * np.linspace(0, 1, X), x[X:]])
    x = x[:n]; x = band(x, o.get("lo", 60), o.get("hi", 12000)); x = x / np.sqrt(np.mean(x ** 2)); x = np.clip(x, -5, 5); tt = np.arange(n) / SR + a; x = x * db(np.interp(tt, [p[0] for p in pts], [p[1] for p in pts])); add(bed if o.get("flat") else fx, fade(x, 0.02, 0.02), a, o.get("pan", 0))
if plan.get("mute"):   # a freeze: everything but the voices and the `over` sounds is cut dead, and slams back
    a, b = [int(v * SR) for v in plan["mute"]]; n = int(0.006 * SR); 
    for B in (fx, bed): B[a:a + n] *= np.linspace(1, 0, n)[:, None]; B[a + n:b] = 0; B[b:b + n] *= np.linspace(0, 1, n)[:, None]
fx += over
e = np.abs(vo).max(axis=1); k = int(0.03 * SR); e = np.convolve(e, np.ones(k) / k, "same"); on = (e > 0.02).astype(float)   # duck: the sounds step back only while somebody speaks
on = np.interp(np.arange(N), np.arange(0, N, 240), np.array([on[max(0, i - int(0.05 * SR)):i + int(0.07 * SR)].max() for i in range(0, N, 240)]))   # already down when the word starts
on = np.convolve(on, np.hanning(int(0.16 * SR)) / np.hanning(int(0.16 * SR)).sum(), "same"); fx *= db(-plan.get("duck", 7) * on)[:, None]; fx += bed + nd   # nd: a hit that lands on a word and must still be heard (not ducked)
mix = vo + fx; n = int(0.3 * SR); mix[-n:] *= np.linspace(1, 0, n)[:, None]
save("assets/audio/vo.wav", vo); save("assets/audio/fx.wav", fx)
g = 0.0
for _ in range(4):
    y = mix * db(g); a = np.abs(y).max(1); lim = db(-2.4); w = int(0.004 * SR); need = np.minimum(1, lim / np.maximum(a, 1e-9)); m = np.array([need[max(0, i - w):i + w].min() for i in range(0, N, 24)]); m = np.interp(np.arange(N), np.arange(0, N, 24), m); m = np.convolve(np.pad(m, 240, "edge"), np.ones(481) / 481, "valid")
    m = np.minimum(m, need); save("assets/audio/mix.wav", np.clip(y * m[:, None], -lim, lim)); I, tp = lufs("assets/audio/mix.wav")
    if abs(I + 14.2) < 0.15: break
    g += -14.2 - I
json.dump(sorted(log), open("assets/audio/sfx-events.json", "w")); print(f"mix {I} LUFS, true peak {tp} dBTP, gain {g:.1f} dB")
