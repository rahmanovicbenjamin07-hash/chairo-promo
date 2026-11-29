#!/usr/bin/env node
/* A real QR code for the card on the shop mirror (viewers may scan it), written as lib/qr.js (window.QR).

     node tools/qr.mjs                         → encodes config.js qr.url (default https://chairo.app)
     node tools/qr.mjs https://chairo.app      → encodes that text

   A tiny, standard QR encoder (ISO/IEC 18004): byte mode, error correction M, the smallest version that fits
   (1–6, one or more blocks), all 8 masks scored with the standard penalty rules, the lowest wins.
   Checked against the Python `qrcode` package (same version / level / mask → the same module matrix). */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const text = process.argv[2] || ctx.window.Z.qr?.url || "https://chairo.app";

// ---- error correction level M, versions 1–6: [total codewords, ec per block, blocks]
const VER = { 1: [26, 10, 1], 2: [44, 16, 1], 3: [70, 26, 1], 4: [100, 18, 2], 5: [134, 24, 2], 6: [172, 16, 4] };
const ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34] };
const bytes = [...Buffer.from(text, "utf8")];
let ver = 0;
for (const v of [1, 2, 3, 4, 5, 6]) { const [tot, ec, nb] = VER[v]; if (4 + 8 + bytes.length * 8 <= (tot - ec * nb) * 8) { ver = v; break; } }
if (!ver) throw new Error("text too long for this small encoder (versions 1–6)");
const [TOT, ECB, NB] = VER[ver], DATA = TOT - ECB * NB, size = ver * 4 + 17;

// ---- data codewords: mode 0100, 8-bit count, bytes, terminator, pad to a byte, 0xEC 0x11 …
const bits = [];
const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
put(4, 4); put(bytes.length, 8); bytes.forEach((b) => put(b, 8));
put(0, Math.min(4, DATA * 8 - bits.length));
while (bits.length % 8) bits.push(0);
const data = [];
for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
for (let p = 0; data.length < DATA; p++) data.push(p % 2 ? 0x11 : 0xec);

// ---- Reed–Solomon over GF(256), x^8 + x^4 + x^3 + x^2 + 1
const EXP = new Array(512), LOG = new Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
function rs(msg, n) {
  let gen = [1];
  for (let i = 0; i < n; i++) { const g = new Array(gen.length + 1).fill(0); gen.forEach((c, j) => { g[j] ^= c; g[j + 1] ^= mul(c, EXP[i]); }); gen = g; }
  const r = [...msg, ...new Array(n).fill(0)];
  for (let i = 0; i < msg.length; i++) { const f = r[i]; if (f) gen.forEach((c, j) => { r[i + j] ^= mul(c, f); }); }
  return r.slice(msg.length);
}
// blocks (versions 1–6 at level M: equal block sizes except v5/v6 have none uneven here), interleaved
const per = DATA / NB;
if (per !== Math.floor(per)) throw new Error("uneven blocks not supported");
const blocks = Array.from({ length: NB }, (_, b) => data.slice(b * per, (b + 1) * per));
const ecs = blocks.map((b) => rs(b, ECB));
const cw = [];
for (let i = 0; i < per; i++) blocks.forEach((b) => cw.push(b[i]));
for (let i = 0; i < ECB; i++) ecs.forEach((e) => cw.push(e[i]));

// ---- function patterns
const M = Array.from({ length: size }, () => new Array(size).fill(0));
const F = Array.from({ length: size }, () => new Array(size).fill(false));
const set = (x, y, v) => { M[y][x] = v ? 1 : 0; F[y][x] = true; };
for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= size || y >= size) continue; const d = Math.max(Math.abs(dx), Math.abs(dy)); set(x, y, d !== 2 && d !== 4); } };
finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
const al = ALIGN[ver];
al.forEach((ay, i) => al.forEach((ax, j) => {
  if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) return;
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
}));
// reserve the format areas (written per mask below) + the dark module
for (let i = 0; i < 9; i++) { F[8][i] = F[i][8] = true; }
for (let i = 0; i < 8; i++) { F[8][size - 1 - i] = true; F[size - 1 - i][8] = true; }
set(8, size - 8, true);

// ---- data placement (zigzag from the bottom right, skipping the timing column)
let k = 0;
const all = cw.flatMap((c) => [7, 6, 5, 4, 3, 2, 1, 0].map((b) => (c >>> b) & 1));
for (let right = size - 1; right >= 1; right -= 2) {
  if (right === 6) right = 5;
  for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
    const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
    if (!F[y][x]) { M[y][x] = k < all.length ? all[k] : 0; k++; }
  }
}

const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0];
function withMask(m) {
  const Q = M.map((r) => r.slice());
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!F[y][x] && MASKS[m](x, y)) Q[y][x] ^= 1;
  // format: level M = 00, mask; BCH(15,5) + XOR 0x5412
  const d = (0 << 3) | m; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
  const fb = ((d << 10) | r) ^ 0x5412, bit = (i) => (fb >>> i) & 1;
  for (let i = 0; i <= 5; i++) Q[i][8] = bit(i);
  Q[7][8] = bit(6); Q[8][8] = bit(7); Q[8][7] = bit(8);
  for (let i = 9; i < 15; i++) Q[8][14 - i] = bit(i);
  for (let i = 0; i < 8; i++) Q[8][size - 1 - i] = bit(i);
  for (let i = 8; i < 15; i++) Q[size - 15 + i][8] = bit(i);
  Q[size - 8][8] = 1;
  return Q;
}
// standard penalty (rules 1–4)
function penalty(Q) {
  let p = 0;
  const lines = [...Q, ...Q[0].map((_, x) => Q.map((r) => r[x]))];
  for (const ln of lines) {
    for (let i = 0; i < size;) { let j = i; while (j < size && ln[j] === ln[i]) j++; if (j - i >= 5) p += 3 + (j - i - 5); i = j; }
    const s = ln.join("");
    for (const pat of ["10111010000", "00001011101"]) for (let i = s.indexOf(pat); i >= 0; i = s.indexOf(pat, i + 1)) p += 40;
  }
  for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const v = Q[y][x]; if (v === Q[y][x + 1] && v === Q[y + 1][x] && v === Q[y + 1][x + 1]) p += 3; }
  const dark = Q.flat().reduce((a, b) => a + b, 0), pct = (dark * 100) / (size * size);
  p += Math.floor(Math.abs(pct - 50) / 5) * 10;
  return p;
}
let best = 0, bestP = Infinity, bestQ = null;
const forced = process.env.QR_MASK != null ? Number(process.env.QR_MASK) : null;
for (let m = 0; m < 8; m++) { const Q = withMask(m), pp = penalty(Q); if (forced === m || (forced == null && pp < bestP)) { best = m; bestP = pp; bestQ = Q; } }
const rows = bestQ.map((r) => r.join(""));
writeFileSync(path.join(ROOT, "lib/qr.js"), `/* GENERATED by tools/qr.mjs: a real QR code (version ${ver}, level M, mask ${best}) for ${JSON.stringify(text)}. Do not edit. */\nwindow.QR = ${JSON.stringify({ text, version: ver, mask: best, size, rows })};\n`);
console.log(`QR ${JSON.stringify(text)}: version ${ver} (${size}×${size}), level M, mask ${best}`);
if (process.env.QR_PRINT) console.log(rows.join("\n"));
