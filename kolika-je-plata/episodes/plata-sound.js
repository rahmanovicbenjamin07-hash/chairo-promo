/* episodes/plata-sound.js: every sound of the film (SPEC.md "SOUND"). NO MUSIC. Hung only on the named moments of plata-cues.js; the few offsets are here in xcues. Every file = Freesound CC0 (source/sounds.md); haptic.wav is made in this repo.
   Order of loudness: the ONE crash (c.cr1 + c.cr2) > the scream (v6, l16) > the slam into the window (c.slam) > the gasp. Buses (tools/audio.py): effects step back 11 dB under a voice; nd = not ducked; the shop (keep) is never ducked, it steps back only while Edin talks to US (aside). */
(() => {
  /* Edin to us: l1, l3, l8, l14, l18, cta (l2 is at the building site, where there is no shop) */
  const aside = (c, L) => [[0, c.de], [L.s("l3") - 0.1, c.eyes - 0.04], [c.k8, c.back9], [c.k14 + 0.04, c.k15], [L.s("l18") - 0.12, L.e("l18") + 0.04], [L.s("cta") - 0.12, L.e("cta") + 0.06]];
  Object.assign(window.Z, {
    xcues: (c, L) => { const s = L.s, e = L.e, w = L.w;
      /* 1-2: the door, the car outside, Germany */
      c.bell0 = 0; c.bipS = [c.bip, c.bip2]; c.lockS = c.bip + 0.02; c.nemS = c.nem + 0.1; c.nemC = c.nem + 0.3; c.tapS = c.tap; c.hapS = c.ok + 0.02; c.pingS = c.ok + 0.06;
      /* past the bench, down into the chair, the cape */
      c.stepW = [c.shop + 0.07, c.shop + 0.3]; c.sitS = c.sit; c.sitQ = c.sit + 0.1; c.capeS = c.cape + 0.06; c.capeF = c.cape + 0.36; c.onS = c.on3;
      /* the questions: a creak and cloth on every lean */
      c.offS = c.off4; c.leanS = c.lean; c.leanC = c.lean + 0.04; c.leanK = c.lean + 0.24; c.setl = c.cam4 + 0.06; c.lean5 = c.k5 + 0.02; c.lean5c = c.k5; c.lean6 = c.k6 + 0.02; c.lean6c = c.k6; c.lean7 = c.k7 + 0.02; c.onS7 = c.on7; c.offS8 = c.off8; c.hand8 = c.k8 + 0.02;
      /* the lie, the horror */
      c.sigh9 = e("l8") + 0.02; c.shrug = c.back9 + 0.02; c.gasp = c.jump - 0.09; c.rock = c.jump + 0.03; c.jumpC = c.jump - 0.02; c.headS = c.jump + 0.2; c.chest = c.jump + 0.34; c.rockE = e("l10") + 0.04;
      /* the gifts */
      c.dig = c.k11 + 0.02; c.note = c.twenty; c.pat = [c.twenty + 0.2, c.twenty + 0.36]; c.jackS = c.jack + 0.1; c.jackT = c.jackL; c.jackC = c.jackL - 0.22; c.hand12 = c.k12 + 0.06; c.onS12 = c.on12;
      /* Senad */
      c.doorS = c.door; c.bellD = c.door + 0.05; c.foot13 = c.door + 0.24; c.keys = c.door + 0.2; c.keys2 = e("l13") + 0.05; c.offS13 = c.off13 + 0.05;
      /* to us: the key comes up, the car answers as in l1; Senad goes out through the door */
      c.keyC = c.key; c.bipT = [c.bip3, c.bip4]; c.lockT = c.bip3 + 0.02; c.sh16 = c.k15; c.stepG = [c.go + 0.2, c.go + 0.42, c.go + 0.7]; c.bellG = c.one - 0.34; c.doorG = c.one - 0.2;
      /* the one picture: ONE crash. The hit, the car's nose in the lamp post 0.15 s later: one peak, one tail */
      c.crank = c.eng - 0.06; c.revA = c.cr1 - 0.42; c.crB = c.cr1; c.crA = c.cr1 + 0.01; c.crB2 = c.cr2 - 0.04; c.glsB = c.cr1 + 0.05; c.pole = c.lamp; c.ltD = c.light + 0.26; c.ltG = c.light + 0.5; c.bump = c.cr2 + 0.5;
      /* out of the chair, hands on his head */
      c.jumpU = c.up18; c.jumpU2 = c.up18 + 0.08; c.headU = c.up18 + 0.15;
      /* v6 the scream: a whoosh as the camera crashes in, one low hit under the open vowel (twice the same hit: deep, and its middle for a phone speaker); air again as he flies at the glass */
      c.whoA = c.yell - 0.2; c.hitL = c.hitM = c.yell + 0.07; c.whoB = c.slam - 0.42;
      /* from the street: two palms, the body, the pane rattles; his skin squeaks down the glass, stops at c.real */
      c.palm = [c.slam, c.slam + 0.035]; c.body = c.slam + 0.02; c.rattle = c.slam + 0.05; c.squk = [c.slide, c.slide + 0.2, c.slide + 0.4];
      /* back in the chair; everything goes back */
      c.flopS = c.flop + 0.02; c.flopL = c.flop + 0.05; c.noteB = c.tw2; c.noteB2 = c.tw2 + 0.16; c.jackB = c.jk2; c.jackB2 = c.jk2 + 0.2;
      /* 18: the brush on his collar */
      c.brush = [c.k20 + 0.03]; },
    /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }] */
    sfx: [
      /* l1: the door he stands in, his car out there answers the key */
      ["bell0", "dl/494565.mp3", 0.28, 1.2, -19, { fo: 0.6, pan: -0.35, nd: 1 }], ["bipS", "dl/91358.mp3", [2.04, 2.27], 0.15, -11, { ph: 1, fo: 0.03, lp: 5200, room: 0.22, pan: 0.3, nd: 1 }], ["lockS", "dl/425213.mp3", 0, 0.7, -17, { ph: 1, fo: 0.3, lp: 2600, room: 0.2, pan: 0.3, nd: 1 }],
      ["nemS", "dl/495390.mp3", 1.42, 0.4, -10, { fi: 0.02, fo: 0.18, hp: 110, pan: -0.3 }], ["nemC", "dl/250239.mp3", 0.9, 0.5, -10, { ph: 1, fo: 0.2, hp: 90, pan: -0.3 }],
      /* l2: his thumb, the haptic, the ping of "Zakazano" */
      ["tapS", "dl/718692.mp3", 0.38, 0.3, -11, { ph: 1, nd: 1, pan: 0.15 }], ["hapS", "haptic.wav", 0, 0.2, -13, { ph: 1, nd: 1, pan: 0.15 }], ["pingS", "dl/815289.mp3", 0.08, 0.9, -13, { fo: 0.4, nd: 1, pan: 0.15 }],
      /* back in the shop */
      ["stepW", "dl/565716.mp3", [0.16, 0.78], 0.4, -7, { ph: 1, fo: 0.2, pan: -0.15 }], ["sitS", "dl/573719.mp3", 1.4, 1.1, -5, { ph: 1, fo: 0.4, pan: 0.05 }], ["sitQ", "dl/804959.mp3", 0.28, 0.9, -13, { fi: 0.03, fo: 0.4, pan: 0.05 }],
      ["capeS", "dl/637534.mp3", 1.15, 0.8, -7, { ph: 1, fo: 0.4, pan: 0.1 }], ["capeF", "dl/263454.mp3", 10.7, 0.4, -8, { ph: 1, fo: 0.18, pan: 0.05 }], ["onS", "dl/655747.mp3", 0.03, 0.5, -10, { ph: 1, fo: 0.3, pan: 0.15 }],
      /* l4: the clipper stops, they lean in */
      ["offS", "dl/452367.mp3", 8.15, 0.6, -7, { ph: 1, fo: 0.3, pan: 0.15, nd: 1 }], ["leanS", "dl/454378.mp3", 1.55, 0.8, -3, { ph: 1, fo: 0.3, pan: -0.25 }], ["leanC", "dl/495390.mp3", 2.85, 0.5, -5, { fi: 0.02, fo: 0.2, hp: 110, pan: -0.2 }], ["leanK", "dl/501015.mp3", 0.56, 0.7, -8, { ph: 1, fo: 0.25, pan: 0.25 }], ["setl", "dl/454378.mp3", 0.95, 0.5, -15, { ph: 1, fo: 0.25, pan: -0.3 }],
      ["lean5", "dl/250239.mp3", 1.38, 0.4, -8, { ph: 1, fo: 0.2, hp: 90, pan: -0.28 }], ["lean5c", "dl/394026.mp3", 4.7, 0.45, -13, { fi: 0.02, fo: 0.2, hp: 110, pan: -0.25 }], ["lean6", "dl/454378.mp3", 0.95, 0.8, -7, { ph: 1, fo: 0.3, pan: -0.36 }], ["lean6c", "dl/163164.mp3", 0.8, 0.45, -13, { fi: 0.02, fo: 0.2, hp: 90, pan: -0.34 }], ["lean7", "dl/495390.mp3", 4.0, 0.45, -10, { fi: 0.02, fo: 0.2, hp: 110, pan: 0.22 }],
      ["onS7", "dl/655747.mp3", 0.03, 0.4, -8, { ph: 1, fo: 0.2, pan: 0.12, nd: 1 }], ["offS8", "dl/452367.mp3", 8.15, 0.6, -9, { ph: 1, fo: 0.3, pan: 0.15 }], ["hand8", "dl/495390.mp3", 5.16, 0.4, -14, { fi: 0.02, fo: 0.18, hp: 110 }],
      /* l9-l10: a small breath out, the lie; one gasp, the bench jumps, hands on the head, a hand on the chest */
      ["sigh9", "dl/215380.mp3", 0.06, 0.34, -13, { fi: 0.04, fo: 0.14, hp: 150 }], ["shrug", "dl/495390.mp3", 6.22, 0.4, -14, { fi: 0.02, fo: 0.18, hp: 110 }],
      ["gasp", "dl/349692.mp3", 0.85, 0.52, -6.5, { fi: 0.01, fo: 0.12, pan: -0.25, nd: 1, env: [[0, 0], [0.16, 0], [0.22, -11], [0.34, -20], [0.52, -24]] }], ["rock", "dl/128103.mp3", 18.78, 0.9, -5, { ph: 1, fo: 0.4, pan: -0.25 }], ["jumpC", "dl/495390.mp3", 2.85, 0.5, -6, { fi: 0.01, fo: 0.2, hp: 110, pan: -0.2 }], ["headS", "dl/393899.mp3", 4.88, 0.4, -6, { ph: 1, fo: 0.18, pan: -0.28 }], ["chest", "dl/802602.mp3", 5.82, 0.4, -5, { ph: 1, fo: 0.16, pan: -0.38 }], ["rockE", "dl/454378.mp3", 1.55, 0.6, -10, { ph: 1, fo: 0.3, pan: -0.3 }],
      /* l11-l12: the twenty, two pats, the winter jacket */
      ["dig", "dl/476804.mp3", 5.3, 0.55, -9, { fi: 0.02, fo: 0.2, pan: -0.16 }], ["note", "dl/447458.mp3", 3.1, 0.5, -7, { ph: 1, fo: 0.2, hp: 250, pan: -0.08, nd: 1 }], ["pat", "dl/802602.mp3", 5.82, 0.35, -3, { ph: 1, fo: 0.15, pan: -0.05, vary: 1 }],
      ["jackS", "dl/163164.mp3", 0.4, 0.85, -6, { ph: 1, fi: 0.03, fo: 0.3, pan: -0.15 }], ["jackT", "dl/263454.mp3", 10.7, 0.4, -6, { ph: 1, fo: 0.18, q: 0.8 }], ["jackC", "dl/394026.mp3", 13.6, 0.4, -12, { fi: 0.03, fo: 0.15, hp: 110 }], ["hand12", "dl/734550.mp3", 4.52, 0.3, -16, { ph: 1, fo: 0.15, lp: 1800, pan: 0.12 }], ["onS12", "dl/655747.mp3", 0.03, 0.5, -10, { ph: 1, fo: 0.3, pan: 0.15 }],
      /* l13: the door, his keys */
      ["doorS", "dl/658816.mp3", 0.13, 1.0, -5, { ph: 1, fo: 0.4, pan: -0.35 }], ["bellD", "dl/325191.mp3", 7.24, 1.3, -8, { ph: 1, fo: 0.6, pan: -0.32 }], ["foot13", "dl/523273.mp3", 0.5, 0.4, -8, { ph: 1, fo: 0.18, pan: -0.3 }], ["keys", "dl/708681.mp3", 0.62, 0.5, -10, { ph: 1, fo: 0.2, hp: 300, pan: -0.28 }], ["keys2", "dl/708681.mp3", 0.62, 0.3, -17, { ph: 1, fo: 0.12, hp: 300, pan: -0.28 }],
      ["offS13", "dl/452367.mp3", 8.15, 0.6, -7, { ph: 1, fo: 0.3, pan: 0.15 }], 
      /* l14: the key, the same bip-bip and lock motor as in l1, softer; l15: Senad, his steps, the glass door */
      ["keyC", "dl/495390.mp3", 5.16, 0.4, -17, { fi: 0.02, fo: 0.18, hp: 110, nd: 1 }], ["bipT", "dl/91358.mp3", [2.04, 2.27], 0.15, -16, { ph: 1, fo: 0.03, lp: 5200, room: 0.22, pan: 0.2, nd: 1 }], ["lockT", "dl/425213.mp3", 0, 0.7, -22, { ph: 1, fo: 0.3, lp: 2600, room: 0.2, pan: 0.2, nd: 1 }],
      ["sh16", "dl/495390.mp3", 5.16, 0.35, -17, { fi: 0.02, fo: 0.15, hp: 110, pan: -0.3 }], ["stepG", "dl/523273.mp3", [1.54, 2.53], 0.35, -7, { ph: 1, fo: 0.15, pan: -0.38, step: -3 }], ["doorG", "dl/485111.mp3", 0.12, 0.8, -8, { ph: 1, fo: 0.3, pan: -0.35 }], ["bellG", "dl/494565.mp3", 2.44, 1.0, -15, { ph: 1, fo: 0.6, pan: -0.32 }],
      /* the van; the ONE crash, the loudest of the film: impact with its long body, a real car into a real car under it, sheet metal, glass, the lamp post rings; it steps back before he shouts; the rear light and the bumper only as small bits */
      ["crank", "dl/868287.mp3", 0.28, 0.9, -8, { ph: 1, fi: 0.02, fo: 0.3, hp: 90, lp: 4500 }], ["revA", "dl/873236.mp3", 0.75, 0.5, -7, { fi: 0.05, fo: 0.08, hp: 110, lp: 5000 }],
      ["crB", "dl/426021.mp3", 1.36, 1.7, 1.5, { ph: 1, fo: 0.9, drv: 1.8, env: [[0, 0], [0.24, -1], [0.38, -9], [0.6, -16], [1.6, -26]] }], ["crA", "dl/346299.mp3", 3.5, 0.9, -9, { ph: 1, fo: 0.5, drv: 1.6, pan: -0.1, env: [[0, 0], [0.2, -2], [0.4, -12], [0.9, -20]] }], ["crB2", "dl/451665.mp3", 60.35, 1.2, -4, { ph: 1, fo: 0.6, pan: 0.1, env: [[0, 0], [0.2, -1], [0.32, -10], [0.7, -16], [1.2, -22]] }], ["glsB", "dl/592388.mp3", 0, 1.4, -10, { fo: 0.8, hp: 500, pan: 0.12, env: [[0, 0], [0.32, -2], [0.5, -10], [1.4, -18]] }], ["pole", "dl/188206.mp3", 29.2, 1.0, -7, { ph: 1, fo: 0.7, q: 0.55, pan: 0.2 }],
      ["ltD", "dl/274457.mp3", 8.95, 0.42, -13, { ph: 1, fo: 0.12, hp: 200, pan: -0.25 }], ["ltG", "dl/877216.mp3", 10.62, 0.6, -17, { ph: 1, fo: 0.25, hp: 500, pan: -0.25 }], ["bump", "dl/411525.mp3", 0.84, 0.7, -15, { ph: 1, fo: 0.3, lp: 6000, pan: 0.18 }],
      /* he flies up, the cape, hands on his head */
      ["jumpU", "dl/573719.mp3", 1.4, 0.8, -4, { ph: 1, fo: 0.3, pan: 0.05 }], ["jumpU2", "dl/263454.mp3", 10.7, 0.4, -4, { ph: 1, fo: 0.18 }], ["headU", "dl/393899.mp3", 4.88, 0.4, -9, { ph: 1, fo: 0.18, nd: 1 }],
      ["whoA", "dl/706679.mp3", 0, 0.6, -9, { fi: 0.02, fo: 0.2, hp: 110, lp: 5200, nd: 1 }], ["hitL", "dl/401198.mp3", 3.7, 0.6, -7, { ph: 1, q: 0.6, lp: 420, hp: 45, drv: 3, fo: 0.4, nd: 1 }], ["hitM", "dl/401198.mp3", 3.7, 0.45, -11, { ph: 1, q: 0.85, hp: 200, lp: 1300, drv: 5, fo: 0.3, nd: 1 }], ["whoB", "dl/706679.mp3", 0, 0.5, -15, { q: 0.8, fi: 0.02, fo: 0.15, hp: 110, lp: 3600, nd: 1 }],
      /* the window from the street: palms on a pane, the heavy hit with its own rattle, panes shake on; wet skin squeaks down the glass, each one lower */
      ["palm", "dl/483499.mp3", [0.24, 1.19], 0.3, -8, { ph: 1, fo: 0.12, q: 0.72, drv: 1.3, nd: 1 }], ["body", "dl/452595.mp3", 3.6, 0.5, -4, { ph: 1, fo: 0.25, hp: 60, drv: 1.5, nd: 1 }], ["rattle", "dl/104347.mp3", 1.17, 0.7, -9, { fi: 0.02, fo: 0.45, hp: 150, nd: 1 }],
      ["squk", "dl/540146.mp3", [4.72, 4.39, 3.71], 0.17, -9, { ph: 1, fi: 0.01, fo: 0.05, hp: 380, q: 0.9, step: -2 }],
      /* inside again: he drops into the chair (not cut by the mute: nd) */
      ["flopS", "dl/573719.mp3", 1.4, 0.4, -7, { ph: 1, fo: 0.2, nd: 1, pan: 0.05 }], ["flopL", "dl/501015.mp3", 0.56, 0.3, -14, { ph: 1, fo: 0.15, nd: 1, pan: 0.05 }],
      /* after the silence: only paper and cloth. */
      ["noteB", "dl/447458.mp3", 1.36, 0.36, -10, { ph: 1, fo: 0.15, hp: 250, pan: -0.08 }], ["noteB2", "dl/882946.mp3", 0.28, 0.24, -13, { ph: 1, fo: 0.1, hp: 250, pan: -0.12 }], ["jackB", "dl/163164.mp3", 0.4, 0.75, -10, { ph: 1, fi: 0.02, fo: 0.35, pan: -0.15 }],
      /* l18: the brush on his collar */
      ["brush", "dl/623307.mp3", 13.12, 0.44, -8, { fi: 0.02, fo: 0.12, hp: 220, pan: 0.12 }],
    ],
    duck: 11, bedGain: -3.4,
    mute: (c) => [c.flop + 0.26, c.tw2 - 0.05],   /* everything stops: engine, tails, street (the shop's own floor falls to almost nothing by its own envelope) */
    clipsrc: { near: ["dl/655747.mp3", 1.6, 3.4, 1] }, clip: () => [], rides: () => [],
    /* [file, from s, [[t, dB rms], …], opt]. keep = the living shop: never ducked, never cut dead; aside = where Edin talks to us */
    beds: (c, L) => { const A = { asideDb: -7, asideLp: 1700, aside: aside(c, L), keep: 1, dip: 7 }, H = 0.02, clp = { dur: 3.4, xf: 0.1, flat: 1, lo: 90, hi: 9000, fi: 0.05, fo: 0.02 };
      return [
        ["dl/764581.mp3", 56.2, [[0, -31], [c.de - H, -31], [c.de + H, -80], [c.shop - H, -80], [c.shop + H, -30.5], [c.on3, -31], [L.w("l3", 2) - 0.12, -32], [L.w("l3", 2) - 0.02, -37], [L.e("l3"), -37], [c.eyes - 0.05, -34], [c.eyes, -31], [c.k12, -31.5], [L.s("l12"), -34.5], [L.e("l12"), -34.5], [c.door, -31.5], [c.one - H, -31.5], [c.one + H, -40], [c.up18 - H, -40], [c.up18 + H, -35], [c.out - H, -36], [c.out + H, -64], [c.flop - H, -64], [c.flop + H, -42], [c.flop + 0.26, -66], [c.tw2, -64], [c.jk2, -56], [c.k20 - 0.12, -46], [c.k20 + 0.05, -31.5], [c.filmEnd, -31.5]], { lo: 70, ...A }],
        ["dl/244915.mp3", 22, [[0, -38], [c.de - H, -38], [c.de + H, -80], [c.shop - H, -80], [c.shop + H, -38], [L.w("l3", 2) - 0.12, -39], [L.w("l3", 2) - 0.02, -44], [L.e("l3"), -44], [c.eyes, -38], [c.one - H, -39], [c.one + H, -50], [c.up18 + H, -44], [c.out - H, -45], [c.out + H, -75], [c.k20 - 0.12, -55], [c.k20 + 0.05, -39], [c.filmEnd, -39]], { lo: 120, hi: 6000, pan: -0.3, ...A }],
        /* the street: he stands in the open door; Senad's open door (v7: it steps back when we are inside with him, it covered the "me" of "Zatvorio me"); THE ONE PICTURE = what is behind the glass; c.out = we stand in it */
        ["dl/727878.mp3", 4, [[0, -35], [c.de - H, -36], [c.de + H, -80], [c.shop - H, -80], [c.shop + H, -42], [L.s("l3"), -47], [c.eyes, -42], [c.door - 0.02, -42], [c.door + 0.1, -32], [c.win13 - H, -30], [c.win13 + 0.12, -39], [L.e("l13"), -39], [c.k14 + H, -41], [c.k15 - H, -40], [c.k15 + H, -39], [L.e("l15") - 0.02, -39], [L.e("l15") + 0.05, -32], [c.one - 0.24, -32], [c.one - 0.14, -39], [c.one - H, -39], [c.one + H, -30], [c.up18 - H, -31], [c.up18 + H, -37], [c.out - H, -36], [c.out + H, -30], [c.slam - 0.02, -30], [c.slam + 0.1, -22], [c.flop - H, -22], [c.flop + H, -44], [c.flop + 0.26, -62], [c.k20 - 0.1, -60], [c.k20 + 0.05, -42], [c.filmEnd, -42]], { lo: 90, hi: 5000, flat: 1, pan: -0.1 }],
        ["dl/553259.mp3", 2.6, [[c.door, -50], [c.door + 0.4, -38], [c.win13 - H, -36], [c.win13 + 0.12, -44], [c.k14, -43], [c.k15, -50]], { lo: 90, flat: 1, pan: -0.25 }],
        /* Germany: a crane's hum, somebody hammers on iron, far away */
        ["dl/524579.mp3", 16, [[c.de - H, -70], [c.de + H, -32], [c.shop - H, -32], [c.shop + H, -70]], { lo: 130, hi: 3200, flat: 1, pan: 0.25 }], ["dl/395788.mp3", 45.6, [[c.de - H, -70], [c.de + H, -30], [c.shop - H, -29], [c.shop + H, -70]], { lo: 120, hi: 7000, flat: 1, pan: -0.25 }],
        /* the clipper: soft at his ear (its stop on "Kolika" is the joke), one hard stroke, on again under Senad */
        /* its buzz sits at 1-4 kHz, on the i of "mir": under that line it is only a dull hum, it opens up after the word */
        ["dl/655747.mp3", 1.6, [[c.on3 + 0.06, -34], [c.on3 + 0.25, -28], [L.w("l3", 2) - 0.14, -29], [L.w("l3", 2) - 0.02, -44], [L.e("l3") - 0.06, -44], [c.eyes, -30], [c.off4 + 0.01, -28]], { ...clp, hi: 700, pan: 0.15 }],
        ["dl/655747.mp3", 1.6, [[L.e("l3") - 0.06, -46], [L.e("l3") + 0.1, -25], [c.eyes, -21.5], [c.off4 + 0.01, -20.5]], { ...clp, pan: 0.15 }],
        ["dl/662311.mp3", 1.2, [[c.on7 + 0.02, -19], [c.on7 + 0.1, -17], [c.off8, -18]], { ...clp, dur: 2.6, q: 0.88, pan: 0.1 }],
        ["dl/655747.mp3", 1.6, [[c.on12 + 0.05, -30], [c.on12 + 0.3, -26], [c.door + 0.3, -31], [L.w("l13", 5) + 0.2, -31], [L.w("l13", 5) + 0.35, -40], [c.off13 + 0.01, -38]], { ...clp, hi: 2600, pan: 0.18 }],
        /* the van: its diesel idles behind the glass; from the street we stand beside it (brighter, louder) until the cut back inside */
        ["dl/622829.mp3", 8.2, [[c.eng + 0.22, -40], [c.eng + 0.45, -26], [c.cr1, -25], [c.up18 - H, -29], [c.up18 + H, -33], [c.out - H, -33], [c.out, -50]], { lo: 90, hi: 3600, flat: 1, fi: 0.05, pan: -0.1 }],
        ["dl/622829.mp3", 11.0, [[c.out - H, -40], [c.out + H, -30], [c.slam - 0.02, -30], [c.slam + 0.1, -21], [c.flop - H, -21], [c.flop, -40]], { lo: 80, hi: 9000, flat: 1, pan: 0.2 }],
      ]; },
    rooms: (c) => [["dl/860933.mp3", 0, c.flop + 0.26, -46], ["dl/860933.mp3", c.tw2, c.filmEnd - 0.05, -46]],
  });
})();
