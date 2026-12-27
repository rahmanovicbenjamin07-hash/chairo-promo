/* episodes/glave-sound.js: every sound of the film (SPEC.md "SOUND"). NO MUSIC. Hung only on the named moments of glave-cues.js; the few offsets are here in xcues: if a beat gets its own cue, change that one line. Every file = Freesound CC0 (source/sounds.md); haptic.wav is made in this repo.
   The idea: the ear follows his eyes. The shop is a dull murmur behind the pane and comes up while his eyes are on it (eye1, eye2, eye3); cut inside (in10, shop) = warm, clear, close.
   Buses (tools/audio.py): effects step back 11 dB under a voice; nd = not ducked; beds with flat / keep are never ducked (so they can't pump), they step back only while Haris talks to US (aside). */
(() => {
  /* the voices' own treatment (tools/audio.py `colour`): lengths and line times stay. A time inside a treatment (lift, cut) is in seconds of the finished film: divide by Z.speed */
  const VOICE = { l6: ["close"], l7: ["call+slap:-19", 3.5], l8: ["call+slap:-17", 3.5], l9: ["watch"], l12: ["call+slap:-14", 4] };   /* [treatment, dB on top of `db` in glave.js]; l12 = the loudest shout */
  for (const q of window.Z.vo) if (VOICE[q.id] && !q.snd) { q.snd = 1; q.fx = VOICE[q.id][0]; q.db = (q.db || 0) + (VOICE[q.id][1] || 0); q.dbT = (q.dbT || 0) + (VOICE[q.id][1] || 0); }
  const aside = (c, L) => [[0, c.pass1], [c.us3, c.lap2], [c.k17, L.e("l17") + 0.04], [L.s("cta") - 0.12, L.e("cta") + 0.06]];
  /* feet: a sound on every landing of the drawn feet. p(t) = steps made, the same formulas as in glave-picture.js (poseL1, L2, L4, harWalk; the running boy: em6 + 0.13 s; the boy in the dark: `walk` 2.2). If a walk changes there, change its line here */
  const lands = (p, a, b) => { const o = []; for (let t = a, n = Math.floor(p(a)); t < b; t += 0.002) { const m = Math.floor(p(t)); if (m > n) { o.push(t); n = m; } } return o; }, cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { const x = cl(v); return x * x * (3 - 2 * x); };
  /* a laugh lasts as long as its recording, but stops with the scene (seconds of the finished film) */
  const lgh = (k, len) => (c) => Math.min(len, (c.seen + 0.02 - c[k]) / (window.Z.speed || 1)), sp = () => window.Z.speed || 1;
  /* under "Dvanaesti put." the laughs step back 10 dB more than the ducking does, then come up a little */
  const lgEnv = (k) => (c) => { const a = Math.max(0.02, (c.stroke - 0.26 - c[k]) / sp()), b = (c.seen - 0.2 - c[k]) / sp(); return [[0, 0], [a, 0], [a + 0.1, -11], [b, -11], [b + 0.1, -5]]; };
  Object.assign(window.Z, {
    xcues: (c, L) => { const s = L.s, e = L.e;
      /* lap 1 */
      /* the man who walks past behind him: 2.45 steps a second, from eye0 - 0.1 slower to 1.8 (the same formula as in glave-picture.js) */
      { const P = lands((t) => { const u = Math.max(0, t - c.eye0 + 0.1), d = 0.35, v = 2.45, w = 1.8; return 0.3 + v * (t - u) + (u < d ? v * u + (w - v) / d * u * u / 2 : v * d + (w - v) * d / 2 + w * (u - d)); }, 0, c.passOut - 0.2); c.pasR = P.slice(0, 2); c.pasL = P.slice(2); }
      c.thumb = [0.02, c.jab]; c.st0 = lands((t) => 0.5 + 2 * sm((t - c.go1) / 0.86), c.go1, c.go1 + 0.9); c.tapA = [0, 1, 2, 3].map((i) => c.tap1 + i * (c.tap4 - c.tap1) / 3); c.pock = c.pass1 + 0.02;
      c.st1 = lands((t) => { const u = Math.max(0, t - c.jok - 0.1), d = 0.35, v = 1.47, w = 2.9; return 0.35 + v * (t - c.pass1) + (u < d ? (w - v) / d * u * u / 2 : (w - v) * (u - d / 2)); }, c.pass1, c.us3 - 0.03); c.meS = [c.me, c.me + 0.2]; c.chkS = c.chk; c.lean3 = c.skon + 0.06;
      /* lap 2: his steps stop on PET, the phone sinks */
      c.st2 = lands((t) => { const x = cl((t - c.lap2) / (c.pet + 0.1 - c.lap2)); return 0.2 + 2.3 * (x + (1 - (1 - x) * (1 - x) - x) * 0.35); }, c.lap2, c.pet); c.sink = c.pet + 0.14;
      /* lap 3: hood, sneaking, both arms, the bench turns behind the pane */
      c.hood = c.lap3 + 0.03; c.st3 = [c.sn1, c.sn2]; c.arms = c.oda; c.bench3 = c.turn3;
      /* rain */
      c.post = c.rain + 0.04; c.runS = [1, 2, 3, 4].map((i) => c.em6 + 0.12 * i); c.palm = [c.nose, c.nose + 0.05]; c.squN = [c.nose + 0.13, c.nose + 0.3]; c.off7 = c.turn7 - 0.02;
      /* dark */
      c.dog = c.dark + 0.1; c.drip = [c.lit - 0.3, c.ph - 0.12, c.ok + 0.66]; c.peekS = c.peek + 0.04; c.jing = c.lit - 0.05; c.covS = c.cover + 0.02;
      /* inside */
      c.creak = c.in10 + 0.08; c.buzS = c.buzz; c.lgA = c.laugh; c.lgB = c.laugh + 0.06; c.lgC = c.laugh + 0.16; c.lgD = c.laugh + 0.3; c.lgE = c.laugh + 0.52; c.slapS = [c.slap, c.slap + 0.3, c.slap + 0.62, c.slap + 0.92]; c.creak2 = c.laugh + 0.2; c.squ12 = c.stroke;
      /* caught: he jumps on the shout, falls, his back hits the car, he lands in the wet */
      c.up12 = c.seen + 0.03; c.jump = [s("l12") + 0.02, c.me12 + 0.02]; c.fall = c.drop - 0.02; c.hit = c.rock; c.panel = c.rock + 0.27; c.wetS = c.sit12; c.sighS = c.sigh; c.st13 = [c.boy + 0.114, c.boy + 0.341];
      c.neck = c.look14; c.pho = c.look14 + 0.2; c.lift = c.ph; c.tapS = c.tap; c.hapS = c.ok + 0.02; c.pingS = c.ok + 0.06;
      /* 17:30 inside */
      c.doorS = c.shop - 0.02; c.bellS = c.shop + 0.02; c.st15 = [...lands((t) => { const u = cl((t - c.shop + 0.12) / (c.sit + 0.02 - c.shop)), k = u < 0.8 ? u * 1.11 : 0.888 + 0.112 * (1 - (1 - (u - 0.8) / 0.2) ** 2); return 422 * (k - 1) / 236.5 + 0.5; }, c.shop, c.sit), c.sit - 0.2]; c.bench15 = c.shop + 0.62; c.capeS = c.chair + 0.02; c.sitS = c.sit; c.sitL = c.sit + 0.08; c.capeW = c.cape + 0.02; c.capeF = c.capeOn - 0.02; c.nodS = c.nod + 0.06; c.nodT = c.nod + 0.34; c.offS = c.cut1 + 0.1; },
    /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }] */
    sfx: [
      ["pasR", "dl/244310.mp3", [13.63, 24.17], 0.34, -11, { ph: 1, fo: 0.18, hp: 120, lp: 5200, vary: 1, pan: 0.4 }], ["pasL", "dl/244310.mp3", [11.48, 19.84, 13.63, 24.17], 0.34, -11, { ph: 1, fo: 0.18, hp: 120, lp: 5200, vary: 1, pan: -0.35 }],
      /* lap 1: his thumb, his finger, hands into the pockets, shoes on the pavement; to us again: he leans in */
      ["thumb", "dl/495390.mp3", [5.16, 6.22], 0.4, -15, { fi: 0.02, fo: 0.18, hp: 110, pan: 0.1 }], ["st0", "dl/244310.mp3", [16.42, 21.36], 0.34, -7, { ph: 1, fo: 0.18, hp: 130, vary: 1 }], ["tapA", "dl/495390.mp3", [1.42, 3.98, 5.16, 2.8], 0.34, -11, { ph: 1, fi: 0.02, fo: 0.18, hp: 160, pan: 0.15, vary: 1 }], ["pock", "dl/394026.mp3", 3.18, 0.4, -14, { fi: 0.03, fo: 0.2, hp: 150 }],
      ["st1", "dl/244310.mp3", [11.48, 13.63, 19.84, 24.17, 21.36], 0.36, -5, { ph: 1, fo: 0.18, hp: 110, vary: 1 }], ["meS", "dl/844390.mp3", 2.55, 0.2, -12, { ph: 1, fo: 0.12, hp: 110, vary: 1 }], ["chkS", "dl/658410.mp3", 8.36, 0.34, -15, { fi: 0.03, fo: 0.16, hp: 160 }], ["lean3", "dl/394026.mp3", 4.2, 0.4, -15, { fi: 0.03, fo: 0.2, hp: 150 }],
      /* lap 2 */
      ["st2", "dl/459964.mp3", [15.0, 8.7, 15.96], 0.34, -5, { ph: 1, fo: 0.12, pan: 0.1, lp: 2400 }], ["sink", "dl/495390.mp3", 3.98, 0.42, -9, { fi: 0.02, fo: 0.2, hp: 110, lp: 3000 }],
      /* lap 3 */
      ["hood", "dl/658410.mp3", 1.18, 0.46, -9, { fi: 0.02, fo: 0.18, hp: 160 }], ["st3", "dl/244310.mp3", [16.42, 21.36], 0.32, -10, { ph: 1, fo: 0.16, hp: 200 }], ["arms", "dl/658410.mp3", 3.28, 0.5, -8, { fi: 0.02, fo: 0.25, hp: 160 }], ["bench3", "dl/454378.mp3", 1.55, 0.7, -13, { ph: 1, fo: 0.3, lp: 900, pan: 0.2 }],
      /* rain: he squeezes behind the post; the boy runs over the wet pavement; palms and nose on the pane; off again */
      ["post", "dl/658410.mp3", 5.66, 0.36, -13, { fi: 0.02, fo: 0.16, hp: 160 }], ["runS", "dl/354131.mp3", [9.08, 9.46, 9.82], 0.24, -11, { ph: 1, fo: 0.12, hp: 130, q: 1.15, step: -2, pan: 0.4 }],
      ["palm", "dl/483499.mp3", [0.24, 1.19], 0.28, -10, { ph: 1, fo: 0.12, q: 0.92, nd: 1 }], ["squN", "dl/540146.mp3", [3.71, 4.72], 0.15, -13, { ph: 1, fi: 0.01, fo: 0.05, hp: 380, q: 1.12 }], ["off7", "dl/540146.mp3", 4.42, 0.1, -17, { ph: 1, fi: 0.01, fo: 0.04, hp: 380, q: 1.25 }],
      /* dark: one far dog has heard the shouting; he comes up behind the car; the watch */
      ["dog", "dl/573146.mp3", 0.06, 0.42, -21, { fo: 0.12, lp: 1900, room: 0.35, pan: -0.55, nd: 1 }], ["drip", "dl/257349.mp3", [2.57, 3.53, 6.53], 0.2, -17, { ph: 1, fo: 0.15, hp: 400, lp: 5000, pan: -0.45, room: 0.12 }], ["peekS", "dl/658410.mp3", 8.26, 0.4, -20, { fi: 0.05, fo: 0.2, hp: 160 }],
      ["jing", "dl/619838.mp3", 0, 1.1, -7, { q: 1.22, fo: 0.4, hp: 480, lp: 6000, nd: 1, env: [[0, 0], [0.18, 0], [0.26, -16], [0.8, -24]] }], ["buzS", "dl/369841.mp3", 0.37, 0.34, -13, { fi: 0.01, fo: 0.06, hp: 90, nd: 1 }], ["covS", "dl/844390.mp3", 2.55, 0.24, -12, { ph: 1, fo: 0.14, hp: 160, nd: 1 }],
      /* inside: the bench creaks as seven backs straighten up; the whole shop laughs (five men, one after another; they go on behind Dino and step back under his line); two slap their knees; the finger on the wet pane */
      ["creak", "dl/454378.mp3", 1.55, 0.8, -9, { ph: 1, fo: 0.3, pan: -0.15 }], ["creak2", "dl/250239.mp3", 1.38, 0.4, -13, { ph: 1, fo: 0.2, hp: 90, pan: 0.25 }],
      ["lgA", "dl/859265.mp3", 7.88, lgh("lgA", 2.7), -8, { env: lgEnv("lgA"), fo: 0.3, pan: -0.4, room: 0.12 }], ["lgB", "dl/44884.mp3", 73.91, lgh("lgB", 2.15), -8, { env: lgEnv("lgB"), fo: 0.3, pan: 0.4, room: 0.12 }], ["lgC", "dl/413666.mp3", 48.69, lgh("lgC", 3.4), -8, { env: lgEnv("lgC"), fo: 0.4, pan: 0.1, room: 0.08 }], ["lgD", "dl/450528.mp3", 24.3, lgh("lgD", 2.2), -10, { env: lgEnv("lgD"), fo: 0.4, pan: -0.15, room: 0.12 }], ["lgE", "dl/263775.mp3", 24.29, lgh("lgE", 1.8), -13, { env: lgEnv("lgE"), fo: 0.3, pan: 0.5, room: 0.12 }],
      ["slapS", "dl/263454.mp3", 10.7, 0.3, -13, { ph: 1, fo: 0.15, pan: 0, vary: 1 }],
      ["squ12", "dl/540146.mp3", 4.42, 0.13, -17, { ph: 1, fi: 0.01, fo: 0.05, hp: 380, q: 0.72, nd: 1, pan: -0.3 }],
      /* caught */
      ["up12", "dl/658410.mp3", 6.42, 0.3, -13, { fi: 0.02, fo: 0.14, hp: 160 }], ["jump", "dl/518474.mp3", 1.18, 0.3, -12, { ph: 1, fo: 0.14, hp: 160, vary: 1 }], ["fall", "dl/658410.mp3", 3.28, 0.4, -9, { fi: 0.02, fo: 0.18, hp: 160 }],
      ["hit", "dl/396686.mp3", 6.42, 0.8, -6, { ph: 1, fo: 0.4, hp: 45, slap: -17, nd: 1 }], ["wetS", "dl/614919.mp3", 7.36, 0.4, -11, { ph: 1, fo: 0.2, hp: 70, nd: 1 }], ["sighS", "dl/215380.mp3", 0.07, 0.62, -14, { fi: 0.05, fo: 0.4, hp: 170 }], ["panel", "dl/396686.mp3", 29.93, 0.3, -17, { ph: 1, fo: 0.15, hp: 200, pan: 0.15 }],
      ["st13", "dl/354131.mp3", [11.26, 11.62, 11.97], 0.32, -11, { ph: 1, fo: 0.14, hp: 130, pan: 0.35 }],
      /* 17:05: his jacket, the phone; thumb, haptic, ping */
      ["neck", "dl/658410.mp3", 8.36, 0.4, -16, { fi: 0.04, fo: 0.2, hp: 160 }], ["pho", "dl/476804.mp3", 10.02, 0.5, -14, { ph: 1, fo: 0.2, hp: 120 }], ["lift", "dl/658410.mp3", 6.42, 0.36, -13, { fi: 0.02, fo: 0.18, hp: 160 }],
      ["tapS", "dl/718692.mp3", 0.38, 0.3, -11, { ph: 1, nd: 1, pan: 0.15 }], ["hapS", "haptic.wav", 0, 0.2, -13, { ph: 1, nd: 1, pan: 0.15 }], ["pingS", "dl/815289.mp3", 0.08, 0.9, -12, { fo: 0.4, nd: 1, pan: 0.15 }],
      /* 17:30: door and bell, past the bench, Kenan snaps the cape open, down into the chair, the cape falls over him; two nods; his clipper goes off after the last stroke */
      ["doorS", "dl/658816.mp3", 0.13, 1.0, -8, { ph: 1, fo: 0.4, pan: -0.35 }], ["bellS", "dl/325191.mp3", 7.24, 1.3, -8, { ph: 1, fo: 0.6, pan: -0.32 }], ["st15", "dl/565716.mp3", [0.16, 0.78, 2.0], 0.4, -7, { ph: 1, fo: 0.2, pan: -0.15, vary: 1 }], ["bench15", "dl/250239.mp3", 1.38, 0.4, -12, { ph: 1, fo: 0.2, hp: 90, pan: -0.3 }],
      ["sitS", "dl/573719.mp3", 1.4, 1.1, -5, { ph: 1, fo: 0.4, pan: 0.1 }], ["sitL", "dl/501015.mp3", 0.56, 0.5, -13, { ph: 1, fo: 0.2, pan: 0.1 }], ["capeS", "dl/637534.mp3", 1.15, 0.8, -5, { ph: 1, fo: 0.4, pan: 0.15 }], ["capeW", "dl/804959.mp3", 0.28, 0.5, -15, { ph: 1, fo: 0.25, pan: 0.1 }], ["capeF", "dl/263454.mp3", 10.7, 0.3, -10, { ph: 1, fo: 0.15, pan: 0.05 }],
      ["nodS", "dl/454378.mp3", 0.95, 0.5, -11, { ph: 1, fo: 0.25, pan: -0.25 }], ["nodT", "dl/495390.mp3", 6.22, 0.35, -17, { fi: 0.02, fo: 0.15, hp: 110, pan: -0.25 }], ["offS", "dl/452367.mp3", 8.17, 0.25, -14, { ph: 1, fi: 0.01, fo: 0.12, pan: 0, nd: 1 }],
    ],
    duck: 11, bedGain: -3.4, mute: null,
    clipsrc: { near: ["dl/655747.mp3", 1.6, 3.4, 1] }, clip: () => [], rides: () => [],
    /* [file, from s, [[t, dB rms], …], opt] */
    beds: (c, L) => { const H = 0.02, S = { asideDb: -4, asideLp: 3800, aside: aside(c, L), flat: 1 }, IN = { asideDb: -7, asideLp: 1700, aside: aside(c, L), keep: 1, dip: 7 }, clp = { dur: 3.4, xf: 0.1, flat: 1, lo: 90, fi: 0.04, fo: 0.02 };
      /* ride: a bed of one scene, b dB, that makes room for the lines named: [[line, dB down], …], 0.12 s ramps */
      const ride = (a, z, b, ls = []) => { const o = [[a, b]]; for (const [i, k] of ls) { const p = Math.max(a + 0.01, L.s(i) - 0.16), q = Math.min(z - 0.01, L.e(i) + 0.02); o.push([p, b], [p + 0.12, b - k], [q, b - k], [Math.min(z, q + 0.12), b]); } o.push([z, b]); return o; };
      /* the murmur behind the pane: up while his eyes are there */
      const pane = (lo, hi) => [[0, lo], [c.glv, lo], [c.glv + 0.15, hi - 2], [c.pass1, hi - 2], [c.eye1, lo + 1], [c.eye1 + 0.14, hi], [c.jok - 0.04, hi], [c.jok + 0.08, lo], [c.lap2 - H, lo], [c.lap2, lo - 4], [c.lap3 - H, lo - 4], [c.lap3, lo], [c.eye3, lo], [c.eye3 + 0.14, hi + 1], [c.rain - H, hi + 1], [c.rain + H, lo - 2], [c.glass, lo - 2]];
      return [
        /* the city under all of it, one long piece, never cut */
        ["dl/727878.mp3", 4, [[0, -36], [c.rain, -36], [c.rain + H, -40], [c.glass, -44], [c.turn7, -49], [L.e("l8"), -49], [c.dark, -40], [c.in10 - H, -40], [c.in10 + H, -58], [c.seen - H, -58], [c.seen + H, -40], [c.shop - H, -40], [c.shop + H, -52], [c.filmEnd, -52]], { lo: 70, hi: 3500, ...S }],
        /* 11:00 sun: birds, children far away · 11:40: seen from the bench: the shop around us, people on the pavement behind the pane · 13:00: wind, a tram · 14:30: rain on the street, on his jacket */
        ["dl/753546.mp3", 52, [[0, -30], [c.lap2, -30]], { lo: 110, hi: 9000, ...S }],
        ["dl/109319.mp3", 20, ride(c.lap2, c.lap3, -30, [["l4", 7]]), { lo: 110, hi: 1800, flat: 1, dip: 6 }], ["dl/764581.mp3", 84, ride(c.lap2, c.lap3, -33, [["l4", 6]]), { lo: 80, hi: 4500, flat: 1, dip: 7 }],
        ["dl/830009.mp3", 3, ride(c.lap3, c.rain, -28.5, [["l5", 7]]), { lo: 80, hi: 6000, flat: 1, dip: 6 }], ["dl/861335.mp3", 4.6, [[c.lap3, -34], [c.lap3 + 0.4, -36], [L.e("l5"), -36], [c.rain, -32]], { lo: 80, hi: 2600, flat: 1, pan: -0.35 }],
        ["dl/380651.mp3", 10, ride(c.rain, c.glass, -27.5, [["l6", 6]]), { lo: 120, hi: 10000, flat: 1, soft: 4, dip: 6 }], ["dl/330292.mp3", 4, ride(c.rain, c.glass, -30.5, [["l6", 6]]), { lo: 250, hi: 9000, flat: 1, soft: 5, dip: 6 }],
        /* the shop behind the pane, its clipper a hum in it */
        ["dl/764581.mp3", 20, pane(-38, -31), { lo: 90, hi: 650, flat: 1, pan: 0.1 }], ["dl/655747.mp3", 1.6, pane(-42, -35), { ...clp, hi: 330, pan: 0.2 }],
        /* at the pane from inside: rain on the glass, the shop at our back */
        ["dl/440493.mp3", 6, ride(c.glass, c.dark, -34, [["l7", 15], ["l8", 9]]), { lo: 150, hi: 7000, flat: 1, soft: 5, dip: 6 }], ["dl/380651.mp3", 14, [[c.glass, -38], [c.turn7 - 0.1, -38], [c.turn7 + 0.05, -39], [L.e("l8"), -38], [L.e("l8") + 0.12, -31], [c.dark, -31]], { lo: 120, hi: 5000, flat: 1, soft: 4, dip: 6 }], ["dl/764581.mp3", 30, [[c.glass, -34], [c.turn7 - 0.1, -34], [c.turn7 + 0.05, -39], [c.dark, -39]], { lo: 80, hi: 3000, flat: 1, dip: 7 }],
        /* dark: a wet street, drops, one car far off that is gone before the watch */
        ["dl/452438.mp3", 20, [[c.dark, -32], [c.peek + 0.2, -34], [c.lit - 0.1, -36], [c.in10, -34]], { lo: 100, hi: 7000, flat: 1 }], ["dl/138251.mp3", 5.4, [[c.dark, -34], [c.peek, -36], [c.lit - 0.1, -50]], { lo: 200, hi: 6000, flat: 1, pan: 0.4 }],
        ["dl/452438.mp3", 40, ride(c.seen, c.shop, -32, [["l13", 11], ["l13b", 7], ["l14b", 6]]), { lo: 100, hi: 7000, flat: 1, dip: 6 }], ["dl/138251.mp3", 2.6, [[c.ask - 0.4, -46], [c.ph, -36], [L.e("l14"), -37], [c.shop, -48]], { lo: 200, hi: 6000, flat: 1, pan: 0.4 }],
        ["dl/764581.mp3", 40, [[c.dark, -42], [c.in10, -42]], { lo: 90, hi: 600, flat: 1 }], ["dl/764581.mp3", 44, [[c.seen, -42], [c.shop, -42]], { lo: 90, hi: 600, flat: 1 }],
        /* inside: warm and close */
        ["dl/764581.mp3", 72.3, ride(c.in10, c.seen, -29, [["l11", 4]]), { lo: 70, ...IN }], ["dl/244915.mp3", 22, [[c.in10, -36], [c.seen, -36]], { lo: 120, hi: 6000, pan: -0.3, ...IN }],
        ["dl/662311.mp3", 1.2, [[c.in10, -27], [c.k10, -28], [c.k10 + 0.1, -38], [c.laugh, -38], [c.laugh + 0.12, -43], [c.seen, -43]], { ...clp, dur: 2.6, hi: 9000, q: 0.88, pan: 0.35 }],
        ["dl/662311.mp3", 1.2, [[c.trim, -44], [c.cut0 - 0.02, -28], [c.cut0 + 0.06, -17], [c.cut1 - 0.06, -17], [c.cut1 + 0.04, -28], [c.cut1 + 0.14, -50]], { ...clp, dur: 2.6, hi: 9000, pan: 0.1 }],   /* the trimmer goes over his head */
        ["dl/764581.mp3", 110, ride(c.shop, c.filmEnd, -30, [["l15", 3], ["l16", 4]]), { lo: 70, ...IN }], ["dl/244915.mp3", 30, [[c.shop, -37], [c.filmEnd, -38]], { lo: 120, hi: 6000, pan: -0.3, ...IN }],
      ]; },
    rooms: (c) => [["dl/860933.mp3", c.in10, c.seen, -46], ["dl/860933.mp3", c.shop, c.filmEnd - 0.05, -46]],
  });
})();
