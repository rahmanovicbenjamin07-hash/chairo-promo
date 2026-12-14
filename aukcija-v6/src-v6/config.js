/* config.js: the source of truth for "Aukcija" v6 (2026-12-12: a SEPARATE film, v5 restructured to the modern short-form arc:
   start at 70 (frame 0 = the auction already at full volume, narrated), the 90 by ~10 s (Haris „Pet eura…?"), then small peaks to
   the end. The phone-chat opening is cut; a02/a03 (number bids) are cut; a09 „Pita jednom… pita dvaput…" plays OVER Haris's secret
   booking (cross-cut, Zakazano on „dvaput"); the silent stack + hall-emptying is replaced by micro-gags (Nana, Braco „Kum ima
   prednost!", Edina, the dash). Two NEW lines are edge-tts stand-ins: n02 narrator, a13k Braco (see ELEVENLABS-PROMPT.md).
   The v5 header follows.)
   v5 (2026-12-12: v4 with the spoken ending a15 „Frizeri, napišite FRIZER." cut; the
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
     b6 Slobodan = Haris, b7 Dylan = Tarik, b8 Sara (2nd take) = Edina's "Mama ti šalje pitu!". No take for Senad: a03 is his
     edge stand-in (assets/vo/a03.mp3 copied in), levelled like every take (voice.lufs) and not sped up (line tempo).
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
    /* v6: NEW hook line over the action (edge stand-in hr-HR-GabrijelaNeural +24 % / +4 Hz = the v2 narrator stand-in; assets/vo-v6/n02.*;
       levelled to −19 LUFS like Sara's takes; tempo 1.3 keeps it ≤ 1.8 s). n01 (the v5 chat-hook line) is cut with the chat. */
    { id: "n02", who: "narr", gap: 0.05, say: "Kad frizer ima još jedan termin za subotu…", tempo: 1.3 },
    { id: "a01", who: "kenan", gap: 0.08, say: "Subota, pet sati! Počinjemo od deset eura!" },
    /* v6: a02 „Dvadeset!" + a03 „Trideset!" (flat number bids) cut: bribe after bribe */
    { id: "a04", who: "braco", gap: 0.08, say: "Ja sam ti kum!" },
    { id: "a05", who: "tarik", gap: 0.18, say: "Čuvam ti parking do Nove godine!" },
    { id: "a06", who: "nana", gap: 0.1, say: "Ja sam te šišala kad si imao pet godina!" },
    { id: "a07", who: "edin", gap: 0.1, say: "Mama ti šalje pitu!" },
    { id: "a08", who: "haris", gap: 0.4, say: "Pet eura…?" },
    /* v6: THE RACE: the gap = the laugh (≤ 0.5 s) + the first half of Haris's booking; a09 then plays over the rest of it */
    { id: "a09", who: "kenan", gap: 1.98, say: "Pita jednom… pita dvaput…" },
    { id: "a10", who: "kenanS", gap: 0.15, say: "Čekaj… neko je zakazao. Da vidimo ko." },
    { id: "a11", who: "braco", gap: 0.95, say: "Ma, Haris?!" },   // v6: 1.25 → 0.95 (the big push still holds ≈ 1.2 s)
    { id: "a12", who: "haris", gap: 0.12, say: "Pa pisalo je slobodno u Čeiru." },
    { id: "a13", who: "braco", gap: 0.3, say: "Čekaj… može to sam?" },
    /* v6: NEW line in the micro-gags (edge stand-in = Braco's v2 stand-in hr-HR-SreckoNeural +16 % / +30 Hz; assets/vo-v6/a13k.*;
       levelled to −19 LUFS like Davor's takes). The gap = Nana's gag. */
    { id: "a13k", who: "braco", gap: 0.82, say: "Kum ima prednost!", tempo: 1.08 },
    { id: "a14", who: "kenan", gap: 1.74, say: "Prodano. Svima." },   // the gap = Edina's gag + the dash
    /* v5: a15 (narrator „Frizeri, napišite FRIZER.") cut: the end card asks for the comment on its own, on music only */
  ],
  /* "KO?!": the whole hall shouts; Braco's take leads, three more voices under it (generated by tools/tts.py into assets/vo-extra) */
  clips: [
    /* v3: Mirza's + Nana's "Haris?!" and the far-off bids are cut from their ElevenLabs blocks (x-*.mp3, sped up like the lines);
       Senad has no take, so his two stay the edge stand-ins in assets/vo-extra */
    ["koMir", "assets/vo-takes/x-har-mirza.mp3", 0.55, 0, 1.6, "atempo=1.22"],
    ["koNan", "assets/vo-takes/x-har-nana.mp3", 0.5, 0, 1.6, "atempo=1.22"],
    ["koSen", "assets/vo-extra/har-senad.mp3", 0.5, 0, 1.6],
    /* v2: the bidding goes on behind Haris while he books (far away: quiet + dull) */
    /* v6: only two far-off bids, both BEFORE a09 starts (they would fight „Pita jednom…"); bg3 cut */
    ["bg1", "assets/vo-takes/x-bid-mirza.mp3", 0.26, 0, 1.0, "lowpass=f=2600"],
    ["bg2", "assets/vo-extra/bid-senad.mp3", 0.26, 0, 0.75, "lowpass=f=2600"],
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
    /* v6 0. FRAME 0 = THE AUCTION AT FULL VOLUME (no chat, no setup): the stage, paddles + hands up, Kenan's gavel coming down;
       the narrator n02 over it; the headline from frame 0, gone on the a01 slam */
    c.hook = 0;
    c.gavel0 = L.w("n02", "termin");                 // the gavel raised at frame 0 comes down ON "termin" (splits the hook, no flat 1.7 s)
    c.smash = -1;                                    // (v5's phone → hall smash is gone)
    /* 1. a01 + the bribes: the gavel on "Subota", the hands go up */
    c.gavel1 = L.w("a01", "Subota") + 0.02;
    c.hookOff = c.gavel1;                            // the headline leaves on the slam (≈ 1.8 s)
    c.push1 = L.w("a01", "Počinjemo") - 0.1;        // the camera pushes in on Kenan
    c.bra = L.s("a04") - 0.1;                        // whip to the first bribe (a02/a03 cut)
    c.gasp1 = L.e("a04") - 0.02;
    c.tar = L.s("a05") - 0.1;
    c.keys = L.w("a05", "parking") - 0.05;
    c.nan = L.s("a06") - 0.1;
    c.edi = L.s("a07") - 0.1;
    c.pie = L.w("a07", "pitu") - 0.12;              // the tea towel comes off
    c.gasp2 = L.e("a07") - 0.05;
    c.waver = L.e("a07") + 0.06;                    // Kenan, hand on heart
    c.har = L.s("a08") - 0.12;
    c.laugh = L.e("a08") + 0.02;                    // THE 90: the hall laughs at "Pet eura…?"
    /* 2. THE RACE: the focus on Haris while the hall still laughs; his thumb in the real app; a09 plays over it, cross-cut
       Kenan ↔ the phone; Zakazano lands ON "dvaput" and Kenan's lectern phone buzzes on that tap */
    c.focus = L.e("a08") + 0.45;                    // the breath after the laugh ≤ 0.5 s
    c.glance = c.focus + 0.14;                      // a quick sneaky look up
    c.phIn = c.focus + 0.26;
    c.appIn = c.phIn;
    c.tapB = c.phIn + 0.36;                         // Kenan
    c.svc = c.tapB + 0.24;                          // the drum rolls to Muško šišanje 10 €
    c.tapS = c.svc + 0.38;                          // Nastavi → Subota 19. decembar
    c.bg1 = c.focus + 0.05; c.bg2 = c.tapB + 0.05;  // far-off bids, both end before a09
    c.kIns = mx(c.tapS + 0.28, L.s("a09") - 0.06);  // CUT: Kenan, the gavel up, "Pita jednom…"
    c.pita = c.kIns;
    c.back2 = L.w("a09", "jednom") + 0.3;           // CUT back to the thumb (mid "jednom…")
    c.tapZ = L.w("a09", "dvaput");                  // Zakazano, exactly on "dvaput"
    c.roll = mx(c.back2 + 0.04, c.tapZ - 0.46);     // the time drum → 17:00
    c.stripeT = -1;
    c.done = c.tapZ + 0.08;
    c.buzz = c.tapZ;                                 // the lectern phone buzzes on the tap (sound now, picture on the cut)
    c.buzzCut = c.tapZ + 0.34;                       // CUT: Kenan's phone buzzing on the lectern, his eyes drop
    c.phOut = c.buzzCut;
    c.mstop = L.s("a10") - 0.08;                    // MUSIC DEAD STOP on "Čekaj…"
    c.stare = c.mstop;
    /* 3. the reveal: Kenan's lock screen, the push BIG: "Haris: Muško šišanje, sub 19.12. u 17:00" */
    c.lockIn = L.w("a10", "Da") - 0.2;
    c.p0 = c.lockIn + 0.16;
    c.zoomP = c.lockIn + 0.38;                      // the camera flies into the push
    c.ko = L.s("a11") - 0.12;
    c.lockOut = c.ko;
    c.koTurn = mx(c.ko + 0.18, L.w("a11", "Haris") - 0.06);   // every head snaps to the last row ON "Haris"
    c.koMir = L.s("a11") + 0.04; c.koNan = L.s("a11") + 0.07; c.koSen = L.s("a11") + 0.05;
    c.toHar = L.s("a12") - 0.12;
    /* 4. the rehook: "Čekaj… može to sam?" (music back) → MICRO-GAGS, each push lands with its own gag */
    c.mres = L.s("a13") - 0.04;
    c.hall2 = L.s("a13") - 0.1;
    c.phones = L.w("a13", "može") - 0.05;
    c.g1 = L.e("a13") + 0.04;                       // Nana: taps, her push lands, she pops up waving the handbag
    c.pN = c.g1 + 0.26;
    c.g2 = L.s("a13k") - 0.12;                       // Braco: taps proudly (push), fist up: "Kum ima prednost!"
    c.pB = c.g2 + 0.2;
    c.g3 = L.e("a13k") + 0.04;                       // Edina: stands up with the pie (steam), her push lands
    c.pE = c.g3 + 0.2;
    c.alone = L.s("a14") - 0.2;                      // Kenan alone in the empty hall
    c.g4 = c.alone - 0.86;                           // the dash: wide, two more pushes, everyone runs out, Haris walks past the camera
    c.pM = c.g4 + 0.12; c.pT = c.g4 + 0.3;
    c.empty = c.g4 + 0.06;
    c.walk = c.empty + 0.1;
    c.pushOff = c.alone;                             // the banners leave with the cut to Kenan
    c.tink = L.w("a14", "Svima") - 0.02;
    c.endCard = L.e("a14") + 0.15;                  // right after "Svima" + the tink
    c.filmEnd = c.endCard + 2.2;                    // the v5 card, 2.2 s on music only
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.whooshes = [c.bra, c.tar, c.nan, c.edi, c.waver, c.har, c.focus, c.kIns, c.back2, c.zoomP, c.ko, c.toHar, c.hall2, c.g1, c.g2, c.g3, c.g4, c.alone];
    c.flyouts = [c.empty + 0.04, c.empty + 0.22, c.empty + 0.44];
    c.taps = [c.tapB, c.tapS, c.tapZ];
    c.dones = [c.done];
    c.pings = [c.pN, c.pB, c.pE, c.pM, c.pT];
    c.keysT = [];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (−6 dB house rule) */
  sfx: [
    ["gavel0", "assets/sfx/a/gavel.mp3", 0.0, 0.1, 0.0],    // v6: the gavel that is coming down at frame 0 (under the narrator: quieter)
    ["gavel1", "assets/sfx/a/gavel.mp3", 0.0, 0.16, 0.0],
    ["gasp1", "assets/sfx/a/ooh.mp3", 0.0, 0.18, 0.0, 1.1],
    ["keys", "assets/sfx/a/keys.mp3", 0.0, 0.3, 0.0],
    ["gasp2", "assets/sfx/a/ooh.mp3", 0.0, 0.28, 0.0, 1.6],
    ["laugh", "assets/sfx/a/laugh.mp3", 0.0, 0.32, 0.0, 1.0],   // v6: 1.2 → 1.0 s (the race starts under it)
    ["buzz", "buzz-wood-s.wav", 0.0, 0.18, 0.0],
    ["p0", "ting.wav", 0.0, 0.07, 0.0],
    ["tink", "ting.wav", 0.0, 0.09, 0.0],
    ["endCard", "pop.mp3", 0.0, 0.035, 0.0],          // v5: one soft pop as the card lands (quiet, under the music)
  ],
  ambience: [],
  sfxLists: [
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["flyouts", "whoosh-short.mp3", 0.03, 0.0],
    ["taps", "click-soft.mp3", 0.07, 0.0],
    ["dones", "pop.mp3", 0.02, 0.012],
    ["pings", "ting.wav", 0.045, 0.0],
  ],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  hookText: ["KAD FRIZER IMA", "JOŠ 1 TERMIN", "ZA SUBOTU:"],   // v6: = the narrator's new line n02, from frame 0, gone on the a01 slam
  shop: { sign: "AUKCIJA · SUBOTA 17:00", plate: "KENAN BARBER" },
  /* the hook chats on Haris's phone */
  chatLejla: { who: "Lejla", sub: "na mreži", msgs: [["them", "Subota u šest? 😊", "18:39"]] },
  chatKenan: { who: "Kenan Barber", sub: "na mreži", typed: "Brate, imaš šta za subotu?", time: "18:40", dots: "kuca…" },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },   // v5: the ask is written on the card (a15 cut)
  /* Kenan's pushes (app truth: barber push title "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  pushes: [
    { app: "Chairo", title: "Novi termin", body: "Haris: Muško šišanje, sub 19.12. u 17:00" },
  ],
  /* v6: the micro-gags: each push lands as a banner (the same iOS "Novi termin" banner as on Kenan's lock screen), stacked, newest on
     top; [cue, body]. Edina books a beard trim for someone else (as in v4/v5). */
  gagPushes: [
    ["pN", "Nana: Šišanje + brada, sub 19.12. u 18:30"],
    ["pB", "Braco: Muško šišanje, sub 19.12. u 17:30"],
    ["pE", "Edina: Brada, sub 19.12. u 11:00"],
    ["pM", "Mirza: Fade, sub 19.12. u 18:00"],
    ["pT", "Tarik: Muško šišanje, sub 19.12. u 19:00"],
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
