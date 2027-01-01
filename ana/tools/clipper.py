"""tools/clipper.py: makes the film's one noise. 655747 "Hair Clippers.mp3" (VIPERSTRONG, Freesound CC0) levelled to one steady loop, softer at 3 kHz and above 6.5 kHz so it doesn't hurt, with a switch click in front.
→ assets/sfx/masinica.wav (8 s, starts at full level within 40 ms), masinica-off.wav (the switch), under.wav (the client talking on under it: words nobody is meant to catch)."""
import asyncio, os, subprocess, numpy as np, edge_tts
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); SR = 48000; X = os.path.join(R, "assets/sfx"); db = lambda v: 10 ** (v / 20)
def dec(f, af="anull"): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
def save(n, x): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s16le", os.path.join(X, n)], input=(x / np.abs(x).max() * .9).astype(np.float32).tobytes(), check=True)
c = dec(os.path.join(X, "dl/655747.mp3"), "highpass=f=90,equalizer=f=3000:t=q:w=1:g=-6,equalizer=f=220:t=q:w=1:g=5,lowpass=f=6500")[int(1.4 * SR):int(5.2 * SR)]
e = np.sqrt(np.convolve(c ** 2, np.ones(4800) / 4800, "same")) + 1e-6; c = (c / e)[4800:-4800]; f = 3600; y = c.copy()
while len(y) < 8 * SR: y = np.concatenate([y[:-f], y[-f:] * np.sqrt(np.linspace(1, 0, f)) + c[:f] * np.sqrt(np.linspace(0, 1, f)), c[f:]])
y = np.clip(y[:8 * SR], -3.2, 3.2); up = int(.04 * SR); y[:up] *= np.linspace(.3, 1, up)
t = np.arange(1200) / SR; k = np.sin(2 * np.pi * 1700 * t) * np.exp(-t * 600) + .8 * np.sin(2 * np.pi * 640 * t) * np.exp(-t * 380); y[:1200] += 2.2 * k; save("masinica.wav", y); save("masinica-off.wav", np.concatenate([k, np.zeros(2400)]))
async def go():
    u = os.path.join(X, "under.mp3"); await edge_tts.Communicate("уложиш хиљаду, доведеш двојицу, па они доведу још двојицу, и само гледаш како расте", "sr-RS-NicholasNeural", rate="+10%").save(u); x = dec(u, "lowpass=f=1500"); on = np.where(np.abs(x) > .02)[0][0]; save("under.wav", x[on:]); os.remove(u)
asyncio.run(go())
