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
/* { cut: [end of A, start of B] } = a seam with no silence: after "oca" Ivan breathes, then chuckles into "Kažu" (the chuckle stays) */
const BLOCKS = {   // Kod njenih v3: the owner's 3 takes (2026-12-13 17:49-17:50)
  b1: [["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"], [{ cut: [3.0, 3.19] }, [6.7, 6.85], [7.5, 7.7], [9.95, 10.1], [13.3, 13.5], [17.65, 17.85], [20.85, 21.05]]],   // Ivan: Dino
  b2: [["z1", "z2", "z3", "z4", "z5", "z6"], [[0.7, 1.0], [2.5, 2.8], [4.05, 4.25], [4.8, 5.1], [8.4, 8.5]]],                                                  // Davor: Zlatko
  b3: [["l1"], []],                                                                                                                                          // Sara: Lana
};
const PITCH = {};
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
  const cuts = seams.map((sm) => {
    if (sm.cut) return sm.cut;
    const [a, z] = sm;
    const c = sil.filter(([s, e]) => (s + e) / 2 > a && (s + e) / 2 < z + 0.2).sort((x, y) => (y[1] - y[0]) - (x[1] - x[0]))[0];
    if (!c) throw new Error(`${b}: no pause between ${a} and ${z} s (pauses: ${JSON.stringify(sil)})`);
    const m = +((c[0] + c[1]) / 2).toFixed(3); return [m, m];
  });
  const from = [0, ...cuts.map((x) => x[1])], to = [...cuts.map((x) => x[0]), D];
  ids.forEach((id, i) => {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", f, "-ss", String(from[i]), "-to", String(to[i]), ...(PITCH[b] ? ["-af", `rubberband=pitch=${PITCH[b]}:formant=shifted:pitchq=quality`] : []), "-c:a", "libmp3lame", "-b:a", "192k", P("assets/vo-takes", `${id}.mp3`)]);
    console.log(`${b} → ${id}.mp3  ${from[i].toFixed(2)}–${to[i].toFixed(2)} s`);
  });
}
