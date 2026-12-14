  const put = (id, x, y, r = 0, s = 1) => setA(id, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`);
  const HEADP = {};                                             // the top of every head, for the bubbles
  /* place a figure by its hip; the arms go to HL / HR (layer px) */
  function body(id, aL, aR, H, k, HL, HR, o = {}) {
    const s = H.s, X = H.x, Y = H.y + HIP * s; Object.assign(k, { s, x: X, y: Y, noL: 1, noR: 1 }); P2.pose(byId(id), k);
    const a = (k.lean || 0) * Math.PI / 180, r = 256 * s; HEADP[id] = { x: X + r * Math.sin(a), y: H.y - r * Math.cos(a) };
    const st = { lean: k.lean, bob: k.bob }, sh = (i) => shoulder(X, Y, s, st, i);
    drawArm(aL, sh(0), HL, 0, Object.assign({ need: 130 * s }, o.L)); drawArm(aR, sh(1), HR, 1, Object.assign({ need: 130 * s }, o.R));
  }
  const OUTL = [[-560, 1240], [-120, 1260]], OUTA = [[120, 1260], [600, 1240]];
  const W = (t) => (x) => Math.sin(t * x);
  /* the moods of a line of story: [from, {…}] in order, the later ones on top */
  const acts = (k, t, list) => { for (const [t0, m] of list) if (t > t0) Object.assign(k, m); return k; };
  /* ================= the first evening ================= */
  function poseDate(t) {
    const w = W(t), u = E(c.up, c.up + 0.5, t) * (1 - E(c.sit, c.sit + 0.45, t));
    const k = acts({ mood: "smile", look: 0, lookY: 3, head: 1.5 * w(1.3), bob: 1.2 * w(1.9), blink: blink(t, 0.5), lean: lerp(13, 3, u) }, t, [
      [c.m1 + 0.16, { mood: "innocent", lookY: 4, blink: 0, wide: 1.1 }], [LS("l1") - 0.1, { mood: "stern", wide: 1, look: 8, lookY: 1, head: 4 }], [LE("a1") - 0.1, { mood: "smirk", blink: blink(t, 0.2) }],
      [c.vaOut, { mood: "innocent", look: 0, lookY: 4, blink: 0 }], [LS("l2") - 0.06, { mood: "stern", look: 8, lookY: 1, head: 5 }], [c.saOut, { mood: "menace", look: 8, lookY: 0, head: 3 }],
      [LS("a3") + 0.4, { mood: "fear", wide: 1.3, head: 0 }], [LS("l4") - 0.04, { mood: "fearD", head: -4 }], [LS("l5") - 0.08, { mood: "stern", wide: 1, look: 6, head: 5 }],
      [c.waiter + 0.1, { mood: "innocent", look: 8, lookY: -2 }], [LS("l6") - 0.3, { mood: "fear", wide: 1.3, head: -3 }], [c.tray + 0.1, { mood: "innocent", lookY: -5 }],
      [c.sit - 0.1, { mood: "happy", wide: 1, look: 5, head: 5 * w(11), bob: 5 * Math.abs(w(11)) }], [c.bedOut - 0.2, { mood: "smile", look: 7, lookY: 1, head: 3, bob: 1.2 * w(1.9), blink: blink(t, 0.4) }], [LS("l7") + 1.3, { mood: "smirk", look: 8, lookY: 1, head: 5 }],
    ]);
    const pt = E(LS("l1") - 0.1, LS("l1") + 0.16, t, eo) * (1 - E(LE("a1") - 0.3, LE("a1") + 0.02, t));
    body("lej1", "l1L", "l1R", { x: lerp(-412, -452, u), y: lerp(745, 470, u), s: 3.5 }, k, OUTL[0], L2(L2(OUTL[1], [-40, 690], pt), [-150, 1100], u), { R: { point: pt > 0.5, need: pt > 0.05 ? lerp(455, 0, pt) : 455 } });
    const calm = { head: -3, bob: 1.2 * w(1.7) };
    const a = acts({ mood: "smile", look: 0, lookY: 3, head: -1.5 * w(1.2), bob: 1.2 * w(1.7), blink: blink(t, 1.6), lean: -13 }, t, [
      [LS("l1") - 0.1, { mood: "innocent", look: -8, lookY: 0, blink: 0 }], [LS("a1") - 0.06, { head: -4 }], [c.vaOut, { look: 0, lookY: 4 }], [LS("l2"), { mood: "innocent", look: -8, lookY: 0 }],
      [LS("a2") + 0.2, { mood: "fear", sweat: clamp((t - LS("a2")) / 1.0) }], [c.saOut, { mood: "innocent", sweat: 0, look: -8, lookY: 0, head: -3 }], [LS("l3") + 0.5, { look: 6, lookY: -6 }], [LS("a3") - 0.04, { mood: "smile", look: -8, lookY: 0 }],
      [LS("l4") - 0.02, { mood: "fear", wide: 1.2 }], [LS("a4") - 0.06, { mood: "shock", wide: 1.25, head: 4 * w(16) }], [LE("a4"), { mood: "sad", wide: 1, head: -4, lookY: -3 }], [c.waiter, { mood: "innocent", look: -6, lookY: -6 }], [LS("w1") + 0.8, { mood: "fearD", wide: 1.2 }],
      [c.tray + 0.12, { mood: "grin", wide: 1, look: -5, lookY: -6 }], [c.sit, { mood: "happy", head: 4 * w(10), bob: 4 * Math.abs(w(10)) }], [c.sit + 0.5, Object.assign({ mood: "bored", look: -6, lookY: 1 }, calm)], [c.bedOut, { mood: "innocent", look: -8, lookY: 0 }], [LS("l7") + 1.5, { mood: "smile", blink: blink(t, 1.2) }],
    ]);
    const pm = E(LS("a4") - 0.12, LS("a4") + 0.1, t, eo) * (1 - E(c.up + 0.2, c.up + 0.5, t)), palm = { palm: pm > 0.4, down: pm > 0.4 };
    body("adi1", "a1L", "a1R", { x: 412, y: 745, s: 3.5 }, a, L2(OUTA[0], [40, 430], pm), L2(OUTA[1], [520, 420], pm), { L: palm, R: palm });
    /* the waiter: the tray in front of his hair, then it comes down */
    if (t > c.waiter - 0.06) {
      const i = E(c.waiter, c.waiter + 0.4, t, eo), d = E(c.tray, c.tray + 0.24, t), H = { x: lerp(760, 60, i), y: lerp(300, 215, i), s: 3.1 };
      const m = acts({ mood: "smile", look: 2, lookY: 7, faceY: 5, lean: lerp(8, 0, i), head: 2 * w(2) + lerp(6, 0, i), bob: 1.4 * w(2), blink: blink(t, 2.2) }, t, [[LS("l6") - 0.1, { mood: "innocent", look: -7, lookY: 4, blink: 0 }], [c.tray, { look: 0, lookY: 6 }], [LS("w2") + 0.3, { mood: "cheer", head: 4 * w(5) }]]);
      const TR = L2([H.x + 8, H.y - 300 * H.s + 60], [H.x - 10, H.y - 18], d); put("tr1", TR[0], TR[1], lerp(-4 + 2 * w(2.2), 0, d), lerp(1, 0.9, d));
      body("wai1", "w1L", "w1R", H, m, [TR[0] - 250, TR[1] + lerp(160, 120, d)], [TR[0] + lerp(290, 250, d), TR[1] + lerp(150, 120, d)]);
    }
  }
  /* ================= a week later ================= */
  function poseWeek(t) {
    const w = W(t), lf = t > c.lift - 0.35, hd = E(c.hand, c.hand + 0.26, t);
    const k = acts({ mood: "smile", look: 7, lookY: 0, head: 2 + 1.5 * w(1.3), bob: 1.2 * w(1.9), blink: blink(t, 0.5), lean: 13 }, t, [
      [c.week + 0.3, { mood: "cheer", look: 7, lookY: -5 }], [LS("a6") - 0.1, { mood: "smile", lookY: 0 }], [LS("a6") + 0.8, { mood: "cheer" }], [c.push + 0.1, { mood: "innocent", look: 0, lookY: 4, blink: 0 }], [c.push + 0.6, { mood: "smirk" }], [c.hand + 0.1, { mood: "surprised", look: 7, lookY: 0 }],
      [c.lift - 0.35, { mood: "innocent", look: 0, lookY: 2, head: 0, lean: 5, blink: 0 }], [c.lift + 0.34, { mood: "smirk", head: 4, look: 8 }], [LS("l8") - 0.1, { look: 0 }], [LS("l8") + 0.2, { mood: "cheer", head: 5 }],
    ]);
    body("lej2", "l2L", "l2R", lf ? { x: -230, y: 800, s: 3.9 } : { x: -412, y: 745, s: 3.5 }, k, lf ? [-640, 1100] : OUTL[0], lf ? [330, 1250] : OUTL[1]);
    const a = acts({ mood: "smile", look: -7, lookY: 0, head: -2 - 1.5 * w(1.2), bob: 1.2 * w(1.7), blink: blink(t, 1.6), lean: -13 }, t, [
      [c.week + 0.25, { mood: "grin", look: -5, lookY: -6, blink: 0 }], [LS("a6") - 0.06, { mood: "smile", look: -7, lookY: 0 }], [LS("a6") + 0.5, { mood: "cheer", head: -4 }], [c.push + 0.08, { mood: "innocent", look: 0, lookY: 4, blink: 0 }], [c.push + 0.45, { mood: "smile" }], [c.hand, { look: -7, lookY: 0 }],
      [c.lift - 0.35, { mood: "innocent", look: -8, lookY: -2, lean: -8 }], [LS("l8") + 0.35, { mood: "happy", bob: 5 * Math.abs(w(9)), head: 5 * w(9) }],
    ]);
    body("adi2", "a2L", "a2R", lf ? { x: 425, y: 560, s: 2.5 } : { x: 412, y: 745, s: 3.5 }, a, lf ? [330, 1300] : OUTA[0], lf ? [620, 1300] : L2(OUTA[1], [150, 800], hd));
    /* the waiter comes by with their plates: the same place, the same tray, and now a haircut */
    if (t < LS("a6") + 0.5) {
      const i = E(c.week + 0.02, c.week + 0.42, t, eo), o = E(LS("a6") - 0.1, LS("a6") + 0.4, t, ei), G = { x: lerp(-760, 20, i) + 900 * o, y: 150, s: 3.1 }, TR = [G.x - 10, G.y - 18]; put("tr2", TR[0], TR[1], 2 * w(3), 0.9);
      body("wai2", "w2L", "w2R", G, { mood: t > c.week + 0.5 ? "cheer" : "smile", look: 0, lookY: 6, faceY: 4, bob: 1.6 * w(2.2), head: t > c.week + 0.45 ? 9 * w(6) : 4, lean: lerp(-8, 0, i) + 8 * o }, [TR[0] - 250, TR[1] + 120], [TR[0] + 250, TR[1] + 120]);
    }
  }
  function poseTab(t) { const w = W(t); put("lamp", 10 * w(0.8) + (t < c.phIn + 0.4 ? 0 : 290), t < c.phIn + 0.4 ? 0 : -40, 1.2 * w(0.8)); if (t < c.phIn + 0.4) poseDate(t); else poseWeek(t); }
  /* ================= the other ends of the line: they hold the phone, their thumbs run ================= */
  const typing = (t, s, o = 0) => { const f = Math.max(0, Math.sin(t * 17 + o)); return [s * (430 - 46 * f), 800 - 30 * f]; };
  function poseVa(t) {
    const w = W(t), app = t > c.phIn - 0.2, k = { mood: app ? "smile" : "cheer", look: 0, lookY: 5, head: 5 * w(2.4) - 3, bob: 1.5 * w(2.2), lean: 3 };
    if (!app && t > c.va + 0.45) k.mood = "grin"; if (app && t > c.done) k.mood = "cheer";
    body("vanja", "vaL", "vaR", { x: -40, y: 880, s: 4.1 }, k, typing(t, -1), typing(t, 1, 2.6));
    let s = ""; if (!app) for (let i = 0; i < 16; i++) { const u = (t * 1.9 + i / 16) % 1, a = -2.2 + (i % 8) * 0.27, r = 620 * u; s += circ(320 + r * Math.cos(a), -250 + r * Math.sin(a) + 760 * u * u, 15 - 7 * u, "#6FB4D6"); } byId("spray").innerHTML = s;
  }
  function poseSa(t) {
    const w = W(t), k = { mood: "sad", look: 0, lookY: 5, head: 3 * w(3), bob: 1.6 * w(2.4), lean: -3 }; if (t > c.sa + 0.55) Object.assign(k, { lookY: -2, head: 6 * w(13) });
    setA("pine", "transform", `translate(-330 -640) rotate(${f1(9 * w(2.6))})`);
    body("sasa", "saL", "saR", { x: 40, y: 890, s: 4.1 }, k, typing(t, -1), typing(t, 1, 2.6));
  }
  function poseBed(t) {
    const w = W(t), k = acts({ mood: "closed", look: 0, lookY: 4, head: 5, bob: 1.5 * w(1.6), lean: 2 }, t, [[c.bed + 0.36, { mood: "dead", head: 3 }], [c.bed + 0.95, { mood: "bored", head: -2 }]]);
    body("adiB", "abL", "abR", { x: -20, y: 900, s: 4 }, k, [-420, 1200], [420, 1200]);
  }
