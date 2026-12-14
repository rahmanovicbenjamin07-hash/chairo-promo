#!/usr/bin/env python3
"""Round 3: measure every candidate take in assets/vo-takes/raw/cand: Scribe words span, inner pauses (10 ms frames under
-40 dB, runs > 0.12 s inside the word span), the length after squeeze (pauses cut to 0.1 s), and whether the transcript matches."""
import json, glob, os, re, subprocess, unicodedata, numpy as np, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = f"{ROOT}/assets/vo-takes/raw/cand"
P = {p["id"]: p for p in json.load(open(f"{ROOT}/assets/vo-takes/raw/prompts.json"))}
fold = lambda s: re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", "", unicodedata.normalize("NFD", s.lower()).replace("đ", "d").encode("ascii", "ignore").decode())).strip()
SR = 16000
for f in sorted(glob.glob(f"{C}/*.json")):
    b = os.path.basename(f)[:-5]; lid = b.rsplit("-", 1)[0]
    if lid not in P: continue
    j = json.load(open(f)); w = j["words"]
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f[:-5] + ".mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
    db = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + 160] ** 2)) + 1e-9) for i in range(0, len(x) - 160, 160)])
    on = np.where(db > -45)[0]
    s0 = w[0]["start"]; e1 = w[-1]["end"]
    # speech onset near the first word (Scribe can be late): first loud frame within 0.25 s before it
    k0 = int(s0 * 100); k = max(0, k0 - 25)
    while k < k0 and db[k] < -40: k += 1
    k1 = int(e1 * 100); k2 = k1
    while k2 < len(db) - 1 and db[k2] > -45: k2 += 1
    seg = db[k:k2]; pauses = []; run = 0
    for i, v in enumerate(seg):
        if v < -40: run += 1
        else:
            if run * 0.01 > 0.12: pauses.append(round(run * 0.01, 2))
            run = 0
    L = (k2 - k) / 100; Lq = L - sum(p - 0.1 for p in pauses)
    ok = fold(" ".join(t["text"] for t in w)) == fold(P[lid]["say"])
    print(f"{'OK' if ok else 'XX'} {b:9s} speech {k/100:5.2f}-{k2/100:5.2f} = {L:4.2f}s squeezed {Lq:4.2f}s pauses {pauses}  file {len(x)/SR:4.2f}  \"{j['text']}\"")
