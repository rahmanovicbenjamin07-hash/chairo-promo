/* episodes/haris-sound.js (v12): every sound of the film. No music, no bed, no room tone: voices, silence, one clear effect per event. Files and ids: source/sounds.md. Entry = [cue, file, from s, length s, dB, {fi, fo, pan, q = speed / pitch, lp, hp, ph: the loud part sits on the cue}]. */
(() => {
  Object.assign(window.Z, {
    xcues: (c) => {
      c.rg1 = c.ring1; c.tp = c.tap; c.st1 = [0.76, 2.52].filter((v) => v < c.stop); c.gsp = c.open - 0.03;
      c.f1 = c.fz - 0.02; c.tk = c.push + 0.1;
      const d = (c.hold - c.go) / 4; c.w1 = c.go + d * 0.8; c.w2 = c.go + d * 1.8; c.w3 = c.go + d * 2.8; c.w4 = c.go + d * 3.75; c.rb = c.hold - 0.12; c.rw = c.back - 0.06; c.tw = c.snap + 0.02; c.ld = c.land; c.ld2 = c.land + 0.01;
      c.s1 = c.sw[0] + 0.05; c.s2 = c.sw[1] + 0.05; c.s3 = c.sw[2] + 0.05; c.cut = c.snip;
      c.shg = c.pov + 0.04; c.hb = [c.pov + 0.62, c.fz2 - 0.42]; c.f2 = c.fz2 - 0.02; c.hb2 = [c.nema + 0.02]; c.glp = c.nema + 0.3;
      c.o1 = c.out - 0.02; c.o2 = c.out + 0.06; c.o3 = c.out + 0.12; c.hh = c.again + 0.16; c.hd = c.hide; c.lf = c.hide + 0.04; },
    sfx: [
      ["rg1", "es12/ring.mp3", 0.06, 0.78, -18, { fi: 0.005, fo: 0.25, pan: 0.25 }], ["tp", "click-soft.mp3", 0, 0.12, -14, { fi: 0.001, fo: 0.04, pan: 0.25 }],
      ["st1", "es12/shave.mp3", 1.3, 0.28, -21, { fi: 0.02, fo: 0.1, pan: -0.1 }], ["gsp", "es12/gasp.mp3", 1.03, 0.2, -13, { fi: 0.01, fo: 0.04, pan: -0.2 }],
      /* time stops; one finger on the steel; after that only his voice */
      ["f1", "es12/freeze.mp3", 0.18, 0.72, -9, { fi: 0.004, fo: 0.28 }], ["tk", "es12/ping.mp3", 0, 0.35, -15, { fi: 0.0005, fo: 0.25, pan: 0.1 }],
      ["w1", "es12/tiptoe.mp3", 1.45, 0.2, -11, { fi: 0.005, fo: 0.06, pan: -0.1, ph: 1 }], ["w2", "es12/tiptoe.mp3", 4.65, 0.2, -12, { fi: 0.005, fo: 0.06, ph: 1 }], ["w3", "es12/tiptoe.mp3", 8.35, 0.2, -12, { fi: 0.005, fo: 0.06, pan: 0.15, ph: 1 }], ["w4", "es12/tiptoe.mp3", 9.7, 0.2, -11, { fi: 0.005, fo: 0.06, pan: 0.3, ph: 1 }],
      ["rb", "es12/rubber.mp3", 1.15, 0.6, -9, { fi: 0.01, fo: 0.05, pan: 0.15 }], ["rw", "es12/rewind.mp3", 0.9, 0.4, -14, { fi: 0.02, fo: 0.12 }], ["tw", "es12/twang.mp3", 0, 0.42, -6, { fi: 0.001, fo: 0.1 }],
      ["ld", "es12/sofa.mp3", 0.3, 0.3, -8, { fi: 0.005, fo: 0.1, pan: -0.25, ph: 1 }], ["ld2", "thud.wav", 0, 0.3, -11, { fi: 0.001, fo: 0.12, pan: -0.2 }],
      ["s1", "es12/swing.mp3", 0.02, 0.26, -9, { fi: 0.01, fo: 0.08, ph: 1 }], ["s2", "es12/swing.mp3", 2.76, 0.28, -9, { fi: 0.01, fo: 0.08, ph: 1, q: 0.9 }], ["s3", "es12/swing.mp3", 4.12, 0.3, -7, { fi: 0.01, fo: 0.08, ph: 1 }], ["cut", "es12/snip.mp3", 0.88, 0.16, -5, { fi: 0.002, fo: 0.04, pan: -0.25, ph: 1 }],
      /* his eyes in the steel */
      ["shg", "es12/shing.mp3", 0.05, 0.6, -15, { fi: 0.002, fo: 0.35 }], ["hb", "es12/heart.mp3", 0, 0.42, -9, { fi: 0.002, fo: 0.08 }], ["f2", "es12/freeze.mp3", 0.18, 0.45, -12, { fi: 0.004, fo: 0.2 }], ["hb2", "es12/heart.mp3", 0, 0.42, -4, { fi: 0.002, fo: 0.08 }], ["glp", "es12/gulp.mp3", 0, 0.32, -9, { fi: 0.001, fo: 0.05, q: 0.7 }],
      /* everybody breathes out */
      ["o1", "es12/sigh.mp3", 2.68, 0.42, -11, { fi: 0.02, fo: 0.16, pan: -0.3 }], ["o2", "es12/sigh.mp3", 4.5, 0.4, -17, { fi: 0.03, fo: 0.18, pan: 0.35, q: 1.08 }], ["o3", "es12/sigh.mp3", 6.2, 0.38, -18, { fi: 0.03, fo: 0.18, q: 0.94 }],
      /* her laugh is in her take; "TI si umro?!": away with the razor, the shop laughs */
      ["hd", "es12/swing.mp3", 1.38, 0.24, -12, { fi: 0.01, fo: 0.08, pan: 0.15, ph: 1 }], ["lf", "es12/laugh.mp3", 0.28, 0.9, -12, { fi: 0.02, fo: 0.5, pan: 0 }],
    ],
    veil: () => [[0, 0, 0], [999, 0, 0]], duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
