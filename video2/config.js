/* =====================================================================
   Chairo — "Ne mogu sad". Every time, volume and text lives here.
   Times are in seconds on the final timeline unless marked otherwise.

   After editing, run:   node tools/build.mjs
   It rewrites the timed clips in index.html (and the root length), rebuilds
   the phone buzz and copies the main sequence's sound from chairo-307.
   The Studio preview then reloads.
   ===================================================================== */
window.CHAIRO = {
  fps: 30,

  /* ---------------- 1–3: the footage (hard cuts between scenes, no transitions) ----------------
     Each row is a piece of a source clip, played back to back. trimStart = where in the source
     it starts; duration = time on screen; rate = playback speed (the source used = duration × rate).
     scale = punch-in (1 = fills the 1080×1920 frame); origin = what stays in frame. */
  clips: [
    { scene: 1, id: "irritated", src: "irritated.mp4", trimStart: 0.4, duration: 4.65, scale: 1.0, origin: "50% 50%" }, // to 5.05 of 5.09 s
    { scene: 2, id: "angry", src: "angry.mp4", trimStart: 0, duration: 3.7, scale: 1.1, origin: "50% 35%" }, // from its first frame; ends on the glare
    // scene 3: the wait between the barber stopping and the client getting up plays at 3× (0.9 s → 0.3 s)
    { scene: 3, id: "leaving-a", src: "leaving.mp4", trimStart: 0, duration: 1.9, scale: 1.2, origin: "50% 35%" },
    { scene: 3, id: "leaving-b", src: "leaving.mp4", trimStart: 1.9, duration: 0.3, rate: 3, scale: 1.2, origin: "50% 35%" },
    { scene: 3, id: "leaving-c", src: "leaving.mp4", trimStart: 2.8, duration: 3.2667, scale: 1.2, origin: "50% 35%" }, // to the end of the clip
  ],
  // → scene 1 0–4.65, scene 2 4.65–8.35, scene 3 8.35–13.817; then the main sequence (opens on 1 s of black)

  /* ---------------- moments in the footage (timeline seconds, measured from the frames) ---------------- */
  moments: {
    clipper: [[0, 0.70], [4.65, 6.10], [8.35, 10.15]], // [starts, barber stops] for each cutting part
    leanIn: [1.6, 6.4],         // barber leans in (mutter cues would go here — no mutter files in the folder)
    decline: [2.1333, 6.8667],  // barber presses decline below the camera (first frame his hand is gone
                                // under the bottom edge): scene 1 = frame 64, scene 2 = frame 206
    standUp: 10.69,             // client starts to rise out of the chair (leaving.mp4 2.94 s)
    walkOut: 10.95,             // … and walks out of the shop
    doorBell: 11.15,            // the shop door's bell as he goes through it (off screen)
    stare: 11.45,               // shot change inside leaving.mp4 → the barber's final stare
  },

  /* ---------------- the hook into black ----------------
     Over the stare the camera pushes in slowly; a riser builds, the picture fades to black and a
     low impact lands on the black, its tail dying out in the first second of the main sequence. */
  hook: {
    push: 1.07,                 // extra zoom over the whole stare (on top of the clip's scale)
    fadeOut: 0.5,               // seconds of picture fade to black, ending on the cut
    riser:  { file: "assets/sfx/riser.mp3", db: -9, peak: 4.1, length: 2.2, fadeIn: 1.4 }, // crests on the cut (riser.mp3 peaks at 4.1 s)
    impact: { file: "assets/sfx/impact-bass-1.mp3", db: -12, length: 0.95, fadeOut: 0.7 }, // on the black, gone before the line
  },

  /* ---------------- sound ----------------
     db = gain on the source file (0 = as recorded; the ambience and clipper files are
     recorded very quietly, so they're lifted). The whole mix runs through a −1 dBTP
     ceiling so nothing clips. */
  sound: {
    ambience: { file: "shop-ambience.mp3", db: 8, mediaStart: 20 },          // under scenes 1–3
    clipper:  { file: "clipper.mp3", db: 12, mediaStart: 2, fadeFrames: 2 }, // sharp 2-frame cut-off
    buzz: {
      // chairo-307's phone vibration, pulsing like an incoming call (assets/audio/buzz-call.wav)
      db: -2, on: 0.8, off: 0.7,  // seconds buzzing / silent per pulse
      call1At: 0.5,               // call 1 inside scene 1 (he stops cutting right after)
      call2After: 0.75,           // call 2 starts this long into scene 2 — let him cut first
      call3LeadFrames: 4,         // call 3 starts 4 frames before the cut into scene 3 (J-cut)
      fadeFrames: 2,              // calls 1–2 stop sharply on moments.decline
      fadeOut: 0.5,               // call 3 fades out with the picture
    },
    // call 3 is never declined: it buzzes through the stand-up, the walk-out and the stare.
    chair:  { file: "chair.mp3", db: 6, mediaStart: 0.95, onset: 0.05, length: 0.42, fadeOut: 0.08 }, // one quick creak, onset on standUp
    doorBell: { file: "assets/sfx/door-bell.mp3", db: -4, length: 1.3, fadeOut: 0.4 },
    street: { file: "street.mp3", db: 5, mediaStart: 6, fadeIn: 0.2, hold: 0.9, fadeOut: 0.9 }, // swells in as the door opens (starts with the bell)
    main: {
      // the main sequence's sound is copied from chairo-307's footage cut, where the same
      // sequence starts at sourceAt; taken from `from` s in, so the black stays silent
      sfxSource: "../chairo-307/assets/audio/sfx-mix-footage.wav",
      musicSource: "../chairo-307/assets/audio/music-footage.wav",
      sourceAt: 8.0, from: 1.0,
      sfxDb: 0, musicDb: -5.2,   // as mixed in chairo-307 (music at 0.55)
    },
  },

  /* ---------------- 4–6: the main sequence, reused from the first video ----------------
     Scene times below are local to the main sequence, which starts right after the footage.
     It opens on text.inAt seconds of pure black — that's the 1 s of black + silence. */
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
    tagline: "Ti šišaj. Chairo zakazuje.",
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
