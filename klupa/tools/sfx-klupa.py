"""klupa: synthesize the boxing-break sounds (seeded, deterministic): assets/sfx/ring-bell.wav (one ring-bell ding)
and assets/sfx/crowd.wav (arena crowd roar + applause, 7 s). numpy only. Run: python3 tools/sfx-klupa.py"""
import numpy as np, wave, os
SR = 44100
rng = np.random.default_rng(1107)
here = os.path.dirname(os.path.abspath(__file__))
def write(name, L, R=None):
    R = L if R is None else R
    x = np.stack([L, R], 1); x = x / (np.abs(x).max() + 1e-9) * 0.89
    with wave.open(os.path.join(here, "..", "assets", "sfx", name), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    g = np.clip((f - lo * 0.7) / (lo * 0.3 + 1e-9), 0, 1) * np.clip((hi * 1.3 - f) / (hi * 0.3), 0, 1)
    return np.fft.irfft(X * g, len(x))
# --- ring bell: a struck brass bell, inharmonic partials, long ring ---
n = int(SR * 1.8); t = np.arange(n) / SR
f0 = 880.0
parts = [(0.5, 0.35, 1.2), (1.0, 1.0, 2.0), (1.19, 0.45, 2.6), (1.5, 0.5, 3.0), (2.0, 0.6, 3.6), (2.52, 0.3, 4.5), (2.7, 0.35, 5.0), (3.36, 0.2, 6.5), (4.2, 0.15, 8.0)]
bell = sum(a * np.sin(2 * np.pi * f0 * r * t * (1 + 0.0007 * np.sin(2 * np.pi * 5 * t)) + i) * np.exp(-d * t) for i, (r, a, d) in enumerate(parts))
strike = band(rng.standard_normal(n), 2000, 9000) * np.exp(-t * 90) * 0.8
sig = (bell + strike) * np.minimum(1, t / 0.0015)
write("ring-bell.wav", sig * 0.98, np.roll(sig, 18))
# --- crowd: a dense roar of formant-ish noise bands that swell, + applause clicks ---
n = int(SR * 7); t = np.arange(n) / SR
roar = np.zeros(n)
for lo, hi, a in [(250, 700, 1.0), (600, 1300, 0.8), (1200, 2600, 0.45), (2600, 4200, 0.18)]:
    b = band(rng.standard_normal(n), lo, hi)
    mod = 1 + 0.35 * np.sin(2 * np.pi * rng.uniform(0.4, 1.3) * t + rng.uniform(0, 6)) + 0.2 * np.sin(2 * np.pi * rng.uniform(2, 4) * t)
    roar += a * b / (np.abs(b).max() + 1e-9) * mod
clap = np.zeros(n)
for k in range(int(7 * 140)):
    i = rng.integers(0, n - 2000); L = rng.integers(300, 900)
    clap[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 5)) * rng.uniform(0.3, 1)
clap = band(clap, 800, 6000)
env = np.minimum(1, t / 0.35) * np.minimum(1, (7 - t) / 0.8)
crowd = (roar / np.abs(roar).max() * 0.8 + clap / np.abs(clap).max() * 0.55) * env
crowdR = np.roll(crowd, 400) * 0.9 + band(rng.standard_normal(n), 400, 1500) * 0.02
write("crowd.wav", crowd, crowdR)
print("ok")
