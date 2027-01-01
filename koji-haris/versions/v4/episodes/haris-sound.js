/* episodes/haris-sound.js: every sound of the film. No music, no bed, no room tone: voices, silence, one clear effect per event. Files and licences: source/sounds.md. Entry = [cue, file, from s, length s, dB, {fi, fo, pan, q = speed / pitch, lp, hp, ph: the loud part sits on the cue, env}]. */
(() => {
  Object.assign(window.Z, {
    xcues: (c) => {
      /* frame 0: the blade goes up the foam in strokes of 0.85 s until she says it */
      c.sA = 0.04; c.sB = 0.89; c.sC = 1.74; c.inh = c.open - 0.02;
      /* the heart: single beats, closer together every time it comes back */
      c.hb1 = [c.near1 + 0.02, c.near1 + 0.62]; c.hb2 = [c.bench + 0.06]; c.hb3 = [c.mv + 0.2, c.mv + 1.15, c.edge + 0.02, c.hit + 0.62]; c.hb4 = [c.slow + 0.1, c.st[0] + 0.5, c.st[1] + 0.5, c.st[2] + 0.5]; c.hb5 = [c.real + 0.05, c.real + 0.5]; c.hb6 = [c.eK + 0.38, c.eH + 0.34, c.eB + 0.3, c.eK2 + 0.08];
      c.creak = c.rise; c.gld = c.ride; c.up1 = c.gulp; c.tink = c.hit; c.dn1 = c.down + 0.04; c.shg = c.boom - 0.02;
      c.wh = c.st.map((s) => s - 0.1); c.s1 = c.st[0]; c.s2 = c.st[1]; c.s3 = c.st[2]; c.s4 = c.st[3]; c.rip = c.paper + 0.04; c.pfl = c.paper + 0.86; c.glint = c.real + 0.22;
      c.slam = [c.dead, c.eH, c.eB]; c.bee = [c.beep, c.beep + 0.42, c.beep + 0.84]; c.f1 = c.grab; c.f2 = c.grab + 0.62; c.f3 = c.grab + 1.08; c.c1 = c.steps[0]; c.c2 = c.steps[1]; c.c3 = c.steps[2]; c.c4 = c.steps[3]; c.prc = c.perch;
      c.trn = c.pts; c.gl2 = c.pts - 0.3; c.pho = c.ph; c.tk = [c.clock + 0.02, c.tick]; c.bel = c.bell; c.lat = c.door; },
    sfx: [
      ["sA", "es/shave.mp3", 0.25, 0.4, -12, { fi: 0.02, fo: 0.08, pan: -0.1 }], ["sB", "es/shave.mp3", 1.3, 0.4, -12, { fi: 0.02, fo: 0.08, pan: -0.1 }], ["sC", "es/shave.mp3", 2.25, 0.24, -12, { fi: 0.02, fo: 0.02, pan: -0.1 }],
      ["inh", "es/gasp.mp3", 1.03, 0.2, -17, { fi: 0.01, fo: 0.04, pan: -0.2 }],
      ...["hb1", "hb2", "hb3", "hb4", "hb5", "hb6"].map((k) => [k, "es/heart.mp3", 0, 0.42, k === "hb3" || k === "hb6" ? -5 : k === "hb1" ? -13 : -8, { fi: 0.002, fo: 0.08, q: k === "hb4" ? 0.72 : 0.94 }]),
      ["creak", "es/leather.mp3", 0, 0.5, -12, { fi: 0.002, fo: 0.14, pan: -0.25 }],
      /* THE MOVE: along the steel; the gulp up, the small stop at the blade, and down again */
      ["gld", "es/steel.mp3", 0.3, 0.95, -15, { fi: 0.12, fo: 0.3, q: 0.66, hp: 500 }],
      ["up1", "es/gulp.mp3", 0, 0.32, -7, { fi: 0.001, fo: 0.05, q: 0.62 }], ["tink", "es/ping.mp3", 0, 0.5, -11, { fi: 0.0005, fo: 0.3 }], ["dn1", "es/gulp.mp3", 0, 0.32, -9, { fi: 0.001, fo: 0.05, q: 0.5 }],
      ["shg", "es/shing.mp3", 0.05, 0.7, -12, { fi: 0.002, fo: 0.3, pan: 0.1 }],
      /* slow motion: the same whoosh slower and slower, and four different strokes of one real razor */
      ["wh", "es/whoosh.mp3", 0.92, 0.3, -12, { fi: 0.03, fo: 0.08, q: 0.45, ph: 1 }],
      ["s1", "es/shave.mp3", 6.85, 0.36, -7, { fi: 0.01, fo: 0.08, q: 0.8 }], ["s2", "es/shave.mp3", 10.1, 0.36, -7, { fi: 0.01, fo: 0.08, q: 0.74, pan: -0.2 }], ["s3", "es/shave.mp3", 3.9, 0.36, -7, { fi: 0.01, fo: 0.08, q: 0.84, pan: 0.2 }], ["s4", "es/shave.mp3", 17.35, 0.34, -6, { fi: 0.01, fo: 0.08, q: 0.78 }],
      ["rip", "es/newsrip.mp3", 0, 0.45, -8, { fi: 0.002, fo: 0.08, q: 1.2 }], ["pfl", "es/newsdrop.mp3", 0.02, 0.4, -13, { fi: 0.002, fo: 0.12, ph: 1 }],
      ["glint", "es/ping.mp3", 1.53, 0.45, -17, { fi: 0.002, fo: 0.25, q: 1.5, ph: 1 }],
      /* the western: every band of eyes lands */
      ["slam", "thud.wav", 0, 0.4, -9, { fi: 0.001, fo: 0.15 }], ["bee", "beep.wav", 0, 0.23, -17, { fi: 0.001, fo: 0.01, pan: 0.15 }],
      ["f1", "es/fight.mp3", 0.03, 0.55, -5, { fi: 0.002, fo: 0.15 }], ["f2", "es/fight.mp3", 3.25, 0.4, -7, { fi: 0.01, fo: 0.12, pan: -0.25 }], ["f3", "es/fight.mp3", 4.55, 0.5, -8, { fi: 0.02, fo: 0.15, pan: -0.15 }],
      ["c1", "es/claws.mp3", 0.2, 0.3, -7, { fi: 0.002, fo: 0.08, q: 0.9, pan: -0.15 }], ["c2", "es/claws.mp3", 0.9, 0.22, -7, { fi: 0.002, fo: 0.06, q: 1, pan: 0.15 }], ["c3", "es/claws.mp3", 1.8, 0.3, -6, { fi: 0.002, fo: 0.08, q: 1.1, pan: -0.15 }], ["c4", "es/claws.mp3", 2.6, 0.26, -6, { fi: 0.002, fo: 0.08, q: 1.2, pan: 0.15 }], ["prc", "es/leather.mp3", 0, 0.4, -13, { fi: 0.002, fo: 0.14, q: 1.25 }],
      ["pho", "dl/495390.mp3", 6.24, 0.3, -15, { fi: 0.03, fo: 0.1, hp: 250, ph: 1 }],
      ["gl2", "es/ping.mp3", 1.53, 0.4, -18, { fi: 0.002, fo: 0.25, q: 1.8, ph: 1, pan: 0.3 }],
      ["trn", "dl/263454.mp3", 0.77, 0.27, -12, { fi: 0.002, fo: 0.08, hp: 170, ph: 1 }],
      ["tk", "es/clock.mp3", 0.04, 0.2, -7, { fi: 0.001, fo: 0.06, q: 0.85 }], ["lat", "dl/658816.mp3", 0.15, 0.36, -14, { fi: 0.01, fo: 0.12, pan: 0.45, ph: 1 }], ["bel", "dl/325191.mp3", 7.24, 0.78, -9, { fi: 0.002, fo: 0.2, pan: 0.45, ph: 1 }],
    ],
    veil: () => [[0, 0, 0], [999, 0, 0]], duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
