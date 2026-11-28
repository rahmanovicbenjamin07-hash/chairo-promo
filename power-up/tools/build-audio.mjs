#!/usr/bin/env node
/* Sound for POWER UP (no music): wind, a rising rumble, the scream boom, an aura roar, lightning crackles, the final burst. */
import { writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SR = 48000, DUR = 13, N = DUR * SR, TAU = Math.PI * 2;
const L = new Float32Array(N), R = new Float32Array(N);
let seed = 3; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const lp = () => { let y = 0; return (x, fc) => { y += (1 - Math.exp(-TAU * fc / SR)) * (x - y); return y; }; };
const hp = () => { let y = 0, px = 0; return (x, fc) => { const a = 1 / (1 + TAU * fc / SR); y = a * (y + x - px); px = x; return y; }; };
const smooth = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const T_OPEN = 1.6, T_CLENCH = 2.9, T_SCREAM = 4.3, T_FINAL = 11.3;
const power = (t) => Math.max(0.12 * smooth(T_OPEN, T_OPEN + 1, t) + 0.22 * smooth(T_CLENCH, T_SCREAM, t), smooth(T_SCREAM, T_SCREAM + 0.5, t));
function add(t0, dur, fn, gain, pan = 0) { const gl = gain * (1 - Math.max(0, pan)), gr = gain * (1 + Math.min(0, pan)); for (let i = Math.max(0, Math.round(t0 * SR)); i < Math.min(N, Math.round((t0 + dur) * SR)); i++) { const v = fn(i / SR - t0, i / SR); L[i] += v * gl; R[i] += v * gr; } }
// wind
{ const f = lp(), h = hp(); add(0, DUR, (q, T) => h(f(rnd(), 700 + 400 * Math.sin(T * 0.7)), 120) * (0.6 + 0.3 * Math.sin(T * 1.3)) * smooth(0, 1, T) * (1 - smooth(DUR - 1, DUR, T)), 0.35); }
// distant thunder at the far flash
{ const f = lp(), f2 = lp(); add(1.0, 2.5, (q) => f(f2(rnd(), 120), 70) * 5 * Math.min(1, q / 0.2) * Math.exp(-q * 1.4), 0.6); }
// rising ground rumble with the power
{ const f = lp(), f2 = lp(); let ph = 0; add(T_OPEN, DUR - T_OPEN, (q, T) => { const p = power(T); ph += (38 + 20 * p) / SR; return (f(f2(rnd(), 160), 90) * 4 + Math.sin(TAU * ph) * 0.5) * (0.25 + 0.75 * p) * (1 - smooth(DUR - 1.2, DUR, T)); }, 0.55); }
// aura roar: a wide band of noise that swells after the scream
{ const f = lp(), h = hp(); add(T_SCREAM - 0.2, DUR - T_SCREAM, (q, T) => { const p = power(T); return h(f(rnd(), 2200 + 1200 * Math.sin(T * 3)), 250) * p * (0.7 + 0.3 * Math.sin(T * 17)) * (1 - smooth(DUR - 1.2, DUR, T)); }, 0.32); }
// knuckles tightening
for (let i = 0; i < 6; i++) add(T_CLENCH + i * 0.05, 0.03, (q) => rnd() * Math.exp(-q * 300), 0.25, 0.2 * (i % 2 ? 1 : -1));
// the scream boom + sweep
{ const f = lp(); let ph = 0; add(T_SCREAM, 2.2, (q) => { ph += (55 * Math.exp(-q * 2) + 32) / SR; return (Math.sin(TAU * ph) * 1.2 + f(rnd(), 300) * 2) * Math.exp(-q * 1.8) * Math.min(1, q / 0.005); }, 0.9); }
{ const f = lp(), h = hp(); add(T_SCREAM - 0.6, 0.7, (q) => { const fc = 300 + 4000 * (q / 0.7) ** 2; return h(f(rnd(), fc), fc * 0.3) * (q / 0.7) ** 2; }, 0.5); }
// lightning crackles (same slots as the picture)
for (let slot = Math.floor(T_OPEN * 10); slot < DUR * 10; slot++) {
  const t = slot / 10, p = power(t); if (p < 0.08) continue;
  for (let k = 0; k < 6; k++) { const s = slot * 13 + k * 7; if (hash(s) > 0.35 + 0.45 * p) continue; const h = hp(); add(t + k * 0.012, 0.09, (q) => h(rnd(), 2500) * Math.exp(-q * 45) * (1 + 0.6 * Math.sin(q * 900)), 0.22 * p, (hash(s + 1) - 0.5) * 1.4); }
}
// the final burst
{ const f = lp(); let ph = 0; add(T_FINAL, 1.7, (q) => { ph += (70 * Math.exp(-q * 3) + 30) / SR; return (Math.sin(TAU * ph) + f(rnd(), 500) * 2.5) * Math.exp(-q * 2.2); }, 1.0); }
for (let i = 0; i < N; i++) { L[i] = Math.tanh(L[i] * 1.3) / 1.3; R[i] = Math.tanh(R[i] * 1.3) / 1.3; }
function wav(file, g) { const b = Buffer.alloc(44 + N * 4); for (let i = 0; i < N; i++) { b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767), 44 + i * 4); b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767), 46 + i * 4); }
  b.write("RIFF", 0); b.writeUInt32LE(36 + N * 4, 4); b.write("WAVE", 8); b.write("fmt ", 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(N * 4, 40); writeFileSync(file, b); }
const out = path.join(ROOT, "assets/audio/mix.wav"); wav(out, 1);
const I = Number(/I:\s+(-?[\d.]+) LUFS/.exec(spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", out, "-af", "ebur128", "-f", "null", "-"]).stderr.toString().split("Summary:").pop())?.[1]);
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
wav(out, Math.min(10 ** ((-15 - I) / 20), 10 ** (-1 / 20) / pk)); console.log("audio", I);
