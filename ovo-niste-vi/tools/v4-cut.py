"""v4-cut.py: the nine ElevenLabs calls (assets/vo-takes/raw/<who>-all.mp3, one per character) -> one wav per line, cut in the pauses (no EQ, no level: the build does that)."""
import subprocess, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
CUT = {
  "l2": ("tarik", 0, 2.04), "l4": ("tarik", 2.04, 7.06), "l6": ("tarik", 7.06, 8.77), "l7": ("tarik", 8.77, 9.97), "l9": ("tarik", 9.97, 11.04), "l16": ("tarik", 11.04, 12.25), "l19": ("tarik", 12.25, 15.63), "l22": ("tarik", 15.63, 16.94), "cta": ("tarik", 16.94, 20),
  "l1": ("pol", 0, 1.52), "l3": ("pol", 1.52, 2.86), "l24": ("pol", 2.86, 4.4), "l25": ("pol", 4.4, 5.76),
  "l8": ("sal", 0, 1.5), "l10": ("sal", 1.5, 3.1), "l15": ("sal", 3.1, 4.47), "l17": ("sal", 4.47, 6.42), "l21": ("sal", 6.42, 7.84), "l23": ("sal", 7.84, 9.76),
  "l14": ("lej", 0, 2.03), "l18": ("lej", 2.03, 3.6), "l5": ("tel", 0, 1.36), "l11": ("bank", 0, 2.4), "l12": ("rec", 0, 2.24), "l13": ("mat", 0, 1.28), "l20": ("kenan", 0, 2.4)}
for k, (src, a, b) in CUT.items():
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{R}/raw/{src}-all.mp3", "-ss", str(a), "-to", str(b), "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
# the outro (v8): ONE whole take, no splice, no cut inside (the owner heard the v7 splice/pause after "Pošalji"). Only the whispered last syllables are raised 7 dB
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{R}/raw/cta-v8.mp3", "-af",
  "aresample=48000,volume='1+1.24*clip((t-2.76)/0.08,0,1)':eval=frame", "-ac", "1", "-ar", "48000", f"{R}/cta.wav"], check=True)
