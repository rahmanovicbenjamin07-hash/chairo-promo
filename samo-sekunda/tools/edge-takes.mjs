/* free edge-tts stand-in takes, one per line → assets/vo-takes/<id>.mp3 (+ .json word boundaries): node tools/edge-takes.mjs [id …]
   NO ElevenLabs in this film until the owner says so. */
import { spawnSync } from "node:child_process";
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural", V = "bs-BA-VesnaNeural";
const KEN = [G, "+30%", "-4Hz"], TAR = [S, "+30%", "+16Hz"], HAR = [G, "+32%", "+34Hz"], ADN = [S, "+18%", "-8Hz"], DIN = [S, "+16%", "-30Hz"], SAR = [V, "+14%", "+4Hz"];
/* spoken text = the script's words; commas that only make the TTS pause are dropped, "Chairo" = "Čeiro" */
const L = [
  ["l1", ...KEN, "Samo sekunda brate. Halo?"],
  ["l2", ...TAR, "Kenane, u osam Sara dolazi po mene!"],
  ["l3", ...KEN, "Sutra? U pet ne može. U šest ne može."],
  ["l4", ...TAR, "Kenane? Kenane!"],
  ["l5", G, "+14%", "+34Hz", "A, u sedam?"],
  ["l6", ...TAR, "Prekini brate, mene šiša!"],
  ["l7", ...HAR, "Samo sekunda."],
  ["l7b", ...KEN, "Ne može."],
  ["l8", ...TAR, "Krenula je!"],
  ["l9", ...ADN, "Prvi put?"],
  ["l10", ...TAR, "Koliko vi čekate?"],
  ["l11", ...DIN, "Od podne. Došao samo na frizuru."],
  ["l12", ...TAR, "Zovem ga da me spusti."],
  ["l13a", ...ADN, "Ne zovi!"],
  ["l13b", ...DIN, "Ne zovi!"],
  ["l14", ...KEN, "Halo? Samo sekunda."],
  ["l15", ...DIN, "Svi smo zvali."],
  ["l16", ...TAR, "Kenane, Tarik je!"],
  ["l17", ...KEN, "Tarik? Pa gdje si ti?"],
  ["l18", S, "+0%", "+10Hz", "Gore."],
  ["l19", ...HAR, "Kenane, a petak?"],
  ["l20", ...KEN, "Harise, ne zovi. Otvori Čeiro, vidiš šta je slobodno."],
  ["l21", G, "+16%", "+34Hz", "Petak… u pet. Zakazano."],
  ["l22", G, "+6%", "-6Hz", "Drž' se."],
  ["l23", ...SAR, "Jesi dugo čekao?"],
  ["l24", S, "+4%", "+10Hz", "Sekundu."],
  ["l25", ...SAR, "Samo sekunda."],
  ["cta", G, "+27%", "-4Hz", "Nek ti klijenti zakazuju sami preko aplikacije. Klikni link u bio, tamo imaš sve."],
];
const only = process.argv.slice(2);
for (const [id, v, r, p, t] of L) { if (only.length && !only.includes(id)) continue;
  const o = spawnSync("python3", ["tools/tts.py", v, r, `assets/vo-takes/${id}.mp3`, `assets/vo-takes/${id}.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); else console.log(id, "ok"); }
