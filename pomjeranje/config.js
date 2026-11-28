/* Chairo — "Pomjeranje" (feature series #2: moving an appointment).
   Same machine as "Zakazivanje": tools/build.mjs speaks every line in vo[] (ElevenLabs, Bosnian),
   lays the lines out one after another (gap = silence before the line) and writes timing.js.
   Every picture and sound cue is computed from those timings.

     node tools/build.mjs      (only new/changed lines are re-spoken; cached in assets/vo/)

   In vo[].say a "|" splits the subtitle into chunks (it is not spoken).
   cap = subtitle text when it should differ from what is said; noCap = no subtitle
   (the app demo has no subtitles — the screens tell it). */
window.Z = {
  voice: {
    id: "EXAVITQu4vr4xnSDxMaL", // ElevenLabs premade "Sarah" (soft female)
    model: "eleven_v4",
    tempo: 1.15,
    language: "bs",
    settings: { stability: 0.55, similarity_boost: 0.75 },
  },

  vo: [
    // ---- 1. the problem ----
    { id: "v01", gap: 0.5, say: "Zamisli da si frizer." },
    { id: "v02", gap: 0.3, say: "Dino je zakazan u pola šest…", cap: "Dino je zakazan u 17:30…" },
    { id: "v03", gap: 0.15, say: "…a tebi iskrsne nešto hitno." },
    { id: "v04", gap: 0.5, say: "Pišeš mu na brzinu… | ali on poruku ne vidi." },
    { id: "v05", gap: 0.55, say: "U pola šest — | on je pred zatvorenim vratima.", cap: "U 17:30 — | on je pred zatvorenim vratima." },
    { id: "v06", gap: 0.45, say: "Došao je uzalud. | I više se ne vraća." },
    // ---- 2. the turn ----
    { id: "v07", gap: 0.9, say: "Ako ti je ovo poznato…", noCap: true },
    { id: "v08", gap: 0.35, say: "tu smo da pomognemo.", noCap: true },
    // ---- 3. the app: the barber proposes, Dino accepts ----
    { id: "v09", gap: 0.9, say: "Otvoriš Dinov termin | i dodirneš „Pomjeri“.", noCap: true },
    { id: "v10", gap: 0.5, say: "Izabereš drugi dan i vrijeme — | i pošalješ prijedlog.", noCap: true },
    { id: "v11", gap: 0.6, say: "Dino odmah dobije obavijest…", noCap: true },
    { id: "v12", gap: 0.2, say: "…i prihvati jednim dodirom.", noCap: true },
    { id: "v13", gap: 0.6, say: "A ti to odmah vidiš u rasporedu.", noCap: true },
    // ---- 4. the next day in the shop ----
    { id: "v14", gap: 2.0, say: "Sutra u pola šest — | Dino je u stolici.", cap: "Sutra u 17:30 — | Dino je u stolici." },
    // ---- 5. end card: no voice ----
  ],
  maxLength: 49, // the build fails if the film would run longer (seconds)
  endHold: 0.9,
  endSeconds: 4.0,
  music: "shop", // a light rhythm made only of barbershop sounds (wood knocks, finger snaps, scissor snips, a comb) — no instruments, no melody

  cues: (L) => {
    const c = {};
    // 1. the clock on the shop wall
    c.ticket = L.w("v02", "zakazan") - 0.1;      // Dino's 17:30 is pinned on the dial
    c.callIn = L.w("v03", "iskrsne") - 0.1;      // the kindergarten is calling
    // 2. split screen: Kenan writes, Dino doesn't see it
    c.splitIn = L.s("v04") - 0.4;
    c.typeAt = L.s("v04") + 0.1;
    c.sent = L.w("v04", "ali") - 0.25;
    c.land = c.sent + 0.8;                         // the message lands on Dino's face-down phone
    // 3. the closed glass door
    c.doorIn = L.s("v05") - 0.35;
    c.bubble = L.w("v05", "on") - 0.05;
    c.rattle = L.w("v05", "zatvorenim") - 0.1;
    c.rainIn = L.s("v06") - 0.1;
    c.headDown = L.s("v06") + 0.1;
    c.leave = L.w("v06", "više") - 0.35;
    // 4. the turn: a circle opens onto a rewinding clock
    c.turn = L.e("v06") + 0.1;                 // the frame freezes, goes grey, blurs
    c.turnLine2 = L.s("v08");
    // 5. the app: both phones, then the camera travels between them
    c.demoIn = L.s("v09") - 0.85;
    c.zoomB = c.demoIn + 0.85;
    c.rowTap = Math.max(L.w("v09", "termin") + 0.1, c.zoomB + 0.8);
    c.moveTap = L.w("v09", "Pomjeri") + 0.2;
    c.dayTap = L.w("v10", "dan") + 0.05;
    c.timeFlick = L.w("v10", "vrijeme") - 0.05;
    c.sendTap = L.w("v10", "pošalješ") + 0.3;
    c.fly = c.sendTap + 0.45;                      // the proposal flies to Dino's phone
    c.banner = Math.max(c.fly + 1.0, L.w("v11", "obavijest") - 0.15);
    c.bannerTap = Math.max(L.e("v11") + 0.05, c.banner + 0.7);
    c.acceptTap = L.w("v12", "dodirom") + 0.05;
    c.flyBack = c.acceptTap + 0.55;                // "Prihvaćeno" flies back to Kenan
    c.bannerB = c.flyBack + 0.95;
    c.dayB = Math.max(L.w("v13", "rasporedu") - 0.35, c.bannerB + 0.7);
    c.twoUp = c.dayB + 0.5;                        // pull back: both phones, both on Thursday
    // 6. the same door the next day: open, Dino inside in the chair
    c.shopAgain = L.s("v14") - 0.3;
    c.happy = L.w("v14", "Dino");
    c.endIn = L.e("v14") + L.endHold;
    c.endLogo = c.endIn + 0.15;
    c.endLines = c.endIn + 1.0;
    c.endLine2 = c.endIn + 1.4;
    c.endUrl = c.endIn + 1.85;
    return c;
  },

  colors: { ink: "#141414", cream: "#F2EFE6" },

  ticket: { time: "17:30", name: "Dino" },
  call: { name: "Vrtić „Sunce“", sub: "dolazni poziv…" },
  chat: { text: "Dino, moram zatvoriti ranije. Može sutra?", sentLabel: "Poslano", clock: ["17:04", "17:28"] },
  door: { say: "Ima li koga?", closed: "ZATVORENO", open: "OTVORENO" },
  fly: { ask: "Novo vrijeme?", askWhen: "čet 8.10. · 17:30", ok: "Prihvaćeno", okWhen: "čet 8.10. · 17:30" },
  tags: { barber: ["K", "Kenan", "frizer"], client: ["D", "Dino", "mušterija"], link: "čet 8.10. · 17:30" },

  // app data (Kenan is the barber, Dino the client)
  app: {
    shop: "Brko Barber",
    today: { label: "Srijeda, 7. oktobar", meta: "6 termina · 102 KM",
      rows: [["09:00", "Haris", "Fade · do 09:30", "15 KM"], ["11:00", "Faruk", "Skin fade · do 11:40", "18 KM"], ["13:00", "Mirza", "Fade + brada · do 13:45", "20 KM"],
        ["15:30", "Adnan", "Fade · do 16:00", "15 KM"], ["16:30", "Senad", "Klasično · do 17:00", "12 KM"], ["17:30", "Dino", "Fade + brada · do 18:15", "20 KM"]], pick: 5 },
    tomorrow: { label: "Četvrtak, 8. oktobar", meta: "5 termina · 87 KM",
      rows: [["10:00", "Emir", "Samo brada · do 10:20", "8 KM"], ["12:00", "Tarik", "Fade · do 12:30", "15 KM"], ["15:00", "Edin", "Klasično · do 15:30", "12 KM"],
        ["16:00", "Haris", "Fade · do 16:30", "12 KM"], ["17:30", "Dino", "Fade + brada · do 18:15", "20 KM"]], pick: 4 },
    week: [["Pon", 5], ["Uto", 6], ["Sri", 7], ["Čet", 8], ["Pet", 9], ["Sub", 10]],
    sheet: { kicker: "Termin · Kenan", name: "Dino Hadžić", since: "Klijent od 2023 · 14 dolazaka",
      rows: [["Usluga", "Fade + brada · 45 min"], ["Vrijeme", "Danas · 17:30 – 18:15"], ["Cijena", "20 KM"]], move: "Pomjeri", cancel: "Otkaži", noShow: "Označi nedolazak" },
    propose: { kicker: "Dino · Fade + brada", title: "Predloži novo vrijeme", chips: ["Danas", "Sutra", "Pet 9.", "Drugi dan"],
      timesToday: ["16:30", "17:00", "17:30", "18:00", "18:30"], timesTomorrow: ["15:30", "16:00", "16:30", "17:30", "18:00", "18:30", "19:00"], pick: 3,
      freeNote: "Samo slobodna vremena · 17:30 – 18:15", note: "Dino mora prihvatiti. Dok ne odgovori, ostaje 17:30.", send: "Pošalji prijedlog" },
    sentToast: "Prijedlog je poslan klijentu", waiting: "ČEKA KLIJENTA",
    // the client's side (real app copy: send-push/copy.ts + i18n bookings.change)
    push: { app: "Chairo", when: "sada", title: "Salon predlaže novo vrijeme", body: "Fade + brada: čet 8.10. u 17:30 (Kenan) umjesto sri 7.10. u 17:30 (Kenan). Prihvati ili odbij." },
    change: { kicker: "Brko Barber predlaže novo vrijeme", title: "Može li sutra u 17:30?", now: ["Sada", "17:30", "Danas, sri 7. okt"], next: ["Novo", "17:30", "Sutra, čet 8. okt"],
      note: "Dok ne odgovoriš, vrijedi staro vrijeme.", decline: "Odbij", accept: "Prihvati" },
    home: { hello: "Ćao Dino", day: "Danas · srijeda", left: "još 2 h", time: "17:30", line: "Kenan · fade + brada · 20 KM", buttons: ["Pomjeri", "Upute", "Otkaži"] },
    pushB: { title: "Klijent prihvatio novo vrijeme", body: "Dino: Fade + brada, čet 8.10. u 17:30. Ranije: sri 7.10. u 17:30" },
  },
  nextDay: { day: "Četvrtak · 17:30", name: "Dino", what: "Fade + brada", tag: "Pomjereno" },

  endCard: { word: "Chairo", lines: ["Šišaj.", "Ne dopisuj se."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },

  /* sound effects: [cue name or seconds, file, offset (s, added to the cue), volume, peak (s into the file)] */
  sfx: [
    ["ticket", "pop.mp3", 0.05, 0.4, 0.12],
    ["callIn", "buzz-0.42.wav", 0, 0.8, 0], ["callIn", "buzz-0.42.wav", 0.6, 0.75, 0], ["callIn", "buzz-0.42.wav", 1.2, 0.7, 0],
    ["sent", "whoosh-short.mp3", 0.05, 0.35, 0.162], ["sent", "pop.mp3", 0, 0.45, 0.12],
    ["land", "buzz-0.25.wav", 0, 0.45, 0],
    ["turn", "impact-bass-1.mp3", 0, 0.4, 0.073],
    ["turnLine2", "sparkle.mp3", 0.6, 0.22, 0.1],
    ["demoIn", "whoosh-short.mp3", 0.2, 0.4, 0.162],
    ["zoomB", "whoosh-short.mp3", 0.2, 0.3, 0.162],
    ["rowTap", "click-soft.mp3", 0, 0.7, 0.073], ["rowTap", "haptic.wav", 0, 0.5, 0],
    ["moveTap", "click-soft.mp3", 0, 0.7, 0.073], ["moveTap", "haptic.wav", 0, 0.5, 0],
    ["dayTap", "click-soft.mp3", 0, 0.7, 0.073],
    ["sendTap", "click-soft.mp3", 0, 0.7, 0.073], ["sendTap", "haptic.wav", 0, 0.5, 0],
    ["fly", "whoosh-short.mp3", 0.35, 0.45, 0.162],
    ["banner", "notification.mp3", 0, 0.4, 0.229], ["banner", "buzz-0.25.wav", 0, 0.5, 0],
    ["bannerTap", "click-soft.mp3", 0, 0.7, 0.073],
    ["acceptTap", "click-soft.mp3", 0, 0.7, 0.073], ["acceptTap", "haptic.wav", 0, 0.5, 0],
    ["acceptTap", "chime.mp3", 0.4, 0.4, 0.05],
    ["flyBack", "whoosh-short.mp3", 0.35, 0.45, 0.162],
    ["bannerB", "notification.mp3", 0, 0.4, 0.229],
    ["dayB", "click-soft.mp3", 0, 0.6, 0.073],
    ["twoUp", "sparkle.mp3", 0.3, 0.3, 0.1],
  ],
  keyVolume: 0.25,
  tickVolume: 0.22,

  booking: {
    statusTime: "16:44",
    appFont: "Plus Jakarta Sans",
    typeMs: 26, eraseMs: 14,
    barbers: [{ name: "Kenan", sub: "Tvoj frizer", next: "", look: "kenan" }],
    barberPick: 0,
    days: [{ label: "Sutra", sub: "8. oktobar", long: "Četvrtak, 8. oktobar", phrase: ["", "sutra"] }],
    dayPick: 0,
    timesPick: ["17:30"], timePick: 0,
    done: {
      label: "Pomjereno", seeYou: "Vidimo se", service: "Fade + brada · 45 min", price: "20 KM",
      rows: [["Dan", "Četvrtak, 8. oktobar"], ["Vrijeme", "17:30 – 18:15"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Ferhadija 12", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
