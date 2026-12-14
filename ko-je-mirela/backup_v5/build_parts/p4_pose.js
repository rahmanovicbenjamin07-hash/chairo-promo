  /* ================= HOME: one frame ================= */
  const spray = (t, t0, i) => { const u = (t - t0 - i * 0.03) / 0.5; return u > 0 && u < 1 ? u : -1; };
  function poseHome(t) {
    const two = t >= c.home2, L = two ? "hm2" : "hm", R = two ? "hd2" : "hd";
    ["hm", "hd"].forEach((id) => { if (two) P2.pose(byId(id), { on: false }); }); ["hm2", "hd2"].forEach((id) => { if (!two) P2.pose(byId(id), { on: false }); });
    ["hmL", "hmR", "hdL", "hdR"].forEach((id) => setA(id, "visibility", two ? "hidden" : "visible")); ["hm2L", "hm2R", "hd2L", "hd2R"].forEach((id) => setA(id, "visibility", two ? "visible" : "hidden"));
    setA("vase", "opacity", two ? 1 : 0);
    const up = two ? c.home2 + 0.02 : c.phUp, dn = two ? c.ph2Down : c.phDown, speakR = two ? c.who2 : c.den, held = inW(t, up, dn);
    /* the one who found the push (left) */
    const a = { noL: 1, noR: 1, mood: "stern", look: 6, lookY: 0, faceX: 5, bob: 1.3 * Math.sin(t * 2.3), head: 2 + 1.4 * Math.sin(t * 1.6), blink: blink(t, 1.1), bn: 2 * Math.sin(t * 2.3) };
    if (held) { const k = E(up, up + 0.16, t); a.look = lerp(6, 0, k); a.faceX = lerp(5, 0, k); a.lookY = 4; a.head = -3 * k; }
    if (!two && t >= c.phDown && t < c.slam) { a.look = 7; a.mood = t < c.leave ? "stern" : "dead"; a.head = 4; }
    if (!two && t >= c.slam) { const k = E(c.eyes1, c.eyes1 + 0.1, t); a.look = t < c.card ? 5 : t < c.eyes1 ? -6 : 0; a.faceX = t < c.card ? 5 : t < c.eyes1 ? -5 : 0; a.mood = t < c.card ? "flat" : "menace"; a.head = -2 * k; a.blink = 0; a.bob = 0.6 * Math.sin(t * 2); a.headY = inW(t, c.slam, c.slam + 0.3) ? 4 * Math.sin((t - c.slam) * 40) * Math.exp(-(t - c.slam) * 10) : 0; }
    if (two && t >= c.who2) { a.look = 7; a.mood = t >= c.lookUs ? "dead" : "stern"; }
    P2.pose(byId(L), a);
    /* the phone hand: out between them; in the close shot both hands hold the big phone (lib/film.js) */
    const SA = shoulder(MX, GY, 1, a, 0), SB = shoulder(MX, GY, 1, a, 1), wob = 1.2 * Math.sin(t * 3);
    const PHX = MX + 84, PHY = 372, kH = E(up, up + 0.18, t) * (1 - E(dn, dn + 0.14, t));
    /* he snatches his phone back on the way out */
    const sn = two ? 0 : E(c.leave - 0.34, c.leave - 0.14, t), pull = two ? 0 : E(c.leave - 0.1, c.leave + 0.05, t), tk = !two && t >= c.leave - 0.14;
    const Hr = L2(L2([PHX, PHY + wob], [MX + 112, 626], kH), [MX + 52, 500], tk ? E(c.leave, c.leave + 0.25, t) : 0), PHh = L2([PHX, PHY + wob], [HDX - 34, 400], pull), off = kH > 0.4 || pull >= 1 ? 0 : 1, HP = tk ? PHh : Hr;
    drawArm(`${L}R`, SB, Hr, 1, { need: 130 });
    drawArm(`${L}L`, SA, L2([MX - 46, 438], [MX - 112, 626], kH), 0, { need: 130 });
    setA("mph", "opacity", off); setA("mphF", "opacity", off);
    setA("mph", "transform", `translate(${f1(HP[0] + 2)} ${f1(HP[1] - 24)}) rotate(6)`); setA("mphF", "transform", `translate(${f1(HP[0] + 20)} ${f1(HP[1] - 8)})`); setA("mphw", "fill", two ? "#C8573B" : "#2B3F63");
    /* the one who is asked (right): caught with the perfume in hand */
    const caught = t >= speakR - 0.1, kc = E(speakR - 0.1, speakR + 0.04, t, eo);
    const b = { noL: 1, noR: 1, mood: caught ? "innocent" : "surprised", look: -6, faceX: -5, bob: 1.2 * Math.sin(t * 2.1 + 1), head: -2 + 1.2 * Math.sin(t * 1.4), blink: 0, wide: 1.1, pupS: 0.85 };
    if (caught) Object.assign(b, { mood: "fear", wide: 1 + 0.24 * kc, pupS: lerp(0.85, 0.55, kc), bob: 5 * spring(t, speakR - 0.1, 24, 6), head: -4 + 0.5 * Math.sin(t * 26), sweat: clamp((t - speakR) / 1.1) });
    const bx = 0;
    if (!two && t >= c.phDown) { Object.assign(b, { mood: "grin", wide: 1, pupS: 0.8, look: 5 * Math.sin(t * 5), head: 5 * Math.sin(t * 5), sweat: ((t - c.phDown) / 1.0) % 1, bob: 3 * Math.abs(Math.sin(t * 8)) });
      const k = leaveK(t), w = k > 0 && k < 1 ? Math.sin((t - c.leave) * 22) : 0; b.x = 333 * k; b.legL = 20 * w; b.legR = -20 * w; if (k > 0) { b.bob = 8 * Math.abs(w); b.look = k < 0.8 ? 7 : -7; b.faceX = k < 0.8 ? 6 : -5; b.mood = "grin"; b.noL = b.noR = 0; b.armL = 22 * w; b.armR = 22 * w; } }
    if (two && t >= c.lookUs) { const k = E(c.lookUs, c.lookUs + 0.1, t); Object.assign(b, { look: 0, faceX: 0, lookY: 0, mood: "fear", sweat: 0, head: 3 * k, blink: inW(t, c.lookUs + 0.3, c.lookUs + 0.38) ? 1 : 0 }); }
    const out = !two && t >= c.slam, gone = !two && leaveK(t) > 0; if (out) b.on = false;
    { const op = two ? 0 : E(c.leave + 0.14, c.leave + 0.32, t) * (1 - E(c.slam - 0.16, c.slam, t, ei)); setA("leafH", "transform", `translate(546 0) scale(${lerp(1, 0.12, op).toFixed(3)} 1)`); }
    P2.pose(byId(R), b);
    const C1 = shoulder(HDX, GY, 1, b, 0), C2 = shoulder(HDX, GY, 1, b, 1);
    const pr = (t0) => inW(t, t0 - 0.05, t0 + 0.14) ? 4 : 0, PB = [HDX + bx + 80, 352 + 1.2 * Math.sin(t * 2.6) - (b.bob || 0) + pr(c.spray1) + pr(c.spray2)];
    drawArm(`${R}R`, C2, PB, 1, { need: 130, off: gone }); drawArm(`${R}L`, C1, two || t < c.leave - 0.4 ? [HDX - 56, 474] : L2(L2([HDX - 56, 474], [PHX + 10, PHY + 2], sn), [HDX - 34, 400], pull), 0, { need: 130, off: gone });
    setA("pbt", "opacity", gone ? 0 : 1); setA("pbF", "opacity", gone ? 0 : 1);
    setA("pbt", "transform", `translate(${f1(PB[0] - 2)} ${f1(PB[1] - 12)}) rotate(-10)`); setA("pbF", "transform", `translate(${f1(PB[0] - 12)} ${f1(PB[1] - 6)})`);
    for (let i = 0; i < 6; i++) { const u = Math.max(spray(t, c.spray1, i), spray(t, c.spray2, i)); setA(`pf${i}`, "opacity", u < 0 || two ? 0 : f1(1 - u * u)); if (u >= 0) setA(`pf${i}`, "transform", `translate(${f1(PB[0] - 14 - 34 * eo(u) - (i % 3) * 8 * u)} ${f1(PB[1] - 46 + (i - 2.5) * 12 * u + 14 * u)}) scale(${f1(5 + 10 * u) / 10})`); }
    P2.pose(byId("dmr"), { mood: "grin", head: -4, armR: -8 });
  }

  /* ================= STREET: one frame ================= */
  const walkX = (t) => 64 + 112 * (t - c.street);
  function poseStreet(t) {
    const st = t < ST ? "A" : t < DO ? "B" : "C";
    /* Denis */
    if (st === "A") {
      const w = Math.sin((t - c.street) * 10.5), back = E(c.hide - 0.46, c.hide - 0.34, t) * (1 - E(c.hide - 0.02, c.hide + 0.1, t));
      const d = { noL: 1, noR: 1, x: walkX(t), legL: 17 * w, legR: -17 * w, bob: 6 * Math.abs(w), head: 3 * w - 4 * back, look: lerp(6, -7, back), faceX: lerp(9, -9, back), mood: back > 0.4 ? "flat" : "smile", blink: 0 };
      P2.pose(byId("dn"), d); const A = shoulder(0, GY, 1, d, 0), B = shoulder(0, GY, 1, d, 1);
      drawArm("dnL", A, [d.x - 66 + 14 * w, 452], 0, { need: 130 }); drawArm("dnR", B, [d.x + 66 + 14 * w, 452], 1, { need: 130 }); setA("bq", "opacity", 0);
    } else if (st === "B") {
      const X = XB + 196, g0 = E(c.flow - 0.1, c.flow + 0.12, t);
      const d = { noL: 1, noR: 1, x: X, bob: 2 * Math.sin(t * 3) + 8 * spring(t, c.flow, 18, 6), head: -3 + 3 * Math.sin(t * 2.6), mood: t < c.flow ? "smile" : "cheer", look: -4, faceX: -4, lookY: 2, blink: blink(t, 0.4) };
      P2.pose(byId("dn"), d); const A = shoulder(0, GY, 1, d, 0), B = shoulder(0, GY, 1, d, 1), G = L2([XB + 96, 372], [X - 30, 470], g0);
      setA("bq", "opacity", 1); setA("bq", "transform", `translate(${f1(G[0])} ${f1(G[1])}) rotate(${f1(lerp(-14, -6, g0) + 1.5 * Math.sin(t * 3))}) scale(0.62)`);
      drawArm("dnL", A, [G[0] - 4, G[1] + 2], 0, { need: 130 }); drawArm("dnR", B, [X + 34, 482], 1, { need: 130 });
      /* the seller */
      const puz = t >= c.pop + 0.25, v = { noL: 1, noR: 1, mood: puz ? "surprised" : "smile", look: puz ? -7 : 5, faceX: puz ? -6 : 5, head: puz ? -5 : 2 * Math.sin(t * 2), bob: 1.5 * Math.sin(t * 2.2), blink: blink(t, 2) };
      P2.pose(byId("vend"), v); const VA = shoulder(XB + 58, 600, 1, v, 0), VB = shoulder(XB + 58, 600, 1, v, 1), gv = E(c.flow + 0.02, c.flow + 0.22, t);
      drawArm("vL", VA, [XB + 2, 452], 0, { need: 128 }); drawArm("vR", VB, L2([XB + 106, 392], [XB + 116, 452], gv), 1, { need: 128 });
    }
    /* Maja: coat over the pyjamas, sunglasses, bunny slippers */
    const m = { mood: "stern", blink: 0, armL: 4, armR: -4, shY: 0, bn: 3 * Math.sin(t * 3) };
    if (st === "A") {
      const k1 = E(c.street, c.peek, t, lin), k2 = E(c.hide - 0.42, c.hide - 0.22, t, eo), run = k1 < 1 || (k2 > 0 && k2 < 1), w = Math.sin(t * 19);
      Object.assign(m, { x: lerp(lerp(-330, -128, k1) + 60 * sm(c.peek, c.hide - 0.42, t), TREE - 4, k2), legL: run ? 20 * w : 4 * w, legR: run ? -20 * w : -4 * w, bob: run ? 8 * Math.abs(w) : 2 * Math.abs(w), look: 6, faceX: 6, head: run ? 4 * w : 6, armL: run ? 20 * w : 10, armR: run ? 20 * w : -10 });
    } else if (st === "B") {
      const k = backO(E(c.pop, c.pop + 0.24, t, lin), 1.6), tw = t >= c.prom ? 1 : 0;
      Object.assign(m, { x: XB - 122, y: lerp(250, 34, k), look: 7, faceX: 5, shY: -44 * E(c.pop + 0.3, c.pop + 0.46, t), mood: t < c.pop + 0.3 ? "flat" : "menace", head: 3 * Math.sin(t * 2) + 2.5 * tw * Math.sin(t * 40) * Math.exp(-(t - c.prom) * 3), boil: 0.5 * E(c.prom, c.prom + 0.3, t), tt: t, noL: 1, noR: 1 });
      setA("mjF", "transform", `translate(${XB - 122} ${f1(170 + m.y)}) rotate(${f1(m.head)})`);
    } else {
      const k = backO(E(c.shadow - 0.1, c.shadow + 0.16, t, lin), 1.2), b = E(c.boil, c.boil + 0.5, t), early = t < c.boil;
      Object.assign(m, { on: t >= c.shadow - 0.12, x: XC - 150, y: lerp(620, 330, k), look: early ? -1 : 0, lookY: early ? -7 : 0, faceY: lerp(-9, 2, b), shY: -44, wide: early ? 1.22 : 1, pupS: early ? 0.6 : 1, mood: early ? "fear" : "angry", head: b * 2.2 * Math.sin(t * 46), boil: b, tt: t, noL: 1, noR: 1, bn: 8 * b * Math.sin(t * 40) });
    }
    P2.pose(byId("mj"), m);
    setA("mjF", "opacity", st === "B" && t >= c.pop ? 1 : 0);
    if (st === "C") {
      /* Denis from behind: fixes his hair, the door opens, he goes in, it shuts */
      const op = E(c.in - 0.18, c.in + 0.1, t, eo) * (1 - E(c.shut - 0.16, c.shut, t, ei)), k = E(c.in, c.in + 0.5, t, lin), w = Math.sin((t - c.in) * 17) * (k > 0 && k < 1 ? 1 : 0);
      const q = { s: lerp(1.04, 0.86, k), y: -10 * k, bob: 5 * Math.abs(w) + (t < c.in ? 1.5 * Math.sin(t * 3) : 0), legL: 12 * w, legR: -12 * w, head: t < c.in ? 3 * Math.sin(t * 5) : 0, armL: t < c.in ? 6 : 12 * w, armR: t < c.in ? -6 : 12 * w };
      P2.pose(byId("dB"), q); P2.pose(byId("dBin"), q);
      for (const id of ["bqA", "bqB"]) setA(id, "transform", `translate(${f1(DRS.x + DRS.w / 2 + 64 * q.s)} ${f1(606 + (-150 - 10 * k) * q.s - q.bob)}) rotate(${f1(10 + 3 * w)}) scale(${(0.5 * q.s).toFixed(3)})`);
      /* she waits twenty minutes: the clock over the window runs */
      poseClock("fc", FCL.x, FCL.y, 1080 + 20 * E(c.shut, c.boil - 0.12, t, e3));
      setA("leafSW", "transform", `translate(${DRS.x} ${DRS.y}) scale(${lerp(1, 0.12, op).toFixed(3)} 1) skewY(${f1(-4 * Math.sin(Math.PI * op))})`);
      const ls = E(c.shadow, c.shadow + 0.5, t), bb = WIN.y + WIN.h;
      setA("shShe", "transform", `translate(${f1(lerp(120, 0, ls))} 0) rotate(${f1(-13 * E(c.shadow + 0.34, c.shadow + 0.62, t) + 2 * Math.sin(t * 5))} ${WIN.x + 250} ${bb})`);
      setA("shArm", "transform", `translate(${f1(5 * Math.sin(t * 9))} ${f1(4 * Math.cos(t * 9))})`); setA("shHe", "transform", `rotate(${f1(2 * Math.sin(t * 2.2))} ${WIN.x + 130} ${bb})`);
      setA("shShe", "opacity", t >= c.shut ? 1 : 0); setA("shHe", "opacity", t >= c.shut ? 1 : 0);
    }
  }

  /* ================= MIRELA'S SHOP: one frame ================= */
  const windA = (t) => (t < c.burst ? 0 : E(c.wind, c.wind + 0.25, t) * (1 - E(c.close + 0.1, c.close + 0.5, t)) + (inW(t, c.burst, c.wind) ? 0.25 : 0));
  function poseShop(t) {
    const W = windA(t), fl = (f, p = 0) => Math.sin(t * f + p), late = t >= c.back;
    /* the door */
    { const op = E(c.burst - 0.06, c.burst + 0.06, t, eo) * (1 - E(c.close - 0.06, c.close + 0.14, t, ei)), boun = t < c.close ? 0.06 * spring(t, c.burst + 0.06, 30, 6) : 0; setA("leafM", "transform", `translate(${DOOR.x} ${DOOR.y}) scale(${(lerp(1, 0.13, op) + boun).toFixed(3)} 1)`);
      setA("bellM", "transform", `rotate(${f1(26 * Math.exp(-Math.max(0, t - c.burst) * 2.2) * fl(30) + 8 * W * fl(16))} ${DOOR.x + DOOR.w / 2} ${DOOR.y - 60})`); }
    /* Maja: in the doorway, then beside the chair */
    if (t < c.close + 0.2) {
      const k = E(c.reveal - 0.02, c.reveal + 0.1, t), sp = t < LE("m8"), m = { noL: 1, noR: 1, shY: -44, mood: sp ? "angry" : t < c.ja ? "innocent" : "fear", look: sp ? 4 : 7, faceX: 4, bob: 10 * Math.exp(-(t - c.burst) * 5) * Math.abs(fl(22)), head: t < c.reveal ? 3 * fl(38) * Math.exp(-(t - c.burst) * 3) : 4, boil: 1 - E(LE("m8"), c.reveal + 0.2, t), tt: t, wide: 1 + 0.2 * k, pupS: lerp(1, 0.65, k), bn: 10 * W * fl(17), blink: 0 };
      P2.pose(byId("sj0"), m); const A = shoulder(-404, 620, 1, m, 0), B = shoulder(-404, 620, 1, m, 1), dr = E(c.reveal, c.ja + 0.2, t);
      drawArm("sj0L", A, L2([DOOR.x + 2, 330], [-462, 470], dr), 0, { need: 132, palm: dr < 0.5 }); drawArm("sj0R", B, L2([DOOR.x + DOOR.w - 4, 320], [-346, 470], dr), 1, { need: 132, palm: dr < 0.5 });
    } else {
      const k = E(c.close + 0.2, c.close + 0.62, t, eo), w = k < 1 ? fl(20) : 0, kf = E(c.forgot - 0.3, c.forgot - 0.12, t, eo);
      const m = { noL: 1, noR: 1, shY: -44, x: lerp(-380, -206, k), legL: 14 * w, legR: -14 * w, bob: 6 * Math.abs(w) + 1.2 * fl(2.1), look: 6, faceX: 5, mood: "innocent", head: 2 * fl(1.7), blink: blink(t, 1.4), bn: 2 * fl(2.4) };
      if (t < c.phIn + 0.3) { m.lookY = -3; m.wide = 1.1; }
      else if (t < c.ann) { m.mood = t < LE("m10") ? "stern" : "flat"; m.lookY = 2; }
      else if (t < c.wise) { const pre = t < c.forgot; Object.assign(m, { mood: pre ? "innocent" : "fear", look: pre ? 7 : 0, lookY: pre ? 4 : 0, wide: 1 + 0.28 * kf, pupS: lerp(1, 0.5, kf), head: 0.6 * fl(24), faceX: pre ? 5 : 0, sweat: clamp((t - c.forgot - 0.1) / 0.9), blink: inW(t, c.forgot + 0.1, c.forgot + 0.17) ? 1 : 0, bob: 0 }); }
      else { const ok = t >= c.mres3 + 0.5, gz = t < c.cuvaj - 0.2; Object.assign(m, { mood: t < c.mres3 ? "fearD" : ok ? (t >= c.cuvaj ? "cheer" : "smile") : "innocent", look: t < c.mres3 ? 7 : gz ? 6 : 5, lookY: gz ? -4 : 3, head: t >= c.cuvaj - 0.1 ? 7 : 2 }); }
      P2.pose(byId("sj"), m); const A = shoulder(0, 640, 1, m, 0), B = shoulder(0, 640, 1, m, 1), x = m.x, hh = E(c.forgot - 0.2, c.forgot - 0.02, t) * (1 - E(c.mres3 - 0.04, c.mres3 + 0.14, t)), hp = late && t < c.ann;
      drawArm("sjL", A, L2(hp ? [x - 48, 486] : [x - 52, 510], [x - 67, 316], hh), 0, { need: 150, palm: hh > 0.5 }); drawArm("sjR", B, L2(hp ? [x + 48, 486] : [x + 52, 510], [x + 67, 316], hh), 1, { need: 150, palm: hh > 0.5 });
    }
    /* Mirela: scissors at his hair, calm as a Sunday */
    const cut = t < Math.min(c.ja - 0.06, c.reveal + 0.75) || (t >= c.close + 0.5 && t < c.ann - 0.3) || t >= c.cuvaj + 0.3;
    const r = { s: RS, noL: 1, noR: 1, mood: "flat", look: 0, lookY: 5, faceY: 4, bob: 1.3 * fl(2), head: 1.2 * fl(1.3), blink: blink(t, 0.6) };
    if (t < c.close + 0.5) { const k = E(c.reveal + 0.5, c.reveal + 0.68, t); Object.assign(r, { look: -7 * k, lookY: lerp(5, 1, k), faceX: -6 * k, faceY: lerp(4, 0, k), head: -3 * k + 3 * W * fl(5), mood: t < c.ja ? "flat" : t < c.wind ? "smile" : "stern", blink: inW(t, c.ja - 0.2, c.ja - 0.1) ? 1 : 0 }); }
    else if (t >= c.wise - 0.1) { const k = E(c.wise - 0.1, c.wise + 0.1, t); Object.assign(r, { look: -6 * k, faceX: -5 * k, lookY: 2, faceY: 0, mood: t < c.mres3 ? "smile" : t < c.cuvaj ? "smirk" : "cheer", head: -2 - 3 * Math.abs(fl(3.2)) }); if (t < wT("r3", "dođe")) { r.look = 3; r.lookY = 6; r.faceX = 2; } }
    else if (late && t >= c.ann) { r.mood = "surprised"; r.look = -5; r.lookY = 2; }
    P2.pose(byId("mir"), r);
    const SL = shoulder(RX, RY, RS, r, 0), SR = shoulder(RX, RY, RS, r, 1);
    let H = [-72 + 7 * fl(3.1), 306 + 7 * fl(2.7)], hr = 62 + 5 * fl(2.1); const snip = cut ? Math.max(0, Math.sin(t * 17)) : 0.5, C = [112, 338 + 3 * fl(2.4)], cr = -58;
    if (inW(t, c.ja - 0.1, c.wind)) { const k = E(c.ja - 0.1, c.ja + 0.14, t); H = L2(H, [-64, 236], k); hr = lerp(hr, -34, k); }
    if (inW(t, c.wind, c.close + 0.5)) { const k = E(c.wind, c.wind + 0.18, t); H = L2([-64, 236], [-96, 222], k); hr = lerp(-34, -62, k) + 5 * k * fl(13); if (t > c.close + 0.2) { const q = E(c.close + 0.2, c.close + 0.5, t); H = L2([-96, 222], [-72, 306], q); hr = lerp(-62, 62, q); } }
    if (t >= c.wise - 0.1) { const k = E(c.wise + 0.1, c.wise + 0.36, t) * (1 - E(c.cuvaj + 0.1, c.cuvaj + 0.36, t)); H = L2(H, [-84, 244 + 10 * fl(6.4)], k); hr = lerp(hr, -20, k); }
    setA("sciA", "transform", `rotate(${f1(-15 * snip)})`); setA("sciB", "transform", `rotate(${f1(15 * snip)})`);
    setA("sci", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)}) translate(0 -18)`); setA("sciH", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)})`);
    drawArm("miL", SL, H, 0, { need: 190, sleeve: 0.72 }); drawArm("miR", SR, C, 1, { need: 190, sleeve: 0.72 });
    setA("comb", "transform", `translate(${f1(C[0])} ${f1(C[1])}) rotate(${f1(cr)}) translate(0 -24)`); setA("combH", "transform", `translate(${f1(C[0])} ${f1(C[1])}) rotate(${f1(cr)})`);
    for (let i = 0; i < 8; i++) { const u = cut ? ((t + i * 0.093) % 0.74) : 1, on = cut && u < 0.6; setA(`fh${i}`, "opacity", on ? 1 : 0); if (on) setA(`fh${i}`, "transform", `translate(${f1(-54 - 30 * Math.sin(i * 2.1) * u)} ${f1(330 + 60 * u + 560 * u * u)}) rotate(${f1(i * 47 + 300 * u)})`); }
    /* Denis under the cape */
    const d = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: -5, lookY: 0, faceX: -4, bob: fl(1.9), head: 1.1 * fl(1.3), blink: blink(t, 2.2) };
    if (t < c.close + 0.4) { const k = E(c.reveal + 0.1, c.reveal + 0.2, t); Object.assign(d, { mood: "fear", wide: 1 + 0.26 * k, pupS: lerp(1, 0.55, k), look: -7, faceX: -5, blink: 0, head: 0.6 * fl(23) - 3 * W, sweat: clamp((t - c.ja) / 1.2) }); }
    else if (t < c.phIn + 0.4) Object.assign(d, { mood: "innocent", look: -5, lookY: -2 });
    else if (t < c.ann - 0.4) Object.assign(d, { mood: "bored", look: -5, lookY: -2 });
    else if (t < c.wise) { const pre = t < c.forgot; Object.assign(d, { mood: pre ? "sad" : "smirk", look: pre ? 5 : -6, faceX: pre ? 4 : -4, lookY: pre ? 3 : 0 }); }
    else Object.assign(d, { mood: t >= c.mres3 + 0.4 ? "cheer" : "smile", lookY: -1, head: t >= c.cuvaj - 0.1 ? -6 : 1 });
    P2.pose(byId("sd"), d);
    setA("cape", "transform", `translate(0 ${f1(0.8 * fl(2))}) skewX(${f1(3.4 * W * fl(11))})`);
    /* the draught */
    setA("prc", "transform", `rotate(${f1(6 * W * fl(12) + 2 * W)} -200 -262)`);
    for (let i = 0; i < 7; i++) byId("curt").children[i].setAttribute("transform", `translate(${f1(W * (14 * Math.sin(t * 10 + i * 0.7) + 14))} 0)`);
    for (let i = 0; i < 9; i++) { const u = (t - c.wind - i * 0.14) / 0.95, on = W > 0.02 && u > 0 && u < 1; setA(`lf${i}`, "opacity", on ? 1 : 0); if (on) setA(`lf${i}`, "transform", `translate(${f1(-420 + 860 * u)} ${f1(110 + (i * 83) % 330 + 46 * Math.sin(u * 9 + i))}) rotate(${f1(520 * u + i * 40)})`); }
    for (let i = 0; i < 4; i++) { const u = ((t - c.wind) * 1.5 + i * 0.27) % 1, on = t >= c.wind && W > 0.3; setA(`wd${i}`, "opacity", on ? f1(0.85 * Math.sin(Math.PI * u)) : 0); setA(`wd${i}`, "transform", `translate(${f1(-380 + 560 * u)} ${f1(150 + i * 96)})`); }
    /* the flowers + the tag */
    const tk = t >= c.ann - 0.05 ? Math.exp(-(t - c.ann) * 4) * fl(20) : 0; setA("tag", "transform", `rotate(${f1(6 * W * fl(14) + 7 * tk + 1.5 * fl(1.8))} ${TAG.x + 4} 420)`); setA("sbq", "transform", `rotate(${f1(3 * W * fl(13) + 0.8 * fl(1.6))} ${TAG.x} 480)`);
    poseClock("sc", 262, -300, 1100 + (t - c.burst) / 60);
    { const q = E(c.ann + 0.12, c.ann + 0.46, t, e3), ct = -Math.cos(Math.PI * q); setA("tagT", "transform", `scale(${Math.max(0.04, Math.abs(ct)).toFixed(3)} 1)`); setA("tagW", "opacity", ct > 0 ? 1 : 0); }
  }
