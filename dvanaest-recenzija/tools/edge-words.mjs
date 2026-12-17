/* edge-tts' own word times (assets/vo-takes/<id>.json) → assets/vo-takes/words.json in tools/sara-words.mjs's format, so the build needs no transcription.  node tools/edge-words.mjs */
import { readFileSync, writeFileSync } from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url"; import { takeHash } from "./sara-words.mjs";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), ctx = { window: {} };
for (const f of ["config.js", "episodes/recenzije.js"]) vm.runInNewContext(readFileSync(path.join(R, f), "utf8"), ctx);
const out = {};
for (const l of ctx.window.Z.vo) { const f = path.join(R, "assets/vo-takes", l.id), w = JSON.parse(readFileSync(f + ".json")).words, sc = l.say.split(/\s+/);
  if (w.length !== sc.length) throw new Error(`${l.id}: ${w.length} spoken words, ${sc.length} script words`);
  const words = sc.map((text, i) => ({ text, start: +w[i][0].toFixed(3), end: +w[i][1].toFixed(3) }));
  out[l.id] = { hash: takeHash(f + ".mp3"), script: l.say, heard: w.map((x) => x[2]).join(" "), how: "edge", span: [words[0].start, words.at(-1).end], words }; }
writeFileSync(path.join(R, "assets/vo-takes/words.json"), JSON.stringify(out, null, 1)); console.log(Object.keys(out).length, "lines");
