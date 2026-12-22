"""v4-cut.py: the ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line, cut in the pauses, owner's voice EQ,
and <line>.json with the word starts (s in the cut wav: segment starts measured with silencedetect, the rest from Whisper large-v3 / spread by letters)."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, D, T = "kenan-all", "edin-all", "treci-all"
CTA = json.load(open(R + "/cta-src.json")) if os.path.exists(R + "/cta-src.json") else [K, 13.5, 16.48]
# line: (take, from, to, [(first word's text run, measured start, measured end), ...])
C = {"l1": (K, 0, .9, [("Jel dobro", .04, .61)]), "l9": (K, .95, 2.0, [("Sigurno", 1.13, 1.79)]), "l11": (K, 2.05, 3.6, [("Ako ti kažeš", 2.18, 3.41)]), "l20": (K, 3.65, 4.6, [("Prvo uho", 3.77, 4.36)]),
 "l22": (K, 4.7, 7.25, [("Dobio sam poruku", 4.84, 5.76), ("Potpisan treći", 6.06, 7.05)]), "l24": (K, 7.3, 9.25, [("Šteta", 7.44, 8.0), ("Jedini pošten", 8.14, 9.05)]), "l27": (K, 9.3, 10.5, [("Ne pitam tebe", 9.42, 10.28)]),
 "l28": (K, 10.55, 11.4, [("Jedan", 10.7, 11.25)]), "l28b": (K, 11.42, 12.3, [("dva", 11.53, 12.1)]), "l29": (K, 12.35, 13.4, [("Jel sad dobro", 12.49, 13.18)]),
 "cta": (*CTA, [("Pošalji ovo frizeru kojem uvijek kažeš dobro je", CTA[1] + .08, CTA[2] - .14)]),
 "l2": (D, 0, .95, [("Dobro je", .06, .78)]), "l5": (D, .97, 1.9, [("Šuti", 1.07, 1.71)]), "l7": (D, 1.93, 3.4, [("Neću da", 2.03, 2.38), ("ga uvrijedim", 2.38, 3.24)]), "l10": (D, 3.42, 5.05, [("Sigurno", 3.52, 4.1), ("Top je", 4.15, 4.9)]),
 "l12": (D, 5.08, 6.45, [("Šta ćeš ti ovdje", 5.18, 6.28)]), "l14": (D, 6.47, 8.45, [("Kako je bilo", 6.57, 7.18), ("Ne sada", 7.56, 8.28)]), "l16": (D, 8.46, 10.18, [("Da cijeli grad čita", 8.53, 10.02)]),
 "l19": (D, 10.2, 12.0, [("Sad mu više ne smijem na oči", 10.29, 11.82)]), "l21": (D, 12.02, 13.0, [("Kakvo uho", 12.11, 12.85)]), "l23": (D, 13.01, 14.32, [("Ne poznajem čovjeka", 13.06, 14.12)]),
 "l4": (T, 0, .8, [("Nije", .05, .58)]), "l6": (T, .84, 2.35, [("Krivo je iza uha", .92, 2.15)]), "l8": (T, 2.37, 3.45, [("Pa ja ću", 2.42, 3.27)]), "l13": (T, 3.48, 4.55, [("Živim ovdje", 3.56, 4.37)]), "l15": (T, 4.57, 5.4, [("Daj ovamo", 4.64, 5.24)]),
 "l17": (T, 5.45, 7.6, [("Privatno je", 5.54, 6.19), ("Čita samo salon", 6.35, 7.4)]), "l18": (T, 7.65, 10.25, [("Malo krivo iza uha", 7.73, 9.1), ("Potpis treći", 9.37, 10.06)]), "l30": (T, 10.3, 11.04, [("Dobro je", 10.39, 10.85)])}
C["l25"], C["l26"] = C["l1"], C["l2"]
for k, (src, a, b, runs) in C.items():
    low = "asetrate=44100*0.944,aresample=44100,atempo=1.05932," if src == T else ""      # Treći: one semitone lower, same length
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-to", str(b), "-i", f"{R}/raw/{src}.mp3", "-af", low + EQ, "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    w = []
    for txt, s, e in runs:
        ws = txt.split(); n = sum(len(x) + 1 for x in ws); q = 0
        for x in ws: w.append([round(s + (e - s) * q / n - a, 3), x]); q += len(x) + 1
    json.dump({"words": w}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
