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
const mix = path.join(ROOT, "assets/audio/mix.wav");
const out = src.replace(/\.mp4$/, "-final.mp4");
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-i", mix, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", out], { stdio: "inherit" });
const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString().split("Summary:").pop();
const I = /I:\s+(-?[\d.]+) LUFS/.exec(r)?.[1], tp = /Peak:\s+(-?[\d.]+) dBFS/.exec(r.split("True peak:").pop())?.[1];
console.log(`wrote ${path.relative(ROOT, out)} · ${I} LUFS · true peak ${tp} dBTP${Number(tp) > -0.5 ? "  ⚠ peak is hot: lower a loud sfx in config.js and rebuild" : ""}`);
