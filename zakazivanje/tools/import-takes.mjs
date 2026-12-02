/* Cuts the website takes (config voice.takes, one file per section) into the per-line voice cache that build.mjs reads:
   assets/vo/<id>.mp3 + <id>.json (same hash as build.mjs, so it never re-speaks them).

   Lines are found from the pauses (ffmpeg silencedetect). SPLITS says how many speech chunks each line is made of, per
   take, in script order; a line asked as two or three sentences ("A može pola šest? A sutra?") comes out as several
   chunks. If a take is regenerated and the chunk count no longer matches, this stops instead of guessing.

   No speech-to-text is available (API quota 0), so the per-letter times are estimated: each sentence of a line is
   spread over its own chunk, letters evenly. Good enough for the word cues (±0.1–0.2 s).

     node tools/import-takes.mjs && node tools/build.mjs */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
const Z = ctx.window.Z;

// chunks per line, per take, in script order
const SPLITS = [
  [1, 1, 1, 1, 1, 2, 1, 1, 1, 1], // 1-problem: v01–v10 (v06 = "A može pola šest?" + "A sutra?")
  [1, 1], //                          2-turn: v11, v12
  [1, 1, 1, 1, 1, 3], //              3-app: v13–v19 (v19 = "Stalna mušterija?" + "Opet isto?" + "I gotovo.")
  [1, 1], //                          4-shop: v21, v22
];
const PAD0 = 0.04, PAD1 = 0.18; // kept before the first / after the last sound of a line

const clean = (say) => say.split("|").map((s) => s.trim()).join(" ");
const { tempo: _t, ...voiceKey } = Z.voice;
const hashOf = (text) => createHash("sha1").update(JSON.stringify([voiceKey, text])).digest("hex").slice(0, 12);

// speech chunks = the stretches between pauses (ffmpeg silencedetect writes to stderr)
function chunks(file) {
  const dur = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString());
  const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "silencedetect=noise=-40dB:d=0.18", "-f", "null", "-"], { encoding: "utf8" });
  const st = [...r.stderr.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));
  const en = [...r.stderr.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
  // speech = the gaps between silences
  const out = [];
  let a = 0;
  for (let i = 0; i < st.length; i++) {
    if (st[i] - a > 0.05) out.push([a, st[i]]);
    a = en[i] ?? dur;
  }
  if (dur - a > 0.05) out.push([a, dur]);
  return { dur, out };
}

// one sentence per chunk: split after ? ! . (and a closing quote) followed by a space
const sentences = (text, n) => {
  if (n === 1) return [text];
  const parts = text.split(/(?<=[?!.…][“”"]?)\s+/);
  if (parts.length !== n) throw new Error(`"${text}" has ${parts.length} sentences, the take has ${n} chunks`);
  return parts;
};
// letters take time, spaces a little, punctuation none
const weight = (c) => (/\p{L}|\d/u.test(c) ? 1 : c === " " ? 0.5 : 0);

mkdirSync(P("assets/vo"), { recursive: true });
let li = 0;
Z.voice.takes.forEach((take, ti) => {
  const { out } = chunks(P(take));
  const want = SPLITS[ti].reduce((a, b) => a + b, 0);
  if (out.length !== want) throw new Error(`${take}: ${out.length} speech chunks, expected ${want} (${out.map(([a, b]) => `${a.toFixed(2)}–${b.toFixed(2)}`).join(", ")})`);
  let ci = 0;
  for (const n of SPLITS[ti]) {
    const line = Z.vo[li++];
    const text = clean(line.say);
    const ch = out.slice(ci, ci + n); ci += n;
    const from = Math.max(0, ch[0][0] - PAD0), to = ch[n - 1][1] + PAD1;
    // cut
    const mf = P("assets/vo", `${line.id}.mp3`);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", from.toFixed(3), "-to", to.toFixed(3), "-i", P(take), "-c:a", "libmp3lame", "-b:a", "192k", "-ar", "44100", mf]);
    // per-letter times, relative to the cut
    const starts = [], ends = [], chars = [];
    const parts = sentences(text, n);
    parts.forEach((part, k) => {
      const [a, b] = ch[k].map((v) => v - from);
      const seg = (k ? " " : "") + part; // the space between sentences belongs to the next chunk, with no duration
      const ws = [...seg].map((c, i) => (k && i === 0 ? 0 : weight(c)));
      const total = ws.reduce((x, y) => x + y, 0) || 1;
      let t = a;
      [...seg].forEach((c, i) => { const d = ((b - a) * ws[i]) / total; chars.push(c); starts.push(+t.toFixed(3)); ends.push(+(t + d).toFixed(3)); t += d; });
    });
    if (chars.join("") !== text) throw new Error(`${line.id}: alignment text mismatch`);
    writeFileSync(P("assets/vo", `${line.id}.json`), JSON.stringify({
      hash: hashOf(text), text, source: { take, from: +from.toFixed(3), to: +to.toFixed(3) },
      alignment: { characters: chars, character_start_times_seconds: starts, character_end_times_seconds: ends },
    }));
    console.log(`${line.id}  ${path.basename(take).padEnd(14)} ${from.toFixed(2)}–${to.toFixed(2)}  ${text}`);
  }
});
if (li !== Z.vo.length) throw new Error(`SPLITS covers ${li} lines, config has ${Z.vo.length}`);
