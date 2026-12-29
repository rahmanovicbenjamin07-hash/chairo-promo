/* episodes/masinica-shop.js: the shop of the first day. Sets: front = Kenan big towards us, the client in the chair behind him (l1) | chair = the client and Kenan.
   SHOP(W, M) → { poses }. All times = cues. The clipper runs only between bN and bNe. */
window.SHOP = function (W, M) {
  const { c, LINES, LS, LE, E, eo, e3, lerp, clamp, inW, f1, rect, circ, ell, path, line, txt, setT, setO, setA, byId, poseClock, SET } = W, { fig, show, A, sv, lay, hp, bp, Q, g, sm3, KEN, HAR, HARC, INV, INVA, clipG, clip, handOf, tipOf, bzG, bz, flow, body, stand, seat, talk, mute, nods, mv, chair, shins, poseChair, div } = M, sin = Math.sin, cos = Math.cos, w = (i, n) => LINES[i].words[n], sp = (t, t0, a, f, d) => (t > t0 ? a * Math.exp(-(t - t0) * d) * sin((t - t0) * f) : 0);
  const room = (id) => lay(Q.wrap(Q.roomBack(id, { clock: 1 }), Q.BW)), clock = (id, m) => poseClock(id + "ck", ...Q.CLK.slice(0, 2), m), DAY1 = 17 * 60 + 5, DAY2 = 10 * 60 + 32;
  /* the client's sleeves under the cape: the arms come out from under it */
  const armsOf = (id, L, h0, h1) => fig(id, L, h0, h1, null, { back: 1 }).html.replace(/<div[\s\S]*$/, "");
  /* ================= SET front ================= */
  const K1 = [690, 905, 3], C1 = [214, 985, 2.1];
  SET.front = () => [room("f"), lay(sv(chair("fCh"))), lay(sv(shins("fS1", INV.pants, "#1c1c1c")), (t) => t < c.two), lay(armsOf("fCx", INVA, ["wave"], ["wave"]), (t) => t < c.two), lay(M.box("fC", INV), (t) => t < c.two), fig("fK", KEN, ["rest"], ["rest"]), lay(sv(clipG("fL", KEN.skin) + bzG("fB")))];
  function poseFront(t) {
    clock("f", DAY1); ["fCh", "fS1"].forEach((q) => poseChair(q, ...C1));
    {   /* the client is already talking, his hands fly; nobody listens */
      const C = mute(body(t, 0.7, { X: C1[0], Y: C1[1], s: C1[2], look: 7, lookY: -3, turn: 0.3, head: 3 * sin(t * 3.1), mood: "glad" }), t); C.blink = t < 0.3 ? 0 : C.blink; seat(C); show("fC", C);
      const a = sin(t * 7.2), b = sin(t * 6.1 + 1.2); M.limb("fCxa0", C, 0, [44 + 16 * a, 905 + 44 * b], { L: INVA, h: "wave", len: 1.25, el: [-1, 0.6], abs: -14 + 14 * a }); M.limb("fCxa1", C, 1, [392 + 12 * b, 900 - 40 * a], { L: INVA, h: "wave", len: 1.25, el: [1, 0.6], m: 1, abs: 12 + 14 * b });
      const X = body(t, 0.4, { X: K1[0], Y: K1[1], s: K1[2], head: -2, mood: "really" }, [[w("l1", 1) - 0.1, 0.18, { look: -9, lookY: 3, turn: -0.42, head: -5 }], [w("l1", 2) + 0.1, 0.2, { look: 0, lookY: 0, turn: 0, head: 2 }], [w("l1", 4) + 0.1, 0.2, { head: -3, mood: "dry" }], [c.show, 0.24, { head: 4, turn: 0.1, mood: "warm" }], [w("l1", 8), 0.2, { head: -1 }]]); talk(X, t, "l1"); if (t < 0.45) X.blink = 0; if (t < 0.12) X.talk = 0.7; stand(X); show("fK", X);
      const h = mv(t, [[0, [946, 1212, 10]], [c.show, [944, 1016, 6], 0.26]], eo), H = A("fK", X, 1, [h[0], h[1] - 1.5 * sin(t * 3)], { h: "none", len: 1.1, el: [1, 0.6] }); clip("fL", t, H, h[2] + 2 * sin(t * 2.6), 2.85, { th: 1 }); A("fK", X, 0, bp(X, 14, 296), { h: "rest", abs: 186 }); bz("fB", t, 0);
    }
  }
  const mvp = (P, G, q) => [lerp(P[0], G[0], q), lerp(P[1], G[1], q)];

  /* ================= SET chair ================= */
  const CC = [450, 1215, 2.8], KC = [858, 1040, 2.8], PYR = [[60, 945], [215, 655], [370, 945]], PIP = 0.13, PP = [[215, 733, 0.8], [177, 820, 1], [253, 820, 1], [139, 912, 1], [215, 912, 1], [291, 912, 1]], NC = 14;   /* the pyramid stands over the wood, beside his head: nothing on his face */
  const LOCKS = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ q: (i * 0.37) % 1, r: (i * 0.61) % 1 }));
  SET.chair = () => [room("c"), lay(sv(chair("cCh"))), lay(sv(shins("cS1", INV.pants, "#1c1c1c")), (t) => t < c.home), fig("cK", KEN, ["rest"], ["rest", "flat"]), lay(sv(`<path id="cPy" fill="rgba(251,248,240,.16)" stroke="#FBF8F0" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path id="cPz" fill="none" stroke="#FBF8F0" stroke-width="9" stroke-linecap="round"/>` + PP.map((q, i) => g("cPp" + i, circ(0, -17, 12, "#FBF8F0") + `<path d="M-19 20 Q-19 -2 0 -2 Q19 -2 19 20Z" fill="#FBF8F0"/>`, 'opacity="0"')).join("") + Array.from({ length: NC }, (_, i) => g("cKm" + i, circ(0, 0, 33, "#8A5A12") + circ(0, 0, 28, "#F2C14B") + `<text x="0" y="8.5" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="23" fill="#5E3B08">KM</text>`, 'opacity="0"')).join("")), (t) => t < c.home), lay(armsOf("cCx", INVA, ["point", "wave"], ["wave"]), (t) => t < c.home), lay(M.box("cC", INV), (t) => t < c.home),
    lay(sv(LOCKS.map((q, i) => g("cLk" + i, `<path d="M-10 0 Q-2 -9 10 -3 Q2 3 -4 7Z" fill="${i % 7 < 9 ? "#1E1714" : "#A8743F"}"/>`, 'opacity="0"')).join("")), (t) => t < c.home), lay(sv(clipG("cL", KEN.skin) + bzG("cB")))];
  function poseChairS(t) {
    const one = t < c.home; clock("c", one ? DAY1 : DAY2); ["cCh", "cS1"].forEach((q) => poseChair(q, ...CC)); let KS, tip, r;
    if (one) {
      const b1 = t - c.b1, u = clamp((t - c.tri0) / (c.tri1 - c.tri0)), wd = t < c.wide - 0.14 ? 0 : 1 - E(c.heart, c.heart + 0.25, t, sm3), sw = E(c.wide - 0.14, c.wide + 0.08, t, sm3), under = inW(t, c.b1, c.b1e);
      const C = body(t, 0.7, { X: CC[0], Y: CC[1], s: CC[2], look: 8, lookY: -5, turn: 0.32, head: 2, mood: "glad" }, [[LS("l2") - 0.04, 0.2, { look: 1, lookY: 0, turn: 0.05, head: 3, mood: "proud" }], [LS("l2") + 0.42, 0.16, { mood: "glad", look: 3 }], [c.tri0 - 0.06, 0.2, { look: -9, lookY: -2, turn: -0.4, head: -4, mood: "glad" }], [c.wide - 0.05, 0.16, { look: -7, lookY: -6, turn: -0.3, head: -6, mood: "joy" }], [c.wide + 0.85, 0.2, { look: 8, lookY: -5, turn: 0.32, head: 4 }], [c.b1e - 0.24, 0.2, { look: 8, lookY: -5, turn: 0.34, head: 5 }], [c.heart + 0.05, 0.26, { look: 9, lookY: -6, turn: 0.36, head: 8, mood: "moved" }], [w("l3", 3), 0.24, { head: 4 }]]); talk(C, t, "l2", "l3"); if (under) mute(C, t); if (inW(t, c.heart, c.home)) C.blink = inW(t, w("l3", 1), w("l3", 1) + 0.09) ? 1 : 0; seat(C); show("cC", C);
      /* his finger draws it in the air: the triangle, then the floors */
      const tri = clamp(u / 0.72) * 3, seg = Math.min(2, Math.floor(tri)), q = tri - seg, PT = [...PYR, PYR[0]], at = u >= 0.72 ? null : mvp(PT[seg], PT[seg + 1], q); let d = ""; if (u > 0) { d = `M${PYR[0].join(" ")}`; for (let i = 1; i <= seg; i++) d += ` L${PT[i].join(" ")}`; d += at ? ` L${f1(at[0])} ${f1(at[1])}` : ` L${PT[2].join(" ")} Z`; }
      const f2 = clamp((u - 0.72) / 0.14), f3 = clamp((u - 0.86) / 0.14), y1 = 860, y2 = 768, xs = (y) => [215 - (y - 655) * 0.534, 215 + (y - 655) * 0.534], fl = (y, k) => { const [a, b] = xs(y); return k > 0 ? `M${f1(a)} ${y} L${f1(lerp(a, b, k))} ${y} ` : ""; };
      setA("cPy", "d", d || "M0 0"); setA("cPz", "d", fl(y1, f2) + fl(y2, f3) || "M0 0"); const vis = t < c.tri0 ? 0 : 1 - E(c.b1e - 0.02, c.b1e + 0.14, t, (x) => x); setO("cPy", vis); setO("cPz", vis);
      /* the little people, one by one; then the money */
      const pk = clamp(Math.floor((t - c.pip) / PIP), 0, 5); PP.forEach((q, i) => { const k = E(c.pip + i * PIP, c.pip + i * PIP + 0.12, t, eo), hop = t > c.wide ? 7 * Math.abs(sin((t - c.wide) * 9 + i * 1.3)) : 0; setO("cPp" + i, k > 0 ? vis : 0); setT("cPp" + i, `translate(${q[0]} ${f1(q[1] - hop)}) scale(${f1(q[2] * lerp(0.3, 1, k) * (1 + 0.35 * sin(Math.PI * k)) * 100) / 100})`); });
      for (let i = 0; i < NC; i++) { const r = (i * 0.618) % 1, z = (t - c.wide - i * 0.095) / 0.62, on = z > 0 && z < 1 && t < c.b1e + 0.02; setO("cKm" + i, on ? Math.min(1, (1 - z) * 7) : 0); if (on) setT("cKm" + i, `translate(${f1(66 + 330 * r)} ${f1(400 + 190 * z + 310 * z * z)}) rotate(${f1(26 * (r - 0.5))}) scale(${f1(1.45 * (0.45 + 0.55 * Math.abs(cos(z * 4 + i))) * 100) / 100} 1.45)`); }
      const tipF = at || (t >= c.pip - 0.04 ? [PP[pk][0], PP[pk][1] + 6] : u >= 1 ? [xs(y2)[1], y2] : f3 > 0 ? [lerp(...xs(y2), f3), y2] : [lerp(...xs(y1), f2), y1]), up = E(c.b1 - 0.16, c.tri0, t, sm3), pt = up * (1 - sw), gest = inW(t, c.two, c.b1) ? E(LS("l2") - 0.05, LS("l2") + 0.2, t, eo) * (1 - up) : 0;
      const low = [236, 1640], hw = [128, 1130 - 26 * sin((t - c.wide) * 13)], h0 = wd > 0 ? mvp(low, mvp([tipF[0] - 6, tipF[1] + 118], hw, sw), wd) : mvp(mvp(low, [104, 1290 + 14 * sin(t * 9)], gest), [tipF[0] - 6, tipF[1] + 118], pt);
      M.limb("cCxa0", C, 0, h0, { L: INVA, h: pt > 0.5 ? "point" : "wave", len: lerp(1.42, 1.9, Math.max(pt, wd)), el: [-1, 0.5], abs: pt > 0.5 ? -4 : -18, off: Math.max(wd, pt, gest) < 0.03 }); M.limb("cCxa1", C, 1, [700, 1640], { off: 1 });
      /* Kenan: works, smiles, nods. That is all he hears */
      const n = nods(t, c.b1 + 0.18, c.b1e - 0.1, 1.55, 8);
      KS = body(t, 2.1, { X: KC[0], Y: KC[1], s: KC[2], look: -7, lookY: 6, turn: -0.36, head: -4, mood: "calm" }, [[LS("l2") + 0.1, 0.2, { look: -8, lookY: 4, mood: "warm" }], [c.inv - 0.02, 0.16, { mood: "really", look: 0, lookY: 0, turn: -0.06, head: 1 }], [c.b1 + 0.06, 0.18, { mood: "warm", look: -6, lookY: 5, turn: -0.3, head: -3 }], [LS("l3") + 0.1, 0.2, { mood: "calm" }], [w("l3", 3) - 0.04, 0.16, { mood: "dead", look: 0, lookY: 0, turn: -0.04, head: 2 }]]); KS.headY = n; if (t < c.inv + 0.2) KS.blink = 0; if (t > LS("l3")) KS.blink = 0;
      const wk = sin(t * 5.2) * (under ? 1 : 0); tip = [CC[0] + 186 + 3 * wk, 1206 + 34 * wk + (under ? 0 : 46)]; r = -30;
      LOCKS.forEach((q, i) => { const t0 = c.b1 + 0.2 + i * 0.46, z = t - t0; if (z <= 0 || z > 0.75) return setO("cLk" + i, 0); setO("cLk" + i, 1); setT("cLk" + i, `translate(${f1(640 + (q.q - 0.3) * 130 * z + 10 * q.r)} ${f1(1220 - 60 * z + 1100 * z * z)}) rotate(${f1(q.r * 300 * z)}) scale(${f1(1.8 + q.q)})`); });
    }
    stand(KS); show("cK", KS); const on = M.runs(t), kk = 2.62, H0 = handOf(tip, r, kk), P = A("cK", KS, 0, H0, { h: "none", len: 1.05, el: [-1, 0.9] }); clip("cL", t, P, r, kk, { on, th: E(c.inv - 0.04, c.inv + 0.14, t, sm3) }); if (one && t >= c.b1e + 0.3) clip("cL", t, P, r, kk, { on, th: 1 });
    A("cK", KS, 1, bp(KS, 147, 296), { h: "rest", abs: 176 }); bz("cB", t, on, 872, 1500, -7, 0.86);
  }

  return { front: poseFront, chair: poseChairS };
};
