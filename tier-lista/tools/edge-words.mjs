/* words.json from edge-tts's own word boundaries (exact, no speech recogniser): node tools/edge-words.mjs [id …], after tools/edge-takes.mjs
   r6: with ids, ONLY those entries are re-made and merged into the existing words.json (no ids = every line, which overwrites build-made entries: see REVIEW round 5) */
import { readFileSync, writeFileSync } from "node:fs"; import vm from "node:vm"; import { takeHash } from "./sara-words.mjs"; import { execFileSync } from "node:child_process";
const ctx = { window: {} }; vm.runInNewContext(readFileSync("config.js", "utf8"), ctx); vm.runInNewContext(readFileSync("episodes/tier.js", "utf8"), ctx);
const only = process.argv.slice(2), out = only.length ? JSON.parse(readFileSync("assets/vo-takes/words.json", "utf8")) : {};
for (const l of ctx.window.Z.vo) { if (only.length && !only.includes(l.id)) continue; const f = `assets/vo-takes/${l.id}.mp3`, j = JSON.parse(readFileSync(f.replace(".mp3", ".json"), "utf8")), script = l.speak || l.say;
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], { maxBuffer: 1 << 28 }), x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), on = [];
  for (let i = 0; i + 160 <= x.length; i += 160) { let e = 0; for (let k = i; k < i + 160; k++) e += x[k] * x[k]; on.push(10 * Math.log10(e / 160 + 1e-12) > -45); }
  out[l.id] = { hash: takeHash(f), script, heard: "edge word boundaries", how: "edge", span: [on.indexOf(true) / 100, (on.lastIndexOf(true) + 1) / 100], words: j.words.map(([a, b, t]) => ({ text: t, start: a, end: b })) }; }
writeFileSync("assets/vo-takes/words.json", JSON.stringify(out, null, 1));
