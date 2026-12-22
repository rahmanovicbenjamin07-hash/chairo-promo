"""v4-cut.py: the ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line, cut in the pauses, with the owner's voice EQ, and <line>.json
with the word starts (WORDS: s in the RAW take; Whisper large-v3 + medium as a guide, pauses and closures from the envelope). Also the "Ja!" crowd from the same takes."""
import subprocess, json, os, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, "..", "assets/vo-takes"); SFX = os.path.join(H, "..", "assets/sfx/dl")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
W = json.load(open(os.path.join(R, "words.json")))
CUT = {"l1": ("haris-all", 0, 2.12), "l3": ("haris-all", 2.26, 3.66), "l7": ("haris-all", 3.74, 5.69), "l9": ("haris-all", 5.78, 7.13), "l15": ("haris-all", 7.15, 7.94), "l18": ("haris-all", 8.03, 10.2), "l21": ("haris-all", 10.21, 11.69),
  "l2": ("dino-all", 0, 2.34), "l4": ("dino-all", 2.48, 3.44), "l6": ("dino-all", 3.6, 5.22), "l14": ("dino-all", 5.34, 7.0), "l5": ("tv-all", 0, 4.6), "l8": ("tv-all", 4.76, 7.05), "l13": ("tv-all", 7.18, 10.64),
  "l19": ("emir-all", 0, 2.66), "l20": ("emir-all", 2.78, 4.33), "l22": ("emir-all", 4.4, 5.66), "l10": ("cop", 0, 3.9), "l11": ("kom", 0, 2.2), "l12": ("gol", 0, 1.58), "l16": ("kenan-all", 0, 1.0), "cta": ("kenan-all", 1.2, 3.9)}
for k, (src, a, b) in CUT.items():
    f = os.path.join(R, k)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(R, "raw", src + ".mp3"), "-ss", str(a), "-to", str(b), "-af", EQ, "-ac", "1", "-ar", "48000", f + ".wav"], check=True)
    json.dump({"words": [[round(max(0, t - a), 3)] for t in W[k]]}, open(f + ".json", "w"))
# the crowd: four real "Ja!" + pitch-shifted copies, spread in time; 0 = near, 1/2 = the two sides further away
JA = [("haris-all", 11.74, 12.4), ("dino-all", 7.13, 7.75), ("tv-all", 10.75, 11.36), ("kom", 2.27, 2.94)]; SR = 48000; rng = np.random.default_rng(7)
def ja(i, st):
    s, a, b = JA[i]; r = 2 ** (st / 12)
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(R, "raw", s + ".mp3"), "-ss", str(a), "-to", str(b), "-af", f"{EQ},aresample=48000,asetrate={48000*r},aresample=48000,atempo={1/r}", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
    on = np.where(np.abs(x) > np.abs(x).max() * .06)[0]; x = x[on[0]:on[-1]]; return x / np.sqrt(np.mean(x ** 2))
for n, (cnt, spread) in enumerate([(7, .10), (7, .2), (8, .3)]):
    y = np.zeros(int(1.3 * SR))
    for m in range(cnt):
        x = ja((m + n) % 4, 0 if n == 0 and m < 4 else rng.uniform(-3, 3)); o = 0 if m == 0 else int(rng.uniform(0, spread) * SR); x = x[: len(y) - o]; y[o:o + len(x)] += x * (1 if m < 3 else .7)
    y *= .8 / np.abs(y).max(); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "48000", "-ac", "1", "-i", "-", os.path.join(SFX, f"ja-v{n}.wav")], input=y.astype(np.float32).tobytes(), check=True)
