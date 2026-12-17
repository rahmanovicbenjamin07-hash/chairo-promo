/* prints the real line times + the cues (node tools/lines.mjs) */
import { readFileSync } from "node:fs"; import vm from "node:vm";
const ctx = { window: {} }; for (const f of ["config.js", "episodes/matura.js", "timing.js"]) vm.runInNewContext(readFileSync(new URL("../" + f, import.meta.url), "utf8"), ctx);
const { T, vo } = ctx.window.Z; for (const v of vo) { const l = T.lines[v.id]; console.log(v.id.padEnd(4), v.who.padEnd(8), l.start.toFixed(2), "–", l.end.toFixed(2), v.say); }
console.log("total", T.total); if (process.argv[2]) console.log(JSON.stringify(T.cues, (k, x) => typeof x === "number" ? +x.toFixed(2) : x).replace(/"/g, ""));
