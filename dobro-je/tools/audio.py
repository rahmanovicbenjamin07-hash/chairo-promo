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
    x = load(q["f"] + q.get("ext", ".mp3")); words = [w for w in json.load(open(q["f"] + ".json"))["words"]]
    h = int(0.01 * SR); n = len(x) // h; r = np.array([np.sqrt(np.mean(x[i * h:(i + 1) * h] ** 2)) for i in range(n)]); on = r > r.max() * db(-36)
    idx = np.where(on)[0]; a, b = max(0, idx[0] - 2), min(n, idx[-1] + 6); segs = []; i = a; keepn = int(q["keep"] * 100); st = a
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
def lowpass(x, f):
    k = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(k / np.sqrt(1 + (fr / f) ** 4), len(x))
def hollow(x, h, seed=3):
    """a voice from inside the mirrors: h 0..1 = how deep. The top goes, the glass corridor rings; the words stay (dry stays on top)"""
    y = lowpass(x, 9000 - 6200 * h); y = wet(y, 0.10 + 0.42 * h, seed); d = int(0.021 * SR); z = y.copy(); z[d:] += 0.35 * h * y[:-d]; return z
def add(bus, x, t, pan=0.0):
    i = int(round(t * SR)); 
    if i < 0: x = x[-i:]; i = 0
    x = x[: max(0, bus.shape[0] - i)]; bus[i:i + len(x), 0] += x * np.cos((pan + 1) * np.pi / 4) * 1.414; bus[i:i + len(x), 1] += x * np.sin((pan + 1) * np.pi / 4) * 1.414
def lufs(f):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[-1]
    return float(re.search(r"I:\s+(-?[\d.]+)", r)[1]), float(re.findall(r"Peak:\s+(-?[\d.]+)", r)[-1])
mode, plan = sys.argv[1], json.load(open(sys.argv[2]))
if mode == "lines":
    o = {}
    for q in plan["lines"]:
        y, w = voice(q); o[q["id"]] = {"dur": len(y) / SR, "words": w}
    print(json.dumps(o)); sys.exit()
N = int(plan["total"] * SR); vo = np.zeros((N, 2)); fx = np.zeros((N, 2)); cache = {}
for q in plan["lines"]:
    y, _ = voice(q); y = tempo(y, plan.get("speed", 1)); y = hollow(y, q["hollow"]) if q.get("hollow") else wet(y, q["room"]) if q["room"] else y; add(vo, y * db(q.get("gain", 0)), q["start"], {"kenan": 0.08, "treci": 0.1}.get(q["who"], -0.12))
if plan.get("echo"):   # Edin's "Dobro je." from the mirrors, each deeper
    y0, _ = voice(next(q for q in plan["lines"] if q["id"] == "l2"))
    for e in plan["echo"]: add(vo, hollow(y0, 0.12 + 0.13 * e["m"], 3 + e["m"]) * db(-1.5 - 0.7 * e["m"]), e["t"], -0.25 + 0.06 * e["m"])
log = []
cnt = {}
for e in plan["ev"]:
    n = cnt[e["k"]] = cnt.get(e["k"], -1) + 1; fr = e["from"]; e["from"] = fr[n % len(fr)] if isinstance(fr, list) else fr
    if e.get("vary"): e["db"] += [0, -1.6, 0.7, -2.4, -0.6][n % 5]
    if e["f"] not in cache: cache[e["f"]] = load(e["f"])
    x = cache[e["f"]]; s = x[int(e["from"] * SR):int((e["from"] + e["dur"]) * SR)]; pk = np.abs(s).max(); s = fade(s, e.get("fi", 0.004), e.get("fo", 0.04)) * db(e["db"]) / pk
    if e.get("vary"):   # never the same hit twice: a slightly different pitch each time
        q = [1, 1.06, 0.95, 1.1, 0.91, 1.03, 0.97][n % 7]; s = np.interp(np.arange(0, len(s) - 1, q), np.arange(len(s)), s)
    if "ph" in e: hit = int(np.argmax(np.abs(s) > np.abs(s).max() * 0.35)) / SR
    else: hit = 0
    if e.get("room"): s = wet(s, e["room"], 2)
    add(fx, s, e["t"] - hit, e.get("pan", 0)); log.append((round(e["t"], 3), e["k"], round(hit, 3)))
cl = load("assets/sfx/dj/clipper-run.wav"); X = int(0.1 * SR); loop = cl[:-X].copy(); loop[:X] = loop[:X] * np.linspace(0, 1, X) + cl[-X:] * np.linspace(1, 0, X)
loop /= np.sqrt(np.mean(loop ** 2))
for a, b, g in plan["clip"]:
    n = int((b - a + 0.03) * SR); add(fx, fade(np.tile(loop, n // len(loop) + 1)[:n] * db(g - 9), 0.03, 0.03), a - 0.015)
for f, a, b, g in plan["rooms"]:
    x = load(f if f.startswith("assets") else "assets/sfx/" + f)[2 * SR:]; n = int((b - a) * SR); x = np.tile(x, n // len(x) + 1)[:n]; k = np.fft.rfft(x); fr = np.fft.rfftfreq(n, 1 / SR); x = np.fft.irfft(k * (fr / np.sqrt(fr ** 2 + 90 ** 2)), n); x = np.clip(x, -6 * x.std(), 6 * x.std()); add(fx, fade(x / np.sqrt(np.mean(x ** 2)) * db(g), 0.12, 0.1), a)
mix = vo + fx; n = int(0.3 * SR); mix[-n:] *= np.linspace(1, 0, n)[:, None]
save("assets/audio/vo.wav", vo); save("assets/audio/fx.wav", fx)
g = 0.0
for _ in range(4):
    y = mix * db(g); a = np.abs(y).max(1); lim = db(-2.4); w = int(0.004 * SR); need = np.minimum(1, lim / np.maximum(a, 1e-9)); m = np.array([need[max(0, i - w):i + w].min() for i in range(0, N, 24)]); m = np.interp(np.arange(N), np.arange(0, N, 24), m); m = np.convolve(np.pad(m, 240, "edge"), np.ones(481) / 481, "valid")
    m = np.minimum(m, need); save("assets/audio/mix.wav", np.clip(y * m[:, None], -lim, lim)); I, tp = lufs("assets/audio/mix.wav")
    if abs(I + 14.2) < 0.15: break
    g += -14.2 - I
json.dump(sorted(log), open("assets/audio/sfx-events.json", "w")); print(f"mix {I} LUFS, true peak {tp} dBTP, gain {g:.1f} dB")
