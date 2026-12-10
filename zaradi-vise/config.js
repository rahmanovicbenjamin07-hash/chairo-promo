/* config.js — THE source of truth for this film ("ulica" style: the flat street world, "…upravo si napravio Chairo").
   "Zaradi više, radi manje": built from trideset-prvi's engine (kit, world, phone, build), a new story on the winter street.
   The proof: the barber works till midnight for 140 KM; two leaks of time (calls, DMs) and two of money (a client who
   forgets, a client who wrote at midnight and went elsewhere). Chairo closes all four: 160 KM a day (+540 KM a month) and
   the evening is his. Read STYLE.md first.

     npm run build   → speaks / cuts the voice, writes timing.js, mixes assets/audio/mix.wav */
window.Z = {
  /* VOICE (v7, 2026-12-09): the owner's ElevenLabs takes (Ivan - Clear Croatian Narrator), 3 files joined into
     snimak/tts/full.mp3 and split per line (tools/split-take.mjs). v1–v6 used the edge-tts Goran stand-in. */
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },
  voices: {},

  /* THE SCRIPT (NARACIJA.md). Lines run straight into each other; each gets its own picture. No captions. */
  vo: [
    // v4 hook (owner: "at the beginning I don't get a hook… only from the half of the video you mentioned [the money]")
    { id: "v00", gap: 0.04, say: "Svaki mjesec gubiš preko osamsto maraka. Evo gdje." },
    { id: "v01", gap: 0.05, say: "Radiš od devet ujutro do ponoći." },
    { id: "v03", gap: 0.05, say: "Svaki poziv te prekine usred šišanja." },
    { id: "v04", gap: 0.05, say: "Na poruke odgovaraš do ponoći." },
    { id: "v05", gap: 0.05, say: "Mirza zaboravi termin, a ti ga čekaš pola sata." },
    { id: "v06", gap: 0.05, say: "Senad ti piše u ponoć, a ujutro je već kod drugog." },
    { id: "v07", gap: 0.05, say: "To su dva klijenta, trideset maraka manje, svaki dan." },
    { id: "v08", gap: 0.05, say: "Sa Chairom, Senad se u ponoć sam zakaže, bez poziva i poruka.", speak: "Sa Čerom, Senad se u ponoć sam zakaže, bez poziva i poruka." },
    { id: "v09", gap: 0.05, say: "Tebi ujutro samo stigne: „Novi termin.“" },
    { id: "v10", gap: 0.05, say: "A zbog Chairo obavijesti, klijenti više ne zaboravljaju termine.", speak: "A zbog Čero obavijesti, klijenti više ne zaboravljaju termine." },
    { id: "v11", gap: 0.05, say: "Sad šišaš bez prekida." },
    { id: "v12", gap: 0.05, say: "Sad su ta dva klijenta tvoja, svaki dan." },
    { id: "v13", gap: 0.05, say: "To je preko osamsto maraka više, svaki mjesec." },
    { id: "v14", gap: 0.05, say: "A zatvaraš na vrijeme, i večer je tvoja." },
    // "Chairo" is said "Čero"
    { id: "v15", gap: 0.05, say: "Više zarađuješ, manje radiš. To je Chairo.", speak: "Više zarađuješ, manje radiš. To je Čero." },
    { id: "v16", gap: 0.12, noCap: true, say: "Napiši FRIZER u komentar i dobiješ ga besplatno.", speak: "Napiši frizer u komentar i dobiješ ga besplatno." },
  ],
  speed: 1.03,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 56,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: a real recorded track, new for this film (never used before in this repo): Epidemic Sound "Musical, Loop, Jazz,
     Trumpet, Happy, Calm" (id eedee402-74a7-48cf-b57b-1325d8a43cd6, 64 s), downloaded 2026-12-08 via the Higgsfield Epidemic
     tool → source/music.wav. Fixed level (duck: 0), ~21 dB under the voice. */
  /* v7 (owner 2026-12-09): "remove the music from the video". Voice + SFX only. */
  music: null,

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter. */
  cues: (L) => {
    const c = {};
    const mx = Math.max;
    /* ---- 1. THE OPENING (measured from the reference, frame by frame at 30 fps; DON'T CHANGE) ---- */
    const F = (n) => Math.max(0, c.build + (n - 0.02) / 30);
    c.build = 0;
    c.bFacade = F(0);
    c.zoomB = F(5);
    c.bCornice = F(6);
    c.bSign = F(11);
    c.bLamps = F(11);
    c.bProps = F(14);
    c.bKenan = F(20);
    c.signIn = F(14);
    c.barIn = F(16);
    c.iconShop = F(21);
    c.push1 = F(31);
    c.chase = 0.16;

    /* ---- 2+. THE STORY ---- */
    // v01 "Radiš od devet ujutro do ponoći.": c1 in the chair, Kenan cuts; the push lands on the clock + Kenan; the clock
    // spins 9 → midnight (hour hand 450°)
    c.c1In = F(16);
    c.cut1 = 0; // set after v01's whip below (v4: Kenan stands behind the register for the hook)
    // v00 "Svaki mjesec gubiš preko osamsto maraka. Evo gdje." (the hook): the push lands on the calendar + register + Kenan
    // cutting; on "osamsto" the register counts down to "−810,00 KM" (red) and the month's working days fill red
    c.hook0 = mx(c.push1 + 0.3, L.w("v00", "osamsto") - 0.1);
    c.hookN = mx(c.hook0 + 0.45, L.w("v00", "maraka"));
    c.hookM = c.hook0 + 0.15;
    c.hookMe = mx(c.hookM + 0.5, L.w("v00", "Evo") - 0.05);
    // v01: whip to the clock (the register + calendar reset inside the whip blur)
    c.cam1 = L.s("v01") - 0.16;
    c.cut1 = c.cam1 + 0.2;
    c.spin1 = mx(c.cam1 + 0.5, L.w("v01", "devet") - 0.05);
    c.spin1e = mx(c.spin1 + 0.8, L.w("v01", "ponoći") + 0.25);
    c.cta1In = L.s("v01") + 0.1;
    c.cta1Out = L.e("v03") - 0.1;
    // v03 "Svaki poziv te prekine usred šišanja.": the camera moves over to the chair + counter phone; it rings on "poziv"
    c.cam3 = L.s("v03") - 0.2;
    c.cam2 = c.cam3; // the snow leaves with the first interior move
    c.ring3 = L.w("v03", "poziv") - 0.08;
    c.ring3e = L.e("v03") + 0.1;
    c.callRed = L.w("v03", "prekine");
    // v04 "Na poruke odgovaraš do ponoći.": night; Kenan alone at the kasa, phone up: the DM inbox (23:52), badge 0 → 37
    c.cam4 = L.s("v04") - 0.16;
    c.night4 = c.cam4 + 0.17;
    c.phone4 = L.s("v04") + 0.02;
    c.chatRed = L.w("v04", "poruke");
    c.count4 = L.w("v04", "odgovaraš");
    c.count4e = L.w("v04", "ponoći") + 0.1;
    // v5: a message sound on every DM row that pops in (same times as lib/film.js: phone4 + 0.15 → count4e, 10 rows)
    for (let i = 0; i < 10; i++) c["dm" + i] = c.phone4 + 0.15 + i * (c.count4e - (c.phone4 + 0.15)) / 9;
    // v05 "Mirza zaboravi termin, a ti ga čekaš pola sata.": the phone drops; whip home (day): Mirza on the sofa playing on
    // his phone; whip to the shop: the empty chair, Kenan waits, the clock's minute hand runs half a turn
    c.drop5 = L.s("v05") - 0.22;
    c.cam5 = L.s("v05") - 0.16;
    c.cam5b = mx(L.w("v05", "ti") - 0.2, c.cam5 + 0.8);
    c.wait5 = c.cam5b + 0.3;
    c.wait5e = L.e("v05");
    c.noshowRed = L.w("v05", "pola");
    // v06 "Senad ti piše u ponoć, a ujutro je već kod drugog.": night again at the kasa; the phone: Senad's chat; 00:12 his
    // message; Kenan dozes; on "ujutro" day comes back, 08:30, Kenan's reply, Senad: "already booked elsewhere"
    c.cam6 = L.s("v06") - 0.16;
    c.phone6 = L.s("v06") + 0.02;
    c.msg6 = L.w("v06", "piše") - 0.05;
    c.morn6 = L.w("v06", "ujutro") - 0.08;
    c.reply6 = c.morn6 + 0.3;
    c.ans6 = mx(L.w("v06", "već") - 0.05, c.reply6 + 0.45);
    c.lostRed = L.w("v06", "drugog");
    // v07 "To su dva klijenta, trideset maraka manje, svaki dan.": calendar + kasa; the board's Fade 15 KM pulses, "−30,00 KM" (red),
    // every working day of the month gets a red mark
    c.drop7 = L.s("v07") - 0.22;
    c.cam7 = L.s("v07") - 0.16;
    c.board7 = L.w("v07", "dva") - 0.05;
    c.minus7 = L.w("v07", "trideset") - 0.05;
    c.moneyRed = L.w("v07", "manje");
    c.marks7 = c.minus7 + 0.25;
    c.marks7e = L.e("v07") - 0.15;
    // v08 "Pa si napravio da klijent sam zakaže, bez poziva i poruka.": whip home at night: Senad on the sofa books himself
    // in the app (00:12): 1/3 Kenan → 2/3 Fade · 10 KM → 3/3 danas, only free times → 10:00 → Zakazano
    c.whip8 = L.s("v08") - 0.16;
    c.phone8 = c.whip8 + 0.12;
    c.stripeK = L.w("v08", "Chairom");
    c.tap8 = mx(L.w("v08", "ponoć") - 0.05, c.phone8 + 0.55);
    c.svc8 = c.tap8 + 0.2;
    c.tapS = mx(L.w("v08", "zakaže") - 0.1, c.tap8 + 0.6);
    c.roll8 = c.tapS + 0.42;
    c.tapZ = mx(L.w("v08", "poruka") - 0.05, c.roll8 + 0.55);
    c.done = c.tapZ + 0.08;
    c.callGrn = L.w("v08", "poziva");
    c.chatGrn = L.w("v08", "poruka");
    // v09 "Tebi ujutro samo stigne: „Novi termin.“": whip to the shop in the morning: Kenan cuts c2; his lock screen
    // (08:01) gets the push from 00:12; lost ✓
    c.whip9 = mx(L.s("v09") - 0.16, c.done + 0.45);
    c.lock9 = c.whip9 + 0.17;
    c.ban = mx(L.w("v09", "Novi") - 0.12, c.lock9 + 0.25);
    c.lostGrn = c.ban + 0.1;
    // v10 "A Mirzi podsjetnik, da ne zaboravi.": whip home (day): Mirza on the sofa, his lock screen: "Termin uskoro"; he
    // gets up; no-show ✓
    c.whip10 = mx(L.s("v10") - 0.16, c.ban + 0.6);
    c.lock10 = c.whip10 + 0.17;
    c.ban10 = mx(L.w("v10", "obavijesti") - 0.1, c.lock10 + 0.2);
    c.noshowGrn = c.ban10 + 0.1;
    c.up10 = mx(L.w("v10", "zaboravljaju"), c.ban10 + 0.45);
    // v11 "Sad šišaš bez prekida.": the phone drops; whip to the chair: Kenan cuts Mirza, the counter phone stays dark, the
    // clock runs smoothly through the afternoon
    c.drop11 = L.s("v11") - 0.22;
    c.cam11 = L.s("v11") - 0.16;
    // v12 "Sad su ta dva klijenta tvoja, svaki dan.": the kasa close: "+30,00 KM"; money ✓
    c.cam12 = L.s("v12") - 0.16;
    c.plus12 = L.w("v12", "dva") - 0.05;
    c.moneyGrn = L.w("v12", "tvoja");
    c.cta2In = L.s("v12") + 0.15;
    // v13 "To je preko osamsto maraka više, svaki mjesec.": calendar + kasa: "+810,00 KM" (27 working days × 30 KM), every red mark turns into a ✓
    c.cam13 = L.s("v13") - 0.12;
    c.plus13 = L.w("v13", "osamsto") - 0.05;
    c.marks13 = c.plus13 + 0.3;
    c.marks13e = L.e("v13") - 0.25;
    c.cta2Out = L.e("v13") - 0.1;
    // v14 "A zatvaraš na vrijeme, i večer je tvoja.": whip to the street: the shutter comes down in daylight, the padlock,
    // Kenan walks off; shop ✓
    c.cam14 = L.s("v14") - 0.16;
    c.shut14 = c.cam14 + 0.4;
    c.lockClick = c.shut14 + 0.55;
    c.shopGrn = L.w("v14", "večer");
    // v15 "Više zarađuješ, manje radiš. To je Chairo." (v3: the film's promise, not "you built Chairo"): pull to the street; the bar flips into the Chairo logo on "Chairo"
    c.out = mx(L.s("v15") - 0.05, c.lockClick + 0.15);
    c.sign = L.w("v15", "Chairo") - 0.05;
    c.signFlipSnd = c.sign;

    /* ---- END (≈3 s): the blurred end screen; all end-card text at once on "Napiši" ---- */
    c.card = L.e("v15") + 0.05;
    c.cardCta = mx(L.w("v16", "Napiši") - 0.05, c.card + 0.3);
    c.cardChip = c.cardCta;
    c.cardTag = c.cardCta;
    c.filmEnd = L.e("v16") + 0.55;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat; every effect
     ≈ −6 dB under the template defaults (memory "SFX quieter"). No religious sounds (no bells). */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.2, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.26, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.2, 0.162],
    ["hook0", "key-press.mp3", 0, 0.2, 0.02],
    ["hookN", "thud.wav", 0, 0.12, 0.02],
    ["cam1", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["cut1", "clipper.mp3", 0, 0.08, 0.0, 0.6],
    ["spin1", "riser.mp3", 0, 0.1, 0.05, 1.0],
    ["cta1In", "pop.mp3", 0, 0.12, 0.12],
    ["cam3", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["ring3", "buzz-0.42.wav", 0, 0.2, 0.02],
    ["callRed", "click-soft.mp3", 0, 0.24, 0.073],
    ["cam4", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["phone4", "click-soft.mp3", 0, 0.22, 0.073],
    ["chatRed", "click-soft.mp3", 0, 0.24, 0.073],
    ...Array.from({ length: 10 }, (_, i) => ["dm" + i, "notification.mp3", 0, 0.1 + (i % 3) * 0.015, 0.05, 0.35]),
    ["cam5", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["cam5b", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["wait5", "tick.wav", 0, 0.16, 0.02],
    ["noshowRed", "click-soft.mp3", 0, 0.24, 0.073],
    ["cam6", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["msg6", "notification.mp3", 0, 0.18, 0.05],
    ["reply6", "click-soft.mp3", 0, 0.2, 0.073],
    ["ans6", "pop.mp3", 0, 0.18, 0.12],
    ["lostRed", "thud.wav", 0, 0.12, 0.02],
    ["cam7", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["board7", "pop.mp3", 0, 0.14, 0.12],
    ["minus7", "key-press.mp3", 0, 0.2, 0.02],
    ["moneyRed", "click-soft.mp3", 0, 0.24, 0.073],
    ["whip8", "whoosh-short.mp3", 0.1, 0.24, 0.162],
    ["tap8", "click-soft.mp3", 0, 0.24, 0.073],
    ["tapS", "click-soft.mp3", 0, 0.24, 0.073],
    ["callGrn", "sparkle.mp3", 0, 0.12, 0.1],
    ["tapZ", "click-soft.mp3", 0, 0.26, 0.073],
    ["done", "sparkle.mp3", 0, 0.15, 0.1],
    ["whip9", "whoosh-short.mp3", 0.1, 0.24, 0.162],
    ["ban", "notification.mp3", 0, 0.24, 0.05],
    ["lostGrn", "haptic.wav", 0, 0.22, 0],
    ["whip10", "whoosh-short.mp3", 0.1, 0.22, 0.162],
    ["ban10", "notification.mp3", 0, 0.22, 0.05],
    ["noshowGrn", "sparkle.mp3", 0, 0.12, 0.1],
    ["cam11", "whoosh-short.mp3", 0.1, 0.2, 0.162],
    ["cam11", "clipper.mp3", 0.3, 0.08, 0.0, 0.8],
    ["cam12", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["plus12", "key-press.mp3", 0, 0.2, 0.02],
    ["moneyGrn", "sparkle.mp3", 0, 0.14, 0.1],
    ["cta2In", "pop.mp3", 0, 0.12, 0.12],
    ["cam13", "whoosh-short.mp3", 0.1, 0.14, 0.162],
    ["plus13", "sparkle.mp3", 0, 0.16, 0.1],
    ["cam14", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["shut14", "scrape.wav", 0, 0.1, 0.02, 0.55],
    ["lockClick", "key-press.mp3", 0, 0.2, 0.02],
    ["shopGrn", "sparkle.mp3", 0, 0.12, 0.1],
    ["out", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["sign", "sparkle.mp3", 0, 0.18, 0.1],
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.36, 0.25],
    ["cardCta", "pop.mp3", 0, 0.17, 0.12],
  ],
  ambience: [],
  sfxLists: [],

  /* THE FEATURE BAR: one icon per leak (the first sits on the right). red = the leak, grn = Chairo closed it (✓, drawn
     light blue: the brand colour). */
  bar: {
    icons: ["shop", "call", "chat", "noshow", "lost", "money"],
    slot: 120,
    extraIcons: {
      call: '<path d="M12 7 L17 7 L19.5 14 L16 16.5 Q18.5 22 24 24.5 L26 21 L33 23 L33 28 Q33 33 28 33 Q9 31 7 12 Q7 7 12 7Z"/>',
      noshow: '<path d="M13 7 H27 V19 H13Z"/><path d="M9 19 H31 V25 H9Z"/><path d="M13 25 V34 M27 25 V34"/>',
      lost: '<circle cx="16" cy="13" r="6"/><path d="M5 34 Q5 22 16 22 Q22 22 25 26"/><path d="M27 22 L35 30 M35 22 L27 30"/>',
    },
    states: [
      ["shop", "gold", "iconShop"],
      ["money", "red", "hookN"],
      ["call", "red", "callRed"],
      ["chat", "red", "chatRed"],
      ["noshow", "red", "noshowRed"],
      ["lost", "red", "lostRed"],
      ["money", "red", "moneyRed"],
      ["call", "grn", "callGrn"],
      ["chat", "grn", "chatGrn"],
      ["lost", "grn", "lostGrn"],
      ["noshow", "grn", "noshowGrn"],
      ["money", "grn", "moneyGrn"],
      ["shop", "grn", "shopGrn"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan at 820. c1 in the chair from the build (v01–v03); c2 in
     the chair in the morning (v09); mC = Mirza in the chair (v11). Home sofa (x −890): mH = Mirza (day, v05/v10),
     sH = Senad (night, v08). */
  cast: [["kenan", "kenan", 820, 19, true], ["c1", "c1w", 977, 16, false], ["c2", "c2w", 977, 16, false], ["mC", "mirza", 977, 16, false],
    ["mH", "mirza", -890, 11, true], ["sH", "senadw", -890, 11, false]],
  capes: ["cape1", "cape2", "cape3"],
  looks: {
    c1w: { shirt: "#2E8B57", top: "polo", acc2: "#F2EFE6", pants: "#2A2F3A", hair: "fade", hairC: "#2a1d15", skin: "#E4AE84", shoe: "#3B2A1D" },
    c2w: { shirt: "#8A9099", top: "hoodie", acc2: "#737983", pants: "#3B5B8C", hair: "short", hairC: "#3b2a1d", skin: "#F2C6A0", shoe: "#E5484D" },
    mirza: { shirt: "#E2A93B", top: "hoodie", acc2: "#C98F27", pants: "#3B5B8C", hair: "curly", hairC: "#151515", skin: "#C98B62", browC: "#151515", shoe: "#1c1c1c" },
    senadw: { shirt: "#6B4E9B", top: "hoodie", acc2: "#553C80", pants: "#2A2A2A", hair: "side", hairC: "#3b2a1d", skin: "#F2C6A0", shoe: "#1c1c1c" },
    kenan: { shirt: "#F4F4F0", hair: "short", hairC: "#1f1612", beard: "#1f1612", apron: "#8A2C2A", skin: "#E4AE84", clipper: true, browC: "#1f1612" },
  },

  /* the register (big display, lib/world.js), the leaks, the month */
  kasa: { hook: 810, idle: "15,00 KM", minus: "−30,00 KM", plus: "+30,00 KM", month: "+810,00 KM" },
  dms: { title: "Poruke", total: 37, clock: "23:52",
    rows: [["Adnan", "Imaš li sutra nešto?"], ["Edin", "Može u subotu u 10?"], ["Tarik", "Koliko je fade?"], ["Dino", "Brate jesi li tu?"], ["Faruk", "Ima li danas iza 5?"], ["Haris", "Pomjeri me na 6"], ["Emir", "Je li slobodno sutra?"], ["Amar", "Ja bih u petak"], ["Kerim", "Javi kad vidiš"], ["Nedim", "Može li brada isto?"]] },
  chat: { name: "Senad", inMsg: "Imaš li sutra termin?", inTime: "00:12", outMsg: "Imam u 10, može?", outTime: "08:30", ans: "Kasno brate, već sam se zakazao kod drugog." },

  /* LOOK + COPY (app truth: STYLE.md). brand = light blue (✓ states, the end screen) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#5FBF84" },
  winter: true,
  /* v5 (owner: "use the red as the main color"): the house + shop blues → matte reds (lib/world.js rc()); phones, bar,
     brand light blue (✓, +KM) and the glass stay */
  recolor: { "#1D3F6E": "#7A2A2A", "#15315A": "#5E1F1F", "#2F6FC4": "#B23A36", "#27548F": "#962F2C", "#24568F": "#962F2C",
    "#1b2b45": "#3E1A1A", "#7CC8F2": "#E9A097", "#4DA4DA": "#D46A5F", "#17396A": "#6A2424", "#4A8BD6": "#C9534C",
    "#2D65AA": "#B5423D", "#1F4F8C": "#8E302C", "#3A7CC6": "#C24A43", "#2F6BB3": "#A93A35", "#5B97DA": "#D7766B", "#24548F": "#8E302C",
    "#4C7BD0": "#C9554D", "#3A64B4": "#A83E38", "#3459A4": "#8F322E", "#2A4A8C": "#7A2A2A", "#4470C4": "#BF4C45", "#5F8AD6": "#D77A70",
    "#3E68BA": "#B0433D", "#355DA8": "#9A3733",
    "#4E9CCB": "#C97E74", "#6BB8E4": "#7CC79A", "#4FA3E3": "#5FB585", "#7CCBF5": "#8FD3A8", "#0E2648": "#4A1A1A" }, // v6: leftover blue trims → red rim / green band
  counterPhone: true,
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]], hi: 2 },
  calendar: { from: "DECEMBAR", to: "DECEMBAR" },
  // Senad books at 00:12 on Wednesday 9.12.; Kenan's lock screen 08:01 (push from 00:12); Mirza's at 16:00 ("Termin uskoro")
  app: { status: ["23:52", "00:12", "08:30"], lockDate: "Srijeda, 9. decembar", lockTime: "08:01" },
  push: { title: "Novi termin", body: "Senad: Fade, sri 9.12. u 10:00", app: "Chairo", when: "00:12" },
  remind: { title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00", when: "sada", lockTime: "16:00" },
  end: { l1: "Napiši", word: "FRIZER", l1b: "u komentar", l2: "i dobij aplikaciju", free: "besplatno", seatsA: "Ostalo još", seats: 27, seatsB: "besplatnih mjesta" },
  ctaMid: [{ q: "Do koliko sati ti radiš?", s: "Napiši u komentar" }, { q: "Koliko ti dnevno ode na poruke?", s: "Napiši u komentar" }],
  /* the real booking flow (lib/screens.js): one barber (Kenan) → Fade · 10 KM → Danas (Srijeda 9.12.), only free times → 10:00 */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "00:12",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 10:00", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Makaze", sub: "45 min", price: "18 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Skin fade", sub: "40 min", price: "18 KM" },
    ],
    serviceStart: 1, servicePick: 2,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "9. decembar", long: "Srijeda, 9. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "10. decembar", long: "Četvrtak, 10. decembar", phrase: ["", "sutra"] },
      { label: "Petak", sub: "11. decembar", long: "Petak, 11. decembar", phrase: ["u ", "petak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["09:30", "10:00", "12:30"],
    timesPick: ["09:30", "10:00", "12:30"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Srijeda, 9. decembar"], ["Vrijeme", "10:00 – 10:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
