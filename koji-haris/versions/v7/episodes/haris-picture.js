/* episodes/haris-picture.js (v5): every shot as a pure function of t. One SVG in screen px: the still room (#rm) and, over it, everything that lives (#dy), drawn fresh for every frame. Times only from the cues.
   MOVEMENT: act() = a list of poses; every number is pulled to its new pose by a spring of its own (eyes fastest, then brows, head, body), so nothing jumps, everything has weight and comes to rest. Nobody trembles all the time. */
window.Z.picture = function (W) {
  const D = window.DR, FA = window.FACE, FO = window.FOLK, RM = window.ROOM, { f, lerp, clamp, rect, circ, ell, path, line, g, at, mix, hand, arm, razor, blade, cell, dk } = D, { c, LS, LE, eo, eb, byId, T } = W, L = FO.LOOK, sin = Math.sin, cos = Math.cos, PI = Math.PI;
  window.Z.stage = null;
  W.SET.all = () => [{ Z: 1000, scr: 1, html: `<svg id="sv" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gz" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix id="gzM" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter><radialGradient id="vg" cx=".5" cy=".52" r=".72"><stop offset=".45" stop-color="#0b0b14" stop-opacity="0"/><stop offset="1" stop-color="#0b0b14" stop-opacity=".62"/></radialGradient></defs><g id="rmF"><g id="rm">${RM.html}</g></g><g id="dy"></g></svg>` }];
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, io = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
  /* ---- springs ---- */
  const S = (u, w, z) => { if (u <= 0) return 0; const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (cos(d * u) + z * w / d * sin(d * u)); };
  const CL = { lx: [44, 0.92, 0], ly: [44, 0.92, 0], open: [34, 0.72, 0.02], openR: [34, 0.72, 0.02], ps: [34, 0.9, 0.02], lid: [30, 0.95, 0.02], low: [30, 0.95, 0.02], by: [26, 0.62, 0.03], ba: [26, 0.7, 0.03], byR: [26, 0.62, 0.03], baR: [26, 0.7, 0.03], turn: [17, 0.72, 0.05], up: [15, 0.7, 0.06], hr: [15, 0.62, 0.06], hx: [14, 0.64, 0.05], hy: [14, 0.64, 0.05], nl: [15, 0.62, 0.05], rise: [14, 0.58, 0.04], lean: [11, 0.66, 0.08], flush: [8, 0.95, 0], pale: [8, 0.95, 0], x: [13, 0.66, 0.05], y: [13, 0.66, 0.05], r: [13, 0.66, 0.08], z: [12, 0.66, 0.04] };
  const DEF = { ps: 1, open: 1, mw: 1 }, TWIN = { openR: "open", byR: "by", baR: "ba" };
  const act = (t, base, keys) => { const o = { mo: 0.14, ...base }, to = { mo: 0.14, ...base };   /* a mouth that is "open" always knows how far */
    for (const [t0, n] of keys) for (const k in n) { const v = n[k]; if (typeof v !== "number") { if (t >= t0 + 0.05) o[k] = v; continue; } const q = CL[k] || [18, 0.8, 0.02]; if (typeof o[k] !== "number") { o[k] = to[k] = TWIN[k] ? to[TWIN[k]] ?? DEF[TWIN[k]] ?? 0 : DEF[k] ?? 0; } o[k] += (v - to[k]) * S(t - t0 - q[2], q[0], q[1]); to[k] = v; } return o; };
  const inL = (t, id) => t >= LS(id) && t <= LE(id) - 0.05;   /* ends together with talk() */
  /* the mouth opens on every word and half closes between them */
  const talk = (o, t, id, m = "open", lo = 0.14, hi = 0.8) => { if (t < LS(id) - 0.03 || t > LE(id) - 0.05) return o; const w = W.LINES[id].words; let e = 0; w.forEach((a, i) => { const d = Math.min((w[i + 1] ?? LE(id)) - a, 0.5), x = (t - a + 0.04) / d; if (x > 0 && x < 1) e = Math.max(e, sin(PI * Math.pow(x, 0.7))); }); o.m = m; o.mo = lo + (hi - lo) * e; return o; };
  const wink = (t, at0) => { for (const a of at0) if (t > a && t < a + 0.13) return 0.05; return 1; };
  const breath = (t, p = 0) => sin(t * 1.9 + p);
  /* ---- the camera over the world: C = [x, y, k, r] ---- */
  const tr = (C) => `translate(540 960) scale(${C[2].toFixed(5)})${C[3] ? ` rotate(${f(C[3])})` : ""} translate(${f(-C[0])} ${f(-C[1])})`, mixC = (A, B, q) => A.map((v, i) => lerp(v, B[i] ?? 0, q));
  const hit = (C, t, t0, a) => { const u = t - t0; if (u < 0 || u > 0.5) return C; const e = a * Math.exp(-u * 9); return [C[0], C[1] + e * sin(u * 46) / C[2], C[2], C[3] || 0]; };
  const toS = (C, x, y) => [540 + (x - C[0]) * C[2], 960 + (y - C[1]) * C[2]];
  const HD = { selma: [900, 700], kenan: [800, 700], haris: [300, 900], dino: [540, 900], mirza: [540, 900] };

  /* ================= the two of them at the chair ================= */
  const HS = 1.7, HX = 430, HY = 1262, KS = 1.98, KX = 716, KY = 1204;
  const Lh = (t) => (t >= c.snip ? { ...L.haris, hair: "harN" } : L.haris);
  /* where his neck and head are (units) */
  const hpos = (o) => { const r = o.rise || 0, hip = -r * 0.5, yN = hip - 112 - r * 0.22, nl = (o.nl ?? 30) + r * 0.12; return { hip, yN, nl, hy: yN - nl - 52 }; };
  const throat = (o) => { const p = hpos(o); return HY + HS * (p.yN - Math.max(8, p.nl) * 0.5); };
  /* Haris in the chair. o: rise (his body up / down), nl neck, hx, hr, head = FACE, tf foam on the throat, aL / aR = an arm out of the cape { h, hand, abs, el } */
  function har(o, t) {
    const LL = Lh(t), { hip, yN, hy } = hpos(o), hx = o.hx || 0; let s = "";
    s += [-27, 27].map((x) => { const y0 = Math.min(hip - 10, 0), yb = 118; return rect(x - 20, y0, 40, yb - y0, LL.pants, 18) + FO.shoeF(x * 1.1, 120, LL.boot); }).join("");
    const A = (a, q) => { if (!a) return ""; const s0 = [q * 50, yN + 42]; return arm(s0, a.h, { s: 1, a: a.a || 60, b: a.b || 64, sk: LL.skin, sl: LL.shirt, cf: LL.acc2, el: a.el || [q, 0.8], hand: a.hand, abs: a.abs, m: a.m, cont: 1, hs: a.hs || 1.1 }).s; };
    s += FO.cape(yN, 42 + (o.hem || 0), { t: o.ct ?? t, w: 124, fly: o.fly || 0 });
    const nw = 23, n0 = hy + 30; if (yN - 6 > n0) { s += path(`M${-nw} ${f(n0)} V${f(yN - 6)} Q0 ${f(yN + 10)} ${nw} ${f(yN - 6)} V${f(n0)}Z`, LL.skin) + path(`M${f(nw * 0.35)} ${f(n0)} V${f(yN + 2)} L${nw} ${f(yN - 6)} V${f(n0)}Z`, "rgba(110,45,10,.12)");
      const ap = o.ap ?? 0, ya = lerp(yN - 12, hy + 68, ap); if (yN - 12 > hy + 64) s += ell(0, ya + 3, 7, 6, "rgba(130,52,18,.26)") + ell(0, ya, 7, 6.5, mix(LL.skin, "#FFEBD2", 0.6)); }
    s += g(at(hx, hy + 50, o.hr || 0), g("translate(0 -50)", FA.head(LL, o.head)));
    return { s0: s, s1: A(o.aL, -1) + A(o.aR, 1), hy, hx, yN };
  }
  /* his hands on the ends of the chair's arms */
  const harHands = (o) => [-1, 1].map((q) => { if (q < 0 ? o.aL : o.aR) return ""; const x = q * 118, up = clamp((o.rise || 0) / 60, -0.6, 1) * 16; return line(`M${f(x - q * 20)} -50 L${f(x)} -82`, L.haris.skin, 23) + line(`M${f(q * 62)} ${f(-58 - up)} Q${f(q * 84)} ${f(-62 - up)} ${f(x - q * 15)} -48`, FO.CAPE, 50) + line(`M${f(q * 66)} -38 Q${f(q * 86)} -44 ${f(x - q * 17)} -28`, "rgba(6,30,60,.16)", 5) + hand("grip", x, -88, q * 4, 1, L.haris.skin, { cont: 1, m: q < 0 }); }).join("");
  /* Kenan. o: head, hr, hx, rz = [x, y, turn] the razor in world px, rh = handle angle, rfoam, aR = the other arm, call 0 = no phone at his ear */
  function ken(o, t) {
    const X = KX + (o.x || 0), Y = KY + (o.y || 0), rz = o.rz, ro = (o.lean || 0) * PI / 180, tel = o.call === 0 ? "" : cell(64, 14, -7, 1.02), hx = o.hx ?? 8, nl = o.nl ?? 20, rl = o.rl || 0;
    const b = FO.fig(L.kenan, { legs: "stand", legO: { fl: [-30, 126], fr: [32, 126], ...(o.legO || {}) }, lean: o.lean || 0, head: o.head, hr: o.hr ?? 11, hx, nl, rl, rr: o.rr ?? (o.call === 0 ? 0 : 22), aL: rz ? null : o.aL, aR: o.aR === null ? null : o.aR || { h: [60, 20], hand: "rest", el: [1, 0.1], abs: 178 }, hadd: tel });
    const sh = [-44, -92 - rl], S0 = [X + KS * (sh[0] * cos(ro) - sh[1] * sin(ro)), Y + KS * (sh[0] * sin(ro) + sh[1] * cos(ro))];
    const A = rz ? (() => { const d = Math.hypot(rz[0] - S0[0], rz[1] - S0[1]) / KS, n = Math.max(1, d / 116), R = arm(S0, [rz[0] + 6, rz[1] + 2], { s: KS, a: 58 * n, b: 62 * n, sk: L.kenan.skin, sl: L.kenan.shirt, short: 1, el: o.el || [0.25, 1] }); return R.s + (o.trail || "") + razor(rz[0], rz[1], rz[2] || 0, 1.5, { foam: o.rfoam || 0, h: o.rh ?? 64, len: 150, hl: 112 }) + hand("fist", R.H[0] + 12, R.H[1] + 2, 90 + (rz[2] || 0), KS, L.kenan.skin, { cont: 1 }); })() : "";
    const hv = [hx, -194 - nl + 20]; return { body: g(at(X, Y, 0, KS), b), arm: A, head: [X + KS * (hv[0] * cos(ro) - hv[1] * sin(ro)), Y + KS * (hv[0] * sin(ro) + hv[1] * cos(ro))] };
  }
  /* z > 1: he leans out of the picture towards us (bigger, lower); then he is drawn in front of everything */
  const SH2 = ell(HX, HY + 200 * HS, 230, 22, "rgba(60,30,10,.2)") + ell(KX, KY + 132 * KS, 130, 16, "rgba(60,30,10,.2)");
  const gz = (s, q) => (q > 0.01 ? g("", s, 'filter="url(#gz)"') : s);
  const duo = (C, h, k, t, ex = {}) => { const H = har(h, t), K = ken(k, t), z = h.z || 1, hp = [HX + (h.x || 0), HY + (h.y || 0)], q = ex.grey || 0; HD.haris = toS(C, hp[0] + H.hx * HS * z, hp[1] + (H.hy - 62) * HS * z); HD.kenan = toS(C, K.head[0], K.head[1] - 74 * KS); HD.selma = toS(C, K.head[0] + 68 * KS, K.head[1] - 34 * KS);
    const fr = h.front || z >= 1.03, me = g(at(hp[0], hp[1], 0, HS * z), H.s0 + (fr ? "" : FO.chairArms()) + (z < 1.03 ? harHands(h) : "") + H.s1), chair = g(at(HX, HY, 0, HS), FO.chairBack());
    return g(tr(C), gz(SH2 + (ex.back || "") + chair + K.body, q) + (fr ? gz(g(at(HX, HY, 0, HS), FO.chairArms()) + K.arm + (ex.mid || ""), q) + me : me + gz((ex.mid || "") + K.arm, q)) + (ex.top || "")); };
  const star = (x, y, r, a) => path(`M${f(x)} ${f(y - r)} Q${f(x + r * 0.12)} ${f(y - r * 0.12)} ${f(x + r)} ${f(y)} Q${f(x + r * 0.12)} ${f(y + r * 0.12)} ${f(x)} ${f(y + r)} Q${f(x - r * 0.12)} ${f(y + r * 0.12)} ${f(x - r)} ${f(y)} Q${f(x - r * 0.12)} ${f(y - r * 0.12)} ${f(x)} ${f(y - r)}Z`, "#fff", `opacity="${f(a)}"`);

  /* ================= the phone that rings: its screen to us. 0 0 = its middle, 200 x 410 ================= */
  const txt = (x, y, s, col, b, w = 800) => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="${w}" font-size="${s}" fill="${col}" text-anchor="middle">${b}</text>`;
  const heart = (x, y, k) => g(at(x, y, 0, k), path("M0 18 C-26 -2 -22 -22 -9 -22 C-3 -22 0 -17 0 -13 C0 -17 3 -22 9 -22 C22 -22 26 -2 0 18Z", "#E5484D"));
  function phoneF(x, y, k, r, t, t0, tap) {
    const u = Math.max(0, t - t0), p = (u / 0.62) % 1, buzz = p < 0.55 && tap < 0.5 ? 1.5 * sin(u * 52) * sin(p / 0.55 * PI) : 0, SK = L.kenan.skin, gr = 27 * (1 + (tap > 0.5 ? 0.16 * Math.exp(-(tap - 0.5) * 10) : 0.07 * sin(p * 2 * PI)));
    const back = path("M34 60 Q120 70 118 150 Q116 214 60 226 L-20 216 Q-40 120 34 60Z", SK) + path("M104 96 Q124 130 116 176 Q108 214 60 226 L52 220 Q100 190 104 96Z", "rgba(110,45,10,.16)");
    const body = rect(-106, -211, 212, 422, "#0E0F12", 34) + rect(-98, -203, 196, 406, "#23324A", 28) + rect(-98, -203, 196, 180, "#2C4160", 28) + rect(-32, -194, 64, 17, "#0E0F12", 9) + circ(0, -98, 41, "#E9B7C0") + txt(0, -82, 46, "#5A2231", "S") + txt(-16, 7, 45, "#FFFFFF", "Selma") + heart(68, -7, 0.74) + txt(0, 42, 22, "rgba(255,255,255,.72)", "zove…", 600)
      + circ(-50, 142, 27, "#E5484D") + g(at(-50, 142, 135, 0.86), path("M-17 -5 Q0 -16 17 -5 L15 5 L7 3 L6 -3 Q0 -5 -6 -3 L-7 3 L-15 5Z", "#fff")) + (tap < 0.5 ? circ(50, 142, 27 + 24 * p, "none", `stroke="#3DBB6A" stroke-width="5" opacity="${f(0.8 * (1 - p))}"`) : "") + circ(50, 142, gr, "#3DBB6A") + g(at(50, 142, 0, 0.86), path("M-17 -5 Q0 -16 17 -5 L15 5 L7 3 L6 -3 Q0 -5 -6 -3 L-7 3 L-15 5Z", "#fff"));
    /* the fingertips round the left edge, the thumb on the right; for the tap it goes onto the green button */
    const q = clamp(tap * 2), tx = lerp(112, 56, q), ty = lerp(70, 128, q), E = dk(SK), tip = (X, Y, w, h, rr) => g(at(X, Y, rr), rect(-w / 2 - 2.500, -h / 2 - 2.5, w + 5, h + 5, E, w / 2 + 2) + rect(-w / 2, -h / 2, w, h, SK, w / 2));
    const fr = [0, 1, 2, 3].map((i) => tip(-104, 42 + i * 33, 44, 27, 6)).join("") + line(`M118 168 Q132 ${f(ty + 20)} ${f(tx)} ${f(ty)}`, E, 39) + line(`M118 168 Q132 ${f(ty + 20)} ${f(tx)} ${f(ty)}`, SK, 34) + path(`M100 150 Q120 130 128 160 L116 220 Q92 214 84 205Z`, SK);
    return { s: g(at(x, y, r + buzz, k), back + body + fr), wrist: [x + k * 62, y + k * 216] };
  }
  /* his other arm up to that phone (world px), drawn in front of his body */
  const phoneArm = (X, Y, wr) => arm([X + 44 * KS, Y - 92 * KS], wr, { s: KS, a: 60, b: 60, sk: L.kenan.skin, sl: L.kenan.shirt, short: 1, el: [1, 0.5] }).s;

  /* ================= SHOT 1: the phone rings, the razor is on the throat ================= */
  const C1 = [618, 884, 1.33];
  const stroke = (t, off = 0) => { const p = ((t + off) % 0.95) / 0.95; return p < 0.62 ? sm(0, 0.62, p) : 1 - sm(0.62, 1, p); };   /* slowly up the foam, quickly back */
  function s1(t) {
    const C = mixC(C1, [618, 884, 1.37], io(0, c.two, t)), up = stroke(t, 0.2) * 26, h = { nl: 32, rise: breath(t), hr: -1.500, head: { t, foam: 1, open: 0, m: "smile", mw: 1.05, by: 5, up: 0.3 } };
    const kh = act(t, { t, turn: 0.3, lx: 0.75, ly: 0.6, open: 1.1, by: 7, ba: 4, m: "smile", mw: 1.15, flush: 0.15 }, [[c.tap - 0.05, { by: 10 }]]); talk(kh, t, "l1", "open", 0.12, 0.6); kh.open *= wink(t, [0.62]);
    const tap = 0.5 * sm(c.tap - 0.16, c.tap, t) + Math.max(0, t - c.tap) * 1, P = phoneF(820, 1116, 0.82, -5 + 1.2 * sin(t * 1.3), t, 0, tap);
    return { C, s: duo(C, h, { call: 0, aR: null, head: kh, hr: 5 + 1.5 * sin(t * 1.6), hx: 4, rz: [594, throat(h) + 26 - up, 2], rfoam: 0.7 + 0.25 * stroke(t, 0.2), rh: 66 }, t, { top: phoneArm(KX, KY, P.wrist) + P.s }) };
  }
  /* ================= SHOT 2: "moramo razgovarat" … SHOT 3: time stands still ================= */
  const C2 = [588, 878, 1.6], C3 = [596, 900, 1.76];
  /* their two poses from "Hej…" to the moment he leaves. Kenan stops for good at c.fz */
  function kenA(tt) {
    const t = Math.min(tt, c.fz), go = t < c.stop ? 1 : 0, kh = act(t, { t, turn: -0.3, lx: -0.5, ly: 0.7, open: 0.95, lid: 0.12, by: 4, m: "smile", flush: 0.15 }, [[LS("l2") + 0.05, { lx: 0.75, ly: 0.05, lid: 0, turn: 0.05 }], [c.stop, { by: 7, ba: 9, open: 1.1, m: "flat" }], [LS("l3") + 0.35, { ba: 18, by: 8, lx: 0.35, ly: 0.5 }], [c.open - 0.1, { ba: 26, by: 12, open: 1.4, ps: 0.8, lx: 0.7, ly: 0, m: "small" }]]);
    kh.open *= wink(t, [LS("l2") + 0.1, LS("l3") + 0.3]); return { kh, hr: act(t, { hr: 12 }, [[c.stop, { hr: 9 }], [LS("l3") + 0.35, { hr: 14 }], [c.open - 0.1, { hr: 7 }]]).hr, up: go * 26 * stroke(t, 0.35), press: S(t - c.open + 0.06, 20, 0.8) };
  }
  const BL = [150 * 1.5, 0];   /* the blade's length in world px */
  function s23(t) {
    const A = kenA(t), fz = t >= c.fz, near = t >= c.near, q = sm(c.fz, c.fz + 0.1, t); let C = near ? mixC(C3, [596, 896, 1.82], io(c.near, c.leave + 0.5, t)) : mixC(C2, [588, 878, 1.66], io(c.two, c.fz, t));
    const h = act(t, { nl: 32, rise: 0, hr: -1.5, x: 0, y: 0, z: 1, hx: 0 }, [[c.stop, { hr: 0 }], [c.open, { rise: 16, nl: 38, hr: -3, hx: -4 }], [c.push - 0.02, { hx: -12, hr: -6 }], [c.look, { rise: 6, nl: 32, hx: -2, hr: 2 }], [c.lean, { z: 1.4, x: 44, y: 176 }], [c.thumb, { hr: -5, hx: 2 }], [c.thumb + 0.5, { hr: 3 }], [c.near, { z: 1.46, x: 92, y: 226, hr: 0 }], [c.tapb - 0.04, { hr: -4, hx: -3 }], [c.girl - 0.06, { hr: 6, hx: 6 }], [c.leave, { hr: 2, y: 216 }]]); h.rise += breath(t) * (fz ? 0.6 : 1);
    h.head = act(t, { t, foam: 1, open: 0, m: "smile", by: 4, up: 0.28, ps: 1 }, [[c.stop, { m: "flat", by: 2, up: 0.2 }], [LS("l3") + 0.4, { openR: 0.5, open: 0.06, byR: 9 }], [c.open, { open: 1.6, openR: 1.6, ps: 0.6, by: 12, byR: 12, ba: 16, m: "wob", ly: 0.85, lx: 0.45, up: 0.3 }], [c.open + 0.34, { lx: 0.9, ly: -0.35 }],
      [c.push, { lx: 0.9, ly: 0.5, open: 1.2, openR: 1.2, ps: 0.8, by: 5, byR: 5, ba: 4, m: "flat", up: 0.05 }], [c.look, { lx: 0, ly: 0, open: 0.98, openR: 0.98, ps: 1, lid: 0.3, by: -2, byR: 8, ba: 0, baR: 3, up: 0 }], [c.thumb, { lid: 0.06, by: 2, byR: 12, ba: -6, open: 1.15, openR: 1.2 }], [LE("l4"), { lid: 0.2, m: "frown" }], [c.near + 0.02, { lid: 0, open: 1.3, openR: 1.3, by: 8, byR: 8, ba: 10, baR: 10, ly: 0.05 }], [c.girl, { turn: 0.3, lx: 0.75, ly: -0.4, ba: -4, baR: -4, by: 5, byR: 9 }], [c.leave - 0.05, { turn: 0, lx: 0, ly: 0, open: 1.45, openR: 1.45, by: 13, byR: 13, ba: 6, baR: 6 }]]);
    if (fz) h.head.tear = 0; talk(h.head, t, "l4", "open", 0.15, 0.85); talk(h.head, t, "l5", "open", 0.15, 0.9); if (t > LS("l5") + 2.2 && inL(t, "l5")) h.head.m = "howl", h.head.mo *= 0.6;
    /* the razor: one finger moves it aside; it stays there, in the air, in a hand that does not notice */
    const pu = S(t - c.push - 0.08, 13, 0.75), ty = throat({ nl: 32, rise: 16 }), rz = [lerp(594, 712, pu), lerp(ty + 24 - A.up - 8 * A.press, ty - 6, pu), lerp(2 - 3 * A.press, 58, pu)];
    const ra = rz[2] * PI / 180, touch = [rz[0] - 150 * cos(ra), rz[1] - 150 * sin(ra)], U = (p) => [(p[0] - HX) / HS, (p[1] - HY) / HS], rest = S(t - c.look, 14, 0.7);
    if (t >= c.push - 0.16 && t < c.near) { const e = S(t - c.push + 0.16, 20, 0.85), a = U([touch[0] - 10, touch[1] + 74]), b = [lerp(96, a[0], e), lerp(-40, a[1], e)], T2 = [104, -118], w = S(t - c.thumb + 0.1, 15, 0.62); h.aR = { h: [lerp(lerp(b[0], 80, rest), T2[0], w), lerp(lerp(b[1], -58, rest), T2[1], w) - 5 * w * Math.max(0, sin((t - c.thumb) * 9)) * (t < LE("l4") ? 1 : 0)], hand: "point", abs: lerp(lerp(8, 20, rest), 66, w), el: [1, 0.9] }; }
    if (near) { const a = S(t - c.near, 15, 0.64), b = S(t - c.girl + 0.08, 14, 0.62), dn = S(t - c.girl, 12, 0.8); h.aL = { h: [lerp(-96, lerp(-44, -88, dn), a), lerp(-30, lerp(-128, -50, dn), a) + 7 * sm(c.tapb - 0.1, c.tapb, t) * (1 - dn)], hand: dn > 0.5 ? "rest" : "point", abs: lerp(20, lerp(58, 170, dn), a), el: [-1, 0.8] }; h.aR = { h: [lerp(112, 128, b), lerp(12, -128, b)], hand: b > 0.35 ? "open" : "rest", abs: lerp(150, 58, b), el: [1, 0.9], m: 0 }; }
    h.front = t >= c.push - 0.16;
    /* what hangs in the air, and the wave that goes out from him */
    const u = t - c.fz, air = fz ? [[548, ty + 62, 10], [528, ty + 88, 6]].map(([x, y, r]) => ell(x, y, r, r * 1.25, "#FDFCF8") + ell(x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.35, "#fff")).join("") : "", wv = u > 0 && u < 0.42 ? `<circle cx="${HX}" cy="900" r="${f(120 + 1500 * eo(u / 0.42))}" fill="none" stroke="#fff" stroke-width="${f(26 * (1 - u / 0.42))}" opacity="${f(0.85 * (1 - u / 0.42))}"/>` : "";
    return { C, grey: q, s: duo(C, h, { head: A.kh, hr: A.hr, rz, rfoam: 0.9, rh: 66 }, t, { grey: q, mid: air, top: wv }) };
  }
  /* ================= SHOT 4: "Ja odoh." On tiptoe to the door; the cape is caught on the arm of the chair ================= */
  const C4 = [858, 1010, 0.95], ST = 4, SP = (c.hold - c.go) / ST, AX = [HX + 116 * HS, HY - 80 * HS];
  const FT = [560, 616, 734, 852, 966, 1040], FK = (i) => clamp(i, 0, FT.length - 1);   /* where the feet stand, one after the other */
  function walk(t) { const n = clamp((t - c.go) / SP, 0, ST), i = Math.min(ST - 1, Math.floor(n)), u = n - i, e = sm(0, 1, clamp(u / 0.82)), a = FT[i], b = FT[i + 1], d = FT[FK(i + 2)], sx = lerp(a, d, n >= ST ? 1 : e), lift = n >= ST ? 0 : sin(clamp(u / 0.82) * PI), x = (b + sx) / 2, q = clamp((x - 588) / 415); return { n, i, sx, px: b, lift, x, q, y: lerp(1476, 1352, q), k: lerp(1.86, 1.66, q), odd: i % 2 }; }
  function band(t, sx, sy, k, tau) { const [ax, ay] = AX, mx = (sx + ax) / 2, my = (sy + ay) / 2 + 70 * (1 - tau), w0 = 44 * k, w1 = lerp(40, 13, tau), we = 22; return path(`M${f(sx)} ${f(sy - w0 * 0.55)} Q${f(mx + 40)} ${f(my - w1)} ${f(ax)} ${f(ay - we * 0.5)} L${f(ax - 6)} ${f(ay + we)} Q${f(mx + 40)} ${f(my + w1)} ${f(sx)} ${f(sy + w0 * 0.9)}Z`, FO.CAPE) + line(`M${f(sx)} ${f(sy + 4)} Q${f(mx + 40)} ${f(my)} ${f(ax)} ${f(ay + 4)}`, "rgba(6,30,60,.25)", 4) + (tau > 0.4 ? line(`M${f(sx - 20)} ${f(sy - w0 * 0.3)} Q${f(mx + 40)} ${f(my - w1 * 0.5)} ${f(ax + 10)} ${f(ay - 4)}`, "rgba(255,255,255,.22)", 3) : ""); }
  function s4(t) {
    const q = 1 - sm(c.back, c.back + 0.09, t), C = hit(C4, t, c.back, 10), w = walk(t), A = kenA(c.fz), R = t >= c.back, fl = clamp((t - c.snap) / (c.land - c.snap)), fe = fl * fl;
    const kh = R ? act(t, A.kh, [[c.back, { open: 1.6, by: 10, ba: 16, flush: 0.5, lx: 0.2, ly: -0.1, turn: 0 }]]) : A.kh; if (R) talk(kh, t, "l7", "howl", 0.3, 0.75);
    const rr = S(t - c.back, 15, 0.6), K = ken({ head: kh, hr: A.hr - 6 * rr, rz: [lerp(712, 578, rr), lerp(1080, 905, rr), lerp(58, 78, rr)], rfoam: 0.9, rh: lerp(66, 96, rr), lean: 3 * rr, el: [-0.4, 1] }, t);
    /* him */
    const str = S(t - c.hold, 12, 0.7), slip = 16 * clamp((t - c.hold - 0.25) / 0.4), x = w.x - slip, y = w.y, k = w.k, loc = (X, Y) => [(X - x) / k, (Y - y) / k], bob = 5 * Math.abs(cos(w.n * PI)) * (w.n < ST ? 1 : 0), pf = loc(w.px - slip, y + 126 * k), sf = loc(w.sx - slip, y + 126 * k), ft = (p, l) => [clamp(p[0], -70, 70), 122 - 22 * l];
    const L0 = w.odd ? ft(pf, 0) : ft(sf, w.lift), R0 = w.odd ? ft(sf, w.lift) : ft(pf, 0), legO = { fl: L0, fr: R0, dir: 1, al: 14, ar: 14, kl: [lerp(-22, L0[0], 0.5) + 12, 58], kr: [lerp(24, R0[0], 0.5) + 12, 58] };
    const hd = act(t, { t, foam: 1, open: 1, by: 5, m: "flat", lid: 0.12, lx: 0, ly: 0 }, [[LE("l6") - 0.05, { turn: 0.5, lx: 0.9, lid: 0, by: 8, open: 1.15, m: "small" }], [c.hold, { by: 3, ba: -10, open: 1.2, m: "grit" }], [c.hold + 0.3, { ly: 0.2 }], [c.back - 0.02, { turn: 0.05, lx: 0, ly: 0, open: 1.85, ps: 0.5, by: 16, ba: 14, m: "wob" }], [c.snap, { m: "howl", mo: 0.7 }]]); talk(hd, t, "l6", "open", 0.12, 0.55); if (t > c.snap) hd.mo = 0.6;
    const out = S(t - c.walk - 0.1, 15, 0.62) * (1 - S(t - c.go + 0.02, 15, 0.8)), sw = w.n < ST ? sin(w.n * PI) * (w.odd ? 1 : -1) : 0, hnd = U4(loc, str);
    const aR = str > 0.02 ? { h: [lerp(66, hnd[0], str), lerp(-72, hnd[1], str)], hand: "open", abs: lerp(130, 78, str), el: [0.3, 1], a: 62, b: 66, cont: 1 } : { h: [lerp(74 + 5 * sw, 96, out), lerp(-82 + 7 * sw, -98, out)], hand: out > 0.4 ? "point" : "rest", abs: lerp(160, 84, out), el: [0.5, 1], cont: 1 }, aL = { h: [lerp(-14 - 5 * sw, -78, str), lerp(-74 - 7 * sw, -30, str)], hand: "rest", abs: lerp(164, 200, str), el: [-0.9, 1], cont: 1 };
    const body = FO.fig(Lh(t), { legs: "stand", legO, nl: 22, lean: lerp(7 + 2 * sw, 15, str), hr: -2 * sw + 4 * str, head: hd, mid0: FO.cape(-118, 18, { t, w: 82, fly: -16 * str }), aL, aR });
    /* time is back: the cape pulls him off his feet, backwards into the chair */
    const fx = lerp(x, HX + 120, fe), fy = lerp(y, 1215, fe) - 130 * sin(fl * PI), rot = -78 * eo(fl), him = (a, b2, o2) => g(at(a, b2, rot, k), g(at(0, 0), fl > 0 ? FO.fig(Lh(t), { legs: "stand", legO: { fl: [10, 116], fr: [64, 104], dir: 1, kl: [10, 54], kr: [52, 40] }, nl: 22, hr: 14, head: hd, mid0: FO.cape(-118, 18, { t, w: 82, fly: 34 }), aL: { h: [-66, -150], hand: "open", abs: -30, el: [-1, -0.2], cont: 1 }, aR: { h: [86, -128], hand: "open", abs: 50, el: [1, 0.4], cont: 1 } }) : body), o2 < 1 ? `opacity="${o2}"` : "");
    const sx = fl > 0 ? fx - 30 : x - 40 * k + 10 * str, sy = fl > 0 ? fy - 90 * k * cos(rot * PI / 180) : y - 96 * k, tau = clamp((x - 640) / 330) * (1 - fl), gh = fl > 0.1 ? [0.16, 0.3].map((d, i) => { const e2 = Math.max(0, fl - d) ** 2; return him(lerp(x, HX + 120, e2), lerp(y, 1215, e2) - 130 * sin(Math.max(0, fl - d) * PI), 0.22 - 0.08 * i); }).join("") : "";
    HD.haris = fl > 0 ? [toS(C, fx, fy)[0], toS(C, fx, fy)[1] - 220] : toS(C, x + 24, y - (126 + 148) * k); HD.kenan = toS(C, K.head[0], K.head[1] - 74 * KS);
    const shd = fl > 0 ? "" : ell(x + 4, y + 130 * k, 100, 13, "rgba(60,30,10,.2)");
    return { C, grey: q, s: g(tr(C), gz(RM.door(0) + RM.bell(0) + SH2 + g(at(HX, HY, 0, HS), FO.chairBack() + FO.chairArms()) + K.body + K.arm, q) + shd + band(t, sx, sy, k, tau) + gh + him(fl > 0 ? fx : x, fl > 0 ? fy : y - bob, 1)) };
  }
  const U4 = (loc, str) => { const p = loc(RM.DX + 4, RM.DT + 0.56 * 596); return [Math.min(p[0], 104), p[1] * 0.9]; };

  /* ================= SHOT 5: he talks with his hands, and in one of them is the razor ================= */
  const C5 = [600, 892, 1.5];
  function s5(t) {
    const C = hit(mixC(C5, [600, 892, 1.55], io(c.land, c.pov, t)), t, c.land, 26), [a, b, d] = c.sw;
    /* the razor: [x, y, turn]; a fast spring per sweep, a small wind-up before it */
    const key = [[c.land - 0.3, 578, 905, 78], [a - 0.17, 606, 850, 92], [a, 500, 934, -4], [a + 0.24, 612, 940, 74], [b - 0.2, 676, 1124, 46], [b, 508, 1140, -5], [b + 0.17, 724, 1128, 12], [b + 0.3, 692, 1000, 82], [d - 0.16, 612, 832, 94], [d + 0.02, 486, 922, -1], [LE("l8") + 0.02, 640, 1000, 30]];
    const razAt = (tt) => { let v = [key[0][1], key[0][2], key[0][3]], to = v.slice(); for (const [k0, ...n] of key.slice(1)) n.forEach((x, j) => { v[j] += (x - to[j]) * S(tt - k0 - (j === 1 ? 0.015 : 0), 21, 0.78); to[j] = x; }); return v; };
    const rz = razAt(t), v = Math.hypot(...[0, 1].map((i) => rz[i] - razAt(t - 0.04)[i])), trail = v > 26 ? [1, 2, 3, 4, 5].map((i) => { const p = razAt(t - i * 0.016); return g(at(p[0], p[1], p[2], 1.5), blade(150, 34), `opacity="${f(0.2 - i * 0.03)}"`); }).join("") : "";
    const h = act(t, { rise: -46, nl: 10, hr: -10, hx: -8 }, [[c.land, { rise: 10, nl: 32, hr: 0, hx: 0 }], [a - 0.13, { rise: -62, nl: -4, hr: -5 }], [b - 0.26, { rise: 54, nl: 40, hr: -5, hx: -4 }], [d - 0.1, { rise: -74, nl: -12, hr: 0, hx: 0 }], [c.snip + 0.42, { rise: -50, nl: 2 }]]); h.fly = 30 * Math.exp(-Math.max(0, t - c.land) * 7) * cos((t - c.land) * 20);
    h.head = act(t, { t, foam: 1, open: 0, shut: "tight", by: -2, ba: -10, m: "grit" }, [[c.land + 0.16, { open: 1.35, by: 8, ba: 8, lx: 0.8, ly: -0.6, m: "small", ps: 0.8 }], [a - 0.13, { open: 1.7, ly: -0.9, lx: 0.5, by: 12, ba: 18, ps: 0.6, m: "wob" }], [a + 0.14, { lx: -0.8, ly: -0.5 }], [b - 0.26, { ly: 0.9, lx: 0.5, m: "grit", ba: 22 }], [b + 0.06, { lx: -0.4, ly: 0.95 }], [d - 0.1, { ly: -0.9, lx: 0.3, m: "wob" }], [c.snip + 0.02, { ly: -1, lx: 0.1, open: 1.85 }], [c.snip + 0.4, { lx: 0.1, ly: 0.1, lid: 0.2, open: 1.2, by: 4, ba: 10, m: "flat" }]]);
    const kh = act(t, { t, turn: -0.05, open: 1.5, ps: 0.75, by: 9, ba: 18, flush: 0.55, well: 0.5, lx: 0.5, ly: -0.2, m: "howl", mo: 0.5 }, [[a - 0.05, { lx: 0.8, ly: 0, turn: -0.25, ba: 8 }], [b - 0.04, { turn: -0.1, lx: 0.4, ba: 22 }], [d - 0.1, { turn: -0.1, ba: 26, by: 12, open: 1.3, well: 0.9 }], [LE("l8"), { m: "wob", ba: 28, flush: 0.35 }]]); talk(kh, t, "l7", "howl", 0.3, 0.75); talk(kh, t, "l8", "howl", 0.22, 0.7); kh.tear = clamp((t - d) / 0.9);
    const k = act(t, { lean: 3, x: 6, hr: 6, rl: 8 }, [[a - 0.17, { lean: 6, x: 8, hr: 9 }], [a, { lean: -9, x: -14, hr: 4 }], [a + 0.24, { lean: 3, x: 6, hr: 9 }], [b, { lean: -6, x: -8, hr: 6 }], [b + 0.24, { lean: 4, x: 6, hr: 10 }], [d - 0.16, { lean: 7, x: 10 }], [d + 0.02, { lean: -9, x: -14, hr: 3 }], [LE("l8") + 0.02, { lean: -1, x: 0, hr: 10, rl: 0 }]]);
    const five = S(t - d + 0.18, 14, 0.62) * (1 - S(t - LE("l8") - 0.05, 12, 0.85));
    /* the cut-off tuft: up, over, and slowly down like a feather */
    const u = t - c.snip, top = HY + HS * (hpos({ rise: -74, nl: -12 }).hy), tf = u > 0 ? g(at(HX - 24 * u + 46 * sin(u * 4.2) * clamp(u * 2), top - 168 - 90 * (1 - Math.exp(-u * 7)) + 150 * u * u * 0.9 + 20 * u, -40 * u + 30 * sin(u * 4.2), HS), g("translate(-100 -4)", window.P2.HAIR.tuft(L.haris.hairC))) : "", gl = u > 0 && u < 0.3 ? star(rz[0] - 200, rz[1] - 18, 40 * sin(u / 0.3 * PI), 1) : "";
    return { C, s: duo(C, h, { ...k, head: kh, rz, rfoam: 0.35, rh: 70, trail, el: [0.1, 1], aR: five > 0.02 ? { h: [lerp(60, 84, five), lerp(20, -128, five)], hand: five > 0.4 ? "open" : "rest", el: [1, 0.3], abs: lerp(178, 14, five), hs: 1.15 } : undefined }, t, { top: tf + gl }) };
  }

  /* ================= SHOT 6: what Haris sees: Kenan over him, and his own eyes in the steel ================= */
  const KP = [548, 1640, 3.7], BY = 1330, BS = 5.2, BH = 55;
  function s6(t) {
    const tk = Math.min(t, c.fz2) + Math.max(0, t - c.run2), q = sm(c.fz2, c.fz2 + 0.1, t) * (1 - sm(c.run2, c.run2 + 0.08, t)), C = [716, 868, 1.87];
    const kh = act(tk, { t: tk, turn: 0.1, open: 1.15, ps: 0.9, by: 4, ba: 20, m: "flat", lx: 0.55, ly: 0.1, well: 0.95, flush: 0.2 }, [[LS("l9") + 0.3, { lx: 0.3, ly: 0.35, by: 6 }], [W.LINES.l9.words[2] - 0.04, { lx: 0.8, ly: 0, ba: 28, by: 11, open: 1.35 }]]); talk(kh, tk, "l9", "open", 0.08, 0.5); kh.tear = 0.9 * clamp((tk - LS("l9") - 0.5) / 0.8);
    const P = act(tk, { hr: 9, hy: 0 }, [[LS("l9") + 0.25, { hr: 12 }], [W.LINES.l9.words[2] - 0.04, { hr: 5 }]]), inn = S(t - c.pov, 13, 0.74), y = BY + 620 * (1 - inn) + 3 * breath(tk), [X, Y, K] = KP, hx = 196, S0 = [X - 44 * K, Y - 92 * K];
    let s = g(at(X, Y, 0, K), FO.fig(L.kenan, { legs: "stand", head: kh, hr: P.hr, hx: 6, rr: 22, aR: null, aL: null, hadd: cell(64, 14, -7, 1.02) }));
    /* the arm down to us, the razor across the picture */
    s += arm(S0, [hx - 20, y + 6], { s: 3.7, a: 58, b: 56, sk: L.kenan.skin, sl: L.kenan.shirt, short: 1, el: [-1, 0.35] }).s;
    const rzr = razor(hx + 48, y, 0, BS, { m: 1, hh: BH, len: 150, h: 58, hl: 120 }), x0 = hx + 48 + 40 * BS, x1 = hx + 48 + 148 * BS, y0 = y - BH * BS / 2 + 8, y1 = y + BH * BS * 0.24;
    s += rzr;
    const e = act(t, { t, foam: 1, open: 1.5, ps: 0.66, by: 7, ba: 18, lx: 0, ly: -0.1, m: "flat" }, [[c.pov + 0.34, { lx: -0.7, ly: -0.5 }], [LS("l9") + 0.55, { lx: 0.7, ly: -0.5 }], [c.fz2 - 0.02, { lx: -0.3, ly: -0.6, open: 1.6 }], [c.us, { lx: 0, ly: 0, open: 1.2, by: 1, ba: 8, ps: 0.95 }], [c.done, { lid: 0.42, by: -4, ba: 2, open: 1 }], [c.run2, { lid: 0, open: 1.7, by: 9, ba: 22, ps: 0.55, lx: 0.3, ly: -0.5 }]]); e.open *= wink(t, [c.us + 0.5]);
    s += `<clipPath id="stl"><path d="M${f(x0)} ${f(y0)} H${f(x1)} V${f(y1)} H${f(x0)}Z"/></clipPath><g clip-path="url(#stl)">` + rect(x0, y0, x1 - x0, y1 - y0, "#B9C6CF") + g(at((x0 + x1) / 2 - 8, y + 42, 0, 5.1, 5.1), FA.head(L.haris, e)) + rect(x0, y0, x1 - x0, y1 - y0, "rgba(168,190,206,.22)") + path(`M${f(x0 + 40)} ${f(y1)} L${f(x0 + 130)} ${f(y0)} h46 L${f(x0 + 86)} ${f(y1)}Z M${f(x1 - 88)} ${f(y1)} L${f(x1 + 2)} ${f(y0)} h20 L${f(x1 - 68)} ${f(y1)}Z`, "rgba(255,255,255,.34)") + `</g>` + rect(x0 - 2, y0 - 7, x1 - x0 + 6, 9, "#FFFFFF", 4);
    const fist = hand("fist", hx + 4, y + 4, -90, 4.3, L.kenan.skin, { cont: 1, m: 1 });
    const gx = clamp((t - c.pov - 0.12) / 0.4), gl = gx > 0 && gx < 1 ? star(lerp(x0, x1 - 20, gx), y0 + 6, 70 * sin(gx * PI), 1) : "";
    HD.kenan = [X + 10, Y - 268 * K]; HD.haris = [(x0 + x1) / 2, y0 + 30];
    /* only his eyes stay in colour while time stands still */
    return { C, grey: q, s: gz(s.slice(0, s.indexOf('<clipPath id="stl">')), q) + s.slice(s.indexOf('<clipPath id="stl">')) + gz(fist, q) + gl + rect(0, 0, 1080, 1920, "url(#vg)"), };
  }

  /* ================= SHOT 7: "Nema.": the whole shop has been listening ================= */
  const MEN = [["dino", 176, 1200, 1.68, 1], ["mirza", 566, 1092, 1.58, 1], ["edin", 938, 1180, 1.66, -1]];
  const men = (t, fn) => MEN.map(([n, x, y, k, d], i) => { const o = fn(n, d, i); HD0[n] = [x + (o.x || 0) + 190 * k * sin((o.lean || 0) * PI / 180), y - 262 * k]; return g(at(x + (o.x || 0), y + (o.y || 0), 0, k), FO.fig(L[n], { legs: "stand", nl: 18, lean: o.lean, hr: o.hr, rl: o.sh, rr: o.sh, head: o.head, aL: o.aL || { h: [-52, 20], hand: "rest", el: [-1, 0.1], abs: 180 }, aR: o.aR || { h: [52, 20], hand: "rest", el: [1, 0.1], abs: 180 } })); }).join("");
  const HD0 = {}, C7 = [588, 900, 1.3];
  function s7(t) {
    const C = mixC(C7, [588, 906, 1.34], io(c.nema, c.again, t)), o = c.out;
    const back = men(t, (n, d, i) => { const dl = i * 0.05, a = act(t, { lean: 9 * d, hr: 8 * d, sh: 12, y: 0 }, [[o + dl, { lean: -2 * d, hr: -5 * d, sh: -7, y: 10 }]]); a.sh = lerp(12, -7, S(t - o - dl, 11, 0.7)); return { ...a, head: act(t, { t, open: 1.35, ps: 0.7, by: 9, ba: 16, m: "small", lx: 0.9 * d, ly: [0.1, 0, -0.1][i], turn: 0.3 * d }, [[o + dl, { open: 0, by: 3, ba: 12, m: "oh", mo: 0.3, turn: 0, up: 0.3 }], [o + dl + 0.75, { open: 1, m: "smile", ba: 4, up: 0, lx: 0.3 * d, ly: 0.1 }]]) }; });
    const h = act(t, { rise: 20, nl: 38, hr: -3, hx: -2 }, [[o, { rise: -30, nl: 22, hr: -9, hx: -10 }], [o + 1, { rise: -20, hr: -5 }]]); h.head = act(t, { t, foam: 1, open: 1.7, ps: 0.55, by: 13, ba: 22, m: "wob", lx: 0.8, ly: -0.6, up: 0.2 }, [[o, { open: 0, by: 5, ba: 14, m: "oh", mo: 0.45, up: 0.25, lx: 0, ly: 0 }], [o + 0.85, { m: "smile", ba: 6 }]]);
    const kh = act(t, { t, turn: 0.05, open: 1.5, ps: 0.75, by: 11, ba: 26, m: "small", lx: 0.8, ly: 0, well: 0.9, flush: 0.2 }, [[o - 0.04, { open: 0, by: 6, ba: 18, m: "oh", mo: 0.25, up: 0.2 }], [o + 0.6, { open: 1.05, m: "smile", mw: 1.2, ba: 12, up: 0, well: 0.5, lx: 0.5, ly: 0.2 }]]);
    const k = act(t, { hr: 8, lean: 0, x: 0 }, [[o, { hr: 15, lean: 3, x: 8 }]]), e = S(t - o, 10, 0.72), ty = throat({ rise: 20, nl: 38 });
    return { C, s: duo(C, h, { ...k, head: kh, rz: [lerp(598, 690, e), lerp(ty + 20, 1092, e), lerp(-2, 46, e)], rfoam: 0.5, rh: 66 }, t, { back }) };
  }
  /* ================= SHOT 8: "Gdje smo ono stali?" … and it rings again ================= */
  const C8 = [596, 896, 1.27];
  function s8(t) {
    const C = hit(mixC(C8, [600, 896, 1.33], io(c.ring2, c.all, t)), t, c.all, 14), R = c.ring2, a = c.all, see = c.see;
    const back = men(t, (n, d, i) => { const dl = i * 0.03, p = act(t, { lean: 1.5 * d, hr: 2 * d, y: 6, x: 0 }, [[see + dl, { lean: 5 * d, hr: 5 * d, y: 0 }], [a - 0.14, { lean: 1 * d, y: 8 }], [a - 0.02 + dl, { lean: 13 * d, hr: 2 * d, y: -14, x: i === 1 ? 14 : 20 * d }]]), up = S(t - a + 0.04 - dl, 15, 0.62); const head = act(t, { t, open: 0.95, by: 3, m: "smile", lx: -0.3 * d, ly: 0.3, lid: 0.1 }, [[see + dl, { lx: 0.9 * d, ly: [0.6, 0.9, 0.9][i], open: 1.55, ps: 0.65, by: 12, ba: 8, lid: 0, m: "small", turn: 0.25 * d }], [a - 0.02, { open: 1.5, by: 7, ba: -6, m: "howl", mo: 0.5, flush: 0.35 }]]); talk(head, t, "l14", "howl", 0.3, 0.72); if (t > LE("l14") - 0.05) { head.m = "howl"; head.mo = 0.4; }
      const w = d > 0 ? { aR: i === 1 ? undefined : { h: [lerp(52, 108, up), lerp(20, -112, up)], hand: up > 0.4 ? "open" : "rest", el: [0.6, 1], abs: lerp(180, 62, up), cont: 1 } } : { aL: { h: [lerp(-52, -88, up), lerp(20, -140, up)], hand: up > 0.4 ? "open" : "rest", el: [-1, 0.6], abs: lerp(180, -40, up), cont: 1, m: 1 } }; return { ...p, head, ...w }; });
    const h = act(t, { rise: -6, nl: 30, hr: -3, hx: 0 }, [[see, { rise: 14, nl: 36, hr: 2 }], [a - 0.14, { rise: 2 }], [a - 0.02, { rise: 30, nl: 38, hr: 5, hx: 6 }]]); h.rise += breath(t) * (t < R ? 1 : 0.3);
    h.head = act(t, { t, foam: 1, open: 0, m: "smile", mw: 1.05, by: 4, up: 0.28 }, [[R + 0.08, { m: "flat", by: 2 }], [see, { open: 1.75, ps: 0.55, by: 13, ba: 16, lx: 0.95, ly: 0.35, m: "wob", up: 0.1 }], [a - 0.02, { turn: 0.3, open: 1.6, by: 8, ba: -6, m: "howl", mo: 0.6, flush: 0.35 }]]); talk(h.head, t, "l14", "howl", 0.35, 0.8); if (t > LE("l14") - 0.05) { h.head.m = "howl"; h.head.mo = 0.5; }
    const kh = act(t, { t, turn: -0.3, open: 1, lid: 0.1, by: 4, ba: 2, m: "smile", lx: -0.6, ly: 0.7, flush: 0.1 }, [[R + 0.14, { turn: 0.3, lx: 0.75, ly: 0.65, lid: 0, by: 9, open: 1.15 }], [a + 0.04, { turn: 0, lx: -0.5, ly: 0.1, open: 1.75, ps: 0.55, by: 14, ba: 12, m: "oh", mo: 0.3 }]]); talk(kh, t, "l13", "open", 0.12, 0.6); kh.open *= wink(t, [c.again + 0.5]);
    const k = act(t, { hr: 11, lean: 0, x: 0 }, [[R + 0.1, { hr: 5 }], [a, { hr: 13, lean: 5, x: 16 }]]), e = S(t - c.again - 0.12, 11, 0.8), ty = throat({ rise: 0, nl: 30 }), go = t > c.again + 0.6 && t < R ? 1 : 0, ox = 14 * S(t - a, 14, 0.6);
    const ph = S(t - R + 0.02, 13, 0.7), P = phoneF(806 + ox * 0.5, lerp(1640, 1118, ph), 0.82, lerp(14, -5, ph) + 6 * S(t - a, 16, 0.5), t, R, 0);
    /* his hand out of the cape: no! */
    const rch = S(t - a + 0.05, 15, 0.62); if (rch > 0.01) h.aR = { h: [lerp(90, 132, rch), lerp(-40, -84, rch)], hand: "open", abs: lerp(60, 64, rch), el: [0.8, 1], hs: 1.2 };
    return { C, s: duo(C, h, { ...k, call: 0, aR: ph > 0.01 ? null : undefined, head: kh, rz: [lerp(700, 594, e) + ox * 1.4, lerp(1092, ty + 24, e) - 26 * go * stroke(t - c.again - 0.6), lerp(46, 2, e) + 8 * S(t - a, 14, 0.6)], rfoam: 0.7, rh: 66 }, t, { back, top: ph > 0.01 ? phoneArm(KX + k.x, KY, P.wrist) + P.s : "" }) };
  }

  const shots = [[0, s1], [c.two, s23], [c.walk, s4], [c.land, s5], [c.pov, s6], [c.nema, s7], [c.again, s8]];
  const scene = (t) => { let fn = shots[0][1]; for (const [a, q] of shots) if (t >= a - 1e-6) fn = q; return fn(t); };
  /* the grey of a world that stands still: q 0 … 1 */
  const MAT = (q) => { const r = 0.24, g1 = 0.6, b = 0.16, k = 0.92 * q, lum = 1 - 0.1 * q, m = (c0, tint) => [0, 1, 2].map((i) => (((i === c0 ? 1 - k : 0) + k * [r, g1, b][i]) * lum * tint).toFixed(4)).join(" ") + " 0 0"; return [m(0, 1 - 0.08 * q), m(1, 1), m(2, 1 + 0.12 * q), "0 0 0 1 0"].join(" "); };
  let lastC = "", lastQ = -1;
  function draw(t) {
    D.reset(); const o = scene(t), rm = byId("rm"), rf = byId("rmF"), q = o.grey || 0; byId("dy").innerHTML = o.s; rm.style.display = o.C ? "" : "none"; if (o.C) { const k = tr(o.C); if (k !== lastC) { rm.setAttribute("transform", k); lastC = k; } W.poseClock("ck", ...RM.CLK.slice(0, 2), 300); }
    if (q !== lastQ) { byId("gzM").setAttribute("values", MAT(q)); if (q > 0.01) rf.setAttribute("filter", "url(#gz)"); else rf.removeAttribute("filter"); lastQ = q; }
  }
  const CX = W.cam(540, 960, 1), HH = (n) => () => ({ Zl: 1000, x: HD[n][0], y: HD[n][1], C: CX });
  return {
    sets: [["all"]], shot: () => ({ s: "all", C: CX, noBlur: 1 }), pose: { all: (t) => draw(t) }, sharp: [[0, 999]],
    heads: { kenan: HH("kenan"), haris: HH("haris"), dino: HH("dino"), mirza: HH("mirza"), selma: HH("selma") },
    bubbles: [
      { who: "kenan", a: -0.3, b: LE("l1") + 0.08, lines: ["Samo da se", "javim, cura."], cx: 700, top: 420, tl: 60 },
      { who: "selma", a: LS("l2"), b: LE("l2") + 0.06, lines: ["Hej… moramo", "razgovarat."], cx: 740, top: 420, tl: 84, phone: 1 },
      { who: "selma", a: LS("l3"), b: c.fz, lines: ["Mislim da ovo", "više ne ide."], cx: 740, top: 420, tl: 84, phone: 1 },
      { who: "haris", a: LS("l4"), b: LE("l4") + 0.06, lines: ["Je l' ovaj", "ozbiljan?!"], cx: 360, top: 430, tl: 90 },
      { who: "haris", a: LS("l5"), b: c.girl - 0.06, lines: ["Meni britva", "na vratu,"], cx: 400, top: 430, tl: 90 },
      { who: "haris", a: c.girl - 0.02, b: c.walk, lines: ["a njega cura", "OSTAVLJA?!"], cx: 400, top: 430, tl: 90 },
      { who: "haris", a: LS("l6"), b: LE("l6") + 0.3, lines: ["Ja odoh."], cx: 420, top: 560, tl: 90 },
      { who: "kenan", a: LS("l7"), b: LE("l7") + 0.04, lines: ["KAKO NE", "IDE?!"], cx: 560, top: 420, burst: 1, kk: 0.86 },
      { who: "kenan", a: LS("l8"), b: W.LINES.l8.words[3] - 0.06, lines: ["Pet godina,", "Selma!"], cx: 690, top: 420, tl: 60 },
      { who: "kenan", a: W.LINES.l8.words[3] - 0.02, b: LE("l8") + 0.16, lines: ["PET", "GODINA!"], cx: 620, top: 420, burst: 1, kk: 0.86 },
      { who: "kenan", a: LS("l9"), b: c.fz2, lines: ["Ima neko… drugi?"], cx: 540, top: 430, tl: 60 },
      { who: "haris", a: LS("l10"), b: c.done - 0.04, lines: ["Ako kaže da ima…"], cx: 590, top: 1040, tl: 60 },
      { who: "haris", a: c.done, b: LE("l10") + 0.14, lines: ["gotov sam."], cx: 620, top: 1040, tl: 60 },
      { who: "selma", a: LS("l11"), b: LE("l11") + 0.3, lines: ["Nema."], cx: 800, top: 430, tl: 84, phone: 1 },
      { who: "selma", a: LS("l12"), b: LE("l12") + 0.06, lines: ["Zovem te", "za minut."], cx: 790, top: 420, tl: 84, phone: 1 },
      { who: "kenan", a: LS("l13"), b: LE("l13") + 0.08, lines: ["Gdje smo", "ono stali?"], cx: 690, top: 420, tl: 60 },
      { who: "haris", a: LS("l14"), b: c.cta + 0.3, lines: ["NE JAVLJAJ", "SE!"], cx: 470, top: 420, burst: 1, kk: 1.02 },
    ],
  };
};
