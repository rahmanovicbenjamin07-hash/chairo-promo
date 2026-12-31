/* episodes/zgrada-picture.js: ONE set, ONE camera, no cut in the whole film. Here: the layers, the camera, the lift, the drawer, the falling floors. The people: zgrada-fall.js (until heal0) and zgrada-mirno.js (from heal0). Z.picture = a pure function of t.
   A scene file returns { room: [layers at Z 1150], front: [layers in front of the slabs], pose(t, C, X), bubbles, heads }; X = the state below. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, lin, lerp, clamp, inW, f1, svgAt, rect, circ, path, setA, setT, setO, byId, cam, mixC, jolt, SET, poseClock } = W, M = window.MA(W), B = window.W_B = window.BUILDING(W), { P, IH, SL, HW, OW, ZB, SX, FL, LX, HX, tau, drop, broken, crackAt, rnd } = B, sm3 = M.sm3, sin = Math.sin;
  /* ================= the moving things ================= */
  /* monotone curve through [t, y] points: the lift never stops at a floor, it runs through */
  const run = (ks) => { const n = ks.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((ks[i + 1][1] - ks[i][1]) / (ks[i + 1][0] - ks[i][0])); m[0] = 0; m[n - 1] = 0; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
    return (t) => { if (t <= ks[0][0]) return ks[0][1]; if (t >= ks[n - 1][0]) return ks[n - 1][1]; let i = 0; while (t > ks[i + 1][0]) i++; const h = ks[i + 1][0] - ks[i][0], u = (t - ks[i][0]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * ks[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * ks[i + 1][1] + (u3 - u2) * h * m[i + 1]; }; };
  const down1 = run([[c.g0, 0], [c.g0 + 1.1, 0.3 * P], [c.f1730, P], [c.f18, 2 * P], [c.f20, 2.9 * P], [c.f20 + 0.45, 3 * P]]), down2 = run([[c.clack - 0.1, P], [c.back + 0.6, 1.55 * P], [c.r20 - 0.25, 2.8 * P], [c.r20 + 0.2, 3 * P]]);
  const bounce = (t, t0, a, f = 26, d = 9) => (t > t0 ? a * Math.exp(-(t - t0) * d) * sin((t - t0) * f) : 0);
  const LY = (t) => (t < c.up0 ? down1(t) : t < c.heal0 ? 3 * P * (1 - E(c.up0, c.up1, t, (x) => (x < 0.55 ? 1.9 * x * x : 1 - 2.1 * (1 - x) ** 2 + 0.0002))) + bounce(t, c.up1, -26) - 1700 * E(c.step + 0.3, c.step + 1.1, t, (x) => x * x) : down2(t) + bounce(t, c.r20 + 0.2, 10) - 5 * P * E(c.sit + 0.1, c.sit + 1.15, t, (x) => x * x));
  const DX = (t) => { if (t < c.sl0) return 0; const q = E(c.sl0, c.clack, t, (x) => (x < 0.5 ? 2 ** 2.4 / 2 * x ** 2.4 : 1 - (2 - 2 * x) ** 1.7 / 2)); return SX * q + (t > c.clack ? bounce(t, c.clack, -14, 40, 12) : 0); };

  /* the camera waits while the flat comes out of the house, then goes after it */
  const CX = (t) => SX * E(c.sl0 + 0.26, c.clack + 0.12, t, sm3);

  /* ================= the camera ================= */
  const follow = (t, k = 0.95, dy = -545) => cam(50, LY(t) + dy, k), seg = (t, a, b, f = sm3) => E(a, b, t, f);
  const HOME = cam(20, 3 * P - 595, 1.0), HOME2 = cam(0, 3 * P - 575, 0.99), PHC = cam(20, -385, 1.149), SOUP = cam(-95, 3 * P - 600, 1.14), TALK = cam(0, -640, 1.12), WIDE2 = cam(750, 1080, 0.352);
  function C0(t) {
    if (t < c.up0) { const a = mixC(cam(58, -575, 1.08), mixC(cam(20, 1090, 0.33), cam(20, 1010, 0.372), seg(t, c.wide - 0.5, c.g0 + 0.6)), seg(t, c.pull, c.wide)), b = mixC(a, follow(t), seg(t, c.g0 - 0.15, c.g0 + 1.3)); return mixC(b, HOME, seg(t, c.f20 - 0.3, c.f20 + 0.5)); }
    if (t < c.crack1) { const a = mixC(HOME, follow(t, 0.86), seg(t, c.up0, c.up0 + 0.3)); return mixC(a, TALK, seg(t, c.up1 - 0.25, c.up1 + 0.35)); }
    if (t < c.dive) { const y = drop(0, t - 0.035), near = mixC(TALK, cam(5, -560, 1.2), seg(t, c.crack1, c.crack1 + 0.4)), z = Math.max(Math.sin(Math.PI * seg(t, c.fall1, c.land1 + 0.15, lin)), Math.sin(Math.PI * seg(t, c.fall2, c.land2 + 0.15, lin))), C1 = mixC(near, cam(0, -600, 1.0), 0.8 * z); const C2 = mixC(C1, cam(-12, -610, 1.1), seg(t, c.land2, c.land2 + 0.3)); return Object.assign({}, C2, { y: C2.y + y }); }
    if (t < c.heal0) { const a = cam(-12, 2 * P - 610, 1.1), b = mixC(a, SOUP, seg(t, c.dive, c.home, (x) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2))); return mixC(b, HOME2, seg(t, c.crash - 0.16, c.crash + 0.3, eo)); }
    if (t < c.phDn) { const y = 3 * P * (1 - E(c.heal0, c.heal1, t, (x) => lerp(x, x * x * (3 - 2 * x), 0.6))), a = Object.assign({}, cam(20, 0, 1), { y: y - 545 }), b = mixC(HOME2, a, seg(t, c.heal0, c.heal0 + 0.35)); return mixC(b, PHC, seg(t, c.heal1 - 0.3, c.phone + 0.1)); }
    if (t < c.out0) { const a = mixC(PHC, cam(-60, -545, 0.84), seg(t, c.phDn, c.sl0 + 0.12)), b = Object.assign({}, a, { x: a.x + CX(t) }), w = mixC(b, WIDE2, seg(t, c.back, c.back + 0.6)); return mixC(w, HOME, seg(t, c.r20 - 0.34, c.r20 + 0.34)); }
    return mixC(mixC(HOME, WIDE2, seg(t, c.out0, c.out1)), cam(750, 1080, 0.362), seg(t, c.out1 - 0.2, c.cta + 1.5));
  }
  const camAt = (t) => { let C = C0(t); for (const [t0, a, d] of [[c.land1, 3.4, 0.4], [c.land2, 4, 0.4], [c.crash, 6, 0.55], [c.up1, 1, 0.25], [c.clack, 1.6, 0.3], [c.wob, 1.5, 0.5], [c.crack4, 1, 0.3], [c.ne, 1.6, 0.35]]) C = jolt(C, t, t0, a, d); return C; };
  /* what everybody needs to know at time t */
  const state = (t) => { const u = tau(t); return { t, u, dx: DX(t), ly: LY(t), healed: t >= c.heal1, sub: t >= c.heal0, C: null }; };

  /* ================= the layers ================= */
  const A = window.FALLS(W, M, B, { LY, DX, run, bounce }), Q = window.MIRNO(W, M, B, { LY, DX, run, bounce }), sv = (b, x = -1400, y = -9600, w = 5200, h = 16400) => svgAt(x, y, w, h, b), lay = (Z, b, on, o = {}) => ({ Z, html: sv(b), on, ...o }), scr = (b, on) => ({ scr: true, Z: 0, html: svgAt(0, 0, 1080, 1920, b), on }), g = M.g, sub = (t) => t >= c.heal0;
  const colm = (x) => [-1, 1].map((q) => rect(x + q * (HW - 30) - 18, -IH, 36, IH, "#8D96A5")).join("") + `<path d="M${x - HW + 40} ${-IH + 20} L${x + HW - 40} -20 M${x + HW - 40} ${-IH + 20} L${x - HW + 40} -20" stroke="#A7AFBC" stroke-width="20"/>`;
  /* an empty place in the house is held up by solid yellow props (front, exactly where the brick walls of a flat stand: a flat covers them) */
  const props = (x) => [-1, 1].map((q) => rect(x + q * 582 - 21, -IH, 42, IH, "#E0A62A") + rect(x + q * 582 - 21, -IH, 12, IH, "rgba(255,255,255,.35)") + [0, 1, 2, 3].map((i) => rect(x + q * 582 - 21, -IH + 60 + i * 290, 42, 14, "#A9761A")).join("")).join("");
  const FL4 = [0, 1, 2, 3], liftOn = (t) => t < c.step || (t >= c.heal0 && t < c.sit && (t >= c.heal1 || tau(t) < B.BRK[0] + B.TF)), liftBk = (t) => (t >= c.step && t < c.heal0) || t >= c.sit;
  SET.zg = () => [
    scr(`<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3B66"/><stop offset=".55" stop-color="#5A6796"/><stop offset="1" stop-color="#E8A27C"/></linearGradient></defs><rect id="sky" x="-60" y="-1400" width="1200" height="4200" fill="url(#skyG)"/>`),
    lay(5200, B.city()), lay(1000, props(0) + props(SX), sub), lay(B.ZL, `<path id="lcab" stroke="#22252D" stroke-width="9"/>`, sub),   /* the props and the top of the lift cable: painted first, so the flat in its place hides them */
    lay(ZB, colm(0) + g("bkS", colm(SX))), lay(ZB, [1, 2, 3].map((f) => rect(-HW, FL(f) - IH - SL - 2, 2 * HW, SL + 4, "#8D7F6A")).join("") + FL4.slice(1).map((f) => g("bk" + f, `<g transform="translate(0 ${FL(f)})">${B.back(f, "bk" + f)}</g>`)).join("")), lay(ZB, FL4.slice(1).map((f) => `<g transform="translate(${SX} ${FL(f)})">${B.back(f % 3, "sb" + f, { t: ["", "17:30", "18:00", "18:30"][f], y: f === 3 ? -850 : 0 })}</g>`).join(""), sub), lay(ZB, g("bk0", B.back(0, "bk0", { clock: 1 }))),
    scr(FL4.map((f) => B.boxG("bx" + f, f)).join("") + FL4.slice(1).map((f) => B.boxG("sx" + f, f % 3)).join("")),
    ...A.room, ...Q.room,
    scr(FL4.map((f) => B.ceilG("bx" + f, f)).join("") + FL4.slice(1).map((f) => B.ceilG("sx" + f, f % 3)).join("")),
    lay(1000, B.groundG()),
    lay(1000, FL4.slice(1).map((f) => B.wallF(f, -1) + B.wallF(f, 1)).join("") + rect(-OW, SL / 2, 2 * OW, SL / 2, "#D9CCB2", 0, 'id="sf0b"') + rect(-OW, SL - 14, 2 * OW, 14, "#C9BCA2", 0, 'id="sf0c"') + [1, 2, 3].map((f) => g("sf" + f, B.slabF(FL(f), -OW, OW))).join("") + [0, 1, 2].map((f) => g("st" + f, B.stub(f))).join("") + B.roof() + B.roofSign("PETAK")), lay(B.ZL + 4, rect(LX - 34, B.ROOF - 44, 68, 44, "#F2B632", 8) + circ(LX, B.ROOF - 22, 13, "#2B3036")),
    lay(1000, `<g transform="translate(${SX} 0)">${FL4.slice(1).map((f) => B.wallF(f, -1) + B.wallF(f, 1)).join("") + rect(-OW, SL / 2, 2 * OW, SL / 2, "#D9CCB2") + rect(-OW, SL - 14, 2 * OW, 14, "#C9BCA2") + [1, 2, 3].map((f) => B.slabF(FL(f), -OW, OW)).join("") + B.roof() + B.roofSign("SUBOTA")}</g>`, sub),
    lay(1000, `<path id="ckS0" fill="none" stroke="#3A2A1E" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path id="ckS1" fill="none" stroke="#3A2A1E" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`, (t) => t >= c.crack4),
    lay(1000, g("drw", B.wallF(0, -1) + B.wallF(0, 1) + g("sf0a", rect(-OW, 0, 2 * OW, 20, "#C48B54") + rect(-OW, 20, 2 * OW, SL / 2 - 20, "#E9DFCB")))),
    lay(998, [0, 1, 2].map((f) => `<path id="ck${f}" fill="none" stroke="#3A2A1E" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`).join("") + [0, 1, 2].map((f) => [0, 1, 2, 3, 4].map((i) => B.chunk(`ch${f}${i}`, i)).join("")).join("") + [0, 1, 2].map((f) => B.crumbG("cb" + f)).join("")),
    lay(B.ZL, B.liftG("lgB") + B.liftF("lgF"), liftBk),   /* whoever has stepped out stands in FRONT of the leaving lift */
    ...A.front, ...Q.front,
    lay(B.ZL, B.liftG("lfB"), liftOn), ...A.lift, ...Q.lift, lay(B.ZL - 6, B.liftF("lfF"), liftOn),
    lay(940, B.dustDefs + ["d1", "d2", "d3"].map(B.dustG).join("") + B.poofG("pf")),
  ];
  const CD = [0.0, 0.05, 0.02, 0.07, 0.03];
  function pose(t, C) {
    const X = state(t), u = X.u; X.C = C; W.X = X;
    setA("sky", "y", f1(-1400 + clamp((C.y - 1000) * -0.1, -700, 700)));
    setT("bk0", `translate(${f1(X.dx)} 0)`); setT("drw", `translate(${f1(X.dx)} 0)`); poseClock("bk0ck", 172, -1000, t < c.up0 ? 17 * 60 : t < c.heal0 ? 17 * 60 + 30 : 17 * 60);
    { const o = t < c.bang ? 0 : t < c.heal0 ? eo(clamp((t - c.bang) / 0.12)) : 0; setT("bk0dr", `translate(-492 0) scale(${f1(1 - 0.8 * o)} 1) skewY(${f1(-7 * o)}) translate(492 0)`); }
    for (let f = 0; f < 4; f++) { const h = f < 3 && u > 0 && broken(f, u), cr = f < 3 && u > 0 ? crackAt(f, u) : 0; B.poseBox("bx" + f, f, f ? 0 : X.dx, C, h, cr, f > 0 && u > 0 && broken(f - 1, u));
      if (f < 3) { setO("st" + f, h ? 1 : 0); if (f) setO("sf" + f, h ? 0 : 1); else { setO("sf0a", h ? 0 : 1); setO("sf0b", h ? 0 : 1); setO("sf0c", h ? 0 : 1); }
        let d = ""; if (cr > 0 && !h) { const m = 11, n = Math.ceil(m * Math.min(1, cr * 1.25)); for (let i = Math.max(0, m - n); i <= Math.min(22, m + n); i++) d += `${d ? "L" : "M"}${f1(B.CR[i][0])} ${f1(FL(f) + B.CR[i][1])} `; } setA("ck" + f, "d", d || "M0 0");
        for (let i = 0; i < 5; i++) { const id = `ch${f}${i}`, dl = CD[i], fl = u > 0 ? drop(f, u, dl) - f * P : 0; setO(id, h ? 1 : 0); if (!h) continue; const n = fl / P, k = Math.min(1, n), sd = i - 2, mx = (B.CUT[i] + B.CUT[i + 1]) / 2, r = (rnd(f * 5 + i, 61) - 0.5) * 2; setT(id, `translate(${f1(mx + n * (sd * 46 + 50 * r))} ${f1(FL(f) + SL / 2 + fl - 74 * k + 14 * rnd(f * 5 + i, 62))}) rotate(${f1(n * (34 * r + 12 * sd))})`); } }
    }
    for (let i = 1; i < 4; i++) B.poseBox("sx" + i, i, SX, C, 0, 0, 0); if (!X.sub) for (let i = 1; i < 4; i++) if (byId("sx" + i).__v !== false) { byId("sx" + i).__v = false; byId("sx" + i).style.display = "none"; byId("sx" + i + "c").style.display = "none"; } setO("bkS", X.sub ? 1 : 0);
    for (const q of ["lfB", "lfF", "lgB", "lgF"]) setT(q, `translate(${LX} ${f1(X.ly)})`); { const top = B.ROOF - 6, bk = t >= c.heal0, y0 = (bk ? Math.max(top, SL * 0.6) : top) - X.ly; for (const q of ["lfBr", "lgBr"]) setA(q, "d", y0 < -1040 ? `M0 -1040 V${f1(y0)}` : "M0 0"); if (bk) setA("lcab", "d", X.ly - 1040 > top ? `M${LX} ${f1(top)} V${f1(Math.min(X.ly - 1040, SL * 0.6))}` : "M0 0"); }
    /* the wall of 17:00: a clock on Friday; from the healing on a calendar (Thursday, when he moves it; Saturday, when he sits in it) */
    setO("bk0cw", t < c.heal0 ? 1 : 0); setO("bk0cal", t < c.heal0 ? 0 : 1); { const s = t >= c.clack ? ["SUBOTA", "16"] : ["ČETVRTAK", "14"]; if (byId("bk0calA").textContent !== s[0]) { byId("bk0calA").textContent = s[0]; byId("bk0calB").textContent = s[1]; } }
    if (t >= c.crack4) for (const f of [0, 1]) { const q = E(c.crack4 + 0.16 * f, c.crack4 + 0.16 * f + 0.2, t, eo), n = Math.ceil(11 * q); let d = ""; if (q > 0) for (let i = Math.max(0, 11 - n); i <= Math.min(22, 11 + n); i++) d += `${d ? "L" : "M"}${f1(SX + B.CR[i][0])} ${f1(FL(f) + (B.CR[i][1] - 42) * 1.5 + 42)} `; setA("ckS" + f, "d", d || "M0 0"); }
    const tf = t < c.heal0 ? t : -1, wb = t < c.g0 + 1.2; B.poseCrumbs("cb0", t >= c.crack4 ? SX - 20 : -20, SL, wb ? t - c.wob : t >= c.crack4 ? t - c.crack4 : tf - c.crack1, wb ? 0.4 : t >= c.crack4 ? 0.5 : 1.0); B.poseCrumbs("cb1", t >= c.crack4 ? SX - 20 : -20, P + SL, wb ? t - c.wob - 0.05 : t >= c.crack4 ? t - c.crack4 - 0.16 : tf - c.crack2, wb ? 0.4 : 0.5); B.poseCrumbs("cb2", -20, 2 * P + SL, wb ? t - c.wob - 0.1 : tf - c.crack3 - 0.3, wb ? 0.4 : c.crash - c.crack3);
    /* the poof: the crash; and every landing while it all runs backwards */
    { let i = 2, z = 9; const LD = B.BRK.map((b) => b + B.TF); if (t < c.heal0) z = t - c.crash; else if (t < c.heal1 && u > 0) for (let k = 0; k < 3; k++) if (Math.abs(u - LD[k] - 0.05) < Math.abs(z)) { i = k; z = u - LD[k]; } if (t >= c.heal0) z = z > 0 ? z * 1.6 : z; B.posePoof("pf", -20, (i + 1) * P, z, t < c.heal0 ? 1 : 0.95 * clamp((t - c.heal0) / 0.08)); } B.poseDust("d1", -20, P, tf - c.land1, 0.95, 620, 1.0); B.poseDust("d2", -20, 2 * P, tf - c.land2, 1, 680, 1.1); B.poseDust("d3", -20, 3 * P, tf - c.crash, 1.6, 860, 1.4);
    A.pose(t, C, X); Q.pose(t, C, X);
  }
  function shot(t) { return { s: "zg", C: camAt(t) }; }
  function init() { const st = document.createElement("style"); st.textContent = M.css; document.head.appendChild(st); if (A.init) A.init(); if (Q.init) Q.init(); }
  return { sets: [["zg", {}]], shot, pose: { zg: pose }, bubbles: [...A.bubbles, ...Q.bubbles], heads: { ...A.heads, ...Q.heads }, sharp: [[c.pull, c.g0 + 1.6], [c.phone - 0.1, c.clack + 0.1]], init };
};
