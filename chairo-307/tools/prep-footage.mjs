#!/usr/bin/env node
/* Re-times your clip for the footage cut: assets/footage/combomov.mp4 → combomov-edit.mp4
   Each segment in config.footage.retime ([from, to, output length]) is stretched to its
   output length; slowed segments get motion-interpolated frames so they stay smooth.

     node tools/prep-footage.mjs */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const FT = ctx.window.CHAIRO.footage;
const SRC = path.join(ROOT, "assets/footage/combomov.mp4");
const OUT = path.join(ROOT, "assets/footage/combomov-edit.mp4");

const parts = FT.retime.map(([a, b, len], i) => {
  const k = len / (b - a); // >1 = slower
  const slow = k > 1.02 ? `,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1` : "";
  return `[0:v]trim=start=${a}:end=${b},setpts=(PTS-STARTPTS)*${k.toFixed(5)}${slow},fps=30,trim=duration=${len}[v${i}]`;
});
const graph = `${parts.join(";")};${FT.retime.map((_, i) => `[v${i}]`).join("")}concat=n=${FT.retime.length}:v=1:a=0,format=yuv420p[out]`;
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", SRC, "-filter_complex", graph, "-map", "[out]", "-an", "-c:v", "libx264", "-crf", "14", "-preset", "slow", OUT], { stdio: "inherit" });
console.log(`${path.relative(ROOT, OUT)} (${FT.retime.reduce((s, r) => s + r[2], 0)}s)`);
