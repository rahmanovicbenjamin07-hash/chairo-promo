/* episodes/haris-picture.js: every shot of "Koji Haris?" as a pure function of t. One SVG in screen px: the still room (#rm, its own transform) and, over it, everything that lives (#dy), drawn fresh for every frame. Times only from the cues. */
window.Z.picture = function (W) {
  const D = window.DR, FA = window.FACE, FO = window.FOLK, RM = window.ROOM, { f, lerp, clamp, rect, circ, ell, path, line, g, at, mix, hand, arm, razor, ridge, cell } = D, { c, LS, LE, E, eo, e3, eb, byId, T } = W, L = FO.LOOK, sin = Math.sin, cos = Math.cos, PI = Math.PI, SPD = T.speed;
  window.Z.stage = null;
  W.SET.all = () => [{ Z: 1000, scr: 1, html: `<svg id="sv" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg"><g id="rm">${RM.html}</g><g id="dy"></g></svg>` }];
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, io = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
  const pulse = (t, a, d) => (t > a && t < a + d ? sin(((t - a) / d) * PI) : 0), ring = (t, t0, a, w, d) => (t > t0 ? a * Math.exp(-(t - t0) * d) * sin((t - t0) * w) : 0);
  const rnd = (i) => { const v = sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  /* numbers glide, words switch at a third of the way: [time, duration, {…}, ease] */
  const seq = (t, st, ks) => { const o = { ...st }; for (const [t0, d, n, e] of ks) { if (t < t0) continue; const q = d > 0 ? (e || eo)(clamp((t - t0) / d)) : 1; for (const k in n) { const v = n[k]; if (typeof v === "number" && typeof o[k] !== "string") o[k] = lerp(o[k] ?? 0, v, q); else if (q > 0.3) o[k] = v; } } return o; };
  const inL = (t, id) => t >= LS(id) && t < LE(id) - 0.04, yap = (t, id) => 0.5 + 0.42 * sin((t - LS(id)) * 21 + 0.4), nod = (t, id) => (inL(t, id) ? sin((t - LS(id)) * 12) : 0);
  const wink = (t, ph) => (((t + ph * 1.37) % 3.3) < 0.13 ? 0.05 : 1);
  const talk = (o, t, id, m = "open", lo = 0.15, hi = 1) => { if (inL(t, id)) { o.m = m; o.mo = lo + (hi - lo) * clamp(yap(t, id)); } return o; };
  /* ---- the camera over the world: C = [x, y, k, r] ---- */
  const tr = (C) => `translate(540 960) scale(${C[2].toFixed(5)})${C[3] ? ` rotate(${f(C[3])})` : ""} translate(${f(-C[0])} ${f(-C[1])})`, mixC = (A, B, q) => A.map((v, i) => lerp(v, B[i] ?? 0, q)), shake = (C, t, a) => [C[0] + a * sin(t * 71) / C[2], C[1] + a * 0.8 * sin(t * 83 + 1) / C[2], C[2], (C[3] || 0) + a * 0.03 * sin(t * 61)];
  const toS = (C, x, y) => { const a = (C[3] || 0) * PI / 180, u = (x - C[0]) * C[2], v = (y - C[1]) * C[2]; return [540 + u * cos(a) - v * sin(a), 960 + u * sin(a) + v * cos(a)]; };
  const HD = { selma: [900, 700], kenan: [800, 700], haris: [300, 900], dino: [540, 900], drugi: [800, 800] };   /* where a speaker's head is on the screen, filled by the shots */

  /* ================= the two of them at the chair ================= */
  const HS = 1.7, HX = 430, HY = 1262, KS = 1.98, KX = 716, KY = 1204;
  /* Haris in the chair. rise = how far he has grown out of it (units), nl = neck, head = FACE, foam on the throat = tf 0…1 (left), ap = Adam's apple, hands: on the arms of the chair */
  function har(o, t) {
    const r = o.rise || 0, hip = -r * 0.5, yN = hip - 112 - r * 0.22, nl = (o.nl ?? 34) + r * 0.3, hy = yN - nl - 52, hx = o.hx || 0, jit = o.jit ? o.jit * sin(t * 77) : 0, y1 = 42 + (o.hem || 0);
    const toe = clamp(r / 60); let s = "";
    /* legs: they get longer, in the end he stands on his toes */
    s += [-27, 27].map((x, i) => { const j = jit * (i ? 1 : -1), y0 = hip - 10, yb = 118 - toe * 20; return rect(x - 20 + 3 * toe + j, y0, 40 - 6 * toe, yb - y0, L.haris.pants, 18) + (toe > 0.25 ? g(at(x + j, 124), path(`M-13 ${f(-4 - 20 * toe)} Q0 ${f(-12 - 22 * toe)} 13 ${f(-4 - 20 * toe)} L16 2 Q0 11 -16 2Z`, L.haris.boot) + line("M-13 0 Q0 7 13 0", "rgba(0,0,0,.16)", 3)) : FO.shoeF(x * 1.1 + j, 120, L.haris.boot)); }).join("");
    s += FO.cape(yN, y1, { t, w: 124 - 26 * toe, pinch: toe * 0.5, fly: o.fly || 0 });
    /* neck with the throat's foam, the Adam's apple */
    const nw = 24 - 3 * clamp(r / 200), ap = o.ap ?? 0; s += path(`M${f(-nw)} ${f(hy + 30)} V${f(yN - 6)} Q0 ${f(yN + 10)} ${f(nw)} ${f(yN - 6)} V${f(hy + 30)}Z`, mix(L.haris.skin, "#E9EBD9", 0.3 * (o.head.pale || 0))) + path(`M${f(nw * 0.35)} ${f(hy + 30)} V${f(yN + 2)} L${f(nw)} ${f(yN - 6)} V${f(hy + 30)}Z`, "rgba(110,45,10,.12)");
    { const a0 = hy + 66, a1 = yN - 14, ya = lerp(a1, a0, ap); s += ell(0, ya + 4, 8, 7, "rgba(130,52,18,.3)") + ell(0, ya, 8, 7.5, mix(L.haris.skin, "#FFEBD2", 0.7)); }
    if (o.tf) for (let i = 0; i < 9; i++) { const a = rnd(i + 3), b = rnd(i + 31); s += circ(-nw + 3 + a * nw * 1.9 * o.tf, hy + 58 + b * (nl - 12), 8 + 4 * rnd(i + 60), i % 3 ? "#FDFCF8" : "#EFECE2"); }
    s += g(at(hx, hy + 50, o.hr || 0), g("translate(0 -50)", FA.head(L.haris, o.head)));
    return { s, hy, hx, yN };
  }
  /* his hands on the ends of the chair's arms; they come out from under the cape */
  const harHands = (o, t) => [-1, 1].map((q) => { const j = (o.jit || 0) * 0.6 * sin(t * 69 + q), x = q * 118 + j; return line(`M${f(x - q * 20)} -50 L${f(x)} -82`, L.haris.skin, 23) + line(`M${f(q * 62)} ${-58 - (o.armUp || 0)} Q${f(q * 84)} -62 ${f(x - q * 15)} -48`, FO.CAPE, 50) + line(`M${f(q * 66)} -38 Q${f(q * 86)} -44 ${f(x - q * 17)} -28`, "rgba(6,30,60,.16)", 5) + hand("grip", x, -88, q * 4, 1, L.haris.skin, { cont: 1, m: q < 0 }); }).join("");
  /* Kenan. o: head, hr, hx, hy, rz = [x, y, turn] the razor in world px, rh = handle angle, rfoam, other = the other hand in world px (or null), call = the phone under his ear */
  function ken(o, t) {
    const X = KX + (o.x || 0), Y = KY + (o.y || 0), rz = o.rz, U = (p) => [(p[0] - X) / KS, (p[1] - Y) / KS], ro = (o.lean || 0) * PI / 180;
    const tel = o.call === 0 ? "" : cell(64, 14, -7, 1.02), hx = o.hx ?? 8;
    const b = FO.fig(L.kenan, { legs: "stand", legO: { fl: [-30, 126], fr: [32, 126] }, lean: o.lean || 0, head: o.head, hr: o.hr ?? 11, hx, hy: o.hyy || 0, nl: o.nl ?? 20, rl: o.rl || 0, rr: o.call === 0 ? 0 : 22, aR: o.aR === null ? null : o.aR || { h: [60, 20], hand: "rest", el: [1, 0.1], abs: 178 }, hadd: tel + (o.hadd || "") });
    const sh = [-44, -92 - (o.rl || 0)], S0 = [X + KS * (sh[0] * cos(ro) - sh[1] * sin(ro)), Y + KS * (sh[0] * sin(ro) + sh[1] * cos(ro))];
    const A = rz ? (() => { const d = Math.hypot(rz[0] - S0[0], rz[1] - S0[1]) / KS, n = Math.max(1, d / 112), R = arm(S0, [rz[0] + 6, rz[1] + 2], { s: KS, a: 58 * n, b: 62 * n, sk: L.kenan.skin, sl: L.kenan.shirt, short: 1, el: o.el || [0.25, 1] }); return R.s + razor(rz[0], rz[1], rz[2] || 0, o.rs || 1.5, { foam: o.rfoam || 0, h: o.rh ?? 64, len: o.len || 150, hl: 112 }) + hand("fist", R.H[0] + 12, R.H[1] + 2, 90 + (rz[2] || 0), KS, L.kenan.skin, { cont: 1 }); })() : "";
    const hv = [hx, -194 - (o.nl ?? 20) + 20]; return { body: g(at(X, Y, 0, KS), b), arm: A, head: [X + KS * (hv[0] * cos(ro) - hv[1] * sin(ro)), Y + KS * (hv[0] * sin(ro) + hv[1] * cos(ro))] };
  }
  const duo = (C, h, k, t, ex = {}) => { const H = har(h, t), K = ken(k, t); HD.haris = toS(C, HX + H.hx * HS, HY + (H.hy - 62) * HS); HD.kenan = toS(C, K.head[0], K.head[1] - 74 * KS); HD.selma = toS(C, K.head[0] + 68 * KS, K.head[1] - 34 * KS);
    return g(tr(C), ell(HX, HY + 200 * HS, 230, 22, "rgba(60,30,10,.2)") + ell(KX, KY + 132 * KS, 130, 16, "rgba(60,30,10,.2)") + g(at(HX, HY, 0, HS), FO.chairBack()) + K.body + g(at(HX, HY, 0, HS), H.s + FO.chairArms() + harHands(h, t)) + (ex.mid || "") + K.arm + (ex.top || "")); };
  const throat = (h) => { const r = h.rise || 0, yN = -r * 0.5 - 112 - r * 0.22, nl = (h.nl ?? 34) + r * 0.3; return HY + HS * (yN - nl * 0.42); };

  /* ================= SHOT 1: razor, foam, throat ================= */
  const C0a = [618, 896, 1.8], C1 = [590, 946, 1.5], C1b = [566, 976, 1.32];
  function s1(t) {
    const C = mixC(mixC(C0a, C1, io(0.25, 1.55, t)), C1b, io(1.3, c.far, t)), stroke = (t % 0.85) / 0.85, go = t < c.stop ? 1 : 0;
    const head = seq(t, { foam: 1, open: 0, m: "smile", by: 4, up: 0.35, t, mw: 0.9 }, [[c.stop, 0.08, { m: "flat", by: 1 }], [c.open, 0.1, { open: 1.75, ps: 0.55, by: 12, ba: 14, m: "wob", up: 0.1, ly: 0.5, lx: 0.5 }, eb], [LS("l3") - 0.08, 0.1, { m: "grit", lx: 1, ly: -0.1, ba: 6 }], [LE("l3"), 0.12, { mo: 0.3 }], [c.near1, 0.12, { open: 1.95, ps: 0.45, m: "wob", ba: 24, by: 16, ly: 0.9, lx: 0.3, pale: 0.5, sweat: 0.25 }, eb]]);
    if (inL(t, "l3")) head.mo = 0.3 + 0.7 * clamp(yap(t, "l3"));
    const n1 = sm(c.near1, c.near1 + 0.14, t), h = { head, nl: 50, tf: 1, rise: 7 * sm(c.stop, c.stop + 0.1, t) + 22 * n1, ap: 0.5 * pulse(t, c.stop + 0.3, 0.5), jit: t > c.open ? 0.8 : 0, hr: -2 + 2 * sm(c.stop, c.stop + 0.1, t) };
    const ty = throat(h), lift = go ? 46 * (0.5 - 0.5 * cos(stroke * 2 * PI)) : 20;
    const kh = seq(t, { t, turn: -0.35, lx: -0.55, ly: 0.75, lid: 0.3, by: 3, m: "smile", open: wink(t, 0.2) }, [[LE("l1") - 0.05, 0.2, { m: "small", lx: 0.5, ly: 0.1, lid: 0.15 }], [c.stop + 0.1, 0.16, { turn: 0, open: 1.15, lid: 0, by: 5, ba: 10, m: "flat", lx: 0.55, ly: 0.05 }], [c.near1, 0.14, { open: 1.45, ps: 0.75, by: 8, ba: 20, m: "oh", mo: 0.4, well: 0.25 }, eb]]);
    talk(kh, t, "l1", "open", 0.1, 0.5);
    return { C, s: duo(C, h, { head: kh, hr: 12 + 1.2 * sin(t * 2), rz: [590 - 8 * n1, ty + 34 - lift - 8 * n1, 3 - 5 * n1], rfoam: 0.75 + 0.2 * (go ? stroke : 1), rh: 66 }, t) };
  }
  /* ================= SHOT 2: "PAUZA?!" he grows out of the chair ================= */
  function s2(t) {
    const q = eb(clamp((t - c.rise) / (c.top - c.rise))), push = clamp((t - c.rise) / 0.75), C = shake([590, 978 - 24 * push, 1.14], t, inL(t, "l5") ? 2.4 : 0);
    const rise = 29 + 142 * q + 4 * sin(t * 33) * push, head = { foam: 1, t, open: 1.75 + 0.35 * q, ps: 0.42, m: "wob", mw: 0.8, by: 16, ba: 26, ly: 1, lx: 0.1, pale: 0.6, sweat: clamp(0.3 + (t - c.far) * 0.5), up: 0.3 * q };
    const h = { head, tf: 1, rise, ap: 0.5 + 0.5 * sin(t * 9), jit: 2 * push, nl: 46, hr: 3 * sin(t * 26) * push, armUp: 20 * q };
    const kh = { t, turn: 0.1, open: 1.5, ps: 0.7, by: 7, ba: 18, m: "howl", mo: 0.3, lx: 0.55, ly: -0.2, well: 0.5, flush: 0.35 }; if (inL(t, "l5")) kh.mo = 0.35 + 0.65 * clamp(yap(t, "l5")); else if (t > LE("l5")) { kh.m = "open"; kh.mo = 0.35; }
    return { C, s: duo(C, h, { x: 74 * q, head: kh, hr: 10 + 3 * nod(t, "l5"), nl: 24, rl: 16 * q, rz: [592, throat(h) + 22, -3], rfoam: 0.9, rh: 74, el: [-1, 0.5] }, t) };
  }
  /* ================= SHOT 3: his eyes above, the bench below ================= */
  const BX = [-742, -540, -336, -134, 84], BY = 1262, BS = 1.34, BPL = () => rect(-860, BY - 6, 1060, 30, "#A87448", 10) + rect(-860, BY + 14, 1060, 12, "#7C5233", 5) + [-800, -330, 140].map((x) => rect(x - 11, BY + 20, 22, 176, "#6E4A2C", 5)).join("") + rect(-860, BY + 190, 1060, 20, "rgba(60,30,10,.16)", 10);
  const burek = (x, y, r, k = 1) => g(at(x, y, r, k), path("M-33 6 Q-34 -24 0 -25 Q34 -24 33 6 Q32 20 0 21 Q-32 20 -33 6Z", "#D99A3E") + line("M-22 6 Q-22 -14 0 -15 Q21 -14 20 3 Q18 12 2 11 Q-9 10 -9 2 Q-8 -5 2 -4", "#A96A22", 4.4) + line("M-25 -9 Q-16 -20 2 -20", "#F3C877", 4.5) + path("M-38 10 Q0 32 38 10 L34 30 Q0 44 -34 30Z", "#F4F1E8"));
  const paper = (x, y, r, w, h, o = {}) => g(at(x, y, r), rect(-w / 2, -h / 2, w, h, "#EFEBDD", 3) + (o.fold === 0 ? "" : rect(-1.5, -h / 2, 3, h, "rgba(0,0,0,.12)")) + rect(-w / 2 + 8, -h / 2 + 8, w / 2 - 18, 13, "#3A3A3E", 2) + [0, 1, 2, 3, 4, 5].map((i) => (30 + i * 11 < h - 12 ? rect(-w / 2 + 8, -h / 2 + 30 + i * 11, w / 2 - 18, 4.5, "#B9B4A4", 2) + rect(8, -h / 2 + 30 + i * 11, w / 2 - 18, 4.5, "#B9B4A4", 2) : "")).join("") + rect(8, -h / 2 + 8, w / 2 - 18, 17, "#8FA3AE", 2));
  function bench(t, t0) {
    const u = t - t0, tr8 = (a, w, p = 0) => a * sin(t * w + p), P = []; const pose = { aL: null, aR: null };
    /* Adnan: both hands on his cheeks */
    P.push(FO.fig(L.adnan, { legs: "sit", lean: tr8(1, 3), hr: tr8(2, 23), head: { t, open: 1.75, ps: 0.5, by: 10, ba: 20, m: "oh", mo: 0.9 + 0.1 * sin(t * 15), lx: 0.9, pale: 0.3 }, aL: { h: [-50, -152], hand: "flat", abs: -8, el: [-1, 0.6], cont: 1, top: 1, hs: 0.9 }, aR: { h: [50, -152], hand: "flat", abs: 8, el: [1, 0.6], m: 1, cont: 1, top: 1, hs: 0.9 } }));
    /* Edin: the burek on its way to the open mouth, stopped in mid-air */
    P.push(FO.fig(L.edin, { legs: "sit", hr: tr8(0.8, 2), head: { t, open: 1.5, ps: 0.6, by: 7, ba: 6, m: "howl", mo: 0.42, mw: 1.05, lx: 0.9, ly: 0 }, aL: { h: [-30, -24], hand: "rest", abs: 100 }, aR: { h: [45, -86], hand: "fist", el: [1, 0.5], abs: 0, prop: (q) => burek(q[0] - 8, q[1] - 26 + tr8(1, 19), -10, 0.86) } }));
    /* Mirza: he bites into his newspaper */
    { const bt = sm(t0 + 0.18, t0 + 0.34, t), y = -104 - 42 * bt; P.push(FO.fig(L.mirza, { legs: "sit", hr: tr8(1.6, 29) * bt, head: { t, open: 1.55 + 0.2 * bt, ps: 0.55, by: 8, ba: 22, m: "grit", mo: 0.9, mw: 1.15, lx: 0.9, ly: 0.1 }, aL: { h: [-37, y + 34], hand: "fist", el: [-1, 0.5], abs: 0, m: 1, top: 1 }, aR: { h: [37, y + 34], hand: "fist", el: [1, 0.5], abs: 0, top: 1 }, mid: "", hadd: "" , top: "" }).replace("<!--p-->", "")); P[2] = P[2].replace(/$/, ""); P.py = y; P.bt = bt; }
    /* Dino leans over to Haris and whispers behind his hand */
    { const w = { t, open: 1.05, by: 5, byR: 10, ba: 10, m: "small", lx: 1, ly: -0.1, turn: 0.55 }; talk(w, t, "l6", "open", 0.1, 0.55); P.push(FO.fig(L.dino, { legs: "sit", lean: 5 + 2 * sm(t0, t0 + 0.3, t) + nod(t, "l6"), hr: 4, head: w, aL: { h: [-28, -22], hand: "rest", abs: 96 }, aR: { h: [72, -158], hand: "flat", el: [0.6, 1], abs: -14, m: 1, hs: 1.05 } })); }
    /* Tarik: his hands over his eyes; he looks through his fingers */
    { const op = sm(t0 + 0.7, t0 + 0.85, t); P.push(FO.fig(L.tarik, { legs: "sit", hr: tr8(1.2, 21), head: { t, open: 1.6, ps: 0.55, by: 9, ba: 20, m: "wob", lx: -0.9 }, aL: { h: [-27 - 5 * op, -166], hand: "flat", abs: 16 - 4 * op, el: [-0.15, 1], cont: 1, top: 1, hs: 1.05 }, aR: { h: [27 + 15 * op, -164 + 8 * op], hand: "flat", abs: -16 + 22 * op, el: [0.15, 1], m: 1, cont: 1, top: 1, hs: 1.05 } })); }
    const y = P.py, np = g(at(0, y + 8), paper(0, 0, 0, 92, 74) + path("M-46 -37 q6 9 12 0 q6 9 12 0 q5 8 11 0 q6 9 12 0 q6 9 12 0 q5 8 11 0 q6 9 12 0 q5 8 10 0", "#F6D3B2", 'opacity="0"'));
    P[2] = P[2] + np + g(at(0, 0), hand("fist", -42, y + 20, 0, 1, L.mirza.skin, { m: 1, cont: 1 }) + hand("fist", 42, y + 20, 0, 1, L.mirza.skin, { cont: 1 })) + (P.bt > 0.5 ? g(at(0, y - 27), rect(-13, 0, 26, 11, "#FFFDF6", 3) + [-1, 0, 1].map((i) => rect(i * 6.5 - 0.7, 0, 1.4, 11, "#C9B9A6")).join("")) : "");
    return [0, 1, 2, 4, 3].map((i) => g(at(BX[i], BY, 0, BS), P[i]));
  }
  /* a pair of eyes that fills a band: y0 … y1 of the screen */
  const band = (id, y0, y1, bg, body) => `<clipPath id="${id}"><rect x="0" y="${f(y0)}" width="1080" height="${f(y1 - y0)}"/></clipPath><g clip-path="url(#${id})">${rect(0, y0, 1080, y1 - y0, bg)}${body}</g>`;
  const EYC = [-330, 868, 1.02];
  function s3(t) {
    const u = t - c.bench, B = bench(t, c.bench), y1 = 600, hx = 540, look = seq(t, { foam: 1, t, open: 2, ps: 0.42, by: 15, ba: 24, m: "wob", lx: 0.2, ly: 1, pale: 0.5, sweat: 0.5 + 0.35 * clamp(u / 2) }, [[LS("l6") + 0.25, 0.12, { lx: -1, ly: 0.5 }], [LE("l6") - 0.35, 0.1, { lx: 0, ly: 0.2, open: 2.15, ps: 0.36 }, eb]]);
    HD.dino = toS(EYC, BX[3] + 24 * BS, BY - 262 * BS);
    return { C: EYC, s: g(tr(EYC), BPL() + B.join("")) + band("b3", 0, y1, "#C99A6B", g(at(hx + 2 * sin(t * 44), 352, 1.2 * sin(t * 2), 6.7), FA.head(L.haris, look))) + rect(0, y1 - 7, 1080, 14, "#FBF8F0") };
  }
  const sMv = (t) => ({ C: null, s: window.MOVE(t) });
  /* ================= SHOT 4: he fights for their love ================= */
  const C4 = [612, 866, 1.58];
  function s4(t) {
    const C = shake(mixC(C4, [616, 862, 1.68], sm(c.two, c.boom, t)), t, inL(t, "l8") || inL(t, "l9") ? 2.2 : 0);
    const head = seq(t, { foam: 1, t, open: 1.45, ps: 0.6, by: 5, ba: -14, m: "grit", turn: 0.45, lx: 0.9, ly: -0.25, pale: 0.2, sweat: 0.4 }, [[LS("l8"), 0.1, { open: 1.95, ps: 0.45, ba: 22, by: 15, m: "wob", ly: 0.6 }, eb], [LS("l9") - 0.05, 0.08, { open: 1.6, ba: -8, by: 6, ly: -0.25, flush: 0.5, pale: 0 }, eb], [LE("l9"), 0.15, { m: "grit", mo: 0.3, flush: 0.1 }], [c.not + 0.1, 0.2, { lx: 1, ly: -0.5, ba: 20, by: 12, open: 1.7, m: "wob" }]]); talk(head, t, "l7", "open", 0.2, 0.9); if (inL(t, "l9")) { head.m = "howl"; head.mo = 0.35 + 0.6 * clamp(yap(t, "l9")); }
    const kh = seq(t, { t, turn: -0.1, open: 1.25, ps: 0.85, by: 6, ba: 22, m: "wob", lx: 0.5, ly: 0, well: 0.6, tear: 0 }, [[LS("l7") + 0.5, 0.18, { turn: -0.5, lx: -0.8, ly: 0.3 }], [LS("l8") - 0.04, 0.1, { ba: 6, by: 8, open: 1.5, flush: 0.5 }, eb], [LE("l8"), 0.1, { m: "open", mo: 0.3 }], [LS("l9") + 0.1, 0.15, { open: 1.6, m: "small" }], [c.not, 0.18, { turn: 0.05, lx: 0.85, ly: 0.05, ba: 24, flush: 0.1, m: "wob", well: 0.9 }], [LE("l10") - 0.3, 0.5, { tear: 1 }]]); if (inL(t, "l8")) { kh.m = "howl"; kh.mo = 0.35 + 0.6 * clamp(yap(t, "l8")); }
    const j = pulse(t, LS("l8") - 0.05, 0.5), h = { head, tf: 1, nl: 56, rise: 46 + 22 * j + 3 * nod(t, "l7"), hx: 10, hr: 5 + 2 * nod(t, "l7") + 3 * nod(t, "l9"), jit: 1, ap: 0.5 + 0.5 * sin(t * 8) };
    return { C, s: duo(C, h, { x: 10, head: kh, hr: 9 - 4 * j, rz: [596, throat(h) + 20 - 10 * j + 1.5 * sin(t * 50), -3 - 4 * j], rfoam: 0.9, rh: 66 }, t) };
  }
  /* ================= SHOT 5: "IMA NEKO DRUGI?!" ================= */
  function s5(t) {
    const q = eb(clamp((t - c.boom) / 0.28)), C = shake(mixC([616, 900, 1.72], [606, 850, 1.6], q), t, 4.5 * clamp((t - c.boom) / 0.1)), m = inL(t, "l11") ? yap(t, "l11") : 0.6;
    const kh = { t, turn: -0.08, open: 1.75, ps: 0.55, by: 8, ba: 20, m: "howl", mo: 0.5 + 0.5 * clamp(m), flush: 0.95, well: 1, tear: 0.5 + 0.4 * sin(t * 6), lx: 0.5, ly: -0.1, vein: 1 };
    const sw = sm(c.boom, c.boom + 0.3, t), sb = sm(c.boom, c.boom + 0.2, t), h = { head: { foam: 1, t, open: 2.15, ps: 0.34, by: 18, ba: 26, m: "howl", mo: 0.7, lx: 0.9, ly: -0.5, pale: 0.9, sweat: 0.9 }, tf: 1, nl: 56, rise: 40 - 20 * sw, hx: -26 * sw, hr: -14 * sw, jit: 3 };
    return { C, s: duo(C, h, { x: 16, head: kh, nl: 30, hr: 9 + 4 * sin(t * 30), rl: 14 * sw, rz: [lerp(596, 585, sb) + 130 * sin(sb * PI), lerp(throat(h) + 20, 742, sb), lerp(-3, 38, sb) - 70 * sin(sb * PI)], rfoam: 0.9, rh: lerp(66, 120, sw), el: [-1, 0.3] }, t) };
  }
  /* ================= SHOT 6: slow motion, the blade goes round his face ================= */
  const HED = 64, SH = 2.55, slowH = [735, 1010];
  const loc = (x, y, r = HED) => { const a = r * PI / 180; return [slowH[0] + SH * (x * cos(a) - y * sin(a)), slowH[1] + SH * (x * sin(a) + y * cos(a))]; };
  /* a shaved strip of foam: a flat band that rolls itself up while it sails away */
  function ribbon(t, i) {
    const u = (t - c.st[i] - 0.1) / 2.1; if (u <= 0 || u > 1.6) return ""; const g0 = clamp((t - c.st[i] - 0.1) / 0.34), dir = [[-0.95, -0.5], [-0.5, -1], [-0.55, 0.7], [-1, 0.06]][i], x0 = [-50, -15, 15, 48][i], P = loc(x0, 92), D0 = 300 * (1 - Math.exp(-2.2 * u)) + 60 * u, X = P[0] + dir[0] * D0, Y = P[1] + dir[1] * D0 + 60 * u * u, r = HED + 90 + [40, 20, -30, 60][i] * u + 8 * sin(t * 3 + i), w = 66, n = 22, len = 190 * g0, cu = 0.35 + 2.6 * clamp(u * 1.3); const A = [], B = []; let x = 0, y = 0, a = 0; for (let k = 0; k <= n; k++) { const q = k / n; A.push([x - sin(a) * w / 2, y + cos(a) * w / 2]); B.push([x + sin(a) * w / 2, y - cos(a) * w / 2]); a = cu * q * q * 2.2; x += cos(a) * len / n; y += sin(a) * len / n; }
    /* seen flat: the band in perspective (its width stays, its length curls) */
    const e = (p) => `${f(p[0])} ${f(p[1] * 0.62)}`; let top = `M${e(A[0])} `; for (const p of A) top += `L${e(p)} `; for (const p of B.slice().reverse()) top += `L${e(p)} `; return g(at(X, Y, r), path(top + "Z", "#D9D5C6", 'transform="translate(5 9)" stroke="#D9D5C6" stroke-width="14" stroke-linejoin="round"') + path(top + "Z", "#FDFCF8", 'stroke="#FDFCF8" stroke-width="14" stroke-linejoin="round"') + line(`M${e([B[3][0] * 0.5 + A[3][0] * 0.5, B[3][1] * 0.5 + A[3][1] * 0.5])} L${e([B[9][0] * 0.5 + A[9][0] * 0.5, B[9][1] * 0.5 + A[9][1] * 0.5])}`, "#E6E3D7", 5));
  }
  const STX = [-50, -15, 15, 50];
  /* the razor: along strip i, then a loop with a full turn to the next one */
  function blPos(t) {
    const st = c.st, D1 = 0.34, on = (i, q, off) => { const P = loc(STX[i] - 112 - off, lerp(28, 110, q)); return [P[0], P[1], HED + 180]; };
    if (t < st[0]) { const q = io(c.slow, st[0], t), B = on(0, 0, 120); return [lerp(470, B[0], q), lerp(620, B[1], q), B[2] + 130 * (1 - q)]; }
    for (let i = 3; i >= 0; i--) if (t >= st[i]) { const u = (t - st[i]) / D1, k = clamp((u - 0.16) / 0.84); if (u <= 1) return on(i, k * k * (3 - 2 * k), 120 * (1 - clamp(u / 0.16))); const A = on(i, 1, 0), B = i < 3 ? on(i + 1, 0, 120) : [40, 600, HED + 120], v = (t - st[i] - D1) / ((i < 3 ? st[i + 1] : c.paper + 0.1) - st[i] - D1), q = io(0, 1, clamp(v)); return [lerp(A[0], B[0], q) - 60 * sin(q * PI), lerp(A[1], B[1], q) - 40 * sin(q * PI), A[2] + (i < 3 ? 360 * q : -60 * q)]; }
  }
  /* the blade is in front of his face only while it shaves; on the way round it goes BEHIND his head */
  const cutting = (t) => c.st.some((a) => t >= a && t <= a + 0.36);
  function s6(t) { const z = lerp(1.06, 1.2, io(c.slow, c.paper, t)), o = s6in(t); return { C: o.C, s: rect(-20, -20, 1120, 1960, "#1B1E3A", 0, 'opacity=".42"') + g(`translate(640 1040) scale(${f(z)}) translate(-640 -1020)`, o.s) }; }
  function s6in(t) {
    const u = (t - c.slow) / (c.paper - c.slow), C = [lerp(-420, 760, u), 900, 1.12, lerp(-3, 3, u)], q = eo(clamp((t - c.slow) / 0.5)), bl = blPos(t), strips = c.st.map((s) => clamp((t - s) / 0.34)), any = c.st.some((s) => t > s && t < s + 0.3);
    const turn = lerp(-0.62, -0.12, u), sway = 10 * sin(t * 1.7), KXs = lerp(850, 760, u), KYs = 560;
    let s = "";
    /* Kenan behind him: a howl that does not end, tears that hang in the air */
    const kh = { t, turn: -0.3, open: 1.3, ps: 0.7, ba: 24, by: 6, m: "howl", mo: 0.8 + 0.12 * sin(t * 3), well: 1, flush: 0.6, lx: 0.4 + 0.3 * sin(t), ly: -0.2 }, k6 = 2.05, hip = [KXs, KYs + 200 * k6], S0 = [hip[0] - 44 * k6, hip[1] - 100 * k6], R = (() => { const d = Math.hypot(bl[0] - S0[0], bl[1] - S0[1]) / k6, n = Math.max(1, d / 112); return arm(S0, [bl[0], bl[1]], { s: k6, a: 58 * n, b: 62 * n, sk: L.kenan.skin, sl: L.kenan.shirt, short: 1, el: [-1, -0.2] }); })();
    s += g(at(hip[0], hip[1], 0, k6), FO.fig(L.kenan, { legs: "stand", nl: 26, rr: 22, hr: 9 + 3 * sin(t * 1.9), hx: 6, head: kh, aR: { h: [60, 20], hand: "rest", el: [1, 0.1], abs: 178 }, hadd: cell(64, 14, -7, 1.02) }));
    [[-150, -20, 0.2], [-196, 46, 0.7], [150, 64, 1.1], [-120, 104, 1.9]].forEach(([x, y, p], i) => { const v = u + p * 0.1; s += g(at(KXs + x * (1 + 0.5 * v), KYs + y - 60 * v, -50 + i * 30, 1.5), FA.drop(0, 0, 1)); });
    /* Haris: feet on the ground, knees forward, the back bent like a bridge, the head hangs in the air */
    const hp2 = [400, 1330 + sway * 0.4], sh = [600, 1120 + sway * 0.5], kn = [330, 1480];
    s += ell(470, 1720, 260, 24, "rgba(10,8,20,.34)");
    s += line(`M${f(hp2[0] + 34)} ${f(hp2[1])} L${kn[0] + 66} ${kn[1] - 6} L452 1700`, mix(L.haris.pants, "#000000", 0.18), 82) + line(`M${f(hp2[0] - 16)} ${f(hp2[1])} L${kn[0]} ${kn[1]} L330 1700`, L.haris.pants, 84) + [[452, 1712], [330, 1712]].map(([x, y]) => path(`M${x + 34} ${y - 26} Q${x + 30} ${y - 40} ${x} ${y - 40} Q${x - 30} ${y - 36} ${x - 62} ${y - 12} Q${x - 76} ${y + 4} ${x - 66} ${y + 14} H${x + 32} Q${x + 42} ${y} ${x + 34} ${y - 26}Z`, L.haris.boot)).join("");
    /* the arm behind: it rows in the air */
    const wa = t * 1.5, a1 = arm([sh[0] + 10, sh[1] + 6], [sh[0] + 130 + 36 * cos(wa), sh[1] + 290 + 26 * sin(wa)], { s: 2.3, a: 66, b: 70, sk: L.haris.skin, sl: L.haris.shirt, cf: L.haris.acc2, hand: "open", el: [1, 0.2] }); s += a1.s;
    /* the cape over the bridge; its hem sails */
    const w1 = 26 * sin(t * 2.3), w2 = 22 * sin(t * 2.3 + 1.4); s += path(`M${f(sh[0] + 52)} ${f(sh[1] - 76)} Q${f(sh[0] - 90)} ${f(sh[1] - 78)} ${f(hp2[0] - 70)} ${f(hp2[1] - 120)} Q${f(hp2[0] - 130)} ${f(hp2[1] - 40)} ${f(hp2[0] - 92)} ${f(hp2[1] + 72)} Q${f(hp2[0] - 20)} ${f(hp2[1] + 120)} ${f(hp2[0] + 72)} ${f(hp2[1] + 84)} Q${f(hp2[0] + 128)} ${f(hp2[1] + 190 + w1)} ${f(hp2[0] + 206)} ${f(hp2[1] + 176 + w1)} Q${f(hp2[0] + 222)} ${f(hp2[1] + 236 + w2)} ${f(hp2[0] + 300)} ${f(hp2[1] + 190 + w2)} Q${f(sh[0] + 86)} ${f(sh[1] + 150)} ${f(sh[0] + 92)} ${f(sh[1] - 6)}Z`, FO.CAPE) + path(`M${f(hp2[0] + 72)} ${f(hp2[1] + 84)} Q${f(hp2[0] + 128)} ${f(hp2[1] + 190 + w1)} ${f(hp2[0] + 206)} ${f(hp2[1] + 176 + w1)} Q${f(hp2[0] + 222)} ${f(hp2[1] + 236 + w2)} ${f(hp2[0] + 300)} ${f(hp2[1] + 190 + w2)} Q${f(sh[0] + 86)} ${f(sh[1] + 150)} ${f(sh[0] + 92)} ${f(sh[1] - 6)} Q${f(sh[0] - 10)} ${f(sh[1] + 110)} ${f(hp2[0] + 72)} ${f(hp2[1] + 84)}Z`, "rgba(6,30,60,.2)") + line(`M${f(hp2[0] - 50)} ${f(hp2[1] - 60)} Q${f(hp2[0] + 20)} ${f(hp2[1] - 130)} ${f(sh[0] - 50)} ${f(sh[1] - 20)}`, "rgba(6,30,60,.2)", 9);
    const front = cutting(t);
    /* the blade: a trail of light behind it while it cuts */
    let tl = ""; for (let i = 1; i <= 7; i++) { const b = blPos(t - i * 0.022), v = (t > c.st[0] - 0.1 ? 0.11 : 0.05) * (1 - i / 8); tl += g(at(b[0], b[1], b[2], 1.75), D.blade(150, 36), `opacity="${v.toFixed(3)}"`); }
    const blade = tl + R.s + razor(bl[0], bl[1], bl[2], 1.75, { hh: 36, h: 150, hl: 120, foam: any ? 0.7 : 0.1 }) + hand("fist", bl[0], bl[1], bl[2] + 90, k6, L.kenan.skin, { cont: 1 });
    if (!front) s += blade;
    /* neck + white band + head */
    const nb = loc(0, 66); s += line(`M${f(sh[0] + 40)} ${f(sh[1] - 30)} L${f(nb[0] + 34)} ${f(nb[1] + 2)}`, L.haris.skin, 104) + line(`M${f(sh[0] + 16)} ${f(sh[1] - 78)} Q${f(sh[0] + 78)} ${f(sh[1] - 30)} ${f(sh[0] + 78)} ${f(sh[1] + 14)}`, "#F4F1E8", 34);
    const a2 = arm([sh[0] - 30, sh[1] - 30], [sh[0] - 250 + 40 * cos(wa + 2), sh[1] - 210 + 40 * sin(wa + 2)], { s: 2.3, a: 66, b: 70, sk: L.haris.skin, sl: L.haris.shirt, cf: L.haris.acc2, hand: "open", el: [-0.3, 1] });
    const hh = { foam: 1, strips, t, turn, up: 0.1, open: 2.05 + 0.1 * sin(t * 4), ps: 0.4, by: 15, ba: 22, m: any ? "grit" : "howl", mo: any ? 1 : 0.35, pale: 0.4, lx: 0, ly: 0.2 }; { const a = Math.atan2(bl[1] - slowH[1], bl[0] - slowH[0]) - HED * PI / 180; hh.lx = 0.95 * cos(a); hh.ly = 0.8 * sin(a); }
    s += g(at(slowH[0], slowH[1], HED, SH), FA.head(L.haris, hh));
    /* what hangs in the air */
    for (let i = 0; i < 13; i++) { const a = rnd(i) * 2 * PI, r = 210 + 300 * rnd(i + 20) + 120 * u, x = slowH[0] + r * cos(a), y = slowH[1] - 60 + r * 0.8 * sin(a) + 70 * u * u; s += i % 3 ? ell(x, y, 7 + 9 * rnd(i + 5), 6 + 7 * rnd(i + 8), "#FDFCF8", `transform="rotate(${f(40 * rnd(i) + t * 30)} ${f(x)} ${f(y)})"`) : g(at(x, y, 360 * rnd(i) + t * 20, 1.4), FA.drop(0, 0, 1)); }
    for (let i = 0; i < 4; i++) s += ribbon(t, i);
    s += a2.s;
    if (front) s += blade;
    HD.haris = slowH; return { C, s };
  }
  /* ================= SHOT 6b: the newspaper falls in two halves, behind it: Dino ================= */
  function s6b(t) {
    const u = t - c.paper, C = [-126, 1000, 2.05], k = clamp((u - 0.1) / 0.72), fall = k * k, hx = 540, y0 = 1120, W2 = 620, H2 = 560; const o = { t, open: lerp(1, 1.9, eo(clamp((u - 0.22) / 0.16))), ps: lerp(1, 0.5, clamp((u - 0.22) / 0.16)), by: 12 * clamp((u - 0.2) / 0.16), ba: 10, m: u > 0.3 ? "small" : "flat", lx: 0, ly: u > 0.3 ? 0.8 : 0.5 };
    let s = g(tr(C), BPL() + g(at(-126, BY, 0, 1.5), FO.fig(L.dino, { legs: "sit", head: o, aL: { h: [-98, -92], hand: "fist", el: [-1, 1], abs: -20, a: 60, b: 60, m: 1 }, aR: { h: [98, -92], hand: "fist", el: [1, 1], abs: 20, a: 60, b: 60 } })));
    /* one sheet, cut along a straight slanted line: the left half stays in the left hand, and so on; the cut is so clean that it takes a moment */
    const P = (x, y) => `${f(hx + x)} ${f(y0 + y)}`, cutA = [-W2 / 2, 40], cutB = [W2 / 2, -120], half = (up, dy, dx, r) => { const id = "np" + (up ? 1 : 2), d = up ? `M${P(-W2 / 2, -H2 / 2)} L${P(W2 / 2, -H2 / 2)} L${P(...cutB)} L${P(...cutA)}Z` : `M${P(...cutA)} L${P(...cutB)} L${P(W2 / 2, H2 / 2)} L${P(-W2 / 2, H2 / 2)}Z`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g transform="translate(${f(dx)} ${f(dy)}) rotate(${f(r)} ${hx} ${y0})"><g clip-path="url(#${id})">${g(at(hx, y0, 0, 5.2), paper(0, 0, 0, W2 / 5.2, H2 / 5.2))}</g></g>`; };
    const slip = 26 * sm(0.02, 0.12, u); s += half(false, slip * 0.7 + 1500 * fall, -slip - 120 * k, -16 * k) + half(true, 0 + 1250 * Math.max(0, k - 0.16) ** 2 * 1.4, slip * 0.4 + 170 * k, 22 * k);
    const gl = clamp(u / 0.13); if (gl < 1) s += line(`M${P(lerp(cutA[0] - 200, cutB[0] + 60, Math.max(0, gl - 0.35)), lerp(cutA[1] + 50, cutB[1], Math.max(0, gl - 0.35)))} L${P(lerp(cutA[0] - 100, cutB[0] + 200, gl), lerp(cutA[1] + 30, cutB[1] - 40, gl))}`, "#fff", 12);
    HD.dino = [540, 700]; return { C, s };
  }
  /* ================= SHOT 7: silence; the plea; "Koji Haris?" ================= */
  const star = (x, y, r, a) => path(`M${f(x)} ${f(y - r)} Q${f(x + r * 0.12)} ${f(y - r * 0.12)} ${f(x + r)} ${f(y)} Q${f(x + r * 0.12)} ${f(y + r * 0.12)} ${f(x)} ${f(y + r)} Q${f(x - r * 0.12)} ${f(y + r * 0.12)} ${f(x - r)} ${f(y)} Q${f(x - r * 0.12)} ${f(y - r * 0.12)} ${f(x)} ${f(y - r)}Z`, "#fff", `opacity="${f(a)}"`);
  const C7 = [590, 900, 1.5];
  function s7(t) {
    const C = shake(mixC(C7, [596, 886, 1.62], io(c.real, c.dead, t)), t, inL(t, "l12") ? 2.4 : 0);
    const head = seq(t, { t, open: 1.9, ps: 0.42, by: 14, ba: 22, m: "wob", ly: 0.9, lx: 0.2, pale: 0.4, sweat: 0.2, mw: 0.9 }, [[c.real + 0.35, 0.1, { lx: -0.6, ly: 0.8 }], [c.real + 0.58, 0.1, { lx: 0.9, ly: -0.3 }], [c.plea - 0.05, 0.1, { turn: 0.4, lx: 0.9, ly: -0.3, ba: 20, open: 1.7, flush: 0.4, pale: 0 }, eb], [LE("l12"), 0.15, { m: "open", mo: 0.3, flush: 0.1 }], [LS("l13"), 0.14, { m: "flat", open: 1.5, ps: 0.6, ba: 14, by: 10 }], [LS("l14") - 0.1, 0.16, { turn: 0.15, open: 1.1, ps: 0.9, by: 6, ba: 6, m: "smile", lx: 0.7, ly: -0.1 }], [LE("l14"), 0.1, { m: "smile", mw: 1.25, lid: 0.12 }], [LS("l15") + 0.5, 0.12, { open: 1.4, ps: 0.6, lid: 0, by: 8 }, eb], [LE("l15") - 0.12, 0.12, { open: 1.9, ps: 0.4, lx: 0.9, by: 14 }, eb]]); if (inL(t, "l12")) { head.m = "howl"; head.mo = 0.3 + 0.6 * clamp(yap(t, "l12")); } talk(head, t, "l14", "open", 0.1, 0.5);
    const kh = seq(t, { t, turn: 0, open: 1.2, ps: 0.8, by: 4, ba: 24, m: "wob", well: 0.9, tear: 0.9, lx: 0.5, ly: 0.1, flush: 0.2 }, [[c.plea + 0.2, 0.14, { turn: -0.5, lx: -0.8, ly: 0.3, open: 1.5, by: 8, m: "small", tear: 0 }, eb], [LS("l13") - 0.04, 0.16, { turn: 0.05, lx: 0.8, ly: 0.05, open: 1.2, ba: 18 }], [LS("l14") + 0.1, 0.16, { lx: -0.6, ly: 0.35, m: "small" }], [LE("l14") + 0.15, 0.2, { lx: 0.8, ly: 0.05, ba: 14 }], [LE("l15") - 0.1, 0.16, { ba: 2, by: 4, open: 1.25, well: 0.3, m: "flat", lx: 0.9 }]]);
    const tb = 2.6 * sin(t * 57) * (t < c.plea ? 1 : 0.35), lean = 26 * sm(c.plea - 0.05, c.plea + 0.12, t), h = { head, nl: 50, rise: 30 + lean * 0.5 + 3 * nod(t, "l12"), hx: lean * 0.8, hr: lean * 0.25 + 2.5 * nod(t, "l12"), jit: t < LS("l13") ? 1 : 0.2, ap: t < c.plea ? 0.5 + 0.5 * sin(t * 7) : 0.3 };
    const r = t - c.real, top = r > 0.18 && r < 0.72 ? star(HX - 52, HY - 215 * HS + 14, 44 * sin((r - 0.18) / 0.54 * PI), 1) + star(HX + 60, HY - 205 * HS + 44, 26 * sin(clamp((r - 0.3) / 0.42) * PI), 1) : "";
    return { C, s: duo(C, h, { x: 12, head: kh, hr: 10 - 3 * sm(c.plea, c.plea + 0.2, t), rz: [600, throat(h) + 20 + tb, -2 + tb * 0.5], rfoam: 0, rh: 66 }, t, { top }) };
  }
  /* ================= SHOT 8: the western. Three bands of eyes, one after another ================= */
  function s8(t) {
    const inn = (t0) => eo(clamp((t - t0) / 0.16)), q2 = inn(c.eH), q3 = inn(c.eB), Y1 = lerp(lerp(1920, 953, q2), 634, q3), Y2 = lerp(1934, 1272, q3); let s = rect(0, 0, 1080, 1920, "#0E0D0C");
    /* Kenan: from the phone very slowly down to the man in his chair */
    const kd = io(c.eK, c.eK + 2.1, t), kh = { t, turn: lerp(0.1, -0.15, kd), open: lerp(1.25, 1, kd), lid: 0.34 * kd, low: 0.25 * sm(c.eK2, c.eK2 + 0.3, t), ps: 0.72, by: lerp(4, -4, kd), ba: lerp(6, -15, kd), lx: lerp(0.9, -0.85, kd), ly: lerp(0, 0.75, kd), m: "flat" };
    s += band("w1", 0, Y1, "#C7924F", g(at(540, Y1 / 2 + lerp(70, 78, q2) - 14 * kd, 4, lerp(10.6, 7.6, q2) + 0.5 * kd), FA.head(L.kenan, kh)));
    if (q2 > 0) { const hh = { t, open: 2.05 + 0.06 * sin(t * 13), ps: 0.36, by: 15, ba: 24, m: "wob", pale: 0.5, lx: lerp(0.3, 0.95, sm(c.eH + 0.2, c.eH + 0.34, t)), ly: -0.55 }; if (t > c.eB + 0.25) { hh.lx = lerp(0.95, -0.9, sm(c.eB + 0.25, c.eB + 0.36, t)); hh.ly = 0.3; } if (t > c.eK2 + 0.1) { hh.lx = lerp(-0.9, 0.6, sm(c.eK2 + 0.1, c.eK2 + 0.2, t)); hh.ly = -0.8; }
      s += g(at(0, 0), band("w2", Y1 + 14, Y2, "#B98A5E", g(at(540 + 1.6 * sin(t * 49), (Y1 + 14 + Y2) / 2 + 70, -2, 6.6), FA.head(L.haris, hh)))); }
    if (q3 > 0) { const look = (i) => { const v = Math.floor((t - c.eB) / 0.3 + i * 0.18) % 2 ? 0.95 : -0.95; return t > c.eK2 + 0.3 ? 0.9 : v; };
      const ord = ["adnan", "edin", "mirza", "dino", "tarik"]; let b = ""; ord.forEach((n, i) => { b += g(at(122 + i * 209, 1560 + [14, -8, 10, -12, 6][i] + 194 * 1.55, 0, 1.55), FO.fig(L[n], { hr: [3, -4, 2, -2, 4][i], aL: { h: [-50, 30], hand: "rest", el: [-1, 0.1], abs: 180, in: 1 }, aR: { h: [50, 30], hand: "rest", el: [1, 0.1], abs: 180, in: 1 }, head: { t, open: 1.65, ps: 0.55, by: 9, ba: 16, m: i % 2 ? "wob" : "small", lx: look(i), ly: -0.2 } })); });
      s += band("w3", Y2 + 14, 1920, "#A9794A", g(at(0, Y2 - 1272), b)); }
    /* one drop of sweat: it forms on his temple, lets go, runs down over all the bands below */
    const d = t - c.sweat, y0 = lerp(1290, 770, q3); if (d > 0 && q2 > 0) { const y = d < 0.55 ? y0 : lerp(y0, 770, 1) + 640 * (d - 0.55) ** 2; if (y < 1990) s += g(at(905 - 18 * sin(clamp((y - 760) / 500) * 2), y, 0, 4.2 * eo(clamp(d / 0.35))), FA.drop(0, 0, 1)); }
    return { C: null, s };
  }
  /* "Kako misliš… KOJI?": the two again; he bends down to him, the blade comes along by itself */
  function s9(t) {
    const q = io(LS("l16") - 0.2, LE("l16"), t), C = mixC([604, 900, 1.66], [600, 890, 1.86], q), b = sm(c.beep, c.beep + 0.2, t);
    const kh = seq(t, { t, turn: -0.55, open: 1, lid: 0.3, ps: 0.75, by: -3, ba: -14, lx: -0.9, ly: 0.6, m: "flat" }, [[c.beep, 0.2, { lid: 0, open: 1.4, ba: 22, by: 7, turn: 0.02, lx: 0.8, ly: 0, well: 0.8 }], [c.beep + 0.25, 0.1, { m: "wob" }], [c.beep + 0.45, 0.14, { turn: -0.5, lx: -0.9, ly: 0.5, ba: -4, open: 1.6, flush: 0.5 }]]); talk(kh, t, "l16", "open", 0.1, 0.5);
    const head = { t, open: 2, ps: 0.38, by: 15, ba: 24, m: "wob", mw: 1 - 0.2 * q, turn: 0.35, lx: 0.9, ly: -0.7, pale: 0.6, sweat: 0.3 + 0.6 * clamp((t - LS("l16")) / 2) }, h = { head, nl: 50, rise: 30 - 34 * q, hx: -8 * q, hr: -5 * q, jit: 1.4, ap: 0.5 + 0.5 * sin(t * 9) };
    return { C, s: duo(C, h, { x: 10 - 10 * q, lean: -5 * q, head: kh, hr: 6 - 6 * q, rz: [600, throat(h) + 22 + 1.5 * sin(t * 50), -2], rh: 66 }, t) };
  }
  /* ================= SHOT 10: five men hang on his arm ================= */
  const ORD = ["tarik", "dino", "mirza", "edin", "adnan"];
  function s10(t) {
    const u = t - c.grab, lands = [0, 1, 2, 3, 4].map((i) => c.grab + 0.03 + i * 0.1), sag = lands.reduce((a, l) => a + (t > l + 0.1 ? 17 * (1 - Math.exp(-(t - l - 0.1) * 14) * cos((t - l - 0.1) * 24)) : 0), 0), C = shake([-330, 980, 1], t, 5 * Math.exp(-Math.max(0, u - 0.1) * 2.4));
    const X = 838, Y = 1330, K = 1.8, S0 = [X - 40 * K, Y - 98 * K], tip = [150 + 6 * sin(t * 9), 952 + sag * 0.3], B1 = [S0[0] - 190, S0[1] - 20 + sag * 1.5], B2 = [tip[0] + 190, tip[1] + 90 + sag * 1.4], M = 1.22;
    const bz = (q) => { const r = 1 - q; return [0, 1].map((j) => r * r * r * S0[j] + 3 * r * r * q * B1[j] + 3 * r * q * q * B2[j] + q * q * q * tip[j]); }, atX = (x) => { let a = 0, b = 1; for (let i = 0; i < 20; i++) { const m = (a + b) / 2; if (bz(m)[0] > x) a = m; else b = m; } return bz(a); };
    const limb = (q0, q1, w0, w1, col) => { const A = [], Bq = []; for (let i = 0; i <= 26; i++) { const q = lerp(q0, q1, i / 26), p = bz(q), n = bz(Math.min(1, q + 0.01)), m = bz(Math.max(0, q - 0.01)), dx = n[0] - m[0], dy = n[1] - m[1], d = Math.hypot(dx, dy), w = lerp(w0, w1, i / 26) / 2; A.push(`${f(p[0] - dy / d * w)} ${f(p[1] + dx / d * w)}`); Bq.push(`${f(p[0] + dy / d * w)} ${f(p[1] - dx / d * w)}`); } return path("M" + A.join(" L") + " L" + Bq.reverse().join(" L") + "Z", col); };
    const kh = { t, turn: -0.15, open: 1.5, ps: 0.7, by: 7, ba: 24, m: u < 0.45 ? "oh" : "wob", mo: 0.5, well: 1, tear: clamp(u * 0.7), lx: -0.8, ly: 0.2, flush: 0.3 };
    let s = ell(X, Y + 132 * K, 150, 18, "rgba(60,30,10,.22)") + ell(390, Y + 136 * K, 300, 20, "rgba(60,30,10,.14)") + g(at(X, Y, 0, K), FO.fig(L.kenan, { legs: "stand", legO: { fl: [-44, 126], fr: [40, 126] }, lean: -3 * clamp(u / 0.2), hr: 6, rr: 20, aL: null, head: kh, aR: { h: [58, 20], hand: "rest", el: [1, 0.1], abs: 178 }, hadd: cell(64, 14, -7, 1.02) }));
    const PX = [226, 322, 418, 522, 622], HY0 = [296, 94, 300, 94, 292];
    const men = (i) => { if (t < lands[i] - 0.01) return ""; const P = atX(PX[i]), lt = lands[i], fly = 1 - eo(clamp((t - lt) / 0.14)), up = i % 2 === 1, sw = (up ? 2.5 : 6) * sin(t * 7.5 + i * 1.7) * clamp((t - lt) * 5), kick = (p) => 20 * sin(t * 15 + i * 2 + p), x = P[0] + (i === 1 ? 60 : -60) * fly, y = P[1] + 460 * fly;
      const o = { t, ps: 0.6, lx: 0.5, flush: 0.35, ...[{ m: "grit", mo: 1, open: 0, shut: "tight", ba: -14 }, { m: "howl", mo: 0.3, open: 1.5, ba: -10, by: 4, lx: 0.8 }, { m: "open", mo: 0.7, open: 1.6, ba: 22, by: 8 }, { m: "grit", mo: 0.8, open: 1.5, ba: 16, by: 6, lx: 0.8 }, { m: "grit", mo: 1, open: 0, shut: "tight", ba: 14, by: 4 }][i] }; if (i === 1) talk(o, t, "l17", "howl", 0.15, 0.7);
      const hy = HY0[i], w = up ? 46 : 40, legO = up ? { fl: [-22 + kick(0), 92], fr: [24 + kick(1.5), 96] } : { fl: [-24 + kick(0), 66 - Math.abs(kick(1)) * 0.8], fr: [26 + kick(1.5), 74 - Math.abs(kick(2)) * 0.8], kl: [-44, 40], kr: [46, 42] };
      return g(at(x, y, sw + 14 * fly, M), g(at(0, hy), FO.fig(L[ORD[i]], { legs: "stand", legO, nl: 14, head: o, aL: { h: [-w, -hy - 8], hand: "grip", abs: 0, el: [-1, up ? 0.6 : 0], in: 1, m: 1, cont: 1, top: !up, a: up ? 44 : 102, b: up ? 46 : 106 }, aR: { h: [w, -hy - 8], hand: "grip", abs: 0, el: [1, up ? 0.6 : 0], in: 1, cont: 1, top: !up, a: up ? 44 : 102, b: up ? 46 : 106 } }))); };
    s += men(1) + men(3) + limb(0, 1, 27 * K, 22 * K, L.kenan.skin) + limb(0, 0.16, 35 * K, 34 * K, L.kenan.shirt);
    for (const i of [1, 3]) { const P = atX(PX[i]); if (t > lands[i] + 0.12) s += [-1, 1].map((q) => hand("grip", P[0] + q * 46 * M, P[1] - 10, 0, M * 1.05, L[ORD[i]].skin, { cont: 1, m: q < 0 })).join(""); }
    s += razor(tip[0] + 2, tip[1] - 6, 96, 1.35, { h: 180, hl: 100 }) + hand("fist", tip[0], tip[1], -84, K, L.kenan.skin, { cont: 1 }) + [0, 2, 4].map(men).join("");
    { const P = atX(PX[1]); HD.dino = [P[0], P[1] - 185 * M]; } return { C, s };
  }
  /* ================= SHOT 11: like a cat up the back of the chair ================= */
  const spikes = (k) => g("translate(-80 -106)", [[30, 40, -38], [50, 22, -22], [72, 12, -8], [96, 10, 6], [118, 20, 20], [138, 42, 38]].map(([x, y, r]) => g(at(x, y, r), path(`M-13 14 Q-5 ${f(-20 * k)} 0 ${f(-44 * k)} Q5 ${f(-20 * k)} 13 14Z`, L.haris.hairC))).join(""));
  function s11(t) {
    const st = c.steps, LV = [-6, -62, -118, -176, -232], n = st.filter((a) => t >= a).length, hop = (i) => eb(clamp((t - st[i]) / 0.13)); let hip = LV[0]; for (let i = 0; i < 4; i++) if (t >= st[i]) hip = lerp(LV[i], LV[i + 1], hop(i));
    const last = n ? t - st[n - 1] : 9, sq = 0.16 * Math.exp(-last * 16), pr = sm(c.perch - 0.1, c.perch + 0.1, t), side = n % 2 ? 1 : -1, tilt = pr < 1 ? side * 9 * (1 - pr) * clamp(last * 8) : 0, wob = ring(t, c.perch - 0.1, 3.2, 17, 2.2) + (n && pr < 1 ? side * 1.4 * Math.exp(-last * 7) : 0);
    const pt = sm(LS("l18") - 0.1, LS("l18") + 0.08, t), C = shake(mixC([452, 860, 1.24], [640, 850, 1.3], io(c.perch - 0.15, c.perch + 0.35, t)), t, inL(t, "l18") ? 2.4 : 0), top = -186;
    const head = { t, open: 2.05, ps: 0.38, by: 15, ba: 24, m: "grit", mo: 1, pale: 0.3, sweat: 0.6, lx: pt ? 0.9 : 0, ly: pt ? 0.4 : -0.8, turn: 0.25 * pt }; if (inL(t, "l18")) { head.m = "howl"; head.mo = 0.35 + 0.6 * clamp(yap(t, "l18")); head.ps = 0.45; }
    /* hands: in turn up to the next hold; on the top they stand between his feet like paws; then one of them points */
    const gripY = Math.max(top + 2, hip - 214), rel = (x, y) => [x, y - hip], hL = pr > 0.5 ? rel(-16, top - 6) : rel(-82, gripY - (side < 0 && n < 3 ? 20 : 0)), hR = pt > 0.02 ? rel(lerp(16, 150, pt), lerp(top - 6, hip - 66, pt)) : pr > 0.5 ? rel(16, top - 6) : rel(82, gripY - (side > 0 && n < 3 ? 20 : 0));
    const foot = pr > 0.5 ? { fl: rel(-54, top - 10), fr: rel(54, top - 10), kl: [-84, 4], kr: [84, 4] } : n < 1 ? { fl: [-26, 112], fr: [26, 112] } : { fl: rel(-40, Math.min(-8, hip + 84 + (side > 0 ? -18 : 0))), fr: rel(40, Math.min(-8, hip + 84 + (side < 0 ? -18 : 0))), kl: [-70, 30], kr: [70, 30] };
    const body = FO.fig(L.haris, { legs: "stand", legO: foot, nl: 26 + 10 * pr, hr: -tilt * 0.6 + 2 * nod(t, "l18"), head, mid0: FO.cape(-118, 22, { t, w: 84 }), hadd: "", aL: { h: hL, hand: "grip", abs: -4, el: [-1, 0.1], m: 1, cont: 1, a: 66, b: 72 }, aR: pt > 0.02 ? { h: hR, hand: "point", abs: 96, el: [0.2, 1], a: 62, b: 66 } : { h: hR, hand: "grip", abs: 4, el: [1, 0.1], cont: 1, a: 66, b: 72 } });
    const body2 = body.replace("<!--sp-->", "");
    HD.haris = toS(C, HX + 6, HY + (hip - 262) * HS);
    return { C, s: g(tr(C), ell(HX, HY + 200 * HS, 230, 22, "rgba(60,30,10,.2)") + g(at(HX, HY + 190 * HS, wob), g(at(0, -190 * HS, 0, HS), FO.chairBack() + FO.chairArms() + g(at(0, hip, tilt, 1 + sq * 0.6, 1 - sq), g(at(0, -198 - 10 * pr), spikes(0.8 + 0.2 * clamp(n / 2))) + body2)))) };
  }
  /* ================= SHOT 12: Kenan's day, held out to us ================= */
  const PHO = window.PHONE(c), PHK = 1.9, PHX = 540, PHT = 622;   /* scale, middle, where its top edge is */
  function s12(t) {
    const q = eb(clamp((t - c.ph) / 0.3)), C = [-250, 905, 1.15], o = seq(t, { t, turn: 0.05, open: 1.2, by: 5, ba: 4, m: "small", lx: 0.1, ly: 0.95, lid: 0.15 }, [[c.r2 - 0.1, 0.1, { open: 1.6, by: 12, lid: 0, ps: 0.8 }, eb], [LE("l19") - 0.3, 0.12, { lx: 0, ly: 0, open: 1.85, ps: 0.55, by: 14, m: "small" }, eb]]); talk(o, t, "l19", "open", 0.1, 0.5);
    const y = lerp(1400, 832, q); HD.dino = [392, 545];
    return { C, s: g(at(330, y, 0, 1.72), FO.fig(L.dino, { hr: -3 + 1.5 * nod(t, "l19"), rr: 8, rl: 8, head: o, aR: null, aL: null })) };
  }
  function phone(t) {
    const H = document.getElementById("hK"), on = t >= c.ph && t < c.clock; H.style.visibility = on ? "visible" : "hidden"; if (!on) return;
    const q = eb(clamp((t - c.ph) / 0.3)), push = 1 + 0.02 * io(c.ph + 0.3, c.clock, t), k = PHK * lerp(0.55, 1, q) * push, y = lerp(1900, PHT + 438 * PHK, q), r = lerp(9, -1.2, q) + 0.5 * sin(t * 2.2), a = r * PI / 180; PHO.put(PHX, y, k, r); PHO.scroll(lerp(96, 276, io(c.ph + 0.26, c.r1 + 0.16, t)));
    /* his two hands hold it by the sides: the fingers in front, the sleeves come from behind it */
    const e = (x, yy) => [PHX + k * (x * cos(a) - yy * sin(a)), y + k * (x * sin(a) + yy * cos(a))], hs = [-1, 1].map((d) => { const P = e(d * 206, -96); return hand("grip", P[0] + d * 6, P[1], d * 90 + r, 2.35, L.dino.skin, { cont: 1, m: d > 0 }); }).join(""); document.getElementById("phH").innerHTML = hs;
  }
  /* ================= SHOT 13: half past five; the door ================= */
  const bouquet = (x, y, r, k, droop = 0) => g(at(x, y, r, k), path("M-20 -6 L-7 52 H7 L20 -6Z", "#F4F1E8") + path("M4 -6 L3 52 H7 L20 -6Z", "rgba(0,0,0,.08)") + [[-24, -22, "#C8343B"], [0, -36, "#E0A93A"], [24, -22, "#C8343B"], [-12, -14, "#F2C6D0"], [13, -14, "#F2C6D0"], [0, -12, "#C8343B"]].map(([a, b, col], i) => { const d = droop * (i < 3 ? 1 : 0.4); return line(`M0 4 Q${f(a * 0.5)} ${f(b * 0.5)} ${a} ${f(b + d * 26)}`, "#4F8A5A", 4) + g(at(a + d * a * 0.3, b + d * 30), [0, 1, 2, 3, 4].map((j) => circ(8 * cos(j * 1.257), 8 * sin(j * 1.257), 7, col)).join("") + circ(0, 0, 5, "#FFF3CF")); }).join(""));
  function other(t, X, Y, k, o = {}) { return g(at(X, Y, 0, k), FO.fig(L.drugi, { legs: "stand", legO: o.legO, hr: o.hr || 0, head: { t, by: 3, m: "smile", mw: 1.1, lid: 0.16, lx: -0.5, turn: -0.25, ...o.head }, aR: { h: [56, 20], hand: "rest", el: [1, 0.1], abs: 178 }, aL: { h: [-36, -44 - (o.bob || 0)], hand: "fist", el: [-1, 0.4], abs: -80, prop: (q) => bouquet(q[0], q[1] - 34, -8, 1.25, o.droop || 0) + hand("fist", q[0], q[1], -80, 1, L.drugi.skin, { cont: 1 }) } })); }
  function door(t) { const q = eo(clamp((t - c.door) / 0.4)); return RM.door(q * 0.94 + 0.03 * sin(clamp((t - c.door - 0.4) / 0.5) * PI)) + RM.bell(ring(t, c.bell, 24, 24, 3)); }
  function s13(t) {
    const A = [720, 232, 4.2], B = mixC([1124, 872, 1.34], [1166, 866, 1.56], io(c.door, c.pts, t)), q = io(c.tick + 0.16, c.door - 0.04, t), C = mixC(A, B, q), w = clamp((t - c.in) / 0.34), x = lerp(RM.DX + 205, RM.DX + 118, eo(w)), yy = RM.FL + 46 * w, stp = sin(w * PI * 2) * (w < 1 ? 1 : 0), k = 1.5;
    const h = { open: wink(t, 1.1) }; talk(h, t, "l20", "open", 0.1, 0.5); if (!inL(t, "l20") && t > LE("l20")) Object.assign(h, { m: "smile", lx: -0.9 });
    const man = t > c.door + 0.1 ? ell(x, yy + 8, 90, 12, "rgba(60,30,10,.22)") + other(t, x, yy - 126 * k - 5 * Math.abs(stp), k, { head: h, hr: 2 * nod(t, "l20") + 5 * sm(LE("l20") - 0.2, LE("l20"), t), bob: 3 * nod(t, "l20") + 16 * sm(W.LINES.l20.words[2] - 0.1, W.LINES.l20.words[2] + 0.1, t), legO: { fl: [-22 - 10 * stp, 126], fr: [24 - 10 * stp, 126 - 14 * Math.max(0, stp)] } }) : "";
    HD.drugi = toS(C, x, yy - (126 + 262) * k); const gl = t - LE("l20") + 0.12, gs = gl > 0 && gl < 0.42 ? star(x + 24, yy - (126 + 186) * k + 46, 34 * sin(gl / 0.42 * PI), 1) : ""; return { C, s: g(tr(C), door(t) + man + gs) };
  }
  /* ================= SHOT 14: "ON!" ================= */
  function s14(t) {
    const C = shake(mixC([815, 960, 0.86], [818, 950, 0.9], io(c.pts, c.pts + 1.4, t)), t, 5 * (t > c.on ? Math.exp(-(t - c.on) * 2.6) : 0)), on = clamp((t - c.on) / 0.08), x = RM.DX + 62, yy = RM.FL + 70, k = 1.5;
    const sur = eb(clamp((t - c.on - 0.1) / 0.16)), h = sur > 0 ? { open: 1 + 0.75 * sur, ps: 1 - 0.45 * sur, by: 3 + 9 * sur, ba: 14 * sur, m: sur > 0.3 ? "small" : "smile", lid: 0, lx: -0.7 } : { lx: -0.9 };
    let s = door(c.door + 2) + ell(x, yy + 8, 90, 12, "rgba(60,30,10,.22)") + other(t, x + 8 * sur, yy - 126 * k, k, { head: h, hr: 4 * sur, droop: eo(clamp((t - c.on - 0.12) / 0.3)) });
    const yell = (i) => ({ t, turn: 0.42, lx: 0.85, ly: -0.05, open: 1.45, ps: 0.62, ba: -10, by: 5, m: t > c.on ? "howl" : "grit", mo: t > c.on ? 0.55 + 0.3 * sin((t - c.on) * 17 + i) * Math.exp(-(t - c.on) * 1.2) : 0.7, flush: 0.4 * on });
    const up = (i) => eb(clamp((t - c.pts - i * 0.03) / 0.16)), rest = (q) => ({ h: [q * 50, 20], hand: "rest", el: [q, 0.1], abs: q * 178 });
    /* an arm from the shoulder (world) towards him: drawn after all the bodies, so that every finger is seen */
    const arm1 = (n, X, Y, k2, i, dy, cf) => { const q = up(i), S0 = [X + 44 * k2, Y - 96 * k2], T = [lerp(X + 60 * k2, X + 168 * k2, q), lerp(Y + 10, Y - 96 * k2 + dy, q)], A = arm(S0, T, { s: k2, a: 62, b: 66, sk: L[n].skin, sl: L[n].shirt, cf, short: n === "kenan" ? 1 : 0, el: [0.2, 1] }); return A.s + hand("point", A.H[0], A.H[1], lerp(150, 90 + dy * 0.1, q), k2 * 1.15, L[n].skin, { cont: 1 }); };
    /* Haris is still up on the back of his chair */
    const hk = HS * 0.94, hb = [430, 1262], hq = up(1); s += g(at(hb[0], hb[1], 1.5 * sin(t * 9), hk), FO.chairBack() + FO.chairArms() + g(at(0, -232), FO.fig(L.haris, { legs: "stand", legO: { fl: [-54, 34], fr: [54, 34], kl: [-84, 4], kr: [84, 4] }, nl: 34, hr: 4, head: { ...yell(1), ba: 16, by: 10, open: 1.8 }, mid0: FO.cape(-118, 22, { t, w: 84 }), aL: { h: [-16, -26], hand: "grip", abs: -4, el: [-1, 0.1], m: 1, cont: 1, a: 66, b: 72 }, aR: { h: [lerp(40, 148, hq), lerp(-30, -74, hq)], hand: "point", el: [0.2, 1], abs: 97, a: 62, b: 66, cont: 1, hs: 1.1 } })));
    const back = [["edin", 622, 1.24, 1372], ["tarik", 800, 1.22, 1366]], front = [["mirza", 330, 1.32, 1560], ["dino", 520, 1.32, 1572], ["adnan", 704, 1.3, 1566], ["kenan", 890, 1.44, 1584]];
    const draw1 = (G, j0) => { G.forEach(([n, X, k2, F]) => { s += ell(X, F + 6, 84, 11, "rgba(60,30,10,.2)"); }); G.forEach(([n, X, k2, F], i) => { s += g(at(X, F - 126 * k2, 0, k2), FO.fig(L[n], { legs: "stand", lean: 4 * up(i + j0), hr: 3, rr: 6, head: yell(i + j0), aL: rest(-1), aR: null })); }); G.forEach(([n, X, k2, F], i) => { s += arm1(n, X + 6, F - 126 * k2, k2, i + j0, [-6, 2, -8, 0][i]); }); };
    draw1(back, 2); draw1(front, 3);
    HD.kenan = toS(C, 640, 640); return { C, s: g(tr(C), s) };
  }
  const shots = [[0, s1], [c.far, s2], [c.bench, s3], [c.mv, sMv], [c.two, s4], [c.boom, s5], [c.slow, s6], [c.paper, s6b], [c.real, s7], [c.dead, s8], [LS("l16") - 0.12, s9], [c.grab, s10], [c.climb - 0.06, s11], [c.ph, s12], [c.clock, s13], [c.pts, s14]];
  const scene = (t) => { let fn = shots[0][1]; for (const [a, q] of shots) if (t >= a - 1e-6) fn = q; return fn(t); };
  let lastC = "";
  function draw(t) {
    D.reset(); const o = scene(t), rm = byId("rm"); byId("dy").innerHTML = o.s; rm.style.display = o.C ? "" : "none"; if (o.C) { const q = tr(o.C); if (q !== lastC) { rm.setAttribute("transform", q); lastC = q; } W.poseClock("ck", ...RM.CLK.slice(0, 2), clockMin(t)); }
  }
  const clockMin = (t) => 17 * 60 + 29 + (t > c.tick ? clamp((t - c.tick) / 0.12) : 0) - 17 * 60 + 300;   /* 17:29 → 17:30 */
  const C0 = W.cam(540, 960, 1), HH = (n) => () => ({ Zl: 1000, x: HD[n][0], y: HD[n][1], C: C0 });
  const hold = (id, d = 0.16) => LE(id) + d;
  return {
    sets: [["all"]], shot: () => ({ s: "all", C: C0, noBlur: 1 }), pose: { all: (t) => draw(t) }, sharp: [[0, 999]],
    init: () => { document.getElementById("hK").innerHTML = PHO.html; (window.__frameHooks = window.__frameHooks || []).push(phone); },
    heads: { kenan: HH("kenan"), haris: HH("haris"), dino: HH("dino"), drugi: HH("drugi"), selma: HH("selma") },
    /* who talks, when, where: the top edge is never above y 420 */
    bubbles: [
      { who: "kenan", a: -0.3, b: LE("l1") + 0.06, lines: ["Reci, ljubavi."], cx: 690, top: 420, tl: 60 },
      { who: "selma", a: LS("l2"), b: LE("l2") + 0.1, lines: ["Kenane, moramo", "razgovarat."], cx: 900, top: 420, tl: 84, phone: 1 },
      { who: "haris", a: LS("l3"), b: LE("l3") + 0.1, lines: ["Ne sad."], cx: 330, top: 420, tl: 70 },
      { who: "selma", a: LS("l4"), b: c.far, lines: ["Treba nam pauza."], cx: 900, top: 420, tl: 84, phone: 1 },
      { who: "kenan", a: LS("l5"), b: c.bench, lines: ["Kako misliš,", "PAUZA?!"], cx: 726, top: 420, burst: 1, kk: 0.74 },
      { who: "dino", a: LS("l6"), b: LE("l6") + 0.14, lines: ["Harise… mogu l'", "ja tvoj auto?"], cx: 620, top: 680, tl: 60 },
      { who: "haris", a: LS("l7"), b: LE("l7") + 0.08, lines: ["Reci da ti je žao!"], cx: 420, top: 430, tl: 60 },
      { who: "kenan", a: LS("l8"), b: LE("l8") + 0.06, lines: ["ZA ŠTA?!"], cx: 700, top: 430, burst: 1 },
      { who: "haris", a: LS("l9"), b: LE("l9") + 0.1, lines: ["ZA SVE!"], cx: 400, top: 430, burst: 1 },
      { who: "selma", a: LS("l10"), b: c.boom, lines: ["Nije do tebe."], cx: 900, top: 430, tl: 84, phone: 1 },
      { who: "kenan", a: LS("l11"), b: c.slow, lines: ["IMA NEKO", "DRUGI?!"], cx: 716, top: 420, burst: 1, kk: 0.86 },
      { who: "haris", a: LS("l12"), b: LE("l12") + 0.1, lines: ["SELMA, ON", "TEBE VOLI!"], cx: 400, top: 420, burst: 1, kk: 0.84 },
      { who: "selma", a: LS("l13"), b: LE("l13") + 0.12, lines: ["Ko je to?"], cx: 900, top: 430, tl: 84, phone: 1 },
      { who: "haris", a: LS("l14"), b: LE("l14") + 0.5, lines: ["Haris."], cx: 360, top: 440, tl: 60 },
      { who: "selma", a: LS("l15"), b: c.dead, lines: ["KOJI Haris?"], cx: 900, top: 430, tl: 84, phone: 1 },
      { who: "kenan", a: LS("l16"), b: LE("l16") + 0.2, lines: ["Kako misliš…", "KOJI?"], cx: 690, top: 420, tl: 60 },
      { who: "selma", a: c.beep + 0.02, b: c.grab, lines: ["tu-tu-tu…"], cx: 900, top: 430, tl: 84, phone: 1 },
      { who: "dino", a: LS("l17"), b: LE("l17"), lines: ["DRŽI GA!"], cx: 470, top: 520, burst: 1, kk: 1.1 },
      { who: "haris", a: LS("l18"), b: LE("l18") + 0.1, lines: ["RASPORED!", "POGLEDAJ", "RASPORED!"], cx: 704, top: 420, burst: 1, kk: 0.66 },
      { who: "dino", a: LS("l19"), b: W.LINES.l19.words[3] - 0.08, lines: ["Haris u pet…"], cx: 690, top: 430, tl: 60 },
      { who: "dino", a: W.LINES.l19.words[3] - 0.03, b: c.clock, lines: ["Haris u", "pola šest?"], cx: 690, top: 420, tl: 60, kk: 0.92 },
      { who: "drugi", a: LS("l20"), b: LE("l20") + 0.1, lines: ["Dobar dan. Haris,", "u pola šest."], cx: 560, top: 430, tl: 60 },
      { who: "kenan", a: LS("l21"), b: c.cta + 0.3, lines: ["ON!"], cx: 596, top: 420, burst: 1, kk: 1.4 },
    ],
  };
};