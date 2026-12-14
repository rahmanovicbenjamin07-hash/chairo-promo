#!/usr/bin/env python3
"""Round 5: measure ElevenLabs takes (no listening). For each <file>.mp3 (+ Scribe <file>.json):
  dur, speech span (10 ms RMS > -45 dBFS), F0 median / p5-p95 range in semitones (autocorrelation 70-400 Hz, relative only),
  speech-frame level median / SD, inner pauses (>= 60 ms under -45 dBFS inside the span; listed >= 0.10 s),
  tail = time from the last frame over -30 dBFS to the first frame under -60 dBFS (reverb / room decay after the last word),
  floor = 10th percentile of non-speech frames, hf = share of energy over 4 kHz in speech frames (crispness, relative).
  python3 tools/r5-measure.py <file.mp3> ..."""
import sys, json, os, subprocess, numpy as np
SR = 16000
def load(f, sr=SR):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
def f0(fr):
    fr = fr - fr.mean()
    if np.sqrt(np.mean(fr**2)) < 0.01: return None
    ac = np.correlate(fr, fr, "full")[len(fr)-1:]
    lo, hi = SR // 400, SR // 70
    k = lo + np.argmax(ac[lo:hi])
    return SR / k if ac[k] > 0.45 * ac[0] else None
for f in sys.argv[1:]:
    x = load(f)
    db = np.array([20*np.log10(np.sqrt(np.mean(x[i:i+160]**2))+1e-9) for i in range(0, len(x)-160, 160)])
    sp = np.where(db > -45)[0]
    if not len(sp): print(f, "silent"); continue
    a, b = sp[0], sp[-1]
    pauses, k = [], a
    while k <= b:
        if db[k] <= -45:
            g = k
            while g <= b and db[g] <= -45: g += 1
            if g - k >= 6: pauses.append((k/100, (g-k)/100))
            k = g
        else: k += 1
    last30 = np.where(db > -30)[0][-1]
    k = last30
    while k < len(db) and db[k] > -60: k += 1
    tail = (k - last30) / 100
    nons = db[db <= -45]
    floor = np.percentile(nons, 10) if len(nons) else float("nan")
    f0s = [f0(x[i*160:i*160+640]) for i in range(a, b, 2)]
    f0s = np.array([v for v in f0s if v])
    rng = 12*np.log2(np.percentile(f0s, 95)/np.percentile(f0s, 5)) if len(f0s) > 5 else 0
    spdb = db[a:b+1][db[a:b+1] > -45]
    X = np.abs(np.fft.rfft(load(f, 44100)[:]))**2 if False else None
    x44 = load(f, 44100); seg = x44[int(a/100*44100):int((b+1)/100*44100)]
    S = np.abs(np.fft.rfft(seg))**2; fr = np.fft.rfftfreq(len(seg), 1/44100)
    hf = 10*np.log10(S[fr > 4000].sum() / S.sum())
    lm = 10*np.log10(S[(fr > 200) & (fr < 600)].sum() / S.sum())
    pz = " ".join(f"{t:.2f}+{d:.2f}" for t, d in pauses if d >= 0.10)
    print(f"{os.path.basename(f):14s} dur {len(x)/SR:5.2f} speech {a/100:.2f}-{(b+1)/100:.2f} ({(b+1-a)/100:.2f}s) F0 med {np.median(f0s) if len(f0s) else 0:5.0f} Hz rng {rng:4.1f} st  lvl {np.median(spdb):5.1f}/SD {np.std(spdb):4.1f}  tail {tail:.2f}s floor {floor:6.1f}  hf {hf:5.1f} lowmid {lm:5.1f} dB  maxpause {max([d for _, d in pauses], default=0):.2f}  pauses>=.10: {pz or '-'}")
