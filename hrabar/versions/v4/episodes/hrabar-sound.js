/* episodes/hrabar-sound.js: every sound of the film except the voices. Loaded only by tools/build.mjs (the page doesn't need it), after episodes/hrabar.js. NO MUSIC.
   Times only from the cues of hrabar.js; xcues = the few extra moments that only the sound needs. Where each file comes from: source/sounds.md.
   sfx: [cue, file, from s, length s, loudness LUFS, options]. ph 1 = the hit itself lands on the cue · fi / fo fade · hp / lp filters · pan · room · nd = not lowered under a voice ·
   loudness = its loudest 0.2 s (a spoken line is about -14; the mix adds about 1 dB) ·
   q speed · bend [[s, speed] …] = the speed changes on the way (down: something gets bigger and heavier, up: smaller) · env [[s, dB] …] · fx "phone" · drv = driven a little */
/* l3 is whispered up to Kenan behind the hand (the colour na-nulu's l9b has: breath in the voice, less chest), a bit softer. The same take, pitch and speed: hrabar.js stays as it is */
Object.assign(window.Z.vo.find((q) => q.id === "l3"), { fx: "low", db: -1.5 });
/* r1 is said over the ringing phone: 1 dB up. k7 is called after the giant from the back of the shop: the same take with a little of the room around it (0.16 already turns "sedmicu" into "samicu" for Whisper) */
Object.assign(window.Z.vo.find((q) => q.id === "r1"), { db: 1 });
Object.assign(window.Z.vo.find((q) => q.id === "k7"), { room: 0.1, db: -0.4 });
Object.assign(window.Z, {
  xcues: (c, { s, e }) => {
    c.endB = c.hang - 0.02;                                       /* the falling "call ended" tone */
    c.gA = c.g1 - 0.03; c.gB = c.g1b - 0.03; c.gC = c.g2 - 0.03; c.gD = c.g2b - 0.03; c.feetB = c.feet1 + 0.1;      /* the four growths, small to huge */
    c.tkQ = [c.quiet + 0.07, c.quiet + 0.5]; c.brth = c.quiet + 0.17;                         /* the hole before "Može, šefe.": two ticks, one breath on the line */
    c.riseC = c.king + 0.02; c.step = [c.st1, c.st2, c.st3]; c.bellQ = c.duck + 0.12; c.outF = c.out + 0.12; c.nose = c.out + 0.2; c.bird1 = c.out + 0.4; c.bird2 = c.page + 0.55; c.bird3 = c.ok + 0.52;
    /* THE RHYTHM OF THE RING (the picture shakes the phone to it): rings from ring to ring + 1.0, quiet, rings again from ring2 until his finger is on the glass (dec). ph = straight cut to the phone: the same ring, only near */
    c.ringF = c.ring; c.ringN = c.ph; c.ring2 = c.ring + 1.33; const under = (g) => [[0, 0], [s("r1") - c.ring2 - 0.12, 0], [s("r1") - c.ring2 - 0.02, g], [e("r1") - c.ring2 - 0.1, g], [e("r1") - c.ring2, 0], [2, 0]]; c.underR = under(-20); c.underB = under(-12);
    c.no1 = c.dec + 0.06; c.no2 = c.dec + 0.18; c.slide = c.page - 0.3; c.yes1 = c.tap + 0.06; c.yes2 = c.tap + 0.18;      /* THE RHYME: the same finger, the same marimba bar; both start on an A, yes an octave higher; no = a fourth down (440, 330 Hz), yes = a fourth up (880, 1175 Hz) */
    c.settle = e("l14") + 0.02;
  },
  sfx: [
    /* his palm on the phone, and off again. No click: it is one call, he never answers anything */
    ["cover", "dl/802602.mp3", 7.1, 0.4, -23, { ph: 1, fo: 0.2 }], ["ans", "dl/802602.mp3", 8.08, 0.4, -24, { ph: 1, fo: 0.2 }],
    ["clk1", "dl/655747.mp3", 0.03, 0.6, -17, { ph: 1, fo: 0.3, pan: -0.15 }],
    /* THE RULE, four times the same small sentence: clipper (or comb) → he GROWS. The growing is always the same leather creak from the same place in the recording (559003 from 0.46) with the wood of the chair under it,
       every time slower, so lower and bigger, longer, about 3 dB louder and wider (pan). What joins in: B cloth and two shoes on the footrest, C the deep wood, D everything and two big shoes on the floor. */
    /* A: a small creak in the seat */
    ["fall1", "dl/844390.mp3", 0.2, 0.5, -19, { ph: 1, fo: 0.2, pan: 0.2 }],
    ["gA", "dl/559003.mp3", 0.46, 0.5, -18, { fi: 0.03, fo: 0.14, hp: 140, bend: [[0, 1.5], [0.5, 1.15]] }], ["gA", "dl/547570.mp3", 5.62, 0.5, -18.5, { fi: 0.02, fo: 0.14, hp: 140, bend: [[0, 1.35], [0.5, 1.0]] }],
    /* B: he fits the chair */
    ["fall1b", "dl/844390.mp3", 0.2, 0.5, -18, { ph: 1, fo: 0.2, pan: 0.1, q: 0.95 }],
    ["gB", "dl/559003.mp3", 0.46, 0.82, -15, { fi: 0.03, fo: 0.25, hp: 100, bend: [[0, 1.12], [0.82, 0.74]], pan: -0.15 }], ["gB", "dl/547570.mp3", 10.36, 0.8, -15, { fi: 0.03, fo: 0.22, hp: 90, bend: [[0, 0.95], [0.8, 0.62]], pan: 0.15 }], ["gB", "dl/429080.mp3", 34.94, 0.7, -21, { fi: 0.05, fo: 0.3, hp: 140, bend: [[0, 1.15], [0.7, 0.8]] }],
    ["feet1", "dl/778437.mp3", 0, 0.5, -15, { ph: 1, fo: 0.25 }], ["feetB", "dl/778437.mp3", 0, 0.5, -18, { ph: 1, fo: 0.25, q: 0.9 }],
    /* C: the chair gets tight, the deep wood joins in */
    ["fall2", "dl/844390.mp3", 0.2, 0.5, -17, { ph: 1, fo: 0.2, pan: 0.2, q: 0.9 }],
    ["gC", "dl/559003.mp3", 0.46, 0.54, -12, { fi: 0.03, fo: 0.15, hp: 80, bend: [[0, 0.84], [0.54, 0.6]], drv: 1.5, pan: -0.3 }], ["gC", "dl/547570.mp3", 10.88, 0.54, -12.5, { fi: 0.03, fo: 0.15, hp: 80, bend: [[0, 0.72], [0.54, 0.5]], pan: 0.3 }], ["gC", "dl/452106.mp3", 6.0, 0.54, -14.5, { fi: 0.03, fo: 0.15, hp: 70, bend: [[0, 1.1], [0.54, 0.8]], drv: 2.5 }],
    /* D: the comb, the quiff stands, he is a giant: the whole chair groans, two big shoes hit the floor */
    ["comb", "dl/533811.mp3", 1.2, 0.3, -15, { fi: 0.02, fo: 0.08, q: 0.8 }], ["quiff", "dl/495390.mp3", 1.42, 0.4, -19, { fi: 0.02, fo: 0.18, hp: 110 }],
    ["gD", "dl/559003.mp3", 0.46, 1.0, -10, { fi: 0.03, fo: 0.3, hp: 60, bend: [[0, 0.62], [1.0, 0.36]], drv: 2.5, env: [[0, 0], [0.56, 0], [0.64, -4], [1.0, -6]], pan: -0.5 }], ["gD", "dl/547570.mp3", 5.62, 1.0, -10.5, { fi: 0.03, fo: 0.3, hp: 60, bend: [[0, 0.54], [1.0, 0.34]], drv: 2.5, env: [[0, 0], [0.56, 0], [0.64, -4], [1.0, -6]], pan: 0.5 }], ["gD", "dl/452106.mp3", 5.95, 1.0, -11.5, { fi: 0.04, fo: 0.3, hp: 60, bend: [[0, 0.84], [1.0, 0.46]], env: [[0, 0], [0.56, 0], [0.64, -5], [1.0, -7]], drv: 3.5 }], ["gD", "dl/429080.mp3", 31.45, 0.95, -17, { fi: 0.05, fo: 0.35, hp: 110, bend: [[0, 0.9], [0.95, 0.5]], pan: 0.2 }],
    ["sho1", "dl/798870.mp3", 4.22, 0.5, -11, { ph: 1, fo: 0.3, q: 0.78, drv: 4, hp: 90, room: 0.1, pan: -0.12 }], ["sho1", "dl/816018.mp3", 1.98, 0.4, -11.5, { ph: 1, fo: 0.25, q: 0.85, hp: 120, drv: 2, pan: -0.12 }],
    ["sho2", "dl/798870.mp3", 5.06, 0.55, -9.5, { ph: 1, fo: 0.3, q: 0.74, drv: 4, hp: 90, room: 0.1, pan: 0.12 }], ["sho2", "dl/816018.mp3", 3.28, 0.4, -10, { ph: 1, fo: 0.25, q: 0.8, hp: 120, drv: 2, pan: 0.12 }],
    /* the giant: his hand on his chest */
    ["hart", "dl/734550.mp3", 6.17, 0.3, -13, { ph: 1, fo: 0.15, q: 0.75 }],
    /* the hole: only the shop, two ticks, one breath on the line */
    ["tkQ", "dl/657255.mp3", [0.67, 0.3], 0.34, -20, { ph: 1, fo: 0.14, pan: -0.3, room: 0.12 }], ["brth", "dl/345464.mp3", 2.72, 0.4, -19, { fi: 0.05, fo: 0.12, fx: "phone" }],
    ["endB", "dl/704896.mp3", 0, 0.4, -18, { fo: 0.02, fx: "phone" }],
    /* like a king, and Kenan's "To te drži sedmicu." over it: under his words the steps are only weight (no click of the heel), the door and its bell stand back and ring out after him */
    ["riseC", "dl/559003.mp3", 4.44, 0.6, -17, { fi: 0.03, fo: 0.25, hp: 80, q: 0.62 }], ["kcape", "dl/637534.mp3", 1.15, 0.95, -14, { ph: 1, fo: 0.4, env: [[0, 0], [0.3, 0], [0.48, -9], [0.95, -14]] }],
    ["step", "dl/798870.mp3", [4.22, 5.06, 4.22], 0.55, -10.5, { ph: 1, fo: 0.3, q: 0.78, drv: 1.8, lp: 420, pan: -0.15 }], ["st2", "dl/454378.mp3", 0.95, 0.7, -22, { ph: 1, fo: 0.35, q: 0.7, lp: 900, pan: -0.2 }],
    ["lamp", "dl/824139.mp3", 2.385, 1.3, -20, { ph: 1, fo: 1.0, lp: 4200, q: 0.8, pan: -0.15 }],
    ["bell1", "dl/658816.mp3", 0.13, 1.0, -17, { ph: 1, fo: 0.4, lp: 1200, pan: -0.3 }], ["bell1", "dl/494565.mp3", 0.28, 1.2, -19, { fo: 0.6, pan: -0.3 }], ["bellQ", "dl/503134.mp3", 3.92, 0.9, -22, { fo: 0.5, pan: -0.25 }],
    ["outF", "dl/523273.mp3", 6.86, 0.45, -13, { ph: 1, fo: 0.2, q: 0.78, drv: 1.5, pan: -0.1 }],
    /* the street: he breathes in, slowly, a sparrow. No wind */
    ["nose", "dl/850702.mp3", 0.16, 0.74, -21, { fi: 0.12, fo: 0.2, hp: 300, q: 0.95 }],
    ["bird1", "dl/670176.mp3", 9.76, 0.4, -20, { fo: 0.15, hp: 1500, pan: 0.4 }], ["bird2", "dl/670176.mp3", 5.62, 0.4, -24, { fo: 0.15, hp: 1500, pan: 0.45 }], ["bird3", "dl/670176.mp3", 11.8, 0.42, -22, { fo: 0.15, hp: 1500, pan: 0.4 }],
    /* the phone rings and buzzes in his hand. In the wide shot small and far (ringF), from the cut on near (ringN goes on exactly where ringF stops); under "Opet ovaj." it steps back but never stops (by hand: the trill 20 dB, because its on-off is heard as a consonant in "Opet", the steady buzz only 12), it is loud again for the last 0.1 s and his finger cuts it dead */
    ["ringF", "dl/425660.mp3", 0.27, 0.755, -20, { fo: 0.01, hp: 600, lp: 2600 }], ["ringF", "dl/369841.mp3", 0.37, 0.755, -26, { fi: 0.03, fo: 0.01, hp: 120, lp: 1200, q: 0.755 }],
    ["ringN", "dl/425660.mp3", 1.02, 0.25, -14, { fo: 0.04, hp: 500 }], ["ringN", "dl/369841.mp3", 0.936, 0.27, -18, { fo: 0.06, hp: 90, q: 0.755 }],
    ["ring2", "dl/425660.mp3", 0.27, 1.385, -14, { fo: 0.012, hp: 500, lp: 3200, nd: 1, env: (X) => X.underR }], ["ring2", "dl/369841.mp3", 0.37, 1.385, -18, { fi: 0.03, fo: 0.012, hp: 90, q: 0.755, nd: 1, env: (X) => X.underB }],
    /* no: his finger on the glass, two notes down. The street alone. Then the app: one ping, the page slides up. Yes: the same finger, the same instrument, two notes up */
    ["dec", "dl/531501.mp3", 34.2, 0.2, -20, { ph: 1, fo: 0.1, q: 0.85, hp: 150, lp: 7000, nd: 1 }],
    ["no1", "dl/761491.mp3", 33.52, 0.16, -16, { ph: 1, fo: 0.05, q: 0.794, drv: 2.5, nd: 1 }], ["no2", "dl/761491.mp3", 33.52, 0.28, -15, { ph: 1, fo: 0.18, q: 0.595, drv: 2.5, nd: 1 }],
    ["ping", "dl/815289.mp3", 0.08, 0.9, -17, { ph: 1, fo: 0.4 }], ["slide", "dl/495390.mp3", 3.98, 0.42, -22, { fi: 0.05, fo: 0.15, hp: 250, lp: 3500 }],
    ["tap", "dl/531501.mp3", 34.2, 0.2, -20, { ph: 1, fo: 0.1, q: 0.85, hp: 150, lp: 7000, nd: 1 }],
    ["yes1", "dl/761491.mp3", 33.52, 0.3, -17, { ph: 1, fo: 0.2, q: 1.586, nd: 1 }], ["yes2", "dl/761491.mp3", 33.52, 0.62, -15, { ph: 1, fo: 0.4, q: 2.117, nd: 1 }],
    /* next Monday: the giant leans back */
    ["settle", "dl/559003.mp3", 11.85, 0.8, -19, { fi: 0.04, fo: 0.35, hp: 80, q: 0.62 }],
  ],
  duck: 11,                                       /* only the effects step back under a voice; the living shop and the street (flat beds) never move with the voices */
  clipsrc: { near: ["dl/655747.mp3", 1.6, 3.4, 1], cut: ["dl/662311.mp3", 1.2, 2.6, 0.88], cut2: ["dl/662311.mp3", 1.2, 2.6, 0.8] },
  clip: () => [],                                 /* the strokes are rides: the clipper has to lose speed under load */
  rides: (c, { s }) => [
    /* the strokes: into the hair (full), then the motor gets tired: he gets heavier under it (g1, g1b, g2), so it steps back 3-4 dB and the growing is heard; out of the hair it runs free again */
    ["cut", [[c.bz1a - 0.03, -40, 1.04], [c.bz1a + 0.02, -9, 1.02], [c.g1 - 0.04, -9.5, 0.97], [c.g1 + 0.08, -13, 0.93], [c.bz1b - 0.03, -13, 0.9], [c.bz1b + 0.05, -26, 1.02], [c.bz1c - 0.04, -26, 1.03], [c.bz1c + 0.02, -8.5, 1.0], [c.g1b - 0.04, -9, 0.95], [c.g1b + 0.08, -13, 0.9], [c.bz1d - 0.02, -13, 0.86], [c.bz1d + 0.06, -40, 1.0]], -0.1],
    ["cut2", [[c.bz2a - 0.03, -40, 1.04], [c.bz2a + 0.02, -7, 1.02], [c.g2 - 0.04, -7.5, 0.95], [c.g2 + 0.08, -11.5, 0.88], [c.bz2b - 0.02, -12, 0.82], [c.bz2b + 0.06, -40, 0.95]], -0.1],
    /* the clipper in his hand: on in the middle of his sentence, between the passes, far away while Haris talks, near again after "Molim?!", off before the comb */
    ["near", [[c.clk1 + 0.1, -40, 1], [c.clk1 + 0.16, -17, 1], [c.bz1a - 0.02, -14, 1.03], [c.bz1a + 0.04, -24, 1], [c.bz1b - 0.03, -24, 1], [c.bz1b + 0.03, -18, 1.03], [c.bz1c - 0.02, -18, 1.03], [c.bz1c + 0.04, -24, 1], [c.bz1d, -20, 1], [c.ans - 0.05, -25, 1], [c.ans + 0.1, -30, 1], [c.look, -29, 1], [c.bz2a - 0.04, -15, 1.02], [c.bz2a + 0.04, -24, 1], [c.bz2b, -18, 1], [c.bz2b + 0.08, -40, 0.7]], -0.12],
  ],
  /* flat = never lowered. The shop holds its breath on "Neću!" and on "U subotu radiš.", stays in the hole before "Može, šefe."; the street comes in with the door.
     The shop is three pieces of the same two recordings: up to the street · Monday (an even passage, no knocks under the lines) · from Kenan's last line on the very passage of v3. up() = v3's levels to a tenth of a dB (the mixer sets every piece to its own average) */
  beds: (c, { s, e }) => {
    const hold = (id, on, off) => [[s(id) - 0.12, on], [s(id) - 0.03, off], [e(id) + 0.1, off], [e(id) + 0.35, on]], up = (g, p) => p.map(([t, v]) => [t, v + g]), a = c.next, z = e("l14") + 0.1;
    const monday = (on, off) => [[a, on], [s("l14") - 0.12, on], [s("l14") - 0.03, off], [z, off], [z + 0.25, -62]], last = (on) => [[z, -62], [z + 0.25, on], [c.filmEnd, on]]; return [
    ["dl/764581.mp3", 11.1, up(-0.3, [[0, -35], ...hold("l5", -35, -41), [c.quiet, -35], [c.quiet + 0.1, -36], [c.bell1, -36], [c.out - 0.01, -38], [c.out + 0.01, -62], [a, -62]]), { lo: 70, flat: 1 }],
    ["dl/764581.mp3", 72.3, monday(-35.5, -41), { lo: 70, flat: 1 }], ["dl/764581.mp3", 11.1 + 7.2 + z, up(0.7, last(-35.5)), { lo: 70, flat: 1 }],
    ["dl/244915.mp3", 22, up(-0.4, [[0, -44], ...hold("l5", -44, -64), [c.quiet, -44], [c.quiet + 0.12, -62], [c.hang, -62], [c.king, -44], [c.out - 0.01, -46], [c.out + 0.01, -70], [a, -70]]), { lo: 120, hi: 6000, flat: 1, pan: -0.3 }],
    ["dl/244915.mp3", 13.3, monday(-44, -64), { lo: 120, hi: 6000, flat: 1, pan: -0.3 }], ["dl/244915.mp3", 22 + 7.2 + z, up(0.9, last(-44)), { lo: 120, hi: 6000, flat: 1, pan: -0.3 }],
    ["dl/727878.mp3", 4, up(-0.4, [[0, -44], [c.bell1, -43], [c.bell1 + 0.12, -34], [c.out - 0.01, -33], [c.out + 0.01, -30], [a - 0.01, -30], [a + 0.01, -44], [c.filmEnd, -44]]), { lo: 80, flat: 1 }],
    /* the open line: the room behind the boss, only what a phone lets through. There from frame 0, gone under the palm, a little nearer in the hole before "Može, šefe.", cut dead when the call is over */
    ["dl/860933.mp3", 21, [[0, -42], [c.cover - 0.02, -42], [c.cover + 0.05, -70], [c.ans - 0.02, -70], [c.ans + 0.08, -42], [c.quiet, -42], [c.quiet + 0.2, -39], [c.hang - 0.01, -39], [c.hang + 0.01, -80]], { lo: 350, hi: 2600, flat: 1 }],
  ]; },
  rooms: (c) => [["dl/860933.mp3", 0, c.filmEnd - 0.05, -46]],
});
