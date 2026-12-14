  /* ================= SHOP: one frame ================= */
  const toZ = (P, Zf, Zt) => { const q = (Zt - camNow.z) / (Zf - camNow.z); return [camNow.x + (P[0] - camNow.x) * q, camNow.y + (P[1] - camNow.y) * q]; };
  function poseShop(t) {
    const shelf = SHELF(t), up = DAMS_ON(t), ch = ADN_C(t), noW = inW(t, c.no, c.gFace + 0.1), palm = inW(t, c.palm - 0.12, c.phIn + 0.5), grip = inW(t, c.shelfOut, c.off), flung = inW(t, c.off, c.stand);
    /* ---- Kenan ---- */
    const st = { s: ZS, noL: 1, noR: 1, mood: "smile", look: -2, lookY: 5, faceY: 4, faceX: -2, bob: 1.6 * Math.sin(t * 1.9), head: 1.2 * Math.sin(t * 1.2), blink: blink(t, 2.1), x: 0, y: 0 };
    if (shelf) { const k = E(c.push + 0.06, c.push + 0.24, t); Object.assign(st, { x: -ZX, y: 60, look: 0, lookY: lerp(-2, 6, k), faceY: lerp(0, 9, k), faceX: 0, mood: k > 0.5 ? "cheer" : "smile", head: lerp(4 * Math.sin(t * 5), 0, k), blink: 0 }); }
    else if (t < c.two) st.mood = "smile";
    else if (t < c.shrug + 0.1) Object.assign(st, { mood: "innocent", look: -6, lookY: 3, faceX: -6, head: -4, blink: 0 });
    else if (t < c.dig) { const k = E(c.shrug + 0.2, c.shrug + 0.36, t); Object.assign(st, { mood: "innocent", look: lerp(-6, 7, k), lookY: lerp(3, -1, k), faceX: lerp(-6, 8, k), head: lerp(-4, 5, k), wide: 1 + 0.12 * k, blink: 0 }); }
    else if (t < c.no) Object.assign(st, { mood: "fear", wide: 1.16, look: t < c.dig + 0.5 ? 0 : -6, lookY: 6, faceY: 6, head: 2 * Math.sin(t * 9), blink: 0 });
    else if (noW) { const s = Math.sin((t - c.no) * 17); Object.assign(st, { mood: "fearD", wide: 1.2, look: -6, lookY: 2, faceX: 9 * s, head: 5 * s, blink: 0, sweat: clamp((t - c.no) / 1.2) }); }
    else if (t < c.palm - 0.12) Object.assign(st, { mood: "fear", wide: 1.14, look: t > c.late ? -6 : 0, lookY: t > c.late ? 2 : 6, faceY: 5, head: 0.5 * Math.sin(t * 22), blink: 0, sweat: clamp((t - c.gFace - 0.2) / 1.1) });
    else if (palm) Object.assign(st, { mood: "dead", head: -5 * E(c.palm - 0.1, c.palm + 0.1, t) + 3 * Math.sin(t * 8), headY: 6 * E(c.palm - 0.1, c.palm + 0.06, t), blink: 1 });
    else if (grip) Object.assign(st, { mood: "cheer", head: 2, look: 0, lookY: 6, y: 64 });
    else if (flung) Object.assign(st, { y: 64 * (1 - E(c.off, c.off + 0.2, t)), mood: t < c.look ? "cheer" : "innocent", head: 5 * E(c.off, c.off + 0.2, t), look: -6, lookY: 3, bob: 8 * Math.sin(Math.PI * clamp((t - c.off) / 0.4)) });
    else if (up) Object.assign(st, { y: 156, x: 78 + 330 * E(c.lean - 0.3, c.lean + 0.5, t), mood: t < c.toBarber ? "innocent" : t < c.flower ? "smile" : "cheer", look: -6, lookY: -1, faceX: -5, head: t > c.toBarber + 0.5 && t < c.lean ? 4 * Math.sin((t - c.toBarber) * 8) : -2, blink: blink(t, 1.1) });
    else if (ch) { const k = E(c.buzz - 0.1, c.hall, t); Object.assign(st, { mood: t < LS("h7") + 0.3 ? "smile" : "cheer", look: -2, lookY: 6, faceY: 6, head: -2 - 3 * k, y: 12 * k }); }
    P2.pose(byId("kenan"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1), hc = [ZX + (st.x || 0), ZY + (st.y || 0) - 326 * ZS];

    /* ---- the groom in the chair ---- */
    if (DAM_ON(t)) {
      const d = { sit: SIT, bob: 1.1 * Math.sin(t * 1.6), head: 1 * Math.sin(t * 1.1), mood: "closed", look: 0, lookY: 0, blink: 0, noL: 1, noR: 1 };
      if (t >= c.eye && t < c.shelfOut) { const k = E(c.eye, c.eye + 0.16, t, eo), j = t < c.dig ? 0 : 1; Object.assign(d, { mood: t < c.eye + 0.3 ? "innocent" : t < c.gFace ? "dead" : "smirk", look: -7 * E(c.eye + 0.22, c.eye + 0.36, t), lookY: 1, faceX: -5 * k * j, head: -2 * k + (inW(t, LS("g1"), LE("g1")) ? 1.6 * Math.sin((t - LS("g1")) * 9) : 0), blink: inW(t, c.eye + 0.5, c.eye + 0.58) || inW(t, c.no + 0.5, c.no + 0.58) ? 1 : 0, wide: 1 + 0.1 * k * (t < c.dig ? 1 : 0) }); if (t > c.late && t < c.phIn) d.head = 3 * Math.sin((t - c.late) * 5); }
      if (t >= c.off) { const k = E(c.off + 0.3, c.off + 0.5, t); Object.assign(d, { mood: "smirk", look: -7 * k, lookY: 1, faceX: -6 * k, head: -4 * k, bob: 3 * Math.sin(Math.PI * clamp((t - c.off) / 0.3)) }); }
      P2.pose(byId("damB"), d); { const of = t < c.off, GL = shoulder(0, DY, 1, d, 0), GR = shoulder(0, DY, 1, d, 1); drawArm("gL", GL, [-34, 566], 0, { need: 128, off: of }); drawArm("gR", GR, [34, 566], 1, { need: 128, off: of }); }
    }
    /* ---- the cape ---- */
    { let tr = `translate(0 ${f1(0.8 * Math.sin(t * 2))})`;
      if (t >= c.off && t < c.stand) { const u = clamp((t - c.off) / 0.6), q = eo(u); tr = `translate(${f1(430 * q)} ${f1(-640 * q + 260 * u * u)}) rotate(${f1(58 * q)} 0 500) translate(0 500) scale(${(1 + 0.25 * Math.sin(Math.PI * Math.min(1, u * 1.6))).toFixed(3)} ${(1 - 0.35 * u).toFixed(3)}) translate(0 -500)`; }
      else if (grip) tr = `translate(0 ${f1(-7 * E(c.off - 0.3, c.off, t))})`;
      setA("cape", "transform", tr); }

    if (ADN_W(t)) poseAdnan(t);

    /* ---- the groom stands up ---- */
    if (up) {
      const k = E(c.stand, c.stand + 0.42, t, (x) => backO(x, 0.7)), tb = E(c.toBarber - 0.1, c.toBarber + 0.12, t) * (1 - E(c.lean - 0.1, c.lean + 0.14, t)), ln = E(c.lean, c.lean + 0.4, t), af = E(c.flower + 0.12, c.flower + 0.5, t);
      const g = { s: DSS, noL: 1, noR: 1, y: 170 * (1 - k), mood: ln > 0.4 ? (t > c.flower ? "cheer" : "smile") : tb > 0.5 ? "smile" : "dead", look: lerp(lerp(-6, 7, tb), -6, ln), lookY: lerp(lerp(5, -1, tb), 5, ln), faceX: lerp(lerp(-6, 9, tb), -7, ln), faceY: lerp(4, 0, tb), head: lerp(lerp(-3, 4, tb), -5, ln), lean: -5 * ln * (1 - 0.5 * af), bob: 1.4 * Math.sin(t * 1.8), blink: inW(t, c.stand + 0.46, c.stand + 0.54) ? 1 : 0 };
      P2.pose(byId("damS"), g);
      const A = shoulder(DX, DSY, DSS, g, 0), B = shoulder(DX, DSY, DSS, g, 1), by = [DX + 96 - 8 * ln, 560 + (g.y || 0) - g.bob];
      setA("bqS", "transform", `translate(${f1(by[0])} ${f1(by[1])}) rotate(${f1(8 + 2 * Math.sin(t * 2))}) scale(.86)`); setA("bqSH", "transform", `translate(${f1(by[0])} ${f1(by[1])})`);
      drawArm("dR", B, by, 1, { need: 200 });
      /* the flower: out of the bouquet, into his hair */
      const FH = toZ([HX + 40, 304 + (t >= c.flower ? 5 * Math.exp(-(t - c.flower) * 8) : 0)], HZl, DZ), F0 = [by[0] - 50, by[1] - 92], rest = [DX - 104, 590 + (g.y || 0)];
      const p1 = E(c.lean - 0.42, c.lean - 0.12, t), p2 = E(c.lean + 0.05, c.flower, t), p3 = E(c.flower + 0.14, c.flower + 0.5, t);
      const g1 = E(c.toBarber + 0.25, c.toBarber + 0.5, t) * (1 - E(wT("g3", "nek") + 0.5, wT("g3", "nek") + 0.75, t)), g2 = E(wT("g3", "nek") + 0.5, wT("g3", "nek") + 0.75, t) * (1 - p1);
      const base = L2(L2(rest, [DX - 150, 474 + 8 * Math.sin(t * 13)], g1), [DX - 12, 478 + 5 * Math.sin(t * 12)], g2);
      let H = L2(base, F0, p1); if (p2 > 0) { const Kc = [DX - 130, 330]; H = L2(L2(F0, Kc, p2), L2(Kc, FH, p2), p2); }
      const Fl = t < c.flower ? H : FH; if (p3 > 0) H = L2(FH, [DX - 120, 560], p3);
      setA("flS", "opacity", t >= c.lean - 0.12 ? 1 : 0); setA("flS", "transform", `translate(${f1(Fl[0] - (t < c.flower ? 10 : 0))} ${f1(Fl[1] - (t < c.flower ? 20 : 0))}) scale(${t >= c.flower ? (1 + 0.5 * Math.exp(-(t - c.flower) * 9)).toFixed(3) : 1})`);
      drawArm("dL", A, t < c.flower ? H : [H[0] + 12 * (1 - p3), H[1] + 22 * (1 - p3)], 0, { need: 200, point: g1 > 0.6 && p1 < 0.1 && g2 < 0.4 ? 1 : 0, elbow: g1 > 0.6 && p1 < 0.1 && g2 < 0.4 ? [A[0] - 22, 512] : null, palm: g2 > 0.6 && p1 < 0.1 ? 1 : 0, rot: g2 > 0.6 ? -40 : 0 });
    }
    /* ---- Adnan in the barber chair ---- */
    if (ch) {
      const bz = t >= c.buzz, a = { sit: SIT, noL: 1, noR: 1, mood: t < LS("h7") ? "smile" : bz ? "closed" : "cheer", look: t < LS("h7") ? 3 : 0, lookY: t < LS("h7") ? -4 : 0, bob: 1.2 * Math.sin(t * 2), head: bz ? 0.8 * Math.sin(t * 40) : 3 * Math.sin(t * 3.4), blink: blink(t, 0.4) };
      const rs = t >= c.res; P2.pose(byId("adnC"), Object.assign({}, a, { on: !rs })); P2.pose(byId("adnD"), Object.assign({}, a, { on: rs, mood: t < c.res + 0.34 ? "surprised" : "smirk", wide: t < c.res + 0.34 ? 1.14 : 1, look: 0, lookY: 0, blink: 0, head: rs ? lerp(0, -6, E(c.res + 0.34, c.res + 0.5, t)) : 0 })); if (rs) a.head = 0; const an = a.head * Math.PI / 180, fx = 40, fy = -74;
      setA("flC", "opacity", rs ? 0 : 1); setA("flC", "transform", `translate(${f1(fx * Math.cos(an) - fy * Math.sin(an))} ${f1(378 + fx * Math.sin(an) + fy * Math.cos(an) - a.bob)})`);
    }

    /* ---- Kenan's hands ---- */
    const sn = Math.sin(t * 16); let face = 0, CL = [-112 + 5 * Math.sin(t * 2.2), 318 + 8 * Math.sin(t * 2.9)], CB = [116, 300 + 8 * Math.sin(t * 2.6)], work = 1, pL = 0, pR = 0, nL = 240, nR = 240, clipOn = 0, cr = 20, ptL = 0, ptR = 0, rotL = 0, rotR = 0;
    if (t >= c.two && t < c.dig) CL = [-120, 300 + 3 * sn * (t < c.two + 0.3 ? 1 : 0)];
    if (t >= c.dig) work = 0;
    if (inW(t, c.dig, c.no)) { CL = L2([-120, 300], [-70, 190], E(c.dig, c.no, t)); CB = L2([116, 300], [170, 190], E(c.dig, c.no, t)); }
    if (noW) { const s = Math.sin((t - c.no) * 17); CL = [ZX - 158 + 16 * s, -34]; CB = [30, 182 + 14 * Math.abs(s)]; ptL = ptR = 1; rotL = 26 * s; rotR = -90; nL = 210; nR = 250; }
    else if (inW(t, c.gFace, c.palm - 0.12)) { CL = [-30, 250]; CB = [146, 250]; nL = nR = 230; }
    if (palm) { const k = E(c.palm - 0.12, c.palm + 0.06, t, ei); CL = L2([-30, 250], [hc[0] - 58, hc[1] + 30], k); CB = [146, 262]; nL = nR = 240; face = k; }
    if (shelf) { const q = t < c.push + 0.08 ? t : c.push + 0.08; CL = [-96, 300]; CB = [36 + 34 * Math.sin(q * 9), ZY + 60 - 388 * ZS + 24 + 8 * Math.cos(q * 9)]; nR = 330; }
    if (grip) { const k = E(c.off - 0.14, c.off, t); CL = [-104, lerp(474, 456, k)]; CB = [112, lerp(474, 456, k)]; nL = nR = 300; }
    if (flung) { const k = E(c.off, c.off + 0.2, t, eo), b = E(c.off + 0.6, c.off + 0.95, t); CL = L2(L2([-104, 456], [-60, 190], k), [-70, 340], b); CB = L2(L2([112, 456], [250, 10], k), [190, 330], b); nL = nR = 230; }
    if (up) { const n = t > c.toBarber + 0.4 && t < c.lean; const kx = st.x - 104; CL = [ZX + 40 + kx, 330]; CB = n ? [ZX + 200 + kx, 180 + 4 * Math.sin(t * 8)] : [ZX + 180 + kx, 330]; pR = n ? 1 : 0; nL = nR = 220; }
    if (ch && t >= c.res) { const k = E(c.res, c.res + 0.2, t, eo); clipOn = 0; CL = [-108, lerp(330, 384, k)]; CB = [116, lerp(352, 384, k)]; nL = nR = 290; }
    else if (ch) { const k = E(c.buzz - 0.16, c.buzz + 0.06, t); clipOn = 1; CL = L2([-160, 236 + 5 * Math.sin(t * 2.6)], [-168, 330], k); cr = lerp(18, 74, k); CB = [120, 352]; }
    const j = ch ? 1.4 * Math.sin(t * 190) * (t >= c.buzz ? 1 : 0.4) : 0;
    ["comb", "combH"].forEach((q) => setA(q, "opacity", work ? 1 : 0)); setA("sciss", "opacity", work ? 1 : 0); setA("clip", "opacity", clipOn); setA("clipH", "opacity", clipOn || work ? 1 : 0);
    setA("comb", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(-24 + 4 * Math.sin(t * 3))}) translate(0 -34)`); setA("combH", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(-24)`);
    setA("sciss", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(38) translate(0 -20)`);
    { const s = byId("sciss"), a = t < c.two + 0.3 ? 9 + 9 * sn : 10; s.querySelector(".b1").setAttribute("transform", `rotate(${f1(-a)})`); s.querySelector(".b2").setAttribute("transform", `rotate(${f1(a)})`); }
    setA("clip", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(${f1(cr)}) scale(1.08) translate(0 -26)`); setA("clipH", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(${f1(clipOn ? cr : 38)})`);
    setA("buzL", "opacity", ch && t >= c.buzz && t < c.res && Math.floor(t / 0.06) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(${f1(cr)}) translate(0 -16)`);
    setA("towel", "opacity", shelf ? 1 : 0); setA("towel", "transform", `translate(${f1(CB[0])} ${f1(CB[1] + 4)}) rotate(${f1(8 * Math.sin(t * 9))})`);
    drawArm("kL", SL, [CL[0], CL[1] + 6], 0, { need: nL, sleeve: -0.62, palm: pL, point: ptL, rot: rotL, elbow: face > 0.5 ? [SL[0] - 70, SL[1] + 96] : noW ? [SL[0] - 96, SL[1] - 34] : null }); setA("fpalm", "opacity", face > 0.5 ? 1 : 0); setA("fpalm", "transform", `translate(${f1(CL[0])} ${f1(CL[1] + 4)}) rotate(-12)`);
    drawArm("kR", SR, CB, 1, { elbow: noW ? [SR[0] + 34, CB[1] + 2] : null, need: nR, sleeve: -0.62, palm: pR, point: ptR, rot: rotR });
    for (let i = 0; i < 12; i++) { const u = t - c.buzz - i * 0.03, on = ch && u >= 0 && u < 0.5 && t < c.res; setA(`fh${i}`, "opacity", on ? 1 : 0); if (on) { const a = -2.6 + i * 0.2, v = 260 + (i * 67) % 160; setA(`fh${i}`, "transform", `translate(${f1(-80 + Math.cos(a) * v * u)} ${f1(320 + Math.sin(a) * v * u + 900 * u * u)}) rotate(${f1(i * 50 + 400 * u)})`); } }

    /* ---- the wall ---- */
    poseClock("sc", CLK.x, CLK.y, shelf ? 553 : 830 + t / 20); { const q = t >= c.clock && t < c.bed ? 1 + 0.22 * Math.exp(-(t - c.clock) * 4) * Math.abs(Math.cos((t - c.clock) * 14)) : 1; setA("scAll", "transform", `translate(${CLK.x} ${CLK.y}) scale(${q.toFixed(3)}) translate(${-CLK.x} ${-CLK.y})`); }
    const sw = spring(t, c.suit + 0.2, 9, 1.6); setA("tag", "transform", `rotate(${f1(-4 + 12 * sw)})`);
    ["suitW", "tag", "bqW"].forEach((q) => setA(q, "opacity", t >= c.bed ? 0 : 1));
  }
  function poseAdnan(t) {
    const a = { sit: SIT, noL: 1, noR: 1, bob: 1.3 * Math.sin(t * 2.1), head: 1.6 * Math.sin(t * 1.5), mood: "bored", look: 0, lookY: 0, blink: blink(t, 0.9) };
    const lo = E(c.lower, c.lower + 0.34, t);
    let RH = [HX + 62, 586], pal = 0, pt = 0;
    if (t < c.lower) { const e0 = t < LS("h1") + 0.55; a.look = e0 ? 6 : 0; a.lookY = e0 ? -3 : 1; a.head = -3 + 4 * Math.sin(t * 3); a.mood = "sad"; a.blink = inW(t, 0.72, 0.8) ? 1 : 0; }
    else if (t < c.shrug) { a.mood = "bored"; a.look = 6; a.lookY = -4; a.head = 4; }
    else if (t < c.dig) { const k = E(c.shrug, c.shrug + 0.16, t, (x) => backO(x, 1.6)) * (1 - E(c.eye + 0.3, c.eye + 0.5, t)); a.mood = "innocent"; a.look = 3 * Math.sin(t * 6); a.head = 6 * k; a.headY = 6 * k; a.bob += 5 * k; RH = L2(RH, [HX + 132, 492], k); pal = k > 0.4 ? 1 : 0; a.blink = 0; }
    else if (t < c.late) { const k = E(c.dig, c.dig + 0.22, t), u = E(c.gFace + 0.2, c.gFace + 0.42, t); a.mood = t < c.gFace + 0.25 ? "cheer" : "smile"; a.head = 5 * Math.sin((t - c.dig) * 5.4) * (1 - u); RH = L2(L2(RH, [HX + 108 + 4 * Math.sin(t * 12), 356 + 5 * Math.sin(t * 14)], k), [HX + 62, 586], u); pt = k > 0.5 && u < 0.5 ? 1 : 0; a.look = 7 * u; a.faceX = 6 * u; }
    else if (t < c.shelfOut) { const k = E(c.late, c.late + 0.2, t, (x) => backO(x, 1.4)) * (1 - E(LE("h4"), LE("h4") + 0.2, t)); a.mood = t < LE("h4") ? "innocent" : "smile"; a.look = 6; a.faceX = 5; a.head = 6 * k; a.headY = 5 * k; RH = L2(RH, [HX + 130, 486], k); pal = k > 0.4 ? 1 : 0; }
    else if (t < c.off) { a.mood = "smile"; a.look = 6; a.lookY = -1; a.faceX = 5; }
    else if (t < c.stand) {
      const k = E(c.off + 0.12, c.off + 0.3, t, eo), cu = t >= c.look;
      Object.assign(a, { mood: cu ? (t > LS("h6") - 0.1 ? "fearD" : "fear") : "surprised", look: cu ? lerp(7, 0, E(c.look + 0.62, c.look + 0.7, t, lin)) : 7, lookY: cu && t < c.look + 0.3 ? 2 : 0, faceX: cu ? 0 : 6, wide: 1 + 0.26 * k, pupS: cu ? 0.5 : 1, head: 0.5 * Math.sin(t * 24), bob: 0, blink: inW(t, c.look + 0.4, c.look + 0.47) || inW(t, c.look + 0.54, c.look + 0.61) ? 1 : 0, sweat: cu ? clamp((t - c.look - 0.3) / 1.1) : 0 });
      if (t > LS("h6") - 0.1) { a.look = 7; a.lookY = -1; }
    } else {
      const k = E(c.stand + 0.05, c.stand + 0.4, t), f = t >= c.flower;
      Object.assign(a, { mood: f ? (t > c.flower + 0.45 ? "smile" : "innocent") : "fear", look: f ? 4 : 7, lookY: f ? -7 : -6 * k, faceX: f ? 2 : 5, faceY: -5 * k, wide: f ? 1.1 : 1.22, pupS: f ? 0.85 : 0.55, head: f ? 3 * Math.exp(-(t - c.flower) * 5) * Math.sin(t * 22) : 5 * k + 0.5 * Math.sin(t * 24), headY: (f ? 5 * Math.exp(-(t - c.flower) * 8) : 0) + 5 * k, bob: 0, blink: f && inW(t, c.flower + 0.3, c.flower + 0.37) ? 1 : 0, sweat: f ? 0 : clamp((t - c.stand - 0.5) / 1.2) });
    }
    P2.pose(byId("adnW"), a);
    const A = shoulder(HX, DY, 1, a, 0), B = shoulder(HX, DY, 1, a, 1);
    const up = [HX, 566 + 3 * Math.sin(t * 2.6)], dn = [HX - 50, 612], I = L2(up, dn, lo), r = lerp(-2 + 2 * Math.sin(t * 2.2), -13, lo), sc = lerp(1, 0.66, lo), pop = t < 0.3 ? 1 + 0.06 * Math.exp(-t * 12) * Math.cos(t * 30) : 1;
    setA("inv", "transform", `translate(${f1(I[0])} ${f1(I[1])}) rotate(${f1(r)}) scale(${(sc * pop).toFixed(3)})`);
    const at = (x, y) => { const q = r * Math.PI / 180; return [I[0] + sc * (x * Math.cos(q) - y * Math.sin(q)), I[1] + sc * (x * Math.sin(q) + y * Math.cos(q))]; };
    const LH = at(-100, 2), R0 = at(100, 2), Rr = L2(R0, RH, E(c.lower - 0.02, c.lower + 0.2, t));
    drawArm("aL", A, LH, 0, { need: 130 }); setA("invH", "transform", `translate(${f1(LH[0])} ${f1(LH[1])}) rotate(${f1(r)})`);
    drawArm("aR", B, Rr, 1, { need: 130, palm: pal, point: pt, rot: pal ? -30 : 0, down: pal }); drawArm("aRb", B, Rr, 1, { need: 130 }); { const fr = t >= c.lower + 0.02; setA("aRfr", "opacity", fr ? 1 : 0); setA("aRbk", "opacity", fr ? 0 : 1); } setA("invH2", "transform", `translate(${f1(R0[0])} ${f1(R0[1])}) rotate(${f1(r)})`); setA("invH2", "opacity", t < c.lower ? 1 : 0);
  }

  /* ================= THIS MORNING, in bed: he books ================= */
  function poseBed(t) {
    const a = { sit: 0, noL: 1, noR: 1, mood: t < c.tapZ ? "innocent" : "cheer", look: 0, lookY: 6, faceY: 4, wide: 1.08, bob: 1.2 * Math.sin(t * 2), head: 3 * Math.sin(t * 1.6) };
    P2.pose(byId("adnB"), a); const A = shoulder(0, 700, 1, a, 0), B = shoulder(0, 700, 1, a, 1), P = [0, 574 + 2 * Math.sin(t * 3)];
    setA("bPh", "transform", `translate(${P[0]} ${f1(P[1])})`); setA("bF", "transform", `translate(${P[0]} ${f1(P[1] + 18)})`);
    drawArm("bL", A, [P[0] - 40, P[1] + 22], 0, { need: 140 }); drawArm("bR", B, [P[0] + 40, P[1] + 22], 1, { need: 140 });
    poseClock("bc", 330, -230, 552); ["bPh", "bF"].forEach((q) => setA(q, "opacity", t < c.phIn + 0.3 ? 1 : 0));
  }

  /* ================= THE HALL: one frame ================= */
  const CATCH = [AX + 6, 566], TOSSH = [BR.x + 8, 128];
  function poseHall(t) {
    const yay = E(c.toss - 0.1, c.toss + 0.1, t) * (1 - E(c.girl, c.girl + 0.4, t));
    GUEST.forEach((L, i) => { const b = Math.abs(Math.sin(t * 8 + i * 1.3)); P2.pose(byId(`gu${i}`), { armL: (168 + 8 * Math.sin(t * 13 + i)) * yay, armR: -(168 + 8 * Math.sin(t * 12 + i * 2)) * yay, bob: lerp(2 * Math.sin(t * 2 + i), 12 * b, yay), head: 3 * Math.sin(t * 2.3 + i), mood: "cheer", look: t < c.land ? -4 : (GX[i] < AX ? 5 : -5), y: 0 }); });
    const dw = E(c.toss - 0.34, c.toss - 0.12, t) * (1 - E(c.toss - 0.12, c.toss, t)), tu = E(c.toss - 0.12, c.toss, t, ei), dn = E(c.toss + 0.3, c.toss + 0.6, t), gone = t >= c.toss;
    const br = { noL: 1, noR: 1, mood: gone ? "cheer" : "smile", head: gone ? 4 * Math.sin(t * 6) : 3, bob: -12 * dw + 10 * tu * (1 - dn), look: gone ? 6 : 2, lookY: gone ? -4 : 0, blink: 0 };
    P2.pose(byId("hBri"), br); const A = shoulder(BR.x, BR.y, 1, br, 0), B = shoulder(BR.x, BR.y, 1, br, 1);
    const h0 = [BR.x + 4, 452 + 40 * dw], hp = L2(L2(h0, TOSSH, tu), [BR.x + 4, 430], dn), sp = lerp(8, 46, tu * (1 - dn) * (gone ? 1 : 0));
    setA("bqB", "opacity", gone ? 0 : 1); setA("bqB", "transform", `translate(${f1(hp[0])} ${f1(hp[1])}) rotate(${f1(10 * Math.sin(t * 5))}) scale(.74)`);
    drawArm("brL", A, [hp[0] - sp, hp[1]], 0, { need: 124 }); drawArm("brR", B, [hp[0] + sp, hp[1]], 1, { need: 124 });
    const gd = { noL: 1, noR: 1, mood: "cheer", head: 3 * Math.sin(t * 4), bob: 5 * Math.abs(Math.sin(t * 7)), look: 5 }; P2.pose(byId("hDam"), gd);
    const GA = shoulder(BR.g, BR.y, 1, gd, 0), GB = shoulder(BR.g, BR.y, 1, gd, 1), cl = 20 + 20 * Math.abs(Math.sin(t * 11)); drawArm("hdL", GA, [BR.g - cl, 440], 0, { need: 130 }); drawArm("hdR", GB, [BR.g + cl, 440], 1, { need: 130 });
    /* Adnan does not see it coming */
    const hit = t >= c.land ? Math.exp(-(t - c.land) * 7) : 0, ln = t >= c.land, gl = E(c.girl, c.girl + 0.2, t), h8 = t >= LS("h8") - 0.06, wk = t >= c.wink;
    const a = { noL: 1, noR: 1, bob: 1.3 * Math.sin(t * 2.2) - 14 * hit, head: 2 * Math.sin(t * 1.7) + 6 * hit * Math.sin(t * 40), mood: "smile", look: -5, blink: blink(t, 0.5) };
    if (!ln) { const s = t > c.toss + 0.42; Object.assign(a, s ? { mood: "surprised", lookY: -6, look: -2, wide: 1.2, blink: 0, head: -5 } : { mood: "smile", look: -6, head: -3 }); }
    else if (t < c.girl) Object.assign(a, { mood: "surprised", wide: 1.18, look: 0, lookY: 6, faceY: 4, blink: inW(t, c.land + 0.26, c.land + 0.33) ? 1 : 0 });
    else if (!h8) Object.assign(a, { mood: t > LS("c1") + 0.5 ? "innocent" : "surprised", wide: 1.08, look: 7 * gl, faceX: 7 * gl, head: 4 * gl, lookY: 0 });
    else if (!wk) Object.assign(a, { mood: t > c.four - 0.06 ? "cheer" : "smile", look: 7, faceX: 7, head: 4 - 8 * E(c.four - 0.1, c.four + 0.1, t) });
    else Object.assign(a, { mood: "smirk", look: 0, faceX: 0, head: -5, blink: inW(t, c.wink + 0.3, c.wink + 0.4) ? 1 : 0 });
    P2.pose(byId("adnH"), a);
    const HA = shoulder(AX, HY, 1, a, 0), HB = shoulder(AX, HY, 1, a, 1);
    const u = clamp((t - c.toss) / (c.land - c.toss)); let Q = [CATCH[0], CATCH[1] - a.bob + 10 * hit], rot = 4 + 3 * Math.sin(t * 2.3);
    if (u < 1) { const CT = shot(c.toss).C, q = (1000 - CT.z) / (BR.Z - CT.z), P0 = [CT.x + (TOSSH[0] - CT.x) * q, CT.y + (TOSSH[1] - CT.y) * q]; Q = [lerp(P0[0], CATCH[0], u), lerp(P0[1], CATCH[1] - 10, u) - 4 * 430 * u * (1 - u)]; rot = 10 + 714 * u; }
    setA("haF", "opacity", ln ? 1 : 0); setA("haF", "transform", `translate(${f1(CATCH[0] + 2)} ${f1(Q[1] + 2)})`); setA("bqH", "opacity", gone ? 1 : 0); setA("bqH", "transform", `translate(${f1(Q[0])} ${f1(Q[1])}) rotate(${f1(rot)} 0 -70) scale(${(u < 1 ? lerp(0.62, 0.84, u) : 0.84).toFixed(3)})`);
    const re = E(c.land - 0.3, c.land - 0.06, t), gy = ln ? Q[1] : CATCH[1];
    drawArm("haL", HA, L2([AX - 64, 516], [CATCH[0] - 20, gy + 2], re), 0, { need: 130 });
    drawArm("haR", HB, L2([AX + 64, 516], [CATCH[0] + 24, gy - 8], re), 1, { need: 130 });
    /* Mia */
    const m = { noL: 1, noR: 1, mood: "smile", look: -6, faceX: -6, bob: 1.4 * Math.sin(t * 2 + 1), head: 1.5 * Math.sin(t * 1.4), blink: blink(t, 1.6) };
    if (!ln) Object.assign(m, { mood: "cheer", look: -6, lookY: -4, bob: 6 * Math.abs(Math.sin(t * 8)) });
    else if (t < c.girl) Object.assign(m, { mood: "surprised", wide: 1.16, blink: 0 });
    else if (t < LE("c1")) Object.assign(m, { mood: t > LS("c1") + 0.5 ? "smirk" : "smile", head: -5 });
    else if (t > c.four + 0.1) Object.assign(m, { mood: "cheer", head: 5 * Math.sin((t - c.four) * 9) * Math.exp(-(t - c.four) * 1.2), bob: 5 * Math.abs(Math.sin((t - c.four) * 9)) });
    P2.pose(byId("mia"), m); const MA = shoulder(MX, HY, 1, m, 0), MB = shoulder(MX, HY, 1, m, 1), gg = E(c.four + 0.1, c.four + 0.3, t);
    drawArm("miL", MA, L2([MX - 30, 478], [MX - 26, 462], gg), 0, { need: 124 }); drawArm("miR", MB, [MX + 30, 480], 1, { need: 124 });
  }
