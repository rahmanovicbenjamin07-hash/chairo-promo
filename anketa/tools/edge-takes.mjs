/* free edge-tts takes, one per line → assets/vo-takes/<id>.mp3: node tools/edge-takes.mjs [id …] */
import { spawnSync } from "node:child_process";
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural", V = "bs-BA-VesnaNeural";
const REP = [V, "+20%", "+2Hz"], KEN = [G, "+8%", "-4Hz"], MIR = [S, "+12%", "+10Hz"], DIN = [G, "+18%", "+20Hz"], TAR = [S, "+8%", "-10Hz"], EDI = [G, "+6%", "-18Hz"];
const L = [
  ["l1", ...REP, "Kako zakazuješ šišanje?"], ["l2", ...MIR, "Samo mu pišem. Odmah odgovori."], ["l3", ...REP, "Odmah odgovoriš?"],
  ["l4", ...KEN, "Ovo je od jutros. Odgovaram do ponoći."], ["l5", ...REP, "Kako zakazuješ?"], ["l6", ...DIN, "Nazovem ga. Uvijek se javi."],
  ["l7", ...REP, "Uvijek se javiš?"], ["l8", ...KEN, "Evo ga opet. Zove dok se ne javim."], ["l9", ...REP, "Kako zakazuješ?"],
  ["l10", ...TAR, "Samo svratim. Uvijek ima mjesta."], ["l11", ...REP, "Ima li mjesta?"], ["l12a", G, "+10%", "+14Hz", "Samo sam svratio."],
  ["l12b", S, "+10%", "-14Hz", "I ja."], ["l12c", S, "+14%", "+18Hz", "I ja brate!"], ["l13", ...KEN, "Ima. Stojećih."], ["l14", ...REP, "Kako zakazuješ?"],
  ["l15", ...EDI, "Na Čeiru. Petak, pet sati."], ["l16", ...REP, "A šta kaže frizer?"], ["l17", ...EDI, "Ništa. Zakazano je."], ["l18", ...REP, "Edin, petak u pet?"],
  ["l19", ...KEN, "Koji je to?"], ["l20", ...KEN, "A, on. Sam se upisao."], ["l21", ...KEN, "S njim nikad nisam ni pričao."], ["l22", ...REP, "Frizeru, jel' istu muku mučiš?!"],   // picked of 8 spellings (Whisper large-v3 hears it exactly); the take is cut at 2.00 s (a voice blip after the last š)
  ["cta", ...REP, "Napiši frizer u komentar!"],
];
const only = process.argv.slice(2);
for (const [id, v, r, p, t] of L) { if (only.length && !only.includes(id)) continue;
  const o = spawnSync("python3", ["tools/tts.py", v, r, `assets/vo-takes/${id}.mp3`, `assets/vo-takes/${id}.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); }
