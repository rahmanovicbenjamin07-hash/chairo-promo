#!/usr/bin/env python3
"""Round 6: length of the vowels inside one word of a take (no listening), e.g. the second "a" of "jarani" (ja-RAA-ni).
  python3 tools/r6-vowel.py <word-prefix> <take.mp3> [take.json] ...   (json = Scribe words; default: same name .json)
  [--tempo 1.1]  divides every length by the tempo the line gets in the film (atempo).
Inside the Scribe word span (±40 ms) every 5 ms frame (20 ms Hann window) is classed as an OPEN VOWEL /a/ when the energy in
500-1100 Hz (the high F1 of /a/) over the energy in 80-400 Hz (the voice bar, which dominates /j/ /n/ /i/) is above the midpoint of
that ratio's p10..p90 in the word (per voice: a low voice has more harmonics under 400 Hz) and the frame is within 12 dB of the word's
loudest frame (the /r/ tap is a 10-20 ms level drop of 8-16 dB). Runs shorter than 20 ms are dropped; no gap is closed, so the tap
splits the two a's. Calibrated by eye on spectrograms of v5's v01 (Mihael, F0 168) and audition a01-5 (Boris, F0 147). Prints each vowel run (start + length). For "jarani": run 1 = the first
a, the 2nd a = the longest run after it (a stray < 40 ms run can sit at the tap) (then the i, if it passes the /a/ test at all). Lengths are relative measurements, not phonetic truth."""
import sys, json, subprocess, numpy as np, unicodedata, re
SR = 16000
def fold(s): return re.sub(r"[^a-z]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
args = sys.argv[1:]; tempo = 1.0
if "--tempo" in args: i = args.index("--tempo"); tempo = float(args[i + 1]); del args[i:i + 2]
pref, files = fold(args[0]), [a for a in args[1:] if a.endswith(".mp3")]
for f in files:
    j = json.load(open(f[:-4] + ".json"))
    ws = [w for w in j["words"] if fold(w["text"]).startswith(pref)]
    if not ws: print(f, "no word", pref); continue
    w = ws[0]; a0, a1 = w["start"] - 0.04, w["end"] + 0.04
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
    H, W = 80, 320; fr = np.fft.rfftfreq(W, 1 / SR); win = np.hanning(W)
    rows = []
    for k in range(int(a0 * SR), int(a1 * SR) - W, H):
        S = np.abs(np.fft.rfft(x[k:k + W] * win)) ** 2
        lo, mid = S[(fr >= 80) & (fr < 400)].sum(), S[(fr >= 500) & (fr < 1100)].sum()
        rows.append((k / SR + W / 2 / SR, 10 * np.log10(S.sum() + 1e-12), 10 * np.log10(mid / (lo + 1e-12) + 1e-12)))
    emax = max(r[1] for r in rows)
    r1 = np.array([r[2] for r in rows]); thr = (np.percentile(r1, 90) + np.percentile(r1, 10)) / 2
    v = [r[2] > thr and r[1] > emax - 12 for r in rows]
    R, k = [], 0
    while k < len(v):
        if v[k]:
            g = k
            while g < len(v) and v[g]: g += 1
            if g - k >= 4: R.append((rows[k][0] - H / 2 / SR, (g - k) * H / SR / tempo))
            k = g
        else: k += 1
    print(f"{f.split('/')[-1]:14s} {w['text']:10s} {w['start']:.2f}-{w['end']:.2f} ({(w['end']-w['start'])/tempo:.2f}s)  /a/ runs: " +
          "  ".join(f"#{i+1} {t:.2f}+{d*1000:.0f}ms" for i, (t, d) in enumerate(R)) + (f"   2nd a = {max(d for _, d in R[1:])*1000:.0f} ms" if len(R) > 1 else "   (one run: a-r-a not split)"))
