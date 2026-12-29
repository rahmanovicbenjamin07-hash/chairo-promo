/* episodes/masinica-picture.js: which picture when, the camera, the bubbles. Z.picture = a pure function of t. People and props: masinica-common.js; places: masinica-shop.js, masinica-home.js. */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, lerp, clamp, cam } = W, M = window.MA(W), shop = window.SHOP(W, M), home = window.HOME(W, M), sm3 = M.sm3, w = (i, n) => LINES[i].words[n];
  /* straight cuts, in order */
  const PLAN = [[0, "front"], [c.two, "chair"], [c.home, "home"], [c.day, "door"], [c.chair, "chair"], [c.thumb, "thumb"], [c.back, "chair"], [c.mir, "mir"], [c.near, "chair"], [c.turn, "front"]];
  const setOf = (t) => { let v = "front"; for (const [a, s] of PLAN) if (t >= a) v = s; return v; };
  const near = (x, y, k) => cam(x + (540 - x) / k, y + (960 - y) / k, k);   /* closer to the point x, y, which stays where it is */
  function shot(t) {
    const s = setOf(t), u = (a, b) => clamp((t - a) / (b - a));
    const C = { front: () => (t < c.two ? cam(540, 960, 1.02 + 0.03 * u(0, c.two)) : (() => { const q = E(c.us - 0.1, c.us + 0.55, t, sm3); return near(lerp(620, 600, q), lerp(940, 960, q), lerp(1.06 + 0.05 * u(c.turn, c.us), 1.04 + 0.05 * u(c.us, c.filmEnd), q)); })()),
      chair: () => (t < c.home ? near(480, 1240, 1.0 + 0.04 * u(c.two, c.home)) : t < c.back ? near(560, 1200, 1.02 + 0.03 * u(c.chair, c.thumb)) : t < c.mir ? near(640, 1180, 1.04 + 0.03 * u(c.back, c.mir)) : cam(660, 1010, lerp(1.12, 1.22, sm3(u(c.near, c.b4))))),
      thumb: () => cam(540, 960, 1 + 0.05 * u(c.thumb, c.back)), home: () => near(540, 1100, 1.02 + 0.04 * u(c.home, c.day)), door: () => near(560, 1060, 1.03 + 0.05 * u(c.day, c.chair)),
      mir: () => { const q = E(c.see - 0.08, c.die + 0.4, t, sm3); return cam(lerp(540, 492, q), lerp(960, 1000, q), 1 + 0.3 * q + 0.03 * u(c.die, c.near)); } }[s]();
    return { s, C, noBlur: true };
  }
  /* bubbles: px on the screen, dead still, beside the speaker's head */
  const L = (id, who, lines, cx, top, kk = 0.9, o = {}) => ({ who, a: LS(id) - 0.05, b: LE(id) + 0.08, lines, cx, top, kk, ...o });
  const bubbles = [L("l2", "cC", ["Kenane,", "da te pitam nešto."], 330, 560, 0.9, { b: w("l2", 5) - 0.06 }), L("l2", "cC", ["Imam jednu", "investiciju–"], 330, 560, 0.94, { a: w("l2", 5) - 0.06, b: c.b1 + 0.1 }), L("l3", "cC", ["Kenane, ti me", "jedini slušaš."], 330, 560, 0.94, { b: c.home }),
    L("l5", "hZ", ["Kad ćeš okačit", "onu policu?"], 760, 430, 0.9, { b: c.b2 - 0.01 }), L("l6", "hZ", ["E, sad upali", "bušilicu."], 770, 430, 0.92, { b: c.day }), L("l7", "dK", ["Đe si,", "mladoženjo!"], 730, 430, 1), L("l8", "cH", ["Kenane…", "da te pitam nešto."], 370, 560, 0.92, { b: c.back }),
    L("l9", "cH2", ["Bi l' mi bio–"], 370, 620, 1, { b: c.b3 + 0.12 }), L("l10", "mK", ["Šta si reko?"], 780, 420, 0.96), L("l11", "mH", ["Ma ništa."], 420, 560, 0.96, { b: w("l11", 2) - 0.04 }), L("l11", "mH", ["Ma ništa.", "Gluposti."], 420, 500, 0.96, { a: w("l11", 2) - 0.04, b: LE("l11") + 0.12 }),
    L("l12", "cK", ["Harise."], 780, 470, 1), L("l13", "cH3", ["…Bi l' mi bio", "kum?"], 320, 540, 1.04, { b: LE("l13") + 0.5 }), L("l14", "fH", ["JE L' TO DA?!"], 300, 560, 1.05, { b: LE("l14") + 0.2 })];
  const HP = (x, y) => () => ({ Zl: 1000, x, y, C: cam(540, 960, 1) }), heads = { cC: HP(430, 940), hZ: HP(800, 700), dK: HP(730, 640), cH: HP(440, 900), cH2: HP(440, 880), mK: HP(840, 640), mH: HP(470, 810), cK: HP(800, 760), cH3: HP(320, 880), fH: HP(214, 770) };
  function init() { const st = document.createElement("style"); st.textContent = M.css; document.head.appendChild(st); }
  return { sets: ["front", "chair", "home", "door", "thumb", "mir"].map((n) => [n, {}]), shot, pose: { ...shop, home }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
