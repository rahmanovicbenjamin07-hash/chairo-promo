/* config.js — THE source of truth for "Ja sam prvi" (2026-12-10; a drawn 2D reach film built from Dijaspora v9's Instagram stats).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav

   Why: Dijaspora v9 got ~25k views, 0 comments, ~20 shares. Viewers left at 2 s (a car's rear, a late small twist), bled to 50 % by
   20 s (1–1.5 s silences, a frozen close-up), dropped when the app ran 8 s in one block, and 45 % → 27 % in a voiceless 4 s outro.
   This film fixes each one by design:
     - frame 0 = the thumbnail: the crowd pressed on Leo's glass door at 07:59, faces squashed on the glass, "OVO NIJE BLACK FRIDAY."
       → "OVO JE FRIZER 23. DECEMBRA." on the reveal (~1.5 s; sound-off viewers read it);
     - no silence over ~0.3 s: every gap 0.05–0.12 s and config.squeeze trims every line to its signal (pauses inside cut to 0.13 s);
     - the app: one tap per spoken phrase, ~3 s, then the pushes on the lock screens (each line its own picture);
     - the end: ≤ 3 s, the end card all at once over the last shot, the film ends ~0.6 s after the last word (no voiceless outro);
     - CTAs: the comment question (city), the share line (spoken: "Pošalji ovo svom frizeru"), the barber click line (link u biu).
   The story (one drawn shop, one street, the flat in Munich):
     1. 23.12. last year, 07:59: the crowd at Leo's glass door → the crane back: LEO'S BARBERSHOP → 08:00, the door bursts, they flood
        in, Leo is pressed flat against the wall.  2. inside: a dozen guys with suitcases (D / A / CH), each "me first".  3. the loud
        one: "Ja sam bio prvi, brate!" (red face, steam).  4. the time-lapse: Leo cuts 20 (a tally on the mirror), dusk; 50 walk out
        unshaved, wild hair, into the snow.  5. the price board (Muško šišanje 15 KM), the register −750,00 KM (50 × 15); the notes blow
        out of the door down the street (the music stops dead).  6. the turn: a snow whip to this year: the calendar flips 2025 → 2026,
        Leo calm with his phone, the Chairo sticker + "Besplatno" on the door.  7. Munich: Emir books in the real app (Leo → Muško
        šišanje → only free times → 09:00 → Zakazano).  8. Leo's lock screen while he cuts: "Novi termin" ×6.  9. Emir's lock screen:
        the reminder.  10. this 23.12.: the chair turns over, the calendar fills with ✓, the register +750,00 KM; the street is calm.
        11.–12. only the loud one, alone at the door: "Ja sam prvi!"; a snowflake lands on his nose.  13. the end card over that shot. */
window.Z = {
  /* ---------- 1. the voices ---------- stand-ins (edge-tts) until the owner likes the film: Emir (narrator) = Goran +21 % (≈+15 % read too slow for the 28–32 s target), the loud
     guy = Srećko (hr) +16 %. Bosnian TTS reads English badly → the line is spoken "Blek Frajdej" (written Black Friday on screen). */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+21%", lufs: -19 },
  voices: { loud: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%" } },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (≤ 0.12: no dead air anywhere) */
  vo: [
    { id: "v01", gap: 0.0, say: "Ovo nije Blek Frajdej, ovo je frizer dvadeset trećeg decembra." },
    { id: "v02", gap: 0.08, say: "Svi su došli iz Njemačke, i svi su bili prvi." },
    { id: "v03", who: "loud", gap: 0.06, say: "Ja sam bio prvi, brate!" },
    { id: "v04", gap: 0.08, say: "Leo je tog dana ošišao dvadeset ljudi, a pedeset ih je otišlo kući neošišano." },
    { id: "v05", gap: 0.08, say: "To je sedamsto pedeset maraka, koje su otišle niz ulicu." },
    { id: "v06", gap: 0.1, say: "Ove godine Leo ima Čeiro, besplatnu aplikaciju za zakazivanje." },
    { id: "v07", gap: 0.08, say: "Ja iz Minhena izaberem Lea, šišanje, i slobodan termin." },
    { id: "v08", gap: 0.08, say: "Leo ništa ne kuca, termin mu sam stigne." },
    { id: "v09", gap: 0.08, say: "Dan prije, aplikacija me podsjeti." },
    { id: "v10", gap: 0.08, say: "Pedeset ljudi, pedeset termina, i niko ne stoji na snijegu." },
    { id: "v11", gap: 0.08, say: "Samo on, i dalje viče," },
    { id: "v12", who: "loud", gap: 0.05, say: "Ja sam prvi!" },
    { id: "v13", gap: 0.08, say: "Pošalji ovo svom frizeru, a ti napiši iz kojeg si grada." },
  ],

  maxLength: 40,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  /* ---------- 3. music ---------- the REAL recorded track (Epidemic "Musical, Loop, Jazz, Fast, Funky, Trumpet, Rhodes", 057b18f4…,
     prepared as assets/audio/music-dijaspora.wav from assets/sfx/es/music-funk.mp3): a dead stop on −750 (comic), paused through
     "koje su otišle niz ulicu", back in on the turn, a fade under the end card. Ducked ≥ 20 dB under the voice. */
  music: { file: "assets/audio/music-dijaspora.wav", volume: 0.27, floorDb: -36, edit: { stop: "minus", resume: "turn", endFade: "endCard", endFadeLen: 1.2, endGain: 0.3 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max, mn = Math.min;
    /* 1. HOOK (v01): frame 0 = the door from inside, the faces on the glass, 07:59; "ovo je" → the crane back + up (the sign, the
       pole, Leo with the keys) + headline B; "dvadeset" → 08:00, the key; "trećeg" → the door bursts, the flood, Leo flat on the wall */
    c.hook = 0;
    c.reveal = L.w("v01", "ovo je") - 0.12;
    c.hookB = c.reveal + 0.02;
    c.craneEnd = L.w("v01", "frizer") + 0.45;
    c.clock8 = L.w("v01", "dvadeset") - 0.05;
    c.doorOpen = L.w("v01", "trećeg") - 0.05;
    c.hookOff = L.e("v01") - 0.02;
    /* 2. (v02): the camera drops onto the shop floor and pans across the crowd: each one points at himself as the camera passes */
    c.pan0 = mn(L.s("v02") - 0.12, c.hookOff);
    c.pan1 = L.e("v02") + 0.02;
    /* 3. (v03): the punch-in on the loud one (red face, steam) */
    c.punch = L.s("v03") - 0.1;
    /* 4. (v04): the chair + mirror: the time-lapse, a tally mark per cut (20), dusk; "pedeset" → to the door, they walk out */
    c.lapse0 = L.s("v04") - 0.1;
    c.cut0 = L.w("v04", "ošišao") - 0.1;
    c.cut1 = L.w("v04", "ljudi") + 0.15;
    c.out0 = L.w("v04", "pedeset") - 0.2;
    c.out1 = L.e("v05") + 0.1;
    /* 5. (v05): the register: −750,00 KM lands on "sedamsto" (the music stops dead); "koje" → the notes fly out of the drawer, the
       camera follows them out of the door, down the street after the men */
    c.reg = L.s("v05") - 0.12;
    c.minus = L.w("v05", "sedamsto") - 0.04;
    c.notes = L.w("v05", "koje") - 0.15;
    /* 6. (v06): the turn: a snow whip to this year: the calendar flips on "godine"; the sticker (Chairo + Besplatno) on "Čeiro" */
    c.turn = L.s("v06") - 0.12;
    c.flip = L.w("v06", "godine") - 0.05;
    c.sticker = L.w("v06", "Čeiro") - 0.06;
    /* 7. (v07): Munich (the flat, the roofs, the suitcase); the phone: one tap per spoken phrase */
    c.munich = L.s("v07") - 0.12;
    c.phIn = mx(L.w("v07", "Minhena") + 0.05, L.w("v07", "Lea") - 0.6);   // v1 QA: the flat (Munich) reads ~0.75 s before the phone
    c.appIn = c.phIn;
    c.tapB = L.w("v07", "Lea") + 0.02;
    c.svc = c.tapB + 0.3;
    c.tapS = mx(c.svc + 0.4, L.w("v07", "šišanje") + 0.3);
    c.roll = mx(c.tapS + 0.32, L.w("v07", "slobodan") - 0.05);
    c.stripeT = c.roll - 0.25;
    c.tapZ = mx(c.roll + 0.42, L.w("v07", "termin"));
    c.done = c.tapZ + 0.08;
    /* 8. (v08): Leo's lock screen while he cuts: the "Novi termin" pushes, fast, one under the other */
    c.lockL = mx(L.s("v08") - 0.14, c.done + 0.42);
    c.phOut = c.lockL;
    c.lockE = L.s("v09") - 0.12;
    c.pushes = []; { const a = c.lockL + 0.2, b = c.lockE - 1.05, n = 6; for (let i = 0; i < n; i++) c.pushes.push(+(a + (b - a) * Math.pow(i / (n - 1), 0.85)).toFixed(3)); }
    /* 9. (v09): Emir's lock screen, the day before: the reminder push */
    c.remind = L.w("v09", "aplikacija") - 0.12;
    /* 10. (v10): this 23.12.: the chair turns over on "Pedeset ljudi", the calendar fills + the register +750 on "pedeset termina",
       "niko" → out through the door onto the calm street */
    c.next = L.s("v10") - 0.12;
    c.cal0 = L.w("v10", "pedeset termina") - 0.25;
    c.cal1 = L.w("v10", "niko") - 0.4;
    c.street = L.w("v10", "niko") - 0.3;
    /* 11.–12. the loud one alone at the door; a snowflake lands on his nose at the end of his line */
    c.alone = L.s("v11") - 0.1;
    c.shout2 = L.s("v12");
    c.flake0 = L.s("v12") - 0.9;
    c.flake1 = L.e("v12") + 0.05;
    /* 13. the end card: all at once over the same shot; the film ends ~0.6 s after the last word */
    c.endCard = mx(L.s("v13") + 0.22, L.e("v13") + 0.6 - 2.98);
    c.filmEnd = L.e("v13") + 0.6;
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.taps = [c.tapB, c.tapS, c.tapZ];
    c.whooshes = [c.reveal, c.pan0, c.punch, c.lapse0, c.out0, c.reg, c.munich, c.lockL, c.lockE, c.next, c.street, c.alone];
    c.ticks = []; for (let i = 0; i < 20; i++) c.ticks.push(+(c.cut0 + (c.cut1 - c.cut0) * i / 19).toFixed(3));
    c.checks = []; for (let i = 0; i < 8; i++) c.checks.push(+(c.cal0 + (c.cal1 - c.cal0) * i / 7).toFixed(3));
    c.flutters = [c.notes, c.notes + 0.5];
    c.pops = [c.sticker];
    c.dones = [c.done];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (−6 dB vs v1 levels) */
  sfx: [
    ["clock8", "assets/sfx/es/lock-cut.wav", 0.0, 0.22, 0.05],
    ["doorOpen", "assets/sfx/x/door-bell.mp3", 0.0, 0.16, 0.05],
    ["doorOpen", "assets/sfx/x/boots.mp3", 0.05, 0.2, 0.1],
    ["doorOpen", "assets/sfx/x/bang-wall.mp3", 0.12, 0.14, 0.03],
    ["minus", "assets/sfx/x/cash-rev.wav", 0.0, 0.2, 1.0],
    ["turn", "assets/sfx/whoosh-rev.wav", 0.18, 0.12, 0.45],
    ["remind", "notification.mp3", 0.0, 0.07, 0.03, 1.0],
    ["endCard", "pop.mp3", 0.0, 0.03, 0.012],
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.07, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["ticks", "assets/sfx/x/pencil-x1.wav", 0.035, 0.02],
    ["checks", "pop.mp3", 0.012, 0.012],
    ["flutters", "assets/sfx/x/flap-short.wav", 0.09, 0.0],
    ["pushes", "ting.wav", 0.03, 0.0],
    ["pops", "pop.mp3", 0.025, 0.012],
    ["dones", "pop.mp3", 0.02, 0.012],
  ],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },   // the app phone: centred at x 540, ≤ 1.8 (safe zones)
  hookText: ["OVO NIJE BLACK FRIDAY.", "OVO JE FRIZER 23. DECEMBRA."],
  endCta: { ask: "Iz kojeg si grada?", askSub: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  /* Leo's pushes (app truth: barber push title "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  pushes: [["Emir", "Muško šišanje, sri 23.12. u 09:00"], ["Haris", "Muško šišanje, sri 23.12. u 09:30"], ["Amar", "Muško šišanje, sri 23.12. u 10:00"],
    ["Tarik", "Muško šišanje, čet 24.12. u 08:30"], ["Dino", "Muško šišanje, čet 24.12. u 09:00"], ["Faruk", "Muško šišanje, pet 25.12. u 11:00"]],
  reminder: { title: "Termin sutra u 09:00", body: "Leo's Barbershop · Muško šišanje" },
  /* the real Chairo client app (lib/screens.js) */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "20:41",
    barbers: [{ name: "Leo", sub: "Fade, brada, styling", next: "Sri, 23.12. u 09:00", look: "leo" }],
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
      { label: "Srijeda", sub: "23. decembar", long: "Srijeda, 23. decembar", phrase: ["u ", "srijedu"] },
      { label: "Četvrtak", sub: "24. decembar", long: "Četvrtak, 24. decembar", phrase: ["u ", "četvrtak"] },
      { label: "Petak", sub: "25. decembar", long: "Petak, 25. decembar", phrase: ["u ", "petak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["08:30", "09:00", "11:30", "14:00"],
    timesPick: ["08:30", "09:00", "11:30", "14:00"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Leo", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "15 KM",
      rows: [["Dan", "Srijeda, 23. decembar"], ["Vrijeme", "09:00 – 09:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Leo's Barbershop", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
