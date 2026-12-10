/* config.js — "Dijaspora stiže · crtano": the drawn 2.5D remake of dijaspora/ v9 (same story, same 11 takes, same music).
   The browser loads it with <script src="config.js">; tools/build.mjs (the dijaspora audio build) loads it with vm.

     npm run build    → lays out the ElevenLabs takes (×1.12), writes timing.js (word times + every cue), mixes assets/audio/mix.wav

   Look: the drawn "ulica" world of zaradi-vise/ (flat SVG, one soft shade, no outlines, matte), but every scene is a MULTIPLANE
   (lib/plane.js): 4–7 layers at their own depth, one pinhole camera (x, y, z, roll) → real parallax on pans, cranes and dollies.
   Shots (lib/film.js): 1 HOOK border-like car queue → crane to LEO'S BARBERSHOP · 2 the queue time-lapse · 3 the lock ·
   4 dinner "pećina" · 5 the photo · 6 the family chat · 7 Munich + the Chairo app booking · 8 the 26th, walk past the queue ·
   9 "izvoli" · 10 the chair · 11 dinner "čovjeka" + the second print · 12 the night queue + fireworks → Chairo. */
window.Z = {
  speed: 1,   // the drawn engine's global tempo: OFF (the takes already run ×1.12)
  /* the voices: the final ElevenLabs takes (dijaspora v8), one file per line in assets/vo-takes/<line id>.mp3 + words.json.
     Emir = Ivan (narrator), Mama = Sara, the queue guy = Slobodan, Leo = Luka. */
  voice: { provider: "files", dir: "assets/vo-takes", lufs: -19, tempo: 1.12 },
  captions: false,
  headline: null,

  /* the script (exactly dijaspora v9): gap = silence BEFORE the line */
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

  /* music: the same real track as dijaspora v9 (Epidemic "Musical, Loop, Jazz, Fast, Funky, Trumpet, Rhodes"), already cut to the
     v9 cues: it stops dead on the lock and fades under the brand. The lock (7.371) and the film end (38.595) are unchanged here. */
  music: { file: "assets/audio/music-dijaspora.wav", volume: 0.27, floorDb: -36 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* cues: every picture/sound moment, computed from the voice (v9's list; only the crane, the night and the logo come earlier) */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. HOOK: the car queue (border) → on "ovo je red kod frizera" the crane up + turn to LEO'S BARBERSHOP */
    c.hook = 0;
    c.reveal = L.w("v01", "granici") + 0.05;   // crane starts as "granici" lands: the sign is readable by ~1.5 s
    c.sign = L.w("v01", "frizera") - 0.1;
    /* 2. the queue: Emir found; "sat i po" → the time-lapse */
    c.wait = L.s("v02") - 0.25;
    c.lapse0 = L.w("v02", "sat") - 0.1;
    c.lapse1 = mx(c.lapse0 + 1.2, L.e("v02") + 0.25);
    /* 3. the lock */
    c.atDoor = mx(L.w("v03", "red") - 0.45, c.lapse1 + 0.05);
    c.lock = L.w("v03", "zaključa") - 0.12;
    c.flipSign = c.lock - 0.42;
    c.stop = c.lock;
    /* 4. dinner 1 */
    c.dinner1 = L.s("v05") - 0.95;
    c.momLook = L.s("v05") - 0.4;
    c.momLine = L.s("v05");
    c.momPoint = L.w("v05", "pećine") - 0.25;
    /* 5. the photo */
    c.pose1 = L.e("v05") - 0.05;
    c.snap1 = L.e("v05") + 0.5;
    /* 6. the family chat (fly into the phone) */
    c.munich = L.s("v06f") + 0.55;
    c.turn = c.munich;
    c.flowIn = L.s("v06f") - 0.1;
    c.pov = c.flowIn + 0.45;
    c.phIn = L.s("v06f") + 0.25;
    c.msgs = []; { const a = c.phIn + 0.3, b = L.e("v06f") + 0.1, n = 5; for (let i = 0; i < n; i++) c.msgs.push(+(a + (b - a) * i / (n - 1)).toFixed(3)); }
    /* 7. Munich, October: pull back to the flat, then the profile → the link → the Chairo app (barber → service → day/time → booked) */
    c.toProf = L.s("v06") - 0.05;
    c.flatWide = c.toProf + 0.05;
    c.pushPhone = L.w("v06", "Leo") - 0.05;
    c.profIn = L.w("v06", "stavi");
    c.tapLink = mx(c.toProf + 0.5, L.w("v06", "profil") - 0.05);
    c.wbLoad = c.tapLink + 0.2;
    c.tapSvc = mx(c.wbLoad + 0.5, L.w("v07", "Minhena") - 0.1);
    c.wbTime = c.tapSvc + 0.06;
    c.tapDay = mx(c.wbTime + 0.4, L.w("v07", "subotu") - 0.05);
    c.tapSlot = mx(c.tapDay + 0.45, L.w("v07", "deset") + 0.02);
    c.wbDone = c.tapSlot + 0.28;
    c.phOut = mx(c.wbDone + 0.7, L.e("v07") + 0.05);
    /* 8. the 26th: the street, the walk past the queue, the shout */
    c.ext2 = c.phOut + 0.15;
    c.tagIn = c.ext2 + 0.12;
    c.tagOut = c.tagIn + 1.5;
    c.shout = L.s("v09") - 0.3;
    /* 9. izvoli */
    c.doorOpen = L.s("v10") - 0.5;
    c.wave = L.w("v10", "izvoli") - 0.1;
    c.enter = L.e("v10") + 0.1;
    /* 10. the chair */
    c.chairIn = mx(c.enter + 0.3, L.s("v11") - 0.2);
    c.cutDone = L.w("v11", "izašao") - 0.15;
    /* 11. dinner 2 */
    c.dinner2 = mx(c.cutDone + 0.9, L.s("v13") - 0.7);
    c.momLine2 = L.s("v13");
    c.pinch = L.w("v13", "sad") - 0.1;
    c.snap2 = mx(c.pinch + 1.25, L.e("v13") - 0.35);
    c.pair = c.snap2 + 0.8;
    /* 12. the night queue → the brand (owner data: viewers left in v9's 4 s voiceless outro → the night comes 0.9 s sooner) */
    c.night = c.pair + 0.4;
    c.endIn = c.night;
    c.endCard = c.night + 0.95;   // v4: the end card carries the offer (25 places + comment FRIZER): on longer
    c.filmEnd = L.e("v13") + 4.145;   // = 38.595, the v9 length: the music file is cut to it
    c.brand = c.filmEnd;
    c.bed = c.wait;
    c.whip8 = c.dinner2;
    c.ticks = [];
    /* lists for the sounds */
    c.taps = [c.tapLink, c.tapSvc, c.tapDay, c.tapSlot];
    c.flashes = [c.dinner1, c.ext2, c.chairIn, c.dinner2, c.night];
    c.snaps = [c.snap1, c.snap2];
    c.drops = [c.pair];
    c.whooshes = [c.flowIn, c.wait - 0.05, c.reveal, c.toProf, c.pushPhone];
    c.dones = [c.wbDone];
    c.pops = [c.pinch + 0.15];
    return c;
  },

  /* sound effects (v9's one-shots only, quiet): [cue, file, offset (s), volume, peak (s into the file)] */
  sfx: [
    ["lock", "assets/sfx/es/lock-cut.wav", 0.0, 0.5, 0.05],
    ["doorOpen", "assets/sfx/es/doorbell-cut.wav", 0.05, 0.32, 0.43],
    ["tagIn", "pop.mp3", 0.0, 0.035, 0.012],
    ["hook", "assets/sfx/es/horn-cut.wav", 0.12, 0.22, 0.02],
    ["snap1", "assets/sfx/es/shutter-cut.wav", 0.0, 0.5, 0.03],
    ["snap2", "assets/sfx/es/shutter-cut.wav", 0.0, 0.5, 0.03],
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.1, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.022, 0.0],
    ["flashes", "whoosh-short.mp3", 0.018, 0.0],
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

  /* ---------- look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  winter: true,
  shop: null,
  salon: { name: "Leo's Barbershop", sign: "LEO'S BARBERSHOP", handle: "leos.barbershop", bio: "Fade · brada · styling · Sarajevo",
    link: "chairo.app/book/leo", posts: "386", followers: "5.240", following: "211" },
  tag: "Subota, 26. decembar · 09:58",
  plates: [["D", "M · EK 2612"], ["D", "HH · DB 1971"], ["CH", "ZH 52 918"], ["A", "W 41.207 K"], ["A", "G 7 BIH"], ["D", "S · BH 387"], ["CH", "SG 19 387"], ["S", "KAF 387"]],
  chat: { title: "Familija", members: "Mama, Tata, Tetka Zehra i još 14", photoDate: "31 12 '25",
    replies: [["Tetka Zehra", "HAHAHAHA ko je ovo", "#D9363E"], ["Daidža Mujo", "Tarzan stigo iz Njemačke", "#2E8B57"], ["Amra", "hahahaha Emireee", "#E2A93B"],
      ["Dedo Hamo", "Ima li u Minhenu frizera?", "#6B4E9B"], ["Tetak Safet", "Stavio sam za profilnu", "#1E4D33"]] },

  /* the real Chairo client booking (lib/screens.js): Leo → Muško šišanje → Subota 26. decembar → 10:00 → Zakazano */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "21:14",
    barbers: [{ name: "Leo", sub: "Fade, brada, styling", next: "Sub 26.12. u 10:00", look: "short" }],
    services: [
      { name: "Brada", sub: "20 min", price: "8 KM" },
      { name: "Muško šišanje", sub: "30 min", price: "15 KM" },
      { name: "Šišanje + brada", sub: "45 min", price: "20 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Dječije šišanje", sub: "20 min", price: "10 KM" },
    ],
    serviceStart: 3, servicePick: 1,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Petak", sub: "25. decembar", long: "Petak, 25. decembar", phrase: ["u ", "petak"] },
      { label: "Subota", sub: "26. decembar", long: "Subota, 26. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "28. decembar", long: "Ponedjeljak, 28. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 1, durationMin: 30,
    timesStart: ["08:30", "10:00", "13:30", "16:00"],
    timesPick: ["08:30", "10:00", "13:30", "16:00"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Leo", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "15 KM",
      rows: [["Dan", "Subota, 26. decembar"], ["Vrijeme", "10:00 – 10:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Leo's Barbershop", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
  endCard: { word: "Chairo" },
};
/* the real Chairo client screens, light (owner brief: "light and consistent, not the dark web page"): lib/screens.js reads CHAIRO.light */
window.CHAIRO = { light: true, colors: { bg: "#FBF9F4", bgDeep: "#F1EDE6", cream: "#141414", accent: "#515151", black: "#000" }, booking: window.Z.booking };
