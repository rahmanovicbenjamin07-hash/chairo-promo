/* Chairo — "What if every DM got deleted tonight?" · VOICEOVER VERSION
   (a copy of ../dm-deleted with an American female voiceover: af_heart, Kokoro, local).
   Differences from the original: captions are generated from the voiceover timing
   (see `vo` below → vo-timing.js), the four features are 2 s apart instead of 1.5 s
   so each line can be said, and the heart cracks on her "gone".
   One continuous 3D shot of a little town square, seen from a balcony.
   Every caption, HUD label, counter range, camera move, story event and time
   in the film lives here. Times are SECONDS on the story clock (30 fps).
   The film starts `trimStart` seconds into that clock (like trimming a clip's
   head), so film time = story time − trimStart. With trimStart 3 the countdown
   opens on 0:05 and the film is duration − trimStart = 61 s long.

   After changing anything here, run:   node tools/build.mjs
   It rewrites the timed clips in index.html and re-synthesizes the sound
   (assets/audio/music.wav + fx.wav). The picture reads this file directly. */
window.DM = {
  fps: 30,
  duration: 66.5,        // story clock length (film = 63.5 s)
  trimStart: 3,          // the film opens here: countdown starts on 0:05 (0 = the full 0:08)

  /* ---------------- sections (for reference + QA stills) ---------------- */
  sections: [
    ["midnight", 3, 8],
    ["couples", 8, 20],
    ["family", 20, 31],
    ["bridge", 31, 35],
    ["barbers", 35, 49],
    ["setup", 49, 51],
    ["freeze", 51, 52.5],
    ["phone", 52.5, 54],
    ["features", 54, 60],
    ["end", 60, 64],
  ],

  /* ---------------- title (top, serif regular) ---------------- */
  title: { text: "What if every DM got deleted tonight?", in: 3.1, out: 6.8, fade: 0.6 },

  /* ---------------- HUD counter (left, a third of the way down) ----------------
     kind: "countdown" = from → to seconds shown as M:SS
           "count"     = from → to, eased by `curve` ("fast" = climbs fast then keeps creeping, "steady" = linear)
           "ticks"     = integer that steps up once per time in `ticks` (starts at `from`) */
  hud: [
    { from: 0, to: 8.6, label: "ALL DMS ERASED IN", sub: "WORLDWIDE · EVERY APP", kind: "countdown", a: 8, b: 0 },
    { from: 8.6, to: 20, label: "MESSAGES DELETED", sub: "AND COUNTING", kind: "count", a: 0, b: 347180000000, curve: "fast" },
    { from: 20, to: 31, label: "MEMORIES LOST", sub: "BABY PICTURES INCLUDED", kind: "count", a: 0, b: 7490000000, curve: "fast" },
    // 31–35: no HUD (the bridge)
    { from: 35, to: 43, label: "BOOKINGS LOST", sub: "THIS SATURDAY ALONE", kind: "count", a: 0, b: 1284600, curve: "steady" },
    { from: 43, to: 52.5, label: "CLIENTS LEAVING", sub: "TO OTHER BARBERS", kind: "ticks", from0: 0,
      ticks: [43.6, 45.0, 46.2, 47.1, 47.7, 48.15, 48.5, 48.8, 49.05, 49.3, 49.5, 49.7, 49.9, 50.1, 50.3, 50.5, 50.7, 50.9] },
  ],
  hudFreeze: 51.0,                                  // the number stops here…
  hudSnap: { at: 51.75, label: "BOOKINGS LOST", value: "0", sub: "WITH CHAIRO" }, // …then snaps to this
  hudOut: 52.45,                                    // HUD gone as the phone flies in

  /* ---------------- captions: [start, end, text] (italic serif, lower middle) ---------------- */
  // captions: GENERATED from `vo` by tools/build.mjs into vo-timing.js (each caption = one spoken line, on her timing)
  captions: [],

  /* ---------------- the freeze, the slam, the phone ---------------- */
  freeze: 51.0,          // everything stops mid-motion; total silence
  slam: 51.75,           // "CHAIRO" slams in at centre (the only loud sans text in the film)
  slamWord: "CHAIRO",
  phoneFly: 52.5,        // hard whoosh, phone flies up from below and spins once
  phoneLand: 53.0,       // lands dead centre: colour + sound snap back, bass hit
  worldResume: 53.0,     // behind the phone the (blurred) world starts moving again
  features: [            // each pops out of the phone and holds; only one in focus (2 s apart = 4 beats, room for her line)
    { at: 54.0, kind: "profile" },
    { at: 56.0, kind: "repeat" },
    { at: 58.0, kind: "noshow" },
    { at: 60.0, kind: "bars" },
  ],
  fadeToBlack: [62.1, 62.6],

  /* ---------------- end card (black, mirrors the reference) ---------------- */
  endCard: {
    title: "Don't waste your time in DMs.",
    titleAt: 62.65,
    footnote: "YOUR CLIENTS NEVER LIVED IN YOUR DMS · THEY LIVE IN CHAIRO",
    footnoteAt: 63.1,
    logoAt: 63.6,        // the chair draws itself, stroke by stroke
    word: "Chairo",
    url: "chairo.app",
    drawDuration: 1.0,
    drawStagger: 0.07,
  },

  /* ---------------- the world ----------------
     Camera shots: where the camera is, what it looks at (= what is in focus),
     lens (vertical fov in degrees) and aperture (blur strength in px; higher = shallower focus). */
  shots: {
    wide:      { pos: [0.0, 7.7, 24.0], look: [0.6, 3.6, -2.0], fov: 52, aperture: 7 },
    midnight:  { pos: [-0.3, 7.6, 23.6], look: [0.2, 3.8, -2.5], fov: 44, aperture: 9 },
    couple:    { pos: [-1.0, 7.9, 23.2], look: [-5.85, 8.35, 0.2], fov: 16, aperture: 34 },
    family:    { pos: [0.2, 7.7, 23.2], look: [0.1, 2.15, -5.4], fov: 16, aperture: 34 },
    square:    { pos: [0.3, 7.9, 24.4], look: [1.2, 3.4, -2.0], fov: 54, aperture: 6 },
    barber:    { pos: [1.0, 7.4, 23.4], look: [5.55, 3.1, 2.0], fov: 21, aperture: 32 },
    barberMed: { pos: [0.6, 7.6, 23.8], look: [4.6, 3.1, 2.8], fov: 25, aperture: 26 },
    chairo:    { pos: [3.6, 7.4, 23.4], look: [13.7, 3.1, 1.9], fov: 18, aperture: 34 },
  },
  // [time, shot, ease into it] — the camera eases from the previous key to this one
  camera: [
    [3, "wide"],
    [7.6, "midnight", "inOut"],
    [8.8, "midnight"],
    [11.6, "couple", "inOut"],
    [19.4, "couple"],
    [22.2, "family", "inOut"],
    [30.6, "family"],
    [34.2, "square", "inOut"],
    [35.0, "square"],
    [37.2, "barber", "inOut"],
    [44.2, "barber"],
    [45.6, "barberMed", "inOut"],
    [48.95, "barberMed"],
    [49.45, "chairo", "whip"],
  ],
  drift: 0.35,           // slow handheld-free drift (units) on top of every shot

  /* time of day: [time, preset] — light blends between keys */
  light: [
    [0, "midnight"],
    [8.5, "midnight"],
    [15, "blue"],
    [23, "dawn"],
    [30, "sunrise"],
    [35, "morning"],
  ],

  /* story events in the world */
  wipe: 8.0,                                   // every chat bubble pops at 0:00
  couple: { phones: 12.4, lookAtEachOther: 14.6, heartCrack: 17.53 },  // heartCrack = her "gone" (v05 at 16.0 + 1.53 s)
  family: { voiceFlatten: [21.6, 23.2], frames: [24.2, 24.8, 25.4, 26.0], flowerShatter: 28.0 },
  barber: {
    clientsArrive: [41.2, 42.6],                // three clients walk up to the door, all at once
    lookAround: 43.2,                           // …and look at each other
    sameTime: [44.6, 46.9],                     // "same time?" bubbles float up and dissolve before reaching him
    leave: [47.15, 47.9, 48.5],                 // clients turn and walk away (first one is the walker in focus)
    driftAway: 47.3,                            // people on the square drift off
  },

  /* ---------------- sound (tools/build.mjs) ---------------- */
  audio: {
    musicVolume: 0.85,        // stem levels in the master (assets/audio/mix.wav)
    fxVolume: 1.0,
    ceiling: -1.5,            // the master's peak limiter, dBFS
    voVolume: 1.0,            // the voice in the master
    voRms: -19,               // each line is levelled to this speech RMS (dBFS) before voVolume
    duckMusic: 7,             // dB the music dips while she speaks
    duckFx: 3,                // dB the effects/ambience dip while she speaks
    featureBpm: 120,                           // the punchy section: grid starts on phoneLand
  },
};

/* ---------------- the voiceover ----------------
   One American woman (Kokoro "af_heart"). Mood = speed + a small pitch shift:
   sad (midnight → the bridge), tense (the barbers), happy (from the CHAIRO slam on).
   at   = when the line starts on the story clock (pushed later if the previous line is still talking)
   say  = what she says (spelled for speech), show = the caption (null = no caption: the word is already on screen)
   cut  = the freeze cuts her off mid-line. speed = per-line override of the mood speed. Edit a line, run node tools/build.mjs: only changed lines are re-spoken. */
window.DM.vo = {
  voice: "af_heart",
  moods: {
    sad: { speed: 0.92, pitch: 0.975 },
    tense: { speed: 1.12, pitch: 1.0 },
    happy: { speed: 1.12, pitch: 1.035 },
  },
  lines: [
    { id: "v01", at: 3.3, mood: "sad", say: "It's almost midnight." },
    { id: "v02", at: 4.85, mood: "sad", say: "Every DM in the world is about to disappear." },
    { id: "v03", at: 9.6, mood: "sad", say: "Couples wake up first." },
    { id: "v04", at: 12.4, mood: "sad", say: "No proof of who said, I'm fine, first.", show: "No proof of who said ‘I'm fine’ first." },
    { id: "v05", at: 16.0, mood: "sad", say: "The first, I love you... gone.", show: "The first ‘I love you’… gone." },
    { id: "v06", at: 20.9, mood: "sad", say: "Mom's four hundred voice messages.", show: "Mom's 400 voice messages." },
    { id: "v07", at: 23.8, mood: "sad", say: "Every baby photo in the family group." },
    { id: "v08", at: 26.6, mood: "sad", say: "Grandma's good-morning flowers." },
    { id: "v09", at: 29.4, mood: "sad", say: "Gone." },
    { id: "v10", at: 31.6, mood: "sad", say: "But some people lose more than memories." },
    { id: "v11", at: 35.5, mood: "tense", say: "Barbers." },
    { id: "v12", at: 37.0, mood: "tense", say: "Their whole week lived in DMs." },
    { id: "v13", at: 39.0, mood: "tense", say: "Saturday is fully booked. With who?" },
    { id: "v14", at: 41.3, mood: "tense", say: "Three clients. Same time. Ten o'clock.", show: "Three clients. Same time. 10:00." },
    { id: "v15", at: 44.1, mood: "tense", say: "Regulars text, same time?, to no one.", show: "Regulars text ‘same time?’ to no one." },
    { id: "v16", at: 46.5, mood: "tense", say: "And slowly... clients start going somewhere else.", show: "And slowly… clients start going somewhere else." },
    { id: "v17", at: 49.0, mood: "tense", speed: 1.2, say: "Except one barber." },
    { id: "v18", at: 50.2, mood: "tense", speed: 1.2, say: "The one who books through", show: "The one who books through—", cut: true },
    { id: "v19", at: 51.78, mood: "happy", say: "Chairo!", show: null },
    { id: "v20", at: 54.05, mood: "happy", say: "Clients who book only you." },
    { id: "v21", at: 56.05, mood: "happy", say: "Regulars on repeat. Automatically." },
    { id: "v22", at: 58.05, mood: "happy", say: "No-shows? Blocked." },
    { id: "v23", at: 60.05, mood: "happy", say: "Every booking. Every euro. Counted." },
    { id: "v24", at: 62.7, mood: "happy", say: "Don't waste your time in DMs.", show: null },
    { id: "v25", at: 64.25, mood: "happy", say: "Chairo dot app.", show: null },
  ],
};

/* the app screen on the phone (Raspored, the barber side — lifted from poruke-vs-chairo) */
window.DM.raspored = {
  title: "Raspored",
  dateStrip: [["Pon", 2], ["Uto", 3], ["Sri", 4], ["Čet", 5], ["Pet", 6], ["Sub", 7]],
  dayPick: 5,
  dayLabel: "Subota, 7. novembar",
  summary: "9 termina · 147 KM",
  pause: { slot: 4, label: "Pauza", sub: "ručak · do 14:00" },
  // [time, name, service, KM, portrait]
  rows: [
    ["09:00", "Mirza", "Fade · do 09:30", 15, "short"],
    ["10:00", "Senad", "Klasično · do 10:30", 12, "kenan"],
    ["11:00", "Adnan", "Fade + brada · do 11:45", 20, "curly"],
    ["12:00", "Edin", "Fade · do 12:30", 15, "long"],
    ["13:00", null],
    ["14:00", "Tarik", "Skin fade · do 14:40", 18, "short"],
    ["15:00", "Dino", "Fade · do 15:30", 15, "curly"],
    ["16:00", "Faruk", "Samo brada · do 16:20", 8, "kenan"],
    ["17:00", "Haris", "Fade + brada · do 17:45", 20, "long"],
    ["18:00", "Emir", "Fade · do 18:30", 15, "short"],
  ],
  barber: { name: "Kenan", salon: "Brko Barber" },
};

window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" } };
