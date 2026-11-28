#!/usr/bin/env node
/* Builds a cut's sound-effects mix. Every cue time is derived from config.js
   (the same numbers the visuals use), so re-run after changing timings or volumes:

     node tools/build-sfx.mjs                → assets/audio/sfx-mix.wav          (full cut: lock screen + main)
     node tools/build-sfx.mjs --cut=footage  → assets/audio/sfx-mix-footage.wav  (your clip + main)

   Library sounds: assets/sfx/*.mp3 (incl. key-press for the typewriter) from the HyperFrames bundled set (Pixabay
   Content License) and assets/sfx/kenney/*.ogg from Kenney's Impact Sounds
   (CC0) — no attribution needed for either. The vibration buzz, haptic thump,
   wheel tick, room tone, crickets and scrape are synthesized here with ffmpeg. */
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SFX = path.join(ROOT, "assets/sfx");
const CUT = (process.argv.find((a) => a.startsWith("--cut=")) || "--cut=full").slice(6);
const OUT = path.join(ROOT, `assets/audio/sfx-mix${CUT === "full" ? "" : `-${CUT}`}.wav`);
const SR = 48000;

const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const C = ctx.window.CHAIRO, L = C.lock, B = C.booking, FT = C.footage, V = C.sound;

const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["ignore", "ignore", "inherit"] });

/* ---------- synthesized sounds ---------- */
function synth(name, dur, expr) {
  const file = path.join(SFX, `${name}.wav`);
  ff(["-f", "lavfi", "-i", `aevalsrc='${expr}':s=${SR}:d=${dur}`, "-ac", "1", file]);
  return file;
}
// phone motor: ~170 Hz with harmonics and a little rattle; soft attack/release
const motor = "(0.5*sin(2*PI*170*t)+0.25*sin(2*PI*340*t)+0.12*sin(2*PI*510*t))*(0.78+0.22*sin(2*PI*27*t))";
const buzzFile = (len) => synth(`buzz-${len.toFixed(2)}`, len, `0.7*${motor}*min(1,t/0.012)*min(1,(${len}-t)/0.04)`);
const haptic = synth("haptic", 0.12, "0.9*(sin(2*PI*82*t)*exp(-t*38)+0.35*sin(2*PI*164*t)*exp(-t*70))");
const tick = synth("tick", 0.035, "0.5*sin(2*PI*3200*t)*exp(-t*360)+0.4*sin(2*PI*1400*t)*exp(-t*240)");
function render(name, dur, graph) {
  const file = path.join(SFX, `${name}.wav`);
  ff(["-f", "lavfi", "-i", graph, "-t", String(dur), "-ac", "2", "-ar", String(SR), file]);
  return file;
}

/* ---------- timing helpers (mirror the GSAP drivers in index.html) ---------- */
const lerp = (a, b, p) => a + (b - a) * p;
const EASE = { "power1.in": (p) => p * p, "power3.out": (p) => 1 - (1 - p) ** 3, none: (p) => p };
const driver = (keys) => (t) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], EASE[keys[i][2] || "none"]((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  }
  return keys[keys.length - 1][1];
};
// a wheel ticks each time its selected row changes (position crosses k + 0.5)
function detents(pos, t0, t1) {
  const out = [];
  let prev = Math.round(pos(t0));
  for (let t = t0; t <= t1; t += 0.002) {
    const r = Math.round(pos(t));
    if (r !== prev) { out.push(t); prev = r; }
  }
  return out;
}

/* ---------- the cue sheet (absolute seconds in the cut) ---------- */
const cues = []; // { file, at, gain, from?, len?, fade?, fadeIn?, filter? }
const cue = (file, at, gain, extra) => cues.push(Object.assign({ file: path.isAbsolute(file) ? file : path.join(SFX, file), at, gain }, extra));
const riserPeak = 4.1; // riser.mp3 peaks ~4.1 s in

// the opening: either the lock-screen scene or your clip; M = where the main sequence starts
const M = CUT === "footage" ? FT.duration : L.duration;
if (CUT === "footage") {
  // clip moments are measured in source seconds; map them through the re-time (tools/prep-footage.mjs)
  const ft = (src) => {
    let out = 0;
    for (const [a, b, len] of FT.retime) {
      if (src <= b) return out + (Math.max(src, a) - a) * len / (b - a);
      out += len;
    }
    return out;
  };
  const crash = ft(FT.crash);
  // night room tone under the whole clip: two crickets outside + a faint 50 Hz hum and air; cut dead on the crash
  const room = render("room-night", crash,
    `anoisesrc=color=brown:amplitude=0.05:seed=7,lowpass=f=500[air];` +
    `aevalsrc='0.012*sin(2*PI*50*t)+0.006*sin(2*PI*100*t)+0.003*sin(2*PI*150*t)':s=${SR}[hum];` +
    `aevalsrc='0.05*sin(2*PI*4650*t)*pow(max(0,sin(2*PI*28*t)),2)*lt(mod(t,0.74),0.12)':s=${SR}[c1];` +
    `aevalsrc='0.035*sin(2*PI*4300*t)*pow(max(0,sin(2*PI*32*t)),2)*lt(mod(t+0.31,0.93),0.1)':s=${SR}[c2];` +
    `[c1]aecho=0.8:0.4:70:0.3,pan=stereo|c0=0.8*c0|c1=0.45*c0[c1s];[c2]aecho=0.8:0.4:90:0.25,pan=stereo|c0=0.4*c0|c1=0.85*c0[c2s];` +
    `[air][hum]amix=inputs=2:normalize=0,pan=stereo|c0=c0|c1=c0[bed];[bed][c1s][c2s]amix=inputs=3:normalize=0,afade=t=in:d=1.2,afade=t=out:st=${(crash - 0.06).toFixed(3)}:d=0.06`);
  cue(room, 0, V.room);
  // bedroom: one buzz per wake, muffled from across the room, done before the screen goes dark
  const far = "lowpass=f=650,aecho=0.8:0.5:35|80:0.35|0.2";
  FT.wakes.forEach(([on, off]) => cue(buzzFile(Math.min(0.45, ft(off) - ft(on) - 0.15)), ft(on), V.buzzFar, { filter: far }));
  // top-down: close buzz per card, then one continuous buzz while they flood, until the crash
  const flood = ft(FT.floodFrom);
  const close = FT.notifications.filter((t) => t < FT.floodFrom).map(ft);
  close.forEach((t, i) => cue(buzzFile(Math.min(0.36, (close[i + 1] ?? flood) - t - 0.04)), t, V.buzz));
  cue(buzzFile(crash - flood - 0.01), flood, V.buzz * 0.7, { fadeIn: 0.15 });
  const rFrom = ft(FT.riserFrom);
  cue("riser.mp3", rFrom, V.riser * 0.45, { from: riserPeak - (crash - rFrom), len: crash - rFrom, fadeIn: FT.riserFadeIn, fade: 0.05 });
  // the push: a knock, the phone scraping across the wood, a short fall, then the crash
  cue("kenney/impactGeneric_light_001.ogg", ft(FT.push), V.push);
  const sl = ft(FT.slide[1]) - ft(FT.slide[0]);
  const scrape = render("scrape", sl, `anoisesrc=color=pink:amplitude=0.5:seed=3,bandpass=f=1400:width_type=q:w=1.2,tremolo=f=37:d=0.7,afade=t=in:d=0.04,afade=t=out:st=${(sl - 0.08).toFixed(2)}:d=0.08`);
  cue(scrape, ft(FT.slide[0]), V.scrape);
  const thud = synth("thud", 0.5, "0.9*sin(2*PI*(55*t+40*(1-exp(-t*30))/30))*exp(-t*9)");
  const room2 = "aecho=0.8:0.55:45|95:0.3|0.2";
  const X0 = crash - 0.005;
  [["kenney/impactPlate_heavy_000.ogg", 0, 1], [thud, 0, 0.8], ["kenney/impactGlass_heavy_001.ogg", 0.01, 0.85], ["kenney/impactGlass_heavy_004.ogg", 0.05, 0.6],
   ["kenney/impactGlass_medium_000.ogg", 0.1, 0.45], ["kenney/impactGeneric_light_000.ogg", 0.24, 0.35], ["kenney/impactGeneric_light_002.ogg", 0.37, 0.2]]
    .forEach(([f, d, g]) => cue(f, X0 + d, V.crash * g, { filter: room2 }));
} else {
  // lock screen: a ding + a buzz per message; once they flood, one long buzz
  const nt = [];
  for (let i = 0, t = L.firstAt; i < L.count; i++) { nt.push(t); t += Math.max(L.minGap, L.firstGap * L.accel ** i); }
  const flood = nt.findIndex((t, i) => i + 1 < nt.length && nt[i + 1] - t < V.buzzFloodGap);
  nt.forEach((t, i) => {
    cue("notification.mp3", t - 0.05, V.notify * (i < 6 ? 1 : 0.75), { len: 0.9, fade: 0.5 });
    if (flood < 0 || i < flood) cue(buzzFile(Math.min(0.38, (nt[i + 1] ?? L.duration) - t - 0.02)), t, V.buzz);
  });
  if (flood >= 0) cue(buzzFile(L.duration - nt[flood] - 0.02), nt[flood], V.buzz);
  // the riser crests on the cut, then a lock click and silence
  cue("riser.mp3", V.riserFrom, V.riser, { from: riserPeak - (L.duration - V.riserFrom), len: L.duration - V.riserFrom, fadeIn: 0.6, fade: 0.03 });
  cue("click-soft.mp3", L.duration - 0.03, V.lockClick);
}

// main sequence (the same in every cut)
const S = C.scenes;

// 2 — "Postoji lakši način." types itself: a soft key click per letter (same timing as index.html),
// slightly varied so it doesn't sound like a machine gun; spaces are softer
{
  const T = C.text, chars = [...T.line];
  let t = M + S.text.start + T.typeAt;
  chars.forEach((ch, i) => {
    const vary = 0.75 + 0.25 * Math.abs(Math.sin(i * 12.9898));
    cue("key-press.mp3", t - 0.07, V.key * (ch === " " ? 0.5 : vary), { len: 0.2, fade: 0.08 });
    t += T.typeMs / 1000 + (ch === " " ? T.wordPause : 0);
  });
}

// 3 — booking
const b = (lt) => M + S.booking.start + lt;
const press = (lt) => { cue("click-soft.mp3", b(lt) - 0.02, V.tap); cue(haptic, b(lt), V.haptic); };

const sw = B.swipe, swEnd = sw.at + sw.duration, cdir = Math.sign(B.barberStart - B.barberPick);
cue("whoosh-short.mp3", b(sw.at) - 0.08, V.swipe);
const cpos = driver([[b(sw.at), B.barberStart], [b(swEnd), B.barberStart - cdir * 0.62, "power1.in"], [b(swEnd + sw.settle), B.barberPick, "power3.out"]]);
detents(cpos, b(sw.at), b(swEnd + sw.settle)).forEach((t) => { cue(tick, t, V.tick); cue(haptic, t, V.haptic * 0.4); });
press(B.tap1);

const sv = B.serviceScroll, svEnd = sv.at + sv.duration, sdir = Math.sign(B.servicePick - B.serviceStart);
const spos = driver([[b(sv.at), B.serviceStart], [b(svEnd), B.serviceStart + sdir * 2.1, "power1.in"], [b(svEnd + sv.settle), B.servicePick, "power3.out"]]);
detents(spos, b(sv.at), b(svEnd + sv.settle)).forEach((t) => cue(tick, t, V.tick));
press(B.tap2);

const df = B.dayFlick, dfEnd = df.at + df.duration;
const dpos = driver([[b(df.at), B.dayStart], [b(dfEnd), lerp(B.dayStart, B.dayPick, 0.7), "power1.in"], [b(dfEnd + df.settle), B.dayPick, "power3.out"]]);
detents(dpos, b(df.at), b(dfEnd + df.settle)).forEach((t) => cue(tick, t, V.tick));
const tf = B.timeFlick, tfEnd = tf.at + tf.duration;
const tpos = driver([[b(tf.at), 0], [b(tfEnd), 1.6, "power1.in"], [b(tfEnd + tf.settle), B.timePick, "power3.out"]]);
detents(tpos, b(tf.at), b(tfEnd + tf.settle)).forEach((t) => cue(tick, t, V.tick));
press(B.tap3);

// Zakazano: double success thump with the bump (the music resolves here)
const tb = b(B.tap3 + 0.25);
cue(haptic, tb + 0.36, V.haptic);
cue(haptic, tb + 0.47, V.haptic * 0.7);
cue("pop.mp3", b(B.caption.at) - 0.1, V.caption);
cue("pop.mp3", b(B.caption.at + 0.4) - 0.1, V.caption);
// 4 — end card: the logo's sound is part of the music (tools/build-music.mjs)

/* ---------- mix ---------- */
const total = M + C.total;
const args = [];
const chains = [];
cues.forEach((c, i) => {
  args.push("-i", c.file);
  const f = [];
  const from = c.from || 0;
  if (c.from || c.len) f.push(`atrim=start=${from}${c.len ? `:duration=${c.len}` : ""}`, "asetpts=PTS-STARTPTS");
  // every sound gets at least a few ms of fade in, and trimmed sounds a fade out, so nothing clicks in or out
  f.push(`afade=t=in:d=${c.fadeIn || 0.006}`);
  if (c.fade || c.len) {
    const len = c.len || 2, d = c.fade || 0.03;
    f.push(`afade=t=out:st=${Math.max(0, len - d)}:d=${d}`);
  }
  if (c.filter) f.push(c.filter);
  f.push(`aresample=${SR}`, "aformat=channel_layouts=stereo", `volume=${c.gain}`, `adelay=${Math.max(0, Math.round(c.at * 1000))}:all=1`);
  chains.push(`[${i}:a]${f.join(",")}[c${i}]`);
});
const mix = `${cues.map((_, i) => `[c${i}]`).join("")}amix=inputs=${cues.length}:normalize=0:duration=longest,` +
  `apad=whole_dur=${total},alimiter=limit=0.7:level=false[out]`;
mkdirSync(path.dirname(OUT), { recursive: true });
ff([...args, "-filter_complex", [...chains, mix].join(";"), "-map", "[out]", "-t", String(total), "-ar", String(SR), OUT]);
console.log(`${cues.length} cues → ${path.relative(ROOT, OUT)} (${total}s)`);
