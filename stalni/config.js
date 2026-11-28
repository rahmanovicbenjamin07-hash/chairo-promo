/* Chairo — "Stalni termin" (feature series #3: a regular appointment that repeats by itself).
   Same machine as "Pomjeranje": tools/build.mjs speaks every line in vo[], lays the lines out one after
   another (gap = silence before the line) and writes timing.js. Every picture and sound cue is computed
   from those timings.

     node tools/build.mjs      (only new/changed lines are re-spoken; cached in assets/vo/)

   Voice (2026-11-26): the user's own narration (snimak/naracija.m4a), turned into ElevenLabs "Sarah" with
   Voice Changer (tools/voice-change.mjs → snimak/naracija-sarah.mp3), word timing from tools/transcribe.mjs.
   The film keeps the recording's rhythm; each line's rec: [from, to] is its window in the recording (seconds)
   and its say text is what was actually said (word for word — the build checks the word count).
     own voice instead of Sarah: file "snimak/naracija.m4a", words "snimak/naracija.json"
     the free stand-in voice:    { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%", tempo: 1 } (+ gap per line)

   In vo[].say a "|" splits the subtitle into chunks (it is not spoken).
   show = text written on screen when it differs; noCap = no subtitle
   (the app demo has no subtitles — the screens tell it). */
window.Z = {
  voice: {
    provider: "recording",
    file: "snimak/naracija-will.mp3", // ElevenLabs "Will" (soft, friendly male) via Voice Changer, stability 0.4; also brian / sarah
    words: "snimak/naracija-will.json",
  },

  vo: [
    // ---- 1. the problem ----
    { id: "v01", rec: [0, 2.5], say: "Zamisli da si frizer." },
    { id: "v02", rec: [2.5, 9.1], say: "Dino ti dolazi svake dvije sedmice. | Isti dan, isto vrijeme, | isto šišanje." },
    { id: "v03", rec: [9.1, 11.3], say: "I svaki put — | ista poruka." },
    { id: "v04", rec: [11.3, 15.2], say: "A nije samo Dino takav. | Takvih je dvadeset." },
    { id: "v05", rec: [15.2, 18.8], say: "Pišeš isto… | i opet i opet." },
    // ---- 2. the turn ----
    { id: "v06", rec: [18.8, 21], say: "Ako ti se ovo dešava…", noCap: true },
    { id: "v07", rec: [21, 23], say: "Chairo je tu da pomogne.", noCap: true },
    // ---- 3. the app: Kenan makes a regular appointment once, Dino accepts ----
    { id: "v08", rec: [23, 25.4], say: "Dinu napraviš stalni termin…", noCap: true },
    { id: "v09", rec: [25.4, 29], say: "petkom u pola šest, i svake dvije sedmice.", noCap: true },
    { id: "v10", rec: [29, 30.92], say: "On prihvati jednim dodirom…", noCap: true },
    { id: "v11", rec: [30.92, 33.3], say: "…i svaki sljedeći termin je već zakazan.", noCap: true },
    // ---- 4. back in the shop ----
    { id: "v12", rec: [33.3, 37], say: "Manje dopisivanja, | a više vremena za tebe." },
    // ---- 5. end card: no voice ----
  ],
  maxLength: 42, // the build fails if the film would run longer (seconds)
  endHold: 0.9,
  endSeconds: 0, // v6 (user, 2026-11-27): no end card — the film ends on the calm shop
  music: false, // no background music (user, 2026-11-26) — only the voice and the sound effects

  cues: (L) => {
    const c = {};
    // 1. the wall calendar: Dino every second Friday
    c.calIn = 0;
    c.circles = [L.w("v02", "svake") - 0.05, L.w("v02", "dvije") + 0.05, L.w("v02", "sedmice") + 0.15];
    c.sameDay = L.w("v02", "Isti") - 0.05;      // the Friday column lights up
    c.sameTime = L.w("v02", "vrijeme") - 0.1;   // "17:30" stamps into the circles
    c.sameCut = L.w("v02", "šišanje") - 0.1;    // scissors pop on the circles
    // 2. the same chat, again and again
    c.chatIn = L.s("v03") - 0.35;
    c.ex = [c.chatIn + 0.3, L.w("v03", "svaki"), L.w("v03", "ista") - 0.05, L.w("v03", "poruka") + 0.15];
    for (let i = 1; i < c.ex.length; i++) c.ex[i] = Math.max(c.ex[i], c.ex[i - 1] + 0.4);
    c.exIn = c.ex.map((t, i) => t + (i ? 0.25 : 0.4)); // Dino's "Može" lands right after each one
    // 3. not just Dino: Kenan up close, chats piling up around him
    c.crowdIn = L.s("v04") - 0.3;
    c.others = L.w("v04", "samo") + 0.05;
    c.twenty = L.w("v04", "dvadeset") - 0.05;
    c.again = L.s("v05");
    c.sigh = L.w("v05", "opet");
    { // 12 chats pop up around him: four on "A nije samo Dino", the rest faster on "opet i opet"
      const a = c.others, b = c.twenty, d = L.s("v05") + 0.1, e = L.e("v05") - 0.1;
      c.pops = Array.from({ length: 12 }, (_, i) => (i < 4 ? a + i * (b - a) / 4 : d + (i - 4) * (e - d) / 8));
    }
    // 4. the turn: a repeat arrow sweeps the frame to dark
    c.turn = L.e("v05") + 0.15;
    c.turnLine2 = L.s("v07");
    // 5. the app: one phone, flipped from Kenan's side to Dino's
    c.demoIn = Math.max(L.s("v08") - 0.8, L.e("v07") + 0.3); // never before the turn line has been said
    c.segTap = Math.max(L.s("v08") + 0.15, c.demoIn + 0.8);                // Jednom | Stalni termin
    c.dinoTap = L.w("v08", "stalni") + 0.05;       // Dino in the list
    c.nextTap = L.e("v08") + 0.1;                  // Nastavi
    c.wheel = Math.max(L.w("v09", "petkom") - 0.1, c.nextTap + 0.5);        // day + time settle on Pet 13. · 17:30
    c.everyTap = L.w("v09", "dvije") + 0.05;       // "2" — every two weeks
    c.sendTap = L.e("v09") + 0.15;                 // Pošalji Dinu
    c.flip = Math.max(c.sendTap + 0.75, L.s("v10") - 0.2); // the phone turns over: Dino's side
    c.acceptTap = Math.max(L.w("v10", "dodirom") + 0.05, c.flip + 0.85);  // Prihvati
    c.dates = Math.max(c.acceptTap + 0.45, L.w("v11", "svaki") - 0.1); // the dates fill in by themselves
    c.dateRows = [0, 1, 2, 3, 4].map((i) => c.dates + 0.15 + i * 0.24);
    // 6. the shop again: calm, phone face down
    c.shopAgain = L.s("v12") - 0.35;
    c.endIn = L.e("v12") + L.endHold;
    c.endLogo = c.endIn + 0.15;
    c.endLines = c.endIn + 1.0;
    c.endLine2 = c.endIn + 1.4;
    c.endUrl = c.endIn + 1.85;
    return c;
  },

  colors: { ink: "#141414", cream: "#F2EFE6" },

  // 1. the wall calendar (October 2026 starts on a Thursday)
  cal: { month: "OKTOBAR", days: 31, firstWeekday: 3, dino: [2, 16, 30], label: "Dino", time: "17:30" },
  calNov: { month: "NOVEMBAR", days: 30, firstWeekday: 6, dino: [13, 27], label: "Dino", time: "17:30" },
  weekdays: ["PON", "UTO", "SRI", "ČET", "PET", "SUB", "NED"],

  // 2. the same exchange, again and again (a generic messenger — no real brand)
  chat: {
    name: "Dino", status: "na mreži",
    dates: ["Pet 2. okt", "Pet 16. okt", "Pet 30. okt", "Pet 13. nov", "Pet 27. nov"],
    out: "Ćao Dino, petak u 17:30 kao i obično?",
    in: "Može, vidimo se!",
  },
  // 3. everybody else
  crowd: {
    names: ["Haris", "Emir", "Adnan", "Faruk", "Mirza", "Tarik", "Edin", "Senad", "Amar", "Kerim", "Nedim", "Almir"],
    text: "…kao i obično?",
    badge: "20",
  },

  // 5. the app (Kenan is the barber, Dino the client) — real copy from bsaas-app i18n (agenda.flow, bookings.series)
  app: {
    who: { title: "Kome", titleU: "zakazuješ", once: "Jednom", series: "Stalni termin", search: "Ime, korisničko ime ili broj", recent: "Nedavni klijenti",
      rows: [["Dino", "Fade + brada · obično petkom 17:30", "#9FC2B8"], ["Haris", "Fade · danas 09:00", "#E8C46A"], ["Emir", "Samo brada · prošli put 6. nov", "#E39A6E"], ["Adnan", "Fade · prošli put 4. nov", "#B9A8D6"]],
      next: "Nastavi" },
    time: { step: "Stalni · Dino · 3/3", t1: ["Dino, ", "fade + brada", ","], t2: ["petkom u ", "17:30"],
      days: ["Sri 11.", "Čet 12.", "Pet 13.", "Sub 14.", "Pon 16."], dayPick: 2,
      times: ["16:30", "17:00", "17:30", "18:00", "18:30"], timePick: 2,
      repeats: "Ponavlja se", chips: ["Svake sedmice", "2", "3", "4 sedm."], chipPick: 1,
      line0: "Od Pet 13. nov · 17:30 – 18:15 · svake sedmice", line1: "Od Pet 13. nov · 17:30 – 18:15 · svake 2 sedmice",
      send: "Pošalji Dinu" },
    sent: { kicker: "Poslano Dinu", t1: "Svake 2 sedmice", t2: "petkom u 17:30." },
    offer: { head: "Obavijesti", from: "Kenan ti nudi stalni termin", t1: "Svake 2 sedmice", t2: "petkom u 17:30", meta: "Fade + brada · 45 min · 20 KM",
      rows: [["Prvi termin", "Petak, 13. novembar"], ["Gdje", "Brko Barber · Ferhadija 12"]],
      note: "Ne moraš svaki put zakazivati. Kad ne možeš, otkaži samo taj dan, ostali ostaju.", decline: "Ne, hvala", accept: "Prihvati" },
    list: { shop: "Brko Barber", title: "Termini", tabs: ["Nadolazeći", "Prošli"], kicker: "Stalni termin · Kenan", head: "Petkom · 17:30", sub: "Svake 2 sedmice",
      next: ["13", "NOV", "Sljedeći", "Pet · 17:30"], move: "Pomjeri", cancelOne: "Otkaži ovaj", cancel: "Otkaži",
      dates: [["27", "NOV"], ["11", "DEC"], ["25", "DEC"], ["8", "JAN"]], when: "Pet · 17:30" },
  },

  endCard: { word: "Chairo", lines: ["Šišaj.", "Ne dopisuj se."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },

  /* sound effects: [cue name or seconds, file, offset (s, added to the cue), volume, peak (s into the file)] */
  sfx: [
    ["turn", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["turn", "impact-bass-1.mp3", 0.75, 0.35, 0.073],
    ["turnLine2", "sparkle.mp3", 0.6, 0.22, 0.1],
    ["demoIn", "whoosh-short.mp3", 0.2, 0.4, 0.162],
    ["segTap", "click-soft.mp3", 0, 0.7, 0.073], ["segTap", "haptic.wav", 0, 0.5, 0],
    ["dinoTap", "click-soft.mp3", 0, 0.7, 0.073],
    ["nextTap", "click-soft.mp3", 0, 0.7, 0.073], ["nextTap", "haptic.wav", 0, 0.5, 0],
    ["everyTap", "click-soft.mp3", 0, 0.7, 0.073], ["everyTap", "haptic.wav", 0, 0.5, 0],
    ["sendTap", "click-soft.mp3", 0, 0.7, 0.073], ["sendTap", "haptic.wav", 0, 0.5, 0],
    ["flip", "whoosh-short.mp3", 0.2, 0.5, 0.162],
    ["flip", "notification.mp3", 0.55, 0.35, 0.229],
    ["acceptTap", "click-soft.mp3", 0, 0.7, 0.073], ["acceptTap", "haptic.wav", 0, 0.5, 0],
    ["acceptTap", "chime.mp3", 0.35, 0.4, 0.05],
    ["shopAgain", "whoosh-short.mp3", -0.1, 0.3, 0.162],
  ],
  keyVolume: 0.22,
  tickVolume: 0.22,

  // lib/screens.js reads window.CHAIRO.booking when it loads (only portrait() is used here)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "16:44", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
