#!/usr/bin/env python3
"""frizer-me-ostavio-b Round 5 (copied from jaran-bez-reda): copy the picked ElevenLabs takes to snimak/r5/<id>.mp3 and write snimak/r5/<id>.json = Scribe words with phrase starts
fixed from the signal (telefon-otkaz tools/v8-pick.py rule: Scribe starts a word that follows a pause ~0.1 s late, so a word whose
start lies within 0.3 s after a silence (>= 60 ms under -45 dB, after the previous word's end) starts at the first 10 ms frame over
-35 dB after it). Scribe json kept as snimak/r5/<id>.scribe.json. Prints, per take, the gaps between words (Scribe, after the fix)
and the silent runs inside the speech (10 ms peak under -40 dBFS = what build.mjs squeeze sees).   python3 tools/r5-pick.py"""
import json, shutil, subprocess, numpy as np, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PICKS = {"e1": "e1-3", "e2": "e2-1", "e3": "e3-3", "e4": "e4-2", "t1": "t1-2", "e5": "e5x-2", "e6": "e6-3", "t2": "t2-3", "e7": "e7-1",
         "t3": "t3r6-1", "e8": "e8-1", "l1": "l1-1", "e9": "e9-1", "l2": "l2-3", "e10": "e10x-1", "e11": "e11-1"}
HAND = {}
SR = 16000
for lid, cand in PICKS.items():
    src = f"{ROOT}/snimak/r5/cand/{cand}"
    shutil.copy(src + ".mp3", f"{ROOT}/snimak/r5/{lid}.mp3")
    j = json.load(open(src + ".json"))
    json.dump(j, open(f"{ROOT}/snimak/r5/{lid}.scribe.json", "w"), ensure_ascii=False, indent=1)
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", src + ".mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
    db = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + 160] ** 2)) + 1e-9) for i in range(0, len(x) - 160, 160)])
    pk = np.array([20 * np.log10(np.max(np.abs(x[i:i + 160])) + 1e-9) for i in range(0, len(x) - 160, 160)])
    quiet = db < -45
    ends, run = [], 0
    for k, q in enumerate(quiet):
        if q: run += 1
        else:
            if run >= 6: ends.append(k)
            run = 0
    fixes, prev_end = [], None
    for w in j["words"]:
        orig_end = w["end"]
        for e in ends:
            if prev_end is not None and max(prev_end, w["start"] - 0.3) <= e / 100 <= w["start"] + 0.05:
                k = e
                while k < len(db) and db[k] < -35: k += 1
                new = round(k / 100, 3)
                if abs(new - w["start"]) >= 0.02 and new < w["end"]:
                    fixes.append(f'{w["text"]} {w["start"]:.2f}->{new:.2f}'); w["start"] = new
                break
        hk = (lid, w["text"].strip(".,!?").lower())
        if hk in HAND: fixes.append(f'{w["text"]} -> {HAND[hk]:.2f} (hand)'); w["start"] = HAND[hk]
        prev_end = orig_end
    json.dump({"text": j["text"], "words": j["words"]}, open(f"{ROOT}/snimak/r5/{lid}.json", "w"), ensure_ascii=False, indent=1)
    ws = j["words"]
    gaps = [(ws[i]["text"], ws[i + 1]["text"], round(ws[i + 1]["start"] - ws[i]["end"], 2)) for i in range(len(ws) - 1)]
    on = np.where(pk > -40)[0]; a, b = on[0], on[-1]; sil, k = [], a
    while k <= b:
        if pk[k] <= -40:
            g = k
            while g <= b and pk[g] <= -40: g += 1
            sil.append((round(k / 100, 2), round((g - k) / 100, 2))); k = g
        else: k += 1
    print(f"{lid} <- {cand:7s} fixes: {', '.join(fixes) or '-'}")
    print(f"      word gaps > 0.05: {', '.join(f'{p}|{q} {g:.2f}' for p, q, g in gaps if g > 0.05) or '-'}")
    print(f"      silent runs (peak < -40 dBFS): {', '.join(f'{t:.2f}+{d:.2f}' for t, d in sil) or '-'}")
