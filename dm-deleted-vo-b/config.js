/* Chairo — "What if every DM got deleted tonight?" · SHORT VOICEOVER VERSION (B)
   A copy of ../dm-deleted-vo: the couple is replaced by a teenager in his room, texting
   his crush, who overreacts when her messages vanish; the whole film is tightened to
   ~49.5 s (teen 7.5 s, family 8 s, barbers 10 s, features 1.8 s apart).

   One continuous 3D shot of a little town square, seen from a balcony.
   Every caption, HUD label, counter range, camera move, story event and time
   in the film lives here. Times are SECONDS on the story clock (30 fps).
   The film starts `trimStart` seconds into that clock (like trimming a clip's
   head), so film time = story time − trimStart. With trimStart 3 the countdown
   opens on 0:05 and the film is duration − trimStart = 49.6 s long.

   After changing anything here, run:   node tools/build.mjs
   It rewrites the timed clips in index.html, re-speaks changed voiceover lines,
   re-synthesizes the sound and writes the caption timing (vo-timing.js).
   The music and ambience are laid out from `sections`. The picture reads this file directly. */
window.DM = {
  fps: 30,
  duration: 52.6,        // story clock length (film = 49.6 s)
  trimStart: 3,          // the film opens here: countdown starts on 0:05 (0 = the full 0:08)

  /* ---------------- sections: [name, start, end] — the sound is arranged from these ---------------- */
  sections: [
    ["midnight", 3, 8],
    ["teen", 8, 15.5],
    ["family", 15.5, 23.5],
    ["bridge", 23.5, 26.3],
    ["barbers", 26.3, 36.3],
    ["setup", 36.3, 38.3],
    ["freeze", 38.3, 39.8],
    ["phone", 39.8, 41.2],
    ["features", 41.2, 48.5],
    ["end", 48.5, 52.6],
  ],

  /* ---------------- title (top, serif regular) ---------------- */
  title: { text: "What if every DM got deleted tonight?", in: 3.1, out: 6.8, fade: 0.6 },

  /* ---------------- HUD counter (left, a third of the way down) ----------------
     kind: "countdown" = from → to seconds shown as M:SS
           "count"     = from → to, eased by `curve` ("fast" = climbs fast then keeps creeping, "steady" = linear)
           "ticks"     = integer that steps up once per time in `ticks` (starts at `from`) */
  hud: [
    { from: 0, to: 8.6, label: "ALL DMS ERASED IN", sub: "WORLDWIDE · EVERY APP", kind: "countdown", a: 8, b: 0 },
    { from: 8.6, to: 15.5, label: "MESSAGES DELETED", sub: "AND COUNTING", kind: "count", a: 0, b: 347180000000, curve: "fast" },
    { from: 15.5, to: 23.5, label: "MEMORIES LOST", sub: "BABY PICTURES INCLUDED", kind: "count", a: 0, b: 7490000000, curve: "fast" },
    // 23.5–26.3: no HUD (the bridge)
    { from: 26.3, to: 31.3, label: "BOOKINGS LOST", sub: "THIS SATURDAY ALONE", kind: "count", a: 0, b: 1284600, curve: "steady" },
    { from: 31.3, to: 39.8, label: "CLIENTS LEAVING", sub: "TO OTHER BARBERS", kind: "ticks", from0: 0,
      ticks: [32.44, 33.44, 34.3, 34.94, 35.37, 35.69, 35.94, 36.15, 36.35, 36.6, 36.8, 37.0, 37.2, 37.4, 37.6, 37.8, 38.0, 38.2] },
  ],
  hudFreeze: 38.3,                                  // the number stops here…
  hudSnap: { at: 39.05, label: "BOOKINGS LOST", value: "0", sub: "WITH CHAIRO" }, // …then snaps to this
  hudOut: 39.75,                                    // HUD gone as the phone flies in

  /* ---------------- captions: [start, end, text] (italic serif, lower middle) ---------------- */
  // captions: GENERATED from `vo` by tools/build.mjs into vo-timing.js (each caption = one spoken line, on her timing)
  captions: [],

  /* ---------------- the freeze, the slam, the phone ---------------- */
  freeze: 38.3,          // everything stops mid-motion; total silence
  slam: 39.05,           // "CHAIRO" slams in at centre (the only loud sans text in the film)
  slamWord: "CHAIRO",
  phoneFly: 39.8,        // hard whoosh, phone flies up from below and spins once
  phoneLand: 40.3,       // lands dead centre: colour + sound snap back, bass hit
  worldResume: 40.3,     // behind the phone the (blurred) world starts moving again
  features: [            // each pops out of the phone and holds; only one in focus (1.8 s apart = 4 beats at 133 BPM)
    { at: 41.2, kind: "profile" },
    { at: 43.0, kind: "repeat" },
    { at: 44.8, kind: "noshow" },
    { at: 46.6, kind: "bars" },
  ],
  fadeToBlack: [48.5, 49.0],

  /* ---------------- end card (black, mirrors the reference) ---------------- */
  endCard: {
    title: "Don't waste your time in DMs.",
    titleAt: 49.05,
    footnote: "YOUR CLIENTS NEVER LIVED IN YOUR DMS · THEY LIVE IN CHAIRO",
    footnoteAt: 49.5,
    logoAt: 50.0,        // the chair draws itself, stroke by stroke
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
    teen:      { pos: [-1.0, 7.9, 23.2], look: [-5.85, 7.85, 0.2], fov: 16, aperture: 34 },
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
    [8.4, "midnight"],
    [10.4, "teen", "inOut"],
    [15.0, "teen"],
    [17.1, "family", "inOut"],
    [23.0, "family"],
    [25.6, "square", "inOut"],
    [26.2, "square"],
    [27.8, "barber", "inOut"],
    [32.8, "barber"],
    [33.8, "barberMed", "inOut"],
    [36.2, "barberMed"],
    [36.7, "chairo", "whip"],
  ],
  drift: 0.35,           // slow handheld-free drift (units) on top of every shot

  /* time of day: [time, preset] — light blends between keys */
  light: [
    [0, "midnight"],
    [9.0, "midnight"],
    [13, "blue"],
    [18.5, "dawn"],
    [22.5, "sunrise"],
    [26.0, "morning"],
  ],

  /* story events in the world */
  wipe: 8.0,                                   // every chat bubble pops at 0:00
  teen: { heartIn: 9.2, crack: 12.62 },        // her heart bubble appears; cracks on the VO's "Gone" → he overreacts
  family: { voiceFlatten: [16.6, 17.8], frames: [18.4, 18.85, 19.3, 19.75], flowerShatter: 21.3 },
  barber: {
    emptyList: [27.3, 30.5],                    // his empty "Chats" list floats by his phone
    clientsArrive: [31.4, 31.9],                // three clients walk up to the door, all at once ([1] = arrival)
    lookAround: 32.4,                           // …and look at each other
    sameTime: [32.6, 35.0],                     // "same time?" bubbles float up and dissolve before reaching him
    leave: [34.0, 34.6, 35.1],                  // clients turn and walk away (first one is the walker in focus)
    driftAway: 34.1,                            // people on the square drift off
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
    featureBpm: 133.33,       // the punchy section: grid starts on phoneLand (a feature every 4 beats)
    barberBpm: 104,           // the tension pulse under the barbers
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
    sad: { speed: 0.95, pitch: 0.975 },
    tense: { speed: 1.15, pitch: 1.0 },
    happy: { speed: 1.15, pitch: 1.035 },
  },
  lines: [
    { id: "v01", at: 3.3, mood: "sad", say: "It's almost midnight." },
    { id: "v02", at: 4.85, mood: "sad", say: "Every DM in the world is about to disappear." },
    { id: "t03", at: 8.6, mood: "sad", say: "Teenagers take it hardest." },
    { id: "t04", at: 10.3, mood: "sad", say: "Three months of texting his crush." },
    { id: "t05", at: 12.5, mood: "sad", say: "Gone... right before she said yes.", show: "Gone… right before she said yes." },
    { id: "v06", at: 15.6, mood: "sad", speed: 1.02, say: "Mom's four hundred voice messages.", show: "Mom's 400 voice messages." },
    { id: "v07", at: 17.85, mood: "sad", speed: 1.02, say: "Every baby photo in the family group." },
    { id: "v08", at: 20.15, mood: "sad", speed: 1.02, say: "Grandma's good-morning flowers." },
    { id: "v09", at: 22.2, mood: "sad", say: "Gone." },
    { id: "v10", at: 23.6, mood: "sad", speed: 1.02, say: "But some people lose more than memories." },
    { id: "b11", at: 26.4, mood: "tense", say: "Barbers. Their whole week lived in DMs." },
    { id: "v13", at: 28.85, mood: "tense", say: "Saturday is fully booked. With who?" },
    { id: "v14", at: 30.9, mood: "tense", say: "Three clients. Same time. Ten o'clock.", show: "Three clients. Same time. 10:00." },
    { id: "v16", at: 33.4, mood: "tense", say: "And slowly... clients start going somewhere else.", show: "And slowly… clients start going somewhere else." },
    { id: "v17", at: 36.3, mood: "tense", speed: 1.2, say: "Except one barber." },
    { id: "v18", at: 37.4, mood: "tense", speed: 1.2, say: "The one who books through", show: "The one who books through—", cut: true },
    { id: "v19", at: 39.08, mood: "happy", say: "Chairo!", show: null },
    { id: "v20", at: 41.25, mood: "happy", say: "Clients who book only you." },
    { id: "v21", at: 43.05, mood: "happy", say: "Regulars on repeat. Automatically." },
    { id: "v22", at: 44.85, mood: "happy", say: "No-shows? Blocked." },
    { id: "v23", at: 46.65, mood: "happy", say: "Every booking. Every euro. Counted." },
    { id: "v24", at: 49.1, mood: "happy", say: "Don't waste your time in DMs.", show: null },
    { id: "v25", at: 50.75, mood: "happy", say: "Chairo dot app.", show: null },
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
