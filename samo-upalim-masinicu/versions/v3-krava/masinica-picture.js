/* episodes/masinica-picture.js: which picture when, the camera, the bubbles. Z.picture = a pure function of t. People and props: masinica-common.js; places: masinica-shop.js, masinica-home.js, masinica-full.js. */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, lerp, clamp, cam } = W, M = window.MA(W), full = window.FULL(W, M), shop = window.SHOP(W, M, full), home = window.HOME(W, M), sm3 = M.sm3, w = (i, n) => LINES[i].words[n];
  /* straight cuts, in order */
  const PLAN = [[0, "front"], [c.two, "chair"], [c.home, "home"], [c.day, "full"], [c.ben1, "ben"], [c.b3e, "full"], [c.laugh, "ben"], [c.back1, "full"], [c.cow, "cow"], [c.ben2, "ben"], [c.think, "full"], [c.us, "front"]];
  const setOf = (t) => { let v = "front"; for (const [a, s] of PLAN) if (t >= a) v = s; return v; };
  const near = (x, y, k) => cam(x + (540 - x) / k, y + (960 - y) / k, k);   /* closer to the point x, y, which stays where it is */
  function shot(t) {
    const s = setOf(t), u = (a, b) => clamp((t - a) / (b - a));
    const C = { front: () => (t < c.two ? cam(540, 960, 1.02 + 0.03 * u(0, c.two)) : near(600, 960, 1.02 + 0.05 * u(c.us, c.filmEnd))),
      chair: () => near(480, 1240, 1.0 + 0.04 * u(c.two, c.home)), home: () => near(540, 1100, 1.02 + 0.04 * u(c.home, c.day)),
      full: () => (t < c.horn ? near(480, 1100, 1.0 + 0.04 * u(c.day, c.horn)) : t < c.ben1 ? near(480, 1250, 1.14 + 0.04 * u(c.horn, c.ben1)) : t < c.laugh ? near(700, 1000, 1.0 + 0.1 * sm3(u(c.open, c.laugh))) : t < c.ques ? near(600, 1000, 1.02 + 0.02 * u(c.back1, c.ques)) : t < c.cow ? near(440, 1250, 1.14 + 0.03 * u(c.ques, c.cow)) : t < c.laugh2 ? near(610, 1130, 1.12 + 0.07 * u(c.think, c.laugh2)) : cam(540, 960, 1.0 + 0.03 * u(c.laugh2, c.us))),
      ben: () => cam(540, 1100, t < c.b3e ? 1.02 + 0.04 * u(c.ben1, c.b3e) : t < c.back1 ? 1.0 + 0.03 * u(c.laugh, c.back1) : 1.02 + 0.03 * u(c.ben2, c.think)), cow: () => near(620, 900, 1.0 + 0.06 * u(c.cow, c.ben2)) }[s]();
    return { s, C, noBlur: true };
  }
  /* bubbles: px on the screen, dead still, beside the speaker's head */
  const L = (id, who, lines, cx, top, kk = 0.9, o = {}) => ({ who, a: LS(id) - 0.05, b: LE(id) + 0.08, lines, cx, top, kk, ...o });
  const bubbles = [L("l2", "cC", ["Kenane,", "da te pitam nešto."], 330, 560, 0.9, { b: w("l2", 5) - 0.06 }), L("l2", "cC", ["Imam jednu", "investiciju–"], 330, 560, 0.94, { a: w("l2", 5) - 0.06, b: c.b1 + 0.1 }), L("l3", "cC", ["Kenane, ti me", "jedini slušaš."], 330, 560, 0.94, { b: c.home }),
    L("l5", "hZ", ["Kad ćeš okačit", "onu policu?"], 760, 430, 0.9, { b: c.b2 - 0.01 }),
    L("l6", "uH", ["Kenane,", "da te pitam nešto."], 330, 660, 0.9, { b: w("l6", 5) - 0.06 }), L("l6", "uH", ["Bi l' ti za", "milion maraka–"], 330, 660, 0.94, { a: w("l6", 5) - 0.06, b: c.b3 + 0.1 }), L("l7", "uH", ["I? Da il ne?"], 330, 740, 1), L("l8", "uK", ["Da."], 800, 650, 1.1, { b: c.laugh }), L("l9", "uK", ["Čekaj,", "šta sam reko?"], 780, 640, 0.9, { b: c.ques }),
    L("l10", "qH", ["Da bi za milion maraka", "do kraja života"], 360, 640, 0.92, { b: c.cow }), L("l10", "wH", ["samo", "muko ko", "krava!"], 200, 470, 0.98, { a: c.cow, b: c.ben2 }), L("l11", "bS", ["A kad ti uđe", "mušterija?"], 540, 420, 0.96, { b: c.think }), L("l12", "nK", ["Kolko maraka?"], 760, 510, 1), L("l13", "nH", ["Milion."], 270, 740, 1, { b: LE("l13") + 0.25 }), L("l14", "nK", ["Muuu."], 790, 535, 1.15, { b: c.laugh2 })];
  const HP = (x, y) => () => ({ Zl: 1000, x, y, C: cam(540, 960, 1) }), heads = { cC: HP(430, 940), hZ: HP(800, 700), uH: HP(330, 1010), uK: HP(780, 860), qH: HP(330, 940), wH: HP(214, 790), bS: HP(540, 720), nK: HP(785, 770), nH: HP(250, 960) };
  function init() { const st = document.createElement("style"); st.textContent = M.css; document.head.appendChild(st); }
  return { sets: ["front", "chair", "home", "full", "ben", "cow"].map((n) => [n, {}]), shot, pose: { ...shop, ...full.poses, home }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
