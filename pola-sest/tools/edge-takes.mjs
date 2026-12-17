/* free edge-tts takes, one per line → assets/vo-takes/<id>.mp3: node tools/edge-takes.mjs [id …]  (text = the TTS spelling) */
import { spawnSync } from "node:child_process";
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural", V = "bs-BA-VesnaNeural";
const L = [
  ["l1", V, "+24%", "+0Hz", "Zamisli da si frizer, petak je, pun si, i u pola šest ti neko otkaže."],
  ["l2", G, "+26%", "+26Hz", "Brate, ne mogu u šest!"],
  ["l3", S, "+14%", "-14Hz", "Sad mi javljaš?!"],
  ["l4", V, "+20%", "+0Hz", "Imaš pola sata."],
  ["l5", V, "+20%", "+0Hz", "Pišeš Amaru."],
  ["l6", G, "+20%", "-20Hz", "Radim do osam!"],
  ["l7", V, "+20%", "+0Hz", "Pišeš Mirzi, ne čita."],
  ["l8", S, "-16%", "+26Hz", "A, ja?!"],
  ["l9", V, "+24%", "+0Hz", "Staviš na stori. Javi se neko u devet."],
  ["l10", S, "+18%", "+14Hz", "Je l još slobodno?"],
  ["l11", S, "+0%", "-14Hz", "Bilo je."],
  ["l12", V, "+24%", "+0Hz", "A u srijedu si petorici rekao da je petak pun."],
  ["l13a", G, "+16%", "-20Hz", "Ima l šta u petak?"],
  ["l13b", S, "+18%", "+14Hz", "Može petak?"],
  ["l13c", G, "+14%", "-36Hz", "Petak, brate?"],
  ["l14", G, "+8%", "+4Hz", "Ni pola sata?"],
  ["l15", S, "+6%", "-14Hz", "Ni minute."],
  ["l16", V, "+22%", "+0Hz", "Sad ti trebaju, a ne znaš ni ko su."],
  ["l17", S, "+6%", "-14Hz", "Jedan je imao kapu."],
  ["l18", V, "+18%", "+0Hz", "Sa Čeyrom ih ne moraš pamtiti."],
  ["l19", V, "+24%", "+0Hz", "Dan je pun, klijent klikne, Obavijesti me."],
  ["l20", G, "+14%", "+4Hz", "Nema veze!"],
  ["l21", V, "+22%", "+0Hz", "Petak, pola šest, neko otkaže."],
  ["l22", V, "+24%", "+0Hz", "Svima koji čekaju stigne obavijest."],
  ["l23", V, "+24%", "+0Hz", "Ko prvi zakaže, njegov je termin."],
  ["l24", G, "+10%", "+10Hz", "Moj!"],
  ["l25", G, "+22%", "+26Hz", "Brate, izvini za šest!"],
  ["l26", S, "+0%", "-14Hz", "Čijiih šest?"],
  ["l27", G, "+0%", "+4Hz", "Mojih."],
  ["cta", V, "+18%", "+0Hz", "Hoćeš ovo za svoj salon? Napiši frizer u komentar."],
];
const only = process.argv.slice(2);
for (const [id, v, r, p, t] of L) { if (only.length && !only.includes(id)) continue;
  const o = spawnSync("python3", ["tools/tts.py", v, r, `assets/vo-takes/${id}.mp3`, `assets/vo-takes/${id}.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); }
