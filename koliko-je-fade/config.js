/* config.js — THE source of truth for this film. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     node tools/build.mjs     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   How time works: there are NO hand-typed seconds for the picture. The voice decides the timing.
   build.mjs measures every spoken word, then calls cues(L) below, so a cue like "the finger taps when he says
   'zakaže'" is written as L.w("v04", "zakaže"). Change a line, rebuild, and the picture follows.

   See README.md → "Voiceover" for the three voice modes. */
window.Z = {
  /* ---------- 1. the voices: edge-tts stand-ins (animatic) — narrator + six client voices that talk over each other ----------
     Client lines are placed with `at` (absolute start, s) so they OVERLAP (build.mjs v2: `at`, negative `gap`, per-line `pan` / `vol`,
     voice `pitch`). They get denser: starts 0.75 → 0.4 s apart. The narrator cuts through on v02. */
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+8%" },
  voices: {
    nar: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+8%" },
    goran: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%" },
    srecko: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%" },
    nicholas: { provider: "edge", id: "sr-RS-NicholasNeural", rate: "+14%" },
    gabrijela: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%" },
    goranLow: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+20%", pitch: "-9Hz" },
    sreckoHi: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+7Hz" },
    sophie: { provider: "edge", id: "sr-RS-SophieNeural", rate: "+20%" },
  },

  /* ---------- 2. the script (readable copy in NARACIJA.md) ---------- */
  vo: [
    { id: "q1", who: "goran", at: 0.05, pan: -0.25, say: "Koliko je fade?", noCap: true },
    { id: "q2", who: "srecko", at: 0.8, pan: 0.45, vol: 0.92, say: "Koliko je brada?", noCap: true },
    { id: "q3", who: "nicholas", at: 1.45, pan: -0.6, vol: 0.9, say: "A skin fade?", noCap: true },
    { id: "q4", who: "gabrijela", at: 1.95, pan: 0.6, vol: 0.88, say: "Koliko košta šišanje?", noCap: true },
    { id: "q5", who: "goranLow", at: 2.4, pan: -0.35, vol: 0.9, say: "Fade i brada, koliko?", noCap: true },
    { id: "q6", who: "sreckoHi", at: 2.8, pan: 0.3, vol: 0.92, say: "Brate, koliko je fade?", noCap: true },
    { id: "q7", who: "sophie", at: 3.15, pan: -0.5, vol: 0.85, say: "Koliko je fade?", noCap: true },
    { id: "v02", who: "nar", gap: -0.05, say: "Deseti put danas." },  // cuts through the pile-up: hard release
    { id: "v03", who: "nar", gap: 1.0, say: "U Chairu je cijena već tu, uz svaku uslugu.", noCap: true },
    { id: "v04", who: "nar", gap: 1.0, say: "Klijent vidi, zakaže, dođe.", noCap: true },
    { id: "v05", who: "nar", gap: 1.5, say: "Ti samo šišaš." },
    { id: "v06", who: "nar", gap: 1.0, say: "Hoćeš li je za svoj salon?", noCap: true },
    { id: "v07", who: "nar", gap: 0.2, say: "Pošalji nam frizer u di-em… | i dobij je besplatno!", noCap: true },
  ],
  maxLength: 36,
  endHold: 1.4,
  endSeconds: 3.45,

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 108, volume: 0.46 }, // v2: more drive — 16th shaker, 8th-note bass, kick + light claps from frame 0; lift at "Može." (cues.lift1), again at rowIn, biggest under the CTA, resolves on the brand close

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    // 1. hook: shop full light, question bubbles already piling up from frame 0
    c.hookIn = 0; c.musicIn = 0;
    c.hookWords = [0, L.w("v01", "je") - 0.04, L.w("v01", "fade") - 0.04, L.w("v01", "Koliko brada") - 0.04, L.w("v01", "brada") - 0.04];
    c.hookOut = L.s("v02") - 0.1;
    // 2. the phone: push in (beat-snapped), the barber's Raspored gives way to what the client sees
    c.pushD = 1.1;
    c.phoneIn = snap(L.s("v03") - 0.75, L.e("v02") - 0.15);
    c.bubblesEnd = c.phoneIn + 0.1;          // the bubbles lift away with the push
    c.bubbles = [0, 0, 0.32, 0.62, 0.9, 1.2, 1.55, 1.9, 2.2, 2.5, 2.75, 3.0].map((t) => Math.min(t, c.phoneIn - 0.3)).filter((t, i, a) => i < 2 || t > a[i - 1] + 0.05);
    c.lift1 = c.phoneIn;                     // the groove lifts as the app takes the frame
    c.home = c.phoneIn + c.pushD - 0.25;     // client home slides in over Raspored as the push lands
    c.homeStripe = Math.max(L.w("v03", "cijena") - 0.1, c.home + 0.75); // header first, then the band over "Šišanje od 12 KM · brada od 8 KM"
    c.tapZakazi = Math.max(L.w("v03", "uz svaku") + 0.15, c.homeStripe + 1.05); // tap "Zakaži termin"
    c.service = c.tapZakazi + 0.2;           // "Kenan mi radi…" slides in
    c.svcStripe = Math.max(c.service + 0.65, L.w("v04", "vidi") - 0.15); // band over Fade + brada · 20 KM
    c.tapNastavi = Math.max(L.w("v04", "zakaže") - 0.05, c.svcStripe + 0.95);
    c.done = c.tapNastavi + 0.2;             // "Zakazano"
    c.doneStripe = c.done + 0.5;
    c.notif = Math.max(L.w("v04", "dođe") - 0.1, c.doneStripe + 0.75); // barber's lock screen; "Novi termin" drops in
    c.lock = c.notif - 0.45;                 // the lock screen slides over "Zakazano"
    c.notifStripe = c.notif + 0.65;
    c.rowIn = c.notif;                       // music: the second lift
    // 3. back in the shop, calm
    c.pullBack = Math.max(c.notifStripe + 0.85, L.s("v05") - 0.6);
    c.pullD = 1.3;
    c.sleep = c.pullBack + 0.2;              // the phone screen falls asleep
    c.capV05 = L.s("v05") - 0.05;
    // 4. CTA straight after the payoff
    c.cta = snap(L.e("v05") + 0.55, L.e("v05") + 0.3);
    c.free = Math.max(c.cta + 0.3, L.s("v06") + 0.05);
    c.pill = L.s("v07") - 0.25;
    c.keysAt = L.w("v07", "frizer") - 0.05;
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.keysAt + i * 0.085);
    c.post = Math.max(L.w("v07", "i dobij") - 0.1, c.keys[5] + 0.3);
    c.final = c.post + 0.45;
    c.chip = Math.max(L.w("v07", "besplatno") - 0.05, c.final + 0.45);
    c.pings = [];
    c.brand = snap(Math.max(L.e("v07") + L.endHold, c.final + 2.8, c.chip + 0.45 + 2.0), L.e("v07"));
    c.endLogo = c.brand + 0.15; c.logoDraw = c.brand + 0.4; c.endWord = c.brand + 0.75; c.endLines = c.brand + 1.0; c.endLine2 = c.brand + 1.2; c.endUrl = c.brand + 1.35;
    return c;
  },

  /* ---------- 5. sound effects ---------- */
  sfx: [
    ["tapZakazi", "click-soft.mp3", 0, 0.7, 0.073],
    ["tapNastavi", "click-soft.mp3", 0, 0.7, 0.073],
    ["notif", "notification.mp3", 0, 0.5, 0],     // the barber's push lands: one sound
    ["cta", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["post", "pop.mp3", 0, 0.35, 0.12],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  ambience: [["shop-ambience.mp3", "hookIn", "phoneIn", 0.6], ["clipper.mp3", "hookIn", "phoneIn", 1.5],
    ["shop-ambience.mp3", "pullBack", "cta", 0.45], ["clipper.mp3", "pullBack", "cta", 0.9]],
  sfxLists: [["bubbles", "pop.mp3", 0.16, 0.12], ["keys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { lines: ["Koliko je fade?", "Koliko brada?"] },
  bubbles: ["Koliko je fade?", "Koliko brada?", "Koliko košta?", "Fade + brada?", "A skin fade?", "Koliko je šišanje?", "Cijena?", "Koliko košta brada?", "Fade koliko?", "Koliko za klasično?", "Koliko je fade?", "Koliko košta?"],
  app: { clock: "16:10" },
  push: { title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 17:00" },
  endCard: { word: "Chairo", lines: ["Cijena uz svaku uslugu.", "Ti samo šišaš."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "13:00", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
