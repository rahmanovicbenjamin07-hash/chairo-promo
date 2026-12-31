/* episodes/sata-sound.js: every sound. No music, NO BED (owner 2026-12-29), the rain is silent: voices, silence, one clear effect per event. The number after the length = the peak in dB. Sources: source/sounds.md. duck 0: levels are the real ones. */
(() => {
  const D = (a, b, x = 0) => (c) => (c[b] - c[a] + x) / (window.Z.speed || 1);   /* story seconds → seconds of sound */
  Object.assign(window.Z, {
    xcues: (c, L) => { c.xSn = c.snip; c.xT1 = c.m1 + 0.05; c.xT2 = c.m2 + 0.05; c.xT3 = c.days; c.xSl = c.slip + 0.1; c.xPl = c.plop - 0.03; c.xPt = c.plop - 0.01; c.xBus = c.bus; c.xWv = c.wave + 0.02; c.xDo = c.dopen - 0.02; c.xUm = c.fold - 0.04; c.xD1 = c.dad - 0.04; c.xSp = c.splat - 0.03; c.xTh = c.splat - 0.01; c.xCr = c.splat + 0.26;
      c.xDi = c.ding; c.xSc = c.run - 0.02; c.xD2 = c.open6 - 0.05; c.xRi = c.c8 - 1.65 * (window.Z.speed || 1); c.xHa = (c.days + c.daysE) / 2; c.xPi = c.ping; },
    sfx: [
      ["xSn", "masinica.wav", 0, D("xSn", "m1", 0.1), -23, { fi: 0.002, fo: 0.03, pan: -0.2 }],
      /* the hands of the clock run: the same ticking in every move */
      ["xT1", "es/ticks.mp3", 0, D("m1", "m1e", -0.1), -19, { fi: 0.03, fo: 0.12 }], ["xT2", "es/ticks.mp3", 0, D("m2", "m2e", -0.1), -19, { fi: 0.03, fo: 0.12 }], ["xT3", "es/ticks.mp3", 0, D("days", "daysE"), -18, { fi: 0.03, fo: 0.12 }],
      ["xSl", "es/splat.mp3", 1.03, 0.3, -17, { fi: 0.05, fo: 0.1, pan: -0.1 }], ["xPl", "es/splat.mp3", 0.57, 0.42, -5, { fi: 0.002, fo: 0.1, pan: -0.15 }], ["xPt", "thud.wav", 0, 0.35, -15, { fo: 0.15, pan: -0.15 }],
      ["xBus", "es/bus.mp3", 19.15, 1.9, -8, { fi: 0.12, fo: 0.4, pan: 0.1 }], ["xWv", "es/wave.mp3", 0.19, 1.15, -7, { fi: 0.004, fo: 0.35, pan: -0.1 }], ["xDo", "es/busdoor.mp3", 0.12, 0.55, -10, { fi: 0.003, fo: 0.15, pan: 0.2 }],
      ["xUm", "es/umbrella.mp3", 0.06, 0.36, -13, { fo: 0.06, pan: 0.05 }], ["xD1", "es/door.mp3", 0.24, 0.5, -11, { fo: 0.12, pan: 0.25 }],
      ["xSp", "es/splat.mp3", 0.57, 0.4, -5, { fi: 0.002, fo: 0.1, pan: 0.1 }], ["xTh", "thud.wav", 0, 0.4, -10, { fo: 0.15, pan: 0.1 }], ["xCr", "pop.mp3", 0, 0.12, -13, { fo: 0.04, pan: -0.25 }],
      ["xDi", "es/bell.mp3", 0.04, 1.15, -9, { fi: 0.002, fo: 0.7, pan: 0.2 }], ["xSc", "es/scrape.mp3", 0.45, 0.45, -14, { fi: 0.01, fo: 0.08, pan: -0.25 }],
      ["xD2", "es/door.mp3", 0.24, 0.5, -10, { fo: 0.12, pan: 0.15 }],
      /* the father looks at us, one eye twitches: strings slide up to their peak (2.0 s in the file) and are cut dead with the picture (owner on v4: "some sound effect … to move up the tension") */
      ["xRi", "es/rise.mp3", 0.35, 1.65, -9, { fi: 0.02, fo: 0.012 }],
      ["xHa", "pop.mp3", 0, 0.12, -14, { fo: 0.04, pan: -0.3 }],
      ["xPi", "ping.wav", 0.022, 0.42, -9, { fi: 0.002, fo: 0.08, pan: 0.1 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
