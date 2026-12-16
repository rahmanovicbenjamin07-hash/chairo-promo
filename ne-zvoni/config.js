/* config.js: the source of truth for "Ne zvoni" (v1, 2026-12-15). Script = NARACIJA.md (card #3, ideas/2026-12-15), word for word.
   Style = kod-njenih (engine copied from burek/): lib/people2d.js figures, one multiplane camera that never stops (lib/zvoni2d.js,
   built from burek/lib/burek2d.js), centred speech bubbles for in-scene dialogue only, no moving mouths, Kenan's narration without
   bubble or captions, no frame-0 headline, held phones = jesi-budan's low-held rig (forearms + thumbs, no .hshadow box), the real
   funk track with dead stops, burek's spoken glass quick CTA. Every time is a named cue from the voice.

   Story: first date (Tue 15.12., a bright café). Lejla describes her barber ex; every trait is Kenan, whose phone buzzes under the
   table (match → punch-in, three times). "A čime se ti baviš?" → the phone RINGS out loud (a clipper ringtone), the café turns,
   caller "Senad fade" → "...IT." → Sutradan: the clients book themselves in Chairo (Senad on his sofa: Kenan → Fade → 17:00 →
   Zakazano) → second date (Fri 18.12., evening, candle): the phone lies face up, silent, the lock screen fills with 9 × "Novi termin"
   → "Ti si jedini kojem telefon ne zvoni." / "Ne zvoni. Samo zarađuje." → FRIZER CTA. */
window.Z = {
  /* ---------- 1. voice ----------  v1: free edge-tts stand-ins ONLY (no ElevenLabs until the owner asks), never sr-RS.
     Lejla = bs-BA-VesnaNeural (lively, a bit fast); Kenan in the scene = bs-BA-GoranNeural; Kenan's NARRATION + the CTA =
     hr-HR-SreckoNeural (a different voice from in-scene Kenan, memory rule vrati-reket ep1-v2). `say` = the spoken words (cue words
     index into it), `speak` = the TTS respelling/punctuation only ("Čeiro" for Chairo); bubbles are in lib/zvoni2d.js (BUBS). */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    lejla: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", pitch: "+6Hz" },
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "+0Hz" },
    narr: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-2Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.1, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script (NARACIJA.md) ----------  gap = silence BEFORE the line */
  vo: [
    { id: "l1", who: "lejla", gap: 0.05, say: "Moj bivši je bio frizer Nikad nije imao vremena", speak: "Moj bivši je bio frizer. Nikad nije imao vremena." },
    { id: "l2", who: "lejla", gap: 0.25, say: "Telefon mu non stop zvoni", speak: "Telefon mu non stop zvoni." },
    { id: "l3", who: "lejla", gap: 0.22, say: "Sve poruke jesi slobodan", speak: "Sve poruke - jesi slobodan." },
    { id: "l4", who: "lejla", gap: 0.42, say: "A čime se ti baviš", speak: "A čime se ti baviš?" },
    /* the gap = the ring (the café turns, ~1 s) + the caller ID held ≥ 1 s */
    { id: "k1", who: "kenan", gap: 2.05, say: "Ajti", speak: "Ajtii." },
    { id: "n1", who: "narr", gap: 0.45, say: "Sutradan sam klijente prebacio u Čeiro Sad se zakazuju sami", speak: "Sutradan sam klijente prebacio u Čeiro. Sad se zakazuju sami." },
    { id: "n2", who: "narr", gap: 0.55, say: "Drugi spoj", speak: "Drugi spoj." },
    { id: "l5", who: "lejla", gap: 0.3, say: "Ti si jedini kojem telefon ne zvoni", speak: "Ti si jedini kojem telefon ne zvoni." },
    { id: "k2", who: "kenan", gap: 0.12, say: "Ne zvoni Samo zarađuje", speak: "Ne zvoni. Samo zarađuje." },
    { id: "cta", who: "narr", gap: 0.15, say: "Frizeru napiši frizer u komentar i dobij Čeiro besplatno", speak: "Frizeru, napiši frizer... u komentar, i dobij Čejro, besplatno." },
  ],
  maxLength: 40, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: the REAL recorded funk track (kod-njenih). Dead stop on the ring until the turn whip; fades under the CTA ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["ring", "turn"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* l1: frame 0, the two-shot, Lejla already talking. Under "vremena" the phone buzzes under the table (cloth + cups shake) → push
       onto Kenan: match 1, he freezes, a tiny smile */
    c.lp = L.w("l1", "Nikad") - 0.12;            // a push onto Lejla as she starts on the ex
    c.b1 = L.w("l1", "vremena") - 0.04;
    c.p1 = c.b1 + 0.16;
    /* l2: whip down under the table (his lap, from above): the phone face down on his thigh, BUZZ BUZZ, his palm presses it still */
    c.lap1 = L.s("l2") - 0.1;
    c.bz2a = c.lap1 + 0.12;
    c.press = L.w("l2", "non") - 0.05;
    c.bz2b = L.w("l2", "zvoni") - 0.05;
    /* match 2: whip up, punch on Kenan (eyes slide down to his lap and back) */
    c.p2 = L.e("l2") - 0.02;
    /* l3: back to the lap: BUZZ, he flips the phone face up: "Mirza · jesi slobodan sutra?" lands, then "Edin" stacks on it */
    c.lap2 = Math.max(c.p2 + 1.0, L.w("l3", "jesi") - 0.3);
    c.bz3 = c.lap2 + 0.06;
    c.flip = c.lap2 + 0.16;
    c.m1 = Math.max(c.flip + 0.28, L.w("l3", "jesi") - 0.02);
    c.m2 = c.m1 + 0.42;
    /* match 3: punch on Kenan, the sweat drop runs down; he looks to us (head + eyes, held ~0.5 s) */
    c.p3 = Math.max(c.m2 + 0.45, c.lap2 + 1.0);
    c.sweat = c.p3 + 0.1;
    c.us = c.p3 + 0.25;
    /* l4: back to the two-shot, she leans in, smiling, innocent */
    c.two2 = Math.max(c.p3 + 0.85, L.s("l4") + 0.1);
    c.lean = L.s("l4") + 0.05;
    /* the RING: the clipper ringtone, MUSIC DEAD STOP, the whole café turns (the waiter freezes mid-pour) */
    c.ring = L.e("l4") + 0.08;
    c.turnH = c.ring + 0.22;
    /* he lifts the phone: the incoming call "Senad fade" (held ≥ 1 s) */
    c.lift = c.ring + 0.9;
    /* k1: punch on Kenan, dead straight face; he declines without looking (the ring stops); Lejla nods, impressed */
    c.k1 = L.s("k1") - 0.16;
    c.decl = L.e("k1") + 0.06;
    c.nod = c.decl + 0.16;
    /* n1: TURN (music back): whip to Senad on his sofa, the phone in his hands: Kenan → Fade → only free times → 17:00 → Zakazano */
    c.turn = Math.max(c.nod + 1.0, L.w("n1", "klijente") - 0.1);
    c.phIn = c.turn + 0.3;
    c.tapB = c.phIn + 0.55;
    c.svc = c.tapB + 0.24;
    c.tapS = c.svc + 0.46;
    c.roll = c.tapS + 0.26;
    c.stripeT = c.roll + 0.1;
    c.tapZ = c.roll + 0.56;
    c.done = c.tapZ + 0.05;
    /* n2: whip back to the café, evening: straight down onto the table, his phone face up between the drinks + the candle */
    c.cafe2 = Math.max(c.done + 0.6, L.s("n2") - 0.08);
    /* l5: the two-shot (she smiles at him, she does not read the phone) */
    c.two3 = L.s("l5") - 0.08;
    /* k2: ★ punch on Kenan: the cool look; on "Samo" a glance down → straight down onto the phone: the 9th card lands on "zarađuje" */
    c.k2 = L.s("k2") - 0.1;
    c.glance = L.w("k2", "Samo") - 0.1;
    c.top2 = L.w("k2", "Samo") + 0.04;
    c.st9 = L.w("k2", "zarađuje") + 0.05;
    /* the stack: 9 × "Novi termin", one by one, quiet; 1–3 on the table shot, 4–7 in the two-shot, 8 on the punch, 9 on "zarađuje" */
    c.st1 = c.cafe2 + 0.35;
    const n = 9, d = (c.st9 - c.st1) / (n - 1);
    c.cards = Array.from({ length: n }, (_, i) => c.st1 + i * d);
    /* the CTA: burek's spoken glass quick CTA over the still-playing last shot; the film ends ~0.6 s after the last word */
    c.cta = L.s("cta") - 0.04;
    c.filmEnd = L.e("cta") + 0.6;
    c.brand = c.filmEnd;
    c.endCard = c.filmEnd;
    c.whooshes = [c.lap1, c.p2, c.lap2, c.p3, c.turn, c.cafe2, c.two3, c.top2];
    c.taps = [c.tapB, c.tapS, c.tapZ, c.decl];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  quiet, under the voice */
  sfx: [
    ["b1", "buzz-wood-s.wav", 0.0, 0.2, 0.0],
    ["bz2a", "buzz-wood-s.wav", 0.0, 0.2, 0.0],
    ["bz2b", "buzz-wood-s.wav", 0.0, 0.11, 0.0],          // muffled under his palm
    ["bz3", "buzz-wood-s.wav", 0.0, 0.18, 0.0],
    ["m2", "buzz-0.25.wav", 0.0, 0.1, 0.0],
    ["turnH", "ting.wav", 0.0, 0.07, 0.0],                // a cup rattles on a saucer as the café turns
    ["done", "chime.mp3", 0.0, 0.1, 0.0, 1.2],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.06, 0.0], ["cards", "tick.wav", 0.035, 0.0]],
  ringback: null,
  /* the ringtone: a real clipper buzzing in a ring rhythm (assets/sfx/clipper-ring.wav, cut from clipper.mp3), from the ring to the
     decline; it dips under the voice (never covers a word) */
  ring: { file: "assets/sfx/clipper-ring.wav", vol: 0.42, duck: -9, windows: [["ring", "decl"]] },
  clipper: null, buzzSfx: {}, buzzGain: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  /* first date: the lap phone (a generic messenger, no WhatsApp / Viber / iMessage look) */
  lap: { date: "Utorak, 15. decembar", time: "17:40", msgs: [["Mirza", "jesi slobodan sutra?"], ["Edin", "brate jesi slobodan danas?"]] },
  /* the ring: a plain iOS incoming-call screen (no app marks) */
  ringScreen: { name: "Senad fade", sub: "mobitel", time: "17:41" },
  /* second date: the table phone. App truth: barber push "Novi termin", body "<client>: <service>, <day> <dd.mm.> u <hh:mm>".
     9 cards = 9 bookings for Saturday 19.12. (Senad's own 17:00 was booked in the turn, so it is not among them) */
  lock: { date: "Petak, 18. decembar", time: "20:14" },
  push: { title: "Novi termin" },
  stack: [
    ["Mirza", "Fade", "09:00"], ["Adnan", "Klasično", "09:30"], ["Edin", "Fade + brada", "10:00"], ["Tarik", "Fade", "11:00"],
    ["Dino", "Klasično", "11:30"], ["Faruk", "Fade", "12:30"], ["Haris", "Fade + brada", "13:00"], ["Emir", "Fade", "14:00"], ["Jasmin", "Klasično", "15:30"],
  ],
  /* the end: burek's spoken glass quick CTA (spoken in the narrator voice) */
  endCta: { big: ["Tebi telefon", "još zvoni?"], ask: "Napiši FRIZER u komentar", barber: "Frizeri: Chairo je besplatan" },
  /* Senad books himself (the real client app, lib/screens.js; jesi-budan's flow) */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "12:20",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Sub 19.12. u 17:00", look: "k2d" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Brada", sub: "20 min", price: "8 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Subota", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["16:00"], timesPick: ["16:00", "17:00", "18:30", "19:00"], timePick: 1, endTime: "17:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
