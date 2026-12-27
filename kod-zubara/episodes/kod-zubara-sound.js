/* episodes/kod-zubara-sound.js: every sound of the film (SPEC.md "SOUND"). NO MUSIC. Hung only on the named moments of kod-zubara-cues.js; the few offsets are here in xcues. Every file = Freesound CC0 (source/sounds.md); haptic.wav is made in this repo.
   LEVEL of a sound = how loud its loudest 0.2 s is, in LUFS before the final gain (a spoken line is about -18 there). Order: the climb > the drill at c.near > everything else.
   Buses (tools/audio.py): a sound steps back 11 dB under a voice; half = 12 dB, a dial of its own for the climb; nd = not at all. The practice (keep) is never ducked, it steps back only while somebody talks to US (aside). */
(() => {
  Object.assign(window.Z, {
    xcues: (c, L) => { const s = L.s, e = L.e, w = L.w;
      /* 1: Kenan to us, then he looks to the left */
      c.lie0 = 0.02; c.look = c.evo2 + 0.24; c.hands1 = c.nig1 + 0.02; c.put1S = c.put1; c.back1 = c.put1 - 0.12; c.glove1 = c.gled + 0.1;
      /* 2: the dentist leans in, the bib, an instrument from the tray; the glove snaps when the mirror goes in, steel on a tooth, the suction comes near */
      c.lean2 = c.in2 + 0.02; c.bib2 = c.in2 + 0.12; c.pick2 = c.zini - 0.12; c.glove = c.tool + 0.02; c.steel = c.toolIn + 0.04; c.settle3 = c.toolIn + 0.14; c.wet = [c.toolIn + 0.08, e("l4") + 0.05, e("l6") + 0.1];
      /* 3-6: his own hair; the finger, twice; closer; NO with the whole body */
      c.hairS = c.hair + 0.04; c.wagS = [c.wag + 0.06, c.wag + 0.44]; c.lean5 = c.k5 - 0.1; c.stool5 = c.k5 - 0.04; c.steel5 = e("l5") + 0.03; c.no1S = c.k6 - 0.07; c.no2S = c.no2 - 0.05; c.chair6 = c.k6 + 0.24; c.chair6b = c.no2 + 0.26; c.bib6 = c.k6 + 0.2; /* not ON his "A": a creak there makes it a "da" */ c.flop6 = e("l6") + 0.06;
      /* 7-8: the nurse over the tray; the door, his steps, the door falls shut behind him */
      c.lean7 = c.k7 - 0.04; c.steel7 = c.k7 + 0.02; c.steel7b = e("l7") + 0.02; c.doorS = c.door; c.doorB = c.door + 0.22; c.step8 = [c.enter + 0.06, c.enter + 0.33]; c.shut8 = c.k9 + 0.04;
      /* 9: the mirror back on the tray; the pedal, the drill; Kenan's fingers in the leather */
      c.mirDn = c.k9 - 0.12; c.pedal = c.drill - 0.03; c.drillS = c.drill; c.grip = c.near + 0.02;
      /* 10: the climb, one scramble: back into the leather, heels, chair frame | the lamp's joint | the tray jumps between the two IMA | three people jump back | he lands on the headrest */
      c.clThrow = c.climb; c.clRub = c.climb + 0.03; c.clCloth = c.climb + 0.05; c.clHeel = [c.climb + 0.13, c.climb + 0.3, c.climb + 0.44, c.climb + 0.84]; c.clBase = [c.climb + 0.21, c.climb + 0.6]; c.clFrame = c.climb + 0.16;
      c.lampH = c.lamp; c.lampS = c.lamp + 0.04; c.lampR = c.stop - 0.02; c.trayJ = c.tray; c.trayR = c.tray + 0.06; c.cup = c.tray + 0.08; c.cupB = c.stop + 0.04; c.back3 = [c.lamp + 0.02, c.lamp + 0.11, c.tray - 0.02]; c.topS = c.top + 0.13; c.topF = c.top + 0.16; c.trayL = c.stop + 0.1;
      /* quiet: only the lamp, once, and once more, smaller */
      c.sqk = c.quiet + 0.14; c.sqk2 = c.quiet + 0.4;
      /* 11-13: he moves up there; the dentist turns; pocket, phone */
      c.turn11 = c.k11 + 0.02; c.after11 = e("l11") + 0.02; c.turn12 = c.k12 - 0.02; c.dig = c.pocket - 0.02; c.phoneS = c.phone; c.phoneH = c.phone + 0.12; c.creak13 = e("l13") + 0.02;
      /* 14: she puts her instruments down; three phones come up, three small ticks */
      c.down14 = c.k14 - 0.1; c.up14 = [c.scan - 0.14, c.scan + 0.02, c.scan + 0.16]; c.scA = c.scan; c.scB = c.scan2; c.scC = c.scan3;
      /* 15: the wheel, 10:00, "Zakaži"; one soft ping for each booking */
      c.fullS = c.full + 0.02; c.swipe = c.roll - 0.02; c.wheel = [c.roll + 0.05, c.roll + 0.12, c.roll + 0.21, c.sat]; c.tenS = c.ten; c.tapS = c.tap; c.okH = c.ok; c.okP = c.ok + 0.05;
      c.tap16 = c.k16 - 0.05; c.okH16 = c.k16; c.okP16 = c.k16 + 0.03; c.tap17 = c.k17 - 0.05; c.okH17 = c.k17; c.okP17 = c.k17 + 0.03;
      /* 18: three people, three phones; he slides down, the chair sighs; hands on his belly; nothing on "mir" */
      c.tipA = c.quiet2 + 0.04; c.tipB = [c.quiet2 + 0.17, c.quiet2 + 0.36]; c.tipC = c.quiet2 + 0.29; c.slideS = c.slide; c.slideC = c.slide + 0.06; c.seatS = c.seat; c.seatL = c.seat + 0.06; c.belly = [c.k18 + 0.06, c.k18 + 0.2]; c.still = e("l18") + 0.06;
      /* the nurse to us */
      c.leanN = c.kcta - 0.02; c.steelN = c.kcta + 0.08; },
    /* [cue, file, from s, dur s, level LUFS, { ph: the hit lands on the cue }] */
    sfx: [
      /* l1 */
      ["lie0", "dl/501015.mp3", 0.56, 0.7, -30, { fi: 0.02, fo: 0.3 }], /* the new opening: his hands open, the nurse's instrument lands in the stand, his hands are back, the glove comes in */
      ["hands1", "dl/495390.mp3", 5.16, 0.4, -27, { fi: 0.02, fo: 0.18, hp: 130 }], ["put1S", "dl/377048.mp3", 0.95, 0.4, -27, { ph: 1, fo: 0.2, lp: 6000, room: 0.12, pan: 0.3, nd: 1 }], ["back1", "dl/802602.mp3", 5.82, 0.3, -30, { ph: 1, fo: 0.12, hp: 60 }], ["glove1", "dl/631970.mp3", 24.05, 0.6, -28, { ph: 1, fi: 0.05, fo: 0.2, hp: 160, lp: 7500, pan: -0.3 }],
      ["look", "dl/630005.mp3", 0.5, 0.5, -31, { fi: 0.02, fo: 0.2, hp: 200 }],
      /* l2: he leans in, the bib, the instrument; the glove, steel */
      ["lean2", "dl/495390.mp3", 2.85, 0.5, -26, { fi: 0.02, fo: 0.2, hp: 130, pan: -0.28 }], ["bib2", "dl/833824.mp3", 1.2, 0.6, -27, { fi: 0.02, fo: 0.25, hp: 300, lp: 6500, pan: -0.05 }], ["pick2", "dl/59317.mp3", 3.15, 0.45, -29, { ph: 1, fo: 0.25, hp: 400, pan: 0.25, nd: 1 }],
      ["glove", "dl/631970.mp3", 24.05, 0.75, -24, { ph: 1, fi: 0.05, fo: 0.2, hp: 160, lp: 7500, pan: -0.15 }], ["steel", "dl/59317.mp3", 4.45, 0.4, -27, { ph: 1, fo: 0.25, lp: 6000, room: 0.15, pan: -0.05 }], ["settle3", "dl/501015.mp3", 0.56, 0.6, -30, { ph: 1, fo: 0.25 }],
      /* the suction in his mouth pulls at something wet: a straw at the bottom of a cup, only where nobody speaks */
      ["wet", "dl/154417.mp3", [5.1, 5.9, 5.5], 0.34, -28, { fi: 0.03, fo: 0.1, hp: 320, lp: 5000, q: 1.3, pan: 0.08 }],
      /* l3-l6 */
      ["hairS", "dl/394026.mp3", 13.6, 0.45, -31, { fi: 0.03, fo: 0.2, hp: 400, pan: -0.2, nd: 1 }], ["wagS", "dl/495390.mp3", 5.16, 0.35, -34, { fi: 0.02, fo: 0.15, hp: 180, vary: 1, nd: 1 }],
      ["lean5", "dl/495390.mp3", 4.0, 0.45, -25, { fi: 0.02, fo: 0.2, hp: 130, pan: -0.28 }], ["stool5", "dl/804959.mp3", 0.28, 0.6, -27, { ph: 1, fo: 0.25, pan: -0.25 }], ["steel5", "dl/59317.mp3", 7.9, 0.35, -30, { ph: 1, fo: 0.2, lp: 5500, pan: -0.05 }],
      ["no1S", "dl/495390.mp3", 2.85, 0.5, -30, { ph: 1, fo: 0.2, hp: 130, half: 1 }], ["no2S", "dl/495390.mp3", 4.0, 0.45, -29, { ph: 1, fo: 0.2, hp: 130, half: 1 }], ["chair6", "dl/732163.mp3", 10.3, 0.7, -30, { ph: 1, fo: 0.3, hp: 160, half: 1 }], ["chair6b", "dl/559003.mp3", 0.46, 0.7, -28, { ph: 1, fo: 0.3, hp: 120, half: 1 }], ["bib6", "dl/833824.mp3", 7.2, 0.7, -32, { fi: 0.02, fo: 0.25, hp: 300, lp: 6500, half: 1 }], ["flop6", "dl/397847.mp3", 43.75, 0.6, -28, { ph: 1, fo: 0.25 }],
      /* l7-l8 */
      ["lean7", "dl/394026.mp3", 4.7, 0.5, -29, { fi: 0.02, fo: 0.25, hp: 130, pan: 0.25 }], ["steel7", "dl/59317.mp3", 6.25, 0.6, -26, { ph: 1, fo: 0.3, lp: 7000, room: 0.12, pan: 0.28 }], ["steel7b", "dl/59317.mp3", 1.78, 0.5, -30, { ph: 1, fo: 0.3, lp: 6000, room: 0.12, pan: 0.28 }],
      ["doorS", "dl/627769.mp3", 7.1, 0.72, -23, { ph: 1, fo: 0.25, hp: 80, pan: -0.35 }], ["doorB", "dl/627769.mp3", 4.2, 0.45, -30, { ph: 1, fo: 0.2, hp: 80, pan: -0.38 }], ["step8", "dl/816018.mp3", [1.98, 3.28], 0.36, -25, { ph: 1, fo: 0.15, hp: 80, pan: -0.32 }], ["shut8", "dl/360497.mp3", 4.45, 1.0, -25, { ph: 1, fo: 0.4, hp: 80, lp: 3500, pan: -0.38 }],
      /* l9: the pedal, the drill: one real take of a dental handpiece, start to stop. It comes nearer: louder and brighter, but dull above 5 kHz */
      ["mirDn", "dl/377048.mp3", 0.95, 0.4, -28, { ph: 1, fo: 0.2, lp: 6000, room: 0.12, pan: 0.15 }], ["pedal", "dl/718692.mp3", 0.38, 0.3, -27, { ph: 1, lp: 2200, pan: -0.2, nd: 1 }],
      ["drillS", "dl/707344.mp3", 0.15, 3.1, -17.5, { fi: 0.02, fo: 0.12, hp: 600, eq: [[500, -14], [1000, -4], [1750, -4], [2600, 0], [3500, 3], [4400, 0], [5200, -7], [5900, -14], [7000, -21], [10000, -32], [16000, -45]], pan: -0.16, nd: 1, even: 5, bend: (c) => [[0, 0.94], [c.stop - c.drill, 0.94], [c.stop - c.drill + 0.4, 0.3], [3.1, 0.25]],
        env: (c) => [[0, -7.5], [c.tip - c.drill - 0.12, -8], [c.tip - c.drill + 0.06, -4.5], [c.near - c.drill, -1.5], [c.climb - c.drill - 0.02, 0], [c.climb - c.drill + 0.12, -13.5], [c.top - c.drill, -13.5], [c.stop - c.drill, -6], [c.stop - c.drill + 0.38, -17], [c.stop - c.drill + 0.55, -40]] }],
      ["grip", "dl/559003.mp3", 0.46, 0.5, -28, { fi: 0.03, fo: 0.15, hp: 150 }],
      /* l10: THE CLIMB, the loudest moment */
      ["clThrow", "dl/397847.mp3", 58.8, 0.6, -14.5, { ph: 1, fo: 0.3, hp: 60, nd: 1, env: [[0, 0], [0.13, 0], [0.17, -15], [0.6, -17]] }], ["clRub", "dl/732163.mp3", 10.3, 0.9, -20, { fi: 0.01, fo: 0.3, hp: 160, half: 1, pan: 0.05, env: [[0, 0], [0.5, 0], [0.6, -6]] }], ["clCloth", "dl/394026.mp3", 4.7, 1.2, -24, { fi: 0.02, fo: 0.3, hp: 130, half: 1 }],
      ["clHeel", "dl/802602.mp3", [5.82, 7.1, 8.08], 0.35, -21, { ph: 1, fo: 0.15, hp: 60, vary: 1, step: -0.8, drv: 1.5, half: 1 }], ["clBase", "dl/778437.mp3", 0, 0.5, -20, { ph: 1, fo: 0.2, vary: 1, half: 1, pan: -0.05 }], ["clFrame", "dl/804959.mp3", 0.28, 0.9, -21, { ph: 1, fo: 0.3, q: 0.85, half: 1, env: [[0, 0], [0.4, 0], [0.5, -6]] }],
      ["lampH", "dl/280249.mp3", 24.9, 0.3, -20, { ph: 1, fo: 0.1, lp: 6500, half: 1, pan: 0.15 }], ["lampS", "dl/172158.mp3", 24.85, 0.9, -21, { ph: 1, fo: 0.3, half: 1, pan: 0.15, lp: 6000, env: [[0, 0], [0.24, 0], [0.32, -8], [0.62, -8], [0.72, 0]] }], ["lampR", "dl/280249.mp3", 22.3, 0.5, -20.5, { ph: 1, fo: 0.2, lp: 6500, half: 1, pan: 0.18 }],
      ["trayJ", "dl/344420.mp3", 0.58, 1.05, -11.5, { ph: 1, fo: 0.4, lp: 7000, nd: 1, pan: 0.25, env: [[0, 0], [0.1, 0], [0.135, -26], [0.5, -26], [0.6, -8.5], [1.05, -21]] }], ["trayR", "dl/377048.mp3", 0.95, 1.4, -20.5, { ph: 1, fo: 0.5, lp: 6500, half: 1, pan: 0.28, env: [[0, 0], [0.06, 0], [0.12, -12], [0.5, -12], [0.6, 0], [0.8, -4], [1.4, -18]] }], ["cup", "dl/347950.mp3", 0, 0.3, -21, { ph: 1, fo: 0.1, half: 1, pan: 0.3 }], ["cupB", "dl/347950.mp3", 0.2, 0.5, -19.5, { ph: 1, fo: 0.2, half: 1, pan: 0.32 }],
      ["back3", "dl/880998.mp3", [0.1, 1.38, 2.98], 0.35, -21.5, { ph: 1, step: -1.5, fo: 0.15, hp: 70, half: 1, pan: -0.2 }], ["topS", "dl/397847.mp3", 63.2, 0.7, -14.5, { ph: 1, fo: 0.3, hp: 60, half: 1 }], ["topF", "dl/501015.mp3", 0.4, 0.62, -20, { ph: 1, fo: 0.3, half: 1 }], ["trayL", "dl/59317.mp3", 1.78, 0.5, -22.5, { ph: 1, fo: 0.3, lp: 6000, room: 0.12, pan: 0.28 }],
      /* the lamp in the quiet */
      ["sqk", "dl/172158.mp3", 72.25, 0.5, -33, { ph: 1, fi: 0.03, fo: 0.2, pan: 0.15, lp: 5500, room: 0.12 }], ["sqk2", "dl/172158.mp3", 73.25, 0.4, -36.5, { ph: 1, fi: 0.03, fo: 0.15, pan: 0.15, lp: 5000, room: 0.12, q: 0.9 }],
      /* l11-l13 */
      ["turn11", "dl/501015.mp3", 0.56, 0.5, -33, { ph: 1, fo: 0.2 }], ["after11", "dl/804959.mp3", 0.9, 0.5, -32, { fi: 0.02, fo: 0.2, q: 0.9 }], ["turn12", "dl/495390.mp3", 5.16, 0.4, -28, { fi: 0.02, fo: 0.18, hp: 150, pan: -0.25 }],
      ["dig", "dl/476804.mp3", 5.3, 0.5, -24, { fi: 0.02, fo: 0.15, hp: 120 }], ["phoneS", "dl/495390.mp3", 4.0, 0.45, -25, { ph: 1, fo: 0.2, hp: 150 }], ["phoneH", "dl/531501.mp3", 14.8, 0.15, -28, { ph: 1, fo: 0.06, nd: 1 }], ["creak13", "dl/501015.mp3", 0.56, 0.6, -27, { ph: 1, fo: 0.25 }],
      /* l14 */
      ["down14", "dl/377048.mp3", 1.8, 0.5, -27, { fi: 0.02, fo: 0.25, lp: 6000, pan: 0.28 }], ["up14", "dl/495390.mp3", [5.16, 4.0, 2.85], 0.35, -32, { fi: 0.02, fo: 0.15, hp: 180, vary: 1, pan: 0.0 }],
      ["scA", "dl/718692.mp3", 0.38, 0.25, -27, { ph: 1, fo: 0.1, lp: 7000, pan: 0.22, nd: 1 }], ["scA", "haptic.wav", 0, 0.13, -29, { ph: 1, pan: 0.22, nd: 1 }], ["scB", "dl/718692.mp3", 0.38, 0.25, -28, { ph: 1, fo: 0.1, lp: 7000, q: 1.12, pan: -0.2, nd: 1 }], ["scB", "haptic.wav", 0, 0.13, -30, { ph: 1, pan: -0.2, nd: 1 }], ["scC", "dl/718692.mp3", 0.38, 0.25, -27, { ph: 1, fo: 0.1, lp: 7000, q: 1.25, pan: -0.34, nd: 1 }], ["scC", "haptic.wav", 0, 0.13, -29, { ph: 1, pan: -0.34, nd: 1 }],
      /* l15: the dentist's phone */
      ["fullS", "haptic.wav", 0, 0.13, -32, { ph: 1, nd: 1, pan: -0.12, q: 0.8 }], ["swipe", "dl/531501.mp3", 24.0, 0.18, -28, { fi: 0.01, fo: 0.08, hp: 200, lp: 7000, pan: -0.12, nd: 1 }], ["wheel", "dl/531501.mp3", 47.62, 0.09, -28, { ph: 1, fo: 0.04, q: 1.5, pan: -0.12, nd: 1 }], ["wheel", "haptic.wav", 0, 0.08, -33, { ph: 1, fo: 0.03, q: 1.6, pan: -0.12, nd: 1 }], ["tenS", "dl/531501.mp3", 32.72, 0.1, -28, { ph: 1, fo: 0.05, pan: -0.12, nd: 1 }],
      ["tapS", "dl/718692.mp3", 0.38, 0.3, -26, { ph: 1, pan: -0.12, nd: 1, lp: 7000 }], ["okH", "haptic.wav", 0, 0.13, -28, { ph: 1, pan: -0.12, nd: 1 }], ["okP", "dl/815289.mp3", 0.08, 0.9, -27, { fo: 0.4, pan: -0.12, nd: 1, lp: 6000 }],
      /* l16, l17 */
      ["tap16", "dl/718692.mp3", 0.38, 0.3, -25, { ph: 1, pan: 0.2, nd: 1, lp: 7000 }], ["okH16", "haptic.wav", 0, 0.13, -27, { ph: 1, pan: 0.2, nd: 1 }], ["okP16", "dl/815289.mp3", 0.08, 0.9, -28, { fo: 0.4, pan: 0.2, nd: 1, lp: 6000 }], ["tap17", "dl/718692.mp3", 0.38, 0.3, -25, { ph: 1, pan: -0.28, nd: 1, lp: 7000 }], ["okH17", "haptic.wav", 0, 0.13, -27, { ph: 1, pan: -0.28, nd: 1 }], ["okP17", "dl/815289.mp3", 0.08, 0.9, -28, { fo: 0.4, pan: -0.28, nd: 1, lp: 6000 }],
      /* l18: fingers on three phones; the long slide, the chair takes him */
      ["tipA", "dl/531501.mp3", 32.72, 0.12, -36, { ph: 1, fo: 0.06, pan: -0.2 }], ["tipB", "dl/531501.mp3", [47.62, 33.85], 0.1, -37, { ph: 1, fo: 0.05, pan: 0.22 }], ["tipC", "dl/531501.mp3", 14.8, 0.12, -37, { ph: 1, fo: 0.06, pan: -0.32 }],
      ["slideS", "dl/630005.mp3", 0.5, 0.75, -26, { fi: 0.05, fo: 0.2, hp: 180, q: 0.85 }], ["slideC", "dl/559003.mp3", 0.46, 0.8, -28, { fi: 0.05, fo: 0.25, hp: 140, q: 0.9 }], ["seatS", "dl/397847.mp3", 40.0, 0.6, -22.5, { ph: 1, fo: 0.35, hp: 60 }], ["seatL", "dl/732163.mp3", 1.25, 0.7, -27, { fi: 0.03, fo: 0.4, hp: 220 }],
      ["belly", "dl/802602.mp3", [5.82, 7.1], 0.3, -32, { ph: 1, fo: 0.12, hp: 60 }], ["still", "dl/501015.mp3", 0.56, 0.6, -31, { fi: 0.03, fo: 0.3 }],
      /* cta */
      ["leanN", "dl/394026.mp3", 4.7, 0.45, -27, { fi: 0.02, fo: 0.2, hp: 130, pan: 0.25 }], ["steelN", "dl/59317.mp3", 3.15, 0.45, -29, { ph: 1, fo: 0.25, hp: 400, pan: 0.28 }],
    ],
    duck: 11, half: 12, bedGain: -4, clipsrc: {}, clip: () => [], rides: () => [],
    /* [file, from s, [[t, dB rms], …], opt]. keep = the living practice: never ducked, never cut dead; aside = where Kenan or the nurse talks to US */
    beds: (c, L) => { const A = { asideDb: -6, asideLp: 1700, aside: [[0, c.in2 - 0.02], [L.s("cta") - 0.12, L.e("cta") + 0.06]], keep: 1, dip: 8 }, H = 0.02;
      const low = (a, n) => ["l4", "l6"].flatMap((k) => [[L.s(k) - 0.12, a], [L.s(k), a - n], [L.e(k) - 0.05, a - n], [L.e(k) + 0.1, a]]);   // n dB down under his two wordless lines
      const room = (a, o = {}) => [[0, a], ...low(a, o.n ?? 0), [c.door - 0.1, a], [L.s("l8") - 0.05, a - (o.d ?? 0)], [L.e("l8") - 0.05, a - (o.d ?? 0)], [c.k9, a], [c.climb, a], [c.stop + 0.1, a - 1], [c.quiet, a - (o.q ?? 9)], [c.k11, a - (o.q ?? 9)], [L.s("l11"), a - 7], [L.e("l11"), a - 3], [c.k14, a], [c.quiet2 - 0.1, a], [c.quiet2 + 0.16, a - 5], [c.slide, a - 5], [c.k18, a - 4], [c.mir, a - 4], [L.e("l18"), a - 3], [c.kcta - H, a - 3], [c.kcta + H, a], [c.filmEnd, a]];
      return [
        /* the next room: suction (a small vacuum), water; a compressor in the cupboard; people in the waiting room */
        ["dl/843423.mp3", 4.3, room(-35, { q: 19, d: 8, n: 7 }), { dur: 16.6, xf: 0.8, lo: 250, hi: 2600, even: 7, pan: 0.3, ...A }],
        ["dl/31258.mp3", 22.6, room(-42, { q: 11, d: 8, n: 5 }), { dur: 7.4, xf: 0.5, lo: 300, hi: 3200, pan: 0.38, ...A }],
        ["dl/870709.mp3", 3, room(-38, { q: 11 }), { xf: 0.6, lo: 60, hi: 1100, pan: -0.15, ...A }],
        ["dl/557013.mp3", 40, room(-37, { q: 11, d: 5, n: 9 }), { lo: 140, hi: 3400, pan: -0.35, ...A }],
        /* the door is open: the waiting room comes in, until it falls shut behind him */
        ["dl/557013.mp3", 90, [[c.door + 0.02, -50], [c.door + 0.2, -30.5], [L.s("l8") - 0.06, -31.5], [L.s("l8") + 0.04, -48], [L.e("l8") - 0.06, -48], [L.e("l8") + 0.08, -30.5], [c.k9 - 0.1, -31.5], [c.k9 + 0.08, -50]], { lo: 140, hi: 6000, keep: 1, dip: 6, pan: -0.35 }],
        /* the suction tube in HIS mouth (a vacuum, only its thin air): from the mirror until everybody turns to the door. It sinks while he makes a noise himself: louder than this and his "A, a" is heard as "aha" */
        ["dl/146200.mp3", 3.4, [[c.toolIn - 0.05, -46], [c.toolIn + 0.2, -34], [L.s("l3"), -36], [c.k4 - 0.14, -36], [L.s("l4"), -42], [L.e("l4") - 0.05, -42], [L.e("l4") + 0.1, -35], [L.s("l5"), -36], [c.k6 - 0.14, -36], [L.s("l6"), -43], [L.e("l6") - 0.05, -43], [L.e("l6") + 0.1, -35], [c.k7, -37], [c.door - 0.1, -38], [c.door + 0.25, -48], [c.door + 0.5, -60]], { q: 1.1, lo: 950, hi: 4300, even: 4, keep: 1, dip: 8, pan: 0.08 }],
      ]; },
    rooms: (c) => [["dl/860933.mp3", 0, c.filmEnd - 0.02, -47]],
  });
})();
