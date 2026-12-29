/* episodes/masinica-full.js: the next day, the full shop. Sets: full = Haris in the chair, Kenan, three men on the bench behind | ben = close on the bench | out = Haris is out of the chair: the bull, then the bullfighter, while Kenan cuts the air with his eyes shut. FULL(W, M) → { poses }.
   What the question is, nobody says and nobody shows: horns, a finger across the throat, bull, bullfighter. The bench, the three men and the way they laugh: brojim-glave (its folder is untouched). A man on the bench sits by the middle of his head: seat(X, Y, s). */
window.FULL = function (W, M) {
  const { c, LINES, LS, LE, E, eo, lerp, clamp, inW, f1, rect, circ, ell, path, setT, setO, byId, poseClock, SET } = W, { fig, show, A, sv, lay, bp, hp, Q, g, sm3, KEN, HAR, HARC, clipG, clip, handOf, bzG, bz, flow, body, stand, seat, talk, mute, nods, mv, chair, shins, poseChair, box } = M, sin = Math.sin, w = (i, n) => LINES[i].words[n];
  const LK = CAST.LOOK, BN = ["tarik", "senad", "mirza"], WOOD = Q.WOOD, WOOD2 = Q.WOOD2, DAY2 = 10 * 60 + 32, mvp = (P, G, q) => [lerp(P[0], G[0], q), lerp(P[1], G[1], q)], sp = (t, t0, a, f, d) => (t > t0 ? a * Math.exp(-(t - t0) * d) * sin((t - t0) * f) : 0);
  Object.assign(P2.MOOD, { laugh: ["eyesH", "browU", "mL"], puff: ["eyesO", "browU", "mP"], yell: ["eyesO", "browA", "mL"], rage: ["eyesO", "browA", "mP"], croak: ["eyesC", "browU", "mT"], bullM: ["eyesO", "browA", "mP"], bliss: ["eyesC", "browN", "mS"] });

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
    if (p === "o") { const l = clamp((HX(t) - X) / 45, -9, 9); st.look = l; st.lookY = 8; st.turn = l * 0.035; st.mood = "shockO"; st.head = l * 0.5; }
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
  SET.full = () => [lay(Q.wrap(Q.roomBack("u", { clock: 1 }), Q.BW)), ...benchSet("u"), lay(sv(chair("uCh") + g("uPl", M.plate) + shins("uS", HAR.pants, HAR.boot, 1))), fig("uK", KEN, ["rest"], ["rest"]), lay(armsOf("uHx", HARA, ["point"], ["point"])), fig("uH", HARC, [], []), lay(armsOf("uHf", HARA, [], ["point"])), lay(sv(M.HANDS.point[0]("uHn0", HAR.skin) + M.HANDS.point[0]("uHn1", HAR.skin) + clipG("uL", KEN.skin) + bzG("uB")))];
  /* Haris in the chair: asks as if it were nothing; under the noise horns, then the finger across his throat; later he drops back into the chair, sits as if nothing had happened, waits, laughs */
  function harSt(X, Y, s, t) {
    const H = body(t, 0.9, { X, Y, s, look: 8, lookY: -4, turn: 0.3, head: 2, mood: "glad" }, [[w("l6", 4), 0.2, { head: -3 }], [w("l6", 5) - 0.1, 0.18, { look: 2, lookY: 0, turn: 0.06, head: 3 }], [w("l6", 8), 0.18, { look: 8, lookY: -4, turn: 0.32, head: -2, mood: "joy" }], [c.b3 + 0.3, 0.18, { look: 0, lookY: 0, turn: 0, mood: "joy" }],
      [c.hornE, 0.16, { mood: "asks", look: 3 }], [c.slit + 0.04, 0.3, { head: 5, look: 0 }], [c.slitE - 0.04, 0.1, { mood: "croak", head: -15, headY: 7 }, eo], [c.slitE + 0.3, 0.14, { mood: "joy", head: 0, headY: 0, look: 8, lookY: -4, turn: 0.3 }], [c.sit, 0.01, { mood: "glad", look: 0, lookY: 0, turn: 0, head: 0, headY: 0 }], [c.sat + 0.24, 0.2, { look: 9, lookY: -5, turn: 0.36, head: 4, mood: "asks" }],
      [c.ask - 0.04, 0.12, { head: -3, mood: "glad" }], [LE("l7") + 0.04, 0.2, { head: 5, mood: "asks" }], [c.da + 0.14, 0.1, { mood: "puff", head: 0 }]]);
    talk(H, t, "l6", "l7"); if (inW(t, c.b3, c.slitE - 0.04) || inW(t, c.slitE + 0.42, c.out)) mute(H, t); laughSt(H, "haris", t, lau(t, 0.04), 3); if (t > c.b3) H.blink = 0; return H;
  }
  function poseFull(t) {
    poseClock("uck", ...Q.CLK.slice(0, 2), DAY2 + (t > c.sit ? 1 : 0)); poseBench("u", t); const on = M.runs(t), H = harSt(...HC, t); seat(H);
    /* he drops back into the chair: falls, sinks in, comes up again */
    const dr = t < c.sit ? 0 : -300 * (1 - E(c.sit, c.sat, t, (x) => x * x)), sq = sp(t, c.sat, 0.13, 21, 7); H.y += dr + (t > c.sat ? 40 * sq : 0); if (t >= c.sit) { H.sy = 1 - sq; H.sx = 1 + sq * 0.8; }
    poseChair("uCh", ...HC); poseChair("uPl", ...HC); poseChair("uS", HC[0], HC[1] + dr, HC[2]); show("uH", H);
    /* the horns: both fists at his temples, one finger up; the throat: the finger goes across it once */
    const hn = E(c.b3 + 0.3, c.b3 + 0.5, t, eo) * (1 - E(c.hornE, c.hornE + 0.18, t, sm3)), wg = 6 * sin(t * 15) * hn, HN = [[8, 50], [152, 50]].map(([x, y]) => hp(H, x, y)); [0, 1].forEach((k) => { const a = k ? 24 + wg : -24 + wg, q = 0.9 * HC[2]; setO("uHn" + k, hn > 0.55 ? 1 : 0); setT("uHn" + k, `translate(${f1(HN[k][0])} ${f1(HN[k][1])}) rotate(${f1(a)}) scale(${f1(k ? -q : q)} ${f1(q)})`); }); M.limb("uHxa0", H, 0, mvp([HC[0] - 150, 1500], HN[0], hn), { L: HARA, h: hn > 0.55 ? "none" : "point", len: 1.45, el: [-1, 0.4], abs: -14, off: hn < 0.03, hs: 1.05 }); M.limb("uHxa1", H, 1, mvp([HC[0] + 150, 1500], HN[1], hn), { L: HARA, h: hn > 0.55 ? "none" : "point", len: 1.45, el: [1, 0.4], m: 1, abs: 14, off: hn < 0.03, hs: 1.05 });
    const cu = E(c.slit, c.slitE, t, sm3), sl = inW(t, c.slit - 0.12, c.slitE + 0.34), NK = [HC[0] + lerp(26, 150, cu), HC[1] + 148 + 6 * sin(cu * Math.PI)], away = E(c.slitE + 0.14, c.slitE + 0.34, t, sm3), HS = mvp(mvp([HC[0] + 200, 1480], NK, E(c.slit - 0.12, c.slit + 0.02, t, eo)), [HC[0] + 230, 1500], away); M.limb("uHfa1", H, 1, HS, { L: HARA, h: "point", len: 1.35, el: [1, 0.7], abs: -90, off: !sl, hs: 1.05 });
    /* KENAN: nods into the silence, opens his eyes, looks at Haris, looks at us, "Da." */
    const n = nods(t, c.b3 + 0.2, c.open - 0.02, 1.5, 9);
    const K = body(t, 2.1, { X: KC[0], Y: KC[1], s: KC[2], look: -7, lookY: 7, turn: -0.36, head: -5, mood: "calm" }, [[w("l6", 2), 0.2, { mood: "warm", look: -8, lookY: 5 }], [c.thu - 0.02, 0.16, { mood: "really", look: 0, lookY: 0, turn: -0.06, head: 1 }], [c.b3 + 0.06, 0.18, { mood: "warm", look: -6, lookY: 6, turn: -0.3, head: -3 }], [c.horn - 0.2, 0.1, { mood: "bliss" }], [c.open, 0.08, { mood: "asks", look: -7, lookY: 2, head: 0 }, eo], [c.us1, 0.2, { look: 0, lookY: 0, turn: 0.02, head: 0, mood: "scared" }], [c.da - 0.1, 0.14, { head: 4, mood: "pity" }],
      [c.laugh + 0.04, 0.12, { mood: "shockO", head: 0, headY: -6 }, eo], [c.back1, 0.05, { mood: "asks", look: 8, lookY: -5, turn: 0.4, headY: 0, head: 4 }], [c.back1 + 0.42, 0.2, { look: -8, lookY: 3, turn: -0.36, head: -4 }], [c.back1 + 0.9, 0.22, { look: 0, lookY: 0, turn: 0, head: 5, mood: "small" }], [c.back1 + 1.3, 0.2, { mood: "warm", head: 2 }]]);
    K.headY = (K.headY || 0) + n; talk(K, t, "l8"); if (t > c.thu && t < c.back1 + 1) K.blink = K.mood === "bliss" ? K.blink : 0; if (inW(t, c.b3e, c.laugh)) K.bob *= 0.2; stand(K); show("uK", K);
    const wk = sin(t * 5.2) * (on ? 1 : 0), dn = E(c.b3e, c.b3e + 0.25, t, sm3), tip = [HC[0] + 140 + 3 * wk + 26 * dn, HC[1] + 34 + 20 * wk + (on ? -24 : 0) + 96 * dn], r = lerp(-30, -14, dn), P = A("uK", K, 0, handOf(tip, r, KK), { h: "none", len: 1.05, el: [-1, 0.9] }); clip("uL", t, P, r, KK, { on, th: t < c.day + 0.1 ? 0 : E(c.thu - 0.04, c.thu + 0.14, t, sm3) }); A("uK", K, 1, bp(K, 147, 296), { h: "rest", abs: 176 });
    bz("uB", t, on, 800, 1440, -7, 0.76);
  }

  /* ================= SET ben: the same bench from near ================= */
  const T2 = [540 - 540 * 1.5, 1530 - 850 * 1.5, 1.5];
  SET.ben = () => [lay(Q.wrap(Q.wrap(Q.roomBack("b", { lamps: false }), Q.BW), T2)), ...benchSet("b"), lay(sv(bzG("bB")))];
  function poseBen(t) { poseBench("b", t); bz("bB", t, M.runs(t), 540, 660, -7, 0.9); }

  /* ================= SET out: he is out of the chair. In front of everybody he is the bull, then the bullfighter with his own cape; Kenan cuts the air ================= */
  const OF = 1880, OS = 2.1, KO = [806, 846, 1.7], CO = [226, 1001, 1.5], KOK = 1.59, inq = (x) => x * x;
  /* where he is: x of his head */
  function HX(t) { return mv(t, [[0, [262]], [c.out, [330], 0.3], [c.run1, [760], 0.34], [c.run2, [330], 0.36], [c.run3, [470], 0.26], [c.sit, [326], 0.01]], sm3)[0]; }
  SET.out = () => [lay(Q.wrap(Q.roomBack("o", { clock: 1 }), Q.BW)), ...benchSet("o"), lay(sv(chair("oCh") + g("oPl", M.plate))), fig("oK", KEN, ["rest"], ["rest"]), lay(sv(clipG("oL", KEN.skin) + bzG("oB"))), lay(sv(`<path id="oCb" fill="${M.GREEN}"/><path id="oCf" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="7" stroke-linecap="round"/>`)), lay(M.box("oH", HAR)), lay(sv(`<path id="oCn" fill="none" stroke="${M.GREEN}" stroke-width="24" stroke-linecap="round"/><path id="oCm" fill="${M.GREEN}"/><path id="oCg" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="7" stroke-linecap="round"/>`)), lay(armsOf("oHx", HAR, ["point", "fist", "wave"], ["point", "fist", "wave"]))];
  function poseOut(t) {
    poseClock("ock", ...Q.CLK.slice(0, 2), DAY2); poseBench("o", t); poseChair("oCh", ...CO); poseChair("oPl", ...CO); const on = M.runs(t);
    /* Kenan: eyes shut, happy, nodding, the clipper runs where the head was */
    const K = body(t, 2.1, { X: KO[0], Y: KO[1], s: KO[2], look: -6, lookY: 6, turn: -0.3, head: -3 + 2 * sin(t * 2.4), mood: "bliss" }); K.blink = 0; K.headY = nods(t, c.b3 + 0.2, c.open, 1.5, 9); stand(K); show("oK", K);
    const wk = sin(t * 5.2), tip = [492 + 10 * wk, 966 + 26 * sin(t * 4.1)], P = A("oK", K, 0, handOf(tip, -34, KOK), { h: "none", len: 1.05, el: [-1, 0.9] }); clip("oL", t, P, -34, KOK, { on, th: 1 }); A("oK", K, 1, bp(K, 147, 296), { h: "rest", abs: 176 }); bz("oB", t, on, 300, 958, -7, 0.62);
    /* HARIS */
    const x = HX(t), vx = (HX(t + 0.02) - HX(t - 0.02)) / 0.04, run = Math.min(1, Math.abs(vx) / 500), at = E(c.run3, c.run3 + 0.26, t, sm3) * (1 - E(c.mat - 0.12, c.mat + 0.12, t, sm3)), s = OS + 0.55 * at, floor = OF + 110 * at;
    const air = inW(t, c.out - 1, c.land) ? 240 * (1 - inq(clamp((t - c.out + 0.12) / (c.land - c.out + 0.12)))) : 0, jmp = inW(t, c.bow, c.bow + 0.4) ? 110 * sin(Math.PI * clamp((t - c.bow) / 0.4)) : 0, sq = sp(t, c.land, 0.1, 24, 8);
    const bu = E(c.land + 0.02, c.bull + 0.14, t, eo) * (1 - E(c.mat - 0.1, c.mat + 0.06, t, sm3)), ma = E(c.mat, c.mat + 0.16, t, eo) * (1 - E(c.bow, c.bow + 0.1, t, eo)), up = E(c.bow, c.bow + 0.14, t, eo), paw = inW(t, c.bull, c.run1) ? sin((t - c.bull) * 25) : 0;
    /* the pass of the cape: 1 = on the viewer's right, -1 = left */
    const pq = (u) => mv(u, [[0, [1]], [c.ole1, [-1], 0.42], [c.ole2, [1], 0.42]], sm3)[0], q = pq(t), vq = (pq(t + 0.02) - pq(t - 0.05)) / 0.07;
    const H = body(t, 0.9, { X: x, Y: floor - 326 * s, s, mood: "joy", look: 0, lookY: 0 }); H.blink = 0;
    H.mood = bu > 0.4 ? "bullM" : ma > 0.4 ? "proud" : "joy"; H.headY = 13 * bu - 5 * ma; H.head = bu * (7 * sin(t * 13) * (1 - at) + clamp(vx / 90, -9, 9)) + ma * -7 * q; H.lookY = -5 * bu; H.look = clamp(vx / 140, -7, 7) * bu + 6 * q * ma; H.lean = clamp(vx / 95, -10, 10) * bu - 7 * q * ma; H.turn = clamp(vx / 2600, -0.35, 0.35) * bu + 0.24 * q * ma;
    H.legL = Math.max(0, paw) * 15 + run * 16 * sin(t * 34); H.legR = Math.min(0, paw) * 15 - run * 16 * sin(t * 34); H.sy = 1 - sq; H.sx = 1 + 0.7 * sq; if (t < c.bull) { H.legL = 13 * (air / 240); H.legR = -13 * (air / 240); }
    stand(H); H.y -= air + jmp + run * 26 * Math.abs(sin(t * 17)); show("oH", H); const B = (a, b) => bp(H, a, b), Pt = (p) => `${f1(p[0])} ${f1(p[1])}`;
    /* the cape on his back: flies up in the air and trails behind when he runs */
    const back = ma > 0.3 || up > 0 ? 0 : 1, fl = air / 240, tr = -clamp(vx / 9, -80, 80), wv = 7 * sin(t * 19), a0 = B(40, 190), a1 = B(120, 190), b0 = B(-14 - 34 * fl + tr * 0.8, 318 - 92 * fl - Math.abs(tr) * 0.35 + wv), b1 = B(174 + 34 * fl + tr * 0.8, 318 - 92 * fl - Math.abs(tr) * 0.35 - wv), bm = B(80 + tr, 334 - 80 * fl);
    ["oCb", "oCf", "oCn"].forEach((e) => setO(e, back)); if (back) { W.setA("oCb", "d", `M${Pt(a0)} Q${Pt(B(4 + tr * 0.3, 250 - 40 * fl))} ${Pt(b0)} Q${Pt(bm)} ${Pt(b1)} Q${Pt(B(156 + tr * 0.3, 250 - 40 * fl))} ${Pt(a1)}Z`); W.setA("oCf", "d", `M${Pt(B(26 + tr * 0.2, 230))} Q${Pt(B(10 + tr * 0.4, 264 - 30 * fl))} ${Pt(B(10 + tr * 0.7, 306 - 80 * fl))} M${Pt(B(134 + tr * 0.2, 230))} Q${Pt(B(150 + tr * 0.4, 264 - 30 * fl))} ${Pt(B(150 + tr * 0.7, 306 - 80 * fl))}`); W.setA("oCn", "d", `M${Pt(B(46, 192))} Q${Pt(B(80, 208))} ${Pt(B(114, 192))}`); }
    /* the cape in his hands: the hem comes after the hands; at the end he swings it over his head */
    const cl = ma > 0.3 || up > 0 ? 1 : 0, cx = 80 + 104 * q, thr = E(c.bow + 0.04, c.bow + 0.34, t, eo), hy = lerp(214 - 16 * (1 - q * q), -74, thr), hw = lerp(54, 66, thr), h0 = B(lerp(cx - hw, 62 - hw, thr), hy + 4 - 26 * thr), h1 = B(lerp(cx + hw, 62 + hw, thr), hy - 4 + 14 * thr), lag = -clamp(vq * 9, -58, 58) * (1 - up), hl = lerp(168, 70, thr), wx = 6 * sin(t * 21);
    ["oCm", "oCg"].forEach((e) => setO(e, cl)); if (cl) { const m = (k, y, dx) => [lerp(h0[0], h1[0], k) + dx * s, lerp(h0[1], h1[1], k) + y * s]; W.setA("oCm", "d", `M${Pt(h0)} Q${Pt(m(0.5, 12, 0))} ${Pt(h1)} Q${Pt(m(1.06, hl * 0.5, lag * 0.35))} ${Pt(m(1.2, hl - Math.abs(lag) * 0.4, lag + wx))} Q${Pt(m(0.85, hl + 18, lag))} ${Pt(m(0.5, hl - 2 - Math.abs(lag) * 0.4, lag - wx))} Q${Pt(m(0.15, hl + 18, lag))} ${Pt(m(-0.2, hl - 6 - Math.abs(lag) * 0.4, lag - wx))} Q${Pt(m(-0.06, hl * 0.5, lag * 0.35))} ${Pt(h0)}Z`); W.setA("oCg", "d", [0.25, 0.5, 0.75].map((k) => `M${Pt(m(k, 16, 0))} Q${Pt(m(k, hl * 0.5, lag * 0.4))} ${Pt(m(k + (k - 0.5) * 0.3, hl - 14 - Math.abs(lag) * 0.4, lag * 0.9))}`).join(" ")); }
    /* the hands: thrown wide in the air, horns, on the cape */
    const wide = 1 - E(c.land + 0.02, c.bull + 0.1, t, eo), T0 = hp(H, 10, 48), T1 = hp(H, 150, 48), hold = cl === 1 && !up, G0 = up ? mvp(h0, B(-26, 78), up) : hold ? h0 : mvp(T0, B(-52, 176), wide), G1 = up ? mvp(h1, B(186, 78), up) : hold ? h1 : mvp(T1, B(212, 176), wide), hh = hold ? "fist" : wide > 0.5 || up ? "wave" : "point", wg = 5 * sin(t * 15);
    M.limb("oHxa0", H, 0, G0, { L: HAR, h: hh, len: 1.4, el: hold ? [-0.3, 1] : [-1, 0.4], abs: hold ? 0 : up ? -18 : wide > 0.5 ? -40 : -22 + wg, hs: 1.05 }); M.limb("oHxa1", H, 1, G1, { L: HAR, h: hh, len: 1.4, el: hold ? [0.3, 1] : [1, 0.4], m: 1, abs: hold ? 0 : up ? 18 : wide > 0.5 ? 40 : 22 + wg, hs: 1.05 });
  }
  return { poses: { full: poseFull, ben: poseBen, out: poseOut } };
};
