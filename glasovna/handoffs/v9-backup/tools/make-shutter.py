# v12: a camera shutter click for the photo-flash pop (assets/sfx/shutter.wav): two clicks ~55 ms apart (open / close),
# each = a few ms of high-passed noise + a short metallic ring. Deterministic (seeded). stdlib only.
import math, random, struct, wave, os
SR = 48000; random.seed(7)
out = [0.0] * int(SR * 0.2)
def click(t0, amp, ring_hz, ring_dec, noise_ms):
    s0 = int(t0 * SR); prev = 0.0
    for i in range(int(SR * 0.06)):
        t = i / SR; n = random.uniform(-1, 1); hp = n - prev; prev = n           # crude high-pass = brighter noise
        env_n = math.exp(-t / (noise_ms / 1000)) if t < noise_ms * 4 / 1000 else 0
        ring = math.sin(2 * math.pi * ring_hz * t) * math.exp(-t / ring_dec) * 0.5 + math.sin(2 * math.pi * ring_hz * 1.73 * t) * math.exp(-t / (ring_dec * 0.6)) * 0.25
        atk = min(1.0, i / 24)                                                   # 0.5 ms attack: no DC thump
        if s0 + i < len(out): out[s0 + i] += amp * atk * (0.8 * hp * env_n + ring)
click(0.004, 0.9, 3300, 0.006, 2.2)
click(0.060, 0.65, 2400, 0.008, 3.0)
pk = max(abs(x) for x in out); out = [x / pk * 0.89 for x in out]
p = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx", "shutter.wav")
with wave.open(p, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(x * 32767)) for x in out))
print("wrote", os.path.normpath(p))
