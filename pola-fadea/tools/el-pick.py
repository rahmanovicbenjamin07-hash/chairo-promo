#!/usr/bin/env python3
"""Round 4: copy the picked eleven_v4 takes (assets/vo/candidates/el/<id>/<take>.mp3) to assets/vo/<id>.mp3 and write
assets/vo/<id>.json = { take, prompt, voice_id, words } for tools/build.mjs (voice.provider "takes").
words = Scribe word times; Scribe starts a word that follows a pause ~0.1 s late (telefon-otkaz r5), so a word whose start lies
within 0.3 s after a silence (>= 60 ms under -45 dB) starts at the first 10 ms frame over -35 dB after it. The ElevenLabs
/with-timestamps alignment (tags stripped) is printed next to it as the cross-check.     python3 tools/el-pick.py"""
import json, shutil, subprocess, os, re, numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PICKS = {"v01": "sara-3", "v02": "davor-1", "v03": "marko-fejda-1", "v04": "marko-3", "v05": "marko-1", "v06a": "marko-cero-4",
         "v06b": "marko-1", "v07": "marko-1", "v08": "sara-1", "v08b": "davor-smile", "ctaAsk": "sara-1", "ctaLine": "sara-1"}
SR = 16000
def align_words(a):
    ch, st = a["characters"], a["character_start_times_seconds"]
    s = "".join(ch); out = []; i = 0
    for m in re.finditer(r"\[[^\]]*\]|[^\s\[\]]+", s):
        if m.group().startswith("["): continue
        out.append((m.group(), st[m.start()]))
    return out
for lid, cand in PICKS.items():
    src = f"{ROOT}/assets/vo/candidates/el/{lid}/{cand}"
    shutil.copy(src + ".mp3", f"{ROOT}/assets/vo/{lid}.mp3")
    sc = json.load(open(src + ".scribe.json")); al = json.load(open(src + ".align.json"))
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", src + ".mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
    db = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + 160] ** 2)) + 1e-9) for i in range(0, len(x) - 160, 160)])
    ends, run = [], 0
    for k, q in enumerate(db < -45):
        if q: run += 1
        else:
            if run >= 6: ends.append(k)
            run = 0
    fixes, prev_end, words = [], None, []
    for w in sc["words"]:
        w = dict(w); oe = w["end"]
        for e in ends:
            if (prev_end if prev_end is not None else 0) <= e / 100 and w["start"] - 0.3 <= e / 100 <= w["start"] + 0.05:
                k = e
                while k < len(db) and db[k] < -35: k += 1
                new = round(k / 100, 3)
                if abs(new - w["start"]) >= 0.02 and new < w["end"]: fixes.append(f'{w["text"]} {w["start"]:.2f}->{new:.2f}'); w["start"] = new
                break
        prev_end = oe; words.append({"text": w["text"], "start": w["start"], "end": w["end"]})
    aw = align_words(al["alignment"])
    cmp = " ".join(f'{w["text"]}{w["start"] - a[1]:+.2f}' for w, a in zip(words, aw)) if len(aw) == len(words) else f"(align {len(aw)} words vs scribe {len(words)})"
    json.dump({"take": f"candidates/el/{lid}/{cand}", "prompt": al["text"], "voice_id": al["voice_id"], "stability": al.get("stability"),
               "scribe": sc["text"], "events": sc.get("events", []), "words": words}, open(f"{ROOT}/assets/vo/{lid}.json", "w"), ensure_ascii=False, indent=1)
    print(f"{lid:8s} <- {cand:14s} fixes: {', '.join(fixes) or '-'}\n         scribe − align: {cmp}")
