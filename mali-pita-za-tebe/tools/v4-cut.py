"""v4-cut.py: ElevenLabs takes (one call per character, Lana's shouts in their own; assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, Whisper only as a guide: the cues hang on them). From ../vidio-je/tools/v4-cut.py."""
import subprocess, json, os
from concurrent.futures import ThreadPoolExecutor
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
L, S, K, B = "lana-talk", "lana-shout", "kenan-all", "mali"   # Lana = Sara, Kenan (and the outro) = Ivan, the boy = Teddy
BOY = "asetrate=44100*0.890899,aresample=44100,atempo=1.122462,"   # 2 semitones lower, length kept: his loud take sits at 300-337 Hz (owner on such voices: "sounds like a little girl")
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (L, .08, 3.6, "Mislim da me muž vara Eno ga sređuje se", [.16, .6, .72, .88, 1.17, 2.13, 2.42, 2.66, 3.3]),
 "l2": ("lana-pise", .05, 4.0, "Piše mu neka Amra Idu praznici treba da se sredimo", [.1, .33, .53, .88, 1.81, 2.06, 2.93, 3.2, 3.3, 3.45]),   # v5: she says who writes (owner: "Amra…" alone sounded like calling her; that take is in lana-talk 3.82-7.2)
 "l4": (L, 7.28, 9.02, "Ti si MUŠKI frizer", [7.35, 7.53, 7.68, 8.32]),
 "l5": (L, 9.12, 10.98, "Mali stalno pita za tebe", [9.2, 9.62, 10.02, 10.28, 10.5]),
 "l6": (L, 11.02, 12.62, "Mi smo u braku TRI", [11.07, 11.28, 11.45, 11.55, 12.05]),
 "l9": (L, 12.79, 14.26, "To je samo frizura", [12.83, 12.98, 13.1, 13.48]),
 "l10": (L, 14.4, 15.3, "A Amra", [14.44, 14.8]),
 "l12": (L, 15.4, 18.14, "Nek zakaže u Chairu da se ovo ne desi opet", [15.46, 15.62, 16.06, 16.14, 16.64, 16.78, 16.88, 17.1, 17.28, 17.55]),
 "l13": (L, 18.28, 20.14, "A za koga se ti sređuješ", [18.32, 18.66, 18.83, 19.1, 19.27, 19.45]),
 "l14": ("lana-aww", 1.46, 2.62, "Awww", [1.52]),   # v5: melts at "Za tebe." (the take says it twice, the second one falls and lifts at the end)
 "l3": (S, .02, 1.52, "DA SE SREDIMO", [.06, .34, .56]),
 "l5b": (S, 1.62, 2.74, "KOJI MALI", [1.68, 2.09]),
 "l7": (S, 2.88, 3.88, "ISTI TI", [2.92, 3.42]),
 "l8": ("lana-amra", .01, 1.84, "IMAŠ DIJETE S AMROM", [.04, .47, .88, 1.04]),   # the retry: the name held longer (the first take is in lana-shout 3.98-5.6)
 "l11": (S, 5.76, 7.5, "Pa što ne piše TAKO", [5.82, 6.0, 6.4, 6.57, 6.93]),
 "k1": (K, .01, 1.5, "Ljubavi vidi ko je", [.07, .66, 1.0, 1.13]),
 "k2": (K, 1.8, 2.66, "Klijentica", [1.86]),
 "k3": (K, 2.9, 4.72, "Tarik Ima sedam godina", [2.95, 3.62, 3.9, 4.16]),
 "k4": (K, 4.8, 6.62, "Nego šta Moje djelo", [4.86, 5.2, 5.7, 6.08]),
 "k5": ("kenan-bolan", 0, 3.16, "KAKVO DIJETE BOLAN Ja ga ŠIŠAM", [.06, .54, 1.23, 2.03, 2.26, 2.37]),   # v6: + "bolan" (the old take without it: kenan-all 6.72-9.08)
 "k6": (K, 9.24, 10.12, "Hoće ko ja", [9.3, 9.68, 9.82]),
 "k7": (K, 10.35, 12.72, "Mama mu je Da ga sredim za praznike", [10.4, 10.72, 10.88, 11.3, 11.45, 11.53, 11.85, 12.0]),
 "ka": ("kenan-au", 0, .72, "Au", [.04]), "kb": ("kenan-au", 2.24, 3.38, "Alo ženo", [2.3, 2.8]),   # v5: his two reactions to the slaps (the take says "Au" twice, the first is used); v6: she cuts him off, the end of "ženo" is clipped
 "k8": (K, 12.78, 15.14, "Zakazala Bez ijedne poruke", [12.85, 13.8, 14.05, 14.5]),
 "k9": (K, 15.26, 15.98, "Za tebe", [15.3, 15.53]),
 "o1": (K, 16.2, 17.97, "Frizeru nek ti ne pišu kući", [16.26, 16.8, 17.0, 17.08, 17.27, 17.5]),
 "o2": (K, 18.0, 20.7, "Klikni link u bio tamo imaš aplikaciju besplatno", [18.08, 18.35, 18.55, 18.62, 19.14, 19.33, 19.55, 20.05]),
 "b1": (B, .05, 3.59, "Kenane kad ćeš me opet ošišat Ne vidim tablu", [.11, .9, 1.07, 1.3, 1.42, 1.72, 2.53, 2.72, 3.08]),
}
UP = {"k5": [(1.22, 1.66, 4)], "l2": [(1.02, 1.36, 6)], "k6": [(0, .2, 6)], "l11": [(0, .22, 7)]}   # line: [(from, to (seconds in the cut line), dB)]: a swallowed end or first sound
def one(k):
    src, a, b, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = b - a
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,{BOY if src == B else ''}aresample=48000{sh},{EQ},afade=t=in:d=0.012,afade=t=out:st={d - .04:.3f}:d=0.04", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
with ThreadPoolExecutor(8) as x: list(x.map(one, C))
