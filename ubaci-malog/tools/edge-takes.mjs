/* free edge-tts stand-in takes, one per line → assets/vo-takes/<id>.mp3 (+ .json word boundaries): node tools/edge-takes.mjs [id …]
   NO ElevenLabs in this film until the owner says so (memory.md, Standing preferences 2026-12-13). */
import { spawnSync } from "node:child_process";
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural", V = "bs-BA-VesnaNeural";
const MIR = [G, "+6%", "-2Hz"], LIK = [S, "+10%", "+6Hz"], AJD = [V, "+6%", "+70Hz"];
/* spoken text: the bubble text minus the commas that make the TTS pause (before a trailing "brate"), "FRIZER" lower-cased */
const L = [
  ["l1", ...MIR, "Zamisli da si frizer i uleti ti lik u salon."],
  ["l2", ...LIK, "E Mirza, kad ćeš mi ubacit malog?"],
  /* round 3: l4 + l4b are this one take cut in its silence at 2.10 s (assets/vo-takes/raw/l4-v5.mp3); do not re-speak l4 here */
  ["l4-full", ...MIR, "Jel ovaj lik normalan? Sad mi punac, otac i žena misle da sam gej!"],
  ["l5", ...MIR, "Koji je tebi brate?"],
  ["l6", ...LIK, "Što, šta je problem?"],
  ["l7", ...AJD, "Tata!"],
  ["l8", ...MIR, "Subota je puna."],
  ["l9", ...LIK, "Pa kako da ga ubacim?"],
  ["l10", G, "-4%", "-2Hz", "Ubaci ga, sam."],
  ["l11", S, "+4%", "+6Hz", "Ajdin… dječije… odmah poslije mene."],
  ["l12", ...LIK, "Fala Mirza, ubacio sam ga!"],
  ["l14", ...MIR, "Zamisli."],
  ["cta", ...MIR, "Nek ti ga ubace sami preko aplikacije. Napiši frizer - u komentar i dobiješ je besplatno."],
];
const only = process.argv.slice(2);
for (const [id, v, r, p, t] of L) { if (only.length && !only.includes(id)) continue;
  const o = spawnSync("python3", ["tools/tts.py", v, r, `assets/vo-takes/${id}.mp3`, `assets/vo-takes/${id}.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); else console.log(id, "ok"); }
