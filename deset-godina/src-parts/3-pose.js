  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  /* seated people: the standing legs + their shadow of the P2 figure stay hidden (the lap is drawn separately) */
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  /* things that sit on a head (the cap, the lock of hair): P2 head coordinates → layer px */
  const headTf = (X, Y, s, st) => `translate(${f1(X + (st.x || 0))} ${f1(Y + (st.y || 0))}) scale(${s}) translate(-80 ${f1(-432 - (st.bob || 0) + (st.sit || 0))}) translate(${f1(st.headX || 0)} ${f1(st.headY || 0)}) rotate(${f1(st.head || 0)} 80 170)`;
  const headPt = (X, Y, s, st, bx, by) => { const a = (st.head || 0) * Math.PI / 180, dx = bx - 80, dy = by - 170; const hx = 80 + dx * Math.cos(a) - dy * Math.sin(a) + (st.headX || 0), hy = 170 + dx * Math.sin(a) + dy * Math.cos(a) + (st.headY || 0);
    return [X + (st.x || 0) + s * (hx - 80), Y + (st.y || 0) + s * (hy - 432 - (st.bob || 0) + (st.sit || 0))]; };
  const flashAt = (t) => { const f = (t0) => (t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.3)); const e = byId("flash"), v = f1(10 * Math.max(f(c.snap0), f(c.snap))) / 10; if (e.__v !== v) { e.style.opacity = v; e.__v = v; } };

  /* the snow of the last scene */
  function poseFlakes(id, t, y0) { for (let i = 0; i < 30; i++) { const a = (i * 0.618) % 1, v = 150 + 90 * ((i * 0.37) % 1), y = (i * 83 + v * t) % 1900; setA(`${id}${i}`, "transform", `translate(${f1(-660 + 1320 * a + 22 * Math.sin(t * 1.3 + i))} ${f1(y0 + y)})`); } }

  /* ================= THE CARD ================= */
  const SNEEZE = { mood: "sneeze", head: 7, wide: 1, blink: 0 };
  function poseIdc(t) {
    flashAt(t); const w = (x) => Math.sin(t * x); if (CAR2(t)) poseFlakes("fi", t, -950);
    if (!NEWID(t)) {
      const r = { s: IDS, noL: 1, noR: 1, mood: t < c.road ? (t < 0.5 ? "innocent" : "dead") : t < c.exp ? "sad" : "innocent", look: 0, lookY: t < 0.5 || t >= c.exp ? 6 : 0, head: -2 + 2 * w(2.4), bob: 1.2 * w(2), blink: blink(t, 0.9) };
      P2.pose(byId("idA"), r);
      const live = t >= c.dive + 0.3 && t < c.snap0, a = { s: PH.s, noL: 0, mood: "dead", head: -7, look: 3, lookY: 2, bob: 0 };
      if (live) { const q = t - c.dive; Object.assign(a, { mood: t > c.snap0 - 0.22 ? "innocent" : "sad", look: 7 * Math.sin(q * 5), lookY: -3, head: 3 * w(5), bob: 2 * w(6), blink: t > c.snap0 - 0.08 ? 1 : 0 }); }
      P2.pose(byId("ph1"), a);
    } else {
      P2.pose(byId("idC"), { s: IDS, noL: 1, noR: 1, mood: "innocent", look: 0, lookY: t < c.road2 + 0.75 ? 6 : 0, head: -2 + 2 * w(2.4), bob: 1.2 * w(2), blink: blink(t, 0.9) });
      P2.pose(byId("idB"), { s: IDS, noL: 1, noR: 1, mood: t < c.card2 + 0.75 ? "innocent" : "fearD", look: -3, lookY: 7, faceY: 3, head: 2 * w(2), bob: 0, wide: 1.08, blink: 0 });
      P2.pose(byId("ph2"), Object.assign({ s: PH.s }, SNEEZE)); const m = headPt(PH.cx, 326 * PH.s, PH.s, SNEEZE, 80, 146); setA("sn2", "transform", `translate(${f1(m[0])} ${f1(m[1])}) scale(${PH.s})`); }
  }

  /* ================= THE ROAD ================= */
  function poseRoad(t) {
    flashAt(t); const w = (x) => Math.sin(t * x), dusk = DUSK(t), _fl = DUSK(t) && poseFlakes("fr", t, -650), laugh = inW(t, c.laugh, c.card + 0.4) || (dusk && t >= c.nice + 0.5);
    /* Alen behind the wheel */
    const a = { s: AH.s, noL: 1, noR: 1, mood: "sad", look: -6, lookY: 0, faceX: -3, head: -2 + 1.5 * w(1.7), bob: 1.2 * w(2.1), blink: blink(t, 0.8) };
    if (!dusk) {
      if (t < c.call) Object.assign(a, { mood: t < LS("h1") ? "innocent" : "sad", blink: inW(t, c.road + 0.3, c.road + 0.4) ? 1 : 0 });
      else if (t < c.four) Object.assign(a, { mood: "dead", look: t > c.laugh ? 0 : -6, head: 0, faceX: 0 });
      else if (t < c.like) Object.assign(a, { mood: "smile", head: -4 + 2 * w(5) });
      else if (t < c.find) Object.assign(a, { mood: "innocent", look: -6, lookY: t > c.boing ? -6 : 0, wide: 1.12, head: t > c.boing ? 3 * spring(t, c.boing, 30, 5) : 0, blink: 0, faceX: 0 });
      else Object.assign(a, { mood: t > c.phIn - 0.2 ? "cheer" : "smile", look: 0, lookY: 6, faceX: 0, faceY: 3, head: 2 * w(2) });
      P2.pose(byId("al1"), a);
      const k = t < c.boing ? 0 : 1, sp = spring(t, c.boing, 30, 5);
      setA("lock", "opacity", k); const hp = headPt(AH.x, AH.y, AH.s, a, 84, 14); setA("lock", "transform", `translate(${f1(hp[0])} ${f1(hp[1])}) rotate(${f1(38 * sp + a.head)}) scale(${f1(10 * (0.3 + 0.75 * E(c.boing, c.boing + 0.08, t) + 0.3 * sp)) / 10})`);
      if (inW(t, c.find, c.shelf)) { const P = [AH.x, lerp(470, 372, E(c.find, c.find + 0.2, t, eo)) + 2 * w(2.2)]; setA("roPh", "transform", `translate(${P[0]} ${f1(P[1])})`); setA("roF", "transform", `translate(${P[0]} ${f1(P[1] + 18)})`); }
    } else {
      if (t < c.sorry) Object.assign(a, { mood: "innocent", head: 0 }); else if (t < c.nice + 0.5) Object.assign(a, { mood: "sad", head: -4 }); else Object.assign(a, { mood: t < c.us ? "innocent" : "smirk", look: t < c.us ? -6 : 0, head: t < c.us ? 0 : 4 });
      P2.pose(byId("al2"), a);
    }
    P2.pose(byId("mp1"), { mood: "dead", head: -7, look: 3, lookY: 2 }); P2.pose(byId("mp2"), SNEEZE);
    /* the policeman: the card next to the face */
    const cmp = !dusk && inW(t, c.road, c.call), p = { s: C1.s, noL: 1, noR: 1, mood: "innocent", look: 6, lookY: 2, faceX: 5, head: 2 + 1.4 * w(1.6), bob: 1.3 * w(1.8), blink: blink(t, 1.6) };
    if (cmp) Object.assign(p, { mood: "stern", lookY: Math.sin((t - c.road) * 9) > 0 ? 5 : -1, blink: 0 });
    if (!dusk && inW(t, c.call, c.laugh)) Object.assign(p, { mood: "smile", head: -5 });
    if (laugh) Object.assign(p, { mood: "cheer", head: 5 * w(9), bob: 5 * Math.abs(w(11)) });
    if (!dusk && inW(t, c.four, c.like)) Object.assign(p, { mood: "smile" });
    if (!dusk && inW(t, c.like, c.find)) Object.assign(p, { mood: "innocent", look: 6, lookY: -3 + 5 * E(c.like + 0.5, c.like + 0.9, t), head: 8 * E(c.like, c.like + 0.25, t), wide: 1.1, blink: 0 });
    if (!dusk && t >= c.find) Object.assign(p, { mood: "innocent", look: 6, lookY: 3 });
    if (dusk && !laugh) Object.assign(p, { mood: "innocent", lookY: t < c.sorry && Math.sin((t - c.road2) * 9) > 0 ? 5 : -1, blink: 0 });
    P2.pose(byId("cop"), p); setA("cap1", "transform", headTf(C1.x, C1.y, C1.s, p));
    const A = shoulder(C1.x, C1.y, C1.s, p, 0), B = shoulder(C1.x, C1.y, C1.s, p, 1), M = [C1.x + 92 + 2 * w(1.4), 506 + 3 * w(1.9)], far = t >= c.find && !dusk;
    const W0 = [C1.x - 84, 574], wk = !dusk && inW(t, c.call - 0.1, c.laugh) ? 1 : 0, HL = wk ? L2(W0, [C1.x - 104, 402], E(c.call - 0.1, c.call + 0.1, t)) : W0;
    setA("wk", "transform", `translate(${f1(HL[0])} ${f1(HL[1] - 34)}) rotate(${wk ? 12 : 0})`); setA("wkH", "transform", `translate(${f1(HL[0])} ${f1(HL[1] - 6)})`);
    drawArm("coL", A, HL, 0, { need: 220 });
    const H = far ? [C1.x + 78, 560] : M;
    ["mc1", "mc2"].forEach((id, i) => { setA(id, "opacity", (i === 1) === dusk ? 1 : 0); setA(id, "transform", `translate(${f1(H[0] + 36)} ${f1(H[1] - 62)}) rotate(${f1(-4 + 2 * w(1.4))})`); });
    setA("mcH", "transform", `translate(${f1(H[0] + 4)} ${f1(H[1] - 8)})`); drawArm("coR", B, H, 1, { need: 210 });
    /* the colleague: up from behind the roof */
    if (!dusk && t >= c.laugh - 0.1) { const u = E(c.laugh, c.laugh + 0.22, t, (x) => backO(x, 1.4)), q = { s: C2.s, y: lerp(360, 0, u), noL: 1, noR: 1, mood: laugh ? "cheer" : "innocent", look: -7, lookY: laugh ? 0 : 3, head: laugh ? -6 * w(10) : -4, bob: laugh ? 5 * Math.abs(w(12)) : 1.2 * w(2), blink: blink(t, 0.3) };
      if (inW(t, c.like, c.find)) Object.assign(q, { mood: "innocent", look: -5, lookY: 6, wide: 1.1, blink: 0 });
      P2.pose(byId("cop2"), q); setA("cap2", "transform", headTf(C2.x, C2.y, C2.s, q)); }
  }

  /* ================= THE SHOP ================= */
  function poseShop(t) {
    flashAt(t); const w = (x) => Math.sin(t * x), shelf = SHELF(t), cut = t >= c.cut, fresh = t >= c.fresh;
    poseClock("sc", CLK.x, CLK.y, shelf ? 861 : fresh ? 926 : 901);
    const d = { sit: SIT, noL: 1, noR: 1, mood: t < LS("h5") ? "innocent" : "smile", look: t < LS("h5") ? -4 : 0, lookY: t < LS("h5") ? -5 : 0, head: 2 * w(1.8), bob: 1.2 * w(2), blink: blink(t, 0.6) };
    if (cut) Object.assign(d, { mood: "closed", head: 1.2 * w(30), bob: 0 });
    P2.pose(byId("alS"), d);
    const f = { sit: SIT, noL: 1, noR: 1, mood: t < c.fresh + 0.4 ? "surprised" : "smirk", wide: 1.06, look: 0, head: t < c.fresh + 0.4 ? 0 : -6 * Math.sin((t - c.fresh - 0.4) * 5), bob: 0, blink: 0 };
    P2.pose(byId("alT"), f); setA("cape", "transform", `translate(0 ${f1(0.8 * w(2))})`);
    const st = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 2, lookY: 5, faceY: 4, bob: 1.6 * w(1.9), head: 1.2 * w(1.2), blink: blink(t, 2.1) };
    if (shelf) { const q = E(c.push + 0.06, c.push + 0.24, t); Object.assign(st, { x: -ZX, y: 60, look: 0, lookY: lerp(-2, 6, q), faceY: lerp(0, 9, q), mood: q > 0.5 ? "cheer" : "smile", blink: 0 }); }
    else if (t < LS("h5")) Object.assign(st, { mood: "innocent", head: 5 }); else if (t < c.cut) Object.assign(st, { mood: "innocent", head: -3, look: 1 }); else if (fresh) Object.assign(st, { mood: "cheer", head: 3 });
    P2.pose(byId("vedo"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1);
    let CL = [-168, 244 + 5 * w(2.6)], CB = [112, 292 + 8 * w(2.6)];
    if (cut) { const u = t - c.cut, on = E(c.cut, c.cut + 0.12, t), off = E(c.fresh - 0.08, c.fresh + 0.16, t); CL = L2(L2(CL, [-64 + 46 * Math.sin(u * 13), 306 + 26 * Math.cos(u * 11)], on), [-172, 250], off); CB = L2(L2(CB, [84 + 10 * Math.sin(u * 15), 300 + 22 * Math.sin(u * 12)], on), [150, 270], off); }
    if (shelf) { CL = [-110, 330]; CB = [104, 330]; }
    const buzz = inW(t, c.cut, c.fresh), j = buzz ? 1.6 * Math.sin(t * 190) : 0, tl = shelf ? 0 : 1;
    ["comb", "combH", "clip", "clipH"].forEach((id) => setA(id, "opacity", tl));
    setA("comb", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(-24 + 4 * w(3))}) translate(0 -34)`); setA("combH", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(-24)`);
    setA("clip", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(46) scale(1.02) translate(0 -26)`); setA("clipH", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(46)`);
    setA("buzL", "opacity", buzz && Math.floor(t / 0.06) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(46) translate(0 -16) scale(.9)`);
    for (let i = 0; i < 14; i++) { const t0 = c.cut + 0.06 + i * 0.045, u = t - t0, a = (i * 0.618) % 1; setA(`bt${i}`, "opacity", u > 0 && u < 0.7 ? 1 : 0); if (u > 0) setA(`bt${i}`, "transform", `translate(${f1(-80 + 160 * a + (a - 0.5) * 220 * u)} ${f1(300 + 60 * ((i * 0.37) % 1) - 60 * u + 620 * u * u)}) rotate(${f1(i * 60 + 400 * u)})`); }
    { const z = Math.max(0, 1 - Math.abs(t - c.fresh - 0.22) / 0.2), p = headPt(0, DY, 1, f, 48, 40); setA("star", "opacity", z > 0.02 ? 1 : 0); setA("star", "transform", `translate(${f1(p[0])} ${f1(p[1])}) scale(${f1(12 * z) / 10}) rotate(${f1(30 * z)})`); }
    drawArm("kL", SL, [CL[0], CL[1] + 6], 0, { need: 250, sleeve: -0.62 }); drawArm("kR", SR, CB, 1, { need: 240, sleeve: -0.62 });
  }

  /* ================= THE PHOTO: do not move ================= */
  function poseBooth(t) {
    flashAt(t); const w = (x) => Math.sin(t * x), q = E(c.hair, c.nose, t, (x) => x), tick = t >= c.nose, snap = t >= LS("h6") + 0.06, pre = E(LS("h6") - 0.22, LS("h6"), t);
    let a = { s: BS, mood: "smile", look: 0, lookY: 0, head: 0, bob: 0, blink: inW(t, c.photo + 0.5, c.photo + 0.58) ? 1 : 0 };
    if (q > 0 && !tick) Object.assign(a, { mood: "innocent", lookY: lerp(-7, 2, q), look: 4 * Math.sin((t - c.hair) * 7), blink: 0 });
    if (tick) Object.assign(a, { mood: "innocent", cross: 5, lookY: 4, head: -7 * pre, headY: -7 * pre, wide: 1.1, headX: 1.6 * w(70), blink: pre > 0.6 ? 1 : 0 });
    if (snap) a = Object.assign({ s: BS }, SNEEZE);
    P2.pose(byId("alB"), a);
    const n = headPt(0, BY, BS, a, 80, 114), h = tick ? [n[0], n[1] - 4] : [n[0] + 70 * Math.sin((t - c.hair) * 7) * (1 - q), lerp(-470, n[1] - 4, q)];
    setA("oneH", "opacity", t >= c.hair && !snap ? 1 : 0); setA("oneH", "transform", `translate(${f1(h[0])} ${f1(h[1])}) rotate(${f1(tick ? 6 * w(26) : 50 * Math.sin((t - c.hair) * 7) * (1 - q))})`);
    const m = headPt(0, BY, BS, a, 80, 146); setA("sn1", "opacity", snap ? 1 : 0); setA("sn1", "transform", `translate(${f1(m[0])} ${f1(m[1])}) scale(${BS})`);
    setA("vf", "transform", `scale(${f1(100 * (1 + 0.04 * Math.max(0, w(8)) * (snap ? 0 : 1))) / 100})`);
  }

  /* ================= THE COUNTER ================= */
  function poseOffice(t) {
    flashAt(t); const w = (x) => Math.sin(t * x), said = t >= LS("k2") - 0.05;
    poseClock("oc", 452, -324, 968); P2.pose(byId("mp3"), SNEEZE);
    const g0 = { s: TT.s, noL: 1, noR: 1, mood: "innocent", look: said ? 5 : 6, lookY: 0, faceX: 4, head: said ? 2 * w(4) : 4, bob: 1.1 * w(1.7), blink: blink(t, 0.5) };
    if (t >= wT("k2", "za") - 0.05) Object.assign(g0, { mood: "smirk", head: -3 });
    P2.pose(byId("teta"), g0);
    const a = { s: AO.s, noL: 1, noR: 1, mood: said ? "innocent" : "fearD", look: -6, lookY: 1, faceX: -5, head: said ? 0 : -4 + 2 * w(6), bob: 1.2 * w(2), blink: 0 };
    if (t >= wT("k2", "deset") + 0.1) Object.assign(a, { mood: "dead", look: 0, faceX: 0, head: 0, lookY: 0, headY: 4 * E(LE("k2") - 0.1, LE("k2") + 0.2, t) });
    P2.pose(byId("alO"), a);
    const A = shoulder(AO.x, AO.y, AO.s, a, 0), B = shoulder(AO.x, AO.y, AO.s, a, 1), P = [AO.x - 2, AO.y - 236 + 2 * w(2)];
    setA("mcO", "transform", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(-3 + 2 * w(1.7))})`); setA("moH", "transform", `translate(${f1(P[0] + 84)} ${f1(P[1] + 22)})`);
    drawArm("aoL", A, [AO.x - 90, AO.y - 184], 0, { need: 170 }); drawArm("aoR", B, [P[0] + 88, P[1] + 22], 1, { need: 150 });
    const u = t < c.stamp ? E(c.stamp - 0.3, c.stamp - 0.08, t) * (1 - E(c.stamp - 0.08, c.stamp, t, ei)) : 0.28 * E(c.stamp + 0.16, c.stamp + 0.4, t), S0 = [22, 370 - 120 * u];
    const C = shoulder(TT.x, TT.y, TT.s, g0, 0), D = shoulder(TT.x, TT.y, TT.s, g0, 1);
    setA("stamp", "transform", `translate(${f1(S0[0])} ${f1(S0[1])})`); setA("stH", "transform", `translate(${f1(S0[0] - 4)} ${f1(S0[1] - 46)})`);
    drawArm("teR", D, [S0[0] - 6, S0[1] - 44], 1, { need: 190 }); drawArm("teL", C, [TT.x - 70, 396], 0, { need: 190 });
  }
