/* =====================================================================
   Chairo 307 — every text, name, time and duration lives here.
   Times are in seconds. Scene-local times ("at") count from the scene's
   own start. Edit, save, and the Studio preview reloads.

   Two renders:
     index.html                    → main-sequence.mp4   (scenes 2–4, 1080×1920)
     compositions/lockscreen.html  → lockscreen-screen-only.mp4 (1170×2532)

   NOTE: each total length is also written once in its HTML file
   (data-duration on the root) — HyperFrames reads it before scripts run.
   If you change scenes so a total changes, update it there too.
   ===================================================================== */
window.CHAIRO = {
  total: 19.5,                  // main sequence (index.html data-duration)

  colors: {
    bg: "#141414",       // app / booking background
    bgDeep: "#0b0b0b",   // app gradient bottom
    cream: "#F2EFE6",    // primary text
    accent: "#515151",   // buttons, underlines
    black: "#000000",
  },

  scenes: {
    text:    { start: 0,    duration: 4 },
    booking: { start: 4,    duration: 10.5 },
    end:     { start: 14.5, duration: 5 },
  },

  /* ---------------- Lock screen only (compositions/lockscreen.html) ----------------
     The bare iOS screen at 1170×2532 (390×844 pt @3x): no frame, island,
     camera move or shake — the footage provides those. */
  lock: {
    duration: 4,                // also data-duration in compositions/lockscreen.html
    time: "03:07",
    date: "utorak, 21. oktobar",
    carrier: "BH Mobile",
    battery: 3,                 // percent (≤ 20 turns the icon red)
    wakeAt: 0.1,                // screen lights up with the first message (null = lit from frame 0)
    // notification arrival rhythm: gap(i) = max(minGap, firstGap * accel^i)
    firstAt: 0.1,               // first message + first buzz
    firstGap: 0.4,
    accel: 0.8,
    minGap: 0.05,               // → 34 messages land by ~3.0 s
    count: 34,
    appIcon: "messages",        // green Messages-style icon
    stamp: "sada",
    messages: [
      ["Kenan", "Brate, imaš li sutra u 9? 🙏"],
      ["Adnan", "Jel radiš sutra?"],
      ["Haris", "Može za mene i brata u 10?"],
      ["Mirza", "Izvini što kasno pišem 😅"],
      ["Tarik", "Ima li šta prije posla?"],
      ["Emir", "Brate??"],
      ["Dino", "Samo brada, 10 min"],
      ["Amel", "Ja bih ko prošli put"],
      ["Edin", "Koliko je fade sad?"],
      ["Senad", "Halo"],
      ["Nedim", "Jesi budan?"],
      ["Kenan", "Brate ??"],
      ["Faruk", "Može subota u 8?"],
      ["Alen", "Javi kad vidiš"],
      ["Mahir", "Zaboravio sam pisat jučer"],
      ["Jasmin", "Ima li mjesta danas"],
      ["Benjamin", "Može li neko poslije 5?"],
      ["Armin", "Sutra ujutro? 🙏🙏"],
      ["Damir", "Jel slobodno u 12"],
      ["Elvir", "Ja i mali, oba fade"],
      ["Kerim", "Brate odgovori"],
      ["Samir", "Ima li termin za vikend"],
      ["Vedad", "Jesi li vidio poruku"],
      ["Adis", "U 9 može?"],
      ["Nermin", "Halo brate"],
      ["Irfan", "Samo konture"],
      ["Ajdin", "Može danas bilo kad"],
      ["Tarik", "???"],
      ["Muhamed", "Imam svadbu u subotu 😬"],
      ["Belmin", "Javi se"],
      ["Emin", "Brate jesi tu"],
      ["Harun", "Sutra prije 10?"],
      ["Kenan", "Brate 🙏"],
      ["Dino", "Halooo"],
    ],
  },

  /* ---------------- Footage cut (compositions/footage-cut.html) ----------------
     Your clip (assets/footage/combomov.mp4) instead of the lock-screen scene,
     then the main sequence. The times below are moments in the clip, measured
     from its frames — if the clip is re-edited, update them and re-run
     `node tools/build-music.mjs --cut=footage && node tools/build-sfx.mjs --cut=footage`. */
  footage: {
    // the clip is re-timed by tools/prep-footage.mjs → assets/footage/combomov-edit.mp4:
    // [source from, source to, output length] — the top-down shot plays slower so the
    // notifications land one by one instead of all at once (frames are interpolated)
    retime: [[0, 3.6, 3.6], [3.6, 5.85, 3.75], [5.85, 6.5, 0.65]], // the hand push stays at real speed
    duration: 8.0,              // edited clip length; also data-duration / data-start in compositions/footage-cut.html
    // moments below are in SOURCE seconds (as measured in combomov.mp4); the scripts map them through `retime`
    wakes: [[0.97, 1.62], [2.97, 3.6]], // the phone lights up on the nightstand: [on, off] (bedroom shot)
    cutAt: 3.6,                 // cut to the top-down shot
    notifications: [3.63, 3.93, 4.2, 4.4, 4.57, 4.7, 4.8, 4.9], // each new card on the screen
    floodFrom: 4.9,             // from here they pile up: one continuous buzz
    push: 6.03,                 // the hand hits the phone
    slide: [6.05, 6.32],        // it scrapes across the nightstand …
    crash: 6.5,                 // … and smashes on the floor as the clip cuts to black
    riserFrom: 3.6,             // tension fades in with the top-down shot, cresting on the crash
    riserFadeIn: 1.6,           // seconds (output time) for the riser to fade in
  },

  /* ---------------- Full cut (compositions/full.html) ----------------
     The lock-screen render inside the iPhone frame, then the main-sequence
     render, with the sound mix (assets/audio/sfx-mix.wav). Total length =
     lock.duration + total (also data-duration in compositions/full.html). */
  full: {
    phoneScale: 2.02,
    cameraPush: [1.0, 1.14],    // camera scale over the lock part
    vibration: { start: 0.3, peakAt: 3.9, maxPx: 9, perMessageKick: 1.6 },
  },

  /* ---------------- Music (tools/build-music.mjs → assets/audio/music.wav) ----------------
     Synthesized and locked to the cut: creeps in after the line, drops as the
     phone flies in, speeds up through the booking, stops dead on the last tap,
     resolves on "Zakazano", ends on the logo's bell chord. */
  music: {
    volume: 0.55,               // level under the sound effects (data-volume in compositions/full.html)
    introAt: 2.5,               // seconds after the black scene starts (the line types first, in silence)
    bpm: { from: 124, to: 140 },// tempo at the drop → at the last tap
    buildAt: 5.6,               // booking-local: riser + snare roll start (last tap is booking.tap3)
  },

  /* ---------------- Sound (tools/build-sfx.mjs → assets/audio/sfx-mix.wav) ----------------
     Volumes per cue (1 = as recorded). Times come from the scenes above, so
     re-run `node tools/build-sfx.mjs` after changing any timing or volume. */
  sound: {
    notify: 0.22,               // message ding, every notification
    buzz: 0.5,                  // phone vibration (pulses, then one long buzz once they flood)
    buzzFloodGap: 0.2,          // gaps shorter than this merge into the long buzz
    riser: 0.55,                // builds under the flood …
    riserFrom: 1.0,             // … from here until the cut to black
    lockClick: 0.45,            // the screen snaps off — then silence
    swipe: 0.22,                // carousel swipe
    tap: 0.55,                  // button presses
    haptic: 0.6,                // taptic thump under every press + the success bump
    tick: 0.3,                  // wheel detents (service, day, time, carousel)
    caption: 0.28,              // "Tri dodira." / "Gotovo."
    key: 0.32,                  // a soft key click per typed letter of "Postoji lakši način."
    // footage cut only
    room: 0.5,                  // night room tone: crickets outside + a faint electrical hum
    buzzFar: 0.55,              // the phone buzzing on the nightstand, heard from across the room
    push: 0.6,                  // hand hits the phone
    scrape: 0.35,               // phone sliding on wood
    crash: 0.95,                // phone smashing on the floor (hit + glass + bounces)
  },

  /* ---------------- Scene 2 — black, silence, one line ---------------- */
  text: {
    line: "Postoji lakši način.",
    inAt: 1.0,                  // the sequence opens on 1 s of pure black, then a caret blinks in
    typeAt: 1.5,                // typing starts (as the app types its titles)
    typeMs: 34,                 // per letter
    wordPause: 0.045,           // extra beat after each space
    caretBlink: 0.5,            // caret on/off period before and after typing
    outAt: 3.55,
    outDuration: 0.4,
  },

  /* ---------------- Scene 3 — the real booking flow ----------------
     Mirrors bsaas-app booking-flow-modal: one screen, the title is a
     sentence that types itself (erase 14 ms/char, type 26 ms/char), the
     step body fades out (140 ms) and back in (260 ms) between steps. */
  booking: {
    statusTime: "17:02",
    appFont: "Plus Jakarta Sans",   // the app itself uses "Inter" (also bundled)
    // camera / phone
    flyIn: { at: 0, duration: 0.95 },
    zoomIn: { at: 0.85, duration: 0.9, scale: 2.1 },
    zoomOut: { at: 8.45, duration: 1.0, scale: 1.34, y: -150 },
    caption: { text1: "Tri dodira.", text2: "Gotovo.", at: 8.95 },
    fadeOut: { at: 10.0, duration: 0.5 },
    typeMs: 26,                     // typewriter: ms per typed character
    eraseMs: 14,                    // typewriter: ms per erased character

    // step 1 — barber carousel
    who: "Kod koga ćeš?",
    barbers: [
      { name: "Lejla", sub: "Šišanje, boja", next: "Sutra u 10:00", look: "long" },
      { name: "Kenan", sub: "Tvoj frizer", next: "Danas u 15:30", look: "kenan" },
      { name: "Amar",  sub: "Skin fade, dizajn", next: "Sutra u 12:30", look: "curly" },
      { name: "Haris", sub: "Klasično, makaze", next: "Petak u 9:00", look: "short" },
    ],
    barberStart: 2,             // index the carousel starts on (one swipe = one barber)
    barberPick: 1,              // Kenan
    swipe: { at: 1.0, duration: 0.32, settle: 0.45 },
    tap1: 2.15,                 // "Nastavi"

    // step 2 — service drum
    doesWhat: "mi radi…",
    does: "mi radi",
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 6 }, { label: "Brada" }, { label: "Paketi" }, { label: "Bojanje" }],
    activeChip: 1,
    services: [
      { name: "Klasično",     sub: "30 min", price: "12 KM" },
      { name: "Makaze",       sub: "45 min", price: "18 KM" },
      { name: "Skin fade",    sub: "40 min", price: "18 KM" },
      { name: "Fade",         sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min · uobičajeno", price: "20 KM" },
      { name: "Dječije",      sub: "30 min", price: "12 KM" },
    ],
    serviceStart: 1,            // the drum rests on the second row (as in the app)
    servicePick: 4,             // Fade + brada
    serviceTitle: "fade + brada",
    searchLabel: "Traži uslugu",
    serviceScroll: { at: 2.9, duration: 0.3, settle: 0.45 },
    tap2: 4.0,                  // "Nastavi"
    continueLabel: "Nastavi",

    // step 3 — day + time drums; the title's last line follows them
    days: [
      { label: "Danas",       sub: "7. oktobar",  long: "Srijeda, 7. oktobar",  phrase: ["", "danas"] },
      { label: "Sutra",       sub: "8. oktobar",  long: "Četvrtak, 8. oktobar", phrase: ["", "sutra"] },
      { label: "Petak",       sub: "9. oktobar",  long: "Petak, 9. oktobar",    phrase: ["u ", "petak"] },
      { label: "Subota",      sub: "10. oktobar", long: "Subota, 10. oktobar",  phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "12. oktobar", long: "Ponedjeljak, 12. oktobar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0,
    dayPick: 2,
    durationMin: 45,
    // free times of the start day and of the picked day (a new day starts on its first free time)
    timesStart: ["15:30", "16:00", "17:00", "18:30", "19:00"],
    timesPick: ["09:00", "09:30", "10:00", "11:30", "12:00", "13:30", "14:00", "15:00", "16:00", "16:30", "17:30", "18:00", "18:30"],
    timePick: 10,               // 17:30
    dayFlick:  { at: 4.75, duration: 0.25, settle: 0.4 },
    timeFlick: { at: 5.75, duration: 0.22, settle: 0.8 },
    otherDate: "Drugi datum",
    onlyFree: "Samo slobodna vremena",
    bookLabel: "Zakaži · 20 KM",
    tap3: 7.35,

    // confirmed
    done: {
      label: "Zakazano",
      seeYou: "Vidimo se",
      service: "Fade + brada · 45 min",
      price: "20 KM",
      rows: [["Dan", "Petak, 9. oktobar"], ["Vrijeme", "17:30 – 18:15"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje",
      where: "Ferhadija 12",
      directions: "Upute",
      calendar: "Dodaj u kalendar",
      button: "Gotovo",
    },
  },

  /* ---------------- Scene 4 — end card ---------------- */
  end: {
    word: "Chairo",
    tagline: "Posao ostaje u salonu.",
    // other options: "Noći su opet tvoje." · "Večeri pripadaju tvojima." · "Ti šišaš. Ostalo je riješeno."
    url: "chairo.app",
    drawAt: 0.05,
    drawDuration: 1.0,          // all strokes draw together, slightly staggered, one smooth ease
    drawStagger: 0.07,          // delay between strokes (back, seat, cushion, legs)
    wordAt: 0.8,
    taglineAt: 1.3,
    urlAt: 1.9,
  },
};
