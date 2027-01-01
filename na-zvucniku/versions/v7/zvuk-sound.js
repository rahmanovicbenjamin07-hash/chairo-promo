/* episodes/zvuk-sound.js: every sound of v4. No music bed, no room tone: voices, silence, one effect per event. The only music is a thing in the story: HIS song out of the wall (the owner's file), until his thumb stops it. No noise sounds (cloth, air, "pff"): in v2 the owner heard "walking on grass". Files and licences: source/sounds.md. */
Object.assign(window.Z, {
  xcues: (c) => { c.mus = 0; c.mus2 = c.again; c.tp = [c.pause - 0.03, c.again - 0.02, c.play, c.tap2, c.tap3]; c.in1 = [c.budIn - 0.02, c.budIn + 0.05]; c.hitS = c.hit - 0.01; c.lg1 = c.lol2 - 0.02; c.lg2 = c.back; c.lg3 = c.gl; c.out = c.b; c.dng = c.cutS + 0.1; c.b1 = c.boom; c.b2 = c.boom + 0.05; c.b3 = c.boom + 0.1; c.b4 = c.boom + 0.02; },
  sfx: [
    ["mus", "own/song1.wav", 0, 3, -5, { fi: 0.001, fo: 0.02, pan: -0.2, env: (c) => [[0, 0], [0.38, 0], [0.44, -3.5], [c.cutA / 1.2, -3.5], [c.cutA / 1.2 + 0.1, 0]] }], ["mus2", "own/song2.wav", 0, 6, -5, { fi: 0.001, fo: 0.02, pan: -0.2 }],
    ["tp", "tap.wav", 0, 0.07, -9, { fi: 0.0005, fo: 0.02 }],
    ["in1", "click-soft.mp3", 0.034, 0.08, -14, { fi: 0.0005, fo: 0.03 }],
    ["hitS", "own/hit.wav", 0, 0.5, -7, { fi: 0.001, fo: 0.1, pan: -0.1 }],
    ["lg1", "own/laugh1.wav", 0, 5, -8, { fi: 0.001, fo: 0.005 }], ["lg2", "own/laugh2.wav", 0, 3, -9, { fi: 0.001, fo: 0.02 }], ["lg3", "own/laugh3.wav", 0, 3, -12, { fi: 0.001, fo: 0.02 }],
    ["bl", "own/laugh4.wav", 0, 6, -12, { fi: 0.001, fo: 0.02 }],   /* the two next to Dino */
    ["out", "pop.mp3", 0.104, 0.12, -19, { fi: 0.0005, fo: 0.04 }],
    ["dng", "own/hit.wav", 0, 0.4, -15, { fi: 0.001, fo: 0.15 }],
    ["b1", "dl/44884.mp3", 73.91, 1.9, -10, { fo: 0.4, pan: 0.15 }], ["b2", "dl/859265.mp3", 7.88, 2.7, -11, { fo: 0.6, pan: -0.4 }], ["b3", "dl/413666.mp3", 48.69, 3.2, -12, { fo: 0.8, pan: 0.45 }], ["b4", "dl/450528.mp3", 24.3, 2.3, -12, { fi: 0.03, fo: 0.6, pan: -0.1 }],
  ],
  duck: 9, mute: null, clipsrc: { near: ["dl/655747.mp3", 1.2, 2.4, 0.94] }, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
});
