/* episodes/zvuk-sound.js: every sound of v2. No music bed, no room tone: voices, silence, one effect per event. The only music is a thing in the story: his song out of the wall, until his thumb stops it. Files and licences: source/sounds.md. */
Object.assign(window.Z, {
  xcues: (c) => { c.mus = 0; c.tp = [c.pause - 0.03, c.play]; c.in1 = [c.budIn - 0.02, c.budIn + 0.05]; c.hitS = c.hit - 0.01;
    const keys = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.25 * Math.sin(i * 7.3))) / n); c.ky = [...keys(c.ty, c.tyE, 13), ...keys(c.ty2, c.tyE2, 12)]; c.snd = [c.sent, c.sent2];
    c.pf = [c.lol + 0.16, c.cry + 0.2, c.cutF + 0.1]; c.pf2 = [c.love + 0.86, c.cutF + 0.62]; c.laA = c.lol2 - 0.02; c.laB = c.lol2 + 0.06; c.laC = c.ear + 0.1; c.laD = c.ear + 0.2; c.laG = c.cry + 0.5; c.xs = [c.x1 - 0.02, c.x1 + 0.4]; c.slp = [c.hd + 0.06, c.ey + 0.08]; c.sld = c.slide + 0.05; c.out = c.b; c.dng = c.cutS + 0.12; c.b1 = c.boom; c.b2 = c.boom + 0.05; c.b3 = c.boom + 0.1; c.b4 = c.boom + 0.02; },
  sfx: [
    ["mus", "own/muz.wav", 0, 2.2, -12, { fi: 0.001, fo: 0.05, pan: -0.3 }],
    ["tp", "tap.wav", 0, 0.07, -9, { fi: 0.0005, fo: 0.02 }],
    ["in1", "click-soft.mp3", 0.034, 0.08, -14, { fi: 0.0005, fo: 0.03 }],
    ["hitS", "own/hit.wav", 0, 0.5, -7, { fi: 0.001, fo: 0.1, pan: -0.1 }],
    ["ky", "key-press.mp3", 0.064, 0.07, -9, { fi: 0.0005, fo: 0.03, ph: 1 }],
    ["snd", "pop.mp3", 0.104, 0.14, -14, { fi: 0.0005, fo: 0.04 }],
    ["pf", "own/pf1.wav", 0, 0.34, -17, { fi: 0.002, fo: 0.05, pan: 0.2 }], ["pf2", "own/pf2.wav", 0, 0.4, -17, { fi: 0.002, fo: 0.05, pan: -0.25 }],
    ["laA", "dl/44884.mp3", 73.91, 1.9, -15, { fo: 0.4, pan: 0.2 }], ["laB", "dl/859265.mp3", 7.88, 2.0, -17, { fo: 0.5, pan: -0.3 }],
    ["laC", "dl/859265.mp3", 12.65, 1.5, -14, { fi: 0.02, fo: 0.4, pan: -0.2 }], ["laD", "dl/413666.mp3", 48.69, 1.5, -16, { fo: 0.4, pan: 0.3 }],
    ["laG", "dl/44884.mp3", 83.38, 1.3, -22, { fi: 0.01, fo: 0.4, pan: 0.2 }],
    ["xs", "whoosh-short.mp3", 0.1, 0.16, -20, { fi: 0.01, fo: 0.08 }],
    ["slp", "dl/394026.mp3", 1.0, 0.14, -15, { fi: 0.002, fo: 0.06 }],
    ["sld", "dl/394026.mp3", 2.0, 0.3, -14, { fi: 0.03, fo: 0.08, hp: 250 }],
    ["thump", "thud.wav", 0, 0.3, -9, { fi: 0.001, fo: 0.1 }],
    ["out", "pop.mp3", 0.104, 0.12, -19, { fi: 0.0005, fo: 0.04 }],
    ["dng", "own/hit.wav", 0, 0.4, -15, { fi: 0.001, fo: 0.15 }],
    ["b1", "dl/44884.mp3", 73.91, 1.9, -10, { fo: 0.4, pan: 0.15 }], ["b2", "dl/859265.mp3", 7.88, 2.7, -11, { fo: 0.6, pan: -0.4 }], ["b3", "dl/413666.mp3", 48.69, 3.2, -12, { fo: 0.8, pan: 0.45 }], ["b4", "dl/450528.mp3", 24.3, 2.3, -12, { fi: 0.03, fo: 0.6, pan: -0.1 }],
  ],
  duck: 5, mute: null, clipsrc: { near: ["dl/655747.mp3", 1.2, 2.4, 0.94] }, clip: (c) => [[c.on2, c.off2, -13, "near"]], rides: () => [], beds: () => [], rooms: () => [],
});
