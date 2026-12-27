"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(from Whisper + the envelope where a cue needs them, else spread by letters inside a run). cta = the same take as sjedi / auto-u-salonu (copied, already cut)."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
H, K, T, E, D, M = "haris-all", "kenan-all", "tarik-all", "edin-all", "dino-all", "emir-all"
# line: (take, from, to, [(words, first start, end), ...])
C = {"l1": (H, 0, 2.02, [("Večeras je", .04, .76), ("prosim", .78, 1.33), ("u sedam", 1.35, 1.92)]), "l4": (H, 2.1, 3.7, [("Au", 2.18, 2.83), ("Vrat", 2.93, 3.58)]), "l9": (H, 3.77, 5.61, [("Kenane", 3.86, 4.15), ("ukočio sam se", 4.16, 5.5)]),
 "l11": (H, 5.63, 6.6, [("Ne mogu", 5.72, 6.5)]), "l14d": (H, 6.6, 7.8, [("Vrata", 6.68, 7.68)]), "l15": (H, 7.82, 8.88, [("Prošlo je", 7.91, 8.76)]), "l16": (H, 8.91, 11.71, [("Kenane", 9.0, 9.27), ("Nakrivo je", 9.29, 10.35), ("Pet do sedam je", 10.59, 11.6)]), "l18": (H, 11.72, 12.6, [("Dokle", 11.81, 12.4)]),
 "l3a": (K, 0, 1.34, [("Vrata", .06, 1.22)]), "l10": (K, 1.45, 2.42, [("Ne mrdaj", 1.54, 2.3)]), "l12": (K, 2.58, 3.64, [("Pod libelu", 2.69, 3.5)]), "l14a": (K, 3.7, 5.02, [("Vrata", 3.8, 4.9)]), "l17": (K, 5.08, 6.57, [("Eto", 5.17, 5.53), ("Tako drži", 5.83, 6.43)]),
 "l19": (K, 6.69, 7.92, [("Dok ne", 6.79, 6.99), ("kaže", 7.0, 7.32), ("da", 7.33, 7.78)]), "l21": (K, 8.13, 11.5, [("Nek ti klijenti", 8.22, 8.68), ("zakazuju", 8.69, 9.27), ("u", 9.28, 9.33), ("aplikaciji", 9.34, 10.1), ("a ne na vratima", 10.3, 11.34)]),
 "l2": (T, 0, .97, [("Ima l' gužve", .04, .84)]), "l13": (T, 1.07, 1.84, [("A sad", 1.17, 1.7)]), "l20": (T, 1.94, 3.36, [("Ima u pola osam", 2.04, 3.24)]),
 "l5": (E, 0, 2.88, [("Radite", .11, .56), ("E", .6, .74), ("super", .76, 1.3), ("doći ću sutra", 1.64, 2.75)]), "l3c": (E, 2.93, 4.18, [("Vrata", 3.03, 4.06)]), "l14c": (E, 4.31, 5.7, [("Vrata", 4.41, 5.56)]),
 "l3b": (D, 0, 1.27, [("Vrata", .05, 1.15)]), "l7": (D, 1.46, 3.33, [("Jesi l' ti rođen u tramvaju", 1.56, 3.2)]), "l14b": (D, 3.39, 4.58, [("Vrata", 3.49, 4.46)]),
 "l6": (M, 0, 1.78, [("Kod vas nešto puše", .07, 1.64)]), "l8": (M, 1.94, 3.92, [("Jesam", 2.04, 2.77), ("U trojci", 3.09, 3.78)])}
LIFT = {}   # line: (from, to, dB) in raw seconds, for a syllable the actor swallowed
ST = {"l3c": -1.5, "l14c": -1.5}   # Faruk shouts with Edin's actor, 1.5 semitones lower, same length
for k, (src, a, b, runs) in C.items():
    up = "".join(f",volume={g}dB:enable='between(t,{x - a:.3f},{y - a:.3f})'" for x, y, g in [LIFT[k]]) if k in LIFT else ""
    q = 2 ** (ST.get(k, 0) / 12); st = f",asetrate={48000 * q:.0f},aresample=48000,atempo={1 / q:.6f}" if k in ST else ""
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{up}{st},{EQ}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    w = []
    for txt, s, e in runs:
        ws = txt.split(); n = sum(len(x) + 1 for x in ws); p = 0
        for x in ws: w.append([round(s + (e - s) * p / n - a, 3), x]); p += len(x) + 1
    json.dump({"words": w}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
