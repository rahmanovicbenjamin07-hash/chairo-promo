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
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", pitch: "+3Hz" },
  voices: {
    nar: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", pitch: "+3Hz" },   // v4: livelier stand-in (was +8 %, flat)
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "-8%", pitch: "-14Hz" },  // v4: Kenan, tired and flat (owner records later, sighing)
    goran: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%" },
    srecko: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%" },
    nicholas: { provider: "edge", id: "sr-RS-NicholasNeural", rate: "+14%" },
    gabrijela: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%" },
    sreckoLow: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+20%", pitch: "-8Hz" },
    sreckoHi: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+7Hz" },
    sophie: { provider: "edge", id: "sr-RS-SophieNeural", rate: "+20%" },
    nicholasHi: { provider: "edge", id: "sr-RS-NicholasNeural", rate: "+24%", pitch: "+6Hz" },
    goranHi: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+26%", pitch: "+5Hz" },
    gabrijelaHi: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+26%", pitch: "+8Hz" },
  },

  /* ---------- 2. the script (readable copy in NARACIJA.md) ---------- */
  vo: [
    // v4: q1 and q2 alone, then the pile-up (≤ 4 at once); KENAN answers flat in the middle ("Petnaest." — Fade 15 KM on his
    // board), and straight away someone asks again; then the last two pile on and the narrator cuts through.
    // duck: −5 dB music duck under the client voices; cutAt: hard 60 ms fade at the release
    { id: "q1", who: "goran", at: 0.0, pan: -0.25, duck: -5, cutAt: "release", say: "Koliko je fade?", noCap: true },
    { id: "q2", who: "srecko", at: 1.02, pan: 0.45, vol: 0.92, duck: -5, cutAt: "release", say: "Koliko je brada?", noCap: true },
    { id: "q3", who: "nicholas", at: 1.62, pan: -0.6, vol: 0.9, duck: -5, cutAt: "release", say: "A skin fade?", noCap: true },
    { id: "q4", who: "gabrijela", at: 2.1, pan: 0.6, vol: 0.88, duck: -5, cutAt: "release", say: "Koliko košta šišanje?", noCap: true },
    { id: "q5", who: "sreckoLow", at: 2.55, pan: -0.35, vol: 0.9, duck: -5, cutAt: "release", say: "Fade i brada, koliko?", noCap: true },
    { id: "q6", who: "sreckoHi", at: 2.95, pan: 0.3, vol: 0.9, duck: -5, cutAt: "release", say: "Brate, koliko je fade?", noCap: true },
    { id: "q7", who: "nicholasHi", at: 3.3, pan: 0.65, vol: 0.82, duck: -5, cutAt: "release", say: "Koliko za klasično?", noCap: true },
    { id: "kenan", who: "kenan", at: 4.35, pan: -0.15, vol: 1.15, duck: -9, say: "Petnaest.", noCap: true },   // v4: Kenan's tired answer
    { id: "q8", who: "sophie", gap: -0.2, pan: 0.5, vol: 0.92, duck: -5, cutAt: "release", say: "Koliko je fade?", noCap: true },  // …and again
    { id: "q9", who: "goranHi", gap: -0.72, pan: -0.7, vol: 0.85, duck: -5, cutAt: "release", say: "Cijena za bradu?", noCap: true },
    { id: "q10", who: "gabrijelaHi", gap: -0.78, pan: 0.2, vol: 0.9, duck: -5, cutAt: "release", say: "Koliko je fade?!", noCap: true },
    { id: "v02", who: "nar", gap: -0.82, vol: 1.25, say: "Deseti put danas." },  // cuts through the pile-up: hard release (louder than the chaos)
    { id: "v03", who: "nar", gap: 0.12, say: "U Chairu je cijena već tu.", noCap: true },
    { id: "v03b", who: "nar", gap: 1.3, say: "Uz svaku uslugu.", noCap: true },   // v3: own line, lands on the client's price row (punch-in)
    { id: "v04", who: "nar", gap: 1.1, say: "Klijent vidi, zakaže, dođe.", noCap: true },
    { id: "v05", who: "nar", gap: 1.72, duck: -4, say: "Ti samo šišaš." },   // v4: tighter (was 2.3); tuned so "šišaš" sits on a beat
    { id: "v06", who: "nar", gap: 0.46, say: "Hoćeš li je za svoj salon?", noCap: true },   // v4: tighter (was 1.2)
    { id: "v07", who: "nar", gap: 0.15, say: "Pošalji nam frizer u di-em… | i dobij je besplatno!", noCap: true },
  ],
  maxLength: 36,
  endHold: 1.6,
  endSeconds: 3.4,

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 108, volume: 0.46, bigAtRowIn: true }, // v2: more drive — 16th shaker, 8th-note bass, kick + light claps from frame 0; lift at "Može." (cues.lift1), again at rowIn, biggest under the CTA, resolves on the brand close

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    const Q = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10"];
    // 1. HOOK: client voices pile up; each spoken question pops its bubble; DMs stack on Kenan's lock screen and buzz
    c.hookIn = 0; c.musicIn = 0;
    c.qs = Q.map((id, i) => (i ? L.s(id) + 0.05 : 0));     // v3: the hero bubble is already on screen at frame 0
    // v4: one DM already on the lock screen at frame 0; the last three land with the voices that ask again after Kenan's answer
    c.dms = [0, 1.15, 1.8, 2.3, 2.75, 3.15, 3.6, L.s("q8") + 0.1, L.s("q9") + 0.1, L.s("q10") + 0.1];
    c.kenan = L.s("kenan"); c.kenanEnd = L.e("kenan");   // v4: Kenan answers (mouth moves, his bubble, head still for a moment)
    c.dmsBuzz = c.dms.filter((_, i) => i % 2 === 0 && i);  // a haptic on every second DM only (no machine-gun)
    c.release = snap(L.s("v02") - 0.04, 0);   // the narrator cuts through on the beat: shake stops, client voices cut, clipper stops
    c.capV02 = L.s("v02");
    // 2. push into Kenan's phone: the DM lock screen unlocks into Raspored; four bubbles fly into their prices (the rest dissolve)
    c.pushD = 1.0;
    c.phoneIn = snap(L.e("v02") - 0.45, L.e("v02") - 0.6);
    c.unlock = c.phoneIn + 0.35;
    c.lift1 = c.phoneIn;
    const a0 = Math.max(L.w("v03", "cijena") - 0.05, c.phoneIn + c.pushD + 0.05);
    c.answers = [0, 1, 2, 3].map((i) => a0 + i * B / 2);       // 8th notes at 108 BPM, one pop each
    // 3. whip to a CLIENT's phone: home punches in on "Usluge i cijene" on "uz svaku uslugu", service step, "Zakazano"
    c.whipD = 0.42;
    c.whipIn = Math.max(L.s("v03b") - c.whipD - 0.45, c.answers[3] + 0.8);
    c.punch = c.whipIn + c.whipD - 0.02;
    c.punchD = 0.5;
    c.homeStripe = Math.max(c.punch + c.punchD - 0.05, L.w("v03b", "svaku") - 0.1);
    c.punchOut = c.homeStripe + 1.3;
    c.tapZakazi = c.punchOut + 0.45;
    c.service = c.tapZakazi + 0.2;
    c.svcStripe = Math.max(c.service + 0.45, L.w("v04", "vidi") - 0.15);
    c.tapNastavi = Math.max(L.w("v04", "zakaže") - 0.05, c.svcStripe + 0.75);
    c.done = c.tapNastavi + 0.2;
    c.doneStripe = Math.max(c.done + 0.4, L.w("v04", "dođe") - 0.1);
    // 4. whip back to Kenan's phone: "Novi termin" lands on his lock screen, the camera pushes onto it
    c.whipBack = c.doneStripe + 0.45;   // v4: tighter (was +0.55)
    c.notif = c.whipBack + c.whipD - 0.05;
    c.notifStripe = c.notif + 0.4;
    // 5. pull back to the shop on a downbeat: the phone goes down out of frame, calm, music lifts big
    c.pullBack = snap(c.notifStripe + 0.45, c.notifStripe + 0.35);   // v4: tighter (was +0.75)
    c.pullD = 0.7;
    c.capV05 = Math.max(c.pullBack + 0.3, L.s("v05") - 0.05);   // v4: the line starts on the pull-back
    c.snip = L.w("v05", "šišaš");             // a clean clipper pass on the word
    c.rowIn = c.pullBack;                     // music: the big lift lands with the pull-back (beat)
    // 6. CTA (DMs) straight after the payoff, crossfaded
    c.cta = snap(L.e("v05") + 0.3, L.e("v05") + 0.2);   // v4: the payoff lands, then straight into the CTA (was +0.9: dead gap)
    c.free = c.cta + 0.3;   // the kicker flips in once the dark ground is down (no shop showing through)
    c.panel = Math.max(c.free + 0.9, L.s("v07") - 0.35);
    c.keysAt = L.w("v07", "frizer") - 0.05;
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.keysAt + i * 0.085);
    c.post = Math.max(L.w("v07", "di-em") + 0.05, c.keys[5] + 0.3);   // send: FRIZER lands in the thread
    c.final = c.post + 0.65;
    c.chip = Math.max(L.w("v07", "besplatno") - 0.05, c.final + 0.45);
    c.brand = snap(Math.max(L.e("v07") + 2.6, c.chip + 2.6), L.e("v07") + 2.4);   // v4: the FRIZER pills get ~2 s of their own
    c.endLogo = c.brand; c.logoDraw = c.brand - 0.2; c.endWord = c.brand + 0.4; c.endLines = c.brand + 0.8; c.endLine2 = c.brand + 0.95; c.endUrl = c.brand + 1.1;
    return c;
  },

  /* ---------- 5. sound effects ---------- */
  sfx: [
    ["whipIn", "whoosh-short.mp3", 0.05, 0.22, 0.162],
    ["tapZakazi", "click-soft.mp3", 0, 0.7, 0.073],
    ["tapNastavi", "click-soft.mp3", 0, 0.7, 0.073],
    ["whipBack", "whoosh-short.mp3", 0.05, 0.22, 0.162],
    ["notif", "notification.mp3", 0, 0.5, 0],     // the barber's push lands: one sound
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["post", "pop.mp3", 0, 0.4, 0.12],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  ambience: [["shop-ambience.mp3", "hookIn", "whipIn", 0.6], ["clipper.mp3", "hookIn", "release", 1.3],
    ["shop-ambience.mp3", "whipBack", "cta", 0.45], ["clipper.mp3", "pullBack", "cta", 1.0]],
  // [cue list, file, vol, peak, rate jitter ±] — v3: no pops on the client voices (the bubble lands on the voice), haptic on
  // every second DM only, four answer pops with ±6 % pitch jitter so they are not one sample machine-gunned
  sfxLists: [["dmsBuzz", "haptic.wav", 0.16, 0], ["answers", "pop.mp3", 0.3, 0.12, 0.06], ["keys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  // one bubble per client line (q1…q10, same order); ans = the Raspored row whose price answers it (Adnan Fade 15 KM,
  // Mirza Fade + brada 20 KM, Senad Klasično 12 KM, Dino Fade + brada 20 KM — all from dizajn.html)
  // v3: only four land (one per row, ans set), the other six dissolve during the push
  bubbles: [["Koliko je fade?", "Adnan"], ["Koliko je brada?", "Mirza"], ["A skin fade?"], ["Koliko košta šišanje?", "Senad"],
    ["Fade i brada, koliko?", "Dino"], ["Brate, koliko je fade?"], ["Koliko za klasično?"], ["Koliko je fade?"],
    ["Cijena za bradu?"], ["Koliko je fade?!"]],
  // customer DMs stacking on Kenan's lock screen during the hook (customer speech, not app copy)
  dms: [["Adnan", "Koliko je fade?"], ["Edin", "Brate, koliko brada?"], ["Tarik", "Cijena za skin fade?"], ["Haris", "Koliko šišanje?"],
    ["Faruk", "Fade + brada koliko?"], ["Emir", "Imaš li danas? Koliko fade?"], ["Senad", "Koliko je klasično?"], ["Dino", "Koliko je fade i brada?"],
    ["Mirza", "Koliko je fade??"], ["Edin", "???"]],
  kenanSays: "Petnaest.",   // v4: Kenan's own answer bubble (his board: Fade 15 KM)
  app: { clock: "12:10" },   // v3: Raspored "SAD" sits at 12:00, client home "Prvi slobodan: danas u 15:30",
  push: { title: "Novi termin", body: "Dino: Fade + brada, pet 9.10. u 17:30" },
  endCard: { word: "Chairo", lines: ["Cijena uz svaku uslugu.", "Ti samo šišaš."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "13:00", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
