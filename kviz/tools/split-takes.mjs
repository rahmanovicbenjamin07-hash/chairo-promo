#!/usr/bin/env node
/* Kviz v6: cut the owner's ElevenLabs block takes (assets/vo-takes/raw/b1–b9, untouched downloads, 2 lines per block) into
   one file per line (assets/vo-takes/<line id>.mp3), the input of config voice.provider "files".
   Each seam is cut in the middle of the longest pause (silencedetect −40 dB, ≥ 60 ms) whose centre lies between the two
   hand-checked times in SEAMS (the last word of line A starts, the first word of line B starts: from the parakeet transcript).
     node tools/split-takes.mjs */
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
// block → [line ids], [seam windows: [a, b] seconds in the take]
const BLOCKS = {
  b1: [["l01", "l02"], [[1.2, 1.72]]],
  b2: [["l03", "l03b"], [[2.56, 3.24]]],
  b3: [["l06", "l09"], [[0.16, 0.92]]],
  b4: [["l15", "l17"], [[0.96, 1.56]]],
  b5: [["l04", "l10"], [[1.84, 2.36]]],
  b6: [["l05", "l11"], [[2.4, 3.08]]],
  b7: [["l07", "l08"], [[0.0, 1.08]]],
  b8: [["l12", "l13"], [[0.0, 0.84]]],
  b9: [["l14"], []],
};
const dur = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" });
const silences = (f) => {
  const r = spawnSync("ffmpeg", ["-i", f, "-af", "silencedetect=n=-40dB:d=0.06", "-f", "null", "-"], { encoding: "utf8" });
  const out = [], s = [...r.stderr.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), e = [...r.stderr.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  s.forEach((a, i) => out.push([a, e[i] ?? dur(f)]));
  return out;
};
for (const [b, [ids, seams]] of Object.entries(BLOCKS)) {
  const f = P("assets/vo-takes/raw", `${b}.mp3`), D = dur(f), sil = silences(f);
  const cuts = seams.map(([a, z]) => {
    const c = sil.filter(([s, e]) => (s + e) / 2 > a && (s + e) / 2 < z + 0.2).sort((x, y) => (y[1] - y[0]) - (x[1] - x[0]))[0];
    if (!c) throw new Error(`${b}: no pause between ${a} and ${z} s (pauses: ${JSON.stringify(sil)})`);
    return +((c[0] + c[1]) / 2).toFixed(3);
  });
  const edges = [0, ...cuts, D];
  ids.forEach((id, i) => {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", f, "-ss", String(edges[i]), "-to", String(edges[i + 1]), "-c:a", "libmp3lame", "-b:a", "192k", P("assets/vo-takes", `${id}.mp3`)]);
    console.log(`${b} → ${id}.mp3  ${edges[i].toFixed(2)}–${edges[i + 1].toFixed(2)} s`);
  });
}
