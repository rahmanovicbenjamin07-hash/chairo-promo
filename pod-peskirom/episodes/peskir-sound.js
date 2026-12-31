/* episodes/peskir-sound.js: every sound of the film. No music, NO BED, no room tone (owner 2026-12-29: "make it silent, where needed put sfe"): voices, silence, one clear effect per event. duck 0: the levels are the real ones. Files and licences: source/sounds.md.
   The hits are placed so that they are HEARD on their cue: ph = the loud part of the file sits on the cue, however long its lead-in is. */
(() => {
  Object.assign(window.Z, {
    xcues: (c) => {
      /* the key slides out at c.key and needs 0.35 s to the floor: the hit falls into the breath between "auto." and "Nemoj" */
      c.keyH = c.key + 0.35; c.wet = c.laid - 0.1; c.clI = c.weave - 0.12; c.clO = c.weave2; c.brth = c.inD + 0.05; c.jolt = c.up;
      c.spr = [c.psst + 0.01, c.psst + 0.25]; c.snf = c.sniff + 0.14; c.thumb = [c.tapH, c.tapD]; c.png = [c.n1, c.n2]; c.sq = c.slip + 0.1; c.bel = c.bell; c.lat = c.door; c.sl1 = c.slaps[0]; c.sl2 = c.slaps[1]; c.sl3 = c.slaps[2]; },
    sfx: [
      ["keyH", "es/keys.mp3", 0, 0.34, -6, { fi: 0.0005, fo: 0.05, pan: 0.25 }],
      ["wet", "es/wetsquish.mp3", 0.02, 0.3, -11, { fo: 0.06, pan: 0.2, q: 0.86, lp: 5200, ph: 1 }],
      /* through the cloth: one jacket whoosh, the same piece twice. In: it closes behind us (dull); out: it opens (bright) */
      ["clI", "dl/495390.mp3", 6.24, 0.4, -6, { fi: 0.03, fo: 0.12, hp: 150, lp: 3500, q: 0.85, ph: 1 }],
      ["clO", "dl/495390.mp3", 6.24, 0.4, -8, { fi: 0.03, fo: 0.12, hp: 220, ph: 1 }],
      /* he breathes in and does not breathe out again */
      ["brth", "es/gasp.mp3", 0.02, 0.34, -13, { fi: 0.02, fo: 0.05, lp: 4200, pan: 0.05 }],
      ["jolt", "es/leather.mp3", 0, 0.34, -11, { fi: 0.002, fo: 0.14, pan: -0.25 }],
      ["spr", "es/spray.mp3", 0.03, 0.17, -8.5, { fi: 0.002, fo: 0.03, pan: 0.3, lp: 9000 }],
      ["snf", "es/sniff.mp3", 0.72, 0.32, -9, { fi: 0.01, fo: 0.04, pan: -0.25, ph: 1 }],
      ["rip", "dl/263454.mp3", 0.77, 0.27, -4, { fi: 0.002, fo: 0.05, hp: 170, pan: -0.3, ph: 1 }],
      ["rip2", "dl/263454.mp3", 4.04, 0.3, -4, { fi: 0.002, fo: 0.05, hp: 170, pan: 0.3, ph: 1 }],
      ["thumb", "tap.wav", 0, 0.07, -10, { fi: 0.0005, fo: 0.02 }],
      ["png", "dl/571512-clean.wav", 0.022, 0.42, -13.5, { fi: 0.002, fo: 0.08, env: [[0, 0], [0.14, 0], [0.42, -30]] }],
      ["sq", "es/fingersqueak.mp3", 0.03, 0.12, -11, { fi: 0.002, fo: 0.04, q: 1.25, ph: 1 }],
      ["lat", "dl/658816.mp3", 0.15, 0.36, -15, { fi: 0.01, fo: 0.12, pan: 0.45, ph: 1 }],
      ["bel", "dl/325191.mp3", 7.24, 0.78, -9, { fi: 0.002, fo: 0.2, pan: 0.45, ph: 1 }],
      /* three towels, three slaps: one recording, three pitches */
      ["sl1", "es/wetdrop.mp3", 0.1, 0.16, -8, { fi: 0.002, fo: 0.05, pan: -0.35, ph: 1 }], ["sl2", "es/wetdrop.mp3", 0.1, 0.16, -8, { fi: 0.002, fo: 0.05, pan: 0.35, q: 1.1, ph: 1 }], ["sl3", "es/wetdrop.mp3", 0.1, 0.16, -7, { fi: 0.002, fo: 0.05, q: 0.9, ph: 1 }],
    ],
    /* the towel over the ear, only while the camera is under the cloth: [s, muffled, inside]. Inside = Haris in his own towel; muffled = the same voice from under Dino's. Open again when the cloth lets us out */
    veil: (c) => [[0, 0, 0], [c.weave - 0.16, 0, 0], [c.inH - 0.06, 0, 1], [c.go + 0.12, 0, 1], [c.inD - 0.3, 1, 0], [c.weave2 - 0.06, 1, 0], [c.weave2 + 0.1, 0, 0], [999, 0, 0]],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
