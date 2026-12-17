/* config.js: "Jesi otvoren?" (jesi-otvoren/, 2026-12-16). THE source of truth for the film.
   Engine = dolazim-27 (lib/engine2d.js + lib/people2d.js, kod-njenih 2.5D drawn style): flat matte layers at depths, one camera
   (+ jesi-otvoren: sh.views = several stacked panels, each its own set + camera + clip), people2d figures, speech bubbles for dialogue
   only, no moving mouths, narration without bubble or captions, the REAL funk track (kod-njenih music-funk.wav) with a dead stop,
   the dolazim-27 v5 glass outro over the still-playing last scene.
   `episode` picks episodes/<episode>.js: the lines (vo), cues, sfx, the picture (Z.picture).
   Voices: ElevenLabs v4 since v5 (the owner asked 2026-12-17); v1–v4 were edge-tts stand-ins. */
window.Z = {
  episode: "jesi",

  /* ---------- 1. voice: real ElevenLabs v4 takes (owner OK 2026-12-17), one take per line (tools/eleven-v4.mjs → v4-pick.mjs).
     Kenan Ivan · cura Sara · narrator Dominik · Senad Boris · Mirza Slobodan · Adnan Martin · Tarik Jusuf · Dino Davor · Edin Luka.
     The edge-tts stand-ins stay in assets/vo/. ---------- */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19,
    tempo: { kenan: 1.12, nar: 1.18, cura: 1.12, senad: 1.15, mirza: 1.15, adnan: 1.15, tarik: 1.15, dino: 1.15, edin: 1.15 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",   // the owner's cleanup EQ (memory.md)
  squeeze: { thr: -38, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,
  maxLength: 40, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 2. music: kod-njenih's real recorded funk track at a fixed level; the episode sets the dead stop ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 3. look ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BRKO BARBER" },
  /* the held phones (screen px; dolazim-27 Z.held.mun geometry, approved): k = camera zoom, head = his head centre on screen,
     s = phone scale (1 = 404 px wide incl. frame). panel = Mirza's whole frame (world + rig) scaled f and moved into the top panel */
  held: {
    mir: { k: 3.6, head: [270, 760], s: 0.86, elbow: [75, 250], fore: 150 },   // r2: s 1.0 → 0.86 (the hand read oversized next to his head)
    panel: { f: 0.8, dx: 34, dy: -186 },
  },

  /* ---------- 4. the end card (dolazim-27 v5 default: glass + one big line + one white label; no logo, no comment ask) ---------- */
  endCta: { lines: ["Pošalji ovo frizeru koji ne spušta telefon."], barber: "Uzmi Chairo besplatno · link u bio" },

  /* ---------- 5. app truth (bsaas-app src/i18n/locales/bs, read 2026-12-16) ---------- */
  dms: [   // the DMs on Kenan's phone (a GENERIC messenger card: avatar + name + text)
    ["Mirza", "Jesi otvoren danas?", "#3E7CC0"],
    ["Adnan", "Samo šiške.", "#C9703E"],
    ["Tarik", "Na 5 min", "#3FA37A"],
    ["Dino", "A sutra rano?", "#8E6FB8"],
    ["Edin", "Jesi kući, mogu doć kod tebe?", "#C8343B"],
  ],
  /* the barber side: Profil → "Moje radno vrijeme · Kad primaš termine" (profile.ts work.*; the design board's "Moj raspored" differs,
     app i18n wins) → the week (member-schedule-modal "Po danima": rows Pon…Ned, time range or "Ne radi" + a toggle;
     caption schedules.member.weekHint; "Sačuvaj raspored"; toast editor.saved "Raspored je sačuvan") */
  week: {
    title: "Moje radno vrijeme", seg: ["Gotov raspored", "Po danima"],
    days: [["Pon", "9–19"], ["Uto", "9–19"], ["Sri", "9–19"], ["Čet", "9–19"], ["Pet", "9–19"], ["Sub", "9–19"], ["Ned", "10–14"]],
    hintOn: "Dodirni dan za početak, kraj i pauze · 64 h sedmično", hintOff: "Dodirni dan za početak, kraj i pauze · 60 h sedmično",
    off: "Ne radi", save: "Sačuvaj raspored", saved: "Raspored je sačuvan",
  },
  profile: { title: "Profil", name: "Kenan Delić", handle: "@kenan.barber", role: "Vlasnik · Brko Barber", cat: "Moj posao",
    rows: [["Moje radno vrijeme", "Kad primaš termine"], ["Moje usluge", "Šta ti radiš i tvoje cijene"]] },
  /* the client's shop page (shop-profile-modal): "Danas" · "Danas ne radi" + pill "Zatvoreno"; team "Tim" → tap Kenan = book with him */
  shopPage: { name: "Brko Barber", sub: "Klasika s Ferhadije, od 2014.", today: "Danas", line: "Danas ne radi", pill: "Zatvoreno",
    addrL: "Adresa", addr: "Ferhadija 12, Sarajevo", team: "Tim", barbers: ["Kenan", "Amar"] },
  /* the barber's Raspored on Monday 28 (dizajn 11-raspored look): counts = the rows shown, KM = their sum */
  raspored: { title: "Raspored", chips: [["Pon", "28"], ["Uto", "29"], ["Sri", "30"], ["Čet", "31"], ["Pet", "1"], ["Sub", "2"]], pick: 0,
    day: "Ponedjeljak, 28. decembar", sum: "5 termina · 77 KM",
    rows: [["09:00", "Mirza", "Fade · do 09:30", "15 KM", "#3E7CC0"], ["09:30", "Adnan", "Fade · do 10:00", "15 KM", "#C9703E"], ["10:00", "Tarik", "Fade + brada · do 10:45", "20 KM", "#3FA37A"],
      ["10:45", "Dino", "Fade · do 11:15", "15 KM", "#8E6FB8"], ["11:15", "Edin", "Muško šišanje · do 11:45", "12 KM", "#C8343B"]] },
  /* the real Chairo client app (lib/screens.js): Kenan → Fade 15 KM → Ponedjeljak 28. decembar (Sunday is closed, so Monday is the
     first day offered) → 09:00 (only free times) → Zakazano. Adnan / Tarik: the same flow, 09:30 / 10:00. */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "18:40",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Pon 28.12. u 09:00", look: "kenan" }],
    services: [
      { name: "Muško šišanje", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Brada", sub: "20 min", price: "8 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Ponedjeljak", sub: "28. decembar", long: "Ponedjeljak, 28. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "29. decembar", long: "Utorak, 29. decembar", phrase: ["u ", "utorak"] },
      { label: "Srijeda", sub: "30. decembar", long: "Srijeda, 30. decembar", phrase: ["u ", "srijedu"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["09:00"], timesPick: ["09:00", "09:30", "10:00", "10:30"], timePick: 0, endTime: "09:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Ponedjeljak, 28. decembar"], ["Vrijeme", "09:00 – 09:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
/* Adnan (09:30) and Tarik (10:00, Fade + brada): the same app, their own picks */
(function () {
  const B = window.Z.booking, cp = (o) => JSON.parse(JSON.stringify(o));
  const A = cp(B); A.timesPick = ["09:30", "10:00", "10:30", "11:00"]; A.timePick = 0; A.endTime = "10:00"; A.done.rows[1][1] = "09:30 – 10:00"; A.barbers[0].next = "Pon 28.12. u 09:30";
  const T = cp(B); T.servicePick = 2; T.timesPick = ["10:00", "10:45", "11:15", "11:45"]; T.timePick = 0; T.endTime = "10:45"; T.durationMin = 45; T.bookLabel = "Zakaži · 20 KM";
  T.done.service = "Fade + brada · 45 min"; T.done.price = "20 KM"; T.done.rows[1][1] = "10:00 – 10:45"; T.title = ["Kenan", " mi radi", "fade + bradu", ","];
  window.Z.bookingA = A; window.Z.bookingT = T;
})();
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: { date: "nedjelja, 27. decembar", time: "18:40", count: 0, messages: [] } };
