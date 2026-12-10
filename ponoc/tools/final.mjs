#!/usr/bin/env node
/* The delivery file. hyperframes 0.8.x rendered the audio ~4 dB quieter than our mix (0.9.94 measured equal, 2026-11-28);
   this is the safe path either way: keep the render's picture and put
   assets/audio/mix.wav (already at −15 LUFS, built by tools/build.mjs) back on top, untouched.

     npm run render            → renders/<project>_<date>.mp4   (or: npm run render -- -o renders/v3.mp4)
     node tools/final.mjs      → newest render + mix.wav → renders/<same name>-final.mp4
     node tools/final.mjs renders/v3.mp4                    → renders/v3-final.mp4

   Delivery speed (ponoc round 9, owner: "play the whole video at 1.05×"): config.js `delivery: { speed: 1.05 }`, or
   --speed 1.05 (overrides; --speed 1 = off). After the -final file it also writes renders/ponoc-<name>-<speed>x.mp4:
   picture setpts=PTS/speed, re-timed to 30 fps (fps filter, drops ~1 frame in 21 at 1.05×), libx264 High yuv420p CRF 17;
   sound = the same mix.wav through atempo=speed (pitch kept), AAC 256k, then measured and gain-trimmed back to the
   mix's −14 LUFS if atempo moved it more than 0.2 LU (true peak checked ≤ −1 dBTP). The film itself (cues, timing.js,
   mix.wav) stays on the recorded clock; only the delivery file is faster.

   Round 11 (owner: "make just one render"): when a speed file is written, the intermediates (the source render and its
   -final file) are deleted by default, so renders/ holds one file per round. --keep keeps them. */
import { readdirSync, statSync, existsSync, unlinkSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let src = process.argv[2]?.startsWith("--") ? undefined : process.argv[2];
if (!src) {
  const dir = path.join(ROOT, "renders");
  const vids = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".mp4") && !/-final\.mp4$|-[\d.]+x\.mp4$/.test(f)) : [];
  if (!vids.length) { console.error("no render in renders/ yet: run npm run render first"); process.exit(1); }
  src = path.join(dir, vids.sort((a, b) => statSync(path.join(dir, b)).mtimeMs - statSync(path.join(dir, a)).mtimeMs)[0]);
}
const mix = path.join(ROOT, "assets/audio/mix.wav");
const out = src.replace(/\.mp4$/, "-final.mp4");
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-i", mix, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", out], { stdio: "inherit" });
const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString().split("Summary:").pop();
const I = /I:\s+(-?[\d.]+) LUFS/.exec(r)?.[1], tp = /Peak:\s+(-?[\d.]+) dBFS/.exec(r.split("True peak:").pop())?.[1];
console.log(`wrote ${path.relative(ROOT, out)} · ${I} LUFS · true peak ${tp} dBTP${Number(tp) > -0.5 ? "  ⚠ peak is hot: lower a loud sfx in config.js and rebuild" : ""}`);

// ---- delivery speed (see the header) ----
const win = {}; vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), { window: win });
const sa = process.argv.indexOf("--speed");
const speed = sa > 0 ? Number(process.argv[sa + 1]) : Number(win.Z?.delivery?.speed ?? 1);
if (Number.isFinite(speed) && speed > 0 && Math.abs(speed - 1) > 1e-3) {
  const fast = path.join(path.dirname(out), `${path.basename(ROOT)}-${path.basename(src, ".mp4")}-${speed}x.mp4`);
  if (existsSync(fast)) { console.error(`${path.relative(ROOT, fast)} exists: renders are never overwritten (rename or remove it first)`); process.exit(1); }
  const loud = (f) => { const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString().split("Summary:").pop();
    return { I: Number(/I:\s+(-?[\d.]+) LUFS/.exec(r)?.[1]), tp: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(r.split("True peak:").pop())?.[1]) }; };
  const target = loud(mix).I;   // the mix's own integrated loudness (build.mjs: −14 LUFS)
  const enc = (gainDb, dst) => execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-i", mix,
    "-filter_complex", `[0:v]setpts=PTS/${speed},fps=30[v];[1:a]atempo=${speed}${gainDb ? `,volume=${gainDb.toFixed(2)}dB` : ""}[a]`,
    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p", "-crf", "17", "-preset", "slow", "-r", "30",
    "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-shortest", "-movflags", "+faststart", dst], { stdio: "inherit" });
  enc(0, fast);
  let m = loud(fast);
  if (Math.abs(m.I - target) > 0.2) { const g = target - m.I; enc(g, fast); m = loud(fast); }
  const dur = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", fast]).stdout.toString());
  console.log(`wrote ${path.relative(ROOT, fast)} · ×${speed} · ${dur.toFixed(2)} s · ${m.I} LUFS · true peak ${m.tp} dBTP${m.tp > -1 ? "  ⚠ peak over −1 dBTP" : ""}`);
  if (!process.argv.includes("--keep")) for (const f of [out, src]) { unlinkSync(f); console.log(`removed ${path.relative(ROOT, path.resolve(f))} (intermediate; --keep to keep it)`); }
}
