/* free edge-tts takes, one per line → assets/vo-takes/<id>.mp3: node tools/edge-takes.mjs [id …]   (n = narrator, k = Kenan, a = Adnan, m = Amar) */
import { spawnSync } from "node:child_process";
const V = { n: ["bs-BA-VesnaNeural", "+22%", "+0Hz"], k: ["bs-BA-GoranNeural", "+14%", "-6Hz"], a: ["hr-HR-SreckoNeural", "+26%", "+26Hz"], m: ["hr-HR-SreckoNeural", "+4%", "-26Hz"] };
const L = [
  ["l1", "n", "Zamisli da imaš dva frizera na procenat i večeras je obračun."], ["l2", "a", "Ima l šta brate?"], ["l3", "k", "Evo samo da saberem."],
  ["l4", "n", "Prvi put ti izađe jedno drugi put drugo."], ["l5", "k", "Adnane je l ovo tri ili osam?"], ["l6", "a", "Osam. Uvijek osam.", "+14%"],
  ["l7", "n", "Treći put više ne smiješ."], ["l8", "m", "Kod mene piše drugo."], ["l9", "k", "Dobro. Ispočetka."], ["l10", "a", "Hoćemo završit do devet?"],
  ["l11", "n", "U Čeiru svakom frizeru jednom postaviš udio salona."], ["l12", "n", "Termini idu kroz aplikaciju a ona računa sama."], ["l13", "n", "Kraj mjeseca."],
  ["l14", "a", "Ima l šta brate?"], ["l15", "k", "Adnane, tebi hiljadu četiristo četrdeset.", "+6%"], ["l16", "a", "Toliko i kod mene.", "+14%"], ["l17", "k", "Amare, hiljadu i dvjesto.", "+6%"],
  ["l19", "a", "Evo krećem!"], ["l20", "k", "Obračun je gotov. Sveska može u penziju."], ["cta", "n", "Nemoj više trošiti vrijeme na obračun. Napiši FRIZER u komentar.", "+18%"],
];
const only = process.argv.slice(2);
for (const [id, w, t, r] of L) { if (only.length && !only.includes(id)) continue; const [v, rate, p] = V[w];
  const o = spawnSync("python3", ["tools/tts.py", v, r || rate, `assets/vo-takes-edge/${id}.mp3`, `assets/vo-takes-edge/${id}.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); }
