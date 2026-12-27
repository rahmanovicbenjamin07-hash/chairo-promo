/* episodes/promaha.js: lines (NARACIJA.md, words fixed), cues, sounds. NO MUSIC. Times of the picture come only from here. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", takeTempo: 1.24, who: "haris", gap: 0.1, rate: "+34%", keep: 0.04, speak: "Večeras je prosim, u sedam!" },
    { id: "l2", who: "tarik", rate: "+15%", gap: -0.03, say: "Ima l gužve?", speak: "Ima l' gužve?" },
    { id: "l3a", who: "kenan", gap: 0.24, wav: "l3a", db: -1, fx: "shout", speak: "VRATAAA!" },
    { id: "l3b", who: "dino", with: "l3a", late: 0.03, wav: "l3b", db: -2.5, fx: "shout", speak: "VRATAAA!" },
    { id: "l3c", takeTempo: 1.12, who: "dino", with: "l3a", late: 0.0, wav: "l3c", db: -2.5, fx: "shout", pan: 0.5, speak: "VRATAAA!" },
    { id: "l4", who: "haris", gap: 0.1, rate: "+14%", keep: 0.08, speak: "Au. Vrat." },
    { id: "l5", who: "edin", gap: 0.54, keep: 0.05, rate: "+34%", pitch: "+4Hz", say: "Radite, e super, doći ću sutra!", speak: "Radite? E super, doći ću sutra!" },   /* one breath */
    { id: "l6", who: "emir", rate: "+5%", gap: 0.56, say: "Kod vas nešto pušee!", speak: "Kod vas nešto puše." },   /* "puše" said plainly is heard as "puši" */
    { id: "l7", who: "dino", gap: -0.03, db: 2.5, rate: "+20%", pitch: "-20Hz", say: "Jesi l ti rođen u tramvaju?!", speak: "Jesi l' ti rođen u tramvaju?!" },
    { id: "l8", who: "emir", gap: -0.03, keep: 0.1, rate: "+5%", say: "Jesam! U troj-ci.", speak: "Jesam. U trojci." },
    { id: "l9", takeTempo: 1.24, who: "haris", gap: 1.1, db: 2.5, fx: "cry", keep: 0.05, rate: "+24%", pitch: "+50Hz", say: "Kenane! Ukočio sam se!", speak: "Kenane, ukočio sam se!" },
    { id: "l10", who: "kenan", gap: -0.03, rate: "+24%", speak: "Ne mrdaj." },
    { id: "l11", who: "haris", gap: -0.03, db: 1.5, rate: "+5%", pitch: "+44Hz", say: "Ne moguu!", speak: "Ne mogu!" },
    { id: "l12", head: 6, who: "kenan", gap: 1.07, rate: "+15%", say: "Pod libeluu.", speak: "Pod libelu." },
    { id: "l13", who: "tarik", gap: 0.04, rate: "+30%", speak: "A sad?" },
    { id: "l14a", who: "kenan", gap: -0.02, wav: "l14a", db: 0.5, fx: "shout", speak: "VRATAAA!" },
    { id: "l14b", who: "dino", with: "l14a", late: 0.02, wav: "l14b", db: -0.5, fx: "shout", speak: "VRATAAA!" },
    { id: "l14c", takeTempo: 1.12, who: "dino", with: "l14a", late: 0.0, wav: "l14c", db: -0.5, fx: "shout", pan: 0.5, speak: "VRATAAA!" },
    { id: "l14d", who: "haris", with: "l14a", late: 0.05, wav: "l14d", db: -1.5, fx: "shout", speak: "VRATAAA!" },
    { id: "l15", head: 6, who: "haris", gap: 0.44, rate: "+5%", pitch: "+36Hz", speak: "Prošlo je!" },
    { id: "l16", takeTempo: 1.24, who: "haris", gap: 1.57, db: 3, fx: "cry", rate: "+22%", pitch: "+70Hz", keep: 0.05, say: "Kenane! Nakrivo je! Pet, do sedam je!", speak: "Kenane! Nakrivo je! Pet do sedam je!" },
    { id: "l17", who: "kenan", gap: 0.04, keep: 0.06, rate: "+30%", speak: "Eto. Tako drži." },
    { id: "l18", who: "haris", gap: -0.03, rate: "+14%", speak: "Dokle?" },
    { id: "l19", who: "kenan", gap: -0.03, rate: "+30%", speak: "Dok ne kaže da." },
    { id: "l20", takeTempo: 1.18, who: "tarik", gap: 1.3, fx: "glass", rate: "+32%", speak: "Ima u pola osam!" },
    { id: "l21", takeTempo: 1.2, who: "kenan", gap: 1.47, rate: "+34%", keep: 0.04, speak: "Nek ti klijenti zakazuju u aplikaciji, a ne na vratima." },
    { id: "cta", who: "kenan", gap: -0.04, rate: "+28%", keep: 0.05, speak: "Klikni link u bio, tamo imaš sve." },
  ],
  /* named moments (never seconds in the picture) */
  cues: (L) => { const { s, e, w } = L, c = {};
    /* door 1: opens on his question, the gust hits while he is still asking (cape up for 0.5 s before the choir), shut under the shout; the small crack is heard just before "Au." */
    c.d1 = s("l2") - 0.12; c.s2 = s("l2") - 0.1; c.gust1 = e("l2") - 0.36; c.s3 = s("l3a") + 0.04; c.shut1 = s("l3a") + 0.98; c.s3b = c.s3 + 0.62;
    c.s4 = s("l4") - 0.02; c.drop4 = s("l4") - 0.02; c.crk1 = s("l4") - 0.07; c.fan = e("l4") - 0.02; c.fanUp = c.fan + 0.16;
    /* door 2 */
    c.s5 = s("l5") - 0.1; c.d2 = c.s5 - 0.02; c.crk2 = w("l5", 1) - 0.06; c.s5b = w("l5", 1) + 0.02; c.shut2 = e("l5") - 0.08; c.s5c = e("l5") + 0.0; c.crk3 = c.s5c + 0.12; c.s5d = c.s5c + 0.36;
    /* door 3: the creak, the knock, the soft shutting, then 0.18 s of nothing but the room */
    c.d3 = s("l6") - 0.16; c.s6 = s("l6") - 0.1; c.s7 = s("l7") - 0.01; c.s8 = s("l8") - 0.01; c.s8b = e("l8") - 0.02; c.crk4 = c.s8b + 0.05; c.knock = c.crk4 + 0.48; c.s8c = c.s8b + 0.64; c.shut3 = s("l9") - 0.18;
    c.s9 = s("l9") - 0.02; c.s10 = s("l10") - 0.04; c.cut0 = e("l11") - 0.02; c.cut1 = s("l12") - 0.12; c.comb = s("l12") - 0.04; c.s12 = s("l12") - 0.02;
    /* door 4: the slam, 0.22 s later the crack */
    c.d4 = s("l13") - 0.14; c.s13 = s("l13") - 0.12; c.s14 = s("l14a") - 0.02; c.s14b = e("l14a") - 0.12; c.slam = c.s14b + 0.14; c.s15 = c.slam + 0.18; c.krc = c.slam + 0.22;
    /* the comb slides for 0.54 s in view, the bench tilts for 0.65 s, then his face for 0.7 s */
    c.combGo = s("l15") + 0.14; c.combOff = c.combGo + 0.62; c.s16 = s("l16") - 0.02; c.s15p = c.s16 - 0.7; c.s15b = c.s15p - 0.65; c.blk = c.s15p + 0.36; c.pt16 = w("l16", 3) - 0.1;
    c.s17 = s("l17") - 0.14; c.push = s("l17") - 0.02; c.crk5 = c.push + 0.2; c.off19 = w("l19", 2);
    /* the handle, the stares, the phone: the hand on the handle 0.64 s, the stares 0.82 s, his voice starts 0.16 s before we see him; Zakazano 0.74 s, then the shop breathes out for 0.66 s (exh) */
    c.sH = e("l19") + 0.0; c.hnd = c.sH + 0.1; c.sP = s("l20") + 0.16; c.sR = c.sP - 0.82; c.ph = c.sP; c.up = c.ph + 0.28; c.sweep = c.up; c.tap = c.up + 0.72; c.ok = c.tap + 0.1;
    c.s21 = s("l21") + 0.2; c.exh = c.s21 - 0.66; c.pat = w("l21", 4); c.cta = s("cta") - 0.1; c.filmEnd = e("cta") + 0.5; return c; },
  /* sounds only the mix needs */
  xcues: (c, L) => { const s = L.s, e = L.e, w = L.w;
    c.snip1 = [0.16, 0.52, 0.9]; c.drip = [0.34, 0.74]; c.bell1 = c.d1 + 0.05; c.sail = c.gust1 + 0.06; c.whirl = c.gust1 + 0.24; c.fall4 = c.drop4 + 0.2; c.dryOn = c.fan;
    c.bell2 = c.d2 + 0.04; c.bell3 = c.d3 + 0.06; c.holdOn = c.s7 + 0.04; c.pg = c.s7 + 0.34; c.turn9 = c.s9 + 0.08; c.tick10 = [c.s10 + 0.12, c.s10 + 0.49];
    const CT = (q) => c.cut0 + (c.cut1 - c.cut0) * q; c.snip2 = [CT(0.2), CT(0.32), CT(0.41), CT(0.53), CT(0.62)]; c.fringe = CT(0.84) - 0.01; c.clipE = CT(0.66); c.lay = c.comb + 0.12; c.bell4 = c.d4 + 0.04; c.flap4 = c.d4 + 0.16;
    c.slamB = c.slam; c.glass = c.slam + 0.07; c.bellS = c.slam + 0.03; c.snow = c.slam + 0.32; c.slide = c.combGo + 0.04; c.drop = c.combGo + 0.88; c.lean = c.s15b + 0.12; c.hands16 = c.s16 + 0.04; c.tick16 = [c.pt16 + 0.1, c.pt16 + 0.47];
    c.capeO = c.off19 + 0.02; c.rel = c.sP - 0.06; c.pull = c.ph + 0.02; c.hap = c.ok + 0.02; c.ping = c.ok + 0.05; c.sigh = c.exh + 0.03; c.sigh2 = c.sigh + 0.07; c.sigh3 = c.sigh + 0.15; c.wrap = c.s21 - 0.02; c.pats = [c.pat, c.pat + 0.3]; void s; void e; void w; },
  /* [cue, file, from s, dur s, peak dB, { ph: the hit lands on the cue, free: never ducked }]. Every dl/ file = Freesound CC0, licence read on its page (REVIEW.md); haptic.wav = synthesised in this repo */
  sfx: [
    ["snip1", "dl/445965.mp3", [0.23, 0.63, 0.97], 0.3, -7, { fo: 0.12, pan: 0.15 }], ["drip", "dl/257349-water-drops.mp3", [0.4, 2.55], 0.35, -7, { ph: 1, fo: 0.12 }],
    /* door 1: careful, a short gust, the cape goes up like a sail */
    ["d1", "dl/door-open.wav", 0, 0.9, -8, { ph: 1, fo: 0.4, pan: -0.3 }], ["bell1", "dl/494565.mp3", 0.28, 1.2, -11, { fo: 0.6, pan: -0.3 }], ["gust1", "dl/569109-short-gust.mp3", 1.0, 1.3, -4, { fi: 0.06, fo: 0.4, pan: -0.15 }], ["sail", "dl/637534.mp3", 1.15, 1.1, -3, { ph: 1, fo: 0.5 }], ["whirl", "dl/389440-papers-flapping.mp3", 0.3, 1.0, -9, { fi: 0.05, fo: 0.5, pan: 0.3 }], ["shut1", "dl/door-close.wav", 0, 0.9, -5, { ph: 1, fo: 0.4, pan: -0.3 }],
    ["crk1", "dl/218222-small-knuckles.mp3", 0.03, 0.27, -5, { ph: 1, fo: 0.05, free: 1 }], ["fall4", "dl/263454.mp3", 1.9, 0.4, -9, { ph: 1, fo: 0.18 }], ["dryOn", "dl/457028-hairdryer.mp3", 0.04, 0.45, -13, { ph: 1, fo: 0.25, pan: 0.15 }],
    /* door 2: brisk, twice */
    ["d2", "dl/658816.mp3", 0.13, 0.9, -8, { ph: 1, fo: 0.4, pan: -0.3 }], ["bell2", "dl/325191.mp3", 7.24, 1.2, -13, { ph: 1, fo: 0.6, pan: -0.3 }], ["crk2", "dl/118256-knuckle.mp3", 2.06, 0.2, 0, { ph: 1, fo: 0.06, free: 1 }], ["shut2", "dl/485111-glass-door-closing.mp3", 0, 0.8, -5, { ph: 1, fo: 0.3, pan: -0.3 }], ["crk3", "dl/449608-knuckles.mp3", 2.8, 0.4, 3, { ph: 1, fo: 0.15, free: 1 }],
    /* door 3: wide open, everything flaps, the page, the long creak and the knock, softly shut */
    ["d3", "dl/736559-opening-glass-door.mp3", 2.32, 0.95, -6, { ph: 1, fo: 0.35, pan: -0.3 }], ["bell3", "dl/494565.mp3", 4.44, 1.2, -12, { ph: 1, fo: 0.6, pan: -0.3 }], ["holdOn", "dl/454378.mp3", 7.8, 0.8, -7, { ph: 1, fo: 0.3, pan: 0.3 }], ["pg", "dl/67040-newspaper-slap.mp3", 0, 0.5, 0, { ph: 1, fo: 0.15, pan: 0.3 }],
    ["crk4", "dl/802595-long-wood-creak.mp3", 1.56, 0.56, -3, { fi: 0.02, fo: 0.08, free: 1 }], ["knock", "dl/144943-knock.mp3", 0.17, 0.35, 0, { ph: 1, fo: 0.15, free: 1 }], ["shut3", "dl/619695-gentle-door-close.mp3", 0.25, 0.9, -9, { ph: 1, fo: 0.45, pan: -0.3 }],
    ["turn9", "dl/804959.mp3", 0.28, 1.0, -6, { fi: 0.03, fo: 0.4 }], ["tick10", "dl/657255.mp3", [0.3, 0.67], 0.34, -7, { ph: 1, fo: 0.12 }],
    ["snip2", "dl/445965.mp3", [1.24, 1.58, 1.92, 2.24, 0.88], 0.3, -4, { ph: 1, fo: 0.12, pan: 0.05 }], ["fringe", "dl/445965.mp3", 0.55, 0.36, -2, { ph: 1, fo: 0.14, pan: 0.05 }], ["lay", "dl/321487-pen-on-wood.mp3", 0.04, 0.4, -7, { ph: 1, fo: 0.15 }],
    /* door 4: ripped open, short and sharp; THE SLAM, the crack */
    ["d4", "dl/352439-wooden-door.mp3", 0.1, 0.8, -7, { ph: 1, fo: 0.3, pan: -0.3 }], ["bell4", "dl/494565.mp3", 2.44, 1.1, -12, { ph: 1, fo: 0.6, pan: -0.3 }], ["flap4", "dl/263454.mp3", 4.0, 0.4, -9, { ph: 1, fo: 0.18 }],
    ["slam", "dl/455758.mp3", 1.38, 1.8, 7, { ph: 1, fo: 0.7, pan: -0.1, free: 1 }], ["slamB", "dl/452595.mp3", 3.6, 0.6, 4, { ph: 1, fo: 0.35, free: 1 }], ["glass", "dl/104347-glass-windows-shaking.mp3", 1.0, 1.5, -10, { fi: 0.03, fo: 1.2, pan: -0.3 }], ["bellS", "dl/503134.mp3", 3.92, 1.15, -13, { fo: 0.8, pan: -0.3 }],
    ["snow", "dl/841852-into-sand.mp3", 0.2, 0.66, -14, { fi: 0.02, fo: 0.3, pan: -0.35 }], ["krc", "dl/574752-celery-snaps.mp3", 1.17, 0.42, 5, { ph: 1, fo: 0.15, free: 1 }], ["slide", "dl/533811-comb.mp3", 0.62, 0.42, -6, { fi: 0.02, fo: 0.08, free: 1, env: [[0, -8], [0.24, -7], [0.3, 0]] }], ["drop", "dl/361661-plastic-drop.mp3", 0.12, 0.77, -4, { ph: 1, fo: 0.2, pan: -0.2 }], ["lean", "dl/454378.mp3", 0.95, 0.9, -13, { ph: 1, fo: 0.35, pan: 0.3 }], ["blk", "dl/blink-578325.wav", 0, 0.26, -8, { over: 1 }],
    ["hands16", "dl/495390.mp3", 4.0, 0.45, -3, { fi: 0.02, fo: 0.18, hp: 110 }], ["tick16", "dl/657255.mp3", [0.3, 0.67], 0.34, -5, { ph: 1, fo: 0.12, pan: 0.15 }], ["crk5", "dl/475965-knuckles.mp3", 0.53, 0.35, -4, { ph: 1, fo: 0.2, free: 1 }], ["capeO", "dl/263454.mp3", 5.05, 0.5, -1, { ph: 1, fo: 0.2, pan: 0.15 }],
    /* the handle, the phone, the shop breathes out */
    ["hnd", "dl/214002-door-handle.mp3", 0.22, 0.36, -5, { ph: 1, fo: 0.12, pan: -0.25 }], ["rel", "dl/214002-door-handle.mp3", 0.58, 0.5, -9, { ph: 1, fo: 0.2, pan: -0.25 }], ["pull", "dl/476804.mp3", 5.3, 0.5, -10, { fi: 0.02, fo: 0.2, pan: -0.2 }], ["tap", "dl/718692.mp3", 0.38, 0.3, -3, { ph: 1 }], ["hap", "haptic.wav", 0, 0.2, -16, { ph: 1 }], ["ping", "dl/815289.mp3", 0.08, 0.9, -8, { fo: 0.4 }],
    ["sigh", "dl/25281-sigh.mp3", 0.18, 1.2, -9, { fi: 0.04, fo: 0.4, pan: 0.3 }], ["sigh2", "dl/520276-exhale.mp3", 0, 0.95, -13, { fi: 0.03, fo: 0.3, pan: 0.45 }], ["sigh3", "dl/818132-breath.mp3", 0, 0.9, -13, { fi: 0.03, fo: 0.3, pan: 0.0 }],
    ["wrap", "dl/163164-heavy-cloth.mp3", 0.02, 1.4, -5, { fi: 0.02, fo: 0.4, pan: 0.05 }], ["pats", "dl/802602.mp3", [1.46, 2.9], 0.4, -3, { ph: 1, fo: 0.18, pan: 0.05 }],
  ],
  duck: 11,        /* only the effects step back under a voice; the living shop (flat beds), the slam and the neck never do */
  bedGain: 0,
  mute: null,
  clipsrc: { dry: ["dl/457028-hairdryer.mp3", 4, 6, 1], cut: ["dl/662311.mp3", 1.2, 2.6, 1] },
  clip: (c, L) => [[c.cut0 + 0.02, c.clipE, -19, "cut"]],
  /* the hairdryer: warm and low; every gust pulls its motor down, at door 3 it gives up */
  rides: (c, L) => [["dry", [[c.fan + 0.06, -32, 0.8], [c.fanUp + 0.1, -17, 1], [c.d2, -18, 1], [c.d2 + 0.2, -14, 0.84], [c.d2 + 0.5, -17, 0.95], [c.shut2 - 0.6, -17, 0.98], [c.shut2 - 0.42, -13, 0.78], [c.shut2, -17, 0.82], [c.s5c + 0.08, -22, 0.9], [c.s5c + 0.3, -20, 0.97], [c.d3, -18, 1], [c.d3 + 0.2, -15, 0.62], [c.d3 + 0.42, -40, 0.4]], 0.15]],
  /* flat = the living shop: never ducked, it only holds its breath (quiet after door 3, his face, the handle). The winds are ducked under the voices */
  beds: (c, L) => { const s = L.s, e = L.e; return [
    ["dl/764581.mp3", 11.1, [[0, -35], [c.gust1, -37], [c.s4, -36], [c.d3, -37], [c.s7, -44], [c.s8b, -60]], { lo: 70, flat: 1 }],
    ["dl/764581.mp3", 19, [[c.s7, -60], [c.s8b, -44], [c.shut3, -43], [c.s9 + 0.6, -41], [c.cut0, -36.5], [c.d4, -37], [c.slam, -40], [c.s15b, -38], [c.s15p + 0.05, -45], [c.s16, -43], [c.s16 + 0.5, -37], [c.hnd - 0.05, -37], [c.hnd + 0.1, -47], [c.sigh, -46], [c.sigh + 0.7, -36.5], [c.filmEnd, -37]], { lo: 70, flat: 1 }],
    ["dl/244915.mp3", 22, [[0, -42], [c.d3, -43], [c.s7, -52], [c.shut3, -52], [c.cut0, -43], [c.s15b, -44], [c.s15p + 0.05, -54], [c.s16 + 0.5, -44], [c.hnd - 0.05, -44], [c.hnd + 0.1, -58], [c.sigh, -56], [c.sigh + 0.7, -42], [c.filmEnd, -42]], { lo: 120, hi: 6000, flat: 1, pan: 0.3 }],
    /* door 2: two quick hits of one real gusty wind */
    ["dl/352421-wind-gust.mp3", 12.6, [[c.d2 + 0.02, -60], [c.d2 + 0.12, -15], [c.d2 + 0.3, -21], [c.d2 + 0.6, -32], [c.shut2 - 0.64, -32], [c.shut2 - 0.46, -18], [c.shut2 - 0.08, -17], [c.shut2 + 0.03, -60]], { lo: 80, hi: 9000, pan: -0.2 }],
    /* door 3: the long howl, held under the lines, cut by the soft shutting; everything flaps in it */
    ["dl/331527-wind-window-crack.mp3", 7.4, [[c.d3 + 0.02, -60], [c.d3 + 0.16, -13], [c.s6 + 0.2, -21], [c.s7, -21], [c.s7 + 0.1, -19], [c.s8b - 0.06, -20], [c.s8b + 0.04, -23], [c.knock + 0.06, -22], [c.s8c + 0.04, -12], [c.shut3 - 0.14, -13], [c.shut3 - 0.02, -24], [c.shut3 + 0.03, -70]], { lo: 90, hi: 9000, pan: -0.15 }],
    ["dl/406380-material-heavy-wind.mp3", 5, [[c.d3 + 0.1, -60], [c.d3 + 0.3, -31], [c.s7, -31], [c.s7 + 0.1, -27], [c.s8b - 0.06, -29], [c.s8b + 0.04, -34], [c.knock + 0.06, -32], [c.s8c + 0.04, -20], [c.shut3 - 0.14, -22], [c.shut3 + 0.03, -70]], { lo: 120, hi: 10000, pan: 0.2 }],
    /* door 4: short and sharp, it whistles */
    ["dl/468209-wind-whistling.mp3", 10.72, [[c.d4 + 0.02, -60], [c.d4 + 0.12, -15], [c.s13 + 0.2, -21], [c.s14, -19], [c.slam - 0.1, -17], [c.slam, -70]], { lo: 120, hi: 11000, pan: -0.2 }],
    /* the end: outside, the door stays shut */
    ["dl/396533-window-frame-whistle.mp3", 9, [[c.sH, -50], [c.hnd, -29], [c.sP, -29], [c.s21, -33], [c.filmEnd, -36]], { lo: 250, hi: 4500, flat: 1, pan: -0.3 }],
  ]; },
  rooms: (c) => [["dl/860933.mp3", 0, c.filmEnd - 0.05, -46]],
});
