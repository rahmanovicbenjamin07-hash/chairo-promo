"""make-ring.py: assets/sfx/ring-425.wav = the European ringing tone (425 Hz, one long tone), synthesised here. A trace of overtones, as a small speaker makes them, so that a phone can play it"""
import subprocess, numpy as np
SR = 48000; t = np.arange(int(1.2 * SR)) / SR; x = np.sin(2 * np.pi * 425 * t); x = np.tanh(1.1 * x + 0.12) ; x -= x.mean(); n = int(0.012 * SR); x[:n] *= np.sin(np.linspace(0, np.pi / 2, n)) ** 2; x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2; x *= 0.5 / np.abs(x).max()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s16le", "assets/sfx/ring-425.wav"], input=x.astype(np.float32).tobytes(), check=True)
