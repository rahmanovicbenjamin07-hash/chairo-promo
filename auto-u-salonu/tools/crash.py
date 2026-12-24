"""crash.py: the hit as one dense sound, assets/sfx/crash-mix.wav (the hit is at 0.70 s). Real recordings only, layered, then driven so its body stays up."""
import subprocess, numpy as np
SR = 48000; D = "assets/sfx/dl/"
def load(f, a=0, d=9): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)[int(a * SR):int((a + d) * SR)]
def low(x, hz): k = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(k / (1 + (f / hz) ** 4), len(x))
def slow(x, q): return np.interp(np.arange(0, len(x) - 1, q), np.arange(len(x)), x)
out = np.zeros(int(3.9 * SR)); HIT = 0.70
def put(x, t, db, fi=0.002, fo=0.3):
    x = x / np.abs(x).max() * 10 ** (db / 20); n = int(fi * SR); m = min(len(x), int(fo * SR)); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); i = int(t * SR); x = x[:len(out) - i]; out[i:i + len(x)] += x
put(load(D + "426021.mp3", 0.70, 0.68), 0.0, -15, 0.12, 0.02)          # the tyres, well under the hit
put(load(D + "426021.mp3", 1.40, 2.0), HIT, 0, fo=0.8)                  # the car's impact
put(slow(load(D + "426021.mp3", 1.40, 0.6), 0.6), HIT, -2, fo=0.5)      # its body, an octave-ish lower
put(low(slow(load("assets/sfx/thud.wav"), 0.6), 300), HIT, 0, fo=0.2)
put(load(D + "567249.mp3", 0, 3.2), HIT + 0.03, -3, fo=1.4)             # bricks
put(load(D + "592388.mp3", 0, 2.4), HIT + 0.02, -4, fo=1.0)             # glass
put(load(D + "418861.mp3", 0.1, 2.0), HIT + 0.65, -9, fo=1.0)           # rubble settling
i = int(HIT * SR); env = np.ones(len(out)); env[i:i + int(.55 * SR)] = 1; t = np.arange(len(out) - i) / SR; env[i:] = np.where(t < 0.45, 1.15, 0.2 + 0.95 * np.exp(-(t - 0.45) * 4.2))
y = np.tanh(out * env * 1.25)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "assets/sfx/crash-mix.wav"], input=y.astype(np.float32).tobytes(), check=True)
r = lambda a, b: 20 * np.log10(np.sqrt(np.mean(y[int(a * SR):int(b * SR)] ** 2))); print("rms skid %.1f hit %.1f tail %.1f %.1f" % (r(0.1, .65), r(.7, 1.2), r(1.4, 1.9), r(2.4, 2.9)))
