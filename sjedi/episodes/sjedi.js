/* episodes/sjedi.js: lines (NARACIJA.md), cues, sounds. NO MUSIC. Times of the picture come only from here. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "tarik", gap: 0.1, rate: "+37%", speak: "Ima li mjesta?" },
    { id: "l2", who: "kenan", gap: -0.03, keep: 0.04, rate: "+34%", speak: "Ima. Poslije njih dvojice." },
    { id: "l3", who: "tarik", gap: -0.03, keep: 0.05, rate: "+23%", speak: "Ma dugo je to. Idem kod drugog." },
    { id: "l4", who: "kenan", gap: -0.03, keep: 0.05, rate: "+34%", speak: "Čekaj. Šta šišaš inače?" },
    { id: "l5", who: "tarik", gap: -0.06, rate: "+15%", say: "Fejd.", speak: "Fade." },
    { id: "l6", who: "kenan", gap: -0.02, rate: "+24%", speak: "Okreni se malo." },
    { id: "l6b", who: "tarik", gap: 0.76, rate: "-55%", pitch: "+44Hz", db: 3, tempo: 1, tail: 8, say: "Halo?", speak: "HALO?!" },   /* on the last frames of the stroke */
    { id: "l7", who: "kenan", tempo: 1, db: 2.5, gap: 2.34, rate: "+13%", keep: 0.16, speak: "Eto. Sjedi." },           /* he runs, the girl laughs at him, he slams the door */
    { id: "l8", who: "edin", tempo: 1, gap: -0.04, rate: "+6%", keep: 0.12, say: "I ti, krenuo kod drugog?", speak: "I ti krenuo kod drugog?" },
    { id: "l9", who: "mirza", gap: 0.72, rate: "+32%", speak: "Hvala, majstore!" },                              /* three strips held 0.6 s; hard cut to 17:00 */
    { id: "l10", who: "edin", gap: -0.05, rate: "+28%", pitch: "-20Hz", speak: "Ja sam na redu!" },
    { id: "l11", who: "haris", gap: -0.05, rate: "+34%", speak: "Dobar dan!" },
    { id: "l12", who: "dino", gap: -0.08, head: 7, rate: "+0%", db: 1.5, speak: "Bježi!" },
    { id: "l12b", who: "edin", with: "l12", late: 0.06, db: -8, rate: "+15%", speak: "Bježi!" },
    { id: "l12c", who: "tarik", with: "l12", late: 0.05, db: -8, rate: "+15%", speak: "Bježi!" },
    { id: "l13", who: "haris", gap: -0.05, rate: "+34%", speak: "Da dođem kasnije?" },
    { id: "l14", who: "kenan", gap: -0.05, rate: "+21%", keep: 0.05, speak: "Čekaj. Okreni se malo." },
    { id: "l15", who: "haris", gap: 0.0, rate: "+38%", pitch: "+48Hz", db: 2, tail: 9, speak: "Zakazao sam!" },   /* it bursts out of him; everything is cut on "sam" */
    { id: "l16", who: "kenan", tempo: 1, gap: 0.92, rate: "+10%", speak: "Izvoli." },
    { id: "l17", who: "dino", gap: 0.9, rate: "+9%", pitch: "-14Hz", speak: "Kako on preko reda?" },
    { id: "l18", who: "haris", gap: -0.03, rate: "+25%", say: "Zakazao sam u Čeiru.", speak: "Zakazao sam u Chairu." },
    { id: "l19", who: "tarik", gap: -0.02, rate: "+30%", speak: "Ima mjesta u šest!" },             /* three phones come out first */
    { id: "l20", who: "kenan", gap: 1.1, rate: "+25%", speak: "Ima i lakši način da zadržiš klijenta." },
    { id: "cta", who: "kenan", gap: -0.04, keep: 0.05, speak: "Klikni link u bio, tamo imaš sve." },
  ],
  /* named moments (never seconds in the picture) */
  cues: (L) => { const { s, e, w } = L, c = {};
    c.bench1 = w("l2", 1) - 0.04; c.back1 = s("l3") - 0.02;                               // "Poslije njih dvojice" on the bench → Tarik
    c.hnd3 = w("l3", 5) - 0.02; c.dop3 = w("l3", 6) + 0.04;                                 // "kod drugog": his hand goes to the handle, the door starts to open
    c.step = s("l4") - 0.02; c.rel3 = c.step + 0.3; c.shut3 = c.rel3 + 0.32;               // "Čekaj." catches him with the door ajar → he lets go, it falls shut
    c.clipOff = s("l4") + 0.05; c.clipOn = s("l6") + 0.1; c.chin = s("l6") + 0.12;
    c.bz = e("l6") - 0.02; c.bz0 = c.bz + 0.14; c.bz1 = c.bz0 + 0.72;                      // the close-up → the stroke
    c.hal = s("l6b"); c.slap = c.hal + 0.2; c.run = c.hal + 0.46;                           // "HALO?!" on its last frames: he jerks away, the hand slaps onto the strip → he runs
    c.dop = c.run + 0.07; c.dop1 = c.dop + 0.15; c.thr = c.run + 0.25; c.ext = c.run + 0.4; // the door is ripped open, over the threshold → the street
    c.stopX = c.ext + 0.4; c.geyes = c.ext + 0.34; c.glaugh = c.ext + 0.5; c.cover = c.glaugh + 0.3; c.turnX = c.glaugh + 0.66; c.ret = c.turnX + 0.24;   // he stops dead in front of her, she sees it, laughs; he covers it, spins round
    c.slam = s("l7") - 0.3; c.thr2 = c.ret + 0.07;                                        // back in over the threshold → SLAM
    c.turn7 = w("l7", 1) + 0.08; c.bench2 = e("l7") - 0.14; c.sit = c.bench2 + 0.5; c.down = c.sit + 0.12; c.down1 = c.down + 0.3; c.calm = c.down1 + 0.22;   // "Sjedi.": he stomps off → throws himself down → both hands come down → the anger drops off his face
    c.five = e("l8") + 0.58; c.cape = c.five + 0.06; c.rise = c.five + 0.12; c.l10c = s("l10") - 0.04; c.har = s("l11") - 0.1; c.wave = s("l12") - 0.1; c.turnH = s("l13") + 0.1; c.sh13 = s("l13") - 0.02; c.grab13 = s("l13") + 0.06; c.out13 = c.grab13 + 0.2; c.back14 = s("l14") + 0.17; c.in14 = c.back14 + 0.36;   // he takes the door with him, out over the threshold; "Čekaj." → he comes back in
   
    c.k14 = s("l14") - 0.02; c.clip14 = s("l14"); c.near = s("l14") + 0.34; c.close15 = s("l15") - 0.02; c.pz = e("l15"); c.pzE = s("l16") - 0.12; c.blk = c.pz + 0.44; c.blkE = c.blk + 0.13;
    c.go = e("l16") + 0.02; c.hin = c.go + 0.24; c.at = c.hin + 0.28; c.sitH = c.at + 0.18; c.fall = c.hin + 0.22; c.backE = c.go + 0.82;   // Edin alone → Haris crosses in one go → Edin's face falls
    c.b17 = s("l17") + 0.24; c.h18 = s("l18") - 0.03; c.look19 = e("l18") - 0.3; c.phones = c.look19 + 0.12; c.rise19 = c.phones + 0.09; c.up19 = c.rise19 + 0.42;
    c.sweep = c.up19 + 0.02; c.tap = e("l19") + 0.1; c.ok = c.tap + 0.1; c.k20 = s("l20") + 0.3; c.cta = s("cta") - 0.24; c.filmEnd = e("cta") + 0.95; return c; },
  /* sounds only the mix needs */
  xcues: (c, L) => { const s = L.s, e = L.e, w = L.w;
    c.bell0 = 0; c.onK = s("l4") + 0.02; c.offM = s("l2") - 0.03; c.hnd3s = c.dop3; c.bell3a = c.dop3 + 0.14; c.shut3s = c.shut3; c.step3 = [c.rel3 + 0.06, c.rel3 + 0.26];
    c.page = c.bench1 + 0.3; c.snip1 = [w("l3", 1), w("l3", 1) + 0.34, w("l3", 1) + 0.68]; c.spray1 = [s("l5") + 0.1];
    c.jerk = c.hal + 0.1; c.slapS = c.slap; c.lock = c.run - 0.05; c.runS = [c.run + 0.03, c.run + 0.2, c.run + 0.34, c.ext + 0.08, c.ext + 0.21]; c.yank = c.dop1 - 0.04; c.bellY = c.dop1 + 0.02;
    c.skid = c.stopX - 0.05; c.squeal = c.stopX - 0.06; c.lgh = c.glaugh - 0.04; c.cov = c.cover + 0.15; c.backS = [c.turnX + 0.06, c.turnX + 0.2, c.ret + 0.1, c.ret + 0.26, c.ret + 0.4];
    c.slamS = c.slam; c.slamB = c.slam; c.bellS = c.slam + 0.03; c.stompA = [c.turn7 + 0.08, c.turn7 + 0.25]; c.stompB = [c.bench2 + 0.04, c.bench2 + 0.19, c.bench2 + 0.33]; c.crash = c.sit; c.creak = c.sit + 0.05; c.jolt = c.sit + 0.24; c.lap8 = [c.down1 - 0.02, c.down1 + 0.05];
    c.tick = [e("l8") + 0.06, e("l8") + 0.43]; c.strike = c.five; c.cp = c.cape + 0.1; c.stepM = [c.rise + 0.4, c.rise + 0.66, c.rise + 0.92]; c.bell3 = e("l9") - 0.1; c.jump10 = c.l10c + 0.03; c.jumpC = c.l10c + 0.06; c.door4 = c.har + 0.02; c.bell4 = c.har + 0.05; c.wv = [c.wave + 0.24, c.wave + 0.4, c.wave + 0.57];
    c.door13 = c.out13; c.step13 = [c.out13 + 0.06, c.out13 + 0.3]; c.step14 = c.in14 - 0.04; c.onH = s("l14") + 0.02; c.hands15 = s("l15") + 0.06; c.blkS = c.blk - 0.02; c.off16 = c.pzE + 0.01; c.turnC = c.pzE + 0.2; c.stepH = [c.hin + 0.02, c.hin + 0.14, c.hin + 0.26]; c.sitS = c.sitH - 0.02; c.capeH = c.sitH + 0.22; c.stepE = [c.backE + 0.1, c.backE + 0.3]; c.sit17 = c.b17 + 0.26;
    c.spray2 = [s("l18") + 0.18]; c.pull = [c.phones, c.phones + 0.09, c.phones + 0.19]; c.riseS = c.rise19 + 0.12; c.tapS = c.tap; c.hap = c.ok + 0.02; c.ping = c.ok + 0.05; c.offK = c.k20 + 0.02; c.turnK = c.k20 + 0.04; c.bellO = c.cta + 0.06; },
  /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }]. Every file = Freesound CC0, licence read on its page (REVIEW.md); haptic.wav = synthesised in this repo */
  sfx: [
    ["bell0", "dl/494565.mp3", 0.28, 1.2, -14, { fo: 0.6, pan: -0.3 }], ["offM", "dl/452367.mp3", 8.15, 0.6, -15, { ph: 1, fo: 0.3, pan: 0.15 }], ["page", "dl/196577.mp3", 15.38, 1.0, -14, { fi: 0.02, fo: 0.3, pan: -0.4 }], ["snip1", "dl/445965.mp3", [0.23, 0.63, 0.97], 0.3, -14, { fo: 0.12, pan: 0.45 }], ["spray1", "dl/467202.mp3", [3.2], 0.42, -13, { fi: 0.01, fo: 0.15, pan: 0.45 }],
    ["hnd3s", "dl/door-open.wav", 0, 0.9, -8, { ph: 1, fo: 0.4, pan: -0.2 }], ["bell3a", "dl/494565.mp3", 2.44, 1.1, -12, { ph: 1, fo: 0.6, pan: -0.3 }], ["shut3s", "dl/door-close.wav", 0, 0.9, -8, { ph: 1, fo: 0.4, pan: -0.2 }], ["step3", "dl/565716.mp3", [0.16, 0.78], 0.4, -11, { ph: 1, fo: 0.2, pan: -0.2 }],
    ["onK", "dl/655747.mp3", 0.03, 0.7, -8, { ph: 1, fo: 0.3, pan: 0.1 }],
    /* HALO?! */
    ["jerk", "dl/495390.mp3", 2.85, 0.55, -8, { fi: 0.02, fo: 0.2, pan: -0.1, hp: 110 }], ["slapS", "dl/393899.mp3", 4.88, 0.45, -5, { ph: 1, fo: 0.2 }], ["runS", "dl/459965.mp3", [0.84, 1.09, 0.0, 3.08, 0.57], 0.27, -7, { ph: 1, fo: 0.09, pan: -0.1 }],
    ["yank", "dl/658816.mp3", 0.13, 1.1, -5, { ph: 1, fo: 0.4, pan: -0.2 }], ["bellY", "dl/325191.mp3", 7.24, 1.3, -9, { ph: 1, fo: 0.6, pan: -0.25 }], ["skid", "dl/641386.mp3", 1.7, 0.6, -6, { ph: 1, fo: 0.2 }], ["squeal", "dl/88502.mp3", 4.64, 0.36, -13, { fo: 0.12 }],
    ["lgh", "dl/72353.mp3", 45.6, 1.62, -8, { fi: 0.004, fo: 0.1, pan: 0.25, env: [[0, 0], [0.93, 0], [1.0, -8], [1.44, -9], [1.54, -34]] }], ["cov", "dl/802602.mp3", 5.82, 0.4, -11, { ph: 1, fo: 0.15 }], ["backS", "dl/523273.mp3", [0.5, 1.54, 2.53, 3.49, 5.89], 0.4, -8, { ph: 1, fo: 0.18, pan: -0.15 }],
    ["slamS", "dl/455758.mp3", 1.38, 1.8, -1.5, { ph: 1, fo: 0.6, pan: -0.1 }], ["slamB", "dl/452595.mp3", 3.6, 0.6, -5, { ph: 1, fo: 0.35 }], ["bellS", "dl/503134.mp3", 3.92, 1.15, -14, { fo: 0.8, pan: -0.25 }],
    ["stompA", "dl/523273.mp3", [6.86, 7.99], 0.45, -4, { ph: 1, fo: 0.2, pan: -0.2 }], ["stompB", "dl/523273.mp3", [0.5, 1.54, 2.53], 0.45, -2, { ph: 1, fo: 0.2, pan: -0.15 }], ["crash", "dl/128103.mp3", 18.78, 0.95, 4, { ph: 1, fo: 0.4, pan: -0.1 }], ["creak", "dl/454378.mp3", 0.95, 1.0, -5, { ph: 1, fo: 0.4, pan: -0.15 }], ["jolt", "dl/573719.mp3", 1.4, 0.7, -9, { ph: 1, fo: 0.3, pan: -0.35 }], ["lap8", "dl/393899.mp3", [3.33, 4.88], 0.4, -7, { ph: 1, fo: 0.18, pan: -0.3 }],
    /* 17:00 */
    ["tick", "dl/657255.mp3", [0.3, 0.67], 0.34, -11, { ph: 1, fo: 0.12 }], ["strike", "dl/658591.mp3", 18.08, 2.6, -4.5, { ph: 1, fo: 1.9 }], ["cp", "dl/637534.mp3", 1.15, 1.1, -5, { ph: 1, fo: 0.4, pan: 0.1 }], ["stepM", "dl/565716.mp3", [0.16, 0.78, 1.38], 0.45, -9, { ph: 1, fo: 0.2 }], ["bell3", "dl/494565.mp3", 2.44, 1.1, -13, { ph: 1, fo: 0.6, pan: -0.3 }],
    ["jump10", "dl/454378.mp3", 1.55, 0.7, -6, { ph: 1, fo: 0.3, pan: -0.3 }], ["jumpC", "dl/495390.mp3", 1.42, 0.5, -10, { fi: 0.02, fo: 0.2, pan: -0.25, hp: 110 }], ["door4", "dl/door-open.wav", 0, 0.9, -8, { ph: 1, fo: 0.4, pan: -0.2 }], ["bell4", "dl/494565.mp3", 0.28, 1.2, -9, { fo: 0.6, pan: -0.3 }], ["wv", "dl/495390.mp3", [1.42, 4.0, 5.16], 0.45, -9, { fi: 0.02, fo: 0.18, pan: -0.3, hp: 110 }],
    ["door13", "dl/door-open.wav", 0, 0.8, -15, { ph: 1, fo: 0.35, pan: -0.3 }], ["step13", "dl/565716.mp3", [0.78, 0.16], 0.4, -10, { ph: 1, fo: 0.2, pan: -0.2 }], ["step14", "dl/565716.mp3", 1.38, 0.4, -11, { ph: 1, fo: 0.2, pan: -0.15 }],
    ["onH", "dl/655747.mp3", 0.03, 0.7, -6, { ph: 1, fo: 0.3, pan: 0.12 }], ["hands15", "dl/495390.mp3", 4.0, 0.45, -10, { fi: 0.02, fo: 0.18, hp: 110 }], ["blkS", "dl/blink-578325.wav", 0, 0.26, -9, { over: 1 }],
    ["off16", "dl/452367.mp3", 8.15, 0.8, -5, { ph: 1, fo: 0.4 }], ["turnC", "dl/804959.mp3", 0.28, 1.1, -7, { fi: 0.03, fo: 0.45, pan: 0.15 }], ["stepH", "dl/565716.mp3", [0.16, 0.78, 1.38], 0.4, -7, { ph: 1, fo: 0.18, pan: -0.1 }], ["sitS", "dl/573719.mp3", 1.4, 1.2, -4, { ph: 1, fo: 0.4 }], ["capeH", "dl/263454.mp3", 10.7, 0.4, -10, { ph: 1, fo: 0.18, pan: 0.15 }], ["stepE", "dl/565716.mp3", [2.0, 2.6], 0.4, -10, { ph: 1, fo: 0.18, pan: -0.2 }], ["sit17", "dl/454378.mp3", 0.95, 0.9, -6, { ph: 1, fo: 0.35, pan: -0.2 }],
    ["spray2", "dl/467202.mp3", [2.67], 0.45, -13, { fi: 0.01, fo: 0.15, pan: 0.2 }], ["pull", "dl/476804.mp3", [5.3, 11.6, 1.2], 0.5, -8, { fi: 0.02, fo: 0.2, pan: -0.2 }], ["riseS", "dl/495390.mp3", 6.22, 0.5, -11, { fi: 0.02, fo: 0.2, pan: -0.2, hp: 110 }], ["tapS", "dl/718692.mp3", 0.38, 0.3, -6, { ph: 1 }], ["hap", "haptic.wav", 0, 0.2, -8, { ph: 1 }], ["ping", "dl/815289.mp3", 0.08, 0.9, -8, { fo: 0.4 }],
    ["offK", "dl/452367.mp3", 8.15, 0.8, -7, { ph: 1, fo: 0.4, pan: -0.15 }], ["turnK", "dl/495390.mp3", 1.42, 0.5, -13, { fi: 0.02, fo: 0.2, hp: 110 }], ["bellO", "dl/494565.mp3", 0.28, 1.3, -10, { fo: 0.7, pan: -0.2 }],
  ],
  duck: 11,        /* only the effects step back under a voice; the living shop (flat beds) never moves */
  bedGain: -4.2,
  mute: (c) => [c.pz, c.pzE],   /* the PAUSE: cut on the last syllable of "sam"; only the blink (over) is heard */
  clipsrc: { idle: ["dl/546372.mp3", 1.9, 3.2, 1], near: ["dl/655747.mp3", 1.6, 3.4, 1], cut: ["dl/662311.mp3", 1.2, 2.6, 0.88] },   /* cut = a real clipper in hair, a little lower: the strip */
  clip: (c, L) => [[0, c.offM, -31], [c.bz0, c.bz1, -5.6, "cut"], [c.b17, c.k20, -33]],
  /* the threat: after every "Čekaj." the motor comes closer (louder, a little higher) */
  rides: (c, L) => [
    ["near", [[c.onK + 0.12, -40, 1], [c.onK + 0.4, -23, 1], [c.bz, -21, 1.02], [c.bz0 - 0.02, -14, 1.05]], 0.1],
    ["near", [[c.bz1 - 0.02, -14, 1.04], [c.slap, -20, 1.02], [c.run, -24, 1], [c.run + 0.3, -44, 1]], 0.15],
    ["near", [[c.onH + 0.12, -40, 1], [c.onH + 0.35, -20, 1], [c.near + 0.3, -15, 1.03], [c.close15, -11, 1.09], [c.pz + 0.02, -8, 1.16]], 0.08],
  ],
  /* flat = the living shop: never ducked. The street only while the door is open */
  beds: (c, L) => { const s = L.s, e = L.e; return [
    ["dl/764581.mp3", 11.1, [[0, -32], [c.step, -32.5], [c.bz0, -36], [c.run, -34], [c.ext - 0.02, -34], [c.ext + 0.02, -50], [c.ret - 0.02, -50], [c.ret + 0.02, -34], [c.bench2, -32], [c.har, -32.5], [c.k14, -34], [c.near + 0.2, -42], [c.pz, -42], [c.pzE, -35], [c.go + 0.4, -32], [c.k20, -31.5], [c.filmEnd, -33]], { lo: 70, flat: 1 }],
    ["dl/244915.mp3", 22, [[0, -39], [c.bz0, -43], [c.ext - 0.02, -42], [c.ext + 0.02, -60], [c.ret - 0.02, -60], [c.ret + 0.02, -40], [c.k14, -41], [c.near + 0.2, -50], [c.pzE, -46], [c.go + 0.5, -38], [c.filmEnd, -39]], { lo: 120, hi: 6000, flat: 1, pan: -0.3 }],
    ["dl/727878.mp3", 4, [[0, -30], [c.bench1 - 0.1, -30], [c.bench1 + 0.3, -42], [c.dop3, -42], [c.step, -31], [c.rel3, -31], [c.shut3, -42], [c.dop, -42], [c.dop1, -27], [c.ext, -24], [c.ret, -24], [c.ret + 0.03, -29], [c.slam - 0.04, -29], [c.slam + 0.02, -44], [e("l9") - 0.1, -44], [e("l9") + 0.05, -32], [c.l10c, -34], [c.har - 0.02, -34], [c.har + 0.06, -30], [c.pz, -31], [c.pzE, -40], [c.filmEnd, -42]], { lo: 80, flat: 1 }],
    ["dl/553259.mp3", 2.6, [[c.dop, -50], [c.ext, -27], [c.ext + 0.35, -23], [c.ret, -30], [c.slam - 0.03, -34], [c.slam + 0.03, -60]], { lo: 80, flat: 1, pan: -0.3 }],
  ]; },
  rooms: (c) => [["dl/860933.mp3", 0, c.filmEnd - 0.05, -46]],
});
