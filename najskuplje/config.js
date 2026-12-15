/* config.js: the source of truth for "Najskuplje šišanje" v1 (2026-12-14). A LEADS film (not a views film): a true, crazy barber fact → the
   barber's own most expensive haircut (the client who never comes) → what Chairo does about it → the comment word. Brief: BRIEF.md.
   The fact: Guinness World Records, "most expensive haircut", $16,420, London, 29.10.2007 (the page does not say it is still the record, so
   the film never says "today's record"). World: lib/najskuplje2d.js (LONDON · SHOP · HOME). Every time is a named cue from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS: the owner generates the real ones after the film is liked */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    nar: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+19%", pitch: "-2Hz" },
    kenan: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-8Hz" },
    mirza: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+24%", pitch: "+34Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.14, keep: 0.12, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "n1", who: "nar", gap: 0.12, say: "Frizeru, ovo šišanje je koštalo šesnaest hiljada dolara!" },
    { id: "n2", who: "nar", gap: 0.12, say: "London, Ginisova knjiga rekorda." },
    { id: "n3", who: "nar", gap: 0.16, say: "A znaš li koje je najskuplje kod tebe?" },
    { id: "n4", who: "nar", gap: 0.36, say: "Ono na koje klijent ne dođe." },
    { id: "k1", who: "kenan", gap: 0.5, say: "Mirza, gdje si?" },
    { id: "m1", who: "mirza", gap: 0.2, say: "Joj! Zaboravio!" },
    { id: "n5", who: "nar", gap: 0.3, say: "Petnaest maraka. Samo jedan takav dnevno, i godišnje gubiš četiri i po hiljade!" },
    { id: "n6", who: "nar", gap: 0.42, say: "Na Čeiru klijent sam zakaže, a telefon ga podsjeti večer prije, i dva sata prije." },
    { id: "n7", who: "nar", gap: 0.26, say: "Ne može doći? Sam pomjeri termin, a njegovo mjesto uzme drugi." },
    { id: "n8", who: "nar", gap: 0.26, say: "Opet ne dođe? Čeiro broji, a ti odrediš granicu." },
    { id: "m2", who: "mirza", gap: 0.5, say: "Stigao sam!" },
    { id: "n9", who: "nar", gap: 0.3, say: "A koliko te Čeiro košta?" },
    { id: "n10", who: "nar", gap: 0.4, say: "Nula!" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead on the empty chair, back when Chairo is named ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"]], endFade: "endCard", endFadeLen: 1.6, endGain: 0.35 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. LONDON: the tag is on screen from frame 0 */
    c.look = L.w("n1", "šesnaest") - 0.1;              // the client reads his own tag
    c.out = L.s("n2") - 0.16;                          // out: London, the record
    c.rec = L.w("n2", "Ginisova") - 0.06;              // the record plaque lands on the wall
    c.into = L.s("n3") - 0.1;                          // into the tag
    /* 2. SHOP: out of another tag, on Kenan's empty chair */
    c.shop = L.w("n3", "koje") - 0.02;                 // the match cut on the tag
    c.empty = L.s("n4") - 0.1;                         // Kenan waits with the cape open
    c.drop = L.w("n4", "ne") + 0.02;                   // the cape sinks (PEAK 1)
    c.mstop = c.drop;
    c.call = L.s("k1") - 0.16;
    c.home = L.s("m1") - 0.14;                         // Mirza, on his couch
    c.joj = L.s("m1") + 0.04;
    /* 3. what it costs */
    c.back = L.s("n5") - 0.16;
    c.t15 = L.w("n5", "Petnaest") + 0.02;              // the tag turns over: 15 KM
    c.cal = L.w("n5", "Samo") - 0.08;                  // the calendar: one a day
    c.run = L.w("n5", "jedan") + 0.1;                  // the days fly off, the tag counts
    c.sum = L.w("n5", "četiri") + 0.04;                // 4.500 KM (PEAK 2)
    /* 4. Chairo: he books himself, the phone reminds him */
    c.h2 = L.s("n6") - 0.2;
    c.mres = c.h2;
    c.phIn = L.w("n6", "Čeiru") + 0.06;
    c.appIn = c.phIn;
    c.tapB = c.phIn - 0.2;                             // the app opens on the service
    c.svc = c.phIn + 0.14;
    c.tapS = c.svc + 0.5;
    c.roll = c.tapS + 0.26;
    c.tapZ = Math.max(L.w("n6", "zakaže") + 0.16, c.roll + 0.5);
    c.done = c.tapZ + 0.08;
    c.lockA = Math.max(L.w("n6", "telefon") - 0.06, c.done + 0.5);   // the same phone, locked, that evening
    c.rem1 = Math.max(L.w("n6", "večer") - 0.1, c.lockA + 0.14);
    c.day2 = L.w("n6", "dva") - 0.28;                   // the next day
    c.rem2 = L.w("n6", "dva") - 0.1;
    c.phOut = L.s("n7") - 0.22;
    /* 5. he cannot come */
    c.sick = c.phOut + 0.04;
    c.phK = L.w("n7", "Sam") - 0.16;                    // Kenan's phone
    c.mov = c.phK + 0.2;
    c.nov = L.w("n7", "mjesto") - 0.02;                 // the slot is taken again
    c.phKout = L.s("n8") - 0.2;
    /* 6. he does not show up again */
    c.again = c.phKout + 0.04;
    c.phM = L.w("n8", "Čeiro") - 0.18;
    c.miss = c.phM + 0.18;
    c.phR = L.w("n8", "ti") - 0.16;                     // the rule, on the barber's phone
    c.pick = L.w("n8", "granicu") + 0.12;
    c.phRout = L.s("m2") - 0.3;
    /* 7. he runs in */
    c.run2 = c.phRout;
    c.inn = L.s("m2") - 0.04;
    c.cut = L.s("n9") - 0.14;                           // in the chair, the tag: ? KM
    c.zero = L.s("n10") + 0.02;                         // 0 KM (PEAK 3)
    c.logoUp = L.e("n10") + 0.46;
    c.endCard = c.logoUp + 0.1;
    c.filmEnd = c.logoUp + 2.0;
    c.brand = c.filmEnd;
    c.whooshes = [c.home, c.back, c.h2, c.sick, c.again, c.run2];
    c.taps = [c.tapS, c.tapZ, c.pick];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["look", "pop.mp3", 0.0, 0.07, 0.0],
    ["rec", "thud.wav", 0.0, 0.16, 0.0],
    ["into", "whoosh-short.mp3", 0.1, 0.08, 0.0],
    ["drop", "flap-light.wav", 0.0, 0.2, 0.0, 0.5],
    ["drop", "impact-bass-1.mp3", 0.0, 0.07, 0.0, 0.5],
    ["t15", "flap-short.wav", 0.0, 0.12, 0.0, 0.3],
    ["run", "flap-light.wav", 0.0, 0.16, 0.0, 0.6], ["run", "flap-light.wav", 0.42, 0.14, 0.0, 0.6], ["run", "flap-light.wav", 0.84, 0.12, 0.0, 0.5],
    ["sum", "thud.wav", 0.0, 0.16, 0.0], ["sum", "impact-bass-1.mp3", 0.0, 0.08, 0.0, 0.5],
    ["rem1", "haptic.wav", 0.08, 0.1, 0.0], ["rem1", "ting.wav", 0.06, 0.08, 0.0],
    ["rem2", "haptic.wav", 0.08, 0.1, 0.0], ["rem2", "ting.wav", 0.06, 0.08, 0.0],
    ["mov", "haptic.wav", 0.08, 0.1, 0.0], ["mov", "ting.wav", 0.06, 0.07, 0.0],
    ["nov", "haptic.wav", 0.08, 0.1, 0.0], ["nov", "ting.wav", 0.06, 0.08, 0.0],
    ["miss", "haptic.wav", 0.08, 0.12, 0.0], ["miss", "ting.wav", 0.06, 0.07, 0.0],
    ["inn", "door-bell.mp3", -0.1, 0.1, 0.0, 0.9],
    ["zero", "flap-short.wav", 0.0, 0.14, 0.0, 0.3], ["zero", "pop.mp3", 0.08, 0.1, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KENAN" },
  /* app truth: bsaas-app send-push copy.ts (reminders: 18:00 the evening before + 2 h before; moves; missed appointments) */
  locks: {
    A1: { date: "četvrtak, 17. decembar", time: "18:00" }, A2: { date: "petak, 18. decembar", time: "15:00" },
    K: { date: "četvrtak, 17. decembar", time: "19:24" }, M: { date: "subota, 19. decembar", time: "17:32" },
  },
  push: {
    rem1: { title: "Sutra imaš termin", body: "Fade · Kenan, sutra u 17:00" },
    rem2: { title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00" },
    mov: { title: "Termin pomjeren", body: "Mirza: Fade, sub 19.12. u 17:00. Ranije: pet 18.12. u 17:00" },
    nov: { title: "Novi termin", body: "Emir: Fade, pet 18.12. u 17:00" },
    miss: { title: "Propušten termin", body: "Fade · Kenan, sub 19.12. u 17:00. Salon ga je označio kao propušten. Još jedan propušten termin i termine ćeš moći zakazati samo pozivom salonu." },
  },
  rule: { cat: "Pravila zakazivanja", title: "Granica nedolazaka",
    opts: [["Isključeno", "Nedolasci se samo broje"], ["1 nedolazak"], ["2 nedolaska"], ["3 nedolaska"], ["5 nedolazaka"]], from: 0, pick: 2,
    capOff: "Nedolasci ne blokiraju zakazivanje.", cap: "Kad dostigne 2 nedolaska, klijent više ne može zakazati u aplikaciji, nego zove salon." },
  lock: { date: "", time: "", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "CHAIRO", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): Thursday noon, he books Friday 17:00 */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "12:10",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Sutra u 15:30", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "10 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Šišanje + brada", sub: "45 min", price: "20 KM" },
      { name: "Dječije šišanje", sub: "20 min", price: "10 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Sutra", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["", "sutra"] },
      { label: "Subota", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["15:30"], timesPick: ["15:30", "16:00", "17:00", "18:30"], timePick: 2, endTime: "17:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 18. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
