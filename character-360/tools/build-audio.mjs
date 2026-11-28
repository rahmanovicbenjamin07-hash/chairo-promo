#!/usr/bin/env node
/* Sound for "Character Study" (no music): a quiet studio room tone, a soft air move on each cut. */
import { writeFileSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const SR = 48000, DUR = 24, N = DUR * SR, TAU = Math.PI * 2;
const L = new Float32Array(N), R = new Float32Array(N);
let seed = 7; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const lp = () => { let y = 0; return (x, fc) => { y += (1 - Math.exp(-TAU * fc / SR)) * (x - y); return y; }; };
const smooth = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
{ const f = lp(), f2 = lp(); for (let i = 0; i < N; i++) { const T = i / SR, env = smooth(0, 1.2, T) * (1 - smooth(DUR - 1.2, DUR, T)); const v = (f(rnd(), 220) * 0.9 + f2(rnd(), 60) * 1.4) * env * 0.12; L[i] += v; R[i] += v * 0.96; } }
const wh = execFileSync("ffmpeg", ["-v", "error", "-i", P("assets/sfx/whoosh-short.mp3"), "-f", "f32le", "-ac", "2", "-ar", String(SR), "-"], { maxBuffer: 1 << 26 });
const W = new Float32Array(wh.buffer, wh.byteOffset, wh.length / 4);
[9.5, 16.8, 20.6].forEach((t) => { const o = Math.round((t - 0.16) * SR); for (let k = 0; k < W.length / 2; k++) { const i = o + k; if (i >= 0 && i < N) { L[i] += W[2 * k] * 0.25; R[i] += W[2 * k + 1] * 0.25; } } });
function wav(file, g) { const b = Buffer.alloc(44 + N * 4); for (let i = 0; i < N; i++) { b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767), 44 + i * 4); b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767), 46 + i * 4); }
  b.write("RIFF", 0); b.writeUInt32LE(36 + N * 4, 4); b.write("WAVE", 8); b.write("fmt ", 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(N * 4, 40); writeFileSync(file, b); }
const out = P("assets/audio/mix.wav"); wav(out, 1);
const I = Number(/I:\s+(-?[\d.]+) LUFS/.exec(spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", out, "-af", "ebur128", "-f", "null", "-"]).stderr.toString().split("Summary:").pop())?.[1]);
wav(out, Math.min(10 ** ((-24 - I) / 20), 4)); console.log("audio ok", I);
