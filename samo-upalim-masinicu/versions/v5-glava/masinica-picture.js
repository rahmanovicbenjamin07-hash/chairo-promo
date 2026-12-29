/* episodes/masinica-picture.js: which picture when, the camera, the bubbles. Z.picture = a pure function of t. People and props: masinica-common.js; places: masinica-shop.js, masinica-home.js, masinica-full.js. */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, lerp, clamp, cam } = W, M = window.MA(W), full = window.FULL(W, M), shop = window.SHOP(W, M), home = window.HOME(W, M), sm3 = M.sm3, w = (i, n) => LINES[i].words[n];
  /* straight cuts, in order */
  const PLAN = [[0, "front"], [c.two, "chair"], [c.home, "home"], [c.day, "full"], [c.ben1, "ben"], [c.out, "out"], [c.sit, "full"], [c.laugh, "ben"], [c.back1, "full"]];
  const setOf = (t) => { let v = "front"; for (const [a, s] of PLAN) if (t >= a) v = s; return v; };
  const near = (x, y, k) => cam(x + (540 - x) / k, y + (960 - y) / k, k);   /* closer to the point x, y, which stays where it is */
  function shot(t) {
    const s = setOf(t), u = (a, b) => clamp((t - a) / (b - a));
    const C = { front: () => cam(540, 960, 1.02 + 0.03 * u(0, c.two)),
      chair: () => near(480, 1240, 1.0 + 0.04 * u(c.two, c.home)), home: () => near(540, 1100, 1.02 + 0.04 * u(c.home, c.day)),
      full: () => (t < c.horn ? near(480, 1100, 1.0 + 0.04 * u(c.day, c.horn)) : t < c.sit ? near(480, 1250, 1.14 + 0.04 * u(c.horn, c.ben1)) : t < c.laugh ? near(700, 1000, 1.0 + 0.1 * sm3(u(c.open, c.laugh))) : near(600, 1000, 1.02 + 0.05 * u(c.back1, c.filmEnd))),
      ben: () => cam(540, 1100, t < c.out ? 1.02 + 0.04 * u(c.ben1, c.out) : 1.0 + 0.03 * u(c.laugh, c.back1)), out: () => near(540, 1100, 1.0 + 0.03 * u(c.out, c.sit)) }[s]();
    return { s, C, noBlur: true };
  }
  /* bubbles: px on the screen, dead still, beside the speaker's head */
  const L = (id, who, lines, cx, top, kk = 0.9, o = {}) => ({ who, a: LS(id) - 0.05, b: LE(id) + 0.08, lines, cx, top, kk, ...o });
  const bubbles = [L("l2", "cC", ["Kenane,", "da te pitam nešto."], 330, 560, 0.9, { b: w("l2", 5) - 0.06 }), L("l2", "cC", ["Imam jednu", "investiciju–"], 330, 560, 0.94, { a: w("l2", 5) - 0.06, b: c.b1 + 0.1 }), L("l3", "cC", ["Kenane, ti me", "jedini slušaš."], 330, 560, 0.94, { b: c.home }),
    L("l5", "hZ", ["Kad ćeš okačit", "onu policu?"], 760, 430, 0.9, { b: c.sto }), L("l5", "hZ", ["Stoji tu već", "tri mje–"], 760, 430, 0.94, { a: c.sto, b: c.b2 + 0.1 }),
    L("l6", "uH", ["Kenane,", "da te pitam nešto."], 330, 660, 0.9, { b: w("l6", 5) - 0.06 }), L("l6", "uH", ["Bi l' ti za", "milion maraka–"], 330, 660, 0.94, { a: w("l6", 5) - 0.06, b: c.b3 + 0.1 }), L("l7", "uH", ["I? Da il ne?"], 330, 740, 1), L("l8", "uK", ["Da."], 800, 650, 1.1, { b: c.laugh })];
  const HP = (x, y) => () => ({ Zl: 1000, x, y, C: cam(540, 960, 1) }), heads = { cC: HP(430, 940), hZ: HP(800, 700), uH: HP(330, 1010), uK: HP(780, 860) };
  function init() { const st = document.createElement("style"); st.textContent = M.css; document.head.appendChild(st); }
  return { sets: ["front", "chair", "home", "full", "ben", "out"].map((n) => [n, {}]), shot, pose: { ...shop, ...full.poses, home }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
