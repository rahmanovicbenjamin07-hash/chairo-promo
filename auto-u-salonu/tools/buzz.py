"""buzz.py: the trimmer lying on the floor, assets/sfx/trimmer-floor.wav (7 s). A real clipper (Freesound 440997, CC0), its body rung through the boards and chattering against them."""
import subprocess, numpy as np
SR = 48000; x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", "0.5", "-t", "7", "-i", "assets/sfx/dl/440997.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
n = len(x); t = np.arange(n) / SR; k = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
ring = sum(np.fft.irfft(k / (1 + ((f - a) / b) ** 2), n) * g for a, b, g in [(210, 40, 1.3), (430, 60, 1.0), (980, 120, .7)])      # the wooden floor
chat = 0.35 + 0.65 * np.clip(np.sin(2 * np.pi * (21 * t + 0.9 * np.sin(2 * np.pi * 0.7 * t))) * 1.6, 0, 1)                        # it hops on the boards
r = lambda v: v / np.sqrt(np.mean(v ** 2)); y = r(0.55 * r(x) + 0.9 * r(np.tanh(2.2 * r(ring) * chat)) + 0.35 * r(x) * chat) * 0.12
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "assets/sfx/trimmer-floor.wav"], input=y.astype(np.float32).tobytes(), check=True)
