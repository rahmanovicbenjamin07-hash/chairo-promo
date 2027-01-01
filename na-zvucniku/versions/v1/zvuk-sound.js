/* episodes/zvuk-sound.js: every sound of the film. No music bed, no room tone: voices, silence, one effect per event. The only music is a thing in the story: 1.6 s out of the wall, until his thumb stops it. Files and licences: source/sounds.md. Levels = peak in dB. */
Object.assign(window.Z, {
  xcues: (c) => { c.mus = 0; c.tp = [c.pause - 0.03, c.play]; c.in1 = c.budIn - 0.02; c.sh1 = [c.tap + 0.1, c.tap + 0.3]; c.run1 = c.ken - 0.1; c.run2 = c.on2; c.sld = c.slide + 0.06; c.out = [c.b1, c.b2]; c.lp = c.lay + 0.02; c.cone = c.got - 0.02; },
  sfx: [
    ["mus", "own/muz.wav", 0, 1.95, -13, { fi: 0.001, fo: 0.05, pan: -0.3, env: [[0, 4], [0.1, 0], [3, 0]] }],
    ["tp", "tap.wav", 0, 0.07, -9, { fi: 0.0005, fo: 0.02, pan: -0.2 }],
    ["in1", "click-soft.mp3", 0, 0.12, -17, { fi: 0.0005, fo: 0.03 }],
    ["go", "own/ride.wav", 0, 3, -8, { fi: 0.01, fo: 0.01, pan: -0.15 }],
    ["hit", "own/hit.wav", 0, 0.5, -6, { fi: 0.001, fo: 0.1, pan: -0.1 }],
    ["sh1", "dl/394026.mp3", 1.0, 0.12, -19, { fi: 0.003, fo: 0.05, lp: 2600, ph: 1 }],
    ["run1", "own/die.wav", 0, 3, -15, { fi: 0.01, fo: 0.02, pan: 0.15 }],
    ["sld", "dl/394026.mp3", 2.0, 0.3, -15, { fi: 0.03, fo: 0.08, hp: 250 }],
    ["thump", "thud.wav", 0, 0.3, -9, { fi: 0.001, fo: 0.1 }],
    ["out", "pop.mp3", 0, 0.14, -15, { fi: 0.0005, fo: 0.04, q: 0.9 }],
    ["lp", "own/lap.wav", 0, 0.16, -17, { fi: 0.001, fo: 0.05 }],
    ["cone", "own/hit.wav", 0, 0.3, -14, { fi: 0.001, fo: 0.1, pan: -0.2 }],
  ],
  duck: 4, mute: null, clipsrc: { near: ["dl/655747.mp3", 1.2, 2.4, 0.94] }, clip: (c) => [[c.on2, c.off2, -15, "near"]], rides: () => [], beds: () => [], rooms: () => [],
});
