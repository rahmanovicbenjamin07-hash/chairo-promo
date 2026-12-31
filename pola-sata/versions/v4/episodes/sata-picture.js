/* episodes/sata-picture.js: which picture when, the camera, the clock, the bubbles. Z.picture = a pure function of t. People and props: sata-common.js; places: sata-shop.js, sata-street.js, sata-dine.js, sata-close.js, sata-door.js. */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, eo, lerp, clamp, inW, cam, f1, setA } = W, M = window.SA(W), { sm3, sv, lay, CK, X1, X2, ED1, ED2, slide } = M, w = (i, n) => LINES[i].words[n];
  const parts = { shop: window.SHOP && SHOP(W, M), street: window.STREET && STREET(W, M), ...(window.DINE ? DINE(W, M) : {}), ...(window.CLOSE ? CLOSE(W, M) : {}), ...(window.DOOR ? DOOR(W, M) : {}) };
  if (window.DAY) parts.day0 = null; const DAYI = window.DAY ? DAY(W, M) : { init() {} }; const near = (x, y, k) => cam(x + (540 - x) / k, y + (960 - y) / k, k);   /* closer to the point x, y, which stays where it is */
  /* THE CLOCK: one drawing, its own set on top of every place */
  W.SET.clk = () => [lay(sv(W.clockG("ck", ...CK)))];
  W.SET.bar = () => [lay(sv(M.g("bL", W.rect(-20, -11, 1120, 22, "#141414") + W.rect(-20, -6, 1120, 12, "#F2EFE6"))))];   /* the line between the two halves */
  function poseClk(t) {
    const m = 1050 + 60 * E(c.m1, c.m1e, t, sm3) + 30 * E(c.m2, c.m2e, t, sm3), q = E(c.days, c.daysE, t, sm3); let mi = m * 6, h = m / 2;
    if (q > 0) { mi = 19 * 360 + 6 * 360 * q; h = 570 + 600 * q; }   /* a month: the hands run, then it is 15:00 */
    setA("ckm", "transform", `rotate(${f1(mi)} ${CK[0]} ${CK[1]})`); setA("ckh", "transform", `rotate(${f1(h)} ${CK[0]} ${CK[1]})`);
  }
  const cut = (a, b) => `inset(0px ${f1(clamp(1080 - b, 0, 1080))}px 0px ${f1(clamp(a, 0, 1080))}px)`, u = (t, a, b) => clamp((t - a) / (b - a));
  /* straight cuts after the father stands in the door */
  const PLAN = [[0, "strip"], [c.c1, "dad"], [c.c2, "two"], [c.c6, "door"], [c.c8, "day"]];
  const setOf = (t) => { let v = "strip"; for (const [a, s] of PLAN) if (t >= a) v = s; return v; };
  function shot(t) {
    const s = setOf(t), C1 = cam(540, 960, 1);
    if (s === "strip") {
      const d = slide(t), v = [], at = (o) => cam(540 + d - o, 960, 1);
      if (d < X1) v.push(["shop", at(0), cut(0, X1 - d)]); if (d > 0 && d < X2) v.push(["street", at(X1), cut(X1 - d, X2 - ED2 - d)]); if (d > X2 - ED2 - 1080) v.push(["dine", at(X2), cut(X2 - ED2 - d, 1080)]);
      v.push(["clk", C1, "none"]); return { s: v[0][0], C: C1, views: v, noBlur: true };
    }
    const C = { dad: () => cam(884, 1010, 1.66 + 0.06 * u(t, c.c1, c.c2)), two: () => cam(540, 875, 1.0 + 0.05 * u(t, c.c2, c.c6)),
      door: () => near(620, 1100, 1.0 + 0.05 * u(t, c.c6, c.split)), day: () => C1 }[s]();
    if (s === "door" && t >= c.split) {   /* "TI?!": the father's half comes down from the top, the door moves into the lower half, everybody whole */
      const q = E(c.split, c.splitE, t, sm3), Y = 960 * q, k0 = 1.05, x0 = 620 + (540 - 620) / k0, y0 = 1100 + (960 - 1100) / k0, k1 = 0.87, kr = 0.92 + 0.14 * sm3(u(t, c.turn, c.turnE)) + 0.05 * sm3(u(t, c.turnE, c.c8)), D = cam(lerp(x0, 540, q), lerp(y0, 1800 - (1892 - 960) / k1, q), lerp(k0, k1, q));
      return { s, C: D, views: [["door", D, `inset(${f1(Y)}px 0px 0px 0px)`], ["rev", cam(540, 1110 + (960 - 570 + 960 - Y) / kr, kr), `inset(0px 0px ${f1(1920 - Y)}px 0px)`], ["bar", C1, "none"]], noBlur: true };
    }
    if (s === "dad") return { s: "dine", C, noBlur: true };
    if (s === "day") return { s: "dine", C, views: [["dine", C, "none"], ["clk", C, "none"]], noBlur: true };
    return { s, C, noBlur: true };
  }
  /* bubbles: px on the screen, dead still, between the clock and the heads */
  const HP = {}, heads = {}; let n = 0; const L = (id, lines, cx, top, x, y, kk = 0.86, o = {}) => { const k = "h" + n++; heads[k] = () => ({ Zl: 1000, x, y, C: cam(540, 960, 1) }); return { who: k, a: LS(id) - 0.05, b: LE(id) + 0.08, lines, cx, top, kk, ...o }; };
  const bubbles = [L("d1", ["Brate, ja u šest", "vozim autobus!"], 800, 748, 880, 915), L("h2", ["Ma zaboravio."], 262, 800, 208, 915, 0.9, { b: w("h2", 2) - 0.02 }), L("h2", ["Šta je pola sata?"], 285, 800, 208, 915, 0.9, { a: w("h2", 2) - 0.02, b: c.m1 + 0.02 }),
    L("f1", ["Ode torta", "prije autobusa."], 250, 738, 440, 960), L("d2", ["Neki lik zakasnio", "kod frizera,"], 806, 742, 826, 930, 0.8, { b: c.ja }), L("d2", ["pa kasnim i ja!"], 812, 800, 826, 930, 0.9, { a: c.ja, b: c.m2 + 0.02 }),
    ...(parts.bubbles ? parts.bubbles(L, w) : [])];
  const pose = { clk: poseClk, bar: (t) => W.setT("bL", `translate(0 ${f1(960 * E(c.split, c.splitE, t, sm3))})`) }; for (const k in parts) if (typeof parts[k] === "function" && k !== "bubbles" && k !== "init") pose[k] = parts[k];
  const sets = ["shop", "street", ...["dine", "two", "door", "rev"].filter((k) => W.SET[k]), "clk", "bar"].map((k) => [k, {}]);
  return { sets, shot, pose, bubbles, heads, sharp: [[0, c.filmEnd]], init: () => DAYI.init() };
};
