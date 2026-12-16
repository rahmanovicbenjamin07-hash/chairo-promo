/* config.js: the source of truth for "Senad, jesi budan?" (jesi-budan, v1, 2026-12-14).
   STYLE = kod-njenih (the drawn 2.5D multiplane world, people2d figures, centred speech bubbles, no moving mouths, the real funk track
   with dead stops); engine from frizer-me-ostavio-b (world2d → lib/budan2d.js, the held-phone rig with forearms, the real client app,
   the glass CTA) + tri-levata-b's tools (edge voices, music.edit.stops). Every time is a named cue computed from the voice.
   Story days: night to Mon 14.12. (02:47) · Tue 15.12. 07:00 the shop (Senad's interview at 08:00) · two weeks later, night to Tue 29.12. */
window.Z = {
  /* ---------- 1. voice ----------  v7 (owner: "all voices on ElevenLabs"): EVERY role on ElevenLabs eleven_v4, ONE take per line
     (credits are scarce: no candidates; 2 retries, a4 + a8, for words three free transcribers misheard). tools/eleven-v7.mjs →
     assets/vo-takes/raw (prompts.json = the exact texts + audio tags), free local Whisper (tools/transcribe.mjs --free),
     tools/v7-pick.mjs → assets/vo-takes/<id>.mp3 + words.json (Whisper words mapped onto the script, phrase starts from the signal).
     Kenan = Ivan (jJ1MUnCKtrOI23TlUUHc), Amra = Sara (4vkn1E85GfXGoH86xgU7), Senad = Dominik (5yVJCbHWDunWzfyT4PLW, "young, casual").
     voice.tempo 1.1 (atempo, pitch kept; tri-levata-b) — the owner wants it fast; inner pauses squeezed; the owner's voiceEq on every line.
     `say` = the script words (bubbles / word match); the text sent (with tags, "Fejd", "Čeiru") is in raw/prompts.json.
     v1–v6 voices (edge stand-ins) are in git history / REVIEW.md. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.1 },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script (NARACIJA.md) ----------  gap = silence BEFORE the line (s). say = the TTS text (no . ? ! inside). */
  vo: [
    { id: "a1", who: "amraS", gap: 0.05, say: "Šta ko je Senad", speak: "Šta? Ko je Senad?" },   // frame 0: the banner, shocked, one run
    { id: "a2", who: "amraR", gap: 0.35, say: "Sutra u sedam al nemoj nikom reć" },
    { id: "a3", who: "amraR", gap: 0.3, say: "Niko me ne dira ko ti" },
    { id: "a4", who: "amraT", gap: 0.3, say: "Fali mi tvoja ruka" },
    { id: "a5", who: "amraS", gap: 0.3, say: "Ko je Senad" },
    { id: "k1", who: "kenanS", gap: 0.15, say: "Fade kratko sa strane", speak: "Fejd kratko sa strane" },
    { id: "aw", who: "amraS", gap: 0.12, say: "Šta" },
    { id: "k0", who: "kenan", gap: 0.85, say: "Brate šta mi radiš" },
    { id: "s1", who: "senad", gap: 0.12, say: "Brate razgovor za posao u osam" },
    { id: "k2", who: "kenan", gap: 0.12, say: "Vala od danas se zakazuješ u Chairu", speak: "Vala od danas se zakazuješ u Čeiru" },
    { id: "a8", who: "amraF", gap: 3.65, say: "Evo ga opet Senad u sedam", speak: "Evo ga opet. Senad, u sedam." },   // flat, sleepy, at the banner
    { id: "k3", who: "kenan", gap: 0.25, say: "Daj to vamo" },
    { id: "a7", who: "amraT", gap: 1.55, say: "I dalje ti ne vjerujem" },          // ★ arms crossed, she tilts and moves away from him (v5)
    { id: "k5", who: "kenan", gap: 0.42, say: "Ma i ti priviđaš" },              // v5: said into his shrug
    { id: "cta", who: "kenan", gap: 0.56, say: "Jel imaš ti Senada koji te poželio" },          // v6 (owner note): the CTA in two chunks,
    { id: "cta2", who: "kenan", gap: 0.12, say: "Pošalji ovo frizeru kojem treba aplikacija" },   // one run had no room between question and ask
  ],

  maxLength: 42, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: kod-njenih's REAL recorded funk track, a fixed level; dead stops on "Ko je Senad?" (back on Kenan's mumble)
     and right before the ★ line (back under the CTA). ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. 02:47, frame 0 already lit: the banner on Kenan's phone in Amra's hand; she reacts at once (a1) */
    c.chat = L.e("a1") + 0.05;                          // she opens the chat at the top of today's thread
    c.m2 = L.s("a2") - 0.05; c.m3 = L.s("a3") - 0.05; c.m4 = L.s("a4") - 0.05;   // she reads DOWN: oldest → newest
    c.m5 = L.e("a4") + 0.05;                            // … down to "Jesi budan?"
    c.p1 = L.w("a2", "nemoj") - 0.1;                    // punch 1
    c.kd = L.s("a3") + 0.05;                            // cutaway: Kenan drooling
    c.p2 = L.w("a3", "ti") - 0.3;                       // punch 2: eye twitch
    c.ks = L.s("a4") + 0.05;                            // cutaway: Kenan snores, smiles in his sleep
    c.p3 = L.w("a4", "ruka") - 0.14;                    // punch 3: the hardest
    c.lamp = L.s("a5") - 0.14;                          // LAMP ON: a hard light flip, the phone goes into his face
    c.mstop = L.s("a5") - 0.06;
    c.mres = L.s("k1") - 0.04;
    c.what = L.s("aw") - 0.06;                          // punch on her face: ŠTA?!
    /* 2. whip to the shop, Tue 07:00: Kenan first */
    c.shop = L.e("aw") + 0.18;
    c.gl = L.w("s1", "posao") - 0.1;                    // Senad glances at her, swallows
    c.stare = L.w("s1", "osam") - 0.1;                  // punch on Amra (v3 staging): the stare, a bit angrier (v5)
    c.k2 = L.s("k2") - 0.05;
    c.phIn = L.w("k2", "zakazuješ") - 0.05;             // Senad's phone up: the real client app
    c.tapB = c.phIn + 0.5;
    c.svc = c.tapB + 0.22;
    c.tapS = c.svc + 0.38;
    c.roll = c.tapS + 0.24;
    c.stripeT = c.roll + 0.1;
    c.tapZ = c.stripeT + 0.42;
    c.done = c.tapZ + 0.05;
    c.phOut = c.done + 0.95;
    /* 3. two weeks later: whip, the calendar flips 15 → 29, nights and days in the window, back on 02:47; ONE quiet buzz */
    c.lapse = c.phOut + 0.05;
    c.lapseEnd = c.lapse + 1.0;                        // v8 (owner): a tight 1.0 s lapse on the bed (was a wide 1.35 s); a8 gap 4.0 → 3.65 keeps lapseEnd → a8 as v7
    c.buzz = c.lapseEnd + 0.25;
    c.read = c.buzz + 0.35;                             // "Evo ga opet": she takes his phone up: the banner
    /* v8 (owner): no 2.5 s hold on the lock screen: three shots on a8, each ≥ ~1 s: her annoyed half-open eye (lit by the phone, from c.read)
       → the Novi termin banner (true-size iPhone, the camera pushes in) → Kenan snoring with drool (the hook callback), he wakes into k3 */
    c.ban = c.read + 1.0;                               // the banner shot covers "(opet) Senad, u …" (the eye shot gets 1.0 s)
    c.kz = L.w("a8", "u") - 0.1;
    c.sit = L.s("k3") - 0.1;
    c.grab = c.sit + 0.22;                              // v8: "Daj to vamo": he snatches the phone out of her hand (0.2 s, smear + speed lines)
    c.got = c.grab + 0.2;                            // "Daj to vamo": Kenan wakes and SITS UP, takes the phone
    c.stIn = Math.min(L.e("k3") + 0.1, c.sit + 1.11);   // his hands: Stalni termin (v7: 1.11 s after the sit-up as in v6, on "vamo": the v4 take is longer, the picture held 0.63 s)
    c.t1 = c.stIn + 0.3; c.t2 = c.t1 + 0.3; c.t3 = c.t2 + 0.3; c.t4 = c.t3 + 0.36; c.t5 = c.t4 + 0.3;
    c.sent = c.t5 + 0.05;
    c.mstop2 = L.s("a7") - 0.12;                        // DEAD STOP right before the ★ line
    c.stOut = L.s("a7") - 0.08;
    c.cross = L.s("a7") - 0.02;                         // she crosses her arms …
    c.turn = L.w("a7", "ne") - 0.1;                     // … then tilts away and moves left, away from him (0.4 s; v5: no turn-away)
    c.face = L.e("a7") + 0.12;                          // Kenan's shrug
    c.shrug = c.face;                                   // … "Ma i ti priviđaš" is said into it (k5)
    c.tw = L.s("k5") + 0.1;                             // v8: in the two-shot she slowly turns her head back to him (arms still crossed) …
    c.twitch = L.w("k5", "priviđaš");                   // … an eye twitch, then the snap
    c.snap = L.e("k5") + 0.06;                          // v5: the cheetah snap: she whips to him, arms up (0.18 s)
    c.cta = mx(L.s("cta") - 0.04, c.snap + 0.4);
    /* v6: the CTA is longer, so the action behind the glass is the v5 choreography with a little more air before the throw and a slower run-back to fill it (v5: 4.11 s from c.cta to the end) */
    const k = c.chaseK = (L.e("cta2") + 0.6 - c.cta) / 4.11;
    c.hit1 = c.cta + 0.12; c.hit2 = c.hit1 + 0.32; c.hit3 = c.hit2 + 0.32;   // behind the glass: three cartoon slaps (v5 rhythm)
    c.run = c.hit3 + 0.3;                               // he scrambles out of bed, off right
    c.throw = c.run + 0.4 * k;                          // she throws her pillow after him
    c.chase = c.throw + 0.4;                            // she climbs out after him (v6: 0.15 s sooner, no held picture after the throw)
    c.back = c.chase + 0.5;                             // he runs back across (the gap is not slowed: no empty room), right → left, she follows with the pillow
    c.hits = [c.hit1, c.hit2, c.hit3];
    c.mres2 = c.face;                                  // the funk returns on his face (no dead air before the CTA)
    c.endCard = c.cta;
    c.filmEnd = L.e("cta2") + 0.6;
    c.brand = c.filmEnd;
    c.whooshes = [c.shop, c.lapse];
    c.taps = [c.tapB, c.tapS, c.tapZ, c.t1, c.t2, c.t3, c.t4, c.t5];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET, below the voice */
  sfx: [
    ["chat", "click-soft.mp3", 0, 0.06, 0],
    ["kd", "assets/sfx/dl/spill.mp3", 0.2, 0.05, 0, 0.5],
    ["ks", "assets/sfx/dl/boing-short.wav", 0, 0.0, 0],
    ["lamp", "assets/sfx/dl/switch.mp3", 0, 0.3, 0],
    ["shop", "clipper-on.wav", 0.25, 0.06, 0, 1.6],
    ["gl", "pop.mp3", 0, 0.04, 0],
    ["done", "ting.wav", 0.02, 0.1, 0],
    ["lapse", "flip-a.mp3", 0.15, 0.08, 0], ["lapse", "flip-a.mp3", 0.45, 0.08, 0], ["lapse", "flip-a.mp3", 0.75, 0.08, 0],
    ["buzz", "buzz-0.25.wav", 0, 0.16, 0],
    ["sit", "flap-short.wav", 0, 0.1, 0, 0.35],
    ["grab", "whoosh-short.mp3", 0, 0.07, 0],
    ["sent", "ting.wav", 0.02, 0.09, 0],
    ["face", "pop.mp3", 0, 0.05, 0],
    ["snap", "whoosh-short.mp3", 0, 0.09, 0],
    ["throw", "flap-light.wav", 0.1, 0.05, 0, 0.4],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.06, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0], ["hits", "flap-short.wav", 0.06, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KENAN" },
  lock: { date: "ponedjeljak, 14. decembar", time: "2:47", date2: "utorak, 29. decembar", count: 0, messages: [] },
  /* the messenger (generic, dark; no WhatsApp/Viber/iMessage look): Senad's history, oldest first; the last = tonight */
  chat: { name: "Senad", sub: "posljednji put na mreži prije 1 min", ago: "sada",
    hist: [["Sub, 12. dec", ["Brate imaš li ovu sedmicu išta"]], ["Danas", ["Sutra u sedam. Al' nemoj nikom reć.", "Niko me ne dira ko ti.", "Fali mi tvoja ruka.", "Jesi budan?"]]] },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Senad: Fade, uto 29.12. u 07:00" },
  /* Kenan's Stalni termin (stalni/ copy, bsaas-app i18n agenda.flow / bookings.series) */
  stalni: { who: "Kome zakazuješ?", once: "Jednom", series: "Stalni termin", recent: "Nedavni klijenti",
    rows: [["Senad", "Fade · uto 29.12. u 07:00", "#8E6FB8"], ["Haris", "Fade · danas 09:00", "#E8C46A"], ["Emir", "Samo brada · prošli put 6. dec", "#E39A6E"]], next: "Nastavi",
    step: "Stalni · Senad · 3/3", t1: "Senad, fade,", t2: "utorkom u 07:00",
    repeats: "Ponavlja se", chips: ["Svake sedmice", "2", "3", "4 sedm."],
    line: "Od uto 29. dec · 07:00 – 07:30 · svake 2 sedmice", send: "Pošalji Senadu",
    sentK: "Poslano Senadu", sent1: "Svake 2 sedmice", sent2: "utorkom u 07:00." },
  endCta: { lines: ["Jel imaš ti Senada koji te poželio?", "Pošalji ovo frizeru kojem treba aplikacija."], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  /* the real Chairo client app (lib/screens.js): Kenan → Fade 15 KM → Utorak 29. decembar → 07:00 (only free times) */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "07:04",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Uto 29.12. u 07:00", look: "k2d" }],
    services: [
      { name: "Muško šišanje", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Brada", sub: "20 min", price: "8 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Utorak", sub: "29. decembar", long: "Utorak, 29. decembar", phrase: ["u ", "utorak"] },
      { label: "Srijeda", sub: "30. decembar", long: "Srijeda, 30. decembar", phrase: ["u ", "srijedu"] },
      { label: "Četvrtak", sub: "31. decembar", long: "Četvrtak, 31. decembar", phrase: ["u ", "četvrtak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["07:00"], timesPick: ["07:00", "09:30", "11:00", "13:30"], timePick: 0, endTime: "07:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Utorak, 29. decembar"], ["Vrijeme", "07:00 – 07:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
