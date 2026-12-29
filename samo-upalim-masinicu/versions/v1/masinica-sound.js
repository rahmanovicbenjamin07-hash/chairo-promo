/* episodes/masinica-sound.js: every sound. No music, NO BED (owner 2026-12-29: "make it silent, where needed put sfe"): voices, silence, one clear effect per event. The clipper = ONE file (assets/sfx/masinica.wav, made by tools/clipper.py), from its start every time: the same noise, hard on, hard off. duck 0: levels are the real ones. */
(() => {
  const D = (a, b) => (c) => (c[b] - c[a]) / (window.Z.speed || 1), BZ = { fi: 0.0005, fo: 0.004 }, LV = -13.5;
  Object.assign(window.Z, {
    xcues: (c, L) => { c.off = [c.b1e, c.b2e, c.b3e, c.b4e]; c.under = c.b1 + 0.06; c.thS = c.press; c.drlS = c.drl + 0.1; c.pullS = c.pull; c.clapS = [c.clap, c.clap2]; c.trnS = c.turn; },
    sfx: [
      ["b1", "masinica.wav", 0, D("b1", "b1e"), LV, { ...BZ, pan: -0.1 }], ["b2", "masinica.wav", 0, D("b2", "b2e"), LV, { ...BZ, pan: -0.1 }], ["b3", "masinica.wav", 0, D("b3", "b3e"), LV, { ...BZ, pan: -0.1 }],
      ["b4", "masinica.wav", 0, D("b4", "b4e"), LV, { ...BZ, pan: -0.1, env: (c) => { const k = window.Z.speed || 1, a = (c.da - c.b4) / k, b = (c.nod - c.b4) / k; return [[0, 0], [a - 0.12, 0], [a, -4], [b, -4], [b + 0.12, 0], [9, 0]]; } }],
      ["off", "masinica-off.wav", 0, 0.06, -17, { fi: 0.0005, fo: 0.02, pan: -0.1 }],
      ["under", "under.wav", 0, D("tri0", "b1e"), -24, { fi: 0.02, fo: 0.08, pan: 0.1 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
