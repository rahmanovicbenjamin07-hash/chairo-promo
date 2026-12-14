#!/usr/bin/env python3
"""Round 3: turn the picked ElevenLabs eleven_v4 takes (assets/vo-takes/raw/cand/<take>.mp3 + Scribe .json) into the build's
voice files: assets/vo-takes/<line id>.wav (cut from the first word's onset to the end of the last word's tail, so a
leading [laughs]/breath is left out) + assets/vo-takes/words.json entries in tools/sara-words.mjs's format (Scribe words
mapped onto the script words, with the same take hash, so the build never re-transcribes them).
  - phrase starts fixed from the signal (Scribe starts a word after a pause ~0.1 s late): a word whose start lies within 0.3 s
    after a silence (>= 60 ms under -45 dB) starts at the first 10 ms frame over -35 dB after it (telefon-otkaz v8-pick rule);
  - ann1 ("Round one"): the 0.46 s pause between the words is cut to 0.10 s on the DRY take, then the announcer chain;
  - ann1/ann2: announcer chain = owner EQ, a little low end (+4 dB shelf at 110 Hz), a synthetic hall (decaying filtered
    noise impulse, RT ~1.9 s, + two slap-back echoes at 0.19 / 0.38 s, 50 % wet) with its tail kept;
  - ann2 ("K.O."): Scribe hears one word "KO"; the script has two letters: K = the take's onset, O = the energy dip between them;
  - v10: the three levat takes (Davor / Slobodan / Dominik) layered, each aligned on its first-word onset, part 2 + 3 at
    +25 / +50 ms and -2 dB; words from Davor's take.
   python3 tools/r3-pick.py"""
import json, os, re, subprocess, hashlib, numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = f"{ROOT}/assets/vo-takes/raw/cand"; OUT = f"{ROOT}/assets/vo-takes"
SR = 44100
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
PICKS = {"v01": "v01-1", "v02": "v02-2", "v03": "v03-1", "v04": "v04-3", "v05": "v05-3", "ann1": "ann1-2", "ann2": "ann2-1",
         "v06": "v06-3", "v07": "v07-3", "v08": "v08-2", "v09": "v09-3", "v10": ["v10a-3", "v10b-3", "v10c-3"], "v11": "v11-1", "v12": "v12-1"}
cfg = open(f"{ROOT}/config.js", encoding="utf8").read()
SAY = {m.group(1): m.group(2) for m in re.finditer(r'\{ id: "(\w+)",[^}]*?say: "([^"]*)"', cfg)}
wordsOf = lambda s: re.findall(r"[^\W_]+", s)

def dec(f):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32).copy()
def env(x):
    F = SR // 100; return np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + F] ** 2)) + 1e-9) for i in range(0, len(x) - F, F)])
def wav(x, f, af=None):
    p = subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-"] + (["-af", af] if af else []) + ["-c:a", "pcm_s16le", f], input=x.astype(np.float32).tobytes())
    assert p.returncode == 0
def take(t):
    j = json.load(open(f"{C}/{t}.json")); x = dec(f"{C}/{t}.mp3"); db = env(x); w = [dict(v) for v in j["words"]]
    k0 = int(w[0]["start"] * 100); k = max(0, k0 - 25)
    while k < k0 and db[k] < -40: k += 1
    k = max(0, k - 3)                                   # 30 ms of the onset kept
    k1 = int(w[-1]["end"] * 100)
    while k1 < len(db) - 1 and db[k1] > -50: k1 += 1
    k1 = min(len(db), k1 + 3)
    # phrase starts after an inner silence
    quiet = db < -45; ends = []; run = 0
    for i, q in enumerate(quiet):
        if q: run += 1
        else:
            if run >= 6: ends.append(i)
            run = 0
    fixes = []; prev = None
    for v in w:
        oe = v["end"]
        for e in ends:
            if prev is not None and max(prev, v["start"] - 0.3) <= e / 100 <= v["start"] + 0.05:
                q = e
                while q < len(db) and db[q] < -35: q += 1
                if abs(q / 100 - v["start"]) >= 0.02 and q / 100 < v["end"]: fixes.append(f'{v["text"]} {v["start"]:.2f}->{q/100:.2f}'); v["start"] = q / 100
                break
        prev = oe
    a = k / 100
    for v in w: v["start"] = round(max(0, v["start"] - a), 3); v["end"] = round(v["end"] - a, 3)
    w[0]["start"] = min(w[0]["start"], 0.03)
    return x[k * SR // 100: k1 * SR // 100], w, j["text"], fixes

def hall():
    rng = np.random.default_rng(7); n = int(2.2 * SR); t = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-t * 6.9 / 1.9)          # RT60 ~1.9 s
    ir[: int(0.025 * SR)] = 0                                      # 25 ms pre-delay
    k = int(SR / 3000); ir = np.convolve(ir, np.ones(k) / k, "same")  # darker tail
    ir = ir / np.sqrt(np.sum(ir ** 2))
    for d, g in ((0.19, 0.35), (0.38, 0.18)): ir[int(d * SR)] += g * 6   # two discrete arena echoes (slap-back)
    return ir
def announcer(x):
    x = np.concatenate([x, np.zeros(int(1.7 * SR), np.float32)])
    tmp = f"{OUT}/raw/_dry.wav"; wav(x, tmp, EQ + ",bass=g=4:f=110:w=0.7")
    d = dec(tmp); os.remove(tmp)
    wet = np.convolve(d, hall())[: len(d)]
    y = d + 0.5 * wet * (np.sqrt(np.mean(d ** 2)) / (np.sqrt(np.mean(wet ** 2)) + 1e-9))
    return y / max(1.0, np.max(np.abs(y)) / 0.89)

def span(x):
    db = env(x); on = np.where(db > -45)[0]; return [round(on[0] / 100, 3), round((on[-1] + 1) / 100, 3)]

cache = {}; report = []
for lid, t in PICKS.items():
    script = " ".join(s.strip() for s in SAY[lid].split("|")); sw = wordsOf(script)
    if lid == "v10":
        parts = [take(p) for p in t]; L = max(len(p[0]) + int(0.05 * SR) for p in parts); y = np.zeros(L, np.float32)
        for i, (x, _, _, _) in enumerate(parts): o = int(0.025 * i * SR); y[o:o + len(x)] += x * (10 ** (-2 / 20) if i else 1)
        x = y / max(1.0, np.max(np.abs(y)) / 0.89); w = parts[0][1]; heard = " + ".join(p[2] for p in parts); fixes = sum((p[3] for p in parts), [])
    else:
        x, w, heard, fixes = take(t)
        if lid == "ann1":   # cut the pause between "Round" and "one" to 0.10 s (dry)
            gap0, gap1 = w[0]["end"], w[1]["start"]; db = env(x); g = int(gap0 * 100)
            while db[g] > -40: g += 1
            g1 = int(gap1 * 100)
            while db[g1 - 1] < -40: g1 -= 1
            cut = (g1 - g) / 100 - 0.10
            if cut > 0:
                a = int((g / 100 + 0.05) * SR); x = np.concatenate([x[:a], x[a + int(cut * SR):]])
                w[1]["start"] = round(w[1]["start"] - cut, 3); w[1]["end"] = round(w[1]["end"] - cut, 3); fixes.append(f"pause -{cut:.2f}s")
        if lid == "ann2":   # one Scribe word "KO" → K + O at the dip between the two syllables
            db = env(x); s, e = int(w[0]["start"] * 100) + 15, int(w[0]["end"] * 100) - 15
            dip = s + int(np.argmin(db[s:e])); w = [{"text": "K", "start": w[0]["start"], "end": dip / 100}, {"text": "O", "start": dip / 100, "end": w[0]["end"]}]
        if lid.startswith("ann"): x = announcer(x)
    assert len(w) == len(sw), f"{lid}: {len(w)} heard words vs script {sw}"
    f = f"{OUT}/{lid}.wav"; wav(x, f)
    h = hashlib.sha1(open(f, "rb").read()).hexdigest()[:16]
    mapped = [{"text": s, "start": v["start"], "end": v["end"]} for s, v in zip(sw, w)]
    cache[lid] = {"hash": h, "script": script, "heard": heard, "how": "scribe", "take": t, "span": span(x), "heardWords": w, "mapped": mapped, "words": mapped}
    report.append(f"{lid:5s} <- {str(t):28s} {len(x)/SR:5.2f}s  heard \"{heard}\"  fixes: {', '.join(fixes) or '-'}")
json.dump(cache, open(f"{OUT}/words.json", "w"), ensure_ascii=False, indent=1)
print("\n".join(report))
