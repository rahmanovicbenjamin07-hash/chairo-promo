/* episodes/ep3.js: "Vrati reket" · PART 3 "Na trgu" (the owner-LOCKED script: episodes/ep3-SCRIPT.md, 2026-12-17).
   Ep2's vote: B won ("Radi od 7 do ponoći"), 67 %; 60 comments = 60 KM bakšiš OFF the debt.
   Part 1 (node + browser): the lines, the music stops, the cues, the sfx. Part 2 (browser): the picture (Z.picture). Part 3: the DOM layer (Z.film). */
Object.assign(window.Z, {
  /* r8 (owner: "its good generate voices"): every line plays its ElevenLabs eleven_v4 take (assets/vo-takes/raw/e3*.mp3, texts + tags in raw/prompts.json,
     tools/v7-pick.mjs copies them). The edge stand-ins stay on disk: to hear one again, put it in the map, e.g. map: { e3n1: "edge/e3n1-v3" }. */
  voice: Object.assign({}, window.Z.voice, { tempo: Object.assign({}, window.Z.voice.tempo, { guy: 1.12, client: 1.12 }), map: {} }),
  vo: [
    { id: "e3n1", who: "tarikN", gap: 0.22, say: "Vi ste izabrali. I ostavili šezdeset maraka bakšiša.", squeeze: { maxPause: 0.6, keep: 0.5 } },
    { id: "e3n2", who: "tarikN", gap: 0.15, say: "Radiš od sedam do ponoći. Samo što niko ne dolazi.", squeeze: { maxPause: 0.2, keep: 0.16, tail: 0.1 } },
    { id: "e3n3", who: "tarikN", gap: 0.08, say: "Pa izneseš stolicu na trg i šišaš prvog lika džaba.", to: 3.58 },
    { id: "e3g1", who: "guy", gap: 0.15, say: "Koliko dugo šišaš?", squeeze: { tail: 0.12 }, tail: 0.12, fade: [null, 0.03] },   // r11 (owner: "cut off before he finishes"): tools/e3g1-join.py → raw/e3g1-slob-join3.mp3, the whole final "š" + its decay
    { id: "e3t1", who: "tarik", gap: 0.2, say: "Šesti dan." },
    /* the break lives in this gap: sparks, the buzz chokes and dies, he pulls the clippers down to himself, the smack */
    /* v5: the swear he never finishes: the take says "A jebem ti."; the build cuts it inside the closure of the "b" (before its release), the smack lands on the cut */
    { id: "e3t7", who: "tarik", gap: 0.83, say: "A jeb…", speak: "A jebem ti", from: 0.12, to: 0.75, tail: 0.08, fade: [null, 0.04], noEq: true, squeeze: false },   // r10b: no voiceEq here (its +3 dB at 3.8 kHz lifts the breath in this half): raw/e3t76-evoga.mp3, the first half of ONE take with "Evo ga."; cut inside the b closure (raw 0.70-0.81)
    { id: "e3t6", who: "tarik", gap: 0.3, say: "Evo ga.", from: 1.86, to: 2.5, tempo: 1.0, fadeUnder: { word: "ga", off: -0.02, len: 0.08, db: 10 }, squeeze: false },   // r10b (owner: "evo ga", finally / bored / annoyed): the second half of the same take, falling pitch; tempo 1.0 keeps it drawn out; the trailing "ga" is lifted (fadeUnder with + dB)
    { id: "e3n4", who: "tarikN", gap: 0.52, say: "Otišao si viralno! Trista hiljada pregleda!", squeeze: { maxPause: 0.14, keep: 0.1 } },
    { id: "e3n6", who: "tarikN", gap: 0.12, say: "Odmah si dobio sumnjivu poruku za sponzorstvo." },
    { id: "e3t2", who: "tarik", gap: 0.18, say: "Ne mogu reklamirat prevaru." },
    { id: "e3n7", who: "tarikN", gap: 0.3, say: "Sutradan te svi zovu. Cijeli dan.", squeeze: { maxPause: 0.16, keep: 0.12 } },
    { id: "e3k3", who: "client", gap: 0.8, say: "Brate, šišaš mene ili telefon?", speak: "Brate, šišaš mene ili telefon?" },
    { id: "e3n8", who: "tarikN", gap: 0.2, say: "Ne može ovako. Ubacio si aplikaciju, i stavio si da je poslije devet sve duplo skuplje.", speak: "Ne može ovako. Ubacio si aplikaciju i stavio si da je poslije devet sve duplo skuplje.", tempo: 1.15, squeeze: { maxPause: 0.14, keep: 0.3 } },   // v4: a breath after "Ne može ovako." and a slightly calmer pace: the app beat is ~1 s longer
    /* +10, +10, the clock passes 21:00; the line lands on +20, +20 and the bar jump */
    { id: "e3n9", who: "tarikN", gap: 2.15, say: "Četiristo maraka za jedan dan.", to: 2.58 },
    { id: "e3b1", who: "bad1", gap: 1.1, say: "Gledali smo video." },
    { id: "e3t5", who: "tarik", gap: 0.3, say: "…Hvala?", speak: "Hvala?", from: 0.84 },
    { id: "e3b2", who: "bad1", gap: 0.3, say: "Još šest dana.", to: 1.84 },
    { id: "e3cta", who: "tarikN", gap: 0.66, say: "Zarađuješ četiristo na dan, a treba ti više nego duplo. Šta ćeš uraditi? Reklamiraj prevaru, ili šišaj dvadeset četiri sata na lajvu. Pišite u komentar.", speak: "Zarađuješ četiristo na dan a treba ti više nego duplo. Šta ćeš uraditi? Reklamiraj prevaru ili šišaj dvadeset četiri sata na lajvu. Pišite u komentar.", squeeze: { maxPause: 0.12, keep: 0.1 } },
  ],
  /* dead stops: the clippers die → smack; the boots land → the CTA */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["die", "smack"], ["land", "ctaF"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),

  series: Object.assign({}, window.Z.series, { vote: { kicker: "PART 4 · VI BIRATE", label: "Imaš bolju ideju? Napiši je, možda se pojaviš u partu 4.", foot: "Svaki komentar = 1 KM bakšiša", follow: "Prati za part 4" } }),
  vote: {
    a: { tag: "A", main: "Reklamiraj prevaru", sub: "1.200 KM za jedan video" },
    b: { tag: "B", main: "Šišaj 24 sata na lajvu", sub: "ljudi šalju bakšiš, nema spavanja" },
  },
  /* v3: the owner sent the result, 67 % (null would leave the stamp out) */
  recap: { kicker: "VI STE IZABRALI", a: { tag: "B", main: "Radi od 7 do ponoći" }, pct: "67 %" },
  /* v3: 5.644 − 60 = 5.584 − 150 (the phone day, 15 cuts) = 5.434 − 400 = 5.034. Paid 666 of 5.700 (12 %). 5.034 / 6 = 839 */
  money: { total: 5700, d0: 5644, tips: 5584, phone: 5434, day: 5034, need: 839 },

  cues: (L) => {
    const c = {};
    /* 1 */ c.rec = 0; c.hud = 0.1; c.stamp = L.w("e3n1", "izabrali") - 0.04; c.recOut = L.w("e3n1", "ostavili") - 0.22;
    c.jar = c.recOut; c.coin0 = L.w("e3n1", "ostavili"); c.coin1 = L.e("e3n1") - 0.3;
    c.coins = Array.from({ length: 60 }, (_, i) => c.coin0 + (c.coin1 - c.coin0) * Math.pow(i / 59, 0.9)); c.dings = c.coins.filter((_, i) => i % 5 === 0).map((x) => x + 0.28);
    /* 2 */ c.empty = L.s("e3n2") - 0.1; c.clk0 = c.empty + 0.1; c.clk1 = L.w("e3n2", "ponoći") + 0.4; c.zero = L.w("e3n2", "niko");
    /* 3 */ c.sq = L.s("e3n3") - 0.1; c.setDown = L.w("e3n3", "trg") - 0.1; c.cape = c.setDown + 0.72; c.cut0 = c.cape + 0.85; c.film = c.setDown + 0.35;   // r9: one continuous shot: chair + phone down, he sits, the cape, the clippers; cutting from ~0:09.2
    /* 4 */ c.ask = L.s("e3g1") - 0.1; c.ans = L.s("e3t1") - 0.08; c.eyes = L.s("e3t1") + 0.15;
    /* 5 */ c.half = L.e("e3t1") + 0.12; c.spark = c.half + 0.28; c.die = c.spark + 0.4; c.swear = L.s("e3t7"); c.smack = L.e("e3t7") - 0.03; c.on = c.smack + 0.1; c.fade = L.e("e3t6") - 0.04;
    /* 6 */ c.views = L.s("e3n4") - 0.1; c.viral = L.w("e3n4", "viralno"); c.viewsEnd = L.w("e3n4", "hiljada") + 0.1; c.live = L.w("e3n4", "pregleda"); c.pops = [0, 1, 2, 3, 4].map((i) => c.viral + 0.12 + i * 0.22);
    c.dm = L.w("e3n6", "dobio"); c.scam = L.s("e3t2") - 0.1; c.swipe = L.e("e3t2") - 0.12;
    /* 8 */ c.pain = L.s("e3n7") - 0.12; c.r1 = c.pain + 0.65; c.r2 = c.pain + 1.58; c.r3 = L.s("e3k3") - 0.6; c.ring = [c.r1, c.r2, c.r3]; c.k3 = L.s("e3k3") - 0.1;
    c.night = L.s("e3n8") - 0.1; c.app = L.w("e3n8", "Ubacio"); c.rule = L.w("e3n8", "stavio") - 0.25; c.home = c.app - 0.12; c.tap = c.home + 0.27; c.open = c.tap + 0.06; c.add = c.rule + 0.3; c.tapDop = c.add + 0.34; c.time = L.w("e3n8", "devet") - 0.1; c.pctUp = L.w("e3n8", "duplo") - 0.15; c.save = c.pctUp + 0.8;
    /* 9 */ c.full = c.save + 1.17; c.p1 = c.full + 0.36; c.p2 = c.p1 + 0.6; c.nine = c.p2 + 0.42; c.p3 = c.nine + 0.45; c.p4 = c.p3 + 0.6; c.jump = c.p4 + 0.3;
    /* 10–11 */ c.land = L.s("e3b1") - 0.25; [1, 2, 3, 4].forEach((k) => { c["st" + k] = c.land - (5 - k) * 0.2; }); c.low = c.st1 - 0.05;
    c.hv = L.s("e3t5") - 0.08; c.hand = L.s("e3b2") - 0.2; c.needSw = L.w("e3b2", "dana"); c.leave = L.e("e3b2") - 0.12; [1, 2, 3].forEach((k) => { c["up" + k] = c.leave + 0.06 + k * 0.2; });
    /* 12 */ c.ctaF = L.s("e3cta") - 0.08; c.dm2 = c.ctaF + 0.5; c.cta = L.w("e3cta", "Šta") - 0.06; c.optA = L.w("e3cta", "Reklamiraj"); c.optB = L.w("e3cta", "šišaj");
    c.filmEnd = L.e("e3cta") + 0.8; c.brand = c.filmEnd; c.endCard = c.cta;
    c.capes = [c.p1, c.p2, c.p3].map((x) => x + 0.3); c.whooshes = [c.empty, c.sq, c.cape, c.views, c.pain, c.night, c.full, c.low];
    return c;
  },
  sfx: [
    ["stamp", "assets/sfx/dl/stamp.wav", 0.05, 0.6, 0, 0.6], ["stamp", "assets/sfx/dl/punch-k2.wav", 0.06, 0.28, 0, 0.35], ["rec", "assets/sfx/dl/stamp.wav", 0.03, 0.55, 0, 0.6], ["rec", "assets/sfx/dl/boom.wav", 0.08, 0.15, 0, 1.2],
    ["zero", "wrong.wav", 0, 0.16, 0, 0.5],
    ["setDown", "thud.wav", 0, 0.34, 0],
    ["cut0", "clipper-on.wav", -0.15, 0.26, 0, 0.5], ["cut0", "clipper.mp3", 0.2, 0.15, 0, "spark"],
    ["ans", "assets/sfx/dl/laugh.mp3", 0.55, 0.3, 0, "spark"],
    ["spark", "crackle-soft.wav", 0, 0.14, 0], ["spark", "clipper-choke.wav", 0, 0.2, 0, "die"],
    ["smack", "assets/sfx/dl/punch-k3.wav", 0, 0.6, 0.08, 0.48], ["on", "clipper-on.wav", 0, 0.3, 0, "fade"], ["on", "clipper.mp3", 0.25, 0.16, 0, "fade"], ["smack", "assets/sfx/dl/laugh.mp3", 0.55, 0.16, 0, "views"],
    ["fade", "sparkle.mp3", 0, 0.2, 0, 0.7],
    ["views", "assets/sfx/dl/game-coinup.wav", 0.1, 0.16, 0, 1.0], ["viral", "assets/sfx/dl/boom.wav", 0, 0.28, 0, 1.2], ["viewsEnd", "assets/sfx/dl/bell-ding.wav", 0, 0.2, 0, 1.2],
    ["live", "pop.mp3", 0, 0.3, 0], ["dm", "notification.mp3", 0, 0.32, 0, 1.0], ["swipe", "whoosh-short.mp3", 0, 0.28, 0],
    ["pain", "clipper.mp3", 0.02, 0.16, 0, "r1"], ["r1", "clipper.mp3", 0.62, 0.16, 0, "r2"], ["r2", "clipper.mp3", 0.62, 0.16, 0, "r3"],
    ["r1", "ring.wav", 0, 0.3, 0, 0.5], ["r2", "ring.wav", 0, 0.34, 0, 0.45], ["r3", "ring.wav", 0, 0.38, 0, 0.45], ["r1", "buzz-0.42.wav", 0, 0.26, 0], ["r2", "buzz-0.42.wav", 0, 0.26, 0], ["r3", "buzz-0.42.wav", 0, 0.3, 0],
    ["night", "buzz-0.42.wav", 0.12, 0.2, 0],
    ["tap", "click-soft.mp3", 0, 0.3, 0], ["add", "click-soft.mp3", 0, 0.24, 0], ["tapDop", "click-soft.mp3", 0, 0.3, 0], ["save", "click-soft.mp3", 0, 0.3, 0],
    ["p1", "ping.wav", 0, 0.2, 0, 0.5], ["p2", "ping.wav", 0, 0.2, 0, 0.5], ["nine", "assets/sfx/dl/bell-ding.wav", 0, 0.3, 0, 0.9], ["p3", "ting.wav", 0, 0.34, 0, 0.6], ["p4", "ting.wav", 0, 0.34, 0, 0.6],
    ["jump", "assets/sfx/dl/till.wav", 0, 0.34, 0, 1.0],
    ["st1", "assets/sfx/dl/step-c.wav", -0.03, 0.7, 0, 0.24], ["st2", "assets/sfx/dl/step-b.wav", -0.03, 0.95, 0, 0.24], ["st3", "assets/sfx/dl/step-a.wav", -0.03, 0.8, 0, 0.24], ["st4", "assets/sfx/dl/step-d.wav", -0.03, 1.0, 0, 0.24],
    ["land", "assets/sfx/dl/rec-scratch.mp3", -0.25, 0.3, 0, 0.6], ["land", "assets/sfx/dl/boom.wav", 0.02, 0.3, 0, 1.6], ["land", "assets/sfx/dl/drone.wav", 0.05, 0.09, 0, "ctaF"],
    ["hand", "thud.wav", 0, 0.34, 0],
    ["up1", "assets/sfx/dl/step-b.wav", -0.03, 0.5, 0, 0.24], ["up2", "assets/sfx/dl/step-d.wav", -0.03, 0.42, 0, 0.24], ["up3", "assets/sfx/dl/step-a.wav", -0.03, 0.3, 0, 0.24],
    ["dm2", "notification.mp3", 0, 0.26, 0, 1.0], ["cta", "whoosh-short.mp3", 0, 0.22, 0.16], ["cta", "thud.wav", 0.16, 0.2, 0],
  ],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.16, 0.0], ["capes", "whoosh-short.mp3", 0.2, 0.0], ["pops", "pop.mp3", 0.14, 0.0], ["dings", "ting.wav", 0.07, 0.0]],
});

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   Sets: basement (the jar · 7:00 → 00:00 alone · the phone · 23:00 full house · the bad guy · the card) and square (the free cut, filmed).
   The phone (lib/handphone.js, the proven hand) is screen-fixed, posed by a frame hook; its screens are DOM, below. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, lin, inW, clamp, lerp, f1, blink, setT, setO, cam, mixC, drift, jolt, face, whipIn, whipOut, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, PROP, S, byId } = W;
  const { LOOK, BG } = window.CAST, X = W.SETX.basement, Q = W.SETX.square;
  const SMO = (x) => x * x * (3 - 2 * x), once = (t, t0, d) => (t >= t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
  const shins = (x, col, y = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y + 86, 21, 10, "#1c1c1c"); }).join("");

  /* ---------------- SQUARE ---------------- */
  LOOK.lik = { shirt: "#4E8F86", top: "tee", acc2: "#3B746C", hair: "wild", hairC: "#6A4424", skin: S.a, pants: "#3B4870", browC: "#4A2A18", belt: false };
  LOOK.likF = Object.assign({}, LOOK.lik, { hair: "fade" });
  const QH = 640 - 432 + 70 + 106, QT = { x: Q.STAND.x, y: 640 };       // the seated head centre · Tarik beside him
  const by = [["by0", LOOK.cl1, -385, -1], ["by1", LOOK.amra2 = Object.assign({}, LOOK.amra, { shirt: "#D9785F", acc2: "#BC6049", hair: "bun", hairC: "#6A4424", browC: "#6A4424" }), -138, -1], ["by2", LOOK.cl2, 428, 1], ["by3", LOOK.cl3, 545, 1]];
  const carry = W.SETX.squareChair(0);
  /* r9: the phone stands three-quarter to us, its lens side to the chair: we see its screen with the live picture */
  const tripod = `<g id="tripod">${line("M0 -250 L-46 0 M0 -250 L46 0 M0 -250 L4 4", "#2B2E36", 9)}${rect(-9, -290, 18, 52, "#2B2E36", 5)}<g transform="translate(0 -332) scale(.8) skewY(-6)">${rect(24, -50, 13, 40, "#2B2E36", 5)}${rect(-18, -63, 48, 126, "#3B3F45", 10)}${rect(-28, -64, 50, 128, "#141414", 10)}<g id="tpLive" opacity="0">${rect(-23, -54, 40, 108, "#CBE6EF", 4)}${rect(-23, 14, 40, 40, "#D8CCB6", 4)}<g id="tpGuy" opacity="0">${circ(-3, -8, 13, LOOK.lik.hairC)}${circ(-3, -3, 8, S.a)}${path("M-14 40 Q-13 10 -3 10 Q7 10 8 40Z", LOOK.lik.shirt)}</g><g id="tpCape" opacity="0">${path("M-17 40 Q-16 10 -3 10 Q10 10 11 40Z", "#BFE0EA")}</g>${circ(-15, -44, 4.5, "#E5484F")}</g></g></g>`;
  /* r9: mom's bedsheet folded over his shoulder; he swings it over the guy */
  const fold = `<g id="qFold">${/<defs>.*?<\/defs>/s.exec(W.SETX.sheetSvg(0, 458))[0].replace(/flw/g, "flwF")}${path("M-27 -20 Q0 -32 27 -18 L31 74 Q14 82 0 76 Q-16 82 -30 74Z", "url(#flwF)")}${line("M-2 -18 Q4 30 0 70", "rgba(40,80,100,.16)", 5)}${path("M-30 66 Q-16 74 0 68 Q14 74 31 66 L31 76 Q14 84 0 78 Q-16 84 -30 76Z", "#F7F3EA")}</g>`;
  /* v3 (owner: the electricity was too much for the eye): six thin sparks that leave the blade once, ≤ 60 px, no glow, no bolts, no flicker; then a wisp of smoke */
  const fxG = `${[0, 1, 2, 3, 4, 5].map((i) => `<g id="qs${i}" opacity="0">${line("M0 0 H19", "#D9822B", 5)}${line("M3 0 H15", "#FFF3C4", 1.8)}</g>`).join("")}${[0, 1, 2].map((i) => `<g id="qm${i}" opacity="0">${circ(0, 0, 15, "#77777C")}${circ(9, -8, 10, "#8E8E92")}</g>`).join("")}`;
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const square = ["square", {
    chairOn: (t) => t >= c.setDown,
    back: by.map(([i, l, x]) => P2.el(i, l, x, 640)).join(""),
    who: `<div id="likA" style="position:absolute;left:0;top:0;width:0;height:0">${P2.el("lik", LOOK.lik, 0, 640)}</div><div id="likB" style="position:absolute;left:0;top:0;width:0;height:0">${P2.el("likF", LOOK.likF, 0, 640)}</div>`,
    shins: `<g id="likSh">${shins(0, LOOK.lik.pants)}</g>`, sheet: `<g id="likCape">${W.SETX.sheetSvg(0, 458)}</g>`,
    stand: P2.el("tarQ", LOOK.tarik, QT.x, 640) + svgAt(-900, 0, 1800, 900, `<g id="carry">${carry.back + carry.front}</g>${fold}${zArm("qA", LOOK.tarik.shirt, S.b, 30)}<g id="qClip">${PROP.clippers()}</g>${zArm("qB", LOOK.tarik.shirt, S.b, 30)}` +
      `<g id="qHit" opacity="0">${["#141414|13", "#FFE9A8|6"].map((q) => { const [cl, w] = q.split("|"); return line([0, 1, 2, 3, 4].map((k) => { const a = k * Math.PI / 4 - 2.75; return `M${f1(44 * Math.cos(a))} ${f1(44 * Math.sin(a))} L${f1(64 * Math.cos(a))} ${f1(64 * Math.sin(a))}`; }).join(" "), cl, w); }).join("")}</g>${[0, 1, 2, 3, 4, 5].map((i) => `<g id="qb${i}" opacity="0">${ell(0, 0, 15, 7, LOOK.lik.hairC)}</g>`).join("")}${fxG}`),
    front: svgAt(-900, 0, 1800, 900, tripod),
  }];

  /* ---------------- BASEMENT ---------------- */
  const HC = { x: X.CHAIR.x, y: 640, sit: 70 }, TH = { x: X.STAND.x, y: 640 }, JAR = { x: X.TOOLS.x + 86, y: X.TOOLS.top }, CLK = { x: -30, y: 60, r: 78 }, B1 = { x: 400, y: 650 };
  LOOK.kl = { shirt: "#8C3B4A", top: "tee", acc2: "#73303D", hair: "side", hairC: "#2A1D15", skin: S.c, pants: "#2B2B33", browC: "#2A1D15", belt: false };
  LOOK.w1 = { shirt: "#3F7F78", top: "hoodie", acc2: "#33665F", hair: "long", hairC: "#3A2716", skin: S.a, pants: "#3B4870", browC: "#3A2716", belt: false };
  LOOK.w2 = { shirt: "#E9D9B0", top: "tee", acc2: "#D2BF91", hair: "curly", hairC: "#6A4424", skin: S.b, pants: "#2B2B33", browC: "#4A2A18", belt: false };
  LOOK.w3 = { shirt: "#5B7BC0", top: "tee", acc2: "#46649F", hair: "short", hairC: "#1E1A17", skin: S.c, pants: "#2E3A5C", browC: "#1E1A17", belt: false };
  LOOK.w4 = { shirt: "#7C5EA6", top: "hoodie", acc2: "#634A88", hair: "wild", hairC: "#1E1A17", skin: S.a, pants: "#3B4870", browC: "#1E1A17", belt: false };
  LOOK.pc = { shirt: "#4E8F86", top: "tee", acc2: "#3B746C", hair: "curly", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", belt: false }; LOOK.pcF = Object.assign({}, LOOK.pc, { hair: "fade" });
  const MC = ["wild", "curly", "long"].map((h, i) => [`mc${i}`, LOOK[`mc${i}`] = { shirt: ["#5B7BC0", "#C9803E", "#6E9E55"][i], top: "tee", acc2: ["#46649F", "#A9682E", "#5B8546"][i], hair: h, hairC: ["#6A4424", "#1E1A17", "#A9743C"][i], skin: [S.a, S.c, S.a][i], pants: "#2B2B33", browC: ["#4A2A18", "#1E1A17", "#7A5226"][i], belt: false }]);
  const phoneP = (id) => `<g id="${id}" opacity="0">${rect(-27, -50, 54, 100, "#141414", 11)}${rect(-21, -43, 42, 86, "#3FBF6A", 6)}${path("M-12 -14 l7 -3 4 9 -5 4 a18 18 0 0 0 9 9 l4 -5 9 4 -3 7 q-2 4 -7 3 q-19 -4 -21 -22 q0 -4 3 -6Z", "#FFFFFF")}</g>`;
  const SOFAW = [["w1", -440, 16], ["w2", -300, 40]], STANDW = [["w4", 1000], ["w3", 884]];   // the sofa (either side of the V) · against the wall right of the door frame (its outer edge = x 816)
  const legs = (x, col) => [-1, 1].map((sx) => { const kx = x + sx * 26; return line(`M${kx} 590 L${kx + sx * 4} 684`, col, 32) + ell(kx, 588, 22, 16, col) + ell(kx + sx * 10, 692, 24, 11, "#1c1c1c"); }).join("");
  const n0 = X.WIN, night = `<g id="winNight" opacity="0">${rect(n0.x0, n0.y0, n0.x1 - n0.x0, n0.y1 - n0.y0, "#1B2140")}${circ(n0.x0 + 260, n0.y0 + 40, 18, "#EFE9CF")}${circ(n0.x0 + 268, n0.y0 + 34, 16, "#1B2140")}${[[60, 30], [110, 62], [150, 22]].map(([a, b]) => circ(n0.x0 + a, n0.y0 + b, 3, "#E9E6D8")).join("")}${path(`M${n0.x0} ${n0.y1 - 34} Q${n0.x0 + 80} ${n0.y1 - 56} ${n0.x0 + 170} ${n0.y1 - 44} Q${n0.x0 + 260} ${n0.y1 - 60} ${n0.x1} ${n0.y1 - 40} V${n0.y1} H${n0.x0}Z`, "#1F3A2A")}</g>`;
  const kid = (() => { let s = P2.svg("kid", LOOK.tarikKid);   // ep1's 8. razred photo, as in ep2
    return s.replace('class="mS"', 'class="mS" style="display:none"').replace('<g class="browN"', '<g class="browN" style="display:none"').replace('<g class="browU" opacity="0"', '<g class="browU" transform="translate(0 -5)"')
      .replace('<g class="eyesO">', '<g class="eyesO" transform="translate(-19.2 -25.4) scale(1.24)">').replace('<g class="mT" opacity="0">', '<g class="mT" transform="translate(-36 -82) scale(1.45 1.57)">'); })();
  /* bad guy 1's hand over Tarik's shoulder: four fingers over the front, the hand comes from behind */
  const bigHand = `<g id="bigH" opacity="0">${path("M34 -26 Q70 -34 78 4 L60 30 L14 18Z", "#D9A27C")}${ell(18, -6, 34, 22, "#D9A27C")}${[-14, 2, 18, 33].map((x, i) => rect(x - 8, -8, 17, 40 - (i === 3 ? 8 : 0), "#D9A27C", 8) + line(`M${x + 9} 4 V24`, "rgba(90,50,30,.28)", 2)).join("")}</g>`;
  const basement = ["basement", {
    shop: ["chair", "tools"], shopOn: () => true, tableOn: () => false, jarCap: 72,
    toolsFront: c.coins.map((_, i) => `<g id="fc${i}" opacity="0">${PROP.coin(i)}</g>`).join(""),
    wallExtra: `<g id="wck">${W.clockG("wck", CLK.x, CLK.y, CLK.r, "#2F5E73")}</g>`, window: night, doorClip: true,
    door: `<div id="bgD" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0">${BG.el("bg1", "bad1", B1.x, B1.y)}${BG.el("bg1b", "bad1", B1.x, B1.y, true)}</div>`,
    roomWho: STANDW.map(([i, x]) => P2.el(i, LOOK[i], x, 650)).join(""),   // v4: the waiting people stand in the ROOM, right of the doorway, never in the opening
    photo: `<g transform="translate(${X.PHOTO.x - 150} ${X.PHOTO.y - 150}) scale(1.85)">${kid}</g>`,
    sofa: "broken", sofaWho: SOFAW.map(([i, x]) => P2.el(i, LOOK[i], x, 640)).join(""),
    shins: `<g id="sofaL" opacity="0">${SOFAW.map(([i, x]) => legs(x, LOOK[i].pants)).join("")}</g>`,
    chairWho: P2.el("tarC", LOOK.tarikZ, HC.x, HC.y) + P2.el("kl", LOOK.kl, HC.x, HC.y) + MC.map(([i, l]) => P2.el(i, l, HC.x, HC.y)).join("") + ["pcA", "pcB"].map((i) => `<div id="${i}w" style="position:absolute;left:0;top:0;width:0;height:0">${P2.el(i, i === "pcA" ? LOOK.pc : LOOK.pcF, HC.x, HC.y)}</div>`).join(""),
    chairShins: `<g id="shT">${shins(HC.x, LOOK.tarik.pants)}</g><g id="shK">${shins(HC.x, LOOK.kl.pants)}</g>`,
    sheet: W.SETX.sheetSvg(HC.x, 458).replace(/flw/g, "flwB"),   // its own pattern id: a pattern inside a hidden set does not paint
    standWho: P2.el("tarH", LOOK.tarikZ, TH.x, TH.y) + svgAt(-500, 0, 1300, 900, `${zArm("thA", LOOK.tarik.shirt, S.b, 30)}<g id="clipH">${PROP.clippers()}</g>${phoneP("phH")}<g id="phW" opacity="0">${[-1, 1].map((q) => ["#141414|19", "#FFD92E|10"].map((z) => line(`M${q * 46} -28 Q${q * 62} 0 ${q * 46} 28 M${q * 70} -44 Q${q * 96} 0 ${q * 70} 44`, z.split("|")[0], +z.split("|")[1])).join("")).join("")}</g>${zArm("thB", LOOK.tarik.shirt, S.b, 30)}${bigHand}`),
  }];

  /* ================= the camera ================= */
  const HEADY = TH.y - 432 + 106, push = (C0, dz) => Object.assign({}, C0, { z: C0.z + dz });
  const SH = {
    jar: cam(JAR.x, JAR.y - 105, 3.2), alone: cam(10, -8, 1.2),
    qw: cam(12, 212, 1.26), q2: cam(6, 262, 1.37), qh: cam(15, 385, 1.76),   // r9: all three keep the phone (x -250) in the frame
    ph: face(TH.x, HEADY, 1.85, 762), app: face(TH.x, HEADY, 1.6, 262),   // app: his face above the close phone
    wk: cam(75, 345, 1.4), two: cam(165, 300, 1.95),
    lo: cam(536, 120, 1.04, -4), hand: cam(350, 110, 1.45),
  };
  const CUTS = [c.k3, c.low, c.hv, c.ctaF];
  const close = (t) => E(c.half - 0.12, c.half + 0.3, t, SMO);
  function shot(t) {
    if (t < c.empty) return { s: "basement", C: whipOut(mixC(SH.jar, push(SH.jar, 22), sm(0, c.empty, t)), t, c.empty, 1, 420) };
    if (t < c.sq) return { s: "basement", C: whipOut(whipIn(mixC(SH.alone, push(SH.alone, 22), sm(c.empty, c.sq, t)), t, c.empty, 1, 420), t, c.sq, 1, 520) };
    if (t < c.views) {
      /* r9: one continuous camera: it eases in while he sits and the cape goes on, then pushes closer as the clippers start to die */
      const C1 = push(mixC(SH.qw, SH.q2, E(c.setDown + 0.3, c.cut0 + 0.1, t, SMO)), 22 * sm(c.cut0, c.half, t)), C2 = push(SH.qh, 18 * sm(c.half, c.views, t));
      const C0 = jolt(whipIn(mixC(C1, C2, close(t)), t, c.sq, 1, 420), t, c.smack, 1.2, 0.28);
      return { s: "square", C: whipOut(drift(C0, t, 0.2), t, c.views, 1, 520) };
    }
    if (t < c.pain) return { s: "basement", C: whipOut(whipIn(jolt(drift(push(SH.ph, 26 * E(c.viral, c.viral + 0.18, t, eb) * (1 - sm(c.dm - 0.2, c.dm + 0.2, t))), t, 0.2), t, c.viral, 1.4, 0.35), t, c.views, 1, 420), t, c.pain, 1, 520) };
    if (t < c.night) { let C1 = whipIn(push(SH.wk, 22 * sm(c.pain, c.k3, t)), t, c.pain, 1, 420); if (t >= c.k3) C1 = push(SH.two, 16 * sm(c.k3, c.night, t)); return { s: "basement", C: whipOut(drift(C1, t, 0.2), t, c.night, 1, 520) }; }
    if (t < c.full) return { s: "basement", C: whipOut(whipIn(drift(mixC(SH.ph, SH.app, E(c.open, c.open + 0.45, t, SMO)), t, 0.2), t, c.night, 1, 420), t, c.full, 1, 520) };
    let C0 = whipIn(push(SH.wk, 18 * sm(c.full, c.low, t)), t, c.full, 1, 420);
    if (t >= c.low) C0 = jolt(push(SH.lo, 22 * sm(c.low, c.hv, t)), t, c.land, 0.7);
    if (t >= c.hv) C0 = jolt(push(SH.hand, 20 * sm(c.hv, c.ctaF, t)), t, c.hand, 0.5);
    if (t >= c.ctaF) C0 = SH.ph;
    return { s: "basement", C: drift(C0, t, 0.2) };
  }

  /* ================= the poses ================= */
  let tarX = QT.x;
  function poseSq(t) {
    Q && W.SETX.poseSquare(t);
    /* Tarik walks in from the left: the chair in one hand, the phone on its tripod in the other; sets both down, steps round to his place */
    const wk = E(c.sq, c.setDown, t, lin), go = E(c.setDown + 0.08, c.setDown + 0.55, t, SMO), cl = close(t), nearIn = E(c.cut0 - 0.3, c.cut0 - 0.02, t, SMO) * (1 - cl), X0 = lerp(lerp(-640, -150, wk), QT.x, go) - 40 * nearIn, step = wk < 1 || (go > 0 && go < 1);
    tarX = X0;
    const pocket = c.cape + 0.62, ck0 = c.cut0 - 0.1, onHead = inW(t, ck0, c.die) || t >= c.on, cut = inW(t, ck0, c.spark) || inW(t, c.on + 0.12, c.fade + 0.1), choke = inW(t, c.spark, c.die), dead = inW(t, c.die, c.on), done = t >= c.fade;
    const ts = { x: X0 - QT.x, noL: 1, noR: 1, bob: step ? 5 * Math.abs(Math.sin(t * 11)) : 1.2 * Math.sin(t * 2), legL: step ? 18 * Math.sin(t * 11) : 0, legR: step ? -18 * Math.sin(t * 11) : 0, blink: blink(t, 0.4), look: step ? 7 : -6, lookY: 0, mood: "flat", head: 0 };
    if (t >= ck0) Object.assign(ts, { mood: "dead", look: -8, lookY: 2, blink: 0, lean: -4 });
    if (choke) Object.assign(ts, { mood: "scared", look: -8, lookY: 1, headX: 3 * Math.sin(t * 70) });
    if (dead) Object.assign(ts, { mood: t < c.die + 0.45 ? "suspicious" : "dead", look: -5, lookY: 9, lean: 0, head: -5 });
    if (dead && t >= c.swear + 0.06) Object.assign(ts, { mood: "annoyed", look: -5, lookY: 9, blink: 0 });   // v5: "A jeb…", eyes on the clippers
    if (t >= c.on) Object.assign(ts, { mood: "annoyed", look: -8, lookY: 3, lean: -4, blink: 0 });   // r10b: "Evo ga.": half-closed eyes, flat mouth, bored
    if (done) Object.assign(ts, { mood: "hopeful", look: -8, lookY: 1 });
    P2.pose(byId("tarQ"), ts);
    const sL = shoulder(QT.x, 640, 1, ts, 0), sR = shoulder(QT.x, 640, 1, ts, 1), lift = -34 - 5 * Math.abs(Math.sin(t * 11));
    const chX = X0 + 150, trX = lerp(-640, -150, wk) - 100;   // r9: it stays where he puts it down, in every square shot
    setO("carry", t < c.setDown ? 1 : 0); setT("carry", `translate(${f1(chX)} ${f1(lift)})`);
    setT("tripod", `translate(${f1(trX)} ${f1(640 + (t < c.setDown ? lift * 0.6 : 0))})`); setO("tpLive", t >= c.setDown + 0.12 ? 1 : 0); setO("tpGuy", t >= c.setDown + 0.6 ? 1 : 0); setO("tpCape", t >= c.cape + 0.4 ? 1 : 0);
    let A = [sL[0] - 14, sL[1] + 114], B = [sR[0] + 14, sR[1] + 114];
    if (t < c.setDown + 0.08) { B = [chX - 78, 440 + lift]; A = [trX + 8, 640 - 250 + lift * 0.6]; }
    const px = Math.sin(t * 26);
    /* r9: the cape: off his shoulder, swung up and over the guy, down to the neck; then the clippers out of the hoodie pocket */
    const FD = [X0 + 40, 420 - ts.bob], u0 = E(c.cape, c.cape + 0.2, t, eo), u1 = E(c.cape + 0.16, c.cape + 0.5, t, SMO), fl = Math.sin(Math.PI * clamp((t - c.cape) / 0.56)), CP = { x: lerp(lerp(FD[0], 74, u0), 0, u1), y: lerp(lerp(FD[1] - 458, -205, u0), 0, u1), r: lerp(lerp(40, 16, u0), 0, u1), sx: lerp(lerp(0.2, 0.86, u0), 1, u1), sy: lerp(lerp(0.26, 0.74, u0), 1, u1) + 0.05 * once(t, c.cape + 0.46, 0.22), k: -14 * fl };
    const cpT = `translate(${f1(CP.x)} ${f1(458 + CP.y)}) rotate(${f1(CP.r)}) skewX(${f1(CP.k)}) scale(${CP.sx.toFixed(3)} ${CP.sy.toFixed(3)}) translate(0 -458)`, cpAt = (x, y) => { const a = CP.r * Math.PI / 180, yy = y * CP.sy, xx = x * CP.sx + Math.tan(CP.k * Math.PI / 180) * yy; return [CP.x + xx * Math.cos(a) - yy * Math.sin(a), 458 + CP.y + xx * Math.sin(a) + yy * Math.cos(a)]; };
    setO("likCape", t >= c.cape ? 1 : 0); setT("likCape", cpT); setO("qFold", t < c.cape ? 1 : 0); setT("qFold", `translate(${f1(FD[0])} ${f1(FD[1])})`);
    const grab = E(c.cape - 0.18, c.cape - 0.04, t, SMO), capeOn = inW(t, c.cape, c.cape + 0.52), mixP = (P, Q1, q) => [lerp(P[0], Q1[0], q), lerp(P[1], Q1[1], q)], rB = [sR[0] + 14, sR[1] + 114], pk = [X0 - 36, 508];
    if (inW(t, c.setDown + 0.08, c.cape)) B = mixP(B, [FD[0] + 4, FD[1] + 14], grab);
    if (capeOn) { A = cpAt(34, 12); B = cpAt(122, 44); }
    if (t >= c.cape + 0.52) { A = mixP(mixP(cpAt(34, 12), pk, E(c.cape + 0.52, pocket, t, SMO)), [40, QH - 92], E(pocket + 0.02, ck0, t, SMO)); B = mixP(cpAt(122, 44), rB, E(c.cape + 0.52, c.cape + 0.72, t, SMO)); }
    const HD = [76, QH - 40], DN = [QT.x - 34, 520], pull = E(c.die + 0.14, c.die + 0.46, t, SMO) * (1 - E(c.on + 0.02, c.on + 0.24, t, eo));   // he draws them down, toward himself
    /* r9: the hair goes where the clippers are: first a stripe from the middle out to the left side, after the smack the right side */
    const p1 = E(ck0 + 0.1, c.half - 0.05, t, lin), p2 = E(c.on + 0.18, c.fade - 0.02, t, lin);
    if (cut) A = t < c.on ? mixP([lerp(34, -26, p1) + 8 * px, QH - 92 + 16 * Math.sin(t * 13)], [72 + 10 * px, QH - 56 + 34 * Math.sin(t * 13)], cl) : [lerp(44, 104, p2) + 8 * px, QH - 46 + 24 * Math.sin(t * 13)];
    if (choke) A = [HD[0] + 5 * Math.sin(t * 95), HD[1] + 4 * Math.sin(t * 78)];
    if (dead || (t >= c.on && !cut && !done)) A = [lerp(HD[0], DN[0], pull), lerp(HD[1], DN[1], pull)];
    if (done) A = [QT.x - 120, 420];
    const up = E(c.smack - 0.3, c.smack - 0.1, t, eo), hit = E(c.smack - 0.1, c.smack, t, (x) => x * x), back = E(c.smack + 0.1, c.smack + 0.35, t, SMO), sm1 = inW(t, c.smack - 0.3, c.smack + 0.35);
    if (inW(t, c.smack, c.smack + 0.1)) A = [A[0], A[1] + 14];
    if (sm1) { const r = [sR[0] + 14, sR[1] + 114], hi = [sR[0] + 44, sR[1] - 106], on = [A[0] + 30, A[1] - 62]; B = [0, 1].map((k) => lerp(lerp(lerp(r[k], hi[k], up), on[k], hit), r[k], back)); }
    A = drawArm("qA", sL, A, 0, { need: 124, reach: onHead || dead ? lerp(190, 212, nearIn) : t >= c.cape ? 212 : 124 }); drawArm("qB", sR, B, 1, { need: 124, reach: sm1 ? 230 : t >= c.cape && t < c.cape + 0.72 ? 190 : 124 });
    setO("qClip", t >= pocket - 0.02 ? 1 : 0); setT("qClip", `translate(${f1(A[0] + (cut ? 1.6 * Math.sin(t * 160) : 0))} ${f1(A[1] - 26)}) rotate(${f1(dead ? lerp(-14, 10, pull) : -14 - 14 * nearIn)}) scale(${(1 + 0.2 * pull - 0.4 * (1 - E(pocket - 0.02, pocket + 0.1, t, eo))).toFixed(2)})`);
    setO("qHit", inW(t, c.smack - 0.02, c.smack + 0.16) ? 1 : 0); setT("qHit", `translate(${f1(A[0] + 14)} ${f1(A[1] - 52)})`);
    /* v3: six small sparks while it chokes, smoke when it is dead (it rises off the blade, away from both faces) */
    const bx = A[0] - 2, bY = A[1] - 80;
    for (let i = 0; i < 6; i++) { const u = (t - c.spark - 0.02 - i * 0.05) / 0.2, v = u >= 0 && u < 1, a = -1.25 + 1.5 * hsh(i, 3), q = 14 + (30 + 16 * hsh(i, 5)) * u; setO(`qs${i}`, v ? (u < 0.6 ? 1 : (1 - u) / 0.4) : 0); if (v) setT(`qs${i}`, `translate(${f1(bx + Math.cos(a) * q)} ${f1(bY + Math.sin(a) * q + 16 * u * u)}) rotate(${f1(a * 180 / Math.PI)})`); }
    for (let i = 0; i < 3; i++) { const u = (t - c.die + 0.05 - i * 0.16) / 0.8, v = u >= 0 && u < 1; setO(`qm${i}`, v ? 0.7 * Math.min(1, 5 * u) * (1 - u) : 0); if (v) setT(`qm${i}`, `translate(${f1(bx + 14 + 12 * Math.sin(u * 5 + i))} ${f1(bY - 12 - 80 * u)}) scale(${f1(0.5 + 0.8 * u)})`); }
    for (let i = 0; i < 6; i++) { const u = ((t * 2.4 + i / 6) % 1 + 1) % 1, sx = (i % 2 ? 1 : -1) * (34 + 12 * i); setO(`qb${i}`, cut ? 1 : 0); setT(`qb${i}`, `translate(${f1(sx * (0.7 + 0.6 * u))} ${f1(QH - 70 - 40 * u + 230 * u * u)}) rotate(${f1(160 * u)})`); }
    /* the first guy: walks in, sits, asks; wide eyes; half of his head done (left = the fade, right = the old mop), then all of it */
    const a0 = c.setDown + 0.04, wg = E(a0, a0 + 0.6, t, lin), st = E(a0 + 0.6, a0 + 0.76, t, eo);
    const g = { x: lerp(-760, 0, wg), sit: 70 * st, noLegs: st > 0.5 ? 1 : 0, bob: wg < 1 ? 5 * Math.abs(Math.sin(t * 12)) : 1.1 * Math.sin(t * 2), legL: wg < 1 ? 20 * Math.sin(t * 12) : 0, legR: wg < 1 ? -20 * Math.sin(t * 12) : 0, look: 6, blink: blink(t, 1.2), mood: "hopeful" };
    if (st > 0.5) Object.assign(g, { noL: 1, noR: 1 });
    if (t >= c.cut0) Object.assign(g, { look: 8, lookY: -1, head: 3 });   // r10: a casual question: still the relaxed face; the worry comes on "Šesti dan."
    if (t >= c.eyes) Object.assign(g, { mood: "terrified", wide: 1.42, look: 0, head: 0, headX: 1.5 * Math.sin(t * 38) });
    if (t >= c.spark) Object.assign(g, { mood: "terrified", wide: 1.5, look: 7, lookY: -3, headX: 3 * Math.sin(t * 60) });
    if (t >= c.die) Object.assign(g, { mood: "terrified", wide: 1.42, look: 8, lookY: 1, headX: 0 });
    if (done) Object.assign(g, { mood: "hopeful", wide: 1, look: 0, lookY: 0 });
    P2.pose(byId("lik"), Object.assign({}, g, { on: !done })); P2.pose(byId("likF"), Object.assign({}, g, { on: p1 > 0 }));
    const wl = p1 <= 0 ? 0 : p1 >= 1 ? 900 : 135 * p1, wr = p2 <= 0 ? 0 : 130 * p2, some = !done && wl > 0, cp = (id, v) => { const e = byId(id); if (e.__c !== v) { e.style.clipPath = v; e.__c = v; } };
    const pxs = (a) => `polygon(${a.map((p) => `${f1(p[0])}px ${p[1]}px`).join(", ")})`;
    cp("likA", some ? (wl >= 900 ? pxs([[wr, -900], [900, -900], [900, 900], [wr, 900]]) : pxs([[-900, -900], [-wl, -900], [-wl, 900], [wr, 900], [wr, -900], [900, -900], [900, 901], [-900, 901]])) : "none"); cp("likB", some ? pxs([[-wl, -900], [wr, -900], [wr, 900], [-wl, 900]]) : "none");
    setO("likSh", st > 0.5 ? 1 : 0);
    /* the people who stop to film */
    by.forEach(([id, , , sd], k) => { const t0 = c.film + 0.12 * k, u = E(t0, t0 + 0.6, t, lin), w = u > 0 && u < 1, ha = u >= 1 && (inW(t, c.ans + 0.3 + 0.07 * k, c.spark) || t >= c.on + 0.1 + 0.06 * k), q = Math.sin(t * 19 + k * 1.3); P2.pose(byId(id), Object.assign({ on: u > 0, x: sd * 560 * (1 - u), bob: w ? 4 * Math.abs(Math.sin(t * 12 + k)) : 1.1 * Math.sin(t * 1.8 + k), legL: w ? 18 * Math.sin(t * 12 + k) : 0, legR: w ? -18 * Math.sin(t * 12 + k) : 0, look: -sd * (k === 2 ? 4 : 7), mood: choke || dead ? "shock" : "smile", phone: u >= 1 && k !== 1 ? 1 : 0, blink: blink(t, k * 0.7) }, ha ? { mood: "happy", blink: 0, bob: 11 * Math.abs(q), lean: (k % 2 ? 1 : -1) * 4 + 3 * q, head: (k % 2 ? 1 : -1) * 7 + 5 * q, headY: -3, armR: k === 1 ? -82 + 5 * q : 0 } : {})); });   // v2: they laugh with the whole body; the woman points
  }

  const clockVis = (v) => { const e = byId("wck"); if (e && e.__v !== v) { e.setAttribute("opacity", v ? 1 : 0); e.__v = v; } };
  function poseBasement(t, C0) {
    W.SETX.poseTV(t); 
    W.SETX.poseBulb(t, { state: "broken" }); W.SETX.posePhoto(t, { tilt: -10, crack: -10 });
    const alone = inW(t, c.empty, c.sq), full = t >= c.full, pain = inW(t, c.pain, c.night), party = inW(t, c.views, c.pain), late = inW(t, c.night, c.full), phone = party || late, cta = t >= c.ctaF, work = pain || full;
    /* the clock: 7:00 → 00:00 (the minute hand turns slowly enough to read), 23:00 in the full house */
    const u = E(c.clk0, c.clk1, t, SMO), hr = alone ? 7 + 17 * u : pain ? lerp(9, 18, E(c.pain, c.night, t, lin)) : full ? lerp(18, 21, E(c.full + 0.1, c.nine, t, lin)) + 2 * E(c.nine + 0.3, c.low, t, lin) + Math.max(0, t - c.low) / 600 : late ? 23.8 : 18.33;
    W.setA("wckh", "transform", `rotate(${f1(hr * 30)} ${CLK.x} ${CLK.y})`); W.setA("wckm", "transform", `rotate(${f1(alone ? 360 * 3 * u : (hr % 1) * 360)} ${CLK.x} ${CLK.y})`);
    clockVis(t >= c.empty);   // the jar close-up: the HUD would cover half of it
    setO("winNight", alone ? E(0.62, 0.82, u, lin) : late ? 1 : full ? E(19, 20.5, hr, lin) : 0);
    /* the jar: 12 coins from ep2 are in it, the 60 land */
    for (let i = 0; i < 12; i++) setO(`jarc${i}`, 1);
    c.coins.forEach((t0, i) => { const q = E(t0, t0 + 0.28, t, (x) => x * x), on = t >= t0 && t < t0 + 0.28; setO(`fc${i}`, on ? 1 : 0); if (on) setT(`fc${i}`, `translate(${f1(JAR.x - 30 + (i * 37) % 60)} ${f1(lerp(JAR.y - 380, JAR.y - 30 - i * 0.8, q))}) rotate(${f1((i % 2 ? 1 : -1) * 30 * q)})`); setO(`jarc${12 + i}`, t >= t0 + 0.28 ? 1 : 0); });
    setO("tlClip", !work ? 1 : 0); setO("tlMir", !work ? 1 : 0); setO("tlBin", 0);
    /* row 2: alone in his own chair */
    P2.pose(byId("tarC"), { on: alone, sit: HC.sit, noLegs: 1, bob: 1.1 * Math.sin(t * 1.8), head: 5 * E(c.zero - 0.2, c.zero + 0.2, t, SMO), mood: t < c.zero ? "flat" : "disappointed", look: t < c.zero ? 8 : 0, lookY: t < c.zero ? -1 : 2, blink: blink(t, 0.2), bags: 0.5 });
    setO("shT", alone ? 1 : 0); setO("shK", work && !cta ? 1 : 0); setO("sheet", work && !cta ? 1 : 0);
    /* v2 money beat: the cape flies up over one client and comes down on the next */
    const mi = full ? c.capes.filter((x) => t >= x).length : 9; let fl = 0; c.capes.forEach((x) => { fl = Math.max(fl, once(t, x - 0.17, 0.34)); }); setT("sheet", `translate(0 ${f1(-235 * fl)})`);
    MC.forEach(([id], k) => P2.pose(byId(id), { on: full && !cta && mi === k, sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.2 * Math.sin(t * 3), head: 3 * Math.sin(t * 5), look: 2, blink: blink(t, 0.5 + k), mood: "smile" }));
    const ph0 = { on: pain, sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2), blink: t < c.r1 ? blink(t, 0.9) : 0, look: t < c.r1 ? 0 : 9, head: t >= c.r1 ? 4 : 0, mood: t < c.r1 ? "flat" : t < c.r2 ? "suspicious" : t < c.r3 ? "annoyed" : "angry" };
    P2.pose(byId("pcA"), ph0); P2.pose(byId("pcB"), ph0); [["pcAw", `polygon(${HC.x}px -900px, 900px -900px, 900px 900px, ${HC.x}px 900px)`], ["pcBw", `polygon(-900px -900px, ${HC.x}px -900px, ${HC.x}px 900px, -900px 900px)`]].forEach(([i, v]) => { const e = byId(i); if (e.__c !== v) { e.style.clipPath = v; e.__c = v; } });
    /* the full house: the client, the sofa, the bottom of the stairs; everybody goes quiet when the boots come down */
    const ppl = work && !cta, fed = pain && t >= c.r2, quiet = t >= c.low + 0.15, B = t >= c.land - 0.2;
    const k0 = { on: full && !cta && mi >= 3, sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2), blink: blink(t, 0.9), look: 2, head: 2, mood: "smile" };
    if (quiet) Object.assign(k0, { mood: "fear", look: 9, lookY: -5, blink: 0 });
    P2.pose(byId("kl"), k0);
    SOFAW.forEach(([id, , d], k) => P2.pose(byId(id), { on: ppl, sit: 70, x: t < c.low ? 75 : 0, y: d, noLegs: 1, bob: 1.1 * Math.sin(t * 1.7 + k), blink: blink(t, 0.5 + k), look: 8, lookY: quiet ? -4 : 0, head: 2, phone: !quiet && k === 0 ? 1 : 0, mood: quiet ? "fear" : fed ? "annoyed" : "flat" }));
    setO("sofaL", ppl ? 1 : 0);
    STANDW.forEach(([id], k) => { const aside = E(c.st3, c.st3 + 0.45, t, SMO), w = aside > 0 && aside < 1; P2.pose(byId(id), { on: ppl, x: 10 * aside, bob: 1.1 * Math.sin(t * 1.9 + k), blink: blink(t, 1.1 + k), look: quiet ? -8 : -7, lookY: quiet ? -5 : 0, mood: quiet ? "fear" : fed ? "annoyed" : "flat", legL: w ? 12 * Math.sin(t * 16) : 0, legR: w ? -12 * Math.sin(t * 16) : 0 }); });
    /* bad guy 1 (v4): he walks in DEPTH. On the stairs he is at the wall's depth (Z 1130), feet on the drawn treads, cut off by the door frame;
       the last step takes him through the opening to the room floor (Z 1062, in front of the frame). Out the same way, his back to us.
       A key = [time, x, foot y, Z]; every key is a footfall (st1–4, land · up1–3) */
    const TR = (i, x) => [x, 592 - 92 * i, 1130], near = E(c.hv + 0.15, c.hand - 0.1, t, SMO), IN = [B1.x + 60, B1.y, 1062], AT0 = [B1.x + 20, B1.y, 1062];
    const KEY = t < c.leave ? [[c.st1 - 0.2, ...TR(4, 640)], [c.st1, ...TR(3, 605)], [c.st2, ...TR(2, 565)], [c.st3, ...TR(1, 525)], [c.st4, ...TR(0, 490)], [c.land, ...IN]] : [[c.leave + 0.14, ...AT0], [c.up1, ...TR(0, 475)], [c.up2, ...TR(1, 520)], [c.up3, ...TR(3, 590)], [c.up3 + 0.2, ...TR(5, 660)]];
    let ki = 0; while (ki < KEY.length - 2 && t >= KEY[ki + 1][0]) ki++;
    const kq = clamp((t - KEY[ki][0]) / (KEY[ki + 1][0] - KEY[ki][0])), kp = [1, 2, 3].map((n) => lerp(KEY[ki][n], KEY[ki + 1][n], SMO(kq))), mv = kq > 0 && kq < 1, sw = (ki % 2 ? -1 : 1) * Math.sin(Math.PI * kq);
    const on1 = ppl && t >= c.low, ha = E(c.hand - 0.14, c.hand, t, eo) * (1 - E(c.leave - 0.02, c.leave + 0.12, t, eo));
    const bx = kp[0] - B1.x - (t < c.leave ? 40 * near : 0), byy = kp[1] - B1.y - (mv ? 16 * Math.sin(Math.PI * kq) : 0);
    const tn = clamp((t - c.leave - 0.1) / 0.14), away = tn >= 0.5, sx = Math.max(0.78, Math.abs(Math.cos(Math.PI * tn)));   // the quick turn on the spot
    if (C0) { const r = (1062 - C0.z) / (kp[2] - C0.z), ox = C0.x * (1 - r), oy = C0.y * (1 - r), px = B1.x + bx, v = `translate(${f1(ox + r * px * (1 - sx))}px,${f1(oy)}px) scale(${(r * sx).toFixed(4)},${r.toFixed(4)})`, e = byId("bgD"); if (e.__tr !== v) { e.style.transform = v; e.__tr = v; }
      W.SETX.poseDoorClip(C0, kp[2] < 1112); }   // the clip lets go while he is wholly inside the opening: nothing pops
    const bs = { on: on1 && !away, tt: t, x: bx, y: byy, bob: 1.4 * Math.sin(t * 1.8), legL: mv ? 15 * sw : 0, legR: mv ? -15 * sw : 0, head: t >= c.land ? -7 : 0, headX: t >= c.land ? -10 : 0, headY: 6 * near, browUp: 5 * once(t, c.hv + 0.1, 0.5), lean: -2 * near };
    /* Tarik */
    const th = { on: phone || work, noL: 1, noR: 1, bob: 1.2 * Math.sin(t * 1.9 + 1), head: 0, blink: blink(t, 2.1), look: 0, lookY: 0, mood: "flat", bags: 0.5, glow: 0 };
    if (party) { Object.assign(th, { mood: "surprised", look: 2, lookY: 8, noR: 0, noL: 0, glow: 0.5 });
      if (inW(t, c.viral, c.dm)) Object.assign(th, { mood: "happy", blink: 0, glow: 0, y: -26 * Math.abs(Math.sin((t - c.viral) * 9)), head: 5 * Math.sin(t * 9), armL: 158 + 10 * Math.sin(t * 18) });
      if (t >= c.dm) Object.assign(th, { mood: "hopeful", lookY: 8 }); if (t >= c.scam - 0.9) Object.assign(th, { mood: "suspicious", lookY: 8 }); }
    if (late) { Object.assign(th, { mood: "disappointed", bags: 1, look: 2, lookY: 8, noR: 0, noL: 0, glow: 0.5, head: 4 }); if (t >= c.app + 0.2) Object.assign(th, { mood: "flat", head: 0 }); if (t >= c.save + 0.1) Object.assign(th, { mood: "hopeful" }); }
    /* v2 pain day: he starts cutting, it rings, he stops and answers; again; the third call stays at his ear */
    const rk = pain ? c.ring.filter((x) => t >= x).length : 0, ru = rk ? t - c.ring[rk - 1] : 9, ringing = rk > 0 && ru < 0.3, ear = rk > 0 && (rk === 3 ? ru >= 0.3 : ru >= 0.3 && ru < 0.62), stop = ringing || ear, earU = rk ? E(0.24, 0.36, ru, SMO) * (rk === 3 ? 1 : 1 - E(0.54, 0.64, ru, SMO)) : 0;
    if (pain) Object.assign(th, ringing ? { mood: "annoyed", look: 8, lookY: 6, blink: 0 } : ear ? { mood: "nervous", look: t >= c.k3 + 0.5 ? -8 : 6, lookY: -2, blink: 0, head: 5, sweat: rk === 3 ? (ru / 1.4) % 1 : 0 } : { mood: "dead", look: -8, lookY: 1, lean: -3, blink: 0 });
    if (full) Object.assign(th, { mood: t >= c.p3 ? "cool" : "hopeful", look: -8, lookY: 1, lean: -3, blink: 0 });
    if (t >= c.low) Object.assign(th, { mood: "surprised", look: 8, lookY: -6, blink: 0 });
    if (B) Object.assign(th, { mood: "terrified", look: 8, lookY: -8, head: 3, wide: 1.08 });
    if (t >= c.hand) Object.assign(th, { mood: "terrified", look: 8, lookY: -8, y: 9 * ha, sweat: E(c.hand, c.hand + 1.1, t, lin) });
    if (t >= c.leave + 0.5) Object.assign(th, { look: 8, lookY: -6, sweat: 0 });
    if (cta) Object.assign(th, { mood: "nervous", look: 0, lookY: 0, head: 0, y: 0, noL: 0, noR: 0, lean: 0, wide: 1 });
    if (t >= c.dm2) Object.assign(th, { mood: "nervous", look: 2, lookY: 8, glow: 0.5 });
    P2.pose(byId("tarH"), Object.assign(th, full && !cta ? { noR: 0 } : {}));
    const cutting = (pain && !stop) || (full && t < c.low && fl < 0.05), sL = shoulder(TH.x, TH.y, 1, th, 0), hold = work && !cta, rest = [HC.x + 128 + 2 * Math.sin(t * 3), 350], cutP = [HC.x + 76 + 10 * Math.sin(t * 26), QH - 56 + 34 * Math.sin(t * 13)];
    const H = drawArm("thA", sL, cutting ? cutP : pain || (full && t < c.low) ? [HC.x + 136, 372] : rest, 0, { off: !hold, need: 130, reach: cutting ? 190 : 136 });
    setO("clipH", hold ? 1 : 0); setT("clipH", `translate(${f1(H[0] + (cutting ? 1.6 * Math.sin(t * 160) : 0))} ${f1(H[1] - 26)}) rotate(-14)`);
    const sB = shoulder(TH.x, TH.y, 1, th, 1), zz = ringing ? 5 * Math.sin(t * 90) : 0, PB = drawArm("thB", sB, [lerp(TH.x + 78, TH.x + 72, earU) + zz, lerp(rk ? 432 : 470, 336, earU)], 1, { off: !pain, need: 130, reach: 150 });
    setO("phH", pain ? 1 : 0); setT("phH", `translate(${f1(PB[0] - 2)} ${f1(PB[1] - lerp(34, 12, earU))}) rotate(${f1(lerp(6, -8, earU))}) scale(1.2)`); setO("phW", ringing ? 1 : 0); setT("phW", `translate(${f1(PB[0])} ${f1(PB[1] - 34)}) scale(${f1(1 + 0.12 * Math.sin(t * 40))})`);
    /* the hand: his fist goes behind Tarik's shoulder, the fingers come over the front */
    const sR = shoulder(TH.x, TH.y, 1, th, 1);
    if (ha > 0) bs.handL = [lerp(60, sR[0] + 44 - (B1.x + bx) + 170, ha), lerp(520, sR[1] + 6 - (B1.y + byy) + 810, ha)];
    BG.pose(byId("bg1"), bs); BG.pose(byId("bg1b"), { on: on1 && away, tt: t, x: bx, y: byy, legL: bs.legL, legR: bs.legR });
    setO("bigH", ha > 0.75 ? 1 : 0); setT("bigH", `translate(${f1(sR[0] - 6)} ${f1(sR[1] - 18)})`);
  }

  /* ================= bubbles (dialogue only; each one ends before the next cut) ================= */
  const B = (id, who, lines, end, o) => Object.assign({ who, a: LS(id) - 0.05, b: Math.min(LE(id) + 0.12, end - 0.02), lines, at: LS(id) + 0.3 }, o);
  const bubbles = [
    B("e3g1", "lik", ["Koliko dugo šišaš?"], c.ans), B("e3t1", "tarQ", ["Šesti dan."], c.half), B("e3t7", "tarQ", ["A jeb…"], LS("e3t6") - 0.04, { top: 484, a: LS("e3t7") + 0.1, b: LS("e3t6") - 0.06 }), B("e3t6", "tarQ", ["Evo ga."], c.views - 0.1, { top: 484 }),
    B("e3t2", "tarP", ["Ne mogu reklamirat", "prevaru."], c.pain, { top: 486 }), B("e3k3", "pc", ["Brate, šišaš mene", "ili telefon?"], c.night),
    B("e3b1", "bg1", ["Gledali smo video."], c.hv, { top: 490 }), B("e3t5", "tarH", ["…Hvala?"], c.hand, { top: 985 }), B("e3b2", "bg1", ["Još šest dana."], c.ctaF, { top: 490 }),
  ];
  const heads = {
    lik: () => ({ Zl: 1000, x: 0, y: QH - 168 }), tarQ: () => ({ Zl: 985, x: tarX, y: 640 - 432 + 2 }), pc: () => ({ Zl: 990, x: HC.x, y: 640 - 432 + 70 + 34 }),
    tarH: () => ({ Zl: 985, x: TH.x, y: TH.y - 432 + 26 }), tarP: () => ({ Zl: 985, x: TH.x + 70, y: TH.y - 432 + 60 }), bg1: () => ({ Zl: 1062, x: B1.x + 50, y: B1.y - 810 + 40 }),
  };

  /* ================= THE PHONE (screen-fixed, the proven hand) ================= */
  const css = `.p3{position:absolute;inset:0;background:#141414;color:#F2EFE6;font-family:'Plus Jakarta Sans',sans-serif;overflow:hidden}.p3 *{box-sizing:border-box}.p3 .ab{position:absolute}
   .p3 .cm{left:22px;right:22px;top:486px;height:76px;border-radius:22px;background:#F2EFE6;color:#141414;display:flex;align-items:center;gap:14px;padding:0 18px;font-weight:800;font-size:29px;letter-spacing:-.6px}.p3 .av{width:46px;height:46px;border-radius:50%;background:#3F7F78;flex:none}
   .p3 .rw{display:flex;align-items:center;gap:12px;padding:15px 16px;border-top:1px solid rgba(255,255,255,.08)}.p3 .rw b{font-size:25px;letter-spacing:-.7px}.p3 .rw small{display:block;font:500 15px Inter;color:rgba(242,239,230,.6);margin-top:2px}.p3 .tg{margin-left:auto;font-weight:800;font-size:29px;border-radius:14px;padding:8px 12px;background:#F2EFE6;color:#141414}
   .p3 .lab{font:600 18px Inter;color:rgba(242,239,230,.6);margin-bottom:5px}.p3 .seg{display:flex;background:rgba(255,255,255,.08);border-radius:13px;padding:4px;gap:3px}.p3 .seg span{flex:1;height:50px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;color:rgba(242,239,230,.7)}.p3 .seg span.on{background:#F2EFE6;color:#141414}
   .p3 .in{background:rgba(255,255,255,.08);border-radius:14px;padding:9px 14px;font-weight:800;font-size:33px;flex:1;white-space:nowrap}.p3 .in i{font:500 16px Inter;color:rgba(242,239,230,.6);margin-right:6px}`;
  /* v4: the same man twice, a real people2d character (glasses, side tufts, the same jumper); on the right a glossy stock-photo wig cut out
     and pasted on: white cut-out edge, too big, crooked, his bald temple still showing on one side */
  LOOK.dmMan = { shirt: "#5E7F8C", top: "tee", acc2: "#4A6873", hair: "bald", hairC: "#6B4A30", skin: S.b, pants: "#2B2B33", browC: "#5A3A22", browW: 7, glasses: 1, belt: false };
  const wigD = "M17 96 C6 78 4 52 20 34 C14 14 38 -6 62 0 C82 -20 122 -14 134 6 C158 8 168 36 158 56 C164 74 156 92 146 102 C142 84 136 72 124 66 C104 76 76 62 58 70 C42 72 30 80 17 96Z";
  const wig = `<g transform="translate(9 -6) rotate(8 80 60)"><path d="${wigD}" fill="#3A2012" stroke="#FFFFFF" stroke-width="13" stroke-linejoin="round"/><path d="${wigD}" fill="#3A2012"/><path d="M30 76 C22 46 44 18 76 22 M46 64 C42 40 62 26 90 30 C112 32 128 44 132 60 M70 60 C74 46 92 42 108 52 M60 8 C86 -6 118 -2 128 16 M142 84 C152 62 150 40 134 26" stroke="#6E4224" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 30 C66 14 92 12 112 22" stroke="#B57A48" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  const man = (id, x, extra) => `<g transform="translate(${x - 80 * 0.84} ${-8 - 106 * 0.84}) scale(.84)"><g id="${id}">${P2.svg(id, LOOK.dmMan)}</g>${extra}</g>`;
  const dmHTML = `<div class="ab" style="left:0;right:0;top:52px;height:66px;display:flex;align-items:center;gap:12px;padding:0 20px;background:#1f1f22"><div class="av" style="background:#C8343B;display:flex;align-items:center;justify-content:center;font-weight:800">$</div><div><div style="font-weight:800;font-size:21px">super_kosa_777</div><div style="font:500 14px Inter;opacity:.6">Zahtjev za poruku</div></div></div>
    <div class="ab" style="left:16px;right:16px;top:132px;border-radius:26px;background:#F2EFE6;color:#141414;padding:16px 16px 18px"><div style="font-weight:800;font-size:37px;line-height:1.04;letter-spacing:-1.2px;color:#C8343B">KOSA ZA 3 DANA!</div>
    <svg width="326" height="226" viewBox="-163 -114 326 226" style="display:block;margin:10px 0 8px"><defs>${[-163, 5].map((x, i) => `<clipPath id="dmC${i}"><rect x="${x}" y="-114" width="158" height="226" rx="14"/></clipPath>`).join("")}</defs>${[["dmA", -84, "#BFC7CC", "", "PRIJE"], ["dmB", 84, "#FFD84A", wig, "POSLIJE"]].map(([id, x, bg, w, lb], i) => `<g clip-path="url(#dmC${i})">${rect(x - 79, -114, 158, 226, bg)}${man(id, x, w)}${rect(x - 79, 76, 158, 36, "#141414")}<text x="${x}" y="102" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="#F2EFE6">${lb}</text></g>`).join("")}</svg>
    <div style="font-weight:800;font-size:38px;line-height:1.04;letter-spacing:-1.2px">1<span style="letter-spacing:-.1em">.2</span>00 KM<br>za jedan video</div></div><div class="ab" style="left:16px;right:16px;top:542px;display:flex;gap:10px;font-weight:800;font-size:21px;text-align:center"><div style="flex:1;padding:15px 0;border-radius:20px;background:rgba(255,255,255,.12)">Obriši</div><div style="flex:1;padding:15px 0;border-radius:20px;background:#F2EFE6;color:#141414">Prihvati</div></div>`;
  const callRow = (i) => `<div id="cr${i}" class="ab" style="left:16px;right:16px;top:${330 + i * 92}px;height:80px;border-radius:24px;background:#2a2a2e;display:flex;align-items:center;gap:14px;padding:0 18px"><div class="av" style="background:#C8343B;display:flex;align-items:center;justify-content:center"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 3l4 1 1 5-3 2a12 12 0 0 0 5 5l2-3 5 1 1 4c0 2-2 3-4 3C9 20 3 12 3 7c0-2 1-4 3-4Z" fill="#fff"/></svg></div><div><div style="font-weight:800;font-size:23px">Nepoznat broj</div><div style="font:500 16px Inter;opacity:.65">Propušten poziv</div></div></div>`;
  const row = (a, b, tg, id = "") => `<div class="rw" ${id ? `id="${id}"` : ""}><div><b>${a}</b><small>${b}</small></div><span class="tg">${tg}</span></div>`;
  let R;
  function init() {
    document.head.appendChild(Object.assign(document.createElement("style"), { textContent: css + ChairoApp.css }));
    R = HandPhone.create({ skin: [S.b, "#C98F66"], sleeve: [LOOK.tarik.shirt, LOOK.tarik.acc2] }); byId("bub").before(R.el);
    const CC = ["#E7C266", "#C8343B", "#3FBF6A", "#4C9BE8", "#F2EFE6", "#FF8A2B"];
    R.el.insertAdjacentHTML("beforebegin", `<div id="conf" data-layout-ignore style="position:absolute;inset:0;z-index:54;visibility:hidden;pointer-events:none"><svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0">${Array.from({ length: 64 }, (_, i) => `<g id="cf${i}">${i % 3 ? rect(-16, -25, 32, 50, CC[i % 6], 5) : circ(0, 0, 19, CC[i % 6])}</g>`).join("")}${Array.from({ length: 9 }, (_, i) => `<g id="ch${i}">${path("M0 34 C-58 -6 -38 -50 -10 -38 Q-2 -34 0 -24 Q2 -34 10 -38 C38 -50 58 -6 0 34Z", "#E5484F", 'stroke="#FBF8F0" stroke-width="6" stroke-linejoin="round"')}</g>`).join("")}</svg></div>`);
    const ph = IPhone.create(R.screenHost, { id: "p3", time: "18:20", battery: 41, glare: false });
    ph.content.innerHTML = `<div class="p3" id="sV"><svg class="ab" style="left:0;top:0" width="390" height="844" viewBox="0 0 390 844">${rect(0, 0, 390, 844, "#CBE6EF")}${rect(0, 300, 390, 544, "#D8CCB6")}<g transform="translate(70 70) scale(1.55)">${P2.svg("thF", LOOK.likF)}</g></svg>
      <div class="ab" style="left:0;right:0;top:280px;height:564px;background:linear-gradient(transparent,rgba(11,11,11,.88) 22%)"></div><div class="ab" style="left:0;right:0;top:358px;text-align:center;font-weight:800;font-size:70px;line-height:1;letter-spacing:-3px" id="vN">0</div><div class="ab" style="left:0;right:0;top:430px;text-align:center;font-weight:800;font-size:28px">pregleda</div>
      <div class="ab cm" id="vC"><div class="av"></div>Idi na lajv!</div></div>
      <div class="p3" id="sC"><div class="ab" style="left:0;right:0;top:92px;text-align:center;font-weight:800;font-size:150px;line-height:1;letter-spacing:-7px;color:#E5484F">83</div><div class="ab" style="left:0;right:0;top:248px;text-align:center;font-weight:800;font-size:31px;letter-spacing:-.6px">propuštena poziva</div>${[0, 1, 2, 3, 4].map(callRow).join("")}</div>
      <div class="p3" id="sA">${ChairoApp.html("ca")}</div>
      <div class="p3" id="sD">${dmHTML}</div>`;
    [["dmA", { mood: "disappointed", lookY: 3, head: -4, headY: 3 }], ["dmB", { mood: "grin", head: 3 }]].forEach(([id, st]) => { P2.pose(byId(id), Object.assign({ noLegs: 1 }, st)); byId(id).style.visibility = "inherit"; });   // posed once, a still photo
    window.__frameHooks = (window.__frameHooks || []).concat([posePhone]);
  }
  const css1 = (id, k, v) => { const e = typeof id === "string" ? byId(id) : id, q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const tx = (id, v) => { const e = byId(id); if (e.textContent !== v) e.textContent = v; };
  function posePhone(t) {
    const cf = inW(t, c.viral, c.dm + 0.5); css1("conf", "visibility", cf ? "visible" : "hidden");
    if (cf) { const u = t - c.viral, fade = 1 - E(c.dm, c.dm + 0.45, t, lin);
      for (let i = 0; i < 64; i++) { const sd = i % 2 ? 1 : -1, vx = sd * (120 + 620 * hsh(i, 1)), vy = -(700 + 1150 * hsh(i, 2)), d = (1 - Math.exp(-2.1 * u)) / 2.1; setT(`cf${i}`, `translate(${f1(560 + sd * 210 + vx * d + 22 * Math.sin(t * 6 + i))} ${f1(980 + vy * d * 1.5 + 330 * u * u)}) rotate(${f1(i * 40 + 320 * u * sd)}) scale(1 ${f1(Math.cos(t * 9 + i))})`); setO(`cf${i}`, fade); }
      for (let i = 0; i < 9; i++) { const q = (u - i * 0.17) / 1.15, v = q > 0 && q < 1; setO(`ch${i}`, v ? fade * Math.min(1, 4 * (1 - q)) : 0); if (v) setT(`ch${i}`, `translate(${f1(560 + (i % 2 ? 365 : -365) + 34 * Math.sin(q * 7 + i))} ${f1(1330 - 720 * q)}) rotate(${f1(12 * Math.sin(q * 6 + i))}) scale(${f1(1.1 + 0.2 * (i % 3))})`); } }
    const r0 = inW(t, c.views, c.pain), rL = inW(t, c.night, c.full), r1 = r0 || rL, r2 = t >= c.ctaF; css1(R.el, "visibility", r1 || r2 ? "visible" : "hidden"); if (!(r1 || r2)) return;
    const a = r0 ? E(c.views, c.views + 0.28, t, eo) : rL ? E(c.night, c.night + 0.26, t, eo) : E(c.ctaF + 0.1, c.ctaF + 0.42, t, eo), out = r0 ? E(c.pain - 0.16, c.pain, t, (x) => x * x) : rL ? E(c.full - 0.16, c.full, t, (x) => x * x) : 0;
    const bz = inW(t, c.night + 0.12, c.night + 0.5) ? 4 * Math.sin(t * 80) : inW(t, c.viral, c.viral + 0.25) ? 9 * Math.sin(t * 60) : inW(t, c.dm, c.dm + 0.2) || inW(t, c.dm2, c.dm2 + 0.2) ? 4 * Math.sin(t * 80) : 0;
    /* v3: as the app opens the phone comes close (the UI itself is never altered): the launch, the list, the sheet's fields, the button, the saved rule */
    /* v4: it stays below his chin (top edge ~ y 385) so his face is in the frame the whole time; a small push for the saved rule */
    const z = rL ? E(c.open, c.open + 0.45, t, SMO) : 0, z2 = rL ? E(c.save + 0.1, c.save + 0.42, t, SMO) : 0, sc = lerp(lerp(1.28, 1.92, z), 2.25, z2), cy = lerp(1428, 404 + 422 * sc, z);
    css1(R.el, "transform", `translate(${f1(560 - 20 * z + bz)}px,${f1(cy + 1100 * (1 - a) + (900 + 900 * z) * out)}px) rotate(${f1(-3 + 5 * (1 - a) + 2 * z)}deg) scale(${sc.toFixed(4)})`);
    const tm = R.el.querySelector(".tm"), tv = r2 ? "23:04" : rL ? "23:48" : "18:20"; if (tm && tm.textContent !== tv) tm.textContent = tv;
    const u = E(c.views + 0.1, c.viewsEnd - 0.1, t, (x) => 1 - Math.pow(1 - x, 2)); tx("vN", HUD.fmt(r2 ? 300000 : 300000 * u)); css1("vN", "transform", `scale(${(1 + 0.22 * once(t, c.viewsEnd - 0.1, 0.4)).toFixed(3)})`); css1("vN", "color", r0 && t >= c.viewsEnd - 0.1 ? "#FFD95E" : "#F2EFE6");
    const cm = E(c.live - 0.04, c.live + 0.2, t, eb); css1("vC", "opacity", String(f1(clamp(cm * 3)))); css1("vC", "transform", `translateY(${f1(40 * (1 - cm))}px)`);
    /* the DM slides in from the top, is swiped away to the left; at the end it is back and stays */
    const dIn = rL ? 0 : r0 ? E(c.dm, c.dm + 0.24, t, eo) : E(c.dm2, c.dm2 + 0.24, t, eo), sw = r0 ? E(c.swipe, c.swipe + 0.22, t, (x) => x * x) : 0;
    css1("sD", "transform", `translate(${f1(-430 * sw)}px,${f1(-860 * (1 - dIn))}px)`); css1("sD", "visibility", dIn > 0 && sw < 1 ? "inherit" : "hidden");
    const calls = rL, app = rL && t >= c.home; css1("sC", "visibility", calls && !app ? "inherit" : "hidden"); css1("sA", "visibility", app ? "inherit" : "hidden"); css1("sV", "visibility", calls ? "hidden" : "inherit");
    for (let i = 0; i < 5; i++) { const t0 = c.night - 0.1 + i * 0.07, q = E(t0, t0 + 0.16, t, eb); css1(`cr${i}`, "opacity", t >= t0 ? "1" : "0"); css1(`cr${i}`, "transform", `translateY(${f1(-36 * (1 - q))}px)`); }
    if (!app) return;
    const iv = (x) => Math.round(x / 15) * 15, sheet = E(c.add + 0.05, c.add + 0.33, t, eo) * (1 - E(c.save + 0.12, c.save + 0.38, t, eo)), order = [0, 2, 3, 4, 5, 6], fr = iv(lerp(540, 1260, E(c.time + 0.1, c.time + 0.4, t, SMO))), AT = ChairoApp.at, touch = inW(t, c.tap - 0.07, c.tap + 0.06) ? AT.icon : inW(t, c.add - 0.07, c.add + 0.06) ? AT.add : inW(t, c.tapDop - 0.07, c.tapDop + 0.07) ? AT.doplata : inW(t, c.time + 0.07, c.time + 0.42) ? AT.grip(fr) : inW(t, c.pctUp - 0.03, c.pctUp + 0.38) ? AT.plus : inW(t, c.save - 0.08, c.save + 0.1) ? AT.save : null;
    ChairoApp.pose("ca", { home: t < c.open + 0.25, press: t >= c.tap, open: E(c.open, c.open + 0.22, t, eo), splash: 1 - E(c.add - 0.34, c.add - 0.2, t, lin), list: t >= c.add - 0.35, saved: t >= c.save + 0.12, sheet,
      kind: E(c.tapDop, c.tapDop + 0.22, t, eo), days: [0, 1, 2, 3, 4, 5, 6].map((d) => (d === 1 ? true : t >= c.tapDop + 0.16 + 0.05 * order.indexOf(d))), to: iv(lerp(720, 1440, E(c.time - 0.16, c.time + 0.06, t, SMO))), from: fr,
      value: Math.round(lerp(10, 100, E(c.pctUp, c.pctUp + 0.35, t, lin)) / 5) * 5, touch });
  }
  return { sets: [square, basement], shot, sharp: CUTS.map((x) => [x - 0.02, x + 0.2]), bubbles, heads, init, pose: { square: poseSq, basement: poseBasement } };
};

/* ================================================================ PART 3: the DOM layer: the HUD, "+0 KM", the vote card ================================================================ */
window.Z.film = function (tl) {
  const Z = window.Z, c = Z.T.cues, S = Z.series, M = Z.money, L = S.labels, IR = { immediateRender: false };
  const day = (n) => ["day", L.day, `${n}/${S.days}`], debt = (n) => ["debt", L.debt, `${HUD.fmt(n)} KM`], paid = (rem) => (M.total - rem) / M.total, daySet = (t, a, b) => HUD.count(tl, t - 0.012, "day", a, b, 0.01, L.day, `/${S.days}`), dayTo = (t, a, b) => HUD.count(tl, t, "day", a, b, 0.2, L.day, `/${S.days}`);
  HUD.whole = true;                                                       // ep3: PLAĆENO in whole % (1 % → 2 % → 5 % → 12 %)
  HUD.mount();
  HUD.recap2(tl, c.rec, c.recOut, Object.assign({ stampAt: c.stamp }, Z.recap));
  HUD.bar(tl, c.hud, [day(4), debt(M.d0)]); HUD.prog(tl, c.hud, true, paid(M.d0)); HUD.count(tl, c.hud, "debt", M.d0 - 0.001, M.d0, 0.01, L.debt); dayTo(c.hud, 3.999, 4);
  HUD.count(tl, c.coin0 + 0.28, "debt", M.d0, M.tips, c.coin1 - c.coin0, L.debt); HUD.progTo(tl, c.coin0 + 0.28, paid(M.d0), paid(M.tips), c.coin1 - c.coin0);
  dayTo(c.empty + 0.1, 4, 5);
  document.getElementById("root").insertAdjacentHTML("beforeend", `<div id="zero3" data-layout-ignore style="position:absolute;left:0;right:0;top:1150px;z-index:60;text-align:center;font:800 120px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px;color:#C8343B;text-shadow:0 5px 0 #FBF8F0,5px 0 0 #FBF8F0,-5px 0 0 #FBF8F0,0 -5px 0 #FBF8F0,0 12px 26px rgba(0,0,0,.35);opacity:0">+0 KM</div>`);
  tl.fromTo("#zero3", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", ...IR }, c.zero); tl.set("#zero3", { opacity: 0 }, c.sq - 0.1);
  HUD.shake(tl, c.zero, "debt");
  daySet(c.sq, 5, 6); daySet(c.pain, 6, 7); daySet(c.full, 7, 8);          // v2: the day flips on the first frame of each new day
  HUD.count(tl, c.night + 0.15, "debt", M.tips, M.phone, 0.5, L.debt); HUD.progTo(tl, c.night + 0.15, paid(M.tips), paid(M.phone), 0.5);
  /* v4: the counter leaves before the phone comes close and is back, with DAN 8, as the new day opens */
  ["#hudbar", "#hudprog"].forEach((q) => { tl.fromTo(q, { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.24, ease: "power2.in", ...IR }, c.open - 0.12); tl.fromTo(q, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", ...IR }, c.full + 0.04); });
  /* the money beat: +10, +10, 21:00, +20, +20, then the bar jumps */
  const stk = (id, top, left, css, txt) => document.getElementById("root").insertAdjacentHTML("beforeend", `<div id="${id}" data-layout-ignore style="position:absolute;top:${top}px;${left};z-index:60;text-align:center;font:800 130px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-4px;opacity:0;${css}">${txt}</div>`);
  const ol = (w) => `text-shadow:0 ${w}px 0 #FBF8F0,${w}px 0 0 #FBF8F0,-${w}px 0 0 #FBF8F0,0 -${w}px 0 #FBF8F0,${w}px ${w}px 0 #FBF8F0,-${w}px ${w}px 0 #FBF8F0,${w}px -${w}px 0 #FBF8F0,-${w}px -${w}px 0 #FBF8F0,0 14px 28px rgba(0,0,0,.4)`;
  [[c.p1, 10], [c.p2, 10], [c.p3, 20], [c.p4, 20]].forEach(([t0, n], i) => { const id = `pay${i}`, big = n === 20;
    stk(id, big ? 1100 : 1130, "left:0;right:100px", `color:${big ? "#FFCB1F" : "#2F8A4E"};${big ? `font-size:190px;letter-spacing:-6px;${ol(9).replace(/#FBF8F0/g, "#141414")}` : ol(7)}`, `+${n} KM`);
    tl.fromTo(`#${id}`, { opacity: 0, scale: 0.5, y: 0 }, { opacity: 1, scale: 1, duration: 0.14, ease: "back.out(2.4)", ...IR }, t0);
    tl.fromTo(`#${id}`, { opacity: 1, y: 0 }, { opacity: 0, y: -150, duration: 0.16, ease: "power2.in", ...IR }, t0 + 0.42); });
  stk("nine3", 560, "left:566px", "font-size:84px;letter-spacing:-2px;padding:14px 28px 16px;background:#FFD95E;color:#141414;border:6px solid #141414;border-radius:26px;box-shadow:8px 8px 0 #141414", "21:00");
  tl.fromTo("#nine3", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2.4)", ...IR }, c.nine - 0.04); tl.set("#nine3", { opacity: 0 }, c.low);
  HUD.count(tl, c.jump, "debt", M.phone, M.day, 0.45, L.debt); HUD.progTo(tl, c.jump, paid(M.phone), paid(M.day), 0.45);
  HUD.barSwap(tl, c.needSw, [day(8), ["need", "TREBA", `${M.need} KM/DAN`]]);
  HUD.prog(tl, c.cta - 0.1, false);
  HUD.vote(tl, c.cta, { kicker: S.vote.kicker, a: Z.vote.a, b: Z.vote.b, label: S.vote.label, foot: S.vote.foot, follow: S.vote.follow, litA: c.optA, litB: c.optB });
};
