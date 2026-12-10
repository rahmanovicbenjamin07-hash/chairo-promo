/* config.js — THE source of truth for "Dijaspora stiže 2: Leo" (Instagram Reels only, Dec 2026).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav

   Why this film (user, 2026-12-07): "Dijaspora stiže" got ~15k views on Instagram but no leads — people didn't understand it was an
   ad. Same world, same style, a NEW idea, SHORTER (watch time), MORE CTAs, say that it is FREE and explain it a bit more.
   So the story flips to the BARBER's side: Leo (the barber from the first film) talks to other barbers. Same street, same queue,
   same snow, the same Emir (a cameo for people who saw part 1). Chairo is named, called free, and shown doing its job.
     1. HOOK     the queue of diaspora cars + people in the snow, the crane up to LEO'S BARBERSHOP: "Frizeru, ovo je tvoj salon…"
     2. INBOX    Leo's lock screen floods with messages from +49 / +43 / +41 while the day runs past behind it (time-lapse)
     3. LOCK     at closing he locks the door in the face of the man who waited all day (Emir): "…ispred zaključanih vrata."
     4. TURN     freeze → grey → the Chairo logo + "Besplatno" (CTA #1): "Ja sam ove godine uzeo Čeiro, besplatnu aplikaciju…"
     5. MINHEN   Emir in Munich: Leo's profile → the link → the web booking → "Termin je zakazan" (what Chairo does, explained)
     6. PUSH     Leo cutting; his lock screen: "Novi termin · Emir: …", then the rest of December books itself in (the barber's win)
     7. 26.12.   the same street — EMPTY (no queue); Emir walks up at 09:58, Leo opens the door at 10:00
     8. STOLICA  the cut is done: "Najmirniji decembar otkad radim."
     9. CTA      (v3, ≈3 s) still in the chair shot, Leo: "Napiši frizer u komentar i dobij je besplatno." — a matte comment bar
                 types FRIZER, then the big FRIZER + "Chairo · besplatno za tvoj salon" on matte black. End. */
window.Z = {
  /* ---------- 1. the voices ---------- Leo narrates (stand-in edge-tts Goran; the final take comes from the user's ElevenLabs
     only after they like the film). v3: Leo says the CTA himself (v09); no shared Katie CTA. */
  /* v10: the user's ElevenLabs take (Ivan – Clear Croatian Narrator, v4, the whole script in one file: source/ivan-full.mp3), cut at
     its 8 pauses into source/ivan/v01–v09.wav; ×1.12 (pitch kept) to keep the pace. Was the edge-tts Goran stand-in. */
  voice: { provider: "files", dir: "source/ivan", ext: "wav", lufs: -19, tempo: 1.12 },
  voices: {},
  captions: false,
  headline: null,

  /* ---------- 2. the script ---------- gap = silence BEFORE the line. No "!"/"?"/"." inside a line (edge-tts dead air). */
  vo: [
    { id: "v01", gap: 0.05, say: "Frizeru, kad dijaspora dođe kući, telefon ti puca od poruka." },   // v6 hook (user: "your phone is blasting with messages")
    { id: "v02", gap: 0.05, say: "Pola ih ni ne stigneš pročitati." },   // v6: "…and you have to miss half of them"
    { id: "v03", gap: 0.05, say: "A pola ostane ispred zaključanih vrata." },
    { id: "v04", gap: 0.15, say: "Ja sam ove godine uzeo Čeiro, besplatnu aplikaciju za zakazivanje." },
    { id: "v05", gap: 0.08, say: "Klijent iz Minhena otvori aplikaciju, izabere mene, uslugu i slobodan termin." },
    { id: "v06", gap: 0.3, say: "Ja šišam, a novi termini stižu sami." },
    { id: "v07", gap: 0.1, say: "Bez reda, bez poruka, svako dođe u svoje vrijeme." },
    { id: "v08", gap: 0.08, say: "Najmirniji decembar otkad radim." },
    /* v3 (user: "ending can be like 3 seconds max"): Leo says the CTA himself, in the chair shot — one line, ~3 s, then the end */
    { id: "v09", gap: 0.12, say: "Napiši frizer u komentar i dobij je besplatno." },
  ],
  cta: null,   // v3: no shared lib/cta.js sequence (it was ~11 s); the short FRIZER beat lives in lib/film.js

  /* v6: the big captions over the first three lines (the problem): [line, first word, text] — "|" breaks the line, *x* = gold */
  /* v8 (user: "Remove captions"): none. The v6 set was: Frizeru / kad dijaspora dođe kući / telefon ti *puca* od poruka /
     *pola* ih ni ne stigneš pročitati / a *pola* ostane / ispred *zaključanih* vrata */
  caps: [],
  maxLength: 37,
  endHold: 0,
  fadeOut: 0.3,
  endSeconds: 0,

  /* ---------- 3. music ---------- a real recorded track (Epidemic "Musical, Loop, Jazz, Fast, Funky, Trumpet, Rhodes",
     057b18f4-49c2-4e2f-8a4e-6b05797888b3, downloaded again for this film): from frame 0, a dead stop on the lock (the comic beat),
     back on the turn, under the CTA, fading out under the logo. Ducked ~21 dB under the voice (the level the user approved). */
  music: { file: "assets/sfx/es/leo/music.wav", volume: 0.27, floorDb: -36, stop: ["lock", "turnIn"], fadeAt: "fadeEnd", fadeLen: 0.9 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. HOOK: the dolly along the foreign plates; on "tvoj salon" the crane rises over the roofs to the queue + the shop */
    c.hook = 0;
    c.reveal = L.w("v01", "dijaspora") - 0.25;
    /* v6: the big hook captions (user: "at the beginning use big captions"): one chunk per beat, each on its first word */
    c.capT = window.Z.caps.map(([id, w]) => +L.w(id, w).toFixed(3)); c.capEnd = L.e("v03") + 0.15;
    /* v7 (the physical hook): the film opens ON Leo's phone, held out to us, buzzing; three more messages land ON its screen (pops3);
       on "dijaspora" the camera pulls back (pull0 → pull1): Leo + the crowd at his door; the 2D banners take over the stack (pops) */
    c.pull0 = Math.max(0.6, L.w("v01", "dijaspora") - 0.05); c.pull1 = c.pull0 + 0.95;
    c.pops3 = [0.12, 0.34, 0.56];
    c.pops = []; { const a = c.pull0 + 0.45, b = L.e("v01") - 0.2, n = 5; for (let i = 0; i < n; i++) c.pops.push(+(a + (b - a) * i / (n - 1)).toFixed(3)); }
    /* 2. INBOX: the camera finds the queue (Emir in it); the time-lapse runs behind Leo's lock screen (the messages) */
    c.wait = L.s("v02") - 0.3;
    c.lapse0 = L.s("v02") + 0.1;
    c.lapse1 = mx(c.lapse0 + 1.6, L.e("v02") + 0.05);
    c.dmIn = L.s("v02") - 0.15;                                      // Leo's phone comes in
    c.dms = []; { const a = c.dmIn + 0.35, b = L.e("v02") - 0.05, n = 7; for (let i = 0; i < n; i++) c.dms.push(+(a + (b - a) * i / (n - 1)).toFixed(3)); }
    c.dmOut = L.e("v02") + 0.08;
    /* 3. LOCK (v2): the phone flies off onto the crane down the red facade; square onto the door: Leo flips the plaque + turns the
       key on "zaključanih"; the music stops dead */
    c.lockShot = c.dmOut - 0.3;               // the cut outside happens behind the leaving phone (soft)
    c.atDoor = c.lockShot + 0.2;
    c.lock = mx(L.w("v03", "zaključanih") - 0.05, c.atDoor + 0.95);
    c.stop = c.lock;
    /* 4. TURN: the frame freezes + goes grey on "Ja"; the logo + Chairo + "Besplatno" all at once on "Čeiro"; music back */
    c.turnIn = L.s("v04") - 0.05;
    c.turnCard = L.w("v04", "Čeiro") - 0.12;
    c.turn = c.turnCard;
    /* 5. MINHEN (v2: THE APP, not the web link): a flash; his phone over the sunny flat (soft): the Chairo app's booking —
       "Kod koga ćeš?" Leo (his next free time lights up) → Nastavi → the service wheel rolls to Muško šišanje → Nastavi → only the
       free times, the wheel rolls to 10:00 → "Zakaži · 15 KM" → Zakazano */
    c.munich = mx(L.w("v04", "aplikaciju") - 0.1, c.turnCard + 1.1);   // v3: the app comes in on "aplikaciju" (the card held 2.5 s)
    c.flowIn = c.munich; c.pov = c.munich;     // (the part-1 POV move is not used)
    c.phIn = mx(c.munich + 0.9, L.w("v05", "otvori") - 0.1);   // v3: first Emir in Munich, sharp (the 3D push-in), the phone on "otvori aplikaciju"
    c.stripeK = c.phIn + 0.5;
    c.tapB = mx(c.phIn + 0.8, L.w("v05", "mene") - 0.35);
    c.svc = mx(c.tapB + 0.4, L.w("v05", "uslugu") - 0.05);
    c.tapS = c.svc + 0.45;
    c.roll = mx(c.tapS + 0.35, L.w("v05", "slobodan") - 0.05);
    c.stripeT = c.roll + 0.45;
    c.tapZ = mx(c.roll + 0.5, L.w("v05", "termin") + 0.05);
    c.done = c.tapZ + 0.08;
    c.phOut = mx(c.done + 0.7, L.e("v05") + 0.3);
    /* 6. PUSH: a flash into the shop (Leo cutting, soft behind); his lock screen: "Novi termin" — Emir's booking first, then the
       rest of December (one banner per beat, the list scrolls) */
    c.push0 = c.phOut + 0.14;
    c.pushIn = c.push0 + 0.04;
    c.pushes = []; { const a = c.pushIn + 0.3, b = mx(a + 1.2, L.e("v06") + 0.1), n = 5; for (let i = 0; i < n; i++) c.pushes.push(+(a + (b - a) * i / (n - 1)).toFixed(3)); }
    c.pushOut = c.pushes[c.pushes.length - 1] + 0.45;
    /* 7. 26.12. (v2: from inside the shop): a flash; the sunny, empty pavement; Emir walks up; Leo opens on "svoje" */
    c.ext2 = c.pushOut + 0.12;
    c.doorOpen = mx(L.w("v07", "svoje") - 0.25, c.ext2 + 1.3);
    c.shout = c.doorOpen - 1.9;               // (the walk's timing anchor from part 1; nobody shouts this year)
    c.hi0 = c.doorOpen + 0.4;                // Leo puts his phone away…
    c.hi1 = c.doorOpen + 0.75;                // …and waves him in
    c.enter = mx(L.e("v07") + 0.05, c.doorOpen + 0.9);
    /* 8. STOLICA: the mirror two-shot; "decembar" → the flash → the fresh fade, Emir grins */
    c.chairIn = c.enter + 0.3;
    c.cutDone = mx(L.w("v08", "decembar") - 0.1, c.chairIn + 0.6);
    /* 9. CTA (v3, ≈3 s): still in the chair shot, Leo says it; a matte comment bar types FRIZER + sends, then the big FRIZER +
       "besplatno" chip; the film ends half a second after his last word */
    c.cta = L.s("v09") - 0.08;
    c.ctaType0 = L.s("v09") + 0.05;
    c.ctaType1 = mx(c.ctaType0 + 0.45, L.w("v09", "frizer") + 0.3);
    c.ctaSend = mx(c.ctaType1 + 0.1, L.w("v09", "komentar") + 0.05);
    c.ctaBig = c.ctaSend + 0.18;
    c.filmEnd = L.e("v09") + 0.5;
    c.fadeEnd = c.filmEnd - 0.9;
    c.night = c.filmEnd + 5;                  // (no midnight street this time)
    /* part-1 cues the world still reads (the two dinners are not in this film: zero-length / far away) */
    c.dinner1 = c.munich; c.dinner2 = c.filmEnd + 5; c.momLook = c.pose1 = c.snap1 = c.snap2 = c.pinch = c.momLine2 = -10;
    /* lists for the sounds */
    c.taps = [c.tapB, c.tapS, c.tapZ];
    c.flashes = [c.munich, c.push0, c.ext2, c.chairIn];
    c.whooshes = [c.dmIn, c.lockShot, c.phIn, c.pushIn];
    c.dones = [c.done, c.ctaSend];
    c.dones2 = [c.cutDone];
    c.turnHit = [c.turnCard];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file)]  QUIET; one sound per beat */
  sfx: [
    ["hook", "assets/sfx/es/leo/horn-cut.wav", 0.12, 0.2, 0.0],
    ["lock", "assets/sfx/es/leo/lock-cut.wav", 0.0, 0.5, 0.05],
    ["doorOpen", "assets/sfx/es/leo/doorbell-cut.wav", 0.1, 0.3, 0.0],
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.1, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.022, 0.0],
    ["flashes", "whoosh-short.mp3", 0.018, 0.0],
    ["dones", "pop.mp3", 0.025, 0.012],
    ["dones2", "pop.mp3", 0.02, 0.012],
    ["dms", "ting.wav", 0.03, 0.0],
    ["pops", "ting.wav", 0.035, 0.0],
    ["pops3", "ting.wav", 0.04, 0.0],
    ["pushes", "notification.mp3", 0.05, 0.0],
    ["turnHit", "impact-bass-1.mp3", 0.06, 0.0],
  ],
  ringback: null,
  /* the clipper: under the push beat (he is cutting) and in the chair */
  clipper: { file: "assets/sfx/es/leo/clipper-cut.wav", volume: 0.22, spans: ["hook", "dmIn", "push0", "pushOut", "chairIn", "cutDone"] },
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  /* Instagram only: on the user's iPhone the Reel fills the screen and ~100 px go off EACH side → everything that must be seen
     sits inside x 108–972, y 192–1728, and out of the Reels button column (x 900+, y 650–1600) and the caption (y 1520+).
     The 2D phone (v3): CENTRED at x 540, scale ≤ 1.8 (its sides at x 189 / 891) — shrink, never shift. */
  phone: { sc: 1.8, x: 540, y: 960 },
  moves: { pan: 0.4 },
  /* 3D framings [pos, target, fov, aperture, set] — the sets of part 1 (see lib/world3d.js) */
  shots3d: {
    hook0: [[-22.6, 1.22, -11.8], [-20.0, 0.95, -7.9], 32, 0.0012, "S"],
    hookD: [[-19.4, 1.22, -11.8], [-16.8, 0.95, -7.9], 32, 0.0012, "S"],
    hook1: [[-14.5, 4.1, -6.6], [-2.2, 2.0, -2.75], 32, 0.0006, "S"],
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
    /* the CTA ground: midnight, low between two parked cars, looking up at the empty pavement + the fireworks */
    night0: [[0.15, 1.5, -9.4], [-0.45, 3.6, -2.4], 60, 0.0004, "S"],
    night1: [[0.15, 1.45, -8.5], [-0.45, 3.7, -2.4], 57, 0.0004, "S"],
  },
  /* this year: no queue on the street, no faces at the glass (everyone has his own time) */
  noQueueThisYear: true,

  shop: null,
  salon: { name: "Leo's Barbershop", handle: "leos.barbershop", bio: "Fade · brada · styling · Sarajevo", city: "", link: "chairo.app/book/leo",
    posts: "386", followers: "5.240", following: "211" },
  /* the web booking (bsaas-landing src/content/book.ts, bs, word for word); "Tvoji podaci" + the email code are skipped */
  web: { url: "chairo.app/book/leo", serviceTitle: "Izaberi uslugu", timeTitle: "Izaberi dan i vrijeme", barber: "Leo",
    services: [["Muško šišanje", "30 min", "15 KM"], ["Šišanje + brada", "45 min", "20 KM"], ["Brada", "20 min", "8 KM"]], pickService: 0,
    month: "decembar 2026.", days: [["sub", "26", "subota, 26. decembar"], ["pon", "28", "ponedjeljak, 28. decembar"], ["uto", "29", "utorak, 29. decembar"], ["sri", "30", "srijeda, 30. decembar"]],
    times: ["08:30", "10:00", "13:30", "16:00"], pickTime: 1,
    doneTitle: "Termin je zakazan", doneBody: "Potvrdu s linkom za otkazivanje poslali smo na emir@email.com.",
    reference: "Broj rezervacije", ref: "K7D2NW", when: "Kada", whenValue: "subota, 26. decembar 2026. u 10:00", barberK: "Frizer", service: "Usluga", shopK: "Salon" },
  /* Leo's inbox in December (a generic messenger on the lock screen; diaspora numbers + regulars) */
  dms: [["+49 176 2210 384", "Brate, imaš li termin 27.?"], ["Haris", "Stižem u petak iz Minhena, ubaci me"], ["+43 664 918 2207", "Ja i brat, dva šišanja, bilo kad"],
    ["Tarik", "Jel ima išta za subotu?"], ["+41 79 554 12 90", "Samo deset minuta, kunem ti se"], ["Senad", "Ženim se 2. januara, hitno"], ["Dino", "Brate javi se, zvao sam te tri puta"]],
  /* Leo's pushes (app truth: barber push "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  pushes: [["Emir", "Muško šišanje, sub 26.12. u 10:00"], ["Haris", "Šišanje + brada, pon 28.12. u 09:00"], ["Amar", "Muško šišanje, uto 29.12. u 17:30"],
    ["Tarik", "Brada, sri 30.12. u 12:00"], ["Dino", "Šišanje + brada, čet 31.12. u 08:30"]],
  plates: [["D", "M · EK 2612"], ["A", "W 41.207 K"], ["D", "S · BH 387"], ["CH", "ZH 52 918"], ["D", "F · AS 1990"], ["A", "G 7 BIH"], ["CH", "SG 19 387"], ["D", "HH · DB 1971"], ["S", "KAF 387"]],
  endCard: { word: "Chairo" },
  /* v2 (user: "use the actual application and not the link on the web"): the Chairo client app's booking flow (lib/screens.js,
     rebuilt from dizajn.html / bsaas-app booking-flow-modal; README §6 app truth: barber → service → day + time → Zakazano) */
  app: { status: ["14:26"] },
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "14:26",
    barbers: [{ name: "Leo", sub: "Fade, brada, styling", next: "Sub, 26.12. u 10:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "8 KM" },
      { name: "Muško šišanje", sub: "30 min", price: "15 KM" },
      { name: "Šišanje + brada", sub: "45 min", price: "20 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Dječije šišanje", sub: "20 min", price: "10 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Subota", sub: "26. decembar", long: "Subota, 26. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "28. decembar", long: "Ponedjeljak, 28. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "29. decembar", long: "Utorak, 29. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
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
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
