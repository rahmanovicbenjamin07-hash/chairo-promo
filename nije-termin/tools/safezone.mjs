#!/usr/bin/env node
/* v10: TikTok + Instagram Reels UI safe zones on stills from a RENDER (1080×1920).
   The zones (the union of both apps, a little conservative) are tinted red with a label; the 60 px left margin is tinted yellow:
     TOP     y 0–200            (TikTok "Following | For You" / LIVE, IG "Reels" title + camera)
     RIGHT   x 900–1080, y 650–1600   (like / comment / share / save / audio column)
     BOTTOM  y 1520–1920        (username, caption, music ticker, the apps' bottom nav)
     LEFT    x 0–60             (keep important text ≥ 60 px from the left edge)

     node tools/safezone.mjs <video.mp4> <sheet.jpg> [--timing renders/v10.timing.js] [--cols 5] name@time …
   time = seconds, or a cue expression from the timing file ("call+0.6", "loop0-0.05", "lands[4]+0.3").
   Writes <sheet dir>/<sheet name>/NN-name.jpg (full size, zones drawn) + the sheet (360×640 tiles, labelled).
   Pre-render check: pass a qa-snap folder instead of the video (it reads <dir>/s-<t>.jpg); `--print` only prints the resolved
   times as a comma list for tools/qa-snap.sh:   T=$(node tools/safezone.mjs x x --print …) && tools/qa-snap.sh "$T" snaps/x */
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const timingFile = opt("--timing", "timing.js"), cols = Number(opt("--cols", 5));
const printOnly = args.includes("--print"); if (printOnly) args.splice(args.indexOf("--print"), 1);
const [video, sheet, ...shots] = args;
if (!video || !sheet || !shots.length) { console.error("usage: node tools/safezone.mjs <video> <sheet.jpg> [--timing t.js] [--cols N] name@time …"); process.exit(1); }
const ctx = { window: { Z: {} } }; vm.createContext(ctx); vm.runInContext(readFileSync(timingFile, "utf8"), ctx);
const c = ctx.window.Z.T.cues, total = ctx.window.Z.T.total;
const at = (expr) => Function("c", `with (c) { return (${expr}); }`)(c);

const Z = [  // [x, y, w, h, label]
  [0, 0, 1080, 200, "TOP UI"],
  [900, 650, 180, 950, "RIGHT"],
  [0, 1520, 1080, 400, "BOTTOM UI"],
];
const draw = [
  ...Z.map(([x, y, w, h]) => `drawbox=x=${x}:y=${y}:w=${w}:h=${h}:color=red@0.28:t=fill`),
  ...Z.map(([x, y, w, h]) => `drawbox=x=${x}:y=${y}:w=${w}:h=${h}:color=red@0.9:t=4`),
  "drawbox=x=0:y=200:w=60:h=1320:color=yellow@0.22:t=fill",
  ...Z.map(([x, y, w, h, l]) => `drawtext=text='${l}':x=${x + 14}:y=${y + h / 2 - 20}:fontsize=36:fontcolor=white@0.85:borderw=3:bordercolor=red`),
].join(",");

const tOf = (s) => { const k = s.lastIndexOf("@"); return [s.slice(0, k), Number(Math.min(total - 1 / 30, Math.max(0, at(s.slice(k + 1)))).toFixed(3))]; };
if (printOnly) { console.log(shots.map((s) => tOf(s)[1]).join(",")); process.exit(0); }
const fromDir = statSync(video).isDirectory();
const base = sheet.replace(/\.jpg$/i, ""); mkdirSync(base, { recursive: true });
const tiles = [];
shots.forEach((s, i) => {
  const [name, t] = tOf(s);
  const out = path.join(base, `${String(i).padStart(2, "0")}-${name}.jpg`);
  const src = fromDir ? ["-i", path.join(video, `s-${t}.jpg`)] : ["-ss", t.toFixed(3), "-i", video];
  execFileSync("ffmpeg", ["-v", "error", "-y", ...src, "-frames:v", "1", "-vf", draw, "-q:v", "3", out]);
  tiles.push([out, `${name} ${t.toFixed(2)}`]);
  console.log(`${name.padEnd(14)} ${t.toFixed(3)} s  → ${out}`);
});
const n = tiles.length, W = 360, H = 640;
const fc = tiles.map(([, l], i) => `[${i}:v]scale=${W}:${H},drawtext=text='${l.replace(/[':]/g, " ")}':x=8:y=${H - 40}:fontsize=26:fontcolor=yellow:box=1:boxcolor=black@0.8[v${i}];`).join("") +
  (n === 1 ? "[v0]copy" : tiles.map((_, i) => `[v${i}]`).join("") + `xstack=inputs=${n}:fill=black:layout=` + tiles.map((_, i) => `${(i % cols) * W}_${Math.floor(i / cols) * H}`).join("|"));
execFileSync("ffmpeg", ["-v", "error", "-y", ...tiles.flatMap(([f]) => ["-i", f]), "-filter_complex", fc, "-q:v", "3", sheet]);
console.log(`sheet → ${sheet}`);
