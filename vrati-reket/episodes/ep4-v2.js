/* episodes/ep4.js: "Vrati reket" · PART 4 "Lajv", the SEASON 1 FINALE, V2 (episodes/ep4-SCRIPT.md "# V2: NEW STORY", owner 2026-12-18).
   He does NOT make it: the live is tiny (4 viewers, tips of 1 KM), the bad guys come at 23:00, he gets one haircut to save it,
   it is good ("Dobro je."), they take everything anyway, the phone falls, LIVE ZAVRŠEN, dawn on the trg, NIJE VRAĆENO, the tease.
   No Chairo, no investor, no rent, no sleeping. v1 (the paid-off version) is kept in episodes/ep4-v1.js (not loaded).
   Part 1 (node + browser): the lines, the music stops, the cues, the sfx. Part 2 (browser): the picture. Part 3: the DOM layer.
   Voices: free edge-tts stand-ins only (assets/vo-takes/edge/e4*.mp3); NO ElevenLabs until the owner says so. */
Object.assign(window.Z, {
  voice: Object.assign({}, window.Z.voice, {
    map: Object.fromEntries(["e4n1", "e4n2", "e4t1", "e4n6", "e4n7", "e4t6", "e4b4", "e4t7", "e4t8", "e4t9", "e4b5", "e4b6", "e4b7", "e4b8", "e4n8", "e4n9"].map((id) => [id, `edge/${id}`])),
  }),
  vo: [
    { id: "e4n1", who: "tarikN", gap: 0.22, say: "Sedamdeset tri posto za lajv. I sto četrdeset tri marke bakšiša.", squeeze: { maxPause: 0.3, keep: 0.24 } },
    { id: "e4n2", who: "tarikN", gap: 0.12, say: "Pet dana po četiristo. Ostao je jedan dan.", squeeze: { maxPause: 0.3, keep: 0.24 } },
    /* DAN 14, 00:00: through the phone, he presses LIVE */
    { id: "e4t1", who: "tarik", gap: 1.05, say: "Dvadeset četiri sata. Ne spavam.", squeeze: { maxPause: 0.22, keep: 0.18 } },
    { id: "e4n6", who: "tarikN", gap: 0.4, say: "Lajv gleda četvero ljudi. Jedno ti je mama.", squeeze: { maxPause: 0.3, keep: 0.26 } },
    { id: "e4n7", who: "tarikN", gap: 0.45, say: "Bakšiš: jedna marka. Dvije. Pedeset feninga.", squeeze: { maxPause: 0.42, keep: 0.38 } },
    /* 15:00 → 22:00 (bored, someone leaves, mama again) → 23:00 the music stops, FALI 2.400 */
    { id: "e4t6", who: "tarik", gap: 2.7, say: "Neću stići." },
    /* boots on the stairs */
    { id: "e4b4", who: "bad1", gap: 1.6, say: "Ugasi to." },
    { id: "e4t7", who: "tarik", gap: 0.45, say: "Ne." },
    /* they start carrying the shop out; he grabs the chair */
    { id: "e4t8", who: "tarik", gap: 1.15, say: "Ostavi to!" },
    /* the tug of war, lifted by the hoodie */
    { id: "e4t9", who: "tarik", gap: 1.6, say: "Daj da ga ošišam." },
    /* silence: the two look at each other */
    { id: "e4b5", who: "bad1", gap: 1.55, say: "Ako valja, sedmica. Ako ne…", speak: "Ako valja, sedmica. Ako ne...", squeeze: { maxPause: 0.36, keep: 0.32 } },
    /* knuckles · he sits · the haircut of his life · Haris flash · the clippers die · the head turn · the old trimmer · the mirror */
    { id: "e4b6", who: "bad1", gap: 7.6, say: "Dobro je." },
    /* the long silence: he touches his hair, nods, Tarik breathes out, the first smile */
    { id: "e4b7", who: "bad1", gap: 1.9, say: "Nosite sve." },
    /* Tarik jumps · the phone falls: the ceiling, the bulb, the thuds, the chat explodes · the face from above */
    { id: "e4b8", who: "bad1", gap: 3.1, say: "Lajv je gotov." },
    /* LIVE ZAVRŠEN · dawn on the trg */
    { id: "e4n8", who: "tarikN", gap: 2.3, say: "Ostao si bez stolice, bez mašinice i bez bakšiša.", squeeze: { maxPause: 0.3, keep: 0.26 } },
    { id: "e4n9", who: "tarikN", gap: 0.7, say: "Kako da im se Tarik osveti? Pišite u komentar.", squeeze: { maxPause: 0.2, keep: 0.16 } },
  ],
  /* dead stops: 23:00 (until they start carrying) · the look (until the haircut) · the clippers die (until dawn) */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["h23", "carry0"], ["look0", "cut0"], ["die", "dawn"]], endFade: "card", endFadeLen: 1.9, endGain: 0.3 } }),

  recap: { kicker: "VI STE IZABRALI", a: { tag: "B", main: "Šišaj 24 sata na lajvu" }, pct: "73 %" },
  /* 5.034 − 143 = 4.891 · 5 × 400 → 2.891 (DAN 14) · the live day: 42 × 10 + 71 tips = 491 → FALI 2.400 · never paid */
  money: { total: 5700, d0: 5034, tips: 4891, d14: 2891, fali: 2400 },

  cues: (L) => {
    const c = {};
    /* 1 */ c.rec = 0; c.hud = 0.1; c.stamp = L.s("e4n1") + 0.46; c.recOut = L.s("e4n1") + 1.48;   /* edge times numbers badly: offsets measured with Whisper (v1) */
    c.coin0 = L.s("e4n1") + 1.78; c.coin1 = L.e("e4n1") - 0.1;
    c.coins = Array.from({ length: 30 }, (_, i) => c.coin0 + (c.coin1 - c.coin0) * Math.pow(i / 29, 0.9)); c.dings = c.coins.filter((_, i) => i % 3 === 0).map((x) => x + 0.28);
    /* 2 */ c.mont = L.s("e4n2") - 0.12; c.mEnd = L.e("e4n2") + 0.02; c.days = [0, 1, 2, 3, 4].map((k) => c.mont + 0.3 + k * (c.mEnd - c.mont - 0.3) / 5); c.capes = c.days.map((x) => x - 0.1);
    /* 3 POV */ c.night = L.e("e4n2") + 0.12; c.d14 = c.night + 0.05; c.tap = L.s("e4t1") - 0.5; c.live = c.tap + 0.08; c.mama0 = L.e("e4t1") - 0.2;
    /* 4 */ c.look4 = L.s("e4n6") + 0.15; c.defl = L.w("e4n6", "Jedno") - 0.1;
    /* 5 */ c.cuts0 = L.s("e4n7") - 0.3; c.tip1 = L.w("e4n7", "marka") - 0.05; c.cl2 = L.w("e4n7", "Dvije") - 0.28; c.tip2 = L.w("e4n7", "Dvije") + 0.1; c.cl3 = L.w("e4n7", "Pedeset") - 0.28; c.tip3 = L.w("e4n7", "feninga") + 0.1;
    c.h15 = L.e("e4n7") + 0.2; c.bored = c.h15 + 0.35; c.left = c.h15 + 0.75; c.h22 = c.h15 + 1.2; c.mama2 = c.h22 + 0.3;
    /* 6 */ c.h23 = L.s("e4t6") - 0.85; c.mama3 = L.e("e4t6") + 0.05;
    /* 7 the boots */ c.bLand = L.s("e4b4") - 0.4; [1, 2, 3, 4].forEach((k) => { c["bst" + k] = c.bLand - (5 - k) * 0.21; }); c.stairs = c.bst1 - 0.12; c.room = c.bLand + 0.12; c.bLand2 = c.bLand + 0.22; c.point = L.s("e4b4") - 0.05;
    /* 9 */ c.carry0 = L.e("e4t7") + 0.25; c.grab2 = c.carry0 + 0.3; c.tug0 = L.s("e4t8") - 0.3; c.lift0 = L.e("e4t8") + 0.3; c.lift1 = c.lift0 + 0.32;
    c.tugs = [0, 1, 2, 3].map((k) => c.tug0 + 0.08 + k * (c.lift0 - c.tug0) / 4);
    /* 10b the look */ c.look0 = L.e("e4t9") + 0.15; c.look1 = L.s("e4b5") - 0.12;
    /* 11 */ c.drop = L.s("e4b5") + 0.12; c.knuck = L.e("e4b5") - 0.25; c.knuckE = c.knuck + 0.62; c.sit2 = c.knuckE + 0.05; c.sat = c.sit2 + 0.4;
    /* 12-14 the haircut */ c.cut0 = c.sat + 0.12; c.haris = c.cut0 + 1.05; c.harisE = c.haris + 0.4; c.die = c.harisE + 0.85; c.spark = c.die - 0.35;
    c.turn = c.die + 0.45; c.turnE = c.turn + 0.9; c.pocket = c.turnE + 0.1; c.raise = c.pocket + 0.35; c.fin0 = c.raise + 0.45;
    /* 15 */ c.mirror = L.s("e4b6") - 0.55; c.touch = L.e("e4b6") + 0.2; c.nod = c.touch + 0.6; c.breath = c.nod + 0.45;
    /* 16 */ c.betray = L.s("e4b7"); c.up2 = L.e("e4b7") + 0.2; c.take = c.up2 + 0.35;
    /* 17 */ c.jump = c.take + 0.45; c.fall = c.jump + 0.22; c.thuds = [0.5, 0.82, 1.1, 1.5, 1.74].map((x) => c.fall + x); c.face = L.s("e4b8") - 0.55;
    /* 18 */ c.liveEnd = L.e("e4b8") + 0.2;
    /* 19 */ c.dawn = L.s("e4n8") - 1.1; c.nots = [0.5, 0.95, 1.3, 1.6, 1.85, 2.1].map((x) => c.dawn + x); c.nije = L.w("e4n8", "bakšiša") + 0.25;
    /* 20 */ c.lookUp = L.s("e4n9") - 0.25; c.card = L.s("e4n9") + 0.95; c.filmEnd = L.e("e4n9") + 1.3; c.cta = c.card; c.brand = c.filmEnd; c.endCard = c.card;
    c.whooshes = [c.mont, c.night, c.stairs, c.room, c.look0, c.knuck, c.cut0, c.dawn];
    return c;
  },
  sfx: [
    ["stamp", "assets/sfx/dl/stamp.wav", 0.05, 0.6, 0, 0.6], ["stamp", "assets/sfx/dl/punch-k2.wav", 0.06, 0.28, 0, 0.35], ["rec", "assets/sfx/dl/stamp.wav", 0.03, 0.55, 0, 0.6], ["rec", "assets/sfx/dl/boom.wav", 0.08, 0.15, 0, 1.2],
    ["d14", "assets/sfx/dl/bell-ding.wav", 0, 0.26, 0, 1.0], ["tap", "click-soft.mp3", 0, 0.34, 0], ["live", "sparkle.mp3", 0.05, 0.14, 0, 0.8],
    ["cuts0", "clipper-on.wav", 0.05, 0.2, 0, 0.5], ["cuts0", "clipper.mp3", 0.3, 0.12, 0, "h23"],
    ["tip1", "ting.wav", 0, 0.22, 0, 0.6], ["tip2", "ting.wav", 0, 0.22, 0, 0.6], ["tip3", "ting.wav", 0, 0.16, 0, 0.6],
    ["h23", "assets/sfx/dl/rec-scratch.mp3", -0.2, 0.22, 0, 0.6], ["h23", "room-night.wav", 0, 0.16, 0, "carry0"],
    ["bst1", "assets/sfx/dl/step-c.wav", -0.03, 0.8, 0, 0.24], ["bst2", "assets/sfx/dl/step-b.wav", -0.03, 0.95, 0, 0.24], ["bst3", "assets/sfx/dl/step-a.wav", -0.03, 0.9, 0, 0.24], ["bst4", "assets/sfx/dl/step-d.wav", -0.03, 1.0, 0, 0.24],
    ["bLand", "assets/sfx/dl/boom.wav", 0.02, 0.28, 0, 1.4], ["bLand2", "assets/sfx/dl/step-d.wav", -0.03, 0.9, 0, 0.24], ["bLand", "assets/sfx/dl/drone.wav", 0.05, 0.08, 0, "carry0"],
    ["grab2", "scrape.wav", 0, 0.34, 0, 0.6], ["grab2", "click-soft.mp3", 0.1, 0.2, 0],
    ["lift0", "tear-short.mp3", 0.02, 0.4, 0], ["lift0", "whoosh-short.mp3", 0.05, 0.2, 0],
    ["look0", "assets/sfx/dl/drone.wav", 0, 0.1, 0, "drop"], ["drop", "thud.wav", 0.2, 0.42, 0],
    ["knuck", "assets/sfx/dl/crunch.wav", 0.12, 0.5, 0, 0.3], ["knuck", "assets/sfx/dl/crunch.wav", 0.36, 0.42, 0, 0.3], ["sit2", "scrape.wav", 0.1, 0.24, 0, 0.5], ["sat", "thud.wav", 0, 0.4, 0],
    ["cut0", "clipper-on.wav", 0, 0.24, 0, 0.5], ["cut0", "clipper.mp3", 0.2, 0.16, 0, "spark"], ["cut0", "assets/sfx/dl/heartbeat-fast.wav", 0.1, 0.2, 0, "die"],
    ["haris", "buzz-0.42.wav", 0, 0.22, 0, 0.42], ["haris", "whoosh-rev.wav", -0.1, 0.18, 0, 0.5],
    ["spark", "crackle-soft.wav", 0, 0.14, 0], ["spark", "clipper-choke.wav", 0, 0.22, 0, "die"], ["die", "clipper-die.wav", 0, 0.3, 0, 0.8],
    ["turn", "assets/sfx/dl/drone.wav", 0, 0.12, 0, "pocket"],
    ["raise", "sparkle.mp3", 0, 0.14, 0, 0.7], ["fin0", "buzz-1.59.wav", 0, 0.2, 0, 1.4],
    ["mirror", "assets/sfx/dl/glass-crack.mp3", -0.1, 0.16, 0, 0.6], ["nod", "flap-short.wav", 0, 0.14, 0], ["breath", "whoosh-rev.wav", 0, 0.1, 0, 0.6],
    ["betray", "assets/sfx/dl/boom.wav", 0.6, 0.22, 0, 1.2], ["up2", "scrape.wav", 0, 0.3, 0, 0.6],
    ["jump", "whoosh-short.mp3", 0, 0.3, 0], ["fall", "assets/sfx/dl/smash.mp3", 0, 0.4, 0, 0.8], ["fall", "thud.wav", 0.05, 0.4, 0],
    ["face", "assets/sfx/dl/step-d.wav", 0, 0.5, 0, 0.24],
    ["liveEnd", "assets/sfx/dl/switch.mp3", 0, 0.4, 0, 0.5],
    ["dawn", "assets/sfx/dl/birds.mp3", 0, 0.2, 0, "card"],
    ["nije", "assets/sfx/dl/stamp.wav", 0.05, 0.7, 0, 0.6], ["nije", "wrong.wav", 0.1, 0.16, 0, 0.6],
    ["card", "whoosh-short.mp3", 0, 0.22, 0.16], ["card", "thud.wav", 0.16, 0.2, 0],
  ],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.16, 0.0], ["capes", "whoosh-short.mp3", 0.14, 0.0], ["dings", "ting.wav", 0.07, 0.0], ["days", "assets/sfx/dl/till.wav", 0.12, 0.0],
    ["tugs", "scrape.wav", 0.16, 0.0], ["thuds", "assets/sfx/dl/punch-u3.wav", 0.5, 0.0], ["nots", "notification.mp3", 0.16, 0.0], ["chatPings", "pop.mp3", 0.06, 0.0]],
});

/* the chat: small and real (4 viewers, then 38; then the fight brings thousands, nobody tips) */
window.Z.chat = (c) => {
  const P = ["#3F7F78", "#C9803E", "#5B7BC0", "#7C5EA6", "#C8343B", "#2F8A4E", "#D9785F", "#46649F"];
  const m = (t, u, ms, k, o) => Object.assign({ t, u, m: ms, c: P[k % P.length] }, o);
  return [
    m(c.live + 0.5, "emir_07", "uživo?? 😂", 0), m(c.mama0, "mama", "jesi jeo?", 3, { mama: true }),
    m(c.defl + 0.6, "dino_bl", "sretno brate", 2),
    m(c.tip1, "selma__", "sretno", 5, { tip: "+1 KM" }), m(c.tip2, "dino_bl", "evo", 2, { tip: "+2 KM" }), m(c.tip3, "kenan.99", "😅", 4, { tip: "+0,50 KM" }),
    m(c.bored, "ajla.m", "dosadno", 6), m(c.left, "", "ajla.m je napustila lajv", 7, { sys: true }), m(c.mama2, "mama", "jesi jeo??", 3, { mama: true }),
    m(c.mama3, "mama", "sine idi spavaj", 3, { mama: true }),
    m(c.bLand + 0.1, "lejla.k", "ko je to", 3), m(c.point + 0.4, "emir_07", "???", 0),
    m(c.grab2, "haris_fade", "šta se dešava", 1), m(c.tug0 + 0.2, "selma__", "zovite nekog", 5), m(c.tug0 + 0.6, "nermin_k", "EJ", 7), m(c.lift0 + 0.1, "kenan.99", "OSTAVITE GA", 4), m(c.lift0 + 0.45, "user_8812", "snimam ovo", 2),
    m(L4(c, "e4t9") + 0.6, "dino_bl", "jel on normalan 😭", 2),
    m(c.cut0 + 0.3, "selma__", "🙏", 5), m(c.cut0 + 0.6, "lejla.k", "🙏🙏", 3), m(c.cut0 + 0.95, "ajla.m", "ne drhti brate", 6),
    m(c.harisE + 0.2, "haris_fade", "ovo je moja frizura 💀", 1),
    m(c.die + 0.15, "emir_07", "NE NE NE", 0), m(c.raise + 0.1, "kenan.99", "ONA STARA MAŠINICA", 4), m(c.fin0 + 0.5, "nermin_k", "🔥🔥🔥", 7),
    m(c.touch + 0.3, "lejla.k", "LEGENDA", 3),
    m(c.betray + 0.6, "selma__", "ŠTA", 5), m(c.up2 + 0.1, "dino_bl", "nisu valjda", 2),
    ...[["STANITE", "emir_07", 0], ["POLICIJA", "lejla.k", 3], ["TARIK", "selma__", 5], ["zovem policiju", "ajla.m", 6], ["TARIK!!!", "kenan.99", 4], ["neka neko ide dole", "user_3301", 7], ["STANITE", "mama", 3]]
      .map(([ms, u, k], i) => m(c.fall + 0.25 + i * 0.3, u, ms, k, { big: ms === ms.toUpperCase(), mama: u === "mama" })),
  ];
};
function L4(c, id) { return c["_s_" + id] ?? c.look0 - 1.6; }   // (the chat row after "Daj da ga ošišam": an approximate time, see cues)
(() => { const f = window.Z.cues; window.Z.cues = (L) => { const c = f(L); c._s_e4t9 = L.s("e4t9"); c.chatPings = window.Z.chat(c).filter((q) => !q.sys).map((q) => Math.round(q.t * 1000) / 1000); return c; }; })();

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   Sets: the basement (ep3's state) and the trg (square.js) at dawn. The live is seen THROUGH THE PHONE: a close camera on Tarik with
   the phone's frame + the chat (the POV ranges below); the other shots are close. The ceiling POV (the phone on the floor) and the
   LIVE ZAVRŠEN black are screen-fixed DOM. No idle camera drift. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, lin, inW, clamp, lerp, f1, blink, setT, setO, cam, mixC, jolt, face, whipIn, whipOut, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, PROP, S, byId } = W;
  const { LOOK, BG } = window.CAST, X = W.SETX.basement, Q = W.SETX.square;
  const SMO = (x) => x * x * (3 - 2 * x), once = (t, t0, d) => (t >= t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const shins = (x, col, y = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y + 86, 21, 10, "#1c1c1c"); }).join("");
  const css1 = (id, k, v) => { const e = typeof id === "string" ? byId(id) : id, q = "__" + k; if (e && e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const mixP = (P, Q1, q) => [lerp(P[0], Q1[0], q), lerp(P[1], Q1[1], q)];

  const HC = { x: X.CHAIR.x, y: 640, sit: 70 }, TH = { x: X.STAND.x, y: 640 }, JAR = { x: X.TOOLS.x + 86, y: X.TOOLS.top }, CLK = { x: -30, y: 60, r: 78 }, MIR = { x: X.TOOLS.x + 18, y: X.TOOLS.top };
  const MC = ["wild", "curly", "long", "short", "side"].map((h, i) => [`mc${i}`, LOOK[`mc${i}`] = { shirt: ["#5B7BC0", "#C9803E", "#6E9E55", "#7C5EA6", "#3FA37A"][i], top: "tee", acc2: ["#46649F", "#A9682E", "#5B8546", "#634A88", "#2F8A63"][i], hair: h, hairC: ["#6A4424", "#1E1A17", "#A9743C", "#2A1D15", "#3A2716"][i], skin: [S.a, S.c, S.a, S.b, S.c][i], pants: "#2B2B33", browC: ["#4A2A18", "#1E1A17", "#7A5226", "#2A1D15", "#2A1D15"][i], belt: false }]);
  const n0 = X.WIN, night = `<g id="winNight" opacity="0">${rect(n0.x0, n0.y0, n0.x1 - n0.x0, n0.y1 - n0.y0, "#1B2140")}${circ(n0.x0 + 260, n0.y0 + 40, 18, "#EFE9CF")}${circ(n0.x0 + 268, n0.y0 + 34, 16, "#1B2140")}${[[60, 30], [110, 62], [150, 22]].map(([a, b]) => circ(n0.x0 + a, n0.y0 + b, 3, "#E9E6D8")).join("")}${path(`M${n0.x0} ${n0.y1 - 34} Q${n0.x0 + 80} ${n0.y1 - 56} ${n0.x0 + 170} ${n0.y1 - 44} Q${n0.x0 + 260} ${n0.y1 - 60} ${n0.x1} ${n0.y1 - 40} V${n0.y1} H${n0.x0}Z`, "#1F3A2A")}</g>`;
  const kid = (() => { let s = P2.svg("kid", LOOK.tarikKid);
    return s.replace('class="mS"', 'class="mS" style="display:none"').replace('<g class="browN"', '<g class="browN" style="display:none"').replace('<g class="browU" opacity="0"', '<g class="browU" transform="translate(0 -5)"')
      .replace('<g class="eyesO">', '<g class="eyesO" transform="translate(-19.2 -25.4) scale(1.24)">').replace('<g class="mT" opacity="0">', '<g class="mT" transform="translate(-36 -82) scale(1.45 1.57)">'); })();
  const fxG = `${[0, 1, 2, 3, 4, 5].map((i) => `<g id="qs${i}" opacity="0">${line("M0 0 H19", "#D9822B", 5)}${line("M3 0 H15", "#FFF3C4", 1.8)}</g>`).join("")}${[0, 1, 2].map((i) => `<g id="qm${i}" opacity="0">${circ(0, 0, 15, "#77777C")}${circ(9, -8, 10, "#8E8E92")}</g>`).join("")}` +
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g id="qb${i}" opacity="0">${ell(0, 0, 13, 6, "#151210")}</g>`).join("");
  const wrap = (wid, inner) => `<div id="${wid}" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;display:none">${inner}</div>`;
  /* bad guy 2's shins on the chair (they move with the chair) */
  const B2SH = `<g id="shB" opacity="0">${[-1, 1].map((sx) => rect(HC.x + sx * 44 - 20, 560, 40, 70, "#18181B", 14) + ell(HC.x + sx * 52, 636, 32, 12, "#0B0B0C")).join("")}</g>`;
  const crack = `<g id="mirCrack" opacity="0" transform="translate(${MIR.x} ${MIR.y - 110})">${line("M2 -10 L-14 22 L-6 40 M2 -10 L22 14 L16 46 M2 -10 L-4 -46 M-14 22 L-34 30", "rgba(30,30,30,.75)", 3)}</g>`;
  const COIN = 30;
  const basement = ["basement", {
    shop: ["chair", "tools"], shopOn: () => true, tableOn: () => false, jarCap: 72,
    toolsFront: c.coins.map((_, i) => `<g id="fc${i}" opacity="0">${PROP.coin(i)}</g>`).join("") + crack,
    wallExtra: `<g id="wck">${W.clockG("wck", CLK.x, CLK.y, CLK.r, "#2F5E73")}</g>`, window: night, doorClip: true,
    door: wrap("wB1d", BG.el("b1d", "bad1", 0, 0)) + wrap("wB2d", BG.el("b2d", "bad2", 0, 0)),
    photo: `<g transform="translate(${X.PHOTO.x - 150} ${X.PHOTO.y - 150}) scale(1.85)">${kid}</g>`,
    sofa: "broken",
    chairWho: MC.map(([i]) => P2.el(i, LOOK[i], HC.x, HC.y)).join("") + P2.el("hrs", LOOK.haris, HC.x, HC.y) + wrap("wB2r", BG.el("b2r", "bad2", 0, 0)) + wrap("wB1r", BG.el("b1r", "bad1", 0, 0)),
    chairShins: `<g id="shK">${shins(HC.x, "#2B2B33")}</g>${B2SH}`,
    sheet: W.SETX.sheetSvg(HC.x, 458).replace(/flw/g, "flwB"),
    standWho: P2.el("tarH", LOOK.tarikZ, TH.x, TH.y) + svgAt(-700, -400, 1800, 1300, `<g id="jarC" opacity="0"></g>${zArm("thA", LOOK.tarik.shirt, S.b, 30)}<g id="clipH">${PROP.clippers()}</g><g id="clipD" opacity="0">${PROP.clippers()}</g><g id="trim" opacity="0">${PROP.trimmer()}</g>${zArm("thB", LOOK.tarik.shirt, S.b, 30)}${fxG}`),
  }];
  /* the trg at dawn: Tarik on the curb (bruised, the hoodie torn, the cracked phone) */
  const QT = { x: 250 };
  const curb = rect(-900, 600, 1800, 44, "#9C968C", 6) + rect(-900, 600, 1800, 10, "#B9B3A8", 4);
  const bruise = `<g id="brz">${ell(-16, 0, 17, 13, "rgba(108,60,130,.55)")}${rect(14, -26, 30, 13, "#E8C9A0", 4, 'transform="rotate(-24 29 -20)"')}${line("M22 -24 v8 M30 -27 v8 M38 -30 v8", "rgba(150,110,80,.6)", 2)}</g>`;
  const tear = path("M-30 0 l10 -12 l8 10 l9 -13 l7 12 l10 -9 l-4 22 l-36 2Z", "#5A2A10");
  const crPh = `<g id="crPh">${rect(-24, -42, 48, 84, "#141414", 9)}${rect(-20, -37, 40, 74, "#2B3B47", 5)}${line("M-12 -30 L4 -4 L-6 14 L10 34 M4 -4 L18 -14", "rgba(255,255,255,.7)", 2)}${[0, 1, 2, 3, 4].map((k) => `<g id="pn${k}" opacity="0">${rect(-17, -30 + k * 13, 34, 10, "#F2EFE6", 3)}</g>`).join("")}</g>`;
  const square = ["square", {
    chairOn: () => false, back: "", who: "", shins: "", sheet: "", front: "",
    stand: svgAt(-900, 0, 1800, 900, curb) + P2.el("tarQ", LOOK.tarikZ, QT.x, 640) + svgAt(-900, 0, 1800, 900, `<g id="tQsh">${shins(QT.x, LOOK.tarik.pants, 560)}</g><g id="tQtear">${tear}</g><g id="tQbrz">${bruise}</g>${zArm("qA", LOOK.tarik.shirt, S.b, 30)}${crPh}${zArm("qB", LOOK.tarik.shirt, S.b, 30)}`),
  }];

  /* ================= the bad guys' paths: a key = [time, x, foot y, Z]; every key is a footfall ================= */
  const TR = (i, x) => [x, 592 - 92 * i, 1130];
  const track = (K, t) => { let ki = 0; while (ki < K.length - 2 && t >= K[ki + 1][0]) ki++; const kq = clamp((t - K[ki][0]) / (K[ki + 1][0] - K[ki][0])), q = SMO(kq); return { x: lerp(K[ki][1], K[ki + 1][1], q), y: lerp(K[ki][2], K[ki + 1][2], q), Z: lerp(K[ki][3], K[ki + 1][3], q), mv: kq > 0 && kq < 1 && Math.abs(K[ki + 1][1] - K[ki][1]) + Math.abs(K[ki + 1][2] - K[ki][2]) > 2, sw: (ki % 2 ? -1 : 1) * Math.sin(Math.PI * kq), kq }; };
  const B1X = 450, B2L = -110, CH2 = 120;   /* bad1 stays right of Tarik; bad2 goes left (the jar, the chair); the chair ends at x 120 */
  const B1K = [[c.bst1 - 0.21, ...TR(5, 660)], [c.bst1, ...TR(3, 600)], [c.bst2, ...TR(2, 560)], [c.bst3, ...TR(1, 520)], [c.bst4, ...TR(0, 485)], [c.bLand, 470, 645, 1040], [c.bLand + 0.3, B1X, 640, 990],
    [c.take - 0.3, B1X, 640, 990], [c.take, 400, 640, 990], [99, 400, 640, 990]];
  const B2K = [[c.bst1, ...TR(5, 660)], [c.bst2, ...TR(3, 600)], [c.bst3, ...TR(2, 560)], [c.bst4, ...TR(1, 520)], [c.bLand, ...TR(0, 485)], [c.bLand2, 400, 645, 1040], [c.bLand2 + 0.3, 250, 640, 1000], [c.bLand2 + 0.6, 90, 640, 990], [c.bLand2 + 0.9, B2L, 640, 990],
    [c.grab2 + 0.1, B2L, 640, 990], [c.tug0 - 0.1, -10, 640, 990], [c.drop, -10, 640, 990], [c.sit2, 30, 640, 990], [c.sat - 0.1, CH2, 640, 990], [c.up2, CH2, 640, 990], [c.up2 + 0.4, 200, 640, 990], [c.fall, 330, 640, 990], [99, 330, 640, 990]];
  const placeW = (wid, Zl, C0, p, Zp) => { const r = (Zl - C0.z) / (Zp - C0.z), ox = C0.x * (1 - r), oy = C0.y * (1 - r);
    css1(wid, "transform", `translate(${f1(ox + r * p[0])}px,${f1(oy + r * p[1])}px) scale(${r.toFixed(4)})`); };
  const vis = (wid, on) => css1(wid, "display", on ? "block" : "none");
  /* the chair: [dx, dy, rot] over time (bad2 lifts it, the tug, set down at x 120, lifted again at "Nosite sve") */
  const chairAt = (t) => {
    if (t < c.grab2) return [0, 0, 0];
    const b2 = track(B2K, t);
    if (t < c.drop + 0.2) { const up = E(c.grab2, c.grab2 + 0.25, t, SMO), tg = t >= c.tug0 ? 22 * Math.sin((t - c.tug0) * 15) * (1 - E(c.lift0, c.lift0 + 0.2, t, lin)) : 0; return [b2.x + 160 - HC.x + tg, -70 * up, -6 * up + tg * 0.2]; }
    if (t < c.up2) { const dn = E(c.sit2 - 0.35, c.sit2, t, SMO); return [lerp(-10 + 160 - HC.x, CH2 - HC.x, dn), lerp(-70, 0, dn), lerp(-6, 0, dn)]; }
    const up = E(c.up2, c.up2 + 0.25, t, SMO); return [b2.x + 120 * up - HC.x + (1 - up) * 0, -80 * up, 8 * up];
  };

  /* ================= the camera ================= */
  const push = (C0, dz) => Object.assign({}, C0, { z: C0.z + dz });
  const SH = {
    jar: cam(JAR.x, JAR.y - 105, 3.2), wk: cam(75, 345, 1.4),
    pov: cam(TH.x - 10, 360, 2.8), povCut: cam(150, 380, 2.15), povWide: cam(240, 250, 1.45),
    stairs: cam(560, 330, 1.75), look: cam(190, 40, 1.65), knuck: cam(B1X + 10, 250, 2.6),
    hair: cam(170, 300, 2.25), face2: cam(CH2, 250, 3.3), mirror: cam(0, 300, 2.25),
    trg: cam(QT.x - 10, 380, 2.35),
  };
  const POV = [[c.night, c.stairs], [c.room, c.look0], [c.look1, c.knuck], [c.cut0, c.haris], [c.harisE, c.die], [c.pocket, c.fall]];
  const isPov = (t) => POV.some(([a, b]) => t >= a && t < b);
  const CUTS = [c.stairs, c.room, c.look0, c.look1, c.knuck, c.knuckE, c.haris, c.harisE, c.die, c.pocket, c.mirror - 0.3];
  function shot(t) {
    if (t < c.mont) return { s: "basement", C: whipOut(mixC(SH.jar, push(SH.jar, 22), sm(0, c.mont, t)), t, c.mont, 1, 420) };
    if (t < c.night) return { s: "basement", C: whipOut(whipIn(SH.wk, t, c.mont, 1, 420), t, c.night, 1, 520) };
    if (t < c.cuts0) return { s: "basement", C: whipIn(push(SH.pov, 26 * sm(c.night, c.cuts0, t)), t, c.night, 1, 420) };
    if (t < c.h23) return { s: "basement", C: whipIn(SH.povCut, t, c.cuts0, 1, 420) };
    if (t < c.stairs) return { s: "basement", C: push(SH.pov, 40 * sm(c.h23, c.stairs, t)) };
    if (t < c.room) return { s: "basement", C: jolt(push(SH.stairs, 18 * sm(c.stairs, c.room, t)), t, c.bLand, 0.9) };
    if (t < c.look0) { const q = E(c.lift0 - 0.1, c.lift1, t, SMO); return { s: "basement", C: jolt(jolt(mixC(SH.povWide, push(SH.povWide, 40), q), t, c.lift0, 0.8), t, c.room, 0.5) }; }
    if (t < c.look1) return { s: "basement", C: push(SH.look, 30 * sm(c.look0, c.look1, t)) };
    if (t < c.knuck) return { s: "basement", C: jolt(SH.povWide, t, c.drop + 0.2, 0.9) };
    if (t < c.knuckE) return { s: "basement", C: jolt(SH.knuck, t, c.knuck + 0.12, 0.5) };
    if (t < c.cut0) return { s: "basement", C: SH.povWide };
    if (t < c.haris) return { s: "basement", C: whipIn(SH.hair, t, c.cut0, 1, 420) };
    if (t < c.harisE) return { s: "basement", C: cam(HC.x, 300, 3.4) };
    if (t < c.die) return { s: "basement", C: push(SH.hair, 30 * sm(c.harisE, c.die, t)) };
    if (t < c.pocket) return { s: "basement", C: push(SH.face2, 26 * sm(c.die, c.pocket, t)) };
    if (t < c.mirror - 0.3) return { s: "basement", C: SH.hair };
    if (t < c.betray) return { s: "basement", C: push(SH.mirror, 22 * sm(c.mirror, c.betray, t)) };
    if (t < c.dawn) return { s: "basement", C: jolt(SH.povWide, t, c.jump + 0.1, 1.2) };
    return { s: "square", C: push(SH.trg, 40 * sm(c.dawn, c.card, t)) };
  }

  /* ================= the basement ================= */
  const clockVis = (v) => { const e = byId("wck"); if (e && e.__v !== v) { e.setAttribute("opacity", v ? 1 : 0); e.__v = v; } };
  let tarX = TH.x, tarY = 0;
  function poseBasement(t, C0) {
    W.SETX.poseTV(t); W.SETX.poseBulb(t, { state: "broken" }); W.SETX.posePhoto(t, { tilt: -10, crack: -10 });
    const mont = inW(t, c.mont, c.night), liveA = inW(t, c.night, c.cuts0), cutS = inW(t, c.cuts0, c.h23), late = t >= c.h23;
    /* the clock + the window */
    const md = mont ? clamp((t - c.mont - 0.32) / (c.mEnd - c.mont - 0.32)) * 5 : 0;
    const hr = t < c.mont ? 23.8 : mont ? 9 + (md % 1) * 15 : liveA ? 24 : cutS ? (t < c.cl2 ? 7 : t < c.cl3 ? 11 : t < c.h15 ? 13 : t < c.h22 ? 15 : 22) + 0.3 : 23 + Math.min(0.9, (t - c.h23) / 60);
    W.setA("wckh", "transform", `rotate(${f1(hr * 30)} ${CLK.x} ${CLK.y})`); W.setA("wckm", "transform", `rotate(${f1((hr % 1) * 360)} ${CLK.x} ${CLK.y})`);
    clockVis(t >= c.mont);
    setO("winNight", mont ? (md % 1 < 0.72 ? 0 : 1) : (cutS && t < c.h22) ? 0 : 1);
    /* the jar: full; the 143 land on top. bad2 takes it at grab2 (the table copy hides, his copy is drawn in jarC) */
    for (let i = 0; i < 72; i++) setO(`jarc${i}`, 1);
    c.coins.forEach((t0, i) => { const q = E(t0, t0 + 0.28, t, (x) => x * x), on = t >= t0 && t < t0 + 0.28; setO(`fc${i}`, on ? 1 : 0); if (on) setT(`fc${i}`, `translate(${f1(JAR.x - 30 + (i * 37) % 60)} ${f1(lerp(JAR.y - 420, JAR.y - 110, q))}) rotate(${f1((i % 2 ? 1 : -1) * 30 * q)})`); });
    setO("tlClip", 0); setO("tlBin", 0); setO("tlMir", 1); setO("mirCrack", t >= c.mirror - 0.3 ? 1 : 0);
    /* the jar: on the table → under bad2's arm (grab2) → on the floor beside the chair (sit2) → under his arm again (up2) */
    const b2 = track(B2K, t), b1 = track(B1K, t);
    const jarHeld = (t >= c.grab2 && t < c.sit2 - 0.2) || t >= c.up2 + 0.1, jarFloor = t >= c.sit2 - 0.2 && t < c.up2 + 0.1;
    const jarP = jarHeld ? [b2.x - 70, 470] : jarFloor ? [-120, 640] : null;
    setT("tlJar", jarP ? `translate(${f1(jarP[0])} ${f1(jarP[1])}) scale(0.62)` : `translate(${X.TOOLS.x + 86} ${X.TOOLS.top}) scale(0.62)`);
    /* the chair */
    const ch = chairAt(t), chT = `translate(${f1(ch[0])} ${f1(ch[1])}) rotate(${f1(ch[2])} ${HC.x} 560)`;
    ["chairB", "chairF", "chairShins", "sheet"].forEach((id) => setT(id, chT));
    /* who sits: the montage clients, the live-day clients, Haris (the flash), bad2 */
    const mi = mont ? Math.min(4, c.capes.filter((x) => t >= x + 0.09).length) : cutS ? (t < c.cl2 ? 0 : t < c.cl3 ? 1 : t < c.h15 ? 2 : t < c.h22 ? 3 : 4) : -1;
    let fl = 0; c.capes.concat([c.cl2, c.cl3, c.h15, c.h22]).forEach((x) => { fl = Math.max(fl, once(t, x - 0.02, 0.22)); });
    const harisOn = inW(t, c.haris, c.harisE), sitter = (mont || cutS) ? `mc${mi}` : harisOn ? "hrs" : null;
    setO("shK", sitter ? 1 : 0); setO("sheet", sitter ? 1 : 0); if (sitter) setT("sheet", `${chT} translate(0 ${f1(-235 * fl)})`);
    MC.map(([i]) => i).concat(["hrs"]).forEach((id, k) => {
      const st = { on: sitter === id, x: ch[0], sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2 + k), blink: blink(t, 0.5 + k), look: 2, head: 2, mood: k % 2 ? "flat" : "smile" };
      if (id === "hrs") Object.assign(st, { cut: 1, mood: "shock", look: -4, lookY: -6, blink: 0 });
      P2.pose(byId(id), st); });
    /* the bad guys */
    const bOn = t >= c.bst1 - 0.21 && t < c.fall + 0.1, b1Room = t >= c.bLand, b2Room = t >= c.bLand2;
    const seated = t >= c.sat - 0.12 && t < c.up2 + 0.1, sitU = E(c.sat - 0.3, c.sat, t, (x) => x * x) * (1 - E(c.up2, c.up2 + 0.25, t, SMO));
    setO("shB", seated ? 1 : 0);

    /* ---- Tarik ---- */
    let dx = 0, dy = 0;
    const liftQ = E(c.lift0, c.lift1, t, eo) * (1 - E(c.drop, c.drop + 0.2, t, (x) => x * x));
    if (inW(t, c.tug0 - 0.2, c.lift0)) dx = -30 + 10 * Math.sin((t - c.tug0) * 15);
    if (t >= c.lift0 && t < c.drop + 0.2) { dx = lerp(-30, 10, liftQ); dy = -150 * liftQ; }
    if (t >= c.drop + 0.2 && t < c.drop + 0.5) dy = 10 * once(t, c.drop + 0.2, 0.3);
    if (t >= c.sat && t < c.betray) dx = -60;
    if (t >= c.jump) { const j = E(c.jump, c.jump + 0.22, t, eo); dx = lerp(-60, 90, j); dy = -70 * Math.sin(Math.PI * j); }
    tarX = TH.x + dx; tarY = dy;
    const dangle = t >= c.lift0 && t < c.drop + 0.2;
    const th = { on: t >= c.mont, x: dx, y: dy, noL: 1, noR: 1, bob: 1.1 * Math.sin(t * 1.9 + 1), legL: dangle ? 14 * Math.sin(t * 9) : 0, legR: dangle ? -14 * Math.sin(t * 9 + 0.6) : 0, head: 0, blink: blink(t, 2.1), look: -8, lookY: 1, mood: "hopeful", bags: 0.5, lean: 0 };
    if (mont) Object.assign(th, { mood: "hopeful", look: -8, lookY: 1, bags: 0.6 });
    if (liveA) { Object.assign(th, { mood: t < c.tap + 0.15 ? "hopeful" : "cool", look: 9, lookY: 0, bags: 0.7 });   // POV: he looks into the lens (screen right = the phone)
      if (t >= c.look4) Object.assign(th, { mood: "confused", look: 7, lookY: -8 });
      if (t >= c.defl) Object.assign(th, { mood: "disappointed", look: 6, lookY: 3, head: 4, lean: -3, y: 6 }); }
    if (cutS) { Object.assign(th, { mood: "flat", look: -8, lookY: 2, bags: 0.85 });
      [c.tip1, c.tip2, c.tip3].forEach((x) => { if (inW(t, x + 0.1, x + 0.6)) Object.assign(th, { mood: "hopeful", look: 8, lookY: -2 }); });
      if (t >= c.bored) Object.assign(th, { mood: "disappointed", look: 8, lookY: 0, bags: 1 }); }
    if (late) { Object.assign(th, { mood: "dead", look: 8, lookY: 4, head: 5, bags: 1, lean: -2 });
      if (t >= c.bst1) Object.assign(th, { mood: "fear", look: 9, lookY: -3, head: 0, lean: 0 });
      if (t >= c.bLand) Object.assign(th, { mood: "terrified", look: 9, lookY: -6, wide: 1.06, blink: 0 });
      if (t >= LS("e4t7") - 0.1) Object.assign(th, { mood: "flat", look: 9, lookY: -7, wide: 1 });
      if (t >= c.carry0) Object.assign(th, { mood: "shock", look: -8, lookY: -2 });
      if (t >= c.tug0 - 0.1) Object.assign(th, { mood: "angry", look: -9, lookY: -1, lean: -6, blink: 0 });
      if (t >= c.lift0) Object.assign(th, { mood: "terrified", look: 9, lookY: -4, lean: 0 });
      if (t >= LS("e4t9") - 0.05) Object.assign(th, { mood: "hopeful", look: -9, lookY: -2, head: -6 * once(t, LS("e4t9") + 0.5, 0.45) });
      if (t >= c.look0) Object.assign(th, { mood: "nervous", look: 9 * Math.sin((t - c.look0) * 3), lookY: -5, sweat: E(c.look0, c.look1, t, lin) });
      if (t >= c.drop) Object.assign(th, { mood: "scared", look: 8, lookY: -6, sweat: 0.6 });
      if (t >= c.cut0) Object.assign(th, { mood: "nervous", look: -8, lookY: -5, sweat: 1, headX: 1.5 * Math.sin(t * 40) });
      if (t >= c.spark) Object.assign(th, { mood: "terrified", look: -8, lookY: -4, wide: 1.1 });
      if (t >= c.pocket) Object.assign(th, { mood: "suspicious", look: 2, lookY: 6, wide: 1, headX: 0 });
      if (t >= c.raise) Object.assign(th, { mood: "cool", look: -6, lookY: -4, sweat: 0.5 });
      if (t >= c.mirror) Object.assign(th, { mood: "nervous", look: -9, lookY: -3, sweat: 0.6 });
      if (t >= c.breath) Object.assign(th, { mood: "smile", look: -6, lookY: -2, sweat: 0, y: -6 * once(t, c.breath, 0.5) });
      if (t >= c.betray + 0.15) Object.assign(th, { mood: "shock", look: 9, lookY: -6 });
      if (t >= c.take) Object.assign(th, { mood: "angry", look: 9, lookY: -6, blink: 0 }); }
    if (t >= c.lift0 && t < c.drop + 0.5) th.y = dy;
    P2.pose(byId("tarH"), th);

    /* ---- his hands: left = the clippers (then the dead ones fall, then the old trimmer), right = the tap, the chair, the pocket ---- */
    const sL = shoulder(TH.x, TH.y, 1, th, 0), sR = shoulder(TH.x, TH.y, 1, th, 1);
    const clientHead = [HC.x + 76, 640 - 432 + 70 + 106 - 56];
    const b2Head = [CH2 + ch[0] - (CH2 - HC.x) + 10, 205];   // the flat-top of the seated bad2 (screen side toward Tarik)
    const shake = t >= c.cut0 && t < c.die ? 1 : t >= c.fin0 ? 0.2 : 0;
    let A = [sL[0] - 14, sL[1] + 114], holdA = t >= c.mont && t < c.die + 0.05, trimA = false;
    if (mont) A = [HC.x + 136, 372];
    if (cutS && fl < 0.05) A = [clientHead[0] + 10 * Math.sin(t * 26), clientHead[1] + 34 * Math.sin(t * 13)];
    if (inW(t, c.tug0 - 0.1, c.lift0)) A = [HC.x + ch[0] + 86, 330 + ch[1]];
    if (t >= c.lift0 && t < c.drop + 0.2) A = [sL[0] - 30 + 10 * Math.sin(t * 8), sL[1] + 90];
    if (t >= c.cut0 && t < c.die + 0.05) { const x0 = t < c.die - 0.3 ? b2Head[0] + 20 + 40 * Math.sin(t * 5) : b2Head[0] + 10; A = [x0 + 7 * shake * Math.sin(t * 61), b2Head[1] + 6 * shake * Math.sin(t * 47)]; }
    if (t >= c.die + 0.05 && t < c.raise) { const pull = E(c.die + 0.1, c.die + 0.4, t, SMO); A = mixP([b2Head[0] + 10, b2Head[1]], [sL[0] - 20, sL[1] + 100], pull); holdA = t < c.turnE; }
    if (t >= c.raise) { trimA = true; A = t < c.fin0 ? mixP([sL[0] - 10, sL[1] + 120], [sL[0] - 30, sL[1] - 120], E(c.raise, c.raise + 0.25, t, eo)) : [b2Head[0] - 10 + 50 * Math.sin(t * 7) + 2 * Math.sin(t * 50), b2Head[1] + 6 * Math.sin(t * 13)]; if (t >= c.mirror - 0.3) { trimA = t < c.betray; A = [sL[0] - 14, sL[1] + 114]; } }
    if (t >= c.take) { trimA = true; A = mixP([sL[0] - 14, sL[1] + 114], [sL[0] + 40, sL[1] - 60], E(c.take, c.jump, t, SMO)); }
    A = drawArm("thA", sL, A, 0, { off: t < c.mont, need: 130, reach: 236 });
    const buzz = (cutS && fl < 0.05) || (t >= c.cut0 && t < c.die) || (t >= c.fin0 && t < c.mirror - 0.3);
    setO("clipH", holdA ? 1 : 0); setT("clipH", `translate(${f1(A[0] + (buzz ? 1.6 * Math.sin(t * 160) : 0))} ${f1(A[1] - 26)}) rotate(${f1(t >= c.die ? 8 : -14)})`);
    setO("trim", trimA ? 1 : 0); setT("trim", `translate(${f1(A[0] + (buzz ? 1.2 * Math.sin(t * 170) : 0))} ${f1(A[1] - 22)}) rotate(${f1(t < c.fin0 ? 0 : -16)}) scale(${f1(t < c.fin0 ? 1.25 : 1)})`);
    /* the dead clippers drop to the floor when the trimmer comes out */
    const fallU = E(c.turnE, c.turnE + 0.28, t, (x) => x * x), dropP = [sL[0] - 30, sL[1] + 110];
    setO("clipD", t >= c.turnE && t < c.betray ? 1 : 0); setT("clipD", `translate(${f1(dropP[0] - 30 * fallU)} ${f1(lerp(dropP[1], 626, fallU))}) rotate(${f1(lerp(8, 92, fallU))})`);
    /* sparks + smoke at the blade (the die) */
    const bx = A[0] - 2, bY = A[1] - 80;
    for (let i = 0; i < 6; i++) { const u = (t - c.spark - 0.02 - i * 0.05) / 0.2, v = u >= 0 && u < 1; setO(`qs${i}`, v ? (u < 0.6 ? 1 : (1 - u) / 0.4) : 0); if (v) setT(`qs${i}`, `translate(${f1(bx + Math.cos(-1.25 + 1.5 * hsh(i, 3)) * (14 + 40 * u))} ${f1(bY + Math.sin(-1.25 + 1.5 * hsh(i, 3)) * (14 + 40 * u) + 16 * u * u)})`); }
    for (let i = 0; i < 3; i++) { const u = (t - c.die + 0.05 - i * 0.16) / 0.8, v = u >= 0 && u < 1; setO(`qm${i}`, v ? 0.7 * Math.min(1, 5 * u) * (1 - u) : 0); if (v) setT(`qm${i}`, `translate(${f1(bx + 14 + 12 * Math.sin(u * 5 + i))} ${f1(bY - 12 - 80 * u)}) scale(${f1(0.5 + 0.8 * u)})`); }
    /* the clippings (only while the flat-top is being cut) */
    const hairing = (t >= c.cut0 + 0.2 && t < c.die) || (t >= c.fin0 && t < c.mirror - 0.3);
    for (let i = 0; i < 8; i++) { const u = ((t * 2.6 + i / 8) % 1 + 1) % 1, sx = (i % 2 ? 1 : -1) * (20 + 12 * i); setO(`qb${i}`, hairing ? 1 : 0); if (hairing) setT(`qb${i}`, `translate(${f1(b2Head[0] - 20 + sx * (0.6 + 0.6 * u))} ${f1(b2Head[1] - 10 - 30 * u + 300 * u * u)}) rotate(${f1(160 * u)})`); }

    let B = [sR[0] + 14, sR[1] + 114];
    if (liveA) { const r = E(c.tap - 0.32, c.tap - 0.06, t, SMO) * (1 - E(c.tap + 0.22, c.tap + 0.48, t, SMO)); B = mixP(B, [sR[0] + 150, sR[1] - 40], r); }
    if (inW(t, c.tug0 - 0.1, c.lift0)) B = [HC.x + ch[0] + 92, 400 + ch[1]];
    if (t >= c.lift0 && t < c.drop + 0.2) B = [sR[0] + 40 + 10 * Math.sin(t * 8 + 1), sR[1] + 90];
    if (inW(t, c.pocket, c.raise + 0.1)) { const dig = E(c.pocket, c.pocket + 0.15, t, SMO); B = mixP(B, [TH.x + dx + 6, 520 + dy + 6 * Math.sin(t * 30)], dig); }
    if (t >= c.raise && t < c.fin0) B = mixP([TH.x + dx + 6, 520], [sL[0] - 20, sL[1] - 110], E(c.raise, c.raise + 0.25, t, eo));
    if (t >= c.jump) B = [sR[0] + 60, sR[1] - 50];
    B = drawArm("thB", sR, B, 1, { off: t < c.mont || mont, need: 130, reach: 236 });

    /* bad guy 1 (bald): down, to x 450; points at the phone; lifts Tarik by the hoodie; the look; the knuckles; "Dobro je."; "Nosite sve." */
    const lc = (P) => [P[0] - (b1.x - 170), P[1] - (b1.y - 810)];   // world → his box
    const b1St = { on: true, tt: t, bob: b1.mv ? 0 : 1.3 * Math.sin(t * 1.8), legL: b1.mv ? 15 * b1.sw : 0, legR: b1.mv ? -15 * b1.sw : 0, y: b1.mv ? -14 * Math.abs(Math.sin(Math.PI * b1.kq)) : 0, head: t >= c.bLand ? -5 : 0, headX: t >= c.bLand ? -6 : 0 };
    if (inW(t, c.point - 0.15, c.carry0)) b1St.handR = mixP([296, 520], [330, 330], E(c.point - 0.15, c.point + 0.1, t, eo));
    if (inW(t, c.lift0 - 0.3, c.drop + 0.15)) { const reach = E(c.lift0 - 0.3, c.lift0, t, SMO); b1St.handL = mixP([44, 520], lc([TH.x + dx + 4, 410 + dy]), reach); b1St.lean = -4 * reach; }
    if (inW(t, c.look0, c.look1)) { const q = E(c.look0 + 0.05, c.look0 + 0.35, t, SMO) * (1 - E(c.look1 - 0.35, c.look1 - 0.05, t, SMO)); b1St.head = -5 - 9 * q; b1St.headX = -6 - 10 * q; }
    if (inW(t, c.knuck - 0.1, c.knuckE + 0.2)) { b1St.handL = [150, 400 + 4 * once(t, c.knuck + 0.12, 0.1)]; b1St.handR = [196, 404 + 4 * once(t, c.knuck + 0.36, 0.1)]; }
    if (t >= c.take - 0.2) { const g = E(c.take - 0.2, c.take + 0.1, t, SMO); b1St.handL = mixP([44, 520], lc([sL[0] + 40, sL[1] - 60]), g); }
    if (t >= c.jump) { b1St.lean = -8; b1St.headX = -14; }
    vis("wB1d", bOn && !b1Room); vis("wB1r", bOn && b1Room);
    if (bOn) { placeW(b1Room ? "wB1r" : "wB1d", b1Room ? 990 : 1062, C0, [b1.x, b1.y], b1.Z); BG.pose(byId(b1Room ? "b1r" : "b1d"), b1St); }
    /* bad guy 2 (flat-top, no lines): to the table, the jar + the chair, the tug, the look, sits, the haircut, the head turn, the mirror, the nod */
    const lc2 = (P) => [P[0] - (b2.x - 170), P[1] - (b2.y - 810)];
    const tR = t < c.cut0 + 0.2 ? 1 : 1 - E(c.cut0 + 0.2, c.die - 0.1, t, lin), tL = t < c.fin0 ? 1 : 1 - E(c.fin0 + 0.1, c.mirror - 0.5, t, lin);
    const b2St = { on: true, tt: t + 1.3, bob: b2.mv ? 0 : 1.3 * Math.sin(t * 1.7 + 1), legL: b2.mv ? 15 * b2.sw : 0, legR: b2.mv ? -15 * b2.sw : 0, y: b2.mv ? -14 * Math.abs(Math.sin(Math.PI * b2.kq)) : 0, head: 0, sit: 300 * sitU, tuftL: tL, tuftR: tR };
    if ((t >= c.grab2 - 0.1 && t < c.sit2) || t >= c.up2) { b2St.handR = lc2([HC.x + ch[0] - 80, 340 + ch[1]]); b2St.handL = lc2([b2.x - 60, 470]); }
    if (inW(t, c.look0, c.look1)) { const q = E(c.look0 + 0.05, c.look0 + 0.35, t, SMO) * (1 - E(c.look1 - 0.35, c.look1 - 0.05, t, SMO)); b2St.head = 9 * q; b2St.headX = 10 * q; }
    if (seated) { b2St.sit = 300 * sitU; if (t >= c.turn) { const q = E(c.turn, c.turnE, t, (x) => x * x * (3 - 2 * x)); b2St.head = 14 * q * (1 - E(c.mirror - 0.3, c.mirror, t, SMO)); b2St.headX = 12 * q * (1 - E(c.mirror - 0.3, c.mirror, t, SMO)); }
      if (t >= c.mirror - 0.3) { b2St.head = -10; b2St.headX = -12; }
      if (t >= c.touch) b2St.handL = mixP([44, 520 - 300 * sitU], [92, 150 - 0], E(c.touch, c.touch + 0.3, t, SMO) * (1 - E(c.nod - 0.05, c.nod + 0.25, t, SMO)));
      if (t >= c.nod) { b2St.headY = 8 * once(t, c.nod, 0.3) + 6 * once(t, c.nod + 0.3, 0.3); b2St.head = -4; b2St.headX = -4; } }
    vis("wB2d", bOn && !b2Room); vis("wB2r", bOn && b2Room && !harisOn); if (harisOn) setO("shB", 0);
    if (bOn) { placeW(b2Room ? "wB2r" : "wB2d", b2Room ? 990 : 1062, C0, [b2.x, b2.y], b2.Z); BG.pose(byId(b2Room ? "b2r" : "b2d"), b2St); }
    W.SETX.poseDoorClip(C0, !(bOn && (b1.Z > 1050 || b2.Z > 1050)));
  }

  /* ================= the trg at dawn ================= */
  function poseSq(t) {
    const st = { on: true, sit: 118, noLegs: 1, noL: 1, noR: 1, bob: 1.2 * Math.sin(t * 1.4), blink: blink(t, 1.3), look: 2, lookY: 8, head: 4, mood: "disappointed", bags: 1, lean: 3 };
    if (t >= c.nots[1]) Object.assign(st, { mood: "flat", look: 0, lookY: 9, head: 2 });
    if (t >= c.lookUp) Object.assign(st, { mood: "angry", look: 0, lookY: 0, head: 0, lean: 0, blink: 0 });
    P2.pose(byId("tarQ"), st);
    const hy = 640 - 432 + 106 + 118 - 4;   // his head (sat on the curb)
    setT("tQbrz", `translate(${QT.x + 14} ${hy - 4})`); setT("tQtear", `translate(${QT.x + 30} ${hy + 150})`);
    const sL = shoulder(QT.x, 640, 1, st, 0), sR = shoulder(QT.x, 640, 1, st, 1), ph = [QT.x + 8, hy + 190];
    drawArm("qA", sL, [ph[0] - 22, ph[1] + 20], 0, { need: 120, reach: 212 }); drawArm("qB", sR, [ph[0] + 24, ph[1] + 22], 1, { need: 120, reach: 212 });
    setT("crPh", `translate(${ph[0]} ${ph[1]}) rotate(-8) scale(1.2)`);
    c.nots.forEach((x, k) => { if (k < 5) setO(`pn${k}`, t >= x ? 1 : 0); });
  }

  /* ================= bubbles (dialogue only) ================= */
  const Bb = (id, who, lines, end, o) => Object.assign({ who, a: LS(id) - 0.05, b: Math.min(LE(id) + 0.15, end - 0.02), lines, at: LS(id) + 0.3 }, o);
  const bubbles = [
    Bb("e4t1", "tar", ["Dvadeset četiri sata.", "Ne spavam."], LS("e4n6")), Bb("e4t6", "tar", ["Neću stići."], c.stairs),
    Bb("e4b4", "b1", ["Ugasi to."], LS("e4t7") - 0.05, { top: 470 }), Bb("e4t7", "tar", ["Ne."], c.carry0 + 0.4), Bb("e4t8", "tar", ["Ostavi to!"], c.lift0 + 0.3),
    Bb("e4t9", "tar", ["Daj da ga ošišam."], c.look0), Bb("e4b5", "b1", ["Ako valja, sedmica.", "Ako ne…"], c.knuck, { top: 470 }),
    Bb("e4b6", "b1", ["Dobro je."], c.betray - 0.1, { top: 470 }), Bb("e4b7", "b1", ["Nosite sve."], c.jump, { top: 470 }), Bb("e4b8", "b1", ["Lajv je gotov."], c.liveEnd, { top: 1240 }),
  ];
  const heads = {
    tar: () => ({ Zl: 985, x: tarX, y: TH.y - 432 + 26 + tarY }),
    b1: (t) => { const p = track(B1K, t); return { Zl: Math.min(p.Z, 990), x: p.x, y: p.y - 810 + 50 }; },
  };

  /* ================= screen-fixed DOM: the phone's frame (POV), the ceiling (the phone on the floor), LIVE ZAVRŠEN, the dawn tint ================= */
  let D = {};
  function init() {
    const bub = byId("bub");
    const head1 = BG.el("b1top", "bad1", 170, 810);
    bub.insertAdjacentHTML("beforebegin", `
      <div id="dawn" data-layout-ignore style="position:absolute;inset:0;z-index:49;pointer-events:none;opacity:0;background:linear-gradient(180deg,rgba(255,160,120,.34),rgba(255,200,150,.12) 45%,rgba(40,50,110,.18))"></div>
      <div id="ceil" data-layout-ignore style="position:absolute;inset:0;z-index:50;overflow:hidden;display:none;background:#3A302A">
        <div id="ceilIn" style="position:absolute;left:-200px;top:-200px;width:1480px;height:2320px;transform-origin:740px 1160px">
          <svg width="1480" height="2320" viewBox="-200 -200 1480 2320" style="position:absolute;left:0;top:0">
            ${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="-200" y="${-200 + k * 340}" width="1480" height="300" fill="${k % 2 ? "#4A3C33" : "#433730"}"/><rect x="-200" y="${100 + k * 340}" width="1480" height="40" fill="#2C241F"/>`).join("")}
            <g id="cBulb"><line x1="540" y1="-200" x2="540" y2="700" stroke="#1E1A17" stroke-width="10"/><rect x="510" y="690" width="60" height="70" rx="10" fill="#7A7F86"/><path d="M505 760 h70 l-10 60 l-12 -24 l-12 30 l-10 -34 l-12 28Z" fill="#CFE6EE" opacity=".8"/></g>
          </svg>
          <div id="ceilFace" style="position:absolute;left:0;top:0;width:1480px;height:2320px;display:none"><div style="position:absolute;left:740px;top:1160px;width:0;height:0"><div id="ceilFaceS" style="position:absolute;left:0;top:0;transform-origin:0 0">${head1.replace('class="pp bg"', 'class="pp bg" style="position:absolute;left:-170px;top:-196px"').replace(/style="left:[^"]*"/, 'style="position:absolute;left:-170px;top:-196px;width:340px;height:820px"')}</div></div></div>
        </div>
        <div id="ceilFlash" style="position:absolute;inset:0;background:#fff;opacity:0"></div>
      </div>
      <div id="povf" data-layout-ignore style="position:absolute;inset:0;z-index:52;pointer-events:none;opacity:0;border:22px solid #0b0b0b;border-radius:78px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.10),inset 0 0 80px rgba(0,0,0,.25)"></div>
      <div id="lvEnd" data-layout-ignore style="position:absolute;inset:0;z-index:58;visibility:hidden;background:#070708;color:#F2EFE6;text-align:center;font-family:'Plus Jakarta Sans',sans-serif">
        <div style="position:absolute;left:0;right:0;top:780px;font:800 92px/1 'Plus Jakarta Sans';letter-spacing:2px">LIVE ZAVRŠEN</div>
        <div style="position:absolute;left:0;right:0;top:910px;font:700 50px/1 'Plus Jakarta Sans';color:rgba(242,239,230,.7)"><span style="letter-spacing:-.04em">41.200</span> gledalaca</div></div>
      <div id="flashH" data-layout-ignore style="position:absolute;inset:0;z-index:51;pointer-events:none;opacity:0;background:#FFF6DE;mix-blend-mode:screen"></div>`);
    BG.pose(byId("b1top"), { on: true });
    ["dawn", "ceil", "ceilIn", "cBulb", "ceilFace", "ceilFaceS", "ceilFlash", "povf", "lvEnd", "flashH"].forEach((k) => { D[k] = byId(k); });
    window.__frameHooks = (window.__frameHooks || []).concat([poseDom]);
  }
  function poseDom(t) {
    css1(D.povf, "opacity", isPov(t) || inW(t, c.fall, c.liveEnd) ? "1" : "0");
    css1(D.dawn, "opacity", t >= c.dawn ? "1" : "0");
    css1(D.lvEnd, "visibility", inW(t, c.liveEnd, c.dawn) ? "visible" : "hidden");
    /* the Haris flash: warm, 0.4 s, a white pop in and out */
    css1(D.flashH, "opacity", (0.85 * Math.max(once(t, c.haris - 0.06, 0.14), once(t, c.harisE - 0.06, 0.14))).toFixed(2));
    css1("cam", "filter", inW(t, c.haris, c.harisE) ? "sepia(.55) saturate(1.2) contrast(1.05)" : "none");
    const on = inW(t, c.fall, c.liveEnd); css1(D.ceil, "display", on ? "block" : "none"); if (!on) return;   /* display, not visibility: the figure inside sets its own visibility */
    /* the phone tumbles onto its back (0.25 s), then lies still; every thud shakes it; the bulb swings */
    const tu = E(c.fall, c.fall + 0.28, t, (x) => 1 - Math.pow(1 - x, 3)); let sx = 0, sy = 0;
    c.thuds.forEach((x) => { const q = once(t, x, 0.16); sx += 26 * q * Math.sin(x * 50); sy += 30 * q; });
    css1(D.ceilIn, "transform", `translate(${f1(sx)}px,${f1(sy)}px) rotate(${f1(-70 * (1 - tu) + 4)}deg) scale(${(1.25 - 0.25 * tu).toFixed(3)})`);
    const sw = 16 * Math.sin((t - c.fall) * 4.2) * Math.exp(-(t - c.fall) * 0.4) + c.thuds.reduce((a, x) => a + 6 * once(t, x, 0.5), 0);
    D.cBulb.setAttribute("transform", `rotate(${f1(sw)} 540 -200)`);
    css1(D.ceilFlash, "opacity", (0.6 * Math.max(...c.thuds.map((x) => once(t, x, 0.08)))).toFixed(2));
    /* bad1's face over the phone, from above: it slides in, fills the screen; his hand comes down at the end */
    const fq = E(c.face, c.face + 0.4, t, eo); css1(D.ceilFace, "display", t >= c.face ? "block" : "none");
    css1(D.ceilFaceS, "transform", `translate(${f1(-40)}px,${f1(-260 + 900 * (1 - fq) - 120 * E(c.liveEnd - 0.35, c.liveEnd, t, (x) => x * x))}px) rotate(180deg) scale(${(3.2 + 1.2 * E(c.liveEnd - 0.35, c.liveEnd, t, (x) => x * x)).toFixed(3)})`);
  }

  return { sets: [basement, square], shot, sharp: CUTS.map((x) => [x - 0.02, x + 0.2]), bubbles, heads, init, pose: { basement: poseBasement, square: poseSq } };
};

/* ================================================================ PART 3: THE DOM LAYER (the counter, the live chat, the stamps, the end card) ================================================================ */
window.Z.film = function (tl) {
  const Z = window.Z, c = Z.T.cues, S = Z.series, M = Z.money, L = S.labels, IR = { immediateRender: false };
  const day = (n) => ["day", L.day, `${n}/${S.days}`], debt = (n, lab = L.debt) => ["debt", lab, `${HUD.fmt(n)} KM`], view = (n) => ["view", "UŽIVO", HUD.fmt(n)];
  const daySet = (t, a, b) => HUD.count(tl, t - 0.012, "day", a, b, 0.01, L.day, `/${S.days}`);
  const dcount = (t, a, b, d = 0.45, lab = L.debt) => HUD.count(tl, t, "debt", a, b, d, lab);
  const vcount = (t, a, b, d = 0.4) => HUD.count(tl, t, "view", a, b, d, "UŽIVO", "");
  const pop = (t) => { tl.fromTo("#hudbar", { scale: 1 }, { scale: 1.14, duration: 0.07, ease: "power2.out", ...IR }, t); tl.fromTo("#hudbar", { scale: 1.14 }, { scale: 1, duration: 0.2, ease: "back.out(2.4)", ...IR }, t + 0.07); };
  HUD.whole = true;
  HUD.mount();
  document.head.appendChild(Object.assign(document.createElement("style"), { textContent: `#lvV,#lvT{display:none!important} #lvK{top:404px!important}` }));
  HUD.recap2(tl, c.rec, c.recOut, Object.assign({ stampAt: c.stamp }, Z.recap));
  HUD.bar(tl, c.hud, [day(8), debt(M.d0)]); HUD.count(tl, c.hud, "debt", M.d0 - 0.001, M.d0, 0.01, L.debt); HUD.count(tl, c.hud, "day", 7.999, 8, 0.01, L.day, `/${S.days}`);
  dcount(c.coin0 + 0.28, M.d0, M.tips, c.coin1 - c.coin0);
  c.days.forEach((t, k) => { daySet(t, 8 + k, 9 + k); dcount(t + 0.04, M.tips - 400 * k, M.tips - 400 * (k + 1), 0.3); });
  daySet(c.d14, 13, 14);
  /* the live: + the viewers cell (one clean bar) */
  HUD.barSwap(tl, c.live - 0.02, [day(14), debt(M.d14), view(4)]); vcount(c.live + 0.06, 0, 4, 0.3);
  tl.fromTo("#hc-view", { scale: 1 }, { keyframes: [{ scale: 1.35 }, { scale: 1 }], duration: 0.4, ease: "none", ...IR }, c.look4 + 0.15);
  /* the day: cuts (42 × 10) + small tips → 2.400 left at 23:00 */
  dcount(c.cuts0 + 0.2, M.d14, 2780, 1.2); dcount(c.tip2, 2780, 2640, 1.0); dcount(c.h15, 2640, 2470, 0.8); dcount(c.h22, 2470, M.fali, 0.5);
  vcount(c.h15, 4, 38, 0.35); vcount(c.left, 38, 31, 0.3); vcount(c.h22, 31, 40, 0.3);
  pop(c.h23); dcount(c.h23 + 0.07, M.fali, M.fali, 0.01, "FALI");
  /* the fight: thousands come to watch, nobody tips */
  vcount(c.grab2, 40, 3000, c.lift1 - c.grab2); vcount(c.fall + 0.2, 3000, 41200, c.liveEnd - c.fall - 0.4);
  tl.fromTo("#hudbar", { opacity: 1 }, { opacity: 0, duration: 0.05, ...IR }, c.liveEnd);
  /* dawn: DAN 15/14 · DUG 2.400 KM · NIJE VRAĆENO */
  HUD.bar(tl, c.dawn + 0.35, [day(15), debt(M.fali)]); daySet(c.dawn + 0.37, 15, 15); dcount(c.dawn + 0.37, M.fali, M.fali, 0.01);
  const root = document.getElementById("root");
  root.insertAdjacentHTML("beforeend", `<div id="nije" data-layout-ignore style="position:absolute;left:0;right:0;top:660px;z-index:61;text-align:center;pointer-events:none"><span id="nijeS" style="display:inline-block;padding:16px 34px;border:10px solid #C8343B;border-radius:28px;color:#C8343B;background:rgba(251,248,240,.92);font:800 92px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px;opacity:0;box-shadow:0 20px 50px rgba(0,0,0,.35)">NIJE VRAĆENO</span></div>`);
  tl.set("#nijeS", { opacity: 0, scale: 2.8, rotation: -16 }, 0); tl.set("#nijeS", { opacity: 1 }, c.nije);
  tl.fromTo("#nijeS", { scale: 2.8, rotation: -16 }, { scale: 1, rotation: -6, duration: 0.14, ease: "power3.in", ...IR }, c.nije);
  tl.fromTo("#cam", { x: 0, y: 0 }, { keyframes: [{ x: -18, y: 11 }, { x: 14, y: -12 }, { x: -9, y: 7 }, { x: 4, y: -3 }, { x: 0, y: 0 }], duration: 0.3, ease: "none", ...IR }, c.nije + 0.14);
  tl.fromTo("#nijeS", { opacity: 1 }, { opacity: 0, duration: 0.2, ...IR }, c.card);
  /* the live overlay (chat + LIVE + the clock): only through the phone; hidden in the close shots */
  const HIDE = [[c.stairs, c.room], [c.look0, c.look1], [c.knuck, c.cut0 - 0.05], [c.haris, c.harisE], [c.die, c.pocket], [c.liveEnd, 999]];
  LiveHUD.mount({ on: [c.live, c.liveEnd], viewers: [[0, 0]], tips: [[0, 0]], hearts: [[c.live, 0], [c.fin0, 2.5], [c.betray, 0]],
    clock: [[c.live, "00:00"], [c.cuts0, "07:00"], [c.cl2, "11:00"], [c.cl3, "13:00"], [c.h15, "15:00"], [c.h22, "22:00"], [c.h23, "23:00"], [c.cut0, "23:40"], [c.fall, "23:52"]],
    msgs: Z.chat(c), hide: HIDE });
  /* the end card: KRAJ SEZONE 1 */
  root.insertAdjacentHTML("beforeend", `<div id="endg" data-layout-ignore style="position:absolute;inset:0;z-index:70;opacity:0;pointer-events:none;background:rgba(11,11,11,.5);-webkit-backdrop-filter:blur(22px) saturate(.85);backdrop-filter:blur(22px) saturate(.85)"></div>
    <div id="endc" data-layout-ignore style="position:absolute;left:0;right:0;top:0;height:1920px;z-index:71;opacity:0;pointer-events:none;text-align:center;color:#F2EFE6;font-family:'Plus Jakarta Sans',sans-serif">
      <div style="position:absolute;left:0;right:0;top:470px;font:800 64px/1 'Plus Jakarta Sans';letter-spacing:4px;color:#E7C266;text-shadow:0 4px 20px rgba(0,0,0,.5)">KRAJ SEZONE 1</div>
      <div style="position:absolute;left:100px;width:880px;top:590px;border-radius:34px;background:#FBF8F0;color:#141414;border:6px solid #141414;box-shadow:10px 10px 0 #141414;padding:40px 44px;box-sizing:border-box;font:800 72px/1.08 'Plus Jakarta Sans';letter-spacing:-2px">Kako da im se Tarik osveti?</div>
      <div style="position:absolute;left:108px;right:108px;top:930px;font:800 52px/1.2 'Plus Jakarta Sans';letter-spacing:-.6px;color:#F2EFE6;text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)">Napiši u komentar.</div>
      <div style="position:absolute;left:108px;right:108px;top:1030px;font:700 44px/1.25 'Plus Jakarta Sans';letter-spacing:-.4px;color:#E7C266;text-wrap:balance;text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)">Ako bude dovoljno komentara, ide sezona 2.</div></div>`);
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.card);
  tl.fromTo("#endc", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.card + 0.2);
  tl.fromTo("#hudbar", { opacity: 1 }, { opacity: 0, duration: 0.2, ...IR }, c.card);
};
