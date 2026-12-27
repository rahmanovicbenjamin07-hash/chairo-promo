/* episodes/na-nulu.js: lines (NARACIJA.md, approved word for word), cues, sounds. NO MUSIC. Times of the picture come only from here. */
/* a moment inside a word: k = 0 its start, 1 the start of the next word (or the end of the line) */
const lerpW = (L, id, n, k) => { const a = L.w(id, n); let b; try { b = L.w(id, n + 1); } catch (_) { b = L.e(id); } return a + (b - a) * k; };
/* a laugh that goes on under the next shot: ridden up while they roar (both recordings die away), from the cut to the chair 9 dB lower, gone at the clipper */
const under = (c, t0) => [[0, 1], [0.35, 2], [c.d17 - t0 - 0.02, 5], [c.d17 - t0 + 0.05, -4], [c.clk - t0, -9]];
Object.assign(window.Z, {
  /* round 3: a small step faster than round 2: rates +4 … +12 %, 0.12-0.28 s between replies, longer after a line that has to be taken in; the action beats sit in the longer gaps.
     v10 = the real takes (config.takes): only gap, keep, fx, takeTempo (else config.takes.tempo) and dbT count for them; rate, say, db, tail, head are for the free voices.
     l4: "kasnio dva" is close to "kasnije od dva"; 1.12 is the tempo at which Whisper hears it right most often (1.04, 1.08, 1.18 and 1.25 are worse): check it again after any change. l10 0.82: he says it out of breath, 8 syllables/s in the raw take.
     free voices, l2: with "minut" this voice says "minuta" (a 0.1 s vowel after the t); with "minutt" it does not. keep 0.18: the t and the pause after it stay */
  vo: [
    { id: "l1", takeTempo: 1.16, who: "dino", gap: 0.1, keep: 0.16, rate: "+10%", tail: 3, say: "Ako Haris dođe u pet. Brij me na nulu!", speak: "Ako Haris dođe u pet, brij me na nulu!" },
    { id: "l2", takeTempo: 1.12, who: "dino", gap: 0.14, keep: 0.18, rate: "+10%", tail: 3, say: "Ako zakasni i minutt, šišaš me džabe godinu dana!", speak: "Ako zakasni i minut, šišaš me džabe godinu dana!" },
    { id: "l3", takeTempo: 1.06, who: "kenan", gap: 0.22, rate: "+8%", tail: 1, speak: "Siguran si?", say: "Siguran sii?" },                              /* "Uuu": the bet is complete */
    { id: "l4", takeTempo: 1.12, who: "dino", gap: 0.12, rate: "+8%", db: 1.5, tail: 3, speak: "Na svoju svadbu kasnio dva sata!" },
    { id: "l5", takeTempo: 1.1, dbT: 1.5, who: "kenan", gap: 0.2, rate: "+8%", tail: 3, speak: "Važi." },
    { id: "l6", who: "dino", gap: 0.55, keep: 0.08, rate: "+8%", tail: 3, speak: "Harise, gdje si?" },                /* the hard shake first; straight cut to 16:58 */
    { id: "l7", takeTempo: 1.15, who: "haris", gap: 0.2, keep: 0.08, rate: "+10%", fx: "phone", db: 1, tail: 3, speak: "Evo me, krenuo sam!" },   /* out of the phone, in front */
    { id: "l8", takeTempo: 1.25, who: "dino", gap: 0.35, keep: 0.1, rate: "+10%", tail: 3, speak: "Znači, još je pod tušem!" },          /* they all laugh first */
    { id: "l9", who: "haris", gap: 0.9, fx: "glass", rate: "+8%", tail: 3, speak: "Evo me!" },                        /* the laugh peels off man by man; knock */
    { id: "l9b", takeTempo: 1.0, who: "dino", gap: 1.4, rate: "+12%", db: -1, fx: "low", tail: 3, speak: "Moram ga zadržati tri minuta!" },   /* his face (1.1 s), up to the clock, down to the bench */
    { id: "l10", takeTempo: 0.82, dbT: 1.5, who: "dino", gap: 1.05, rate: "+2%", db: 1, tail: 3, say: "Jesil zaključao auto?", speak: "Jesi l' zaključao auto?" },  /* they nod, he runs, he blocks the door */
    { id: "l11", who: "haris", gap: 0.12, rate: "+10%", tail: 2, speak: "Jesam." },
    { id: "l12", who: "dino", gap: 0.12, rate: "+6%", tail: 3, speak: "Siguran?" },
    { id: "l13", takeTempo: 1.25, who: "dino", gap: 1.15, rate: "+8%", tail: 3, speak: "Godinu dana džabe!" },                          /* Haris: key, car, goes; 16:59, the bench cheers */
    { id: "l14", takeTempo: 1.25, dbT: 1.5, who: "haris", gap: 0.65, rate: "+8%", db: 1, tail: 3, speak: "Jesam!" },                                     /* BIP-BIP first */
    { id: "l15", takeTempo: 1.15, dbT: 0.5, who: "dino", gap: 0.3, keep: 0.08, rate: "+8%", tail: 3, speak: "Čekaj, brate!" },
    { id: "l16", takeTempo: 1.05, dbT: 1.5, who: "kenan", gap: 1.6, rate: "+4%", db: 1.5, tail: 3, speak: "Dođi na nulu!" },                         /* the sleeve, over the threshold, 17:00; he collects the bet */
    { id: "l18", takeTempo: 1.25, who: "haris", gap: 3.46, keep: 0.12, rate: "+10%", tail: 3, speak: "Pet i tri! Kasniš!" },            /* the bench laughs, the chair, BZZZ, then the finished head */
    { id: "l19", takeTempo: 1.02, who: "dino", gap: 0.24, rate: "+6%", tail: 3, speak: "Otkud ti na vrijeme?!" },
    { id: "l20", takeTempo: 1.04, who: "haris", gap: 0.28, keep: 0.1, rate: "+12%", tail: 3, speak: "Javilo mi dva sata ranije, meni taman." },
    { id: "l21", takeTempo: 1.05, who: "dino", gap: 0.4, rate: "+6%", tail: 3, speak: "Ti si znao!" },
    { id: "l22", takeTempo: 1.04, who: "kenan", gap: 0.2, rate: "+7%", tail: 3, speak: "Chairo svakom klijentu javi na vrijeme." },
    { id: "cta", takeTempo: 1.0, who: "kenan", gap: 0.2, keep: 0.1, rate: "+10%", tail: 3, speak: "Klikni link u bio, tamo imaš sve." },
  ],
  /* named moments (never seconds in the picture) */
  cues: (L) => { const { s, e, w } = L, c = {};
    /* 1-5 the bet, 16:55 */
    c.pt = w("l1", 7) - 0.06; c.fin = w("l2", 2) - 0.08; c.fre = w("l2", 4) - 0.06; c.yr = w("l2", 7) - 0.08; c.uuu = e("l2") - 0.3; c.k3 = s("l3") - 0.08; c.b4 = s("l4") - 0.08; c.shr = w("l4", 3) - 0.04; c.nod4 = w("l4", 4); c.lg4 = e("l4") - 0.14; c.pan5 = e("l4") + 0.16;
    c.grab = s("l5") + 0.2; c.clap = e("l5") - 0.06; c.shkE = c.clap + 0.46; c.grin5 = c.clap + 0.1;
    /* 6-9 the call, 16:58 */
    c.call = s("l6") - 0.12; c.lis = w("l6", 1) - 0.02; c.con = s("l7") - 0.06; c.lgh = e("l7") - 0.03;
    c.knk = s("l9") - 0.42; c.stop9 = c.knk + 0.06; c.tdie = c.knk - 0.5; c.edie = c.tdie - 0.44; c.winE = c.edie - 0.02; c.win = c.winE - 0.92; c.lk9 = e("l8") - 0.05;
    c.face = s("l9") + 0.8; c.slide = c.face + 0.08; c.touch = c.face + 0.28; c.swal = c.face + 0.54;   /* "Evo me!" stays up 0.83 s */
    /* the plan: his eyes go up to the clock (one loud tick), he bends down to the bench, they nod, he runs */
    c.plan = c.face + 0.81; c.up9 = c.plan - 0.08; c.tick9 = c.plan + 0.06; c.bend = s("l9b") - 0.1; c.nod9 = e("l9b") - 0.24; c.run = e("l9b") + 0.12; c.rip = c.run + 0.28; c.ext = c.run + 0.57;
    /* 10-15 the street: 16:58, he blocks the door */
    c.shut = c.ext + 0.03; c.blk0 = c.ext + 0.12; c.slam = c.ext + 0.3; c.stopH = c.slam + 0.06;
    c.ptA = w("l10", 2) - 0.2; c.ptE = s("l12") - 0.24; c.key = s("l12") + 0.26; c.lkC = c.key + 0.38; c.goB = e("l12") + 0.27;
    /* behind Haris's back: 16:59, the bench cheers, the cape */
    c.cls = c.goB + 0.24; c.t59 = c.cls + 0.35; c.cheer = c.t59 + 0.16; c.up13 = s("l13") - 0.06;
    c.har = e("l13") + 0.05; c.capeW = c.har - 0.2; c.bip = c.har + 0.17; c.bip2 = c.bip + 0.28; c.eyes = c.bip2 + 0.06; c.turnB = s("l14") - 0.1; c.back = s("l14") + 0.24; c.duck = e("l14") - 0.18; c.lun = s("l15") - 0.28; c.grb = c.lun + 0.56; c.thrC = c.grb + 1.03;
    c.land = c.thrC + 0.34; c.lookUp = c.land + 0.14;
    /* 16, the bench laughs (sound from "-lu", the cut right after his line and a short smile), he sits, the stroke, 17:00 */
    c.k16 = s("l16") - 0.14; c.capeO = c.k16 + 0.08; c.lauS = lerpW(L, "l16", 2, 0.5); c.lau = e("l16") + 0.16; c.slap = c.lau + 0.3; c.d17 = c.lau + 1.0; c.clk = c.d17 + 0.24; c.close = c.d17 + 0.63; c.bz0 = c.close + 0.1; c.bz1 = c.bz0 + 1.05; c.drop = c.bz1 - 0.14; c.blk = c.bz1 + 0.03;
    /* 17:03 */
    c.end3 = s("l18") - 0.36; c.tp = [s("l18") + 0.1, s("l18") + 0.52, w("l18", 3) + 0.08, w("l18", 3) + 0.46]; c.burst = s("l19") - 0.04; c.rise = s("l20") - 0.41; c.up = c.rise + 0.43; c.k21 = s("l21") - 0.15; c.turn21 = c.k21 + 0.06; c.k22 = s("l22") - 0.1; c.cam22 = s("l22") + 0.12;
    c.cta = s("cta") - 0.4; c.filmEnd = e("cta") + 0.6; return c; },
  /* sounds only the mix needs */
  xcues: (c, L) => { const s = L.s, e = L.e, w = L.w, run = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d);
    c.off0 = 0.03; c.ptS = c.pt - 0.04; c.finS = c.fin - 0.04; c.uuuS = c.uuu; c.shrS = c.shr; c.lg4S = c.lg4; c.reachS = c.grab; c.clapS = c.clap; c.shkS = [c.clap + 0.12, c.clap + 0.32];
    c.tk1 = c.call + 0.01; c.tk = run(c.call + 1.01, 12, 1).filter((t) => t < c.knk - 0.2); c.tkT = c.thrC + 0.1; c.pull6 = c.call + 0.03;
    c.lgE = c.lgh; c.lgT = c.lgh + 0.05; c.lgD = c.lgh + 0.02; c.lgD2 = e("l8") - 0.03; c.stepW = run(c.win + 0.08, 4, 0.27); c.knkS = [c.knk, c.knk + 0.19];
    c.gulp = c.swal; c.tick9S = c.tick9; c.bendS = c.bend + 0.04; c.nodS = c.nod9 + 0.06; c.jerkR = c.run; c.stepR = [c.run + 0.11, c.run + 0.27, c.run + 0.42, c.run + 0.55]; c.yank = c.rip; c.bellR = c.rip + 0.05;
    c.shutS = c.shut + 0.02; c.slamS = c.slam; c.slamS2 = c.slam + 0.05; c.stepA = [c.ext + 0.06, c.ext + 0.28]; c.footH = c.stopH + 0.02; c.ptaS = c.ptA; c.keyS = c.key; c.stepG = run(c.goB + 0.2, 4, 0.39); c.sigh = c.cls - 0.16; c.lean13 = c.cls + 0.14; c.tick59 = c.t59; c.capeS = c.capeW + 0.23; c.fistS = c.up13;
    c.bipS = [c.bip, c.bip2]; c.clunk = c.bip + 0.02; c.turnH = c.turnB + 0.12; c.stepB = run(c.back + 0.22, 2, 0.4); c.stepL = [c.lun + 0.08, c.lun + 0.24, c.lun + 0.4, c.lun + 0.54]; c.grbS = c.grb; c.slide15 = c.grb + 0.1; c.stepH = run(c.grb + 0.2, 3, 0.34); c.slideT = c.thrC + 0.04;
    c.doorT = c.thrC - 0.04; c.bellT = c.thrC + 0.08; c.foot17 = c.land; c.strike = c.land; c.lauE = c.lauS; c.lauT = c.lauS + 0.1; c.slapS = [c.slap, c.slap + 0.42]; c.chairT = c.k16 + 0.02; c.capeOS = c.capeO; c.capeO2 = s("l16") + 0.6; c.sit17 = c.d17 + 0.02; c.onC = c.clk; c.lockS = c.bz1 + 0.06; c.offC = c.end3 + 0.03;
    c.taps = c.tp; c.burstS = c.burst + 0.02; c.burstC = c.burst + 0.05; c.riseS = c.rise + 0.02; c.riseW = c.rise + 0.16; c.creak21 = c.turn21 + 0.05; c.br = run(c.k22 + 0.3, 4, 0.52); c.bellO = c.cta + 0.06; },
  /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }]. Every file = Freesound CC0 (source/sounds.md, ../sjedi/REVIEW.md) */
  sfx: [
    /* the bet */
    ["off0", "dl/452367.mp3", 8.15, 0.6, -14, { ph: 1, fo: 0.3, pan: 0.3 }], ["ptS", "dl/495390.mp3", 1.42, 0.4, -15, { fi: 0.02, fo: 0.18, hp: 110, pan: -0.2 }], ["finS", "dl/495390.mp3", 4.0, 0.4, -14, { fi: 0.02, fo: 0.18, hp: 110, pan: -0.2 }],
    ["uuuS", "dl/264499.mp3", 0.10, 0.86, -13, { fi: 0.01, fo: 0.36, pan: -0.35, nd: 1 }], ["shrS", "dl/495390.mp3", 5.16, 0.4, -24, { fi: 0.02, fo: 0.18, hp: 110, pan: -0.15 }], ["lg4S", "dl/44884.mp3", 83.38, 0.62, -8, { fo: 0.35, pan: -0.4 }],
    ["reachS", "dl/495390.mp3", 2.85, 0.4, -15, { fi: 0.02, fo: 0.18, hp: 110, pan: 0.15 }], ["clapS", "dl/771247.mp3", 15.63, 0.42, -4, { ph: 1, fo: 0.2, nd: 1 }], ["shkS", "dl/495390.mp3", 1.42, 0.45, -11, { fi: 0.02, fo: 0.2, hp: 110 }],
    /* 16:58 */
    ["tk1", "dl/657255.mp3", 0.3, 0.34, -11, { ph: 1, fo: 0.12, pan: 0.3 }], ["tk", "dl/657255.mp3", [0.67, 0.3], 0.34, -17, { ph: 1, fo: 0.12, pan: 0.3 }], ["pull6", "dl/476804.mp3", 5.3, 0.5, -12, { fi: 0.02, fo: 0.2 }],
    ["lgE", "dl/44884.mp3", 73.91, (c) => c.edie - c.lgh, -7, { fo: 0.07, pan: 0.45 }], ["lgT", "dl/859265.mp3", 7.88, (c) => c.tdie - c.lgh - 0.05, -7, { fo: 0.08, pan: -0.5 }],
    ["lgD", "../vo-takes/dino-laugh.wav", 0.12, (c) => c.l8s - c.lgh + 0.02, -5, { fo: 0.06 }], ["lgD2", "../vo-takes/dino-laugh.wav", 0.55, (c) => c.stop9 - c.l8e + 0.03, -1.5, { fo: 0.03 }],   /* his own laugh, out of his take (before v10: dl/450528.mp3, 21.91 and 24.32) */
    ["stepW", "dl/565716.mp3", [0.16, 0.78, 1.38, 0.16], 0.4, -21, { ph: 1, fo: 0.2, pan: -0.5, lp: 1500 }], ["knkS", "dl/483499.mp3", [0.262, 0.74], 0.24, -2.5, { ph: 1, fo: 0.1, pan: -0.15 }],
    /* his face: only this one */
    ["gulp", "dl/150442.mp3", 0.11, 0.18, -8, { over: 1, fo: 0.03 }],
    /* the plan: one loud tick as he looks up; he bends down; the run */
    ["tick9S", "dl/657255.mp3", 0.67, 0.34, -5, { ph: 1, fo: 0.14, pan: 0.3, room: 0.18, nd: 1 }], ["bendS", "dl/495390.mp3", 2.85, 0.5, -13, { fi: 0.02, fo: 0.2, hp: 110, pan: -0.2 }], ["nodS", "dl/263454.mp3", 10.7, 0.4, -16, { ph: 1, fo: 0.18, pan: -0.4 }],
    ["jerkR", "dl/495390.mp3", 2.85, 0.5, -9, { fi: 0.01, fo: 0.2, hp: 110 }], ["stepR", "dl/459965.mp3", [0.84, 1.09, 0.0, 0.84], 0.27, -5, { ph: 1, fo: 0.09, pan: -0.1 }], ["yank", "dl/658816.mp3", 0.13, 1.1, -4, { ph: 1, fo: 0.4, pan: -0.1 }], ["bellR", "dl/325191.mp3", 7.24, 1.3, -8, { ph: 1, fo: 0.6, pan: -0.1 }],
    /* the street: he shuts the door behind him, both hands on the frame, Haris stops */
    ["shutS", "dl/658816.mp3", 0.13, 0.6, -10, { ph: 1, fo: 0.3, pan: -0.3 }], ["slamS", "dl/802602.mp3", 5.82, 0.4, -6.5, { ph: 1, fo: 0.16, pan: -0.4 }], ["slamS2", "dl/802602.mp3", 5.82, 0.4, -8.5, { ph: 1, fo: 0.16, pan: 0.1 }],
    ["stepA", "dl/523273.mp3", [0.5, 2.53], 0.4, -12, { ph: 1, fo: 0.18, pan: 0.3 }], ["footH", "dl/523273.mp3", 1.54, 0.4, -9, { ph: 1, fo: 0.18, pan: 0.2 }], ["ptaS", "dl/495390.mp3", 4.0, 0.4, -14, { fi: 0.02, fo: 0.18, hp: 110, pan: -0.1 }], ["keyS", "dl/495390.mp3", 6.22, 0.45, -14, { fi: 0.02, fo: 0.2, hp: 110, pan: 0.2 }],
    ["stepG", "dl/523273.mp3", [0.5, 1.54, 2.53, 3.49, 5.89], 0.4, -8, { ph: 1, fo: 0.18, pan: 0.45, step: -2 }], ["sigh", "dl/215380.mp3", 0.03, 0.66, -5, { fi: 0.03, fo: 0.2, hp: 150, pan: -0.15 }], ["lean13", "dl/802602.mp3", 5.82, 0.4, -12, { ph: 1, fo: 0.15, pan: -0.1 }],
    ["tick59", "dl/657255.mp3", 0.67, 0.34, -6, { ph: 1, fo: 0.14, pan: 0.2, room: 0.15, nd: 1 }], ["capeS", "dl/637534.mp3", 1.15, 1.0, -11, { ph: 1, fo: 0.4, pan: 0.35, lp: 2600 }], ["fistS", "dl/495390.mp3", 5.16, 0.4, -12, { fi: 0.02, fo: 0.18, hp: 110, pan: -0.15 }],
    ["bipS", "dl/91358.mp3", [2.04, 2.27], 0.15, -5, { ph: 1, fo: 0.03, lp: 5200, room: 0.22, pan: 0.45, nd: 1 }], ["clunk", "dl/425213.mp3", 0.0, 0.7, -14, { ph: 1, fo: 0.3, lp: 2600, room: 0.2, pan: 0.45 }],
    ["turnH", "dl/523273.mp3", 2.53, 0.35, -13, { ph: 1, fo: 0.15, pan: 0.3 }], ["stepB", "dl/523273.mp3", [0.5, 3.49, 1.54], 0.4, -10, { ph: 1, fo: 0.18, pan: 0.2 }], ["stepL", "dl/459965.mp3", [0.84, 1.09, 0.0, 0.84], 0.27, -9, { ph: 1, fo: 0.09, pan: 0.05 }],
    ["grbS", "dl/263454.mp3", 10.7, 0.4, -7, { ph: 1, fo: 0.18, nd: 1 }], ["slide15", "dl/329514.mp3", 4.5, (c) => c.thrC - c.grb + 0.1, -13, { fo: 0.2, pan: 0.1, nd: 1 }], ["stepH", "dl/565716.mp3", [0.16, 0.78, 1.38], 0.4, -9, { ph: 1, fo: 0.18, pan: -0.1 }],
    /* 17:00 */
    ["tkT", "dl/657255.mp3", 0.3, 0.3, -15, { ph: 1, fo: 0.12 }], ["doorT", "dl/658816.mp3", 0.13, 0.7, -13, { ph: 1, fo: 0.4, pan: -0.2 }], ["slideT", "dl/210278.mp3", 3.05, 0.5, -11, { fo: 0.15, hp: 200, pan: 0.2 }], ["bellT", "dl/494565.mp3", 0.28, 1.2, -9, { fo: 0.6, pan: -0.2 }], ["foot17", "dl/523273.mp3", 6.86, 0.45, -3, { ph: 1, fo: 0.2 }], ["strike", "dl/658591.mp3", 18.08, 2.6, -2.5, { ph: 1, fo: 1.9 }],
    ["chairT", "dl/804959.mp3", 0.28, 1.0, -10, { fi: 0.03, fo: 0.4, pan: 0.15 }], ["capeOS", "dl/637534.mp3", 1.15, 1.1, -9, { ph: 1, fo: 0.4 }], ["capeO2", "dl/263454.mp3", 10.7, 0.4, -13, { ph: 1, fo: 0.18, pan: 0.1 }],
    /* round 4: the bench. The same two men as in the call, other passages; full in their shot, lower under the chair, gone when the clipper starts */
    ["lauE", "dl/44884.mp3", 33.235, (c) => c.clk - c.lauE + 0.03, -6, { fo: 0.1, pan: 0.05, env: (c) => under(c, c.lauE) }], ["lauT", "dl/859265.mp3", 12.65, (c) => c.clk - c.lauT + 0.03, -6, { fo: 0.1, pan: -0.4, env: (c) => under(c, c.lauT) }], ["slapS", "dl/263454.mp3", 10.7, 0.4, -11, { ph: 1, fo: 0.18, pan: -0.3 }],
    ["sit17", "dl/573719.mp3", 1.4, 0.8, -10, { ph: 1, fo: 0.4 }], ["onC", "dl/655747.mp3", 0.03, 0.7, -6, { ph: 1, fo: 0.3, pan: -0.15 }], ["lockS", "dl/844390.mp3", 0.2, 0.5, -10, { ph: 1, fo: 0.2, pan: 0.2 }],
    /* 17:03 */
    ["offC", "dl/452367.mp3", 8.15, 0.6, -10, { ph: 1, fo: 0.3, pan: 0.3 }], ["taps", "dl/349896.mp3", 0.028, 0.09, -11, { ph: 1, fo: 0.04, pan: -0.3, vary: 1, nd: 1 }], ["burstS", "dl/263454.mp3", 10.7, 0.4, -8, { ph: 1, fo: 0.18 }], ["burstC", "dl/454378.mp3", 0.95, 0.8, -10, { ph: 1, fo: 0.35 }],
    ["riseS", "dl/476804.mp3", 1.2, 0.5, -8, { fi: 0.02, fo: 0.2, pan: -0.2 }], ["riseW", "dl/495390.mp3", 6.22, 0.5, -10, { fi: 0.02, fo: 0.2, hp: 110, pan: -0.2 }], ["creak21", "dl/454378.mp3", 1.55, 0.7, -20, { ph: 1, fo: 0.3 }], ["br", "dl/623307.mp3", [13.12, 13.84, 13.12, 13.84], 0.44, -6, { fi: 0.02, fo: 0.12, hp: 220, pan: -0.1 }], ["bellO", "dl/494565.mp3", 0.28, 1.3, -11, { fo: 0.7, pan: -0.2 }],
  ],
  duck: 11,        /* only the effects step back under a voice; the living shop (flat beds) never moves */
  bedGain: -3.4,
  mute: (c) => [c.face, c.plan],   /* his face: everything is cut dead, only the swallow (over) is heard */
  clipsrc: { near: ["dl/655747.mp3", 1.6, 3.4, 1], cut: ["dl/662311.mp3", 1.2, 2.6, 0.88] },
  clip: (c, L) => [[c.bz0, c.bz1, -3.4, "cut"]],
  rides: (c, L) => [["near", [[c.clk + 0.1, -40, 1], [c.clk + 0.16, -21, 1], [c.close, -17, 1.02], [c.bz0, -11, 1.05]], 0], ["near", [[c.bz1 - 0.02, -13, 1.03], [c.end3 - 0.02, -20, 1], [c.end3 + 0.05, -40, 1]], -0.1]],
  /* flat = the living shop: never ducked. The street when the door is open or we are outside */
  beds: (c, L) => [
    ["dl/764581.mp3", 11.1, [[0, -32], [c.rip, -33], [c.ext - 0.01, -34], [c.ext + 0.02, -50], [c.thrC - 0.01, -50], [c.thrC + 0.02, -33], [c.k16, -32], [c.clk, -34], [c.end3, -32], [c.filmEnd, -33]], { lo: 70, flat: 1 }],
    ["dl/244915.mp3", 22, [[0, -39], [c.ext - 0.02, -40], [c.ext + 0.02, -60], [c.thrC - 0.02, -60], [c.thrC + 0.02, -40], [c.clk, -43], [c.end3, -39], [c.filmEnd, -39]], { lo: 120, hi: 6000, flat: 1, pan: -0.3 }],
    ["dl/727878.mp3", 4, [[0, -40], [c.win, -39], [c.rip, -39], [c.rip + 0.08, -28], [c.ext, -28], [c.goB, -29.5], [c.thrC, -29.5], [c.thrC + 0.03, -29], [c.k16, -31], [c.k16 + 0.4, -41], [c.filmEnd, -42]], { lo: 80, flat: 1 }],
    ["dl/553259.mp3", 2.6, [[c.rip, -50], [c.ext, -34], [c.ext + 0.6, -31], [c.ext + 2.2, -38], [c.thrC, -40], [c.thrC + 0.03, -60]], { lo: 80, flat: 1, pan: -0.3 }],
  ],
  rooms: (c) => [["dl/860933.mp3", 0, c.filmEnd - 0.05, -46]],
});
