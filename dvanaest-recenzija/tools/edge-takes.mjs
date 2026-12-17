/* free edge-tts takes, one per line → assets/vo-takes/<id>.mp3: node tools/edge-takes.mjs [id …]   (4 at a time) */
import { spawn } from "node:child_process";
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural", V = "bs-BA-VesnaNeural", N = "sr-RS-NicholasNeural";   // Mirza = Nicholas, Cyrillic TTS text (stage 2: Srećko's "Ko ti je rekao" was never recognised)
const L = [
  ["l1", V, "+26%", "+0Hz", "Zamisli da si frizer deset godina a na Guglu imaš dvanaest recenzija."],
  ["l2", N, "+20%", "+6Hz", "Само дванаест?!"],
  ["l3", V, "+24%", "+0Hz", "A iz stolice svi kažu isto."],
  ["l4", N, "+24%", "+6Hz", "Топ си брате! Ником не говорим за тебе."],
  ["l5", G, "+22%", "+24Hz", "Majstore, vrh!"],
  ["l6", S, "+20%", "+30Hz", "Ludilo brate!"],
  ["l7", G, "+16%", "-6Hz", "Ostavi mi to na Guglu."],
  ["l8", N, "+18%", "+6Hz", "Хоћу, вечерас!"],
  ["l9", G, "+22%", "+24Hz", "Večeras, sigurno!"],
  ["l10", V, "+20%", "+0Hz", "Večeras se niko ne sjeti."],
  ["l11", V, "+16%", "+0Hz", "A ko je nov u gradu to ne čuje. On gleda Gugl."],
  ["l12", G, "+10%", "-18Hz", "Dvanaest? Idem dalje."],
  ["l13", V, "+24%", "+0Hz", "U Čeiru jednom dodaš link na Gugl Maps."],
  ["l14", V, "+24%", "+0Hz", "Par sati nakon šišanja klijentu stigne pitanje."],
  ["l15", S, "+4%", "+24Hz", "I tebi stiglo?"],
  ["l16", N, "+10%", "+6Hz", "Иста два дугмета."],
  ["l17", V, "+18%", "+0Hz", "Svako bira sam."],
  ["l18", S, "+20%", "+30Hz", "Ja ću privatno. Vrh je, samo duže gore."],
  ["l19", N, "+18%", "+6Hz", "Ја ћу на Гугл. Топ си брате!"],
  ["l20", V, "+20%", "+0Hz", "Isto što ti kaže u stolici. Samo sad čuju i drugi."],
  ["l21", G, "+12%", "-18Hz", "Kažu da si top."],
  ["l22", N, "+6%", "+12Hz", "Ко ти је рекао?!"],
  ["l23", G, "+0%", "-6Hz", "Ti."],
  ["cta", V, "+20%", "+2Hz", "Hoćeš to za svoj salon? Napiši FRIZER u komentar."],
];
const only = process.argv.slice(2), Q = L.filter(([id]) => !only.length || only.includes(id));
const one = ([id, v, r, p, t], n = 0) => new Promise((ok) => {
  const o = spawn("python3", ["tools/tts.py", v, r, `assets/vo-takes/${id}.mp3`, `assets/vo-takes/${id}.json`, t], { env: { ...process.env, TTS_PITCH: p } }); let er = ""; o.stderr.on("data", (d) => (er += d));
  o.on("close", (c) => { if (c && n < 3) return setTimeout(() => one([id, v, r, p, t], n + 1).then(ok), 1200); if (c) console.log("FAILED", id, er.slice(-200)); ok(); }); });
await Promise.all([0, 1, 2, 3].map(async () => { while (Q.length) await one(Q.shift()); }));
