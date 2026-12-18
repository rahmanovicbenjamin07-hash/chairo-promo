#!/usr/bin/env node
/* vrati-reket ep4 v7 (from tier-lista/tools/v4-cut.mjs): the ElevenLabs takes (ONE call per character, assets/vo-takes/raw/e4-<who>.mp3,
   tools/eleven-v4.mjs, prompts in raw/prompts.json) → one wav per line, cut in the pauses (assets/vo-takes/<line>.wav), plus the four
   trg crowd lines → assets/sfx/crowd/<c>-el.wav (they are sfx, so they get the owner's voiceEq + a fixed loudness here). Then:
     node tools/e4-cut.mjs           cut only
     node tools/e4-cut.mjs --words   cut + free local Whisper large-v3 per line (tools/transcribe.mjs --free) → assets/vo-takes/words.json
                                     (only the ep4 entries are rewritten; phrase starts snapped to the signal; FIX = hand word starts).
   The edge-tts stand-ins of v1–v6 stay in assets/vo-takes/edge/ (episodes/ep4-v6.js still points at them). */
import { execFileSync, spawnSync } from "node:child_process"; import { readFileSync, writeFileSync, existsSync } from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
import { takeHash, finish, mapWords } from "./sara-words.mjs";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), D = path.join(R, "assets/vo-takes");
/* [take, from, to (raw seconds, in the silences between lines; pauses: 10 ms frames under −45 dB + spectrogram)] */
const CUT = {
  e4n1: ["e4-narrator", 0, 4.70], e4n10: ["e4-narrator", 4.70, 7.62], e4n6: ["e4-narrator", 7.62, 10.77], e4n7: ["e4-narrator", 10.77, 14.77],
  /* e4n11: "Fali" comes out WHISPERED (no harmonics 1.16–1.76 s in the line) in the take AND in the one retry (raw/e4-narrator-r.mp3,
     "[sad, firm] …", same whisper): the first take is kept (same call as its neighbours) and "Fali" is lifted +10 dB here, the rest of that sentence +3 dB (it sank under the sad piano) */
  e4n11: ["e4-narrator", 14.77, 18.06, "volume='1+2.16*clip((t-1.10)/0.03,0,1)*clip((1.76-t)/0.03,0,1)+0.41*clip((t-1.76)/0.03,0,1)':eval=frame"], e4n12: ["e4-narrator", 18.06, 23.04],
  e4t1: ["e4-tarik", 0, 2.76], e4t12: ["e4-tarik", 2.76, 4.45], e4t13: ["e4-tarik", 4.45, 5.41], e4t11: ["e4-tarik", 5.41, 7.2],
  e4b9: ["e4-bad1", 0, 2.20], e4b12: ["e4-bad1", 2.20, 2.95], e4b11: ["e4-bad1", 2.95, 4.56],
  e4b13: ["e4-bad2", 0, 1.36, "volume='1+clip((t-0.80)/0.03,0,1)':eval=frame"],   // the low, creaky "si" +6 dB (it sank under the riser)
  e4m3: ["e4-sara", 1.77, 3.52],
  e4k1: ["e4-martin", 0, 0.98],
};
/* the trg crowd lines (sfx, off-screen voices): [take, from, to] → assets/sfx/crowd/<id>-el.wav */
/* cut tight round the words and sped up ×1.1 like the other characters (real takes run longer than the edge stand-ins: the four lines must
   fit between the bystanders and the boom without talking over each other or the NIJE VRAĆENO stamp); c4 drops Boris's laugh before "Joj" */
const CROWD = { c1: ["e4-slobodan", 0.03, 1.50], c2: ["e4-martin", 1.07, 2.40], c3: ["e4-sara", 0.02, 1.62], c4: ["e4-boris", 1.08, 2.72] };
/* word starts read from the envelope + spectrogram (line-file seconds, before tempo), where Whisper was off */
const FIX = {};
/* ALL word starts of a line, in order (line-file seconds; numbers come back as digits, Whisper's times drift on cut lines up to 0.6 s):
   read from tools' 3-band envelope (voiced / fricative runs, closures) + spectrograms, ep4 v7 */
const FIXALL = {
  e4n1: [0.13, 0.79, 1.03, 1.38, 1.50, 2.11, 2.25, 2.61, 3.07, 3.35, 3.76],   // Sedamdeset tri posto za lajv. I sto četrdeset tri marke bakšiša. (Whisper: "73% … 143")
  e4n10: [0.21, 0.37, 0.53, 0.85, 1.06, 2.20, 2.36],                          // … po četiristo ("400"). Pa lajv. ("Pa" after a 0.5 s pause)
  e4n6: [0.18, 0.40, 0.88, 1.40, 2.08, 2.38, 2.52, 2.62],
  e4n7: [0.22, 1.14, 1.45, 2.23, 3.12, 3.43],                                 // the "-ka" of marka and "-ke" of marke are whispered (deadpan)
  e4n11: [0.22, 0.40, 0.62, 0.80, 1.16, 1.69, 1.92, 2.10, 2.30],              // "Fali" = the f onset after the pause
  e4n12: [0.18, 0.55, 0.85, 0.97, 1.94, 2.11, 2.36, 2.65, 2.97, 3.05, 3.40, 3.88, 4.15, 4.30],
  e4t1: [0.02, 0.77, 1.12, 1.90, 2.12],                                       // "Dvadeset četiri" heard "24"
  e4m3: [0.80, 1.27],                                                         // a crying in-breath 0.20–0.38 first; "Nema" voiced from 0.80 (Whisper "Ne, maga")
};
const FIXEND = {};
const ctx = { window: {} }; for (const f of ["config.js", "episodes/ep4.js"]) vm.runInNewContext(readFileSync(path.join(R, f), "utf8"), ctx);
const Z = ctx.window.Z, clean = (s) => s.split("|").map((x) => x.trim()).join(" "), r3 = (v) => Math.round(v * 1000) / 1000;
function envDb(file) {
  const SR = 16000, raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
  const x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), F = 160, db = [];
  for (let i = 0; i + F <= x.length; i += F) { let e = 0; for (let k = i; k < i + F; k++) e += x[k] * x[k]; db.push(10 * Math.log10(e / F + 1e-12)); }
  return db;
}
for (const [id, [src, a, b]] of Object.entries(CROWD)) {
  const o = path.join(R, "assets/sfx/crowd", `${id}-el.wav`), af = `atempo=1.1,${Z.voiceEq},afade=t=in:d=0.01,areverse,afade=t=in:d=0.04,areverse`;
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(D, "raw", src + ".mp3"), "-ss", String(a), "-to", String(b), "-af", af, "-ac", "1", "-ar", "44100", o]);
  const I = Number(/I:\s+(-?[\d.]+) LUFS/.exec(spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", o, "-af", "ebur128", "-f", "null", "-"]).stderr.toString().split("Summary:").pop())[1]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(D, "raw", src + ".mp3"), "-ss", String(a), "-to", String(b), "-af", `${af},volume=${(-19 - I).toFixed(2)}dB`, "-ac", "1", "-ar", "44100", o]);   // −19 LUFS, like the lines
  console.log(`${id}-el.wav ${src} ${a}–${b}  ${I.toFixed(1)} → −19 LUFS`);
}
const WORDS = process.argv.includes("--words"), prev = existsSync(path.join(D, "words.json")) ? JSON.parse(readFileSync(path.join(D, "words.json"), "utf8")) : {}, out = { ...prev };
for (const l of Z.vo) {
  const [src, a, b, af] = CUT[l.id], f = path.join(D, l.id + ".wav");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(D, "raw", src + ".mp3"), "-ss", String(a), "-to", String(b), ...(af ? ["-af", af] : []), "-ac", "1", "-ar", "44100", f]);
  if (!WORDS) { console.log(l.id, src, a, b); continue; }
  const js = path.join(D, "raw", `${l.id}.json`);
  if (!existsSync(js) || readFileSync(js, "utf8").length < 10 || prev[l.id]?.hash !== takeHash(f)) {
    const r = spawnSync("node", [path.join(R, "tools/transcribe.mjs"), f, "--free"], { encoding: "utf8", env: { ...process.env, WHISPER_MODEL: process.env.WHISPER_MODEL || "large-v3" } });
    if (r.status) throw new Error(r.stderr.slice(-800));
    writeFileSync(js, readFileSync(f.replace(/\.wav$/, ".json"), "utf8"));
  }
  const heard = JSON.parse(readFileSync(js, "utf8")).words.map((w) => ({ text: w.text, start: w.start, end: w.end }));
  const db = envDb(f), on = db.map((v) => v > -45), span = [on.indexOf(true) * 0.01, (on.lastIndexOf(true) + 1) * 0.01];
  const ends = []; let run = 0; db.forEach((v, i) => { if (v < -45) run++; else { if (run >= 6) ends.push(i); run = 0; } });
  heard.forEach((w, i) => { if (!i) return; const e = ends.find((e) => e / 100 >= Math.max(heard[i - 1].end, w.start - 0.3) && e / 100 <= w.start + 0.05); if (e == null) return; let q = e; while (q < db.length && db[q] < -35) q++; if (q / 100 < w.end) w.start = q / 100; });
  const script = clean(l.speak || l.say), mapped = mapWords(script, heard, span), fix = FIX[l.id];
  for (const [k, v] of Object.entries(FIXEND[l.id] || {})) mapped.find((w) => w.text === k).end = v;
  if (FIXALL[l.id]) { if (FIXALL[l.id].length !== mapped.length) throw new Error(`${l.id}: FIXALL has ${FIXALL[l.id].length} starts for ${mapped.length} words`); mapped.forEach((w, i) => { w.start = FIXALL[l.id][i]; w.end = Math.min(w.end, FIXALL[l.id][i + 1] ?? span[1]); if (w.end <= w.start) w.end = Math.min((FIXALL[l.id][i + 1] ?? span[1]), w.start + 0.15); }); }
  out[l.id] = { hash: takeHash(f), script, heard: heard.map((w) => w.text).join(" "), how: "whisper-free large-v3", take: src, span: span.map(r3), ...(fix || FIXEND[l.id] || FIXALL[l.id] ? { fix: fix || {}, fixEnd: FIXEND[l.id], fixAll: FIXALL[l.id], note: "hand: envelope + spectrogram (ep4 v7)" } : {}), heardWords: heard, mapped, words: finish(mapped, span, fix) };
  console.log(`${l.id.padEnd(6)} ${src.padEnd(12)} span ${span[0].toFixed(2)}–${span[1].toFixed(2)}  heard "${out[l.id].heard}"  ${out[l.id].words.map((w) => `${w.text}@${w.start.toFixed(2)}`).join(" ")}`);
}
if (WORDS) writeFileSync(path.join(D, "words.json"), JSON.stringify(out, null, 1));
