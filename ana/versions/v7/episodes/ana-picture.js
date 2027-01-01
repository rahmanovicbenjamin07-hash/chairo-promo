/* episodes/ana-picture.js: which place, which camera, the bubbles. Z.picture = a pure function of t. F = the shop (ana-shop.js), B = over his head into the mirror (ana-mirror.js, THE MOVE: ana-ride.js) */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, lerp, clamp, inW, cam, f1, byId } = W, M = window.AN(W), D = window.RIDE(W, M), mir = window.MIRROR(W, M, D), shop = window.SHOP(W, M), { hp, bp, sm3 } = M, w = (i, n) => LINES[i].words[n];
  const inB = (t) => inW(t, c.b1, c.f1) || inW(t, c.b2, c.f2) || t >= c.b3, FLAT = cam(540, 960, 1);
  const shot = (t) => (inB(t) ? { s: "mirror", C: FLAT, noBlur: true } : { s: "shop", C: shop.cam(t), noBlur: true });

  /* ================= bubbles: px on the screen, dead still ================= */
  const L = (id, who, lines, cx, top, kk = 0.9, o = {}) => ({ who, a: LS(id) - 0.04, b: LE(id) + 0.07, lines, cx, top, kk, ...o });
  const bubbles = [
    L("l1", "H", ["Kenane,", "hoću na nulu!"], 540, 1222, 0.95), L("l2", "K", ["Lana, muž ti", "ide na nulu!"], 400, 420, 0.95),
    L("l3", "L0", ["Napokon!"], 760, 440, 1.05, { b: w("l3", 1) - 0.05 }), L("l3", "L0", ["Bit će frajer!"], 740, 430, 1.05, { a: w("l3", 1) - 0.04, b: c.b1 - 0.02 }),
    L("l4", "KM", ["Brate…"], 800, 424, 1, { b: c.f1 - 0.02 }), L("l4", "K", ["Šta je ovo?"], 336, 470, 1, { a: c.f1 + 0.02 }), L("l5", "H", ["Šta?"], 690, 1400, 0.95), L("l6", "K", ["Ko je Ana?!"], 330, 460, 1.05),
    L("l7", "H", ["Imao sam", "osamnaest!"], 690, 1400, 0.9, { b: c.forgot - 0.02 }), L("l7", "H", ["Zaboravio sam!"], 610, 1330, 0.92, { a: c.forgot - 0.01 }), L("l8", "K", ["Šuti,", "sredit ću."], 290, 440, 0.95),
    L("l9", "L0", ["Šta vi to", "šapućete?"], 770, 410, 0.9, { b: LE("l9") + 0.2 }), L("l10", "K", ["Ništa!"], 290, 560, 1.05, { b: c.b2 - 0.02 }), L("l10h", "H", ["Ništa!"], 540, 1300, 1.05, { b: c.b2 - 0.02 }),
    L("l11", "LW", ["Šta to kriješ?"], 340, 404, 0.94, { b: LE("l11") + 0.14 }), L("l12", "KM", ["Iznenađenje!"], 730, 402, 0.92), L("l13", "LW", ["Lana…"], 300, 402, 1, { b: c.f2 - 0.02 }),
    L("l14", "L", ["Tetovirao si…"], 600, 420, 1, { b: c.mene - 0.05 }), L("l14", "L", ["MENE?!"], 610, 410, 1.2, { a: c.mene - 0.04 }), L("l15", "H", ["Pa koga", "ću drugog?"], 540, 1352, 0.95, { b: c.hug + 0.04 }),
    L("l16", "D", ["Awww!"], 400, 430, 1.05, { b: c.b3 - 0.04 }), L("l17", "LB", ["KO JE ANA?!"], 470, 322, 1.14, { burst: 1, b: LE("l17") + 0.1 }),
  ];
  const at = (f) => (t) => { const [x, y] = f(shop.st(t)); return { Zl: 1000, x, y, C: shop.cam(t) }; }, am = (f) => (t) => { const p = mir.scr(D.cam(t), f(mir.st(t))); return { Zl: 1000, x: p[0], y: p[1], C: FLAT }; };
  const heads = { H: at((s) => hp(s.H, 80, 160)), K: at((s) => hp(s.K, 84, -4)), L0: at((s) => hp(s.L0, 80, 24)), L: at((s) => hp(s.L, 80, 22)), D: at((s) => hp(s.D, 80, 22)), LW: am((s) => hp(s.LW, 80, 26)), KM: am((s) => hp(s.K, 84, -4)), LB: am((s) => hp(s.LB, 80, 26)) };

  /* no phone in this film: nobody in the story needs the app (owner, v2) */
  function init() { byId("glwrap").style.background = "#EAD9B8"; byId("hK").style.visibility = "hidden"; shop.init(); mir.init(); }
  return { sets: [["shop", {}], ["mirror", {}]], shot, pose: { shop: (t) => { shop.pose(t); mir.conf("sX", t >= c.f2 ? t : 0, 2); }, mirror: mir.pose }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
