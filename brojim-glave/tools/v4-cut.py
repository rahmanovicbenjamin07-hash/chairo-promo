"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../hrabar/tools/v4-cut.py. The boy = Teddy, a real boy's voice, 1-2 semitones lower (until v4 Maja +4 semitones: "sounds like a little girl").
cta = the owner's outro of v6 (until v5 Luka's take from kolika-je-plata)."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
H, K, D, S, E = "haris-all", "kenan-all", "dino-all", "sat-all", "emir-boy"
B = "haris-b"   # the two lines the owner added on v4
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (H, .02, 4.68, "Svaki muškarac ovo radi Prođeš pored frizera i brojiš glave", [.07, .72, 1.39, 1.62, 2.37, 2.71, 2.94, 3.58, 3.77, 4.16]),
 "l2": (H, 4.94, 6.78, "Četiri Ma jok", [5.0, 5.86, 6.12]),
 "l3": (H, 7.02, 10.64, "Da uđem i pitam Nema šanse Samo da me ne skontaju", [7.1, 7.3, 7.52, 7.65, 8.34, 8.73, 9.48, 9.82, 9.9, 9.99, 10.08]),
 "l4": (H, 10.85, 12.92, "Aha aha PET", [10.91, 11.43, 12.32]),
 "l5": (H, 13.04, 14.66, "Sedam Odakle", [13.09, 13.88]),
 "l6": (H, 14.92, 16.2, "Emire koliko ih je", [14.98, 15.53, 15.86, 16.0]),
 "l8": (H, 16.29, 17.12, "Ne viči", [16.35, 16.6]),
 "l12": (H, 17.24, 18.22, "SKONTALI ME", [17.3, 17.92]),
 "l13b": (H, 18.34, 19.16, "U Chairu", [18.41, 18.54]),
 "l14": (H, 19.24, 20.66, "Ima u pola šest", [19.3, 19.63, 19.77, 20.0]),
 "l15": (H, 20.84, 21.42, "A oni", [20.9, 21.05]),
 "l17": (H, 21.66, 23.42, "Od sad brojim s kauča", [21.72, 21.87, 22.37, 22.74, 22.84]),
 "l10": (K, 0, 1.36, "Evo ga opet", [.04, .5, .62]),
 "l16": (K, 1.82, 3.24, "Oni samo sjede", [1.87, 2.12, 2.54]),
 "l11": (D, .24, 1.6, "Dvanaesti put", [.3, 1.14]),
 "l9": (S, .02, 3.1, "Bravo 20.000 koraka", [.06, 1.1, 2.38]),
 "l7": (E, .03, .93, "SEDAM", [.07]),
 "l13": ("emir-boy-r", 0, 1.94, "A što ne zakažeš u Chairu", [.03, .14, .5, .6, 1.1, 1.27]),
 "l14b": (B, 0, 1.48, "Ovo je prelahko", [.04, .3, .58]),
 "l14c": (B, 1.65, 3.2, "Eee Kenane", [1.7, 2.41]),
 "cta": ("haris-cta", .03, 4.72, "Frizeru pređi na aplikaciju besplatno klikni link u bio tamo imaš sve", [.09, .84, 1.1, 1.22, 1.88, 2.64, 2.98, 3.2, 3.36, 3.86, 4.06, 4.34])}
ST = {"l7": -1, "l13": -2}   # the boy a little lower (owner on v4: "too high pitched"): the question about 288 Hz, SEDAM about 220
UP = {"l11": [(.86, 9, 7)], "l10": [(.88, 9, 6)], "l4": [(1.45, 1.51, 9), (1.86, 2.05, 8)]}   # from, to (seconds in the cut line), dB: "put" and "-pet" are almost swallowed; the soft P and T of "PET" drown in the street
for k, (src, a, b, txt, st) in C.items():
    ws = txt.split(); assert len(ws) == len(st), k; p = 2 ** (ST.get(k, 0) / 12)
    sh = f",asetrate={round(48000 * p)},aresample=48000,atempo={1 / p:.6f}" if p != 1 else ""
    for t, u, g in UP.get(k, []): sh += f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
