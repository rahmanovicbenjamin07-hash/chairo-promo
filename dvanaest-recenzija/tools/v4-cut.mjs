#!/usr/bin/env node
/* dvanaest-recenzija v11: the ElevenLabs takes (one call per character, assets/vo-takes/raw/<character>.mp3) → one wav per line, cut in the pauses
   (assets/vo-takes/<line>.wav) + words.json in tools/sara-words.mjs's format. Word starts (seconds inside the cut line): read from spectrograms for every
   line with a cue word (l1 l4 l11-l14 l18-l20 cta l12), from local Whisper large-v3 on the rest.   node tools/v4-cut.mjs */
import { execFileSync } from "node:child_process"; import { readFileSync, writeFileSync } from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
import { takeHash, finish } from "./sara-words.mjs";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), D = path.join(R, "assets/vo-takes");
const CUT = {
  l1: ["nar-a", 0, 4.54, [0.03, 0.46, 0.62, 0.85, 1.36, 1.77, 2.38, 2.5, 2.64, 2.82, 3.24, 3.74]], l3: ["nar-a", 4.54, 6.88, [0.2, 0.3, 0.42, 0.78, 1.12, 1.5]],
  l10: ["nar-a", 6.88, 8.98, [0.1, 0.5, 0.65, 1.02, 1.2]], l11: ["nar-a", 8.98, 12.32, [0.19, 0.34, 0.42, 0.52, 0.78, 0.9, 1.35, 1.48, 1.68, 2.28, 2.48, 2.78]],
  l13: ["nar-b", 0, 2.77, [0.03, 0.18, 0.64, 1.1, 1.42, 1.72, 1.87, 2.0]], l14: ["nar-b", 2.77, 5.87, [0.22, 0.36, 0.8, 1.03, 1.74, 2.1, 2.49]], l17: ["nar-b", 5.87, 7.3, [0.15, 0.52, 0.85]],
  l20: ["nar-b", 7.3, 10.77, [0.17, 0.5, 0.7, 0.8, 1.05, 1.1, 2.02, 2.29, 2.55, 2.88, 2.97]], cta: ["nar-b", 10.77, 14, [0.18, 0.53, 0.68, 0.82, 1.02, 1.67, 2.06, 2.45, 2.56]],
  l2: ["mirza-all", 0, 1.45, [0.05, 0.5]], l4: ["mirza-all", 1.45, 4.43, [0.2, 0.44, 0.58, 1.5, 1.86, 2.02, 2.35, 2.51]], l8: ["mirza-all", 4.43, 5.88, [0.2, 0.55]], l16: ["mirza-all", 5.88, 7.15, [0.15, 0.4, 0.6]],
  l19: ["mirza-all", 7.15, 9.34, [0.18, 0.4, 0.46, 0.6, 1.26, 1.48, 1.61]], l22: ["mirza-all", 9.34, 10.4, [0.12, 0.24, 0.32, 0.4]],
  l7: ["kenan-all", 0, 1.6, [0.05, 0.39, 0.55, 0.65, 0.78]], l23: ["kenan-all", 1.6, 2.32, [0.25]],
  l6: ["dino-all", 0, 1.11, [0.02, 0.5]], l15: ["dino-all", 1.11, 2.27, [0.08, 0.15, 0.5]], l18: ["dino-all", 2.27, 5.6, [0.18, 0.42, 0.57, 1.43, 1.82, 2.08, 2.55, 2.86]],
  l5: ["tarik-all", 0, 1.55, [0.02, 0.8]], l9: ["tarik-all", 1.55, 3.28, [0.12, 0.6]], l12: ["edin-all", 0, 1.85, [0.01, 0.96, 1.21]], l21: ["edin-all", 1.85, 3.28, [0.19, 0.4, 0.55, 0.7]],
};
const ctx = { window: {} }; for (const f of ["config.js", "episodes/recenzije.js"]) vm.runInNewContext(readFileSync(path.join(R, f), "utf8"), ctx);
const out = {};
for (const l of ctx.window.Z.vo) {
  const [src, a, b, st] = CUT[l.id], f = path.join(D, l.id + ".wav");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(D, "raw", src + ".mp3"), "-ss", String(a), "-to", String(b), "-ac", "1", "-ar", "44100", f]);
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", f, "-f", "f32le", "-ar", "16000", "-"], { maxBuffer: 1 << 28 }), x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), on = [];
  for (let i = 0; i + 160 <= x.length; i += 160) { let e = 0; for (let k = i; k < i + 160; k++) e += x[k] * x[k]; on.push(10 * Math.log10(e / 160 + 1e-12) > -50); }
  const span = [on.indexOf(true) / 100, (on.lastIndexOf(true) + 1) / 100], sw = [...l.say.matchAll(/[\p{L}\p{N}]+/gu)].map((m) => m[0]);
  if (sw.length !== st.length) throw new Error(`${l.id}: ${sw.length} words, ${st.length} starts`);
  const mapped = sw.map((text, i) => ({ text, start: st[i], end: st[i + 1] ?? span[1] }));
  out[l.id] = { hash: takeHash(f), script: l.say, heard: l.say, how: "hand", take: src, span, heardWords: mapped, mapped, words: finish(mapped, span, null) };
  console.log(l.id, span.join("-"));
}
writeFileSync(path.join(D, "words.json"), JSON.stringify(out, null, 1));
