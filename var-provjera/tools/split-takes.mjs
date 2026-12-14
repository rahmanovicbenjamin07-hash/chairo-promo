#!/usr/bin/env node
/* (Kviz v6, reused in VAR provjera v7): cut the owner's ElevenLabs block takes (assets/vo-takes/raw/b1–b9, untouched downloads, 2 lines per block) into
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
const BLOCKS = {   // VAR provjera v7: the owner's 10 takes (2026-12-12); seams = the pause between the two lines (silencedetect)
  b1: [["l01", "l09"], [[1.6, 2.3]]],
  b2: [["l11", "l12"], [[2.8, 3.4]]],
  b3: [["l13", "l14"], [[2.2, 2.8]]],
  b4: [["l15", "l16"], [[1.7, 2.3]]],
  b5: [["l16b", "l17"], [[1.1, 1.7]]],
  b6: [["l06", "l08"], [[0.5, 1.0]]],
  b7: [["l10"], []],
  b8: [["l05", "l07"], [[2.1, 2.7]]],
  b9: [["l03"], []],
  b10: [["l04"], []],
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
