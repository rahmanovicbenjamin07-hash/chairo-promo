"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off the waveform + spectrogram, NOT only Whisper: the cues hang on them). From ../na-nulu/tools/v4-cut.py; only the table is new."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
E, E2, D, T, F, K, S = "edin-all", "edin-b", "dino-all", "tarik-all", "faruk-all", "kenan-all", "senad-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (E, 0, 3.92, "Kad god dođem iz Njemačke za praznike kod frizera nema mjesta", [.02, .3, .58, .9, 1.025, 1.435, 1.63, 2.385, 2.48, 2.97, 3.35]),
 "l2": (E, 4.22, 6.74, "Zato sam ovaj put zakazao preko Čeira", [4.29, 4.64, 4.895, 5.215, 5.39, 5.92, 6.17]),
 "l3": (E, 6.82, 8.7, "I napokon mir", [6.885, 7.02, 7.92]),
 "l8": (E, 8.95, 11.7, "Ako im kažem pravu platu svi će tražit pare", [9.02, 9.215, 9.36, 9.73, 10.06, 10.42, 10.77, 10.915, 11.28]),
 "l9": (E, 11.97, 13.08, "Hiljadu i dvjesta", [12.04, 12.465, 12.55]),
 "l14": (E, 13.3, 15.82, "Ne smijem im reć da je moj inače je gotovo", [13.375, 13.53, 13.87, 13.985, 14.225, 14.345, 14.43, 14.735, 15.06, 15.185]),
 "l16": ("edin-scream", .12, 1.75, "Moj au to", [.14, .83, 1.27]),   # v6: a real scream, plain; three starts (MOOOJ, AU, TOOO); it is cut off by the slam on the glass (raw it goes on to 2.05)
 "l18": (E2, 1.45, 6.35, "Auto ide limaru Al prvi put sam za praznike ošišan bez čekanja", [1.52, 1.96, 2.19, 3.28, 3.525, 3.835, 3.995, 4.17, 4.365, 4.85, 5.46, 5.7]),   # v5: sad
 "cta": ("edin-cta", .03, 6.0, "Frizeru nek te dijaspora ne zove tek kad stigne Klikni link u bio tamo imaš aplikaciju besplatno", [.08, .76, .98, 1.11, 1.6, 1.76, 2.15, 2.4, 2.55, 3.34, 3.6, 3.86, 3.95, 4.43, 4.7, 4.95, 5.42]),   # v6, the owner's line
 "l4": (D, 0, 2.0, "I Kolika je plata gore", [.035, .875, 1.19, 1.28, 1.595]),
 "l11": (D, 2.14, 3.14, "Drži brate", [2.21, 2.58]),
 "l17": (D, 3.24, 4.7, "A kolika je rata", [3.31, 3.81, 4.14, 4.21]),
 "l5": (T, 0, 1.0, "Kad se vraćaš", [.05, .2, .35]),
 "l10": (T, 1.07, 2.28, "U Njemačkoj", [1.13, 1.22]),
 "l6": (F, .13, 1.98, "Ima l' tamo šta za mog malog", [.19, .45, .55, .77, 1, 1.13, 1.32]),
 "l7": (K, 0, 1.08, "Kad ćeš se ženit", [.05, .25, .43, .57]),
 "l12": (K, 1.32, 2.36, "Tebi džabe", [1.385, 1.79]),
 "l13": (S, 0, 2.7, "Čiji je onaj novi Mercedes Zatvorio me", [.03, .33, .42, .61, .87, 1.79, 2.39]),
 "l15": (S, 2.88, 5.27, "Ničiji Onda ću ga malo gurnuti", [2.95, 3.885, 4.13, 4.26, 4.36, 4.62])}
LIFT = {"l13": [(2.34, 2.7, 5)], "l15": [(3.33, 3.44, 5), (3.44, 3.62, 9), (4.93, 5.24, 6)], "cta": [(2.86, 3.03, 8), (5.6, 5.96, 6)]}   # line: [(from, to, dB), ...] in raw seconds, for a syllable the actor swallowed: "ME" in "Zatvorio me" (v6), "NičiJI" (heard "Nići" in the mix), "gurnuTI", "stigNE", "besplatNO"
FADE = {"l16": (.04, .035)}   # fade in, fade out
def cut(k, src, a, b):
    fi, fo = FADE.get(k, (0, 0)); fd = f",afade=t=in:d={fi},afade=t=out:st={b - a - fo:.3f}:d={fo}" if fi else ""
    up = "".join(f",volume={g}dB:enable='between(t,{x - a:.3f},{y - a:.3f})'" for x, y, g in LIFT.get(k, []))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{up},{EQ}{fd}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
for k, (src, a, b, txt, st) in C.items():
    ws = txt.split(); assert len(ws) == len(st), k; cut(k, src, a, b)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
