#!/usr/bin/env python3
"""The two "ajjj" on the floor -> assets/sfx/groan-a.wav (Adnan), groan-d.wav (Dino).
The sound itself (breath, pitch, roughness, loudness) is a real man groaning: Freesound 103072 and 171758, both CC0. English groans say "oh"/"ow", so only the
mouth shape is swapped: the slow glide a -> j comes from a free edge-tts "Aaaaj" (LPC cross synthesis, 16 kHz). Muffled at the end: the face is in the floor."""
import subprocess, numpy as np
SR = 16000
def L(f, a=0, d=None, sp=1.0):
    af = f"asetrate={int(48000*sp)},aresample={SR}"
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a)] + (["-t", str(d)] if d else []) + ["-i", f, "-ac", "1", "-af", "aresample=48000," + af, "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).astype(float)
P, W, H = 18, 512, 128; win = np.hanning(W)
def lpc(x):
    x = x * np.hamming(len(x)); r = np.correlate(x, x, "full")[len(x) - 1:len(x) + P]
    R = np.array([[r[abs(i - j)] for j in range(P)] for i in range(P)]) + np.eye(P) * (r[0] * 1e-4 + 1e-9); return np.r_[1, -np.linalg.solve(R, r[1:P + 1])]
pre = lambda x: np.append(x[0], x[1:] - .95 * x[:-1])
def cross(src, mouth):
    a, m = pre(src), pre(mouth); n = (len(a) - W) // H; out = np.zeros(len(a) + W); nf = 1024
    for i in range(n):
        s = a[i * H:i * H + W]; q = int(i / max(1, n - 1) * (len(m) - W)); A, B = lpc(s), lpc(m[q:q + W])
        y = np.fft.irfft(np.fft.rfft(s * win, nf) * np.fft.rfft(A, nf) / np.fft.rfft(B, nf), nf)[:W] * win
        out[i * H:i * H + W] += y * np.sqrt((s ** 2).mean() / ((y ** 2).mean() + 1e-12))
    for k in range(1, len(out)): out[k] += .95 * out[k - 1]
    # the real groan's loudness, frame by frame
    e = lambda x: np.sqrt(np.convolve(x ** 2, np.ones(320) / 320, "same") + 1e-9); o = out[:len(src)]; return o * e(src) / e(o)
M = L("assets/sfx/dl/aaaj-edge-tts.mp3", .36, .56)
for name, x in (("a", L("assets/sfx/dl/103072.mp3", 1.02, .56)), ("d", L("assets/sfx/dl/171758.mp3", 1.24, .66, .94))):
    y = cross(x, M); n = len(y); f = np.ones(n); f[:400] = np.linspace(0, 1, 400); f[-1600:] = np.linspace(1, 0, 1600); y = y * f; y *= .5 / abs(y).max()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "highpass=f=90,lowpass=f=2600,aresample=48000", "-ar", "48000", f"assets/sfx/groan-{name}.wav"], input=y.astype(np.float32).tobytes(), check=True); print(name, n / SR)
