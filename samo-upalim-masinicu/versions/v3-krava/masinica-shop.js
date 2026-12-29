/* episodes/masinica-shop.js: the shop of the first day and the outro. Sets: front = Kenan big towards us, somebody in the chair behind him (l1; the outro with the bench) | chair = the client and Kenan.
   SHOP(W, M, F) → { poses }; F = FULL(W, M), the full shop. All times = cues. The clipper runs only between bN and bNe. */
window.SHOP = function (W, M, F) {
  const { c, LINES, LS, LE, E, eo, e3, lerp, clamp, inW, f1, rect, circ, ell, path, line, txt, setT, setO, setA, byId, poseClock, SET } = W, { fig, show, A, sv, lay, hp, bp, Q, g, sm3, KEN, HAR, HARC, INV, INVA, clipG, clip, handOf, tipOf, bzG, bz, flow, body, stand, seat, talk, mute, nods, mv, chair, shins, poseChair, div } = M, sin = Math.sin, cos = Math.cos, w = (i, n) => LINES[i].words[n], sp = (t, t0, a, f, d) => (t > t0 ? a * Math.exp(-(t - t0) * d) * sin((t - t0) * f) : 0);
  const room = (id) => lay(Q.wrap(Q.roomBack(id, { clock: 1 }), Q.BW)), clock = (id, m) => poseClock(id + "ck", ...Q.CLK.slice(0, 2), m), DAY1 = 17 * 60 + 5, DAY2 = 10 * 60 + 32;
  /* the client's sleeves under the cape: the arms come out from under it */
  const armsOf = (id, L, h0, h1) => fig(id, L, h0, h1, null, { back: 1 }).html.replace(/<div[\s\S]*$/, "");
  /* ================= SET front ================= */
  const K1 = [690, 905, 3], C1 = [214, 985, 2.1];
  SET.front = () => [room("f"), ...F.benchSet("f", (t) => t >= c.two), lay(sv(chair("fCh"))), lay(sv(shins("fS1", INV.pants, "#1c1c1c")), (t) => t < c.two), lay(sv(shins("fS2", HAR.pants, HAR.boot)), (t) => t >= c.two), lay(armsOf("fCx", INVA, ["wave"], ["wave"]), (t) => t < c.two), lay(M.box("fC", INV), (t) => t < c.two), fig("fH", HARC, [], [], (t) => t >= c.two), fig("fK", KEN, ["rest"], ["rest"]), lay(sv(clipG("fL", KEN.skin) + bzG("fB")))];
  function poseFront(t) {
    const one = t < c.two, end = t >= c.us; clock("f", one ? DAY1 : DAY2 + 1); ["fCh", "fS1", "fS2"].forEach((q) => poseChair(q, ...C1));
    if (one) {   /* the client is already talking, his hands fly; nobody listens */
      const C = mute(body(t, 0.7, { X: C1[0], Y: C1[1], s: C1[2], look: 7, lookY: -3, turn: 0.3, head: 3 * sin(t * 3.1), mood: "glad" }), t); C.blink = t < 0.3 ? 0 : C.blink; seat(C); show("fC", C);
      const a = sin(t * 7.2), b = sin(t * 6.1 + 1.2); M.limb("fCxa0", C, 0, [44 + 16 * a, 905 + 44 * b], { L: INVA, h: "wave", len: 1.25, el: [-1, 0.6], abs: -14 + 14 * a }); M.limb("fCxa1", C, 1, [392 + 12 * b, 900 - 40 * a], { L: INVA, h: "wave", len: 1.25, el: [1, 0.6], m: 1, abs: 12 + 14 * b });
      const X = body(t, 0.4, { X: K1[0], Y: K1[1], s: K1[2], head: -2, mood: "really" }, [[w("l1", 1) - 0.1, 0.18, { look: -9, lookY: 3, turn: -0.42, head: -5 }], [w("l1", 2) + 0.1, 0.2, { look: 0, lookY: 0, turn: 0, head: 2 }], [w("l1", 4) + 0.1, 0.2, { head: -3, mood: "dry" }], [c.show, 0.24, { head: 4, turn: 0.1, mood: "warm" }], [w("l1", 8), 0.2, { head: -1 }]]); talk(X, t, "l1"); if (t < 0.45) X.blink = 0; if (t < 0.12) X.talk = 0.7; stand(X); show("fK", X);
      const h = mv(t, [[0, [946, 1212, 10]], [c.show, [944, 1016, 6], 0.26]], eo), H = A("fK", X, 1, [h[0], h[1] - 1.5 * sin(t * 3)], { h: "none", len: 1.1, el: [1, 0.6] }); clip("fL", t, H, h[2] + 2 * sin(t * 2.6), 2.85, { th: 1 }); A("fK", X, 0, bp(X, 14, 296), { h: "rest", abs: 186 }); bz("fB", t, 0); return;
    }
    /* the outro: the same picture as line 1, the shop behind him still laughing */
    F.poseBench("f", t); const H = F.harSt(...C1, t); seat(H); show("fH", H);
    const X = body(t, 0.4, { X: K1[0], Y: K1[1], s: K1[2], head: 1, mood: "calm" }, [[c.mas - 0.1, 0.22, { head: 4, mood: "warm" }], [c.app - 0.1, 0.24, { head: -3, turn: 0.05 }], [c.cta + 0.5, 0.3, { head: 0, mood: "warm" }]]); talk(X, t, "o1", "cta"); if (t < c.us + 0.5) X.blink = 0; stand(X); show("fK", X);
    const h = mv(t, [[0, [958, 1206, 9]], [c.mas - 0.12, [944, 1016, 6], 0.28], [c.app - 0.05, [952, 1200, 10], 0.4]], sm3), P = A("fK", X, 1, [h[0], h[1]], { h: "none", len: 1.1, el: [1, 0.6] }); clip("fL", t, P, h[2], 2.85, { th: 1 }); A("fK", X, 0, bp(X, 14, 296), { h: "rest", abs: 186 }); bz("fB", t, 0);
  }
  const mvp = (P, G, q) => [lerp(P[0], G[0], q), lerp(P[1], G[1], q)];

  /* ================= SET chair ================= */
  const CC = [450, 1215, 2.8], KC = [858, 1040, 2.8], PYR = [[22, 1150], [118, 950], [214, 1150]];
  const LOCKS = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ q: (i * 0.37) % 1, r: (i * 0.61) % 1 }));
  SET.chair = () => [room("c"), lay(sv(chair("cCh"))), lay(sv(shins("cS1", INV.pants, "#1c1c1c")), (t) => t < c.home), fig("cK", KEN, ["rest"], ["rest", "flat"]), lay(sv(`<path id="cPy" fill="rgba(251,248,240,.16)" stroke="#FBF8F0" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path id="cPz" fill="none" stroke="#FBF8F0" stroke-width="9" stroke-linecap="round"/>`), (t) => t < c.home), lay(armsOf("cCx", INVA, ["point", "wave"], ["wave"]), (t) => t < c.home), lay(M.box("cC", INV), (t) => t < c.home),
    lay(sv(LOCKS.map((q, i) => g("cLk" + i, `<path d="M-10 0 Q-2 -9 10 -3 Q2 3 -4 7Z" fill="${i % 7 < 9 ? "#1E1714" : "#A8743F"}"/>`, 'opacity="0"')).join("")), (t) => t < c.home), lay(sv(clipG("cL", KEN.skin) + bzG("cB")))];
  function poseChairS(t) {
    const one = t < c.home; clock("c", one ? DAY1 : DAY2); ["cCh", "cS1"].forEach((q) => poseChair(q, ...CC)); let KS, tip, r;
    if (one) {
      const b1 = t - c.b1, u = clamp((t - c.tri0) / (c.tri1 - c.tri0)), wd = E(c.wide, c.wide + 0.16, t, eo) * (1 - E(c.heart, c.heart + 0.25, t, sm3)), under = inW(t, c.b1, c.b1e);
      const C = body(t, 0.7, { X: CC[0], Y: CC[1], s: CC[2], look: 8, lookY: -5, turn: 0.32, head: 2, mood: "glad" }, [[w("l2", 1) - 0.05, 0.2, { head: -4 }], [w("l2", 5) - 0.06, 0.2, { look: 1, lookY: 0, turn: 0.05, head: 3, mood: "proud" }], [w("l2", 5) + 0.3, 0.16, { mood: "glad", look: 3 }], [c.tri0 - 0.06, 0.2, { look: -9, lookY: -2, turn: -0.4, head: -4, mood: "glad" }], [c.wide - 0.05, 0.16, { look: 0, lookY: -2, turn: 0.05, head: 3, mood: "joy" }], [c.b1e - 0.24, 0.2, { look: 8, lookY: -5, turn: 0.34, head: 5 }], [c.heart + 0.05, 0.26, { look: 9, lookY: -6, turn: 0.36, head: 8, mood: "moved" }], [w("l3", 3), 0.24, { head: 4 }]]); talk(C, t, "l2", "l3"); if (under) mute(C, t); if (inW(t, c.heart, c.home)) C.blink = inW(t, w("l3", 1), w("l3", 1) + 0.09) ? 1 : 0; seat(C); show("cC", C);
      /* his finger draws it in the air: the triangle, then the floors */
      const tri = clamp(u / 0.72) * 3, seg = Math.min(2, Math.floor(tri)), q = tri - seg, PT = [...PYR, PYR[0]], at = u >= 0.72 ? null : mvp(PT[seg], PT[seg + 1], q); let d = ""; if (u > 0) { d = `M${PYR[0].join(" ")}`; for (let i = 1; i <= seg; i++) d += ` L${PT[i].join(" ")}`; d += at ? ` L${f1(at[0])} ${f1(at[1])}` : ` L${PT[2].join(" ")} Z`; }
      const f2 = clamp((u - 0.72) / 0.14), f3 = clamp((u - 0.86) / 0.14), y1 = 1088, y2 = 1024, xs = (y) => [118 - (y - 950) * 0.48, 118 + (y - 950) * 0.48], fl = (y, k) => { const [a, b] = xs(y); return k > 0 ? `M${f1(a)} ${y} L${f1(lerp(a, b, k))} ${y} ` : ""; };
      setA("cPy", "d", d || "M0 0"); setA("cPz", "d", fl(y1, f2) + fl(y2, f3) || "M0 0"); const vis = t < c.tri0 ? 0 : 1 - E(c.wide + 0.1, c.wide + 0.5, t, (x) => x); setO("cPy", vis); setO("cPz", vis);
      const tipF = at || (u >= 1 ? [xs(y2)[1], y2] : f3 > 0 ? [lerp(...xs(y2), f3), y2] : [lerp(...xs(y1), f2), y1]), up = E(c.b1 - 0.16, c.tri0, t, sm3), pt = up * (1 - E(c.tri1 + 0.02, c.tri1 + 0.14, t, sm3)), gest = inW(t, c.two, c.b1) ? E(w("l2", 5) - 0.1, w("l2", 5) + 0.14, t, eo) * (1 - up) : 0;
      const low = [236, 1640], hw = [70, 1270 - 26 * sin((t - c.wide) * 13)], h0 = wd > 0.02 && pt < 0.5 ? mvp(low, hw, wd) : mvp(mvp(low, [104, 1290 + 14 * sin(t * 9)], gest), [tipF[0] - 6, tipF[1] + 118], pt);
      M.limb("cCxa0", C, 0, h0, { L: INVA, h: pt > 0.5 ? "point" : "wave", len: 1.42, el: [-1, 0.5], abs: pt > 0.5 ? -4 : -18, off: Math.max(wd, pt, gest) < 0.03 }); M.limb("cCxa1", C, 1, [700, 1640], { off: 1 });
      /* Kenan: works, smiles, nods. That is all he hears */
      const n = nods(t, c.b1 + 0.18, c.b1e - 0.1, 1.55, 8);
      KS = body(t, 2.1, { X: KC[0], Y: KC[1], s: KC[2], look: -7, lookY: 6, turn: -0.36, head: -4, mood: "calm" }, [[w("l2", 2), 0.2, { look: -8, lookY: 4, mood: "warm" }], [c.inv - 0.02, 0.16, { mood: "really", look: 0, lookY: 0, turn: -0.06, head: 1 }], [c.b1 + 0.06, 0.18, { mood: "warm", look: -6, lookY: 5, turn: -0.3, head: -3 }], [LS("l3") + 0.1, 0.2, { mood: "calm" }], [w("l3", 3) - 0.04, 0.16, { mood: "dead", look: 0, lookY: 0, turn: -0.04, head: 2 }]]); KS.headY = n; if (t < c.inv + 0.2) KS.blink = 0; if (t > LS("l3")) KS.blink = 0;
      const wk = sin(t * 5.2) * (under ? 1 : 0); tip = [CC[0] + 186 + 3 * wk, 1206 + 34 * wk + (under ? 0 : 46)]; r = -30;
      LOCKS.forEach((q, i) => { const t0 = c.b1 + 0.2 + i * 0.22, z = t - t0; if (z <= 0 || z > 0.75) return setO("cLk" + i, 0); setO("cLk" + i, 1); setT("cLk" + i, `translate(${f1(640 + (q.q - 0.3) * 130 * z + 10 * q.r)} ${f1(1220 - 60 * z + 1100 * z * z)}) rotate(${f1(q.r * 300 * z)}) scale(${f1(1.8 + q.q)})`); });
    }
    stand(KS); show("cK", KS); const on = M.runs(t), kk = 2.62, H0 = handOf(tip, r, kk), P = A("cK", KS, 0, H0, { h: "none", len: 1.05, el: [-1, 0.9] }); clip("cL", t, P, r, kk, { on, th: E(c.inv - 0.04, c.inv + 0.14, t, sm3) }); if (one && t >= c.b1e + 0.3) clip("cL", t, P, r, kk, { on, th: 1 });
    A("cK", KS, 1, bp(KS, 147, 296), { h: "rest", abs: 176 }); bz("cB", t, on, 872, 1500, -7, 0.86);
  }

  return { front: poseFront, chair: poseChairS };
};
