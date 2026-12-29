/* episodes/masinica-full.js: the next day, the full shop. Sets: full = Haris in the chair, Kenan, three men on the bench behind | ben = close on the bench | out = Haris is out of the chair: he fights somebody who isn't there, is hit, picked up, thrown, headspin, flies off, while Kenan cuts the air with his eyes shut. FULL(W, M) → { poses }.
   What the question is, nobody says and nobody shows: an exploding head, a finger across the throat, a fight with nobody, a headspin, a flight. The bench, the three men and the way they laugh: brojim-glave (its folder is untouched). A man on the bench sits by the middle of his head: seat(X, Y, s). */
window.FULL = function (W, M) {
  const { c, LINES, LS, LE, E, eo, lerp, clamp, inW, f1, rect, circ, ell, path, setT, setO, byId, poseClock, SET } = W, { fig, show, A, sv, lay, bp, hp, Q, g, sm3, KEN, HAR, HARC, clipG, clip, handOf, bzG, bz, flow, body, stand, seat, talk, mute, nods, mv, chair, shins, poseChair, box } = M, sin = Math.sin, w = (i, n) => LINES[i].words[n];
  const LK = CAST.LOOK, BN = ["tarik", "senad", "mirza"], WOOD = Q.WOOD, WOOD2 = Q.WOOD2, DAY2 = 10 * 60 + 32, mvp = (P, G, q) => [lerp(P[0], G[0], q), lerp(P[1], G[1], q)], sp = (t, t0, a, f, d) => (t > t0 ? a * Math.exp(-(t - t0) * d) * sin((t - t0) * f) : 0);
  Object.assign(P2.MOOD, { laugh: ["eyesH", "browU", "mL"], puff: ["eyesO", "browU", "mP"], yell: ["eyesO", "browA", "mL"], rage: ["eyesO", "browA", "mP"], croak: ["eyesC", "browU", "mT"], fight: ["eyesO", "browA", "mP"], bliss: ["eyesC", "browN", "mS"] });

  /* ================= the bench and the men on it; floor = unit 640, like every seat here ================= */
  const benchG = (id, hw) => g(id, ell(0, 648, hw + 24, 16, "rgba(60,35,15,.22)") + rect(-hw, 462, hw * 2, 22, WOOD, 8) + rect(-hw, 500, hw * 2, 18, WOOD, 7) + [-hw + 12, -hw * 0.34, hw * 0.34 - 13, hw - 25].map((x) => rect(x, 462, 13, 108, WOOD2, 3)).join("") + [-hw + 16, hw - 34].map((x) => rect(x, 578, 18, 68, WOOD2, 4)).join("") + rect(-hw - 8, 560, hw * 2 + 16, 25, "#A97F53", 8) + rect(-hw - 8, 577, hw * 2 + 16, 8, WOOD2, 3));
  const lap = (id, col, shoe = "#1c1c1c") => g(id, [-1, 1].map((q) => rect(q * 27 - 15, 590, 30, 52, col, 10) + `<path d="M${q * 28 - 23} 652 Q${q * 28 - 24} 632 ${q * 28} 632 Q${q * 28 + 24} 632 ${q * 28 + 23} 652Z" fill="${shoe}"/>` + rect(q * 26 - 24, 546, 48, 62, col, 22) + `<path d="M${q * 26 - 13} 560 Q${q * 26} 551 ${q * 26 + 13} 560" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("") + path("M-3 558 h6 v44 h-6Z", "rgba(0,0,0,.22)"));
  /* he sits on the floor: the legs stretched out towards us, the soles in front */
  const flo = (id, col) => g(id, ell(0, 654, 92, 15, "rgba(60,35,15,.25)") + [-1, 1].map((q) => rect(q * 32 - 23, 566, 46, 66, col, 22) + `<g transform="rotate(${q * 14} ${q * 37} 632)">${rect(q * 37 - 21, 596, 42, 58, "#EDE6D6", 19)}${rect(q * 37 - 16, 602, 32, 46, "#5B5F66", 14)}${path(`M${q * 37 - 9} 612 h18 M${q * 37 - 9} 622 h18 M${q * 37 - 9} 632 h18`, "none", 'stroke="rgba(255,255,255,.28)" stroke-width="3.5"')}</g>`).join(""), 'opacity="0"');
  const PROP = { tarik: `<g transform="rotate(-4)">` + rect(-40, -24, 80, 46, "#1D1F25", 9) + rect(-34, -19, 68, 36, "#7FD1E8", 5) + circ(-12, 2, 9, "#F2C14B") + rect(4, -8, 20, 8, "#D23B34", 3) + "</g>",
    mirza: `<path d="M-40 -34 L36 -40 L40 30 L-36 36Z" fill="#F4F1E6"/><path d="M36 -40 L44 -34 L47 34 L40 30Z" fill="#CFCABB"/><g>${[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((q) => ((r * 3 + q * 5) % 4 ? "" : rect(-28 + q * 9.6, -24 + r * 9.6, 9, 9, "#2A2A2E"))).join("")).join("")}</g>`,
    /* the tea in its little waisted glass */
    senad: `<path d="M-15 -34 H15 Q9 -12 14 14 Q14 22 0 22 Q-14 22 -14 14 Q-9 -12 -15 -34Z" fill="rgba(255,255,255,.55)" stroke="rgba(255,255,255,.9)" stroke-width="2"/><path d="M-12 -22 H12 Q8 -8 12 12 Q12 18 0 18 Q-12 18 -12 12 Q-8 -8 -12 -22Z" fill="#B5482A"/>` };
  const BH = { tarik: [["rest", "fist"], ["rest", "fist"]], senad: [["rest", "flat"], ["fist"]], mirza: [["fist", "rest"], ["fist", "rest"]] };
  const guy = (p, n, on) => { const id = p + n, L = LK[n], f = fig(id, L, BH[n][0], BH[n][1], on), b = box(id, L), arms = f.html.slice(b.length); return [lay(b, on), lay(sv(lap(id + "L", L.pants) + flo(id + "F", L.pants) + g(id + "P", PROP[n])), on), lay(arms, on)]; };
  /* o: which set (s, Y, xs), prefix, bench half width */
  const GEO = { u: { s: 1.35, Y: 526, xs: [190, 528, 862], hw: 372 }, b: { s: 2.05, Y: 985, xs: [200, 536, 868], hw: 262 }, o: { s: 1.35, Y: 526, xs: [190, 528, 862], hw: 372 } };
  const benchSet = (p, on) => [lay(sv(benchG(p + "Bn", GEO[p].hw)), on), ...BN.flatMap((n) => guy(p, n, on))];

  const HAW = [27, 25, 29, 26], ha = (t, i) => Math.pow(0.5 + 0.5 * sin(t * HAW[i % 4] + i * 1.7), 0.8);
  const LGP = { tarik: { lean: -1, head: -6, hy: -10, turn: 0.2 }, senad: { lean: 2, head: -4, hy: -8, turn: -0.2 }, mirza: { lean: -1, head: 6, hy: 7, turn: 0.2 }, haris: { lean: 0, head: -8, hy: -7, turn: -0.1 } };
  /* how much everybody laughs: the shop explodes, a little less in the wide picture, less again behind the glass */
  const lau = (t, d = 0) => E(c.laugh + d, c.laugh + d + 0.14, t, eo) * (1 - 0.25 * E(c.back1, c.back1 + 0.3, t)) * (1 - 0.4 * E(c.cta + 0.6, c.cta + 1.6, t));
  const laughSt = (st, n, t, am, i) => { const h = ha(t, i), q = LGP[n]; if (am <= 0.02) return st; st.lean = (st.lean || 0) + q.lean * am; st.head = lerp(st.head || 0, q.head + 4 * (h - 0.5), am); st.headY = lerp(st.headY || 0, q.hy + 5 * (h - 0.5), am); st.turn = lerp(st.turn || 0, q.turn, am); st.bob += am * (3 + 8 * h); st.look = lerp(st.look || 0, 0, am); if (am > 0.34) { st.mood = "laugh"; st.mlk = 0.6 + 0.42 * h; st.blink = 0; } else { st.mood = "joy"; } return st; };

  /* one man: what he does before, how he hears it, how he waits, how he laughs */
  function poseGuy(p, n, t) {
    const G = GEO[p], i = BN.indexOf(n), id = p + n, X = G.xs[i], s = G.s, hr = c.ben1 + [0.08, 0.26, 0.4][i], am = lau(t, [0, 0.07, 0.13][i]), toH = p === "b" ? [-1, 6] : [clamp((330 - X) / 60, -8, 8), 8], toK = p === "b" ? [7, 6] : [clamp((765 - X) / 45, -8, 8), 8], sl = i ? 0 : E(c.slide, c.thump, t, (x) => x * x);
    const st = body(t, 0.6 + i * 1.7, { X, Y: G.Y, s, mood: ["warm", "calm", "calm"][i], look: [-1, 5, -1][i], lookY: [6, 2, 6][i], headY: [5, 0, 5][i], head: [0, 2, -3][i] }, [
      [hr, 0.14, { look: toH[0], lookY: toH[1], headY: -5, head: 0, turn: toH[0] * 0.03, mood: "shockO" }, eo], [c.toK + 0.05 * i, 0.12, { look: toK[0], lookY: toK[1], turn: toK[0] * 0.04, mood: "shockO" }], [c.b3e + 0.08, 0.1, { mood: "asks", headY: -2 }], [c.us1 + 0.1 * i, 0.16, { mood: "puff", headY: -5 }], [c.da + 0.12, 0.1, { mood: "asks" }],
    ]);
    if (p === "o") { const l = clamp((HX(t) - X) / 45, -9, 9); st.look = l; st.lookY = 8; st.turn = l * 0.035; st.mood = "shockO"; st.head = l * 0.5 + 15 * upside(t) * [1, -1, -1][i]; }
    if (t > hr - 0.05) st.blink = 0; if (inW(t, c.b3e, c.laugh)) st.bob *= 0.2;
    laughSt(st, n, t, am, i);
    /* Tarik slides off the bench and stays on the floor */
    if (sl > 0) { st.Y += 70 * s * sl + sp(t, c.thump, -7 * s, 24, 9); st.lean += -7 * sin(Math.PI * sl); }
    seat(st); show(id, st); const T = (e, y = 0) => setT(e, `translate(${X} ${f1(G.Y + 266 * s - 640 * s + y)}) scale(${s})`); T(id + "L", 70 * s * sl); T(id + "F"); setO(id + "L", sl > 0.55 ? 0 : 1); setO(id + "F", sl > 0.55 ? 1 : 0);
    const B = (x, y) => bp(st, x, y), h = ha(t, i), lift = E(hr, hr + 0.2, t, eo);
    if (n === "tarik") { const bel = Math.min(1, am * 1.6), P = B(80, 256 + 10 * lift); A(id, st, 0, mvp(B(60, 262 + 10 * lift), B(66, 252 + 5 * h), bel), { h: "rest", abs: lerp(52, 96, bel), m: 1 }); A(id, st, 1, mvp(B(100, 262 + 10 * lift), B(98, 262 + 5 * h), bel), { h: "rest", abs: lerp(-52, -96, bel) }); setT(id + "P", `translate(${f1(P[0])} ${f1(P[1])}) scale(${s})`); setO(id + "P", t < c.laugh + 0.1 ? 1 : 0); }
    if (n === "senad") { /* the tea stops in front of his mouth; later he saves it while he slaps his knee */
      const k = E(c.day + 0.3, c.day + 1.1, t, sm3) * (1 - E(hr + 0.1, hr + 0.4, t, sm3)) , tea = mvp(mvp(B(112, 244), B(100, 196), k), B(152, 236 - 6 * h), Math.min(1, am * 1.5)), kn = B(46, 272), up = am > 0.3 ? Math.pow(Math.max(0, sin((t - c.laugh) * 10.5)), 0.7) : 0; A(id, st, 1, tea, { h: "fist", abs: 0, m: 0, el: [0.7, 1] }); setT(id + "P", `translate(${f1(tea[0])} ${f1(tea[1] - 8 * s)}) rotate(${f1(am * 6 * (h - 0.5))}) scale(${f1(s * 0.95)})`); A(id, st, 0, mvp(kn, B(14, 240), up), { h: "rest", abs: lerp(168, 206, up), m: 1 }); }
    if (n === "mirza") { const wp = am > 0.3 ? E(c.laugh + 0.55, c.laugh + 0.8, t, sm3) : 0, dn = lift * 12, P = B(82, 250 + dn); A(id, st, 0, mvp(B(48, 262 + dn), hp(st, 42 + 5 * h, 128), wp), { h: "fist", abs: lerp(40, 25, wp), m: 1 }); A(id, st, 1, B(116, 256 + dn), { h: "fist", abs: 12 }); setT(id + "P", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(-4 + 5 * am * (h - 0.5))}) scale(${s})`); }
  }
  const poseBench = (p, t) => { const G = GEO[p]; setT(p + "Bn", `translate(540 ${f1(G.Y + 266 * G.s - 640 * G.s)}) scale(${G.s})`); BN.forEach((n) => poseGuy(p, n, t)); };

  /* ================= SET full ================= */
  const HC = [326, 1200, 2.05], KC = [768, 1052, 2.35], KK = 2.2, HARA = { shirt: HAR.shirt, skin: HAR.skin, acc2: HAR.acc2 };
  const armsOf = (id, L, h0, h1) => fig(id, L, h0, h1, null, { back: 1 }).html.replace(/<div[\s\S]*$/, "");
  SET.full = () => [lay(Q.wrap(Q.roomBack("u", { clock: 1 }), Q.BW)), ...benchSet("u"), lay(sv(chair("uCh") + g("uPl", M.plate) + shins("uS", HAR.pants, HAR.boot, 1))), fig("uK", KEN, ["rest"], ["rest"]), lay(armsOf("uHx", HARA, ["fist"], ["fist"])), fig("uH", HARC, [], []), lay(armsOf("uHf", HARA, [], ["point"])), lay(sv([0, 1].map((k) => M.HANDS.fist[0]("uBf" + k, HAR.skin) + M.HANDS.wave[0]("uBw" + k, HAR.skin)).join("") + clipG("uL", KEN.skin) + bzG("uB")))];
  /* Haris in the chair: asks as if it were nothing; under the noise horns, then the finger across his throat; later he drops back into the chair, sits as if nothing had happened, waits, laughs */
  function harSt(X, Y, s, t) {
    const H = body(t, 0.9, { X, Y, s, look: 8, lookY: -4, turn: 0.3, head: 2, mood: "glad" }, [[LS("l6") - 0.1, 0.18, { look: 2, lookY: 0, turn: 0.06, head: 3 }], [w("l6", 3), 0.18, { look: 8, lookY: -4, turn: 0.32, head: -2, mood: "joy" }], [c.b3 + 0.3, 0.18, { look: 0, lookY: 0, turn: 0, mood: "joy" }],
      [c.boom1, 0.06, { mood: "shockO", headY: -7 }], [c.boom1 + 0.24, 0.1, { mood: "asks", headY: 3 }], [c.boom2, 0.06, { mood: "shockO", headY: -9 }], [c.handE, 0.16, { mood: "asks", look: 3, headY: 0 }], [c.slit + 0.04, 0.3, { head: 5, look: 0 }], [c.slitE - 0.04, 0.1, { mood: "croak", head: -15, headY: 7 }, eo], [c.slitE + 0.3, 0.14, { mood: "joy", head: 0, headY: 0, look: 8, lookY: -4, turn: 0.3 }], [c.sit, 0.01, { mood: "glad", look: 0, lookY: 0, turn: 0, head: 0, headY: 0 }], [c.sat + 0.24, 0.2, { look: 9, lookY: -5, turn: 0.36, head: 4, mood: "asks" }],
      [c.ask - 0.04, 0.12, { head: -3, mood: "glad" }], [LE("l7") + 0.04, 0.2, { head: 5, mood: "asks" }], [c.da + 0.14, 0.1, { mood: "puff", head: 0 }]]);
    talk(H, t, "l6", "l7"); if (inW(t, c.b3, c.slitE - 0.04) || inW(t, c.slitE + 0.42, c.out)) mute(H, t); laughSt(H, "haris", t, lau(t, 0.04), 3); if (t > c.b3) H.blink = 0; return H;
  }
  function poseFull(t) {
    poseClock("uck", ...Q.CLK.slice(0, 2), DAY2 + (t > c.sit ? 1 : 0)); poseBench("u", t); const on = M.runs(t), H = harSt(...HC, t); seat(H);
    /* he drops back into the chair: falls, sinks in, comes up again */
    const dr = t < c.sit ? 0 : -300 * (1 - E(c.sit, c.sat, t, (x) => x * x)), sq = sp(t, c.sat, 0.13, 21, 7); H.y += dr + (t > c.sat ? 40 * sq : 0); if (t >= c.sit) { H.sy = 1 - sq; H.sx = 1 + sq * 0.8; }
    poseChair("uCh", ...HC); poseChair("uPl", ...HC); poseChair("uS", HC[0], HC[1] + dr, HC[2]); show("uH", H);
    /* his head explodes: fists at the temples, then both hands fly open; twice. The throat: the finger goes across it once */
    const hn = E(c.b3 + 0.3, c.b3 + 0.5, t, eo) * (1 - E(c.handE, c.handE + 0.18, t, sm3)), op = Math.max(E(c.boom1, c.boom1 + 0.1, t, eo) * (1 - E(c.boom1 + 0.2, c.boom1 + 0.3, t, sm3)), E(c.boom2, c.boom2 + 0.1, t, eo));
    [0, 1].forEach((k) => { const m = k ? 1 : -1, G = mvp([HC[0] + m * 150, 1500], hp(H, 80 + m * lerp(76, 112, op), lerp(84, 34, op)), hn), P = M.limb("uHxa" + k, H, k, G, { L: HARA, h: hn > 0.55 ? "none" : "fist", len: 1.45, el: [m, 0.4], m: k, abs: 14 * m, off: hn < 0.03 }), fr = hn > 0.55, wd = op > 0.35, q = (wd ? 0.86 : 0.95) * HC[2]; setO("uBf" + k, fr && !wd ? 1 : 0); setO("uBw" + k, fr && wd ? 1 : 0); setT((wd ? "uBw" : "uBf") + k, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(m * (wd ? 24 + 5 * sin(t * 40) : 6))}) scale(${f1(k ? -q : q)} ${f1(q)})`); });
    const cu = E(c.slit, c.slitE, t, sm3), sl = inW(t, c.slit - 0.12, c.slitE + 0.34), NK = [HC[0] + lerp(26, 150, cu), HC[1] + 148 + 6 * sin(cu * Math.PI)], away = E(c.slitE + 0.14, c.slitE + 0.34, t, sm3), HS = mvp(mvp([HC[0] + 200, 1480], NK, E(c.slit - 0.12, c.slit + 0.02, t, eo)), [HC[0] + 230, 1500], away); M.limb("uHfa1", H, 1, HS, { L: HARA, h: "point", len: 1.35, el: [1, 0.7], abs: -90, off: !sl, hs: 1.05 });
    /* KENAN: nods into the silence, opens his eyes, looks at Haris, looks at us, "Da." */
    const n = nods(t, c.b3 + 0.2, c.open - 0.02, 1.5, 9);
    const K = body(t, 2.1, { X: KC[0], Y: KC[1], s: KC[2], look: -7, lookY: 7, turn: -0.36, head: -5, mood: "calm" }, [[LS("l6") + 0.1, 0.2, { mood: "warm", look: -8, lookY: 5 }], [c.thu - 0.02, 0.16, { mood: "really", look: 0, lookY: 0, turn: -0.06, head: 1 }], [c.b3 + 0.06, 0.18, { mood: "warm", look: -6, lookY: 6, turn: -0.3, head: -3 }], [c.horn - 0.2, 0.1, { mood: "bliss" }], [c.open, 0.08, { mood: "asks", look: -7, lookY: 2, head: 0 }, eo], [c.us1, 0.2, { look: 0, lookY: 0, turn: 0.02, head: 0, mood: "scared" }], [c.da - 0.1, 0.14, { head: 4, mood: "pity" }],
      [c.laugh + 0.04, 0.12, { mood: "shockO", head: 0, headY: -6 }, eo], [c.back1, 0.05, { mood: "asks", look: 8, lookY: -5, turn: 0.4, headY: 0, head: 4 }], [c.back1 + 0.42, 0.2, { look: -8, lookY: 3, turn: -0.36, head: -4 }], [c.back1 + 0.9, 0.22, { look: 0, lookY: 0, turn: 0, head: 5, mood: "small" }], [c.back1 + 1.3, 0.2, { mood: "warm", head: 2 }]]);
    K.headY = (K.headY || 0) + n; talk(K, t, "l8"); if (t > c.thu && t < c.back1 + 1) K.blink = K.mood === "bliss" ? K.blink : 0; if (inW(t, c.b3e, c.laugh)) K.bob *= 0.2; stand(K); show("uK", K);
    const wk = sin(t * 5.2) * (on ? 1 : 0), dn = E(c.b3e, c.b3e + 0.25, t, sm3), tip = [HC[0] + 140 + 3 * wk + 26 * dn, HC[1] + 34 + 20 * wk + (on ? -24 : 0) + 96 * dn], r = lerp(-30, -14, dn), P = A("uK", K, 0, handOf(tip, r, KK), { h: "none", len: 1.05, el: [-1, 0.9] }); clip("uL", t, P, r, KK, { on, th: t < c.day + 0.1 ? 0 : E(c.thu - 0.04, c.thu + 0.14, t, sm3) }); A("uK", K, 1, bp(K, 147, 296), { h: "rest", abs: 176 });
    bz("uB", t, on, 800, 1440, -7, 0.76);
  }

  /* ================= SET ben: the same bench from near ================= */
  const T2 = [540 - 540 * 1.5, 1530 - 850 * 1.5, 1.5];
  SET.ben = () => [lay(Q.wrap(Q.wrap(Q.roomBack("b", { lamps: false }), Q.BW), T2)), ...benchSet("b"), lay(sv(bzG("bB")))];
  function poseBen(t) { poseBench("b", t); bz("bB", t, M.runs(t), 540, 660, -7, 0.9); }

  /* ================= SET out: he is out of the chair and plays the whole thing: karate, punches, a kick, the other one hits back, picks him up by the cape, throws him over, headspin, off he flies; Kenan cuts the air ================= */
  const OF = 1880, OS = 2.1, KO = [806, 846, 1.7], CO = [226, 1001, 1.5], KOK = 1.59, inq = (x) => x * x, puls = (t, a, u, hold, d) => E(a, a + u, t, eo) * (1 - E(a + u + hold, a + u + hold + d, t, sm3));
  /* 1 = he stands on his head */
  function upside(t) { return E(c.tum + 0.06, c.spin, t, sm3) * (1 - E(c.hop, c.hop + 0.2, t, sm3)); }
  const gd0 = (t) => E(c.land + 0.02, c.land + 0.14, t, eo);
  /* where he is: x of his head */
  function HX(t) { return t >= c.fly ? lerp(360, 1640, inq(clamp((t - c.fly) / (c.sit - c.fly)))) : mv(t, [[0, [262]], [c.out, [340], 0.3], [c.p1 - 0.04, [384], 0.09], [c.p2 - 0.04, [430], 0.09], [c.kick - 0.06, [424], 0.12], [c.hit, [384], 0.12], [c.lift, [450], 0.16], [c.tum, [540], 0.3], [c.hop, [360], 0.2]], sm3)[0]; }
  SET.out = () => [lay(Q.wrap(Q.roomBack("o", { clock: 1 }), Q.BW)), ...benchSet("o"), lay(sv(chair("oCh") + g("oPl", M.plate))), fig("oK", KEN, ["rest"], ["rest"]), lay(sv(clipG("oL", KEN.skin) + bzG("oB"))), lay(sv(ell(0, 0, 1, 1, "rgba(60,35,15,.24)").replace("<ellipse", '<ellipse id="oSh"'))),
    lay(`<div id="oRt" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0">` + sv(`<path id="oCb" fill="${M.GREEN}"/><path id="oCf" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="7" stroke-linecap="round"/>`) + M.box("oH", HAR) + sv(`<path id="oCn" fill="none" stroke="${M.GREEN}" stroke-width="24" stroke-linecap="round"/>`) + armsOf("oHx", HAR, ["fist", "wave"], ["fist", "wave"]) + `</div>`),
    lay(sv(g("oPw", `<path d="M0 -66 L15 -26 L52 -46 L34 -8 L72 8 L32 20 L42 60 L6 34 L-24 66 L-24 24 L-68 26 L-36 0 L-60 -34 L-18 -26Z" fill="#F2C14B" stroke="#FBF8F0" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/>`, 'opacity="0"')))];
  function poseOut(t) {
    poseClock("ock", ...Q.CLK.slice(0, 2), DAY2); poseBench("o", t); poseChair("oCh", ...CO); poseChair("oPl", ...CO); const on = M.runs(t);
    /* Kenan: eyes shut, happy, nodding, the clipper runs where the head was */
    const K = body(t, 2.1, { X: KO[0], Y: KO[1], s: KO[2], look: -6, lookY: 6, turn: -0.3, head: -3 + 2 * sin(t * 2.4), mood: "bliss" }); K.blink = 0; K.headY = nods(t, c.b3 + 0.2, c.open, 1.5, 9); stand(K); show("oK", K);
    const wk = sin(t * 5.2), tip = [492 + 10 * wk, 966 + 26 * sin(t * 4.1)], P = A("oK", K, 0, handOf(tip, -34, KOK), { h: "none", len: 1.05, el: [-1, 0.9] }); clip("oL", t, P, -34, KOK, { on, th: 1 }); A("oK", K, 1, bp(K, 147, 296), { h: "rest", abs: 176 }); bz("oB", t, on, 868, 1100, -7, 0.56);
    /* HARIS */
    const x = HX(t), s = OS, floor = OF, air = inW(t, c.out - 1, c.land) ? 240 * (1 - inq(clamp((t - c.out + 0.12) / (c.land - c.out + 0.12)))) : 0, sq = sp(t, c.land, 0.1, 24, 8), fl = air / 240, iv = upside(t);
    const k1 = puls(t, c.p1, 0.07, 0.08, 0.1), k2 = puls(t, c.p2, 0.07, 0.08, 0.1), kk = puls(t, c.kick, 0.1, 0.18, 0.12), hq = E(c.hit, c.hit + 0.07, t, eo) * (1 - E(c.lift, c.lift + 0.14, t, sm3)), tq = E(c.tum, c.tum + 0.18, t, sm3), lq = E(c.lift, c.lift + 0.12, t, eo) * (1 - E(c.tum, c.tum + 0.2, t, sm3)), fq = E(c.hop + 0.02, c.fly, t, sm3), cq = E(c.crane, c.crane + 0.08, t, eo) * (1 - E(c.p1 - 0.08, c.p1, t, sm3)), gd = gd0(t);
    const H = body(t, 0.9, { X: x, Y: floor - 326 * s, s, mood: "joy", look: 0, lookY: 0 }); H.blink = 0; const fg = gd * (1 - tq);
    H.mood = t < c.land + 0.08 ? "joy" : kk > 0.3 ? "yell" : t < c.hit ? "fight" : t < c.lift ? "croak" : t < c.tum + 0.1 ? "shockO" : "joy"; if (H.mood === "yell") H.mlk = 0.8;
    H.look = 8 * fg * (1 - hq); H.turn = 0.32 * fg * (1 - hq) - 0.3 * hq; H.lean = 7 * (k1 + k2) - 17 * kk - 14 * hq; H.head = 4 * (k1 + k2) - 20 * hq + 5 * sin(t * 9) * fg * (1 - hq); H.headX = -10 * hq; H.bob = (H.bob || 0) + 5 * fg * Math.abs(sin(t * 12));
    H.legL = (13 * fl + 10 * (k1 + k2) + 6 * fg + 12 * hq) * (1 - lq) + lq * (14 + 26 * sin(t * 27)) + 5 * fq * sin(t * 40) + iv * (38 + 20 * sin(t * 13)); H.legR = (-13 * fl - 6 * fg - 78 * kk - 62 * cq) * (1 - lq) + lq * (-14 + 26 * sin(t * 27 + 2.2)) - 5 * fq * sin(t * 40) - iv * (38 - 20 * sin(t * 13)); H.sy = 1 - sq; H.sx = 1 + 0.7 * sq;
    H.lean -= 6 * cq; H.look += 7 * fq; stand(H); H.y -= air; show("oH", H); const sh = P2.parts(byId("oH")).lshad; if (sh && sh.__o !== 0) { sh.setAttribute("opacity", 0); sh.__o = 0; }
    /* the whole man turns round his own middle: feet on the floor at 0°, the top of his head on it at 180°; on his head he spins */
    const py = floor - 209 * s, an = 9 * lq * sin((t - c.lift) * 13) + 180 * E(c.tum, c.spin, t, sm3) - 102 * fq, hopY = -190 * lq - 70 * sin(Math.PI * clamp((t - c.tum) / (c.spin - c.tum))) * (t < c.spin ? 1 : 0) - 60 * fq, cs = Math.cos((t - c.spin) * 4 * Math.PI / (c.hop - c.spin)), tw = inW(t, c.spin, c.hop) ? (cs < 0 ? -1 : 1) * Math.max(0.34, Math.abs(cs)) : 1;
    const R0 = byId("oRt"), tf = `translate(${f1(x)}px,${f1(py + hopY)}px) rotate(${f1(an)}deg) scale(${tw.toFixed(3)},1) translate(${f1(-x)}px,${f1(-py)}px)`; if (R0.__t !== tf) { R0.style.transform = tf; R0.__t = tf; }
    const sw = (1 - 0.45 * fl) * (1 - 0.4 * lq) * (1 + 0.5 * fq); W.setA("oSh", "cx", f1(x)); W.setA("oSh", "cy", f1(floor + 10)); W.setA("oSh", "rx", f1(Math.max(1, 132 * sw))); W.setA("oSh", "ry", f1(Math.max(1, 22 * sw)));
    const B = (a, b) => bp(H, a, b), Pt = (p) => `${f1(p[0])} ${f1(p[1])}`, mx = (a, b, l, f) => mvp(mvp(mvp(a, l, lq), b, iv), f, fq);
    /* the cape on his back: up in the air, sideways with every blow, pulled up into a point when he hangs on it, over his head when he stands on it, behind him in the flight */
    const tr = -34 * (k1 + k2) + 60 * kk + 46 * hq, wv = 7 * sin(t * 19), a0 = B(40, 190), a1 = B(120, 190), b0 = mx(B(-14 - 34 * fl + tr * 0.8, 318 - 92 * fl - Math.abs(tr) * 0.3 + wv), B(-58, 104 + wv), B(66, -84), B(-92 + wv, 344)), b1 = mx(B(174 + 34 * fl + tr * 0.8, 318 - 92 * fl - Math.abs(tr) * 0.3 - wv), B(218, 104 - wv), B(94, -84), B(92, 372 + wv)), bm = mx(B(80 + tr, 334 - 80 * fl), B(80, 58), B(80, -104), B(2 - wv, 398)), s0 = mx(B(4 + tr * 0.3, 250 - 40 * fl), B(-6, 168), B(0, 70), B(-46, 250)), s1 = mx(B(156 + tr * 0.3, 250 - 40 * fl), B(166, 168), B(160, 70), B(140, 270));
    W.setA("oCb", "d", `M${Pt(a0)} Q${Pt(s0)} ${Pt(b0)} Q${Pt(bm)} ${Pt(b1)} Q${Pt(s1)} ${Pt(a1)}Z`); W.setA("oCf", "d", lq > 0.3 || fq > 0.3 ? "M0 0" : `M${Pt(mvp(B(26, 230), B(14, 168), iv))} L${Pt(mvp(B(12 + tr * 0.7, 300 - 80 * fl), B(-30, 116), iv))} M${Pt(mvp(B(134, 230), B(146, 168), iv))} L${Pt(mvp(B(148 + tr * 0.7, 300 - 80 * fl), B(190, 116), iv))}`); W.setA("oCn", "d", `M${Pt(B(46, 192))} Q${Pt(B(80, 208))} ${Pt(B(114, 192))}`);
    /* the hands: thrown wide in the air; karate, up like wings; fists, punch, punch; flung away when he is hit; he flails while he hangs; on the floor beside his head; one fist ahead in the flight */
    const st = (L) => L.reduce((p, [q, k]) => mvp(p, q, k)), g0 = st([B(-52, 176), [B(46, 216), gd], [B(-56, 112), cq], [B(212, 200), k2], [B(-58, 150), hq * (1 - lq)], [B(-62, 176 + 46 * sin(t * 25)), lq], [B(-22, 58), tq], [B(4, 352), fq]]), g1 = st([B(212, 176), [B(112, 212), gd], [B(216, 112), cq], [B(276, 192), k1], [B(196, 128), hq * (1 - lq)], [B(222, 176 - 46 * sin(t * 25)), lq], [B(182, 58), tq], [B(176, -22), fq]]), fist = fq > 0.5, wide = !fist && (gd < 0.5 || cq > 0.4 || hq > 0.4 || lq > 0.4 || tq > 0.5), hh = wide ? "wave" : "fist", dn = tq > 0.5 && !fist;
    M.limb("oHxa0", H, 0, g0, { L: HAR, h: hh, len: 1.4, el: dn ? [-1, 0] : [-0.5, 1], abs: dn ? -12 : fist ? 180 : wide ? -40 : lerp(0, 90, k2), hs: 1.05 }); M.limb("oHxa1", H, 1, g1, { L: HAR, h: hh, len: fist ? 1.95 : 1.4, el: dn || fist ? [1, 0] : [0.5, 1], m: 1, abs: dn ? 12 : fist ? 0 : wide ? 40 : lerp(0, 90, k1), hs: 1.05 });
    /* the blow nobody gives */
    const pw = inW(t, c.hit, c.hit + 0.2) ? 1 : 0, C0 = hp(H, 146, 116); setO("oPw", pw); if (pw) setT("oPw", `translate(${f1(C0[0] + 26)} ${f1(C0[1])}) rotate(${f1(-10 + 60 * (t - c.hit))}) scale(${f1(lerp(0.7, 1.3, E(c.hit, c.hit + 0.1, t, eo)))})`);
  }
  return { poses: { full: poseFull, ben: poseBen, out: poseOut } };
};
