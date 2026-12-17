/* free edge-tts takes, one per line → assets/vo-takes/<id>.mp3: node tools/edge-takes.mjs [id …] */
import { spawnSync } from "node:child_process";
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural", V = "bs-BA-VesnaNeural";
const L = [
  ["l1", V, "+18%", "+4Hz", "Ti nisi vjeran nikome!"], ["l2", V, "+20%", "+2Hz", "Ni meni ni Ameli ni Sari!"], ["l3", G, "+22%", "+22Hz", "Ima i Sara?!"],
  ["l4", S, "+22%", "+14Hz", "Ljubavi usred šišanja sam!"], ["l5", G, "+4%", "-6Hz", "Meni jeste."], ["l6", V, "+5%", "+8Hz", "Molim?!"],
  ["l7", G, "+16%", "-6Hz", "Pet termina. Nijednom nije otišao kod drugog."], ["l8", V, "+14%", "+0Hz", "A otkud ti znaš?"], ["l9", G, "+10%", "-6Hz", "Vidi se po kosi."],
  ["l10", V, "+20%", "+6Hz", "Pet puta kod njega a meni ni na rođendan!"], ["l11", V, "+12%", "-2Hz", "I šta dobije za to?"], ["l12", G, "+12%", "-6Hz", "Šesto šišanje besplatno."],
  ["l13", V, "+14%", "+0Hz", "A ko to broji?"], ["l14", G, "+8%", "-6Hz", "Čejro. Ja samo šišam."], ["l15", S, "+22%", "+18Hz", "Sa Sarom sam otkazao!"],
  ["l16", G, "+10%", "-6Hz", "Otkazani se ne broje."], ["l17", V, "+4%", "-4Hz", "Fuj, gadiš mi se."], ["l18", S, "+10%", "-12Hz", "Svaka čast!"],
  ["l19", S, "+10%", "+10Hz", "Je l i dalje besplatno?"], ["l20", G, "+12%", "-6Hz", "Jeste. Nju si izgubio pečate nisi."], ["cta", G, "+14%", "-6Hz", "Pošalji ovo nekome ko je vjeran samo frizeru."],
];
const only = process.argv.slice(2);
for (const [id, v, r, p, t] of L) { if (only.length && !only.includes(id)) continue;
  const o = spawnSync("python3", ["tools/tts.py", v, r, `assets/vo-takes/${id}.mp3`, `assets/vo-takes/${id}.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); }
