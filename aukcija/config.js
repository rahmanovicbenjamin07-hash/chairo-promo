/* config.js: the source of truth for "Aukcija" v5 (2026-12-12: v4 with the spoken ending a15 „Frizeri, napišite FRIZER." cut; the
   end card itself asks for the comment („Napiši u komentare" + FRIZER + a comment bubble pointing down), on music only. v4 sources in src-v4/).
   v4 (2026-12-12: v3 with the a07 pie character redrawn as a woman, Edina, to match
   the owner's female take; v3 sources in src-v3/).
   v3 (2026-12-12: v2 + the owner's ElevenLabs voices; v2 sources in src-v2/, v1 in src-v1/).
   v2 (2026-12-12; v1 sources in src-v1/). v2 = the owner's notes: a narrator hook,
   a focus shot of Haris booking in secret, "Čekaj… neko je zakazao. Da vidimo ko." + a BIG push, a FRIZER end card, the chair icon.
   v1 header: The owner's direction: the hook is a RELATABLE moment in the
   meme shape "Kad tražiš termin za subotu, a frizer:" → the barber turns his last Saturday 17:00 into an auction.
   Look: the VAR provjera / Kviz world (drawn 2.5D multiplane, lib/people2d.js people, centred speech bubbles instead of mouths,
   the real iPhone + the real Chairo client app, a music dead stop on the comic beat, an end card ≤ 3 s).

   The loop chain:
     1. Stakes: Haris (overgrown hair) has a date: Lejla "Subota u šest? 😊". He asks Kenan "Brate, imaš šta za subotu?" → "kuca…"
     2. Question: SMASH into the auction hall: "Subota, pet sati! Počinjemo od deset eura!" → who gets 17:00?
     3. Head fake: the bids get louder and stranger (kum, parking, Nana, Mama's pie); the pie almost wins → Haris "Pet eura…?",
        the hall laughs → "Pita jednom… pita dvaput…" → the phone on the lectern buzzes → "Ne mogu prodat. Zauzeto je." (dead stop)
     4. Reveal: "KO?!" → "Pa pisalo je slobodno u Čeiru." The real app flow (he booked during the pie speech) + Kenan's push.
     5. Rehook: "Čekaj… može to sam?" Every bidder pulls a phone, the pushes stack, the hall empties. "Prodano. Svima."
     6. CTA: v5 = the end card alone (≤ 3 s, music only): „Napiši u komentare" / FRIZER / besplatno + a comment bubble ↓.
   npm run build → speaks the lines (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav */
window.Z = {
  /* ---------- 1. the voices (edge-tts stand-ins; never sr-RS; ElevenLabs only after the owner likes the film) ---------- */
  /* v3: the owner's ElevenLabs takes (website, v4, 2026-12-12 10:12–10:19), one block per voice: assets/vo-takes/raw/b1–b8 =
     the downloads, untouched; tools/split-takes.mjs cuts them into assets/vo-takes/<line id>.mp3 (+ x-*.mp3 = the extra crowd
     voices for config.clips). b1 Sara = narrator, b2 Sini = Kenan, b3 Davor = Braco, b4 Dominik = Mirza, b5 Zlata = Nana,
     b6 Slobodan = Haris, b7 Dylan = Tarik, b8 Sara (2nd take) = Edina's "Mama ti šalje pitu!". 2026-12-12 15:59: b9 Karlo = Senad
     (a03, x-bid-senad, x-har-senad), so no edge stand-in is left in the mix.
     Word times: tools/sara-words.mjs (parakeet) → assets/vo-takes/words.json. The edge stand-ins (voiceEdge + voices) stay for reference. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.22 },
  voiceEdge: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "-8Hz", lufs: -19 },
  voices: {
    kenan: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-10Hz" },         // the auctioneer: fast, sure
    kenanS: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-12Hz" },          // v2: "Čekaj… neko je zakazao. Da vidimo ko.": puzzled
    mirza: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+14Hz" },
    senad: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-16Hz" },
    braco: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+30Hz" },
    tarik: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", pitch: "+2Hz" },
    nana: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+8%", pitch: "-10Hz" },
    edin: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "-24Hz" },   // v4: Edina (drawn as a woman now; the real take is Sara)
    haris: { provider: "edge", id: "bs-BA-GoranNeural", rate: "-6%", pitch: "+22Hz" },            // the quiet one
    narr: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+24%", pitch: "+4Hz" },         // v2: the off-screen narrator (hook + CTA)
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "n01", who: "narr", gap: 0.05, say: "Kad frizeru napišeš za subotu… a on ima još samo jedan termin:" },
    { id: "a01", who: "kenan", gap: 0.15, say: "Subota, pet sati! Počinjemo od deset eura!" },
    { id: "a02", who: "mirza", gap: 0.12, say: "Dvadeset!" },
    { id: "a03", who: "senad", gap: 0.1, say: "Trideset!", tempo: 1 },   // v5.1: Karlo's take, already fast (0.64 s): not sped up
    { id: "a04", who: "braco", gap: 0.12, say: "Ja sam ti kum!" },
    { id: "a05", who: "tarik", gap: 0.3, say: "Čuvam ti parking do Nove godine!" },
    { id: "a06", who: "nana", gap: 0.15, say: "Ja sam te šišala kad si imao pet godina!" },
    { id: "a07", who: "edin", gap: 0.15, say: "Mama ti šalje pitu!" },
    { id: "a08", who: "haris", gap: 0.6, say: "Pet eura…?" },
    { id: "a09", who: "kenan", gap: 3.42, say: "Pita jednom… pita dvaput…" },
    { id: "a10", who: "kenanS", gap: 0.15, say: "Čekaj… neko je zakazao. Da vidimo ko." },
    { id: "a11", who: "braco", gap: 1.25, say: "Ma, Haris?!" },   // v3: 0.95 → 1.25 (the real a10 ends sooner after "Da": the big push keeps its v2 hold)
    { id: "a12", who: "haris", gap: 0.15, say: "Pa pisalo je slobodno u Čeiru." },
    { id: "a13", who: "braco", gap: 0.45, say: "Čekaj… može to sam?" },
    { id: "a14", who: "kenan", gap: 2.72, say: "Prodano. Svima." },
    /* v5: a15 (narrator „Frizeri, napišite FRIZER.") cut: the end card asks for the comment on its own, on music only */
  ],
  /* "KO?!": the whole hall shouts; Braco's take leads, three more voices under it (generated by tools/tts.py into assets/vo-extra) */
  clips: [
    /* v3: Mirza's + Nana's "Haris?!" and the far-off bids are cut from their ElevenLabs blocks (x-*.mp3, sped up like the lines);
       Senad's two come from Karlo's block (b9); his take is recorded hotter, so his gains are lower */
    ["koMir", "assets/vo-takes/x-har-mirza.mp3", 0.55, 0, 1.6, "atempo=1.22"],
    ["koNan", "assets/vo-takes/x-har-nana.mp3", 0.5, 0, 1.6, "atempo=1.22"],
    ["koSen", "assets/vo-takes/x-har-senad.mp3", 0.35, 0, 1.6, "atempo=1.22"],
    /* v2: the bidding goes on behind Haris while he books (far away: quiet + dull) */
    ["bg1", "assets/vo-takes/x-bid-mirza.mp3", 0.3, 0, 1.4, "lowpass=f=2600"],
    ["bg2", "assets/vo-takes/x-bid-senad.mp3", 0.15, 0, 1.4, "lowpass=f=2600"],
    ["bg3", "assets/vo-takes/x-bid-braco.mp3", 0.3, 0, 1.6, "lowpass=f=2600"],
  ],

  maxLength: 40,
  endHold: 0.45,
  fadeOut: 0.35,   // v5: 0.25 → 0.35 (no voice at the end: the music closes the film)
  endSeconds: 0,

  /* ---------- 3. music: the REAL recorded funk track; a dead stop on "Ne mogu prodat", back on "Čekaj…" ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stop: "mstop", resume: "mres", endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 0. the hook: Haris's phone, Lejla → Kenan's chat, typed, sent, "kuca…" */
    c.hook = 0;
    c.swap = -1;                                     // v2: no Lejla chat; Kenan's chat from frame 0
    c.type0 = L.w("n01", 2) - 0.05;                  // typing on "napišeš"
    c.send = L.w("n01", 5) - 0.12;                   // sent on "a on…"
    c.dots = L.w("n01", 7) - 0.05;                   // "kuca…" on "ima još samo jedan termin"
    c.smash = L.s("a01") - 0.12;
    c.hookOff = c.smash;
    /* 1. the hall: the gavel on "Subota", the hands go up */
    c.gavel1 = L.w("a01", "Subota") + 0.02;
    c.push1 = L.w("a01", "Počinjemo") - 0.1;        // the camera pushes in on Kenan
    c.mir = L.s("a02") - 0.12;
    c.sen = L.s("a03") - 0.1;
    c.bra = L.s("a04") - 0.12;
    c.gasp1 = L.e("a04") - 0.02;
    c.tar = L.s("a05") - 0.12;
    c.keys = L.w("a05", "parking") - 0.05;
    c.nan = L.s("a06") - 0.12;
    c.edi = L.s("a07") - 0.12;
    c.pie = L.w("a07", "pitu") - 0.12;              // the tea towel comes off
    c.gasp2 = L.e("a07") - 0.05;
    c.waver = L.e("a07") + 0.08;                    // Kenan, hand on heart
    c.har = L.s("a08") - 0.14;
    c.laugh = L.e("a08") + 0.02;
    /* v2: the FOCUS shot: the bidding goes on, Haris hunches over his phone and books it in secret (the real app) */
    c.focus = L.e("a08") + 0.6;
    c.glance = c.focus + 0.28;                      // a quick look up (sneaky)
    c.bg1 = c.focus + 0.1; c.bg2 = c.focus + 1.15; c.bg3 = c.focus + 2.2;
    c.phIn = c.focus + 0.55;
    c.appIn = c.phIn;
    c.tapB = c.phIn + 0.42;
    c.svc = c.tapB + 0.26;
    c.tapS = c.svc + 0.38;
    c.roll = c.tapS + 0.28;
    c.stripeT = c.roll - 0.2;
    c.tapZ = c.roll + 0.44;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.22;
    c.pita = mx(L.s("a09") - 0.14, c.phOut + 0.2);  // the gavel up
    c.buzz = L.w("a09", "dvaput") + 0.08;           // the phone on the lectern buzzes + lights up
    c.mstop = L.s("a10") - 0.08;                    // MUSIC DEAD STOP on "Čekaj…"
    c.stare = c.mstop;
    /* 2. the reveal: Kenan's lock screen, the push BIG (the hero of the frame): "Haris: Muško šišanje, sub 19.12. u 17:00" */
    c.lockIn = L.w("a10", "Da") - 0.2;
    c.p0 = c.lockIn + 0.16;
    c.zoomP = c.lockIn + 0.42;                      // the camera flies into the push
    c.ko = L.s("a11") - 0.12;
    c.lockOut = c.ko;
    c.koTurn = mx(c.ko + 0.18, L.w("a11", "Haris") - 0.06);   // v3: the heads snap to the last row ON "Haris" (the real take says "Ma," longer)
    c.koMir = L.s("a11") + 0.04; c.koNan = L.s("a11") + 0.07; c.koSen = L.s("a11") + 0.05;
    c.toHar = L.s("a12") - 0.12;
    /* 3. the rehook: everyone books */
    c.mres = L.s("a13") - 0.04;
    c.hall2 = L.s("a13") - 0.1;
    c.phones = L.w("a13", "može") - 0.05;
    c.stackIn = L.e("a13") + 0.04;
    c.pp = [1, 2, 3, 4, 5].map((i) => c.stackIn + 0.28 + (i - 1) * 0.2);
    c.stackOut = c.pp[4] + 0.72;                    // held so the names can be read
    c.empty = c.stackOut;                            // the hall empties (fly-out), Haris walks past the camera
    c.walk = c.empty + 0.12;
    c.alone = L.s("a14") - 0.2;
    c.smash2 = L.e("a14") + 0.16;                   // v5.2 (owner): he SMASHES the table with the gavel after "Svima" (was: a tink on the coffee cup)
    c.logoUp = c.smash2 + 0.17;                     // … Chairo springs up out of the hit …
    c.endCard = c.smash2 + 0.37;                    // … and the card lands round it
    c.filmEnd = c.endCard + 2.2;                    // v5: the card holds 2.2 s on music only (v4: 2.07 s under a15)
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.whooshes = [c.smash, c.mir, c.sen, c.bra, c.tar, c.nan, c.edi, c.waver, c.har, c.focus, c.pita, c.zoomP, c.ko, c.toHar, c.hall2, c.alone];
    c.flyouts = [c.empty + 0.02, c.empty + 0.2, c.empty + 0.42];
    c.taps = [c.tapB, c.tapS, c.tapZ];
    c.dones = [c.done];
    c.pings = c.pp;
    c.keysT = [c.type0 + 0.04, c.type0 + 0.16, c.type0 + 0.3, c.type0 + 0.42];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (−6 dB house rule) */
  sfx: [
    ["gavel1", "assets/sfx/a/gavel.mp3", 0.0, 0.16, 0.0],
    ["gasp1", "assets/sfx/a/ooh.mp3", 0.0, 0.18, 0.0, 1.1],
    ["keys", "assets/sfx/a/keys.mp3", 0.0, 0.3, 0.0],
    ["gasp2", "assets/sfx/a/ooh.mp3", 0.0, 0.28, 0.0, 1.6],
    ["laugh", "assets/sfx/a/laugh.mp3", 0.0, 0.32, 0.0, 1.2],
    ["buzz", "buzz-wood-s.wav", 0.0, 0.18, 0.0],
    ["send", "pop.mp3", 0.0, 0.05, 0.0],
    ["p0", "ting.wav", 0.0, 0.07, 0.0],
    /* v5.2: the table smash = gavel crack + wood thud + a short low hit (cut at 0.4 s: it rings for 2 s); under the voice level */
    ["smash2", "assets/sfx/a/gavel.mp3", 0.0, 0.36, 0.0],
    ["smash2", "thud.wav", 0.0, 0.2, 0.0],
    ["smash2", "impact-bass-1.mp3", 0.0, 0.06, 0.0, 0.4],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],           // v5.2: Chairo pops up (was 0.035)
  ],
  ambience: [],
  sfxLists: [
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["flyouts", "whoosh-short.mp3", 0.03, 0.0],
    ["taps", "click-soft.mp3", 0.07, 0.0],
    ["dones", "pop.mp3", 0.02, 0.012],
    ["pings", "ting.wav", 0.045, 0.0],
    ["keysT", "key-press.mp3", 0.03, 0.0],
  ],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  hookText: ["KAD FRIZERU NAPIŠEŠ", "ZA SUBOTU…", "A IMA JOŠ 1 TERMIN:"],
  shop: { sign: "AUKCIJA · SUBOTA 17:00", plate: "KENAN BARBER" },
  /* the hook chats on Haris's phone */
  chatLejla: { who: "Lejla", sub: "na mreži", msgs: [["them", "Subota u šest? 😊", "18:39"]] },
  chatKenan: { who: "Kenan Barber", sub: "na mreži", typed: "Brate, imaš šta za subotu?", time: "18:40", dots: "kuca…" },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },   // v5: the ask is written on the card (a15 cut)
  /* Kenan's pushes (app truth: barber push title "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  pushes: [
    { app: "Chairo", title: "Novi termin", body: "Haris: Muško šišanje, sub 19.12. u 17:00" },
    { app: "Chairo", title: "Novi termin", body: "Mirza: Muško šišanje, sub 19.12. u 17:30" },
    { app: "Chairo", title: "Novi termin", body: "Senad: Fade, sub 19.12. u 18:00" },
    { app: "Chairo", title: "Novi termin", body: "Nana: Šišanje + brada, sub 19.12. u 18:30" },
    { app: "Chairo", title: "Novi termin", body: "Tarik: Muško šišanje, sub 19.12. u 19:00" },
    { app: "Chairo", title: "Novi termin", body: "Edina: Brada, sub 19.12. u 11:00" },
  ],
  lockDate: "Četvrtak, 17. decembar", lockTime: "18:52",
  /* the real Chairo client app (lib/screens.js): Haris's booking */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "18:47",
    barbers: [{ name: "Kenan", sub: "Fade, brada, styling", next: "Sub, 19.12. u 11:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Fade", sub: "30 min", price: "12 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Subota", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["11:00", "17:00", "17:30", "18:00"],
    timesPick: ["11:00", "17:00", "17:30", "18:00"],
    timePick: 1, endTime: "17:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Kenan", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking };
