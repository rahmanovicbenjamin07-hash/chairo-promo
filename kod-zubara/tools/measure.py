"""measure.py [chart.png]: everything that can be measured about assets/audio/mix.wav (nobody hears anything here).
LUFS + true peak · every line: loudness, first word against the rest, over the effects · holes · the two planned quiets · clicks · the climb against the drill and the rest · the drill's spectrum · the loudest effects · bands against other films · optional chart (voices / sounds, cue names)"""
import json, re, subprocess, sys, os, numpy as np
SR = 48000; T = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing-real.js").read())[1]); C = T["cues"]
# ffmpeg -ac 1 adds the two channels at -3 dB each: a centred sound comes out 3 dB up, which is exactly how LUFS counts it. Plain dBFS (the holes) = minus 3
def L(f, ch=1): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(float)
d = lambda v: 20 * np.log10(max(1e-6, v)); rms = lambda x: np.sqrt(np.mean(x ** 2)) if len(x) else 0
def kw(x):
    N = len(x) + 4800; X = np.fft.rfft(x, N); z = np.exp(-2j * np.pi * np.fft.rfftfreq(N, 1 / SR) / SR)
    return np.fft.irfft(X * (1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z ** 2) / (1 - 1.69065929318241 * z + 0.73248077421585 * z ** 2) * (1 - 2 * z + z ** 2) / (1 - 1.99004745483398 * z + 0.99007225036621 * z ** 2), N)[:len(x)]
vo, fx, mx = [L(f"assets/audio/{n}.wav") for n in ("vo", "fx", "mix")]; kv, kf, km = kw(vo), kw(fx), kw(mx); S = lambda t: int(t * SR)
def bp(x, a, b): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < a) | (f > b)] = 0; return np.fft.irfft(X, len(x))
sv, sf = bp(vo, 1000, 4000), bp(fx, 1000, 4000)   # the band that makes words understandable: a ring or a bell can cover a word here while the whole level still looks fine
r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", "assets/audio/mix.wav", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[-1]
I = float(re.search(r"I:\s+(-?[\d.]+)", r)[1]); print("mix", I, "LUFS | true peak", re.findall(r"Peak:\s+(-?[\d.]+)", r)[-1], "dBTP | LRA", re.search(r"LRA:\s+(-?[\d.]+)", r)[1])
G = np.median([rms(mx[S(v["start"]):S(v["end"])]) / rms((vo + fx)[S(v["start"]):S(v["end"])]) for v in T["lines"].values()]); print(f"vo/fx -> mix gain {d(G):.1f} dB (all numbers below are in the level of the mix)")
def fr(x, a, b, w=.05): h = S(w); return np.array([np.mean(x[i:i + h] ** 2) for i in range(S(a), max(S(a) + 1, S(b) - h), h // 2)])
out = []; lo = []
for k, v in T["lines"].items():
    p = fr(kv, v["start"], v["end"]); on = p > p.max() * 10 ** -1.8; l = -0.691 + 10 * np.log10(p[on].mean() * G ** 2) + 0; q = fr(kf, v["start"], v["end"])[:len(p)]; w = v["words"] + [v["end"]]
    ws = [10 * np.log10(np.sort(fr(kv, a, max(b, a + .12)))[-3:].mean() * G ** 2 + 1e-9) for a, b in zip(w, w[1:])]
    over = 10 * np.log10(p[on].mean() / q[on].mean()); mn = min(10 * np.log10(fr(kv, a, max(b, a + .12)).max() / fr(kf, a, max(b, a + .12)).mean()) for a, b in zip(w, w[1:]))
    sb = " ".join(f"{10 * np.log10(fr(sv, a, max(b, a + .12)).max() / fr(sf, a, max(b, a + .12)).mean()):.0f}" for a, b in zip(w, w[1:]))
    lo.append(l); out.append(f"  {k:4} {l:6.1f}  first word {ws[0] - np.mean(ws[1:] or ws):+5.1f}  over sounds {over:4.0f}  worst word {mn:4.0f}    each word over sounds, 1-4 kHz: {sb}   loudness of the words {' '.join(f'{x - l:+.0f}' for x in ws)}")
lu = []
for k, v in T["lines"].items():   # the same with the standard meter, every line alone
    x = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", "assets/audio/vo.wav", "-af", f"atrim={v['start']}:{v['end']},asetpts=N/SR/TB,apad=pad_dur=0.4,volume={d(G):.2f}dB,ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[-1]; lu.append(float(re.search(r"I:\s+(-?[\d.]+)", x)[1]))
print("each line alone, LUFS:", " ".join(f"{k} {x - np.median(lu):+.1f}" for k, x in zip(T["lines"], lu)), f"(median {np.median(lu):.1f})")
m = np.median(lo); print("lines (K-weighted, sounding parts; + = against the median)"); [print(o.replace(f"{l:6.1f}", f"{l:6.1f} ({l - m:+.1f})", 1)) for o, l in zip(out, lo)]
h = S(.05); q = [d(rms(mx[i:i + h])) - 3 for i in range(0, len(mx) - h, h)]; i = 0; hol = []
while i < len(q):
    j = i
    while j < len(q) and q[j] < -45: j += 1
    if j - i >= 8 and j * .05 < T["total"] - .35: hol.append(f"{i * .05:.2f}-{j * .05:.2f}")
    i = max(j, i + 1)
print("holes under -45 dB, 0.4 s or more:", hol or "none")
Q = lambda a, b: q[int(a / .05) + 1:int(b / .05)]
for n, a, b in (("after the climb (c.quiet to l11)", C["quiet"], T["lines"]["l11"]["start"]), ("nobody looks at him (c.quiet2 to l18)", C["quiet2"], T["lines"]["l18"]["start"])): v = Q(a, b); print(f"planned quiet, {n} {a:.2f}-{b:.2f} = {b - a:.2f} s: floor {min(v):.1f}, median {np.median(v):.1f}, top {max(v):.1f} dB")
talk = np.zeros(len(q), bool)
for v in T["lines"].values(): talk[int(v["start"] / .05):int(v["end"] / .05) + 1] = 1
g = [x for x, t in zip(q, talk) if not t][:-8]; print("between the lines p10/p50/p90 dB:", [round(float(np.percentile(g, p)), 1) for p in (10, 50, 90)])
# clicks: one sample step far bigger than its surroundings, in the sounds alone
D = np.abs(np.diff(fx, 2)); w = S(.004); n = len(D) // w; pk = D[:n * w].reshape(n, w).max(1); md = np.median(D[:n * w].reshape(n, w), 1); env = np.array([pk[max(0, i - 6):i + 7].mean() for i in range(n)]); bad = [(pk[i] / env[i], i * .004) for i in range(n) if pk[i] > .05 and pk[i] > 7 * env[i] and pk[i] > 60 * md[i]]
print("possible clicks (one-sample steps):", [f"{t:.2f}" for _, t in sorted(bad, reverse=True)[:12]] or "none")
ev = json.load(open("assets/audio/sfx-events.json")); grp = {}
for t, k, *_ in ev: grp.setdefault((k, round(t, 2)), t)
o = []
for (k, _), t in grp.items():
    s = kf[S(max(0, t - .02)):S(t + .5)]; h = S(.2); o.append((d(max(rms(s[i:i + h]) for i in range(0, max(1, len(s) - h), h // 8)) * G), k, t))
top = lambda x, a, b, w=.2: max(d(rms(x[S(t):S(t + w)]) * G) for t in np.arange(a, max(a + .001, b - w), .02))   # the loudest 0.2 s between a and b, K-weighted, level of the mix
print("order, loudest 0.2 s, K-weighted dB | THE CLIMB", f"sounds {top(kf, C['climb'], C['quiet']):.1f}, with his shout {top(km / G, C['climb'], C['quiet']):.1f} | the drill at c.near {top(kf, C['near'], C['climb']):.1f} | loudest line outside {max((top(kv, v['start'], v['end']), k) for k, v in T['lines'].items() if k != 'l10')}", "| loudest sound outside", max((x, k, round(t, 2)) for x, k, t in o if not C["drill"] - .05 < t < C["quiet"]))
w1 = sorted(((d(rms(km[S(t):S(t + 1)])), t) for t in np.arange(0, T["total"] - 1.1, .1)), reverse=True); ins = [x for x, t in w1 if C["climb"] - 1 < t < C["quiet"]]; print(f"loudest 1 s: the climb {ins[0]:.1f}, anywhere else {[(round(float(x), 1), round(float(t), 1)) for x, t in w1 if not C['climb'] - 1 < t < C['quiet']][0]}")
print("order, loudest 0.4 s of the whole mix:", " | ".join(f"{t:.2f} s {x:.1f}" for x, t in sorted(((d(rms(km[S(t):S(t + .4)])), t) for t in np.arange(0, T["total"] - .5, .1)), reverse=True)[:6]))
v = T["lines"]["l10"]; A = fr(kv, v["start"], v["end"]); B = fr(kf, v["start"], v["end"])[:len(A)]; m_ = A > A.max() * .1
print(f"the shout over the climb, only where the vowels sound (within 10 dB of its loudest): {10 * np.log10(A[m_].mean() / B[m_].mean()):.1f} dB on average, worst 50 ms {10 * np.log10((A[m_] / B[m_]).min()):.1f} dB")
def spec(x, e): P = np.abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2; f = np.fft.rfftfreq(len(x), 1 / SR); p = np.array([P[(f >= a) & (f < b)].sum() for a, b in zip(e, e[1:])]); return 10 * np.log10(p / p.sum() + 1e-9)
print("the drill (sounds only, c.tip to c.climb), share in dB   300-1k 1-2k 2-3k5 3k5-5k 5-6k 6-10k 10-16k:", " ".join(f"{x:.0f}" for x in spec(fx[S(C["tip"]):S(C["climb"])], [300, 1000, 2000, 3500, 5000, 6000, 10000, 16000])))
print("lines that are less than 8 dB over the sounds:", [k for k, v in T["lines"].items() if 10 * np.log10(np.mean((lambda p: p[p > p.max() * 10 ** -1.8])(fr(kv, v["start"], v["end"]))) / np.mean(fr(kf, v["start"], v["end"])[:len(fr(kv, v["start"], v["end"]))][fr(kv, v["start"], v["end"]) > fr(kv, v["start"], v["end"]).max() * 10 ** -1.8])) < 8] or "none")
print("sounds, loudest 200 ms, K-weighted dB (a line is about", f"{m:.0f}):", " | ".join(f"{k}@{t:.2f} {x:.0f}" for x, k, t in sorted(o, reverse=True)))
def bands(x):
    P = np.zeros(S(1) // 2 + 1)
    for i in range(0, len(x) - S(1), S(.5)): P += np.abs(np.fft.rfft(x[i:i + S(1)] * np.hanning(S(1)))) ** 2
    e = [40, 80, 160, 315, 630, 1250, 2500, 5000, 10000, 16000]; b = np.array([10 * np.log10(P[a:c].sum()) for a, c in zip(e, e[1:])]); return b - 10 * np.log10(P[40:16000].sum())
print("bands (dB of the whole)   40-80 80-160 160-315 315-630 630-1k2 1k2-2k5 2k5-5k 5-10k 10-16k")
for n, f in (("zubar", "assets/audio/mix.wav"), ("plata", "../kolika-je-plata/assets/audio/mix.wav"), ("na-nulu", "../na-nulu/assets/audio/mix.wav"), ("platio", "../platio-na-maturi/assets/audio/mix.wav")):
    if os.path.exists(f): print(f"  {n:8}", " ".join(f"{x:6.1f}" for x in bands(L(f))))
if len(sys.argv) > 1:
    from PIL import Image, ImageDraw
    sec = 7; W, H = 2000, 250; rows = int(np.ceil(T["total"] / sec)); im = Image.new("RGB", (W, H * rows), "white"); dr = ImageDraw.Draw(im); X = lambda t: 40 + (t % sec) / sec * (W - 60); Y = lambda v, r: r * H + 40 + (min(0, max(-60, v)) / -60) * (H - 60)
    for r in range(rows):
        for v in (-10, -20, -30, -40, -50): dr.line((40, Y(v, r), W - 20, Y(v, r)), fill="#ddd"); dr.text((8, Y(v, r) - 6), str(v), fill="#888")
        for t in range(sec): dr.text((X(t) + 2, r * H + H - 14), f"{r * sec + t}s", fill="#888"); dr.line((X(t), r * H + 40, X(t), r * H + H - 20), fill="#eee")
    st = .02
    for x, col in ((kf, "#d9772b"), (kv, "#2b62d9")):
        p = [d(rms(x[S(i * st):S(i * st + .04)]) * G) for i in range(int(T["total"] / st) - 2)]
        for i in range(len(p) - 1):
            r = int(i * st // sec)
            if int((i + 1) * st // sec) == r: dr.line((X(i * st), Y(p[i], r), X((i + 1) * st), Y(p[i + 1], r)), fill=col, width=2)
    for i, (t, k, *_) in enumerate(ev): r = int(t // sec); dr.line((X(t), r * H + 36, X(t), r * H + H - 20), fill="#bbb"); dr.text((X(t) + 2, r * H + 2 + 11 * (i % 3)), k, fill="#a33")
    im.save(sys.argv[1])
