/* episodes/pita-sound.js: every sound of the film. NO MUSIC, NO BED (owner 2026-12-29: "make it silent, where needed put sfe"): voices, silence, one real sound where something in the picture needs it. Files: source/sounds.md (Freesound CC0; laugh = our own older take). The ping always stands alone. */
(() => {
  Object.assign(window.Z, {
    xcues: (c, L) => {
      c.pingS = [c.ping1, c.ping2, c.ping3, c.ping4, c.ping5]; c.upS = c.das; c.stS = [c.run + 0.1, c.run + 0.24, c.in + 0.02, c.in + 0.16]; c.hitS = [L.s("l3") + 0.12, L.s("l8") + 0.12, L.s("k5") + 0.1]; c.inS = c.dij - 0.16;
      c.playS = c.vid - 0.05; c.gigS = c.gig; c.slapS = c.slap; c.sendS = c.send; c.razS = c.str0; c.wipS = c.str1 + 0.02;
    },
    /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }] */
    sfx: [
      ["pingS", "dl/571512-clean.wav", 0.022, 0.42, -11, { fi: 0.002, fo: 0.08, pan: 0.05, env: [[0, 0], [0.14, 0], [0.42, -30]] }],
      ["upS", "dl/495390.mp3", 5.16, 0.36, -17, { fi: 0.02, fo: 0.18, hp: 140, pan: -0.1 }], ["stS", "dl/477202.mp3", [1.0], 0.2, -14, { ph: 1, fo: 0.08, lp: 5000, pan: 0.1 }],
      ["hitS", "impact-bass-1.mp3", 0, 0.7, -9, { ph: 1, fo: 0.4, nd: 1, lp: 420, env: [[0, 0], [0.2, -5], [0.7, -22]] }], ["inS", "whoosh-short.mp3", 0, 0.22, -17, { fi: 0.02, fo: 0.08, lp: 2600 }],
      ["playS", "dl/718692.mp3", 0.47, 0.18, -15, { ph: 1, fo: 0.08 }], ["gigS", "zena-giggle.wav", 0, 0.62, -9, { fi: 0.01, fo: 0.1, pan: -0.12, nd: 1 }], ["slapS", "dl/327521.mp3", 6.31, 0.3, -8, { ph: 1, fo: 0.12, hp: 200, nd: 1, pan: 0.05 }],
      ["sendS", "dl/718692.mp3", 0.47, 0.18, -12, { ph: 1, fo: 0.08, pan: 0.05 }], ["razS", "dl/631968.mp3", 10, 0.42, -12, { fi: 0.03, fo: 0.08, hp: 300, pan: 0.1 }], ["wipS", "dl/429080.mp3", 31.42, 0.26, -16, { ph: 1, fi: 0.01, fo: 0.12, hp: 200, pan: 0.1 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
