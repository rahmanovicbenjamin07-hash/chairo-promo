  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const said = (t, id) => t >= LS(id) - 0.06 && t < LE(id) + 0.08;
  const sci = (id, H, r, sn) => { setA(`${id}A`, "transform", `rotate(${f1(-16 * sn)})`); setA(`${id}B`, "transform", `rotate(${f1(16 * sn)})`); setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) translate(0 -18)`); };
  /* the lift: up with Adi, down with the dive, up with the director */
  const cabY = (t) => t < c.upA ? 0 : t < c.dive ? lerp(0, F3, E(c.upA, c.atA, t)) : t < c.upD ? lerp(F3, 0, E(c.dive, c.shop2 + 0.2, t)) : lerp(0, F3, sm(c.upD, c.atD, t));
  const vis = (id, on) => { const e = byId(id), v = on ? "visible" : "hidden"; if (e && e.style.visibility !== v) e.style.visibility = v; };
  /* where Adi and the director stand */
  const ADX = 84, DRS = 296;
  function adPos(t) {
    if (t < c.cut) return [lerp(-460, -190, E(-0.3, 0.42, t, eo)), 0, t < 0.42 ? 1 : 0];
    if (t < c.run) return [-62, 0, 0];
    if (t < c.upA + 0.02) return [lerp(-62, LX, E(c.run, c.upA, t, (x) => x)), 0, 1];
    if (t < c.out1) return [LX, cabY(t), 0];
    return [lerp(LX, ADX, E(c.out1, c.out1 + 0.55, t)), F3, t < c.out1 + 0.5 ? 1 : 0];
  }
  function drPos(t) {
    if (t < c.cutEnd) return [-212, 0, 0]; if (t < c.phOut) return [t < c.dive ? -250 : -104, 0, 0];
    if (t < c.out2) return [LX, cabY(t), 0];
    if (t < c.leave) return [lerp(LX, DRS, E(c.out2, c.out2 + 0.55, t)), F3, t < c.out2 + 0.5 ? 1 : 0];
    return [DRS, F3, 0];
  }
  const arms2 = (a, b, X, Y, st, HL, HR, oL = {}, oR = {}, o2 = 138) => { const s = st.s || 1, A = shoulder(0, 0, s, st, 0), B = shoulder(0, 0, s, st, 1); drawArm(a, A, HL || [X - 62, Y - 128], 0, Object.assign({ need: o2 }, oL)); drawArm(b, B, HR || [X + 62, Y - 128], 1, Object.assign({ need: o2 }, oR)); };
  function poseHouse(t) {
    const top = t >= c.out1 && t < c.dive + 0.2 || t >= c.phOut, cy = cabY(t), mov = (t >= c.upA && t < c.atA) || (t >= c.upD && t < c.atD);
    setA("cabB", "transform", `translate(0 ${f1(cy)})`); setA("cabF", "transform", `translate(0 ${f1(cy)})`);
    poseClock("hc", 340, -470, t < c.cut ? 570 + t / 60 : t < c.cutEnd ? lerp(570, 595, E(c.cut, c.cutEnd, t, (x) => x)) : 595); poseClock("kc", 250, -420, t < c.phOut ? 597 : 605);

    /* ---- the dentist and the accountants: they only live in the background ---- */
    const past = Math.abs(cy - F(1)) < 260 && mov, past2 = Math.abs(cy - F(2)) < 260 && mov;
    P2.pose(byId("pac"), { sit: SIT, noL: 1, noR: 1, mood: "shock", wide: 1.2, pupS: 0.7, look: past ? 6 : -2, head: 3 * fl(t, 7), bob: 2 * fl(t, 12) });
    const z = { noL: 1, noR: 1, mood: "innocent", look: past ? 6 : -5, lookY: past ? 0 : 4, head: past ? 6 : -4 + 2 * fl(t, 2), bob: 1.5 * fl(t, 3), blink: blink(t, 0.7) }; P2.pose(byId("zub"), z);
    setA("zMask", "transform", `translate(140 ${f1(F(1) - 432 + 144 - z.bob)}) rotate(${f1(z.head)} 0 26)`);
    { const A = shoulder(140, F(1), 1, z, 0), B = shoulder(140, F(1), 1, z, 1), H = [44, F(1) - 244 + 2 * fl(t, 30)]; setA("drl", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(12)`); drawArm("zbL", A, H, 0, { need: 138 }); drawArm("zbR", B, [206, F(1) - 130], 1, { need: 138 }); }
    P2.pose(byId("kn1"), { noL: 0, noR: 0, mood: "closed", blink: 1, head: 9 + 5 * fl(t, 1.6), headY: 6 + 4 * fl(t, 1.6), bob: 2 * fl(t, 1.6), sit: 26 });
    const k2 = { noL: 1, noR: 1, mood: past2 ? "surprised" : "bored", look: past2 ? 6 : -4, lookY: past2 ? 0 : 5, head: 2 * fl(t, 2.2), bob: 1.4 * fl(t, 2.6), blink: blink(t, 1.4) }; P2.pose(byId("kn2"), k2);
    { const A = shoulder(150, F(2), 1, k2, 0), B = shoulder(150, F(2), 1, k2, 1), y = F(2) - 124 - k2.bob; setA("pap", "transform", `translate(150 ${f1(y)}) rotate(${f1(1.5 * fl(t, 2.2))})`); drawArm("k2L", A, [104, y], 0, { need: 136 }); drawArm("k2R", B, [196, y], 1, { need: 136 }); }

    /* ---- the shop ---- */
    const before = t < c.cut, cutting = t >= c.cut && t < c.cutEnd, neat = t >= c.neat, gz = t >= c.groz && t < c.sj;
    P2.pose(byId("drSit"), { on: before, sit: SIT - 46 * E(c.sj + 0.1, c.cut, t), noL: 1, noR: 1, bob: 1.1 * fl(t, 2), mood: t < c.jaI ? "flat" : t < c.mol ? "smirk" : t < c.gdje ? "flat" : t < c.gore ? "smile" : t < wT("a4", "direktor") ? "smile" : t < c.r3in ? "innocent" : t < c.uz ? "stern" : t < c.sj ? "stern" : "smirk", look: t >= c.r3in && t < c.uz ? 0 : t < c.bar1 ? -6 : t < c.jaI ? (t < c.nem ? 5 : -5) : -6, lookY: 0, faceX: -4, head: t >= c.r3in && t < c.uz ? -6 * E(c.r3in, c.r3in + 0.3, t) : 2 * fl(t, 1.7), wide: t >= c.groz && t < c.uz ? 1.08 : 1, blink: t >= c.r3in && t < c.uz ? 0 : blink(t, 0.4) });
    P2.pose(byId("adSit"), { on: cutting && !neat, sit: SIT, noL: 1, noR: 1, mood: "fear", head: 5 * fl(t, 15), bob: 3 * fl(t, 20), look: 5 * fl(t, 9) });
    P2.pose(byId("adSitN"), { on: cutting && neat, sit: SIT, noL: 1, noR: 1, mood: "grin", head: -4, bob: 8 * spring(t, c.neat, 22, 6) });
    vis("capeS", t < c.cutEnd); { const q = byId("chS").querySelector(".shoes"), v = t < c.cutEnd ? "visible" : "hidden"; if (q.style.visibility !== v) q.style.visibility = v; }
    for (let i = 0; i < 12; i++) { const on = cutting && t < c.neat + 0.35, u = ((t - c.cut) * 2.4 + i / 12) % 1, a = -2.8 + (i * 1.7) / 11, x = CX + Math.cos(a) * (70 + 190 * u), y = -330 + Math.sin(a) * (70 + 170 * u) + 260 * u * u; setA(`hf${i}`, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 47 + 320 * u)})`); setA(`hf${i}`, "opacity", on ? 1 : 0); }
    const sl = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.4), mood: t < c.bar1 ? "surprised" : t < c.gore ? "smile" : gz ? "shock" : t < c.groz ? "smile" : t < c.cut ? "fear" : cutting ? "smirk" : t < c.dive ? "smile" : t < c.shop2 + 0.2 ? "flat" : "innocent", look: t < c.sj && t >= c.r3in ? -6 : t < c.bar1 ? -6 : gz ? -6 : t < c.jaI ? -6 : -4, lookY: t < c.groz && t > c.jaI ? 4 : 0, head: gz ? -4 : 2 * fl(t, 1.8), wide: gz ? 1.25 : 1, pupS: gz ? 0.7 : 1, blink: gz ? 0 : blink(t, 1.1) };
    P2.pose(byId("sel"), sl); const A0 = shoulder(SX, 0, 1, sl, 0), B0 = shoulder(SX, 0, 1, sl, 1), cut0 = t < c.cut;
    const snipping = (cut0 && !gz && t < c.sj) || cutting, HL = cutting ? [120 + 14 * fl(t, 13), -372 + 34 * fl(t, 17)] : cut0 ? [132 + (gz ? 0 : 6 * fl(t, 8)), -318 + (gz ? 0 : 8 * fl(t, 6))] : [SX - 62, -132];
    const armed = cut0 || cutting; vis("sci", armed); vis("cmb", armed); sci("sci", HL, armed ? -42 : -150, snipping ? Math.max(0, fl(t, cutting ? 34 : 20)) : 0.5); drawArm("slL", A0, HL, 0, { need: 136 });
    const HR = cutting ? [SX - 66, -250] : [SX + 66, -140]; setA("cmb", "transform", `translate(${f1(HR[0])} ${f1(HR[1])}) rotate(-76)`); drawArm("slR", B0, HR, 1, { need: 138 });

    /* ---- the third floor ---- */
    const skSay = said(t, "s1") || said(t, "s2"), gone = t >= c.leave;
    const sk = { noL: 1, noR: 1, sit: 18, bob: 1.1 * fl(t, 2.1), mood: t < c.dive ? (skSay ? "flat" : "bored") : t < c.out2 ? "bored" : t < c.leave ? "innocent" : t >= c.pon ? "smirk" : "flat", look: t >= c.pon ? (t < LE("s2") ? 6 : 0) : t >= c.ding ? 6 : skSay ? 5 : t >= c.phOut && t < c.ding ? 6 : 1, lookY: t >= c.ding || skSay ? 0 : 7, head: t >= c.phOut && t < c.near + 0.2 ? 6 + 2 * fl(t, 3) : 2 * fl(t, 1.5), blink: blink(t, 0.9) };
    P2.pose(byId("sek"), sk); const sA = shoulder(SKX, F3, 1, sk, 0), sB = shoulder(SKX, F3, 1, sk, 1), fil = !skSay && t < c.ding, NR = [SKX + 44 + (fil ? 10 * fl(t, 12) : 0), F3 - 200 + (fil ? 4 * fl(t, 12) : 0)];
    drawArm("skL", sA, [SKX - 40, F3 - 192], 0, { need: 128 }); setA("nail", "transform", `translate(${f1(NR[0] - 12)} ${f1(NR[1])}) rotate(-58)`); drawArm("skR", sB, NR, 1, { need: 128 });
    const shake = t >= c.phOut && t < c.turn - 0.1; setA("plB", "transform", `translate(0 -116) rotate(${f1(1.2 * fl(t, 1.7) + (shake ? 3 * fl(t, 13) : 0))})`); setA("plH", "transform", `translate(0 -126) rotate(${f1(shake ? 5 * fl(t, 13) : 1.5 * fl(t, 1.7))})`);
    /* his door */
    const op = E(c.leave, c.leave + 0.22, t), cl = E(c.door, c.door + 0.16, t, ei); setA("dlB", "transform", `scale(${f2(Math.max(0.06, 1 - op))} 1)`); setA("dlF", "transform", `scale(${f2(Math.max(0.06, cl))} 1)`); setA("dlF", "opacity", t >= c.door ? 1 : 0);

    /* ---- the director, standing ---- */
    const [dx, dy, dw] = drPos(t), w2 = dw ? fl(t, 17) : 0, away = t >= c.leave, tDak = t >= c.dak && t < c.gd, b2 = t >= LS("b2") - 0.1 && t < c.phOut;
    const d = { on: t >= c.cut && t < c.door + 0.17, x: dx, y: dy, noL: 1, noR: 1, legL: 11 * w2, legR: -11 * w2, bob: 4 * Math.abs(w2) + 1.3 * fl(t, 2) + (mov && t > c.upD ? 1.5 * fl(t, 22) : 0), s: away ? lerp(1, 0.95, op) : 1,
      mood: cutting ? "innocent" : t < c.dive ? "smile" : b2 ? (t < LS("r5") - 0.1 ? "sad" : "smile") : t < c.out2 ? "smirk" : t < c.froze ? "smile" : t < c.dak ? "innocent" : tDak ? "stern" : t < c.zas ? "flat" : t < c.osi ? "stern" : t < c.think ? "stern" : t < c.prim ? "stern" : "smile",
      look: t < c.dive ? 5 : b2 ? (t < LS("r5") ? 6 : 0) : t < c.out2 ? 0 : -6, lookY: b2 && t > LS("r5") ? 7 : t >= c.think && t < c.prim ? -7 * E(c.think, c.think + 0.1, t) : 0, faceX: t >= c.out2 ? -5 : t < c.dive ? 4 : 0, head: tDak ? -5 : t >= c.think && t < c.prim ? -5 : 2 * fl(t, 1.9), blink: tDak || (t >= c.think && t < c.prim) ? 0 : blink(t, 0.2) };
    const bk = away; P2.pose(byId("drB"), Object.assign({}, d, { on: d.on && !bk })); P2.pose(byId("drK"), Object.assign({}, d, { on: d.on && bk, look: 0, legL: 7 * fl(t, 17), legR: -7 * fl(t, 17) })); vis("drL", d.on); vis("drR", d.on); vis("phD", d.on && b2 && t > LS("r5") - 0.15);
    if (d.on) { const X = dx, Y = dy; let L = null, R = null, oL = {}, oR = {};
      if (b2 && t > LS("r5") - 0.15) { R = [X + 16, Y - 214]; oR = { elbow: [X + 92, Y - 158] }; }
      setA("phD", "transform", `translate(${f1(X + 4)} ${f1(Y - 226)}) rotate(-12)`); if (t >= c.red && t < c.froze) { L = [X - 98, Y - 240 + 6 * fl(t, 7)]; oL = { palm: 1, elbow: [X - 88, Y - 168] }; }
      if (t >= c.zas && t < c.think) { L = [X - 98, Y - 236 + 5 * fl(t, 6)]; oL = { palm: 1, elbow: [X - 88, Y - 166] }; }
      if (t >= c.think && t < c.prim) { R = [X + 8, Y - 262]; oR = { elbow: [X + 94, Y - 182], point: 1 }; }
      if (t >= c.prim && t < c.leave) { L = L2([X - 62, Y - 128], [X - 100, Y - 206 + 6 * fl(t, 18)], E(c.prim, c.prim + 0.16, t)); }
      arms2("drL", "drR", X, Y, d, L, R, oL, oR); }

    /* ---- Adi ---- */
    const [ax, ay, aw] = adPos(t), w1 = aw ? fl(t, 19) : 0, plant = t >= c.phOut && t < c.turn, caught = t >= c.see && t < c.gd, beg = t >= c.mol && t < c.gore, at3 = t >= c.out1, nod = t >= c.uz && t < c.sj, run = t >= c.run && t < c.upA;
    const a = { x: ax, y: ay, noL: 1, noR: 1, legL: 12 * w1, legR: -12 * w1, bob: 5 * Math.abs(w1) + 1.3 * fl(t, 2.2, 1) + (nod ? 5 * Math.abs(fl(t, 9)) : 0) + (beg ? 4 * Math.abs(fl(t, 11)) : 0), lean: run ? 6 : 0,
      mood: t < c.nem ? "shock" : t < c.mol ? "innocent" : beg ? "sad" : t < c.uz ? (t < c.groz ? "bored" : "flat") : t < c.sj ? "innocent" : t < c.cut ? "surprised" : t < c.upA ? "grin" : t < c.out1 + 0.4 ? "happy" : t < LS("a7") - 0.1 ? "surprised" : t < c.dive ? "smirk" : plant ? (t < LS("a8") ? "smile" : "grin") : t < c.see ? "grin" : caught ? (t < c.red ? "shock" : "fear") : t < LS("a9") + 0.35 ? "fear" : t < c.zas ? "grin" : t < c.osi ? "innocent" : t < c.think ? "smirk" : t < c.prim ? "fear" : t < c.pon ? "grin" : t < LE("s2") - 0.1 ? "grin" : "fear",
      look: t < c.jaI && t >= c.bar1 ? 6 : t < c.cut ? 5 : t < c.out1 ? 5 : t < c.dive ? (t < LS("a7") - 0.1 ? -6 : 0) : plant ? -6 : caught ? (t < c.froze ? 6 : 0) : t < c.leave + 0.3 ? 6 : t < c.pon ? -6 : t < LE("s2") ? -6 : 0, lookY: plant ? 2 : 0, faceX: plant ? -6 : at3 && t >= c.turn && t < c.leave ? 5 : t < c.cut ? 5 : at3 && t >= c.psst ? -6 : 0,
      head: caught ? 0 : t >= c.psst && t < c.pon ? -6 : plant ? -3 : 2 * fl(t, 2), wide: caught ? 1.28 : beg ? 1.12 : 1, pupS: caught ? 0.62 : 1, blink: caught || beg || t > LE("s2") ? 0 : blink(t, 0.6), sweat: t >= c.froze && t < c.zas ? ((t - c.froze) / 1.1) % 1 : t >= c.think && t < c.prim ? (t - c.think) / 0.7 : 0 };
    const inChair = cutting; P2.pose(byId("ad0"), Object.assign({}, a, { on: t < c.cut })); P2.pose(byId("adN"), Object.assign({}, a, { on: t >= c.cutEnd }));
    ["adL", "adR", "tieG"].forEach((id) => vis(id, !inChair)); setA("tieG", "transform", `translate(${f1(ax + a.lean * 4)} ${f1(ay - a.bob)}) rotate(${f1(t < c.cut ? 9 + 3 * w1 : w1 * 5)} 0 -232)`);
    if (!inChair) { const X = ax, Y = ay; let L = null, R = null, oL = {}, oR = {};
      if (aw) { L = [X - 70 + 26 * w1, Y - 190]; R = [X + 70 + 26 * w1, Y - 190]; }
      else if (t < c.nem) { R = [X + 94, Y - 246 + 8 * fl(t, 9)]; L = [X - 94, Y - 240 + 8 * fl(t, 9, 1)]; oL = { palm: 1, elbow: [X - 82, Y - 170] }; oR = { palm: 1, elbow: [X + 82, Y - 170] }; }
      else if (beg) { const y = Y - 214 + 5 * fl(t, 11); L = [X - 9, y]; R = [X + 9, y]; oL = { elbow: [X - 82, Y - 168] }; oR = { elbow: [X + 82, Y - 168] }; }
      else if (t >= c.gore && t < wT("a4", "Kažu") - 0.1) { R = [X + 84, Y - 338 + 5 * fl(t, 8)]; oR = { point: 1 }; }
      else if (t >= c.gore && t < c.r3in) { L = [X - 96, Y - 238]; oL = { palm: 1, elbow: [X - 84, Y - 166] }; }
      else if (t >= c.cutEnd && t < c.run) { L = [X - 92, Y - 206 + 8 * fl(t, 16)]; oL = { elbow: [X - 74, Y - 160] }; }
      else if (t >= LS("a7") - 0.1 && t < c.dive) { L = [X - 94, Y - 236]; R = [X + 94, Y - 236]; oL = { palm: 1, elbow: [X - 84, Y - 166] }; oR = { palm: 1, elbow: [X + 84, Y - 166] }; }
      else if (plant) { L = [PLX + 92, F3 - 226 + 9 * fl(t, 13)]; oL = { palm: 1, rot: -70, elbow: [X - 66, Y - 164] }; }
      else if (caught || (t >= c.gd && t < LS("a9") + 0.2)) { L = [PLX + 92, F3 - 222]; oL = { palm: 1, rot: -70, elbow: [X - 66, Y - 164] }; }
      else if (t >= c.gd && t < c.zas) { L = [X - 94, Y - 238]; R = [X + 94, Y - 238]; oL = { palm: 1, elbow: [X - 84, Y - 168] }; oR = { palm: 1, elbow: [X + 84, Y - 168] }; }
      else if (t >= c.osi && t < c.think) { R = [X + 64, Y - 366]; oR = { elbow: [X + 102, Y - 262] }; }
      else if (t >= c.prim + 0.1 && t < c.leave) { R = L2([X + 62, Y - 128], [DRS - 104, Y - 206 + 6 * fl(t, 18)], E(c.prim, c.prim + 0.16, t)); }
      else if (t >= c.psst && t < c.pon) { R = [X + 84, Y - 250]; oR = { point: 1, rot: 20 }; }
      const sw = 3 * fl(t, 2.2); arms2("adL", "adR", X, Y, a, L || [X - 58 + sw, Y - 126], R || [X + 58 + sw, Y - 126], Object.assign({}, oL, L ? { need: 138 } : {}), Object.assign({}, oR, R ? { need: 138 } : {}), 106); }
    void top; void gone;
  }
