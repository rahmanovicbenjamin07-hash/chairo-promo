  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  const put = (id, x, y, r = 0, s = 1) => setA(id, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`);
  const vis = (id, v) => setA(id, "opacity", v ? 1 : 0);
  const text = (id, v) => { const e = byId(id); if (e.textContent !== v) e.textContent = v; };
  const sleeveC = (id, col) => { const e = byId(id).querySelector(".sl"); if (e.getAttribute("stroke") !== col) e.setAttribute("stroke", col); };
  const HY = DY + SIT - 326;                                    // the middle of a seated head
  /* ================= the wall: the years ================= */
  function poseWall(t) {
    const a = E(c.cal1 + 0.45, c.cal1 + 0.95, t, lin), b = E(c.cal2 + 0.45, c.cal2 + 1.1, t, lin), r2 = (v) => Math.round(v * 100) / 100;
    setA("e0", "opacity", a >= 1 ? 0 : 1); setA("e1", "opacity", b >= 1 ? 0 : r2(a)); setA("e2", "opacity", r2(b));
    const y = t < c.cal2 ? 2004 + 10 * a : 2014 + 12 * b, Y = Math.floor(y + 1e-6), q = y - Y, run = (a > 0 && a < 1) || (b > 0 && b < 1);
    text("yr", String(run ? Y + 1 : Y)); text("yrF", String(Y));
    const top = CY - CH / 2 + 42, f = run ? 1 - q : 1; vis("pgF", run); setA("pgF", "transform", `translate(0 ${f1(top)}) scale(1 ${Math.max(0.02, f).toFixed(3)}) translate(0 ${f1(-top)})`);
    const n = SC(t); poseClock("sc", 290, -270, n < 2 ? 600 + 8 * n : n < 4 ? 915 + 25 * (n - 2) : n === 4 ? 1065 : n === 5 ? 1110 : n === 6 ? 594 : 603);
  }
  /* ================= 2004 ================= */
  function poseKid(t) {
    const w = (x) => Math.sin(t * x), n = SC(t), k = { s: KS, noL: 1, noR: 1, mood: "fearD", look: -3, lookY: -6, head: 2.2 * w(9), bob: 1.2 * w(7), blink: 0, wide: 1.15 };
    if (t < LS("m1") - 0.05) Object.assign(k, { look: 0, lookY: t < 0.75 ? 0 : -6, head: 5 * w(11) });
    let up = 1;
    if (n === 1) {
      up = 1 - E(c.ears, c.ears + 0.3, t);
      Object.assign(k, t < c.ears ? { mood: "closed", wide: 1, look: 0, lookY: 0, head: 1.5 * w(8) } : t < LE("m2") - 0.12 ? { mood: "innocent", wide: 1.1, look: 6 * Math.sign(w(9)), lookY: 0, head: 5 * w(9) } : { mood: "cheer", wide: 1, look: 0, head: 5 * w(5), bob: 2.5 * Math.abs(w(7)) });
    }
    P2.pose(byId(n ? "kid1" : "kid0"), k);
    const ex = 52, ey = KY - 320 * KS - k.bob, A = [[-ex, ey], [ex, ey]], R = [[-84, 500], [84, 500]];
    [0, 1].forEach((i) => drawArm(i ? "kaR" : "kaL", shoulder(0, KY, KS, k, i), L2(R[i], A[i], up), i, { need: 150 }));
  }
  /* ================= the barber behind the chair: Meho (2004, 2014) ================= */
  function poseMeho(t) {
    const w = (x) => Math.sin(t * x), n = SC(t), k = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 2, lookY: 6, faceY: 4, bob: 1.6 * w(1.9), head: 1.4 * w(1.2), blink: blink(t, 2.1) };
    if (n === 0 && t > LS("m1") - 0.06) Object.assign(k, { mood: "cheer", head: -3 });
    if (n === 1) Object.assign(k, { mood: t > LS("m2") ? "cheer" : "smile", head: 3 });
    if (n === 2 && t > LS("t1") + 0.1) Object.assign(k, { mood: "cheer", head: 3 * w(4) });
    if (n === 3) Object.assign(k, t < LS("t2") - 0.05 ? { mood: "smile" } : t < c.broom ? { mood: "innocent", blink: 0 } : { mood: "smirk", look: 4, lookY: 5, head: 4, blink: 0 });
    if (n === 4) {
      Object.assign(k, { look: -6, lookY: 3, faceY: 0, faceX: -4 });
      if (t > LS("t3")) Object.assign(k, { mood: t < LS("m5") - 0.06 ? "innocent" : "smirk", head: -3, blink: 0 });
      if (t >= c.who - 0.04) Object.assign(k, { mood: "innocent", look: 7, lookY: 2, faceX: 5, head: 4 });
      if (t >= c.me) Object.assign(k, { mood: t < LS("m6") ? "flat" : "smile", look: -2, lookY: 4, faceX: 0, head: 0 });
    }
    P2.pose(byId(n < 2 ? "meho0" : "meho1"), k);
    const SL = shoulder(ZX, ZY, ZS, k, 0), SR = shoulder(ZX, ZY, ZS, k, 1), tools = n === 0 || n === 2, br = n === 2 || n === 3, g = n === 3 ? E(c.broom, c.broom + 0.24, t, eo) : 0;
    let HL = [-136, 384], HR = [96, 384];
    if (n === 0) { HL = [-112, 300 + 3 * w(3)]; HR = [126 + 5 * w(4), 268 + 8 * w(5)]; }
    if (n === 2) { HL = [-120, 300 + 3 * w(3)]; HR = [116 + 4 * w(4), 262 + 5 * w(5)]; }
    if (n === 1) HR = L2([96, 384], [118, 322], E(c.ears - 0.1, c.ears + 0.15, t));
    if (n === 3) HR = L2([110, 384], [192, 336], g);
    ["cbM", "cfM", "sciM", "sfM"].forEach((id) => vis(id, tools)); put("cbM", HL[0], HL[1] - 30, 24); put("cfM", HL[0], HL[1], 12); put("sciM", HR[0], HR[1] - 8, -38); put("sfM", HR[0], HR[1], -20);
    const sn = tools ? 13 * Math.max(0, Math.sin(t * 15)) : 0, sci = byId("sciM"); sci.querySelector(".b1").setAttribute("transform", `rotate(${f1(-5 - sn)})`); sci.querySelector(".b2").setAttribute("transform", `rotate(${f1(5 + sn)})`);
    vis("brM", br); put("brM", lerp(206, 192, g), 356 - 20 * g, lerp(7, 3, g) + 5 * spring(t, c.broom + 0.24, 20, 6));
    drawArm("bmL", SL, [HL[0], HL[1] + 4], 0, { need: 250, sleeve: -0.62 }); drawArm("bmR", SR, HR, 1, { need: 250, sleeve: -0.62 });
  }
  /* ================= sixteen ================= */
  function poseTeen(t) {
    const w = (x) => Math.sin(t * x), n = SC(t);
    if (n === 2) {
      const k = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: -2, lookY: -5, head: 2 * w(2), bob: 1.3 * w(2), blink: blink(t, 0.6) };
      if (t > LS("t1") - 0.08) Object.assign(k, { mood: "smirk", look: 0, lookY: 0, head: 5, blink: 0 }); P2.pose(byId("teenL"), k); setA("capeC", "transform", `translate(0 ${f1(0.8 * w(2))})`);
    }
    if (n === 3) {
      const k = { sit: SIT, noL: 1, noR: 1, mood: "cheer", look: 0, head: 5 * w(4), bob: 1.4 * w(2), blink: 0 }, q = E(LS("t2") - 0.1, LS("t2") + 0.16, t, eo), d = E(c.broom + 0.1, c.broom + 0.4, t), palm = q > 0.5 && d < 0.5;
      if (q > 0.1) Object.assign(k, { mood: "innocent", look: -3, lookY: -6, head: 4 }); if (t > c.broom + 0.1) Object.assign(k, { mood: t > LE("m4") - 0.15 ? "dead" : "innocent", look: 7, lookY: -1, head: 3 });
      P2.pose(byId("teenC"), k); vis("pkt", q > 0.3);
      [0, 1].forEach((i) => { const s = i ? 1 : -1; drawArm(i ? "ttR" : "ttL", shoulder(0, DY, 1, k, i), L2(L2([s * 172, 484], [s * 152, 452], q), [s * 172, 484], d), i, { need: 150, palm }); });
    }
    if (n === 4) {
      const sw = t < LS("t3") - 0.1 ? 1 : 0, s = sw * w(6), k = { s: TSW.s, noL: 1, noR: 1, mood: "smile", look: 5, lookY: sw ? 7 : 0, faceX: 4, faceY: sw ? 4 : 0, head: 3 + 2 * s, bob: 1.5 * Math.abs(s), lean: 2 * s, blink: blink(t, 0.4) };
      if (!sw) Object.assign(k, { mood: "surprised", look: 6, lookY: -4, head: -3, blink: 0 }); if (t > LS("m5")) Object.assign(k, { mood: "innocent", look: 7, lookY: -1, head: 3 }); if (t > LS("m6") + 0.15) Object.assign(k, { mood: "surprised", wide: 1.2, look: 6, lookY: -3 });
      P2.pose(byId("teenS"), k); const G = [TSW.x + 124, 408], r = 9 * s + 4, a = r * Math.PI / 180, G2 = [G[0] - 86 * Math.sin(a), G[1] + 86 * Math.cos(a)]; put("brT", G[0], G[1], r, 1.09);
      drawArm("tsR", shoulder(TSW.x, TSW.y, TSW.s, k, 1), G, 1, { need: 150 }); drawArm("tsL", shoulder(TSW.x, TSW.y, TSW.s, k, 0), G2, 0, { need: 190, down: 1 });
      const cu = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: -5, faceX: -4, head: 2 * w(1.6), bob: 1.2 * w(1.8), blink: blink(t, 1.7) }, h = E(c.who, c.who + 0.16, t, (x) => backO(x, 1.4));
      if (t >= LS("t3")) Object.assign(cu, { mood: "innocent", blink: 0 }); if (t >= c.who - 0.08) Object.assign(cu, { mood: "fearD", wide: 1.2, look: 0, faceX: 0, head: t < c.me ? 9 * Math.sin((t - c.who) * 16) : 0 });
      P2.pose(byId("cust"), cu);
      [0, 1].forEach((i) => { const q = i ? 1 : -1; drawArm(i ? "cuR" : "cuL", shoulder(HX, DY, 1, cu, i), L2([HX + q * 52, 572], [HX + q * 36, HY - 62], h), i, { need: h > 0.4 ? 250 : 150 }); });
    }
  }
  /* ================= Meho in his own chair ================= */
  function poseChair(t) {
    const w = (x) => Math.sin(t * x), m = { sit: SIT, noL: 1, noR: 1, mood: "closed", head: 0, bob: 1.2 * w(1.8) };
    if (t > c.see) Object.assign(m, { mood: "innocent", wide: 1.25, look: 0, lookY: -5, blink: 0 }); if (t > LS("m7") - 0.06) Object.assign(m, { mood: "dead", wide: 1, look: 0, lookY: 0 });
    if (t > LS("t4")) Object.assign(m, { look: -3, lookY: -5, head: -2 }); if (t > c.no) Object.assign(m, { mood: "dead", look: 0, lookY: 0, head: 0 }); if (t > LS("m9") - 0.06) Object.assign(m, { mood: "cheer", head: 5 });
    P2.pose(byId("mehoX"), m); setA("capeC", "transform", `translate(0 ${f1(0.8 * w(2))})`);
    const k = { s: TS, noL: 1, noR: 1, mood: "fearD", wide: 1.15, look: 2, lookY: 6, faceY: 4, head: 2 * w(20) * (t < LS("m7") ? 1 : 0), bob: 1.2 * w(3), sweat: clamp((t - c.see) / 1.1) };
    if (t > LS("t4") - 0.08) Object.assign(k, { mood: "surprised", head: 4, wide: 1 }); if (t > c.no) Object.assign(k, { mood: "sad", head: 0 }); if (t > LS("m9") + 0.15) Object.assign(k, { mood: "cheer", head: -4, bob: 3 * Math.abs(w(7)) });
    P2.pose(byId("teenB"), k); ["btL", "btR"].forEach((id) => sleeveC(id, GREEN));
    const HR = [128, 318 + 2 * w(30)]; vis("clip", 1); vis("cfT", 1); put("clip", HR[0], HR[1], -30, 1.02); put("cfT", HR[0], HR[1], -16);
    drawArm("btL", shoulder(ZX, TBY, TS, k, 0), [-140, 384], 0, { need: 240 }); drawArm("btR", shoulder(ZX, TBY, TS, k, 1), HR, 1, { need: 240 });
  }
  /* ================= 2026 ================= */
  function poseNow(t) {
    const w = (x) => Math.sin(t * x), n = SC(t), k = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 0, lookY: 4, bob: 1.6 * w(1.9), head: 1.4 * w(1.2), blink: blink(t, 1.1) };
    if (n === 6) {
      if (t > c.in + 0.2) Object.assign(k, { mood: "surprised", look: 7, lookY: 1, faceX: 5, head: 3, blink: 0 }); if (t > LS("a1") - 0.06) Object.assign(k, { mood: "smirk" }); if (t > LS("o2")) Object.assign(k, { mood: "innocent" }); if (t > LS("a2") - 0.06) Object.assign(k, { mood: "cheer", head: 4 });
      if (t > c.phOut - 0.3) { const q = E(c.push + 0.06, c.push + 0.24, t); Object.assign(k, { mood: "smile", look: 0, faceX: 0, lookY: lerp(-2, 7, q), faceY: lerp(0, 8, q), head: 0 }); if (t > c.push + 0.3) Object.assign(k, { mood: "cheer", head: 4 }); }
      const g = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: 0, head: 1.5 * w(1.6), bob: 1.2 * w(1.8), blink: blink(t, 1.7) };
      if (t > c.in + 0.3) Object.assign(g, { look: 6, faceX: 4, head: 3 }); if (t > LS("o2")) Object.assign(g, { mood: "innocent", blink: 0 }); if (t > LS("a2")) Object.assign(g, { mood: "cheer", head: 5 * w(9) });
      P2.pose(byId("custC"), g); setA("capeC", "transform", `translate(0 ${f1(0.8 * w(2))})`);
      const u = E(c.in, c.in + 0.75, t, eo), x = lerp(300, 0, u), wk = 1 - u, ph = E(LS("a2") + 0.45, LS("a2") + 0.75, t);
      const o = { s: OLD.s, x, noL: 1, noR: 1, mood: "smile", look: -6, faceX: -4, lookY: -2, head: -2 + 1.6 * w(1.8), bob: 1.2 * w(2) + 5 * wk * Math.abs(w(9)), legL: 11 * wk * w(9), legR: -11 * wk * w(9), blink: blink(t, 0.5) };
      if (t > LS("a1") + 0.3) Object.assign(o, { mood: "innocent", blink: 0 }); if (t > LS("o2") - 0.06) Object.assign(o, { mood: "surprised", wide: 1.15, head: 4 }); if (ph > 0.3) Object.assign(o, { mood: "smile", wide: 1, look: -3, lookY: 7, faceX: -2, faceY: 4, head: -3 });
      P2.pose(byId("oldS"), o); const X = OLD.x + x, HL = L2([X - 96, 486], [X - 56, 452], ph), HC = [X + 104, 500]; vis("oph", ph > 0.03); put("oph", HL[0], HL[1] - 4, 5); put("cane", HC[0] + 26, HC[1] + 26, 2 * w(2));
      drawArm("osL", shoulder(OLD.x, OLD.y, OLD.s, o, 0), HL, 0, { need: 170 }); drawArm("osR", shoulder(OLD.x, OLD.y, OLD.s, o, 1), [HC[0], HC[1] - 14], 1, { need: 150 });
    } else {
      Object.assign(k, { look: 2, lookY: 6, faceY: 4 }); if (t > LS("o3") + 0.3) Object.assign(k, { mood: "cheer", head: 4 * w(5) });
      const o = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: -2, lookY: -4, head: 2 * w(1.7), bob: 1.2 * w(1.8), blink: blink(t, 0.3) };
      if (t > LE("a3") + 0.1) Object.assign(o, { mood: "stern", look: 0, lookY: 0, head: 0, blink: 0 }); if (t > LS("o3") - 0.05) Object.assign(o, { mood: "innocent", wide: 1.15 }); if (t > LE("o3") + 0.02) Object.assign(o, { mood: "cheer", wide: 1, head: 4 });
      P2.pose(byId("oldC"), o); setA("capeC", "transform", `translate(0 ${f1(0.8 * w(2))})`);
      /* the next boy has heard it */
      const z = { s: KS, noL: 1, noR: 1, mood: "innocent", look: -6, lookY: -2, faceX: -3, head: 2 * w(2), bob: 1.2 * w(2.2), blink: blink(t, 0.9) }, up = E(c.boy + 0.34, c.boy + 0.5, t, (x) => backO(x, 1.5));
      if (t > LS("o3") + 0.3) Object.assign(z, { wide: 1.2, blink: 0 }); if (up > 0.2) Object.assign(z, { mood: "fearD", wide: 1.25, look: 0, lookY: 0, faceX: 0, head: 3 * w(22) });
      P2.pose(byId("kid2"), z);
      [0, 1].forEach((i) => { const q = i ? 1 : -1; drawArm(i ? "k2R" : "k2L", shoulder(HX, K2, KS, z, i), L2([HX + q * 44, 566], [HX + q * 52, K2 - 320 * KS - z.bob], up), i, { need: 150 }); });
    }
    P2.pose(byId("tarik"), k); ["btL", "btR"].forEach((id) => sleeveC(id, GREEND)); const cl = n === 6, hr = cl ? [126, 320 + 2 * w(t < c.in + 0.2 ? 30 : 2)] : [100, 384]; vis("clip", cl); vis("cfT", cl); put("clip", hr[0], hr[1], -30, 1.02); put("cfT", hr[0], hr[1], -16);
    drawArm("btL", shoulder(ZX, ZY, ZS, k, 0), [-136, 384], 0, { need: 250, sleeve: -0.62 }); drawArm("btR", shoulder(ZX, ZY, ZS, k, 1), hr, 1, { need: 250, sleeve: -0.62 });
  }
  /* the barber's cape whips across the whole picture; under it the time jumps */
  function wipe(t) {
    const t0 = WIPES.find((q) => t >= q - 0.03 && t < q + 0.4), e = byId("wipe"), on = t0 !== undefined;
    if (e.__on !== on) { e.style.display = on ? "block" : "none"; e.__on = on; } if (!on) return;
    const u = (t - t0 - W0) / 0.18, x = 548 + 1750 * Math.sign(u) * Math.pow(Math.abs(u), 1.35); setA("wipeG", "transform", `translate(${f1(x)} 0) rotate(${f1(3 * u)} 0 960)`);
  }
  function poseW(t) { wipe(t); poseWall(t); const n = SC(t); if (n < 2) poseKid(t); if (n < 5) poseMeho(t); if (n >= 2 && n <= 4) poseTeen(t); if (n === 5) poseChair(t); if (n > 5) poseNow(t); }
