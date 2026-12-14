  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const said = (t, id) => t >= LS(id) - 0.06 && t < LE(id) + 0.08;
  const talkBob = (t, ids) => (ids.some((id) => said(t, id)) ? 2.6 * Math.abs(fl(t, 9)) : 0);
  function poseFront(t) {
    const d = dayOf(t), mv = moving(t), rock = mv ? 1.5 * fl(t, 11) : 0;
    setA("bow", "opacity", d ? 0 : 1); setA("aToday", "opacity", d ? 0 : 1); setA("aWeek", "opacity", d ? 1 : 0); setA("aT2", "opacity", d ? 0 : 1); setA("aW2", "opacity", d ? 1 : 0); setA("gift", "transform", `translate(0 ${f1(-rock)})`);
    const hs = d ? "hC" : t < c.wait ? "hS" : "hN", hOn = d || t < c.wait || t >= c.in;
    setA("whl", "transform", `rotate(${f2(mv ? 7 * fl(t, 3.1) : 0)} ${XH} 462)`);
    /* a nod when the car stops, everybody forward and back */
    const nod = d ? 0 : spring(t, c.park1 - 0.15, 12, 5) + spring(t, c.park2 - 0.15, 12, 5);
    /* him */
    const inX = t >= c.in && t < c.go ? 150 * (1 - E(c.in, c.in + 0.26, t, eo)) : 0, gaze = t >= c.turn;
    const h = { s: PS, x: inX, noL: 1, noR: 1, bob: rock + talkBob(t, ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8", "h9"]), lean: 2.2 * nod,
      mood: d === 1 ? "innocent" : d === 2 ? "smile" : d === 3 ? (t >= c.pre - 0.06 ? "grin" : "innocent") : t < c.him0 ? "innocent" : t < c.nav1 ? "smile" : t < c.him1 ? "fear" : t < c.wife2 ? "innocent" : t < c.mon ? "fear" : t < c.him2 ? "innocent" : t < c.wait ? "smirk" : t < c.go ? "grin" : t < c.empty ? "smile" : t < c.cika ? "surprised" : t < c.turn ? "innocent" : t < c.him3 ? "flat" : "smirk",
      look: d ? (said(t, "h3") || said(t, "h4") || said(t, "h5") ? -5 : 0) : t < c.him0 ? 0 : t < c.nav1 ? 7 : t < c.him1 ? (t > c.stare + 0.3 ? -6 * Math.sign(fl(t, 5)) : 0) : t < c.wait ? -6 : t < c.go ? (t < c.wow ? 0 : -5) : t < c.empty ? 0 : t < c.cika ? 6 * Math.sign(fl(t, 4)) : -6, lookY: t >= c.him0 && t < c.nav1 && !d ? -4 : 0,
      faceX: gaze || (t >= c.him1 && t < c.mon) || (t >= c.cika) ? -5 : 0, head: 2.5 * fl(t, 1.9) + (t >= c.him3 ? 4 * fl(t, 5) : 0), wide: !d && t >= c.stare && t < c.him1 ? 1.16 : 1.03, blink: t >= c.stare && t < c.him1 && !d ? 0 : blink(t, 0.2), sweat: !d && t >= c.stare && t < c.mon ? ((t - c.stare) / 1.2) % 1 : 0 };
    if (hOn) P2.pose(byId(hs), h);
    const k = d ? "hC" : "hS", A = shoulder(XH, PY, PS, h, 0), B = shoulder(XH, PY, PS, h, 1), w1 = 4 * (mv ? fl(t, 3.1) : 0), free = false, show = t >= c.wow && t < c.go;
    const hl = free ? [XH - 92, 366 + 5 * fl(t, 7)] : [XH - 52, 432 - w1], hr = show ? [XH + 66, 300 + 3 * fl(t, 5)] : t >= c.him1 && t < c.wife2 && !d ? [XH + 80, 350 + 4 * fl(t, 8)] : [XH + 52, 432 + w1];
    drawArm(`${k}L`, A, hl, 0, { need: 104, off: !hOn, palm: free }); drawArm(`${k}R`, B, hr, 1, { need: show ? 112 : 104, off: !hOn });
    /* her */
    const open = d === 3 && t < c.pre, ws = d ? "wC" : "wS", asks = d === 1 || (d === 2);
    const w = { s: PS, noL: 1, noR: 1, bob: rock + talkBob(t, ["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]), lean: 2.2 * nod,
      mood: d === 1 ? "stern" : d === 2 ? "angry" : d === 3 ? (open ? "shock" : "bored") : t < c.nav1 ? "stern" : t < c.wife1 ? "shock" : t < c.mon ? "angry" : t < c.wait ? "stern" : t < c.in ? "bored" : t < c.wow ? "surprised" : t < c.go ? (t < c.wow + 0.7 ? "shock" : "happy") : t < c.empty ? "smile" : t < c.cika ? "innocent" : t < c.turn ? "shock" : t < c.fin ? "fear" : "fearD",
      look: d ? 6 : t < c.wait ? 6 : t < c.in ? 0 : t < c.go ? 6 : t < c.empty ? 0 : t < c.cika ? 6 * Math.sign(fl(t, 5)) : t < c.turn ? -6 : t < c.him3 ? 0 : t < c.fin ? -5 : 5 * Math.sign(fl(t, 3)), lookY: t >= c.wait && t < c.in ? 5 : 0,
      faceX: d || t < c.wait || (t >= c.in && t < c.go) ? 6 : t >= c.cika && t < c.turn ? -6 : 0, head: 2 * fl(t, 1.7, 1) + (t >= c.wait && t < c.in ? 5 : 0), wide: !d && t >= c.turn ? 1.18 : 1, blink: !d && (t >= c.turn || (t >= c.stare && t < c.wife1)) ? 0 : blink(t, 1.1), sweat: !d && t >= c.turn + 0.1 && t < c.endCard ? ((t - c.turn) / 1.3) % 1 : 0 };
    P2.pose(byId(ws), w);
    const C = shoulder(XW, PY, PS, w, 0), D = shoulder(XW, PY, PS, w, 1), pt = (asks && (said(t, "z4") || said(t, "z5"))) || (!d && (said(t, "z2") || said(t, "z3"))) || (open && t > c.thu + 0.2), wt = !d && t >= c.wait && t < c.in;
    drawArm(`${ws}L`, C, wt ? [XW - 6, 418 + 2 * fl(t, 9)] : pt ? [XW - 66, 326 + 5 * fl(t, 13)] : !d && t >= c.wow && t < c.go ? [XW - 66, 334 + 4 * fl(t, 6)] : [XW - 62, 470], 0, { need: 108, point: pt }); drawArm(`${ws}R`, D, wt ? [XW + 18, 424 - 5 * Math.abs(fl(t, 9))] : [XW + 62, 470], 1, { need: 108, point: wt });
    /* her mum on the back seat */
    if (!d) {
      const zz = t >= c.wait + 0.2 && t < c.in, p = { s: PPS, noL: 0, noR: 0, bob: rock * 0.8 + talkBob(t, ["p1"]) + (zz ? 3 * fl(t, 3) : 0), lean: 2 * nod, mood: t < c.nav1 ? "smile" : t < c.mon ? "shock" : t < c.wait ? "stern" : zz ? "flat" : t < c.wow ? "surprised" : t < c.go ? "grin" : t < c.empty ? "smile" : t < c.cika ? "innocent" : t < c.turn ? "shock" : "stern",
        look: t < c.nav1 ? 0 : t < c.wait ? 6 : t < c.go ? 6 : t < c.cika ? 0 : -6, faceX: t >= c.turn ? -5 : t >= c.stare && t < c.go && !zz ? 5 : 0, head: zz ? -14 + 3 * fl(t, 3) : 2 * fl(t, 1.5, 2), blink: zz ? 1 : blink(t, 0.6), wide: t >= c.stare && t < c.mon ? 1.14 : 1 };
      P2.pose(byId("pn"), p);
      ["zz", "zz2"].forEach((id, i) => { const u = ((t - c.wait) / 1.1 + i * 0.5) % 1; setA(id, "opacity", zz ? f2(u < 0.15 ? u / 0.15 : 1 - Math.max(0, u - 0.6) / 0.4) : 0); setA(id, "transform", `translate(${f1(34 + 16 * u + 4 * fl(u, 9))} ${f1(236 - 50 * u)})`); });
      poseClock("pk", 190, -36, 14 * 60 + lerp(-1, 20, E(c.wait + 0.1, c.in, t, (x) => x)));
    }
    /* the man at the window */
    if (t >= c.cika - 0.1) { const m = { s: MS, x: -60 * (1 - E(c.cika - 0.1, c.cika + 0.16, t, eo)), noL: 1, noR: 1, bob: 2 * fl(t, 2) + talkBob(t, ["m1"]), mood: t < c.turn ? "innocent" : "flat", look: 6, faceX: 6, head: 4 + 2 * fl(t, 1.8), blink: blink(t, 0.4) };
      P2.pose(byId("mn"), m); const P = shoulder(XM, MY, MS, m, 0), Q = shoulder(XM, MY, MS, m, 1); drawArm("mnL", P, [XM - 86, 640], 0, { need: 150 }); drawArm("mnR", Q, t < c.turn ? [XM + 96, 420 + 6 * fl(t, 8)] : [XM + 84, 636], 1, { need: 158, palm: t < c.turn }); }
    if (d === 1) setA("rain", "transform", `translate(${f1(-((t * 360) % 184))} ${f1((t * 1900) % 900)})`);
    if (d === 2) setA("snow", "transform", `translate(${f1(26 * fl(t, 2))} ${f1((t * 420) % 900)})`);
  }
  function poseRoad(t) {
    const two = t >= c.go, date = t >= c.turn; setA("nvA", "opacity", two ? 0 : 1); setA("nvB", "opacity", two ? 1 : 0); setA("nvD", "opacity", date ? 1 : 0);
    setA("nvMap", "transform", `translate(0 ${f1(date ? 0 : Math.min(0, -0.02 * (dist(two ? c.park2 : c.park1) - dist(t))))})`);
    const wr = moving(t) ? 5 * fl(t, 3.1) : 0; setA("whR", "transform", `rotate(${f2(wr)} -190 790)`); setA("whH", "transform", `rotate(${f2(wr)} -190 790)`);
    setA("frs", "transform", `rotate(${f2((moving(t) ? 8 : 2) * fl(t, 5) + 14 * spring(t, two ? c.park2 - 0.1 : c.park1 - 0.1, 9, 2.2))} 26 -8)`);
    const pop = 1 + 0.1 * spring(t, c.card, 22, 7); setA("inv", "transform", `translate(-100 372) rotate(${f2(-4 + 1.2 * fl(t, 2))}) scale(${f2(pop)})`);
    if (two) { const m = { s: 1, noL: 1, noR: 1, bob: 3 * Math.abs(fl(t, 4)), mood: "innocent", look: -5, head: 3 * fl(t, 3), blink: blink(t, 0.4) }; P2.pose(byId("mr"), m); drawArm("mrL", shoulder(385, 700, 1, m, 0), [322, 560], 0, { need: 130 }); drawArm("mrR", shoulder(385, 700, 1, m, 1), [448, 560], 1, { need: 130 }); }
  }

