  /* ================= the poses (pure functions of t) ================= */
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const runK = (t) => E(c.run, c.face + 0.06, t, (x) => x * x);
  const heroX = (t) => (t < c.app1 ? -24 : t < c.noon ? lerp(-60, 372, E(c.pass + 0.34, c.noon + 0.05, t, lin)) : t < c.three ? lerp(-330, -40, E(c.tip - 0.1, c.teen + 0.3, t, lin)) : lerp(118, 96, runK(t)));
  const boing = (id, t, t0, a = 1) => { const bo = byId(id).querySelector(".boing"); if (!bo) return; const q = t >= t0 ? Math.exp(-(t - t0) * 4.2) * Math.cos((t - t0) * 19) : 0; bo.setAttribute("transform", `translate(80 96) scale(${(1 - 0.2 * a * q).toFixed(3)} ${(1 + 0.4 * a * q).toFixed(3)}) translate(-80 -96)`); };
  const clockMin = (t) => (t < c.noon ? 600 + t / 8 : t < c.three ? lerp(602, 720, E(c.noon - 0.04, c.noon + 0.42, t)) : lerp(722, 900, E(c.three - 0.04, c.three + 0.46, t)));
  function poseFront(t) {
    const a = att(t), X = heroX(t);
    [0, 1, 2].forEach((i) => setA(`sky${i}`, "visibility", i === a ? "visible" : "hidden"));
    poseClock("fc", FCL.x, FCL.y, clockMin(t)); setA("pole", "transform", `translate(0 ${f1((t * 34) % 80 - 40)})`);
    /* the queue behind the glass */
    if (t < c.call - 0.1) QK.forEach((_, i) => {
      const hit = t >= c.stare && t < c.noon, tn = E(c.stare + i * 0.02, c.stare + 0.12 + i * 0.02, t), fol = t >= c.pass && t < c.noon, seeTeen = t >= c.teen && a === 1;
      P2.pose(byId(`q${i}`), { s: QS, mood: hit ? (fol ? "dead" : "flat") : seeTeen ? "innocent" : ["bored", "flat", "bored", "closed"][i], wide: hit && !fol ? 1 + 0.22 * tn : 1, pupS: hit && !fol ? 0.8 : 1, look: hit ? (fol ? 6 : 0) : seeTeen ? 6 : [4, -4, 5, 0][i], lookY: hit && !fol ? 4 : 0, head: hit ? (fol ? 5 : 0) : 3 * fl(t, 1.3, i * 2), bob: 1.1 * fl(t, 1.8, i) + 5 * spring(t, c.stare + i * 0.02, 22, 6), blink: hit || i === 3 ? 0 : blink(t, i * 0.7), armL: 4, armR: -4 }); });
    else {
      /* he is busy: the clipper on a head, the phone buzzing on the sill */
      const sh = E(c.shrug, c.shrug + 0.16, t), bz = t >= c.ring && t < c.mstop, s = 0.74, e = { s, noL: 1, noR: 1, mood: sh > 0.5 ? "sad" : "flat", look: sh > 0.5 ? 6 : bz ? 5 : -5, lookY: sh > 0.5 ? 0 : 5, faceX: sh > 0.5 ? 4 : 0, head: 2 * fl(t, 2) + 5 * sh, bob: 1.2 * fl(t, 2) + 4 * sh, blink: blink(t, 0.4) };
      P2.pose(byId("fe"), e); P2.pose(byId("fcl"), { s: 0.66, noL: 1, noR: 1, mood: sh > 0.5 ? "bored" : "closed", look: 5, head: -4 + 1.2 * fl(t, 9), bob: fl(t, 2) });
      const A = shoulder(-104, 424, s, e, 0), B = shoulder(-104, 424, s, e, 1), H = L2([-160 + 6 * fl(t, 8), 214], [-168, 196], sh);
      drawArm("feL", A, H, 0, { need: 100, sleeve: 0.4 }); drawArm("feR", B, L2([-40, 318], [-24, 214], sh), 1, { need: 108, sleeve: 0.4, palm: sh > 0.4 });
      setA("fcp", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(-150 + 4 * fl(t, 30))}) scale(.62)`);
      const bzz = bz ? 3 * fl(t, 70) : 0; setA("fph", "transform", `translate(${f1(2 + bzz)} 332) rotate(${f1(6 + bzz * 1.4)})`);
      [0, 1, 2].forEach((i) => { const u = ((t - c.ring) * 2.2 + i / 3) % 1; setA(`fw${i}`, "opacity", bz ? f1(1 - u) : 0); setA(`fw${i}`, "transform", `translate(${f1(20 + 12 * i)} 344) scale(${f1(0.7 + 0.25 * i)})`); });
    }
    /* the door */
    const op = a === 1 ? E(c.teen + 0.3, c.teen + 0.5, t, eo) * (1 - E(c.shutD - 0.12, c.shutD, t, ei)) : 0; setA("fdoor", "transform", `translate(${DRS.x} ${DRS.y}) scale(${(1 - 0.82 * op).toFixed(3)} 1)`);
    /* the faster one */
    if (a === 1 && t >= c.teen - 0.05) {
      const p1 = t < c.teenIn, x = teenX(t), id = p1 ? "teen2" : "teen", s = p1 ? 0.84 : lerp(0.78, 0.7, teenIn(t)), y = p1 ? 640 : 596, m = { s, noL: 1, noR: 1, x, mood: "cheer", look: 5, faceX: 5, lean: p1 ? 8 : 2, bob: 2 * fl(t, 12), legL: p1 ? -10 : 0, legR: p1 ? 12 : 0 };
      P2.pose(byId(id), m); const sx = x + 20 * s, sy = y - 12; setA(p1 ? "scoo2" : "scoo", "transform", `translate(${f1(sx)} ${f1(sy)}) scale(${f1(s * 10) / 10})`);
      const A = shoulder(0, y, s, m, 0), B = shoulder(0, y, s, m, 1), hb = [sx + 48 * s, sy - 150 * s];
      drawArm(p1 ? "te2L" : "teL", A, [hb[0] - 18 * s, hb[1]], 0, { need: 90, down: 1 }); drawArm(p1 ? "te2R" : "teR", B, [hb[0] + 18 * s, hb[1]], 1, { need: 84, down: 1 });
    }
    /* the friend from behind: he comes up under the window */
    if (t >= c.app1 && t < c.pass) { const up = E(c.app1 + 0.05, c.app1 + 0.6, t), sc = E(c.stare + 0.2, c.stare + 0.34, t); P2.pose(byId("smB"), { s: 0.94, x: -100 + 4 * fl(t, 3), y: lerp(250, 118, up) + 26 * sc, head: 4 * fl(t, 2.6) * (1 - sc), bob: 1.2 * fl(t, 2.4) }); return; }
    /* the friend */
    const walk = (a === 0 && t >= c.pass + 0.34) || (a === 1 && t < c.teen + 0.3), w = walk ? fl(t, a === 1 ? 8.5 : 11) : 0, s = { noL: 1, noR: 1, x: X, bob: 4 * Math.abs(w) + 1.2 * fl(t, 2.1), legL: (a === 1 ? 9 : 15) * w, legR: -(a === 1 ? 9 : 15) * w, look: 5 * fl(t, 2.6), head: 2 * fl(t, 1.9), mood: "innocent", blink: blink(t, 0.5) };
    let L = [X - 62, 470], R = [X + 92, 410], pL = 0, rr = 6 + 3 * fl(t, 2); const dr = [0, 46, 112][a];
    if (a === 0 && t < c.app1) {
      if (t >= c.dt) { s.look = t < c.rose ? -4 : 0; s.lookY = t < c.rose ? -6 : 0; s.mood = t < c.stuck ? "smile" : t < c.rose ? "fear" : "smile"; s.blink = 0; s.head = t < c.stuck ? 3 * fl(t, 20) * E(c.comb, c.comb + 0.1, t) : 2 * fl(t, 2); }
      const k = E(c.dt - 0.3, c.comb, t) * (1 - E(c.stuck + 0.12, c.stuck + 0.4, t)); L = L2(L, [X - 46 + 14 * fl(t, 20) * (t >= c.comb && t < c.stuck ? 1 : 0), 206], k);
      R = L2(R, [X + 92, 330 + 4 * fl(t, 6)], E(c.rose - 0.1, c.rose + 0.14, t, (x) => backO(x, 1.6)));
    }
    if (a === 0 && t >= c.pass) { const wh = t >= c.whis; s.mood = wh ? "smile" : "innocent"; s.look = 6; s.lookY = -7; s.faceX = 4; s.head = -5 + 3 * fl(t, 5); s.blink = 0; R = [X + 70, 452 + 6 * w]; L = [X - 58, 452 - 6 * w]; rr = 20 + 8 * w; }
    if (a === 1) { s.mood = t < c.teen + 0.1 ? "smirk" : t < c.teenIn ? "fearD" : "sad"; s.look = t < c.teen + 0.1 ? 6 : t < c.teenIn ? lerp(-6, 6, E(c.teen + 0.2, c.teenIn - 0.1, t)) : 5; s.faceX = 4; s.lean = walk ? 4 : 0; L = [X - 70, 396 + 8 * w]; R = [X + 76, 396 - 8 * w]; s.wide = t >= c.teen + 0.1 ? 1.2 : 1; s.blink = 0; }
    if (a === 2) {
      const sp = t >= c.spot, rn = runK(t), run = rn > 0 && rn < 1; s.mood = sp ? (t < c.run ? "flat" : "stern") : t >= c.shrug ? "sad" : "innocent"; s.look = sp ? 0 : -6; s.lookY = sp ? 0 : -2; s.faceX = sp ? 0 : -5; s.wide = sp ? 1.15 : 1; s.blink = sp && inW(t, c.spot + 0.14, c.spot + 0.22) ? 1 : sp ? 0 : s.blink; s.head = sp ? 2 * fl(t, 2) : -4 + 2 * fl(t, 2);
      if (run) { const r = fl(t, 20); s.legL = 18 * r; s.legR = -18 * r; s.bob = 7 * Math.abs(r); }
      pL = sp ? 1 - E(c.spot + 0.06, c.spot + 0.22, t) : E(c.call - 0.1, c.call + 0.12, t); L = L2([X - 64, 452], [X - 70, 296], pL); R = L2([X + 78, 430], [X + 128, 330], E(c.run + 0.1, c.face, t)); if (t >= c.run + 0.1) L = L2(L, [X - 128, 330], E(c.run + 0.1, c.face, t));
    }
    P2.pose(byId("sm"), s); boing("sm", t, a === 0 ? c.stuck : a === 1 ? c.teen + 0.34 : c.face, a === 1 ? 1.1 : 0.6);
    const A = shoulder(0, GY, 1, s, 0), B = shoulder(0, GY, 1, s, 1);
    drawArm("smL", A, L, 0, { need: 136 }); drawArm("smR", B, R, 1, { need: 132 });
    setA("smp", "opacity", a === 2 ? 1 : 0); setA("smp", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1] - 16)}) rotate(${f1(12 - 60 * (1 - pL))})`);
    const ck = t >= c.comb ? 1 : 0, hy = GY - 432 - s.bob; setA("cmbG", "opacity", ck); setA("cmbG", "transform", t < c.stuck ? `translate(${f1(L[0] + 12)} ${f1(L[1] - 22)}) rotate(-18)` : `translate(${f1(X - 36 + (s.head || 0) * 1.4)} ${f1(hy + 14 - 4 * spring(t, c.stuck, 26, 6))}) rotate(${f1(-22 + 2 * (s.head || 0))})`);
    setA("roseG", "transform", `translate(${f1(R[0])} ${f1(R[1])}) rotate(${f1(rr)})`); setA("rsT", "transform", `rotate(${f1(dr + 4 * fl(t, 3))} 0 -26)`);
    [0, 1, 2].forEach((i) => { const t0 = (a === 1 ? c.teen + 0.35 : c.call + 0.3) + i * 0.24, u = (t - t0) / 1.0, on = a > 0 && u > 0 && u < 1; setA(`pt${i}`, "opacity", on ? 1 : 0); if (on) setA(`pt${i}`, "transform", `translate(${f1(R[0] + 22 + 16 * fl(t, 6, i))} ${f1(R[1] - 20 + 190 * u)}) rotate(${f1(200 * u + i * 60)})`); });
    [0, 1, 2].forEach((i) => { const u = (t - c.whis - i * 0.2) / 0.8, on = a === 0 && u > 0 && u < 1; setA(`nt${i}`, "opacity", on ? 1 : 0); if (on) setA(`nt${i}`, "transform", `translate(${f1(X + 104 + 40 * u + 10 * fl(t, 8, i))} ${f1(216 - 130 * u)}) scale(${f1(0.9 + 0.2 * i)})`); });
  }
  /* ---------- the bush ---------- */
  function poseBush(t) {
    const self = t >= c.self && t < c.duo, two = t >= c.duo - 0.12, flp = t >= c.flip, hid = E(c.rev + 0.02, c.rev + 0.3, t, (x) => backO(x, 1.3));
    const s = { noL: 1, noR: 1, y: lerp(120, 0, hid), bob: 1.2 * fl(t, 2), mood: self ? (t < c.self + 0.3 ? "shock" : "innocent") : two ? "smile" : flp ? "fear" : t < LE("t1") + 0.1 ? "innocent" : "bored", look: self ? 0 : two ? -6 : flp ? 6 : 0, lookY: flp && !self && !two ? 2 : 0, faceX: two ? -5 : flp && !self ? 4 : 0, wide: self ? 1.22 : 1.05, pupS: self ? 0.72 : 1, head: self ? 1.5 * fl(t, 3) : 2 * fl(t, 1.8), blink: self ? (inW(t, LS("t2") + 0.34, LS("t2") + 0.44) ? 1 : 0) : blink(t, 0.2) };
    P2.pose(byId("tr"), s);
    const A = shoulder(TX, TY, 1, s, 0), B = shoulder(TX, TY, 1, s, 1), H = two ? [TX + 74, TY - 150] : self ? [TX + 150, TY - 130] : [TX + 104, TY - 246 + s.y + 2 * fl(t, 3)];
    drawArm("trL", A, [TX - 70, TY - 130 + s.y], 0, { need: 128 }); drawArm("trR", B, H, 1, { need: 132 });
    const q = flp ? Math.cos(Math.PI * E(c.flip, c.flip + 0.26, t)) : 1, qx = (q < 0 ? -1 : 1) * Math.max(0.12, Math.abs(q)); setA("trp", "opacity", self ? 0 : 1); setA("trp", "transform", `translate(${f1(H[0])} ${f1(H[1] - 18)}) scale(${qx.toFixed(3)} 1) rotate(6)`);
    setA("trF", "transform", `translate(${f1(H[0] + 12)} ${f1(H[1] - 16)})`); setA("trF", "opacity", self ? 0 : 1);
    const hx = TX + (s.head || 0) * 2.4, hy = TY - 432 + 60 + s.y - s.bob; setA("twg", "transform", `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(s.head)})`);
    const ph = Math.floor(t * 2.6) % 3 === 0 ? 9 : 0, hop = spring(t, c.self, 22, 6) * 10; setA("pg", "transform", `translate(${f1(hx - 14)} ${f1(hy - 92 - Math.max(0, hop))})`); setA("pgH", "transform", `translate(${ph} ${ph ? 3 : 0})`);
    if (two) { const k = E(c.duo - 0.12, c.duo + 0.14, t), m = { s: 0.9, noL: 1, noR: 1, x: lerp(-160, 0, k), mood: "smirk", look: 6, faceX: 5, head: 3 + 2 * fl(t, 2), bob: 1.3 * fl(t, 2.2), blink: blink(t, 0.7) }; P2.pose(byId("sb"), m); boing("sb", t, 0, 0);
      const C = shoulder(SX, SY, 0.9, m, 0), D = shoulder(SX, SY, 0.9, m, 1), hh = [SX + m.x + 92, SY - 236 + 3 * fl(t, 3)]; drawArm("sbL", C, [SX + m.x - 58, SY - 130], 0, { need: 120 }); drawArm("sbR", D, hh, 1, { need: 122 });
      setA("sbp", "transform", `translate(${f1(hh[0])} ${f1(hh[1] - 18)}) rotate(6)`); setA("sbF", "transform", `translate(${f1(hh[0] + 10)} ${f1(hh[1] - 14)})`);
      setA("cmb2G", "transform", `translate(${f1(SX + m.x - 32)} ${f1(SY - 376 - m.bob)}) rotate(-20) scale(.9)`); }
  }
  /* ---------- the shop ---------- */
  function poseShop(t) {
    const two = t >= c.vf2, rare = t >= c.vrsta, lk = t >= c.look, on = t >= c.clipOn && !lk;
    poseClock("sc", 236, -216, two ? 1056 + t / 60 : 1048 + t / 60);
    setA("lapA", "visibility", two ? "hidden" : "visible"); setA("lapB", "visibility", two ? "visible" : "hidden");
    const nr = E(c.look, c.look + 0.2, t), e = { s: RS, noL: 1, noR: 1, mood: two ? (lk ? "menace" : "smirk") : rare ? "cheer" : "smile", look: two ? (lk ? 0 : -5) : rare ? 0 : -3, lookY: two ? (lk ? 0 : 6) : rare ? 0 : 5, faceX: two && lk ? 0 : -2, wide: 1, head: two ? lerp(5, -2, nr) : rare ? 3 : 2 * fl(t, 2), bob: 1.2 * fl(t, 2) * (lk ? 0.3 : 1), blink: two ? (inW(t, c.look + 0.28, c.look + 0.36) ? 1 : 0) : blink(t, 0.9) };
    P2.pose(byId("ed"), e);
    const SL = shoulder(RX, RY, RS, e, 0), SR = shoulder(RX, RY, RS, e, 1);
    setA("sci", "opacity", two ? 0 : 1); setA("cpr", "opacity", two ? 1 : 0);
    if (!two) {
      const cut = t < c.rare + 0.1, H = cut ? [lerp(-58, -40, 0.5 + 0.5 * fl(t, 12)), 268 + 8 * fl(t, 12)] : [-96, 250 + 3 * fl(t, 3)], sn = cut ? Math.max(0, fl(t, 26)) : 0.5, hr = cut ? 70 : -20;
      setA("sciA", "transform", `rotate(${f1(-16 * sn)})`); setA("sciB", "transform", `rotate(${f1(16 * sn)})`); setA("sci", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr}) translate(0 -18)`); setA("edK", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr})`);
      drawArm("edL", SL, H, 0, { need: 190, sleeve: 0.4 }); drawArm("edR", SR, rare ? [176, 170 + 4 * fl(t, 4)] : [130, 350], 1, { need: 190, sleeve: 0.4, palm: rare });
      P2.pose(byId("cs"), { sit: SIT, noL: 1, noR: 1, mood: rare ? "grin" : "cheer", look: 0, head: 2 * fl(t, 2.2), bob: 1.2 * fl(t, 2) + 5 * spring(t, c.vrsta, 20, 5) });
      const m = { s: 0.98, mood: rare ? "grin" : "smile", look: 6, faceX: 5, head: 3 + 2 * fl(t, 1.8), bob: 1.2 * fl(t, 2.1) + 5 * spring(t, c.vrsta + 0.06, 20, 5), noL: 1, noR: 1, blink: blink(t, 0.3) }; P2.pose(byId("wt"), m);
      const A = shoulder(-212, 660, 0.98, m, 0), B = shoulder(-212, 660, 0.98, m, 1); drawArm("wtL", A, [-274, 532], 0, { need: 130 }); drawArm("wtR", B, [-150, 532], 1, { need: 130 });
    } else {
      const app = E(c.vf2 + 0.1, c.mstop3, t, lin), H = lk ? [104, 214] : [lerp(196, 104, app), lerp(120, 214, app) + 3 * fl(t, 5)];
      setA("cpr", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(-128 + (on ? 2 * fl(t, 60) : 0))})`); setA("edK", "transform", `translate(${f1(H[0] + 2)} ${f1(H[1])}) rotate(56)`);
      drawArm("edR", SR, H, 1, { need: 190, sleeve: 0.4 }); drawArm("edL", SL, [-52, 282], 0, { need: 130, sleeve: 0.4 });
      P2.pose(byId("ct"), { sit: SIT, noL: 1, noR: 1, mood: "fear", look: 6, lookY: -6, wide: 1.25, pupS: 0.6, head: 0.8 * fl(t, 24) - 2, bob: fl(t, 2), sweat: ((t - c.vf2) / 1.0) % 1, blink: 0 });
    }
    setA("cape", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
  }
  /* ---------- behind the ficus ---------- */
  function poseFic(t) {
    const s = { noL: 1, noR: 1, mood: t < c.fic + 0.4 ? "fear" : "grin", look: 0, wide: 1.15, pupS: 0.8, head: 2 * fl(t, 2), bob: 1.2 * fl(t, 2) + 6 * spring(t, c.fic + 0.05, 20, 5), blink: inW(t, c.fic + 0.28, c.fic + 0.36) ? 1 : 0 };
    P2.pose(byId("fs"), s); const A = shoulder(0, 600, 1, s, 0), B = shoulder(0, 600, 1, s, 1), H = [104, 356];
    drawArm("fsL", A, [-64, 470], 0, { need: 130 }); drawArm("fsR", B, H, 1, { need: 130 }); setA("fsp", "transform", `translate(${H[0]} ${H[1] - 18}) rotate(6)`); setA("fsF", "transform", `translate(${H[0] + 12} ${H[1] - 16})`);
  }
