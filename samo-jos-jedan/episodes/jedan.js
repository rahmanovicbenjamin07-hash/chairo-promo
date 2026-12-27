/* episodes/jedan.js: lines (NARACIJA.md v1, approved), cues, sounds. NO MUSIC. Times are story seconds; config.speed plays them 1.1x faster. */
Object.assign(window.Z, {
  vo: [
    /* 2026 */
    { id: "l1", who: "t18", gap: 0.1, keep: 0.08, speak: "Kenane, spašavaj, večeras vodim Amru na doček!" },
    { id: "l2", who: "kenan", gap: 0.02, rate: "+6%", speak: "Imaš termin?" },
    { id: "l3", who: "t18", gap: 0.02, keep: 0.08, speak: "Ma kakav termin, sačekat ću pet minuta." },
    { id: "l4", who: "kenan", gap: 0.03, speak: "Samo još jedan ispred tebe." },
    { id: "cd", who: "ua", gap: 0.1, keep: 0.3, fx: "muf", nd: 1, db: 1, speak: "Tri, dva, jedan!" },
    { id: "cdb", who: "ub", with: "cd", late: 0.03, keep: 0.3, fx: "muf", nd: 1, db: -7, speak: "Tri, dva, jedan!" },
    { id: "cdc", who: "uc", with: "cd", late: 0.05, keep: 0.3, fx: "muf", nd: 1, db: -7, speak: "Tri, dva, jedan!" },
    /* 2038 */
    { id: "l5", who: "amra", gap: 0.42, keep: 0.08, rate: "+4%", pitch: "+4Hz", say: "Tariče, matičar nas čekaa!", speak: "Tariče, matičar nas čeka!" },
    { id: "l6", who: "t30", gap: 0.02, keep: 0.08, speak: "Amra, sljedeći sam." },
    { id: "l7", who: "kenan", gap: 0.02, speak: "Samo još jedan." },
    { id: "sn", who: "ua", gap: 0.1, nd: 1, room: 0.08, db: 3, speak: "Novaaa!" },
    { id: "snb", who: "ub", with: "sn", late: 0.03, nd: 1, room: 0.08, db: -9, speak: "Novaaa!" },
    { id: "snc", who: "uc", with: "sn", late: 0.05, nd: 1, room: 0.08, db: -9, speak: "Novaaa!" },
    /* 2053 */
    { id: "l8", head: 5, who: "sin", gap: 0.16, keep: 0.08, speak: "Babo, mama pita kad ćeš kući." },
    { id: "l9", who: "t45", gap: 0.04, speak: "Samo još jedan ispred mene." },
    /* 2078 */
    { id: "l10", who: "kenan", gap: 1.15, rate: "+8%", keep: 0.08, speak: "Izvoli, ti si." },
    { id: "l11", who: "t70", gap: 0.1, keep: 0.08, rate: "-4%", pitch: "-22Hz", speak: "Nema žurbe, čekam." },
    { id: "l12", who: "t70", gap: 0.36, rate: "+0%", pitch: "-8Hz", tail: 10, speak: "Ja?" },
    { id: "l13", who: "t70", gap: 0.3, rate: "+10%", keep: 0.08, speak: "Kenane, spašavaj, večeras vodim Amru na doček." },
    { id: "l14", head: 5, who: "kenan", gap: 1.35, rate: "+4%", tail: 11, say: "Pa šta da šišaam?", speak: "Pa šta da šišam?" },
    { id: "l15", who: "unuk", gap: 0.14, rate: "+12%", speak: "Imam termin u pet." },
    { id: "l16", who: "t70", gap: 0.12, speak: "Kad si ti zakazao?" },
    { id: "l17", head: 5, who: "unuk", gap: 0.05, rate: "+14%", keep: 0.08, speak: "Jutros, dedo." },
    { id: "l18", who: "kenan", gap: 0.85, speak: "Samo još jedan ispred tebe." },
    { id: "l19", tempo: 1.12, who: "amra70", gap: 0.72, keep: 0.08, rate: "+4%", head: 3, say: "Ljepotanu! Kasnimo pedeset dvije godine.", speak: "Ljepotanu, kasnimo pedeset dvije godine." },
    { id: "l20", head: 5, who: "kenan", gap: 0.7, keep: 0.08, speak: "Da ti klijenti ne ostare na klupi, nek zakažu sami u aplikaciji." },
    { id: "cta", who: "kenan", gap: 0.2, keep: 0.08, speak: "Klikni link u bio, tamo imaš sve." },
  ],
  /* named moments (never seconds in the picture) */
  cues: (L) => { const { s, e, w } = L, c = {};
    c.hair = 0.06;                                                                                   // frame 0: the cap is already coming off, the hair springs
    c.bench = s("l4") + 0.5;                                                                         // the whole bench looks at him
    /* a year passes, three times: capD (the cap starts down) → capB (it is over his eyes) → fw (fireworks) → yr…yrE (the year rolls) → coat (the leaving client covers the bench, everything swaps behind him) → capU (it goes up) */
    c.capD1 = e("l4") - 0.2; c.capB1 = c.capD1 + 0.3; c.yr1 = w("cd", 2) - 0.02; c.yrE1 = c.yr1 + 0.62; c.fw1 = c.yr1 + 0.1; c.coat1 = c.yr1 + 0.46; c.capU1 = s("l5") + 0.24;
    c.capD2 = e("l7") + 0.02; c.capB2 = c.capD2 + 0.28; c.yr2 = Math.max(s("sn") + 0.08, c.capB2 - 0.08); c.yrE2 = c.yr2 + 0.62; c.fw2 = c.yr2 + 0.06; c.coat2 = c.yr2 + 0.44; c.capU2 = s("l8") + 0.24;
    c.capD3 = e("l9") - 0.06; c.capB3 = c.capD3 + 0.28; c.yr3 = c.capB3 + 0.04; c.yrE3 = c.yr3 + 0.66; c.fw3 = c.yr3 + 0.1; c.coat3 = c.yr3 + 0.4; c.clipOff = s("l10") - 0.08; c.capU3 = e("l11") + 0.06;
    c.lookL = s("l12") - 0.02; c.lookR = e("l12") + 0.02;                                            // nobody left, nobody right
    c.rise = s("l13") - 0.16; c.walk = s("l13") + 0.3; c.atChair = w("l13", 5); c.capOff = w("l13", 6) - 0.04; c.bald = c.capOff + 0.26;
    c.kf = e("l13") + 0.34; c.eyesUp = c.kf + 0.2; c.blk = c.kf + 0.62; c.blkE = c.blk + 0.15;       // the pause: Kenan's face only, his eyes go up, one blink
    c.kfE = e("l14") + 0.02; c.door = s("l15") - 0.24; c.sit = e("l15") + 0.05;                       // the door opens → the grandson is in the chair
    c.ph = s("l17") - 0.12; c.tap = c.ph + 0.42; c.ret = s("l18") - 0.3;                              // the grandson's phone, about 2 s
    c.back = w("l18", 1); c.seated = c.back + 0.55; c.clipOn = c.seated + 0.05;                     // out of habit: Tarik sits back down
    c.capD4 = Math.max(e("l18") - 0.12, c.seated + 0.12); c.yr4 = c.capD4 + 0.22; c.hand = c.capD4 + 0.42; c.yrE4 = c.hand + 0.24;   // the cap starts down, the year starts to move, a hand stops the cap: the year falls back
    c.amra = c.hand + 0.12; c.up2 = w("l19", 1); c.go = w("l19", 3); c.fwBig = e("l19") - 0.5; c.gone = s("l20") + 0.5;
    c.toUs = s("l20") - 0.2;
    c.cta = s("cta") - 0.3; c.filmEnd = e("cta") + 0.95; return c; },
  /* sounds only the mix needs (steps, taps, the bell). The picture may read the same moments: see REVIEW.md, "Sounds" */
  xcues: (c, L) => { const { s, e, w } = L;
    c.hairS = c.hair + 0.2;                                                                          // the cap is pulled off, then the hair springs out
    for (const n of [1, 2, 3]) { const k = c["coat" + n]; c["cs" + n] = k - 0.44; c["boot" + n] = [k - 0.2, k + 0.32]; c["bell" + n] = k + (n < 3 ? 0.4 : 0.22); }   // the coat's swish is loudest when it covers us; two boots; the shop door
    c.tulle = s("l5") - 0.06; c.taps = s("l5") + 0.86; c.plop = w("l7", 1) + 0.12;                    // the bride: her skirt, her shoe (every 0.26 s), she drops onto the bench
    c.offS = c.clipOff - 0.02; c.riseS = c.rise - 0.02; c.step = [0.1, 0.62, 1.14, 1.66].map((d) => c.walk + d);   // Tarik's four calm steps to the chair
    c.blkS = c.blk - 0.02; c.bellIn = e("l14") + 0.2; c.kid = [c.door + 0.5, c.door + 0.82, c.door + 1.14]; c.sitS = c.sit - 0.02;
    c.phS = c.ph; c.leanS = e("l17") + 0.08; c.retS = c.ret; c.onS = c.clipOn; c.seatS = c.seated; c.fallS = c.yrE4 - 0.06; c.upS = c.up2; c.outA = c.go + 0.1; c.outT = [c.go + 0.32, c.go + 0.96, c.go + 1.56]; c.bellOut = c.gone - 0.4; },
  /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue, lo/hi: Hz, q: pitch, env: [[s, dB]] }] ; dur and env are real seconds */
  sfx: [
    /* the cap and the hair */
    ["hair", "dl/493505.mp3", 0.2, 0.4, -8, { lo: 120, hi: 2000, fo: 0.15, pan: -0.06 }], ["hairS", "dl/hair-back.wav", 0.06, 0.6, -12, { lo: 300, fi: 0.03, fo: 0.35, pan: -0.06 }],
    ["capD1", "dl/609569.mp3", 0.03, 0.34, -10, { lo: 140, fo: 0.12, pan: -0.06 }], ["capU1", "dl/789038.mp3", 0, 0.4, -14, { lo: 140, fo: 0.15, pan: -0.06 }],
    ["capD2", "dl/789039.mp3", 0, 0.4, -10, { lo: 140, fo: 0.15, pan: -0.06 }], ["capU2", "dl/609569.mp3", 0.03, 0.34, -14, { lo: 140, q: 0.93, fo: 0.12, pan: -0.06 }],
    ["capD3", "dl/789038.mp3", 0, 0.4, -11, { lo: 140, q: 1.06, fo: 0.15, pan: -0.06 }], ["capU3", "dl/789039.mp3", 0, 0.4, -11, { lo: 140, q: 0.94, fo: 0.15, pan: -0.06 }],
    ["capOff", "dl/493505.mp3", 0.26, 0.34, -6, { lo: 120, hi: 2000, fo: 0.15, pan: 0.05 }], ["capD4", "dl/789038.mp3", 0, 0.36, -11, { lo: 140, fo: 0.12, pan: -0.06 }],
    /* the calendar: pages riffle, the last one lands */
    ["yr1", "dl/555969.mp3", 0.26, 0.56, -1, { lo: 700, fi: 0.02, fo: 0.03, q: 1 }], ["yr2", "dl/555969.mp3", 0.46, 0.56, -3, { lo: 700, fi: 0.02, fo: 0.03, q: 1.05 }], ["yr3", "dl/555969.mp3", 0.66, 0.6, -4, { lo: 700, fi: 0.02, fo: 0.03, q: 0.95 }],
    ["yrE1", "dl/484912.mp3", 0.76, 0.3, -3, { ph: 1, lo: 400, q: 1, fo: 0.12 }], ["yrE2", "dl/484912.mp3", 0.76, 0.3, -3, { ph: 1, lo: 400, q: 1.05, fo: 0.12 }], ["yrE3", "dl/484912.mp3", 0.76, 0.3, -6, { ph: 1, lo: 400, q: 0.95, fo: 0.12 }],
    ["yr4", "dl/555969.mp3", 0.3, 0.2, -3, { lo: 700, fi: 0.02, fo: 0.02 }], ["fallS", "dl/484912.mp3", 0.76, 0.3, -7, { ph: 1, lo: 400, q: 0.92, fo: 0.12 }],
    /* fireworks behind the glass */
    ["fw1", "dl/588198.mp3", 0, 2.6, -6, { ph: 1, lo: 50, hi: 1900, fo: 0.8, pan: 0.12, env: [[0, 0], [0.25, -1], [0.45, -9], [0.7, -12], [2.6, -18]] }],
    ["fw2", "dl/353171.mp3", 5.68, 2.2, -4, { ph: 1, lo: 50, hi: 1500, fo: 0.9, pan: -0.15, env: [[0, 0], [0.25, -1], [0.45, -8], [2.4, -13]] }],
    ["fw3", "dl/353171.mp3", 10.4, 1.2, -13, { ph: 1, lo: 50, hi: 520, fo: 0.6, room: 0.5, pan: 0.3 }],
    ["fwBig", "dl/254834.mp3", 11.12, 3.4, -3, { lo: 45, hi: 3400, fi: 0.05, fo: 1.2, env: [[0, -5], [0.3, -3], [0.45, 0], [0.9, 0], [1.4, -7], [3.4, -12]] }],
    /* the finished client leaves: coat, boots, the shop door */
    ["cs1", "dl/658410.mp3", 1, 1, -3, { hi: 5000, fi: 0.2, fo: 0.35, pan: 0.1 }], ["cs2", "dl/394026.mp3", 3.95, 0.95, -5, { lo: 150, hi: 6000, fi: 0.3, fo: 0.4, pan: 0.1 }], ["cs3", "dl/425785.mp3", 11.55, 1, -6, { lo: 200, hi: 6000, fi: 0.3, fo: 0.4, pan: 0.1 }],
    ["boot1", "dl/533044.mp3", [0, 1.02], 0.34, -5, { ph: 1, lo: 110, fo: 0.18, pan: 0.05 }], ["boot2", "dl/533044.mp3", [2.12, 3.07], 0.34, -7, { ph: 1, lo: 110, fo: 0.18, pan: 0.05 }], ["boot3", "dl/533044.mp3", [6.78, 7.62], 0.34, -5, { ph: 1, lo: 110, fo: 0.18, pan: 0.05 }],
    ["bell1", "dl/726253.mp3", 0.6, 1.8, -17, { ph: 1, fo: 1, pan: -0.55 }], ["bell2", "dl/726253.mp3", 0.6, 1.8, -16, { ph: 1, fo: 1, pan: -0.55 }], ["bell3", "dl/726253.mp3", 0.6, 1.1, -19, { ph: 1, fo: 0.8, pan: -0.55 }],
    /* the bride */
    ["tulle", "dl/365588.mp3", 0.62, 1.05, -11, { lo: 300, fi: 0.03, fo: 0.4, pan: -0.3 }], ["taps", "dl/439901.mp3", 0.04, 1.2, -7, { lo: 150, fo: 0.1, pan: -0.3 }], ["plop", "dl/722620.mp3", 4.86, 0.9, -5, { ph: 1, lo: 70, fo: 0.3, pan: -0.3 }],
    /* the clipper stops: the first quiet moment */
    ["offS", "dl/424985.mp3", 1.82, 0.16, -10, { fi: 0.02, fo: 0.02, pan: 0.18 }], ["onS", "dl/424985.mp3", 0.2, 0.36, -16, { fo: 0.14, ph: 1, pan: 0.18 }],
    /* he gets up and walks to the chair */
    ["riseS", "dl/250239.mp3", 0.12, 0.42, -9, { lo: 90, fo: 0.15, pan: -0.06 }], ["step", "dl/485421.mp3", [0.02, 0.86, 1.68, 2.5], 0.34, -5, { ph: 1, lo: 110, fo: 0.16, pan: 0 }],
    ["blkS", "dl/blink-578325.wav", 0, 0.26, -9, { over: 1, pan: 0 }],
    /* the grandson */
    ["bellIn", "dl/726253.mp3", 0.6, 2.6, -13, { ph: 1, fo: 1.4, pan: -0.5 }], ["kid", "dl/485421.mp3", [3.3, 4.12, 4.94], 0.28, -5, { ph: 1, lo: 140, q: 1.18, fo: 0.14, pan: -0.15 }], ["sitS", "dl/501015.mp3", 0.4, 0.8, -12, { fo: 0.3, pan: 0.15 }],
    ["phS", "dl/789039.mp3", 0, 0.4, -13, { lo: 140, q: 1.1, fo: 0.15, pan: 0.15 }], ["leanS", "dl/501015.mp3", 0.62, 0.5, -17, { fi: 0.05, fo: 0.25, pan: 0.15 }], ["retS", "dl/789038.mp3", 0, 0.4, -14, { lo: 140, q: 0.97, fo: 0.15, pan: 0.15 }], ["tap", "click-soft.mp3", 0.03, 0.2, -6, { ph: 1, pan: 0.1 }],
    /* back to the bench; the hand; out */
    ["seatS", "dl/722620.mp3", 4.95, 0.8, -8, { ph: 1, lo: 80, q: 0.94, fo: 0.3, pan: -0.06 }], ["hand", "dl/609569.mp3", 0.03, 0.4, -3, { ph: 1, lo: 150, q: 0.9, fo: 0.12, pan: -0.1 }],
    ["upS", "dl/394026.mp3", 3.95, 0.8, -12, { lo: 150, fi: 0.15, fo: 0.3, pan: -0.1 }], ["outA", "dl/784297.mp3", 0.9, 1.75, -8, { lo: 110, fo: 0.2, pan: -0.25 }], ["outT", "dl/485421.mp3", [0.02, 1.68, 4.12], 0.34, -7, { ph: 1, lo: 110, fo: 0.16, pan: -0.3 }], ["bellOut", "dl/726253.mp3", 0.6, 2.4, -11, { ph: 1, fo: 1.4, pan: -0.6 }],
  ],
  duck: 8,
  clip: (c) => [[0, c.coat1, -28], [c.coat1, c.coat2, -27], [c.coat2, c.coat3, -26], [c.coat3, c.clipOff, -24], [c.clipOn, c.filmEnd, -30]],
  /* the room gets emptier year by year (it changes behind the coat); cheers; the street behind the glass, and a breath of it when the door opens */
  beds: (c, L) => { const { s, e } = L, air = (t, g) => [[t - 0.08, -75], [t + 0.12, g], [t + 0.45, g - 3], [t + 1.1, -75]]; return [
    ["dl/394290.mp3", 3, [[0, -38], [0.35, -36], [0.7, -28], [c.coat1 - 0.1, -28], [c.coat1 + 0.2, -32], [c.coat2 - 0.1, -32], [c.coat2 + 0.2, -41], [c.coat3 - 0.1, -42], [c.coat3 + 0.15, -70]], { lo: 140, hi: 5000 }],
    ["dl/400590.mp3", 0.3, [[s("cd") - 0.1, -45], [s("cd") + 0.1, -36], [c.yr1 - 0.05, -34], [c.yr1 + 0.15, -27], [c.yr1 + 0.4, -31], [s("l5") - 0.1, -34], [s("l5") + 0.4, -44], [e("l5") + 0.3, -60]], { lo: 120, hi: 1800, pan: 0.2 }],
    ["dl/752709.mp3", 0.05, [[s("sn") - 0.04, -36], [s("sn") + 0.4, -36], [e("snc"), -28], [s("l8") + 0.1, -29], [s("l8") + 0.6, -42], [s("l8") + 1.2, -60]], { lo: 150, hi: 3500, pan: 0.1 }],
    ["dl/260057.mp3", 1, [[0, -46], [c.clipOff, -46], [c.clipOff + 0.3, -43], [c.clipOn, -44], [c.filmEnd, -46]], { lo: 70, hi: 900 }],
    ...[[c.bell1, -34], [c.bell2, -34], [c.bell3, -36], [c.bellIn, -31], [c.bellOut, -32]].map(([t, g], i) => ["dl/260057.mp3", 2 + 3 * i, air(t, g), { lo: 90, hi: 7000, pan: -0.5 }]),
  ]; },
  rooms: (c) => [["shop-ambience.mp3", 0, c.filmEnd, -45]],
});
