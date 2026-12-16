/* config.js: "Dolazim 27." (dolazim-27/, 2026-12-16). THE source of truth for the film.
   Engine = vrati-reket (lib/engine2d.js + lib/people2d.js, kod-njenih 2.5D drawn style): flat matte layers at depths, one camera
   (+ a SPLIT: two sets, two cameras, top / bottom half, dolazim-27 addition in lib/engine2d.js), people2d figures, speech bubbles
   for dialogue only, no moving mouths, narration without bubble or captions, the REAL funk track (kod-njenih music-funk.wav) with
   dead stops, frizer-me-ostavio's glass outro over the still-playing last scene (pattern: jesi-budan lib/film.js).
   `episode` picks episodes/<episode>.js: the lines (vo), cues, sfx, the picture (Z.picture) and the DOM layer (Z.film).
   Voices: ElevenLabs eleven_v4 since r8 (the owner asked); v1–v8 used edge-tts stand-ins. Never sr-RS. */
window.Z = {
  episode: "dolazim",

  /* ---------- 1. voice ----------  r8 (owner: "build elevenlabs v4 voices for this"): EVERY role on ElevenLabs eleven_v4, ONE take per
     line (tools/eleven-v4.mjs, prompts in assets/vo-takes/raw/prompts.json, the call log in assets/vo-takes/raw/chars.log), words from
     free local Whisper (tools/v4-pick.mjs → assets/vo-takes/<line id>.mp3 + words.json). Cast (narrator ≠ every in-scene voice):
     Kenan = Ivan jJ1MUnCKtrOI23TlUUHc · Faruk = Slobodan adxhr4Ei7ASJ3Cz7fxwX · Haris = Davor kpx2bGcCm6NK1UJ5jxMH · Emir = Martin
     CgDf4YS1Sotf0h6n2vtV · Dino = Marko "Conversational, Detached" peXmQaCErbfrWCM5FqjH · narrator = Dominik 5yVJCbHWDunWzfyT4PLW.
     The chorus: 5 real takes (Slobodan lead, Davor, Martin, Marko, Jusuf mP6GNwIkel9neaN9zZIg) + 3 pitch-shifted copies (±1.5–2 st).
     voice.tempo = atempo (pitch kept) per role, the owner's voiceEq on every line, inner pauses squeezed. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19,
    tempo: { nar: 1.12, kenan: 1.06, faruk: 1.08, haris: 1.1, emir: 1.1, dino: 1.1, g1: 1.06, g2: 1.06, g3: 1.06, g4: 1.06, g5: 1.06, g6: 1.06, g7: 1.06, g8: 1.06 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",   // the owner's cleanup EQ (memory.md)
  squeeze: { thr: -38, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,
  maxLength: 44, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 2. music: kod-njenih's real recorded funk track at a fixed level; the episode sets the dead stops ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 3. look ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BRKO BARBER" },

  /* ---------- 4. the end card (frizer-me-ostavio endCta, the glass quick CTA; no logo, no counter) ---------- */
  endCta: { lines: ["Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin."], barber: "Uzmi Chairo besplatno · link u bio" },   // v5 (owner): "ovo" added; one big line + one pill

  /* ---------- 5. app truth (bsaas-app copy) ---------- */
  dms: [   // the DMs on Kenan's phone (a GENERIC messenger card: avatar + name + text)
    ["Faruk · Minhen", "Brate dolazim 27., čuvaj mi termin", "#3E7CC0"],
    ["Haris · Beč", "Dolazim 27. brate", "#C9703E"],
    ["Emir · Malmö", "Brate 27. čuvaj", "#3FA37A"],
    ["Dino · Stuttgart", "I ja 27.", "#8E6FB8"],
    ["Adnan", "27. brate", "#D0A23A"],
    ["Tarik", "čuvaj 27.", "#C8343B"],
    ["Senad", "27.!!", "#4C7FC9"],
  ],
  lock: { date: "subota, 26. decembar", time: "21:40", count: 0, messages: [] },
  push: { app: "Chairo", when: "sada", title: "Sutra imaš termin", body: "Fade · Kenan, sutra u 14:00" },
  /* v3: the two held-phone shots, in screen px (shared by episodes/dolazim.js = the camera and lib/film.js = the phone rig + his arm).
     k = camera zoom on Faruk; head = where his head centre sits on screen; s = phone scale (1 = 404 px wide incl. the frame).
     mun: seated, elbow ON the table, forearm up, the phone beside his head (his shoulders, chest and the whole arm read);
     air: standing, the phone at his chest (his left hand), the other hand on the suitcase handle; after the banner the camera
     pushes ×m about the screen point pivot (the pose stays; the banner ends ~1.6× = readable at 720p, his face at the top). */
  held: {
    mun: { k: 3.6, head: [270, 760], s: 1.0, elbow: [75, 250], fore: 150, tilt: 10 },
    air: { k: 3.0, head: [380, 560], s: 1.0, phone: [650, 1176], m: 1.65, pivot: [530, 860] },
  },
  /* the real Chairo client app (lib/screens.js): Kenan → Fade 15 KM → Nedjelja 27. decembar → 14:00 (only free times) → Zakazano.
     27 Dec 2026 is a SUNDAY: the day drum says Nedjelja (open point for the owner, NARACIJA.md). */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "18:12",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Ned 27.12. u 14:00", look: "kenan" }],
    services: [
      { name: "Muško šišanje", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Brada", sub: "20 min", price: "8 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Nedjelja", sub: "27. decembar", long: "Nedjelja, 27. decembar", phrase: ["u ", "nedjelju"] },
      { label: "Ponedjeljak", sub: "28. decembar", long: "Ponedjeljak, 28. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "29. decembar", long: "Utorak, 29. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["13:30"], timesPick: ["11:30", "13:00", "14:00", "16:30"], timePick: 2, endTime: "14:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Nedjelja, 27. decembar"], ["Vrijeme", "14:00 – 14:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
