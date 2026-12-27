/* episodes/hrabar-sound.js: every sound of the film except the voices. Loaded only by tools/build.mjs (the page doesn't need it), after episodes/hrabar.js. NO MUSIC.
   Times only from the cues of hrabar.js; xcues = the few extra moments that only the sound needs. Where each file comes from: source/sounds.md.
   sfx: [cue, file, from s, length s, loudness LUFS, options]. ph 1 = the hit itself lands on the cue · fi / fo fade · hp / lp filters · pan · room · nd = not lowered under a voice ·
   loudness = its loudest 0.2 s (a spoken line is about -14; the mix adds about 1 dB) ·
   q speed · bend [[s, speed] …] = the speed changes on the way (down: something gets bigger and heavier, up: smaller) · env [[s, dB] …] · fx "phone" · drv = driven a little */
const SMALL = [[3.1, 3.6, 3.36, 3.79], 0.26];   /* the quick small shoes: the very same for Haris and for his boss (that is the joke) */
/* l3 is whispered up to Kenan behind the hand (the colour na-nulu's l9b has: breath in the voice, less chest), a bit softer. The same take, pitch and speed: hrabar.js stays as it is */
Object.assign(window.Z.vo.find((q) => q.id === "l3"), { fx: "low", db: -1.5 });
Object.assign(window.Z, {
  xcues: (c, { s, e }) => {
    c.endB = e("l7") + 0.12;                                      /* the falling "call ended" tone */
    c.gA = c.g1 - 0.03; c.gB = c.g1b - 0.03; c.gC = c.g2 - 0.03; c.gD = c.g2b - 0.03; c.feetB = c.feet1 + 0.1;      /* the four growths, small to huge */
    c.tkQ = [c.quiet + 0.07, c.quiet + 0.5]; c.brth = c.quiet + 0.17;                         /* the hole before "Dolazim.": two ticks, one breath on the line */
    c.riseC = c.king + 0.02; c.step = [c.st1, c.st2, c.st3]; c.bellQ = c.duck + 0.12; c.outF = c.out + 0.12; c.nose = c.out + 0.14;
    c.wind = c.gust - 0.2; c.whip = c.wreck - 0.24; c.exh = c.s0 - 0.03; c.tiny = [c.s0e - 0.06, c.s0e + 0.05]; c.trn = [c.turn + 0.14, c.turn + 0.24]; c.miss = c.jump + 0.17;
    c.carIn = c.carS - 0.82; c.hbr = c.carS + 0.0; c.runH = [c.back1 + 0.12, c.back1 + 0.22, c.back1 + 0.32]; c.home = c.ins + 0.01;
    c.cdr = c.ins + 0.13; c.rat = c.hnd - 0.07; c.pant = s("l9") - 0.36; c.runB = [c.br1, c.br2, c.br3];
    c.climb = c.page + 0.18; c.clkB = c.page + 0.62; c.settle = e("l14") + 0.02;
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
    /* the giant: hand on his chest, finger down at the phone */
    ["hart", "dl/734550.mp3", 6.17, 0.3, -13, { ph: 1, fo: 0.15, q: 0.75 }], ["point", "dl/495390.mp3", 4.0, 0.45, -14, { fi: 0.02, fo: 0.2, hp: 90, q: 0.85 }],
    /* the hole: only the shop, two ticks, one breath on the line */
    ["tkQ", "dl/657255.mp3", [0.67, 0.3], 0.34, -20, { ph: 1, fo: 0.14, pan: -0.3, room: 0.12 }], ["brth", "dl/345464.mp3", 2.72, 0.4, -19, { fi: 0.05, fo: 0.12, fx: "phone" }],
    ["swal", "dl/150442.mp3", 0.11, 0.18, -20, { fo: 0.03 }], ["endB", "dl/704896.mp3", 0, 0.4, -18, { fo: 0.02, fx: "phone" }],
    /* like a king */
    ["riseC", "dl/559003.mp3", 4.44, 0.6, -17, { fi: 0.03, fo: 0.25, hp: 80, q: 0.62 }], ["kcape", "dl/637534.mp3", 1.15, 0.95, -14, { ph: 1, fo: 0.4 }],
    ["step", "dl/798870.mp3", [4.22, 5.06, 4.22], 0.55, -10.5, { ph: 1, fo: 0.3, q: 0.78, drv: 1.8, room: 0.12, pan: -0.15 }], ["step", "dl/816018.mp3", [3.0, 1.99, 3.33], 0.4, -14, { ph: 1, fo: 0.25, q: 0.75, pan: -0.15 }], ["st2", "dl/454378.mp3", 0.95, 0.7, -19, { ph: 1, fo: 0.35, q: 0.7, pan: -0.2 }],
    ["lamp", "dl/824139.mp3", 2.385, 1.3, -20, { ph: 1, fo: 1.0, lp: 4200, q: 0.8, pan: -0.15 }],
    ["bell1", "dl/658816.mp3", 0.13, 1.0, -14, { ph: 1, fo: 0.4, pan: -0.3 }], ["bell1", "dl/494565.mp3", 0.28, 1.2, -17, { fo: 0.6, pan: -0.3 }], ["bellQ", "dl/503134.mp3", 3.92, 0.9, -22, { fo: 0.5, pan: -0.25 }],
    ["outF", "dl/523273.mp3", 6.86, 0.45, -13, { ph: 1, fo: 0.2, q: 0.78, drv: 1.5, pan: -0.1 }],
    /* one second of glory: he breathes in, sparrows. Then ONE gust: leaves first, then the hit in the stomach, his hair and shirt whip */
    ["nose", "dl/850702.mp3", 0.17, 0.55, -21, { fi: 0.08, fo: 0.15, hp: 300, q: 0.95 }],
    ["wind", "dl/830009.mp3", 8.5, 2.4, -9.5, { fi: 0.05, fo: 0.9, hp: 45, drv: 2.2, env: [[0, -16], [0.2, -9], [0.34, 0], [0.68, 0], [0.98, -12], [2.4, -22]], pan: 0.1 }], ["wind", "dl/569109.mp3", 0.92, 1.75, -12.5, { fi: 0.12, fo: 0.6, q: 0.9, env: [[0, -14], [0.2, -8], [0.34, 0], [0.68, 0], [0.98, -12], [1.75, -20]], pan: -0.15 }],
    ["leaf", "dl/547984.mp3", 8.3, 2.3, -18, { fi: 0.15, fo: 0.9, hp: 900, pan: 0.35 }], ["whip", "dl/406380.mp3", 6.1, 0.8, -18, { fi: 0.05, fo: 0.4, hp: 300, q: 1.1 }], ["grab", "dl/734550.mp3", 3.14, 0.25, -20, { ph: 1, fo: 0.1 }],
    /* he SHRINKS: his own breath goes out and up, the shirt with it; then two very small shoes */
    ["exh", "dl/318090.mp3", 0.8, 0.98, -11.5, { fi: 0.02, fo: 0.25, hp: 220, bend: [[0, 0.95], [0.4, 1.15], [0.8, 1.75], [0.98, 1.95]], nd: 1 }], ["exh", "dl/615223.mp3", 1.16, 0.72, -20, { fi: 0.03, fo: 0.3, hp: 200, bend: [[0, 1.0], [0.72, 2.0]], nd: 1 }], ["exh", "dl/429080.mp3", 34.94, 0.8, -17, { fi: 0.08, fo: 0.25, hp: 200, bend: [[0, 0.8], [0.8, 1.7]] }],
    ["tiny", "dl/459965.mp3", [3.6, 3.36], 0.26, -17, { ph: 1, fo: 0.09, q: 1.3, hp: 90 }],
    /* the handle is too high: a jump, his hand slaps the door under it, he lands */
    ["trn", "dl/459965.mp3", [3.36, 3.79], 0.26, -20, { ph: 1, fo: 0.09, q: 1.3, hp: 90, pan: -0.1 }], ["jump", "dl/495390.mp3", 2.85, 0.35, -19, { fi: 0.02, fo: 0.15, hp: 160, q: 1.3, pan: -0.1 }], ["miss", "dl/802602.mp3", 27.21, 0.35, -19, { ph: 1, fo: 0.15, q: 1.15, pan: -0.15 }], ["land1", "dl/880998.mp3", 2.94, 0.35, -15, { ph: 1, fo: 0.15, q: 1.2, pan: -0.05 }],
    /* the boss's car: heavy tyres, a deep engine (rides), it stands, handbrake */
    ["carIn", "dl/657337.mp3", 3.05, 1.05, -12, { fi: 0.12, fo: 0.2, bend: [[0, 1.05], [0.5, 0.85], [0.82, 0.5], [1.05, 0.45]], env: [[0, -12], [0.35, 0], [0.62, -2], [0.84, -11], [1.05, -24]], pan: 0.4 }], ["hbr", "dl/574251.mp3", 0.56, 0.45, -18, { ph: 1, fo: 0.1, lp: 3200, room: 0.12, q: 0.85, pan: 0.45 }],
    ["runH", "dl/459965.mp3", ...SMALL, -14, { ph: 1, fo: 0.09, q: 1.3, hp: 90 }],
    /* inside, 8:00: he is in (bell), a car door in the street, the handle rattles, the door swings in with the boss on it, he drops: the same small shoes */
    ["home", "dl/494565.mp3", 2.44, 0.9, -17, { ph: 1, fo: 0.5, pan: -0.25 }], ["cdr", "dl/345065.mp3", 0.3, 0.5, -16, { ph: 1, fo: 0.25, lp: 1100, room: 0.1, pan: -0.35 }],
    ["rat", "dl/848072.mp3", 0.76, 0.42, -15, { fi: 0.01, fo: 0.08, pan: -0.25 }], ["bell2", "dl/658816.mp3", 0.13, 1.0, -13, { ph: 1, fo: 0.4, pan: -0.25 }], ["bell2", "dl/494565.mp3", 0.28, 1.2, -16, { fo: 0.6, pan: -0.25 }],
    ["pant", "dl/345464.mp3", 2.72, 0.3, -19, { fi: 0.03, fo: 0.08, hp: 250, q: 1.35, pan: -0.15 }], ["land2", "dl/880998.mp3", 2.94, 0.35, -13, { ph: 1, fo: 0.15, q: 1.2, pan: -0.15 }], ["runB", "dl/459965.mp3", ...SMALL, -14, { ph: 1, fo: 0.09, q: 1.3, hp: 90, pan: -0.1 }],
    ["shut", "dl/door-close.wav", 0, 0.95, -14, { ph: 1, fo: 0.35, pan: -0.3 }],
    /* the green cape, the tug at the T-shirt */
    ["cape2", "dl/637534.mp3", 1.15, 1.1, -11, { ph: 1, fo: 0.45, pan: 0.1 }], ["pull", "dl/476804.mp3", 1.2, 0.5, -14, { fi: 0.02, fo: 0.2 }],
    /* the phone; behind it the boss already climbs into the chair and Kenan starts */
    ["app", "dl/476804.mp3", 5.3, 0.5, -19, { fi: 0.02, fo: 0.2 }], ["ping", "dl/815289.mp3", 0.08, 0.9, -17, { fo: 0.4 }], ["climb", "dl/573719.mp3", 1.4, 0.7, -23, { ph: 1, fo: 0.35, pan: -0.25 }], ["clkB", "dl/655747.mp3", 0.03, 0.6, -25, { ph: 1, fo: 0.3, pan: -0.3 }],
    ["tap", "dl/718692.mp3", 0.38, 0.3, -19, { ph: 1, lp: 6000 }], ["ok", "haptic.wav", 0, 0.2, -24, { ph: 1 }],
    /* next Monday: the giant leans back */
    ["settle", "dl/559003.mp3", 11.85, 0.8, -19, { fi: 0.04, fo: 0.35, hp: 80, q: 0.62 }],
  ],
  duck: 11,                                       /* only the effects step back under a voice; the living shop and the street (flat beds) never move with the voices */
  voiceCut: (c) => ({ l8: c.ins + 0.03 }),        /* the echo of the shout stays in the street */
  clipsrc: { near: ["dl/655747.mp3", 1.6, 3.4, 1], cut: ["dl/662311.mp3", 1.2, 2.6, 0.88], cut2: ["dl/662311.mp3", 1.2, 2.6, 0.8], suv: ["dl/565597.mp3", 2, 6, 0.9] },
  clip: () => [],                                 /* the strokes are rides: the clipper has to lose speed under load */
  rides: (c, { s }) => [
    /* the strokes: into the hair (full), then the motor gets tired: he gets heavier under it (g1, g1b, g2), so it steps back 3-4 dB and the growing is heard; out of the hair it runs free again */
    ["cut", [[c.bz1a - 0.03, -40, 1.04], [c.bz1a + 0.02, -9, 1.02], [c.g1 - 0.04, -9.5, 0.97], [c.g1 + 0.08, -13, 0.93], [c.bz1b - 0.03, -13, 0.9], [c.bz1b + 0.05, -26, 1.02], [c.bz1c - 0.04, -26, 1.03], [c.bz1c + 0.02, -8.5, 1.0], [c.g1b - 0.04, -9, 0.95], [c.g1b + 0.08, -13, 0.9], [c.bz1d - 0.02, -13, 0.86], [c.bz1d + 0.06, -40, 1.0]], -0.1],
    ["cut2", [[c.bz2a - 0.03, -40, 1.04], [c.bz2a + 0.02, -7, 1.02], [c.g2 - 0.04, -7.5, 0.95], [c.g2 + 0.08, -11.5, 0.88], [c.bz2b - 0.02, -12, 0.82], [c.bz2b + 0.06, -40, 0.95]], -0.1],
    /* the clipper in his hand: on in the middle of his sentence, between the passes, far away while Haris talks, near again after "Molim?!", off before the comb; and far behind the phone */
    ["near", [[c.clk1 + 0.1, -40, 1], [c.clk1 + 0.16, -17, 1], [c.bz1a - 0.02, -14, 1.03], [c.bz1a + 0.04, -24, 1], [c.bz1b - 0.03, -24, 1], [c.bz1b + 0.03, -18, 1.03], [c.bz1c - 0.02, -18, 1.03], [c.bz1c + 0.04, -24, 1], [c.bz1d, -20, 1], [c.ans - 0.05, -25, 1], [c.ans + 0.1, -30, 1], [c.look, -29, 1], [c.bz2a - 0.04, -15, 1.02], [c.bz2a + 0.04, -24, 1], [c.bz2b, -18, 1], [c.bz2b + 0.08, -40, 0.7]], -0.12],
    ["near", [[c.clkB + 0.1, -40, 1], [c.clkB + 0.16, -25, 1], [c.next - 0.02, -25, 1]], -0.3],
    /* the engine: comes, brakes down, idles; behind the glass until he switches it off */
    ["suv", [[c.car - 0.35, -40, 1.5], [c.car, -18, 1.45], [c.car + 0.4, -7, 1.3], [c.carS, -6, 1.0], [c.carS + 0.25, -9, 0.96], [c.ins, -10, 1]], 0.4],
  ],
  /* flat = never lowered. The shop holds its breath on "Neću." (both times), stays in the hole before "Dolazim."; the street comes in with the door */
  beds: (c, { s, e }) => { const hold = (id, on, off) => [[s(id) - 0.12, on], [s(id) - 0.03, off], [e(id) + 0.1, off], [e(id) + 0.35, on]]; return [
    ["dl/764581.mp3", 11.1, [[0, -35], ...hold("l5", -35, -41), [c.quiet, -35], [c.quiet + 0.1, -36], [c.bell1, -36], [c.out - 0.01, -38], [c.out + 0.01, -62], [c.ins - 0.01, -62], [c.ins + 0.01, -35.5], [c.next, -35], ...hold("l14", -35, -41), [c.filmEnd, -35.5]], { lo: 70, flat: 1 }],
    ["dl/244915.mp3", 22, [[0, -44], ...hold("l5", -44, -64), [c.quiet, -44], [c.quiet + 0.12, -62], [c.hang, -62], [c.king, -44], [c.out - 0.01, -46], [c.out + 0.01, -70], [c.ins - 0.01, -70], [c.ins + 0.01, -44], ...hold("l14", -44, -64), [c.filmEnd, -44]], { lo: 120, hi: 6000, flat: 1, pan: -0.3 }],
    ["dl/727878.mp3", 4, [[0, -44], [c.bell1, -43], [c.bell1 + 0.12, -34], [c.out - 0.01, -33], [c.out + 0.01, -30], [c.ins - 0.01, -30], [c.ins + 0.01, -44], [c.bell2, -43], [c.bell2 + 0.12, -34], [c.shut - 0.15, -36], [c.shut, -44], [c.filmEnd, -44]], { lo: 80, flat: 1 }],
    /* the open line: the room behind the boss, only what a phone lets through. There from frame 0, gone under the palm, a little nearer in the hole before "Dolazim.", cut dead when he hangs up */
    ["dl/860933.mp3", 21, [[0, -42], [c.cover - 0.02, -42], [c.cover + 0.05, -70], [c.ans - 0.02, -70], [c.ans + 0.08, -42], [c.quiet, -42], [c.quiet + 0.2, -39], [c.hang - 0.01, -39], [c.hang + 0.01, -80]], { lo: 350, hi: 2600, flat: 1 }],
    ["dl/670176.mp3", 0.2, [[c.bell1 + 0.05, -60], [c.bell1 + 0.2, -40], [c.out, -30], [c.gust - 0.12, -30], [c.gust + 0.05, -60]], { lo: 1500, flat: 1, pan: 0.35 }],
  ]; },
  rooms: (c) => [["dl/860933.mp3", 0, c.filmEnd - 0.05, -46]],
});
