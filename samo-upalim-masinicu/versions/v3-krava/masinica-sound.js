/* episodes/masinica-sound.js: every sound. No music, NO BED (owner 2026-12-29: "make it silent, where needed put sfe"): voices, silence, one clear effect per event. The clipper = ONE file (assets/sfx/masinica.wav, made by tools/clipper.py), from its start every time: the same noise, hard on, hard off. duck 0: levels are the real ones. */
(() => {
  const D = (a, b) => (c) => (c[b] - c[a]) / (window.Z.speed || 1), BZ = { fi: 0.0005, fo: 0.004 }, LV = -13.5, LG = -8.5,
    dip = (k) => (c) => { const f = window.Z.speed || 1, a = (c.back1 + 0.02 - c[k]) / f; return [[0, 0], [a, 0], [a + 0.14, -11], [9, -11]]; };
  Object.assign(window.Z, {
    xcues: (c, L) => { c.off = [c.b1e, c.b2e, c.b3e]; c.under = c.b1 + 0.06; c.thS = c.thump;
      /* the laugh: three real men, one after another; it steps back under "Čekaj, šta sam reko?" and is gone when Haris says the question. lb = they still giggle under the cow and Senad's line. lc = again after the moo, gone before the outro */
      c.la1 = c.laugh; c.la2 = c.laugh + 0.09; c.la3 = c.laugh + 0.2; c.lb1 = c.cow + 0.62; c.lb2 = c.ben2 + 0.02; c.lc1 = c.laugh2; c.lc2 = c.laugh2 + 0.07; c.lc3 = c.laugh2 + 0.16; },
    sfx: [
      ["b1", "masinica.wav", 0, D("b1", "b1e"), LV, { ...BZ, pan: -0.1 }], ["b2", "masinica.wav", 0, D("b2", "b2e"), LV, { ...BZ, pan: -0.1 }], ["b3", "masinica.wav", 0, D("b3", "b3e"), LV, { ...BZ, pan: -0.1 }],
      ["off", "masinica-off.wav", 0, 0.06, -17, { fi: 0.0005, fo: 0.02, pan: -0.1 }],
      ["under", "under.wav", 0, D("tri0", "b1e"), -24, { fi: 0.02, fo: 0.08, pan: 0.1 }],
      ["la1", "dl/859265.mp3", 7.88, 2.65, LG, { env: dip("la1"), fo: 0.3, pan: -0.4 }], ["la2", "dl/44884.mp3", 73.91, 1.95, LG, { env: dip("la2"), fo: 0.3, pan: 0.1 }], ["la3", "dl/413666.mp3", 48.69, D("la3", "ques"), LG, { env: dip("la3"), fo: 0.35, pan: 0.4 }],
      ["thS", "thud.wav", 0, 0.4, -13, { fo: 0.15, pan: -0.4 }],
      ["lb1", "dl/263775.mp3", 24.29, 1.5, LG - 11, { fi: 0.05, fo: 0.4, pan: 0.4 }], ["lb2", "dl/44884.mp3", 83.38, 1.4, LG - 13, { fi: 0.05, fo: 0.4, pan: -0.35 }],
      ["lc1", "dl/44884.mp3", 33.235, D("lc1", "us"), LG, { fo: 0.35, pan: 0.1 }], ["lc2", "dl/859265.mp3", 12.65, D("lc2", "us"), LG, { fo: 0.35, pan: -0.4 }], ["lc3", "dl/450528.mp3", 24.3, D("lc3", "us"), LG - 2, { fo: 0.35, pan: 0.4 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
