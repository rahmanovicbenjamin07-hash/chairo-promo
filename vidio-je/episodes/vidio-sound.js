/* episodes/vidio-sound.js: every sound of the film (SPEC.md "SOUND"). No music and NO BED of any kind (owner 2026-12-29: "make it silent, where needed put sfe"): voices, digital silence, one real sound per event. Files = Freesound CC0 (source/sounds.md); haptic.wav is made in this repo.
   Everything hangs on the named moments of vidio-cues.js; derived moments are in xcues. Between c.iWait and c.fall only his voice (l9, l10). duck 0: every level below is the real one, nothing pumps. */
(() => {
  const sp = () => window.Z.speed || 1, HORN = 0.0255;   /* HORN = where the hoot begins in its file */
  Object.assign(window.Z, {
    xcues: (c, L) => {
      c.bendS = c.bend; c.pingS = c.ping; c.jumpS = c.jump + 0.07; c.opnS = c.opn;
      c.fallS = c.fall + 0.5; c.hornS = c.horn;
      c.bzA = [c.bz1, c.bz2, c.bz3, c.bz10]; c.bzB = [c.bz4, c.bz5, c.bz7, c.bz8, c.bz9]; c.bzP = c.bz6;   /* A = alone, B = under the talking, P = in the pause between his two sentences */
      c.tapLS = c.tapL; c.tapS = c.tap; c.hapS = [c.tapL + 0.01, c.tap + 0.01]; c.okS = c.ok + 0.05;
      c.hairS = c.cut0; c.offS = Math.min(c.cut1, L.s("l18") - 0.09);   /* the clipper is never on under "Poslao sam ti poruku." */
    },
    /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }] */
    sfx: [
      /* two bend over the phone: one jacket; then the ping, alone; the old seat creaks as three jump */
      ["bendS", "dl/495390.mp3", 5.16, 0.36, -21, { fi: 0.03, fo: 0.18, hp: 140, pan: -0.1 }],
      ["pingS", "dl/571512-clean.wav", 0.022, 0.36, -13, { fi: 0.002, fo: 0.06, pan: 0.05, env: [[0, 0], [0.1, 0], [0.29, -26], [0.36, -40]] }],
      ["jumpS", "dl/434334.mp3", 49.73, 0.3, -17, { ph: 1, fi: 0.01, fo: 0.16, hp: 90, pan: -0.05 }],
      ["opnS", "dl/718692.mp3", 0.47, 0.18, -12, { ph: 1, fo: 0.08, pan: 0.05 }],
      /* the two sink back into their seats: dull and quiet, under the sigh, over before the horn */
      ["fallS", "dl/397847.mp3", 58.85, 0.28, -20, { fi: 0.01, fo: 0.12, hp: 70 }],
      /* THE HORN: a Skoda Fabia, from his forehead to the cut (8 ms fade, no click) */
      ["hornS", "dl/871628-long.wav", HORN, (c) => (c.shop - c.horn) / sp(), -7, { fi: 0.0005, fo: 0.008 }],
      /* Kenan's phone on the wooden shelf: eight different real short buzzes, one per new message; it steps back under the talking but never stops */
      ["bzA", "dl/708216.mp3", [0.09, 1.31, 2.55, 7.5], 0.3, -9, { fi: 0.004, fo: 0.05, hp: 110, pan: 0.2 }],
      ["bzB", "dl/708216.mp3", [3.79, 5.04, 8.74, 1.31, 2.55], 0.3, -19, { fi: 0.01, fo: 0.06, hp: 110, pan: 0.2 }], ["bzP", "dl/708216.mp3", 6.27, 0.3, -13, { fi: 0.006, fo: 0.06, hp: 110, pan: 0.2 }],
      /* the link, "Zakaži", Zakazano */
      ["tapLS", "dl/718692.mp3", 0.47, 0.18, -11, { ph: 1, fo: 0.08, pan: 0.08 }], ["tapS", "dl/718692.mp3", 0.47, 0.18, -11, { ph: 1, fo: 0.08, pan: 0.08 }],
      ["hapS", "haptic.wav", 0, 0.1, -21, { fi: 0.001, fo: 0.04, pan: 0.08 }], ["okS", "dl/815289.mp3", 0.095, 0.075, -15, { fi: 0.002, fo: 0.02, pan: 0.08 }],
      /* the clipper goes over his head, its own switch ends it */
      ["hairS", "dl/662311.mp3", 16.86, (c) => (c.offS - c.cut0) / sp() + 0.01, -12, { fi: 0.03, fo: 0.012, hp: 180, pan: 0.05 }], ["offS", "dl/424985.mp3", 1.829, 0.16, -14, { ph: 1, fi: 0.001, fo: 0.08, hp: 320, pan: 0.05 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
