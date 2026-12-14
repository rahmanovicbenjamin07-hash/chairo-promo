/* config.js: the source of truth for "Kviz" v1 (2026-12-11).
   The owner's brief: a buzzer quiz show. Contestants stand at podiums with a button; they start SPAMMING the button two words into
   the question without knowing the answer, then give stupid answers. Question idea #8: "Koliko poruka treba da se zakaže jedno
   šišanje?" → 11 → "a sa Chairom?" → 0. Style + structure taken from ja-sam-prvi (drawn 2.5D multiplane, the same people language,
   speech bubbles for the contestants, one designed headline on frame 0, a real iPhone + the real app, music stop on the comic beat,
   a running gag that loops back at the end, share + comment CTA ≤ 3 s). Not its script.

   The loop chain (stakes → question → head fake → rehook):
     1. "Pitanje za hiljadu eura." (stakes on frame 0) → "Koliko poruka…" → SNAP: Braco + Nana spam the buttons before the question
        is even asked; only Kenan (the barber, apron) does not press.
     2. The question on the board → we assume the buzzers know → SNAP: Braco "Jedna!", Nana "Nijedna, sine! Ja muža šišam sama."
        (the kitchen: dedo with a pot on his head) → wrong, wrong.
     3. "A frizer?" Kenan has not pressed once → we assume he does not know → SNAP: "Jedanaest." and the proof: his chat from this
        morning, 11 messages for one haircut (the 11th moves it to the day after).
     4. "Tačno! A za dvije hiljade: koliko, ako imaš Chairo?" → they spam again ("Pet!", "Tri!") → SNAP: Kenan "Nula." (silence)
        → the real app: the client picks Kenan, sees only free times, books himself; Kenan just gets "Novi termin"; free.
     5. 2000 €, confetti → straight to the CTA (v4: the "Jedanaest!" rehook was cut).
        CTA: "Pošalji ovo frizeru, a ti napiši koliko je tebi trebalo poruka." + the end card.
   npm run build → speaks the lines (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav */
window.Z = {
  /* ---------- 1. the voices (edge-tts stand-ins until the owner likes the film) ---------- */
  /* v6: the owner's ElevenLabs takes (website, v4), 2 lines per block: assets/vo-takes/raw/b1–b9 = the downloads, untouched;
     tools/split-takes.mjs cuts them into assets/vo-takes/<line id>.mp3. Host = "Ivan - Clear Croatian Narrator" (b1–b4),
     Braco = "Dylan - Profesional, Warm" (b5), Nana = "Sara - Sharp & Professional" (b6), Kenan = "Slobodan - Persuasive,
     Narrative" (b7–b9). Word times: tools/sara-words.mjs (parakeet) → assets/vo-takes/words.json. The edge stand-ins below are
     kept for reference only (voice.provider "edge" brings them back). */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.15 },
  voiceEdge: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", lufs: -19 },   // the host (v2: Srećko; Kenan gets Goran)
  voices: {
    braco: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+20%", pitch: "+28Hz" },   // v2: higher + faster than the host
    nana: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+6%", pitch: "-18Hz" },
    hostMad: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-8Hz" },   // v5: the host, fed up: slower, lower
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%", pitch: "-6Hz" },   // v2: the owner heard Nicholas (sr) as "some strange language"
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "l01", gap: 0.0, say: "Pitanje za hiljadu eura." },
    { id: "l02", gap: 0.06, say: "Koliko poruka treba da se…" },   // v5: cut off by the buttons
    { id: "l03", who: "hostMad", gap: 0.35, say: "Brate, hoćeš li me pustiti da završim pitanje?" },   // v5: disappointed + angry
    { id: "l03b", gap: 0.3, say: "Koliko poruka treba da se zakaže jedno šišanje?" },   // v5: from the beginning, the whole question
    { id: "l04", who: "braco", gap: 0.5, say: "Jedna! Brate, imaš li danas?" },
    { id: "l05", who: "nana", gap: 0.42, say: "Nijedna, sine! Ja muža šišam sama." },
    { id: "l06", gap: 0.3, say: "A frizer?" },
    { id: "l07", who: "kenan", gap: 0.12, say: "Jedanaest." },
    { id: "l08", who: "kenan", gap: 0.12, say: "Evo, samo od jutros, za jedno šišanje." },
    { id: "l09", gap: 0.3, say: "Tačno! Sljedeće pitanje, za dvije hiljade eura: koliko poruka, kad frizer ima Čeiro?" },
    { id: "l10", who: "braco", gap: 0.16, say: "Pet, brate!" },
    { id: "l11", who: "nana", gap: 0.08, say: "Tri, sine!" },
    { id: "l12", who: "kenan", gap: 0.3, say: "Nula." },
    { id: "l13", who: "kenan", gap: 0.42, say: "Klijent u Čeiru izabere mene, vidi samo slobodne termine, i sam se zakaže." },
    { id: "l14", who: "kenan", gap: 0.12, say: "Meni samo stigne: novi termin. I besplatan je." },
    { id: "l15", gap: 0.12, say: "Dvije hiljade eura!" },
    { id: "l17", gap: 0.3, say: "Pošalji ovo frizeru, a ti napiši koliko je tebi trebalo poruka." },
  ],

  maxLength: 50,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (Epidemic, "music-funk", already in the repo's es/ set) ---------- a dead stop on
     Kenan's "Nula." (the comic beat), paused until the app comes in, a fade under the end card */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stop: "mstop", resume: "mres", endFade: "endCard", endFadeLen: 1.2, endGain: 0.3 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* loop 1: frame 0 = the host at his desk, the board says 1000 €, the headline "PITANJE ZA 1000 €" */
    c.hook = 0;
    c.spam1 = L.w("l02", "poruka") + 0.12;            // two words in: Braco + Nana slam the buttons (wide: Kenan does NOT press)
    c.hookOff = c.spam1;
    c.host2 = L.s("l03") - 0.1;                        // v5: back to the host, fed up: "Brate, hoćeš li me pustiti da završim pitanje?"
    c.redo = L.s("l03b") - 0.08;                       // v5: he starts again → Braco + Nana hold back, fists twitching over the buttons
    c.board1 = L.e("l03b") - 0.05;                     // v5: the question shows on the board only once he has finished it
    c.spam2 = L.e("l03b") + 0.02;                      // v5: the very moment he finishes, they slam again
    /* loop 2: the stupid answers */
    c.braco = L.s("l04") - 0.14;
    c.x1 = L.e("l04") + 0.04;
    c.nana = L.s("l05") - 0.14;
    c.kitchen = L.w("l05", "Ja") - 0.1;
    c.snip = L.w("l05", "muža");
    c.bowl = L.w("l05", "sama") + 0.04;               // the pot comes off: the bowl cut with a bite out of it
    c.x2 = L.e("l05") + 0.1;
    /* loop 3: the barber */
    c.host3 = L.s("l06") - 0.12;
    c.toKen = L.w("l06", "frizer") - 0.06;
    c.ken1 = L.s("l07") - 0.06;                        // ONE calm press
    c.proof = L.s("l08") - 0.06;                       // he lifts his phone
    c.chatIn = L.w("l08", "samo") - 0.1;
    c.tacno = L.w("l09", "Tačno") - 0.04;
    c.msgs = []; { const a = c.chatIn + 0.32, b = c.tacno - 0.2; for (let i = 0; i < 11; i++) c.msgs.push(+(a + (b - a) * Math.pow(i / 10, 0.92)).toFixed(3)); }
    c.chatOut = c.tacno - 0.02;
    /* loop 4: double or nothing */
    c.dvije = L.w("l09", "Sljedeće") - 0.1;
    c.spam3 = L.w("l09", "kad") - 0.06;
    c.x3 = L.e("l10") + 0.02;
    c.x4 = L.e("l11") + 0.02;
    c.nula = L.s("l12") - 0.1;
    c.mstop = L.s("l12") - 0.02;
    c.shock = L.e("l12") + 0.1;
    /* the real app on the CLIENT's phone, held by him: Mirza (the man from the chat) sits in the front row of the audience; over his
       shoulder: Kenan → Muško šišanje → only free times → 17:00 → Zakazano */
    c.mirza = L.s("l13") - 0.14;
    c.phIn = c.mirza + 0.6;
    c.mres = c.mirza + 0.02;
    c.appIn = c.phIn;
    c.tapB = mx(L.w("l13", "mene") + 0.05, c.phIn + 0.55);
    c.svc = c.tapB + 0.3;
    c.tapS = mx(c.svc + 0.4, L.w("l13", "vidi") - 0.05);
    c.roll = mx(c.tapS + 0.3, L.w("l13", "slobodne") - 0.1);
    c.stripeT = c.roll - 0.2;
    c.tapZ = mx(c.roll + 0.45, L.w("l13", "zakaže") - 0.1);
    c.done = c.tapZ + 0.08;
    /* Kenan's side: his phone on the podium: the lock screen + ONE "Novi termin"; then "besplatan" → the Chairo sticker */
    c.lockIn = mx(L.s("l14") - 0.06, c.done + 0.35);
    c.phOut = c.lockIn;
    c.push = mx(L.w("l14", "novi") - 0.12, c.lockIn + 0.45);
    c.free = L.w("l14", "besplatan") - 0.16;
    c.lockOut = c.free;
    /* loop 5: the win + the rehook */
    c.win = L.s("l15") - 0.08;
    c.cta = L.s("l17") - 0.1;
    c.late = c.cta; // v4: no "Jedanaest!" rehook at the end
    c.endCard = mx(L.s("l17") + 0.22, L.e("l17") + 0.6 - 2.98);
    c.filmEnd = L.e("l17") + 0.6;
    c.brand = c.filmEnd;
    /* the button storms (one flat list of times per contestant; the build keeps cue lists numeric) */
    const storm = (t0, len, n, k0) => { const o = []; for (let i = 0; i < n; i++) o.push(+(t0 + len * i / n + 0.025 * ((i * 7 + k0) % 3)).toFixed(3)); return o; };
    const half = (arr, k) => arr.filter((_, i) => i % 2 === k);
    const s1 = storm(c.spam1, mx(0.6, L.e("l02") + 0.28 - c.spam1), 12, 0), s2 = storm(c.spam2, 0.42, 6, 1), s3 = storm(c.spam3, mx(0.5, L.s("l10") - 0.05 - c.spam3), 8, 2);
    c.pB = [].concat(half(s1, 0), half(s2, 1), half(s3, 0));
    c.pN = [].concat(half(s1, 1), half(s2, 0), half(s3, 1));
    c.pK = [c.ken1 + 0.04];
    /* the speech bubbles (contestants only; the host gets none: the question is on the board): ends where the line's bubble must go */
    c.bubEnd05 = c.kitchen; c.bubEnd12 = c.shock + 0.3;
    /* lists for the sounds */
    c.beeps = [].concat(c.pB, c.pN, c.pK).sort((x, y) => x - y);
    c.wrongs = [c.x1, c.x2, c.x3, c.x4];
    c.dings = [c.tacno];
    c.taps = [c.tapB, c.tapS, c.tapZ];
    c.whooshes = [c.spam1, c.board1, c.spam2, c.nana, c.kitchen, c.host3, c.tacno, c.dvije, c.spam3, c.nula, c.mirza, c.lockIn, c.free, c.win, c.cta];
    c.pops = [...c.msgs];
    c.dones = [c.done];
    c.pings = [c.push];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (−6 dB house rule) */
  sfx: [
    ["win", "sparkle.mp3", 0.0, 0.14, 0.05],
    ["win", "assets/sfx/q/bell-ding.wav", 0.0, 0.12, 0.02],
    ["free", "assets/sfx/x/flap-short.wav", 0.12, 0.16, 0.02],
    ["snip", "click-soft.mp3", 0.0, 0.1, 0.0],
    ["bowl", "assets/sfx/x/flip-b.mp3", 0.0, 0.1, 0.05],
  ],
  ambience: [],
  sfxLists: [
    ["beeps", "assets/sfx/q/beep.wav", 0.07, 0.0],
    ["wrongs", "wrong.wav", 0.07, 0.0],
    ["dings", "assets/sfx/q/bell-ding.wav", 0.1, 0.0],
    ["taps", "click-soft.mp3", 0.07, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["pops", "pop.mp3", 0.03, 0.012],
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
  phone: { sc: 1.8, x: 540, y: 960 },
  hookText: ["PITANJE ZA", "1000 €"],
  show: { name: "KO ZNA, ZNA?" },
  board: {
    prize1: "1000 €", prize2: "2000 €",
    q1: ["KOLIKO PORUKA", "TREBA DA SE", "ZAKAŽE JEDNO", "ŠIŠANJE?"],
    a1: "11", ok: "TAČNO",
    q2: ["KOLIKO PORUKA,", "KAD FRIZER", "IMA CHAIRO?"],
    a2: "0",
  },
  names: { braco: "BRACO", nana: "NANA", kenan: "KENAN" },
  /* Kenan's chat from this morning: 11 messages for ONE haircut (m = Mirza, k = Kenan); the 11th moves it to the day after */
  chat: {
    who: "Mirza", time: "08:14",
    msgs: [["m", "Brate, imaš li danas?"], ["k", "Imam. U koliko?"], ["m", "Može oko 5?"], ["k", "5 zauzeto. Može 6?"], ["m", "6 ne mogu 😕"], ["m", "A 7?"],
      ["k", "7 može."], ["m", "Koliko je fade?"], ["k", "10 €"], ["m", "Dogovoreno 👍"], ["m", "Joj brate, može sutra? 😅"]],
  },
  endCta: { ask: "Koliko je tebi trebalo poruka?", askSub: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  /* Kenan's one push (app truth: barber push title "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  push: { app: "Chairo", title: "Novi termin", body: "Mirza: Muško šišanje, sub 12.12. u 17:00" },
  /* the real Chairo client app (lib/screens.js) */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "10:42",
    barbers: [{ name: "Kenan", sub: "Fade, brada, styling", next: "Sub, 12.12. u 17:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Fade", sub: "30 min", price: "12 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Subota", sub: "12. decembar", long: "Subota, 12. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "14. decembar", long: "Ponedjeljak, 14. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["09:00", "11:30", "17:00", "18:30"],
    timesPick: ["09:00", "11:30", "17:00", "18:30"],
    timePick: 2,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Kenan", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 12. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking };
