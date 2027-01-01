/* episodes/ana-sound.js: every sound of the film. No music, NO BED, no room tone (owner 2026-12-29): voices, silence, one clear effect per event. Since v5 (owner: "we need some more sound effects or something for tension building") the secret has its own sounds: a low hit per letter, a heart under the whispering, her steps and a build-up while he draws, and the same once more, bigger, before the last line. Every build-up is cut dead, and then it is silent. duck 0: the levels are the real ones. Files and licences: source/sounds.md.
   ph = the loud part of the file sits on the cue, however long its lead-in is. drv = driven, so that a small phone speaker plays the low sounds too (60 Hz alone is silent there). Silent on purpose: ANA before the hand lands, "Ništa!", and the quarter of a second before the last line. */
(() => {
  const SP = 1.2, D = (a, b, x = 0) => (c) => (c[b] - c[a]) / SP + x;
  Object.assign(window.Z, {
    xcues: (c, L) => {
      c.dum = [c.s1, c.s2, c.s3].map((v) => v + 0.3);
      /* the heart: [first beat, last, pause between two beats at the start, at the end] (film seconds); lub and dub are two cuts of one real beat */
      const beats = (a, b, p0, p1) => { const o = []; let t = a; while (t < b) { o.push(t); t += SP * (p0 + (p1 - p0) * Math.min(1, (t - a) / (b - a))); } return o; }, dub = (v, d) => v.map((t) => t + d * SP);
      c.hA = beats(c.f1 + 0.1, L.s("l9") - 0.25, 0.86, 0.72); c.hA2 = dub(c.hA, 0.27); c.hB = beats(c.b2 + 0.04, c.rev - 0.2, 0.5, 0.36); c.hB2 = dub(c.hB, 0.19); c.hC = beats(c.off + 0.34, c.sum - 0.2, 0.44, 0.27); c.hC2 = dub(c.hC, 0.15);
      c.walk = [0, 1, 2, 3].map((n) => c.b2 + 0.212 + 0.4245 * n).filter((v) => v < c.arr + 0.02); c.rise = c.rev - 1.16 * SP; c.rise2 = c.sum + 0.05 - 1.02 * SP; c.hit = c.off; c.boom = c.ko;
      c.pat = c.slap; c.smack = c.kiss + 0.12; c.peel = c.off - 0.22; c.flap = c.run + 0.02; c.feet = c.run + 0.1; c.bell = c.run + 0.56; c.fall = c.run + 0.66; },
    sfx: [
      ["bzE", "masinica-off.wav", 0, 0.07, -19, { fi: 0.0005, fo: 0.02, lp: 5000 }],
      /* his palm on the bald head, just in time */
      ["pat", "dl/393899.mp3", 0.45, 0.24, -9, { fi: 0.001, fo: 0.1, lp: 5200, ph: 1 }],
      /* A, N, A: the same low drum, each one harder */
      ["dum", "es/taiko.mp3", 0, 0.62, -14, { fi: 0.001, fo: 0.3, drv: 2.5, hp: 55, step: 2.5 }],
      /* the heart: under the whispering, faster while he draws, fastest before she understands */
      ["hA", "es/heart.mp3", 0.05, 0.26, -20, { fi: 0.004, fo: 0.1, drv: 9, hp: 150 }], ["hA2", "es/heart.mp3", 0.47, 0.24, -23, { fi: 0.004, fo: 0.1, drv: 9, hp: 150 }],
      ["hB", "es/heart.mp3", 0.05, 0.22, -18, { fi: 0.004, fo: 0.08, drv: 9, hp: 150, step: 1 }], ["hB2", "es/heart.mp3", 0.47, 0.2, -21, { fi: 0.004, fo: 0.08, drv: 9, hp: 150, step: 1 }],
      ["hC", "es/heart.mp3", 0.05, 0.2, -12, { fi: 0.004, fo: 0.06, drv: 9, hp: 150, step: 1.2 }], ["hC2", "es/heart.mp3", 0.47, 0.16, -15, { fi: 0.004, fo: 0.05, drv: 9, hp: 150, step: 1.2 }],
      /* her steps to the chair, nearer and nearer */
      ["walk", "es/steps.mp3", [4.02, 4.58, 5.1, 5.6], 0.3, -20, { fi: 0.004, fo: 0.1, hp: 90, pan: -0.25, ph: 1, step: 2.5 }],
      /* strings that climb: cut dead when the hand goes away / when she has read it */
      ["rise", "es/strings.mp3", 2.6, 1.16, -19, { fi: 0.05, fo: 0.012, hp: 300, env: [[0, -14], [0.7, -5], [1.16, 0]] }],
      ["rise2", "es/strings.mp3", 4.56, 1.02, -10, { fi: 0.03, fo: 0.008, hp: 300, env: [[0, -12], [0.6, -4], [1.02, 0]] }],
      /* the L is on her cheek, ANA on his head; and the floor under the shout */
      ["hit", "es/taiko.mp3", 0, 1.1, -9, { fi: 0.001, fo: 0.6, drv: 4, hp: 80 }],
      ["boom", "es/boom.mp3", 0.04, 0.9, -13, { fi: 0.001, fo: 0.5, drv: 3, hp: 50, lp: 900 }],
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
    rides: (c) => [["m", [[c.bz, -22, 1.03], [c.b1 - 0.02, -20, 1.02], [c.b1 + 0.04, -17, 1.02], [c.q0 + 0.06, -15, 0.96], [c.q0 + c.qD, -15, 0.95],
      ...[c.s1, c.s2, c.s3].flatMap((s) => [[s + 0.02, -17.5, 1.03], [s + 0.14, -15, 0.94], [s + c.sD - 0.04, -15, 0.93]]),
      [c.q4 + 0.02, -17, 1.02], [c.q4 + 0.1, -15, 0.95], [c.bald - 0.02, -15, 0.96], [c.bzE, -18, 1.02]], 0]],
    beds: () => [], rooms: () => [],
  });
})();
