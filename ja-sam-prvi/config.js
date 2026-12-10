/* config.js — THE source of truth for "Ja sam prvi" v5 (2026-12-10; v5 = the owner's 8 notes on v4: the wedding-flash consequence
   line (v06b), "u sobi", the new payoff v12b, the new ending gag (v13 "Ej, brate, ima red!…", v14/v14b "Kaže on, prvi je. Jesi,
   brate, jesi."), speech bubbles for the crowd lines, the designed headline, the doorway line fix, the chair fix, a real iPhone for
   Leo's push. v4 sources: src-v4/.
   Earlier (v4, v4 = "50 people LIKE ME": the crowds are Emir's type (wild mops,
   beards, suitcases, suit bags), v04/v08 say "kao ja", the night trudge-away picture before the register; v3 sources: src-v3/.
   Earlier: v2 = the owner's story framework V2-STORY.md; v3 = the owner's
   v2 notes: a wall mirror (no snow on it), the suit hangs on the suitcase, no BLACK FRIDAY headline, mixed diaspora countries,
   the new v04 + the v10/v11/v12b payoff wording, a warm wooden floor in the shop). v2 sources: src-v2/.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).
     npm run build    → speaks the narration (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav
   v1 (the explainer cut) is kept in src-v1/ + renders/v1*.mp4 + video/Ja sam prvi v1*.mp4.

   The loop chain (stakes → question → head fake → rehook), each snap = a cue below:
     1. Emir (Munich) is kum at his brother's wedding TOMORROW and has a caveman mop → will he get a cut in time? He sprints, "first"
        → SNAP (c.turn): 50 diaspora guys already at Leo's door at 07:59 (v3: no headline here)
     2. the day burns, 08:00 → 20:00, he is finally next → SNAP (c.slam): ZATVORENO in his face, the lights go off.
     3. the wedding photo on mama's wall: everyone neat, the kum wild → Leo sent 50 home: −750,00 KM.
     4. "Ove godine, ženim se ja." (24. 12. 2026) → 23. 12., 07:59, the same queue, Emir's spot EMPTY → SNAP (c.munich): three weeks
        earlier he booked Leo for 10:00 in Chairo from Munich. Leo's side: free, the booking just arrives (one push while he cuts).
     5. 10:00: Emir (neat fade) walks past the queue; the loud one: "Ja sam prvi!" → SNAP (v14): Emir: "Ja sam prvi." Leo opens for him.
        End card over mama's wall: the new neat wedding photo next to the old one. */
window.Z = {
  /* ---------- 1. the voices ---------- v6: the owner's ElevenLabs takes (assets/vo-takes/raw/b1–b9 = the downloads, untouched;
     split per line into assets/vo-takes/<id>.mp3): Emir (narrator, mouth never moves) = "Ivan - Clear Croatian Narrator";
     the loud guy (v03, v13) = "Davor - Conversational, Casual". Word times: tools/sara-words.mjs (parakeet) → words.json.
     voice.tempo = atempo (pitch kept) on every take; config.squeeze cuts the inner pauses; each take levelled to −19 LUFS.
     v12b + v14 came later as raw/b7b (08_45_39); block b7 holds v14b + v15, block b8 is a second v01 + v02 take (unused). */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.2 },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (the turn before v03 is a 0.4 s music + sfx beat, no voice) */
  vo: [
    { id: "v01", gap: 0.0, say: "Sutra sam kum na bratovoj svadbi, a ovako izgledam." },
    { id: "v02", gap: 0.08, say: "Imam jedan dan, i dolazim prvi." },
    { id: "v03", who: "loud", gap: 0.36, say: "Ja sam prvi, brate!" },
    { id: "v04", gap: 0.08, say: "Pedeset ljudi kao ja, iz dijaspore, i samo jedan Leo." },
    { id: "v05", gap: 0.08, say: "U osam navečer, konačno sam sljedeći," },
    { id: "v06", gap: 0.06, say: "a Leo zaključa vrata." },
    { id: "v06b", gap: 0.12, say: "I zato sam na bratovoj svadbi izgledao kao žbun." },
    { id: "v07", gap: 0.1, say: "Ta slika i danas visi kod mame u sobi." },
    { id: "v08", gap: 0.08, say: "Leo je tog dana vratio pedeset ljudi kao ja, to je sedamsto pedeset maraka." },
    { id: "v09", gap: 0.08, say: "Ove godine, ženim se ja." },
    { id: "v10", gap: 0.08, say: "Ovaj put nisam morao doći u osam ujutro." },
    { id: "v11", gap: 0.08, say: "Samo sam se iz Minhena zakazao u Čeiru," },
    { id: "v12", gap: 0.08, say: "Čeiro je Leu besplatan, i termin mu sam stigne." },
    { id: "v12b", gap: 0.1, say: "Zbog Čeira sam samo došao u svoj termin, bez čekanja u redu." },
    { id: "v13", who: "loud", gap: 0.08, say: "Ej, brate, ima red! Čekaj, ja sam prvi!" },
    { id: "v14", gap: 0.1, say: "Kaže on, prvi je." },
    { id: "v14b", gap: 0.12, say: "Jesi, brate, jesi." },
    { id: "v15", gap: 0.08, say: "Pošalji ovo svom frizeru, a ti napiši iz kojeg si grada." },
  ],

  maxLength: 50,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  /* ---------- 3. music ---------- the REAL recorded track (Epidemic "Jazz, Fast, Funky, Trumpet, Rhodes", prepared as
     assets/audio/music-dijaspora.wav): a dead stop on the door slam (v06), silent under mama's wall (v07), back in on the night trudge-away (v08; v4: the film is longer than the prepared track, so the pause got longer instead of looping; v5: the wedding (v06b) + mama's wall (v07) are both in that pause: the track has ~34.9 s of sound and the film is 40 s, no download, no loop), a fade under the end card. */
  music: { file: "assets/audio/music-dijaspora.wav", volume: 0.27, floorDb: -36, edit: { stop: "slam", resume: "trudge", endFade: "endCard", endFadeLen: 1.2, endGain: 0.3 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max, mn = Math.min;
    /* loop 1 (v01–v03): frame 0 = Emir close in the snow (wild mop, the suit bag, the suitcase), "SVADBA JE SUTRA."; "a ovako" → he grabs
       his hair; v02 → he sprints down the street (07:58 on the street clock); the TURN (no voice): the whip → the crowd at Leo's door,
       07:59 (v3: no headline); he skids to a stop at the back; v03 the loud one at the front */
    c.hook = 0;
    c.grab = L.w("v01", "a ovako") - 0.05;
    c.run0 = L.s("v02") - 0.06;
    c.turn = L.e("v02") + 0.04;
    c.hookB = c.turn + 0.06;
    c.skid = c.turn + 0.3;
    c.punch = L.s("v03") - 0.1;
    c.hookOff = L.e("v03") - 0.02;
    /* loop 1→2 (v04): inside: 08:00, the door bursts, the flood; "i jedan Leo" → close on Leo squashed flat on the wall */
    c.inShop = L.s("v04") - 0.12;
    c.clock8 = c.inShop + 0.04;
    c.doorOpen = L.w("v04", "ljudi") - 0.06;
    /* v4 "kao ja": the camera pushes through the open door onto Emir in the queue outside, mops all round him; he looks at them */
    c.kaoJa = L.w("v04", "kao") - 0.1;
    c.leoSq = L.w("v04", "jedan") - 0.12;
    /* loop 2 (v05–v06): the door from inside: the clock races to 20:00, the queue shrinks, night; Emir reaches the glass ("sljedeći");
       "zaključa" → ZATVORENO slaps on the glass in his face, the lights go off; hold his face */
    c.lapse0 = L.s("v05") - 0.1;
    c.lapse1 = L.w("v05", "konačno") - 0.05;
    c.next = L.w("v05", "sljedeći") - 0.15;
    c.slam = L.w("v06", "zaključa") + 0.02;
    c.dark = c.slam + 0.14;
    /* loop 3 (v07–v08): mama's wall, the wedding photo (the kum wild), mama shakes her head; then the register: −750,00 KM */
    /* v5 v06b: the wedding: the group pose, the kum's bush in the middle; the photographer's flash on "žbun" freezes it into the print */
    c.wed = L.s("v06b") - 0.12;
    c.flash = L.w("v06b", "žbun") - 0.03;
    c.mama = L.s("v07") - 0.12;
    /* v4 v08: the NIGHT street: the line of wild-haired guys trudges away from Leo's locked door, Emir among them; then the register */
    c.trudge = L.s("v08") - 0.12;
    c.reg = L.w("v08", "to je") - 0.12;
    c.minus = L.w("v08", "sedamsto") + 0.26;
    /* loop 4 (v09–v11): "Ove godine" → the calendar flips 2025 → 2026; "ženim" → the invitation (Emir & Amra · 24. 12. 2026) */
    c.calCam = L.s("v09") - 0.12;
    c.flip = L.w("v09", "godine") - 0.05;
    c.invite = L.w("v09", "ženim") - 0.04;
    /* v10: 23. 12. 2026, 07:59: the same queue, the camera searches, Emir's spot by the clock post is EMPTY */
    c.street2 = L.s("v10") - 0.12;
    c.empty = L.w("v10", "doći") - 0.12;
    /* v11: SNAP: Munich, three weeks earlier, the sofa, the real app: one tap per phrase */
    c.munich = L.s("v11") - 0.12;
    /* v3: the line no longer names the steps ("Samo sam se iz Minhena zakazao u Čeiru,"), so the same real flow runs at a steady pace
       from "iz Minhena": Leo → Muško šišanje → 10:00 → Zakazano lands on "Čeiru" */
    c.phIn = mx(L.w("v11", "iz") - 0.12, c.munich + 0.45);
    c.appIn = c.phIn;
    c.tapB = c.phIn + 0.5;
    c.svc = c.tapB + 0.28;
    c.tapS = c.svc + 0.38;
    c.roll = c.tapS + 0.3;
    c.stripeT = c.roll - 0.25;
    c.tapZ = mx(c.roll + 0.4, L.w("v11", "Čeiru") - 0.1);
    c.done = c.tapZ + 0.08;
    /* v12: Leo's side: Leo cutting, his phone on the station lights up with ONE push ("termin mu sam stigne") */
    c.leoCut = mx(L.s("v12") - 0.12, c.done + 0.3);
    c.phOut = c.leoCut;
    c.push = mx(L.w("v12", "termin") - 0.1, c.leoCut + 0.75);   // v5: a beat of Leo cutting before the camera flows to the phone
    /* loop 5 (v13–v14): 10:00, the street: Emir (neat fade) walks past the queue; they turn around, jaws drop; the loud one shouts;
       v14 Emir: "Ja sam prvi." → Leo opens the door for him, a nod */
    /* v12b: "i došao tačno na vrijeme.": the window clock 09:59 → 10:00 on "tačno", Emir walks past the queue */
    c.street3 = L.s("v12b") - 0.12;
    c.onTime = L.w("v12b", "termin") - 0.04;
    c.shout = L.s("v13");
    /* v5: Emir's side-eye + smirk on "Kaže on, prvi je."; Leo opens the door for him only on "Jesi" */
    c.sneer = L.s("v14") - 0.05;
    c.door2 = L.w("v14b", "Jesi") + 0.02;
    c.enter = L.e("v14b") + 0.02;
    /* v5: the crowd's speech bubbles (the narrator Emir gets none): the loud guy's two lines, on for the line */
    c.bub3a = L.s("v03") - 0.04; c.bub3b = L.e("v03") + 0.05; c.bub13a = L.s("v13") - 0.04; c.bub13b = L.e("v13") + 0.05;
    /* v15: mama's wall again: the new neat photo next to the old one; the end card all at once; the film ends ~0.6 s after the word */
    c.mama2 = L.s("v15") - 0.12;
    c.endCard = mx(L.s("v15") + 0.22, L.e("v15") + 0.6 - 2.98);
    c.filmEnd = L.e("v15") + 0.6;
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.taps = [c.tapB, c.tapS, c.tapZ];
    c.whooshes = [c.turn, c.inShop, c.lapse0, c.wed, c.mama, c.trudge, c.reg, c.calCam, c.street2, c.munich, c.leoCut, c.street3, c.mama2];
    c.steps = []; for (let i = 0; i < 8; i++) c.steps.push(+(c.run0 + 0.05 + i * 0.19).toFixed(3));
    c.ticks = []; for (let i = 0; i < 8; i++) c.ticks.push(+(c.lapse0 + 0.1 + (c.lapse1 - c.lapse0) * i / 8).toFixed(3));
    c.pops = [c.invite, c.endCard];
    c.dones = [c.done];
    c.pings = [c.push];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET */
  sfx: [
    ["turn", "assets/sfx/x/boots.mp3", 0.05, 0.16, 0.1],
    ["clock8", "assets/sfx/es/lock-cut.wav", 0.0, 0.2, 0.05],
    ["doorOpen", "assets/sfx/x/door-bell.mp3", 0.0, 0.14, 0.05],
    ["doorOpen", "assets/sfx/x/boots.mp3", 0.04, 0.2, 0.1],
    ["leoSq", "assets/sfx/x/bang-wall.mp3", 0.0, 0.14, 0.03],
    ["slam", "assets/sfx/x/door-kick.mp3", 0.0, 0.16, 0.03],
    ["dark", "click-soft.mp3", 0.0, 0.12, 0.0],
    ["minus", "assets/sfx/x/cash-rev.wav", 0.0, 0.2, 1.0],
    ["flip", "assets/sfx/x/flip-b.mp3", 0.0, 0.1, 0.05],
    ["door2", "assets/sfx/x/door-bell.mp3", 0.0, 0.12, 0.05],
    ["onTime", "tick.wav", 0.0, 0.05, 0.0],
    ["flash", "assets/sfx/es/shutter-cut.wav", 0.0, 0.14, 0.03],   // v5: the wedding photo (quiet, a one-shot)
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.07, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["steps", "tick.wav", 0.03, 0.0],
    ["ticks", "tick.wav", 0.03, 0.0],
    ["pops", "pop.mp3", 0.025, 0.012],
    ["dones", "pop.mp3", 0.02, 0.012],
    ["pings", "ting.wav", 0.04, 0.0],
  ],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },   // the app phone: centred at x 540, ≤ 1.8 (safe zones)
  hookText: ["SVADBA JE SUTRA."],   // v3: the only headline (the owner cut "OVO NIJE BLACK FRIDAY.")
  endCta: { ask: "Iz kojeg si grada?", askSub: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  /* Leo's one push (app truth: barber push title "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  push: { app: "Chairo", title: "Novi termin", body: "Emir: Muško šišanje, sri 23.12. u 10:00" },
  invite: { names: "Emir & Amra", date: "24. 12. 2026" },
  /* the real Chairo client app (lib/screens.js) */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "17:40",
    barbers: [{ name: "Leo", sub: "Fade, brada, styling", next: "Sri, 23.12. u 10:00", look: "leo" }],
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
    timesStart: ["08:30", "09:00", "10:00", "11:30"],
    timesPick: ["08:30", "09:00", "10:00", "11:30"],
    timePick: 2,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Leo", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "15 KM",
      rows: [["Dan", "Srijeda, 23. decembar"], ["Vrijeme", "10:00 – 10:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Leo's Barbershop", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
