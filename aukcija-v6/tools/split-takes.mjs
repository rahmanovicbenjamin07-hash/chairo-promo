#!/usr/bin/env node
/* (Kviz v6, reused in VAR provjera v7, Aukcija v3): cut the owner's ElevenLabs block takes (assets/vo-takes/raw/b1–b8, untouched
   downloads, one block per voice, lines in film order) into one file per line (assets/vo-takes/<line id>.mp3), the input of
   config voice.provider "files". Ids starting "x-" are the extra crowd voices (config.clips), not script lines.
   Each seam is cut in the middle of the longest pause (silencedetect −40 dB, ≥ 60 ms) whose centre lies between the two
   hand-checked times in SEAMS (the last word of line A starts, the first word of line B starts: from the parakeet transcript).
     node tools/split-takes.mjs */
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
// block → [line ids], [seam windows: [a, b] seconds in the take]
const BLOCKS = {   // Aukcija v3: the owner's 8 takes (2026-12-12 10:12–10:19); seams = the pause between two lines (parakeet + silencedetect)
  b1: [["n01", "a15"], [[3.36, 4.08]]],                                        // Sara: narrator
  b2: [["a01", "a09", "a10", "a14"], [[2.64, 3.2], [4.88, 5.28], [7.44, 7.84]]], // Sini: Kenan
  b3: [["a04", "x-bid-braco", "a11", "a13"], [[0.48, 1.2], [1.6, 2.16], [2.16, 3.28]]], // Davor: Braco
  b4: [["a02", "x-bid-mirza", "x-har-mirza"], [[0.5, 0.96], [1.5, 2.0]]],       // Dominik: Mirza
  b5: [["a06", "x-har-nana"], [[2.08, 2.8]]],                                  // Zlata: Nana
  b6: [["a08", "a12"], [[0.4, 1.04]]],                                         // Slobodan: Haris
  b7: [["a05"], []],                                                           // Dylan: Tarik
  b8: [["a07"], []],                                                           // Sara (2nd take): Edin's line
  b9: [["a03", "x-bid-senad", "x-har-senad"], [[0.6, 1.2], [1.6, 2.1]]],       // Karlo: Senad (2026-12-12 15:59)
  b10: [["n02"], []],                                                         // Sara (15:59): the v6 hook
  b11: [["a13k"], []],                                                        // Davor (16:01): "Kum ima prednost!"
};
const dur = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" });
const silences = (f) => {
  const r = spawnSync("ffmpeg", ["-i", f, "-af", "silencedetect=n=-40dB:d=0.06", "-f", "null", "-"], { encoding: "utf8" });
  const out = [], s = [...r.stderr.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), e = [...r.stderr.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  s.forEach((a, i) => out.push([a, e[i] ?? dur(f)]));
  return out;
};
const only = process.argv.slice(2);   // node tools/split-takes.mjs b9 b10 → only those blocks (the other cuts keep their files + word times)
for (const [b, [ids, seams]] of Object.entries(BLOCKS)) {
  if (only.length && !only.includes(b)) continue;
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
