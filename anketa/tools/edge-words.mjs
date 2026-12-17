/* words.json from edge-tts's own word boundaries (exact, no speech recogniser): node tools/edge-words.mjs, after tools/edge-takes.mjs */
import { readFileSync, writeFileSync } from "node:fs"; import vm from "node:vm"; import { takeHash } from "./sara-words.mjs"; import { execFileSync } from "node:child_process";
const ctx = { window: {} }; vm.runInNewContext(readFileSync("config.js", "utf8"), ctx); vm.runInNewContext(readFileSync("episodes/anketa.js", "utf8"), ctx);
const out = {};
for (const l of ctx.window.Z.vo) { const f = `assets/vo-takes/${l.id}.mp3`, j = JSON.parse(readFileSync(f.replace(".mp3", ".json"), "utf8")), script = l.speak || l.say;
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], { maxBuffer: 1 << 28 }), x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), on = [];
  for (let i = 0; i + 160 <= x.length; i += 160) { let e = 0; for (let k = i; k < i + 160; k++) e += x[k] * x[k]; on.push(10 * Math.log10(e / 160 + 1e-12) > -45); }
  out[l.id] = { hash: takeHash(f), script, heard: "edge word boundaries", how: "edge", span: [on.indexOf(true) / 100, (on.lastIndexOf(true) + 1) / 100], words: j.words.map(([a, b, t]) => ({ text: t, start: a, end: b })) }; }
writeFileSync("assets/vo-takes/words.json", JSON.stringify(out, null, 1));
