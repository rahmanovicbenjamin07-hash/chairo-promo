"""audible.py <stems.pickle>: can each sound be heard? In 6 bands (200 Hz-10 kHz, what a phone plays; 50 ms steps) the sound alone against everything else that plays at that moment. Best band margin in dB, and for how long it is over 3 dB.
STEMS=<file> python3 tools/audio.py mix assets/audio/plan.json, then this."""
import pickle, subprocess, sys, numpy as np
SR = 48000; L = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", "pan=mono|c0=0.5*c0+0.5*c1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
al = L("assets/audio/vo.wav") + L("assets/audio/fx.wav"); W = 2400; f = np.fft.rfftfreq(W, 1 / SR); ed = [200, 400, 800, 1600, 3200, 6400, 10000]; win = np.hanning(W)
def B(x): X = np.abs(np.fft.rfft(x * win)) ** 2; return np.array([X[(f >= a) & (f < b)].sum() for a, b in zip(ed, ed[1:])]) + 1e-9
for k, t, s in sorted(pickle.load(open(sys.argv[1], "rb")), key=lambda q: q[1]):
    i0 = int(t * SR); best = []; h = W // 2
    for i in range(0, max(1, len(s) - W), h):
        a = i0 + i
        if a < 0 or a + W > len(al): continue
        e = B(s[i:i + W]); m = B(al[a:a + W]); g = 10 * np.log10(e / np.maximum(m - e, m * .03)); g[e < 1e-3] = -40; best.append((g.max(), int(g.argmax())))
    if not best: continue
    v = np.array([b[0] for b in best]); j = int(v.argmax()); print(f"{k:9} {t:6.2f}  best {v.max():+4.0f} dB in {ed[best[j][1]]}-{ed[best[j][1] + 1]} Hz, heard for {np.sum(v > 3) * h / SR:.2f} s of {len(s) / SR:.2f}")
