/* config.js — THE source of truth for "Balkanskih 5 minuta". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav

   The film (SPEC.md, v1 2026-12-03): reach. The Balkan "evo me za 5 minuta": Kenan waits a whole year; Chairo is the fix.
     1. HOOK     frame 0: Kenan's chat with Amar, big and centred: "Evo me za 5 minuta 🏃" ✓✓ 16:55 (a soft ping)
     2. WAIT     the phone drops away, the camera pulls back: Kenan by the empty chair, the cape over his arm, the clock at 17:00
     3. CUP      the espresso's steam stops; the clock starts racing
     4. YEAR     a slow orbit: snow piles up → melts → blossoms → summer sun → autumn leaves; plant grows + wilts, cobwebs, dust;
                 Kenan sits, dozes, sleeps (the cape still over his arm)
     5. PING     his phone lights up, his eyes open; the chat: "Brate izvini, nešto mi iskrslo 🙏" under the old message
     6. TURN     logo + "Chairo" + Besplatno (all at once) over the blurred present-day shop
     7. APP      the client's lock screen at 15:00: "Termin uskoro" → Kenan's Raspored: Amar 17:00 → "Označi nedolazak" →
                 the client's Home: "Još jedan nedolazak"
     8. CTA      (v5) the comments under this video: Kenan tags @Amar → posted → Amar replies "Evo me za 5 minuta 🏃" = frame 0 (the loop) */
window.Z = {
  /* ---------- 1. the voice ----------  v5 (2026-12-04): the user's ElevenLabs Sara takes, one per line (Downloads 08:23–08:26 →
     snimak/sara/s<mmss>.mp3; word times by tools/sara-words.mjs → snimak/sara/words.json). Stand-in kept in voiceStandIn. */
  voice: { provider: "files", dir: "snimak/sara", ext: "mp3", tempo: 1.0, lufs: -19, head: 0.04, tail: 0.05,
    map: { v01: "s2301", v02: "s2324", v03: "s2339", v04: "s2352", v05: "s2404", v06: "s2418", v07: "s2441", v08: "s2457", v09: "s2508", v10: "s2524", v11: "s2649" } },
  voiceStandIn: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+15%", lufs: -19 },
  voices: {},
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (a small beat before each punchline: v03 v04 v05 v06) */
  vo: [
    { id: "v01", gap: 0.1, say: "Klijent ti napiše: evo me za pet minuta." },
    { id: "v02", gap: 0.3, say: "I ti čekaš." },
    { id: "v03", gap: 0.4, say: "Kafa ti se ohladi." },
    { id: "v04", gap: 0.5, say: "Napada snijeg." },
    { id: "v05", gap: 0.55, say: "Prođe proljeće, prođe ljeto…" },
    { id: "v06", gap: 1.5, say: "A onda stigne: brate, izvini, nešto mi iskrslo." },
    { id: "v07", gap: 0.65, say: "Sa Ceirom, to se ne dešava." },
    { id: "v08", gap: 0.2, say: "Klijent dva sata prije dobije podsjetnik," },
    { id: "v09", gap: 0.25, say: "a ako ne dođe, ti jednim klikom označiš nedolazak." },
    { id: "v10", gap: 0.35, say: "Još jedan, i više ne može sam zakazati." },
    { id: "v11", gap: 0.35, say: "Označi u komentarima prijatelja koji uvijek kasni." },   // v5: the user's new CTA (was "Pošalji ovo onom ko uvijek kasni pet minuta.")
  ],

  maxLength: 37,   // v5: Sara reads a little slower than the Vesna stand-in (36.1 s)
  endHold: 1.0,
  fadeOut: 0.3,
  endSeconds: 0,

  /* ---------- 3. music ----------  the "seasons" score (tools/build.mjs): a warm groove that slows + detunes through the year,
     a drop at the turn, light and bouncy to the end */
  music: { synth: true, style: "seasons", bpm: 104, volume: 0.42, floorDb: -40 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, Z = window.Z, PAN = Z.moves.pan;
    c.storm0 = 0;
    c.ping0 = 0.04;
    /* 1–2. frame 0 = the chat; on "I ti" the phone drops away and the camera pulls back to Kenan + the clock; he glances at it ("čekaš") */
    c.zoomOut = L.w("v02", "čekaš") - 0.5;
    c.pull = L.w("v02", "čekaš") + 0.08;
    c.glance = c.pull + 0.4;
    /* 3. the cup: a hard cut on "Kafa"; the steam stops on "ohladi"; the clock starts to race; the crane up to the year */
    c.cupCut = L.s("v03") - 0.1;
    c.sitSwap = c.cupCut + 0.1;
    c.steamOff = L.w("v03", "ohladi") - 0.15;
    c.race0 = L.w("v03", "ohladi") + 0.1;
    c.crane = L.e("v03") + 0.02;
    /* 4. the year (the orbit): winter on "snijeg", spring on "proljeće", summer on "ljeto", autumn after the line */
    c.tl0 = L.s("v04") - 0.1;
    c.snow = L.w("v04", "snijeg") - 0.1;
    c.sWin = L.e("v04") + 0.2;
    c.sSpr = L.w("v05", "proljeće") + 0.1;
    c.sSum = L.w("v05", "ljeto") + 0.05;
    c.sAut = L.e("v05") + 0.15;
    c.tl1 = L.e("v05") + 0.6;
    /* 5. cut to his sleeping face; the ping; his eyes open; the chat cuts in on "A onda", the reply lands on "brate" */
    c.faceCut = c.tl1;
    c.ping = c.faceCut + 0.32;
    c.eyes = c.ping + 0.12;
    c.phIn = L.s("v06") - 0.02;
    c.reply = L.w("v06", "brate") - 0.12;
    /* 6. the turn: the brand at once over the present-day shop (the laugh hold is the gap before v07) */
    c.turn = L.s("v07") - 0.08;
    /* 7. the brand card leaves past the camera, THEN the client's lock screen (15:00) comes in: it settles as the push lands ("dobije") */
    c.lockIn = L.s("v08") - 0.12;
    c.push = Math.max(c.lockIn + 0.5, L.w("v08", "dva") - 0.05);
    c.unturn = c.lockIn - 0.02;
    /* Kenan's Raspored (a rail pan): he taps Amar's 17:00 ("ti"), then "Označi nedolazak" ("klikom"): the state changes at once */
    c.panR = L.s("v09") - 0.12;
    c.tapRow = Math.max(c.panR + PAN + 0.25, L.w("v09", "ti") - 0.12);
    c.drawer = c.tapRow + 0.04;
    c.tapNS = Math.max(c.drawer + 0.5, L.w("v09", "klikom") + 0.02);
    c.marked = c.tapNS + 0.04;
    /* the client's Home (a rail pan back): the amber "Još jedan nedolazak" card lands on "jedan" */
    c.panH = L.s("v10") - 0.12;
    c.banner = Math.max(c.panH + PAN + 0.02, L.w("v10", "jedan") - 0.1);
    c.bannerSweep = L.w("v10", "više") - 0.05;
    /* 8. the CTA (v5): the comments under this video. A rail pan in on "Označi", tap the comment box (the keyboard comes up),
       "@" → the mention list, tap Amar on "prijatelja", send on "kasni" → the comment lands on top; Amar replies (= frame 0) */
    c.share = L.s("v11") - 0.12;
    c.tapBox = c.share + PAN + 0.1;
    c.kbIn = c.tapBox + 0.04;
    c.at = c.tapBox + 0.3;                                         // "@" typed, the mention list pops up
    c.tapAmar = Math.max(c.at + 0.35, L.w("v11", "prijatelja") - 0.05);
    c.tapSend = Math.max(c.tapAmar + 0.45, L.w("v11", "kasni") - 0.05);
    c.sent = c.tapSend + 0.04;
    c.reply2 = Math.max(L.e("v11") + 0.12, c.sent + 0.75);
    c.filmEnd = c.reply2 + 1.0;
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.taps = [c.tapRow, c.tapNS, c.tapBox, c.tapAmar, c.tapSend];
    c.whooshes = [c.pull, c.crane, c.panR, c.panH];
    c.pings = [c.ping0, c.ping, c.reply, c.reply2];
    c.pushes = [c.push];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur | cue]  QUIET (−6 dB
     under the old v1 levels); one sound per beat; voice + music lead. The clock ticks, the whirr, the wind, the birds and the
     leaves are synthesized in tools/build.mjs (cues race0 → tl1). */
  sfx: [
    ["cupCut", "click-soft.mp3", 0.0, 0.03, 0.0],
    ["turn", "sparkle.mp3", 0.0, 0.08, 0.0],
    ["marked", "chime.mp3", 0.0, 0.06, 0.416],
    ["banner", "pop.mp3", 0.0, 0.04, 0.012],
    ["sent", "whoosh-short.mp3", 0.0, 0.03, 0.0],
    ["sSpr", "chirp-b.mp3", -0.2, 0.04, 0.0],
    ["sSum", "chirp-b.mp3", 0.05, 0.03, 0.0],
  ],
  ambience: [["shop-ambience.mp3", "storm0", "cupCut", 0.035]],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.13, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.035, 0.0],
    ["pings", "ting.wav", 0.07, 0.0],
    ["pushes", "notification.mp3", 0.06, 0.0],
  ],
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  /* the 2D phone: its scale (screen 390 × 2.05 = 800 px wide, x 140–940; 1730 px tall, centre y 1000), rig y, unscaled height */
  phone: { sc: 2.05, y: 40, h: 844 },
  /* frame 0 + the last frame: pushed into the chat (phone point ax,ay on screen sx,sy at scale sc), a slow push of `push` */
  hook: { sc: 2.95, ax: 162, ay: 226, sx: 465, sy: 960, push: 1.03 },
  /* camera moves (s): the pull-back, the steam fading out, the rail pan between phones */
  moves: { pull: 0.85, steamFade: 0.6, pan: 0.38 },
  /* the time-lapse clock: the hands race (hours per second at the peak), reached over `ramp` seconds */
  lapse: { peak: 24, ramp: 1.3 },
  /* the present (after the turn): the clock + the light at 17:05 */
  present: 17 + 5 / 60,
  /* 3D framings [pos, target, fov, aperture] (world metres; the chair at z −1.25, the back wall at −3, the window at x −0.98) */
  shots3d: {
    close: [[0.95, 1.66, -0.05], [0.62, 1.62, -1.13], 34, 0.0022],
    wide: [[0.55, 1.55, 1.7], [0.2, 1.7, -1.6], 48, 0.0008],
    cup: [[0.56, 1.22, 0.86], [0.66, 1.0, 0.45], 30, 0.0025],
    face: [[0.1, 1.52, -0.35], [0.0, 1.45, -1.3], 34, 0.0016],
    present: [[0.35, 1.6, 1.3], [0.05, 1.5, -1.4], 40, 0.001],
  },
  /* the year: a slow orbit around Kenan (a = angle from +z, r = radius from the pivot, y = camera height) */
  lapseCam: { p0: [0.55, 1.36, 1.15], p1: [0.42, 1.42, 0.78], t0: [-0.62, 1.32, -2.4], t1: [-0.72, 1.45, -2.4], fov: 46, ap: 0.0005, rise: 0.1, riseT: 0.7 },
  orbit: { pivot: [0, 0, -1.35], tgt: [-0.42, 1.62, -2.0], a0: 0.32, a1: 0.02, r0: 3.0, r1: 2.75, y0: 1.45, y1: 1.6, fov: 44, ap: 0.0007 },

  /* Kenan's phone (Thursday 3 Dec): the chat with Amar (frame 0 + the reply a year later) */
  chatK: { name: "Amar", color: "#9FC2B8", clock: "16:55", day: "Danas",
    out: "Čekam te u 17h 👍", outTime: "16:50", inn: "Evo me za 5 minuta 🏃", innTime: "16:55",
    old: "3. decembar 2026.", later: "Danas", laterClock: "19:55", reply: "Brate izvini, nešto mi iskrslo 🙏", replyTime: "19:55" },   // v6: 3 hours later, the same day (was 16:58 + a date change)
  /* the client's lock screen + the REAL reminder push (send-push/copy.ts booking_reminder, the "soon" kind: 2 h before) */
  lockC: { clock: "15:00", date: "Četvrtak, 3. decembar", title: "Termin uskoro", service: "Šišanje", barber: "Kenan", when: "danas u 17:00" },
  /* Kenan's Raspored (dizajn.html salon side) + the booking drawer (agenda-booking-drawer.tsx, i18n agenda.ts) */
  rasp: { title: "Raspored", clock: "17:31", date: "Četvrtak, 3. decembar",
    week: [["Pon", "30"], ["Uto", "1"], ["Sri", "2"], ["Čet", "3"], ["Pet", "4"], ["Sub", "5"]], today: 3,
    rows: [["16:00", "Dino", "Šišanje + brada", "15 KM", "#C9B8A6"], ["16:30", "Haris", "Brada", "7 KM", "#B7A8C9"], ["17:00", "Amar", "Šišanje", "10 KM", "#9FC2B8"]], pick: 2,
    count: "3 termina · 32 KM",
    drawer: { cat: "Termin", ref: "Kod termina K7Q2M", rows: [["Usluga", "Šišanje · 30 min"], ["Vrijeme", "Danas · 17:00 – 17:30"], ["Cijena", "10 KM"]], ns: ["Nedolasci klijenta", "1", "2"],
      series: "Napravi stalni termin", mark: "Označi nedolazak", undo: "Poništi nedolazak", pill: "NEDOLAZAK" } },
  /* the client's Home: the shop, the amber no-show card (no-show-banner.tsx + bookings.ts noShow, word for word), Zakaži termin */
  homeC: { clock: "17:32", shop: "Kenan Barber", hello: "Zdravo, Amar", warnTitle: "Još jedan nedolazak",
    warn: "Još jedan propušten termin i termine ćeš moći zakazati samo pozivom salonu.", book: "Zakaži ponovo",
    hero: { label: "Prošli put prije 34 dana", title: "Vrijeme je za šišanje?", sub: "Šišanje · Kenan" } },
  /* the CTA (v5): the comments under this video (generic, light). Kenan tags @Amar; Amar's reply = frame 0's message (the loop).
     comments = the ones already there [user, time, text, avatar colour]; mention = the list after "@" [name, user, colour], pick 0 */
  cta: { clock: "16:55", title: "Komentari", count: "1.248", ph: "Dodaj komentar…",
    comments: [["mirza.fade", "3 h", "Svaki drugi klijent 😭", "#C9B8A6"], ["lejla_k", "1 h", "Kod nas 5 minuta traje do Bajrama 😂", "#E0B08A"],
      ["dino.b", "52 min", "Ovo je moj brat 💀", "#B7A8C9"], ["haris", "20 min", "Ja sam ovo pisao jučer 😅", "#A8C0D9"]],
    mention: [["Amar", "amar", "#9FC2B8"], ["Dino", "dino.b", "#C9B8A6"], ["Haris", "haris", "#B7A8C9"]],
    me: ["kenan.barber", "#1F2328"], tag: "@Amar", tagTail: " 👀", now: "sad", reply: "Evo me za 5 minuta 🏃", replyUser: "amar" },
  endCard: { word: "Chairo", drawDuration: 0.6, drawStagger: 0.05 },
};

/* the sky (lib/shop3d.js setDay u): 0 = night … 0.1 dawn … 0.9 dusk … 1 night; an hour → u (December: sunrise ~7:00, sunset ~16:30) */
window.Z.dayU = (h) => (h < 6 ? 0.02 : h < 7 ? 0.04 + 0.06 * (h - 6) : h < 16.5 ? 0.1 + 0.8 * (h - 7) / 9.5 : h < 19 ? Math.min(1, 0.9 + 0.1 * (h - 16.5) / 2.5) : 0.99);
