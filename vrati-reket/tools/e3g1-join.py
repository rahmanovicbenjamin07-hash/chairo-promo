#!/usr/bin/env python3
"""vrati-reket ep3 r10c: "Koliko dugo šišaš?" (Slobodan) joined from his two ElevenLabs takes, no new call.
   Take 1 (raw/e3g1-slob.mp3) has the casual read but whispers the last syllable; the retry (raw/e3g1-slob-r.mp3, "… šišaš brate?")
   has that syllable voiced. The join sits inside the second "š" (noise on both sides).
     take 1   0.000–1.060 s
     retry    1.080–1.400 s, 30 ms crossfade, gain −3.5 dB at the join gliding to +2 dB over 0.10 s, 40 ms fade-out
   Writes raw/e3g1-slob-join.mp3 (pitch untouched) and raw/e3g1-slob-join-flat.mp3 (PSOLA: the rise on "dugo" compressed; only
   pitch above KNEE Hz moves, to KNEE * (f / KNEE) ** K).   needs: pip install praat-parselmouth numpy   ·   python3 tools/e3g1-join.py [outdir]"""
import sys, os, subprocess, numpy as np, parselmouth
from parselmouth.praat import call
SR = 44100; RAW = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../assets/vo-takes/raw"); OUT = sys.argv[1] if len(sys.argv) > 1 else RAW
KNEE, K = 190.0, 0.6
def load(f): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(RAW, f), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
def save(x, name): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "320k", os.path.join(OUT, name)], input=x.astype(np.float32).tobytes(), check=True)
def flatten(x):
    m = call(parselmouth.Sound(x, SR), "To Manipulation", 0.01, 75, 400); t = call(m, "Extract pitch tier")
    call(t, "Formula", f"if self > {KNEE} then {KNEE} * (self / {KNEE}) ^ {K} else self fi"); call([t, m], "Replace pitch tier")
    return call(m, "Get resynthesis (overlap-add)").values[0][: len(x)]
def join(a, b):
    n = int(0.03 * SR); a = a[: int(1.06 * SR)].copy(); b = b[int(1.08 * SR): int(1.40 * SR)].copy()
    b *= 10 ** (np.interp(np.arange(len(b)) / SR, [0, 0.02, 0.12], [-3.5, -3.5, 2.0]) / 20); m = int(0.04 * SR); b[-m:] *= np.linspace(1, 0, m)
    u = np.linspace(0, np.pi / 2, n); return np.concatenate([a[:-n], a[-n:] * np.cos(u) + b[:n] * np.sin(u), b[n:]])   # equal power: two unrelated noises
one, two = load("e3g1-slob.mp3"), load("e3g1-slob-r.mp3")
save(join(one, two), "e3g1-slob-join.mp3"); save(join(flatten(one), two), "e3g1-slob-join-flat.mp3")
# r11 (owner: "cut off before he finishes"): the retry's last "š" is only ~60 ms and runs straight into the "b" of "brate", which the r10c join
# kept until its fade (1.29-1.40 s). Here the retry gives only the "ša" (1.080-1.260 s) and take 1 gives its own sentence-final "š" with its whole
# natural decay (1.215-1.540 s, +4 dB). No new call. Writes raw/e3g1-slob-join3.mp3.
def xf(a, b, ms):
    n = int(ms / 1000 * SR); u = np.linspace(0, np.pi / 2, n); return np.concatenate([a[:-n], a[-n:] * np.cos(u) + b[:n] * np.sin(u), b[n:]])
def join3(a, b, tail):
    c = lambda x, s, e: x[int(s * SR): int(e * SR)].copy()
    v = c(b, 1.08, 1.26); v *= 10 ** (np.interp(np.arange(len(v)) / SR, [0, 0.02, 0.12], [-3.5, -3.5, 2.0]) / 20)
    t = c(tail, 1.215, 1.54) * 10 ** (4 / 20); m = int(0.03 * SR); t[-m:] *= np.linspace(1, 0, m)
    return xf(xf(c(a, 0, 1.06), v, 30), t, 25)
save(join3(flatten(one), two, one), "e3g1-slob-join3.mp3")
