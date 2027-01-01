"""tools/riser.py: the build-up of "Ana" (v6): the climbing strings and the screaming high ones, both bent upwards, so that it gets louder AND higher and a phone plays it. Writes assets/sfx/es/riser.wav: 2.2 s, its last sample = the moment it is cut dead."""
import subprocess, wave, numpy as np
SR = 48000; D = 2.2
load = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", "assets/sfx/es/" + f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).astype(float)
def bend(f, end, r0, r1, lo, tilt):   # the last D seconds before `end`, played slower at first and faster at the end
    x = load(f); n = int(D * SR); r = r0 * (r1 / r0) ** np.linspace(0, 1, n); p = np.cumsum(r); p = end * SR - (p[-1] - p); y = np.interp(p, np.arange(len(x)), x)
    k = np.fft.rfft(y); fr = np.fft.rfftfreq(n, 1 / SR); y = np.fft.irfft(k * (fr / np.sqrt(fr ** 2 + lo ** 2)) ** 2, n)
    w = int(.1 * SR); e = np.sqrt(np.convolve(y ** 2, np.ones(w) / w, "same")) + 1e-6; y = y / e ** .7   # even first, then one steady climb
    y = y * 10 ** (np.linspace(tilt, 0, n) / 20); return y / np.sqrt(np.mean(y[-SR // 4:] ** 2))
s = 1.0 * bend("strings.mp3", 5.52, .95, 1.35, 180, -20) + .62 * bend("screech.mp3", 7.34, .78, 1.3, 500, -26)
s = np.tanh(s / 2.2); s *= .9 / np.abs(s).max(); s[:2400] *= np.linspace(0, 1, 2400)
w = wave.open("assets/sfx/es/riser.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((s * 32767).astype("<i2").tobytes()); w.close(); print("riser.wav", len(s) / SR, "s")
