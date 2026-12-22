/* episodes/knt.js: lines (NARACIJA.md, approved 2026-12-22), cues, sounds. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "haris", gap: 0.1, speak: "Ljudi! Kenan nije tu!" },
    { id: "l2", who: "dino", gap: 0.1, speak: "Piše: vidimo se u ponedjeljak." },
    { id: "l3", who: "haris", gap: 0.12, speak: "Danas je ponedjeljak." },
    { id: "l4", who: "dino", gap: 0.3, db: -4, speak: "Sljedeći.", rate: "-4%" },
    { id: "l5", who: "tv", gap: 1.0, speak: "Grad je ostao bez frizera. Molimo građane da se ne šišaju sami." },
    { id: "l6", who: "dino", gap: 0.3, speak: "Ima još jedan, preko puta." },
    { id: "l7", who: "haris", gap: 0.2, speak: "Kenan će skontati čim sjednem." },
    { id: "l8", who: "tv", gap: 0.35, fx: "tv", speak: "Drugi dan. Kosa raste." },
    { id: "l9", who: "haris", rate: "+8%", gap: 0.45, speak: "Samo do ponedjeljka." },
    { id: "l10", who: "cop", gap: 2.25, keep: 0.24, speak: "Golf dvica… prođi. Audi… stani.", say: "Golf dvica, prođi. Audi, stani." },
    { id: "l11", who: "kom", gap: 0.75, fx: "tv", speak: "Odbranio! I to šiškama!" },
    { id: "l12", who: "gol", gap: 0.3, speak: "Šta sam odbranio?" },
    { id: "l13", who: "tv", gap: 0.35, fx: "muf", speak: "Peti dan. Ja vas ne vidim. Vidite li vi mene?" },
    { id: "l14", who: "dino", rate: "+2%", gap: 0.4, speak: "Harise, jesi to ti?" },
    { id: "l15", who: "haris", gap: 0.22, speak: "Ne znam." },
    { id: "l16", who: "kenan", gap: 2.05, speak: "Ko je prvi?" },
    { id: "l17", who: "svi", gap: 0.12, len: 0.75, speak: "Ja!" },
    { id: "l18", who: "haris", gap: 1.1, speak: "Čekaj. Kako si ti ošišan?!" },
    { id: "l19", who: "emir", gap: 0.15, keep: 0.14, speak: "Vidio sam u Chairu da ga cijelu sedmicu nema.", say: "Vidio sam u Čeiru, da ga cijelu sedmicu nema." },
    { id: "l20", who: "emir", gap: 0.55, speak: "Pa sam došao petak prije." },
    { id: "l21", who: "haris", rate: "+6%", gap: 0.75, speak: "I nikom nisi rekao?!" },
    { id: "l22", who: "emir", gap: 0.75, speak: "Niko nije pitao." },
    { id: "cta", who: "kenan", rate: "+0%", gap: 1.1, say: "Pošalji ovo frizeru, koji ne smije na odmor.", speak: "Pošalji ovo frizeru koji ne smije na odmor." },
  ],
  cues: (L) => {
    const c = {}, s = L.s, e = L.e, w = L.w;
    c.rattle = 0.02; c.lean = s("l2") - 0.3; c.turn3 = s("l3") - 0.1;
    c.slip = e("l4") - 0.26; c.smash = c.slip + 0.42; c.scream = c.smash + 0.2; c.tv1 = s("l5") - 0.22; c.snip = c.tv1 + 0.12; c.scis = w("l5", 5) - 0.1; c.scisE = e("l5") - 0.1;
    c.back = s("l6") - 0.2;
    /* the signature move */
    c.fall = s("l8") - 0.1; c.fallE = e("l8") - 0.1; c.puff = s("l9") - 0.34; c.drop = w("l9", 2) - 0.1; c.dropE = c.drop + 0.34; c.pull = e("l9") - 0.3;
    c.win = [0.02, 0.22, 0.42, 0.62].map((d) => e("l9") + d); c.rise = e("l9") + 0.3; c.riseE = e("l9") + 1.95; c.lens = e("l9") + 1.55; c.cross = e("l9") + 2.08;
    c.golf = w("l10", 2) - 0.02; c.audi = w("l10", 3) - 0.35; c.brake = w("l10", 4) - 0.02; c.goal = s("l11") - 0.62; c.kick = c.goal + 0.14; c.catch = s("l11") - 0.06;
    c.tv5 = s("l13") - 0.22; c.hand = w("l13", 5) - 0.2; c.bump = s("l14") - 0.25;
    /* the pause */
    c.door = e("l15") + 0.2; c.key = c.door + 0.05; c.open = c.door + 0.5; c.boot = c.open + 0.75; c.bag = e("l16") + 0.0; c.hands = s("l17") - 0.08; c.up = e("l17") - 0.05; c.clipA = c.up + 0.4;
    c.emir = s("l18") - 0.42; c.clipAE = c.emir + 0.1; c.walk = [0, 0.42, 0.84].map((d) => c.emir + 0.12 + d); c.sip1 = e("l18") - 0.35; c.turnB = w("l18", 1) - 0.1;
    c.drain = s("l19") - 0.05; c.drainE = c.drain + 0.62; c.ph = c.drain + 0.42; c.t1 = w("l19", 3) + 0.1; c.t2 = c.t1 + 0.34; c.t3 = w("l19", 6) + 0.42; 
    c.b1 = s("l20") - 0.12; c.b2 = c.b1 + 0.24; c.tap = w("l20", 3) - 0.08; c.done = c.tap + 0.12; c.ret = e("l20") + 0.12; c.retE = c.ret + 0.62; c.rust = s("l21") + 0.2;
    c.sip2 = e("l21") + 0.24; c.away = e("l22") - 0.15; c.close = e("l22") + 0.02; c.clipB = e("l22") + 0.36; c.cta = s("cta") + 0.08; c.filmEnd = e("cta") + 0.85;
    return c;
  },
  /* [cue (or a list), file, from s, dur s, gain dB (peak), opt: { ph: the hit inside the slice lands on the cue, fi, fo, pan, room }] */
  sfx: [
    ["rattle", "dl/235473.mp3", 1.98, 0.75, -9, { fo: 0.15, pan: -0.2 }], ["paper", "flip-a.mp3", 0.2, 0.3, -17, { fo: 0.1 }], ["smash", "dl/524999.mp3", 0.05, 0.9, -4, { ph: 1, fo: 0.3, pan: 0.2 }], ["scream", "dl/241573.mp3", 0.13, 0.46, -5, { fo: 0.06, pan: 0.55, room: 0.25 }],
    ["snip", "dl/390167.mp3", 0.4, 0.22, -1, { ph: 1 }], ["scisDn", "dl/390167.mp3", 0.8, 0.2, -17, { ph: 1 }],
    ["puff", "dl/432170.mp3", 0.5, 0.3, -7, { fo: 0.08 }], ["win", "dl/679174.mp3", 0, 0.75, -6, { vary: 1, ph: 1, fo: 0.3, room: 0.2 }], ["land", "thud.wav", 0, 0.25, -15, { vary: 1, fo: 0.12 }], ["alarm", "dl/548471.mp3", 0, 1.3, -17, { fi: 0.05, fo: 0.9, pan: 0.4 }],
    ["golf", "dl/870858.mp3", 1.0, 2.6, -13, { fi: 0.15, fo: 0.9, pan: 0.15 }], ["brakeS", "dl/456764.mp3", 10.65, 0.85, -11, { fi: 0.03, fo: 0.2, pan: 0.45 }],
    ["kick", "dl/555042.mp3", 0, 0.4, -2, { ph: 1 }], ["catch", "thud.wav", 0, 0.25, -7, { fo: 0.12 }], ["catch", "dl/138271.mp3", 8.65, 0.35, -14, { fo: 0.15 }],
    ["paps", "flip-a.mp3", 0.2, 0.3, -13, { vary: 1, fo: 0.1 }], ["taps5", "thud.wav", 0, 0.12, -19, { vary: 1, fo: 0.06 }],
    ["key", "dl/458405.mp3", 1.0, 0.95, -1, { fo: 0.1 }], ["open", "dl/726253.mp3", 0.62, 1.5, -7, { fo: 0.8 }], ["boot", "dl/501015.mp3", 0.36, 0.5, -6, {}], ["bag", "dl/511650.mp3", 7.45, 0.6, -7, { fo: 0.2 }],
    ["hands", "dl/138271.mp3", 8.4, 0.6, -10, { fo: 0.25 }], ["ja", "dl/ja-v0.wav", 0, 1.1, -4, { fo: 0.3 }], ["ja", "dl/ja-v1.wav", 0, 1.1, -7, { fo: 0.3, pan: -0.7 }], ["ja2", "dl/ja-v2.wav", 0, 1.1, -10, { fo: 0.3, pan: 0.7, room: 0.5 }], ["clipA", "click-soft.mp3", 0.03, 0.2, -10, { ph: 1 }],
    ["walk", "dl/613849.mp3", [0.02, 0.85, 1.6], 0.42, -14, { vary: 1, fo: 0.12, pan: 0.25 }], ["walk2", "dl/613849.mp3", [0.85, 1.6, 0.02], 0.42, -12, { vary: 1, fo: 0.12, pan: 0.4 }], ["sips", "dl/360475.mp3", 0.5, 0.42, -14, { fi: 0.03, fo: 0.12 }],
    ["drain", "dl/hair-back.wav", 0, 1.1, -9, { fo: 0.3 }], ["retS", "dl/hair-in.wav", 0.1, 0.72, -6, { fo: 0.03 }], ["ticks", "tick.wav", 0, 0.12, -3, {}], ["tap", "click-soft.mp3", 0.03, 0.2, -5, { ph: 1 }], ["buzz", "haptic.wav", 0, 0.12, -10, {}],
  ],
  duck: 9,
  xcues: (c, L) => { c.paper = c.lean + 0.3; c.scisDn = c.scisE - 0.2; c.land = c.win.map((t) => t + 0.5); c.alarm = c.rise + 0.35; c.brakeS = c.brake - 0.1; c.paps = [c.hand + 0.3, c.hand + 0.75]; c.taps5 = [c.hand + 0.55, c.hand + 0.95]; c.ja = L.s("l17"); c.ja2 = L.s("l17") + 0.12; c.walk2 = [0.1, 0.5, 0.9].map((d) => c.away + d); c.sips = [c.sip1 + 0.02, c.sip2 + 0.08]; c.retS = c.ret; c.ticks = [c.t2, c.t3, c.b1, c.b2]; c.buzz = c.done + 0.08; },
  clip: (c) => [[c.clipA, c.clipAE, -8], [c.clipB, c.cta + 0.1, -12], [c.cta + 0.1, c.filmEnd, -31]],
  /* long real sounds ridden by an envelope: the street, the hair (dry rustle + surf), the studio hush, the crowd, the diesel */
  beds: (c, L) => { const s = L.s, e = L.e; return [
    ["dl/727878.mp3", 4, [[0, -32], [s("l3") - 0.1, -33], [s("l3") + 0.2, -45], [c.smash, -44], [c.smash + 0.3, -33], [c.tv1, -33]], {}],
    ["dl/727878.mp3", 30, [[c.back, -33], [c.pull, -34], [c.riseE, -44], [c.cross, -40], [c.goal, -38]], {}],
    ["dl/727878.mp3", 60, [[c.bump, -38], [c.open + 0.3, -42], [c.emir, -40], [c.drain, -40], [c.drainE, -33], [c.ret, -33], [c.retE, -40], [c.cta, -40], [c.filmEnd, -44]], {}],
    ["dl/525268.mp3", 0.5, [[c.fall, -42], [c.fall + 0.3, -26], [c.fallE - 0.1, -33], [c.puff, -32], [c.puff + 0.3, -36], [c.drop, -30], [c.pull, -28], [c.rise + 0.4, -21], [c.riseE, -17], [c.cross + 0.05, -18], [c.cross + 0.5, -36], [c.goal, -40]], { lo: 350 }],
    ["dl/549334.mp3", 8, [[c.pull, -50], [c.rise + 0.2, -28], [c.riseE, -16], [c.cross + 0.05, -17], [c.cross + 0.6, -36], [c.goal, -42]], { lo: 110 }],
    ["dl/549334.mp3", 40, [[c.bump, -34], [c.bump + 0.3, -35], [c.door - 0.1, -34], [c.door + 0.05, -44], [c.open, -46], [c.boot - 0.2, -52], [c.emir, -44], [c.emir + 0.3, -34], [c.drain, -36], [c.drain + 0.1, -60], [c.retE - 0.1, -60], [c.retE, -40], [c.away, -38], [c.close, -32], [c.cta, -36], [c.filmEnd, -46]], { lo: 110 }],
    ["dl/525268.mp3", 2, [[c.emir, -30], [c.emir + 0.3, -28], [c.walk[2] + 0.3, -32], [c.walk[2] + 0.6, -48], [c.drain, -60]], { lo: 350 }],
    ["dl/525268.mp3", 4, [[s("l21"), -44], [c.rust, -25], [c.rust + 0.6, -22], [c.sip2 - 0.05, -42], [c.away, -40], [c.close - 0.1, -24], [c.close + 0.5, -21], [c.close + 0.9, -36], [c.cta, -48]], { lo: 350 }],
    ["room-night.wav", 0.5, [[c.tv1, -36], [c.back, -36]], { lo: 40 }], ["room-night.wav", 0.5, [[c.tv5, -33], [c.bump, -33]], { lo: 40, hi: 700 }],
    ["dl/565597.mp3", 1, [[c.cross - 0.1, -34], [c.cross + 0.3, -27], [c.golf, -25], [c.golf + 0.9, -31], [c.golf + 1.7, -46]], { pan: -0.2 }],
    ["dl/397434.mp3", 6, [[c.goal, -34], [c.catch - 0.05, -31]], {}], ["dl/397434.mp3", 1.6, [[c.catch - 0.06, -32], [c.catch + 0.2, -25], [e("l11") - 0.1, -26], [e("l11") + 0.08, -21], [s("l12") - 0.02, -33], [c.tv5, -42]], {}],
  ]; },
  rooms: (c) => [["shop-ambience.mp3", c.open, c.emir, -46]],
});
