  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const said = (t, id) => t >= LS(id) - 0.06 && t < LE(id) + 0.08;
  function poseHall(t) {
    const d2 = t >= c.day2 + 0.14, op = d2 ? E(c.open2, c.open2 + 0.22, t) * (1 - E(c.slam - 0.62, c.slam, t, (x) => x * x)) : E(c.open, c.open + 0.22, t), shut = d2 ? 0.4 * spring(t, c.slam, 30, 9) : spring(t, c.knock, 34, 10) * 0.5 + spring(t, c.knock + 0.15, 34, 10) * 0.5 + 0;
    /* the door: edge-on when closed, it swings into the flat */
    setA("dPan", "transform", `scale(${f2(Math.max(0.001, op))} 1)`); setA("dPan", "opacity", op > 0.02 ? 1 : 0); setA("dEdge", "opacity", op > 0.5 ? 0 : 1); setA("dEdge", "transform", `translate(${f1(3 * shut)} 0)`);
    const nw = t >= c.swap; setA("wpA", "opacity", nw ? 0 : 1); setA("wpB", "opacity", nw ? 1 : 0); setA("day1", "opacity", d2 ? 0 : 1); setA("dayB", "opacity", d2 ? 1 : 0);
    /* the boy */
    const tata = t >= LS("k1") - 0.1 && !d2, go = d2 ? 0 : E(c.open + 0.1, c.open + 0.4, t), show = false;
    const k = { s: KS, x: (t >= c.test && t < c.it) || (t >= c.test2 && t < c.it2) ? 170 : lerp(0, -180, go), noL: 1, noR: 1, bob: tata ? 9 * Math.abs(fl(t, 11)) : 1.4 * fl(t, 2.4), mood: d2 ? (t >= c.him3 ? "fear" : t >= c.open2 ? "grin" : "innocent") : tata ? "grin" : t < c.open ? "innocent" : "surprised", look: d2 ? (show ? -2 : -6) : -6, faceX: -5, head: -4 + 3 * fl(t, 2.2), blink: blink(t, 0.7), wide: 1.1 };
    P2.pose(byId("kd"), k); const KA = shoulder(XK, GY, KS, k, 0), KB = shoulder(XK, GY, KS, k, 1);
    const kr = tata ? [XK + k.x + 46, GY - 250 - k.bob] : show ? [XK + 62, GY - 222 + 2 * fl(t, 5)] : [XK + k.x + 36, GY - 84], kl = tata ? [XK + k.x - 50, GY - 246 - k.bob] : [XK + k.x - 36, GY - 84];
    drawArm("kdL", KA, kl, 0, { need: 96 }); drawArm("kdR", KB, kr, 1, { need: 92 });
    setA("snp", "opacity", show ? 1 : 0); setA("snp", "transform", `translate(${f1(kr[0] - 3)} ${f1(kr[1] - 5)}) rotate(-58)`); setA("snpB", "transform", `rotate(${f1(16 + 16 * fl(t, 16))})`);
    /* the dog: it does not know him, then it does */
    const glad = !d2 && t >= c.open, up = glad ? Math.abs(fl(t, 10)) * 14 : 0; setA("dg", "transform", `translate(${f1(d2 ? 88 : lerp(90, -34, go))} ${f1(GY + 26 - up)}) rotate(${f1(glad ? 4 * fl(t, 10) : 0)}) scale(.86)`);
    setA("dgT", "transform", `rotate(${f1((glad || d2 ? 16 : 3) * fl(t, glad ? 22 : 8))} 40 -56)`); setA("dgH", "transform", `rotate(${f1(glad ? 8 * fl(t, 7) : t < c.open ? 5 + 2 * fl(t, 3) : 2 * fl(t, 2))} -20 -70)`);
    if (!d2) {
      /* him, outside */
      const bad = t >= c.him1 && t < c.test, in2 = E(c.open + 0.12, c.open + 0.5, t), s = { x: XO + lerp(0, 22, in2), noL: 1, noR: 1, bob: 1.4 * fl(t, 2.2) + (said(t, "h1") || said(t, "h2") || said(t, "h3") || said(t, "h4") ? 2.5 * Math.abs(fl(t, 9)) : 0), mood: t < c.photo ? "smile" : t >= c.open ? "grin" : bad ? "surprised" : t >= c.it ? "fear" : said(t, "h3") ? "surprised" : "innocent", look: 6, faceX: 6, head: 2 + 2 * fl(t, 1.9), wide: 1.05, blink: blink(t, 0.2), sweat: t >= c.it && t < c.open ? 0.5 : 0 };
      P2.pose(byId("hm"), s); const A = shoulder(0, GY, 1, s, 0), B = shoulder(0, GY, 1, s, 1), bx = s.x - 64, by = 520;
      drawArm("hmL", A, [bx, by], 0, { need: 138, down: 1 }); setA("bg", "transform", `translate(${f1(bx - 4)} ${f1(by + 34)}) scale(.86)`); setA("bgF", "transform", `translate(${f1(bx)} ${f1(by - 4)}) rotate(90)`); setA("bgF", "opacity", 0);
      const kn = t < 0.34, hr = kn ? [-34 + 10 * fl(t, 42), 318] : t >= c.him1 && t < c.open ? [s.x + 84, 350 + 3 * fl(t, 6)] : t >= c.open ? [s.x + 78, 300 + 10 * fl(t, 9)] : said(t, "h3") ? [s.x + 92, 334 + 5 * fl(t, 9)] : [s.x + 56, 492]; drawArm("hmR", B, hr, 1, { need: t >= 0.34 && hr[1] > 480 ? 124 : 140 });
      /* her, inside */
      const tease = t >= c.test, w = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1, 1), mood: t < c.peep ? "surprised" : t < c.prove ? "stern" : t < c.test ? "stern" : t < LS("z8") - 0.1 ? "smirk" : t < c.open ? "bored" : "happy", look: -6, faceX: -6, lookY: 0, head: -2 + 2 * fl(t, 1.7) + (said(t, "z6") ? 3 * fl(t, 7) : 0), blink: blink(t, 1.1), lean: 0 };
      if (t >= LS("z8") - 0.1 && t < c.open) { w.look = 0; w.faceX = 0; }
      P2.pose(byId("wf"), w); const C = shoulder(XI, GY, 1, w, 0), D = shoulder(XI, GY, 1, w, 1), cr = t >= c.back && t < c.open;
      drawArm("wfL", C, cr ? [XI - 60, 490] : t >= c.open ? [XI - 60, 306] : [XI - 60, 500], 0, { need: 136 }); drawArm("wfR", D, cr ? [XI + 60, 490] : t >= c.open ? [XI + 60, 306] : [XI + 62, 500], 1, { need: 136 });
    } else {
      /* the other way round: he plays her part */
      const cr = t >= c.peep2 && t < c.open2, fr = t >= c.him3, h = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.2) * (fr ? 0.3 : 1) + (said(t, "h11") ? 3 * Math.abs(fl(t, 9)) : 0), mood: t < c.peep2 ? "surprised" : t < LE("z11") - 0.5 ? "smirk" : t < c.it2 ? "shock" : t < c.open2 ? "bored" : fr ? "fear" : "grin", look: t >= c.it2 && t < c.open2 ? 0 : fr ? (t > c.slam - 0.7 ? 0 : -6) : -6, faceX: t >= c.it2 && t < c.open2 ? 0 : -6, head: -2 + 2 * fl(t, 1.8) * (fr ? 0.3 : 1), wide: fr ? 1.24 : 1, pupS: fr ? 0.7 : 1, blink: fr ? 0 : blink(t, 0.3), sweat: fr ? ((t - c.him3) / 1.2) % 1 : 0 };
      P2.pose(byId("h2"), h); const A = shoulder(XI, GY, 1, h, 0), B = shoulder(XI, GY, 1, h, 1), cl = fr ? E(c.slam - 0.95, c.slam - 0.68, t) : 0;
      drawArm("h2L", A, cl ? L2([XI - 60, 490], [XI - 128, 452], cl) : [XI - 60, 490], 0, { need: cl > 0.5 ? 120 : 132 }); drawArm("h2R", B, [XI + 60, 490], 1, { need: 136 });
      const me = t >= c.meni, w = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1), mood: t < c.peep2 ? "smile" : me ? (t >= wT("h11", "nije") ? "cheer" : t >= c.him3 ? "smirk" : "innocent") : t >= c.open2 ? "happy" : "stern", look: 6, faceX: 6, head: me ? 5 : 2 * fl(t, 2), blink: me ? 0 : blink(t, 0.8) };
      P2.pose(byId("w2"), w); const C = shoulder(XO, GY, 1, w, 0), D = shoulder(XO, GY, 1, w, 1), up = t >= c.open2 && !me;
      drawArm("w2L", C, up ? [XO - 70, 300 + 4 * fl(t, 6)] : [XO - 58, 486], 0, { need: 134 }); drawArm("w2R", D, t < c.knock2 + 0.6 ? [-34 + 10 * fl(t, 42), 318] : up ? [XO + 70, 300 + 4 * fl(t, 6, 1)] : me ? [XO + 58, 486] : [XO + 56, 490], 1, { need: 134 });
    }
  }
  function posePeep(t) {
    if (t >= c.day2) {
      const ans = t >= LS("z11") - 0.06, w = { s: 1.5, noL: 1, noR: 1, bob: (ans && t < LE("z11") ? 5 * Math.abs(fl(t, 9)) : 2 * fl(t, 2.2)), mood: t < c.test2 ? (t < LS("h8") + 0.5 ? "grin" : "flat") : ans ? (t < LE("z11") ? "stern" : "smirk") : "flat", look: 0, head: ans && t < LE("z11") ? 4 * fl(t, 9) : 2 * fl(t, 2), blink: ans ? 0 : blink(t, 0.6), wide: 1.05 };
      P2.pose(byId("pw"), w); const A = shoulder(0, 520, 1.5, w, 0), B = shoulder(0, 520, 1.5, w, 1), wv = t < LS("h8") + 0.5; drawArm("pwL", A, [-120, 350], 0, { need: 190 }); drawArm("pwR", B, wv ? [150, 24 + 12 * fl(t, 10)] : ans ? [140, 70 + 10 * fl(t, 9)] : [120, 350], 1, { need: 196, palm: wv, point: !wv && ans });
      setA("pph", "opacity", 0); setA("pphF", "opacity", 0); return;
    }
    const ph = t >= c.prove && t < c.wife1, test = t >= c.test, gone = t >= c.face, s = { s: 1.52, noL: 1, noR: 1, bob: 2 * fl(t, 2.3), mood: test ? (t < c.sweat ? "innocent" : t >= LS("h5") - 0.06 ? "fearD" : "fear") : ph ? (gone ? "fear" : "grin") : "grin", look: test && t >= c.sweat ? 7 * Math.sign(fl(t, 4.4)) : 0, lookY: test && t >= c.sweat ? -4 : 0, head: test ? 1.5 * fl(t, 2) : 4 * fl(t, 3), wide: test ? 1.2 : 1.05, pupS: test && t >= c.sweat ? 0.72 : 1, blink: test ? 0 : blink(t, 0.5), sweat: test && t >= c.sweat ? ((t - c.sweat) / 1.2) % 1 : 0 };
    P2.pose(byId("pm"), s); const A = shoulder(0, 520, 1.52, s, 0), B = shoulder(0, 520, 1.52, s, 1);
    drawArm("pmL", A, [-150, 330], 0, { need: 190, down: 1 }); setA("pbg", "transform", "translate(-156 400) scale(1.3)"); setA("pbF", "opacity", 0); setA("pbg", "opacity", test ? 0 : 1);
    const wave = !ph && !test, H = ph ? L2([130, 330], [34, 190], E(c.prove, c.prove + 0.2, t)) : wave ? [150, 20 + 12 * fl(t, 10)] : [60, 330]; drawArm("pmR", B, H, 1, { need: 200, palm: wave });
    const up = E(c.prove + 0.04, c.prove + 0.26, t, (x) => backO(x, 1.1)), sh = t >= c.face ? 13 * Math.exp(-(t - c.face) * 5) * fl(t, 46) : 0; setA("pph", "opacity", ph ? 1 : 0); setA("pphF", "opacity", ph ? 1 : 0);
    setA("pph", "transform", `translate(${f1(20 + sh)} ${f1(lerp(420, 52, up))}) rotate(${f1(4 + sh * 0.2)}) scale(.82)`); setA("pphF", "transform", `translate(${f1(102 + sh)} ${f1(lerp(500, 130, up))})`); setA("lck", "transform", `translate(${f1(sh * 1.4)} -6)`);
  }
