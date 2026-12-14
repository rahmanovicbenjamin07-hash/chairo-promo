#!/usr/bin/env python3
"""Round 6 (copy of r5-pick.py for the re-voiced jaran lines + v15): copy the picked ElevenLabs takes to snimak/r6/<id>.mp3 and write snimak/r6/<id>.json = Scribe words with phrase starts
fixed from the signal (telefon-otkaz tools/v8-pick.py rule: Scribe starts a word that follows a pause ~0.1 s late, so a word whose
start lies within 0.3 s after a silence (>= 60 ms under -45 dB, after the previous word's end) starts at the first 10 ms frame over
-35 dB after it). Scribe json kept as snimak/r6/<id>.scribe.json. Prints, per take, the gaps between words (Scribe, after the fix)
and the silent runs inside the speech (10 ms peak under -40 dBFS = what build.mjs squeeze sees).   python3 tools/r5-pick.py"""
import json, shutil, subprocess, numpy as np, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PICKS = {"v01": "v01m-3", "v04": "v04m-3", "v06": "v06n-4", "v08": "v08m-2", "v13": "v13m-1", "v15": "v15-2"}
HAND = {}
# round 6: Scribe ends v06's "smooo!" at 1.42 s, but the held o runs to 2.49 s (tools/r6-hold.py; spectrogram: flat harmonics to 2.49,
# then the release glide). The word end is set to 2.48 = config line.cut, so the bubble/cue clock knows the word lasts to the cut.
HAND_END = {("v06", "smooo"): 2.48}
SR = 16000
for lid, cand in PICKS.items():
    src = f"{ROOT}/snimak/r6/cand/{cand}"
    shutil.copy(src + ".mp3", f"{ROOT}/snimak/r6/{lid}.mp3")
    j = json.load(open(src + ".json"))
    json.dump(j, open(f"{ROOT}/snimak/r6/{lid}.scribe.json", "w"), ensure_ascii=False, indent=1)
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
        he = (lid, w["text"].strip(".,!?").lower())
        if he in HAND_END: fixes.append(f'{w["text"]} end {w["end"]:.2f}->{HAND_END[he]:.2f} (signal)'); w["end"] = HAND_END[he]
        prev_end = orig_end
    json.dump({"text": j["text"], "words": j["words"]}, open(f"{ROOT}/snimak/r6/{lid}.json", "w"), ensure_ascii=False, indent=1)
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
