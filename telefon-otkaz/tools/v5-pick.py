#!/usr/bin/env python3
"""Round 5: copy the picked ElevenLabs takes to snimak/v5/<id>.mp3 and write snimak/v5/<id>.json = Scribe words with
phrase starts fixed from the signal: Scribe starts a word that follows a pause ~0.1 s late, so any word whose start lies
within 0.3 s after a silence (that lies after the previous word's end) (>= 60 ms under -45 dB) starts at the first 10 ms frame over -35 dB after that silence.
Scribe json kept as snimak/v5/<id>.scribe.json.   python3 tools/v5-pick.py"""
import json, shutil, subprocess, numpy as np, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PICKS = {"v01": "v01-1", "v02": "v02-2", "v03": "v03-1", "v04": "v04-3", "v05": "v05-2", "v06": "v06-2", "v07": "v07-3",
         "ctaAsk": "ctaAsk-1", "ctaLine": "ctaLine-1"}
SR = 16000
# hand fixes from the spectrum (zero-crossing rate + centroid per 20 ms): a breath before the word reads as speech onset
HAND = {("v01", "usred"): 1.60}   # v01: quick in-breath 1.44-1.56 (noisy, zcr 2-4k), the vowel "u" starts at 1.60
for lid, cand in PICKS.items():
    src = f"{ROOT}/snimak/v5/cand/{cand}"
    shutil.copy(src + ".mp3", f"{ROOT}/snimak/v5/{lid}.mp3")
    j = json.load(open(src + ".json"))
    json.dump(j, open(f"{ROOT}/snimak/v5/{lid}.scribe.json", "w"), ensure_ascii=False, indent=1)
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", src + ".mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
    db = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + 160] ** 2)) + 1e-9) for i in range(0, len(x) - 160, 160)])  # 10 ms
    quiet = db < -45
    # silence ends (>= 6 frames quiet)
    ends, run = [], 0
    for k, q in enumerate(quiet):
        if q: run += 1
        else:
            if run >= 6: ends.append(k)
            run = 0
    fixes = []
    prev_end = None   # the file's first word keeps Scribe's start (a lead-in breath is not the word)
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
    json.dump({"text": j["text"], "words": j["words"]}, open(f"{ROOT}/snimak/v5/{lid}.json", "w"), ensure_ascii=False, indent=1)
    print(f"{lid:8s} <- {cand:10s} fixes: {', '.join(fixes) or '-'}")
