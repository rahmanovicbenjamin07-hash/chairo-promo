/* episodes/zgrada-sound.js: every sound. No music, no bed (owner): voices, silence, one clear effect per event; the only layered ones are the three landings. Sources: source/sounds.md. */
(() => {
  const D = (a, b) => (c) => (c[b] - c[a]) / (window.Z.speed || 1), arr = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d);
  Object.assign(window.Z, {
    xcues: (c, L) => {
      c.xWob = [c.wob, c.wob + 0.16]; c.xGo = c.g0 - 0.02; c.xClunk = c.g0 - 0.1; c.xStop = c.f20 + 0.45; c.xUp = c.up0; c.xDing = c.up1 - 0.04; c.xStep = c.step + 0.3;
      c.xCr1 = [c.crack1, c.crack1 + 0.22, c.crack1 + 0.4]; c.xCr2 = [c.crack2, c.crack2 + 0.14]; c.xCr3 = [c.crack3 + 0.35, c.crack3 + 0.7, c.dive + 0.1]; c.xF1 = c.fall1; c.xF2 = c.fall2;
      c.xL1 = c.land1; c.xL2 = c.land2; c.xL3 = c.crash; c.xR1 = c.land1 + 0.1; c.xR2 = c.land2 + 0.1; c.xCup = c.cup; c.xMug = c.crash + 0.42;
      c.xLa = arr(c.home + 0.02, 1, 0); c.xRise = [c.crash + 0.42, c.crash + 0.56, c.crash + 0.7]; c.xPt = [c.point, c.point + 0.13, c.point + 0.26]; c.xHeal = c.heal0; c.xHe = c.heal1 - 0.02;
      c.xPh = c.phone - 0.3; c.xW = [c.wheel0 + 0.25]; c.xTap = c.tap; c.xOk = c.done + 0.05; c.xPd = c.phDn; c.xSl = c.sl0 + 0.05; c.xCl = c.clack; c.xD2 = c.ding2; c.xHo = c.hOff + 0.38; c.xGrab = c.hOff - 0.06; c.xSt2 = c.sit + 0.3; c.xC4 = c.crack4; c.xHn = c.hOn + 0.17; c.xPull = c.out0; c.xNe = c.ne - 0.01; c.o1s = L.s("o1");
    },
    sfx: [
      /* the lift: a clunk when it starts, a clunk when it stops; the way up is one short motor */
      ["xClunk", "dl/447922.mp3", 0, 0.3, -17, { q: 0.8, fo: 0.1, pan: 0.2 }], ["xStop", "dl/447922.mp3", 0, 0.3, -19, { q: 0.9, fo: 0.1, pan: 0.2 }], ["candle", "tick.wav", 0, 0.08, -20, { pan: -0.2 }],
      ["xWob", "dl/542330.mp3", 0.42, 0.24, -13, { fo: 0.12, vary: 1, q: 0.8 }], ["wob", "impact-bass-1.mp3", 0, 0.4, -15, { fo: 0.25 }], ["bang", "dl/658816.mp3", 0.08, 0.6, -5, { fo: 0.25, room: 0.25 }], ["xUp", "dl/439247.mp3", 7.2, D("xUp", "xDing"), -12, { fi: 0.02, fo: 0.05, q: 1.35 }], ["xDing", "dl/bell-ding.wav", 0, 0.7, -13, { fo: 0.4, pan: 0.2 }], ["xStep", "dl/581278.mp3", 0.28, 0.25, -20, { fo: 0.1, pan: 0.2 }],
      /* the floor cracks, then gives way */
      ["xCr1", "dl/542330.mp3", 0.42, 0.24, -11, { fo: 0.12, vary: 1 }], ["xCr2", "dl/542330.mp3", 0.42, 0.24, -10, { fo: 0.12, vary: 1 }], ["xCr3", "dl/542330.mp3", 0.42, 0.24, -13, { fo: 0.12, vary: 1 }], ["xF1", "dl/802595.mp3", 1.95, 0.4, -9, { fo: 0.1 }], ["xF2", "dl/802595.mp3", 2.95, 0.42, -9, { fo: 0.1 }],
      ["xL1", "dl/426021.mp3", 1.38, 0.9, -4, { fo: 0.5, lp: 6500 }], ["xL1", "impact-bass-1.mp3", 0, 0.7, -8, { fo: 0.4 }], ["xR1", "dl/418861.mp3", 0.5, 0.6, -15, { fo: 0.35 }],
      ["xCup", "dl/235573.mp3", 7.62, 0.35, -9, { fo: 0.15, pan: -0.4 }],
      ["xL2", "dl/592388.mp3", 0.36, 0.95, -4, { fo: 0.5, lp: 7000 }], ["xL2", "impact-bass-1.mp3", 0, 0.7, -7, { fo: 0.4, q: 0.9 }], ["xR2", "dl/567249.mp3", 1.12, 0.9, -13, { fo: 0.5 }],
      /* the quiet table */
      ["plop1", "dl/257349.mp3", 1.08, 0.3, -6, { fo: 0.1, pan: -0.2 }], ["plop2", "dl/257349.mp3", 1.58, 0.3, -5, { fo: 0.1, pan: -0.2 }], ["scream", "scream.wav", 0, D("scream", "crash"), -7, { fo: 0.02 }],
      ["xL3", "dl/426021.mp3", 1.38, 1.9, -1.5, { fo: 1 }], ["xL3", "dl/592388.mp3", 0.36, 1.6, -4, { fo: 0.9 }], ["xL3", "impact-bass-1.mp3", 0, 1, -4, { fo: 0.5, q: 0.8 }], ["xL3", "dl/567249.mp3", 0, 1.2, -9, { fo: 0.7 }], ["xMug", "dl/235573.mp3", 4.02, 0.4, -14, { fo: 0.2, pan: 0.3 }],
      ["xRise", "dl/418861.mp3", 0.55, 0.22, -19, { fi: 0.02, fo: 0.1, vary: 1 }], ["xPt", "whoosh-short.mp3", 0, 0.2, -9, { fo: 0.08, q: 1.25, vary: 1 }], ["self", "whoosh-short.mp3", 0, 0.25, -25, { fo: 0.1, q: 1.3 }], ["bonk", "dl/59317.mp3", 11.28, 0.8, -4, { fo: 0.5, room: 0.15 }],
      /* everything backwards, then shut */
      ["xHeal", "heal.wav", 0.13, D("heal0", "heal1"), -14, { fi: 0.1, fo: 0.02 }], ["xHe", "dl/447922.mp3", 0, 0.35, -9, { fo: 0.1 }],
      ["xPh", "whoosh-short.mp3", 0, 0.3, -24, { fo: 0.1 }], ["xW", "tick.wav", 0, 0.08, -15, {}], ["xTap", "click-soft.mp3", 0, 0.12, -11, {}], ["xOk", "chime.mp3", 0.39, 0.7, -3, { fo: 0.4 }],
      /* the drawer */
      ["xSl", "dl/188204.mp3", 17.2, D("xSl", "clack"), -9, { fi: 0.12, fo: 0.03, q: 0.55, lp: 3500, pan: 0 }], ["xCl", "dl/658816.mp3", 1.84, 0.5, -6, { fo: 0.25, q: 0.85 }], ["xCl", "impact-bass-1.mp3", 0, 0.4, -15, { fo: 0.25 }],
      ["xD2", "dl/bell-ding.wav", 0, 0.6, -16, { fo: 0.4, pan: 0.2 }], ["xHo", "dl/274457.mp3", 0.18, 0.3, -13, { fo: 0.12, pan: -0.1 }], ["xSt2", "dl/581278.mp3", 0.28, 0.25, -21, { fo: 0.1, pan: 0.3 }],
      ["xC4", "dl/542330.mp3", 0.42, 0.3, -9, { fo: 0.15 }], ["xHn", "dl/274457.mp3", 0.18, 0.2, -8, { fo: 0.08, pan: -0.3 }],
      ["xNe", "ne.wav", 0, 1.3, -8, { fo: 0.4 }],
    ],
    duck: 0, mute: null, clipsrc: {}, clip: () => [], rides: () => [], beds: () => [], rooms: () => [],
  });
})();
