/* config.js — THE source of truth for "Dijaspora stiže" (a product-placement storytime, reach film, Dec 2026).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav

   The story (picked 2026-12-06 from the 10 ideas, #1): Emir lives in Munich. Every December the whole diaspora comes home on the
   same days and everyone wants a haircut at Kemal's: last year he stood five hours in the snow, reached the door — and Kemal locked
   it. He went to the New Year's dinner like a caveman (Mama: "…ili iz pećine?"). This year, back in October, Kemal put a booking link
   (Chairo) on his profile; from Munich Emir took Saturday 26 December at 10:00 in two minutes. On the day: the same queue, the same
   snow — he walks past all of them ("Ej, brate! Ima red!"), Kemal opens the door: "Emire, deset sati. Izvoli." The queue presses its
   faces to the glass while he gets cut. New Year's dinner: "E, sad ličiš na čovjeka!" CTA: a comment question for the diaspora.
   Chairo is never pitched: the link and the booking are just how the story happens.
     1. HOOK      the street in front of BERBERNICA KEMAL, snowing: cars with German / Austrian / Swiss plates, a long queue; crane up
     2. PET SATI  Emir in the queue: a time-lapse (day → dusk, snow piles on him, the men ahead go one by one)
     3. ZAKLJUČA  he reaches the door — Kemal turns the sign to ZATVORENO and locks it in his face
     4. DOČEK     New Year's Eve dinner: his hair a disaster; Mama: "Sine, jesi ti to došao iz Njemačke, ili iz pećine?"
     5. MINHEN    October, his flat in Munich (Oktober on the calendar): the camera flows over his shoulder onto his phone:
                  Kemal's profile → the booking link → the web booking (Chairo): Muško šišanje → sub 26 → 10:00 → "Termin je zakazan"
     6. 26.12.    the same street, the same queue, morning; he walks past everyone; a man in the queue: "Ej, brate! Gdje ćeš, ima red!"
     7. IZVOLI    Kemal opens the door: "Emire, deset sati. Izvoli." (he checks his phone: the booking)
     8. STOLICA   the mirror shot: Kemal cuts, the queue's faces pressed to the glass door behind them; flash → done, a fresh fade
     9. DOČEK 2   the same dinner, fireworks in the window: "E, sad ličiš na čovjeka!" (she pinches his cheek)
    10. CTA       back on the street (the hook framing = a loop): "Ko od vas dolazi kući za praznike? Napišite iz kojeg grada." → brand */
window.Z = {
  /* ---------- 1. the voices ---------- stand-ins (edge-tts): Emir = Goran (narrator), Mama = Vesna, Kemal = Srećko (hr), the man in
     the queue = Nicholas (sr). The final takes come from the user (ElevenLabs) only after they like the film. */
  /* v8 (user): the final ElevenLabs takes (website, v4), one file per line in assets/vo-takes/<line id>.mp3:
     Emir = Ivan (Clear Croatian Narrator), Mama = Sara (Sharp & Professional), the queue guy = Slobodan, Leo = Luka.
     The edge-tts stand-ins below are kept only for reference (provider "files" ignores them). */
  voice: { provider: "files", dir: "assets/vo-takes", lufs: -19, tempo: 1.12 },   // tempo: the takes ×1.12 (pitch kept) to keep the fast pace
  voiceEdge: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", lufs: -19 },
  /* v2: the man in the queue reads CYRILLIC (the sr-RS voice spelled the Latin "Gdje ćeš" wrong) and no "!"/"?" inside the line
     (edge-tts left ~0.9 s of dead air after each one: the "bug in talking" at 33–36 s in v1) */
  voices: { mama: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+16%" }, kemal: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%" }, red: { provider: "edge", id: "sr-RS-NicholasNeural", rate: "+20%" } },
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line.
     v2 (user): "Prošle zime … sat i po"; the "26. decembar" line is NOT spoken any more — a date tag on screen instead (#tag);
     the comment question at the end is gone; everything faster.
     v3 (user: "a better hook… a story"): the hook is a joke + a visual twist (a line of foreign cars + people with suitcases = "the
     border"… the camera rises: it's the barber's); the story gets a spine: last year's FAMILY PHOTO (the caveman) goes round every
     family group → that's why he books → this year's photo lands on top of it. */
  vo: [
    { id: "v01", gap: 0.05, say: "Ovo nije red na granici, ovo je red kod frizera." },
    { id: "v02", gap: 0.15, say: "Prošle zime sam u njemu čekao sat i po." },
    { id: "v03", gap: 0.3, say: "Dođem na red, a on zaključa." },
    { id: "v05", who: "mama", gap: 1.15, say: "Sine, jesi ti došao iz Njemačke, ili iz pećine?" },
    { id: "v06f", gap: 1.0, say: "Mama je tu sliku poslala u sve familijarne grupe." },
    { id: "v06", gap: 0.15, say: "Ove godine Leo stavi link za zakazivanje na profil." },
    { id: "v07", gap: 0.1, say: "Iz Minhena uzmem subotu u deset, dvije minute posla." },
    { id: "v09", who: "red", gap: 1.5, say: "Ej brate, gdje ćeš, ima red!" },
    { id: "v10", who: "kemal", gap: 0.15, say: "Emire, deset sati, izvoli." },
    { id: "v11", gap: 0.2, say: "Ušao sam za minut, izašao za dvadeset." },
    { id: "v13", who: "mama", gap: 0.7, say: "E, sad ličiš na čovjeka!" },
  ],

  maxLength: 58,
  endHold: 1.0,
  fadeOut: 0.3,
  endSeconds: 0,

  /* ---------- 3. music ---------- "dijaspora" (tools/build.mjs): a warm Balkan groove in A minor (Am – Dm – G – C … E) with an
     accordion (musette) tune. The hook: the groove, light. The time-lapse: a low pad + a ticking clock that runs faster. The lock: it
     STOPS dead (the comic beat) and stays out under the dinner (only a sad low note). Munich: it comes back (a riser) and grows; the
     street + the chair: full; the second dinner: full + sleigh bells; a soft resolve under the brand. */
  /* v2 (user): "the background music is shit, remove it totally" (that was the synthesized score).
     v6 (user): "you can put music in the video" + "clean audio without any noise in the background" → a REAL recorded track
     (Epidemic "Musical, Loop, Jazz, Fast, Funky, Trumpet, Rhodes", 057b18f4…), stops dead on the lock beat, fades under the brand;
     ducked under the voice by build.mjs. Prepared file: assets/audio/music-dijaspora.wav (from assets/sfx/es/music-funk.mp3). */
  music: { file: "assets/audio/music-dijaspora.wav", volume: 0.27, floorDb: -36 },   // v9 (user): "music is too loud" → about −4 dB more, ~19 dB under the voice
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. HOOK: the street, last December; the crane rises from a plate over the cars to the queue + the shop */
    c.hook = 0;
    c.reveal = L.w("v01", "ovo") - 0.2;       // v3: "…ovo je red kod frizera": the camera rises over the cars, turns to the shop
    c.sign = L.w("v01", "frizera") - 0.1;
    /* 2. PET SATI: on "Prošle" the camera finds Emir in the queue; "pet sati" → the time-lapse (day → dusk), the men ahead go */
    c.wait = L.s("v02") - 0.25;
    c.lapse0 = L.w("v02", "sat") - 0.1;
    c.lapse1 = mx(c.lapse0 + 1.2, L.e("v02") + 0.25);
    /* 3. ZAKLJUČA: he steps up to the door ("red") — Kemal flips the sign + turns the key ("zaključa"); the music stops dead */
    c.atDoor = mx(L.w("v03", "red") - 0.45, c.lapse1 + 0.05);
    c.lock = L.w("v03", "zaključa") - 0.12;
    c.stop = c.lock;
    /* 4. DOČEK: a flash into the dinner; Mama looks at him, puts her fork down, her line */
    c.dinner1 = L.s("v05") - 0.95;   // v4: no "Na doček sam došao ovakav" — the flash to the table shows it
    c.momLook = L.s("v05") - 0.4;
    c.momLine = L.s("v05");
    /* v3: THE PHOTO: everyone turns to the camera (we are the one taking it), the flash, the frame freezes into a print */
    c.pose1 = L.e("v05") - 0.05;
    c.snap1 = L.e("v05") + 0.5;
    /* 5. MINHEN: a flash into his flat in Munich (October): his mirror; he lifts the phone; "link" → the camera flows over his
       shoulder onto it; the 2D phone takes over: profile → link → service → the day → 10:00 → "Termin je zakazan" */
    c.munich = L.s("v06f") + 0.55;   // v4: the narrator starts on the print ("tu sliku")
    c.turn = c.munich;
    c.flowIn = c.munich + 0.4;
    c.pov = c.flowIn + 0.45;
    c.phIn = c.pov - 0.12;
    /* v3: the family group: the photo, then the replies scroll in (laughs) */
    c.msgs = []; { const a = c.phIn + 0.3, b = L.e("v06f") + 0.1, n = 5; for (let i = 0; i < n; i++) c.msgs.push(+(a + (b - a) * i / (n - 1)).toFixed(3)); }
    c.toProf = L.s("v06") - 0.05;
    c.tapLink = mx(c.toProf + 0.5, L.w("v06", "profil") - 0.05);
    c.wbLoad = c.tapLink + 0.2;
    c.tapSvc = mx(c.wbLoad + 0.5, L.w("v07", "Minhena") - 0.1);
    c.wbTime = c.tapSvc + 0.06;
    c.tapDay = mx(c.wbTime + 0.4, L.w("v07", "subotu") - 0.05);
    c.tapSlot = mx(c.tapDay + 0.45, L.w("v07", "deset") + 0.02);
    c.wbDone = c.tapSlot + 0.28;
    c.phOut = mx(c.wbDone + 0.7, L.e("v07") + 0.05);
    /* 6. 26.12. (no voice — the date TAG): a flash onto the street, morning: the same queue; Emir walks past it toward the door */
    c.ext2 = c.phOut + 0.15;
    c.tagIn = c.ext2 + 0.12;
    c.tagOut = c.tagIn + 1.5;
    c.shout = L.s("v09") - 0.3;               // the man in the queue turns, points
    /* 7. IZVOLI: Kemal opens the door, checks his phone, waves him in */
    c.doorOpen = L.s("v10") - 0.5;
    c.enter = L.e("v10") + 0.1;
    /* 8. STOLICA: the mirror two-shot; the faces at the glass; "Izašao" → a flash → the fresh fade, he grins */
    c.chairIn = mx(c.enter + 0.3, L.s("v11") - 0.2);
    c.cutDone = L.w("v11", "izašao") - 0.15;
    /* 9. DOČEK 2: a flash into the dinner (fireworks in the window); her line; she pinches his cheek */
    c.dinner2 = mx(c.cutDone + 0.9, L.s("v13") - 0.7);
    c.momLine2 = L.s("v13");
    c.pinch = L.w("v13", "sad") - 0.1;
    /* v3: THIS year's photo → the print drops onto last year's.
       v5 (user: "the mom's hand is clipping through his head"): she pinches on "sad", lets go, THEN they huddle and she rests
       her hand on his shoulder for the photo (holding the pinch while she slid in swept her arm across his face) */
    c.snap2 = mx(c.pinch + 1.25, L.e("v13") - 0.35);
    c.pair = c.snap2 + 0.8;
    /* 10. THE BUTTON: midnight, the street: fireworks over Berbernica Kemal — and the queue is STILL there, snowed in → the brand */
    c.night = c.pair + 1.3;
    c.endIn = c.night;
    c.endCard = c.night + 0.9;
    c.filmEnd = c.endCard + 1.5;
    c.brand = c.filmEnd;
    c.bed = c.wait;
    c.whip8 = c.dinner2;
    /* the time-lapse clock: ticks that run faster and faster (0.42 s → 0.07 s) */
    c.ticks = []; { let t = c.lapse0; while (t < c.lapse1) { c.ticks.push(+t.toFixed(3)); const k = (t - c.lapse0) / (c.lapse1 - c.lapse0); t += 0.42 + (0.07 - 0.42) * Math.pow(k, 0.6); } }
    /* lists for the sounds */
    c.taps = [c.tapLink, c.tapSvc, c.tapDay, c.tapSlot];
    c.flashes = [c.dinner1, c.munich, c.ext2, c.chairIn, c.dinner2, c.night];
    c.snaps = [c.snap1, c.snap2];
    c.drops = [c.pair];
    c.whooshes = [c.flowIn, c.wait - 0.05, c.reveal, c.toProf];
    c.dones = [c.wbDone];
    c.pops = [c.pinch + 0.15];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file)]  QUIET; one sound per beat */
  sfx: [
    ["lock", "assets/sfx/es/lock-cut.wav", 0.0, 0.5, 0.05],
    ["doorOpen", "assets/sfx/es/doorbell-cut.wav", 0.05, 0.32, 0.43],
    ["tagIn", "pop.mp3", 0.0, 0.035, 0.012],
    ["hook", "assets/sfx/es/horn-cut.wav", 0.12, 0.22, 0.02],
    ["snap1", "assets/sfx/es/shutter-cut.wav", 0.0, 0.5, 0.03],
    ["snap2", "assets/sfx/es/shutter-cut.wav", 0.0, 0.5, 0.03],
  ],
  /* v2: the recorded beds [file, from cue, to cue, volume] (all normalised to −23 LUFS in assets/sfx/es; the voice sits at −19) */
  /* v6 (user): "I want the clean audio without any noise in the background" (the table cutlery "tuk tuk", the street, the room,
     the fireworks, the ezan: all removed). Only voice + music + the short one-shot effects remain. */
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.1, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.022, 0.0],
    ["flashes", "whoosh-short.mp3", 0.018, 0.0],
    /* v6: the clock ticks removed (clean audio) */
    ["dones", "pop.mp3", 0.025, 0.012],
    ["msgs", "ting.wav", 0.035, 0.0],
    ["drops", "whoosh-short.mp3", 0.03, 0.0],
    ["pops", "pop.mp3", 0.02, 0.012],
  ],
  ringback: null,
  clipper: { file: "assets/sfx/es/clipper-cut.wav", volume: 0.3, spans: ["chairIn", "cutDone+0.3"] },
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  /* the 2D phone: centred at x 470 (clear of the TikTok/IG buttons), scale 2.0 */
  phone: { sc: 2.0, x: 470, y: 960 },
  moves: { pan: 0.4 },
  /* 3D framings [pos, target, fov, aperture, set] (metres, in each set's own frame).
     S = the SALON + the STREET: the barber chair at the origin facing +z (the mirror wall z +1.3); the shop front z −2.4 (the glass door
       x 0.55…1.35, the shop window x −1.85…−0.75); outside: the pavement, the queue along the facade (z ≈ −2.85), the street with the
       parked cars (z ≈ −5), the houses across.
     H = his FLAT in Munich: Emir standing at the origin facing +z, the camera is his mirror.
     D = the DINNER: the table at the origin (long side along x), Emir on the far side (z −0.5) facing +z, Mama at the right end. */
  shots3d: {
    /* v3 hook: a low dolly along the car rears (foreign plates, tail lights, exhaust, people with suitcases between the cars = "the
       border"), then on "ovo je red kod frizera" the crane up over the cars + the turn: the queue runs all the way to BERBERNICA KEMAL */
    hook0: [[-22.6, 1.22, -11.8], [-20.0, 0.95, -7.9], 32, 0.0012, "S"],
    hookD: [[-18.4, 1.22, -11.8], [-15.8, 0.95, -7.9], 32, 0.0012, "S"],
    hook1: [[-14.5, 4.1, -6.6], [-2.2, 2.0, -2.75], 32, 0.0006, "S"],
    /* v3: the family photo at the table (we are the camera): the three of them, frontal */
    snap: [[0.24, 1.32, 1.75], [0.24, 1.2, -0.5], 50, 0.0004, "D"],
    queue: [[-2.25, 1.62, -4.15], [-2.45, 1.6, -2.85], 34, 0.0014, "S"],
    queueIn: [[-2.05, 1.66, -3.75], [-2.15, 1.62, -2.85], 30, 0.0018, "S"],
    door: [[1.95, 1.6, -4.0], [0.95, 1.5, -2.7], 36, 0.0012, "S"],
    walk0: [[-3.0, 1.55, -4.7], [-3.6, 1.5, -2.9], 40, 0.001, "S"],
    walk1: [[0.2, 1.6, -4.5], [0.75, 1.45, -2.75], 38, 0.001, "S"],
    shout: [[-0.6, 1.62, -3.9], [-0.95, 1.55, -2.85], 34, 0.0014, "S"],
    izvoli: [[1.42, 1.7, -3.8], [0.92, 1.55, -2.44], 37, 0.0014, "S"],
    two: [[-0.45, 1.45, 1.2], [0.12, 1.42, -0.2], 50, 0.0009, "S"],
    twoIn: [[-0.2, 1.36, 0.85], [0.05, 1.3, -0.1], 34, 0.0012, "S"],
    mirror: [[0.0, 1.56, 1.55], [0.02, 1.5, 0.0], 38, 0.0008, "H"],
    mirrorIn: [[0.0, 1.6, 1.05], [0.0, 1.58, 0.0], 36, 0.001, "H"],
    din: [[0.15, 1.5, 3.3], [0.15, 1.05, -0.3], 36, 0.0007, "D"],
    dinIn: [[0.45, 1.34, 1.35], [0.45, 1.18, -0.4], 34, 0.0011, "D"],
    mama: [[-0.35, 1.3, 0.6], [0.72, 1.2, -0.1], 34, 0.0012, "D"],
    /* v2: the button — midnight, low between two parked cars, looking up at the queue still standing there + the sky (fireworks) */
    night0: [[0.15, 1.5, -9.4], [-0.45, 3.6, -2.4], 60, 0.0004, "S"],
    night1: [[0.15, 1.45, -8.5], [-0.45, 3.7, -2.4], 57, 0.0004, "S"],
  },

  /* the dates: last year Sat 27 Dec 2025 (the queue, the lock); this year booked in October 2026 for Saturday 26 December 2026, 10:00 */
  shop: null,
  salon: { name: "Leo's Barbershop", handle: "leos.barbershop", bio: "Fade · brada · styling · Sarajevo", city: "", link: "chairo.app/book/leo",
    posts: "386", followers: "5.240", following: "211" },
  /* the web booking (bsaas-landing src/content/book.ts, bs, word for word); "Tvoji podaci" + the email code are skipped (the bar
     jumps); the real time picker shows only FREE times: a few are left that Saturday */
  web: { url: "chairo.app/book/leo", serviceTitle: "Izaberi uslugu", timeTitle: "Izaberi dan i vrijeme", barber: "Leo",
    services: [["Muško šišanje", "30 min", "15 KM"], ["Šišanje + brada", "45 min", "20 KM"], ["Brada", "20 min", "8 KM"]], pickService: 0,
    month: "decembar 2026.", days: [["sub", "26", "subota, 26. decembar"], ["pon", "28", "ponedjeljak, 28. decembar"], ["uto", "29", "utorak, 29. decembar"], ["sri", "30", "srijeda, 30. decembar"]],
    times: ["08:30", "10:00", "13:30", "16:00"], pickTime: 1,
    doneTitle: "Termin je zakazan", doneBody: "Potvrdu s linkom za otkazivanje poslali smo na emir@email.com.",
    reference: "Broj rezervacije", ref: "K7D2NW", when: "Kada", whenValue: "subota, 26. decembar 2026. u 10:00", barberK: "Frizer", service: "Usluga", shopK: "Salon" },
  /* the plates on the street (the diaspora: Germany, Austria, Switzerland) */
  plates: [["D", "M · EK 2612"], ["A", "W 41.207 K"], ["D", "S · BH 387"], ["CH", "ZH 52 918"], ["D", "F · AS 1990"], ["A", "G 7 BIH"], ["CH", "SG 19 387"], ["D", "HH · DB 1971"], ["S", "KAF 387"]],
  endCard: { word: "Chairo" },
};
