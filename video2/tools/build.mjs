#!/usr/bin/env node
/* Builds "Ne mogu sad" from config.js:

     node tools/build.mjs

   1. rewrites the timed clips in index.html (between BEGIN:timeline / END:timeline)
      and the root's data-duration — footage, ambience, clipper, phone buzz, chair, street,
      and the main sequence's sound;
   2. synthesizes assets/audio/buzz-call.wav — the phone vibration from chairo-307
      (same motor), pulsing like an incoming call;
   3. copies the main sequence's sound from chairo-307 (its sound-effects mix and music,
      both locked to the same main sequence) → assets/audio/main-sfx.wav, main-music.wav. */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const C = ctx.window.CHAIRO, SND = C.sound, MO = C.moments, F = 1 / C.fps;
const r4 = (x) => Math.round(x * 10000) / 10000;
const SR = 48000;
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["ignore", "ignore", "inherit"] });

/* ---------- timeline ---------- */
const starts = [];
C.clips.reduce((t, c) => (starts.push(t), t + c.duration), 0);
const footEnd = r4(starts.at(-1) + C.clips.at(-1).duration);  // the picture is black from here
const sceneAt = (n) => starts[C.clips.findIndex((c) => c.scene === n)];
const mainLen = Math.max(...Object.values(C.scenes).map((s) => s.start + s.duration));
const total = r4(footEnd + mainLen);

const q = (o) => JSON.stringify(o).replace(/"/g, "&quot;");
const fx = (db) => (db ? ` data-fx-chain="${q({ version: 1, nodes: [{ type: "gain", id: "n1", label: db > 0 ? "Lift" : "Level", params: { gain: db } }] })}"` : "");
const auto = (points) => ` data-automation="${q({ version: 1, lanes: [{ target: "volume", points: points.map(([t, v]) => ({ t: r4(t), v })) }] })}"`;
let track = 0;
const audio = (id, s, start, dur, points, comment) =>
  `${comment ? `      <!-- ${comment} -->\n` : ""}      <audio id="${id}" src="${s.file}" data-start="${r4(start)}" data-duration="${r4(dur)}" data-media-start="${r4(s.mediaStart || 0)}"` +
  ` data-track-index="${track}"${fx(s.db)}${points ? auto(points) : ""}></audio>`;

const out = [];
C.clips.forEach((c, i) => {
  out.push(`      <div class="frame" id="frame-${c.id}" style="transform: scale(${c.scale}); transform-origin: ${c.origin};">` +
    `<video id="${c.id}" class="clip" src="${c.src}" muted playsinline data-start="${r4(starts[i])}" data-duration="${c.duration}" data-media-start="${c.trimStart}"${c.rate ? ` data-playback-rate="${c.rate}"` : ""} data-track-index="0"></video></div>`);
});

// ambience under clips 1–3, gone on the hard cut
track = 1;
out.push(audio("ambience", SND.ambience, 0, footEnd, [[0, 1], [footEnd - 2 * F, 1], [footEnd, 0]], "shop ambience, quietly under clips 1–3"));

// clipper: only while he cuts, sharp 2-frame cut-off when he stops
track = 2;
const cf = SND.clipper.fadeFrames * F;
MO.clipper.forEach(([on, off], i) => out.push(audio(`clipper-${i + 1}`, { ...SND.clipper, mediaStart: SND.clipper.mediaStart + i * 3 }, on, off - on,
  [[0, i === 0 ? 1 : 0], [i === 0 ? 0 : 0.03, 1], [off - on - cf, 1], [off - on, 0]], i === 0 ? "clipper — cut off with a 2-frame fade every time the barber stops" : "")));

// phone buzz: calls 1–2 stop sharply when he declines; call 3 is never declined and dies with the picture
track = 3;
const Z = { ...SND.buzz, file: "assets/audio/buzz-call.wav", mediaStart: 0 }, bf = Z.fadeFrames * F;
const callAt = [Z.call1At, sceneAt(2) + Z.call2After, sceneAt(3) - Z.call3LeadFrames * F];
[0, 1].forEach((i) => {
  const len = MO.decline[i] - callAt[i];
  out.push(audio(`buzz-${i + 1}`, Z, callAt[i], len, [[0, 1], [len - bf, 1], [len, 0]],
    i === 0 ? "phone buzz — call 1 in scene 1, call 2 a beat into scene 2; both stop on the decline press" : ""));
});
const c3 = footEnd - callAt[2];
out.push(audio("buzz-3", Z, callAt[2], c3, [[0, 1], [c3 - Z.fadeOut, 1], [c3, 0]], "call 3 leads the cut into scene 3 and keeps buzzing until the fade to black"));

// chair as he gets up; the street swells in briefly as he walks out (door opening)
track = 4;
const ch = SND.chair;
out.push(audio("chair", ch, MO.standUp - ch.onset, ch.length, [[0, 1], [ch.length - ch.fadeOut, 1], [ch.length, 0]], "client gets up — one quick creak"));
track = 5;
const db = SND.doorBell;
out.push(audio("door-bell", db, MO.doorBell, db.length, [[0, 1], [db.length - db.fadeOut, 1], [db.length, 0]], "he goes out the door: the shop bell, and the street swells in"));
track = 10;
const st = SND.street, stLen = st.fadeIn + st.hold + st.fadeOut;
out.push(audio("street", st, MO.doorBell, stLen, [[0, 0], [st.fadeIn, 1], [st.fadeIn + st.hold, 1], [stLen, 0]]));

// the hook into black: a riser cresting on the cut, a low impact on the black
track = 8;
const H = C.hook, ri = H.riser, im = H.impact;
out.push(audio("riser", { ...ri, mediaStart: ri.peak - ri.length }, footEnd - ri.length, ri.length, [[0, 0], [ri.fadeIn, 1], [ri.length - 0.03, 1], [ri.length, 0]],
  "hook into black — riser builds over the stare and crests on the cut"));
track = 9;
out.push(audio("impact", im, footEnd, im.length, [[0, 1], [im.length - im.fadeOut, 1], [im.length, 0]], "… and a low impact lands on the black"));

// main sequence: chairo-307's own sound, from the moment its black ends
track = 6;
const M = SND.main, from = M.from;
out.push(audio("main-sfx", { file: "assets/audio/main-sfx.wav", db: M.sfxDb }, footEnd + from, mainLen - from, null,
  "main sequence — sound copied from chairo-307 (key clicks, taps, ticks, haptics)"));
track = 7;
out.push(audio("main-music", { file: "assets/audio/main-music.wav", db: M.musicDb }, footEnd + from, mainLen - from, null,
  "main sequence — chairo-307's music (creeps in after the line, resolves on Zakazano, ends on the logo)"));

const html = path.join(ROOT, "index.html");
let src = readFileSync(html, "utf8");
src = src.replace(/(<!-- BEGIN:timeline[^>]*-->\n)[\s\S]*?(\s*<!-- END:timeline -->)/, `$1${out.join("\n")}\n$2`.replace("\n\n", "\n"));
src = src.replace(/(data-composition-id="ne-mogu-sad" data-start="0" data-duration=")[0-9.]+"/, `$1${total}"`);
writeFileSync(html, src);

/* ---------- phone buzz: chairo-307's motor, on/off like an incoming call ---------- */
{
  const P = r4(Z.on + Z.off), ON = Z.on;
  const motor = "(0.5*sin(2*PI*170*t)+0.25*sin(2*PI*340*t)+0.12*sin(2*PI*510*t))*(0.78+0.22*sin(2*PI*27*t))";
  const m = `mod(t,${P})`;
  ff(["-f", "lavfi", "-i", `aevalsrc='if(lt(${m},${ON}),0.7*${motor}*min(1,${m}/0.012)*min(1,(${ON}-${m})/0.04),0)':s=${SR}:d=12`, "-ac", "2", path.join(ROOT, "assets/audio/buzz-call.wav")]);
}

/* ---------- main sequence sound from chairo-307 ---------- */
// its footage cut puts the main sequence at M.sourceAt; we take it from `from` s in (after the black,
// so the tail of chairo-307's own opening never comes along)
for (const [name, file] of [["main-sfx", M.sfxSource], ["main-music", M.musicSource]]) {
  ff(["-ss", String(M.sourceAt + from), "-t", String(mainLen - from), "-i", path.resolve(ROOT, file), "-ar", String(SR), path.join(ROOT, `assets/audio/${name}.wav`)]);
}

console.log(`index.html: ${out.length} timed clips, ${total}s (footage → ${footEnd}, main sequence after)`);
