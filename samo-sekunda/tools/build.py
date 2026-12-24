"""Builds the film's timing and sound (replaces the old series build.mjs, which was mostly machinery this film doesn't use):
     npm run build
   1. voice: trims every take (assets/vo-takes/<id>.wav, ElevenLabs, cut by tools/v4-cut.py + .json word times), shortens long inner pauses, levels it, filters it (phone / muffled below);
   2. timing: lays the lines nearly end to end and derives every cue from the voice → timing.js (picture + sound read the same cues);
   3. sound: voices + one real sound per event + a room tone per place → assets/audio/mix.wav (−14 LUFS, true peak < −1.5 dBTP) + stems. NO MUSIC;
   4. index.html: length + the one <audio>."""
import json, os, re, subprocess, sys
import numpy as np
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); SR = 48000
def load(f, a=0, d=None, af=None):
    c = ["ffmpeg", "-v", "error", "-ss", str(a)] + (["-t", str(d)] if d else []) + ["-i", f] + (["-af", af] if af else []) + ["-f", "f32le", "-ac", "1", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, np.float32).copy()
def filt(x, af):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-af", af, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
db = lambda v: 10 ** (v / 20)
def fade(x, i=0.004, o=0.03):
    x = x.copy(); a, b = min(len(x), int(i * SR)), min(len(x), int(o * SR))
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b) ** 1.5
    return x

# ================= 1. voice =================
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"      # the owner's EQ for ElevenLabs takes (.claude/video/memory.md)
PHONE = "highpass=f=420,lowpass=f=3100,equalizer=f=1500:t=q:w=1:g=5"
BELOW = "lowpass=f=700,highpass=f=120"
PAUSE = {"l1": .13, "l3": .16, "l4": .12, "l11": .14, "l14": .13, "l17": .12, "l20": .13, "l22": .06, "cta": .16}
def take(id, words=None, pause=.1, af=None, lv=-19):
    f = f"assets/vo-takes/{id}.wav"; x = filt(load(f), EQ); W = [w for w in json.load(open(f[:-3] + "json"))["words"]]
    if words: W = W[words[0]:words[1]]
    n = SR // 100; e = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + n] ** 2)) + 1e-9) for i in range(0, len(x) - n, n)]); on = e > e.max() - 35
    lo, hi = max(0, int(W[0][0] * 100) - 8), min(len(on), int(W[-1][1] * 100) + 22)
    if words and words[1] and words[1] < 90: hi = min(hi, int(W[-1][1] * 100) + 10)
    idx = np.where(on[lo:hi])[0] + lo; a, b = max(0, idx[0] - 5), idx[-1] + 1; on[a:idx[0]] = True      # 50 ms kept in front: a soft p/k burst is part of the word
    out, mp, i, cur = [], [], a, 0.0       # mp: (source s, out s) at each kept piece
    while i < b:
        j = i
        while j < b and on[j]: j += 1
        k = j
        while k < b and not on[k]: k += 1
        keep = min(k - j, int(pause * 100)) if k < b else 0
        mp.append((i / 100, cur, (j - i) / 100)); seg = x[i * n:(j + keep) * n]; out.append(fade(seg, .003, .006)); cur += len(seg) / SR; i = k
    y = np.concatenate(out)
    def m(t):
        r = 0
        for s, o, d in mp:
            if t >= s: r = o + min(t - s, d)
        return r
    if af: y = filt(y, af)
    g = np.sqrt(np.mean(y[np.abs(y) > db(-40) * np.abs(y).max()] ** 2)); y = y * db(lv) / g * 1.0
    pk = np.abs(y).max(); y = np.tanh(y / .8) * .8 if pk > .75 else y
    return fade(y, .003, .02), [(round(m(p), 3), round(m(q), 3), w) for p, q, w in W]
VO, WD = {}, {}
for id in ["l1","l2","l3","l4","l5","l6","l7","l8","l9","l10","l11","l12","l13a","l13b","l14","l15","l17","l20","l22","l23","l24","l25","cta"]: VO[id], WD[id] = take(id, None, PAUSE.get(id, .08))
for id in ["l16", "l18", "l19"]: VO[id], WD[id] = take(id, None, .08, PHONE, -18.5)
VO["l7b"], WD["l7b"] = take("l7b", None, .08, BELOW, -21)
VO["l21a"], _ = take("l21", (0, 1)); VO["l21b"], _ = take("l21", (1, 3)); VO["l21c"], _ = take("l21", (3, 99))
D = {k: len(v) / SR for k, v in VO.items()}

# ================= 2. timing =================
T, c = {}, {}
def put(id, t):
    t = max(.1, t - .04)      # the 50 ms kept in front of every line
    T[id] = [round(t, 3), round(t + D[id], 3)]; return T[id][1]
def w(id, i, end=False): return T[id][0] + WD[id][i][1 if end else 0]
put("l1", .1); put("l2", T["l1"][1] + .05); c["P0"] = T["l2"][1] + .03; put("l3", c["P0"] + .13)
c["P1"] = w("l3", 4, 1) - .02; c["P2"] = w("l3", 8, 1) - .04
put("l4", max(T["l3"][1], c["P2"]) + .2); c["P3"] = w("l4", 0, 1) + .02; c["P3e"] = c["P3"] + .66
put("l5", max(c["P3e"] + .14, T["l4"][1] + .06)); put("l6", T["l5"][1] + .06); put("l7", T["l6"][1] + .06); put("l7b", T["l7"][1] + .02)
c["P4"] = w("l7b", 1, 1) + .02; c["P4e"] = c["P4"] + .9; c["msg"] = c["P4e"] + .02
put("l8", c["msg"] + .2); c["cld"] = T["l8"][1] + .16; put("l9", c["cld"] + .4); put("l10", T["l9"][1] + .1); put("l11", T["l10"][1] + .08); put("l12", T["l11"][1] + .08)
put("l13a", T["l12"][1] + .02); put("l13b", T["l12"][1] + .05); c["rb"] = T["l12"][1] - .1
c["shopA"] = T["l13b"][1] + .14; put("l14", c["shopA"] + .5); c["P5"] = T["l14"][1] + .02
c["up5"] = c["P5"] + .26; put("l15", c["up5"] + .8); c["split"] = T["l15"][1] + .12; put("l16", c["split"] + .08)
c["bare"] = T["l16"][1] + .08; put("l17", c["bare"] + .06); put("l18", T["l17"][1] + .16)
c["hush"] = T["l18"][0]; c["ring2"] = T["l18"][1] + .85; put("l19", c["ring2"] + .52); c["foot"] = w("l19", 1) - .1; c["see"] = T["l19"][1] + .08
put("l20", T["l19"][1] + .42); c["app"] = T["l20"][1] + .08
c["d0"] = c["app"] + .42; c["d1"] = c["d0"] + .34; put("l21a", c["d0"] + .1); c["h0"] = max(c["d1"] + .12, T["l21a"][1] + .1); c["h1"] = c["h0"] + .46; put("l21b", c["h0"] + .06)
c["sw"] = max(c["h1"], T["l21b"][1]) + .04; c["tap"] = c["sw"] + .5; c["ok"] = c["tap"] + .12; put("l21c", c["ok"] + .8); T["l21"] = [T["l21a"][0], T["l21c"][1]]
c["pull"] = c["ok"] + 1.2; c["fly"] = max(c["ok"] + 1.6, T["l21c"][1])      # the camera pulls back; the push leaves Haris's phone
c["push"] = c["fly"] + .75; c["buz"] = c["push"]; put("l22", c["push"] + .7); c["shelf"] = c["push"] + 1.25; c["lev"] = max(T["l22"][1] + .14, c["shelf"] + .74)
c["drop"] = c["lev"] + .14; c["thud"] = c["drop"] + 1.6
# the quake: the thud, a cut up to the two on their poles (q0-q1), then both face-plant in the shop (ad, di)
c["q0"] = c["thud"] + .36; c["q1"] = c["q0"] + .88; c["ad"] = c["q1"] + .38; c["di"] = c["ad"] + .25
c["sA"] = c["q0"] + .2; c["sD"] = c["q0"] + .31; c["gA"] = c["di"] + .15; c["gD"] = c["di"] + .43      # their screams (each until his own splat) and their "ajjj"
c["k1"] = c["di"] + .53; c["k2"] = c["k1"] + .42; c["k3"] = c["k2"] + .42; c["k4"] = c["k3"] + .44; c["spin"] = c["k4"] + .06; c["spinE"] = c["spin"] + .62
c["door"] = c["spinE"] + .22; put("l23", c["door"] + .3); put("l24", T["l23"][1] + .1); c["ring3"] = T["l24"][1] + .14; put("l25", c["ring3"] + .5); c["grab"] = T["l25"][1] - .1
put("cta", T["l25"][1] + .42); c["cta"] = T["cta"][0] + .1; c["buz2"] = T["cta"][0] - .3
TOTAL = round(T["cta"][1] + .7, 2); T["l13"] = [T["l13a"][0], T["l13b"][1]]
c = {k: round(v, 3) for k, v in c.items()}
# Kenan's foot: small steps about every 0.48 s from 0.42 s to "Gore.", filling the time between the big pumps
STEPS, a = [], .42
for t0, d in ((c["P0"], .22), (c["P1"], .24), (c["P2"], .24), (c["P3"], .66), (c["P4"], .9), (c["P5"], .24), (c["up5"] + .14, .42), (c["hush"], 0)):
    n = max(1, round((t0 - a) / .48)); STEPS += [[round(a + i * (t0 - a) / n, 3), round((t0 - a) / n, 3)] for i in range(n)]; a = t0 + d
json_lines = {k: {"start": v[0], "end": v[1]} for k, v in T.items()}
open("timing.js", "w").write("/* written by tools/build.py: do not edit */\nwindow.Z.T = " + json.dumps({"total": TOTAL, "lines": json_lines, "cues": c, "steps": STEPS}, indent=0) + ";\n")

# ================= 3. sound =================
N = int(TOTAL * SR); vo, fx, bed = np.zeros(N), np.zeros(N), np.zeros(N); LOG = []
def add(bus, x, t, v=0):
    i = int(t * SR); x = x[max(0, -i):]; i = max(0, i); m = min(len(x), N - i)
    if m > 0: bus[i:i + m] += x[:m] * db(v)
for k, x in VO.items(): add(vo, x, T[k][0], {"l13a": -2, "l13b": -1.5, "l9": 1, "l11": 1.3, "l15": 1.3, "l19": .8}.get(k, 0))
S = "assets/sfx/"
def clip(f, a=0, d=None, lv=-16, i=.003, o=.06, af=None):
    x = load(S + f, a, d, af); n = SR // 50; e = [np.sqrt(np.mean(x[q:q + n] ** 2)) for q in range(0, max(1, len(x) - n), n // 2)]
    return fade(x * db(lv) / (max(e) + 1e-9), i, o)          # lv = the loudest 20 ms
def sfx(name, x, t, v=0): add(fx, x, t, v); LOG.append((round(t, 3), name, round(v, 1)))
HP = "highpass=f=70,"
klak = clip("dl/749886.mp3", 5.575, .24, -9, .001, .08, HP + "equalizer=f=1800:t=q:w=1:g=5"); psst = clip("dl/457294.mp3", .02, .15, -19, .012, .06, "highpass=f=900,lowpass=f=9000")
def pump(t, v, low=1.0, muffled=False):
    x = np.zeros(int(.6 * SR)); k = klak
    if low != 1: k = np.interp(np.arange(0, len(k), low), np.arange(len(k)), k)
    x[:len(psst)] += psst; i = int(.1 * SR); x[i:i + len(k)] += k[:len(x) - i]
    if muffled: x = filt(x, "lowpass=f=900")
    sfx("pump", x, t - .1, v)                                 # the klak lands on the cue = the frame the chair jumps
crack = clip("dl/653418.mp3", 24.53, .75, -8, .001, .3, HP + "acompressor=threshold=-20dB:ratio=3:attack=2:release=80"); rub = clip("dl/653418.mp3", 27.0, 1.0, -17, .02, .5, HP + "highpass=f=250")
ring = clip("ring.wav", 0, .75, -17, .002, .12); rng = lambda d: fade(ring[:int(d * SR)], .002, .05)
RING2 = clip("ring.wav", 0, 1.0, -17, .002, .08)
c_ = c
# the small steps: a short, quiet psst-klak, each one a little different; muffled in the flat, a distant tick in the sky
for i, (t, d) in enumerate(STEPS):
    if d < .25: continue
    r = [1.0, 1.07, .95, 1.11, 1.03, .92, 1.05][i % 7]; k = np.interp(np.arange(0, len(klak) * .62, r), np.arange(len(klak)), klak); x = np.zeros(int(.3 * SR))
    if i % 3 != 1: q = psst[int(.05 * SR):]; x[:len(q)] += q * db(-3 - i % 2 * 2)
    j = int(.07 * SR); k = fade(k, .001, .06)[:len(x) - j]; x[j:j + len(k)] += k
    sky_ = c["P4"] <= t < c["shopA"] or c["up5"] <= t < c["split"]; flat_ = c["P3"] <= t < c["P4"]
    if flat_: x = filt(x, "lowpass=f=850")
    if sky_: x = filt(x, "highpass=f=500,lowpass=f=2200")
    sfx("mini", x, t - .07, (-21 if sky_ else -20 if flat_ else -18) + [0, -1.5, .5, -1, -.3][i % 5])
sfx("ring", rng(.34), 0, 1); sfx("clipper stops", clip("clipper-die.wav", 0, .3, -22, .001, .15), 0, 0)
pump(c["P0"], -5, 1.05); pump(c["P1"], -3); pump(c["P2"], -2, .95)
pump(c["P3"], -1, .9); sfx("ceiling breaks", crack, c["P3"] + .06, 0); sfx("plaster", rub, c["P3"] + .3, 0); sfx("floor breaks", crack, c["P3"] + .24, -4)
pump(c["P4"], 2, .85, True); sfx("ceiling breaks", crack, c["P4"] + .2, 0); sfx("roof breaks", crack, c["P4"] + .3, -3); sfx("rise", clip("dl/518090.mp3", 30, 1.0, -15, .3, .5, "highpass=f=300"), c["P4"] + .1, 0); sfx("roof tiles", rub, c["P4"] + .45, -2)
sfx("message buzz", clip("buzz-0.25.wav", 0, None, -15), c["msg"], 0)
sfx("cloud passes", clip("dl/518090.mp3", 47, .8, -14, .2, .4, "lowpass=f=3500"), c["cld"], 0)
sfx("dial tone", filt(rng(.6), PHONE), c["rb"], -6)
sfx("ring", rng(.44), c["shopA"], 1); pump(c["P5"], 1, .82)
sfx("shoots up", clip("whoosh-short.mp3", .06, None, -10, .01, .2), c["up5"] - .02, 0); sfx("pump far below", filt(klak, "lowpass=f=800"), c["up5"], -8)
sfx("ring", RING2[:int(.5 * SR)] * np.r_[np.ones(int(.44 * SR)), np.linspace(1, 0, int(.5 * SR) - int(.44 * SR))], c["ring2"], 1.5)
sfx("foot down", clip("thud.wav", 0, .25, -20, .001, .15, "highpass=f=90"), c["see"] + .24, 0)
tick = clip("tick.wav", 0, None, -20, 0, .005)
for t in np.linspace(c["d0"] + .17, c["d0"] + .17, 1): sfx("wheel tick", tick, t, 0)
for k in range(3): sfx("wheel tick", tick, c["h0"] + .13 + k * .1, 0)
sfx("tap", clip("click-soft.mp3", .045, None, -15, .001, .1), c["tap"], 0); sfx("booked chime", clip("chime-tight.wav", .02, None, -14, .001, .3), c["ok"] + .02, 0)
sfx("push falls", clip("dl/518090.mp3", 47, .8, -14, .3, .2, "highpass=f=200,lowpass=f=3200"), c["fly"] + .02, 0); sfx("push buzz", clip("buzz-wood-s.wav", 0, .4, -14, .003, .06), c["buz"], 0); sfx("phone on the shelf", clip("click-soft.mp3", .045, None, -13, .001, .1), c["shelf"] + .34, 0)
sfx("lever", np.r_[klak, np.zeros(10)], c["lev"], 0); sfx("release hiss", clip("dl/457294.mp3", 0, 1.3, -15, .005, .9, "highpass=f=700"), c["lev"] + .06, 0)
sfx("falling air", clip("dl/518090.mp3", 57, 1.75, -9, 1.3, .1, "highpass=f=250"), c["drop"] - .05, 0)
for q, v in ((.62, -3), (1.12, 0), (1.34, 1)): sfx("floor passes", clip("whoosh-short.mp3", .06, None, -13, .01, .15), c["drop"] + q - .06, v)
th = clip("dl/673424.mp3", 1.075, .8, -6, .001, .4); t2 = clip("thud.wav", 0, None, -7, .001, .15); sfx("THUD", th, c["thud"], 0); sfx("thud body", t2, c["thud"], 0); sfx("rubble settles", rub, c["thud"] + .08, -3)
sfx("thud, low", np.interp(np.arange(0, len(t2), .55), np.arange(len(t2)), t2), c["thud"] + .01, 1); sfx("shop rumbles", clip("dl/653418.mp3", 27.0, 1.0, -13, .02, .7, "highpass=f=45,lowpass=f=170"), c["thud"] + .04, 0)
sfx("bottles rattle", np.concatenate([np.r_[tick * db(-2 * k), np.zeros(int(.03 * SR))] for k in range(5)]), c["thud"] + .08, 2)
kh = filt(klak[:int(.12 * SR)], "highpass=f=900")
for k in range(9): sfx("poles rattle", np.interp(np.arange(0, len(kh), [.8, .92, .74][k % 3]), np.arange(len(kh)), kh), c["q0"] + .05 + k * .062, [-9, -6, -3, -2, -3, -5, -7, -9, -11][k])
sfx("sky rumbles", clip("dl/653418.mp3", 27.2, .9, -17, .05, .5, "highpass=f=45,lowpass=f=220"), c["q0"], 0)
sfx("they fall out", clip("whoosh-short.mp3", .06, None, -13, .01, .2), c["q0"] + .46, -5)
# the screams: each man's own ElevenLabs voice (v7: Freesound); far off in the open air, then louder and brighter through the hole, cut dead by the splat
def scream(nm, f, a, sp, t0, t1, lv):
    x = load(S + f, a, (t1 - t0) * sp + .1); x = np.interp(np.arange(0, len(x) - 1, sp), np.arange(len(x)), x)[:int((t1 - t0) * SR)]; n = len(x); q = int((c["q1"] - t0) * SR)
    far = filt(x, "highpass=f=250,lowpass=f=3000")[:n]; near = filt(x, "highpass=f=140,lowpass=f=6500")[:n]; far = np.pad(far, (0, n - len(far))); near = np.pad(near, (0, n - len(near)))
    m = clamp01((np.arange(n) - q) / (.16 * SR)); y = far * (1 - m) + near * m; e = np.sqrt(np.convolve(y ** 2, np.ones(4800) / 4800, "same") + 1e-9); y = y / np.maximum(e, e.max() * .25)
    g_ = np.interp(np.arange(n), [0, q, q + 1, n], [-6.5, -4.5, -5.5, 0]); y = y * db(lv + g_); sfx(nm, fade(y, .02, .008), t0, 0)
clamp01 = lambda x: np.clip(x, 0, 1)
scream("Adnan screams", "scream-a.wav", 0, 1.0, c["sA"], c["ad"], -20); scream("Dino screams", "scream-d.wav", 0, 1.0, c["sD"], c["di"], -19.5)
FLOOR = "highpass=f=90,lowpass=f=2600"      # face in the floor
sfx("Adnan: ajjj", clip("aj-a.wav", 0, .72, -17, .01, .12, FLOOR), c["gA"], 0); sfx("Dino: ajjj", clip("aj-d.wav", 0, .9, -17, .01, .15, FLOOR), c["gD"], 0)
bt = clip("dl/336491.mp3", .085, .5, -11, .001, .3, HP + "lowpass=f=5000"); fl = clip("flap-short.wav", .04, .25, -15, .002, .15)
for nm, tt_, r in (("Adnan", c["ad"], 1.0), ("Dino", c["di"], .8)):
    sfx(nm + " face-plants", np.interp(np.arange(0, len(bt), r), np.arange(len(bt)), bt), tt_, 3); sfx(nm + ", body", np.interp(np.arange(0, len(th), r * 1.25), np.arange(len(th)), th), tt_, -7); sfx(nm + ", cape", fl, tt_ + .02, 0)
L = c["k4"] - c["k1"]; cl = clip("clipper-on.wav", 0, None, -17, .02, .05); buzz = np.r_[cl[:int(1.1 * SR)], np.zeros(SR)]
lp = load(S + "clipper-on.wav"); lp = lp[int(.15 * SR):int(1.05 * SR)]; xf = int(.05 * SR); base = lp.copy()
while len(base) < (L + .3) * SR: base = np.r_[base[:-xf], base[-xf:] * np.linspace(1, 0, xf) + lp[:xf] * np.linspace(0, 1, xf), lp[xf:]]
cb = base[:int((L + .1) * SR)]; tt = np.arange(len(cb)) / SR; env = np.ones(len(cb)) * .55
for k in ("k1", "k2", "k3"): env += .55 * np.exp(-((tt - (c[k] - c["k1"] + .2)) / .1) ** 2)
cb = fade(cb / np.sqrt(np.mean(cb ** 2)) * db(-21) * env, .03, .08); sfx("clipper, 3 strokes", cb, c["k1"], 0)
sfx("chair turns", clip("dl/749886.mp3", .54, .7, -17, .08, .3, HP + "highpass=f=200"), c["spin"], 0); sfx("cape", clip("flap-short.wav", .04, .6, -19, .03, .3), c["spin"] + .08, 0)
sfx("door bell", clip("door-bell.mp3", 0, None, -16, .001, .3), c["door"], 0)
sfx("Sara's ring", RING2[:int(.42 * SR)] * np.r_[np.ones(int(.38 * SR)), np.linspace(1, 0, int(.42 * SR) - int(.38 * SR))], c["ring3"], 0)
sfx("grips the armrests", clip("dl/336491.mp3", .085, .22, -17, .001, .12, "highpass=f=200"), c["grab"], 0); sfx("buzz on the shelf", clip("buzz-wood-s.wav", 0, .4, -20, .003, .06), c["buz2"], 0)
# room tones: one per place, short crossfades at the cuts; off from "Gore." to the ring
def rms(x, v): return x / np.sqrt(np.mean(x ** 2)) * db(v)
def loop(x):
    xf = SR // 2; y = x.copy()
    while len(y) < N + SR: y = np.r_[y[:-xf], y[-xf:] * np.linspace(1, 0, xf) + x[:xf] * np.linspace(0, 1, xf), x[xf:]]
    return y[:N]
shop = loop(rms(load(S + "shop-ambience.mp3", 2, 45, "highpass=f=90,acompressor=threshold=-45dB:ratio=3:makeup=4"), -40)); street = loop(rms(load(S + "street-amb.wav", 0, 45, "highpass=f=120,lowpass=f=5000"), -44))
flat = loop(rms(load(S + "room-night.wav", 1, 7, "highpass=f=70"), -41)); wind = loop(rms(load(S + "dl/518090.mp3", 20, 40, "highpass=f=130,lowpass=f=6000"), -32)); hush_wind = wind
def on(sig, a, b, v=0, xi=.06, xo=.06):
    e = np.zeros(N); i, j = int(max(0, a) * SR), int(min(TOTAL, b) * SR); e[i:j] = 1; n = int(xi * SR); m = int(xo * SR)
    e[i:i + n] = np.linspace(0, 1, len(e[i:i + n])); e[max(i, j - m):j] = np.minimum(e[max(i, j - m):j], np.linspace(1, 0, j - max(i, j - m))); bed[:] += sig * e * db(v)
SH = lambda a, b, **k: (on(shop, a, b, **k), on(street, a, b, v=-3, **k))
SH(0, c["P3"] + .3, xi=.01, xo=.25); on(flat, c["P3"] + .1, c["P4"] + .35, 0, .2, .2); on(street, c["P3"] + .1, c["P4"] + .3, -2, .2, .2)
on(wind, c["P4"] + .3, c["shopA"], 0, .4, .04); on(street, c["P4"] + .3, c["shopA"], 1, .4, .04); SH(c["shopA"], c["up5"], xi=.04, xo=.04)
on(wind, c["up5"], c["bare"], 2, .04, .04); on(street, c["up5"], c["split"], 0, .04, .04); SH(c["split"], c["hush"], xi=.04, xo=.02)
SH(c["ring2"], c["app"], xi=.02, xo=.04); on(flat, c["app"], c["fly"] + .5, 0, .04, .2); on(street, c["app"], c["fly"] + .5, -1, .04, .2); SH(c["fly"] + .3, c["drop"], xi=.2, xo=.04); on(wind, c["drop"], c["thud"] - .1, 2, .04, .3); SH(c["thud"] - .1, c["q0"], xi=.1, xo=.04); on(wind, c["q0"], c["q1"], 1, .04, .04); on(street, c["q0"], c["q1"], 0, .04, .04); SH(c["q1"], TOTAL, xi=.04, xo=.35)
os.makedirs("assets/audio", exist_ok=True)
def wav(f, x, af=None): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-"] + (["-af", af] if af else []) + ["-ac", "2", "-c:a", "pcm_s24le", "-ar", str(SR), f], input=x.astype(np.float32).tobytes(), check=True)
def meas(f):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[-1]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", r)[1]), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", r)[1])
mix = vo + fx + bed; g = 7.2    # start value; corrected below to -14 LUFS (round 8: new voices)
for _ in range(5):
    wav("assets/audio/mix.wav", mix * db(g), "aresample=192000,alimiter=limit=0.75:attack=1:release=60:level=false,aresample=48000"); I, TP = meas("assets/audio/mix.wav")
    if abs(I + 14) < .15: break
    g += -14 - I
for n_, b_ in (("vo", vo), ("fx", fx), ("bed", bed)): wav(f"assets/audio/{n_}.wav", b_ * db(g), "alimiter=limit=0.9:level=false")
json.dump(sorted(LOG), open("assets/audio/sfx-log.json", "w"), ensure_ascii=False)
# ================= 4. index.html =================
h = open("index.html").read(); h = re.sub(r'(data-composition-id="main" data-start="0" data-duration=")[\d.]+', lambda m: m[1] + str(TOTAL), h)
h = re.sub(r"<!-- BEGIN:timeline -->.*?<!-- END:timeline -->", f'<!-- BEGIN:timeline -->\n      <audio id="mix" class="clip" data-start="0" data-duration="{TOTAL}" data-track-index="1" data-volume="1" src="assets/audio/mix.wav"></audio>\n      <!-- END:timeline -->', h, flags=re.S); open("index.html", "w").write(h)
print("total", TOTAL, "| mix", I, "LUFS", TP, "dBTP | gain", round(g, 1)); print(" ".join(f"{k}:{v[0]:.2f}-{v[1]:.2f}" for k, v in T.items())); print(c)
if "-v" in sys.argv: print(LOG)
