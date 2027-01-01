/* episodes/ana-sound.js: every sound of the film. No music, NO BED, no room tone (owner 2026-12-29): voices, silence, one clear effect per event. duck 0: the levels are the real ones. Files and licences: source/sounds.md.
   ph = the loud part of the file sits on the cue, however long its lead-in is. Silent on purpose: the blood leaving his face, her steps, and the moment before the last line. */
(() => {
  const SP = 1.2, D = (a, b, x = 0) => (c) => (c[b] - c[a]) / SP + x;
  Object.assign(window.Z, {
    xcues: (c) => { c.pat = c.slap; c.smack = c.kiss + 0.12; c.peel = c.off - 0.22; c.flap = c.run + 0.02; c.feet = c.run + 0.1; c.bell = c.run + 0.56; c.fall = c.run + 0.74; },
    sfx: [
      ["bzE", "masinica-off.wav", 0, 0.07, -19, { fi: 0.0005, fo: 0.02, lp: 5000 }],
      /* his palm on the bald head, just in time */
      ["pat", "dl/393899.mp3", 0.45, 0.24, -9, { fi: 0.001, fo: 0.1, lp: 5200, ph: 1 }],
      /* the one stroke, as long as the line is drawn */
      ["L0", "es/marker.mp3", 0.03, D("L0", "L1", 0.03), -13, { fi: 0.03, fo: 0.05, pan: -0.05 }],
      ["smack", "es/kiss.mp3", 0.08, 0.2, -11, { fi: 0.004, fo: 0.05, ph: 1 }],
      ["peel", "es/peel.mp3", 0.2, 0.36, -7, { fi: 0.01, fo: 0.06, pan: -0.1, ph: 1 }],
      /* gone: the cape snaps, four steps, the bell on the door, the cape comes down */
      ["flap", "dl/263454.mp3", 5.1, 0.34, -7, { fi: 0.002, fo: 0.08, hp: 150, ph: 1 }],
      ["feet", "es/run.mp3", 1.34, 0.62, -12, { fi: 0.004, fo: 0.2, hp: 120, pan: 0.35, env: [[0, 0], [0.3, -3], [0.62, -12]] }],
      ["bell", "dl/325191.mp3", 7.24, 0.7, -16, { fi: 0.002, fo: 0.3, pan: 0.5, ph: 1 }],
      ["fall", "dl/263454.mp3", 4.0, 0.34, -16, { fi: 0.02, fo: 0.12, hp: 150, lp: 6000 }],
    ],
    duck: 0, mute: null, clipsrc: { m: ["masinica.wav", 0.3, 6.8, 1] }, clip: () => [],
    /* the clipper, one take: on, three bites into the hair (lower and louder), over the top, far away behind her */
    rides: (c) => [["m", [[c.bz, -22, 1.03], [c.b1 - 0.02, -20, 1.02], [c.b1 + 0.1, -17, 1.02],
      ...[c.s1, c.s2, c.s3].flatMap((s) => [[s + 0.14, -17.5, 1.03], [s + 0.26, -15, 0.94], [s + c.sD - 0.04 + (s === c.s3 ? 0.26 : 0), -15, 0.93], [s + c.sD + 0.06 + (s === c.s3 ? 0.26 : 0), -17.5, 1.03]]),
      [c.crest, -18, 1.03], [c.land, -23, 1.02], [c.bzE, -24, 1.02]], 0]],
    beds: () => [], rooms: () => [],
  });
})();
