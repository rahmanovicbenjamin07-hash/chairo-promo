"""audio.py lines|mix plan.json: voice trimming + the mix (voices, real sounds, room tones; no music). samo-nemoj-zvat adds: the speaker bus (`spk`), voice treatment per line (plan.voice), the colours phhot / phfar; v2: bend / sweep / suck for the slow motion."""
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
def sweep(bus, x, t, p0, p1):
    """a sound that passes: the place goes from p0 to p1 while it lasts"""
    i = int(round(t * SR)); x = x[-i:] if i < 0 else x; i = max(0, i); x = x[: max(0, bus.shape[0] - i)]; pn = np.linspace(p0, p1, len(x)); bus[i:i + len(x), 0] += x * np.cos((pn + 1) * np.pi / 4) * 1.414; bus[i:i + len(x), 1] += x * np.sin((pn + 1) * np.pi / 4) * 1.414
def bend(x, e):
    """slow motion: e.len s of output, read from e.from with a speed that changes (e.bend = [[t, speed], ...]): the pitch goes down with it, like a tape that is braked. e.flat 0..1 takes the recording's own fading out, so that e.env alone decides how it swells"""
    a = x[int(e["from"] * SR):int((e["from"] + e["dur"]) * SR)].copy(); n = int(e["len"] * SR)
    if e.get("flat"): k = int(0.09 * SR); r = np.sqrt(np.convolve(np.pad(a ** 2, k, "edge"), np.hanning(k) / np.hanning(k).sum(), "same")[k:-k]); a = a / np.maximum(r, r.max() * 0.03) ** e["flat"]
    tt = np.arange(n) / SR; pos = np.cumsum(np.interp(tt, [p[0] for p in e["bend"]], [p[1] for p in e["bend"]])); miss = pos[-1] - len(a)
    if miss > 0: print("bend: source too short by", round(miss / SR, 2), "s:", e["k"])
    y = np.interp(pos, np.arange(len(a)), a, right=0.0); y = wet(y, e["roomIn"], 3)[:n] if e.get("roomIn") else y; return y   # roomIn: the room is inside the cut: it stops dead with the sound
def lpt(x, cut):
    """a filter that moves: cut(t) = Hz at t s from the start of x (stereo), None = open"""
    n, h = 1024, 256; w = np.hanning(n + 1)[:-1]; x2 = np.vstack([np.zeros((n, 2)), x, np.zeros((n * 2, 2))]); o = np.zeros_like(x2); nr = np.zeros(len(x2)); fr = np.fft.rfftfreq(n, 1 / SR)
    for i in range(0, len(x2) - n, h):
        c = cut((i - n + n / 2) / SR); H = np.ones(len(fr)) if c is None else c ** 4 / (fr ** 4 + c ** 4); o[i:i + n] += np.fft.irfft(np.fft.rfft(x2[i:i + n] * w[:, None], axis=0) * H[:, None], n, axis=0) * w[:, None]; nr[i:i + n] += w ** 2
    return (o / np.maximum(nr, 1e-6)[:, None])[n:n + len(x)]
def tape(a, n, k):
    """n samples read from a (stereo) with a speed that falls from 1 to k: the tape is braked, the pitch goes down with it"""
    u = np.arange(n) / n; pos = np.cumsum(1 + (k - 1) * u ** 0.8); i = np.arange(len(a)); return np.stack([np.interp(pos, i, a[:, c], right=0.0) for c in (0, 1)], 1)
def suck(B, a, d, b, f, k, g):
    """the way into the scared world: from a to a + d everything on this bus is braked down to speed k, while a filter closes (9 kHz to f) and the level goes to g dB; then it stays dull, and is whole again at b"""
    i0, i1, i2 = int(a * SR), int((a + d) * SR), int(b * SR); n = i1 - i0; y = tape(B[i0:i2].copy(), n, k) * db(np.linspace(0, 1, n) ** 1.5 * g)[:, None]; B[i0:i1] = y
    m = int(0.02 * SR); x = np.vstack([B[i0:i1], B[i1:i2]]); x[n - m:n] *= np.linspace(1, 0, m)[:, None]; x[n:n + m] *= np.linspace(0, 1, m)[:, None]; B[i0:i2] = lpt(x, lambda t: 9000 * (f / 9000) ** min(1, max(0, t) / d))
def vbrake(y, st, q):
    """HALO! goes down with the tape: up to q[0] the voice is as spoken, from there its own last vowel is braked until q[1] (speed q[2], filter q[3] Hz, q[4] dB at the end). The words and the line's time stay"""
    a = int((q[0] - st) * SR); n = int((q[1] - q[0]) * SR); t = y[a:].copy(); k = int(0.06 * SR); r = np.sqrt(np.convolve(np.pad(t ** 2, k, "edge"), np.hanning(k) / np.hanning(k).sum(), "same")[k:-k]); t = t * (r[0] / np.maximum(r, r.max() * 0.02)) ** 0.85
    z = lpt(tape(np.stack([t, t], 1), n, q[2]), lambda s: 9000 * (q[3] / 9000) ** min(1, max(0, s) / (n / SR)))[:, 0] * db(np.linspace(0, 1, n) * q[4]); return np.concatenate([y[:a], fade(z, 0, 0.03)])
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
    """tv = out of a TV set / a stadium speaker, muf = from inside the hair, whis = half whispered"""
    if fx == "whis": z = whisper(y); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "low":   # na-nulu l9b: said behind his hand: the real voice with breath in it and less chest, still every word
        z = band(y, 190, 8000); w = whisper(y, 0); k = lambda v: v / np.sqrt(np.mean(v ** 2)); z = k(z) + 0.45 * k(w); return z * np.sqrt(np.mean(y ** 2) / np.mean(z ** 2))
    if fx == "shout":   # shouted: driven, more edge at 1.5-5 kHz, less chest
        z = band(y, 170, 9000); z = z + 0.9 * band(z, 1500, 5200); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 0.9)
    elif fx == "phone":   # out of a small phone speaker: narrow band, a slight drive, a little boxy
        z = band(band(y, 520, 3300), 420, 3600); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 0.8); z = band(z + 0.5 * band(z, 1100, 2400), 420, 3900)
    elif fx == "phhot":   # HALO!: the same small speaker, turned up until it nearly breaks: more drive, the edge at 1.4-3.2 kHz stands out
        z = band(band(y, 480, 3700), 400, 4000); k = lambda v: v / np.sqrt(np.mean(v[np.abs(v) > 1e-3] ** 2)); z = np.tanh(k(z) * 1.35); z = band(z + 0.75 * band(z, 1400, 3200), 420, 4300)
    elif fx == "phfar":   # Halo? in the air: tiny, thin, but every letter there
        z = band(band(y, 700, 3600), 600, 4200); z = np.tanh(z / np.sqrt(np.mean(z ** 2)) * 0.6); z = z + 0.5 * band(z, 1500, 3400)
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
sf = np.zeros((N, 2)); spk = np.zeros((N, 2))   # sf = the sister: she goes on eating under every voice, ducked only by plan["softDuck"]; spk = everything that comes out of the phone except Kenan's voice (tones, his shop): one bus, one small speaker, one place in the room (plan["speaker"])
for q in plan["lines"]: q.update(plan.get("voice", {}).get(q["id"], {}))   # voice treatment of the mix only (fx, db, pan, room): never the length of a line
for q in plan["lines"]:
    y, _ = voice(q); y = tempo(y, plan.get("speed", 1)); y = colour(y, q.get("fx", "")) * db(q.get("db", 0)); y = vbrake(y, q["start"], q["brake"]) if q.get("brake") else y; add(vo, wet(y, q["room"]) if q["room"] else y, q["start"], q.get("pan", 0))
log = []
cnt = {}
for e in plan["ev"]:
    n = cnt[e["k"]] = cnt.get(e["k"], -1) + 1; fr = e["from"]; e["from"] = fr[n % len(fr)] if isinstance(fr, list) else fr
    if e.get("step"): e["db"] += e["step"] * n   # walking away: every step quieter
    if e.get("vary"): e["db"] += [0, -1.6, 0.7, -2.4, -0.6][n % 5]
    if e["f"] not in cache: cache[e["f"]] = load(e["f"])
    x = cache[e["f"]]; s = bend(x, e) if e.get("bend") else x[int(e["from"] * SR):int((e["from"] + e["dur"]) * SR)]; pk = np.abs(s).max(); s = fade(s, e.get("fi", 0.004), e.get("fo", 0.04)) * db(e["db"]) / pk
    if e.get("rev"): s = s[::-1].copy()   # backwards: it grows and stops
    if e.get("q"): s = np.interp(np.arange(0, len(s) - 1, e["q"]), np.arange(len(s)), s)   # lower / heavier (< 1) or higher
    if e.get("br"): p0 = np.abs(s).max(); s = s + e["br"] * band(s, 450, 3500); s *= p0 / np.abs(s).max()   # the body heard on a phone too: more of its own middle, same peak
    if e.get("drv"): p0 = np.abs(s).max(); s = np.tanh(s / p0 * e["drv"]) / np.tanh(e["drv"]) * p0   # driven: the body stays up behind the first hit
    if e.get("env"): tt = np.arange(len(s)) / SR; s = s * db(np.interp(tt, [q[0] for q in e["env"]], [q[1] for q in e["env"]]))   # ridden: [[s from its start, dB], ...]
    if e.get("vary"):   # never the same hit twice: a slightly different pitch each time
        q = [1, 1.06, 0.95, 1.1, 0.91, 1.03, 0.97][n % 7]; s = np.interp(np.arange(0, len(s) - 1, q), np.arange(len(s)), s)
    if e.get("hp"): p0 = np.abs(s).max(); s = band(s, e["hp"], 16000); s *= p0 / np.abs(s).max()   # no rumble under a cloth whoosh
    if e.get("lp"): p0 = np.abs(s).max(); s = band(s, 20, e["lp"]); s *= p0 / np.abs(s).max()   # behind glass / down the street
    if e.get("open"): p0 = np.abs(s).max(); D = len(s) / SR; s = lpt(np.stack([s, s], 1), lambda t: e["open"][0] * (e["open"][1] / e["open"][0]) ** min(1, max(0, t) / D))[:, 0]; s *= p0 / np.abs(s).max()   # comes towards us: gets clearer while it grows
    on35 = int(np.argmax(np.abs(s) > np.abs(s).max() * 0.35)) / SR; hit = on35 if "ph" in e else 0   # log: ph = how long the sound is already there before its cue (-), else how late it speaks (+)
    if e.get("room"): s = wet(s, e["room"], 2)
    B = sf if e.get("sf") else spk if e.get("spk") else over if e.get("over") else nd if e.get("nd") else fx
    sweep(B, s, e["t"] - hit, e.get("pan", 0), e["panTo"]) if "panTo" in e else add(B, s, e["t"] - hit, e.get("pan", 0)); log.append((round(e["t"], 3), e["k"], round(-on35 if "ph" in e else on35, 3)))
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
    x = x[:n]; x = band(x, o.get("lo", 60), o.get("hi", 12000)); x = notch(x, o["dip"]) if o.get("dip") else x; x = x / np.sqrt(np.mean(x ** 2)); x = np.clip(x, -5, 5); tt = np.arange(n) / SR + a; x = x * db(np.interp(tt, [p[0] for p in pts], [p[1] for p in pts])); 
    if o.get("aside"):   # he talks to US: the shop steps back (asideDb, measured on this very stretch) and gets duller (asideLp), and is back the moment he turns away
        w = np.zeros(n)
        for p, q2 in o["aside"]: w[max(0, int((p - a) * SR)):max(0, int((q2 - a) * SR))] = 1
        k = int(0.14 * SR); w = np.convolve(np.pad(w, k, "edge"), np.hanning(k) / np.hanning(k).sum(), "same")[k:-k]; m = w > 0.99; dull = band(x, 20, o.get("asideLp", 1700))
        if m.any(): dull *= np.sqrt(np.mean(x[m] ** 2) / np.mean(dull[m] ** 2)) * db(o.get("asideDb", -6))
        x = x * (1 - w) + dull * w
    add(spk if o.get("spk") else kept if o.get("keep") else bed if o.get("flat") else fx, fade(x, o.get("fi", 0.02), o.get("fo", 0.02)), a, o.get("pan", 0))
if plan.get("speaker"):   # [[t, dB, pan, far 0..1], ...]: far = thin and tiny; never ducked
    m = spk.mean(axis=1); m = band(band(m, 480, 3500), 400, 3900); r = 0.16; m = np.tanh(m / r) * r; thin = band(band(m, 800, 3000), 700, 3400); thin *= np.sqrt(np.mean(m ** 2) / max(1e-12, np.mean(thin ** 2)))
    P = plan["speaker"]; tt = np.arange(N) / SR; col = lambda j: np.interp(tt, [p[0] for p in P], [p[j] for p in P]); far = col(3); g = db(col(1)); pn = col(2); m = (m * (1 - far) + thin * far) * g
    spk = np.stack([m * np.cos((pn + 1) * np.pi / 4) * 1.414, m * np.sin((pn + 1) * np.pi / 4) * 1.414], 1); kept += spk
if plan.get("suck"):   # the way into the scared world: the flat, the shop in the phone, the gasp and the throw are braked like a tape and pulled away, everything is back at the landing
    for B in (fx, bed, kept): suck(B, *plan["suck"])   # nd and sf (the shouts, the swell, the turns, her spoon) are the slow world: not touched
if plan.get("mute"):   # a freeze: everything but the voices and the `over` sounds is cut dead, and slams back
    a, b = [int(v * SR) for v in plan["mute"]]; n = int(0.006 * SR); 
    for B in (fx, bed): B[a:a + n] *= np.linspace(1, 0, n)[:, None]; B[a + n:b] = 0; B[b:b + n] *= np.linspace(0, 1, n)[:, None]
fx += over
e = np.abs(vo).max(axis=1); k = int(0.03 * SR); e = np.convolve(e, np.ones(k) / k, "same"); on = (e > 0.02).astype(float)   # duck: the sounds step back only while somebody speaks
on = np.interp(np.arange(N), np.arange(0, N, 240), np.array([on[max(0, i - int(0.05 * SR)):i + int(0.07 * SR)].max() for i in range(0, N, 240)]))   # already down when the word starts
on = np.convolve(on, np.hanning(int(0.16 * SR)) / np.hanning(int(0.16 * SR)).sum(), "same"); fx *= db(-plan.get("duck", 7) * on)[:, None]; sd = plan.get("softDuck") or [[0, 4]]; fx += sf * db(-np.interp(np.arange(N) / SR, [p[0] for p in sd], [p[1] for p in sd]) * on)[:, None]; fx += bed + kept + nd   # nd: a hit that lands on a word and must still be heard (not ducked)
mix = vo + fx; n = int(0.3 * SR); mix[-n:] *= np.linspace(1, 0, n)[:, None]
save("assets/audio/vo.wav", vo); save("assets/audio/fx.wav", fx)
g = 0.0
for _ in range(4):
    y = mix * db(g); a = np.abs(y).max(1); lim = db(-2.4); w = int(0.004 * SR); need = np.minimum(1, lim / np.maximum(a, 1e-9)); m = np.array([need[max(0, i - w):i + w].min() for i in range(0, N, 24)]); m = np.interp(np.arange(N), np.arange(0, N, 24), m); m = np.convolve(np.pad(m, 240, "edge"), np.ones(481) / 481, "valid")
    m = np.minimum(m, need); save("assets/audio/mix.wav", np.clip(y * m[:, None], -lim, lim)); I, tp = lufs("assets/audio/mix.wav")
    if abs(I + 14.2) < 0.15: break
    g += -14.2 - I
json.dump(sorted(log), open("assets/audio/sfx-events.json", "w")); print(f"mix {I} LUFS, true peak {tp} dBTP, gain {g:.1f} dB")
