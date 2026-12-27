"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read from the takes where a cue needs them, else spread by letters inside a run). cta = the same take as auto-u-salonu / samo-jos-jedan (copied, already cut)."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, T, E, D, M, H = "kenan-all", "tarik-all", "edin-all", "dino-all", "mirza-all", "haris-all"
# line: (take, from, to, [(words, first start, end), ...])
C = {"l1": (T, 0, .92, [("Ima li mjesta", .04, .76)]), "l3": (T, 1.1, 3.34, [("Ma", 1.16, 1.4), ("dugo je to", 1.41, 2.32), ("Idem", 2.49, 2.74), ("kod", 2.75, 2.87), ("drugog", 2.88, 3.22)]),
 "l5": (T, 3.55, 4.22, [("Fejd", 3.63, 4.1)]), "l6b": (T, 4.32, 5.17, [("HALO", 4.4, 5.03)]), "l12c": (T, 5.22, 5.86, [("Bježi", 5.3, 5.76)]), "l19": (T, 5.9, 7.3, [("Ima mjesta", 5.98, 6.47), ("u", 6.48, 6.56), ("šest", 6.57, 7.13)]),
 "l2": (K, 0, 1.8, [("Ima", .08, .4), ("Poslije njih dvojice", .74, 1.67)]), "l4": (K, 2.03, 4.0, [("Čekaj", 2.1, 2.45), ("Šta šišaš inače", 2.75, 3.86)]), "l6": (K, 4.2, 5.24, [("Okreni se malo", 4.28, 5.1)]),
 "l7": (K, 5.46, 6.62, [("Eto", 5.54, 5.85), ("Sjedi", 6.13, 6.47)]), "l14": (K, 6.87, 8.44, [("Čekaj", 6.95, 7.23), ("Okreni se malo", 7.56, 8.3)]), "l16": (K, 8.63, 9.34, [("Izvoli", 8.71, 9.19)]),
 "l20": (K, 9.58, 12.0, [("Ima i lakši način da zadržiš klijenta", 9.66, 11.84)]),
 "l8": (E, .06, 1.82, [("I", .14, .28), ("ti", .34, .5), ("krenuo kod", .54, .93), ("drugog", .94, 1.71)]), "l10": (E, 1.83, 3.1, [("Ja sam na redu", 1.91, 3.0)]), "l12b": (E, 3.08, 3.85, [("Bježi", 3.15, 3.73)]),
 "l12": (D, 0, .74, [("Bježi", .02, .65)]), "l17": (D, 1.1, 2.54, [("Kako on preko reda", 1.17, 2.41)]), "l9": (M, 0, 1.55, [("Hvala majstore", .06, 1.43)]),
 "l11": (H, 0, 1.02, [("Dobar dan", .03, .91)]), "l13": (H, 1.13, 2.58, [("Da dođem kasnije", 1.21, 2.46)]), "l15": (H, 2.64, 3.94, [("Zakazao sam", 2.72, 3.82)]), "l18": (H, 4.09, 5.58, [("Zakazao sam u Čeiru", 4.17, 5.44)])}
LIFT = {"l7": (5.65, 5.95, 11), "l12": (0, .1, 9)}   # raw seconds, dB: the "o" of "Eto" is almost whispered in the take; the soft "B" of "Bježi" sank under the door
for k, (src, a, b, runs) in C.items():
    up = "".join(f",volume={g}dB:enable='between(t,{x - a:.3f},{y - a:.3f})'" for x, y, g in [LIFT[k]]) if k in LIFT else ""
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{up},{EQ}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    w = []
    for txt, s, e in runs:
        ws = txt.split(); n = sum(len(x) + 1 for x in ws); q = 0
        for x in ws: w.append([round(s + (e - s) * q / n - a, 3), x]); q += len(x) + 1
    json.dump({"words": w}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
