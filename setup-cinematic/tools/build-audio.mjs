#!/usr/bin/env node
/* Sound design for "Night Setup" (no music): room tone, rain, a power click, fans spinning up,
   monitors waking, typing, a lamp switch, a title hit. Writes assets/audio/mix.wav (48 kHz stereo, −16 LUFS). */
import { writeFileSync, readFileSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const SR = 48000, DUR = 26, N = DUR * SR, TAU = Math.PI * 2;
const L = new Float32Array(N), R = new Float32Array(N);
const idx = (s) => Math.round(s * SR);
let seed = 99; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const lp = () => { let y = 0; return (x, fc) => { y += (1 - Math.exp(-TAU * fc / SR)) * (x - y); return y; }; };
const hp = () => { let y = 0, px = 0; return (x, fc) => { const a = 1 / (1 + TAU * fc / SR); y = a * (y + x - px); px = x; return y; }; };
function add(t0, dur, fn, g = 1, pan = 0) {
  const gl = g * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = g * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = Math.max(0, idx(t0)); i < Math.min(N, idx(t0 + dur)); i++) { const v = fn(i / SR - t0, i / SR); L[i] += v * gl; R[i] += v * gr; }
}
const cache = {};
function decode(f) {
  if (cache[f]) return cache[f];
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", P("assets/sfx", f), "-f", "f32le", "-ac", "2", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
  const a = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4); return (cache[f] = a);
}
function place(f, t, vol, pan = 0) {
  const a = decode(f), o = idx(t), n = a.length / 2;
  for (let k = 0; k < n; k++) { const i = o + k; if (i < 0 || i >= N) continue; L[i] += a[2 * k] * vol * (1 - Math.max(0, pan)); R[i] += a[2 * k + 1] * vol * (1 + Math.min(0, pan)); }
}
const smooth = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

// timing (matches scene.js)
const T_KEY = 2.55, T_CASE = 2.95, ON = { C: 8.8, L: 9.25, R: 9.65 }, T_LAMP = 13.05, T_TITLE = 22.0, T_THUNDER = 17.7, CUTS = [4.2, 8.2, 12.6, 16.4, 21.2];

// room tone + rain on the window
{ const f1 = lp(), f2 = lp(), h = hp(), f3 = lp();
  add(0, DUR, (q, T) => { const env = smooth(0, 1.5, T) * (1 - smooth(DUR - 1.4, DUR, T));
    const room = f1(rnd(), 180) * 0.9;
    const rain = h(f2(rnd(), 3800), 600) * (0.55 + 0.15 * Math.sin(T * 0.7)) + 0.3 * f3(rnd(), 900);
    return (room * 0.7 + rain * 0.5) * env; }, 0.12); }
for (let k = 0; k < 140; k++) { const t = 0.3 + (DUR - 1) * ((k * 0.6180339) % 1); add(t, 0.04, (q) => Math.sin(TAU * (2200 + 1400 * ((k * 0.37) % 1)) * q) * Math.exp(-q * 140), 0.012, ((k * 0.73) % 1) * 1.6 - 0.8); }
// the power button, a rising sweep as the keyboard wave runs, the case thumps on
place("click-soft.mp3", T_KEY - 0.14, 0.9, 0.1);
{ const h = hp(), f = lp(); add(T_KEY - 0.05, 0.75, (q) => { const fc = 300 + 3200 * (q / 0.75) ** 1.6; return h(f(rnd(), fc), fc * 0.4) * Math.sin(Math.PI * q / 0.75); }, 0.35, -0.2); }
place("impact-bass-1.mp3", T_CASE - 0.07, 0.75);
// fans spinning up and staying on: a hum with a little air
{ const f = lp(), h = hp(); let ph = 0;
  add(T_CASE, DUR - T_CASE, (q, T) => { const up = smooth(0, 1.6, q), fr = 70 + 45 * up; ph += fr / SR;
    const env = up * (1 - smooth(DUR - 1.4, DUR, T));
    return (Math.sin(TAU * ph) * 0.5 + 0.25 * Math.sin(TAU * ph * 2.01) + h(f(rnd(), 900 + 900 * up), 200) * 0.9) * env; }, 0.045, 0.35); }
// cuts: a soft air move
CUTS.forEach((t) => place("whoosh-short.mp3", t - 0.16, 0.22));
// monitors wake: a tick and a short electric swell each, a low hit on the first
Object.entries(ON).forEach(([id, t], k) => {
  place("tick.wav", t - 0.01, 0.55, id === "L" ? -0.5 : id === "R" ? 0.5 : 0);
  const f = lp(); add(t, 0.5, (q) => f(Math.sin(TAU * 120 * q) * 0.6 + rnd() * 0.4, 2400) * Math.exp(-q * 7) * Math.min(1, q / 0.01), 0.18, id === "L" ? -0.5 : id === "R" ? 0.5 : 0);
  if (k === 0) place("impact-bass-1.mp3", t - 0.07, 0.6);
});
// typing on the keyboard while the code fills in
{ let t = ON.C + 1.0, k = 0; while (t < CUTS[2] - 0.2) { place("key-press.mp3", t, 0.22 * (0.75 + 0.25 * ((k * 7) % 3) / 2), ((k * 0.31) % 1) * 0.6 - 0.3); t += 0.07 + 0.09 * (((k * 0.618) % 1)); k++; } }
// the lamp switch, the title
place("click-soft.mp3", T_LAMP - 0.06, 0.7, -0.6);
place("whoosh-short.mp3", T_TITLE - 0.45, 0.3);
place("impact-bass-1.mp3", T_TITLE - 0.07, 0.55);
// distant thunder after the flash: a low rolling rumble
{ const f = lp(), f2 = lp(); add(T_THUNDER + 0.35, 3.6, (q) => { const env = Math.min(1, q / 0.25) * Math.exp(-q * 0.9) * (0.7 + 0.3 * Math.sin(q * 7) * Math.sin(q * 2.3));
  return f(f2(rnd(), 140), 90) * 6 * env; }, 0.5); }
// the slat wall light warms up
place("click-soft.mp3", 16.6 - 0.06, 0.35, 0.4);

// master: gentle saturation, fade, −16 LUFS, peak under −1.2 dBFS
for (let i = 0; i < N; i++) { L[i] = Math.tanh(L[i] * 1.2) / 1.2; R[i] = Math.tanh(R[i] * 1.2) / 1.2; }
function wav(file, gain) {
  const b = Buffer.alloc(44 + N * 4);
  for (let i = 0; i < N; i++) { b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * gain)) * 32767), 44 + i * 4); b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * gain)) * 32767), 46 + i * 4); }
  b.write("RIFF", 0); b.writeUInt32LE(36 + N * 4, 4); b.write("WAVE", 8); b.write("fmt ", 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(N * 4, 40); writeFileSync(file, b);
}
const out = P("assets/audio/mix.wav");
wav(out, 1);
const lufs = (f) => Number(/I:\s+(-?[\d.]+) LUFS/.exec(spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128", "-f", "null", "-"]).stderr.toString().split("Summary:").pop())?.[1]);
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
const g = Math.min(10 ** ((-16 - lufs(out)) / 20), 10 ** (-1.2 / 20) / pk);
wav(out, g);
console.log(`mix ${lufs(out)} LUFS`);
void readFileSync;
