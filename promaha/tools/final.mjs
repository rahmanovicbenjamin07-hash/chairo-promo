#!/usr/bin/env node
/* The delivery file. hyperframes 0.8.x rendered the audio ~4 dB quieter than our mix (0.9.94 measured equal, 2026-11-28);
   this is the safe path either way: keep the render's picture and put
   assets/audio/mix.wav (already at −15 LUFS, built by tools/build.mjs) back on top, untouched.

     npm run render            → renders/<project>_<date>.mp4   (or: npm run render -- -o renders/v3.mp4)
     node tools/final.mjs      → newest render + mix.wav → renders/<same name>-final.mp4
     node tools/final.mjs renders/v3.mp4                    → renders/v3-final.mp4 */
import { readdirSync, statSync, existsSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let src = process.argv[2];
if (!src) {
  const dir = path.join(ROOT, "renders");
  const vids = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".mp4") && !f.endsWith("-final.mp4")) : [];
  if (!vids.length) { console.error("no render in renders/ yet: run npm run render first"); process.exit(1); }
  src = path.join(dir, vids.sort((a, b) => statSync(path.join(dir, b)).mtimeMs - statSync(path.join(dir, a)).mtimeMs)[0]);
}
/* dolazim-27 v3: the Telegram copy. `node tools/final.mjs renders/v3.mp4 --tg` → renders/v3-tg.mp4: the picture re-encoded for
   Telegram (1080×1920, yuv420p, crf 18, faststart), the audio from the source through a 4× oversampled true-peak limiter (−2.0, then
   −2.5, −3.0 dBFS) until the copy measures ≤ −1.0 dBTP; loudness stays ~−14 LUFS (only the few transients are touched). */
if (process.argv.includes("--tg")) {
  const tg = src.replace(/\.mp4$/, "-tg.mp4");
  if (existsSync(tg)) { console.error(`${path.relative(ROOT, tg)} exists: renders are never overwritten`); process.exit(1); }
  const meas = (f) => { const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString().split("Summary:").pop();
    return { I: /I:\s+(-?[\d.]+) LUFS/.exec(r)?.[1], tp: /Peak:\s+(-?[\d.]+) dBFS/.exec(r.split("True peak:").pop())?.[1] }; };
  let mt, used;
  for (const L of [-2.0, -2.5, -3.0]) {
    used = L;
    const af = `aresample=192000,alimiter=limit=${(10 ** (L / 20)).toFixed(4)}:attack=0.5:release=40:level=false,aresample=48000`;
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-vf", "scale=1080:1920,setsar=1", "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "18", "-af", af, "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tg], { stdio: "inherit" });
    mt = meas(tg);
    if (Number(mt.tp) <= -1.0) break;
  }
  console.log(`wrote ${path.relative(ROOT, tg)} · ${mt.I} LUFS · true peak ${mt.tp} dBTP (limiter ${used} dBFS)${Number(mt.tp) > -1 ? "  ⚠ still hot" : ""}`);
  process.exit(0);
}
const mix = path.join(ROOT, "assets/audio/mix.wav");
const out = src.replace(/\.mp4$/, "-final.mp4");
/* round 9: the AAC encode can overshoot the WAV's true peak by ~1 dB on a sharp transient (kila: −1.9 → −0.6 dBTP). If the delivery
   is over −1 dBTP, it is re-encoded through a 4× oversampled peak limiter (−2.5, then −3.5 dBFS): only the few transients are
   touched, the loudness stays at −14 LUFS. */
const measure = () => { const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString().split("Summary:").pop();
  return { I: /I:\s+(-?[\d.]+) LUFS/.exec(r)?.[1], tp: /Peak:\s+(-?[\d.]+) dBFS/.exec(r.split("True peak:").pop())?.[1] }; };
let lim = null, m;
for (const L of [null, -2.5, -3.5]) {
  lim = L;
  const af = L == null ? [] : ["-af", `aresample=192000,alimiter=limit=${(10 ** (L / 20)).toFixed(4)}:attack=0.5:release=40:level=false,aresample=48000`];
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-i", mix, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", ...af, "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", out], { stdio: "inherit" });
  m = measure();
  if (Number(m.tp) <= -1.0) break;
}
console.log(`wrote ${path.relative(ROOT, out)} · ${m.I} LUFS · true peak ${m.tp} dBTP${lim != null ? ` (AAC overshoot: re-encoded through a ${lim} dBFS oversampled limiter)` : ""}${Number(m.tp) > -1 ? "  ⚠ peak is hot: lower a loud sfx in config.js and rebuild" : ""}`);
