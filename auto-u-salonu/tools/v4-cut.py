"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(run starts measured with silencedetect, words inside a run spread by letters)."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, E, T = "kenan-all", "emir-all", "tarik-all"
C = {"l2": ("l2-v11", 0, 3.2, [("Ma ništa", .05, .95), ("Niko ne kasni kao Tarik", 1.09, 2.93)]), "l2b": (K, 2.17, 4.9, [("Je l' ovaj lik upravo ušao autom u salon", 2.285, 4.72)]), "l4": (K, 5.04, 6.4, [("Moj salon", 5.16, 6.09)]),
 "l6": (K, 6.45, 8.65, [("Tariče", 6.55, 7.09), ("Jesi li ti normalan", 7.22, 8.5)]), "l8": (K, 8.75, 10.05, [("Termin ti je sutra", 8.87, 9.92)]), "l12": (K, 10.1, 11.03, [("Napolje", 10.2, 10.77)]),
 "l1": ("l1-v11", 0, 2.4, [("Brate izvini što sam kasnio", .05, 2.13)]), "l3": (E, 1.28, 3.6, [("Šta je ovo", 1.39, 2.25), ("Šta je ovo", 2.41, 3.44)]), "l10": (E, 3.69, 5.92, [("A ja", 3.8, 4.39), ("Na pola glave sam", 4.6, 5.8)]), "l12b": (E, 5.95, 6.87, [("Napolje", 6.06, 6.68)]),
 "l5": (T, 0, 1.95, [("Kenane Jesam li zakasnio", .05, 1.8)]), "l7": (T, 2.02, 5.0, [("Rekao si", 2.13, 2.8), ("još jednom zakasnim i gotovo je", 2.94, 4.86)]), "l9": (T, 5.13, 5.95, [("Sutra", 5.24, 5.78)]), "l11": (T, 6.1, 7.95, [("Pa", 6.21, 6.67), ("kad sam već tu", 6.8, 7.7)]),
 "l13": ("cta-v12", 0, 4.15, [("Da ti se ovo ne desi nek klijenti vide termin u aplikaciji", .05, 3.94)]), "cta": ("cta-v12", 4.28, 6.32, [("Klikni link u bio tamo imaš sve", 4.4, 6.15)])}
for k, (src, a, b, runs) in C.items():
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-to", str(b), "-i", f"{R}/raw/{src}.mp3", "-af", EQ, "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    w = []
    for txt, s, e in runs:
        ws = txt.split(); n = sum(len(x) + 1 for x in ws); q = 0
        for x in ws: w.append([round(s + (e - s) * q / n - a, 3), x]); q += len(x) + 1
    json.dump({"words": w}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
