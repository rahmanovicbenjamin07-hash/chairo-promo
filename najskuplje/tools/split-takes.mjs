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
const BLOCKS = {   // Kod drugarice v9: the owner's 4 takes (2026-12-14 21:00-21:03)
  b1: [["g1", "g2", "g3", "g4", "g5"], [[4.1, 4.5], [7.15, 7.45], [10.55, 10.85], [11.65, 11.95]]],   // Ivan: the guy
  b2: [["f1", "f2", "f3"], [[1.1, 1.8], [2.8, 3.3]]],   // Davor: the father
  b3: [["m1", "m2"], [[1.25, 1.65]]],                   // Dominik: Miro
  b4: [["n1", "n2"], [[2.3, 2.65]]],                     // Sara: the narrator
  b5: [["g1"], []],                                     // v10: Ivan again, the new first line (replaces g1 from b1; keep it after b1)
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
