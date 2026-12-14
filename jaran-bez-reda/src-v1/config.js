/* config.js — THE source of truth for "Jaran si, al' termin nisi" (round 1, 2026-12-14). Built on ja-sam-prvi's code (drawn 2D
   world, lib/people2d.js figures, the red-tape headline, bubbles, whips, punch-ins); the story is NARACIJA.md, word for word.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).
     npm run build → speaks the lines (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav (synth music + sfx)

   Story: Monday 14.12., 16:58, Kenan's shop on the Miljacka. The jaran bursts in ("ubaci me, jarani smo") while Mirza (17:00),
   Senad (17:30) and Adnan (18:00) wait on the bench → Kenan's fantasy: a fight game (HUD, combo, out through the window, over
   the Miljacka and the bridge to a twinkle star, K.O., 10/10/10) → HARD snap back → "Brate, zakaži se ko čovjek." → the
   jaran's guilt trip in the group chat → Kenan cuts in order → that evening the jaran books in Chairo (the push) → Wednesday
   10:00 the jaran in the chair → glass quick CTA. */
window.Z = {
  /* ---------- 1. the voices ---------- edge-tts stand-ins ONLY (memory 2026-12-13: no ElevenLabs until the owner asks).
     Kenan = bs-BA-GoranNeural; the jaran = hr-HR-SreckoNeural, faster + higher (cocky); Mirza = hr-HR-SreckoNeural deeper +
     flat; the announcer = a deep en-US voice. One normal fast rate for the Bosnian voices; config.squeeze trims dead air. */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%" },
  voices: {
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%" },
    jaran: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%", pitch: "+18Hz" },
    mirza: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-4Hz" },
    ann: { provider: "edge", id: "en-US-ChristopherNeural", rate: "+0%", pitch: "-14Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script (NARACIJA.md, word for word) ----------  gap = silence BEFORE the line (negative = overlap).
     speak = a respelling for the TTS only. The fantasy action (~4 s, no line) sits in the gap before v06. */
  vo: [
    { id: "v01", who: "jaran", gap: 0.0, say: "Brate, ubaci me, jarani smo!" },
    { id: "v02", who: "kenan", gap: 0.05, say: "Trojica zakazanih sjede, a svi gledaju u mene ko da sam ih izdao." },
    { id: "v03", who: "mirza", gap: -0.15, say: "Ja sam u pet, brate.", speak: "Ja sam u petʼ, brate!" },
    { id: "v04", who: "jaran", gap: 0.05, say: "Ja sam ti prvi dao glavu kad si šišo u kupatilu!", speak: "Ja sam ti prvi dao glavu kad si šišo, u kupatilu!" },
    { id: "v05", who: "kenan", gap: 0.05, say: "A u glavi mi je bilo ovako." },
    { id: "fx1", who: "ann", gap: 0.1, say: "Round one… fight!", speak: "Round one... Fight!" },
    { id: "v06", who: "jaran", gap: 4.2, say: "Jarani smooo!", speak: "Jarani smoo!" },
    { id: "fx2", who: "ann", gap: 0.1, say: "K.O.!", speak: "K. O.!" },
    { id: "v07", who: "kenan", gap: 0.2, say: "Brate, zakaži se ko čovjek." },
    { id: "v08", who: "jaran", gap: 0.05, say: "Promijenio si se otkad imaš salon." },
    { id: "v09", who: "kenan", gap: 0.08, say: "Pet minuta kasnije, u grupi: neki ljudi zaborave odakle su." },
    { id: "v10", who: "kenan", gap: 0.08, say: "A ja šišam redom, ko se zakazao u Chairu.", speak: "A ja šišam redom, ko se zakazao u Čejru." },
    { id: "v11", who: "kenan", gap: 0.08, say: "Uveče, gle ko mi se zakazao." },
    { id: "v12", who: "kenan", gap: 0.1, say: "Jaran si, al' termin nisi.", speak: "Jaran si, al termin nisi." },
    { id: "v13", who: "jaran", gap: 0.1, say: "A popust za jarana?" },
    { id: "v14", who: "kenan", gap: 0.05, say: "Popust ti je što nisi izletio kroz prozor." },
  ],

  maxLength: 42,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  music: { synth: true, style: "jaran", bpm: 124, volume: 0.5, floorDb: -33 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max, mn = Math.min;
    /* v01: frame 0 = the jaran already in (door still swinging), arm round Kenan's neck, grin; headline UBACI ME, / JARANI SMO.;
       punch in on the jaran on "jarani" */
    c.hook = 0;
    c.punch1 = L.w("v01", "jarani") - 0.12;
    c.hookOff = L.e("v01") - 0.02;
    c.bub1a = 0; c.bub1b = L.e("v01") + 0.04;
    /* v02: whip to the bench (arms crossed, a watch check, the wall clock 16:58); "ko da sam ih izdao" → Kenan to camera */
    c.bench = L.s("v02") - 0.05;
    c.watch = L.w("v02", "gledaju") - 0.1;
    c.kenFace = L.w("v02", "mene") - 0.1;
    /* v03 (overlaps v02's tail): punch on Mirza, flat stare, bubble */
    c.mirza = L.s("v03") - 0.06;
    c.bub3a = L.s("v03") - 0.04; c.bub3b = L.e("v03") + 0.04;
    /* v04: the jaran, offended, points at his own head ("glavu"), bubble */
    c.jaran4 = L.s("v04") - 0.06;
    c.point = L.w("v04", "glavu") - 0.1;
    c.bub4a = L.s("v04") - 0.04; c.bub4b = L.e("v04") + 0.04;
    /* v05: Kenan's eyes narrow, a slow push on his face; the lights flicker on "ovako"; the picture snaps into the fantasy */
    c.ken5 = L.s("v05") - 0.06;
    c.narrow = L.w("v05", "glavi") - 0.05;
    c.flick = L.w("v05", "ovako") - 0.05;
    c.fight0 = L.e("v05") + 0.03;
    /* fx1 FANTASY: the HUD slams in (bars, ROUND 1, 99, combo); "ROUND 1" banner, "FIGHT!" on "fight" */
    c.round = L.s("fx1") - 0.02;
    c.fightW = L.w("fx1", "Fight") - 0.04;
    /* the combo (no line, ~4.2 s): each hit readable ≥ ~0.9 s */
    c.act0 = L.e("fx1") + 0.02;
    const ga = c.act0, gz = L.s("v06") - 0.12, st = (gz - ga) / 4.3;
    c.hSpray = ga + 0.1;
    c.hCape = ga + 0.1 + 1.0 * st;
    c.hClip = ga + 0.1 + 2.0 * st;
    c.hGrab = ga + 0.1 + 2.85 * st;
    c.hThrow = ga + 0.1 + 3.55 * st;
    c.hGlass = c.hThrow + 0.22;
    c.hits = [c.hSpray, c.hCape, c.hClip, c.hThrow];
    /* v06: outside over the Miljacka + the bridge: he sails away, smaller, a twinkle star ("ding"), bubble */
    c.sky = gz;
    c.bub6a = L.s("v06") - 0.04; c.bub6b = L.e("v06") + 0.04;
    c.star = L.e("v06") - 0.02;
    /* fx2: back in the shop (window gone): K.O. slams in, the bench holds up 10 / 10 / 10 */
    c.ko = L.s("fx2") - 0.06;
    c.cards = L.s("fx2") + 0.25;
    /* v07: HARD SNAP back (rewind, HUD gone in one hit, window intact): the jaran still there, arm on Kenan, chewing gum */
    c.snap = L.s("v07") - 0.14;
    c.calm = L.w("v07", "zakaži") - 0.1;
    /* v08: punch on the jaran, hand on heart, he walks out backwards, the door swings; bubble */
    c.jaran8 = L.s("v08") - 0.06;
    c.backOut = L.w("v08", "otkad") - 0.05;
    c.doorOut = L.e("v08") - 0.15;
    c.bub8a = L.s("v08") - 0.04; c.bub8b = L.e("v08") + 0.04;
    /* v09: Kenan's phone in his LEFT hand (the ne-dodje-b rig) over the shop: the group chat "Ekipa"; the jaran's message on "neki",
       the reactions 💀 😂 */
    c.chat = L.s("v09") - 0.08;
    c.msg = L.w("v09", "neki") - 0.12;
    c.react1 = L.w("v09", "zaborave") - 0.05;
    c.react2 = L.w("v09", "odakle") - 0.05;
    /* v10: the time-lapse in the chair: Mirza 17:00 → Senad 17:30 → Adnan 18:00 (a cape colour each), the clock runs, dusk */
    c.lapse = L.s("v10") - 0.08;
    c.swap1 = L.w("v10", "redom") - 0.04;
    c.swap2 = L.w("v10", "zakazao") - 0.04;
    c.lapseEnd = L.e("v10");
    /* v11: evening, lights low: his lock screen in his hand: the Chairo banner on "gle" */
    c.eve = L.s("v11") - 0.08;
    c.push = L.w("v11", "gle") - 0.06;
    /* v12: punch on Kenan's face, he pockets the phone, smirk */
    c.ken12 = L.s("v12") - 0.08;
    c.pocket = L.s("v12") + 0.05;
    c.smirk = L.w("v12", "termin") - 0.08;
    /* v13: whip to Wednesday 10:00 (the clock + a date tag): the jaran in the chair, caped, sulky; bubble */
    c.wed = L.s("v13") - 0.1;
    c.bub13a = L.s("v13") - 0.04; c.bub13b = L.e("v13") + 0.04;
    /* v14: Kenan deadpan, the clipper on; the jaran glances at the window; a 1 s flash of K.O. on the window glass */
    c.ken14 = L.s("v14") - 0.04;
    c.clipOn = L.s("v14") + 0.12;
    c.glance = L.w("v14", "izletio") - 0.1;
    c.koFlash = L.w("v14", "kroz") - 0.06;
    c.koFlashEnd = c.koFlash + 1.0;
    /* the glass quick CTA over the still-playing last scene (lib/cta.js quick), ≤ 3 s */
    c.cta = L.e("v14") + 0.08;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = c.cta + 2.8;
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.whooshes = [c.bench, c.kenFace, c.mirza, c.jaran4, c.ken5, c.sky, c.jaran8, c.chat, c.lapse, c.eve, c.ken12, c.wed];
    c.pops = [c.msg];
    c.ticks = [c.react1, c.react2];
    return c;
  },

  sfx: [
    ["hSpray", "assets/sfx/dl/spray-hit.wav", 0.0, 0.5, 0.1],          // one squirt (trimmed from Freesound 636526)
    ["hCape", "assets/sfx/dl/whip-hit.wav", 0.0, 0.45, 0.3],           // one cape whip (trimmed from Freesound 403655)
    ["hClip", "assets/sfx/es/clipper-cut.wav", 0.0, 0.3, 0.0, 0.55],    // the clipper stripe (a short buzz)
    ["hGrab", "assets/sfx/dl/punch-u2.wav", 0.0, 0.4, 0.055],
    ["hThrow", "assets/sfx/dl/punch-k2.wav", 0.0, 0.45, 0.055],
    ["hGlass", "assets/sfx/dl/glass-unfa.mp3", 0.0, 0.42, 0.34],
    ["star", "assets/sfx/dl/bell-ding.wav", 0.0, 0.5, 0.03],
    ["ko", "assets/sfx/dl/crowd.wav", 0.0, 0.3, 0.05, "snap"],          // the crowd: cut dead at the snap
    ["snap", "whoosh-rev.wav", 0.0, 0.22, 0.5],
    ["doorOut", "assets/sfx/x/door-bell.mp3", 0.0, 0.14, 0.05],
    ["lapse", "assets/sfx/es/clipper-cut.wav", 0.15, 0.09, 0.0, "lapseEnd"],
    ["push", "haptic.wav", 0.0, 0.3, 0.0],
    ["push", "ting.wav", 0.02, 0.14, 0.0],
    ["clipOn", "assets/sfx/es/clipper-cut.wav", 0.0, 0.09, 0.0, "cta"],
  ],
  ambience: [],
  sfxLists: [
    ["whooshes", "whoosh-short.mp3", 0.06, 0.0],
    ["pops", "pop.mp3", 0.12, 0.0],
    ["ticks", "tick.wav", 0.06, 0.0],
  ],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],
  /* the group chat on Kenan's phone (a generic messenger; no WhatsApp / Viber / iMessage look) */
  chat: {
    name: "Ekipa", sub: "Dino, Tarik, Jaran, ti", day: "Danas",
    before: [{ who: "Dino", text: "Ko je za basket večeras?", col: "#2F6FDC" }, { who: "Tarik", text: "Ja, poslije osam", col: "#C2453F" }],
    msg: { who: "Jaran 🐐", text: "neki ljudi zaborave odakle su 💔", col: "#1F7A6B" },
    reacts: ["💀", "😂"],
  },
  /* Kenan's push that evening (app truth: barber push "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm"); story day Mon 14.12. */
  push: { title: "Novi termin", body: "Jaran 🐐: Fade, sri 16.12. u 10:00", lockDate: "Ponedjeljak, 14. decembar", lockTime: "20:41" },
  /* the end: the glass quick FRIZER comment CTA (lib/cta.js quick: no logo, no counter, the whole block at once) */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.64, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" }, url: "chairo.app", chip: "i dobij aplikaciju besplatno", quickTop: { l1: 470, big: 576, l2: 842, chip: 980, url: 1110 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "17:03", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
