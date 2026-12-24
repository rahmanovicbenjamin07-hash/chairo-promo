/* episodes/auto.js: lines (NARACIJA.md v2), cues, sounds. NO MUSIC. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "emir", tempo: 1.2, gap: 0.12, rate: "+8%", speak: "Brate, izvini što sam kasnio." },
    { id: "l2", who: "kenan", tempo: 1.14, gap: 0.06, rate: "+14%", keep: 0.05, speak: "Ma ništa. Niko ne kasni kao Tarik." },
    { id: "l2b", who: "kenan", gap: 1.3, rate: "+20%", pitch: "+10Hz", db: 2, tail: 9, say: "Jel ovaj lik upravo ušao autom u salon?!", speak: "Je l' ovaj lik upravo ušao autom u salon?!" },   /* PAUZA: starts on the tail of the rewind */
    { id: "l3", who: "emir", tempo: 1.16, gap: 1.5, rate: "+24%", db: 1, keep: 0.03, speak: "Šta je ovo?! Šta je ovo?!" },
    { id: "l4", who: "kenan", gap: -0.06, rate: "-8%", speak: "Moj salon…" },
    { id: "l5", who: "tarik", gap: -0.09, speak: "Kenane! Jesam li zakasnio?!" },
    { id: "l6", who: "kenan", gap: 0.04, rate: "+22%", pitch: "+10Hz", db: 2, keep: 0.04, speak: "Tariče?! Jesi li ti normalan?!" },
    { id: "l7", who: "tarik", gap: -0.06, rate: "+22%", speak: "Rekao si, još jednom zakasnim, i gotovo je!" },
    { id: "l8", who: "kenan", gap: 0.04, rate: "+14%", pitch: "+10Hz", db: 2, tail: 9, speak: "Termin ti je sutra!" },
    { id: "l9", who: "tarik", gap: 0.98, rate: "+4%", db: 0, tail: 12, speak: "Sutra?" },
    { id: "l10", who: "emir", tempo: 1.14, gap: 2.05, rate: "+24%", pitch: "+18Hz", db: 1, speak: "A ja?! Na pola glave sam!", keep: 0.12 },
    { id: "l11", who: "tarik", gap: 0.08, rate: "+6%", speak: "Pa… kad sam već tu…", say: "Pa, kad sam već tu.", keep: 0.24 },
    { id: "l12", who: "kenan", gap: 0.06, rate: "+8%", pitch: "+12Hz", db: 2, tail: 10, speak: "Napolje!" },
    { id: "l12b", who: "emir", with: "l12", late: 0.03, rate: "+14%", pitch: "+20Hz", db: 1, tail: 10, speak: "Napolje!" },
    { id: "l13", who: "kenan", tempo: 1.12, gap: 1.2, speak: "Da ti se ovo ne desi, nek klijenti vide termin u aplikaciji." },   /* the lead-in, to us, picture still sharp */
    { id: "cta", who: "kenan", gap: 0.2, keep: 0.05, speak: "Klikni link u bio, tamo imaš sve." },
  ],
  /* named moments (never seconds in the picture) */
  cues: (L) => { const { s, e, w } = L, c = {};
    c.glow = w("l2", 5) - 0.1; c.hit = e("l2") + 0.16; c.stop = c.hit + 0.34;                                       // lights → the wall → it stands
    c.frz = c.hit + 0.36; c.kcr = c.frz + 0.3; c.unf = e("l2b") + 0.16; const R = (d) => (d <= 0.36 ? c.hit + d : c.unf + d - 0.36);   // the PAUZA; R = seconds after the hit on the shop's own clock
    c.jump = R(0.06); c.land = R(0.45); c.hide = R(0.88); c.peek = R(1.44);                                            // Emir: up and out → (PAUZA in the air) → the floor → behind the chair → eyes
    c.open = R(0.13); c.drop = R(0.15); c.floor = R(0.66); c.b2 = c.floor + 0.27; c.b3 = c.b2 + 0.17; c.lie = c.b3 + 0.1;   // Kenan's hands → the trimmer lets go → (PAUZA mid-fall) → hits, bounces twice, lies there
    c.bagOff = e("l3") + 0.1; c.win = e("l4") - 0.34; c.lean = s("l5") - 0.08;
    c.dead = e("l8"); c.deadE = s("l9") - 0.03; c.blk = c.dead + 0.44; c.blkE = c.blk + 0.15; c.tOff = []; c.tOn = [];   /* Tarik, wide-eyed, one blink; the shop runs on */ c.ph = e("l9") + 0.06; c.ret = s("l10") - 0.36;
    c.rise = s("l10") - 0.16; c.out = s("l12"); c.sag = e("l12b") + 0.18; c.bump = c.sag + 0.3; c.bumpF = c.bump + 0.24;
    c.cta = s("cta") - 0.3; c.filmEnd = e("cta") + 0.95; return c; },
  /* sounds only the mix needs */
  xcues: (c, L) => { c.crash = c.hit - 0.5; c.crash2 = c.unf; c.rew = c.frz - 0.02; c.bagP = c.unf + 0.03; c.flapA = c.jump + 0.02; c.thump = c.land; c.thump2 = c.land; c.flapB = c.land + 0.12; c.scr = c.hide - 0.3; c.chairS = c.land + 0.26; c.chairT = c.hide + 0.62; c.step = [c.hit + 0.14, c.unf + 0.3];
    c.blkS = c.blk - 0.02; c.tHit = c.floor; c.tHit2 = c.b2; c.tHit3 = c.b3; c.hiss = c.bagOff; c.glassDn = c.win; c.hands = L.s("l4") - 0.24; c.phone = c.ph + 0.08; c.tapP = c.ph + 0.3; c.phDn = c.ret; c.riseS = c.rise - 0.1; c.riseC = c.rise - 0.02; c.sagS = c.sag; c.bumpS = c.bumpF; c.bumpS2 = c.bumpF + 0.02; c.bumpS3 = c.bumpF + 0.26; },
  /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue }] */
  sfx: [
    ["blkS", "dl/blink-578325.wav", 0, 0.26, -9, { over: 1, pan: -0.1 }],   /* Tarik's blink: closes on the tick, opens on the boop */
    ["crash", "crash-mix.wav", 0.2, 0.86, 8, { fi: 0.12, fo: 0.015, pan: -0.12 }], ["rew", "dl/rewind-b.mp3", 0, 0.95, -2, { fo: 0.12, over: 1 }],
    ["crash2", "crash-mix.wav", 1.06, 2.84, 5, { fo: 0.8, pan: -0.12, env: [[0, 0], [0.1, -5], [0.5, -9], [1.1, -11], [2.8, -11]] }], ["bagP", "thud.wav", 0, 0.3, -2, { ph: 1, fo: 0.15, pan: -0.3 }],
    ["flapA", "dl/cape.wav", 0, 0.3, -3, { fo: 0.1, pan: 0.05 }], ["thump", "dl/346695.mp3", 0.5, 0.6, 5, { ph: 1, fo: 0.2, pan: 0.15 }], ["thump2", "dl/447922.mp3", 0, 0.38, 4, { ph: 1, fo: 0.15, pan: 0.15 }], ["flapB", "dl/cape.wav", 0, 0.3, -8, { fo: 0.12, pan: 0.15 }], ["scr", "scrape.wav", 0, 0.27, -9, { fo: 0.12, pan: 0.15 }],
    ["step", "thud.wav", 0, 0.3, -9, { vary: 1, ph: 1, fo: 0.15, pan: 0.3 }], ["chairS", "dl/804959.mp3", 0.28, 1.95, -3, { fi: 0.03, fo: 0.5 }], ["chairT", "dl/540148.mp3", 0, 0.36, -12, { fo: 0.1 }],
    ["tHit", "dl/581278.mp3", 1.88, 0.3, 4, { ph: 1, fo: 0.1, pan: 0.25 }], ["tHit2", "dl/274457.mp3", 0.19, 0.24, 0, { ph: 1, fo: 0.1, pan: 0.25 }], ["tHit3", "dl/274457.mp3", 0.48, 0.2, -5, { ph: 1, fo: 0.1, pan: 0.22 }],
    ["hiss", "dl/457294.mp3", 0, 1.3, -14, { fo: 0.6, pan: -0.3 }], ["glassDn", "dl/439247.mp3", 2.15, 0.55, -12, { fi: 0.03, fo: 0.12, pan: -0.3 }], ["hands", "dl/cape.wav", 0, 0.2, -16, { fo: 0.1, pan: 0.2 }],
    ["phone", "scrape.wav", 0, 0.25, -14, { fo: 0.12, pan: -0.2 }], ["tapP", "click-soft.mp3", 0.03, 0.2, -6, { ph: 1 }], ["phDn", "scrape.wav", 0, 0.22, -17, { fo: 0.12, pan: -0.2 }],
    ["riseS", "scrape.wav", 0, 0.27, -11, { fo: 0.1, pan: 0.1 }], ["riseC", "dl/cape.wav", 0, 0.3, -9, { fo: 0.1, pan: 0.1 }],
    ["sagS", "dl/523751.mp3", 1.5, 0.3, -9, { fo: 0.1, pan: -0.3 }], ["bumpS", "dl/411525.mp3", 0.78, 0.9, 2, { ph: 1, fo: 0.4, pan: -0.3 }], ["bumpS2", "dl/581278.mp3", 1.88, 0.34, 0, { ph: 1, fo: 0.1, pan: -0.3 }], ["bumpS3", "dl/274457.mp3", 0.19, 0.24, -7, { ph: 1, fo: 0.1, pan: -0.3 }],
  ],
  duck: 8,
  /* the trimmer in his hand: until it hits the floor (afterwards: the bed below) */
  mute: (c) => [c.frz, c.unf],   /* the PAUZA: every sound of the shop is cut, only the rewind (over) and Kenan are heard */
  clip: (c) => [[0, c.hit, -29], [c.hit, c.frz, -21], [c.unf, c.floor, -21]],
  /* the street through the hole + the trimmer buzzing on the boards; in the dead stop only the trimmer */
  beds: (c, L) => { const s = L.s, e = L.e; return [
    ["dl/727878.mp3", 4, [[0, -46], [c.hit, -46], [c.unf, -46], [c.unf + 0.4, -34], [c.dead, -31], [c.deadE, -33], [c.ret, -31], [c.cta + 0.4, -34], [c.filmEnd, -36]], { lo: 80 }],
    ["trimmer-floor.wav", 0, [[c.floor, -26], [c.floor + 0.05, -20], [c.lie, -20], [s("l3") - 0.1, -21], [s("l3"), -27], [e("l3"), -27], [e("l3") + 0.1, -25], [c.bagOff + 1, -30], [c.dead, -30], [c.deadE, -28], [e("l9"), -28], [c.ph + 0.3, -24], [c.ret, -26], [s("l10"), -31], [c.sag - 0.1, -31], [c.sag, -25], [c.bumpF + 0.7, -24], [s("cta"), -32], [c.filmEnd, -34]], { lo: 90, pan: 0.2 }],
  ]; },
  rooms: (c) => [["shop-ambience.mp3", 0, c.hit, -48]],
});
