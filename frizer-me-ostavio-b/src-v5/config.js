/* config.js: the source of truth for "Frizer me ostavio B" (round 1, 2026-12-14). The STORY of frizer-me-ostavio (v1, ja-sam-prvi look)
   rebuilt in the kod-njenih STYLE, copied whole: the drawn 2.5D world (lib/world2d.js, the njenih2d engine: flat matte layers, one
   multiplane camera, people2d figures, centred speech bubbles, no moving mouths), the held-phone rig + the real Chairo client app
   (lib/screens.js), the big push banner, the real recorded funk track with dead stops, the silent FRIZER end card.
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/.
   Dates: the storiju + DMs + the voice message = an EARLIER night (02:47 → 03:12); tonight = Monday 14.12.2026 21:40 → 21:47;
   the booking = Tuesday 15.12. 08:30; Kemo's spot = Tuesday 10:00. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts stand-ins only (never sr-RS, no ElevenLabs until the owner asks).
     kod-njenih's approach: several presets per character. No "!" "?" "." inside a line (dead air): sentences joined with commas. */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+26%", lufs: -19 },
  voices: {
    emir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+26%", pitch: "+14Hz" },      // in the scene: lighter, faster
    emirN: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+30%", pitch: "+4Hz" },      // the narrator
    tarik: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+4Hz" },     // Tarik: quick, dry
    leo: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "-20Hz" },      // Leo: lower, slower, cool (like Zlatko)
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script (NARACIJA.md) ----------  gap = silence BEFORE the line (s). e8 is split (same words): the booking runs
     between "…pola devet" and "ima me" */
  vo: [
    { id: "e1", who: "emirN", gap: 0.04, say: "Frizer me ostavio, i sad ga gledam na storiju kako šiša drugog" },
    { id: "e2", who: "emirN", gap: 0.08, say: "Smije se s njim, meni se nikad nije tako smijao" },
    { id: "e3", who: "emirN", gap: 0.1, say: "Devet poruka, sve pročito, nijednu odgovorio" },
    { id: "e4", who: "emir", gap: 0.12, say: "Leo, šta sam ti uradio" },
    { id: "t1", who: "tarik", gap: 0.42, say: "Brate, to je frizer, nije Amina" },
    { id: "e5", who: "emirN", gap: 0.1, say: "A sutra u deset sam u Keminom spotu" },
    { id: "e6", who: "emirN", gap: 0.1, say: "Svi ostali puni do ponedjeljka" },
    { id: "t2", who: "tarik", gap: 0.62, say: "Daj to, čitaj ovo" },
    { id: "e7", who: "emir", gap: 0.12, say: "Otkad to stoji" },
    { id: "t3", who: "tarik", gap: 0.08, say: "Od oktobra, ti preskačeš tekst ko uslove korištenja", speak: "Od oktobra, ti preskačeš tekst ko' uslove korištenja" },
    { id: "e8", who: "emirN", gap: 0.12, say: "Kliknem link, sutra u pola devet" },
    { id: "e8b", who: "emirN", gap: 0.5, say: "ima me" },
    { id: "l1", who: "leo", gap: 1.6, say: "Eto ga" },
    { id: "e9", who: "emir", gap: 0.5, say: "Tri sedmice, Leo" },
    { id: "l2", who: "leo", gap: 0.1, say: "Nisam te ja ostavio, brate, imaš još četiristo ljudi ispred sebe u inboxu", speak: "Nisam te ja ostavio, brate, imaš još četiristo ljudi ispred sebe u inboksu." },
    /* Round 4: the owner's replacement for "Leo i ja smo opet zajedno" (didn't fit Kemo's scene); comma instead of the inner "." */
    { id: "e10", who: "emirN", gap: 0.62, say: "Kemo me pito gdje se šišam, poslao sam mu link", speak: "Kemo me pito gdje se šišamm, poslao sam mu link" },   /* "šišamm": with a plain "šišam," edge swallowed the m (Whisper: "gdje se šiša" = where HE gets cut) */
    /* Round 3: the spoken CTA of frizer-me-ostavio v1 (v16), over the glass card; commas instead of "." / "?" (this film's TTS
       rule); "seen" respelled "sin" for the TTS exactly as v1 did */
    { id: "e11", who: "emirN", gap: 0.5, say: "Pošalji ovo svom frizeru, a ti napiši, koliko te dugo držao na seen", speak: "Pošalji ovo svom frizeru, a ti napiši, koliko te dugo držao na sin" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: kod-njenih's REAL recorded funk track. Dead stop on "meni se nikad nije tako smijao", back on the whip into
     the DMs; a second dead stop on the 412 reveal, back on the whip to Kemo's set. ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. the bed, 02:47: Emir upright against the headboard, the lap phone shows Leo's storiju; push into the phone on "storiju" */
    c.povS = L.w("e1", "storiju") - 0.12;              // rig A (Emir's hands): the storiju, Leo laughing with a client
    c.laugh = L.s("e2") - 0.04;                         // punch into Leo laughing
    c.meni = L.w("e2", "meni") - 0.06;                  // out of the phone: Emir's wounded face
    c.mstop = L.w("e2", "meni") - 0.02;                 // MUSIC DEAD STOP
    /* 2. the DM thread: 9 messages, "Seen" on "pročito" */
    c.dm = L.s("e3") - 0.1;
    c.mres = c.dm;
    c.dmA = c.dm + 0.12; c.dmB = L.w("e3", "pročito") - 0.1;
    c.seen = L.w("e3", "pročito") + 0.05;
    c.faceN = L.w("e3", "nijednu") - 0.06;              // out of the phone: Emir, angry
    /* 3. 03:12 (the clock flips forward), hood up: the voice message records on the lap phone */
    c.v312 = L.s("e4") - 0.24;
    c.rec = L.s("e4") - 0.08;
    c.recEnd = L.e("e4") + 0.12;
    /* 4. tonight: one smooth clock spin 03:12 → 21:40, the door opens, Tarik comes in with the döner bag */
    c.jump0 = L.e("e4") + 0.14;
    c.jump1 = c.jump0 + 1.0;
    c.door = c.jump0 + 0.08;
    c.tIn = c.door + 0.2;                               // Tarik steps through
    /* 5. Kemo's text */
    c.kemo = L.s("e5") - 0.14;
    c.kemoMsg = c.kemo + 0.36;
    c.faceK = mx(c.kemoMsg + 1.0, L.w("e5", "Keminom") - 0.04);   // Emir, shocked
    /* 6. two other barbers, one gag each (one flowing pan between the two rooms) */
    c.b1 = L.s("e6") - 0.1;
    c.rep1 = c.b1 + 0.42;
    c.b2 = mx(c.b1 + 1.08, L.w("e6", "do") - 0.12);
    c.rep2 = c.b2 + 0.36;
    /* 7. Tarik grabs the phone (rig T, his green sleeves), the storiju paused, push into the corner sticker on "čitaj" */
    c.grab = mx(c.b2 + 1.0, L.s("t2") - 0.08);
    c.zoom = L.w("t2", "čitaj") - 0.04;
    c.face7 = L.s("e7") - 0.12;                         // Emir: "Otkad to stoji"
    c.two = L.s("t3") - 0.06;                           // Tarik + Emir two-shot
    c.sheep = L.w("t3", "preskačeš") - 0.04;
    /* 8. the link → the real Chairo app: Leo → Fade → Utorak 15. → 08:30 → Zakazano; a zoom per tap */
    c.povL = L.s("e8") - 0.14;
    c.tapLink = L.w("e8", "link") + 0.02;
    c.phIn = c.tapLink + 0.08; c.appIn = c.phIn;
    c.tapB = c.phIn + 0.42;
    c.svc = c.tapB + 0.24;
    c.tapS = c.svc + 0.36;
    c.roll = c.tapS + 0.26;
    c.stripeT = c.roll + 0.06;
    c.done = L.s("e8b") - 0.06;
    c.tapZ = c.done - 0.08;
    c.phOut = L.e("e8b") + 0.3;
    /* 9. Leo's shop, 21:47: the station phone, the push "Novi termin", Leo */
    c.shop = c.phOut + 0.08;
    c.push = c.shop + 0.16;
    c.leo = L.s("l1") - 0.06;                         // the banner reads ~1 s before the move up to Leo
    /* 10. 08:30: Emir in Leo's chair */
    c.morn = L.s("e9") - 0.34;
    c.turn = L.w("l2", "imaš") - 0.22;                  // Leo turns his phone: the inbox
    c.badge = L.w("l2", "četiristo") - 0.04;            // push into "412"
    c.mstop2 = c.badge;
    c.plus1 = L.w("l2", "sebe") + 0.2;               // … and one more lands: 413
    c.phLOut = L.e("l2") + 0.14;
    /* 11. Kemo's set: the camera, the lights, Emir's fade behind Kemo */
    c.spot = c.phLOut + 0.06;
    c.mres2 = c.spot;
    /* Round 4 (new e10): Kemo turns to Emir and asks on "pito" (his bubble "Gdje se šišaš?"); Emir lifts his phone on "poslao";
       Kemo's phone tings on "mu" and he looks down at it: the link preview pops over him */
    c.glance = L.w("e10", "pito") - 0.1;
    c.send = L.w("e10", "poslao") - 0.12;
    c.ting = L.w("e10", "mu") - 0.04;
    c.lookA = L.e("e10") + 0.06;
    c.lookB = c.lookA + 0.5;
    /* Round 3: v1's glass quick CTA over the still-playing set, all at once, with the spoken line; the film ends ~0.6 s after it */
    c.cta = L.s("e11") - 0.04;
    c.endCard = c.cta;
    c.filmEnd = L.e("e11") + 0.6;
    c.brand = c.filmEnd;
    c.whooshes = [c.meni, c.dm, c.v312, c.jump0, c.b1, c.b2, c.grab, c.face7, c.shop, c.morn, c.spot];
    c.taps = [c.tapLink, c.tapB, c.tapS, c.tapZ];
    c.tings = [c.kemoMsg, c.rep1, c.rep2, c.ting];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["mstop", "scratch.wav", 0.0, 0.05, 0.0, 0.3],
    ["seen", "pop.mp3", 0.0, 0.06, 0.0],
    ["rec", "click-soft.mp3", 0.0, 0.08, 0.0],
    ["door", "thud.wav", 0.0, 0.1, 0.0],
    ["zoom", "pop.mp3", 0.12, 0.07, 0.0],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["badge", "impact-bass-1.mp3", 0.0, 0.06, 0.0, 0.6],
    ["glance", "pop.mp3", 0.0, 0.05, 0.0],
    ["plus1", "ting.wav", 0.0, 0.05, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0], ["tings", "ting.wav", 0.05, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "LEO" },
  status: { night: "02:47", rec: "03:12", tonight: "21:41", book: "21:46" },
  story: { handle: "leo.barber", ago: "2 h", sticker: ["DM NE GLEDAM.", "ZAKAZIVANJE PREKO LINKA ↓"], link: "ZAKAŽI TERMIN", count: 6 },
  dm: { name: "Leo", handle: "leo.barber", seen: "Seen",
    msgs: ["Brate ima li šta ove sedmice?", "Leo?", "Može i kasno, nije bitno", "Samo fade", "Halo??", "Vidim da si online", "Ok ništa", "Leo", "Jesmo li mi dobro?"] },
  kemo: { name: "Kemo", text: "Spot sutra u 10. Dođi uredan." },
  others: [{ name: "Studio Fade", reply: "Puno do ponedjeljka." }, { name: "Barber Dino", reply: "Javi se sutra." }],
  inbox: { title: "Poruke", unread: "412", rows: [["Amar", "Imaš li termin danas?"], ["Haris", "Brate može fade?"], ["Dženan", "Kad si slobodan?"], ["Mirza", "Ima li mjesta sutra"], ["Kenan", "Samo pitam…"], ["Adnan", "Može 10 min?"], ["Emir", "Jesmo li mi dobro?"]] },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Emir · uto 15.12. · 08:30" },
  lock: { date: "ponedjeljak, 14. decembar", time: "21:47", count: 0, messages: [] },
  /* Round 3: v1's glass quick CTA (frizer-me-ostavio config.endCta), replacing the silent FRIZER card */
  endCta: { lines: ["Pošalji ovo svom frizeru.", "Koliko te dugo frizer držao na seen?"], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  /* the real Chairo client app (lib/screens.js): Leo → Fade 15 KM → Utorak 15. decembar → 08:30 */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "21:46",
    barbers: [{ name: "Leo", sub: "Fade, brada", next: "Sutra u 08:30", look: "leo" }],
    services: [
      { name: "Muško šišanje", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Brada", sub: "20 min", price: "8 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Utorak", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["", "sutra"] },
      { label: "Srijeda", sub: "16. decembar", long: "Srijeda, 16. decembar", phrase: ["u ", "srijedu"] },
      { label: "Četvrtak", sub: "17. decembar", long: "Četvrtak, 17. decembar", phrase: ["u ", "četvrtak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["08:30"], timesPick: ["08:30"], timePick: 0, endTime: "09:00",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Leo", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Utorak, 15. decembar"], ["Vrijeme", "08:30 – 09:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Leo", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
