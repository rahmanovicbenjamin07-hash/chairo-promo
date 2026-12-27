"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, an age by pitch (semitones, same length),
and <line>.json with word starts (read from spectrograms where a cue needs them, else spread by letters inside a run). Crowd lines get two free pitched copies each."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, T, D, A, S, U = "kenan-all", "tarik-all", "dedo-all", "amra-all", "sin-all", "unuk-all"
# line: (take, from, to, [(words, first start, end), ...], semitones, crowd)
C = {"l2": (K, 0, .95, [("Imaš", .05, .3), ("termin", .37, .8)]),
 "l4": (K, 1.1, 2.62, [("Samo", 1.19, 1.4), ("još", 1.43, 1.66), ("jedan", 1.67, 1.88), ("ispred", 1.9, 2.15), ("tebe", 2.17, 2.5)]), "l7": (K, 2.8, 3.8, [("Samo", 2.88, 3.1), ("još", 3.12, 3.33), ("jedan", 3.35, 3.69)]),
 "l10": (K, 3.95, 5.15, [("Izvoli", 4.04, 4.45), ("ti si", 4.5, 5.06)]), "l14": (K, 5.38, 6.95, [("Pa", 5.49, 5.65), ("šta da šišam", 5.8, 6.84)]),
 "l18": (K, 7.06, 8.6, [("Samo", 7.15, 7.36), ("još", 7.39, 7.6), ("jedan", 7.62, 7.83), ("ispred", 7.85, 8.1), ("tebe", 8.12, 8.46)]), "l20": (K, 8.77, 12.5, [("Da ti klijenti ne ostare na klupi", 8.87, 10.5), ("nek zakažu sami u aplikaciji", 10.56, 12.39)]),
 "l1": (T, 0, 3.02, [("Kenane", .03, .45), ("spašavaj", .47, 1.1), ("večeras", 1.36, 1.75), ("vodim", 1.77, 1.98), ("Amru", 2.0, 2.25), ("na", 2.26, 2.38), ("doček", 2.42, 2.94)]),
 "l3": (T, 3.06, 5.55, [("Ma kakav termin", 3.15, 3.95), ("sačekat ću pet minuta", 4.05, 5.46)]), "l6": (T, 5.7, 7.08, [("Amra", 5.79, 6.1), ("sljedeći sam", 6.15, 6.98)]), "l9": (T, 7.18, 8.82, [("Samo još jedan ispred mene", 7.27, 8.72)], -1.5),
 "l11": (D, 0, 1.72, [("Nema", .02, .34), ("žurbe", .36, .92), ("čekam", 1.13, 1.59)]), "l12": (D, 1.9, 2.42, [("Ja", 1.97, 2.29)]),
 "l13": (D, 2.58, 6.28, [("Kenane", 2.66, 3.2), ("spašavaj", 3.28, 4.12), ("večeras", 4.4, 4.83), ("vodim", 4.85, 5.17), ("Amru", 5.2, 5.48), ("na", 5.5, 5.63), ("doček", 5.66, 6.16)]), "l16": (D, 6.42, 7.72, [("Kad si ti zakazao", 6.53, 7.63)]),
 "l5": (A, 0, 2.07, [("Tariče", .03, .6), ("matičar nas čeka", .64, 1.97)]), "l19": ("l19-v4", 0, 3.62, [("Ljepotanu", .07, 1.1), ("kasnimo", 1.35, 1.85), ("pedeset", 1.93, 2.55), ("dvije", 2.65, 2.97), ("godine", 3.01, 3.52)], -2),
 "l8": (S, .02, 2.12, [("Babo", .09, .45), ("mama pita kad ćeš kući", .49, 2.02)], 3), "l15": (U, .04, 1.36, [("Imam termin u pet", .1, 1.26)], 2), "l17": (U, 1.55, 2.82, [("Jutros", 1.63, 2.0), ("dedo", 2.03, 2.71)], 2),
 "cd": (S, 2.28, 4.08, [("Tri", 2.33, 2.75), ("dva", 2.79, 3.3), ("jedan", 3.34, 4.05)], 0, 1), "cdb": (U, 2.99, 4.83, [("Tri", 3.04, 3.45), ("dva", 3.47, 4.03), ("jedan", 4.05, 4.8)], 0, 1), "cdc": (A, 5.55, 7.32, [("Tri", 5.6, 6.0), ("dva", 6.0, 6.6), ("jedan", 6.6, 7.27)], 0, 1),
 "sn": (S, 4.14, 5.45, [("Nova", 4.2, 5.4)], 0, 1), "snb": (U, 4.87, 6.12, [("Nova", 4.93, 6.05)], 0, 1), "snc": (A, 7.38, 8.68, [("Nova", 7.42, 8.6)], 0, 1)}
def pitch(n): r = 2 ** (n / 12); return f"asetrate={44100 * r:.0f},aresample=44100,atempo={1 / r:.6f}"
for k, v in C.items():
    src, a, b, runs = v[:4]; st = v[4] if len(v) > 4 else 0; crowd = len(v) > 5; head = f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=44100"
    if crowd: fc = f"{head},asplit=3[x][y][z];[y]{pitch(-1.8)},adelay=35,volume=-4dB[y1];[z]{pitch(1.6)},adelay=60,volume=-6dB[z1];[x][y1][z1]amix=inputs=3:duration=longest:normalize=0,volume=-5dB,{EQ}[o]"
    else: fc = f"{head}{',' + pitch(st) if st else ''},{EQ}[o]"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-filter_complex", fc, "-map", "[o]", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    w = []
    for txt, s, e in runs:
        ws = txt.split(); n = sum(len(x) + 1 for x in ws); q = 0
        for x in ws: w.append([round(s + (e - s) * q / n - a, 3), x]); q += len(x) + 1
    json.dump({"words": w}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
