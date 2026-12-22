"""v4-cut.py: the two ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line, cut in the pauses, with the owner's voice EQ,
and <line>.json with the word starts (s in the cut wav, read from spectrogram + envelope, WORDS below; Whisper large-v3 only as a guide)."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
CUT = {"l1": ("kenan-all", 0, 1.1), "l3": ("kenan-all", 1.1, 3.28), "l4": ("kenan-all", 3.28, 5.83), "l5": ("kenan-all", 5.83, 8.27), "l6": ("kenan-all", 8.27, 9.62), "l7": ("kenan-all", 9.62, 13.3),
  "l8": ("kenan-all", 13.3, 14.77), "l13": ("kenan-all", 14.77, 15.74), "l15": ("kenan-all", 15.74, 18.0), "l17": ("kenan-all", 18.0, 19.87), "l19": ("kenan-all", 19.87, 21.13), "l20": ("kenan-all", 21.13, 25.46),
  "l21": ("kenan-all", 25.46, 27.02), "l22": ("kenan-all", 0, 1.1), "l24": ("kenan-all", 27.02, 30.2), "l26": ("kenan-all", 30.2, 31.2), "l27": ("kenan-all", 31.2, 32.76), "cta": ("cta-r", 0, 3.68),
  "l2": ("emir-all", 0, 1.2), "l12": ("emir-all", 1.2, 2.87), "l14": ("emir-all", 2.87, 5.5), "l16": ("emir-all", 5.5, 6.62), "l18": ("emir-all", 6.62, 8.87), "l25": ("emir-all", 8.87, 10.7), "l23": ("emir-all", 0, 1.2), "l28": ("emir-all", 10.7, 12.08)}
WORDS = json.load(open(os.path.join(R, "words.json"))) if os.path.exists(os.path.join(R, "words.json")) else {}
for k, (src, a, b) in CUT.items():
    f = os.path.join(R, k)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(R, "raw", src + ".mp3"), "-ss", str(a), "-to", str(b), "-af", EQ, "-ac", "1", "-ar", "48000", f + ".wav"], check=True)
    if k in WORDS: json.dump({"words": [[t] for t in WORDS[k]]}, open(f + ".json", "w"))
