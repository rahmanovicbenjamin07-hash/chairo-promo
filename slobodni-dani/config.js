/* config.js — THE source of truth for "Slobodni dani" (marketing film: days off without texting every client).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav

   The film (user brief 2026-12-04, no story, fast app demo, zoom on every tap, phone-to-phone camera flow):
     1. HOOK     frame 0: Kenan's Raspored, Saturday 12.12. full (5 termina) + Mama's message on top ("u subotu mi je rođendan");
                 on "slobodan dan" the five bookings fly off the day and it turns into "Neradni dan"
     2. PRIJE    a rewind; the messenger: the same message to every client, one by one → the replies storm in
     3. VAŽNO    the phone drops away: the 3D birthday party (cake, MAMA topper, candles, balloons, garland)
     4. TURN     logo + "Chairo" + Besplatno (all at once) over the dark party
     5. APP      Raspored → Sub → Mirza 09:00 → Pomjeri → Predloži novo vrijeme: Pon 14. · 17:00 → Pošalji prijedlog →
                 "Predloženo" on all five (a fast montage)
     6. KLIJENT  rail pan to Mirza's lock screen → the REAL push "Salon predlaže novo vrijeme" → the change drawer → Prihvati →
                 Termini: Pon 14.12. u 17:00
     7. SUBOTA   rail pan back: Saturday empties, "Slobodno" for Sub 12.12. → "Neradni dan" → a dive onto his phone lying on the
                 party table → pull back to the cake, confetti
     8. CTA      the comments under this video: tag a barber (@edo.frizer) → posted */
window.Z = {
  /* ---------- 1. the voice ---------- stand-in (edge-tts Vesna); the final take = ElevenLabs Sara, only after the user likes the film */
  voice: { provider: "files", dir: "snimak/sara", ext: "mp3", tempo: 1.0, lufs: -19, head: 0.04, tail: 0.05,
    map: { v01: "s0615", v02: "s0628", v03: "s0640", v04: "s0651", v05: "s0712", v06: "s0732", v07: "s0753", v08: "s1011", v09: "s1025", v10: "s1037", v11: "s1048" } },
  voiceStandIn: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+15%", lufs: -19 },
  voices: {},
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "v01", gap: 0.35, say: "Nikad nije bilo lakše uzeti slobodan dan." },
    { id: "v02", gap: 0.5, say: "Prije si morao pisati svakom klijentu posebno," },
    { id: "v03", gap: 0.1, say: "i dogovarati novi termin, jedan po jedan." },
    { id: "v04", gap: 0.3, say: "Samo zato što imaš nešto važno, nešto što ne smiješ propustiti." },
    { id: "v05", gap: 0.45, say: "Sa Ceirom, o tome više ne razmišljaš." },
    { id: "v06", gap: 0.3, say: "Ceiro ima pametan sistem: otvoriš subotu, dodirneš termin i izabereš novi dan." },
    { id: "v07", gap: 0.15, say: "Pošalješ, i to je to. Bez ijedne poruke." },
    { id: "v08", gap: 0.3, say: "A kako klijent zna da mu je termin pomjeren?" },
    { id: "v09", gap: 0.15, say: "Ceiro mu sam pošalje obavijest s novim terminom." },
    { id: "v10", gap: 0.15, say: "On samo prihvati, i termin je pomjeren." },
    { id: "v11", gap: 0.3, say: "Na kraju označiš subotu kao slobodan dan, i ti si tamo gdje trebaš biti." },
  ],

  maxLength: 46,
  endHold: 1.0,
  fadeOut: 0.3,
  endSeconds: 0,

  /* ---------- 3. music ----------  "bouncy" (tools/build.mjs): full groove in the hook, marimba + pad only in the problem
     (cues.bed → cues.turn), an accent on the turn, a light groove, full again from the party payoff (cues.whip8) */
  music: { synth: true, style: "bouncy", bpm: 116, volume: 0.4, floorDb: -40 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, Z = window.Z, PAN = Z.moves.pan, mx = Math.max;
    /* 1. HOOK (3D, people): Mama's birthday, Kenan beside her, the family clapping; a pull-back to the whole table at hookPull;
       on "slobodan" everyone's arms go up, confetti */
    c.hookPull = 1.0;
    c.cheer = L.w("v01", "slobodan") - 0.1;
    c.dayOff = c.cheer + 0.05;
    /* 2. PRIJE: a grey rewind (the party runs backwards), a whip into the SHOP: Kenan alone at night in his barber chair (wide);
       the camera flows over his shoulder onto the phone in his hand: his THUMB sends the same message to each client, one chat
       after another */
    c.rewind = L.s("v02") - 0.3;
    c.shopIn = c.rewind + 0.5;
    c.flowIn = c.shopIn + 0.3;
    c.pov = c.flowIn + 0.6;
    c.send0 = mx(c.pov + 0.1, L.w("v02", "svakom") - 0.1);
    c.sendStep = mx(0.24, (L.e("v02") - c.send0) / 5.0);
    /* the replies come in one by one (the chat list: each one jumps to the top, unread); the camera flows back out, he puts
       his hand on his forehead */
    c.storm0 = L.s("v03") - 0.05;
    c.stormStep = mx(0.3, (L.e("v03") + 0.3 - c.storm0) / 6);
    c.facepalm = c.storm0 + 4.4 * c.stormStep;
    c.flowOut = c.facepalm - 0.55;
    c.flowCut = c.flowOut + 0.15;   // out of the POV: a whip-cut to the wide (no fly-back through him)
    /* 3. VAŽNO: a whip to the party WITHOUT him: his empty chair, the untouched plate → Mama; on "propustiti" her face, the candles */
    c.drop = L.w("v04", "važno") - 0.22;
    c.cake = L.w("v04", "propustiti") - 0.35;
    /* 4. TURN */
    c.turn = L.s("v05") - 0.08;
    c.unturn = L.s("v06") - 0.12;
    /* 5. APP: Kenan's Raspored (Pon 7. today) out of the brand's depth; "subotu" → tap Sub; "dodirneš" → Mirza 09:00 → drawer;
       → Pomjeri → the move sheet; "novi" → Pon 14.; → 17:00 */
    c.raspIn = c.unturn;
    c.tapSat = mx(c.raspIn + 0.45, L.w("v06", "subotu") - 0.08);
    c.tapRow = mx(c.tapSat + 0.5, L.w("v06", "dodirneš") - 0.05);
    c.tapMove = mx(c.tapRow + 0.5, L.w("v06", "termin") + 0.05);
    c.tapDay = mx(c.tapMove + 0.45, L.w("v06", "novi") - 0.12);
    c.tapTime = mx(c.tapDay + 0.38, L.w("v06", "dan") + 0.02);
    /* "Pošalješ": send → the toast, the sheet goes down, Mirza's row gets "Predloženo"; "Bez ijedne": the other four, fast */
    c.tapSend = mx(c.tapTime + 0.4, L.w("v07", "Pošalješ") - 0.05);
    c.sent = c.tapSend + 0.04;
    c.rest0 = mx(c.sent + 0.55, L.w("v07", "Bez") - 0.1);
    c.restStep = 0.17;
    /* 6. KLIJENT (3D, a person): the app phone slides away, MIRZA on his sofa, his phone lying next to him on the cushion;
       "obavijest": it lights up + buzzes, he glances at it, the camera flows down into it (the 2D phone takes over on the way):
       the push → "On": tap → the change card; "prihvati" → Prihvati (zoom) → confirmed → the camera flows back out: he smiles,
       thumbs up */
    c.panLock = L.s("v08") - 0.15;
    c.push = mx(c.panLock + 1.0, L.s("v09") + 0.02);
    c.diveM = c.push + 0.45;
    c.phIn = c.diveM + 0.55;
    c.pushZoom = c.phIn + 0.2;
    c.tapPush = mx(c.phIn + 1.0, L.s("v10") - 0.1);
    c.chIn = c.tapPush + 0.04;
    c.tapAcc = mx(c.chIn + 0.6, L.w("v10", "prihvati") + 0.05);
    c.acc = c.tapAcc + 0.04;
    c.outM = c.acc + 0.6;
    c.thumb = c.outM + 0.55;
    /* 7. SUBOTA: the phone comes back, the Saturday empties, "označiš" → the Slobodno sheet, "slobodan" → Sačuvaj → "Neradni
       dan"; "ti si tamo" → the dive onto his phone on the party table → he is THERE, beside Mama; she blows the candles out */
    c.panBack = L.s("v11") - 0.15;
    c.empty0 = c.panBack + PAN + 0.05;
    c.offIn = mx(c.empty0 + 0.5, L.w("v11", "označiš") - 0.05);
    c.tapSave = mx(c.offIn + 0.7, L.w("v11", "slobodan") - 0.05);
    c.saved = c.tapSave + 0.04;
    c.dive = mx(c.saved + 0.55, L.w("v11", "ti") - 0.25);
    c.diveEnd = c.dive + 0.55;
    c.blow = mx(c.diveEnd + 0.75, L.w("v11", "biti") - 0.25);
    c.confetti = c.blow + 0.3;
    c.whip8 = c.diveEnd;
    /* 8. THE END: the party plays on (candles out, confetti), then the brand over it */
    c.filmEnd = mx(L.e("v11") + 2.4, c.confetti + 2.0);
    c.endCard = c.filmEnd - 1.3;
    c.brand = c.filmEnd;
    /* the music sections */
    c.bed = c.rewind;
    /* lists for the sounds */
    c.taps = [c.tapSat, c.tapRow, c.tapMove, c.tapDay, c.tapTime, c.tapSend, c.tapPush, c.tapAcc, c.tapSave];
    c.whooshes = [c.shopIn - 0.1, c.flowIn, c.flowCut - 0.1, c.drop - 0.1, c.panLock, c.diveM, c.outM, c.panBack, c.dive];
    c.rewinds = [c.rewind];
    c.flies = [];
    c.sends = [0, 1, 2, 3, 4].map((i) => c.send0 + i * c.sendStep);
    c.pings = [0, 1, 2, 3, 4, 5].map((i) => c.storm0 + i * c.stormStep);
    c.rests = [0, 1, 2, 3].map((i) => c.rest0 + i * c.restStep);
    c.pushes = [c.push];
    c.pops = [c.cheer, c.confetti];
    c.blows = [c.blow];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur | cue]  QUIET; one sound per
     beat; voice + music lead */
  sfx: [
    ["dayOff", "sparkle.mp3", 0.0, 0.06, 0.0],
    ["turn", "sparkle.mp3", 0.0, 0.08, 0.0],
    ["sent", "chime.mp3", 0.0, 0.05, 0.416],
    ["acc", "chime.mp3", 0.0, 0.05, 0.416],
    ["saved", "sparkle.mp3", 0.0, 0.06, 0.0],
    ["endCard", "sparkle.mp3", 0.0, 0.06, 0.0],
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.13, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.035, 0.0],
    ["rewinds", "whoosh-rev.wav", 0.05, 0.0],
    ["pops", "pop.mp3", 0.04, 0.012],
    ["blows", "whoosh-short.mp3", 0.02, 0.0],
    ["sends", "pop.mp3", 0.018, 0.012],
    ["pings", "ting.wav", 0.045, 0.0],
    ["rests", "pop.mp3", 0.022, 0.012],
    ["pushes", "notification.mp3", 0.045, 0.0],
  ],
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  /* the 2D phone: scale 2.05 = 800 px wide (x 140–940), 1730 px tall, centre y 1000 */
  phone: { sc: 2.05, y: 40, h: 844 },
  /* camera moves (s): the rail pan between phones */
  moves: { pan: 0.4 },
  /* 3D framings [pos, target, fov, aperture] (metres; the table top at y 0.76, the cake at the origin, the back wall at z −2.2) */
  /* 3D framings [pos, target, fov, aperture, set] (metres, in each set's own frame; P = the party: the table top at y 0.765, the cake
     at (0, −0.08), Mama at (−0.14, −0.8), Kenan's seat (0.4, −0.8); S = the shop: Kenan on the barber chair at the origin; C = Mirza
     on his sofa at (−0.42, −0.86)) */
  shots3d: {
    two: [[0.03, 1.78, 0.35], [0.03, 1.12, -1.75], 36, 0.0012, "P"],
    fam: [[0.0, 2.6, 2.2], [0.0, 0.85, -0.9], 50, 0.0006, "P"],
    chair: [[0.15, 1.62, -0.15], [0.05, 0.98, -1.78], 44, 0.0012, "P"],
    mamaFar: [[0.0, 1.6, -0.35], [-0.15, 1.1, -1.78], 40, 0.0011, "P"],
    mama: [[-0.3, 1.36, -0.55], [-0.21, 1.2, -1.78], 36, 0.0012, "P"],
    wide: [[0.55, 1.9, 2.4], [0.0, 1.0, -1.0], 46, 0.0008, "P"],
    phone: [[0.43, 1.55, -1.22], [0.43, 0.77, -1.37], 30, 0.001, "P"],
    end: [[0.05, 1.78, 0.45], [0.02, 1.1, -1.7], 42, 0.0009, "P"],
    ken: [[0.1, 1.55, 2.4], [0.0, 1.17, 0.0], 36, 0.0012, "S"],
    kenIn: [[0.06, 1.5, 1.9], [0.0, 1.2, 0.0], 34, 0.0013, "S"],
    mz: [[0.3, 1.25, 1.55], [-0.22, 0.88, -0.75], 42, 0.001, "C"],
    mzIn: [[0.15, 1.15, 0.85], [-0.12, 0.78, -0.75], 40, 0.0012, "C"],
    mzOut: [[0.32, 1.15, 0.95], [-0.24, 0.86, -0.75], 40, 0.0012, "C"],
  },

  /* Kenan's Raspored (dizajn.html salon side; agenda.ts, move-booking-drawer.tsx, agenda-booking-drawer.tsx) */
  rasp: { title: "Raspored", clock: "18:40", today: "Ponedjeljak, 7. decembar", todayCount: "3 termina · 37 KM",
    week: [["Pon", "7"], ["Uto", "8"], ["Sri", "9"], ["Čet", "10"], ["Pet", "11"], ["Sub", "12"]], sat: 5,
    todayRows: [["17:00", "Haris", "Šišanje", "10 KM", "#B7A8C9"], ["17:30", "Dino", "Šišanje + brada", "15 KM", "#C9B8A6"], ["18:30", "Faruk", "Brada", "7 KM", "#A8C0D9"]],
    satDate: "Subota, 12. decembar", satCount: "5 termina · 62 KM",
    rows: [["09:00", "Mirza", "Fade", "15 KM", "#9FC2B8"], ["10:00", "Senad", "Šišanje", "10 KM", "#E0B08A"], ["11:30", "Adnan", "Šišanje + brada", "15 KM", "#C9B8A6"],
      ["13:00", "Tarik", "Brada", "7 KM", "#B7A8C9"], ["14:30", "Edin", "Fade", "15 KM", "#A8C0D9"]],
    proposed: "Predloženo",
    dayOffTitle: "Neradni dan", dayOffSub: "Ovaj dan je slobodan.", noBookings: "Nema termina.",
    drawer: { cat: "Termin", ref: "Kod termina M4X7Q", rows: [["Usluga", "Fade · 30 min"], ["Vrijeme", "Sub 12.12. · 09:00 – 09:30"], ["Cijena", "15 KM"]], move: "Pomjeri", cancel: "Otkaži" },
    move: { title: "Predloži novo vrijeme", sub: "Mirza · Fade",
      days: [["Sub", "12."], ["Pon", "14."], ["Uto", "15."], ["Sri", "16."], ["Čet", "17."]], day: 1,
      times: ["09:00", "10:30", "12:00", "15:30", "17:00", "18:30"], time: 4, other: "Drugi datum",
      note: "Klijent vidi frizera i novo vrijeme u jednom prijedlogu. Dok ne prihvati, ostaje Kenan u 09:00.", send: "Pošalji prijedlog · 17:00",
      toast: "Prijedlog je poslan klijentu" },
    /* time-off-add-modal.tsx + timeOff.ts */
    off: { title: "Novi unos", kinds: [["Slobodno", "Ne radi taj dan ili period"], ["Drugačije radno vrijeme", "Radi, ali u drugim satima"]],
      when: "Kada", range: "Sub 12.12. · 1 dan", reason: "Razlog", reasons: ["Godišnji", "Praznik", "Bolovanje", "Privatno"], pick: 3, save: "Sačuvaj" },
  },
  /* Mama's message on frame 0 (a generic messenger banner) */
  mama: { name: "Mama ❤️", text: "Sine, u subotu mi je rođendan 🎂 Dolaziš?", time: "sada" },
  /* the messenger (generic, light): the chat list; the same message to every client; the replies */
  chat: { title: "Poruke", clock: "18:12", msg: "Brate, moram pomjeriti subotu 🙏",
    list: [["Mirza", "#9FC2B8", "Vidimo se u subotu 👊", "pet"], ["Senad", "#E0B08A", "Može, hvala", "čet"], ["Adnan", "#C9B8A6", "Ok 👍", "sri"],
      ["Tarik", "#B7A8C9", "Subota 13h?", "uto"], ["Edin", "#A8C0D9", "Dogovoreno", "pon"]],
    replies: [["Mirza", "A kad onda? 🤔"], ["Senad", "Ne mogu ponedjeljak"], ["Adnan", "Može petak poslije 5?"], ["Tarik", "Brate, ja samo subotom mogu 😩"],
      ["Edin", "Javi mi sutra pa ćemo vidjeti"], ["Mirza", "Halo?? 😅"]] },
  /* Mirza's lock screen + the REAL push (send-push/copy.ts booking_change_requested) + the change drawer (booking-change-drawer.tsx) */
  lockC: { clock: "18:42", date: "Ponedjeljak, 7. decembar", title: "Salon predlaže novo vrijeme",
    body: "Fade: pon 14.12. u 17:00 (Kenan) umjesto sub 12.12. u 09:00 (Kenan). Prihvati ili odbij." },
  change: { cat: "Promjena termina", title: "Kenan Barber predlaže novo vrijeme", now: ["Sada", "Sub 12.12. · 09:00"], neu: ["Novo", "Pon 14.12. · 17:00"],
    by: "Predlaže · Kenan", msg: "Fade. Dok ne odgovoriš, vrijedi staro vrijeme, a novo je sačuvano za tebe.", decline: "Odbij", accept: "Prihvati",
    after: { title: "Termini", cat: "Nadolazeći", card: ["Fade", "Kenan Barber", "Pon 14.12. u 17:00"] } },
  /* the CTA: the comments under this video (generic, light) */
  cta: { clock: "19:05", title: "Komentari", count: "842", ph: "Dodaj komentar…",
    comments: [["mirza.fade", "2 h", "Ovo mi je trebalo prošle sedmice 😭", "#C9B8A6"], ["lejla_k", "1 h", "Konačno nešto pametno 🙌", "#E0B08A"],
      ["dino.b", "40 min", "Ja i dalje pišem svakom posebno…", "#B7A8C9"], ["haris", "12 min", "Mama bi bila ponosna 😂", "#A8C0D9"]],
    mention: [["Edo frizer", "edo.frizer", "#9FC2B8"], ["Brko Barber", "brko.barber", "#E0B08A"], ["Amar", "amar", "#B7A8C9"]],
    me: ["ti", "#1F2328"], tag: "@edo.frizer", tagTail: " ovo ti treba 👀", now: "sad" },
  endCard: { word: "Chairo" },
};
