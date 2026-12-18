/* episodes/ep4.js: "Vrati reket" · PART 4 "Lajv", the SEASON 1 FINALE (the owner-approved script: episodes/ep4-SCRIPT.md, 2026-12-18).
   Ep3's vote: B won ("Šišaj 24 sata na lajvu"), 73 %; 143 comments = 143 KM bakšiš OFF the debt.
   Part 1 (node + browser): the lines, the music stops, the cues, the sfx. Part 2 (browser): the picture (Z.picture). Part 3: the DOM layer (Z.film).
   v1 voices: free edge-tts stand-ins only (assets/vo-takes/edge/e4*.mp3, voice.map); NO ElevenLabs until the owner says "generate". */
Object.assign(window.Z, {
  voice: Object.assign({}, window.Z.voice, {
    tempo: Object.assign({}, window.Z.voice.tempo, { inv: 1.04 }),
    map: Object.fromEntries(["e4n1", "e4n2", "e4t1", "e4t2", "e4i1", "e4i2", "e4n3", "e4t3", "e4n4", "e4m1", "e4b1", "e4b2", "e4t4", "e4b3", "e4t5", "e4n5", "e4cta"].map((id) => [id, `edge/${id}`])),
  }),
  vo: [
    { id: "e4n1", who: "tarikN", gap: 0.22, say: "Sedamdeset tri posto za lajv. I sto četrdeset tri marke bakšiša.", squeeze: { maxPause: 0.3, keep: 0.24 } },
    { id: "e4n2", who: "tarikN", gap: 0.12, say: "Pet dana po četiristo. Ostao je jedan dan.", squeeze: { maxPause: 0.3, keep: 0.24 } },
    { id: "e4t1", who: "tarik", gap: 0.95, say: "Dvadeset četiri sata. Ne spavam.", squeeze: { maxPause: 0.22, keep: 0.18 } },
    /* the 03:00 beat lives in this gap: cutting, sparks, the buzz chokes and dies, the smack */
    { id: "e4t2", who: "tarik", gap: 2.35, say: "Ne… ne, ne, ne.", speak: "Ne... ne, ne, ne.", squeeze: false },
    /* boots on the stairs: the investor comes down */
    { id: "e4i1", who: "inv", gap: 1.55, say: "Trebaju ti mašinice?" },
    { id: "e4i2", who: "inv", gap: 0.55, say: "Dvjesta maraka. Do ponoći.", squeeze: { maxPause: 0.2, keep: 0.16 } },
    { id: "e4n3", who: "tarikN", gap: 0.95, say: "U devet ujutro, lajv napadne ona prevara.", speak: "U devet ujutro lajv napadne ona prevara." },
    { id: "e4t3", who: "tarik", gap: 0.75, say: "Nisam. Blokiraj.", squeeze: { maxPause: 0.2, keep: 0.16 } },
    { id: "e4n4", who: "tarikN", gap: 0.45, say: "I svi vide da nisi." },
    /* 20:00, the quiet beat: he sleeps standing up; mama comes down the stairs */
    { id: "e4m1", who: "mama", gap: 3.0, say: "Sine. Kafa.", squeeze: { maxPause: 0.24, keep: 0.2 } },
    /* 23:00: the boots, the two bad guys on the live, mama_senada and the two pairs of sunglasses (no voice, the chat carries it) */
    { id: "e4b1", who: "bad1", gap: 7.0, say: "Fali dvadeset." },
    { id: "e4b2", who: "bad1", gap: 0.75, say: "Šišaj." },
    { id: "e4t4", who: "tarik", gap: 1.05, say: "…Ti si ćelav.", speak: "Ti si ćelav." },
    { id: "e4b3", who: "bad1", gap: 0.35, say: "Šišaj." },
    /* the air cut over the bald head */
    { id: "e4t5", who: "tarik", gap: 1.6, say: "Poslije devet je dvadeset." },
    /* the 20 KM, the zero, VRAĆENO, the chat explodes, they go */
    { id: "e4n5", who: "tarikN", gap: 2.55, say: "Dug je vraćen. A u subotu u deset…", speak: "Dug je vraćen. A u subotu u deset...", squeeze: { maxPause: 0.3, keep: 0.26 } },
    { id: "e4cta", who: "tarikN", gap: 0.7, say: "Šta Tarik da radi dalje? Pišite u komentar.", squeeze: { maxPause: 0.14, keep: 0.12 } },
  ],
  /* dead stops: the clippers die → the investor lands · 20:00 quiet → he takes the cup · the boots → VRAĆENO */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["die", "iLand"], ["h20", "cup"], ["bst1", "vr"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),

  recap: { kicker: "VI STE IZABRALI", a: { tag: "B", main: "Šišaj 24 sata na lajvu" }, pct: "73 %" },
  /* 5.034 − 143 = 4.891 · 5 × 400 → 2.891 (DAN 14) · the live: +200 (the clippers' rent), 47 cuts (520) + 2.551 tips → 20 at 23:58 · the bald guy's 20 → 0 */
  money: { total: 5700, d0: 5034, tips: 4891, d14: 2891, h3: 2811, rent: 3011, h9: 2851, fire: 1400, h20: 640, h23: 160, fali: 20 },

  cues: (L) => {
    const c = {};
    /* 1 */ c.rec = 0; c.hud = 0.1; c.stamp = L.s("e4n1") + 0.46; c.recOut = L.s("e4n1") + 1.48;   /* edge times numbers badly: offsets measured with Whisper ("posto" ~ +0.5, "I sto" +1.72) */
    c.coin0 = L.s("e4n1") + 1.78; c.coin1 = L.e("e4n1") - 0.1;
    c.coins = Array.from({ length: 30 }, (_, i) => c.coin0 + (c.coin1 - c.coin0) * Math.pow(i / 29, 0.9)); c.dings = c.coins.filter((_, i) => i % 3 === 0).map((x) => x + 0.28);
    /* 2 */ c.mont = L.s("e4n2") - 0.12; c.mEnd = L.e("e4n2") + 0.02; c.days = [0, 1, 2, 3, 4].map((k) => c.mont + 0.3 + k * (c.mEnd - c.mont - 0.3) / 5); c.capes = c.days.map((x) => x - 0.1);
    /* 3 */ c.night = L.e("e4n2") + 0.12; c.d14 = c.night + 0.05; c.tap = L.s("e4t1") - 0.42; c.live = c.tap + 0.08;
    /* 4 */ c.h3 = L.e("e4t1") + 0.16; c.smack = L.s("e4t2") - 0.22; c.die = c.smack - 0.62; c.spark = c.die - 0.42; c.drop = L.e("e4t2") - 0.25;
    /* 5 */ c.iLand = L.s("e4i1") - 0.25; [1, 2, 3, 4].forEach((k) => { c["is" + k] = c.iLand - (5 - k) * 0.21; }); c.iWin = c.is1 - 0.12;
    c.coat = L.w("e4i1", "mašinice") - 0.3; c.give = L.s("e4i2") - 0.05; c.take = L.w("e4i2", "maraka") + 0.05; c.palm = L.s("e4i2") + 1.36; c.pay = L.e("e4i2") + 0.12;
    /* 6 */ c.h9 = L.s("e4n3") - 0.2; c.spam0 = L.w("e4n3", "napadne") - 0.15; c.spams = [0, 1, 2, 3, 4, 5].map((k) => c.spam0 + k * 0.2); c.bad0 = L.w("e4n3", "prevara") + 0.25;
    c.stepB = L.w("e4t3", "Blokiraj") - 0.32; c.block = L.w("e4t3", "Blokiraj") + 0.22; c.fire = L.s("e4n4") - 0.02; c.race = L.s("e4n4") + 0.13;
    /* 7 */ c.h20 = L.e("e4n4") + 0.55; c.mLand = L.s("e4m1") - 0.62; [1, 2, 3, 4].forEach((k) => { c["ms" + k] = c.mLand - (5 - k) * 0.26; }); c.nudge = L.s("e4m1") - 0.2; c.wake = L.s("e4m1") + 0.02; c.cup = L.e("e4m1") + 0.12; c.heart = c.cup + 0.15;
    /* 8 */ c.h23 = L.e("e4m1") + 0.95; c.bst1 = c.h23 + 0.45; [2, 3, 4].forEach((k) => { c["bst" + k] = c.bst1 + (k - 1) * 0.22; }); c.bLand = c.bst4 + 0.24; c.bLand2 = c.bLand + 0.22;
    c.eyes = L.s("e4b1") - 0.62; c.sh2off = c.eyes - 0.42; c.mama2 = c.sh2off - 0.75; c.sh2see = c.mama2 - 0.45; c.sh1off = c.sh2see - 0.48; c.mama1 = c.sh1off - 1.05; c.sen = c.mama1 - 0.25;
    /* 9 */ c.fali = L.s("e4b1") + 0.2;
    /* 10 */ c.sit0 = L.e("e4b2") + 0.04; c.sat = c.sit0 + 0.72; c.air0 = L.e("e4b3") + 0.12; c.air1 = L.s("e4t5") - 0.32;
    c.ph = L.s("e4t5") - 0.18; c.tapI = c.ph + 0.42; c.flip = L.s("e4t5") + 0.8; c.phOut = L.e("e4t5") + 0.18; c.slap = c.phOut + 0.4; c.zero = c.slap + 0.06; c.vr = c.zero + 0.42; c.up0 = c.vr + 0.55;
    /* 12 */ c.end = L.s("e4n5") - 0.12; c.notif = L.s("e4n5") + 0.88;
    /* 13 */ c.cta = L.s("e4cta") - 0.1; c.filmEnd = L.e("e4cta") + 1.0; c.brand = c.filmEnd; c.endCard = c.cta;
    c.whooshes = [c.mont, c.night, c.h3, c.h9, c.h20, c.h23, c.end];
    return c;
  },
  sfx: [
    ["stamp", "assets/sfx/dl/stamp.wav", 0.05, 0.6, 0, 0.6], ["stamp", "assets/sfx/dl/punch-k2.wav", 0.06, 0.28, 0, 0.35], ["rec", "assets/sfx/dl/stamp.wav", 0.03, 0.55, 0, 0.6], ["rec", "assets/sfx/dl/boom.wav", 0.08, 0.15, 0, 1.2],
    ["d14", "assets/sfx/dl/bell-ding.wav", 0, 0.26, 0, 1.0], ["tap", "click-soft.mp3", 0, 0.34, 0], ["live", "assets/sfx/dl/boom.wav", 0, 0.2, 0, 1.0], ["live", "sparkle.mp3", 0.05, 0.18, 0, 0.8],
    ["h3", "clipper-on.wav", 0.05, 0.24, 0, 0.5], ["h3", "clipper.mp3", 0.3, 0.15, 0, "spark"],
    ["spark", "crackle-soft.wav", 0, 0.14, 0], ["spark", "clipper-choke.wav", 0, 0.2, 0, "die"], ["smack", "assets/sfx/dl/punch-k3.wav", 0, 0.55, 0.08, 0.48], ["drop", "thud.wav", 0, 0.4, 0],
    ["is1", "assets/sfx/dl/step-c.wav", -0.03, 0.55, 0, 0.24], ["is2", "assets/sfx/dl/step-b.wav", -0.03, 0.7, 0, 0.24], ["is3", "assets/sfx/dl/step-a.wav", -0.03, 0.6, 0, 0.24], ["is4", "assets/sfx/dl/step-d.wav", -0.03, 0.75, 0, 0.24], ["iLand", "assets/sfx/dl/step-c.wav", -0.03, 0.8, 0, 0.24],
    ["coat", "flap-light.wav", 0, 0.4, 0], ["coat", "sparkle.mp3", 0.1, 0.16, 0, 0.7], ["take", "click-soft.mp3", 0, 0.3, 0], ["pay", "assets/sfx/dl/till.wav", 0, 0.3, 0, 1.0], ["pay", "wrong.wav", 0.1, 0.12, 0, 0.5],
    ["h9", "assets/sfx/dl/bell-ding.wav", 0, 0.22, 0, 0.9], ["bad0", "wrong.wav", 0, 0.16, 0, 0.5], ["stepB", "whoosh-short.mp3", 0, 0.16, 0], ["block", "click-soft.mp3", -0.05, 0.36, 0], ["block", "whoosh-short.mp3", 0.02, 0.3, 0],
    ["fire", "assets/sfx/dl/game-coinup.wav", 0.05, 0.2, 0, 1.0], ["race", "assets/sfx/dl/till.wav", 0.1, 0.3, 0, 1.0],
    ["h20", "room-night.wav", 0, 0.16, 0, "cup"],
    ["ms1", "assets/sfx/dl/step-a.wav", -0.03, 0.32, 0, 0.24], ["ms2", "assets/sfx/dl/step-b.wav", -0.03, 0.3, 0, 0.24], ["ms3", "assets/sfx/dl/step-a.wav", -0.03, 0.34, 0, 0.24], ["ms4", "assets/sfx/dl/step-b.wav", -0.03, 0.32, 0, 0.24], ["mLand", "assets/sfx/dl/step-a.wav", -0.03, 0.34, 0, 0.24],
    ["nudge", "flap-short.wav", 0, 0.28, 0], ["cup", "click-soft.mp3", 0, 0.24, 0],
    ["bst1", "assets/sfx/dl/rec-scratch.mp3", -0.25, 0.3, 0, 0.6], ["bst1", "assets/sfx/dl/step-c.wav", -0.03, 0.75, 0, 0.24], ["bst2", "assets/sfx/dl/step-b.wav", -0.03, 0.95, 0, 0.24], ["bst3", "assets/sfx/dl/step-a.wav", -0.03, 0.85, 0, 0.24], ["bst4", "assets/sfx/dl/step-d.wav", -0.03, 1.0, 0, 0.24],
    ["bLand", "assets/sfx/dl/boom.wav", 0.02, 0.3, 0, 1.6], ["bLand2", "assets/sfx/dl/step-d.wav", -0.03, 0.9, 0, 0.24], ["bLand", "assets/sfx/dl/drone.wav", 0.05, 0.08, 0, "vr"],
    ["sh1off", "flap-light.wav", -0.1, 0.34, 0], ["sh2see", "assets/sfx/dl/boing-short.wav", 0, 0.14, 0, 0.5], ["sh2off", "flap-light.wav", -0.1, 0.34, 0],
    ["fali", "assets/sfx/dl/heartbeat-fast.wav", 0.15, 0.24, 0, "sit0"],
    ["sit0", "scrape.wav", 0.3, 0.3, 0, 0.6], ["sat", "thud.wav", 0, 0.42, 0],
    ["air0", "clipper-on.wav", 0, 0.26, 0, 0.5], ["air0", "clipper.mp3", 0.2, 0.16, 0, "air1"],
    ["tapI", "click-soft.mp3", 0, 0.3, 0], ["flip", "ting.wav", 0, 0.34, 0, 0.6],
    ["slap", "assets/sfx/dl/punch-k4.wav", 0, 0.32, 0.04, 0.4], ["zero", "assets/sfx/dl/till.wav", 0, 0.34, 0, 1.0],
    ["vr", "assets/sfx/dl/stamp.wav", 0.08, 0.7, 0, 0.6], ["vr", "assets/sfx/dl/boom.wav", 0.1, 0.3, 0, 1.4], ["vr", "assets/sfx/dl/game-coinup.wav", 0.2, 0.2, 0, 1.0],
    ["notif", "notification.mp3", 0, 0.34, 0, 1.0], ["cta", "whoosh-short.mp3", 0, 0.22, 0.16], ["cta", "thud.wav", 0.16, 0.2, 0],
  ],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.16, 0.0], ["capes", "whoosh-short.mp3", 0.14, 0.0], ["dings", "ting.wav", 0.07, 0.0], ["days", "assets/sfx/dl/till.wav", 0.12, 0.0], ["spams", "notification.mp3", 0.1, 0.0], ["chatPings", "pop.mp3", 0.07, 0.0]],
});

/* the chat (one list, used by the picture and by the cues above: chatPings = every row's time) — built from the cues */
window.Z.chat = (c) => {
  const P = ["#3F7F78", "#C9803E", "#5B7BC0", "#7C5EA6", "#C8343B", "#2F8A4E", "#D9785F", "#46649F"];
  const m = (t, u, ms, k, o) => Object.assign({ t, u, m: ms, c: P[k % P.length] }, o);
  return [
    m(c.live + 0.35, "emir_07", "uživo?? 😂", 0), m(c.live + 0.8, "dino_bl", "24 sata brate 💀", 2), m(c.live + 1.3, "haris_fade", "sretno brate", 1, { tip: "+10 KM" }),
    m(c.h3 + 0.3, "lejla.k", "ne spava stvarno", 3), m(c.die + 0.1, "kenan.99", "😂😂😂", 4), m(c.die + 0.45, "selma__", "RIP mašinica", 5), m(c.smack + 0.3, "emir_07", "udri jače 😭", 0),
    m(c.iLand + 0.3, "ajla.m", "ko je ovaj lik 😳", 6), m(c.coat + 0.35, "dino_bl", "kaput pun mašinica??", 2), m(c.pay + 0.25, "nermin_k", "dvjesta?? lopov", 7),
    m(c.h9 + 0.35, "lejla.k", "dobro jutro 🔥", 3, { tip: "+20 KM" }),
    ...c.spams.map((t) => m(t, "super_kosa_777", "KOSA ZA 3 DANA 🔗 link u bio", 4, { spam: true })),
    m(c.bad0, "nermin_k", "prodao se 👎", 7), m(c.bad0 + 0.4, "ajla.m", "i ti si s njima?", 6),
    m(c.fire + 0.1, "emir_07", "🔥🔥🔥", 0), m(c.fire + 0.35, "kenan.99", "SVAKA ČAST", 4, { tip: "+50 KM" }), m(c.fire + 0.6, "selma__", "poštenjak 👏", 5, { tip: "+20 KM" }), m(c.race, "dino_bl", "evo za kiriju", 2, { tip: "+100 KM" }), m(c.race + 0.3, "haris_fade", "BRATE 🔥", 1, { tip: "+50 KM" }),
    m(c.h20 + 0.4, "lejla.k", "spava li on? 😭", 3), m(c.heart, "selma__", "❤️ mama", 5), m(c.heart + 0.35, "kenan.99", "mama legenda", 4, { tip: "+20 KM" }),
    m(c.bLand + 0.05, "lejla.k", "ko su ovi???", 3), m(c.bLand + 0.5, "ajla.m", "zovem policiju", 6), m(c.bLand + 0.95, "emir_07", "TARIK BJEŽI", 0),
    m(c.mama1, "mama_senada", "SENADE SKINI NAOČALE U TUĐOJ KUĆI", 3, { mama: true }), m(c.sh2see + 0.15, "dino_bl", "ima još jedne 💀", 2), m(c.mama2, "mama_senada", "I DRUGE.", 3, { mama: true }),
    m(c.air0 + 0.35, "dino_bl", "💀💀💀", 2), m(c.air0 + 0.75, "kenan.99", "šiša zrak 😭", 4),
    m(c.vr + 0.05, "emir_07", "LEGENDA", 0, { tip: "+20 KM" }), m(c.vr + 0.3, "selma__", "VRATIO!!! 🔥", 5), m(c.vr + 0.55, "haris_fade", "LEGENDA", 1, { tip: "+50 KM" }), m(c.vr + 0.8, "mama_senada", "bravo sine", 3, { mama: true }),
  ];
};
/* the chat rows also ping (a list cue for the sfx): added here so the node build sees them */
(() => { const f = window.Z.cues; window.Z.cues = (L) => { const c = f(L); c.chatPings = window.Z.chat(c).filter((q) => !q.spam).map((q) => Math.round(q.t * 1000) / 1000); return c; }; })();

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   One set: the basement. The live phone stands on its tripod right of the chair; the walkers (investor, mama, the bad guys) come down the
   stairs in the doorway layer (clipped to the opening) and, once through it, continue as a twin in the chair layer (so they can stand next
   to Tarik and sit in the chair); the twin swap happens on the landing, where both draw the same pixels. No idle camera drift. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, lin, inW, clamp, lerp, f1, blink, setT, setO, cam, mixC, jolt, face, whipIn, whipOut, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, PROP, S, byId } = W;
  const { LOOK, BG, BG3 } = window.CAST, X = W.SETX.basement;
  const SMO = (x) => x * x * (3 - 2 * x), once = (t, t0, d) => (t >= t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const shins = (x, col, y = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y + 86, 21, 10, "#1c1c1c"); }).join("");
  Object.assign(P2.MOOD, { asleep: ["eyesC", "browN", "mF"] });
  const css1 = (id, k, v) => { const e = typeof id === "string" ? byId(id) : id, q = "__" + k; if (e && e[q] !== v) { e.style[k] = v; e[q] = v; } };

  const HC = { x: X.CHAIR.x, y: 640, sit: 70 }, TH = { x: X.STAND.x, y: 640 }, JAR = { x: X.TOOLS.x + 86, y: X.TOOLS.top }, CLK = { x: -30, y: 60, r: 78 }, TP = { x: 700, y: 640 };
  /* the clients: the montage (three), 03:00 (kl), 09:00 (w3-like), 20:00 (pc) */
  LOOK.kl = { shirt: "#8C3B4A", top: "tee", acc2: "#73303D", hair: "side", hairC: "#2A1D15", skin: S.c, pants: "#2B2B33", browC: "#2A1D15", belt: false };
  LOOK.pc = { shirt: "#4E8F86", top: "tee", acc2: "#3B746C", hair: "curly", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", belt: false };
  LOOK.c9 = { shirt: "#5B7BC0", top: "hoodie", acc2: "#46649F", hair: "short", hairC: "#1E1A17", skin: S.c, pants: "#2E3A5C", browC: "#1E1A17", belt: false };
  const MC = ["wild", "curly", "long", "short", "side"].map((h, i) => [`mc${i}`, LOOK[`mc${i}`] = { shirt: ["#5B7BC0", "#C9803E", "#6E9E55", "#7C5EA6", "#3FA37A"][i], top: "tee", acc2: ["#46649F", "#A9682E", "#5B8546", "#634A88", "#2F8A63"][i], hair: h, hairC: ["#6A4424", "#1E1A17", "#A9743C", "#2A1D15", "#3A2716"][i], skin: [S.a, S.c, S.a, S.b, S.c][i], pants: "#2B2B33", browC: ["#4A2A18", "#1E1A17", "#7A5226", "#2A1D15", "#2A1D15"][i], belt: false }]);
  const CL = ["kl", "c9", "pc"];
  const n0 = X.WIN, night = `<g id="winNight" opacity="0">${rect(n0.x0, n0.y0, n0.x1 - n0.x0, n0.y1 - n0.y0, "#1B2140")}${circ(n0.x0 + 260, n0.y0 + 40, 18, "#EFE9CF")}${circ(n0.x0 + 268, n0.y0 + 34, 16, "#1B2140")}${[[60, 30], [110, 62], [150, 22]].map(([a, b]) => circ(n0.x0 + a, n0.y0 + b, 3, "#E9E6D8")).join("")}${path(`M${n0.x0} ${n0.y1 - 34} Q${n0.x0 + 80} ${n0.y1 - 56} ${n0.x0 + 170} ${n0.y1 - 44} Q${n0.x0 + 260} ${n0.y1 - 60} ${n0.x1} ${n0.y1 - 40} V${n0.y1} H${n0.x0}Z`, "#1F3A2A")}</g>`;
  const kid = (() => { let s = P2.svg("kid", LOOK.tarikKid);
    return s.replace('class="mS"', 'class="mS" style="display:none"').replace('<g class="browN"', '<g class="browN" style="display:none"').replace('<g class="browU" opacity="0"', '<g class="browU" transform="translate(0 -5)"')
      .replace('<g class="eyesO">', '<g class="eyesO" transform="translate(-19.2 -25.4) scale(1.24)">').replace('<g class="mT" opacity="0">', '<g class="mT" transform="translate(-36 -82) scale(1.45 1.57)">'); })();
  /* the live phone on its tripod (ep3's, three-quarter to us, lens side to the chair): its screen shows Tarik + the red dot */
  const tripod = `<g id="tripod" transform="translate(${TP.x} ${TP.y})">${line("M0 -250 L-46 0 M0 -250 L46 0 M0 -250 L4 4", "#2B2E36", 9)}${rect(-9, -290, 18, 52, "#2B2E36", 5)}<g transform="translate(0 -332) scale(.8) skewY(-6)">${rect(24, -50, 13, 40, "#2B2E36", 5)}${rect(-18, -63, 48, 126, "#3B3F45", 10)}${rect(-28, -64, 50, 128, "#141414", 10)}<g id="tpLive" opacity="0">${rect(-23, -54, 40, 108, "#EAD7AE", 4)}${rect(-23, 22, 40, 32, "#C99A66", 4)}${circ(-3, -8, 13, LOOK.tarik.hairC)}${circ(-3, -3, 8, S.b)}${path("M-14 40 Q-13 10 -3 10 Q7 10 8 40Z", LOOK.tarik.shirt)}${rect(-21, -52, 14, 7, "#E5484F", 3)}</g><g id="tpTap" opacity="0">${circ(-3, 0, 20, "rgba(255,255,255,.55)")}</g></g></g>`;
  /* props in Tarik's layer: the dead clippers that fall, the investor's clipper in his hand, the money, the mug, the 20 KM note */
  const mug = `${rect(-17, -36, 34, 40, "#F2EFE6", 7)}${path("M17 -26 Q32 -24 30 -12 Q28 -2 17 -4", "none", 'stroke="#F2EFE6" stroke-width="6"')}${rect(-14, -33, 28, 6, "#6B4426", 3)}`;
  const steam = `<g id="mgSt">${[-6, 6].map((x, i) => line(`M${x} -44 Q${x - 6} -56 ${x} -68 Q${x + 6} -80 ${x} -92`, "rgba(255,255,255,.75)", 4, `id="mgs${i}"`)).join("")}</g>`;
  const cash = `${rect(-36, -18, 72, 36, "#6FA57A", 5, 'transform="rotate(-8)"')}${rect(-36, -18, 72, 36, "#7FB98A", 5)}${rect(-28, -10, 56, 20, "none", 3, 'stroke="rgba(255,255,255,.55)" stroke-width="3"')}`;
  const note20 = `${rect(-46, -23, 92, 46, "#D9A35E", 6)}${rect(-40, -17, 80, 34, "none", 4, 'stroke="rgba(255,255,255,.5)" stroke-width="3"')}${txt(0, 9, 24, "#5A3414", "20 KM")}`;
  const fxG = `${[0, 1, 2, 3, 4, 5].map((i) => `<g id="qs${i}" opacity="0">${line("M0 0 H19", "#D9822B", 5)}${line("M3 0 H15", "#FFF3C4", 1.8)}</g>`).join("")}${[0, 1, 2].map((i) => `<g id="qm${i}" opacity="0">${circ(0, 0, 15, "#77777C")}${circ(9, -8, 10, "#8E8E92")}</g>`).join("")}` +
    `<g id="qHit" opacity="0">${["#141414|13", "#FFE9A8|6"].map((q) => { const [cl, w] = q.split("|"); return line([0, 1, 2, 3, 4].map((k) => { const a = k * Math.PI / 4 - 2.75; return `M${f1(44 * Math.cos(a))} ${f1(44 * Math.sin(a))} L${f1(64 * Math.cos(a))} ${f1(64 * Math.sin(a))}`; }).join(" "), cl, w); }).join("")}</g>` +
    [0, 1, 2, 3, 4, 5].map((i) => `<g id="qb${i}" opacity="0">${ell(0, 0, 13, 6, "#2A1D15")}</g>`).join("");
  /* the walkers: a wrapper (transform-origin 0 0, the figure's feet at the wrapper's 0,0) */
  const wrap = (wid, inner) => `<div id="${wid}" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;display:none">${inner}</div>`;
  const mamaArm = zArm("mmA", LOOK.mama.shirt, S.a, 28);
  const B1SH = `<g id="shB" opacity="0">${[-1, 1].map((sx) => rect(HC.x + sx * 44 - 20, 560, 40, 70, "#18181B", 14) + ell(HC.x + sx * 52, 636, 32, 12, "#0B0B0C")).join("")}</g>`;
  const COIN = 30;
  const basement = ["basement", {
    shop: ["chair", "tools"], shopOn: () => true, tableOn: () => false, jarCap: 72,
    toolsFront: c.coins.map((_, i) => `<g id="fc${i}" opacity="0">${PROP.coin(i)}</g>`).join("") + Array.from({ length: COIN }, (_, i) => `<g id="hp${i}" opacity="0" transform="translate(${f1(JAR.x - 40 + (i % 6) * 15 + (Math.floor(i / 6) % 2) * 7)} ${f1(JAR.y - 104 - Math.floor(i / 6) * 9 - 4 * Math.sin(i))})">${PROP.coin(i + 1)}</g>`).join(""),
    wallExtra: `<g id="wck">${W.clockG("wck", CLK.x, CLK.y, CLK.r, "#2F5E73")}</g>`, window: night, doorClip: true,
    door: wrap("wB1d", BG.el("b1d", "bad1", 0, 0)) + wrap("wB2d", BG.el("b2d", "bad2", 0, 0)) + wrap("wB2b", BG.el("b2b", "bad2", 0, 0, true)) + wrap("wIvd", BG3.el("ivd", 0, 0)) + wrap("wMmd", P2.el("mmd", LOOK.mama, 0, 0)),
    photo: `<g transform="translate(${X.PHOTO.x - 150} ${X.PHOTO.y - 150}) scale(1.85)">${kid}</g>`,
    sofa: "broken",
    chairWho: CL.concat(MC.map(([i]) => i)).map((i) => P2.el(i, LOOK[i], HC.x, HC.y)).join("") + wrap("wB1r", BG.el("b1r", "bad1", 0, 0)) + wrap("wIvr", BG3.el("ivr", 0, 0)) + wrap("wMmr", P2.el("mmr", LOOK.mama, 0, 0)),
    chairShins: `<g id="shK">${shins(HC.x, "#2B2B33")}</g>${B1SH}`,
    sheet: W.SETX.sheetSvg(HC.x, 458).replace(/flw/g, "flwB"),
    standWho: P2.el("tarH", LOOK.tarikZ, TH.x, TH.y) + svgAt(-700, -400, 1800, 1300, `${zArm("thA", LOOK.tarik.shirt, S.b, 30)}<g id="clipH">${PROP.clippers()}</g><g id="clipD" opacity="0">${PROP.clippers()}</g><g id="ivClip" opacity="0">${PROP.clippers()}</g><g id="cash" opacity="0">${cash}</g><g id="n20" opacity="0">${note20}</g>${mamaArm}<g id="mug" opacity="0">${mug}${steam}</g>${zArm("thB", LOOK.tarik.shirt, S.b, 30)}${fxG}`),
    front: svgAt(-200, -200, 1400, 1000, tripod),
  }];

  /* ================= the walkers' paths: a key = [time, x, foot y, Z]; every key is a footfall ================= */
  const TR = (i, x) => [x, 592 - 92 * i, 1130];
  const track = (K, t) => { let ki = 0; while (ki < K.length - 2 && t >= K[ki + 1][0]) ki++; const kq = clamp((t - K[ki][0]) / (K[ki + 1][0] - K[ki][0])), q = SMO(kq); return { x: lerp(K[ki][1], K[ki + 1][1], q), y: lerp(K[ki][2], K[ki + 1][2], q), Z: lerp(K[ki][3], K[ki + 1][3], q), mv: kq > 0 && kq < 1, sw: (ki % 2 ? -1 : 1) * Math.sin(Math.PI * kq), kq }; };
  /* investor: down the stairs, through the opening, forward to the chair layer beside Tarik; mama the same, smaller steps; the bad guys: bad1 to x 330, bad2 to x 560 */
  const IV = [[c.iWin, ...TR(5, 660)], [c.is1, ...TR(3, 600)], [c.is2, ...TR(2, 560)], [c.is3, ...TR(1, 520)], [c.is4, ...TR(0, 485)], [c.iLand, 455, 650, 1062], [c.iLand + 0.42, 540, 640, 990], [99, 540, 640, 990]];
  const MM = [[c.ms1 - 0.26, ...TR(5, 660)], [c.ms1, ...TR(3, 600)], [c.ms2, ...TR(2, 560)], [c.ms3, ...TR(1, 520)], [c.ms4, ...TR(0, 485)], [c.mLand, 455, 650, 1062], [c.mLand + 0.36, 470, 640, 990], [99, 470, 640, 990]];
  const B1K = [[c.bst1 - 0.22, ...TR(5, 660)], [c.bst1, ...TR(3, 600)], [c.bst2, ...TR(2, 560)], [c.bst3, ...TR(1, 520)], [c.bst4, ...TR(0, 485)], [c.bLand, 330, 650, 1062], [c.sit0, 330, 650, 1062], [c.sit0 + 0.32, 190, 644, 1020], [c.sat - 0.12, HC.x, 640, 990], [c.up0, HC.x, 640, 990], [c.up0 + 0.5, 210, 644, 1030], [c.up0 + 1.0, 400, 650, 1062], [99, 400, 650, 1062]];
  const B2K = [[c.bst1, ...TR(5, 660)], [c.bst2, ...TR(3, 600)], [c.bst3, ...TR(2, 560)], [c.bst4, ...TR(1, 520)], [c.bLand, ...TR(0, 485)], [c.bLand2, 560, 650, 1062], [c.up0 + 0.2, 560, 650, 1062], [c.up0 + 0.45, ...TR(0, 490)], [c.up0 + 0.67, ...TR(1, 525)], [c.up0 + 0.89, ...TR(2, 565)], [c.up0 + 1.11, ...TR(4, 640)], [99, ...TR(6, 700)]];
  const placeW = (wid, Zl, C0, p, Zp, sx = 1) => { const r = (Zl - C0.z) / (Zp - C0.z), ox = C0.x * (1 - r), oy = C0.y * (1 - r);
    css1(wid, "transform", `translate(${f1(ox + r * p[0])}px,${f1(oy + r * p[1])}px) scale(${(r * sx).toFixed(4)},${r.toFixed(4)})`); };
  const vis = (wid, on) => css1(wid, "display", on ? "block" : "none");   /* display, not visibility: the figure inside sets its own visibility:visible */

  /* ================= the camera (no idle drift: only deliberate moves) ================= */
  const HEADY = TH.y - 432 + 106, push = (C0, dz) => Object.assign({}, C0, { z: C0.z + dz });
  const SH = {
    jar: cam(JAR.x, JAR.y - 105, 3.2), wk: cam(75, 345, 1.4),
    rec: cam(470, 300, 1.7), cut: cam(170, 300, 1.85), inv: cam(390, 137, 1.2),
    live9: cam(400, 300, 1.4), mama: cam(330, 290, 1.6),
    stairs: cam(480, 110, 1.04, -3), sen: cam(560, 30, 2.7),
    two: cam(250, 230, 1.3), bald: cam(130, 250, 1.55), end: cam(200, 280, 1.4),
  };
  const CUTS = [c.sen, c.sit0, c.fali - 0.1];
  function shot(t) {
    if (t < c.mont) return { s: "basement", C: whipOut(mixC(SH.jar, push(SH.jar, 22), sm(0, c.mont, t)), t, c.mont, 1, 420) };
    if (t < c.night) return { s: "basement", C: whipOut(whipIn(SH.wk, t, c.mont, 1, 420), t, c.night, 1, 520) };
    if (t < c.h3) return { s: "basement", C: whipOut(whipIn(push(SH.rec, 30 * sm(c.tap, c.h3, t)), t, c.night, 1, 420), t, c.h3, 1, 520) };
    if (t < c.h9) {   /* 03:00 → the clippers die → the investor; one camera that widens as he comes down */
      const C1 = jolt(push(SH.cut, 20 * sm(c.h3, c.spark, t)), t, c.smack, 1.2, 0.28), C2 = SH.inv, q = E(c.iWin - 0.1, c.iLand + 0.2, t, SMO);
      return { s: "basement", C: whipOut(whipIn(mixC(C1, push(C2, 18 * sm(c.iLand, c.h9, t)), q), t, c.h3, 1, 420), t, c.h9, 1, 520) };
    }
    if (t < c.h20) return { s: "basement", C: whipOut(whipIn(jolt(push(SH.live9, 24 * sm(c.fire, c.h20, t)), t, c.block, 0.8), t, c.h9, 1, 420), t, c.h20, 1, 520) };
    if (t < c.h23) return { s: "basement", C: whipOut(whipIn(push(SH.mama, 18 * sm(c.h20, c.h23, t)), t, c.h20, 1, 420), t, c.h23, 1, 520) };
    if (t < c.sen) return { s: "basement", C: jolt(whipIn(push(SH.stairs, 20 * sm(c.h23, c.sen, t)), t, c.h23, 1, 420), t, c.bLand, 0.9) };
    if (t < c.fali - 0.1) return { s: "basement", C: push(SH.sen, 16 * sm(c.sen, c.fali, t)) };
    if (t < c.sit0) return { s: "basement", C: push(SH.two, 14 * sm(c.fali, c.sit0, t)) };
    if (t < c.end) return { s: "basement", C: whipOut(mixC(SH.two, push(SH.bald, 16 * sm(c.sat, c.vr, t)), E(c.sit0, c.sat + 0.1, t, SMO)), t, c.end, 1, 520) };
    return { s: "basement", C: whipIn(SH.end, t, c.end, 1, 420) };
  }

  /* ================= the poses ================= */
  const clockVis = (v) => { const e = byId("wck"); if (e && e.__v !== v) { e.setAttribute("opacity", v ? 1 : 0); e.__v = v; } };
  let tarX = TH.x, ivP = null, mmP = null, b1P = null, b2P = null;
  function poseBasement(t, C0) {
    W.SETX.poseTV(t); W.SETX.poseBulb(t, { state: "broken" }); W.SETX.posePhoto(t, { tilt: -10, crack: -10 });
    const mont = inW(t, c.mont, c.night), recS = inW(t, c.night, c.h3), s3 = inW(t, c.h3, c.h9), s9 = inW(t, c.h9, c.h20), s20 = inW(t, c.h20, c.h23), s23 = t >= c.h23;
    /* the clock + the window: days pass only through the window in the montage */
    const md = mont ? clamp((t - c.mont - 0.32) / (c.mEnd - c.mont - 0.32)) * 5 : 0;
    const hr = t < c.mont ? 23.8 : mont ? 9 + (md % 1) * 15 : recS ? 24 : s3 ? 3 + Math.max(0, t - c.h3) / 120 : s9 ? 9 + Math.max(0, t - c.h9) / 120 : s20 ? 20 + Math.max(0, t - c.h20) / 120 : t < c.fali - 0.4 ? 23 + Math.max(0, t - c.h23) / 120 : t < c.vr ? 23 + 58 / 60 : 23 + 59 / 60;
    W.setA("wckh", "transform", `rotate(${f1(hr * 30)} ${CLK.x} ${CLK.y})`); W.setA("wckm", "transform", `rotate(${f1((hr % 1) * 360)} ${CLK.x} ${CLK.y})`);
    clockVis(t >= c.mont);
    const dayF = mont ? (md % 1 < 0.72 ? 0 : 1) : (recS || s3 || s20 || s23 || t < c.mont) ? 1 : 0;
    setO("winNight", dayF);
    /* the jar: full from ep3; the 143 land on top and pile up */
    for (let i = 0; i < 72; i++) setO(`jarc${i}`, 1);
    c.coins.forEach((t0, i) => { const q = E(t0, t0 + 0.28, t, (x) => x * x), on = t >= t0 && t < t0 + 0.28; setO(`fc${i}`, on ? 1 : 0); if (on) setT(`fc${i}`, `translate(${f1(JAR.x - 30 + (i * 37) % 60)} ${f1(lerp(JAR.y - 420, JAR.y - 110, q))}) rotate(${f1((i % 2 ? 1 : -1) * 30 * q)})`); setO(`hp${i}`, t >= t0 + 0.28 ? 1 : 0); });
    setO("tlClip", 0); setO("tlMir", 1); setO("tlBin", 0);
    /* who sits in the chair */
    const mi = mont ? Math.min(4, c.capes.filter((x) => t >= x + 0.09).length) : -1;
    let fl = 0; c.capes.forEach((x) => { fl = Math.max(fl, once(t, x - 0.02, 0.22)); });
    const sitter = mont ? `mc${mi}` : s3 ? "kl" : s9 ? "c9" : s20 ? "pc" : null;
    const b1sit = t >= c.sat - 0.12 && t < c.up0 + 0.1;
    setO("shK", sitter ? 1 : 0); setO("sheet", sitter ? 1 : 0); setT("sheet", `translate(0 ${f1(-235 * fl)})`); setO("shB", b1sit ? 1 : 0);
    CL.concat(MC.map(([i]) => i)).forEach((id, k) => {
      const st = { on: sitter === id, sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2 + k), blink: blink(t, 0.5 + k), look: 2, head: 2, mood: "smile" };
      if (id === "kl") { if (t >= c.spark) Object.assign(st, { mood: "terrified", wide: 1.4, look: 8, lookY: -4, blink: 0, headX: t < c.die ? 3 * Math.sin(t * 60) : 0 }); if (t >= c.smack + 0.1) Object.assign(st, { mood: "fear", look: 8, lookY: -3 }); if (t >= c.iLand) Object.assign(st, { mood: "shock", look: 9, lookY: -6 }); }
      if (id === "c9") { Object.assign(st, { mood: "flat", look: 6 }); if (t >= c.bad0) Object.assign(st, { mood: "suspicious", look: 8 }); if (t >= c.fire) Object.assign(st, { mood: "happy", blink: 0 }); }
      if (id === "pc") Object.assign(st, { mood: t < c.wake ? "flat" : "smile", look: t < c.mLand ? -6 : 8, lookY: t < c.mLand ? -5 : -3 });
      P2.pose(byId(id), st); });

    /* ---- Tarik ---- */
    const base = recS ? 230 : 0;
    let dx = base; if (s9) dx = 170 * E(c.stepB, c.stepB + 0.32, t, SMO) * (1 - E(c.block + 0.35, c.block + 0.7, t, SMO));
    if (s23) dx = 90 - 240 * E(c.air0 - 0.55, c.air0 - 0.12, t, SMO);
    tarX = TH.x + dx;
    const walk = (s9 && (inW(t, c.stepB, c.stepB + 0.32) || inW(t, c.block + 0.35, c.block + 0.7))) || (s23 && inW(t, c.air0 - 0.55, c.air0 - 0.12));
    const th = { on: !(t < c.mont), x: dx, noL: 1, noR: 1, bob: walk ? 5 * Math.abs(Math.sin(t * 11)) : 1.1 * Math.sin(t * 1.9 + 1), legL: walk ? 16 * Math.sin(t * 11) : 0, legR: walk ? -16 * Math.sin(t * 11) : 0, head: 0, blink: blink(t, 2.1), look: -8, lookY: 1, mood: "dead", bags: 0.5, lean: -3 };
    if (mont) Object.assign(th, { mood: "hopeful", look: -8, lookY: 1, bags: 0.6 });
    if (recS) Object.assign(th, { mood: t < c.tap + 0.2 ? "hopeful" : "cool", look: t < c.tap + 0.2 ? 8 : 6, lookY: t < c.tap + 0.2 ? 2 : 0, lean: 0, bags: 0.7 });
    if (s3) { Object.assign(th, { mood: "hopeful", bags: 0.8 });
      if (t >= c.spark) Object.assign(th, { mood: "scared", look: -8, lookY: 1, headX: t < c.die ? 3 * Math.sin(t * 70) : 0 });
      if (t >= c.die) Object.assign(th, { mood: "suspicious", look: -5, lookY: 7, head: -5 });
      if (t >= c.smack + 0.1) Object.assign(th, { mood: "disappointed", look: -3, lookY: 6, head: 4 });
      if (t >= LS("e4t2")) Object.assign(th, { mood: "disappointed", look: 0, lookY: 3, head: 3 * Math.sin((t - LS("e4t2")) * 9), blink: 0 });
      if (t >= c.iLand - 0.4) Object.assign(th, { mood: "surprised", look: 8, lookY: -4, head: 0 });
      if (t >= c.coat + 0.1) Object.assign(th, { mood: "hopeful", look: 8, lookY: -6 });
      if (t >= LS("e4i2")) Object.assign(th, { mood: "nervous", look: 8, lookY: -6 });
      if (t >= c.pay - 0.1) Object.assign(th, { mood: "disappointed", look: 8, lookY: -5 }); }
    if (s9) { Object.assign(th, { mood: "hopeful", bags: 0.9, look: -8 });
      if (t >= c.spam0) Object.assign(th, { mood: "suspicious", look: 8, lookY: 0 });
      if (t >= c.bad0) Object.assign(th, { mood: "angry", look: 8, lookY: 0, blink: 0 });
      if (t >= LS("e4t3")) Object.assign(th, { mood: "angry", look: 9, lookY: 1, blink: 0 });
      if (t >= c.fire) Object.assign(th, { mood: "cool", look: 6, lookY: 0 }); if (t >= c.race) Object.assign(th, { mood: "happy", look: 4, blink: 0, y: -14 * Math.abs(Math.sin((t - c.race) * 9)) * (1 - E(c.race + 0.6, c.race + 0.9, t, lin)) }); }
    if (s20) { const sl = t < c.wake; Object.assign(th, sl ? { mood: "asleep", look: 0, lookY: 0, head: 9 + 3 * Math.sin(t * 1.4), lean: -6 + 2 * Math.sin(t * 1.1), headY: 6, bags: 1, blink: 0 } : { mood: t < c.cup ? "surprised" : "smile", look: 8, lookY: -3, head: 0, lean: -2, bags: 1, y: -10 * once(t, c.wake, 0.25) }); }
    if (s23) { Object.assign(th, { mood: "flat", look: 8, lookY: -3, lean: 0, bags: 1 });
      if (t >= c.bst1) Object.assign(th, { mood: "terrified", look: 8, lookY: -8, wide: 1.08, blink: 0 });
      if (t >= c.bLand2 + 0.3) Object.assign(th, { mood: "fear", look: 9, lookY: -9, wide: 1 });
      if (t >= c.fali) Object.assign(th, { mood: "terrified", look: -2, lookY: -9, sweat: E(c.fali, c.fali + 1, t, lin) });
      if (t >= c.sit0) Object.assign(th, { mood: "confused", look: -8, lookY: -6, sweat: 0 });
      if (t >= LS("e4t4") - 0.1) Object.assign(th, { mood: "dead", look: -8, lookY: -6 });
      if (t >= c.air0 - 0.4) Object.assign(th, { mood: "dead", look: -6, lookY: -9, y: -14 * E(c.air0 - 0.35, c.air0 - 0.1, t, SMO) * (1 - E(c.air1 - 0.1, c.air1 + 0.1, t, SMO)) });
      if (t >= c.ph - 0.05) Object.assign(th, { mood: "cool", look: -7, lookY: -6, y: 0 });
      if (t >= c.vr) Object.assign(th, { mood: "happy", look: 0, lookY: 0, blink: 0, y: -22 * Math.abs(Math.sin((t - c.vr) * 8)) * (1 - E(c.vr + 0.9, c.vr + 1.3, t, lin)) });
      if (t >= c.end) Object.assign(th, { mood: "hopeful", look: 2, lookY: 8, y: 0, glow: 0.5 });
      if (t >= c.notif + 0.3) Object.assign(th, { mood: "surprised", look: 2, lookY: 8 });
      if (t >= c.cta) Object.assign(th, { mood: "smirk", look: 0, lookY: 0, glow: 0 }); }
    P2.pose(byId("tarH"), th);

    /* ---- his hands: left = the clippers (cut / dead / drop / the new pair), right = the phone tap, the smack, the money, the cup, the hand for the 20 ---- */
    const sL = shoulder(TH.x, TH.y, 1, th, 0), sR = shoulder(TH.x, TH.y, 1, th, 1), QH = 640 - 432 + 70 + 106, px = Math.sin(t * 26);
    const headC = [HC.x + 76, QH - 56];
    const cutting = (mont && fl < 0.05) || (s3 && t < c.spark) || (s9 && t < c.spam0) || (s9 && t >= c.fire + 0.4);
    let A = [sL[0] - 14, sL[1] + 114], holdA = !(t < c.mont), deadA = false, dropA = false;
    if (cutting) A = [HC.x + 76 + 10 * px, QH - 56 + 34 * Math.sin(t * 13)];
    else if (mont) A = [HC.x + 136, 372];
    if (recS) A = [sL[0] - 20, sL[1] + 112];
    if (s3) { if (inW(t, c.spark, c.die)) A = [headC[0] + 5 * Math.sin(t * 95), headC[1] + 4 * Math.sin(t * 78)];
      const pull = E(c.die + 0.14, c.die + 0.42, t, SMO); if (t >= c.die) { A = [lerp(headC[0], TH.x - 34, pull), lerp(headC[1], 520, pull)]; deadA = true; }
      if (t >= c.drop) { A = [sL[0] - 14, sL[1] + 114]; dropA = true; holdA = false; }
      if (t >= c.give + 0.05) { const ivH = ivHand(t); A = mixP([sL[0] - 14, sL[1] + 114], ivH, E(c.give + 0.05, c.take, t, SMO)); if (t >= c.take) { A = mixP(ivH, [sL[0] - 14, sL[1] + 114], E(c.take + 0.05, c.take + 0.35, t, SMO)); holdA = true; deadA = false; } } }
    if (s9 && !cutting) A = [sL[0] - 14, sL[1] + 114];
    if (s20) A = t < c.wake ? [HC.x + 70, QH - 84] : [HC.x + 110, 380];
    if (s23) { A = [sL[0] - 14, sL[1] + 114]; holdA = true;
      if (inW(t, c.air0 - 0.35, c.air1 + 0.1)) { const up = E(c.air0 - 0.35, c.air0 - 0.05, t, SMO) * (1 - E(c.air1 - 0.05, c.air1 + 0.1, t, SMO)); A = mixP(A, [HC.x + 20 + 50 * Math.sin(t * 7), 150 + 14 * Math.sin(t * 17)], up); } }
    A = drawArm("thA", sL, A, 0, { off: t < c.mont, need: 130, reach: 212 });
    const airOn = s23 && inW(t, c.air0, c.air1), buzz = cutting || airOn;
    setO("clipH", (holdA || deadA) && !(s3 && t >= c.drop && t < c.take) ? 1 : 0); setT("clipH", `translate(${f1(A[0] + (buzz ? 1.6 * Math.sin(t * 160) : 0))} ${f1(A[1] - 26)}) rotate(${f1(deadA ? 8 : -14)})`);
    /* the dead clippers fall to the floor and lie there until 09:00 */
    const fallU = E(c.drop, c.drop + 0.28, t, (x) => x * x), dropP = [TH.x - 48, 520];
    setO("clipD", s3 && t >= c.drop ? 1 : 0); setT("clipD", `translate(${f1(lerp(dropP[0], dropP[0] - 30, fallU))} ${f1(lerp(dropP[1], 626, fallU))}) rotate(${f1(lerp(8, 92, fallU))})`);
    /* sparks + smoke at the blade (03:00), small and soft */
    const bx = A[0] - 2, bY = A[1] - 80;
    for (let i = 0; i < 6; i++) { const u = (t - c.spark - 0.02 - i * 0.05) / 0.2, v = s3 && u >= 0 && u < 1, a = -1.25 + 1.5 * hsh(i, 3), q = 14 + (30 + 16 * hsh(i, 5)) * u; setO(`qs${i}`, v ? (u < 0.6 ? 1 : (1 - u) / 0.4) : 0); if (v) setT(`qs${i}`, `translate(${f1(bx + Math.cos(a) * q)} ${f1(bY + Math.sin(a) * q + 16 * u * u)}) rotate(${f1(a * 180 / Math.PI)})`); }
    for (let i = 0; i < 3; i++) { const u = (t - c.die + 0.05 - i * 0.16) / 0.8, v = s3 && u >= 0 && u < 1; setO(`qm${i}`, v ? 0.7 * Math.min(1, 5 * u) * (1 - u) : 0); if (v) setT(`qm${i}`, `translate(${f1(bx + 14 + 12 * Math.sin(u * 5 + i))} ${f1(bY - 12 - 80 * u)}) scale(${f1(0.5 + 0.8 * u)})`); }
    /* the clippings: each falls once per cut stroke while he cuts (not over the air) */
    for (let i = 0; i < 6; i++) { const u = ((t * 2.4 + i / 6) % 1 + 1) % 1, sx = (i % 2 ? 1 : -1) * (34 + 12 * i); setO(`qb${i}`, cutting && !mont ? 1 : 0); setT(`qb${i}`, `translate(${f1(HC.x + sx * (0.7 + 0.6 * u))} ${f1(QH - 70 - 40 * u + 230 * u * u)}) rotate(${f1(160 * u)})`); }

    let B = [sR[0] + 14, sR[1] + 114], offB = false;
    const TPP = [TP.x - 6, TP.y - 340];
    if (recS) { const r = E(c.tap - 0.3, c.tap - 0.05, t, SMO) * (1 - E(c.tap + 0.25, c.tap + 0.5, t, SMO)); B = mixP(B, TPP, r); }
    setO("tpTap", recS && inW(t, c.tap - 0.04, c.tap + 0.18) ? 1 : 0);
    if (s3) { const up = E(c.smack - 0.3, c.smack - 0.1, t, eo), hit = E(c.smack - 0.1, c.smack, t, (x) => x * x), back = E(c.smack + 0.1, c.smack + 0.35, t, SMO);
      if (inW(t, c.smack - 0.3, c.smack + 0.35)) { const r0 = [sR[0] + 14, sR[1] + 114], hi = [sR[0] + 44, sR[1] - 106], on = [A[0] + 30, A[1] - 62]; B = [0, 1].map((k) => lerp(lerp(lerp(r0[k], hi[k], up), on[k], hit), r0[k], back)); }
      if (t >= c.palm) { const ivP2 = ivHand(t, 1); B = mixP(B, ivP2, E(c.palm + 0.15, c.pay, t, SMO) * (1 - E(c.pay + 0.15, c.pay + 0.45, t, SMO))); } }
    setO("qHit", s3 && inW(t, c.smack - 0.02, c.smack + 0.16) ? 1 : 0); setT("qHit", `translate(${f1(A[0] + 14)} ${f1(A[1] - 52)})`);
    if (s9) { const r = E(c.block - 0.32, c.block - 0.08, t, SMO) * (1 - E(c.block + 0.15, c.block + 0.4, t, SMO)); B = mixP(B, [TPP[0], TPP[1] + 6], r); }
    setO("tpTap", (recS && inW(t, c.tap - 0.04, c.tap + 0.18)) || (s9 && inW(t, c.block - 0.06, c.block + 0.16)) ? 1 : 0);
    /* 20:00 the cup: mama's hand brings it, his right hand takes it */
    let mugP = null;
    if (s20 && t >= c.wake) { const mh = mamaHand(t); const q = E(c.wake + 0.05, c.cup, t, SMO); B = mixP(B, mh, q); if (t >= c.cup) { B = mixP(mh, [sR[0] + 40, sR[1] + 40], E(c.cup + 0.05, c.cup + 0.45, t, SMO)); mugP = B; } }
    if (s23) { if (t >= c.phOut) { const q = E(c.phOut + 0.05, c.slap - 0.06, t, SMO); B = mixP(B, [sR[0] + 4 - 70, sR[1] + 70], q); } offB = inW(t, c.ph, c.phOut) || t >= c.end; }
    B = drawArm("thB", sR, B, 1, { off: offB || t < c.mont || mont, need: 130, reach: 212 });
    /* the money to the investor; the 20 KM note in his palm */
    const cashOn = s3 && inW(t, c.palm + 0.1, c.pay + 0.3); setO("cash", cashOn ? 1 : 0); if (cashOn) setT("cash", `translate(${f1(t < c.pay ? B[0] : ivHand(c.pay, 1)[0])} ${f1((t < c.pay ? B[1] : ivHand(c.pay, 1)[1]) - 6)}) scale(.8)`);
    const n20 = s23 && t >= c.slap - 0.12 && t < c.end; setO("n20", n20 ? 1 : 0); if (n20) setT("n20", `translate(${f1(B[0])} ${f1(B[1] - 10)}) rotate(-12) scale(${f1(1 + 0.25 * once(t, c.slap - 0.02, 0.2))})`);
    /* the mug */
    const mOn = s20 && t >= c.mLand && track(MM, t).Z < 1000; let mp = mOn ? (mugP || (t >= c.wake ? mamaHand(t) : mamaHand(t))) : null;
    if (s20 && t >= c.cup) mp = B;
    setO("mug", mOn ? 1 : 0); if (mp) setT("mug", `translate(${f1(mp[0])} ${f1(mp[1] - 14)})`);
    [0, 1].forEach((i) => setT(`mgs${i}`, `translate(0 ${f1(-((t * 18 + i * 9) % 18))})`));

    /* ---- the walkers ---- */
    const onSt = [];
    /* investor */
    const iv = track(IV, t), ivOn = s3 && t >= c.iWin, ivRoom = t >= c.iLand;
    ivP = iv; if (iv.Z > 1112 && ivOn) onSt.push(1);
    const oc = E(c.coat - 0.05, c.coat + 0.3, t, eo), ivSt = { on: true, bob: iv.mv ? 4 * Math.abs(Math.sin(Math.PI * iv.kq)) : 1.1 * Math.sin(t * 1.7), legL: iv.mv ? 14 * iv.sw : 0, legR: iv.mv ? -14 * iv.sw : 0, open: oc, pick: 6 * Math.sin(t * 3), look: -6, lookY: 3, peek: 0, head: t >= c.iLand ? -4 : 0 };
    if (t >= c.give - 0.1) { const h = ivLocal(t); Object.assign(ivSt, { handL: h, needL: 300, open: oc * (1 - 0.4 * E(c.give, c.give + 0.3, t, SMO)) }); }
    if (t >= c.palm) Object.assign(ivSt, { peek: E(c.palm, c.palm + 0.2, t, SMO), look: -7, lookY: 4 });
    vis("wIvd", ivOn && !ivRoom); vis("wIvr", ivOn && ivRoom);
    if (ivOn) { placeW(ivRoom ? "wIvr" : "wIvd", ivRoom ? 990 : 1062, C0, [iv.x, iv.y], iv.Z); BG3.pose(byId(ivRoom ? "ivr" : "ivd"), ivSt); }
    /* his clipper: out of the coat to his hand, held out, taken */
    const ivc = s3 && inW(t, c.give - 0.05, c.take); setO("ivClip", ivc ? 1 : 0); if (ivc) { const h = ivHand(t); setT("ivClip", `translate(${f1(h[0])} ${f1(h[1] - 26)}) rotate(-20) scale(.9)`); }
    /* mama */
    const mm = track(MM, t), mmOn = s20 && t >= c.ms1 - 0.26, mmRoom = t >= c.mLand;
    mmP = mm; if (mm.Z > 1112 && mmOn) onSt.push(1);
    const mmSt = { on: true, noL: mm.Z < 1000 ? 1 : 0, bob: mm.mv ? 4 * Math.abs(Math.sin(Math.PI * mm.kq)) : 1.0 * Math.sin(t * 1.6), legL: mm.mv ? 16 * mm.sw : 0, legR: mm.mv ? -16 * mm.sw : 0, look: -8, lookY: 2, mood: "smile", blink: blink(t, 0.7) };
    if (t >= c.nudge) Object.assign(mmSt, { mood: "smile", look: -8, lookY: 1, head: -4 });
    vis("wMmd", mmOn && !mmRoom); vis("wMmr", mmOn && mmRoom);
    if (mmOn) { placeW(mmRoom ? "wMmr" : "wMmd", mmRoom ? 990 : 1062, C0, [mm.x, mm.y], mm.Z); P2.pose(byId(mmRoom ? "mmr" : "mmd"), mmSt); }
    /* her right-hand arm (toward Tarik) is drawn in his layer: the cup, then the nudge on his shoulder */
    if (mmOn && mmRoom && mm.Z < 1000) { const ms = shoulder(mm.x, 640, 1, mmSt, 0); let H = mamaHand(t);
      if (inW(t, c.nudge, c.wake + 0.2)) { const q = once(t, c.nudge, 0.24); H = mixP(H, [sR[0] + 6, sR[1] - 6], q); }
      drawArm("mmA", ms, H, 0, { need: 120, reach: 190 }); } else drawArm("mmA", [0, 0], [0, 0], 0, { off: true });
    /* bad guy 1 (bald) + bad guy 2 (flat-top) */
    const b1 = track(B1K, t), b2 = track(B2K, t), bOn = s23 && t >= c.bst1 - 0.22, b1Room = t >= c.bLand;
    b1P = b1; b2P = b2; if (bOn && (b1.Z > 1112 || b2.Z > 1112)) onSt.push(1);
    const sitU = E(c.sat - 0.3, c.sat, t, (x) => x * x) * (1 - E(c.up0, c.up0 + 0.25, t, SMO));
    const b1St = { on: true, tt: t, bob: b1.mv ? 0 : 1.3 * Math.sin(t * 1.8), legL: b1.mv ? 15 * b1.sw : 0, legR: b1.mv ? -15 * b1.sw : 0, y: b1.mv ? -14 * Math.abs(Math.sin(Math.PI * b1.kq)) : 0, sit: 300 * sitU, head: t >= c.bLand ? -5 : 0, headX: t >= c.bLand ? -6 : 0 };
    if (inW(t, c.slap - 0.35, c.slap + 0.3)) { const sw2 = E(c.slap - 0.35, c.slap - 0.02, t, (x) => x * x) * (1 - E(c.slap + 0.08, c.slap + 0.3, t, SMO)); b1St.handR = [lerp(300, B[0] - (HC.x - 170) + 0, sw2), lerp(520 - 0, B[1] - (640 - 810) - 300 * sitU, sw2)]; }
    vis("wB1d", bOn && !b1Room); vis("wB1r", bOn && b1Room && t < c.end);
    if (bOn) { placeW(b1Room ? "wB1r" : "wB1d", b1Room ? 990 : 1062, C0, [b1.x, b1.y], b1.Z); BG.pose(byId(b1Room ? "b1r" : "b1d"), b1St); }
    /* bad guy 2: the sunglasses gag. Pair 1 comes off with his right hand (he keeps it in the fist), pair 2 is under it; pair 2 comes off too: the eyes */
    const g1 = E(c.sh1off - 0.32, c.sh1off - 0.06, t, SMO), g1o = E(c.sh1off, c.sh1off + 0.32, t, SMO), g2 = E(c.sh2off - 0.32, c.sh2off - 0.06, t, SMO), g2o = E(c.sh2off, c.sh2off + 0.32, t, SMO);
    const rest = [296, 520], face0 = [236, 150];
    let hR = rest, sh1 = [0, 0, 0], sh2 = [0, 0, 0];
    if (t >= c.sh1off - 0.32 && t < c.sh2off - 0.32) { hR = mixP(mixP(rest, face0, g1), rest, g1o); if (t >= c.sh1off) sh1 = [hR[0] - face0[0], hR[1] - face0[1], -10 * g1o]; }
    if (t >= c.sh2off - 0.32) { hR = mixP(mixP(rest, face0, g2), rest, g2o); if (t >= c.sh2off) sh2 = [hR[0] - face0[0], hR[1] - face0[1], -10 * g2o]; }
    const back2 = t >= c.up0 + 0.2;
    const b2St = { on: true, tt: t + 1.3, bob: b2.mv ? 0 : 1.3 * Math.sin(t * 1.7 + 1), legL: b2.mv ? 15 * b2.sw : 0, legR: b2.mv ? -15 * b2.sw : 0, y: b2.mv ? -14 * Math.abs(Math.sin(Math.PI * b2.kq)) : 0, head: t >= c.bLand2 ? -3 : 0, handR: hR,
      sh1: sh1, noSh1: t >= c.sh1off + 0.32 && t < c.sh1off + 0.32 ? 1 : 0, sh2: sh2, eyes: t >= c.sh2off + 0.05 ? 1 : 0 };
    if (t >= c.sh2off - 0.32) b2St.sh1 = [rest[0] - face0[0], rest[1] - face0[1], -10];   // pair 1 stays in his fist
    vis("wB2d", bOn && !back2); vis("wB2b", bOn && back2 && t < c.end);
    if (bOn) { placeW(back2 ? "wB2b" : "wB2d", 1062, C0, [b2.x, b2.y], b2.Z); BG.pose(byId(back2 ? "b2b" : "b2d"), back2 ? { on: true, tt: t, legL: b2St.legL, legR: b2St.legR, y: b2St.y } : b2St); }
    W.SETX.poseDoorClip(C0, onSt.length === 0);
  }
  const mixP = (P, Q1, q) => [lerp(P[0], Q1[0], q), lerp(P[1], Q1[1], q)];
  /* the investor's left hand (toward Tarik): local coords in his box (feet at 150, 860) ↔ the chair layer (identity at Z 990) */
  const ivLocal = (t, palm) => { const out = E(c.give - 0.1, c.give + 0.25, t, SMO), pl = E(c.palm, c.palm + 0.25, t, SMO); const held = [30, 520], hip = [100, 470]; return palm || t >= c.take + 0.1 ? mixP(hip, [36, 540], pl) : mixP(hip, held, out); };
  const ivHand = (t, palm) => { const h = ivLocal(t, palm); return [540 - 150 + h[0], 640 - 860 + h[1]]; };
  const mamaHand = (t) => mixP([428, 500], [388, 446], E(c.wake, c.cup - 0.05, t, SMO));

  /* ================= bubbles (dialogue only) ================= */
  const Bb = (id, who, lines, end, o) => Object.assign({ who, a: LS(id) - 0.05, b: Math.min(LE(id) + 0.12, end - 0.02), lines, at: LS(id) + 0.3 }, o);
  const bubbles = [
    Bb("e4t1", "tar", ["Dvadeset četiri sata.", "Ne spavam."], c.h3), Bb("e4t2", "tar", ["Ne… ne, ne, ne."], c.iLand - 0.1),
    Bb("e4i1", "iv", ["Trebaju ti mašinice?"], LS("e4i2") - 0.05), Bb("e4i2", "iv", ["Dvjesta maraka. Do ponoći."], c.h9),
    Bb("e4t3", "tar", ["Nisam. Blokiraj."], c.fire), Bb("e4m1", "mama", ["Sine. Kafa."], c.h23),
    Bb("e4b1", "b1", ["Fali dvadeset."], LS("e4b2") - 0.05), Bb("e4b2", "b1", ["Šišaj."], LS("e4t4") - 0.05), Bb("e4t4", "tar", ["…Ti si ćelav."], LS("e4b3") - 0.05), Bb("e4b3", "b1", ["Šišaj."], c.air0 + 0.3),
    Bb("e4t5", "tar", ["Poslije devet", "je dvadeset."], c.slap, { top: 470 }),
  ];
  const heads = {
    tar: () => ({ Zl: 985, x: tarX, y: TH.y - 432 + 26 }),
    iv: (t) => { const p = track(IV, t); return { Zl: p.Z, x: p.x, y: p.y - 860 + 40 }; },
    mama: (t) => { const p = track(MM, t); return { Zl: p.Z, x: p.x, y: p.y - 432 + 26 }; },
    b1: (t) => { const p = track(B1K, t), su = E(c.sat - 0.3, c.sat, t, (x) => x * x); return { Zl: p.Z, x: p.x, y: p.y - 810 + 50 + 300 * su }; },
  };

  /* ================= THE PHONE (screen-fixed, the proven hand): the app (10d) and the lock screen with the booking (12) ================= */
  let R;
  function init() {
    document.head.appendChild(Object.assign(document.createElement("style"), { textContent: ChairoApp.css + `.p4{position:absolute;inset:0;overflow:hidden}` }));
    ChairoNotif.inject();
    R = HandPhone.create({ skin: [S.b, "#C98F66"], sleeve: [LOOK.tarik.shirt, LOOK.tarik.acc2] }); byId("bub").before(R.el);
    const ph = IPhone.create(R.screenHost, { id: "p4", time: "0:00", battery: 9, glare: false });
    const icon = `<span class="cn-ic" style="overflow:hidden;padding:0;background:#000"><img src="assets/img/chairo-app-icon.png" style="width:44px;height:44px;display:block"></span>`;
    const card = ChairoNotif.html({ id: "nB", title: "Novi termin", body: "Senad: Šišanje, sub 26.12. u 10:00", top: 268, icon: false }).replace('<div class="cn-tx">', `${icon}<div class="cn-tx">`);
    ph.content.innerHTML = `<div class="p4" id="sA">${ChairoApp.html("ca")}</div>
      <div class="p4" id="sL" style="background:linear-gradient(170deg,#2b3b47,#141c23 60%,#0b0f13)"><div style="position:absolute;left:0;right:0;top:118px;text-align:center;color:#fff;font:600 19px Inter">Nedjelja, 20. decembar</div><div style="position:absolute;left:0;right:0;top:140px;text-align:center;color:#fff;font:700 96px/1 Inter;letter-spacing:-2px">0:00</div>${card}</div>`;
    window.__frameHooks = (window.__frameHooks || []).concat([posePhone]);
  }
  function posePhone(t) {
    const a1 = inW(t, c.ph, c.phOut + 0.2), a2 = t >= c.notif - 0.5 && t < c.cta + 0.1, on = a1 || a2; css1(R.el, "visibility", on ? "visible" : "hidden"); if (!on) return;
    const a = a1 ? E(c.ph, c.ph + 0.26, t, eo) : E(c.notif - 0.5, c.notif - 0.24, t, eo), out = a1 ? E(c.phOut, c.phOut + 0.2, t, (x) => x * x) : E(c.cta - 0.1, c.cta + 0.1, t, (x) => x * x);
    const sc = a2 ? 1.62 : 1.3, cy = a2 ? 1330 : 1440;
    css1(R.el, "transform", `translate(${f1(600)}px,${f1(cy + 1100 * (1 - a) + 900 * out)}px) rotate(${f1(-3 + 5 * (1 - a))}deg) scale(${sc})`);
    css1("sA", "visibility", a1 ? "inherit" : "hidden"); css1("sL", "visibility", a2 ? "inherit" : "hidden");
    if (a1) { const AT = ChairoApp.at, touch = inW(t, c.tapI - 0.07, c.tapI + 0.06) ? AT.icon : null;
      ChairoApp.pose("ca", { home: t < c.tapI + 0.25, press: t >= c.tapI, open: E(c.tapI + 0.02, c.tapI + 0.22, t, eo), splash: 1 - E(c.tapI + 0.3, c.tapI + 0.42, t, lin), list: t >= c.tapI + 0.28, saved: true, sheet: 0, kind: 1, days: [1, 1, 1, 1, 1, 1, 1].map(Boolean), from: 1260, to: 1440, value: 100, touch }); }
    if (a2) { const u = E(c.notif, c.notif + 0.4, t, (x) => 1 - Math.pow(1 - x, 3) * Math.cos(x * 4)); css1("nB", "opacity", t >= c.notif ? "1" : "0"); css1("nB", "transform", `translateY(${f1(-90 * (1 - E(c.notif, c.notif + 0.3, t, eo)))}px)`); }
  }
  return { sets: [basement], shot, sharp: CUTS.map((x) => [x - 0.02, x + 0.2]), bubbles, heads, init, pose: { basement: poseBasement } };
};

/* ================================================================ PART 3: the DOM layer: the HUD, the live overlay, the time stickers, VRAĆENO, the end card ================================================================ */
window.Z.film = function (tl) {
  const Z = window.Z, c = Z.T.cues, S = Z.series, M = Z.money, L = S.labels, IR = { immediateRender: false };
  const day = (n) => ["day", L.day, `${n}/${S.days}`], debt = (n) => ["debt", L.debt, `${HUD.fmt(n)} KM`], paid = (rem) => (M.total - rem) / M.total, daySet = (t, a, b) => HUD.count(tl, t - 0.012, "day", a, b, 0.01, L.day, `/${S.days}`);
  const cnt = (t, a, b, d = 0.45, back) => { HUD.count(tl, t, "debt", a, b, d, L.debt); HUD.progTo(tl, t, paid(a), paid(b), d, back); };
  HUD.whole = true; HUD.floor = true;
  HUD.mount();
  HUD.recap2(tl, c.rec, c.recOut, Object.assign({ stampAt: c.stamp }, Z.recap));
  HUD.bar(tl, c.hud, [day(8), debt(M.d0)]); HUD.prog(tl, c.hud, true, paid(M.d0)); HUD.count(tl, c.hud, "debt", M.d0 - 0.001, M.d0, 0.01, L.debt); HUD.count(tl, c.hud, "day", 7.999, 8, 0.01, L.day, `/${S.days}`);
  cnt(c.coin0 + 0.28, M.d0, M.tips, c.coin1 - c.coin0);
  /* the montage: DAN 9 … 13, −400 each */
  c.days.forEach((t, k) => { daySet(t, 8 + k, 9 + k); cnt(t + 0.04, M.tips - 400 * k, M.tips - 400 * (k + 1), 0.3); });
  daySet(c.d14, 13, 14);
  cnt(c.h3 + 0.4, M.d14, M.h3, 0.5);
  /* the clippers' rent: +200, red, the bar goes back */
  cnt(c.pay, M.h3, M.rent, 0.4, true); HUD.shake(tl, c.pay, "debt");
  cnt(c.h9 + 0.3, M.rent, M.h9, 0.5); HUD.shake(tl, c.bad0, "debt");
  cnt(c.race, M.h9, M.fire, 1.2);
  cnt(c.h20 + 0.3, M.fire, M.h20, 0.6); cnt(c.h23 + 0.3, M.h20, M.h23, 0.5);
  const pop = (t) => { tl.fromTo("#hudbar", { scale: 1 }, { scale: 1.14, duration: 0.07, ease: "power2.out", ...IR }, t); tl.fromTo("#hudbar", { scale: 1.14 }, { scale: 1, duration: 0.2, ease: "back.out(2.4)", ...IR }, t + 0.07); };
  pop(c.fali - 0.05); HUD.count(tl, c.fali + 0.03, "debt", M.h23, M.fali, 0.35, "FALI"); HUD.progTo(tl, c.fali + 0.03, paid(M.h23), paid(M.fali), 0.35);
  HUD.count(tl, c.zero, "debt", M.fali, 0, 0.3, "FALI"); HUD.progTo(tl, c.zero, paid(M.fali), 1, 0.3);
  pop(c.vr - 0.08); HUD.count(tl, c.vr - 0.01, "debt", 0.001, 0, 0.01, L.debt);
  const root = document.getElementById("root");
  /* the time stickers (00:00 · 03:00 · 09:00 · 20:00 · 23:00 · 23:58) */
  const stk = (id, top, left, css, txt) => root.insertAdjacentHTML("beforeend", `<div id="${id}" data-layout-ignore style="position:absolute;top:${top}px;${left};z-index:60;text-align:center;font:800 130px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-4px;opacity:0;${css}">${txt}</div>`);
  const tag = "font-size:76px;letter-spacing:-2px;padding:12px 24px 14px;background:#FFD95E;color:#141414;border:6px solid #141414;border-radius:24px;box-shadow:8px 8px 0 #141414";
  /* 10 KM → 20 KM (the doplata from ep3, over the phone) */
  const ol = (w, col = "#FBF8F0") => `text-shadow:0 ${w}px 0 ${col},${w}px 0 0 ${col},-${w}px 0 0 ${col},0 -${w}px 0 ${col},${w}px ${w}px 0 ${col},-${w}px ${w}px 0 ${col},${w}px -${w}px 0 ${col},-${w}px -${w}px 0 ${col},0 14px 28px rgba(0,0,0,.4)`;
  stk("p10", 660, "left:0;right:0", `color:#2F8A4E;${ol(7)}`, "10 KM"); stk("p20", 640, "left:0;right:0", `color:#FFCB1F;font-size:170px;letter-spacing:-6px;${ol(9, "#141414")}`, "20 KM");
  tl.fromTo("#p10", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.14, ease: "back.out(2.4)", ...IR }, c.tapI + 0.2);
  tl.fromTo("#p10", { opacity: 1, rotationX: 0 }, { opacity: 0, rotationX: 90, duration: 0.1, ease: "power2.in", ...IR }, c.flip - 0.1);
  tl.fromTo("#p20", { opacity: 0, rotationX: -90, scale: 1 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.14, ease: "back.out(2)", ...IR }, c.flip);
  tl.fromTo("#p20", { opacity: 1, y: 0 }, { opacity: 0, y: -120, duration: 0.18, ease: "power2.in", ...IR }, c.slap - 0.1);
  /* +200 (the rent) in red */
  stk("p200", 1060, "left:0;right:120px", `color:#C8343B;font-size:150px;${ol(8)}`, "+200 KM");
  tl.fromTo("#p200", { opacity: 0, scale: 0.5, y: 0 }, { opacity: 1, scale: 1, duration: 0.14, ease: "back.out(2.4)", ...IR }, c.pay);
  tl.fromTo("#p200", { opacity: 1, y: 0 }, { opacity: 0, y: -150, duration: 0.18, ease: "power2.in", ...IR }, c.pay + 0.75);
  /* VRAĆENO: the stamp slams over the scene (the counter at 0, PLAĆENO 100 %) */
  root.insertAdjacentHTML("beforeend", `<div id="vrac" data-layout-ignore style="position:absolute;left:0;right:0;top:700px;z-index:61;text-align:center;pointer-events:none"><span id="vracS" style="display:inline-block;padding:18px 44px;border:12px solid #2F8A4E;border-radius:30px;color:#2F8A4E;background:rgba(251,248,240,.92);font:800 150px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px;opacity:0;box-shadow:0 20px 50px rgba(0,0,0,.35)">VRAĆENO</span></div>`);
  tl.set("#vracS", { opacity: 0, scale: 2.8, rotation: -16 }, 0); tl.set("#vracS", { opacity: 1 }, c.vr);
  tl.fromTo("#vracS", { scale: 2.8, rotation: -16 }, { scale: 1, rotation: -6, duration: 0.14, ease: "power3.in", ...IR }, c.vr);
  ["#cam"].forEach((q) => tl.fromTo(q, { x: 0, y: 0 }, { keyframes: [{ x: -18, y: 11 }, { x: 14, y: -12 }, { x: -9, y: 7 }, { x: 4, y: -3 }, { x: 0, y: 0 }], duration: 0.3, ease: "none", ...IR }, c.vr + 0.14));
  tl.fromTo("#vracS", { opacity: 1, y: 0 }, { opacity: 0, y: -80, duration: 0.2, ease: "power2.in", ...IR }, c.end - 0.05);
  /* the live overlay: from the record tap to the end card */
  const V = [[c.live, 312], [c.h3, 1200], [c.die + 0.4, 1900], [c.h9, 2100], [c.spam0 + 0.4, 2300], [c.bad0 + 0.3, 900], [c.block + 0.2, 900], [c.race + 1.2, 8400], [c.h20, 9800], [c.h23, 12000], [c.bLand + 0.3, 20400], [c.vr, 22000], [c.vr + 1.2, 31000]];
  const TT = [[c.live, 0], [c.live + 1.3, 10], [c.h3, 30], [c.h9 + 0.35, 95], [c.fire, 95], [c.race + 1.2, 1300], [c.h20, 1900], [c.bLand, 2440], [c.fali, 2551]];
  LiveHUD.mount({ on: [c.live, c.cta], viewers: V, tips: TT, hearts: [[c.live, 2], [c.die, 3], [c.spam0, 0], [c.fire, 9], [c.h20, 3], [c.heart, 8], [c.heart + 1, 2], [c.bst1, 0], [c.air0, 4], [c.vr, 14], [c.end + 1, 6]],
    clock: [[c.live, "00:00"], [c.h3, "03:00"], [c.h9, "09:00"], [c.h20, "20:00"], [c.h23, "23:00"], [c.fali - 0.05, "23:58"], [c.vr, "23:59"]],
    msgs: Z.chat(c), block: c.block, pulse: [c.race, c.bLand + 0.3, c.vr], tipPops: Z.chat(c).filter((q) => q.tip).map((q) => q.t), dim: [[c.ph, c.phOut + 0.1], [c.notif - 0.5, c.cta]] });
  /* the end card: KRAJ SEZONE 1 (HUD.vote's glass + card styling, no A/B) */
  root.insertAdjacentHTML("beforeend", `<div id="endg" data-layout-ignore style="position:absolute;inset:0;z-index:70;opacity:0;pointer-events:none;background:rgba(11,11,11,.5);-webkit-backdrop-filter:blur(22px) saturate(.85);backdrop-filter:blur(22px) saturate(.85)"></div>
    <div id="endc" data-layout-ignore style="position:absolute;left:0;right:0;top:0;height:1920px;z-index:71;opacity:0;pointer-events:none;text-align:center;color:#F2EFE6;font-family:'Plus Jakarta Sans',sans-serif">
      <div style="position:absolute;left:0;right:0;top:470px;font:800 64px/1 'Plus Jakarta Sans';letter-spacing:4px;color:#E7C266;text-shadow:0 4px 20px rgba(0,0,0,.5)">KRAJ SEZONE 1</div>
      <div style="position:absolute;left:118px;width:844px;top:590px;border-radius:34px;background:#FBF8F0;color:#141414;border:6px solid #141414;box-shadow:10px 10px 0 #141414;padding:40px 44px;box-sizing:border-box;font:800 72px/1.08 'Plus Jakarta Sans';letter-spacing:-2px">Šta Tarik da radi dalje?</div>
      <div style="position:absolute;left:108px;right:108px;top:900px;font:700 46px/1.2 'Plus Jakarta Sans';letter-spacing:-.6px;color:#E7C266;text-wrap:balance;text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)">Napiši u komentar, možda postane sezona 2.</div>
      <div style="position:absolute;left:0;right:0;top:1070px"><span style="display:inline-flex;align-items:center;height:92px;padding:0 44px;border-radius:46px;background:#F2EFE6;color:#141414;font:800 44px/1 'Plus Jakarta Sans';letter-spacing:-.5px;box-shadow:0 14px 40px rgba(0,0,0,.45)">Prati za sezonu 2 →</span></div></div>`);
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
  tl.fromTo("#endc", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.2);
  ["#hudbar", "#hudprog"].forEach((q) => tl.fromTo(q, { opacity: 1 }, { opacity: 0, duration: 0.2, ...IR }, c.cta));
};
