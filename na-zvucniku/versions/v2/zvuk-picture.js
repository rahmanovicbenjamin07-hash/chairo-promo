/* episodes/zvuk-picture.js: v2, the CUTS. A new picture about every two seconds: whole shop, close, phone, bench, over the shoulder, split screen. No flights, no Wi-Fi lines: the cone moves, a gold bubble comes out of it, that is all. Z.picture = a pure function of t. */
window.Z.picture = function (W) {
  const { c, LINES, LS, LE, E, eo, lerp, clamp, inW, cam, f1, byId, proj } = W, M = window.PE(W), room = window.ROOM(W, M), side = window.SIDE(W, M, room), { hp, sm3 } = M, w = (i, n) => LINES[i].words[n], { world, ZS, ZB, SPK, BZ } = room;
  W.near = 46; const SP = world(ZS, SPK[0], SPK[1] + 10);
  /* a shot on the bench's own plane: x, y in base px, k = against the base picture */
  const B = (x, y, k) => { const p = world(ZB, x, y); return { x: p[0], y: p[1], z: ZB - ZB / k, r: 0 }; }, C = (x, y, k) => cam(x, y, k), mix = W.mixC;
  /* [from, set, camera at the start, camera at the end, top half [set, a, b] ] : inside a shot one slow push */
  const SHOTS = [
    [0, "room", C(540, 960, 1), C(518, 985, 1.06)],
    [c.cutA, "room", C(366, 1330, 1.62), C(372, 1318, 1.78)],
    [c.cutTel, "ots", C(405, 800, 1.3), C(395, 740, 1.5)],
    [c.cutB, "room", B(474, 630, 1.2), B(466, 645, 1.26)],
    [c.cutB2, "room", B(578, 690, 1.3), B(578, 702, 1.4)],
    [c.cutC, "room", C(532, 1110, 1.2), C(530, 1115, 1.28)],
    [c.cutR, "ots", C(540, 960, 1), C(520, 925, 1.09)],
    [c.cutM, "room", C(540, 1010, 1.03), C(538, 1000, 1.08)],
    [c.cutG, "room", B(484, 742, 1.16), B(480, 752, 1.22), ["sofa", C(540, 480, 1), C(560, 470, 1.1)]],
    [c.cutD, "room", C(510, 905, 1.08), C(506, 900, 1.12)],
    [c.cow, "room", C(660, 958, 1.3), C(664, 958, 1.38), ["cow", C(540, 480, 1), C(520, 470, 1.08)]],
    [c.cutX, "room", C(578, 866, 1.56), C(576, 874, 1.7)],
    [c.cutR2, "ots", C(520, 925, 1.06), C(545, 905, 1.16)],
    [c.cutV, "room", C(540, 1170, 1.1), C(530, 1170, 1.18)],
    [c.cutL, "room", C(520, 985, 1.06), C(474, 1000, 1.2)],
    [c.cutS, "ots", C(390, 770, 1.34), C(390, 745, 1.5)],
    [c.cutF, "room", C(478, 1150, 1.46), C(470, 1180, 1.66)],
    [c.boom, "room", C(535, 985, 1.03), C(530, 1000, 1.12)],
  ];
  const at = (t) => { let i = SHOTS.length - 1; while (i && t < SHOTS[i][0]) i--; return i; };
  function shot(t) {
    const i = at(t), S = SHOTS[i], b = SHOTS[i + 1] ? SHOTS[i + 1][0] : c.cta + 2, q = sm3(clamp((t - S[0]) / (b - S[0]))) * 0.55 + 0.45 * clamp((t - S[0]) / (b - S[0])), hit = (t0, a, d = 0.3) => (t > t0 && t < t0 + d ? a * (1 - (t - t0) / d) * Math.sin((t - t0) * 58) : 0), A = mix(S[2], S[3], q);
    A.y += hit(c.hit, 12) + hit(c.thump, 9) + hit(c.boom, 12, 0.4); A.x += hit(c.hit, 8); if (room.playing(t)) { A.y += 5 * Math.abs(Math.cos((t * Math.PI) / 0.51)); } A.r = 0;
    const o = { s: S[1], C: A, noBlur: true }; if (S[4]) { const T = mix(S[4][1], S[4][2], q); T.r = 0; o.top = { s: S[4][0], C: T }; } return o;
  }
  const camOf = (t) => { const s = shot(t); return s.top ? { ...s.C, oy: 480 } : s.C; };

  /* ================= a line out of the speaker: a GOLD bubble, a zigzag tail into the cone, a black tag with the sender's name ================= */
  const GOLD = "#E7C266", INK = "#141414", NS = "http://www.w3.org/2000/svg"; let sv, el = {};
  const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); (p || sv).appendChild(e); return e; }, set = (e, k, v) => { const key = "__" + k; if (e[key] !== v) { e[key] = v; e.setAttribute(k, v); } };
  const SB = (id, who, lines, a, b, x, top, o = {}) => ({ id, who, lines, a, b, x, top, fs: 58, ...o });
  const SBS = [
    SB("m1", "Mama", ["SINE!"], c.hit - 0.02, w("m1", 1) - 0.05, 452, 420, { fs: 120 }), SB("m1", "Mama", ["Jesi li obuk'o", "tople gaće?"], w("m1", 1) - 0.04, LE("m1") + 0.1, 440, 440, { fs: 60 }),
    SB("g1", "Ljubav", ["Nisam ljuta."], LS("g1") - 0.04, w("g1", 2) - 0.05, 420, 920), SB("g1", "Ljubav", ["Ali opet si plakao", "na crtanom."], w("g1", 2) - 0.04, LE("g1") + 0.1, 420, 886),
    SB("d1", "Dino", ["Brate, ona frizura", "od Kenana…"], LS("d1") - 0.04, c.cow - 0.01, 390, 300), SB("d1", "Dino", ["k'o da te krava", "lizala!"], c.cow, c.cutX - 0.01, 330, 846, { free: 1 }),
    SB("g2", "Ljubav", ["Volim te,", "medo moj!"], LS("g2") - 0.03, c.cutS - 0.01, 400, 330, { fs: 66 }),
  ];
  const back = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function spk(t) {
    const Q = SBS.find((q) => t >= q.a && t < q.b); set(el.sb, "opacity", Q ? 1 : 0); if (!Q) return; const Cm = camOf(t);
    if (!Q.w) { let fs = Q.fs; for (;;) { el.tx.forEach((e, i) => { e.setAttribute("font-size", fs); e.textContent = Q.lines[i] || ""; }); Q.w = Math.max(...el.tx.map((e) => e.getComputedTextLength())); if (Q.x + Q.w + 72 <= 894 || fs < 40) break; fs -= 1; } Q.fs = fs; }
    const fs = Q.fs, lh = fs * 1.17, n = Q.lines.length, W0 = Q.w + 72, H0 = n * lh + 44, L = Q.x, R = L + W0, T = Q.top, Bm = T + H0, r = 30, cx = (L + R) / 2, hot = 2 * Math.sin(t * 46), P = Q.free ? [150, T + H0 / 2] : proj(ZS, SP[0], SP[1] + 20, Cm);
    const my = clamp(P[1], T + 62, Bm - 44), tx = clamp(P[0] + 44, 136, L - 60), ty = clamp(P[1] + 6, T - 60, Bm + 140), mx = lerp(L, tx, 0.5), yy = (my + ty) / 2, d = `M${f1(L + r)} ${T} H${f1(R - r)} Q${f1(R)} ${T} ${f1(R)} ${T + r} V${f1(Bm - r)} Q${f1(R)} ${f1(Bm)} ${f1(R - r)} ${f1(Bm)} H${f1(L + r)} Q${f1(L)} ${f1(Bm)} ${f1(L)} ${f1(Bm - r)} V${f1(my + 24)} L${f1(mx - 4)} ${f1(yy + 26)} L${f1(mx + 6)} ${f1(yy + 6)} L${f1(tx)} ${f1(ty)} L${f1(mx + 16)} ${f1(yy - 24)} L${f1(mx + 6)} ${f1(yy - 4)} L${f1(L)} ${f1(my - 22)} V${T + r} Q${f1(L)} ${T} ${f1(L + r)} ${T}Z`;
    set(el.sp, "d", d); el.tx.forEach((e, i) => { const s = Q.lines[i] || ""; if (e.textContent !== s) e.textContent = s; e.setAttribute("font-size", fs); e.setAttribute("x", f1(cx)); e.setAttribute("y", f1(T + 22 + fs * 0.92 + i * lh)); });
    const sc = Math.max(0.01, back(clamp((t - Q.a) / 0.12 + 0.2))) * (1 + 0.006 * hot * (t < Q.b - 0.15 ? 1 : 0)); set(el.sb, "transform", `translate(${f1(tx)} ${f1(ty)}) scale(${sc.toFixed(4)}) translate(${f1(-tx)} ${f1(-ty)})`);
    if (!Q.nw) { el.nm.textContent = Q.who; Q.nw = el.nm.getComputedTextLength(); } if (el.nm.textContent !== Q.who) el.nm.textContent = Q.who; set(el.tag, "transform", `translate(${f1(L + 22)} ${f1(T - 43)})`); set(el.tb, "width", f1(Q.nw + 142)); el.bar.forEach((e, i) => { const h = 7 + 19 * Math.abs(Math.sin(t * (13 + i * 2.3) + i * 1.9)) * (t < Q.b - 0.12 ? 1 : 0.2); set(e, "x", f1(Q.nw + 62 + i * 12.5)); set(e, "y", f1(25 - h / 2)); set(e, "height", f1(h)); });
  }

  /* ================= bubbles of the people ================= */
  const L = (id, who, lines, cx0, top, kk = 0.9, o = {}) => ({ who, a: LS(id) - 0.04, b: LE(id) + 0.07, lines, cx: cx0, top, kk, ...o });
  const bubbles = [
    L("l1", "D", ["Harise,", "gasi tu muziku!"], 650, 384, 0.95, { b: c.cutA - 0.01 }),
    L("l2", "H", ["Okej, okej!"], 430, 560, 1, { a: c.cutA, b: w("l2", 2) - 0.05 }), L("l2", "H", ["Imam nove", "slušalice."], 430, 520, 1, { a: w("l2", 2) - 0.04, b: w("l2", 5) - 0.12 }), L("l2", "H", ["DVJESTO EURA!"], 440, 560, 1.05, { a: w("l2", 5) - 0.04, b: c.cutTel - 0.01 }),
    L("l3", "H", ["Brate, kakav ZVUK!"], 430, 770, 0.94, { b: w("l3", 3) - 0.05 }), L("l3", "H", ["K'o da je", "mama tu!"], 400, 720, 0.96, { a: w("l3", 3) - 0.04, b: c.cutR - 0.01 }),
    L("l5", "K", ["Vadi slušalice."], 590, 622, 0.95, { b: w("l5", 2) - 0.05 }), L("l5", "K", ["Radim oko uha."], 590, 622, 0.95, { a: w("l5", 2) - 0.04 }),
    L("l6", "K", ["GLAVU GORE, MEDO!"], 590, 790, 0.95),
  ];
  const at0 = (f) => (t) => { const [x, y] = f(room.st(t)); return { Zl: 1000, x, y, C: camOf(t) }; }, atB = (n, px, py) => (t) => { const [x, y] = world(ZB, ...hp(room.st(t)[n], px, py)); return { Zl: ZB, x, y, C: camOf(t) }; };
  const heads = { H: at0((s) => hp(s.H, 84, 6)), D: atB("D", 80, 34), K: at0((s) => hp(s.K, 74, 10)) };
  /* tools/safe.cjs: shots in which phone and speaker are not the point (only crossed by the frame) */
  window.__need = (t) => { const q = t * (window.Z.T.speed || 1); return { ph: q < c.cutTel || inW(q, c.cutM, c.cutG) || q > c.cutL && q < c.cutS, sp: q < c.cutA || inW(q, c.cutB, c.cutB2) || inW(q, c.cutG, c.cow) || inW(q, c.cutL, c.cutS) }; };
  function init() {
    byId("glwrap").style.background = "#E4D0A6"; const host = byId("wipe"); host.style.visibility = "visible"; sv = document.createElementNS(NS, "svg"); sv.setAttribute("width", 1080); sv.setAttribute("height", 1920); sv.setAttribute("viewBox", "0 0 1080 1920"); sv.style.cssText = "position:absolute;left:0;top:0;overflow:visible"; host.appendChild(sv);
    el.split = mk("rect", { x: -10, y: 953, width: 1100, height: 14, fill: INK, opacity: 0 });
    el.sb = mk("g", { id: "sbG", opacity: 0 }); el.sp = mk("path", { id: "sbP", fill: GOLD, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, el.sb); const F = { "font-family": "Plus Jakarta Sans", "font-weight": 800 }; el.tx = [0, 1].map((i) => mk("text", { ...F, id: "sbT" + i, fill: INK, "text-anchor": "middle", "letter-spacing": -0.5 }, el.sb));
    el.tag = mk("g", {}, el.sb); el.tb = mk("rect", { x: 0, y: 0, height: 50, rx: 25, fill: INK }, el.tag); mk("path", { d: "M22 14 L40 25 L22 36Z", fill: GOLD, stroke: GOLD, "stroke-width": 3, "stroke-linejoin": "round" }, el.tag); el.nm = mk("text", { ...F, x: 52, y: 36, "font-size": 32, fill: "#FBF8F0" }, el.tag); el.bar = [0, 1, 2, 3, 4].map(() => mk("rect", { width: 7, rx: 3.5, fill: GOLD }, el.tag));
    (window.__frameHooks = window.__frameHooks || []).push((t) => { set(el.split, "opacity", shot(t).top ? 1 : 0); spk(t); });
  }
  return { sets: [["room", {}], ["ots", {}], ["sofa", {}], ["cow", {}]], shot, pose: { room: room.pose, ...side.pose }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
