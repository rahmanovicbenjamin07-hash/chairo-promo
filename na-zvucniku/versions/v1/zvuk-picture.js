/* episodes/zvuk-picture.js: the camera, THE MOVE (it rides with the sound: phone → ear → wall → cone → three faces → back), the golden sound, the bubbles. Z.picture = a pure function of t. Place and people: zvuk-room.js. */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, eo, e3, lerp, clamp, inW, cam, f1, byId, proj, sm } = W, M = window.PE(W), room = window.ROOM(W, M), { hp, bp, sm3, pulse } = M, w = (i, n) => LINES[i].words[n], { world, ZS, ZB, SPK, BZ } = room;
  W.near = 46;
  const SP = world(ZS, SPK[0], SPK[1] + 10), FACE = ["S", "D", "M"].map((n) => world(ZB, BZ.xs[n], BZ.Y));
  /* ================= the camera. x, y = a point of the Z 1000 plane, z = how deep it stands. Two splines through the room, no cut ================= */
  const zk = (k, Zr = 1000) => Zr - 1000 / k;
  /* C1 through all the keys: Hermite with the slopes of the neighbours; no overshoot where the direction turns (monotone) */
  const spline = (K) => { const n = K.length, m = K.map((_, i) => [1, 2, 3].map((q) => { if (i === 0 || i === n - 1) return 0; const a = (K[i][q] - K[i - 1][q]) / (K[i][0] - K[i - 1][0]), b = (K[i + 1][q] - K[i][q]) / (K[i + 1][0] - K[i][0]); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); }));
    return (t) => { if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (t > K[i + 1][0]) i++; const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u; return [1, 2, 3].map((q, j) => (2 * u3 - 3 * u2 + 1) * K[i][q] + (u3 - 2 * u2 + u) * h * m[i][j] + (-2 * u3 + 3 * u2) * K[i + 1][q] + (u3 - u2) * h * m[i + 1][j]); }; };
  const PH = [room.P0[0] + 3, room.P0[1] - 40], D = c.hit - c.go, g = (u) => c.go + u * D;
  const RIDE = spline([[c.go - 0.02, PH[0], PH[1], zk(4.5)], [g(0.3), 206, 1330, 712], [g(0.52), 158, 1090, 850], [g(0.74), 124, 640, 985], [g(0.97), SP[0], SP[1] + 40, zk(2.5, ZS)], [c.kick, SP[0], SP[1] + 40, zk(2.62, ZS)], [c.f1, FACE[0][0] + 26, FACE[0][1] - 40, zk(1.95, ZB)], [c.f2, FACE[1][0], FACE[1][1] - 40, zk(1.95, ZB)], [c.f3, FACE[2][0] - 24, FACE[2][1] - 40, zk(1.95, ZB)], [c.bk1, 540, 960, 0]]);
  /* the quiet shots: [t, [x, y, k], duration] */
  const CAM = [[0, [540, 960, 1]], [c.pause + 0.1, [500, 1030, 1.12], 0.7], [c.zoom, [PH[0], PH[1], 4.5], c.play - 0.16 - c.zoom], [c.bk1 - 0.3, [540, 960, 1], 0.02], [c.mic, [483, 1050, 1.22], 0.5], [c.micE - 0.12, [500, 1050, 1.13], 0.42], [c.g - 0.3, [520, 975, 1.04], 0.4], [c.g + 0.2, [506, 985, 1.11], c.d - c.g - 0.5, (x) => x], [c.d - 0.28, [524, 935, 1.08], 0.38], [c.thump - 0.06, [622, 862, 1.72], 0.34], [c.mic2 - 0.04, [480, 1062, 1.24], 0.42], [c.m - 0.4, [500, 975, 1.06], 0.42], [c.b2, [470, 960, 1.1], 1.6], [c.all - 0.06, [522, 985, 1.1], 0.12, eo]];
  function camQ(t) { const p = M.mv(t, CAM, sm3); return cam(p[0], p[1], p[2]); }
  function camA(t) {
    const hit = (t0, a, d = 0.3) => (t > t0 && t < t0 + d ? a * (1 - (t - t0) / d) * Math.sin((t - t0) * 58) : 0); let C;
    if (t >= c.go - 0.02 && t < c.bk1) { const p = RIDE(t); C = { x: p[0], y: p[1], z: p[2], r: 0 }; } else C = camQ(t);
    return { ...C, x: C.x + hit(c.hit, 7), y: C.y + hit(c.hit, 9) + hit(c.got, 4) + hit(c.all, 12) + hit(c.thump, 6) };
  }
  const shot = (t) => ({ s: "room", C: camA(t), noBlur: true });

  /* ================= the sound you can see: gold. In THE MOVE three arcs fly ahead of the camera, a fading line behind them; out of the cone rings run over the bench ================= */
  const GOLD = "#E7C266", INK = "#141414", NS = "http://www.w3.org/2000/svg"; let sv, el = {};
  const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); (p || sv).appendChild(e); return e; }, set = (e, k, v) => { const key = "__" + k; if (e[key] !== v) { e[key] = v; e.setAttribute(k, v); if (e.__u) e.__u.setAttribute(k, k === "stroke-width" ? +v + clamp(v * 0.55, 6, 12) : v); } };
  /* its way through the room: [share, x, y, Z] on the Z 1000 plane's numbers */
  const WAY = spline([[0, PH[0], PH[1] - 30, 1000], [0.2, 208, 1400, 990], [0.34, 196, 1268, 985], [0.52, 150, 1000, 1100], [0.74, 112, 560, 1330], [1, SP[0], SP[1], ZS - 8]]), gone = (t) => clamp((t - c.play - 0.06) / (c.hit - 0.05 - c.play - 0.06));
  const pt = (u, C) => { const p = WAY(u), k = 1000 / (p[2] - C.z); return { x: 540 + k * (p[0] - C.x), y: 960 + k * (p[1] - C.y), k, ok: p[2] - C.z > 30 }; };
  const LAP = spline([[0, 392, 1640, 1000], [0.16, 300, 1590, 1000], [0.36, 222, 1330, 1000], [0.72, 128, 760, 1330], [1, SP[0], SP[1] + 30, ZS - 8]]), pt2 = (u, C) => { const p = LAP(u), k = 1000 / (p[2] - C.z); return { x: 540 + k * (p[0] - C.x), y: 960 + k * (p[1] - C.y) }; };
  function sound(t, C) {
    const on = t > c.play + 0.06 && t < c.hit - 0.02; set(el.ride, "opacity", on ? 1 : 0);
    if (on) { const s = gone(t); let d = ""; const N = 16, tail = 0.26; for (let i = 0; i <= N; i++) { const u = s - tail * (1 - i / N); if (u < 0) continue; const p = pt(u, C); if (!p.ok) { d = ""; continue; } d += `${d ? "L" : "M"}${f1(p.x)} ${f1(p.y)} `; } const hd = pt(s, C), kk = clamp(hd.k / 3.4, 0.5, 1.5); set(el.tail, "d", d || "M0 0"); set(el.tail, "stroke-width", f1(20 * kk));
      for (let i = 0; i < 3; i++) { const u = clamp(s + 0.012 + i * 0.03), p = pt(u, C), q = pt(clamp(u - 0.03), C), a = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI || -90, r = (58 + i * 50) * kk; set(el.arc[i], "d", `M${f1(r * Math.cos(-0.82))} ${f1(r * Math.sin(-0.82))} A${f1(r)} ${f1(r)} 0 0 1 ${f1(r * Math.cos(0.82))} ${f1(r * Math.sin(0.82))}`); set(el.arc[i], "transform", `translate(${f1(hd.x)} ${f1(hd.y)}) rotate(${f1(a)})`); set(el.arc[i], "stroke-width", f1(25 * kk)); } }
    /* rings: [start, speed]; the front on the bench plane passes the faces exactly when the camera is there */
    const P = proj(ZS, SP[0], SP[1], C), kS = 1000 / (ZS - C.z), front = (q) => FACE[0][0] + ((q - c.f1) / (c.f3 - c.f1)) * (FACE[2][0] - FACE[0][0]);
    el.ring.forEach((e, i) => { const t0 = c.hit + i * 0.13, v = t - t0, big = t < c.bk1 && t > c.hit; if (!big || v < 0) return set(e, "opacity", 0); const near = clamp(v / (c.kick - c.hit)), x = front(t - i * 0.13), F = proj(ZB, Math.max(x, SP[0]), FACE[0][1] - 20, C), R0 = (70 + 190 * near) * kS, r = t - i * 0.13 > c.kick ? Math.max(R0, Math.hypot(F[0] - P[0], F[1] - P[1])) : R0, o = (i ? 0.72 - 0.2 * i : 0.95) * (1 - E(c.f3 + 0.1, c.bk1, t)); set(e, "opacity", +o.toFixed(3)); set(e, "d", `M${f1(P[0] + r * Math.cos(-1.25))} ${f1(P[1] + r * Math.sin(-1.25))} A${f1(r)} ${f1(r)} 0 0 1 ${f1(P[0] + r * Math.cos(2))} ${f1(P[1] + r * Math.sin(2))}`); set(e, "stroke-width", f1(clamp(13 * kS, 12, 30) * (1 - 0.16 * i))); });
    /* it hits a head: three short strokes on the side it comes from */
    const S0 = t > c.f1 - 0.05 && t < c.f3 + 0.3 ? room.st(t) : null; el.imp.forEach((e, i) => { const v = (t - [c.f1, c.f2, c.f3][i]) / 0.26; if (!S0 || v < 0 || v > 1) return set(e, "opacity", 0); const q = proj(ZB, ...world(ZB, ...hp([S0.S, S0.D, S0.M][i], 80, 90)), C), R = BZ.s * (1000 / (ZB - C.z)) * 1.3; let d = ""; for (const a of [-2.95, -2.6, -2.25]) { const r0 = (76 + 26 * eo(v)) * R, r1 = r0 + 34 * R * (1 - v * 0.7); d += `M${f1(q[0] + r0 * Math.cos(a))} ${f1(q[1] + r0 * Math.sin(a))} L${f1(q[0] + r1 * Math.cos(a))} ${f1(q[1] + r1 * Math.sin(a))} `; } set(e, "d", d); set(e, "stroke-width", f1(13 * (1 - 0.5 * v))); set(e, "opacity", +(1 - v * v).toFixed(3)); });
    /* THE ECHO: the same way once more, slowly, while his eyes walk along it: lap, earbud, wall, speaker */
    const eo2 = t > c.e1 && t < c.got + 0.1; set(el.echo, "opacity", eo2 ? +(1 - E(c.got - 0.05, c.got + 0.1, t)).toFixed(3) : 0);
    if (eo2) { const s = M.mv(t, [[c.e1, [0.02]], [c.e1 + 0.02, [0.12], 0.4], [c.e2, [0.34], 0.42], [c.e3, [0.72], 0.44], [c.e4, [1], 0.34]], sm3)[0]; let d = ""; for (let i = 0; i <= 24; i++) { const u = s * (i / 24), q = pt2(u, C); d += `${i ? "L" : "M"}${f1(q.x)} ${f1(q.y)} `; } set(el.etail, "d", d); const a0 = pt2(clamp(s - 0.03), C), h = pt2(clamp(s + 0.001), C), an = (Math.atan2(h.y - a0.y, h.x - a0.x) * 180) / Math.PI; el.earc.forEach((e, i) => { const r = 26 + i * 22; set(e, "d", `M${f1(r * Math.cos(-0.82))} ${f1(r * Math.sin(-0.82))} A${r} ${r} 0 0 1 ${f1(r * Math.cos(0.82))} ${f1(r * Math.sin(0.82))}`); set(e, "transform", `translate(${f1(h.x)} ${f1(h.y)}) rotate(${f1(an)})`); set(e, "stroke-width", 11); }); }
    /* later, in the whole picture: short arcs out of the cone while it speaks or plays */
    const talk = (room.spoken(t) && t > c.bk1 - 0.3) || (room.playing(t)) ? 1 : 0;
    el.wav.forEach((e, i) => { const u = (((t * 1.9 + i / 3) % 1) + 1) % 1, side = i < 3 ? 1 : -1, r = (112 + 74 * u) * kS * 1.44, a = 0.5, m = side > 0 ? 0 : Math.PI; set(e, "opacity", talk ? +(0.95 * Math.sin(Math.PI * clamp(u * 1.02))).toFixed(3) : 0); if (talk) { set(e, "d", `M${f1(P[0] + r * Math.cos(m - a))} ${f1(P[1] + r * Math.sin(m - a))} A${f1(r)} ${f1(r)} 0 0 1 ${f1(P[0] + r * Math.cos(m + a))} ${f1(P[1] + r * Math.sin(m + a))}`); set(e, "stroke-width", f1(9 * kS * 1.44)); } });
  }
  /* ================= a line out of the speaker: a GOLD bubble, a zigzag tail into the cone, on top a black tag with the sender's name and a playing bar ================= */
  const SB = (id, who, lines, a, b, x, top, o = {}) => ({ id, who, lines, a, b, x, top, fs: 56, ...o });
  const SBS = [
    SB("m1", "Mama", ["SINE!"], c.hit - 0.02, c.kick + 0.12, null, 1330, { fs: 120, up: 1 }), SB("m1", "Mama", ["Jesi li obuk'o", "tople gaće?"], w("m1", 1) - 0.04, LE("m1") + 0.1, 388, 384),
    SB("g1", "Ljubav", ["Nisam ljuta."], LS("g1") - 0.04, w("g1", 2) - 0.05, 400, 420), SB("g1", "Ljubav", ["Ali opet si plakao", "na crtanom."], w("g1", 2) - 0.04, LE("g1") + 0.1, 400, 384),
    SB("d1", "Dino", ["Brate, ona frizura", "od Kenana…"], LS("d1") - 0.04, w("d1", 5) - 0.05, 400, 384), SB("d1", "Dino", ["k'o da te krava", "lizala!"], w("d1", 5) - 0.04, LE("d1") + 0.12, 400, 384),
    SB("m2", "Mama", ["Sine, nisam", "te čula."], LS("m2") - 0.04, w("m2", 4) - 0.05, 400, 384), SB("m2", "Mama", ["Što šapućeš?"], w("m2", 4) - 0.04, w("m2", 6) - 0.05, 400, 420), SB("m2", "Mama", ["Ima l' koga", "kod tebe?"], w("m2", 6) - 0.04, LE("m2") + 0.12, 400, 384), SB("m3", "Mama", ["Sine?"], LS("m3") - 0.03, LE("m3") - 0.02, 400, 404, { fs: 72 }),
  ];
  const back = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function spk(t, C) {
    const B = SBS.find((q) => t >= q.a && t < q.b); set(el.sb, "opacity", B ? 1 : 0); if (!B) return;
    if (!B.w) { let fs = B.fs; for (;;) { el.tx.forEach((e, i) => { e.setAttribute("font-size", fs); e.textContent = B.lines[i] || ""; }); B.w = Math.max(...el.tx.map((e) => e.getComputedTextLength())); if (!B.x || B.x + B.w + 72 <= 894 || fs < 40) break; fs -= 1; } B.fs = fs; }
    const fs = B.fs, lh = fs * 1.17, n = B.lines.length, W0 = B.w + 72, H0 = n * lh + 44, L = B.x || 540 - W0 / 2, R = L + W0, T = B.top, Bm = T + H0, r = 30, cx = (L + R) / 2, hot = 2 * Math.sin(t * 46);
    const P = proj(ZS, SP[0], SP[1] + 20, C); let d, ax, ay;
    /* the lightning tail: out of the left edge (or the top, close up) into the cone */
    if (B.up) { const tx = P[0], ty = Math.max(P[1] + 190, T - 190); d = `M${f1(L + r)} ${T} H${f1(cx - 64)} L${f1(tx - 46)} ${f1((T + ty) / 2 + 10)} L${f1(tx - 4)} ${f1((T + ty) / 2 - 4)} L${f1(tx - 16)} ${f1(ty)} L${f1(tx + 52)} ${f1((T + ty) / 2 - 30)} L${f1(tx + 14)} ${f1((T + ty) / 2 - 12)} L${f1(cx + 44)} ${T} H${f1(R - r)} Q${f1(R)} ${T} ${f1(R)} ${T + r} V${f1(Bm - r)} Q${f1(R)} ${f1(Bm)} ${f1(R - r)} ${f1(Bm)} H${f1(L + r)} Q${f1(L)} ${f1(Bm)} ${f1(L)} ${f1(Bm - r)} V${T + r} Q${f1(L)} ${T} ${f1(L + r)} ${T}Z`; ax = tx; ay = ty; }
    else { const my = clamp(P[1], T + 62, Bm - 44), tx = clamp(P[0] + 44, 132, L - 60), ty = clamp(P[1] + 6, T - 20, Bm + 140), mx = lerp(L, tx, 0.5), yy = (my + ty) / 2; d = `M${f1(L + r)} ${T} H${f1(R - r)} Q${f1(R)} ${T} ${f1(R)} ${T + r} V${f1(Bm - r)} Q${f1(R)} ${f1(Bm)} ${f1(R - r)} ${f1(Bm)} H${f1(L + r)} Q${f1(L)} ${f1(Bm)} ${f1(L)} ${f1(Bm - r)} V${f1(my + 24)} L${f1(mx - 4)} ${f1(yy + 26)} L${f1(mx + 6)} ${f1(yy + 6)} L${f1(tx)} ${f1(ty)} L${f1(mx + 16)} ${f1(yy - 24)} L${f1(mx + 6)} ${f1(yy - 4)} L${f1(L)} ${f1(my - 22)} V${T + r} Q${f1(L)} ${T} ${f1(L + r)} ${T}Z`; ax = tx; ay = ty; }
    set(el.sp, "d", d); el.tx.forEach((e, i) => { const s = B.lines[i] || ""; if (e.textContent !== s) e.textContent = s; e.setAttribute("font-size", fs); e.setAttribute("x", f1(cx)); e.setAttribute("y", f1(T + 22 + fs * 0.92 + i * lh)); });
    const sc = Math.max(0.01, back(clamp((t - B.a) / 0.12 + 0.2))) * (1 + 0.006 * hot * (t < B.b - 0.15 ? 1 : 0)); set(el.sb, "transform", `translate(${f1(ax)} ${f1(ay)}) scale(${sc.toFixed(4)}) translate(${f1(-ax)} ${f1(-ay)})`);
    /* the tag: ▶ name ▮▮▮▮▮ */
    if (!B.nw) { el.nm.textContent = B.who; B.nw = el.nm.getComputedTextLength(); } if (el.nm.textContent !== B.who) el.nm.textContent = B.who; const tw = B.nw + 142, tx0 = B.up ? L + 10 : L + 22, ty0 = B.up ? Bm - 8 : T - 43; set(el.tag, "transform", `translate(${f1(tx0)} ${f1(ty0)})`); set(el.tb, "width", f1(tw)); el.bar.forEach((e, i) => { const h = 7 + 19 * Math.abs(Math.sin(t * (13 + i * 2.3) + i * 1.9)) * (t < B.b - 0.12 ? 1 : 0.2); set(e, "x", f1(B.nw + 62 + i * 12.5)); set(e, "y", f1(25 - h / 2)); set(e, "height", f1(h)); });
  }

  /* ================= bubbles of the people: px on the screen, dead still ================= */
  const L = (id, who, lines, cx0, top, kk = 0.9, o = {}) => ({ who, a: LS(id) - 0.04, b: LE(id) + 0.07, lines, cx: cx0, top, kk, ...o });
  const bubbles = [
    L("l1", "D", ["Harise,", "gasi tu muziku!"], 640, 378, 0.95, { b: LE("l1") + 0.03 }),
    L("l2", "H", ["Evo!"], 400, 900, 1, { b: w("l2", 1) - 0.05 }), L("l2", "H", ["Imam nove", "slušalice."], 400, 850, 0.95, { a: w("l2", 1) - 0.04, b: w("l2", 4) - 0.05 }), L("l2", "HZ", ["Dvanaest", "maraka!"], 330, 318, 0.95, { a: w("l2", 4) - 0.04, b: LE("l2") + 0.02 }),
    L("l3", "H", ["Kakav ZVUK!"], 400, 905, 1.02), L("l4", "H", ["Jesam, mama."], 400, 850, 0.9, { b: w("l4", 2) - 0.05 }), L("l4", "H", ["One s", "medvjedićima."], 400, 790, 0.88, { a: w("l4", 2) - 0.04 }),
    L("l5", "K", ["Harise…"], 800, 1352, 0.9, { tl: 150 }), L("l6", "H", ["NE ČUJEM!"], 344, 880, 0.98),
    L("l7", "D", ["To nije moj glas."], 470, 500, 0.92), L("l8", "H", ["Znam."], 360, 792, 0.9, { b: w("l8", 1) - 0.05 }), L("l8", "H", ["Ali ne smijem", "mu reć."], 352, 742, 0.86, { a: w("l8", 1) - 0.04 }),
    L("s1", "ALL", ["JESI LI OBUK'O", "TOPLE GAĆE?!"], 530, 292, 0.98, { burst: 1, a: c.all - 0.02, b: LE("s1") + 0.3 }),
  ];
  const at = (f) => (t) => { const [x, y] = f(room.st(t)); return { Zl: 1000, x, y, C: camA(t) }; }, atB = (n, px, py) => (t) => { const [x, y] = world(ZB, ...hp(room.st(t)[n], px, py)); return { Zl: ZB, x, y, C: camA(t) }; };
  const heads = { H: at((s) => hp(s.H, 84, 6)), HZ: (t) => ({ Zl: 1000, x: 900, y: 700, C: cam(540, 960, 1) }), D: atB("D", 80, 34), K: at((s) => hp(s.K, 84, 158)), ALL: atB("D", 80, 60) };
  window.__ride = (t) => { const q = t * (window.Z.T.speed || 1); return (q > c.zoom && q < c.bk1) || (q > c.thump - 0.06 && q < c.mic2 + 0.38); };   /* tools/safe.cjs: the close shots (THE MOVE; Dino on the floor, where phone and speaker are out of the picture) do not count */
  function init() {
    byId("glwrap").style.background = "#E4D0A6"; const host = byId("wipe"); host.style.visibility = "visible"; sv = document.createElementNS(NS, "svg"); sv.setAttribute("width", 1080); sv.setAttribute("height", 1920); sv.setAttribute("viewBox", "0 0 1080 1920"); sv.style.cssText = "position:absolute;left:0;top:0;overflow:visible"; host.appendChild(sv);
    const gold = { fill: "none", stroke: GOLD, "stroke-linecap": "round", "stroke-linejoin": "round" }, two = (p) => { const u = mk("path", { ...gold, stroke: INK }, p), e = mk("path", gold, p); e.__u = u; return e; };
    const gl = mk("g", { filter: "none" }); const scr = byId("scrR"); el.wav = Array.from({ length: 6 }, () => two(scr)); el.ring = [2, 1, 0].map(() => two(scr)).reverse(); el.imp = [0, 1, 2].map(() => two(gl)); el.ride = mk("g", { opacity: 0 }); el.tail = mk("path", { ...gold, opacity: 0.8 }, el.ride); el.arc = [0, 1, 2].map(() => two(el.ride)); el.echo = mk("g", { opacity: 0 }); el.etail = mk("path", { ...gold, "stroke-width": 11, "stroke-dasharray": "2 24" }, el.echo); el.earc = [0, 1, 2].map(() => two(el.echo));
    el.sb = mk("g", { id: "sbG", opacity: 0 }); el.sp = mk("path", { id: "sbP", fill: GOLD, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, el.sb); const F = { "font-family": "Plus Jakarta Sans", "font-weight": 800 }; el.tx = [0, 1].map((i) => mk("text", { ...F, id: "sbT" + i, fill: INK, "text-anchor": "middle", "letter-spacing": -0.5 }, el.sb));
    el.tag = mk("g", {}, el.sb); el.tb = mk("rect", { x: 0, y: 0, height: 50, rx: 25, fill: INK }, el.tag); mk("path", { d: "M22 14 L40 25 L22 36Z", fill: GOLD, stroke: GOLD, "stroke-width": 3, "stroke-linejoin": "round" }, el.tag); el.nm = mk("text", { ...F, x: 52, y: 36, "font-size": 32, fill: "#FBF8F0" }, el.tag); el.bar = [0, 1, 2, 3, 4].map(() => mk("rect", { width: 7, rx: 3.5, fill: GOLD }, el.tag));
    (window.__frameHooks = window.__frameHooks || []).push((t) => { const C = camA(t); sound(t, C); spk(t, C); });
  }
  return { sets: [["room", {}]], shot, pose: { room: room.pose }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
