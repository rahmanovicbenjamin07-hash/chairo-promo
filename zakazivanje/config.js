/* Chairo — "Zakazivanje" (feature series #1: booking without messages).
   The film is driven by the voiceover: tools/build.mjs speaks every line in vo[]
   (ElevenLabs, Bosnian), lays the lines out one after another (gap = silence before
   the line), and writes timing.js. Every picture and sound cue below is computed
   from those timings, so changing a line moves everything that hangs on it.

     node tools/build.mjs      (only new/changed lines are re-spoken; cached in assets/vo/)

   In vo[].say a "|" splits the subtitle into chunks (it is not spoken).
   cap = subtitle text when it should differ from what is said; noCap = no subtitle. */
window.Z = {
  /* 2026-12-02: narration = 4 takes the user generated on the ElevenLabs website ("Sara – Sharp & Professional",
     prompts in ELEVENLABS-PROMPT.md), one per section, in assets/takes/. tools/import-takes.mjs cuts them into
     assets/vo/<id>.mp3 + .json at the pauses; build.mjs then never calls the API. The old API voice (premade
     "Sarah", eleven_v4, tempo 1.15) is kept in assets/vo-api-2026-11/. */
  voice: {
    provider: "takes",
    name: "Sara – Sharp & Professional (website)",
    takes: ["assets/takes/1-problem.mp3", "assets/takes/2-turn.mp3", "assets/takes/3-app.mp3", "assets/takes/4-shop.mp3"],
    tempo: 1.08, // sped up after the fact (ffmpeg atempo, pitch kept)
  },

  vo: [
    // ---- 1. the problem ----
    { id: "v01", gap: 0.6, say: "Zamisli da si frizer." },
    { id: "v02", gap: 0.3, say: "Mušterija u stolici, mašinica u ruci…" },
    { id: "v03", gap: 0.15, say: "…i telefon zavibrira." },
    { id: "v04", gap: 0.5, say: "„Brate, imaš li danas išta slobodno?“" },
    { id: "v05", gap: 0.4, say: "Spustiš mašinicu i odgovoriš." },
    { id: "v06", gap: 0.45, say: "„A može pola šest?“ | „A sutra?“", cap: "„A može pola 6?“ | „A sutra?“" },
    { id: "v07", gap: 0.5, say: "Jedan termin — deset poruka." },
    { id: "v08", gap: 0.85, say: "Uvečer ne znaš kome si šta rekao." }, // "Uveče" is read as "jeveče" by the voice; "Uvečer" is read correctly
    { id: "v09", gap: 0.45, say: "Dvojica dođu u isto vrijeme…" },
    { id: "v10", gap: 0.3, say: "…a treći ode drugom." },
    // ---- 2. the turn ----
    { id: "v11", gap: 0.5, say: "Ako ti se ovo dešava…", noCap: true },
    { id: "v12", gap: 0.4, say: "Chairo je tu da pomogne.", noCap: true, mark: "Chairo" }, // spoken "Čero"; thin bar under "Chairo"
    // ---- 3. the app ----
    { id: "v13", gap: 0.7, say: "Mušterija otvori tvoj salon — | i zakaže sama." },
    { id: "v14", gap: 0.4, say: "Izabere frizera." },
    { id: "v15", gap: 0.9, say: "Uslugu — | cijena je odmah tu." },
    { id: "v16", gap: 0.7, say: "Vidi samo slobodne termine — | bez čekanja." },
    { id: "v18", gap: 0.6, say: "Jedan dodir — i zakazano." },
    { id: "v19", gap: 0.75, say: "Stalna mušterija? | „Opet isto?“ — i gotovo." },
    // ---- 4. back in the shop ----
    { id: "v21", gap: 0.7, say: "A ti samo šišaš." },
    { id: "v22", gap: 0.35, say: "Termin ti sam stigne u raspored." },
    // ---- 5. end card: no voice, just Chairo ----
  ],
  maxLength: 60, // the build fails if the film would run longer (seconds)
  endHold: 1.1, // Raspored stays on screen this long after the last line
  endSeconds: 3.6, // seconds of end card (no voice)
  music: false, // 2026-12-02: off — the user rejected the daf (2026-11-26); only voice + sound effects now. "daf" still works

  /* Named moments, computed from the voice timing. L.s(id) / L.e(id) = line start / end,
     L.w(id, "word") = when that word starts being spoken. Used by the picture AND the sound. */
  cues: (L) => {
    const c = {};
    c.shopIn = 0;
    c.clipperOn = 0.15;
    c.buzz1 = L.w("v03", "zavibrira");
    c.chatIn = L.s("v04") - 0.5;              // cut to the phone
    c.msg1 = L.s("v04") + 0.05;
    c.putDown = L.w("v05", "Spustiš");
    c.typeAt = L.w("v05", "odgovoriš") - 0.75;
    c.sent = L.w("v05", "odgovoriš") + 0.35;
    c.msg2 = L.w("v06", "A može");
    c.msg3 = L.w("v06", "A sutra");
    c.msg4 = L.e("v06") + 0.15;               // "Jesi vidio moju poruku?" arrives without narration
    c.flood = L.w("v07", "deset");
    c.waitStrip = L.e("v07") + 0.2;           // the waiting client, shown, not said
    c.eveningIn = L.s("v08") - 0.45;
    c.scroll = L.s("v08") + 0.2;
    c.doorIn = L.s("v09") - 0.3;
    c.lookEach = L.w("v09", "isto") + 0.1;
    c.lostIn = L.s("v10") - 0.25;
    c.lostMsg = L.w("v10", "ode");
    c.turn = L.s("v11") - 0.4;                // cut to the colour card
    c.turnLine2 = L.s("v12");
    c.demoIn = L.s("v13") - 0.75;             // phone rises
    c.homeTap = L.w("v13", "zakaže") + 0.1;
    c.swipe = L.w("v14", "frizera") - 0.1;
    c.tap1 = L.e("v14") + 0.25;
    c.serviceScroll = L.s("v15") + 0.1;
    c.priceHint = L.w("v15", "cijena");
    c.tap2 = L.e("v15") + 0.2;
    c.freeHint = L.w("v16", "slobodne");
    c.dayFlick = L.s("v16") + 0.15;
    c.timeFlick = L.w("v16", "bez") - 0.2;
    c.tap3 = L.w("v18", "dodir") + 0.15;
    c.zeroHint = L.w("v18", "zakazano") + 0.45;
    c.homeAgain = L.s("v19") - 0.4;
    c.repeatTap = L.w("v19", "gotovo") - 0.15;
    c.shopAgain = L.s("v21") - 0.6;
    c.push = L.w("v21", "šišaš") + 0.3;
    c.raspored = L.w("v22", "raspored") - 0.25;
    c.endIn = L.e("v22") + L.endHold;
    c.endLogo = c.endIn + 0.15;
    c.endLines = c.endIn + 1.15;
    c.endLine2 = c.endIn + 1.65;
    c.endUrl = c.endIn + 2.3;
    return c;
  },


  colors: {
    ink: "#141414",
    cream: "#F2EFE6",
    paper: "#E9E4D6",
    floor: "#D8D0BE",
    dusk: "#C7C6C2",
    mirror: "#DDE3DF",
    muted: "rgba(20,20,20,.55)",
  },

  chat: {
    name: "Mirza",
    status: "online",
    first: "Brate, imaš li danas išta slobodno?",
    reply: "Imam u 5.",
    next: ["A može pola 6?", "A sutra?", "Jesi vidio moju poruku?"],
    flood: ["Halo?", "Ja i mali, oba fade", "Javi kad vidiš", "??", "Može i sutra u 9"],
    counter: ["1 termin", "poruka"],
    wait: "čeka",
    list: [
      ["Mirza", "Može i sutra u 9", "17:41", 4],
      ["Senad", "Jel slobodno u 12?", "17:20", 2],
      ["Adnan", "Brate odgovori 🙏", "16:58", 3],
      ["Tarik", "Ima li šta prije posla?", "16:30", 1],
      ["Dino", "Samo brada, 10 min", "15:12", 2],
      ["Faruk", "Može subota u 8?", "14:47", 1],
      ["Haris", "Ja bih ko prošli put", "13:05", 1],
      ["Emir", "Halo", "12:30", 2],
      ["Edin", "Imaš li danas išta?", "09:14", 1],
    ],
    lost: { name: "Edin", asked: "Imaš li danas išta?", askedAt: "09:14", text: "Ništa, otišao sam drugdje.", at: "17:52" },
    door: "Ja sam u 17:30.",
  },

  home: { salon: "Brko Barber", hello: "Ćao Dino", cta: "Zakaži termin", where: "Ferhadija 12 · danas do 20:00",
    repeat: { label: "Opet isto?", what: "Fade + brada · Kenan", when: "Prvi slobodan: subota u 16:00" } },
  repeatDone: { dayPick: 3, timePick: 2, rows: [["Dan", "Subota, 10. oktobar"], ["Vrijeme", "16:00 – 16:45"], ["Plaćanje", "U salonu"]] },
  floodGaps: [0, 0.32, 0.6, 0.84, 1.05],

  hints: { price: "Cijena odmah", free: "Samo slobodni termini", zero: "0 poruka" },

  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Dino: Fade + brada, pet 9.10. u 17:30" },
  raspored: {
    title: "Raspored", day: "Petak, 9. oktobar",
    rows: [["15:30", "Adnan", "Fade · do 16:00"], ["16:15", "Senad", "Klasično · do 16:45"], ["17:30", "Dino", "Fade + brada · do 18:15"], ["18:30", "Haris", "Fade · do 19:00"]],
    newRow: 2,
  },

  endCard: { word: "Chairo", lines: ["Šišaj.", "Ne dopisuj se."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },

  /* sound effects: [cue name or seconds, file, offset (s, added to the cue), volume, peak (s into the file)] */
  sfx: [
    ["buzz1", "buzz-0.42.wav", 0, 0.8, 0],
    ["buzz1", "buzz-0.42.wav", 0.55, 0.7, 0],
    ["msg1", "notification.mp3", 0, 0.35, 0.229],
    ["sent", "pop.mp3", 0, 0.5, 0.12],
    ["msg2", "buzz-0.25.wav", 0, 0.6, 0], ["msg3", "buzz-0.25.wav", 0, 0.6, 0], ["msg4", "buzz-0.25.wav", 0, 0.6, 0],
    ["flood", "buzz-0.25.wav", 0, 0.5, 0], ["flood", "buzz-0.25.wav", 0.32, 0.45, 0], ["flood", "buzz-0.25.wav", 0.6, 0.45, 0],
    ["flood", "buzz-0.25.wav", 0.84, 0.4, 0], ["flood", "buzz-0.25.wav", 1.05, 0.4, 0],
    ["lostMsg", "buzz-0.25.wav", 0, 0.55, 0],
    ["turn", "impact-bass-1.mp3", 0, 0.35, 0.073],
    ["demoIn", "whoosh-short.mp3", 0.25, 0.5, 0.162],
    ["homeTap", "click-soft.mp3", 0, 0.7, 0.073], ["homeTap", "haptic.wav", 0, 0.5, 0],
    ["tap1", "click-soft.mp3", 0, 0.7, 0.073], ["tap1", "haptic.wav", 0, 0.5, 0],
    ["tap2", "click-soft.mp3", 0, 0.7, 0.073], ["tap2", "haptic.wav", 0, 0.5, 0],
    ["tap3", "click-soft.mp3", 0, 0.7, 0.073], ["tap3", "haptic.wav", 0, 0.5, 0],
    ["tap3", "chime.mp3", 0.6, 0.45, 0.05],
    ["repeatTap", "click-soft.mp3", 0, 0.7, 0.073], ["repeatTap", "haptic.wav", 0, 0.5, 0],
    ["repeatTap", "sparkle.mp3", 0.5, 0.3, 0.1],
    ["push", "notification.mp3", 0, 0.4, 0.229],
    ["raspored", "pop.mp3", 0.35, 0.45, 0.12],
  ],
  // typed letters in the chat reply (one soft key per letter)
  keyVolume: 0.25,
  // wheel detents while a drum rolls
  tickVolume: 0.22,

  booking: {
    statusTime: "17:02",
    appFont: "Plus Jakarta Sans",
    typeMs: 26, eraseMs: 14,
    who: "Kod koga ćeš?",
    barbers: [
      { name: "Lejla", sub: "Šišanje, boja", next: "Sutra u 10:00", look: "long" },
      { name: "Kenan", sub: "Tvoj frizer", next: "Danas u 15:30", look: "kenan" },
      { name: "Amar", sub: "Skin fade, dizajn", next: "Sutra u 12:30", look: "curly" },
      { name: "Haris", sub: "Klasično, makaze", next: "Petak u 9:00", look: "short" },
    ],
    barberStart: 2, barberPick: 1,
    doesWhat: "mi radi…", does: "mi radi",
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 6 }, { label: "Brada" }, { label: "Paketi" }, { label: "Bojanje" }],
    activeChip: 1,
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Makaze", sub: "45 min", price: "18 KM" },
      { name: "Skin fade", sub: "40 min", price: "18 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min · uobičajeno", price: "20 KM" },
      { name: "Dječije", sub: "30 min", price: "12 KM" },
    ],
    serviceStart: 1, servicePick: 4, serviceTitle: "fade + brada",
    searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "7. oktobar", long: "Srijeda, 7. oktobar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "8. oktobar", long: "Četvrtak, 8. oktobar", phrase: ["", "sutra"] },
      { label: "Petak", sub: "9. oktobar", long: "Petak, 9. oktobar", phrase: ["u ", "petak"] },
      { label: "Subota", sub: "10. oktobar", long: "Subota, 10. oktobar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "12. oktobar", long: "Ponedjeljak, 12. oktobar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 2, durationMin: 45,
    timesStart: ["15:00", "15:30", "16:00", "16:30", "17:30", "18:00", "18:30"], // same list as timesPick: one wheel for both days
    timesPick: ["15:00", "15:30", "16:00", "16:30", "17:30", "18:00", "18:30"],
    timePick: 4,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 20 KM",
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade + brada · 45 min", price: "20 KM",
      rows: [["Dan", "Petak, 9. oktobar"], ["Vrijeme", "17:30 – 18:15"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Ferhadija 12", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
