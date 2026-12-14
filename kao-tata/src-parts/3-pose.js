  /* seated people: the standing legs + their shadow of the P2 figure stay hidden (the lap is drawn separately) */
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  /* ================= SHOP: one frame ================= */
  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  /* a point of a P2 figure's head (box px) in layer px */
  const headPt = (X, Y, s, st, bx, by) => { const a = (st.head || 0) * Math.PI / 180, dx = bx - 80, dy = by - 170; const hx = 80 + dx * Math.cos(a) - dy * Math.sin(a) + (st.headX || 0), hy = 170 + dx * Math.sin(a) + dy * Math.cos(a) + (st.headY || 0);
    return [X + (st.x || 0) + s * (hx - 80), Y + (st.y || 0) + s * (hy - 432 - (st.bob || 0) + (st.sit || 0))]; };
  function holdPhone(pre, X, Y, s, st, P, o = {}) {
    const A = shoulder(X, Y, s, st, 0), B = shoulder(X, Y, s, st, 1), q = o.q ?? 1, W = 40 * q;
    setA(`${pre}Ph`, "opacity", 1); setA(`${pre}F`, "opacity", 1);
    setA(`${pre}Ph`, "transform", `translate(${f1(P[0])} ${f1(P[1])}) scale(${q})`); setA(`${pre}F`, "transform", `translate(${f1(P[0])} ${f1(P[1] + 18 * q)}) scale(${q})`);
    drawArm(`${pre}L`, A, [P[0] - W, P[1] + 22 * q], 0, { need: 136 * s }); byId(`${pre}F`).querySelector(".fR").setAttribute("opacity", o.one && !o.both ? 0 : 1); if (!o.one) drawArm(`${pre}R`, B, [P[0] + W, P[1] + 22 * q], 1, { need: 136 * s });
    return [A, B];
  }
  function poseShop(t) {
    const w = (x) => Math.sin(t * x), shelf = SHELF(t), off = t >= c.hatOff;
    poseClock("sc", CLK.x, CLK.y, shelf ? 942 : t >= c.back && t < c.home ? 1021 - 45 * E(c.back + 0.12, c.home, t, (x) => x * x) : 1020 + t / 12);

    /* ---- the boy ---- */
    const k = { s: KS, noL: 1, noR: 1, mood: "smile", bob: 1.6 * w(2.6), head: 2.4 * w(2.1), look: 0, lookY: 0, blink: blink(t, 0.7) };
    if (t < c.pan) Object.assign(k, { mood: t > LS("k1") + 1.2 ? "cheer" : "smile", head: 3 * w(4.6), bob: 3 * Math.abs(w(5.2)), lookY: -2, blink: 0 });
    else if (t < c.two) Object.assign(k, { look: 7 });
    else if (t < c.draw) Object.assign(k, { mood: inW(t, LS("k2"), LE("k2") + 0.1) ? "cheer" : "smile", look: -4, lookY: -5, head: -4 + 2 * w(3) });
    else if (t < c.clipOn) Object.assign(k, { mood: "cheer", look: 5, bob: 3 * Math.abs(w(6)) });
    else if (t < c.hatOff) Object.assign(k, { mood: "cheer", head: 1.5 * w(5), bob: 0, blink: 0 });
    else if (t < c.kao) Object.assign(k, { mood: "cheer", look: 7, head: 4, bob: 0, blink: 0 });
    else if (t < c.years) Object.assign(k, { mood: "cheer", look: 7, head: 6 * w(7), bob: 6 * Math.abs(w(8)) });
    else if (t < c.home) Object.assign(k, { mood: t > LE("t3") - 0.4 ? "innocent" : "smile", look: 7, head: 4, blink: blink(t, 1.9) });
    else Object.assign(k, { mood: "smile", look: 7, head: 3 * w(2.4) });
    P2.pose(byId("kid"), k);
    setA("cape", "transform", `translate(0 ${f1(0.6 * w(2) - 0.3 * k.bob)})`);

    /* ---- the dad on the waiting chair: the phone, the hat ---- */
    const s = { sit: SIT, noL: 1, noR: 1, mood: "smile", bob: 1.2 * w(1.9), head: 1.4 * w(1.3), look: 0, lookY: 6, faceY: 4, blink: blink(t, 1.5) };
    const lf = inW(t, c.lift - 0.2, c.two + 0.3), mop = inW(t, c.hot, c.home);
    if (inW(t, c.may, c.hot)) Object.assign(s, { mood: "smile", head: 5 * Math.sin((t - c.may) * 9) * (t < LE("t1") ? 1 : 0) });
    if (lf) Object.assign(s, t < c.drop ? { head: -3, mood: "smile", lookY: 6 } : { head: 2, mood: "innocent", look: -8, lookY: -3, faceX: -4, blink: 0 });   /* did the barber see it? */
    if (mop && !off) Object.assign(s, { mood: "innocent", lookY: 0, faceY: 0, head: -3 });
    if (off) Object.assign(s, { mood: t < c.stare ? "smile" : "innocent", look: t < c.stare + 0.1 ? 0 : -7, lookY: 0, faceY: 0, head: t < c.stare ? 0 : -3, wide: t < c.stare ? 1 : 1.14, blink: 0 });
    if (t >= c.kao) Object.assign(s, { mood: t < c.years ? "innocent" : "smirk", wide: 1, look: -7, head: -3, blink: blink(t, 0.2) });
    if (t >= c.years) Object.assign(s, { mood: t < wT("t3", "ovo su") ? "stern" : "sad", head: t < wT("t3", "ovo su") ? -5 + 2 * w(7) : 3 });
    if (t >= c.second && t < c.home) Object.assign(s, { mood: t < c.second + 0.5 ? "innocent" : "smirk", look: t < c.second + 0.5 ? -7 : 7, lookY: t < c.second + 0.5 ? 0 : -4, head: 3 });
    if (t >= c.what && t < c.none) Object.assign(s, { mood: "innocent", look: -7, lookY: 0, faceY: 0, head: 0 });
    if (t >= c.none) Object.assign(s, { mood: "smile", look: -5, lookY: 0, faceY: 0, head: -4 + 2 * w(2.4) });
    P2.pose(byId("dad"), s);
    const gone = t >= c.home, free = !inW(t, c.lift - 0.2, c.two + 0.3) && t < c.hot;
    const P = [HX, 560 + 2 * w(2.2)], [, B] = holdPhone("s", HX, DY, 1, s, P, { one: 1, both: free });
    /* the hat: on the head, lifted for a scratch, pulled off; later it lies in his hand on the lap */
    const on = (() => { const a = headPt(HX, DY, 1, s, 80, 60); return { x: a[0], y: a[1], r: s.head }; })();
    let H = on, hand = [P[0] + 40, P[1] + 22];
    if (lf) {                                                  // up with the left side, a scratch, down
      const u = E(c.lift - 0.06, c.lift + 0.12, t, eo) * (1 - E(c.drop, c.drop + 0.14, t)), g = E(c.lift - 0.2, c.lift - 0.05, t) * (1 - E(c.drop + 0.12, c.drop + 0.3, t));
      H = { x: on.x + 34 * u, y: on.y - 66 * u + 3 * Math.sin(t * 30) * (u > 0.9 ? 1 : 0), r: 24 * u };
      hand = L2(hand, [H.x + 62 - 8 * u, H.y + 22], g);
    } else if (mop) {
      const g = E(c.hot, c.hot + 0.24, t), u = E(c.hatOff, c.hatOff + 0.3, t, eo), dn = E(c.kao, c.kao + 0.3, t);
      const top = [on.x + 62, on.y + 22], lapP = [HX + 78, 548];
      hand = L2(hand, top, g); if (u > 0) hand = L2(L2(top, [HX + 122, 322], u), lapP, dn);
      H = u > 0 ? { x: hand[0] - 34, y: hand[1] - 22 + 20 * dn, r: lerp(0, 34, u) + 20 * dn } : on;
    } else if (gone) { hand = [HX + 78, 548]; H = { x: hand[0] - 34, y: hand[1] - 2, r: 54 }; }
    setA("hatW", "transform", `translate(${f1(H.x)} ${f1(H.y)}) rotate(${f1(H.r)}) scale(${off ? 0.86 : 1}) translate(-80 -60)`);
    drawArm("sR", B, hand, 1, { need: 140 });
    { const a = Math.max(0, 1 - Math.abs(t - c.lift - 0.26) / 0.2), b = Math.max(0, 1 - Math.abs(t - c.hatOff - 0.34) / 0.26), z = Math.max(a, b), p = headPt(HX, DY, 1, s, 50, 64); setA("star", "opacity", z > 0.02 ? 1 : 0); setA("star", "transform", `translate(${f1(p[0])} ${f1(p[1])}) scale(${f1(10 * z) / 10}) rotate(${f1(30 * z)})`); }

    /* ---- Neno ---- */
    const st = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 2, lookY: 5, faceY: 4, bob: 1.6 * w(1.9), head: 1.2 * w(1.2), blink: blink(t, 2.1) };
    if (shelf) { const q = E(c.push + 0.06, c.push + 0.24, t), z = t > c.push + 0.62; Object.assign(st, { x: -ZX, y: 60, look: 0, lookY: lerp(-2, 6, q), faceY: lerp(0, 9, q), mood: z ? "innocent" : "smile", head: z ? 6 : 0, blink: 0 }); }
    else if (inW(t, c.two, c.draw)) Object.assign(st, { mood: t > LS("b2") ? "innocent" : "smile", head: 4 });
    else if (inW(t, c.ask, c.clipOn)) Object.assign(st, { mood: "innocent", look: 7, lookY: 1, faceX: 5, head: 3 });
    else if (inW(t, c.clipOn, c.hatOff + 0.25)) Object.assign(st, { mood: "smile", look: 1, lookY: 7 });
    else if (inW(t, c.hatOff + 0.25, c.kao)) { const q = E(c.hatOff + 0.25, c.stare, t); Object.assign(st, { mood: "fear", wide: 1 + 0.22 * q, look: 7, lookY: 2, faceX: 6, head: 3 * q, blink: 0 }); }
    else if (inW(t, c.kao, c.second)) Object.assign(st, { mood: t < c.years ? "fear" : "smile", look: t < c.years ? 1 : 7, lookY: 4, faceX: 4, head: 2 });
    else if (inW(t, c.second, c.home)) Object.assign(st, { mood: "innocent", look: 7, lookY: 1, faceX: 6, head: 6 });
    else if (t >= c.what) Object.assign(st, { mood: "innocent", look: 7, lookY: 1, faceX: 6, head: 5 });
    P2.pose(byId("neno"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1);
    let CL = [-168, 244 + 5 * w(2.6)], CB = [104, 292 + 8 * w(2.6)], nL = 250, comb = 1, pnt = 0, buzz = inW(t, c.clipOn, c.stare);
    { const q = E(c.clipOn + 0.05, c.hot + 0.05, t, (x) => x * x * (3 - 2 * x)), back = E(c.years, c.years + 0.4, t); if (inW(t, c.clipOn, c.home)) CL = L2(L2([-168, 244], [-76, 316], q), [-172, 250 + 5 * w(2.6)], back); }
    const hip = t >= c.kao && !shelf ? 1 : 0; if (hip) { CB = L2([104, 292], [30, 214], E(c.kao, c.kao + 0.3, t)); comb = t < c.kao + 0.06 ? 1 : 0; }
    if (shelf) { CL = [-110, 330]; CB = [104, 330]; comb = 0; }
    if (inW(t, c.second, c.home) || (t >= c.what && !shelf)) { const t0 = t < c.home ? c.second : c.what, q = E(t0, t0 + 0.25, t) * (1 - E(c.none - 0.05, c.none + 0.12, t)); CB = L2([30, 214], [190, 190 + 5 * w(7)], q); comb = 0; pnt = q > 0.4 ? 1 : 0; }
    const j = buzz ? 1.6 * Math.sin(t * 190) : 0;
    setA("comb", "opacity", comb); setA("combH", "opacity", comb); setA("clip", "opacity", shelf ? 0 : 1); setA("clipH", "opacity", shelf ? 0 : 1);
    setA("comb", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(-24 + 4 * w(3))}) translate(0 -34)`); setA("combH", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(-24)`);
    setA("clip", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(46) scale(1.02) translate(0 -26)`); setA("clipH", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(46)`);
    setA("buzL", "opacity", buzz && Math.floor(t / 0.06) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(46) translate(0 -16) scale(.9)`);
    drawArm("kL", SL, [CL[0], CL[1] + 6], 0, { need: nL, sleeve: -0.62 });
    drawArm("kR", SR, CB, 1, { need: hip && !pnt ? 150 : 240, sleeve: -0.62, point: pnt, down: pnt });
  }

  /* ================= THE REST: half an hour of peace ================= */
  function poseRest(t) {
    const w = (x) => Math.sin(t * x), ring = inW(t, c.ring, c.mom), tel = t >= c.kid2, shh = tel;
    poseClock("rc", CLK.x, CLK.y, 1056 + t / 12);
    const d = { sit: SIT + 3, noL: 1, noR: 1, mood: "cheer", head: 2.4 * w(1.5), bob: 2 * w(1.5), blink: 0 };
    P2.pose(byId("dadR"), d); setA("capeR", "transform", `translate(0 ${f1(3 - 1.4 * w(1.5))})`);
    const n = { s: ZS, noL: 1, noR: 1, mood: ring || shh ? "innocent" : "smile", look: ring || shh ? 7 : 2, lookY: ring || shh ? 1 : 6, faceX: ring || shh ? 5 : 0, faceY: ring || shh ? 0 : 5, bob: 1.6 * w(1.6), head: 2 * w(1.5), blink: blink(t, 0.6) };
    P2.pose(byId("nenoR"), n);
    const SL = shoulder(ZX, ZY, ZS, n, 0), SR = shoulder(ZX, ZY, ZS, n, 1), top = headPt(0, DY, 1, d, 80, 44), a = ring ? 0 : t * 5.5;
    const H = [top[0] + 34 * Math.sin(a), top[1] - 8 + 7 * Math.abs(Math.cos(a))], M = [-176, 238 + 3 * w(1.6)];
    setA("cloth", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(13 * Math.sin(a))})`); setA("clothH", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(13 * Math.sin(a))})`);
    setA("mug", "transform", `translate(${f1(M[0] - 4)} ${f1(M[1] - 10)}) scale(-1 1)`); setA("mugH", "transform", `translate(${f1(M[0])} ${f1(M[1] - 8)})`);
    drawArm("rL", SL, [M[0] + 6, M[1]], 0, { need: 250, sleeve: -0.62 }); drawArm("rR", SR, [H[0] + 20, H[1] - 8], 1, { need: 300, sleeve: -0.62 });
    { const z = Math.max(0, Math.sin((t - c.peace) * 3.2)) ** 6, p = headPt(0, DY, 1, d, 46, 66); setA("starR", "opacity", z > 0.02 && t > c.peace ? 1 : 0); setA("starR", "transform", `translate(${f1(p[0])} ${f1(p[1])}) scale(${f1(9 * z) / 10}) rotate(${f1(30 * z)})`); }
    const k = { s: KS, noL: 1, noR: tel ? 0 : 1, ear: tel ? 1 : 0, mood: tel ? "cheer" : ring ? "innocent" : "smile", look: 0, lookY: tel ? 0 : 6, faceY: tel ? 0 : 3, head: tel ? -3 + 3 * w(6) : 2 * w(1.9), bob: tel ? 3 * Math.abs(w(6)) : 1.2 * w(2.2), blink: blink(t, 1.1) };
    P2.pose(byId("kidR"), k);
    ["klL", "klR"].forEach((id, i) => setA(id, "transform", `rotate(${f1(7 * Math.sin(t * 4 + i * 2.4))} ${HX} 572)`));
    if (tel) { ["krL", "krR", "krPh", "krF"].forEach((id) => setA(id, "opacity", 0)); }
    else { const jx = ring ? 3 * Math.sin(t * 160) : 0; holdPhone("kr", HX, 672, KS, k, [HX + jx, 552 + 2 * w(2.4)], { q: 0.86 }); }
  }

  /* ================= HOME ================= */
  function poseHome(t) {
    const w = (x) => Math.sin(t * x), late = MOMCU(t);
    poseClock("hc", 78, -206, late ? 1059 : 940 + 36 * (1 - E(c.home, c.home + 0.42, t, (x) => 1 - (1 - x) * (1 - x))));
    if (late) {
      const z = t >= c.mom2, m = { s: MH.s, ear: 1, noL: 1, noR: 1, mood: z ? (t < c.zoom ? "innocent" : "stern") : "smile", head: z ? (t < c.zoom ? -3 : 4) : 2 * w(3), bob: 1.2 * w(2), look: 0, lookY: 0, wide: z ? 1.14 : 1, blink: z ? (inW(t, c.mom2 + 0.16, c.mom2 + 0.24) || inW(t, c.us + 0.1, c.us + 0.2) ? 1 : 0) : 0 };
      P2.pose(byId("mom"), m); setA("moL", "opacity", 0); drawArm("moR", shoulder(MH.x, MH.y, MH.s, m, 1), [MH.x + 84, MH.y - 168], 1, { need: 170, elbow: [MH.x + 128, MH.y - 196] }); return;
    }
    byId("kidH").querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none"));
    const up = Math.abs(Math.sin(t * 7.2)), hy = -78 * up, drum = t >= c.find;
    const k = { s: KH.s, y: hy, noL: 1, noR: 1, mood: "cheer", head: 6 * w(7.2), bob: 0, legL: 14 * up, legR: -14 * up };
    P2.pose(byId("kidH"), k);
    const A = shoulder(KH.x, KH.y, KH.s, k, 0), B = shoulder(KH.x, KH.y, KH.s, k, 1), PT = [KH.x - 4, KH.y + hy - 122], hit = Math.abs(Math.sin(t * 11)), SP = [KH.x + 74, KH.y + hy - 176 - 30 * hit];
    setA("pot", "transform", `translate(${f1(PT[0])} ${f1(PT[1])}) scale(.9) rotate(${f1(4 * w(11))})`); setA("spoon", "transform", `translate(${f1(SP[0])} ${f1(SP[1])}) rotate(${f1(-128 + 34 * hit)}) scale(.8)`);
    drawArm("khL", A, [PT[0] - 62, PT[1] - 4], 0, { need: 104 }); drawArm("khR", B, SP, 1, { need: 104 });
    const bz = t >= c.ball, idea = t >= c.ball + 0.34, d = { sit: 62, noL: 1, noR: 1, mood: t < c.find ? "innocent" : t < c.chaos ? "smile" : idea ? "smirk" : "dead", look: t < c.find ? -6 : 0, lookY: t < c.find ? 0 : t < c.chaos ? 6 : idea ? 6 : 0, faceY: t < c.find || (t >= c.chaos && !idea) ? 0 : 4, head: t >= c.chaos && !idea ? 0.8 * w(50) : 2 * w(1.7), headY: bz ? 5 * Math.max(0, 1 - (t - c.ball) / 0.16) : 0, bob: 1.2 * w(2) - (up < 0.2 ? 4 : 0), blink: inW(t, c.ball - 0.02, c.ball + 0.16) ? 1 : blink(t, 0.9) };
    P2.pose(byId("dadH"), d);
    holdPhone("dh", DH.x, DH.y, 1, d, [DH.x, 548 + 2 * w(2.2)]);
    { const u = (t - c.ball) / 0.5, hp = headPt(DH.x, DH.y, 1, d, 84, 44), show = inW(u, -1, 1.3); setA("ball", "opacity", show ? 1 : 0); const x = u < 0 ? lerp(hp[0] + 420, hp[0], 1 + u) : hp[0] - 430 * u, y = u < 0 ? hp[1] - 30 - 260 * (1 - (1 + u) ** 2) * 0.9 : hp[1] - 30 - 520 * u + 860 * u * u; setA("ball", "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(-t * 420)})`); }
    const m = { s: MH.s, noL: 1, noR: 1, mood: t < c.find ? "stern" : "innocent", look: t < LS("m1") + 0.3 ? 7 : 6, lookY: 1, faceX: 5, head: t < c.find ? 4 + 2 * w(9) : 3 + 2 * w(2), bob: 1.4 * w(2.2), blink: blink(t, 1.4) };
    P2.pose(byId("mom"), m);
    const C = shoulder(MH.x, MH.y, MH.s, m, 0), D = shoulder(MH.x, MH.y, MH.s, m, 1), pt = E(c.home + 0.3, c.home + 0.5, t) * (1 - E(c.find, c.find + 0.3, t));
    drawArm("moL", C, [MH.x - 84, MH.y - 168], 0, { need: 170, elbow: [MH.x - 128, MH.y - 196] });
    drawArm("moR", D, L2([MH.x + 78, MH.y - 160], [MH.x + 150, MH.y - 340 + 9 * w(12)], pt), 1, { need: 168, point: pt > 0.5 ? 1 : 0 });
  }
  function poseDraw(t) { setA("meG", "transform", `translate(0 ${f1(-9 * Math.abs(Math.sin((t - c.draw) * 8)))}) rotate(${f1(2.2 * Math.sin((t - c.draw) * 8))} 0 300)`); }
