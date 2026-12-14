#!/usr/bin/env python3
"""Round 6: how long and how steady the held final vowel of a take is (v06 "Jarani smoooo!"), no listening.
  python3 tools/r6-hold.py <take.mp3> ...   (Scribe words in the same-name .json; the last word is the held one)
From the last word's Scribe start to the end of the speech (10 ms RMS > -45 dBFS), 10 ms frames (40 ms window). The HELD VOWEL is the
longest run of frames that are voiced (autocorrelation F0 70-500 Hz, peak > 0.5) and within 20 dB of the run's loudest frame, with the
/m/ excluded (its 500-1100 Hz band is > 6 dB under the vowel's median). Reports: hold = run length; F0 median and SD (semitones, how
steady the pitch is); level drop from the run's first 100 ms to its last 100 ms (dB, how much the voice itself already dies away);
level SD (dB) inside the run; and how much of the run is still within 6 dB of its peak ("steady" = held, not a decaying tail)."""
import sys, json, subprocess, numpy as np
SR = 16000
def f0(fr):
    fr = fr - fr.mean()
    if np.sqrt(np.mean(fr ** 2)) < 0.005: return None
    ac = np.correlate(fr, fr, "full")[len(fr) - 1:]; lo, hi = SR // 500, SR // 70
    k = lo + np.argmax(ac[lo:hi]); return SR / k if ac[k] > 0.5 * ac[0] else None
for f in sys.argv[1:]:
    j = json.load(open(f[:-4] + ".json")); w = j["words"][-1]
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
    W, H = 640, 160; fr = np.fft.rfftfreq(W, 1 / SR); win = np.hanning(W)
    rows = []
    for k in range(int(w["start"] * SR), len(x) - W, H):
        s = x[k:k + W]; S = np.abs(np.fft.rfft(s * win)) ** 2
        rows.append((k / SR + W / 2 / SR, 10 * np.log10(np.mean(s ** 2) + 1e-12), f0(s), 10 * np.log10(S[(fr >= 500) & (fr < 1100)].sum() + 1e-12)))
    lv = np.array([r[1] for r in rows]); voiced = np.array([r[2] is not None for r in rows]); mid = np.array([r[3] for r in rows])
    best = (0, 0)
    k = 0
    while k < len(rows):
        if voiced[k] and lv[k] > lv.max() - 30:
            g = k
            while g < len(rows) and voiced[g] and lv[g] > lv.max() - 30: g += 1
            if g - k > best[1] - best[0]: best = (k, g)
            k = g
        else: k += 1
    a, b = best
    if b - a < 3: print(f, "no held vowel"); continue
    medmid = np.median(mid[a:b])
    while a < b and mid[a] < medmid - 6: a += 1          # drop the /m/
    pk = lv[a:b].max()
    while b > a and lv[b - 1] < pk - 20: b -= 1         # the run ends where the level is 20 dB under its peak
    F = np.array([r[2] for r in rows[a:b]], dtype=float); st = 12 * np.log2(F / np.median(F))
    hold = (b - a) * H / SR; n10 = max(1, int(0.1 * SR / H))
    print(f"{f.split('/')[-1]:13s} '{w['text']}' hold {hold:.2f}s ({rows[a][0]:.2f}-{rows[b-1][0]:.2f})  F0 {np.median(F):4.0f} Hz SD {st.std():.2f} st"
          f"  level first→last 100 ms {lv[a:a+n10].mean():.1f}→{lv[b-n10:b].mean():.1f} dB (drop {lv[a:a+n10].mean()-lv[b-n10:b].mean():.1f})  SD {lv[a:b].std():.1f}"
          f"  within 6 dB of peak {np.mean(lv[a:b] > pk - 6)*100:.0f}%  speech end {len(x)/SR:.2f}s")
