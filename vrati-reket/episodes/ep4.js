/* episodes/ep4.js: "Vrati reket" · PART 4, the SEASON 1 FINALE, V4 (episodes/ep4-SCRIPT.md "# V3" + the owner's 10 notes on v3, REVIEW.md).
   Two normal days → the live (4 viewers, tips of 1 KM) → the clippers die mid-cut, the client walks out: "NEEE, gdje ćeš?!" →
   on the floor: FALI 3.600 → the light bulb: "Bježim!" → the basement window at night (he falls flat, gets up, runs) → DAN 14: the
   bad guys at the front door, Mama crying: "Nema ga." / "Nema?" → they walk in and carry everything out → night, a bush: the steps
   pass, mama's message lights the phone, the record scratch, they come back → "Nije ti to trebalo." → the fight cloud → DAN 15
   the trg: curled up in white briefs, people come one by one and film → NIJE VRAĆENO → boom, black → "Ovo im nije trebalo." → SEZONA 1 GOTOVA.
   V3 is kept in episodes/ep4-v3.js, V2 in episodes/ep4-v2.js (not loaded). Voices: free edge-tts stand-ins only (assets/vo-takes/edge/e4*.mp3). */
Object.assign(window.Z, {
  voice: Object.assign({}, window.Z.voice, {
    /* v7 (owner: "just make the voices"): every line is a real ElevenLabs eleven_v4 take, ONE call per character (raw/e4-<who>.mp3),
       cut per line by tools/e4-cut.mjs → assets/vo-takes/<id>.wav. The edge stand-ins stay in edge/ (episodes/ep4-v6.js). */
    ext: "wav", map: {},
    tempo: Object.assign({}, window.Z.voice.tempo, { klijent: 1.12, tarikC: 1.1, mamaC: 1.1, bad2: 1.1 }),
  }),
  maxLength: 74,   /* v7: 72 → 74 (real voices + the longer trg crowd) */
  vo: [
    { id: "e4n1", who: "tarikN", gap: 0.22, say: "Sedamdeset tri posto za lajv. I sto četrdeset tri marke bakšiša.", squeeze: { maxPause: 0.3, keep: 0.24 } },
    { id: "e4n10", who: "tarikN", gap: 0.12, say: "Još dva dana po četiristo. Pa lajv.", squeeze: { maxPause: 0.3, keep: 0.26 } },
    /* DAN 11, 00:00: through the phone, he presses LIVE */
    { id: "e4t1", who: "tarik", gap: 1.05, say: "Dvadeset četiri sata. Ne spavam.", squeeze: { maxPause: 0.22, keep: 0.18 } },
    { id: "e4n6", who: "tarikN", tempo: 1.12, gap: 0.4, say: "Lajv gleda četvero ljudi. Jedno ti je mama.", squeeze: { maxPause: 0.3, keep: 0.26 } },
    { id: "e4n7", who: "tarikN", tempo: 1.12, gap: 0.45, say: "Bakšiš: jedna marka. Dvije. Pola marke.", squeeze: { maxPause: 0.42, keep: 0.38 } },
    /* 15:00, 38 viewers: mid-cut the clippers spark and die, half a head */
    { id: "e4k1", who: "klijent", gap: 2.1, say: "Ja idem." },
    { id: "e4t12", who: "tarik", gap: 0.5, say: "Neee, gdje ćeš?!", squeeze: { maxPause: 0.3, keep: 0.24 } },
    /* the live ends · on the floor, curled up → hands on his face */
    { id: "e4n11", who: "tarikN", gap: 0.85, say: "Tri dana do roka. Fali tri i po hiljade.", squeeze: { maxPause: 0.3, keep: 0.26 }, duck: 7 },   /* v6: duck > 0 = the sad piano stays a real presence under this line · v7: 14 → 7 (the real narrator is soft here, "Fali" whispered) */
    /* the light bulb */
    { id: "e4t13", who: "tarik", gap: 0.7, say: "Bježim!" },
    /* v5: he jumps out · the basement window at night (NO fall: climb out, run) · DAN 14: the knock, Mama opens already crying */
    { id: "e4b9", who: "bad1", gap: 5.1, say: "Dobar dan. Gdje je Tarik?", squeeze: { maxPause: 0.3, keep: 0.26 } },
    { id: "e4m3", who: "mamaC", gap: 0.4, say: "Nema ga." },
    { id: "e4b12", who: "bad1", gap: 0.4, say: "Nema?" },
    /* v5: the basement stripped (6 hits) · the bush: Tarik sits facing us, the pass, the ping, the scratch, they come back */
    { id: "e4b13", who: "bad2", gap: 10.33, say: "A tu si.", duck: -4 },   /* v7: the music −4 dB under it (the low "si" sank into the riser) */   /* v7: +0.53 (the scratch moved 0.53 s later, everything up to "A tu si." with it) */
    /* the lift (the fist on the hoodie) */
    { id: "e4b11", who: "bad1", gap: 0.8, say: "Nije ti to trebalo.", duck: -5 },   /* v7: the hit + drone −5 dB under it (the quiet end of "trebalo") */
    /* v5: the beating from behind their backs · the sneaker · the trg (crowd) · boom, black · his eyes */
    { id: "e4t11", who: "tarikC", gap: 17.45, say: "Ovo im nije trebalo.", duck: -4 },   /* v7: the drone −4 dB under it · gap 16.1 → 17.45 (the trg runs 1.35 s longer) */
    { id: "e4n12", who: "tarikN", gap: 1.0, say: "Sezona jedan je gotova. Šta da Tarik radi u sezoni dva? Pišite u komentar.", squeeze: { maxPause: 0.24, keep: 0.2 } },
  ],
  /* v5: the SCORE (tools/build.mjs "music.score"): funk for the live → a dead stop on the die (≤ 0.8 s) → funk (the walk-out) → SAD under
     the floor shot → a sneaky pulse for the escape → TENSE from the knock, DRIVING through the strip → tense at the bush (a dead stop on the
     record scratch, 0.75 s) → driving again as they come back → a HIT on the lift + a drone → the FIGHT (hard drums, a stab on every punch)
     → a drone while they walk off → the funk SLOWED ×0.72 + a sad pad on the trg → the boom (0.45 s black) → a low drone under the eyes → funk. */
  music: Object.assign({}, window.Z.music, { edit: null, scoreGain: 0.5, score: [
    [0, "die", "funk", 1], ["funkBack", "stare", "funk", 0.9],
    ["sad0", "bulb", "sadp", 1.9], ["bulb", "door", "tense", 0.8, { bpm: 100, dis: 0.3 }],
    ["door", "strip", "tense", 1.0, { rise: 1 }], ["strip", "bush", "tense", 1.25, { drive: 1, bpm: 112, riser: 0.35 }],
    ["bush", "scratch", "tense", 0.95, { rise: 1, dis: 1.4 }], ["back0", "lift0", "tense", 1.2, { drive: 1, bpm: 112, riser: 0.6 }],
    ["lift0", "beat0", "hit", 1.3], ["lift0", "beat0", "drone", 1.2],
    ["beat0", "fightE", "fight", 1.2, { bpm: 128, hitsCue: "hits" }], ["fightE", "trgPre", "drone", 1.2],
    ["trgPre", "boom", "funkslow", 1.1, { fc: 800 }], ["eyes", "card", "drone", 1.1], ["card", "endT", "funk", 0.7],
  ] }),

  recap: { kicker: "VI STE IZABRALI", a: { tag: "B", main: "Šišaj 24 sata na lajvu" }, pct: "73 %" },
  /* 5.034 − 143 = 4.891 · 2 × 400 → 4.091 (DAN 10) · the live day 491 (cuts + tips, as the counter) → 3.600 · never paid */
  money: { d0: 5034, tips: 4891, d10: 4091, fali: 3600 },

  cues: (L) => {
    const c = {};
    /* 1 the recap */ c.rec = 0; c.hud = 0.1; c.stamp = L.w("e4n1", "posto") - 0.04; c.recOut = L.w("e4n1", "lajv") + 0.3;   /* v7: real voice, word starts set by hand (tools/e4-cut.mjs FIXALL) */
    c.coin0 = L.w("e4n1", 6) - 0.04;   /* word 6 = "sto" (the string "sto" would match inside "posto") */ c.coin1 = L.e("e4n1") - 0.1;
    c.coins = Array.from({ length: 30 }, (_, i) => c.coin0 + (c.coin1 - c.coin0) * Math.pow(i / 29, 0.9)); c.dings = c.coins.filter((_, i) => i % 3 === 0).map((x) => x + 0.28);
    /* 2 two days (DAN 9, DAN 10), two clients each, one steady camera */
    c.mont = L.s("e4n10") - 0.12; c.mEnd = L.e("e4n10") - 0.05; const md = (c.mEnd - c.mont - 0.25) / 4;
    c.capes = [0, 1, 2, 3].map((k) => c.mont + 0.25 + k * md); c.days = [c.capes[0] + 0.05, c.capes[2] + 0.05];
    /* 3 the live (POV) */ c.night = L.e("e4n10") + 0.1; c.tap = L.s("e4t1") - 0.5; c.live = c.tap + 0.08; c.mama0 = L.e("e4t1") - 0.2;
    /* 4 */ c.look4 = L.s("e4n6") + 0.15; c.defl = L.w("e4n6", "Jedno") - 0.1;
    /* 5 (v4: "Pola marke") */ c.cuts0 = L.s("e4n7") - 0.3; c.tip1 = L.w("e4n7", "marka") - 0.05; c.cl2 = L.w("e4n7", "Dvije") - 0.28; c.tip2 = L.w("e4n7", "Dvije") + 0.1; c.cl3 = L.w("e4n7", "Pola") - 0.28; c.tip3 = L.w("e4n7", "Pola") + 0.12;
    /* 6 15:00 · the die */ c.h15 = L.e("e4n7") + 0.12; c.spark = c.h15 + 0.85; c.die = c.spark + 0.35; c.funkBack = c.die + 0.75;
    /* 6b "Ja idem." · he stands, flings the cape, walks out slowly · Tarik, both hands on his head */
    c.kLook = c.die + 0.2; c.stand0 = L.e("e4k1") - 0.05; c.walk0 = c.stand0 + 0.32; c.walkE = c.walk0 + 1.5;
    c.head0 = L.s("e4t12") - 0.18; c.liveEnd = Math.max(c.walkE, L.e("e4t12") + 0.1) + 0.1;
    /* 7 v5 on the floor: curled up → hands on his face, looking down (from "Fali") → the bulb (hands drop, looks up) → "Bježim!" → the jump */
    c.stare = c.liveEnd; c.sad0 = c.stare - 0.15; c.d36 = L.w("e4n11", "Fali") - 0.05; c.face0 = c.d36 - 0.1; c.bulb = L.s("e4t13") - 0.5; c.jump0 = L.e("e4t13") + 0.08; c.jumpE = c.jump0 + 0.5;
    /* 8 the basement window (exterior, night): the tilt down from the moon, the pane, the bag, the climb, the RUN (v5: no fall) */
    c.ext = c.jumpE; c.tilt = c.ext + 0.35; c.tiltE = c.tilt + 0.65;
    c.paneUp = c.tiltE + 0.05; c.bagOut = c.paneUp + 0.25; c.rise0 = c.bagOut + 0.4; c.rise1 = c.rise0 + 0.5; c.outT = c.rise1 + 0.1; c.outE = c.outT + 0.28;
    c.trip = 1e9; c.hit = 1e9; c.up0 = c.outE; c.upE = c.outE; c.grab = c.outE; c.run0 = c.outE + 0.05; c.runE = c.run0 + 0.62;
    c.runSteps = [0, 2, 4].map((k) => c.run0 + 0.03 + k * 0.1); c.runSteps2 = [1, 3, 5].map((k) => c.run0 + 0.03 + k * 0.1);
    c.climb = [0.1, 0.32].map((x) => c.rise0 + x);
    /* 9 DAN 14 the front door (day) */ c.door = c.runE + 0.05; c.knocks = [0.22, 0.44, 0.66].map((x) => c.door + x); c.open = L.s("e4b9") - 0.45; c.openE = c.open + 0.3;
    c.closeM = L.s("e4m3") - 0.15; c.closeB = L.s("e4b12") - 0.12;
    /* 9b v5 "Nema?" → whip INTO the basement: they strip the shop, one heavy hit every 0.7 s */
    c.go = L.e("e4b12") + 0.2; c.aside = c.go; c.turn1 = 1e9; c.in1 = 1e9; c.turn2 = 1e9; c.in2 = 1e9; c.tr2 = 1e9; c.tr1 = 1e9;
    c.strip = c.go + 0.1; c.sk = [0, 1, 2, 3, 4].map((k) => c.strip + 0.3 + k * 0.7); c.skW = c.sk[4] + 0.7; c.stripE = c.skW + 1.35; c.carryE = c.stripE;
    [c.skChair, c.skMir, c.skJar, c.skTV, c.skPh] = c.sk;
    /* 10 the bush (night): Tarik sits facing us; they pass slowly behind the bush; the ping; the scratch; they come back · "A tu si." */
    c.bush = c.stripE; c.pass0 = c.bush + 0.4; c.ping = c.pass0 + 2.1; c.scratch = c.ping + 0.65;   /* v7: the ping plays ALONE; the record scratch = their freeze + turn, 0.65 s later (v6: +0.12, on the ping's tail) */ c.back0 = c.scratch + 0.75; c.backE = c.back0 + 1.0;
    c.passSteps = [0, 0.5, 1.0, 1.5, 2.0].map((x) => c.pass0 + 0.1 + x); c.backSteps = [0.1, 0.42, 0.74].map((x) => c.back0 + x);
    c.wide = L.e("e4b13") + 0.15; c.lift0 = c.wide + 0.25; c.lift1 = c.lift0 + 0.3;
    /* 11 v5 the beating from BEHIND their backs: 6 punches on the 128 BPM grid, the sneaker flies out on the 4th; they straighten, dust off, walk off */
    c.beat0 = L.e("e4b11") + 0.15; const BB = 60 / 128; c.hits = [0, 1, 2, 3, 4, 5].map((k) => c.beat0 + 0.12 + k * BB);
    c.shoe = c.hits[3]; c.shoeL = c.shoe + 0.56; c.shoeB = c.shoeL + 0.2; c.fightE = c.hits[5] + 0.3; c.dust0 = c.fightE + 0.05; c.off0 = c.dust0 + 0.45; c.beatE = c.off0 + 0.85;
    c.offSteps = [0.1, 0.4, 0.7].map((x) => c.off0 + x);
    /* 12 DAN 15 the trg (a slow fade in), the bystanders one by one, the crowd talks */
    /* v6: it opens TOP-DOWN on him lying on his back: the eyes open slowly, blink, blink → the camera pulls out (and rolls) while he
       curls up on his side; the top-down paving dissolves into the trg; then the bystanders as in v5 (everything after shifted by TB) */
    c.trg = c.beatE + 0.35; c.trgPre = c.trg - 0.45;
    c.wake0 = c.trg + 0.85; c.blinks = [c.trg + 2.05, c.trg + 2.42]; c.zo0 = c.trg + 2.8; c.rollE = c.zo0 + 1.3; c.zo1 = c.trg + 4.6;
    c.tuck0 = c.trg + 3.0; c.tuck1 = c.tuck0 + 0.6; c.dis0 = c.trg + 3.75; c.dis1 = c.trg + 4.45;
    const TB = c.trg + 3.6; c.trgB = TB; c.by = [0.9, 2.0, 2.6, 3.2].map((x) => TB + x);
    c.cr = [1.9, 3.0, 4.98, 6.05].map((x) => TB + x); c.laugh = TB + 4.25;   /* v7: between "Snimaj, snimaj!" and the stamp (2.75 sat on "levat?") */ c.nije = TB + 4.7; c.trgE = TB + 7.55; c.swell = TB + 0.6;
    /* v7: the real crowd lines run longer: c3 / c4 after the NIJE VRAĆENO stamp (v6 3.9 / 5.0), the boom 1.35 s later (v6 TB + 6.2); the swell
       starts where it did (TB + 0.6) and is stretched to reach the boom (crowd/swell-v7.wav = swell.wav at atempo 0.806, same rise) */
    c.flashes = window.Z.FBY.flatMap((xs, k) => xs.map((x) => c.by[k] + x)).sort((a, b) => a - b);
    c.rec0 = c.by[0] + 1.95;
    /* 13 boom, black → the eyes */ c.boom = c.trgE; c.eyes = c.boom + 0.45;
    /* 14 the end card */ c.card = L.s("e4n12") - 0.1; c.filmEnd = L.e("e4n12") + 1.1; c.cta = c.card; c.brand = c.filmEnd; c.endCard = c.card; c.endT = c.filmEnd + 2;
    c.whooshes = [c.mont - 0.15, c.night, c.ext, c.door, c.bush];
    return c;
  },
  sfx: [
    ["stamp", "assets/sfx/dl/stamp.wav", 0.05, 0.6, 0, 0.6], ["stamp", "assets/sfx/dl/punch-k2.wav", 0.06, 0.28, 0, 0.35], ["rec", "assets/sfx/dl/stamp.wav", 0.03, 0.55, 0, 0.6], ["rec", "assets/sfx/dl/boom.wav", 0.08, 0.15, 0, 1.2],
    ["night", "assets/sfx/dl/bell-ding.wav", 0, 0.26, 0, 1.0], ["tap", "click-soft.mp3", 0, 0.34, 0], ["live", "sparkle.mp3", 0.05, 0.14, 0, 0.8],
    ["cuts0", "clipper-on.wav", 0.05, 0.2, 0, 0.5], ["cuts0", "clipper.mp3", 0.3, 0.08, 0, "spark"],
    ["tip1", "ting.wav", 0, 0.07, 0, 0.25], ["tip2", "ting.wav", 0, 0.14, 0, 0.6], ["tip3", "ting.wav", 0, 0.06, 0, 0.25],   /* v7: quieter and shorter (their ring sat on the soft "-ka" of "marka" / "-ke" of "marke") */
    ["spark", "crackle-soft.wav", 0, 0.16, 0], ["spark", "clipper-choke.wav", 0, 0.24, 0, "die"], ["die", "clipper-die.wav", 0, 0.32, 0, 0.8], ["die", "assets/sfx/dl/rec-scratch.mp3", -0.05, 0.2, 0, 0.6],
    ["stand0", "scrape.wav", 0, 0.3, 0, 0.5], ["stand0", "whoosh-short.mp3", 0.1, 0.22, 0], ["walk0", "assets/sfx/dl/step-a.wav", 0.1, 0.3, 0, 0.24], ["walk0", "assets/sfx/dl/step-b.wav", 0.47, 0.25, 0, 0.24], ["walk0", "assets/sfx/dl/step-c.wav", 0.84, 0.1, 0, 0.24], ["walk0", "assets/sfx/dl/step-a.wav", 1.21, 0.1, 0, 0.24],   /* v7: under "NEEE, gdje ćeš?!" (were 0.55 / 0.55 / 0.5 / 0.45) */
    ["head0", "flap-light.wav", 0.02, 0.22, 0],
    /* the live ends: the switch + a low whoosh into the sad floor shot (the sad pad starts 0.15 s before the picture) */
    ["liveEnd", "assets/sfx/dl/switch.mp3", 0, 0.34, 0, 0.5], ["liveEnd", "whoosh-rev.wav", -0.35, 0.22, 0, 0.5], ["stare", "room-night.wav", 0, 0.14, 0, "ext"], ["d36", "wrong.wav", 0.4, 0.1, 0, 0.6], ["face0", "flap-light.wav", 0.05, 0.1, 0],   /* v7: the sting after "Fali" (was on it), both quieter */
    /* the bulb: a click + a small ting; the jump: a whoosh */
    ["bulb", "assets/sfx/dl/switch.mp3", 0, 0.55, 0.13, 0.4], ["bulb", "ting.wav", 0.06, 0.28, 0, 0.6], ["jump0", "whoosh-short.mp3", 0.05, 0.3, 0], ["jump0", "scrape.wav", 0, 0.2, 0, 0.3],
    /* the window at night: the night bed, the creak, the bag, the climb, the run (light sneaker steps, synthesized) */
    ["ext", "assets/sfx/dl/drone.wav", -0.2, 0.07, 0, "door"], ["ext", "room-night.wav", -0.2, 0.12, 0, "door"],
    ["paneUp", "assets/sfx/dl/win-creak.wav", 0, 0.5, 0, 0.7], ["bagOut", "assets/sfx/dl/rustle.wav", 0.18, 0.5, 0.06], ["bagOut", "thud.wav", 0.34, 0.36, 0],
    ["rise0", "scrape.wav", 0, 0.3, 0, 0.6], ["rise0", "assets/sfx/dl/rustle.wav", 0.2, 0.4, 0.06], ["outT", "assets/sfx/dl/rustle.wav", 0.05, 0.45, 0.06],
    ["run0", "flap-short.wav", 0, 0.22, 0], ["runE", "assets/sfx/dl/rustle.wav", -0.25, 0.55, 0.06], ["runE", "whoosh-short.mp3", -0.1, 0.22, 0],
    /* the door: knocks, the door, the bird; Mama */
    ["door", "assets/sfx/dl/birds.mp3", -0.15, 0.1, 0, "strip"], ["open", "assets/sfx/dl/car-door.mp3", 0, 0.16, 0, 0.6],
    /* v5 the strip: a whip + a hit into the basement; each hit its own sound */
    ["strip", "whoosh-short.mp3", -0.12, 0.3, 0], ["strip", "impact-bass-1.mp3", 0.02, 0.35, 0, 1.0],
    ["skChair", "scrape.wav", 0, 0.6, 0, 0.5], ["skChair", "assets/sfx/dl/wood-break.mp3", 0.12, 0.22, 0, 0.5], ["skChair", "assets/sfx/syn/body-1.wav", 0, 0.4, 0],
    ["skMir", "assets/sfx/dl/glass-crack.mp3", 0.02, 0.35, 0, 0.5], ["skMir", "whoosh-short.mp3", 0, 0.2, 0], ["skMir", "thud.wav", 0.15, 0.3, 0],
    ["skJar", "assets/sfx/syn/coins-pour.wav", 0.05, 0.75, 0, 0.9], ["skJar", "assets/sfx/dl/rustle.wav", 0, 0.4, 0.06],
    ["skTV", "assets/sfx/dl/switch.mp3", 0, 0.5, 0.13, 0.3], ["skTV", "zap.wav", 0.05, 0.25, 0, 0.3], ["skTV", "assets/sfx/syn/boot-1.wav", 0.3, 0.6, 0], ["skTV", "thud.wav", 0.3, 0.4, 0],
    ["skPh", "whoosh-short.mp3", 0, 0.18, 0], ["skPh", "assets/sfx/dl/smash.mp3", 0.28, 0.45, 0, 0.9],
    ["skW", "assets/sfx/dl/win-creak.wav", 0.05, 0.3, 0, 0.9], ["skW", "assets/sfx/crowd/sob.wav", 0.3, 0.5, 0, 1.2],
    /* the bush: the night bed, the heartbeat, the ping, the record scratch, the bush rustles */
    ["bush", "whoosh-short.mp3", -0.15, 0.25, 0], ["bush", "assets/sfx/dl/drone.wav", -0.1, 0.1, 0, "lift0"], ["pass0", "assets/sfx/dl/heartbeat-fast.wav", 0.2, 0.2, 0, "ping"],
    ["ping", "assets/sfx/dl/ping-phone.wav", 0, 0.6, 0.021, "scratch"], ["scratch", "assets/sfx/dl/rec-scratch.mp3", 0, 0.6, 0.05, 0.36],   /* v7: the ping rings out alone (faded just before the scratch); the scratch = one short stroke */
    ["wide", "impact-bass-1.mp3", 0, 0.3, 0, 0.6],   /* v7: the tail ends before "Nije" (1.0 → 0.6 s) */ ["lift0", "assets/sfx/dl/rustle.wav", 0, 0.6, 0.06], ["lift0", "tear-short.mp3", 0.02, 0.45, 0], ["lift0", "whoosh-short.mp3", 0.05, 0.2, 0], ["lift1", "thud.wav", 0.1, 0.12, 0],
    /* v5 the fight: a whip into it, a yelp after the 3rd punch, the sneaker lands, they dust off and walk off */
    ["beat0", "assets/sfx/dl/whip-crack.mp3", 0, 0.16, 0, 0.4], ["shoe", "yelp-t.wav", -0.2, 0.42, 0.01], ["shoe", "whoosh-short.mp3", 0, 0.25, 0], ["shoeL", "thud.wav", 0, 0.42, 0], ["shoeB", "thud.wav", 0, 0.16, 0], ["shoeB", "assets/sfx/dl/rustle.wav", 0.04, 0.22, 0.06, 0.35],
    ["dust0", "flap-short.wav", 0, 0.3, 0], ["dust0", "flap-light.wav", 0.2, 0.3, 0],
    /* v5 the trg: the crowd murmur grows (3 layers), the crowd lines, laughter, shutters */
    /* v6: the crowd GROWS to the boom (swell.wav: 3 murmur layers + 13 voices + 9 laughs, rising −15 → 0 dB) and the boom cuts it all dead */
    ["trgPre", "assets/sfx/crowd/murmur.wav", 0, 0.12, 0, "boom"], ["trgPre", "assets/sfx/dl/birds.mp3", 0.1, 0.12, 0, "boom"],
    ["by1", "assets/sfx/crowd/murmur.wav", -1.2, 0.2, 0, "boom"], ["by3", "assets/sfx/crowd/murmur.wav", -2.0, 0.22, 0, "boom"],
    ["swell", "assets/sfx/crowd/swell-v7.wav", 0, 0.45, 0, "boom"],   /* v7: 0.75 → 0.45 so the real crowd lines read over it */
    /* v7: the four crowd lines are real ElevenLabs takes (Slobodan / Martin / Sara / Boris, tools/e4-cut.mjs → crowd/c*-el.wav, −19 LUFS), louder toward the boom so they read over the growing crowd; the laughs 0.45 → 0.35 */
    ["cr0", "assets/sfx/crowd/c1-el.wav", 0, 1.1, 0, "boom"], ["laugh", "assets/sfx/crowd/laughs.wav", 0, 0.35, 0, "boom"], ["cr1", "assets/sfx/crowd/c2-el.wav", 0, 1.25, 0, "boom"], ["cr2", "assets/sfx/crowd/c3-el.wav", 0, 1.15, 0, "boom"], ["cr3", "assets/sfx/crowd/c4-el.wav", 0, 1.7, 0, "boom"],
    ["rec0", "ping.wav", 0, 0.16, 0, 0.5],
    ["nije", "assets/sfx/dl/stamp.wav", 0.05, 0.7, 0, 0.6], ["nije", "wrong.wav", 0.1, 0.16, 0, 0.6],
    ["boom", "assets/sfx/dl/boom.wav", 0, 0.85, 0.27, 1.6],   /* v7: the tail fades before "Ovo" (2.2 → 1.6 s) */
    ["eyes", "room-night.wav", 0, 0.1, 0, "card"],
    ["card", "whoosh-short.mp3", 0, 0.22, 0.16], ["card", "thud.wav", -0.04, 0.2, 0],   /* v7: the thud lands before "Sezona" (was on it) */
  ],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.16, 0.0], ["capes", "whoosh-short.mp3", 0.08, 0.0], ["dings", "ting.wav", 0.045, 0.0], ["days", "assets/sfx/dl/till.wav", 0.12, 0.0],
    ["knocks", "assets/sfx/dl/knock-heavy.wav", 0.9, 0.02], ["knocks", "thud.wav", 0.22, 0.0], ["runSteps", "assets/sfx/syn/sneak-1.wav", 0.55, 0.0], ["runSteps2", "assets/sfx/syn/sneak-3.wav", 0.5, 0.0], ["climb", "assets/sfx/syn/sneak-2.wav", 0.4, 0.0],
    ["passSteps", "assets/sfx/syn/boot-1.wav", 0.8, 0.02], ["passSteps2", "assets/sfx/syn/boot-2.wav", 0.65, 0.02], ["backSteps", "assets/sfx/syn/boot-1.wav", 0.95, 0.02], ["offSteps", "assets/sfx/syn/boot-2.wav", 0.8, 0.02],
    ["hitsA", "assets/sfx/dl/punch-u3.wav", 0.7, 0.0], ["hitsB", "assets/sfx/dl/punch-k3.wav", 0.65, 0.0], ["hitsC", "assets/sfx/dl/punch-u5.wav", 0.6, 0.0],
    ["hitsT1", "assets/sfx/syn/body-1.wav", 0.6, 0.0], ["hitsT2", "assets/sfx/syn/body-2.wav", 0.6, 0.0],
    ["flashes", "shutter.wav", 0.2, 0.0], ["chatPings", "pop.mp3", 0.06, 0.0]],
});

/* the trg: when each bystander's flashes go off (s after he starts walking in) */
window.Z.FBY = [[1.15, 1.4, 1.65], [1.15, 1.4], [1.1], [1.1, 1.35]];

/* the chat: small and real (4 viewers, then 38 at 15:00, then everyone leaves) */
window.Z.chat = (c) => {
  const P = ["#3F7F78", "#C9803E", "#5B7BC0", "#7C5EA6", "#C8343B", "#2F8A4E", "#D9785F", "#46649F"];
  const m = (t, u, ms, k, o) => Object.assign({ t, u, m: ms, c: P[k % P.length] }, o);
  return [
    m(c.live + 0.5, "emir_07", "uživo?? 😂", 0), m(c.mama0, "mama", "jesi jeo?", 3, { mama: true }),
    m(c.defl + 0.6, "dino_bl", "sretno brate", 2),
    m(c.tip1, "selma__", "sretno", 5, { tip: "+1 KM" }), m(c.tip2, "dino_bl", "evo", 2, { tip: "+2 KM" }), m(c.tip3, "kenan.99", "😅", 4, { tip: "+0,50 KM" }),
    m(c.h15 + 0.3, "ajla.m", "ajmo brate", 6),
    m(c.die + 0.15, "emir_07", "NE NE NE", 0, { big: true }), m(c.die + 0.55, "lejla.k", "pola glave 💀", 3),
    m(L4k(c) + 0.35, "nermin_k", "😂😂", 7), m(c.walk0 + 0.1, "kenan.99", "😂😂😂", 4),
    m(c.walk0 + 0.6, "", "ajla.m je napustila lajv", 6, { sys: true }), m(c.walk0 + 1.1, "", "emir_07 je napustio lajv", 0, { sys: true }),
  ];
};
function L4k(c) { return c._s_e4k1 ?? c.die + 0.6; }
(() => { const f = window.Z.cues; window.Z.cues = (L) => { const c = f(L); c._s_e4k1 = L.s("e4k1");
  c.chatPings = window.Z.chat(c).filter((q) => !q.sys).map((q) => Math.round(q.t * 1000) / 1000);
  c.passSteps2 = c.passSteps.map((x) => x + 0.25).filter((x) => x < c.ping - 0.05);   /* v7: no boot steps under the ping (it plays alone) */
  c.passSteps = c.passSteps.filter((x) => x < c.ping - 0.05);   /* the second bad guy, a quarter step behind (a different boot) */
  c.hitsA = c.hits.filter((_, i) => i % 3 === 0); c.hitsB = c.hits.filter((_, i) => i % 3 === 1); c.hitsC = c.hits.filter((_, i) => i % 3 === 2);
  c.hitsT1 = c.hits.filter((_, i) => i % 2 === 0).map((x) => x + 0.02); c.hitsT2 = c.hits.filter((_, i) => i % 2 === 1).map((x) => x + 0.02);
  c.cr.forEach((x, i) => { c["cr" + i] = x; }); c.by.forEach((x, i) => { c["by" + i] = x; });
  return c; }; })();

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   Sets: the basement (ep3's state), the house at NIGHT (night4: its own night palette, sky, hedge, lamps, bin, fence, foreground
   bushes), the house by DAY (ext4 + a dressed front garden), the bush behind the garages at night (bush4), the trg in the morning.
   Screen-fixed DOM: the phone frame, the tint, the black, the notification, the fight cloud, his eyes. No idle camera drift. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, lin, inW, clamp, lerp, f1, blink, setT, setO, setA, cam, mixC, jolt, whipIn, whipOut, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, S, byId } = W;
  const { LOOK, BG } = window.CAST, X = W.SETX.basement;
  const SMO = (x) => x * x * (3 - 2 * x), once = (t, t0, d) => (t >= t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const css1 = (id, k, v) => { const e = typeof id === "string" ? byId(id) : id, q = "__" + k; if (e && e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const mixP = (P, Q1, q) => [lerp(P[0], Q1[0], q), lerp(P[1], Q1[1], q)];
  const PROPS = W.PROP, FBY = window.Z.FBY;
  /* a BG (bad guy) box: a world point → its local coords (box feet at 170, 810) */
  const bgLoc = (X0, Y0, st, P) => [(P[0] - X0 - (st.x || 0)) / (st.s || 1) + 170, (P[1] - Y0 - (st.y || 0)) / (st.s || 1) + 810];

  /* ---------- looks ---------- */
  const TL = Object.assign({}, LOOK.tarikZ);   // the bags group is posed at 0: NO tired dark circles before the beating
  const blackEyes = `<ellipse cx="60" cy="108" rx="21" ry="19" fill="#5E3470" opacity=".82"/><ellipse cx="60" cy="112" rx="17" ry="15" fill="#7A4A8C" opacity=".6"/><ellipse cx="101" cy="110" rx="17" ry="15" fill="#6B3F7A" opacity=".55"/>`;
  const faceHurt = `<g transform="rotate(-28 118 70)">${rect(98, 62, 44, 16, "#E8C9A0", 5)}${line("M108 64 v12 M118 64 v12 M128 64 v12", "rgba(150,110,80,.6)", 2)}</g>` +
    `<g transform="rotate(12 40 140)">${rect(26, 134, 32, 13, "#E8C9A0", 4)}</g>${ell(92, 146, 5, 4, "#B3364A")}${ell(108, 132, 9, 6, "rgba(120,60,130,.35)")}`;
  const bodyHurt = `${ell(58, 232, 15, 11, "rgba(110,60,130,.5)")}${ell(104, 262, 13, 10, "rgba(110,60,130,.45)")}${ell(70, 276, 9, 7, "rgba(160,90,60,.35)")}<g transform="rotate(20 100 222)">${rect(88, 216, 28, 12, "#E8C9A0", 4)}</g>`;
  const TB = Object.assign({}, TL, { shirt: S.b, top: "briefs", pants: S.b, boot: S.b, belt: false, faceUnder: blackEyes, faceOver: faceHurt, bodyX: bodyHurt });
  const MC = ["wild", "curly", "long", "short", "side", "half"].map((h, i) => [`mc${i}`, LOOK[`mc${i}`] = { shirt: ["#5B7BC0", "#C9803E", "#6E9E55", "#7C5EA6", "#3FA37A", "#2F8A9E"][i], top: "tee", acc2: ["#46649F", "#A9682E", "#5B8546", "#634A88", "#2F8A63", "#22707F"][i], hair: h, hairC: ["#6A4424", "#1E1A17", "#A9743C", "#2A1D15", "#3A2716", "#2A1D15"][i], skin: [S.a, S.c, S.a, S.b, S.c, S.a][i], pants: "#2B2B33", browC: ["#4A2A18", "#1E1A17", "#7A5226", "#2A1D15", "#2A1D15", "#2A1D15"][i], belt: false }]);
  /* the trg bystanders (young, each their own colours), in the order they arrive: [id, look, final x, from x, mood] */
  const BY = [
    ["by0", { shirt: "#3F7F78", top: "tee", acc2: "#2F6560", hair: "fade", hairC: "#1E1A17", skin: S.c, pants: "#2B2B33", browC: "#1E1A17", belt: false }, -190, -760, "grin"],
    ["by1", { shirt: "#C8503E", top: "hoodie", acc2: "#A63E2F", hair: "lady", hairC: "#3A2216", skin: S.a, pants: "#2E3A5C", browC: "#3A2216", lashes: 1, lipC: "#B8434F", browW: 4.5, belt: false }, -330, -820, "shock"],
    ["by2", { shirt: "#F2C230", top: "puffer", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#3B4870", browC: "#2A1D15", belt: false }, 200, 780, "grin"],
    ["by3", { shirt: "#7C5EA6", top: "tee", acc2: "#634A88", hair: "shoulder", hairC: "#6A4424", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", lashes: 1, lipC: "#A8434F", browW: 4.5, belt: false }, 330, 820, "shock"],
  ];

  /* ---------- props ---------- */
  const bagSvg = (id) => `<g id="${id}">${rect(-62, -74, 124, 148, "#2F5E4E", 26)}${rect(-62, -74, 124, 52, "#264D40", 22)}${rect(-40, 10, 80, 46, "#264D40", 12)}${line("M-50 -20 H50", "rgba(0,0,0,.2)", 4)}${line("M-30 -74 Q0 -110 30 -74", "#1E3D33", 10)}</g>`;
  const phoneSvg = (id) => `<g id="${id}">${circ(0, 0, 34, "#CFE2FF", `id="${id}G" opacity="0"`)}${rect(-20, -36, 40, 72, "#141414", 8)}<g id="${id}S" opacity="0">${rect(-16, -31, 32, 62, "#DCEBF5", 5)}${rect(-14, -24, 28, 12, "#FBF8F0", 3)}${rect(-14, -24, 7, 12, "#2F8A4E", 3)}</g></g>`;
  const camPhone = (id) => `<g id="${id}">${rect(-22, -38, 44, 76, "#1B1B1F", 9)}${circ(-9, -26, 5, "#3A3A44")}${circ(-9, -26, 2.5, "#7FA9C4")}<g id="${id}R" opacity="0">${circ(9, -26, 6, "#E5322D")}</g><g id="${id}F" opacity="0">${circ(-9, -26, 30, "#FFFFFF", 'opacity=".9"')}${circ(-9, -26, 58, "#FFF6D8", 'opacity=".45"')}</g></g>`;
  /* the curled-up legs seen from the front: two shins up in front of the body, the knees at chest height (origin = the hip on the floor) */
  const kneesSvg = (id, col, foot) => `<g id="${id}" opacity="0">${rect(-46, -118, 40, 122, col, 19)}${rect(6, -118, 40, 122, col, 19)}${ell(-26, -104, 13, 8, "rgba(255,255,255,.12)")}${ell(26, -104, 13, 8, "rgba(255,255,255,.12)")}${ell(-28, 4, 26, 12, foot)}${ell(28, 4, 26, 12, foot)}</g>`;
  /* the light bulb (an idea): a glow, the glass, the screw base, rays */
  const bulbSvg = `<g id="ideaB" opacity="0">${circ(0, 0, 74, "#FFF3B0", 'opacity=".45"')}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4 - Math.PI / 2; return line(`M${f1(52 * Math.cos(a))} ${f1(52 * Math.sin(a))} L${f1(74 * Math.cos(a))} ${f1(74 * Math.sin(a))}`, "#F2C230", 7); }).join("")}` +
    `${circ(0, -4, 34, "#FFE36A")}${circ(-10, -16, 9, "#FFF8D6")}${line("M-9 6 Q0 -10 9 6", "#C9902A", 4)}${rect(-15, 26, 30, 10, "#B8BEC4", 3)}${rect(-13, 36, 26, 8, "#8E979D", 3)}${rect(-8, 44, 16, 6, "#6F777D", 3)}</g>`;
  /* a leafy bush: dark base clumps, mid clumps, top highlights (deterministic) */
  const bush = (cx, by, w, h, cols, seed = 1) => { const n = Math.max(5, Math.round(w / 34)); let s = "";
    for (let pass = 0; pass < 3; pass++) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = cx - w / 2 + u * w + (hsh(i, seed + pass) - 0.5) * 20, arc = Math.sin(Math.PI * u), r = (0.2 + 0.16 * hsh(i + 3, seed)) * h * (pass === 2 ? 0.55 : 1),
      y = by - arc * h * (pass === 0 ? 0.42 : pass === 1 ? 0.62 : 0.74) - r * 0.2; s += circ(x, y, r, cols[pass]); }
    for (let i = 0; i < n * 2; i++) { const x = cx - w / 2 + hsh(i, seed + 9) * w, y = by - h * (0.2 + 0.6 * hsh(i, seed + 7)) * Math.sin(Math.PI * (x - cx + w / 2) / w); s += ell(x, y, 7, 4, cols[3], `transform="rotate(${Math.round(hsh(i, seed) * 180)} ${f1(x)} ${f1(y)})"`); }
    return s; };
  const NB = ["#14302A", "#1D4334", "#285A43", "#3E7A5A"], DB = ["#3F7A3C", "#4F8F4A", "#62A458", "#86C06C"];

  /* ================= SET 1: the basement ================= */
  const HC = { x: X.CHAIR.x, y: 640, sit: 70 }, TH = { x: X.STAND.x, y: 640 }, JAR = { x: X.TOOLS.x + 86, y: X.TOOLS.top }, CLK = { x: -30, y: 60, r: 78 };
  const SITF = 132;   // sitting on the floor: the upper body drops this far
  const n0 = X.WIN, night = `<g id="winNight" opacity="0">${rect(n0.x0, n0.y0, n0.x1 - n0.x0, n0.y1 - n0.y0, "#1B2140")}${circ(n0.x0 + 260, n0.y0 + 40, 18, "#EFE9CF")}${circ(n0.x0 + 268, n0.y0 + 34, 16, "#1B2140")}${[[60, 30], [110, 62], [150, 22]].map(([a, b]) => circ(n0.x0 + a, n0.y0 + b, 3, "#E9E6D8")).join("")}${path(`M${n0.x0} ${n0.y1 - 34} Q${n0.x0 + 80} ${n0.y1 - 56} ${n0.x0 + 170} ${n0.y1 - 44} Q${n0.x0 + 260} ${n0.y1 - 60} ${n0.x1} ${n0.y1 - 40} V${n0.y1} H${n0.x0}Z`, "#1F3A2A")}</g>`;
  const kid = (() => { let s = P2.svg("kid", LOOK.tarikKid);
    return s.replace('class="mS"', 'class="mS" style="display:none"').replace('<g class="browN"', '<g class="browN" style="display:none"').replace('<g class="browU" opacity="0"', '<g class="browU" transform="translate(0 -5)"')
      .replace('<g class="eyesO">', '<g class="eyesO" transform="translate(-19.2 -25.4) scale(1.24)">').replace('<g class="mT" opacity="0">', '<g class="mT" transform="translate(-36 -82) scale(1.45 1.57)">'); })();
  const fxG = `${[0, 1, 2, 3, 4, 5].map((i) => `<g id="qs${i}" opacity="0">${line("M0 0 H19", "#D9822B", 5)}${line("M3 0 H15", "#FFF3C4", 1.8)}</g>`).join("")}${[0, 1, 2].map((i) => `<g id="qm${i}" opacity="0">${circ(0, 0, 15, "#77777C")}${circ(9, -8, 10, "#8E8E92")}</g>`).join("")}`;
  const shins = (x, col, y = 552, foot = "#1c1c1c") => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y + 86, 21, 10, foot); }).join("");
  /* v5 the strip: Mama at the bottom of the stairs (crying), the bad guys' arms that come into the close shots, the bag for the coins */
  const MS = { x: 560, y: 610 };
  const stripWho = P2.el("mamaS", Object.assign({}, LOOK.mama), MS.x, MS.y) + svgAt(-400, -200, 1600, 1100, `${zArm("msA", LOOK.mama.shirt, LOOK.mama.skin, 28)}${zArm("msB", LOOK.mama.shirt, LOOK.mama.skin, 28)}` +
    `${[0, 1, 2, 3].map((i) => `<g id="ms${i}" opacity="0">${path("M0 -9 Q6 0 0 6 Q-6 0 0 -9Z", "#7FC4EA")}</g>`).join("")}${line("M0 0 L0 1", "#9FD4F0", 4, 'id="msL"')}${line("M0 0 L0 1", "#9FD4F0", 4, 'id="msR"')}`);
  const yHand = (id, skin) => `<g id="${id}" opacity="0">${circ(0, 0, 40, skin)}${ell(-16, -30, 14, 11, "rgba(0,0,0,.12)")}${ell(12, -32, 14, 11, "rgba(0,0,0,.12)")}${rect(-46, 30, 92, 40, "#0B0B0C", 12)}</g>`;
  const yankSvg = svgAt(-2000, -1600, 4200, 3000, `<path id="yArm2" d="M0 0" stroke="#2C2C33" stroke-width="80" stroke-linecap="round" fill="none" opacity="0"/>${yHand("yHand2", "#B98058")}<g id="sBag" opacity="0">${bagSvg("sBagI")}</g>` +
    `<path id="yArm" d="M0 0" stroke="#1D1D21" stroke-width="84" stroke-linecap="round" fill="none" opacity="0"/>${yHand("yHand", "#D9A27C")}`);
  const basement = ["basement", {
    shop: ["chair", "tools"], shopOn: () => true, tableOn: () => false, jarCap: 72,
    toolsFront: c.coins.map((_, i) => `<g id="fc${i}" opacity="0">${PROPS.coin(i)}</g>`).join(""),
    wallExtra: `<g id="wck">${W.clockG("wck", CLK.x, CLK.y, CLK.r, "#2F5E73")}</g>`, window: night,
    photo: `<g transform="translate(${X.PHOTO.x - 150} ${X.PHOTO.y - 150}) scale(1.85)">${kid}</g>`,
    sofa: "broken", roomWho: stripWho,
    chairWho: MC.map(([i]) => P2.el(i, LOOK[i], HC.x, HC.y)).join(""),
    chairShins: `<g id="shK">${shins(HC.x, "#2B2B33")}</g>`,
    sheet: W.SETX.sheetSvg(HC.x, 458).replace(/flw/g, "flwB"),
    standWho: P2.el("tarH", TL, TH.x, TH.y) + svgAt(-700, -400, 1800, 1300, `<g id="knTw">${kneesSvg("knT", LOOK.tarik.pants, "#1c1c1c")}</g>${zArm("thA", LOOK.tarik.shirt, S.b, 30)}<g id="clipH">${PROPS.clippers()}</g>${zArm("thB", LOOK.tarik.shirt, S.b, 30)}${fxG}<g id="bulbW">${bulbSvg}</g>`) + yankSvg,
  }];

  /* ================= SET 2: the house at NIGHT (its own palette; the camera tilts down from the moon to the basement window) ================= */
  const BW = W.SETX.exterior.BWIN;   // x −130 … 170, y 560 … 650
  W.SET.night4 = (o) => {
    let sky = `<defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090C26"/><stop offset=".6" stop-color="#1A1F4E"/><stop offset="1" stop-color="#34346A"/></linearGradient>` +
      `<radialGradient id="nmoon"><stop offset="0" stop-color="#F7F0D0" stop-opacity=".55"/><stop offset="1" stop-color="#F7F0D0" stop-opacity="0"/></radialGradient></defs>` + rect(-5000, -4000, 10000, 5200, "url(#nsky)");
    for (let i = 0; i < 90; i++) { const x = -2400 + hsh(i, 2) * 4800, y = -3400 + hsh(i, 5) * 2600, r = 3 + 5 * hsh(i, 8); sky += circ(x, y, r, "#EDEAD8", `id="nst${i}" opacity="${f1(0.5 + 0.5 * hsh(i, 11))}"`); }
    sky += circ(420, -1900, 330, "url(#nmoon)") + circ(420, -1900, 120, "#F4EBC8") + circ(380, -1930, 22, "#E2D7AE") + circ(455, -1860, 16, "#E2D7AE") + circ(440, -1950, 10, "#E2D7AE");
    sky += [[-900, -1500, 1.2], [1300, -1300, 1], [-300, -2300, 0.9]].map(([x, y, k]) => ell(x, y, 220 * k, 50 * k, "#262B5C", 'opacity=".9"') + ell(x + 120 * k, y - 30 * k, 150 * k, 50 * k, "#262B5C", 'opacity=".9"')).join("");
    /* the far town: dark roofs, a few lit windows */
    let far = "";
    [[-1900, 520, 700], [-1350, 420, 560], [1250, 460, 620], [1800, 520, 760], [-2400, 500, 640], [2350, 480, 600]].forEach(([x, w, h], i) => {
      far += rect(x - w / 2, 700 - h, w, h + 400, "#232647") + path(`M${x - w / 2 - 30} ${700 - h} L${x} ${700 - h - 200} L${x + w / 2 + 30} ${700 - h}Z`, "#1B1D38");
      for (let k = 0; k < 4; k++) { const wx = x - w / 2 + 60 + (k % 2) * (w - 180), wy = 700 - h + 90 + Math.floor(k / 2) * 220; far += rect(wx, wy, 70, 100, hsh(i, k) > 0.55 ? "#F2C46A" : "#1A1C34", 6); } });
    far += [-2700, -1000, 900, 2700].map((x, i) => rect(x - 18, 300, 36, 420, "#151730") + circ(x, 250, 170 + 30 * (i % 2), "#152A2A") + circ(x - 90, 320, 110, "#152A2A") + circ(x + 100, 330, 120, "#152A2A")).join("");
    /* the house: moonlit facade, the roof, mama's lit window upstairs, the TV window, the porch lamp, the hedge, the basement window */
    let h = `<defs><linearGradient id="nfac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A5F8C"/><stop offset="1" stop-color="#43476E"/></linearGradient>` +
      `<radialGradient id="nlamp"><stop offset="0" stop-color="#FFD98A" stop-opacity=".55"/><stop offset=".5" stop-color="#FFD98A" stop-opacity=".16"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="nwin"><stop offset="0" stop-color="#FFD27A" stop-opacity=".35"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient></defs>`;
    h += rect(-2600, 690, 5200, 1400, "#22413A");
    h += rect(-600, -760, 1200, 1460, "url(#nfac)") + path("M-680 -740 L0 -1110 L680 -740Z", "#2C2944") + path("M-680 -740 L680 -740 L660 -712 L-660 -712Z", "#211F36") + rect(-520, -1010, 90, 200, "#33304D") + rect(-530, -1022, 110, 22, "#26243C");
    h += rect(560, -712, 22, 1300, "#3A3E62") + rect(552, 560, 38, 30, "#3A3E62", 6);   // the drainpipe
    /* mama's window upstairs: lit, the curtains half drawn, a light spill on the facade */
    h += ell(-170, -300, 330, 260, "url(#nwin)") + rect(-342, -642, 344, 364, "#7A7FA6", 10) + rect(-320, -620, 300, 320, "#FFD27A") + rect(-320, -620, 300, 320, "#FFE7A8", 0, 'opacity=".4"');
    h += path("M-320 -620 H-210 Q-226 -460 -206 -300 H-320Z", "#F3DDB0") + path("M-20 -620 H-130 Q-114 -460 -134 -300 H-20Z", "#F3DDB0") + rect(-350, -278, 360, 40, "#3A2E2A", 8);
    h += [-300, -250, -200, -140, -90, -40].map((dx, i) => circ(dx, -286, 18, i % 2 ? "#9E3A3A" : "#B05A36")).join("");
    h += rect(220, -620, 240, 300, "#7A7FA6", 10) + rect(240, -600, 200, 260, "#232A52") + rect(334, -600, 12, 260, "#7A7FA6") + path("M262 -590 L300 -590 L262 -520Z", "rgba(255,255,255,.12)");
    /* the ground floor: the TV window (a cold flicker behind the curtains) and the door with the porch lamp */
    h += rect(-470, 140, 300, 280, "#7A7FA6", 10) + rect(-450, 160, 260, 240, "#2E3C6E") + `<rect id="nTV" x="-450" y="160" width="260" height="240" fill="#8FB8FF" opacity=".3"/>` + rect(-326, 160, 12, 240, "#7A7FA6");
    h += path("M-450 160 H-380 Q-396 280 -376 400 H-450Z", "#C9C2D9", 'opacity=".9"') + path("M-190 160 H-260 Q-244 280 -264 400 H-190Z", "#C9C2D9", 'opacity=".9"') + rect(-490, 420, 340, 22, "#6C7196", 5);
    h += rect(200, 120, 220, 430, "#2C2230", 8) + rect(220, 140, 180, 400, "#3E2E30", 6) + circ(380, 350, 10, "#C9A64A") + rect(170, 540, 280, 24, "#4A4D6E", 4) + rect(150, 560, 320, 24, "#3E4160", 4);
    h += ell(170, 200, 260, 260, "url(#nlamp)") + rect(152, 150, 36, 56, "#26242F", 6) + rect(158, 160, 24, 36, "#FFE6A8", 4) + path("M148 150 L192 150 L182 136 L158 136Z", "#26242F");
    h += `<g id="nMoth">${ell(0, 0, 6, 3, "#D9CFB8")}${ell(-4, -2, 5, 3, "#BFB49A")}${ell(4, -2, 5, 3, "#BFB49A")}</g>`;
    /* the plinth + the basement window (the pane swings up) */
    h += rect(-600, 540, 1200, 160, "#3B3E5E") + rect(-600, 540, 1200, 12, "rgba(0,0,0,.2)");
    h += rect(BW.x0 - 16, BW.y0 - 16, BW.x1 - BW.x0 + 32, BW.y1 - BW.y0 + 32, "#6E7196", 6) + rect(BW.x0, BW.y0, BW.x1 - BW.x0, BW.y1 - BW.y0, "#10121F");
    h += `<g id="nwPane">${rect(BW.x0, BW.y0, BW.x1 - BW.x0, BW.y1 - BW.y0, "#34416A")}${path(`M${BW.x0 + 20} ${BW.y0} L${BW.x0 + 70} ${BW.y0} L${BW.x0 + 20} ${BW.y1}Z`, "rgba(255,255,255,.18)")}${rect(BW.x0 + (BW.x1 - BW.x0) / 2 - 4, BW.y0, 8, BW.y1 - BW.y0, "#8A8DAE")}</g>`;
    /* the hedge along the wall (not over the window), flowers in front of it */
    h += bush(-400, 720, 420, 230, NB, 3) + bush(-200, 720, 120, 150, NB, 4) + bush(300, 720, 260, 200, NB, 5) + bush(500, 720, 220, 240, NB, 6);
    h += Array.from({ length: 16 }, (_, i) => { const x = -560 + i * 70 + (i > 6 ? 330 : 0); return x > 640 ? "" : circ(x, 712 + (i % 3) * 6, 9, i % 2 ? "#A86A8E" : "#BFA35E") + circ(x, 712 + (i % 3) * 6, 3, "#F2E6B0"); }).join("");
    h += Array.from({ length: 40 }, (_, i) => { const x = -900 + i * 46, y = 740 + (i % 4) * 34; return line(`M${x} ${y} l-6 -18 M${x + 6} ${y} l2 -22 M${x + 12} ${y} l8 -16`, "#2E5A48", 4); }).join("");
    /* the bin beside the house corner */
    h += `<g transform="translate(370 772)">${ell(0, 4, 70, 12, "rgba(0,0,0,.3)")}${path("M-56 -150 L56 -150 L46 0 L-46 0Z", "#3C4A5E")}${rect(-64, -166, 128, 22, "#2E3A4C", 8)}${rect(-18, -176, 36, 12, "#2E3A4C", 4)}${line("M-28 -128 L-24 -18 M0 -128 V-18 M28 -128 L24 -18", "rgba(0,0,0,.2)", 5)}</g>`;
    /* the street lamp (in front, right), the fence (left), the foreground bushes */
    const lamp = `<defs><radialGradient id="nlamp2"><stop offset="0" stop-color="#FFE2A0" stop-opacity=".7"/><stop offset=".4" stop-color="#FFE2A0" stop-opacity=".18"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></radialGradient></defs>` +
      path("M290 -170 L80 840 L520 840 L330 -170Z", "#FFE2A0", 'opacity=".09"') + ell(300, 840, 260, 40, "#FFE2A0", 'opacity=".14"') + rect(290, -180, 20, 1040, "#24283E") + rect(276, 820, 48, 30, "#24283E", 6) +
      path("M300 -180 Q300 -236 250 -236 L230 -236", "none", 'stroke="#24283E" stroke-width="14"') + circ(250, -200, 120, "url(#nlamp2)") + path("M206 -240 L254 -240 L246 -214 L214 -214Z", "#24283E") + rect(218, -216, 24, 14, "#FFF1C4", 4);
    let fence = ""; for (let x = -1200; x < -470; x += 52) fence += rect(x, 560, 30, 250, "#3A3F5E", 6) + path(`M${x} 560 L${x + 15} 536 L${x + 30} 560Z`, "#3A3F5E"); fence += rect(-1200, 610, 740, 18, "#32364F", 4) + rect(-1200, 740, 740, 18, "#32364F", 4);
    const fb = `<g id="nfbL">${bush(-290, 1010, 330, 230, NB, 21)}</g><g id="nfbR">${bush(250, 1010, 300, 190, NB, 22)}</g>` +
      [0, 1, 2, 3, 4, 5].map((i) => `<g id="nfly${i}">${circ(0, 0, 9, "#F6F2A0", 'opacity=".35"')}${circ(0, 0, 3.5, "#FBF7C8")}</g>`).join("");
    return [
      { Z: 2400, html: svgAt(-5000, -4000, 10000, 5200, sky) },
      { Z: 1700, html: svgAt(-3200, -1200, 6400, 2400, far) },
      { Z: 1300, html: svgAt(-2600, -1200, 5200, 2400, h) + (o.who || "") },
      { Z: 1220, html: svgAt(-1300, -500, 2000, 1500, fence + lamp) },
      { Z: 1080, html: svgAt(-700, 600, 1400, 600, fb) },
    ];
  };
  const NT = { feet: 760 };
  const clipBox = (id, inner, box) => `<div id="${id}" style="position:absolute;left:${box[0]}px;top:${box[1]}px;width:${box[2]}px;height:${box[3]}px;overflow:hidden"><div id="${id}I" style="position:absolute;left:${-box[0]}px;top:${-box[1]}px">${inner}</div></div>`;
  const tRot = `<div id="tRot" style="position:absolute;left:0;top:0;width:0;height:0">${P2.el("tarX", TL, 20, 1000)}${svgAt(-800, 0, 1600, 1400, `${zArm("txA", LOOK.tarik.shirt, S.b, 30)}${zArm("txB", LOOK.tarik.shirt, S.b, 30)}`)}</div>`;
  const nightExt = ["night4", {
    who: svgAt(-800, 400, 1600, 600, `<g id="bagX" opacity="0">${bagSvg("bagXi")}</g>${[0, 1, 2, 3, 4].map((i) => `<g id="ndp${i}" opacity="0">${circ(0, 0, 30, "#8D93B4")}${circ(18, -10, 20, "#A3A8C6")}</g>`).join("")}`) +
      clipBox("tcw", tRot, [-3000, -3000, 6000, 3000 + BW.y1]) +
      svgAt(-800, 400, 1600, 600, [0, 1, 2].map((i) => `<g id="nsr${i}" opacity="0">${path("M0 -14 L4 -4 L14 -4 L6 2 L9 12 L0 6 L-9 12 L-6 2 L-14 -4 L-4 -4Z", "#FFE36A")}</g>`).join("")),
  }];

  /* ================= SET 3: the house by DAY (ext4 + a dressed front garden) ================= */
  W.SET.ext4 = (o) => W.SET.exterior(o).filter((l) => ![1150, 1180, 1100].includes(l.Z));
  const DR = { x0: 220, x1: 400, y0: 140, y1: 540 };
  const MAMA = { x: 312, y: 556 }, MAMA2 = { x: 112, y: 574 };
  const B1D = { x: 480, y: 770, s: 0.74 }, B2D = { x: 660, y: 735, s: 0.7 };
  const THR = { x: 310, y: 548, s: 0.48 };   // the threshold: where a walker goes into the dark
  const chairL = (() => { const q = W.SETX.squareChair(0); return `<g transform="translate(170 -100) rotate(180) scale(0.82) translate(0 -470)">${q.back + q.front}</g>`; })();
  const tvStack = `<g>${rect(60, 392, 220, 52, "#2B2E36", 10)}${circ(250, 418, 6, "#4C9BE8")}${rect(40, 236, 260, 160, "#1F2125", 12)}${rect(52, 248, 236, 120, "#3E9E52", 4)}${rect(52, 248, 236, 26, "#2F7FA8", 2)}${line("M170 274 V368", "rgba(255,255,255,.6)", 3)}` +
    `<g transform="translate(170 236) rotate(-90) translate(-56 -96)">${rect(0, 0, 18, 190, "#D9D3C5", 6)}${rect(4, 10, 10, 170, "#BFE0EA", 3)}</g>${circ(56, 420, 30, "#B98058")}${circ(284, 420, 30, "#B98058")}</g>`;
  const jarL = `<g transform="translate(262 560) scale(0.78)">${PROPS.jar("jarB", 40)}<g transform="translate(-6 -170) rotate(18)">${PROPS.clippers()}</g></g>${circ(262, 560, 30, "#D9A27C")}`;
  const carry1 = `<g id="cp1">${chairL}${jarL}</g>`, carry2 = `<g id="cp2">${tvStack}</g>`;
  const bgBox = (id, look, carry) => BG.el(id, look, 0, 0) + `<svg id="${id}P" style="position:absolute;left:-170px;top:-810px;overflow:visible;transform-origin:170px 810px" width="340" height="820" viewBox="0 0 340 820">${carry}</svg>`;
  const turnW = (id, inner, X0, Y0) => `<div id="${id}" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${X0}px ${Y0}px">${inner}</div>`;
  /* the garden: beds of flowers + bushes along the wall, the doormat, the wall lantern, a window right of the door (a curtain in the
     breeze, a flower pot, a sparrow on the sill that flies off when they go in), the neighbour's fence on the right */
  const garden = svgAt(-800, -200, 1800, 1100,
    rect(600, 520, 400, 30, "#D9CDB4", 4) + Array.from({ length: 8 }, (_, i) => rect(606 + i * 50, 450, 24, 130, "#E8DFCB", 5) + path(`M${606 + i * 50} 450 L${618 + i * 50} 432 L${630 + i * 50} 450Z`, "#E8DFCB")).join("") + rect(600, 480, 400, 14, "#D9CDB4", 4) +
    rect(480, 160, 180, 240, "#FBF6EC", 10) + rect(496, 176, 148, 208, "#8DB8D2") + `<g id="curD">${path("M496 176 H560 Q548 280 566 384 H496Z", "#FBF8F0", 'opacity=".95"')}</g>` + path("M644 176 H612 Q620 280 606 384 H644Z", "#FBF8F0", 'opacity=".95"') + rect(468, 400, 204, 18, "#E2D7C0", 5) +
    rect(520, 372, 40, 30, "#B8583C", 4) + circ(532, 362, 12, "#D8463C") + circ(548, 358, 12, "#E8743E") + circ(540, 348, 10, "#F2C230") +
    ell(178, 178, 46, 46, "#FFF3C4", 'opacity=".35"') + rect(164, 160, 28, 40, "#3B3F45", 5) + rect(169, 167, 18, 26, "#FFE9A8", 3) + path("M160 160 L196 160 L188 148 L168 148Z", "#3B3F45") +
    rect(232, 548, 156, 16, "#8A5A3B", 4) + line("M246 556 H374", "#A9744E", 4) +
    bush(-30, 700, 240, 150, DB, 31) + bush(520, 700, 200, 150, DB, 33) + bush(700, 700, 180, 170, DB, 34) +
    Array.from({ length: 18 }, (_, i) => { const x = -60 + i * 44 + (i > 7 ? 150 : 0); return circ(x, 694 + (i % 3) * 8, 11, ["#D8463C", "#F2C230", "#E77FA8", "#FBF8F0"][i % 4]) + circ(x, 694 + (i % 3) * 8, 4, "#F7E08A"); }).join("") +
    `<g id="bird">${ell(0, 0, 16, 11, "#7A5A3E")}${circ(12, -8, 8, "#7A5A3E")}${circ(14, -10, 2, "#141414")}${path("M19 -8 L27 -6 L19 -4Z", "#E8A43E")}${path("M-14 -2 L-28 -8 L-22 4Z", "#5E4430")}<g id="birdW">${path("M-6 -4 Q2 -18 10 -4Z", "#5E4430")}</g>${line("M-2 10 v8 M4 10 v8", "#5E4430", 2.5)}</g>`);
  const ext = ["ext4", {
    bwin: `<div style="position:absolute;left:0;top:0">` + svgAt(-3000, 780, 6000, 3000, rect(-3000, 790, 6000, 3000, "#7DB96A")) +
      svgAt(-400, 0, 1000, 800, `<g id="dIn" opacity="0">${rect(DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0, "#2A2119")}${rect(DR.x0, DR.y0, 30, DR.y1 - DR.y0, "#1E1812")}${rect(DR.x0 + 40, DR.y0 + 30, 100, 160, "#3A2E24", 6)}</g>`) + garden +
      clipBox("cw2", bgBox("b2c", "bad2", carry2), [DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0 + 30]) + clipBox("cw1", bgBox("b1c", "bad1", carry1), [DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0 + 30]) +
      clipBox("kw2", turnW("b2kW", BG.el("b2k", "bad2", B2D.x, B2D.y, true), B2D.x, B2D.y), [-3000, -3000, 6000, 6000]) + clipBox("kw1", turnW("b1kW", BG.el("b1k", "bad1", B1D.x, B1D.y, true), B1D.x, B1D.y), [-3000, -3000, 6000, 6000]) +
      svgAt(-400, 0, 1000, 800, `<g id="dLeaf">${rect(DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0, "#A06A45", 6)}${rect(DR.x0 + 24, DR.y0 + 30, DR.x1 - DR.x0 - 48, 150, "rgba(0,0,0,.08)", 6)}${rect(DR.x0 + 24, DR.y0 + 220, DR.x1 - DR.x0 - 48, 150, "rgba(0,0,0,.08)", 6)}${circ(DR.x1 - 22, 350, 10, W.GOLD)}</g>`) +
      P2.el("mamaD", Object.assign({}, LOOK.mama), MAMA.x, MAMA.y) +
      svgAt(-400, 0, 1000, 800, `<g id="tears">${[0, 1, 2, 3].map((i) => `<g id="tr${i}" opacity="0">${path("M0 -9 Q6 0 0 6 Q-6 0 0 -9Z", "#7FC4EA")}</g>`).join("")}${line("M0 0 L0 1", "#9FD4F0", 4, 'id="trL"')}${line("M0 0 L0 1", "#9FD4F0", 4, 'id="trR"')}</g>${zArm("maA", LOOK.mama.shirt, LOOK.mama.skin, 28)}${zArm("maB", LOOK.mama.shirt, LOOK.mama.skin, 28)}`) +
      turnW("b2oW", BG.el("b2o", "bad2", B2D.x, B2D.y), B2D.x, B2D.y) + turnW("b1oW", BG.el("b1o", "bad1", B1D.x, B1D.y), B1D.x, B1D.y) +
      `</div>`,
  }];

  /* ================= SET 4: the bush behind the garages (night) ================= */
  W.SET.bush4 = (o) => { const g = W.SET.garage(o);
    return [g[0], g[1], g[2], { Z: 1100, html: svgAt(-2400, 200, 4800, 800, bush(-1100, 640, 520, 260, NB, 41) + bush(900, 640, 600, 240, NB, 42) + bush(1500, 640, 400, 300, NB, 43) + bush(-1700, 640, 420, 220, NB, 44)) }, g[3], g[4], g[5]]; };
  const GX = -120, GY = 770, GS = 1.3;   // Tarik crouched behind the bush
  const LX = -40, LY = 500;               // Tarik lifted (feet)
  const B1L = { x: 200, y: 790, s: 0.9 }, B2L = { x: 450, y: 800, s: 0.86 };
  const bushSet = ["bush4", {
    back: BG.el("b1n", "bad1", 0, 640) + BG.el("b2n", "bad2", 0, 640),
    who: BG.el("b2g", "bad2", B2L.x, B2L.y) + BG.el("b1g", "bad1", B1L.x, B1L.y) +
      svgAt(-1200, -200, 2400, 1300, `<g id="bigBush">${bush(-130, 790, 1100, 470, NB, 51)}${bush(-640, 800, 420, 330, NB, 52)}${bush(380, 800, 460, 360, NB, 53)}</g>` +
        `<ellipse id="phGlow" cx="0" cy="0" rx="190" ry="46" fill="#CFE2FF" opacity="0"/>${Array.from({ length: 34 }, (_, i) => { const x = -900 + i * 52, y = 812 + (i % 3) * 10; return line(`M${x} ${y} l-6 -22 M${x + 7} ${y} l2 -26 M${x + 14} ${y} l9 -18`, "#2E5A48", 5); }).join("")}`) +
      P2.el("tarG", TL, 0, 0) +
      svgAt(-900, -400, 1800, 1500, `<g id="knGw">${kneesSvg("knG", LOOK.tarik.pants, "#1c1c1c")}</g>${zArm("tgA", LOOK.tarik.shirt, S.b, 34)}<g id="bagG">${bagSvg("bagGi")}</g><g id="phG">${phoneSvg("phGi")}</g>${zArm("tgB", LOOK.tarik.shirt, S.b, 34)}` +
        `<g id="gFist" opacity="0">${path("M-40 -10 Q-20 -34 20 -26 Q46 -10 40 20 Q20 40 -20 34 Q-46 20 -40 -10Z", "#D9A27C")}${line("M-22 -18 v30 M-2 -22 v34 M18 -18 v30", "rgba(120,70,40,.45)", 4)}${line("M-60 -40 Q-30 -60 0 -50 M30 -44 Q50 -60 70 -40", "rgba(0,0,0,.35)", 6)}</g>`),
    front: svgAt(-900, 300, 1800, 900, Array.from({ length: 40 }, (_, i) => { const x = -900 + i * 46, y = 1010 + (i % 4) * 14; return line(`M${x} ${y} l-8 -30 M${x + 8} ${y} l3 -36 M${x + 16} ${y} l11 -26`, "#1D4334", 6); }).join("")) +
      BG.el("b1f", "bad1", 0, 0, true) + BG.el("b2f", "bad2", 0, 0, true),
  }];

  /* ================= SET 5: the trg in the morning ================= */
  const QP = { x: 150, y: 700 };   // the pivot of the lying figure (his feet / hips on the paving)
  const trgWho = BY.map(([id, L, x]) => P2.el(id, L, x, 640)).join("") + svgAt(-900, -200, 1800, 1100, BY.map(([id, L]) => zArm(id + "A", L.shirt, L.skin, 28) + camPhone(id + "P")).join(""));
  /* v6 the TOP-DOWN paving (straight above, square stone tiles, a few things lying around, his shadow): a plane at his own depth that
     covers the trg while the camera is above him; it dissolves into the trg as the camera comes down to eye level */
  const tdTiles = (() => { const T = 130, tones = ["#D9CDB7", "#D2C5AE", "#DDD2BD", "#CFC2AA"];
    const pat = `<pattern id="tdPat" width="${2 * T}" height="${2 * T}" patternUnits="userSpaceOnUse" x="${QP.x - 40}" y="${QP.y - 25}">` + [0, 1, 2, 3].map((i) => rect((i % 2) * T, Math.floor(i / 2) * T, T, T, tones[i])).join("") +
      [0, 1].map((i) => rect(i * T - 3, 0, 6, 2 * T, "rgba(90,70,50,.22)") + rect(0, i * T - 3, 2 * T, 6, "rgba(90,70,50,.22)")).join("") +
      ell(40, 70, 9, 6, "rgba(0,0,0,.05)") + ell(200, 190, 14, 8, "rgba(0,0,0,.05)") + `</pattern>`;
    const bx = QP.x - 216, by = QP.y;
    const stuff = line(`M${bx - 420} ${by - 210} l40 18 l-14 30 l52 22`, "rgba(80,62,44,.35)", 4) +   /* a crack */
      ell(bx + 330, by - 160, 13, 11, "#B9AFA0") + ell(bx + 330, by - 160, 8, 6, "#A49A8B") +   /* old chewing gum */
      `<g transform="translate(${bx - 300} ${by + 150}) rotate(-25)">${rect(-26, -5, 52, 10, "#F1ECE2", 4)}${rect(14, -5, 14, 10, "#D99A4E", 3)}</g>` +   /* a cigarette end */
      `<g transform="translate(${bx + 170} ${by + 175}) rotate(30)">${path("M0 -26 Q22 -6 0 26 Q-22 -6 0 -26Z", "#C9833B")}${line("M0 -22 V22", "#8E5A26", 3)}</g>` +
      `<g transform="translate(${bx - 120} ${by - 190}) rotate(-60)">${path("M0 -20 Q17 -4 0 20 Q-17 -4 0 -20Z", "#B56B2E")}${line("M0 -17 V17", "#7E4A1E", 3)}</g>` +
      `<g transform="translate(${bx + 420} ${by - 60})">${rect(-70, -45, 140, 90, "#6E6A63", 8)}${[0, 1, 2, 3, 4, 5].map((i) => rect(-58 + i * 20, -34, 9, 68, "#3E3B37", 3)).join("")}</g>` +   /* a drain */
      circ(bx - 330, by - 60, 9, "#8C8C8C") + circ(bx - 330, by - 60, 5, "#B7B7B7");   /* a bottle cap */
    const shadow = `<radialGradient id="tdSh"><stop offset="0" stop-color="#3A2E22" stop-opacity=".38"/><stop offset=".7" stop-color="#3A2E22" stop-opacity=".16"/><stop offset="1" stop-color="#3A2E22" stop-opacity="0"/></radialGradient>`;
    return svgAt(-6000, -6000, 12000, 12000, `<defs>${pat}${shadow}</defs><g id="tdP">${rect(-6000, -6000, 12000, 12000, "url(#tdPat)")}${stuff}<ellipse id="tdShE" cx="${bx + 6}" cy="${by + 10}" rx="270" ry="112" fill="url(#tdSh)"/></g>`); })();
  /* the eyelids (only on the trg figure): upper + lower lid meet on the closed eye and part slowly (lqU / lqD heights set per frame) */
  const lidSk = TB.skin || S.b;
  const lids = `<g class="lidQ"><clipPath id="lqClip"><circle cx="60" cy="106" r="13.2"/><circle cx="100" cy="106" r="13.2"/></clipPath><g clip-path="url(#lqClip)">` +
    `<rect id="lqU" x="44" y="92" width="72" height="16" fill="${lidSk}"/><rect id="lqD" x="44" y="108" width="72" height="13" fill="${lidSk}"/>` +
    `<rect id="lqUb" x="44" y="92" width="30" height="16" fill="#7A4A8C" opacity=".5"/><rect id="lqDb" x="44" y="108" width="30" height="13" fill="#7A4A8C" opacity=".5"/></g>` +
    `<path id="lqE" d="M0 0" fill="none" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"/></g>`;
  const square = ["square", {
    chairOn: () => false, back: "", who: trgWho, shins: "", sheet: "", front: "",
    stand: tdTiles + `<div id="qRot" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${QP.x}px ${QP.y}px">${P2.el("tarQ", TB, QP.x, QP.y).replace('<g class="eyesH"', lids + '<g class="eyesH"')}${svgAt(-900, -200, 1800, 1100, `<g transform="translate(${QP.x} ${QP.y})">${kneesSvg("knQ", S.b, S.b)}</g>${zArm("qA", S.b, S.b, 30)}${zArm("qB", S.b, S.b, 30)}`)}</div>`,
  }];

  /* ================= the camera ================= */
  const push = (C0, dz) => Object.assign({}, C0, { z: C0.z + dz });
  const SH = {
    jar: cam(JAR.x, JAR.y - 105, 3.2), wk: cam(75, 345, 1.4),
    pov: cam(TH.x - 10, 360, 2.8), povCut: cam(150, 380, 2.15), floor: cam(TH.x + 150, 430, 2.1),
    sky: cam(-20, -1000, 2.72), win: cam(-20, 520, 2.72),
    doorW: cam(380, 190, 2.4), doorMa: cam(MAMA.x, 300, 3.0), doorB: cam(B1D.x - 10, 250, 2.9),
    bushC: cam(-110, 500, 1.9), lift: cam(60, 330, 1.45), fight: cam(40, 560, 1.75),
    sChair: cam(HC.x - 40, 430, 2.0), sMir: cam(X.TOOLS.x + 10, 420, 2.7), sJar: cam(JAR.x, JAR.y - 130, 2.7), sTV: cam(X.TV.x + 40, 400, 2.1), sPh: cam(X.PHOTO.x, X.PHOTO.y + 30, 2.4), sW: cam(360, 60, 1.55),
    trg: cam(0, 470, 1.6), trgIn: cam(-10, 500, 1.75),
    td: cam(QP.x - 207, QP.y, 3.0, 90),   /* v6: straight above him (he lies head-left in the world; the camera is rolled 90°: his head at the top) */
  };
  /* v6 the trg camera: top-down (still) → pull out + roll back to 0 (eased, one move) → the v5 wide → the slow push in */
  function trgCam(t) { const q = E(c.zo0, c.zo1, t, SMO), rq = E(c.zo0, c.rollE, t, SMO), A = SH.td, Bc = SH.trg;
    if (t < c.zo1) return { x: lerp(A.x, Bc.x, q), y: lerp(A.y, Bc.y, q), z: lerp(A.z, Bc.z, q), r: lerp(A.r, Bc.r, rq) };
    return mixC(SH.trg, SH.trgIn, E(c.zo1, c.trgE, t, SMO)); }
  const POV = [[c.night, c.liveEnd]];
  const isPov = (t) => POV.some(([a, b]) => t >= a && t < b);
  const SCUT = [c.strip, c.sk[1] - 0.3, c.sk[2] - 0.3, c.sk[3] - 0.3, c.sk[4] - 0.3, c.skW - 0.25];
  const CUTS = [c.stare, c.door, c.closeM, c.closeB, c.wide, c.beat0, c.trg, c.boom].concat(SCUT);
  /* v5 the strip: a close cut on each thing as it is taken (a hard jolt on the yank), then the wide of the empty room */
  function stripCam(t) { const k = SCUT.filter((x) => t >= x).length - 1, C0 = [SH.sChair, SH.sMir, SH.sJar, SH.sTV, SH.sPh, SH.sW][Math.max(0, k)];
    let C = k === 0 ? whipIn(C0, t, c.strip, 1, 420) : push(C0, k === 5 ? 10 * sm(SCUT[5], c.stripE, t) : 0);
    return k < 5 ? jolt(C, t, c.sk[k] + 0.03, 2.6, 0.2) : C; }
  const beatJ = (C0, t) => c.hits.reduce((C, h) => jolt(C, t, h, 3.4, 0.16), C0);
  function shot(t) {
    if (t < c.mont) return { s: "basement", C: whipOut(mixC(SH.jar, push(SH.jar, 22), sm(0, c.mont, t)), t, c.mont, 1, 420) };
    if (t < c.night) return { s: "basement", C: whipOut(whipIn(SH.wk, t, c.mont, 1, 420), t, c.night, 1, 520) };
    if (t < c.cuts0) return { s: "basement", C: whipIn(push(SH.pov, 26 * sm(c.night, c.cuts0, t)), t, c.night, 1, 420) };
    if (t < c.spark - 0.2) return { s: "basement", C: whipIn(SH.povCut, t, c.cuts0, 1, 420) };
    if (t < c.liveEnd) return { s: "basement", C: jolt(mixC(SH.povCut, push(SH.povCut, 60), E(c.spark - 0.2, c.spark + 0.1, t, eo) * (1 - E(c.kLook + 0.1, c.kLook + 0.45, t, SMO))), t, c.die, 0.8) };
    if (t < c.ext) return { s: "basement", C: whipOut(push(SH.floor, 24 * sm(c.stare, c.bulb, t)), t, c.ext, 1, 420) };
    if (t < c.door) return { s: "night4", C: jolt(whipIn(mixC(SH.sky, SH.win, E(c.tilt, c.tiltE, t, (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2))), t, c.ext, 1, 420), t, c.hit, 1.4, 0.3) };
    if (t < c.closeM) return { s: "ext4", C: whipIn(SH.doorW, t, c.door, 1, 420) };
    if (t < c.closeB) return { s: "ext4", C: SH.doorMa };
    if (t < c.strip) return { s: "ext4", C: whipOut(push(SH.doorB, 14 * sm(c.closeB, c.go, t)), t, c.strip, 1, 420) };
    if (t < c.bush) return { s: "basement", C: stripCam(t) };
    if (t < c.wide) return { s: "bush4", C: jolt(whipIn(push(SH.bushC, 20 * sm(c.back0, c.wide, t)), t, c.bush, 1, 420), t, c.scratch, 0.7, 0.2) };
    if (t < c.beat0) return { s: "bush4", C: jolt(push(SH.lift, 8 * sm(c.lift0, c.beat0, t)), t, c.lift0 + 0.05, 1.0) };
    if (t < c.trg) return { s: "bush4", C: beatJ(SH.fight, t) };
    return { s: "square", C: trgCam(t) };
  }

  /* ================= the basement ================= */
  const clockVis = (v) => { const e = byId("wck"); if (e && e.__v !== v) { e.setAttribute("opacity", v ? 1 : 0); e.__v = v; } };
  let tarX = TH.x, tarY = 0, klX = HC.x;
  function poseBasement(t, C0) {
    W.SETX.poseTV(t); W.SETX.poseBulb(t, { state: "broken" }); W.SETX.posePhoto(t, { tilt: -10, crack: -10 });
    const mont = inW(t, c.mont, c.night), liveA = inW(t, c.night, c.cuts0), cutS = inW(t, c.cuts0, c.liveEnd), flr = t >= c.stare;
    const md = mont ? clamp((t - c.mont - 0.25) / (c.mEnd - c.mont - 0.25)) * 2 : 0;
    const hr = t < c.mont ? 23.8 : mont ? 9 + (md % 1) * 15 : liveA ? 24 : cutS ? (t < c.cl2 ? 7 : t < c.cl3 ? 11 : t < c.h15 ? 13 : 15) + 0.3 + (t >= c.h15 ? (t - c.h15) / 30 : 0) : 23.9;
    W.setA("wckh", "transform", `rotate(${f1(hr * 30)} ${CLK.x} ${CLK.y})`); W.setA("wckm", "transform", `rotate(${f1((hr % 1) * 360)} ${CLK.x} ${CLK.y})`);
    clockVis(t >= c.mont);
    setO("winNight", t >= c.strip ? 0 : mont ? (md % 1 < 0.72 ? 0 : 1) : (cutS && t < c.liveEnd) ? 0 : 1);
    for (let i = 0; i < 72; i++) setO(`jarc${i}`, 1);
    c.coins.forEach((t0, i) => { const q = E(t0, t0 + 0.28, t, (x) => x * x), on = t >= t0 && t < t0 + 0.28; setO(`fc${i}`, on ? 1 : 0); if (on) setT(`fc${i}`, `translate(${f1(JAR.x - 30 + (i * 37) % 60)} ${f1(lerp(JAR.y - 420, JAR.y - 110, q))}) rotate(${f1((i % 2 ? 1 : -1) * 30 * q)})`); });
    setO("tlClip", 0); setO("tlBin", 0); setO("tlMir", 1);
    const mi = mont ? Math.min(3, c.capes.filter((x) => t >= x + 0.09).length - 1) : cutS ? (t < c.cl2 ? 0 : t < c.cl3 ? 1 : t < c.h15 ? 2 : 5) : -1;
    let fl = 0; c.capes.concat([c.cl2, c.cl3, c.h15]).forEach((x) => { fl = Math.max(fl, once(t, x - 0.02, 0.22)); });
    const sitter = (mont && mi >= 0) || cutS ? `mc${Math.max(0, mi)}` : null;
    /* the stand-up: the cape is flung up-left and gone, he rises, turns, walks out left (slowly: 1.5 s, under Tarik's line) */
    const up = E(c.stand0, c.stand0 + 0.3, t, SMO), standing = sitter === "mc5" && t >= c.stand0, wq = E(c.walk0, c.walkE, t, lin);
    const fling = E(c.stand0, c.stand0 + 0.35, t, eo);
    setO("shK", sitter && !(standing && up > 0.4) ? 1 : 0);
    setO("sheet", sitter && fling < 1 ? 1 : 0);
    if (sitter) setT("sheet", standing ? `translate(${f1(-260 * fling)} ${f1(-330 * fling)}) rotate(${f1(-30 * fling)} ${HC.x} 560)` : `translate(0 ${f1(-235 * fl)})`);
    klX = HC.x - 520 * wq;
    MC.map(([i]) => i).forEach((id, k) => {
      const st = { on: sitter === id && !(id === "mc5" && t >= c.walkE), x: 0, sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2 + k), blink: blink(t, 0.5 + k), look: 2, head: 2, mood: k % 2 ? "flat" : "smile" };
      if (id === "mc5") { Object.assign(st, { mood: "flat", look: 3, lookY: -4 });
        if (t >= c.spark) Object.assign(st, { mood: "shock", look: 5, lookY: -8, blink: 0 });
        if (t >= c.kLook) Object.assign(st, { mood: "annoyed", look: 7, lookY: -3, head: -3 });
        if (standing) { Object.assign(st, { sit: HC.sit * (1 - up), noLegs: up < 0.5 ? 1 : 0, noL: 0, noR: 0, x: klX - HC.x, mood: "annoyed", look: wq > 0 ? -8 : 7, head: 0 });
          if (wq > 0 && wq < 1) { st.legL = 16 * Math.sin(wq * Math.PI * 4); st.legR = -st.legL; st.bob = 6 * Math.abs(Math.sin(wq * Math.PI * 4)); } } }
      P2.pose(byId(id), st); });

    /* ---- Tarik ---- */
    const panic = t >= c.head0 && t < c.liveEnd;
    const th = { on: t >= c.mont && t < c.strip, x: 0, y: 0, noL: 1, noR: 1, bob: 1.1 * Math.sin(t * 1.9 + 1), head: 0, blink: blink(t, 2.1), look: -8, lookY: 1, mood: "hopeful", bags: 0, lean: 0 };
    if (mont) Object.assign(th, { mood: "hopeful", look: -8, lookY: 1 });
    if (liveA) { Object.assign(th, { mood: t < c.tap + 0.15 ? "hopeful" : "cool", look: 9, lookY: 0 });
      if (t >= c.look4) Object.assign(th, { mood: "confused", look: 7, lookY: -8 });
      if (t >= c.defl) Object.assign(th, { mood: "disappointed", look: 6, lookY: 3, head: 4, lean: -3, y: 6 }); }
    if (cutS) { Object.assign(th, { mood: "flat", look: -8, lookY: 2 });
      [c.tip1, c.tip2, c.tip3].forEach((x) => { if (inW(t, x + 0.1, x + 0.6)) Object.assign(th, { mood: "hopeful", look: 8, lookY: -2 }); });
      if (t >= c.h15) Object.assign(th, { mood: "hopeful", look: -8, lookY: 3 });
      if (t >= c.spark) Object.assign(th, { mood: "terrified", look: -8, lookY: 2, wide: 1.1, blink: 0 });
      if (t >= c.kLook) Object.assign(th, { mood: "scared", look: -8, lookY: 0, wide: 1 });
      if (t >= c.walk0) Object.assign(th, { mood: "terrified", look: -9, lookY: 1 });
      if (panic) Object.assign(th, { mood: "shock", look: -9, lookY: -1, wide: 1.14, blink: 0, head: 3 * Math.sin(t * 22), bob: 2 * Math.abs(Math.sin(t * 11)) }); }
    /* on the floor: curled up (eyes OPEN and visible: sad, looking down-ahead), the bulb → hopeful, the jump out right */
    const jq = E(c.jump0, c.jumpE, t, lin), rise = E(c.jump0, c.jump0 + 0.14, t, SMO);
    if (flr) { Object.assign(th, { sit: SITF * (1 - rise), noLegs: rise < 0.5 ? 1 : 0, lean: 3 * (1 - rise), mood: "sad", look: -3, lookY: 4, head: 2, bob: 0.8 * Math.sin(t * 1.6), blink: blink(t, 0.3) });
      if (t >= c.face0) Object.assign(th, { mood: "sad", look: 0, lookY: 11, head: 10, bob: 1.4 * Math.abs(Math.sin(t * 8)) });   /* v5: hands on his face, looking down, a small sob */
      if (t >= c.bulb) Object.assign(th, { mood: "hopeful", look: 2, lookY: -7, wide: 1.12, head: 0, blink: 0 });
      if (t >= LS("e4t13") - 0.05) Object.assign(th, { mood: "hopeful", look: 6, lookY: 0, wide: 1.08 });
      if (t >= c.jump0) { Object.assign(th, { x: 760 * jq * jq, y: -150 * Math.sin(Math.PI * Math.min(1, jq * 1.4)) , lean: 14 * jq, mood: "hopeful", look: 9 });
        th.legL = -18 * jq; th.legR = 26 * jq; } }
    P2.pose(byId("tarH"), th); tarX = TH.x + (th.x || 0); tarY = flr ? SITF * (1 - rise) + (th.y || 0) : 0;
    setO("knT", flr && rise < 0.5 ? 1 : 0); setT("knTw", `translate(${TH.x + 6} ${TH.y})`);

    /* ---- his hands: left = the clippers (they die; on the floor they lie beside him) ---- */
    const sL = shoulder(TH.x, TH.y, 1, th, 0), sR = shoulder(TH.x, TH.y, 1, th, 1);
    const clientHead = [HC.x + 76, 640 - 432 + 70 + 106 - 56], topCut = [HC.x + 18, 640 - 432 + 70 + 106 - 40];
    const headC = [TH.x + (th.x || 0), TH.y - 432 + 106 - (th.bob || 0) + (th.y || 0)];
    let A = [sL[0] - 14, sL[1] + 114];
    if (mont) A = [HC.x + 136, 372];
    if (cutS && fl < 0.05 && t < c.h15) A = [clientHead[0] + 10 * Math.sin(t * 26), clientHead[1] + 34 * Math.sin(t * 13)];
    if (cutS && t >= c.h15 && t < c.die + 0.1) A = [topCut[0] + 18 * Math.sin(t * 9) + (t >= c.spark ? 4 * Math.sin(t * 70) : 0), topCut[1] + 6 * Math.sin(t * 17)];
    if (t >= c.die + 0.1 && t < c.liveEnd) { const pull = E(c.die + 0.1, c.die + 0.45, t, SMO); A = mixP([topCut[0], topCut[1]], [sL[0] - 24, sL[1] + 104], pull); }
    /* "NEEE": both hands fly up to the sides of his head (the dead clippers stay in the left hand) */
    const hq = E(c.head0, c.head0 + 0.16, t, eo) * (1 - E(c.liveEnd - 0.05, c.liveEnd, t, lin));
    if (hq > 0) A = mixP(A, [headC[0] - 66, headC[1] - 6], hq);
    let B = [sR[0] + 14, sR[1] + 114];
    if (liveA) { const r = E(c.tap - 0.32, c.tap - 0.06, t, SMO) * (1 - E(c.tap + 0.22, c.tap + 0.48, t, SMO)); B = mixP(B, [sR[0] + 150, sR[1] - 40], r); }
    if (hq > 0) B = mixP(B, [headC[0] + 66, headC[1] - 6], hq);
    if (flr) { const kneeY = TH.y - 96; A = [TH.x + 30, kneeY + 18]; B = [TH.x - 18, kneeY + 26];
      const fq = E(c.face0, c.face0 + 0.3, t, SMO) * (1 - E(c.bulb - 0.05, c.bulb + 0.15, t, SMO));
      if (fq > 0) { A = mixP(A, [headC[0] - 10, headC[1] + SITF + 44], fq); B = mixP(B, [headC[0] + 14, headC[1] + SITF + 40], fq); }
      if (t >= c.jump0) { A = [sL[0] - 70, sL[1] - 90]; B = [sR[0] + 80, sR[1] - 100]; } }
    const fcq = flr && t >= c.face0 && t < c.bulb + 0.1;
    A = drawArm("thA", sL, A, 0, { off: t < c.mont || t >= c.strip, need: fcq ? 84 : 130, reach: 236 });
    drawArm("thB", sR, B, 1, { off: t < c.mont || mont || t >= c.strip, need: fcq ? 84 : 130, reach: 236 });
    const buzz = (cutS && fl < 0.05 && t < c.spark) || mont;
    const clipOnFloor = flr;
    setO("clipH", t >= c.mont && t < c.strip ? 1 : 0);
    setT("clipH", clipOnFloor ? `translate(${TH.x - 120} 630) rotate(-84)` : `translate(${f1(A[0] + (buzz ? 1.6 * Math.sin(t * 160) : 0))} ${f1(A[1] - 26)}) rotate(${f1(hq > 0.5 ? 150 : t >= c.die ? 8 : -14)})`);
    const bx = A[0] - 2, bY = A[1] - 80;
    for (let i = 0; i < 6; i++) { const u = (t - c.spark - 0.02 - i * 0.05) / 0.2, v = u >= 0 && u < 1; setO(`qs${i}`, v ? (u < 0.6 ? 1 : (1 - u) / 0.4) : 0); if (v) setT(`qs${i}`, `translate(${f1(bx + Math.cos(-1.25 + 1.5 * hsh(i, 3)) * (14 + 40 * u))} ${f1(bY + Math.sin(-1.25 + 1.5 * hsh(i, 3)) * (14 + 40 * u) + 16 * u * u)})`); }
    for (let i = 0; i < 3; i++) { const u = (t - c.die + 0.05 - i * 0.16) / 0.8, v = u >= 0 && u < 1; setO(`qm${i}`, v ? 0.7 * Math.min(1, 5 * u) * (1 - u) : 0); if (v) setT(`qm${i}`, `translate(${f1(bx + 14 + 12 * Math.sin(u * 5 + i))} ${f1(bY - 12 - 80 * u)}) scale(${f1(0.5 + 0.8 * u)})`); }
    /* the light bulb over his head: pops in with an overshoot, stays until he jumps */
    const bq = E(c.bulb, c.bulb + 0.22, t, eb), bOn = t >= c.bulb && t < c.jump0 + 0.06;
    setO("ideaB", bOn ? 1 : 0);
    if (bOn) setT("ideaB", `translate(${f1(headC[0])} ${f1(headC[1] + SITF * (1 - rise) - 118 - 6 * Math.sin((t - c.bulb) * 6))}) scale(${Math.max(0.01, bq).toFixed(3)})`);
    poseStrip(t);
  }

  /* ================= v5 the strip (inside the basement): [t, grab point, exit vector, arm anchor, sleeve] ================= */
  const YK = [
    [c.skChair, [HC.x - 70, 330], [-1500, -60], [HC.x - 1300, 150], "#1D1D21"],
    [c.skMir, [X.TOOLS.x + 30, X.TOOLS.top - 110], [-40, -1300], [X.TOOLS.x + 260, X.TOOLS.top - 1400], "#2C2C33"],
    [c.skJar, [JAR.x + 6, JAR.y - 60], [1400, -260], [JAR.x + 1400, JAR.y - 500], "#1D1D21"],
    [c.skTV, [X.TV.x - 150, 380], [-1500, -80], [X.TV.x - 1400, 200], "#2C2C33"],
    [c.skPh, [X.PHOTO.x + 110, X.PHOTO.y - 60], [0, 760], [X.PHOTO.x + 1300, X.PHOTO.y - 700], "#1D1D21"],
  ];
  let tvS = null;
  function poseStrip(t) {
    const on = t >= c.strip && t < c.bush, yq = (k, d = 0.26) => (on ? E(YK[k][0], YK[k][0] + d, t, (x) => x * x) : 0);
    /* the chair: yanked out left, tipping */
    const q0 = yq(0); ["chairB", "chairF"].forEach((id) => setT(id, q0 > 0 ? `translate(${f1(-1500 * q0)} ${f1(-60 * q0)}) rotate(${f1(-16 * q0)} ${HC.x} 600)` : ""));
    /* the mirror: pulled up off the table */
    const q1 = yq(1); setT("tlMir", `translate(${f1(X.TOOLS.x + 18 - 40 * q1)} ${f1(X.TOOLS.top - 1300 * q1)}) rotate(${f1(-10 * q1)})`);
    /* the jar: lifted, flipped over the bag, the coins pour out, then it goes too (with the bag) */
    const jt = c.skJar, fq = on ? E(jt - 0.02, jt + 0.18, t, SMO) : 0, jx = on ? E(jt + 0.6, jt + 0.82, t, (x) => x * x) : 0, pour = on ? E(jt + 0.12, jt + 0.5, t, lin) : 0;
    setT("tlJar", `translate(${f1(JAR.x + 1400 * jx)} ${f1(JAR.y - 170 * fq - 260 * jx)}) rotate(${f1(172 * fq)}) scale(0.62)`);
    if (on && t >= jt - 0.3) for (let i = 0; i < 72; i++) setO(`jarc${i}`, i < 72 * (1 - pour) ? 1 : 0);
    const bagOn = on && t >= jt - 0.25 && jx < 1, bagP = [JAR.x - 6 + 1400 * jx, JAR.y + 36 - 260 * jx];
    setO("sBag", bagOn ? 1 : 0); if (bagOn) setT("sBag", `translate(${f1(bagP[0])} ${f1(bagP[1])}) scale(0.9)`);
    c.coins.forEach((_, i) => { const ti = jt + 0.13 + i * 0.012, u = (t - ti) / 0.16; if (on && u >= 0 && u < 1) { setO(`fc${i}`, 1); setT(`fc${i}`, `translate(${f1(JAR.x - 20 + (i * 37) % 40)} ${f1(JAR.y - 150 + 150 * u * u)}) rotate(${f1(i * 40)})`); } });
    /* the TV: the screen dies (unplugged), then it is carried off left */
    if (!tvS) { const cl = byId("tvClip"); tvS = cl && cl.closest("svg"); if (tvS) { const { x, y } = X.TV; tvS.insertAdjacentHTML("beforeend", `<rect id="tvOff" x="${x - 138}" y="${y - 98}" width="276" height="176" rx="4" fill="#0E0F12" opacity="0"/>`); } }
    const q3 = on ? E(c.skTV + 0.18, c.skTV + 0.46, t, (x) => x * x) : 0;
    setO("tvOff", on && t >= c.skTV ? 1 : 0); if (tvS) css1(tvS, "transform", q3 > 0 ? `translate(${f1(-1500 * q3)}px,${f1(-80 * q3)}px)` : "none");
    /* the 8th-grade photo: swiped off the wall, it falls (and shatters below the frame: screen shards) */
    const q4 = on ? E(c.skPh, c.skPh + 0.3, t, (x) => x * x) : 0;
    if (q4 > 0) setT("photoG", `translate(${f1(30 * q4)} ${f1(900 * q4)}) rotate(${f1(28 * q4)} ${X.PHOTO.x} ${X.PHOTO.y})`);
    /* the arm (one at a time): comes in to the thing, grabs, goes out with it */
    let arm = null;
    YK.forEach(([t0, G, V, A0, col], k) => { if (!on || t < t0 - 0.3 || t > t0 + (k === 2 ? 0.85 : 0.5)) return;
      const a = E(t0 - 0.3, t0 - 0.04, t, SMO), ex = k === 2 ? jx : k === 3 ? q3 : k === 4 ? Math.min(1, q4 * 0.5) : yq(k);
      const H0 = mixP(A0, G, a), H = [H0[0] + V[0] * ex, H0[1] + V[1] * ex + (k === 2 ? -170 * fq : 0)];
      arm = { A: [A0[0] + V[0] * ex, A0[1] + V[1] * ex], H, col }; });
    setO("yArm", arm ? 1 : 0); setO("yHand", arm ? 1 : 0);
    if (arm) { setA("yArm", "d", `M${f1(arm.A[0])} ${f1(arm.A[1])} L${f1(arm.H[0])} ${f1(arm.H[1])}`); setA("yArm", "stroke", arm.col); setT("yHand", `translate(${f1(arm.H[0])} ${f1(arm.H[1])}) rotate(${f1(Math.atan2(arm.H[1] - arm.A[1], arm.H[0] - arm.A[0]) * 180 / Math.PI + 90)})`); }
    const arm2 = bagOn ? { A: [bagP[0] - 900, bagP[1] + 700], H: [bagP[0] - 40, bagP[1] - 80] } : null;
    setO("yArm2", arm2 ? 1 : 0); setO("yHand2", arm2 ? 1 : 0);
    if (arm2) { setA("yArm2", "d", `M${f1(arm2.A[0])} ${f1(arm2.A[1])} L${f1(arm2.H[0])} ${f1(arm2.H[1])}`); setT("yHand2", `translate(${f1(arm2.H[0])} ${f1(arm2.H[1])}) rotate(-40)`); }
    /* the wide: the bulb left swinging over the empty room; Mama at the bottom of the stairs, crying, a hand at her mouth */
    if (on && t >= c.skW - 0.25) { const u = t - (c.skW - 0.25); setT("bulbG", `rotate(${f1(15 * Math.cos(u * 3.3) * Math.exp(-u * 0.25))} ${X.BULB.x} -1600)`); }
    const mOn = on && t >= c.skW - 0.25, trem = 1.5 * Math.sin(t * 38) + 0.9 * Math.sin(t * 23);
    const mst = { on: mOn, x: 0, y: 0, noL: 1, noR: 1, blink: 0, mood: "sad", look: -7, lookY: 3, head: -5, headX: trem, bob: 2 * Math.abs(Math.sin(t * 7)) };
    P2.pose(byId("mamaS"), mst);
    const mL = shoulder(MS.x, MS.y, 1, mst, 0), mR = shoulder(MS.x, MS.y, 1, mst, 1), fc = [MS.x + trem, MS.y - 432 - mst.bob];
    drawArm("msA", mL, [fc[0] - 8, fc[1] + 146], 0, { off: !mOn, need: 120, reach: 210 }); drawArm("msB", mR, [mR[0] - 30, mR[1] + 70], 1, { off: !mOn, need: 120, reach: 210 });
    const eL = [fc[0] - 20, fc[1] + 110], eR = [fc[0] + 21, fc[1] + 112];
    setA("msL", "d", `M${f1(eL[0] - 4)} ${f1(eL[1])} Q${f1(eL[0] - 9)} ${f1(eL[1] + 17)} ${f1(eL[0] - 6)} ${f1(eL[1] + 34)}`); setA("msR", "d", `M${f1(eR[0] + 4)} ${f1(eR[1])} Q${f1(eR[0] + 9)} ${f1(eR[1] + 17)} ${f1(eR[0] + 6)} ${f1(eR[1] + 34)}`);
    setO("msL", mOn ? 0.9 : 0); setO("msR", mOn ? 0.9 : 0);
    for (let i = 0; i < 4; i++) { const ph = ((t * 1.7 + i * 0.27) % 1 + 1) % 1, e = i % 2 ? eR : eL; setO(`ms${i}`, mOn ? (ph < 0.85 ? 1 : (1 - ph) / 0.15).toFixed(2) : 0); setT(`ms${i}`, `translate(${f1(e[0] + (i % 2 ? 7 : -7))} ${f1(e[1] + 28 + 60 * ph * ph)})`); }
  }

  /* ================= the house at night: the window, the fall, the run ================= */
  function poseNight(t, C0) {
    /* life: the TV flicker, the moth at the porch lamp, fireflies, twinkling stars, the foreground bushes sway (and shake when he runs past) */
    setO("nTV", 0.22 + 0.12 * Math.sin(t * 13) + 0.08 * Math.sin(t * 31));
    setT("nMoth", `translate(${f1(170 + 34 * Math.cos(t * 7))} ${f1(176 + 22 * Math.sin(t * 9))}) rotate(${f1(40 * Math.sin(t * 20))})`);
    for (let i = 0; i < 6; i++) { setT(`nfly${i}`, `translate(${f1(-600 + 230 * i + 60 * Math.sin(t * 0.9 + i * 2))} ${f1(760 + 30 * i % 90 + 40 * Math.sin(t * 1.3 + i))})`); setO(`nfly${i}`, (0.4 + 0.6 * Math.max(0, Math.sin(t * 2.2 + i * 1.7))).toFixed(2)); }
    for (let i = 0; i < 90; i += 7) setO(`nst${i}`, (0.45 + 0.5 * Math.abs(Math.sin(t * 2 + i))).toFixed(2));
    const shakeL = once(t, c.runE - 0.32, 0.45);
    setT("nfbL", `rotate(${f1(1.2 * Math.sin(t * 1.4) + 6 * shakeL * Math.sin(t * 40))} -290 1010)`); setT("nfbR", `rotate(${f1(1.0 * Math.sin(t * 1.2 + 1))} 250 1010)`);
    /* the pane swings up, the bag is shoved out and lands */
    const pu = E(c.paneUp, c.paneUp + 0.25, t, SMO); setT("nwPane", `translate(0 ${BW.y0}) scale(1 ${(1 - pu).toFixed(3)}) translate(0 ${-BW.y0})`);
    const bq = E(c.bagOut, c.bagOut + 0.34, t, (x) => x * x);
    /* Tarik: rises from below the sill (clipped), steps out, TRIPS: the whole figure falls flat to the left (rotating on his feet), hits
       the grass (crack, dust, stars), lies a beat, scrambles up, grabs the bag as he passes it, runs off left past the bush */
    const rq = E(c.rise0, c.rise1, t, eo), oq = E(c.outT, c.outE, t, SMO), fq = E(c.trip, c.hit, t, (x) => x * x), uq = E(c.up0, c.upE, t, SMO), runQ = E(c.run0, c.runE, t, lin);
    const tOn = t >= c.rise0;
    const feetY = t < c.outT ? lerp(1010, 872, rq) : lerp(872, NT.feet, oq), tx = lerp(20, 100, oq) - 900 * runQ;
    const rot = -86 * fq * (1 - uq) + (t >= c.hit && t < c.hit + 0.16 ? 3 * Math.sin((t - c.hit) * 60) * (1 - (t - c.hit) / 0.16) : 0);
    css1("tcw", "height", t >= c.outT ? "6000px" : `${3000 + BW.y1}px`); css1("tcw", "filter", "brightness(.8) saturate(.85)");
    css1("tRot", "transformOrigin", `${f1(tx)}px ${f1(feetY)}px`); css1("tRot", "transform", `rotate(${rot.toFixed(2)}deg)`);
    const down = t >= c.trip && t < c.upE, dazed = t >= c.hit && t < c.up0;
    const ts = { on: tOn, x: tx - 20, y: feetY - 1000, noL: down ? 0 : 1, noR: down ? 0 : 1, mood: t < c.outE ? "nervous" : "fear", look: t < c.outT ? -4 : -9, lookY: t < c.outT ? -6 : 0, blink: 0, bags: 0, lean: t < c.outT ? 0 : (runQ > 0 ? -8 : 0), bob: 0 };
    if (down) Object.assign(ts, { mood: dazed ? "stunned" : "terrified", look: dazed ? 3 * Math.sin(t * 9) : -6, lookY: dazed ? 3 * Math.cos(t * 9) : -4, armL: t < c.hit ? -60 : -20, armR: t < c.hit ? 60 : 30, legL: t < c.hit ? -10 : 0, legR: t < c.hit ? 18 : 6, wide: 1.06 });
    if (t >= c.upE) Object.assign(ts, { mood: "terrified", look: -9, lookY: 0 });
    if (runQ > 0 && runQ < 1) { ts.legL = 24 * Math.sin(runQ * Math.PI * 5); ts.legR = -ts.legL; ts.bob = 8 * Math.abs(Math.sin(runQ * Math.PI * 5)); }
    P2.pose(byId("tarX"), ts);
    const sL = shoulder(20, 1000, 1, ts, 0), sR = shoulder(20, 1000, 1, ts, 1);
    let A = [BW.x0 + 30, BW.y1 - 4], B = [BW.x1 - 30, BW.y1 - 4];   // hands on the sill, pulling up
    const aq = E(c.outT, c.outT + 0.15, t, SMO);
    if (t >= c.outT) { A = mixP(A, [sL[0] - 20, sL[1] + 110], aq); B = mixP(B, [sR[0] + 20, sR[1] + 110], aq); }
    if (t >= c.upE) { A = [sL[0] - 30, sL[1] + 100 - 30 * Math.sin(runQ * Math.PI * 5)]; B = [sR[0] + 30, sR[1] + 104 + 30 * Math.sin(runQ * Math.PI * 5)]; }
    drawArm("txA", sL, A, 0, { off: !tOn || down, need: 130, reach: 236 }); const Bh = drawArm("txB", sR, B, 1, { off: !tOn || down, need: 130, reach: 236 });
    /* the bag: flies out, lands at x −60; he scoops it up as he runs past it */
    const bagX = -60, got = t >= c.run0 && tx - 20 < bagX + 40;
    setO("bagX", t >= c.bagOut ? 1 : 0);
    if (got) setT("bagX", `translate(${f1(Bh[0] + 8)} ${f1(Bh[1] + 46)}) rotate(8) scale(0.8)`);
    else setT("bagX", `translate(${f1(lerp(20, bagX, bq))} ${f1(lerp(610, 730, bq) - 70 * Math.sin(Math.PI * bq))}) rotate(${f1(-40 + 34 * bq)}) scale(0.82)`);
    /* the hit: a dust puff along his body, then three small stars circling his head while he lies dazed */
    for (let i = 0; i < 5; i++) { const u = (t - c.hit) / 0.6, v = u >= 0 && u < 1; setO(`ndp${i}`, v ? (0.75 * (1 - u)).toFixed(2) : 0);
      if (v) setT(`ndp${i}`, `translate(${f1(tx - 360 + i * 95 + (i - 2) * 40 * u)} ${f1(NT.feet - 10 - 50 * u * (0.6 + 0.4 * hsh(i, 2)))}) scale(${f1(0.6 + 0.9 * u)})`); }
    const hd = [tx - 325, NT.feet - 60];
    for (let i = 0; i < 3; i++) { const a = (t - c.hit) * 7 + i * 2.1; setO(`nsr${i}`, dazed && t > c.hit + 0.1 ? 1 : 0); if (dazed) setT(`nsr${i}`, `translate(${f1(hd[0] + 70 * Math.cos(a))} ${f1(hd[1] - 30 + 22 * Math.sin(a))}) scale(1.4)`); }
  }

  /* ================= the house by day: the door, Mama crying, they walk in, they carry everything out ================= */
  let mamaX = MAMA.x, mamaY = MAMA.y, b1h = [B1D.x, B1D.y - 700 * B1D.s];
  const carryPos = (t, t0, s0, exitX) => {
    const st = E(t0 + 0.05, t0 + 0.35, t, SMO), wk = E(t0 + 0.35, t0 + 1.05, t, lin);
    const x = lerp(lerp(310, 340, st), exitX, wk), y = lerp(552, 620, st), s = lerp(s0 * 0.86, s0, st);
    return { x, y, s, st, wk, mv: wk > 0 && wk < 1 };
  };
  /* a walker going in: from his spot to the threshold (getting smaller: further away), then one step into the dark */
  const walkIn = (t, t0, tIn, P0) => { const q = E(t0 + 0.1, tIn - 0.3, t, lin), d = E(tIn - 0.3, tIn, t, SMO);
    return { q, d, x: lerp(P0.x, THR.x, SMO(q)) - P0.x, y: lerp(P0.y, THR.y, SMO(q)) - 10 * d - P0.y, s: lerp(P0.s, THR.s, SMO(q)) * (1 - 0.08 * d), mv: q > 0 && q < 1 }; };
  const turnSq = (t, t0) => Math.max(0.12, Math.abs(1 - 2 * E(t0 - 0.06, t0 + 0.1, t, lin)));
  function poseExt(t, C0) {
    /* the door opens (the leaf folds to the hinge side) and stays open */
    const op = E(c.open, c.openE, t, eo);
    setO("dIn", op > 0.02 ? 1 : 0);
    const dsh = c.knocks.reduce((a, x) => a + (t >= x && t < x + 0.12 ? 3.2 * Math.sin((t - x) * 95) * (1 - (t - x) / 0.12) : 0), 0);   /* v6: the door shudders on each knock */
    setT("dLeaf", `translate(${f1(dsh)} 0) translate(${DR.x0} 0) scale(${(1 - 0.84 * op).toFixed(3)} 1) translate(${-DR.x0} 0)`);
    /* life: the curtain in the breeze; the sparrow pecks on the sill, then flies off when they go in */
    setT("curD", `translate(496 0) scale(${(1 + 0.08 * Math.sin(t * 1.7) + 0.04 * Math.sin(t * 4.1)).toFixed(3)} 1) translate(-496 0)`);
    const fly = E(c.turn1, c.turn1 + 0.9, t, (x) => x * x), peck = t < c.turn1 ? Math.max(0, Math.sin(t * 5)) ** 6 : 0;
    setT("bird", `translate(${f1(178 - 420 * fly)} ${f1(134 - 520 * fly)}) rotate(${f1(18 * peck - 20 * fly)})`); setO("bird", fly < 1 ? 1 : 0);
    setT("birdW", fly > 0 ? `translate(2 -4) scale(1 ${(Math.sin(t * 60) > 0 ? -1.4 : 1).toFixed(1)}) translate(-2 4)` : "");
    /* Mama: in the doorway; crying from "Nema ga." on (tears, trembling, a hand at her mouth); steps aside to the left as they go in */
    const ms = E(c.aside, c.aside + 0.4, t, SMO), mOn = op > 0.3;
    mamaX = lerp(MAMA.x, MAMA2.x, ms); mamaY = lerp(MAMA.y, MAMA2.y, ms);
    const cry = t >= c.open, trem = cry ? 1.6 * Math.sin(t * 38) + 1.0 * Math.sin(t * 23) : 0;
    const looking = t >= c.turn1 ? 9 : 8;
    const mst = { on: mOn, x: mamaX - MAMA.x, y: mamaY - MAMA.y, noL: 1, noR: 1, blink: cry ? 0 : blink(t, 0.8), mood: "surprised", look: looking, lookY: -6, head: 0, headX: trem, bob: cry ? 2.2 * Math.abs(Math.sin(t * 7)) : 0.8 * Math.sin(t * 1.6) };
    if (t >= LS("e4b9") + 0.6) Object.assign(mst, { mood: "fear", look: 8, lookY: -6 });
    if (cry) Object.assign(mst, { mood: "sad", look: 6, lookY: 2, head: -4 });
    if (t >= c.turn1) Object.assign(mst, { mood: "sad", look: 9, lookY: -2, head: 3 });
    P2.pose(byId("mamaD"), mst);
    const mL = shoulder(MAMA.x, MAMA.y, 1, mst, 0), mR = shoulder(MAMA.x, MAMA.y, 1, mst, 1);
    const fc = [mamaX + (mst.headX || 0), mamaY - 432 + (mst.bob ? -mst.bob : 0)];   // her box top-left + 80 is the face centre x
    const hm = t >= c.open ? 1 : 0;   /* v5: the hand is already at her mouth when the door opens */
    const restA = [mL[0] - 10, mL[1] + 110], restB = [mR[0] + 10, mR[1] + 110];
    drawArm("maA", mL, mixP(restA, [fc[0] - 8, fc[1] + 146], hm), 0, { off: !mOn, need: 120, reach: 210 });
    drawArm("maB", mR, mixP(restB, [mR[0] - 30, mR[1] + 70], hm), 1, { off: !mOn, need: 120, reach: 210 });
    /* the tears: two streams down the cheeks + drops falling (seek-safe phases) */
    const tOn = mOn && cry;
    const eyeL = [fc[0] - 20, fc[1] + 110], eyeR = [fc[0] + 21, fc[1] + 112];
    const sLn = 34;
    setA("trL", "d", `M${f1(eyeL[0] - 4)} ${f1(eyeL[1])} Q${f1(eyeL[0] - 9)} ${f1(eyeL[1] + sLn / 2)} ${f1(eyeL[0] - 6)} ${f1(eyeL[1] + sLn)}`); setA("trR", "d", `M${f1(eyeR[0] + 4)} ${f1(eyeR[1])} Q${f1(eyeR[0] + 9)} ${f1(eyeR[1] + sLn / 2)} ${f1(eyeR[0] + 6)} ${f1(eyeR[1] + sLn)}`);
    setO("trL", tOn ? 0.9 : 0); setO("trR", tOn ? 0.9 : 0);
    for (let i = 0; i < 4; i++) { const ph = ((t * 1.7 + i * 0.27) % 1 + 1) % 1, e = i % 2 ? eyeR : eyeL; setO(`tr${i}`, tOn && sLn > 20 ? (ph < 0.85 ? 1 : (1 - ph) / 0.15).toFixed(2) : 0);
      setT(`tr${i}`, `translate(${f1(e[0] + (i % 2 ? 7 : -7))} ${f1(e[1] + 28 + 60 * ph * ph)})`); }
    /* the bad guys at the door (polite): bad1 knocks; "Nema?" (a slow head tilt, brows up behind the shades); they TURN and walk in */
    const day = true, outside = t < c.tr2;
    [["1", B1D, c.turn1, c.in1, "b1o", "b1k", "kw1"], ["2", B2D, c.turn2, c.in2, "b2o", "b2k", "kw2"]].forEach(([k, P0, t0, tIn, fid, bid, kw]) => {
      const front = t < t0, sq = turnSq(t, t0);
      css1(fid + "W", "transform", `scaleX(${front ? sq.toFixed(3) : 1})`);
      const st = { on: front && outside, x: 0, y: 0, s: P0.s, tt: t + (k === "2" ? 1.3 : 0), bob: 1.2 * Math.sin(t * (k === "2" ? 1.7 : 1.8) + (k === "2" ? 1 : 0)), head: k === "1" ? -4 : 4, headX: k === "1" ? -6 : 6 };
      if (k === "1") {
        if (inW(t, c.door + 0.05, c.open)) { const kq = E(c.door + 0.05, c.door + 0.2, t, SMO) * (1 - E(c.open - 0.15, c.open, t, SMO)), kn = c.knocks.reduce((a, x) => a + 34 * once(t, x - 0.15, 0.15), 0);   /* v6: the fist pulls back and HITS the door exactly on each knock */
          st.handL = mixP([44, 520], [170 + (DR.x1 + 14 - B1D.x) / B1D.s - kn, 810 + (330 - B1D.y) / B1D.s], kq); }
        if (inW(t, LS("e4b9") - 0.1, LS("e4b9") + 0.7)) st.head = -4 + 3 * once(t, LS("e4b9"), 0.5);
        if (t >= c.closeB) { const tq = E(c.closeB, c.closeB + 0.5, t, SMO); st.head = -4 - 9 * tq; st.headX = -6 - 4 * tq; st.browUp = 8 * tq; }
        b1h = [B1D.x, B1D.y - 700 * B1D.s];
      }
      BG.pose(byId(fid), st);
      /* the back view: from the turn to the threshold, then into the dark doorway (clipped to the door, darker) */
      const w = walkIn(t, t0, tIn, P0), bOn = !front && t < tIn;
      const sb = { on: bOn, x: w.x, y: w.y, s: w.s, tt: t, bob: w.mv ? 4 * Math.abs(Math.sin(w.q * Math.PI * 3)) : 0, legL: w.mv ? 14 * Math.sin(w.q * Math.PI * 3) : 0, legR: w.mv ? -14 * Math.sin(w.q * Math.PI * 3) : 0 };
      BG.pose(byId(bid), sb);
      css1(bid, "filter", w.d > 0 ? `brightness(${(1 - 0.75 * w.d).toFixed(2)})` : "none");
      const box = w.q >= 1 ? [DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0 + 8] : [-3000, -3000, 6000, 6000];
      css1(kw, "left", box[0] + "px"); css1(kw, "top", box[1] + "px"); css1(kw, "width", box[2] + "px"); css1(kw, "height", box[3] + "px"); css1(kw + "I", "left", -box[0] + "px"); css1(kw + "I", "top", -box[1] + "px");
      css1(bid + "W", "transformOrigin", `${f1(P0.x + w.x)}px ${f1(P0.y + w.y)}px`); css1(bid + "W", "transform", `scaleX(${front ? 1 : sq.toFixed(3)})`);
    });
    /* the carry-out: bad2 (the TV on the console, the mirror on top), then bad1 (the chair over his head, the jar with the clippers in it) */
    [["2", c.tr2, B2D.s, "cw2", "b2c"], ["1", c.tr1, B1D.s, "cw1", "b1c"]].forEach(([k, t0, s0, cw, id]) => {
      const p = carryPos(t, t0, s0, 1000), on = day && t >= t0 && p.wk < 1;
      const box = p.st > 0.5 ? [-3000, -3000, 6000, 6000] : [DR.x0, DR.y0, DR.x1 - DR.x0, DR.y1 - DR.y0 + 40];
      const e = byId(cw); css1(e, "left", box[0] + "px"); css1(e, "top", box[1] + "px"); css1(e, "width", box[2] + "px"); css1(e, "height", box[3] + "px");
      css1(cw + "I", "left", -box[0] + "px"); css1(cw + "I", "top", -box[1] + "px");
      const st = { on, x: p.x, y: p.y, s: p.s, tt: t, bob: p.mv ? 0 : 1.2 * Math.sin(t * 2), legL: p.mv ? 15 * Math.sin(p.wk * Math.PI * 4) : 0, legR: p.mv ? -15 * Math.sin(p.wk * Math.PI * 4) : 0, head: -6, headX: -8 };
      if (k === "2") { st.handL = [56, 420]; st.handR = [284, 420]; }
      else { st.handL = [130, -60]; st.handR = [262, 560]; st.head = -4; }
      BG.pose(byId(id), st);
      const pe = byId(id + "P"); css1(pe, "visibility", on ? "visible" : "hidden");
      css1(pe, "transform", `translate(${f1(p.x)}px,${f1(p.y + (p.mv ? -10 * Math.abs(Math.sin(p.wk * Math.PI * 4)) : 0))}px) scale(${p.s.toFixed(4)})`);
      css1(byId(id), "filter", p.st < 1 ? `brightness(${(0.35 + 0.65 * p.st).toFixed(2)})` : "none"); css1(pe, "filter", p.st < 1 ? `brightness(${(0.35 + 0.65 * p.st).toFixed(2)})` : "none");
    });
  }

  /* ================= the bush (night) ================= */
  let g1h = [B1L.x, 0], n2h = [0, 0];
  function poseBush(t, C0) {
    const lifted = t >= c.wide;
    /* the pass: both walk slowly left → right BEHIND him (the back layer), heavy steps; FREEZE on the scratch; heads turn; walk back to the bush */
    const PASS = [[-860, 300], [-1100, 60]], BACK = [[60, 720, 0.66], [-330, 720, 0.66]];
    [["b1n", 0], ["b2n", 1]].forEach(([id, k]) => {
      const t0 = c.pass0 + k * 0.25, q = clamp((t - t0) / (c.scratch - t0)), qb = E(c.back0, c.backE, t, SMO);
      const xP = lerp(PASS[k][0], PASS[k][1], q), xS = xP;
      const x = t < c.back0 ? xP : lerp(xS + 0, BACK[k][0], qb), y = t < c.back0 ? 690 : lerp(690, BACK[k][1], qb), s = t < c.back0 ? 0.6 : lerp(0.6, BACK[k][2], qb);
      const mvP = t >= t0 && t < c.scratch, mvB = qb > 0 && qb < 1, ph = (t - t0) * Math.PI * 2;
      const st = { on: !lifted, x, y: y - 640, s, tt: t, bob: mvP ? 3 * Math.abs(Math.sin(ph)) : 0, legL: mvP ? 14 * Math.sin(ph) : mvB ? 16 * Math.sin(qb * Math.PI * 3) : t >= c.scratch && t < c.back0 ? 14 * Math.sin((c.scratch - t0) * Math.PI * 2) : 0, head: 0, headX: 0 };
      st.legR = -st.legL;
      if (t >= c.scratch + 0.2) { const hq = E(c.scratch + 0.2, c.scratch + 0.45, t, SMO); st.headX = -10 * hq; st.head = -8 * hq; }
      BG.pose(byId(id), st); if (k === 1) n2h = [x, y - 700 * s]; });
    /* Tarik: crouched behind the bush hugging the bag, the phone at his chin; the ping lights it (and his face) */
    const lq = E(c.lift0, c.lift1, t, eo), glow = t >= c.ping ? Math.min(1, (t - c.ping) / 0.1) : 0;
    const X0 = lifted ? lerp(GX + 30, LX, lq) : GX, Y0 = lifted ? lerp(GY, LY, lq) : GY, s = GS;
    const st = { on: true, x: 0, y: 0, s, sit: lifted ? 118 * (1 - lq) : 118, noLegs: lifted ? (lq < 0.5 ? 1 : 0) : 1, noL: 1, noR: 1, bob: lifted ? 0 : 1.2 * Math.abs(Math.sin(t * 7)), blink: 0, bags: 0, glow: lifted ? 0 : 0.6 * glow, mood: "sad", look: 0, lookY: 11, head: 9, lean: 0 };
    if (t >= c.ping) Object.assign(st, { mood: "terrified", look: 9, lookY: 8, wide: 1.12, head: 5, bob: 0 });
    if (t >= c.scratch + 0.1) Object.assign(st, { mood: "terrified", look: 0, lookY: 0, wide: 1.18, head: 0 });
    if (t >= c.back0 + 0.3) Object.assign(st, { mood: "terrified", look: 8, lookY: -6, head: -3, wide: 1.1 });
    if (lifted) Object.assign(st, { mood: "terrified", look: 9, lookY: -9, head: -4, wide: 1.12, legL: 16 * lq * Math.sin(t * 11), legR: -16 * lq * Math.sin(t * 11 + 0.6), glow: 0 });
    /* P2 boxes scale around the feet: place the box so its feet sit at (X0, Y0) */
    const el = byId("tarG"); css1(el, "left", `${X0 - 80}px`); css1(el, "top", `${Y0 - 432}px`); css1(el, "transformOrigin", "80px 432px");
    st.x = 0; P2.pose(el, st);
    const sh = (side) => { const p = shoulder(X0, Y0, s, st, side); return p; };
    const sL = sh(0), sR = sh(1), chin = [X0 + 10, Y0 - s * (432 - 150 - (st.sit || 0))];
    /* the bag: hugged (behind the bush), falls into the bush when he is lifted; the phone: at his chin, lit by the ping; falls too */
    const bagP = [GX - 250, GY - 70];
    /* the knees: up to his face (seen from the front) */
    setO("knG", lifted ? 0 : 1); setT("knGw", `translate(${f1(X0 + 8)} ${f1(Y0)}) scale(${s.toFixed(2)} ${(s * 1.55).toFixed(2)})`);
    setT("bagG", `translate(${f1(bagP[0])} ${f1(bagP[1])}) rotate(${f1(lifted ? -40 * lq : 0)}) scale(0.95)`);
    const phP = [GX + 240, GY + 10];
    setT("phG", `translate(${f1(phP[0])} ${f1(phP[1])}) rotate(-72) scale(1.3)`);
    const lit = t >= c.ping && t < c.wide + 0.4; setO("phGiS", lit ? 1 : 0); setO("phGiG", lit ? (0.7 * glow).toFixed(2) : 0);
    setO("phGlow", lit ? (0.5 * glow * (0.85 + 0.15 * Math.sin(t * 9))).toFixed(2) : 0); setA("phGlow", "cx", f1(phP[0])); setA("phGlow", "cy", f1(phP[1] + 16));
    /* arms over his face (sad) → on the ping they drop onto his knees, he stares at the phone */
    const face = [X0 + 8, Y0 - s * (432 - 150 - (st.sit || 0)) - 70], dq = E(c.ping, c.ping + 0.2, t, eo), kneeT = [X0 + 8, Y0 - s * 1.55 * 118 + 20];
    const handA = mixP([face[0] + 46, face[1] + 10], [kneeT[0] - 40, kneeT[1]], dq), handB = mixP([face[0] - 40, face[1] + 14], [kneeT[0] + 46, kneeT[1] + 4], dq);
    /* lifted: both hands grab bad1's wrist */
    const fist = [X0 + 6, Y0 - s * (432 - 196 - (st.sit || 0))];
    drawArm("tgA", sL, lifted ? [fist[0] - 22, fist[1] + 14] : handA, 0, { need: 130, reach: 250 });
    drawArm("tgB", sR, lifted ? [fist[0] + 26, fist[1] + 18] : handB, 1, { need: 130, reach: 250 });
    /* the lift shot: bad1 holds him up by the hoodie (feet well off the ground), bad2 beside */
    const b1 = { on: lifted && t < c.beat0, x: 0, y: 0, s: B1L.s, tt: t, bob: 1.3 * Math.sin(t * 1.8), head: -6, headX: -10 + 6 * once(t, c.wide + 0.2, 0.5) };
    const reachQ = E(c.wide, c.lift0, t, SMO), fistW = mixP([B1L.x - 60, B1L.y - 300], fist, reachQ);
    b1.handL = bgLoc(B1L.x, B1L.y, b1, fistW); b1.lean = -4;
    setO("gFist", lifted && t < c.beat0 && reachQ > 0.6 ? 1 : 0); setT("gFist", `translate(${f1(fist[0] + 2)} ${f1(fist[1] - 6)}) scale(1.25)`);
    BG.pose(byId("b1g"), b1); BG.pose(byId("b2g"), { on: lifted && t < c.beat0, x: 0, y: 0, s: B2L.s, tt: t + 1.3, bob: 1.3 * Math.sin(t * 1.7 + 1), head: -4, headX: -8 });
    g1h = [B1L.x, B1L.y - 700 * B1L.s];
    /* the bush shakes on the ping (he flinches) and when he is pulled out */
    const sk = once(t, c.ping, 0.3) * 0.6 + once(t, c.lift0, 0.4);
    setT("bigBush", `rotate(${f1(1.2 * sk * Math.sin(t * 45))} -90 1010)`);
    /* the beating: Tarik and bad1 are inside the fight cloud (DOM) */
    const inCloud = t >= c.beat0;
    css1("tarG", "visibility", inCloud ? "hidden" : "visible"); css1("b1g", "visibility", inCloud || !lifted ? "hidden" : "visible"); css1("b2g", "visibility", inCloud || !lifted ? "hidden" : "visible");
    ["knGw", "gFist", "phGlow"].forEach((k) => css1(k, "visibility", inCloud ? "hidden" : "visible"));
    /* v5 the beating, shot from behind their backs: their backs fill the frame, Tarik is hidden in front of them. Each punch: the
       puncher drops his shoulder and drives the arm down-forward (on the 128 BPM grid); then they straighten, dust off, walk off */
    const FB = [["b1f", -170, 1, 0], ["b2f", 300, -1, 1]];
    FB.forEach(([id, x0, dir, k]) => {
      const fo = inCloud && t < c.beatE + 0.4, wq = E(c.off0, c.beatE, t, lin), st = { on: fo, x: x0 + dir * -1300 * wq, y: 1080, s: 1.15, tt: t, bob: 0, lean: 0, head: 0 };
      /* the punch: wind up (the fist high over the shoulder) → drive down-forward on the hit → recover */
      let wind = 0, drv = 0; c.hits.forEach((h, j) => { if (j % 2 !== k) return; wind = Math.max(wind, E(h - 0.2, h - 0.06, t, SMO) * (1 - E(h - 0.06, h, t, lin))); drv = Math.max(drv, E(h - 0.06, h, t, lin) * (1 - E(h + 0.08, h + 0.3, t, SMO))); });
      st.lean = dir * (10 * drv - 5 * wind); st.y += 50 * drv; st.x += dir * 40 * drv;
      const hr = mixP(mixP([240, 470], [290, 150], wind), [175, 420], drv); st.handR = dir > 0 ? hr : [340 - hr[0], hr[1]]; st.handL = dir > 0 ? [110, 470] : [230, 470];
      if (dir < 0) { st.handL = st.handR; st.handR = [230, 470]; }
      if (t >= c.dust0 && t < c.off0) { const r = Math.sin((t - c.dust0) * 34); st.handL = [150 + 12 * r, 420]; st.handR = [190 - 12 * r, 420]; st.bob = 4 * Math.abs(r); }
      if (wq > 0 && wq < 1) { st.legL = 16 * Math.sin(wq * Math.PI * 3); st.legR = -st.legL; st.bob = 6 * Math.abs(Math.sin(wq * Math.PI * 3)); }
      BG.pose(byId(id), st); });
    ["tgA", "tgB", "phG", "bagG"].forEach((k) => css1(k, "visibility", inCloud ? "hidden" : "visible"));
  }

  /* ================= the trg ================= */
  function poseSq(t, C0) {
    W.SETX.poseSquare(t);
    /* v6: TOP-DOWN first: on his back (legs out, arms at his sides, eyes shut) → the eyes open slowly (a crack, a hold, open), blink,
       blink, a look around → he curls up on his side (the upper body drops onto the knees, the legs fold up into the knees, the arms come in)
       while the camera pulls out; then as v5: curled up, shaking like he's cold, flinching at each flash */
    const fl = c.flashes.reduce((a, x) => Math.max(a, once(t, x, 0.3)), 0), tk = E(c.tuck0, c.tuck1, t, SMO);
    const shake = (1.6 * Math.sin(t * 47) + 1.1 * Math.sin(t * 31)) * tk;
    css1("qRot", "transform", `translate(${f1(shake * 0.6)}px,${f1(0.5 * Math.sin(t * 39) * tk)}px) rotate(${(-90 + 8 * tk + 0.5 * Math.sin(t * 43) * tk - 2 * fl).toFixed(2)}deg)`);
    setO("tdP", (1 - E(c.dis0, c.dis1, t, SMO)).toFixed(3)); setO("tdShE", (1 - tk * 0.6).toFixed(3));
    const opn = E(c.wake0, c.wake0 + 0.35, t, SMO) * 0.45 + E(c.wake0 + 0.75, c.wake0 + 1.05, t, SMO) * 0.55;   /* 0 shut → 0.45 a crack (hold) → 1 open */
    const bl = c.blinks.reduce((a, x) => Math.max(a, E(x - 0.05, x, t, lin) * (1 - E(x + 0.07, x + 0.13, t, lin))), 0), lc = Math.max(1 - opn, bl);
    { const yu = 92 + 16 * lc, yd = 121 - 13 * lc; setA("lqU", "height", f1(16 * lc)); setA("lqUb", "height", f1(16 * lc)); setA("lqD", "y", f1(yd)); setA("lqD", "height", f1(13 * lc)); setA("lqDb", "y", f1(yd)); setA("lqDb", "height", f1(13 * lc));
      setA("lqE", "d", lc > 0.04 ? `M48 ${f1(yu)} Q60 ${f1(yu + 3)} 72 ${f1(yu)} M88 ${f1(yu)} Q100 ${f1(yu + 3)} 112 ${f1(yu)}` : "M0 0"); }
    const lookA = t < c.blinks[1] + 0.15 ? 0 : 7 * Math.sin(Math.min(Math.PI * 1.5, (t - c.blinks[1] - 0.15) * 5.2));   /* after the 2nd blink: a look to one side, then the other */
    const st = { on: true, x: 0, sit: SITF * tk, noLegs: 0, noL: 1, noR: 1, bob: tk < 1 ? 1.4 * Math.sin(t * 2.4) * (1 - tk) : 0, look: lerp(lookA, 6, tk), lookY: lerp(opn > 0.5 ? -4 : 0, -2, tk), head: lerp(5, -4 - 3 * fl, tk),
      mood: t < c.blinks[1] + 0.15 ? "sad" : "scared", bags: 0, lean: 4 * tk, headX: 0, legL: -5 * (1 - tk), legR: 5 * (1 - tk), blink: 0 };
    if (tk >= 1) st.blink = blink(t, 1.3);
    if (t >= c.nije) Object.assign(st, { mood: "disappointed", look: 3, lookY: 3 });
    P2.pose(byId("tarQ"), st);
    { const bx = byId("tarQ"), lg = bx && bx.querySelector(".legs"), ls = bx && bx.querySelector(".lshad"), lv = (1 - E(c.tuck0 + 0.16, c.tuck0 + 0.26, t, lin)).toFixed(2);
      if (lg) lg.setAttribute("opacity", lv); if (ls) ls.setAttribute("opacity", 0); }
    setO("knQ", E(c.tuck0 + 0.12, c.tuck0 + 0.2, t, lin).toFixed(2)); setT("knQ", `translate(0 0) scale(1 ${(0.35 + 0.65 * tk).toFixed(3)})`);
    const sL = shoulder(QP.x, QP.y, 1, st, 0), sR = shoulder(QP.x, QP.y, 1, st, 1);
    drawArm("qA", sL, mixP([QP.x - 70, QP.y - 84], [QP.x - 34, QP.y - 92], tk), 0, { need: lerp(100, 140, tk), reach: 220, sleeve: -0.01 });
    drawArm("qB", sR, mixP([QP.x + 70, QP.y - 84], [QP.x + 40, QP.y - 86], tk), 1, { need: lerp(100, 140, tk), reach: 220, sleeve: -0.01 });
    /* the bystanders: they walk in one by one, stop, lift the phone, photos (flash + shutter); the first one then films (REC) */
    BY.forEach(([id, L, x1, x0, mood], k) => {
      const t0 = c.by[k], wq = E(t0, t0 + 0.8, t, (u) => 1 - (1 - u) * (1 - u)), on = t >= t0, up = E(t0 + 0.8, t0 + 1.05, t, SMO);
      const x = lerp(x0, x1, wq), mv = wq > 0 && wq < 1, side = x1 < 0 ? 1 : 0, ph = wq * Math.PI * 4;
      const ps = { on, x: x - x1, noL: side === 0 ? 1 : 0, noR: side === 1 ? 1 : 0, bob: mv ? 5 * Math.abs(Math.sin(ph)) : 0.8 * Math.sin(t * 1.5 + k), legL: mv ? 16 * Math.sin(ph) : 0, legR: mv ? -16 * Math.sin(ph) : 0, blink: blink(t, 0.4 + k * 0.7), look: x1 < 0 ? 6 : -6, lookY: 6, mood, head: x1 < 0 ? 4 : -4 };
      P2.pose(byId(id), ps);
      const sh = shoulder(x1, 640, 1, ps, side), dir = x1 < 0 ? 1 : -1;
      const top = k % 2 ? [x1 + dir * 12, 640 - 432 - 10 + 3 * Math.sin(t * 2 + k)] : [sh[0] + dir * 44, sh[1] - 64 + 3 * Math.sin(t * 2 + k)];   /* the later two hold the phone up over their own heads */
      const hand = mixP([sh[0] + dir * 8, sh[1] + 110], top, up);
      drawArm(id + "A", sh, hand, side, { off: !on, need: 120, reach: 200, sleeve: -0.5 });
      css1(id + "P", "visibility", on ? "visible" : "hidden");
      setT(id + "P", `translate(${f1(hand[0] + dir * 6)} ${f1(hand[1] - 34 * up + 10 * (1 - up))}) rotate(${f1(dir * 8 * up + (1 - up) * 70 * dir)})`);
      setO(id + "PF", FBY[k].some((x) => t >= t0 + x && t < t0 + x + 0.1) ? 1 : 0);
      setO(id + "PR", k === 0 && t >= c.rec0 && Math.sin(t * 9) > -0.3 ? 1 : 0);
    });
  }

  /* ================= bubbles (dialogue only) ================= */
  const Bb = (id, who, lines, end, o) => Object.assign({ who, a: LS(id) - 0.05, b: Math.min(LE(id) + 0.2, end - 0.02), lines, at: LS(id) + 0.3 }, o);
  const bubbles = [
    Bb("e4t1", "tar", ["Dvadeset četiri sata.", "Ne spavam."], LS("e4n6")),
    Bb("e4k1", "kl", ["Ja idem."], LS("e4t12") - 0.05),
    Bb("e4t12", "tar", ["NEEE, gdje ćeš?!"], c.liveEnd),
    Bb("e4t13", "tar", ["Bježim!"], c.jumpE, { top: 1060 }),
    Bb("e4b9", "b1d", ["Dobar dan.", "Gdje je Tarik?"], LS("e4m3") - 0.02, { top: 300 }), Bb("e4m3", "ma", ["Nema ga."], c.closeB), Bb("e4b12", "b1d", ["Nema?"], c.go),
    Bb("e4b13", "b2n", ["A tu si."], c.wide, { top: 340 }),
    Bb("e4b11", "b1g", ["Nije ti to trebalo."], c.beat0, { top: 330 }),
    Bb("e4t11", "eye", ["Ovo im nije trebalo."], c.card, { top: 1530 }),
  ];
  const heads = {
    tar: () => ({ Zl: 985, x: tarX, y: TH.y - 432 + 40 + tarY }),
    kl: () => ({ Zl: 990, x: klX, y: 640 - 432 + 106 - 40 }),
    b1d: () => ({ Zl: 1300, x: b1h[0], y: b1h[1] }),
    ma: () => ({ Zl: 1300, x: mamaX, y: mamaY - 432 + 40 }),
    b1g: () => ({ Zl: 1000, x: g1h[0], y: g1h[1] }),
    b2n: () => ({ Zl: 1060, x: n2h[0], y: n2h[1] }),
    eye: (t) => { const C0 = shot(t).C, k = 1000 / (1000 - C0.z); return { Zl: 1000, x: C0.x, y: C0.y + (1180 - 960) / k }; },
  };

  /* ================= screen-fixed DOM: the phone frame, the tint, the black, the notification, the fight cloud, the eyes ================= */
  let D = {};
  const STAR = (r1, r2, n = 8) => Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? r2 : r1; return `${f1(r * Math.cos(a))},${f1(r * Math.sin(a))}`; }).join(" ");
  const POP = ["#FFD23F", "#FF4F5A", "#3FC1FF", "#FF8C2B", "#B86BFF"];
  function init() {
    const bub = byId("bub");
    const eyeL = Object.assign({}, TB);
    const limb = (id, sleeve, end) => `<g id="${id}"><path d="M0 0 L120 0" stroke="${sleeve}" stroke-width="44" stroke-linecap="round"/>${end}</g>`;
    bub.insertAdjacentHTML("beforebegin", `
      <div id="ntint" data-layout-ignore style="position:absolute;inset:0;z-index:49;pointer-events:none;opacity:0;background:#1B2450;mix-blend-mode:multiply"></div>
      <div id="mtint" data-layout-ignore style="position:absolute;inset:0;z-index:49;pointer-events:none;opacity:0;background:linear-gradient(180deg,rgba(255,190,140,.22),rgba(255,220,170,.08) 50%,rgba(60,70,120,.12))"></div>
      <div id="bdark" data-layout-ignore style="position:absolute;inset:0;z-index:50;pointer-events:none;opacity:0;background:radial-gradient(ellipse 60% 40% at 45% 45%,rgba(8,8,22,.42),rgba(4,4,14,.72))"></div>
      <svg id="bcl" data-layout-ignore width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;z-index:51;pointer-events:none;display:none">
        <g id="bclG">
          ${[0, 1, 2, 3, 4].map((i) => `<g id="bp${i}" opacity="0"><polygon points="${STAR(110, 50, 9)}" fill="${POP[i]}" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><polygon points="${STAR(56, 26, 9)}" fill="#FFF8E0"/></g>`).join("")}
          ${limb("lb0", "#1D1D21", `<circle cx="128" cy="0" r="30" fill="#D9A27C"/>`)}${limb("lb1", "#2C2C33", `<circle cx="128" cy="0" r="30" fill="#B98058"/>`)}
          ${limb("lb2", "#E8742E", `<circle cx="126" cy="0" r="20" fill="#E4AE84"/>`)}${limb("lb3", "#2E3A5C", `<ellipse cx="130" cy="0" rx="34" ry="18" fill="#1c1c1c"/>`)}${limb("lb4", "#E8742E", `<circle cx="126" cy="0" r="20" fill="#E4AE84"/>`)}
          ${Array.from({ length: 11 }, (_, i) => `<circle id="cc${i}" r="100" fill="${i % 3 ? "#D6D0C6" : "#C2BBAF"}" stroke="#6E675E" stroke-width="6"/>`).join("")}
          ${[0, 1, 2, 3].map((i) => `<g id="cs${i}"><polygon points="${STAR(26, 11, 5)}" fill="#FFE36A" stroke="#141414" stroke-width="4" stroke-linejoin="round"/></g>`).join("")}
        </g></svg>
      <div id="pflash" data-layout-ignore style="position:absolute;inset:0;z-index:52;pointer-events:none;opacity:0;background:#FFFFFF"></div>
      <svg id="shoeS" data-layout-ignore width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;z-index:48;pointer-events:none;display:none"><defs><filter id="shoeMB" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur id="shoeMBg" stdDeviation="0 0"/></filter><radialGradient id="shoeSh"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><ellipse id="shoeSd" cx="0" cy="0" rx="150" ry="30" fill="url(#shoeSh)" opacity="0"/><g id="shoeBl" filter="url(#shoeMB)"><g id="shoeG"><path d="M-110 20 Q-112 -30 -70 -40 L-10 -44 Q20 -70 60 -60 Q100 -40 112 0 L112 22 Z" fill="#E8742E"/><path d="M-118 18 H118 Q120 40 100 44 H-104 Q-122 40 -118 18Z" fill="#F4F1EA"/><path d="M-40 -42 L-30 -20 M-14 -46 L-4 -22 M12 -50 L20 -26" stroke="#F4F1EA" stroke-width="7" stroke-linecap="round"/><path d="M-118 38 H118" stroke="#C9C4B8" stroke-width="6"/></g></g></svg>
      <svg id="pshS" data-layout-ignore width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;z-index:51;pointer-events:none;display:none">${Array.from({ length: 9 }, (_, i) => `<polygon id="psh${i}" points="0,-22 14,10 -12,16" fill="#DCEBF5" stroke="#8FB8D0" stroke-width="3"/>`).join("")}</svg>
      <div id="povf" data-layout-ignore style="position:absolute;inset:0;z-index:52;pointer-events:none;opacity:0;border:22px solid #0b0b0b;border-radius:78px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.10),inset 0 0 80px rgba(0,0,0,.25)"></div>
      <div id="ntf" data-layout-ignore style="position:absolute;left:70px;right:70px;top:290px;z-index:56;visibility:hidden;border-radius:38px;background:rgba(250,248,242,.97);box-shadow:0 24px 60px rgba(0,0,0,.45);padding:30px 34px;display:flex;gap:26px;align-items:center;font-family:'Plus Jakarta Sans',sans-serif;color:#141414">
        <div style="flex:none;width:96px;height:96px;border-radius:24px;background:#2F8A4E;display:flex;align-items:center;justify-content:center"><svg width="58" height="52" viewBox="0 0 58 52"><path d="M29 2C14 2 2 11 2 23c0 7 4 13 10 17l-3 10 12-7c3 1 5 1 8 1 15 0 27-9 27-21S44 2 29 2Z" fill="#fff"/></svg></div>
        <div style="flex:1;min-width:0"><div style="font:800 46px/1.1 'Plus Jakarta Sans';letter-spacing:-.5px">mama</div><div style="font:600 46px/1.2 'Plus Jakarta Sans';letter-spacing:-.4px;color:#333;margin-top:6px">gdje si ti???</div></div>
        <div style="flex:none;align-self:flex-start;font:600 30px/1 'Plus Jakarta Sans';color:#888">sad</div></div>
      <div id="blk" data-layout-ignore style="position:absolute;inset:0;z-index:57;pointer-events:none;opacity:0;background:#050506"></div>
      <div id="eyeW" data-layout-ignore style="position:absolute;inset:0;z-index:53;overflow:hidden;display:none;background:#1a1714">
        <div id="eyeS" style="position:absolute;left:0;top:0;width:160px;height:440px;transform-origin:0 0">${P2.el("tEye", eyeL, 80, 432).replace('class="pp"', 'class="pp" style="position:absolute;left:0;top:0"').replace(/style="left:0px;top:0px"/, 'style="position:absolute;left:0;top:0"')}</div>
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 55% at 50% 42%,rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 70%,rgba(0,0,0,.92) 100%)"></div>
        <div style="position:absolute;inset:0;background:#2A3560;mix-blend-mode:multiply;opacity:.55"></div>
        <div id="eyeF" style="position:absolute;inset:0;background:#050506;opacity:1"></div></div>`);
    ["ntint", "mtint", "bdark", "bcl", "pflash", "shoeS", "pshS", "povf", "ntf", "blk", "eyeW", "eyeS", "eyeF"].forEach((k) => { D[k] = byId(k); });
    window.__frameHooks = (window.__frameHooks || []).concat([poseDom]);
  }
  function poseCloud(t) {
    const on = inW(t, c.beat0, c.beatE + 0.35); css1(D.bcl, "display", on ? "block" : "none"); if (!on) return;
    const C0 = shot(t).C, k = 1000 / (1000 - C0.z), cx = 540 + k * (LX + 60 - C0.x), cy = 960 + k * (LY - 260 - C0.y);
    const grow = E(c.beat0, c.beat0 + 0.15, t, eb), fade = 1 - E(c.beatE, c.beatE + 0.3, t, lin);
    setA("bclG", "transform", `translate(${f1(cx)} ${f1(cy)}) scale(${Math.max(0.01, grow).toFixed(3)})`); setA("bclG", "opacity", fade.toFixed(2));
    for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + 0.4 * Math.sin(t * 3), R = i < 8 ? 150 : 40, r = (i < 8 ? 105 : 120) * (1 + 0.13 * Math.sin(t * 23 + i * 1.7));
      setA(`cc${i}`, "cx", f1(R * Math.cos(a) * 1.25 + (i >= 8 ? (i - 9) * 70 : 0))); setA(`cc${i}`, "cy", f1(R * Math.sin(a) * 0.85)); setA(`cc${i}`, "r", f1(r)); }
    const fr = Math.floor((t - c.beat0) / 0.16);
    for (let i = 0; i < 5; i++) { const a = (hsh(fr, i) * 2 - 1) * Math.PI + i * 1.26, r = 170 + 40 * hsh(fr + 3, i), out = 0.7 + 0.5 * hsh(fr, i + 7);
      setA(`lb${i}`, "transform", `rotate(${f1(a * 180 / Math.PI)}) translate(${f1(r - 120 + 50 * out)} 0)`); }
    for (let i = 0; i < 4; i++) { const a = t * 6 + i * Math.PI / 2; setA(`cs${i}`, "transform", `translate(${f1(260 * Math.cos(a))} ${f1(-60 + 160 * Math.sin(a))}) rotate(${f1(t * 300 + i * 40)})`); }
    for (let i = 0; i < 5; i++) { const hs = c.hits.filter((_, j) => j % 5 === i), h = hs.find((x) => t >= x && t < x + 0.2);
      setA(`bp${i}`, "opacity", h != null ? 1 : 0); if (h != null) { const q = (t - h) / 0.2, j = c.hits.indexOf(h); setA(`bp${i}`, "transform", `translate(${f1((hsh(j, 1) - 0.5) * 460)} ${f1((hsh(j, 2) - 0.5) * 330)}) scale(${f1(0.4 + 0.9 * eo(Math.min(1, q * 2)))}) rotate(${f1(hsh(j, 3) * 40)})`); } }
  }
  function poseDom(t) {
    css1(D.povf, "opacity", isPov(t) ? "1" : "0");
    css1(D.ntint, "opacity", (inW(t, c.bush, c.trg) ? 0.3 : 0).toFixed(2));
    css1(D.mtint, "opacity", t >= c.trg && t < c.boom ? "1" : "0");
    css1(D.ntf, "visibility", inW(t, c.ping, c.back0 + 0.4) ? "visible" : "hidden");   /* v6: the banner lands on the ping's onset */
    if (inW(t, c.ping, c.back0 + 0.4)) { const q = E(c.ping, c.ping + 0.2, t, (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2)); css1(D.ntf, "transform", `translateY(${f1(-40 * (1 - q))}px) scale(${(0.9 + 0.1 * q).toFixed(3)})`); }
    /* the beating: the background darkens (not fully); the fight cloud */
    css1(D.bdark, "opacity", (E(c.beat0, c.beat0 + 0.15, t, lin) * (1 - E(c.beatE, c.beatE + 0.3, t, lin))).toFixed(2));
    css1(D.bcl, "display", "none");
    /* each punch: a 2-frame flash (white, every other one warm) */
    const fh = c.hits.findIndex((h) => t >= h && t < h + 0.067); css1(D.pflash, "opacity", fh >= 0 ? (fh % 2 ? "0.55" : "0.8") : "0"); css1(D.pflash, "background", fh % 2 ? "#FFD23F" : "#FFFFFF");
    /* v6 the sneaker: UNDER the night tint + the beating's darkening (z 48, the same grade as the scene); it arcs up out of the pile toward
       the camera spinning (two turns, slowing), hits the grass, one small bounce, rolls/rocks to a stop on its sole; motion blur while it flies */
    const shOn = t >= c.shoe && t < c.trg; css1(D.shoeS, "display", shOn ? "block" : "none");
    if (shOn) { const sp = (tt) => { const T0 = c.shoe, T1 = c.shoeL, T2 = c.shoeB, T3 = c.shoeB + 0.55;
        if (tt < T1) { const u = (tt - T0) / (T1 - T0); return [lerp(560, 760, u), lerp(930, 1590, u) - 470 * Math.sin(Math.PI * u) * (1 - 0.15 * u), 720 * (1 - (1 - u) * (1 - u)) - 25, lerp(0.55, 1.6, u), 1590 + 0 * u, u]; }
        if (tt < T2) { const u = (tt - T1) / (T2 - T1); return [lerp(760, 812, u), 1590 - 46 * Math.sin(Math.PI * u), 695 + 50 * u, 1.6, 1590, 1]; }
        const u = clamp((tt - T2) / (T3 - T2)), e = 1 - (1 - u) * (1 - u); return [lerp(812, 862, e), 1590, 745 + 15 * Math.sin(u * Math.PI * 2.2) * (1 - u) - 25 * e + 0, 1.6, 1590, 1]; };
      const [x, y, r, sc, gy, uq] = sp(t), [x0, y0] = sp(Math.max(c.shoe, t - 1 / 30)), vx = Math.abs(x - x0), vy = Math.abs(y - y0);
      setA("shoeG", "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${sc.toFixed(3)})`);
      setA("shoeMBg", "stdDeviation", `${(Math.min(14, vx * 0.35)).toFixed(1)} ${(Math.min(14, vy * 0.35)).toFixed(1)}`);
      const gyL = lerp(1180, gy, uq), hgt = clamp((gyL - y) / 500);   /* the shadow on the grass: under the shoe, darker + tighter as it comes down */
      setA("shoeSd", "transform", `translate(${f1(x)} ${f1(gyL + 44 * sc)}) scale(${(sc * (1 - 0.45 * hgt)).toFixed(3)})`); setA("shoeSd", "opacity", (0.25 + 0.75 * (1 - hgt)) * Math.min(1, (t - c.shoe) / 0.1)); }
    /* the photo shatters below the frame: shards fly up from the bottom edge */
    const ps = t - (c.skPh + 0.3), psOn = ps >= 0 && ps < 0.6; css1(D.pshS, "display", psOn ? "block" : "none");
    if (psOn) for (let i = 0; i < 9; i++) { const vx = (hsh(i, 4) - 0.5) * 900, vy = -900 - 700 * hsh(i, 6); setA(`psh${i}`, "transform", `translate(${f1(540 + (i - 4) * 30 + vx * ps)} ${f1(1960 + vy * ps + 2600 * ps * ps)}) rotate(${f1(ps * 900 * (hsh(i, 8) - 0.5))}) scale(${f1(1.4 + hsh(i, 2))})`); }
    /* the black: fade to black after the fight, a SLOW fade in to the trg (1.1 s); a HARD cut to black on the boom; the eyes fade up */
    const bk = inW(t, c.beatE, c.trg) ? E(c.beatE, c.beatE + 0.3, t, lin) : t >= c.trg && t < c.trg + 1.1 ? 1 - E(c.trg, c.trg + 1.1, t, SMO) : t >= c.boom && t < c.eyes ? 1 : 0;
    css1(D.blk, "opacity", clamp(bk).toFixed(2));
    const on = t >= c.eyes && t < c.filmEnd + 1; css1(D.eyeW, "display", on ? "block" : "none"); if (!on) return;
    css1(D.eyeF, "opacity", (1 - E(c.eyes, c.eyes + 0.55, t, SMO)).toFixed(2));
    const k = 7.2 + 0.9 * E(c.eyes, c.card, t, lin);
    css1(D.eyeS, "transform", `translate(${f1(540 - 80 * k)}px,${f1(880 - 108 * k)}px) scale(${k.toFixed(3)},${(k * 0.93).toFixed(3)})`);
    /* he shakes his head slowly (no… no…), then the cold stare */
    const sh = inW(t, c.eyes, LS("e4t11")) ? 7 * Math.sin((t - c.eyes) * Math.PI * 2 * 1.4) * (1 - E(c.eyes, LS("e4t11"), t, lin) * 0.6) : 0;
    P2.pose(byId("tEye"), { on: true, mood: "menaceX", look: -sh * 0.4, lookY: -5, blink: inW(t, LE("e4t11") + 0.25, LE("e4t11") + 0.35) ? 1 : 0, bags: 0, head: sh, headX: sh * 0.6 });
  }

  return { sets: [basement, nightExt, ext, bushSet, square], shot, sharp: CUTS.map((x) => [x - 0.02, x + 0.2]), bubbles, heads, init, pose: { basement: poseBasement, night4: poseNight, ext4: poseExt, bush4: poseBush, square: poseSq } };
};

/* ================================================================ PART 3: THE DOM LAYER (the counter, the live chat, the stamp, the end card) ================================================================ */
window.Z.film = function (tl) {
  const Z = window.Z, c = Z.T.cues, S = Z.series, M = Z.money, L = S.labels, IR = { immediateRender: false };
  const day = (n) => ["day", L.day, `${n}/${S.days}`], debt = (n, lab = L.debt) => ["debt", lab, `${HUD.fmt(n)} KM`], view = (n) => ["view", "UŽIVO", HUD.fmt(n)];
  const daySet = (t, a, b) => HUD.count(tl, t - 0.012, "day", a, b, 0.01, L.day, `/${S.days}`);
  const dcount = (t, a, b, d = 0.45, lab = L.debt) => HUD.count(tl, t, "debt", a, b, d, lab);
  const vcount = (t, a, b, d = 0.4) => HUD.count(tl, t, "view", a, b, d, "UŽIVO", "");
  const pop = (t) => { tl.fromTo("#hudbar", { scale: 1 }, { scale: 1.14, duration: 0.07, ease: "power2.out", ...IR }, t); tl.fromTo("#hudbar", { scale: 1.14 }, { scale: 1, duration: 0.2, ease: "back.out(2.4)", ...IR }, t + 0.07); };
  HUD.whole = true;
  HUD.mount();
  document.head.appendChild(Object.assign(document.createElement("style"), { textContent: `#lvV,#lvT{display:none!important} #lvK{top:404px!important}` }));
  HUD.recap2(tl, c.rec, c.recOut, Object.assign({ stampAt: c.stamp }, Z.recap));
  HUD.bar(tl, c.hud, [day(8), debt(M.d0)]); HUD.count(tl, c.hud, "debt", M.d0 - 0.001, M.d0, 0.01, L.debt); HUD.count(tl, c.hud, "day", 7.999, 8, 0.01, L.day, `/${S.days}`);
  dcount(c.coin0 + 0.28, M.d0, M.tips, c.coin1 - c.coin0);
  c.days.forEach((t, k) => { daySet(t, 8 + k, 9 + k); dcount(t + 0.04, M.tips - 400 * k, M.tips - 400 * (k + 1), 0.5); });
  daySet(c.night, 10, 11);
  /* the live: + the viewers cell (one clean bar) */
  HUD.barSwap(tl, c.live - 0.02, [day(11), debt(M.d10), view(4)]); vcount(c.live + 0.06, 0, 4, 0.3);
  tl.fromTo("#hc-view", { scale: 1 }, { keyframes: [{ scale: 1.35 }, { scale: 1 }], duration: 0.4, ease: "none", ...IR }, c.look4 + 0.15);
  /* the day: cuts + small tips → 3.600 by 15:00 */
  dcount(c.cuts0 + 0.2, M.d10, 3930, 1.2); dcount(c.tip2, 3930, 3790, 1.0); dcount(c.h15 - 0.3, 3790, M.fali, 0.6);
  vcount(c.h15, 4, 38, 0.35); vcount(c.walk0, 38, 2, 0.7);
  /* the live ends: the bar loses the viewers; FALI */
  HUD.barSwap(tl, c.liveEnd, [day(11), debt(M.fali)]); dcount(c.liveEnd + 0.08, M.fali, M.fali, 0.01);
  pop(c.d36); dcount(c.d36 + 0.07, M.fali, M.fali, 0.01, "FALI");
  /* DAN 14 at the door; the garages the same night */
  HUD.barSwap(tl, c.door, [day(14), debt(M.fali)]); daySet(c.door + 0.08, 14, 14); dcount(c.door + 0.08, M.fali, M.fali, 0.01);
  tl.fromTo("#hudbar", { opacity: 1 }, { opacity: 0, duration: 0.05, ...IR }, c.beat0);
  /* the trg: DAN 15/14 · DUG 3.600 KM · NIJE VRAĆENO */
  HUD.bar(tl, c.trgB + 0.9, [day(15), debt(M.fali)]); daySet(c.trgB + 0.92, 15, 15); dcount(c.trgB + 0.92, M.fali, M.fali, 0.01);   /* v6: after the top-down wake */
  tl.fromTo("#hudbar", { opacity: 1 }, { opacity: 0, duration: 0.02, ...IR }, c.boom);
  const root = document.getElementById("root");
  root.insertAdjacentHTML("beforeend", `<div id="nije" data-layout-ignore style="position:absolute;left:0;right:0;top:330px;z-index:61;text-align:center;pointer-events:none"><span id="nijeS" style="display:inline-block;padding:16px 34px;border:10px solid #C8343B;border-radius:28px;color:#C8343B;background:rgba(251,248,240,.92);font:800 92px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px;opacity:0;box-shadow:0 20px 50px rgba(0,0,0,.35)">NIJE VRAĆENO</span></div>`);
  tl.set("#nijeS", { opacity: 0, scale: 2.8, rotation: -16 }, 0); tl.set("#nijeS", { opacity: 1 }, c.nije);
  tl.fromTo("#nijeS", { scale: 2.8, rotation: -16 }, { scale: 1, rotation: -6, duration: 0.14, ease: "power3.in", ...IR }, c.nije);
  tl.fromTo("#cam", { x: 0, y: 0 }, { keyframes: [{ x: -18, y: 11 }, { x: 14, y: -12 }, { x: -9, y: 7 }, { x: 4, y: -3 }, { x: 0, y: 0 }], duration: 0.3, ease: "none", ...IR }, c.nije + 0.14);
  tl.fromTo("#nijeS", { opacity: 1 }, { opacity: 0, duration: 0.02, ...IR }, c.boom);
  /* the live overlay (chat + LIVE + the clock): through the phone only */
  LiveHUD.mount({ on: [c.live, c.liveEnd], viewers: [[0, 0]], tips: [[0, 0]], hearts: [[c.live, 0], [c.h15, 0.8], [c.die, 0]],
    clock: [[c.live, "00:00"], [c.cuts0, "07:00"], [c.cl2, "11:00"], [c.cl3, "13:00"], [c.h15, "15:00"]],
    msgs: Z.chat(c), hide: [[c.liveEnd, 999]] });
  /* the end card: SEZONA 1 GOTOVA */
  root.insertAdjacentHTML("beforeend", `<div id="endg" data-layout-ignore style="position:absolute;inset:0;z-index:70;opacity:0;pointer-events:none;background:rgba(11,11,11,.55);-webkit-backdrop-filter:blur(22px) saturate(.85);backdrop-filter:blur(22px) saturate(.85)"></div>
    <div id="endc" data-layout-ignore style="position:absolute;left:0;right:0;top:0;height:1920px;z-index:71;opacity:0;pointer-events:none;text-align:center;color:#F2EFE6;font-family:'Plus Jakarta Sans',sans-serif">
      <div style="position:absolute;left:0;right:0;top:500px;font:800 66px/1 'Plus Jakarta Sans';letter-spacing:4px;color:#E7C266;text-shadow:0 4px 20px rgba(0,0,0,.5)">SEZONA 1 GOTOVA</div>
      <div style="position:absolute;left:100px;width:880px;top:620px;border-radius:34px;background:#FBF8F0;color:#141414;border:6px solid #141414;box-shadow:10px 10px 0 #141414;padding:40px 44px;box-sizing:border-box;font:800 72px/1.08 'Plus Jakarta Sans';letter-spacing:-2px">Šta da Tarik radi u sezoni 2?</div>
      <div style="position:absolute;left:108px;right:108px;top:980px;font:800 54px/1.2 'Plus Jakarta Sans';letter-spacing:-.6px;color:#F2EFE6;text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)">Piši u komentarima.</div></div>`);
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.card);
  tl.fromTo("#endc", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.card + 0.2);
};
