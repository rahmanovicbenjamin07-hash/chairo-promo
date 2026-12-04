/* config.js — THE source of truth for "Od 6 do 23". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav

   The film, v7 (2026-12-03, the user's script): FAST, no waiting.
     1. PROBLEM  06:00 → the time-lapse → 23:00 (the 3D shop) → night: client DMs rise over his phone on the trolley
     2. OLD WAY  v8 (user: no "Znaš zašto?", no grey headline screen): on "To je zato što još ne koristiš Čero" the phone LIFTS off
                the trolley to the camera (the night shop goes dark + soft behind it): the chat ping-pongs with a client (5 → 6 → pola 7
                → 7?) → the paper appointment book slides in: a time struck out, the new one handwritten
     3. CHAIRO   "Sa Čerom, toga nema." → one cut: colour + logo + "Chairo" + Besplatno → v8: the client's home screen: the Chairo app
                installs + opens → Kenan → the time → Zakaži → Zakazano (today 17:30) → Kenan's phone: ONE push for exactly that
                booking → Početna: Mirza's row slides into today → Kako izgleda dan? + Pauza → he sits with a coffee (3D) → 20:14,
                Analitika: the 78 % filled card lights up (what to improve) → next morning 07:40: he opens the day
     4. CTA      "Znaš frizera kojem ovo treba? Pošalji mu ovaj video." — messenger → send → the logo draws. */
window.Z = {
  /* ---------- 1. the voice ----------  stand-in: edge-tts Goran (the brief). Final = the user's recording or ElevenLabs Sara. */
  voice: { provider: "files", dir: "source/sara", ext: "wav", tempo: 1.0, lufs: -19, head: 0.04, tail: 0.05 },   // v15: the user's ElevenLabs Sara takes (v3), the film follows her rhythm
  voiceStandIn: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+18%", lufs: -19 },   // v7: faster (the user: "fast paced")
  voices: {},
  captions: false,
  // the ONE line on the grey freeze (the only on-screen text outside the app)
  headline: null,   // v8 (user: "I don't like that grey screen"): no headline any more — the old way is SHOWN instead

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "v01", gap: 0.12, say: "Jesi li ti frizer koji radi od jutra do mraka," },   // v15: Sara says it in one breath (take 1, first half)   // v9 (user's words)
    { id: "v03", gap: 0.12, say: "a koliko god radio, opet ništa ne stigneš?" },   // v10: no silent gap (pace)
    { id: "v04", gap: 0.4, say: "To je zato što još ne koristiš Ceiro," },
    { id: "v05", gap: 0.15, say: "nego se s klijentima dopisuješ, dogovaraš termine, i sve upisuješ u svesku." },
    { id: "v06", gap: 0.35, say: "Sa Ceirom, toga nema." },
    { id: "v07", gap: 0.35, say: "Klijenti skinu aplikaciju, izaberu frizera i termin, i sami zakažu." },   // v8: every step has its word
    { id: "v08", gap: 0.3, say: "Tebi stigne obavijest, i odmah vidiš svoj raspored." },
    { id: "v09", gap: 0.3, say: "Pauze su jasno postavljene, pa ne gubiš vrijeme bez veze." },
    { id: "v10", gap: 0.35, say: "Na kraju dana vidiš statistiku, i znaš šta da popraviš." },
    { id: "v11", gap: 0.3, say: "A ujutro samo otvoriš raspored, i znaš kako ti izgleda dan." },
    { id: "v12", gap: 0.35, say: "Znaš frizera kojem ovo treba?" },
    { id: "v13", gap: 0.25, say: "Pošalji mu ovaj video." },
  ],

  maxLength: 52,
  endHold: 1.2,
  fadeOut: 0.3,
  endSeconds: 3,

  /* the day (part 1): the wall clock + the sky run on ONE function (Z.hourAt) — 06:00 until the time-lapse, then a whole day to 23:00 */
  day: { h0: 6, h1: 23 },

  /* ---------- 3. music ----------  part 1 = the glasovna "bore" theme (a dull drone + a slow, drooping music-box line, soft ticks
     that race with the time-lapse), cut at the freeze; silence under the headline; a riser into "Čero"; the full groove from there */
  music: { synth: true, bpm: 116, volume: 0.5, sections: [1.0, 0.9, 1.0], floorDb: -40,
    bore: { tick: 0.014, drone: 0.14, tune: 0.034, droop: 1.4 } },   // v6 (user: "the music at the beginning is too loud"): ≈ −7 dB
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, Z = window.Z;
    // 1. the morning → the time-lapse (a whole day, 06:00 → 23:00) → night
    c.on = 0.15;
    c.cutA = 0.0;
    c.tl0 = L.w("v01", "jutra");                               // v10: the day starts racing ON "jutra"
    c.tl1 = Math.max(L.e("v01") + 0.3, c.tl0 + 2.4);         // v10: a faster day (was 3.2 s), dark right after "do mraka"
    c.swaps = [c.tl0 + 0.55, c.tl0 + 1.15, c.tl0 + 1.75];       // the clients change in the chair (B, C, D)
    c.tired = c.tl1 + 0.1;
    // the client DMs rise over his phone on the trolley (7, faster and faster)
    c.dms = []; { const G = [0.25, 0.22, 0.2, 0.18, 0.17, 0.16]; let t = c.tl1 + 0.5; for (let k = 0; k < 7; k++) { c.dms.push(t); t += G[k] || 0.2; } }
    c.doze = c.tl1;
    // 2. the old way, v8: NO freeze, NO headline. On "To je zato…" the phone lifts off the trolley to the camera (the night shop goes
    //    dark + soft behind it), the chat ping-pongs through "dopisuješ, dogovaraš termine", the paper book lands on "svesku"
    c.oldIn = L.s("v04") - 0.12;
    c.freeze = c.oldIn + 0.5;                                  // (the 3D world stops behind the blur)
    c.dive0 = c.oldIn - 0.55;                                  // v13 (user): the camera dives onto the phone on the trolley
    c.dive1 = c.oldIn + 0.25;                                  // (top-down, the phone centred) and the chat phone takes over there
    c.cap1 = c.oldIn + 0.05;                                   // (the floating DMs fade as the phone lifts)
    c.cap2 = c.cap1;
    c.hlOut = c.oldIn;
    c.bubs = []; { const n = Z.oldChat.msgs.length, b0 = c.oldIn + 0.5, st = Math.max(0.32, (L.w("v05", "termine") - b0) / (n - 1)); for (let k = 0; k < n; k++) c.bubs.push(b0 + k * st); }
    c.bookIn = Math.max(c.bubs[4] + 0.2, L.w("v05", "upisuješ") - 0.35);
    c.strike = c.bookIn + 0.35;
    c.write = Math.max(c.strike + 0.2, L.w("v05", "svesku") - 0.2);
    c.writeD = 0.7;
    // 3. the turn (v06): ONE cut on "Čerom" — the old things drop away, colour + logo + "Chairo" + Besplatno, all at once
    c.wordIn = L.w("v06", "Ceirom") - 0.06;
    c.oldOut = c.wordIn - 0.14;
    c.crash = c.oldOut;                                        // v8: the dull bore theme runs under the old way, stops at the turn
    c.brandIn = c.wordIn;
    c.color = c.wordIn;
    c.freeTag = c.wordIn;
    c.hush = [c.oldOut - 0.01, c.color - 0.95];                // (the groove only starts at the colour; a riser into "Čerom")
    c.musicIn = c.color; c.replay = c.color;
    c.phoneIn = c.wordIn + 0.85;
    // v07, v8: "skinu aplikaciju" = his home screen: the Chairo icon installs (a ring fills) → tap → the app opens;
    //   "izaberu frizera" = Kenan; "i termin" = the free times (today); "sami zakažu" = Zakaži → Zakazano
    c.dl0 = c.phoneIn + 0.3;
    c.dl1 = Math.max(c.dl0 + 0.55, L.w("v07", "aplikaciju") + 0.3);
    c.open = c.dl1 + 0.12;
    c.aBarber = Math.max(c.open + 0.42, L.w("v07", "frizera") - 0.05);
    c.aN1 = c.aBarber + 0.22;
    c.aUs = c.aN1 + 0.05;
    c.aN2 = c.aUs + 0.3;
    c.aVr = c.aN2 + 0.05;
    c.roll = 0.42;
    c.scan = 0.45;
    c.free = Math.max(c.aVr + 0.25, L.w("v07", "termin") - 0.1);
    c.aTime = c.free + c.scan + 0.04;
    c.aZakazi = Math.max(c.aTime + c.roll + 0.05, L.w("v07", "zakažu") - 0.05);
    c.aDone = c.aZakazi + 0.05;
    c.aCheck = c.aDone + 0.12;
    c.aStripe = c.aCheck + 0.2;
    // v08: flip to KENAN's phone: the "Novi termin" pushes → he opens one → Početna (his day)
    c.flip1 = Math.max(c.aStripe + 0.3, L.s("v08") - 0.15);
    c.pushes = [c.flip1 + 0.35];                               // v8: ONE push — exactly the booking that was just made
    c.toHome = Math.max(c.pushes[0] + 0.55, L.w("v08", "odmah") - 0.05);
    c.newRow = c.toHome + 0.35;                                // Mirza's row slides into today
    c.cnt = c.newRow + 0.1;
    c.earn = c.cnt + 0.45;
    // v09: Kako izgleda dan? → Dodaj pauzu → "Pauza 13:00–13:30" → the 3D shop: he sits down with a coffee
    c.toDay = Math.max(c.earn + 0.6, L.s("v09") - 0.1);
    c.addP = Math.max(c.toDay + 0.4, L.w("v09", "postavljene") - 0.1);
    c.pIn = c.addP + 0.05;
    c.sit = Math.max(c.pIn + 0.5, L.w("v09", "gubiš") - 0.15);
    c.sitEnd = Math.max(c.sit + 1.2, L.s("v10") - 0.15);
    // v10: the end of the day (20:14, night in the window): Analitika — the week's bars grow, ZARADA counts up
    c.statIn = c.sitEnd;
    c.bars = c.statIn + 0.3;
    c.zar = c.bars + 0.05;
    c.statHi = Math.max(c.bars + 0.9, L.w("v10", "popraviš") - 0.15);   // v8: the 78 % filled card lights up (11 empty slots)
    // v11: the next morning (07:40, dawn in the window): the lock screen → swipe up → the day, ready
    c.mornIn = Math.max(c.statHi + 0.55, L.s("v11") - 0.15);
    c.mOpen = Math.max(c.mornIn + 0.45, L.w("v11", "otvoriš") - 0.05);
    c.cnt2 = c.mOpen + 0.3;
    // 4. the CTA: the chat list → tap "Edo frizer" → (+) → the video chip → send → the video bubble, ✓✓ → the logo draws
    c.endIn = Math.max(c.cnt2 + 0.9, L.s("v12") - 0.15);
    c.brand = c.endIn;
    c.shareIn = c.endIn;
    c.pick = Math.max(c.endIn + 0.5, L.w("v12", "frizera") + 0.12);
    c.chatIn = c.pick + 0.05;
    c.attach = c.chatIn + 0.45;
    c.plus = c.attach - 0.12;
    c.send = Math.max(c.attach + 0.6, L.w("v13", "Pošalji") - 0.02);
    c.sentIn = c.send + 0.04;
    c.sent = c.sentIn + 0.42;
    c.logoDraw = Math.max(c.sent + 0.45, L.e("v13") - 0.1);
    c.endWord = c.logoDraw + 0.3;
    c.filmEnd = c.logoDraw + 2.0;
    Z.endSeconds = c.filmEnd - c.endIn;
    // lists for the sounds
    c.taps = [c.open, c.aBarber, c.aN1, c.aN2, c.aZakazi, c.toHome, c.addP, c.pick, c.plus, c.send];
    c.swipes = [c.free, c.aTime, c.mOpen];
    c.flips = [c.flip1, c.statIn, c.mornIn];
    c.checks = [c.aCheck];
    c.ticks = []; { let t = 0.02; while (t < c.freeze - 0.02) { c.ticks.push(t); t += t < c.tl0 || t > c.tl1 ? 1 : 0.12; } }
    c.buzzes = []; c.buzzLen = [];
    c.clipOff = c.tired + 0.6;
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur | cue]  QUIET: about half
     of the njujork/skijanje v1 levels; one sound per beat; voice + music lead */
  sfx: [
    ["on", "click-soft.mp3", 0.0, 0.14, 0.0],              // the lights come on
    ["cutA", "clipper.mp3", 0.0, 0.4, 0.0, "clipOff"],   // v6: −3 dB (the opening was too loud)    // the clipper runs all day (under the voice)
    ["dl1", "pop.mp3", 0.0, 0.06, 0.012],                  // v8: the app is installed
            ["color", "sparkle.mp3", 0.0, 0.1, 0.0],               // the colour comes back
    ["free", "tick.wav", 0.0, 0.06, 0.0],                  // the stripe over the free times
    ["bookIn", "whoosh-short.mp3", 0.0, 0.06, 0.0],        // the paper book slides in
    ["strike", "tick.wav", 0.0, 0.06, 0.0],                // a time struck out
    ["dive0", "whoosh-short.mp3", 0.0, 0.05, 0.0],          // v13: the camera dives onto the phone
    ["oldOut", "whoosh-short.mp3", 0.0, 0.07, 0.0],        // the old way drops away
    ["bars", "pop.mp3", 0.0, 0.06, 0.012],                 // the bars of the week grow
    ["cnt2", "pop.mp3", 0.0, 0.07, 0.012],                 // the morning count lands
    ["cnt", "pop.mp3", 0.0, 0.07, 0.012],                  // the count lands
    ["pIn", "pop.mp3", 0.0, 0.08, 0.012],                  // the Pauza block drops in
    ["sentIn", "whoosh-short.mp3", 0.0, 0.08, 0.0],        // the video bubble lands in the chat
    ["sent", "pop.mp3", 0.0, 0.07, 0.012],                 // ✓✓
    ["logoDraw", "whoosh-short.mp3", 0.0, 0.06, 0.0],
  ],
  ambience: [],
  sfxLists: [
    ["dms", "ting.wav", 0.07, 0.0],                        // each DM: one soft ting
    ["bubs", "ting.wav", 0.05, 0.0],                       // the old chat ping-pong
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
    days: ["Danas", "Sutra", "Pet 4.", "Sub 5.", "Pon 7."], pickDay: 0,   // v8: he books for TODAY
    times: ["15:30", "17:30", "18:00", "18:30", "19:30"], pickTime: 1,   // v8: only times free TODAY (Haris until 17:15, Dino 19:00)
    services: [["Fade", "15 KM", "30 min"], ["Fade + brada", "20 KM", "45 min"], ["Skin fade"], ["Klasično"], ["Makaze"]], pickService: 1,
    bookDate: "Četvrtak, 3. decembar",
    // the second client (Senad, Fade, 30 min, 15 KM): 17:30 + 18:00 were free when he opened it; Mirza just took 17:30–18:15 (Fade +
    // brada, 45 min) → both go (the app shows ONLY free times) → the next free time is 18:30 → Zakazano 18:30 – 19:00 (v2: no overlap)
    times2: ["16:30", "17:30", "18:00", "18:30", "19:00"], pick2a: 1, pick2b: 3, gone2: [1, 2], book2: ["18:30", "18:30 – 19:00"] },
  // the REAL push for a new booking (send-push/copy.ts: "Novi termin", `${client}: ${service}, ${dd} ${d.m.} u ${H:MM}`)
  pushes: [["Novi termin", "Mirza: Fade + brada, čet 3.12. u 17:30"]],   // v8: ONE push, the booking just made
  // Početna (salon), v2 (user: "8 termina but only 4 rows"): EVERY row of the rest of today is on screen, the count = the rows, the KM =
  // their exact sum (real prices: Fade 15 KM / 30 min, Fade + brada 20 KM / 45 min, Klasično 12 KM / 30 min). Nothing between 13:00
  // and 13:30 (the pause he adds next), nothing after 20:00 (Radno vrijeme 09:00 – 20:00). count + earn are computed in film.js.
  home: { date: "Četvrtak, 3. decembar · 12:58",
    rows: [["13:30", "Faruk", "Fade + brada · do 14:15", "20 KM"], ["14:30", "Tarik", "Klasično · do 15:00", "12 KM"], ["15:00", "Emir", "Fade · do 15:30", "15 KM"], ["16:30", "Haris", "Fade + brada · do 17:15", "20 KM"], ["17:30", "Mirza", "Fade + brada · do 18:15", "20 KM"], ["19:00", "Dino", "Fade · do 19:30", "15 KM"]], newRow: 4 },
  // "Kako izgleda dan?" (schedules.dayHours)
  dayHours: { from: "09:00", to: "20:00", pause: "Pauza 13:00–13:30" },
  // the CTA (v2): a generic messenger (neutral light UI, no app brand look): the chat list, then Edo's chat; [initial, name, preview, time, colour]
  share: { chats: [["E", "Edo frizer", "Opet radim do kasno, brate", "22:47", "#E8C46A"], ["M", "Mama", "Javi se kad stigneš", "21:10", "#B9A8D6"],
      ["A", "Amar", "Utakmica u 8?", "20:32", "#9FC2B8"], ["L", "Lejla", "Poslala sam ti slike", "Jučer", "#E39A6E"], ["D", "Damir", "Hvala!", "Jučer", "#8FB3E0"]],
    pick: 0, clock: "22:49", videoLen: "0:36" },
  // v7 the OLD way: a client chat that ping-pongs ([in|out, text]) and the paper appointment book (handwritten)
  oldChat: { name: "Senad", color: "#A98C6E", clock: "23:12",
    msgs: [["in", "Brate, imaš li sutra u 5?"], ["out", "U 5 ne mogu. Može 6?"], ["in", "A pola 7?"], ["out", "Ajde, pola 7."], ["in", "Ustvari, može li 7?"], ["out", "Može, 7."], ["in", "Može i brada?"], ["out", "Može. Vidimo se."]] },   // v10: 8 fast messages → 7 + brada
  book: { head: "Petak 4.12.", lines: ["9:00 Amar – fade", "10:30 Emir", "17:00 Senad", "18:00 Senad ?"], struck: [3], strikeNow: 2, write: "19:00 Senad + brada" },
  // v7 the next morning (Petak 4.12., 07:40): his day — the bookings from the film are in it (Adnan's push 15:00, Mirza's 17:30)
  morning: { clock: "07:40", lockDate: "Petak, 4. decembar", date: "Petak, 4. decembar · 07:40", label: "termina danas",
    rows: [["09:00", "Amar", "Fade · do 09:30", "15 KM"], ["10:30", "Emir", "Klasično · do 11:00", "12 KM"], ["13:00", "", "Pauza · do 13:30", ""],
      ["15:00", "Adnan", "Klasično · do 15:30", "12 KM"], ["17:30", "Tarik", "Fade + brada · do 18:15", "20 KM"], ["19:00", "Senad", "Fade + brada · do 19:45", "20 KM"]] },   // v8: Senad 19:00 = the time he scribbled in the book
  statClock: "20:14",
  endCard: { word: "Chairo", drawDuration: 0.6, drawStagger: 0.05 },
};

/* THE CLOCK — one function for everything that shows the time in part 1 (the 3D wall clock + the sky in the window): 06:00 until
   the time-lapse starts, then a whole day (ease in-out) to 23:00 at its end; 23:00+ (a slow real-time minute count) to the freeze.
   From the colour on (part 2) the shop is at midday: 12:58 → 13:05 in the sitting shot. Returns hours (float). */
window.Z.hourAt = (t, c) => {
  const D = window.Z.day;
  if (t >= c.color) {   // v7: midday → 13:05 (the coffee) → 20:14 (Analitika, night) → 07:40 the next morning
    if (t >= c.mornIn) return 7 + 40 / 60 + (t - c.mornIn) / 60;
    if (t >= c.statIn) return 20 + 14 / 60 + (t - c.statIn) / 60;
    return t >= c.sit - 0.01 ? 13 + 5 / 60 + (t - c.sit) / 60 : 12 + 58 / 60;
  }
  if (t <= c.tl0) return D.h0 + t / 3600 * 60;   // (the minutes barely move: +1 min per second of film)
  if (t <= c.tl1) { const u = (t - c.tl0) / (c.tl1 - c.tl0), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); return D.h0 + c.tl0 / 60 + (D.h1 - D.h0 - c.tl0 / 60) * e; }
  return D.h1 + (t - c.tl1) / 60;
};
/* the sky (lib/shop3d.js setDay u): 0 = night … 0.1 dawn … 0.9 dusk … 1 night; an hour → u (sunrise ~7:00, sunset ~16:30) */
window.Z.dayU = (h) => (h < 7 ? 0.04 + 0.06 * (h - 6) : h < 16.5 ? 0.1 + 0.8 * (h - 7) / 9.5 : Math.min(1, 0.9 + 0.1 * (h - 16.5) / 2.5));
