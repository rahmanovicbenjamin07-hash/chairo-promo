/* episodes/nemoj-sound.js: everything we hear except the voices (SPEC.md "SOUND"). NO MUSIC. Hung only on the named moments of nemoj-cues.js; the few offsets are here in xcues. Every file = Freesound CC0 (source/sounds.md); haptic.wav and ring-425.wav are made in this repo.
   What carries it: the sister's spoon and crunching from the first second to the last (SPOON = the same loop the picture draws: spoonQ in nemoj-picture.js; change both together).
   v3 (2026-12-27): the training is the boxer's corner (towel, kneading); from warp to slow the real world is braked like a tape and pulled into the phone, and the scared world comes with a swell and one boom.
   v2: the slow motion is full (three braked shouts, a rising rumble, two turns of the phone), the crash is three bodies one after the other, everything else is less than in v1.
   Buses (tools/audio.py): effects step back `duck` dB under a voice; nd = not ducked; sf = the sister, only `softDuck` dB down under a voice; spk = out of the phone (ringing tone, Kenan's shop, hang-up): one small speaker, one place in the room (`speaker`), never ducked. */
(() => {
  /* her spoonfuls [start, length] = BITES in nemoj-picture.js, the same list, change both together: up out of the bowl at 0, at the mouth 0.22-0.34, back in the bowl 0.54, chewing 0.38-0.94.
     A calm loop of 1.9 s; in the slow motion two full spoonfuls at normal speed, then one more alone in the quiet */
  const bites = (c) => { const B = [], P = 1.9, half = (c.land - c.slow) / 2, q0 = c.slip + 0.04; for (let k = 0; k * P - 0.25 < c.filmEnd + P; k++) { const a = k * P - 0.25; if (a < c.slow - 0.3 || a > q0 + P * 0.9) B.push([a, P]); } B.push([c.slow, half], [c.slow + half, half], [q0, P]); return B.sort((x, y) => x[0] - y[0]); };
  const LV = { far: [0, 0.34], mid: [6, 0.32], near: [7.5, 0.2] };   /* how near she is: dB, pan */
  /* where in the film she is how near; null = no loop there (she isn't in the picture's middle, or she holds the spoon) */
  const near = (c, L) => [[0, "mid"], [c.ins, "far"], [c.hope, "mid"], [c.slow, "near"], [c.land, null], [c.slip, "near"], [c.k11, "mid"], [c.k13 - 0.1, null], [c.k14, "mid"], [c.k15, "far"], [c.crawl, null], [c.app, null], [c.rise, "mid"], [c.look - 0.7, null], [c.look + 1.2, "mid"], [c.cta, null]];
  const at = (tab, t) => { let v = null; for (const [a, n] of tab) if (t >= a) v = n; return v; };
  /* THE TOWEL: seven real snaps out of one recording [where, dB, speed]. Each cut = the air before it (AIR s, growing) and the snap, which lands at the end of a down stroke (fan + k * fanT + 0.22). The order, speed and level change: no machine */
  const TOWEL = [[6.365, 0, 1], [7.22, -1.5, 1.04], [8.175, -2, 0.95], [9.5, -1, 1], [10.63, -2, 0.94], [11.47, -1, 1.05], [12.18, 0, 0.97]], WAY = [0, 3, 5, 1, 6, 2, 4, 0, 3, 5, 1, 6], AIR = 0.26;
  const strokes = (c) => { const T = []; for (let k = 0; c.fan + k * c.fanT + 0.22 < c.table; k++) T.push(c.fan + k * c.fanT); return T; };
  /* THE SLOW MOTION, fling to land. How the three shouts swell: [moment, dB]; they step back under the tiny "Halo?" and are loudest when they hit the floor. from = when this one starts to shout */
  const swell = (from) => (X) => [[X.fling, -13], [X.warp + 0.1, -11], [X.slow - 0.06, -8], [X.slow - 0.01, -17], [X.slow + 0.1, -16], [X.slow + 0.24, -8], [X.h9 - 0.08, -5.5], [X.h9 - 0.01, -22], [X.h9e - 0.17, -21], [X.h9e - 0.06, -7], [X.land - 0.08, -0.5], [X.land, 0]].map(([t, g]) => [t - X[from], g]);
  /* the braked tape: normal speed until the ring starts (warp), slow and deep when the scared world is there (slow), a touch faster again just before the floor. k0 → k */
  const brake = (from, k, k0 = 1) => (X) => [[X.fling, k0], [X.warp, k0], [X.warp + 0.2, k0 * 0.55 + k * 0.45], [X.slow, k], [X.land - 0.5, k * 0.94], [X.land, k * 1.12]].map(([t, v]) => [t - X[from], v]);
  const till = (from) => (X) => X.land - 0.012 - X[from];
  Object.assign(window.Z, {
    xcues: (c, L) => { const s = L.s, e = L.e, tab = near(c, L), D = c.land - c.warp;
      /* the sister: the spoon leaves the bowl (spU), goes back in (spD), she crunches (cr). She crunches only where one sees her or where it is the joke (the one ring), and never into a pause between two lines or into "Harise" (its weak H got lost) */
      const loud = [[0, c.ins - 0.4], [c.table, c.hope], [c.k14, c.hang], [c.k18 + 0.5, c.k19]];
      for (const n in LV) { c["spU_" + n] = []; c["spD_" + n] = []; c["cr_" + n] = []; } c.crS = []; c.spS = []; c.sdS = [];   /* S = the two quick mouthfuls of the slow motion */
      for (const [a, d] of bites(c)) for (const [q, u] of [["spU_", 0.07], ["spD_", 0.52], ["cr_", 0.33]]) { const t = a + u * d, n = t >= 0 && at(tab, t); if (!n) continue; if (d < 1.5) c[{ spU_: "spS", spD_: "sdS", cr_: "crS" }[q]].push(t); else if (q !== "cr_" || loud.some(([x, y]) => t >= x && t < y)) c[q + n].push(t); }
      c.cr_near.push(c.shake - 0.06); c.spU_mid.push(c.look + 1.06);   /* cheeks full; and the only time the spoon stops is when she looks at us */
      /* 1-2: the hand goes into his hair and stays there */
      c.hairS = c.hair + 0.04; c.stuckS = c.stuck; c.stuckT = c.stuck + 0.33;   /* he pulls twice, the second time harder (us2() in the drawing) */
      /* 3-4: the phone over the wood; hands up */
      c.slideS = c.push; c.slideE = c.pushE; c.noS = c.no4 - 0.04;
      /* 4b-7: the boxer's corner: the towel's down strokes (tw0, tw1, …), hands kneading a hoodie, the sheet of paper in the wind now and then; the sleeve when the hand goes up */
      const ST = strokes(c); WAY.forEach((n, k) => { c["tw" + k] = ST[k] == null ? [] : ST[k] + 0.22 - AIR; }); c.papS = ST.filter((_, k) => k % 4 === 1 || k === 7).map((t) => t + 0.24); c.masS = []; for (let k = 0, t; (t = c.mir + 0.1 + k * c.kneadT) < c.table - 0.2; k++) c.masS.push(t + [0, 0.03, -0.02][k % 3]); c.earS = c.ear;
      /* the shield, one finger, ONE whole ring; they duck behind the cushion */
      c.cushS = c.table + 0.03; c.dialS = c.dial; c.dialH = c.dial + 0.02; c.rg1 = c.ring1; c.dk1 = c.ring1 + 0.04; c.takeS = c.take + 0.04; c.rg2 = c.ring2;
      c.crS2 = c.crS.splice(1);   /* the second crunch of the flight is its own sound: the first one gives way to the tiny voice */
      /* HALO!, the throw */
      c.joltS = c.jolt - 0.07; c.gaspS = c.fling - 0.02; c.throwS = c.fling;
      /* the way into the scared world: a real rumble and a whoosh played backwards grow with the ring and stop at slow; there ONE deep boom */
      c.swlS = c.warp - 0.04; c.pullS = c.slow - 0.5; c.boomS = c.boomM = c.slow;
      /* the slow motion. h9, h9e = the tiny "Halo?". One body after the other starts to shout. The phone stands on its edge twice, there the drawing flashes and the whoosh is loudest. The flight runs from warp to land: p = (t - warp) / (land - warp), th = lerp(-0.1, 1.04, p) * 2 PI (slow() in the drawing); change both together */
      const edge = (g) => c.warp + (g + 0.1) / 1.14 * D;
      c.h9 = s("l9b"); c.h9e = e("l9b"); c.shH = c.fling; c.shT = c.fling + 0.05; c.shD = c.fling + 0.09; c.rumS = c.slow - 0.08; c.turn1 = edge(0.25); c.turn2 = edge(0.75) + 0.05;
      /* everything back at once: the phone on wood, the box; three bodies one after the other, each with its own spring; the cups on the second; the slipper last */
      c.phW = c.land; c.boxS = c.box; c.th1 = c.thud1; c.th2 = c.thud2; c.th3 = c.thud3; c.spr3 = c.thud3 + 0.03; c.cups = c.thud3 + 0.05; c.slipS = c.slip;
      /* the eyes */
      c.eyesS = c.k11 + 0.03; c.sinkS = c.sink + 0.04;
      /* the click; she takes the phone; his head comes up over the couch, one hand on its back; he comes on all fours; three soft taps */
      c.k15c = c.k15; c.k15h = c.k15 + 0.12; c.hangS = c.hang; c.pickS = c.pick + 0.05; c.knee = [0.05, 0.22, 0.39, 0.55].map((d) => c.crawl + d); c.taps = [c.crawl + 0.42, (c.crawl + 0.12 + e("l15")) / 2, e("l15") - 0.3]; /* taps = Phone.taps in lib/phone.js */ c.giveS = c.give; c.handS = c.app - 0.02;
      /* his tap, "Zakazano" */
      c.tapS = c.tap; c.hapS = c.ok; c.pingS = c.ok + 0.04;
      /* he gets up; the two come up behind the couch; their arms round him */
      c.riseS = c.rise; c.upS = c.up + 0.12; c.hugS = c.hug; c.youS = c.you - 0.05; c.bird = c.cta + 0.1; },
    /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }] */
    sfx: [
      ...Object.entries(LV).flatMap(([n, [g, pan]]) => [
        ["spU_" + n, "dl/784292.mp3", [2.36, 1.06, 6.61, 5.76], 0.55, -19.5 + g, { ph: 1, fo: 0.2, hp: 300, pan, sf: 1 }], ["spD_" + n, "dl/784292.mp3", [3.01, 3.56], 0.38, -24 + g, { ph: 1, fo: 0.15, hp: 250, lp: 6000, pan, sf: 1 }],
        ["cr_" + n, "dl/366970.mp3", [3.76, 6.2, 11.62, 7.36], 1.0, -22.5 + g, { fi: 0.02, fo: 0.25, hp: 160, lp: 9000, q: 1.08, drv: 2.2, pan, sf: 1 }]]),
      ["hairS", "dl/593599.mp3", 1.0, 0.6, -15, { fi: 0.04, fo: 0.15, hp: 400, pan: 0.15, nd: 1 }], ["stuckS", "dl/593599.mp3", 17.2, 0.45, -11, { ph: 1, fo: 0.12, hp: 400, pan: 0.15, nd: 1 }], ["stuckT", "dl/593599.mp3", 15.2, 0.35, -12, { ph: 1, fo: 0.12, hp: 400, pan: 0.15, nd: 1 }],
      ["slideS", "dl/453425.mp3", 3.14, 0.47, -13, { fo: 0.08, q: 0.82, hp: 200, nd: 1 }], ["slideE", "dl/475209.mp3", 3.5, 0.3, -20, { ph: 1, fo: 0.1, nd: 1, pan: 0.15 }], ["noS", "dl/495390.mp3", 6.22, 0.45, -11, { fi: 0.02, fo: 0.2, hp: 110, pan: 0.2 }],
      ...WAY.map((n, k) => { const [at, db, q] = TOWEL[n]; return ["tw" + k, "dl/327521.mp3", at - AIR * q, 0.42 * q, -11 + db, { q, env: [[0, -12], [0.16, -5], [AIR - 0.025, -4], [AIR - 0.005, 0]], fi: 0.1, fo: 0.1, hp: 380, lp: 7000, br: 1, drv: 2.4, pan: -0.3, nd: 1 }]; }),
      ["masS", "dl/394026.mp3", [4.15, 3.18, 5.2, 3.62], 0.4, -22, { fi: 0.08, fo: 0.18, hp: 130, vary: 1, pan: 0.05, nd: 1 }], ["papS", "dl/450043.mp3", [6.0, 0.78, 8.75], 0.32, -22, { fi: 0.03, fo: 0.15, hp: 400, pan: 0.1, nd: 1 }],
      ["earS", "dl/394026.mp3", 4.15, 0.45, -16, { fi: 0.03, fo: 0.18, hp: 130, nd: 1 }],
      ["cushS", "dl/703290.mp3", 1.25, 0.45, -11, { ph: 1, fo: 0.2, drv: 1.5 }], ["dialS", "dl/531501.mp3", 34.2, 0.25, -11, { ph: 1, fo: 0.1, nd: 1 }], ["dialH", "haptic.wav", 0, 0.2, -13, { ph: 1, nd: 1 }],
      ["rg1", "ring-425.wav", 0, 1.0, -7.5, { fi: 0.01, fo: 0.03, spk: 1 }], ["dk1", "dl/703290.mp3", 1.69, 0.4, -12, { ph: 1, fo: 0.2, drv: 1.5 }], ["takeS", "dl/687140.mp3", 14.1, 0.35, -15, { ph: 1, fo: 0.15, hp: 150, pan: 0.1 }], ["rg2", "ring-425.wav", 0, (c) => c.halo - c.ring2 - 0.02, -7.5, { fi: 0.01, fo: 0.008, spk: 1 }],
      ["joltS", "dl/495390.mp3", 2.8, 0.45, -8, { fi: 0.01, fo: 0.2, hp: 110 }], ["gaspS", "dl/349692.mp3", 0.85, 0.4, -6, { fi: 0.01, fo: 0.15, hp: 900 }], ["throwS", "dl/495390.mp3", 6.22, 0.45, -8, { fi: 0.01, fo: 0.2, hp: 130, pan: 0.2 }],
      /* THE SLOW MOTION. Three shouts, braked like a tape: Haris and Tarik "NEEEE!" (their own ElevenLabs voices, cut by tools/v4-cut.py), Dino a real man falling, "Aaaa!". br lifts their middle, so that a phone speaker has something to play */
      ["shH", "shout-haris.wav", 0, 1.7, -10, { bend: brake("shH", 0.6), len: till("shH"), flat: 0.8, env: swell("shH"), roomIn: 0.25, br: 0.8, drv: 1.8, hp: 90, lp: 3200, fi: 0.02, fo: 0.01, pan: -0.4, nd: 1 }],
      ["shT", "shout-tarik.wav", 0, 1.52, -9, { bend: brake("shT", 0.64), len: till("shT"), flat: 0.8, env: swell("shT"), roomIn: 0.25, br: 0.8, drv: 1.8, hp: 90, lp: 3200, fi: 0.02, fo: 0.01, pan: -0.05, nd: 1 }],
      ["shD", "dl/345455.mp3", 0.03, 1.4, -8.5, { bend: brake("shD", 0.42), len: till("shD"), flat: 0.8, env: swell("shD"), roomIn: 0.25, br: 0.8, drv: 1.8, hp: 90, lp: 3200, fi: 0.02, fo: 0.01, pan: 0.35, nd: 1 }],
      ["swlS", "dl/431390.mp3", 1.0, 1.07, -11, { bend: (X) => [[0, 1.05 / (X.slow - X.swlS)], [9, 1.05 / (X.slow - X.swlS)]], len: (X) => X.slow - X.swlS, env: (X) => [[0, -22], [0.6 * (X.slow - X.swlS), -9], [X.slow - X.swlS, 0]], open: [250, 3500], drv: 2.5, hp: 70, fi: 0.05, fo: 0.012, nd: 1 }], ["pullS", "dl/706679.mp3", 0.12, 0.5, -13, { rev: 1, fi: 0.1, fo: 0.012, hp: 120, open: [400, 6000], pan: 0.2, panTo: 0, nd: 1 }],
      ["boomS", "dl/401198.mp3", 3.7, 0.6, -7, { ph: 1, q: 0.6, lp: 420, hp: 45, drv: 3, fo: 0.4, nd: 1 }], ["boomM", "dl/401198.mp3", 3.7, 0.45, -5.5, { ph: 1, q: 0.85, hp: 240, lp: 1600, drv: 7, fo: 0.3, nd: 1 }],   /* the same hit twice: deep, and its middle for a phone speaker */
      /* real wind on a microphone, growing on its own; the two turns of the phone: a bamboo stick through the air, slowed down, left to right */
      ["rumS", "dl/431390.mp3", 0.15, 1.92, -12, { bend: (X) => [[0, 1.9 / (X.land - X.rumS)], [9, 1.9 / (X.land - X.rumS)]], len: till("rumS"), env: (X) => [[0, -9], [X.h9 - 0.08, -5.5], [X.h9 - 0.01, -21], [X.h9e - 0.17, -20], [X.h9e - 0.06, -5], [X.land, 0]].map(([t, g]) => [t ? t - X.rumS : 0, g]), drv: 2.5, hp: 60, fi: 0.1, fo: 0.008, nd: 1 }],
      ["turn1", "dl/706679.mp3", 0, 0.75, -17.5, { ph: 1, q: 0.62, fi: 0.02, fo: 0.2, hp: 110, lp: 2600, pan: -0.7, panTo: 0.3, nd: 1 }], ["turn2", "dl/706679.mp3", 0, 0.75, -16, { ph: 1, q: 0.55, fi: 0.02, fo: 0.2, hp: 110, lp: 2600, pan: -0.4, panTo: 0.7, nd: 1 }],
      /* her spoon and her crunching in the slow motion: normal speed, dry, on top */
      ["spS", "dl/784292.mp3", [2.36, 1.06], 0.5, -10, { ph: 1, fo: 0.2, hp: 300, pan: 0.3, sf: 1 }], ["sdS", "dl/784292.mp3", [3.01, 3.56], 0.38, -13, { ph: 1, fo: 0.15, hp: 250, pan: 0.3, sf: 1 }], ["crS", "dl/366970.mp3", 3.76, 0.5, -10, { env: (X) => [[0, 0], [X.h9 - X.crS[0] - 0.14, 0], [X.h9 - X.crS[0], -30]], fi: 0.02, fo: 0.15, hp: 160, lp: 9000, q: 1.08, drv: 2.2, pan: 0.3, sf: 1 }], ["crS2", "dl/366970.mp3", 7.36, 0.86, -10, { fi: 0.02, fo: 0.15, hp: 160, lp: 9000, q: 1.08, drv: 2.2, pan: 0.3, sf: 1 }],
      /* the landing: three bodies, three peaks, with air between them */
      ["phW", "dl/475209.mp3", 24.98, 0.3, -8.5, { ph: 1, fo: 0.15, nd: 1, env: [[0, 0], [0.06, 0], [0.12, -12]] }], ["boxS", "dl/465450.mp3", 1.58, 0.3, -17, { ph: 1, fo: 0.15, pan: 0.05 }],
      ["th1", "dl/862811.mp3", 0.28, 0.4, -6, { ph: 1, fo: 0.2, drv: 4, br: 1.5, hp: 60, pan: -0.45, env: [[0, 0], [0.1, -1], [0.15, -12], [0.4, -30]] }], ["th2", "dl/128103.mp3", 9.95, 0.4, -5, { ph: 1, fo: 0.2, drv: 4, br: 1.5, hp: 60, pan: 0.1, env: [[0, 0], [0.1, -1], [0.15, -12], [0.4, -30]] }], ["th3", "dl/608368.mp3", 66.27, 0.45, -5, { ph: 1, fo: 0.2, drv: 3, br: 1.5, hp: 60, pan: -0.25 }],
      ["spr3", "dl/767354.mp3", 2.68, 0.36, -12, { ph: 1, fo: 0.2, hp: 250, pan: -0.3 }], ["cups", "dl/232244.mp3", 28.17, 0.45, -14, { ph: 1, fo: 0.25, hp: 300, pan: -0.2 }], ["slipS", "dl/835154.mp3", 3.08, 0.3, -9, { ph: 1, fo: 0.12, drv: 1.6, pan: -0.45 }],
      /* the eyes come up; they sink */
      ["eyesS", "dl/429080.mp3", 31.86, 0.45, -18, { fi: 0.03, fo: 0.2, hp: 120 }], ["sinkS", "dl/394026.mp3", 4.15, 0.5, -16, { fi: 0.03, fo: 0.2, hp: 130 }],
      /* the click; over the couch; on all fours; her three taps; the phone into his hand */
      ["k15c", "dl/429080.mp3", 31.86, 0.4, -17, { fi: 0.03, fo: 0.18, hp: 120, pan: -0.1 }], ["k15h", "dl/802602.mp3", 5.82, 0.3, -16, { ph: 1, fo: 0.14, pan: -0.1 }],
      ["hangS", "dl/704896.mp3", 0, 0.4, -11, { fo: 0.02, spk: 1 }], ["pickS", "dl/687140.mp3", 14.1, 0.35, -14, { ph: 1, fo: 0.15, hp: 150 }], ["knee", "dl/369838.mp3", [2.98, 7.75, 12.28, 6.6], 0.4, -15, { ph: 1, fo: 0.18, drv: 1.6, pan: -0.25 }], ["taps", "dl/531501.mp3", 34.2, 0.2, -19, { ph: 1, fo: 0.08, pan: 0.1, nd: 1 }],
      ["giveS", "dl/495390.mp3", 1.42, 0.45, -16, { fi: 0.03, fo: 0.2, hp: 130 }], ["handS", "dl/802602.mp3", 5.82, 0.3, -12, { ph: 1, fo: 0.12 }],
      ["tapS", "dl/531501.mp3", 34.2, 0.25, -9, { ph: 1, fo: 0.1, nd: 1, pan: 0.15 }], ["hapS", "haptic.wav", 0, 0.2, -12, { ph: 1, nd: 1, pan: 0.15 }], ["pingS", "dl/815289.mp3", 0.08, 0.9, -18, { fo: 0.4, nd: 1, pan: 0.15 }],
      ["riseS", "dl/429080.mp3", 31.42, 0.6, -12, { fi: 0.03, fo: 0.3, hp: 90 }], ["upS", "dl/394026.mp3", 3.18, 0.6, -14, { fi: 0.04, fo: 0.25, hp: 130 }], ["hugS", "dl/394026.mp3", 4.15, 0.5, -13, { ph: 1, fi: 0.02, fo: 0.2, hp: 110 }],
      ["youS", "dl/495390.mp3", 5.05, 0.4, -20, { fi: 0.04, fo: 0.18, hp: 130 }],
      ["bird", "dl/670176.mp3", 9.76, 0.4, -27, { fi: 0.02, fo: 0.15, lp: 5000, pan: -0.5 }],
    ],
    duck: 10,
    softDuck: (c) => [[0, 4], [c.push, 4], [c.push + 0.1, 13], [c.no4, 13], [c.no4 + 0.1, 4], [c.slow - 0.02, 4], [c.slow, 8], [c.h9 - 0.1, 8], [c.h9 - 0.08, 14], [c.sink, 14], [c.sink + 0.02, 5], [c.filmEnd, 5]],   /* the tiny voice in the air, the first words after the quiet: there she steps back further (and under "nazovi", which got lost) */
    /* [from, how long, whole again at, filter closes to Hz, speed at the end, dB at the end]: from warp to slow the flat, the shop in the phone, gasp and throw go down like a braked tape */
    suck: (c) => [c.warp, c.slow - c.warp, c.land - 0.01, 160, 0.22, -8],
    /* the voices: only in the mix, no line gets longer or shorter; only the last vowel of HALO! is braked with the tape, from warp to slow. HALO! = the loudest voice; Halo? = tiny, in the air */
    voiceMix: (c) => ({ l9: { fx: "phhot", db: 8, pan: 0.2, brake: [c.warp + 0.02, c.slow - 0.01, 0.25, 420, -10] }, l9b: { fx: "phfar", db: 0.5, pan: -0.15 }, l10: { pan: -0.12, db: -1 }, l12: { pan: -0.12, db: -2 }, l14: { pan: -0.12, db: -2 }, l4: { db: 1.5 }, l6: { db: 2.5 }, l11: { db: 2.5 } }),
    /* out of the phone: [t, dB, pan, far 0..1] on the table, in his hand, through the air, on her table */
    speaker: (c, L) => { const H = 0.02; return [[0, 0, 0, 0], [c.hope, 0, 0, 0], [c.take + 0.4, 0, 0.2, 0], [c.halo - 0.05, 0, 0.2, 0], [c.halo - 0.03, 3, 0.2, 0], [c.warp, 5, 0.2, 0], [c.slow, 3, 0, 0], [c.slow + 0.1, -20, -0.5, 1], [c.land - H, -20, 0.2, 1], [c.land + H, -7, -0.05, 0.3], [c.behind, -9, -0.1, 0.2], [c.slip - 0.1, -34, -0.1, 0.2], [c.k10 - H, -34, -0.1, 0.2], [c.k10 + 0.06, -10, -0.12, 0], [c.k11, -10, -0.12, 0], [c.k11 + 0.05, -15, -0.12, 0.3], [c.k12 - H, -15, -0.12, 0.3], [c.k12 + H, -10, -0.12, 0], [c.sink, -10, -0.12, 0], [c.sink + H, -15, -0.12, 0.3], [c.k14 - H, -14, -0.12, 0.3], [c.k14 + H, -10, -0.12, 0], [c.hang - 0.01, -10, -0.12, 0], [c.hang, 0, -0.12, 0], [c.filmEnd, 0, -0.12, 0]]; },
    clipsrc: {}, clip: () => [], rides: () => [], rooms: () => [],
    /* [file, from s, [[t, dB rms], …], opt] */
    beds: (c, L) => { const H = 0.02, slow = { flat: 1 }, S = { spk: 1, lo: 380, hi: 4200, fi: 0.004, fo: 0.004 };
      return [
        /* the flat: the street through the window, the fridge, the room; nearly nothing after the landing */
        ["dl/563546.mp3", 62, [[0, -36.5], [c.mir, -38], [c.table, -38], [c.halo, -36], [c.land, -36], [c.thud3, -36], [c.slip - 0.1, -49], [c.k10, -49], [c.k11, -45], [c.k12, -42], [c.k13, -39], [c.crawl, -37], [c.filmEnd, -37]], { lo: 150, hi: 7000, pan: -0.25, ...slow }],
        ["dl/753297.mp3", 1, [[0, -41], [c.land, -41], [c.slip - 0.1, -47], [c.k11, -45], [c.crawl, -42], [c.filmEnd, -42]], { lo: 80, hi: 2400, pan: 0.3, dur: 13, ...slow }],
        ["dl/860933.mp3", 2, [[0, -46], [c.filmEnd, -46]], { lo: 80, flat: 1 }],
        ["dl/553259.mp3", 2.6, [[c.mir - 0.6, -58], [c.mir + 0.8, -40], [c.mir + 2.6, -39], [c.mir + 4.2, -58]], { lo: 120, hi: 2600, flat: 1, pan: -0.4 }],
        /* Kenan's shop: people, the clipper in his hand; before "Harise" he takes it away from the phone and looks who it is (its buzz also hid the p of "piše") */
        ["dl/764581.mp3", 56.2, [[c.halo - 0.03, -25], [c.hang, -25]], S], ["dl/244915.mp3", 22, [[c.halo - 0.03, -29], [c.hang, -29]], S], ["dl/655747.mp3", 1.6, [[c.halo - 0.03, -26], [c.k11, -27], [c.k12 - 0.1, -44], [c.hang, -44]], { ...S, dur: 3.4, xf: 0.1 }],
      ]; },
  });
})();
