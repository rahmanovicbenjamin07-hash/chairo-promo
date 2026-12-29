/* episodes/masinica-sound.js: every sound. No music, NO BED (owner 2026-12-29: "make it silent, where needed put sfe"): voices, silence, one clear effect per event. The clipper = ONE file (assets/sfx/masinica.wav, made by tools/clipper.py), from its start every time: the same noise, hard on, hard off. duck 0: levels are the real ones. */
(() => {
  const D = (a, b) => (c) => (c[b] - c[a]) / (window.Z.speed || 1), BZ = { fi: 0.0005, fo: 0.004 }, LV = -13.5, LG = -7.5, DIP = -9;
  Object.assign(window.Z, {
    xcues: (c, L) => { c.off = [c.b1e, c.b2e, c.b3e]; c.under = c.b1 + 0.06; c.restZ = c.b2; c.thS = c.thump;
      /* the laugh: three real men, one after another, gone when the voice of the outro starts */
      c.la1 = c.laugh; c.la2 = c.laugh + 0.09; c.la3 = c.laugh + 0.2; c.la4 = c.back1 - 0.1; c.la5 = c.back1 - 0.25; c.la6 = c.back1 + 0.2; c.o1s = L.s("o1") + 0.02;
      /* the pyramid: a tick for every little man, then the coins */ c.xPip = [0, 1, 2, 3, 4, 5].map((i) => c.pip + i * 0.13); c.xKm = c.wide + 0.3;
      /* what he does, one sound per move */
      c.xOut = c.out - 0.06; c.xLand = c.land; c.xRus = c.scoop + 0.06; c.xBite = c.eat - 0.02; c.xSlu = c.slurp - 0.05; c.xSpit = c.spray; c.xUgh = c.spray + 0.2; c.xGag = c.gag; c.xPop = c.pop; c.xPour = c.pour; c.xGu = [c.drink + 0.03, c.drink + 0.23, c.drink + 0.43]; c.xAah = c.wipe + 0.02; c.xDrop = c.sit; c.xSat = c.sat; },
    sfx: [
      /* the third one starts as hard as the others, then eases back while he shows it, so that what he does can be heard; it stops just as hard */
      ["b1", "masinica.wav", 0, D("b1", "b1e"), LV, { ...BZ, pan: -0.1, env: [[0, 0], [0.45, 0], [0.9, -3], [20, -3]] }], ["b2", "masinica.wav", 0, D("b2", "b2e"), LV, { ...BZ, pan: -0.1 }], ["b3", "masinica.wav", 0, D("b3", "b3e"), LV, { ...BZ, pan: -0.1, env: [[0, 0], [0.4, 0], [0.75, DIP], [20, DIP]] }],
      ["off", "masinica-off.wav", 0, 0.06, -17, { fi: 0.0005, fo: 0.02, pan: -0.1 }],
      ["under", "under.wav", 0, D("under", "b1e"), -28, { fi: 0.02, fo: 0.08, pan: 0.1 }],
      ["restZ", "rest-l5.wav", 0, D("b2", "stop"), -21, { fi: 0.005, fo: 0.08, pan: 0.12 }],   /* the rest of her sentence, the same take from the same syllable, under the clipper */
      ["la1", "dl/859265.mp3", 7.88, D("la1", "o1s"), LG, { fo: 0.5, pan: -0.4 }], ["la2", "dl/44884.mp3", 73.91, 2.7, LG, { fo: 0.4, pan: 0.1 }], ["la3", "dl/413666.mp3", 48.69, D("la3", "o1s"), LG, { fo: 0.5, pan: 0.4 }], ["la4", "dl/450528.mp3", 24.3, D("la4", "o1s"), LG - 2, { fi: 0.03, fo: 0.4, pan: 0.2 }],
      ["xPip", "pop.mp3", 0, 0.12, -10, { fo: 0.04, pan: -0.3, vary: 1 }], ["xKm", "coins-pour.wav", 0, D("xKm", "b1e"), -9, { fi: 0.02, fo: 0.1, pan: -0.3 }],
      /* the mime (Epidemic Sound, one licence per film: source/sounds.md) */
      ["xOut", "cape.wav", 0, 0.3, -11, { fo: 0.1 }], ["xLand", "boot-1.wav", 0, 0.3, -7, { fo: 0.12, pan: -0.1 }], ["xRus", "es/rustle.mp3", 0.75, 0.36, -7, { fi: 0.01, fo: 0.08, pan: -0.1 }],
      ["xBite", "es/bite.mp3", 0.12, 0.42, -6, { fo: 0.05, pan: -0.1 }], ["xSlu", "es/slurp.mp3", 0.1, 0.8, -1.5, { fo: 0.06, pan: -0.1 }],
      ["xSpit", "es/spit.mp3", 0.5, 0.42, -5, { fi: 0.01, fo: 0.1 }], ["xUgh", "es/ugh.mp3", 0, 0.45, -10, { fo: 0.1, pan: -0.4 }], ["xGag", "es/gag.mp3", 1.2, 0.5, -11, { fi: 0.01, fo: 0.1, pan: 0.4 }], ["xPop", "es/pop.mp3", 0.1, 0.4, -7, { fo: 0.05, pan: -0.2 }],
      ["xPour", "es/pour.mp3", 0.12, D("pour", "pourE"), -9, { fi: 0.01, fo: 0.08, pan: -0.2 }], ["xGu", "es/gulp.mp3", 0, 0.2, -10, { fo: 0.04, pan: -0.1, vary: 1, q: 1.2, hp: 260 }], ["xAah", "es/aah.mp3", 1.08, D("xAah", "b3e"), -10, { fi: 0.02, fo: 0.12, pan: -0.1 }],
      ["xDrop", "cape.wav", 0, 0.3, -13, { fo: 0.1 }], ["xSat", "es/sofa.mp3", 0.28, 0.5, -5, { fi: 0.005, fo: 0.1, pan: -0.2 }],
      ["la5", "dl/859265.mp3", 12.65, D("la5", "o1s"), LG - 1, { fi: 0.03, fo: 0.45, pan: -0.3 }], ["la6", "dl/44884.mp3", 33.24, D("la6", "o1s"), LG - 1, { fi: 0.03, fo: 0.45, pan: 0.15 }],
      ["thS", "thud.wav", 0, 0.4, -13, { fo: 0.15, pan: -0.4 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
