/* episodes/masinica-sound.js: every sound. No music, NO BED (owner 2026-12-29: "make it silent, where needed put sfe"): voices, silence, one clear effect per event. The clipper = ONE file (assets/sfx/masinica.wav, made by tools/clipper.py), from its start every time: the same noise, hard on, hard off. duck 0: levels are the real ones. */
(() => {
  const D = (a, b) => (c) => (c[b] - c[a]) / (window.Z.speed || 1), BZ = { fi: 0.0005, fo: 0.004 }, LV = -13.5, LG = -8.5;
  Object.assign(window.Z, {
    xcues: (c, L) => { c.off = [c.b1e, c.b2e, c.b3e]; c.under = c.b1 + 0.06; c.restZ = c.b2; c.thS = c.thump;
      /* the laugh: three real men, one after another, gone when the voice of the outro starts */
      c.la1 = c.laugh; c.la2 = c.laugh + 0.09; c.la3 = c.laugh + 0.2; c.la4 = c.back1 - 0.1; c.o1s = L.s("o1") + 0.02; },
    sfx: [
      /* the third one is long: after its first second it eases back 3 dB, start and stop stay as hard as the others */
      ["b1", "masinica.wav", 0, D("b1", "b1e"), LV, { ...BZ, pan: -0.1 }], ["b2", "masinica.wav", 0, D("b2", "b2e"), LV, { ...BZ, pan: -0.1 }], ["b3", "masinica.wav", 0, D("b3", "b3e"), LV, { ...BZ, pan: -0.1, env: [[0, 0], [0.9, 0], [1.9, -3], [20, -3]] }],
      ["off", "masinica-off.wav", 0, 0.06, -17, { fi: 0.0005, fo: 0.02, pan: -0.1 }],
      ["under", "under.wav", 0, D("tri0", "b1e"), -24, { fi: 0.02, fo: 0.08, pan: 0.1 }],
      ["restZ", "rest-l5.wav", 0, D("b2", "stop"), -21, { fi: 0.005, fo: 0.08, pan: 0.12 }],   /* the rest of her sentence, the same take from the same syllable, under the clipper */
      ["la1", "dl/859265.mp3", 7.88, D("la1", "o1s"), LG, { fo: 0.5, pan: -0.4 }], ["la2", "dl/44884.mp3", 73.91, 2.1, LG, { fo: 0.4, pan: 0.1 }], ["la3", "dl/413666.mp3", 48.69, D("la3", "o1s"), LG, { fo: 0.5, pan: 0.4 }], ["la4", "dl/450528.mp3", 24.3, D("la4", "o1s"), LG - 2, { fi: 0.03, fo: 0.4, pan: 0.2 }],
      ["thS", "thud.wav", 0, 0.4, -13, { fo: 0.15, pan: -0.4 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
