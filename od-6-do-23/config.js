/* config.js — THE source of truth for "Od 6 do 23". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav

   The film (brief.md, 2026-12-02), ~35 s, the Glasovna 3D shop:
     1. PROBLEM (slow, tired mood)  06:00, the shop lights come on, Kenan starts a cut → the sun rises and sets in the window while
                the wall clock races 06:00 → 23:00 and clients change in the chair → night, Kenan tired, his phone on the counter
                keeps lighting up with client DMs (a generic messenger) → grey freeze: "Šišaš cijeli dan. / Dopisuješ se cijelu noć."
     2. CHAIRO (medium-fast, upbeat groove)  the logo + "Chairo" on "Čero", colour returns, the phone rises (centred, big, the shop
                blurred behind): the client books himself (Kod koga ćeš? → Kenan → usluga → 17:30 → Zakaži → Zakazano) → flip to
                Kenan's phone: "Novi termin" pushes land → Početna: "8 termina još danas" + "Očekivana zarada" → "Kako izgleda dan?"
                → Dodaj pauzu → "Pauza 13:00–13:30" → Kenan sits down with a coffee (3D) → a second client: 17:30 is taken
                ("Termin je upravo zauzet, izaberi drugi") → 18:00 → Zakazano
     3. CTA     "Znaš frizera kojem ovo treba? Pošalji mu ovaj video." — the video card flies to a barber contact → the logo draws. */
window.Z = {
  /* ---------- 1. the voice ----------  stand-in: edge-tts Goran (the brief). Final = the user's recording or ElevenLabs Sara. */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%", lufs: -19 },
  voices: {},
  captions: false,
  // the ONE line on the grey freeze (the only on-screen text outside the app)
  headline: ["Šišaš cijeli dan.", "Dopisuješ se cijelu noć."],

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "v01", gap: 0.35, say: "Frizer si? Radiš od šest ujutro…" },
    { id: "v02", gap: 0.3, say: "do jedanaest navečer," },
    { id: "v03", gap: 2.3, say: "a opet ništa ne stigneš?" },
    { id: "v04", gap: 2.9, say: "Zato postoji Čero.", cap: "Zato postoji Chairo." },   // v4 (user): no "besplatno" in the voice — the yellow label says it
    { id: "v05", gap: 0.45, say: "Klijenti sami biraju slobodan termin koji im odgovara," },
    { id: "v06", gap: 0.45, say: "ti više nikome ne pišeš." },
    { id: "v07", gap: 0.5, say: "Vidiš koliko termina imaš danas, i koliko ćeš zaraditi." },
    { id: "v08", gap: 0.5, say: "Ubaciš pauzu, i sjedneš." },
    { id: "v09", gap: 0.95, say: "Svako vidi šta je zauzeto, pa nema duplih termina." },
    { id: "v10", gap: 0.55, say: "Znaš frizera kojem ovo treba? Pošalji mu ovaj video." },
  ],
  maxLength: 38,
  endHold: 1.2,
  fadeOut: 0.3,
  endSeconds: 3,

  /* the day (part 1): the wall clock + the sky run on ONE function (Z.hourAt) — 06:00 until the time-lapse, then a whole day to 23:00 */
  day: { h0: 6, h1: 23 },

  /* ---------- 3. music ----------  part 1 = the glasovna "bore" theme (a dull drone + a slow, drooping music-box line, soft ticks
     that race with the time-lapse), cut at the freeze; silence under the headline; a riser into "Čero"; the full groove from there */
  music: { synth: true, bpm: 116, volume: 0.5, sections: [1.0, 0.9, 1.0], floorDb: -40,
    bore: { tick: 0.03, drone: 0.33, tune: 0.075, droop: 1.4 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, Z = window.Z;
    // 1. the morning: frame 0 = 06:00, the room half lit; the lights come on
    c.on = 0.15;
    c.cutA = 0.0;                                              // Kenan is cutting client A from frame 0
    // the time-lapse: from the end of "ujutro" to well after "navečer" (a whole day: the sun rises + sets, 06:00 → 23:00)
    c.tl0 = L.e("v01") - 0.15;
    c.tl1 = Math.max(L.e("v02") + 1.5, c.tl0 + 4.3);
    c.swaps = [c.tl0 + 1.0, c.tl0 + 2.1, c.tl0 + 3.2];          // the clients change in the chair (B, C, D)
    // night: he is tired; the DMs keep coming (stacked, fast) until the freeze
    c.tired = c.tl1 + 0.1;
    // v2: the DMs are cartoon speech clouds rising out of his phone (flat on the counter): 7, faster and faster, all before the freeze
    c.dms = []; { const G = [0.38, 0.34, 0.3, 0.27, 0.25, 0.23]; let t = c.tl1 + 0.15; for (let k = 0; k < 7; k++) { c.dms.push(t); t += G[k] || 0.25; } }
    c.doze = c.tl1;                                            // (the build: the bore tune droops from here)
    c.freeze = L.e("v03") + 0.45;
    c.crash = c.freeze;                                        // (the build: the bore theme stops here)
    c.cap1 = c.freeze + 0.2;
    c.cap2 = c.cap1 + 0.75;
    // 2. the turn: the headline leaves, the logo draws, "Chairo" on "Čero", the colour (and the groove) come back
    // v4 (user: "I don't like the free section"): the turn gets its own clean beat — the headline clears FIRST, then the chair logo
    // draws big + centred, "Chairo" on "Čero", the yellow "Besplatno" label, the colour returns; then the logo shrinks up as the phone rises
    c.hlOut = L.w("v04", "Čero") - 0.95;
    c.brandIn = c.hlOut + 0.34;
    c.wordIn = L.w("v04", "Čero") - 0.06;
    c.color = c.wordIn;
    c.hush = [c.freeze, c.color - 0.95];                       // the music is silent under the headline; a riser into "Čero"
    c.musicIn = c.color; c.replay = c.color;
    c.freeTag = c.wordIn + 0.32;                               // the yellow "Besplatno" label
    c.phoneIn = c.wordIn + 1.2;                                 // the hand-over: the logo shrinks + rises away, the phone rises in
    // v05: the client books himself (the real screens: Kod koga ćeš? → usluga → dan + vrijeme → Zakazano)
    c.aBarber = Math.max(c.phoneIn + 0.6, L.w("v05", "sami") - 0.1);
    c.aN1 = c.aBarber + 0.3;
    c.aUs = c.aN1 + 0.06;
    c.aN2 = c.aUs + 0.42;
    c.aVr = c.aN2 + 0.06;
    c.aDay = Math.max(c.aVr + 0.4, L.w("v05", "slobodan") - 0.05);
    c.roll = 0.5;
    c.scan = 0.6;
    c.free = c.aDay + c.roll + 0.02;                           // the free times scroll by (a stripe over them)
    c.aTime = Math.max(c.free + c.scan + 0.04, L.w("v05", "odgovara") - 0.2);   // back to 17:30
    c.aZakazi = c.aTime + c.roll + 0.06;                       // no idle hold: the tap follows the landed time at once
    c.aDone = c.aZakazi + 0.05;
    c.aCheck = c.aDone + 0.15;
    c.aStripe = c.aCheck + 0.22;
    // v06: flip to KENAN's phone (lock screen): "Novi termin" pushes land quietly, one after another
    c.flip1 = Math.max(c.aStripe + 0.5, L.s("v06") - 0.2);
    c.pushes = [c.flip1 + 0.3]; c.pushes.push(c.pushes[0] + 0.5, c.pushes[0] + 1.0);
    // v07: he taps the top push → Početna: "8 termina još danas" counts up; "Očekivana zarada" counts up in KM
    c.toHome = Math.max(c.pushes[2] + 0.45, L.s("v07") - 0.1);
    c.cnt = Math.max(c.toHome + 0.3, L.w("v07", "termina") - 0.2);
    c.earn = Math.max(c.cnt + 0.6, L.w("v07", "zaradit") - 0.25);
    // v08: "Kako izgleda dan?" → Dodaj pauzu → "Pauza 13:00–13:30" drops in → the 3D shop: Kenan sits down with a coffee
    c.toDay = Math.max(c.earn + 1.0, L.s("v08") - 0.2);
    c.addP = Math.max(c.toDay + 0.45, L.w("v08", "pauzu") - 0.05);
    c.pIn = c.addP + 0.05;
    c.sit = Math.max(c.pIn + 0.55, L.w("v08", "sjedneš") - 0.12);
    c.sitEnd = Math.max(c.sit + 1.5, L.s("v09") - 0.25);
    // v09: a second client (Senad) had 17:30 open: Zakaži → "Termin je upravo zauzet, izaberi drugi" → 18:00 → Zakazano
    c.cl2 = c.sitEnd;
    c.bTap1 = Math.max(c.cl2 + 0.55, L.w("v09", "zauzeto") - 0.15);
    c.bErr = c.bTap1 + 0.05;
    c.bRoll = c.bErr + 0.6;
    c.bTap2 = Math.max(c.bRoll + c.roll + 0.16, L.w("v09", "duplih") - 0.1);
    c.bDone = c.bTap2 + 0.05;
    c.bCheck = c.bDone + 0.15;
    // 3. the CTA (v2): a generic messenger: the chat list → tap "Edo frizer" (on "frizera") → his chat, the video already attached →
    //    tap send (on "Pošalji") → the video bubble lands in the chat, ✓✓ → the logo draws
    c.endIn = Math.max(c.bCheck + 0.75, L.s("v10") - 0.15);
    c.brand = c.endIn;
    c.shareIn = c.endIn;
    c.pick = Math.max(c.endIn + 0.5, L.w("v10", "frizera") + 0.12);   // tap the chat
    c.chatIn = c.pick + 0.05;
    c.attach = c.chatIn + 0.45;                                        // this video drops into his composer (it fills the wait)
    c.plus = c.attach - 0.12;                                          // v5: tap (+) → the video chip appears above the input bar
    c.send = Math.max(c.attach + 0.6, L.w("v10", "Pošalji") - 0.02); // tap send
    c.sentIn = c.send + 0.04;
    c.sent = c.sentIn + 0.42;                                          // ✓✓
    c.logoDraw = Math.max(c.sent + 0.45, L.e("v10") - 0.1);
    c.endWord = c.logoDraw + 0.3;
    c.filmEnd = c.logoDraw + 2.0;
    Z.endSeconds = c.filmEnd - c.endIn;
    // lists for the sounds
    c.taps = [c.aBarber, c.aN1, c.aN2, c.aZakazi, c.toHome, c.addP, c.bTap1, c.bTap2, c.pick, c.plus, c.send];
    c.swipes = [c.aDay, c.aTime, c.bRoll];
    c.flips = [c.flip1, c.cl2];
    c.checks = [c.aCheck, c.bCheck];
    // the bore theme's ticks race with the clock: once a second, fast in the time-lapse, then slow again
    c.ticks = []; { let t = 0.02; while (t < c.freeze - 0.02) { c.ticks.push(t); t += t < c.tl0 || t > c.tl1 ? 1 : 0.12; } }
    c.buzzes = []; c.buzzLen = [];
    c.clipOff = c.tired + 0.6;
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur | cue]  QUIET: about half
     of the njujork/skijanje v1 levels; one sound per beat; voice + music lead */
  sfx: [
    ["on", "click-soft.mp3", 0.0, 0.14, 0.0],              // the lights come on
    ["cutA", "clipper.mp3", 0.0, 0.55, 0.0, "clipOff"],    // the clipper runs all day (under the voice)
    ["cap1", "thud.wav", 0.0, 0.1, 0.0],                   // the headline lands (line 1)
    ["cap2", "thud.wav", 0.0, 0.08, 0.0],                  // (line 2)
    ["brandIn", "whoosh-short.mp3", 0.0, 0.09, 0.0],       // the logo draws
    ["color", "sparkle.mp3", 0.0, 0.1, 0.0],               // the colour comes back
    ["free", "tick.wav", 0.0, 0.06, 0.0],                  // the stripe over the free times
    ["bErr", "wrong.wav", 0.0, 0.07, 0.0],                 // "Termin je upravo zauzet"
    ["cnt", "pop.mp3", 0.0, 0.07, 0.012],                  // the count lands
    ["pIn", "pop.mp3", 0.0, 0.08, 0.012],                  // the Pauza block drops in
    ["sentIn", "whoosh-short.mp3", 0.0, 0.08, 0.0],        // the video bubble lands in the chat
    ["sent", "pop.mp3", 0.0, 0.07, 0.012],                 // ✓✓
    ["logoDraw", "whoosh-short.mp3", 0.0, 0.06, 0.0],
  ],
  ambience: [],
  sfxLists: [
    ["dms", "ting.wav", 0.07, 0.0],                        // each DM: one soft ting
    ["taps", "click-soft.mp3", 0.18, 0.0],
    ["swipes", "tick.wav", 0.07, 0.0],
    ["flips", "whoosh-short.mp3", 0.08, 0.0],
    ["pushes", "ting.wav", 0.08, 0.0],
    ["swaps", "shutter.wav", 0.05, 0.0],                  // v3: a soft shutter on each client swap (the time-lapse frame jump)
    ["checks", "chime.mp3", 0.15, 0.416],                  // "Zakazano"
  ],
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  // the client DMs at night: v2 = cartoon speech clouds rising out of his phone (text only, no app look): [name, text]
  dms: [
    ["Mirza", "Brate imaš li danas?"],
    ["Senad", "A sutra u 5?"],
    ["Adnan", "Ima li šta poslije posla?"],
    ["Edin", "Kad si slobodan?"],
    ["Tarik", "Jesi li tu u subotu?"],
    ["Dino", "Samo fade, 10 min?"],
    ["Faruk", "Javi kad možeš!"],
  ],
  /* the app (real copy: bsaas-app i18n bs + dizajn.html). "Danas" = četvrtak, 3. decembar 2026; the bookings are for petak 4.12.
     Kenan's phone shows 12:58 (the pause he adds is 13:00–13:30; the 3D wall clock in the sitting shot shows 13:05). */
  app: { clock: "12:58", clock2: "13:06", lockDate: "Četvrtak, 3. decembar",
    days: ["Danas", "Sutra", "Pet 4.", "Sub 5.", "Pon 7."], pickDay: 2,
    times: ["15:30", "16:30", "17:30", "18:00", "18:30"], pickTime: 2,
    services: [["Fade", "15 KM", "30 min"], ["Fade + brada", "20 KM", "45 min"], ["Skin fade"], ["Klasično"], ["Makaze"]], pickService: 1,
    bookDate: "Petak, 4. decembar",
    // the second client (Senad, Fade, 30 min, 15 KM): 17:30 + 18:00 were free when he opened it; Mirza just took 17:30–18:15 (Fade +
    // brada, 45 min) → both go (the app shows ONLY free times) → the next free time is 18:30 → Zakazano 18:30 – 19:00 (v2: no overlap)
    times2: ["16:30", "17:30", "18:00", "18:30", "19:00"], pick2a: 1, pick2b: 3, gone2: [1, 2], book2: ["18:30", "18:30 – 19:00"] },
  // the REAL push for a new booking (send-push/copy.ts: "Novi termin", `${client}: ${service}, ${dd} ${d.m.} u ${H:MM}`)
  pushes: [["Novi termin", "Mirza: Fade + brada, pet 4.12. u 17:30"], ["Novi termin", "Adnan: Klasično, pet 4.12. u 15:00"], ["Novi termin", "Edin: Fade, sub 5.12. u 10:30"]],
  // Početna (salon), v2 (user: "8 termina but only 4 rows"): EVERY row of the rest of today is on screen, the count = the rows, the KM =
  // their exact sum (real prices: Fade 15 KM / 30 min, Fade + brada 20 KM / 45 min, Klasično 12 KM / 30 min). Nothing between 13:00
  // and 13:30 (the pause he adds next), nothing after 20:00 (Radno vrijeme 09:00 – 20:00). count + earn are computed in film.js.
  home: { date: "Četvrtak, 3. decembar · 12:58",
    rows: [["13:30", "Faruk", "Fade + brada · do 14:15", "20 KM"], ["14:30", "Tarik", "Klasično · do 15:00", "12 KM"], ["15:00", "Emir", "Fade · do 15:30", "15 KM"], ["16:30", "Haris", "Fade + brada · do 17:15", "20 KM"], ["19:00", "Dino", "Fade · do 19:30", "15 KM"]] },
  // "Kako izgleda dan?" (schedules.dayHours)
  dayHours: { from: "09:00", to: "20:00", pause: "Pauza 13:00–13:30" },
  // the CTA (v2): a generic messenger (neutral light UI, no app brand look): the chat list, then Edo's chat; [initial, name, preview, time, colour]
  share: { chats: [["E", "Edo frizer", "Opet radim do kasno, brate", "22:47", "#E8C46A"], ["M", "Mama", "Javi se kad stigneš", "21:10", "#B9A8D6"],
      ["A", "Amar", "Utakmica u 8?", "20:32", "#9FC2B8"], ["L", "Lejla", "Poslala sam ti slike", "Jučer", "#E39A6E"], ["D", "Damir", "Hvala!", "Jučer", "#8FB3E0"]],
    pick: 0, clock: "22:49", videoLen: "0:36" },
  endCard: { word: "Chairo", drawDuration: 0.6, drawStagger: 0.05 },
};

/* THE CLOCK — one function for everything that shows the time in part 1 (the 3D wall clock + the sky in the window): 06:00 until
   the time-lapse starts, then a whole day (ease in-out) to 23:00 at its end; 23:00+ (a slow real-time minute count) to the freeze.
   From the colour on (part 2) the shop is at midday: 12:58 → 13:05 in the sitting shot. Returns hours (float). */
window.Z.hourAt = (t, c) => {
  const D = window.Z.day;
  if (t >= c.color) return t >= c.sit - 0.01 ? 13 + 5 / 60 + (t - c.sit) / 60 : 12 + 58 / 60;
  if (t <= c.tl0) return D.h0 + t / 3600 * 60;   // (the minutes barely move: +1 min per second of film)
  if (t <= c.tl1) { const u = (t - c.tl0) / (c.tl1 - c.tl0), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); return D.h0 + c.tl0 / 60 + (D.h1 - D.h0 - c.tl0 / 60) * e; }
  return D.h1 + (t - c.tl1) / 60;
};
/* the sky (lib/shop3d.js setDay u): 0 = night … 0.1 dawn … 0.9 dusk … 1 night; an hour → u (sunrise ~7:00, sunset ~16:30) */
window.Z.dayU = (h) => (h < 7 ? 0.04 + 0.06 * (h - 6) : h < 16.5 ? 0.1 + 0.8 * (h - 7) / 9.5 : Math.min(1, 0.9 + 0.1 * (h - 16.5) / 2.5));
