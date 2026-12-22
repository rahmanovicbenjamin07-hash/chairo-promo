/* v4-words.mjs: the word starts of every ElevenLabs line (s in assets/vo-takes/<id>.wav), read by hand from spectrograms with Whisper as a guide → assets/vo-takes/words.json */
import { writeFileSync, readFileSync, existsSync } from "node:fs"; import vm from "node:vm"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { execFileSync } from "node:child_process";
import { takeHash } from "./sara-words.mjs";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), D = path.join(R, "assets/vo-takes"), ctx = { window: {} };
for (const f of ["config.js", "episodes/film.js"]) vm.runInNewContext(readFileSync(path.join(R, f), "utf8"), ctx);
const S = {
  l1: [0.05, 0.36, 0.95], l2: [0.08, 1.07], l3: [0.24, 0.55, 0.8], l4: [0.27, 0.48, 0.8, 1.78, 2.25, 2.6, 2.68, 3.22, 3.33, 3.95, 4.3, 4.55], l5: [0.02, 0.4, 0.55], l6: [0.17, 0.45, 0.75, 0.9], l7: [0.1, 0.55],
  l8: [0.05, 0.75], l9: [0.1, 0.4, 0.6], l10: [0.27, 0.8], l11: [0.1, 1.2, 1.5, 1.8], l12: [0.05, 0.4, 1.46], l13: [0.02, 0.33, 0.49], l14: [0.08, 1.09], l15: [0.22, 0.72, 0.95], l16: [0.12], l17: [0.24, 0.71, 1.07, 1.15], l18: [0.18, 0.48, 0.76],
  l19: [0.15, 0.39, 0.94, 1.44, 1.95, 2.37, 2.76, 2.83], l20: [0.05, 0.3, 1.17, 1.45, 1.72], l21: [0.26, 0.8], l22: [0.15, 0.5, 0.62], l23: [0.21, 0.65, 0.8, 0.92, 1.3], l24: [0.21, 0.55, 1.05], l25: [0.22, 0.6],
  cta: [0.06, 0.58, 0.76, 1.24, 1.4, 1.6, 2.14, 2.42, 2.56] };
const spanOf = (f) => { const b = execFileSync("ffmpeg", ["-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], { maxBuffer: 1 << 28 }), x = new Float32Array(b.buffer, b.byteOffset, b.length / 4), on = [];
  for (let i = 0; i + 160 <= x.length; i += 160) { let e = 0; for (let k = i; k < i + 160; k++) e += x[k] * x[k]; on.push(10 * Math.log10(e / 160 + 1e-12) > -45); } return [on.indexOf(true) / 100, (on.lastIndexOf(true) + 1) / 100]; };
const out = {};
for (const l of ctx.window.Z.vo) { const f = path.join(D, `${l.id}.wav`), script = (l.speak || l.say), sw = script.match(/[\p{L}\p{N}]+/gu), st = S[l.id]; if (sw.length !== st.length) throw new Error(`${l.id}: ${sw.length} words, ${st.length} times`);
  const span = spanOf(f); st[0] = Math.max(st[0], span[0]); out[l.id] = { hash: takeHash(f), script, heard: "by hand", how: "hand", span, heardWords: [], words: sw.map((text, i) => ({ text, start: st[i], end: st[i + 1] ?? span[1] })) }; console.log(l.id, span.join("–")); }
writeFileSync(path.join(D, "words.json"), JSON.stringify(out, null, 1));
