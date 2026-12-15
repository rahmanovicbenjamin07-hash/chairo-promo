  /* seated people: the standing legs + their shadow of the P2 figure stay hidden (the lap is drawn separately) */
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  /* ================= SHOP: one frame ================= */
  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  function poseShop(t) {
    const w = (x) => Math.sin(t * x), shelf = SHELF(t), hook = t < c.two, ring = inW(t, c.ring, c.bus), truth = t >= c.ask;
    poseSnow("sw", t); poseClock("sc", CLK.x, CLK.y, shelf ? 931 : 951 + t / 20);

    /* ---- Dado in the chair ---- */
    const d = { sit: SIT, noL: 1, noR: 1, ear: inW(t, c.earD, c.bus) ? 1 : 0, mood: "smile", bob: 1.3 * w(2.1), head: 2 * w(1.6), look: 0, lookY: 0, blink: blink(t, 0.7) };
    if (hook) { const k = E(c.shades, c.shades + 0.16, t); Object.assign(d, { mood: "smirk", head: 0, bob: 0, wide: 1 + 0.1 * k, look: 0, blink: inW(t, c.shades + 0.3, c.shades + 0.38) ? 1 : 0 }); }
    else if (t < c.car) Object.assign(d, { mood: "smirk", look: -5, lookY: -4, head: 3, blink: 0 });
    else if (t < c.pan) Object.assign(d, { mood: "smirk", look: t < LE("b2") ? -5 : 2, lookY: t < LE("b2") ? -4 : 0, head: 4 * w(5), bob: 3 * Math.abs(w(7)) });
    else if (t < c.ring) Object.assign(d, { mood: "cheer", head: 5 * w(5.4) });
    else if (t < c.pick) { const q = E(c.ring + 0.06, c.ring + 0.2, t); Object.assign(d, { mood: t < c.pull + 0.3 ? "innocent" : "smirk", look: -7 * q, lookY: lerp(0, t < c.pull + 0.1 ? 6 : 3, q), head: -6 * q, wide: 1 + 0.12 * q, blink: 0 }); }
    else if (t < c.turn) Object.assign(d, { mood: t < wT("d4", "gdje") ? "cheer" : "smile", head: -5 + 3 * w(5.5), look: -4 + 2 * w(2.6), lookY: -3, bob: 2 * Math.abs(w(6)) });   // all charm, and he looks the wrong way
    else if (t < c.bus) { const q = E(c.turn + 0.3, c.stare + 0.3, t); Object.assign(d, { mood: "fear", wide: 1.1 + 0.16 * q, pupS: 1 - 0.4 * q, look: 7 * q, turn: 0.5 * q, head: 4 * q + 0.5 * w(24), bob: 0, blink: 0, sweat: clamp((t - c.stare) / 0.8) }); }
    else if (truth) {
      const bz = t >= c.buzz, tr = t >= c.truth;
      Object.assign(d, { mood: tr ? "dead" : "fear", wide: tr ? 1 : bz ? 1.34 : 1.2, look: tr ? 0 : bz ? -7 : 7, lookY: bz && !tr ? -1 : 0, turn: 0, head: (bz && !tr ? 9 : 2) + (bz && !tr ? 1.3 : 0.5) * w(bz ? 70 : 40), headY: tr ? 5 * E(c.truth, c.truth + 0.2, t) : 0, x: bz ? 7 * E(c.buzz - 0.05, c.buzz + 0.14, t) * (1 - E(c.truth, c.truth + 0.2, t)) : 0, bob: 0, blink: inW(t, c.truth + 0.02, c.truth + 0.5) ? 1 : 0, sweat: tr ? 0.6 : clamp((t - c.ask) / 0.9) });
    }
    P2.pose(byId("dado"), d);
    /* v4: it buzzes under the cape, he pulls it out, looks at it, up to the ear (from there the P2 figure holds it) */
    const rgOn = inW(t, c.ring, c.answer) && ((t - c.ring) % 0.46) < 0.34, cj = rgOn && t < c.pull + 0.12 ? 2.6 * Math.sin(t * 150) : 0;
    setA("cape", "transform", `translate(${f1(cj)} ${f1(0.8 * w(2))})`);
    { const on = inW(t, c.pull, c.earD), o = E(c.pull, c.pull + 0.26, t, backO), u = E(c.pick, c.earD, t), H = L2(L2([-104, 590], [-126, 436], o), [-77, 400], u), jp = rgOn ? 2.4 * Math.sin(t * 170) : 0, k = lerp(0.86, 0.56, u);
      ["dPh", "dPf"].forEach((id) => setA(id, "opacity", on ? 1 : 0)); drawArm("dP", [-53, 486], [H[0], H[1] + 16 * (1 - u)], 0, { need: 130, off: !on });
      setA("dPh", "transform", `translate(${f1(H[0] + jp + 6 * u)} ${f1(H[1] - 22 * (1 - u) - 9 * u)}) rotate(${f1(lerp(-12, 8, u))}) scale(${f1(100 * k * lerp(1, 0.52, u)) / 100} ${f1(100 * k) / 100})`); setA("dPf", "transform", `translate(${f1(H[0] + jp - 4)} ${f1(H[1] + 10 * (1 - u))}) scale(${f1(10 * lerp(1.15, 0.8, u)) / 10})`);
      setA("rgL", "opacity", rgOn && o > 0.8 && u < 0.3 ? 1 : 0); setA("rgL", "transform", `translate(${f1(H[0])} ${f1(H[1] - 18)})`); }

    /* ---- Senad on the waiting chair: first only the phone, then the eyes ---- */
    const onEar = inW(t, c.earS, c.bus), up = t >= c.lookUp && t < c.earS, dn = E(c.tapCall - 0.2, c.tapCall - 0.08, t) * (1 - E(c.lift, c.lift + 0.14, t));
    const s = { flip: 1, sit: SIT, noL: 1, noR: 1, ear: onEar ? 1 : 0, mood: "smile", bob: 1.2 * w(1.9), head: 1.4 * w(1.3), look: 1, lookY: 6, faceY: 4, blink: blink(t, 1.5) };
    if (up) { const q = E(c.lookUp, c.lookUp + 0.16, t); Object.assign(s, { mood: t > c.lookUp + 0.3 ? "dead" : "innocent", look: 7 * E(c.lookUp + 0.16, c.lookUp + 0.3, t), lookY: lerp(6, 0, q), faceY: lerp(4, -2, q), wide: 1 + 0.12 * q, head: 3 * q, blink: 0 }); if (dn > 0) Object.assign(s, { look: lerp(7, 0, dn), lookY: lerp(s.lookY, 7, dn), faceY: lerp(s.faceY, 4, dn) }); }
    else if (onEar) { const q = E(c.turn - 0.2, c.turn + 0.1, t); Object.assign(s, { mood: t < c.pick ? "dead" : "smirk", look: 7, lookY: 0, faceY: 0, turn: 0.5 * q, head: 3 * q, blink: inW(t, c.stare + 0.3, c.stare + 0.38) ? 1 : 0 }); }
    else if (truth) Object.assign(s, { mood: t < LS("d6") ? "smile" : "smirk", look: 7, lookY: 0, faceY: 0, turn: 0.4, head: 3 + 2 * w(2.4), blink: inW(t, LE("s4") + 0.1, LE("s4") + 0.2) ? 1 : 0 });
    P2.pose(byId("senW"), s);
    { const A = shoulder(HX, DY, 1, s, 0), B = shoulder(HX, DY, 1, s, 1), hold = t < c.lift, lft = inW(t, c.lift, c.earS), u = E(c.lift, c.earS, t), tp = inW(t, c.tapCall - 0.05, c.tapCall + 0.07) ? 1 : 0, lapL = [HX - 34, 566], lapR = [HX + 34, 566];
      const P0 = [HX, 560 + 2 * w(2.2) + 3 * tp], P = lft ? [lerp(HX, HX + 71, u) + 34 * Math.sin(Math.PI * u), lerp(P0[1], 391, u)] : P0;
      setA("sPh", "opacity", hold || lft ? 1 : 0); setA("sF", "opacity", hold ? 1 : 0);
      setA("sPh", "transform", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(lft ? -8 * u : 0)}) scale(${f1(100 * lerp(1, 0.3, lft ? u : 0)) / 100} ${f1(100 * lerp(1, 0.56, lft ? u : 0)) / 100})`); setA("sF", "transform", `translate(${f1(P[0])} ${f1(P[1] + 18 - 9 * tp)})`);
      drawArm("sL", A, hold ? [P[0] - 40, P[1] + 22] : lft ? L2([HX - 40, 582], lapL, u) : lapL, 0, { need: 136 });
      drawArm("sR", B, hold ? [P[0] + 40, P[1] + 22 - 9 * tp] : lft ? [P[0] + lerp(30, 6, u), P[1] + lerp(22, 9, u)] : lapR, 1, { need: 136, off: onEar }); }

    /* ---- Braco ---- */
    const st = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 2, lookY: 5, faceY: 4, bob: 1.6 * w(1.9), head: 1.2 * w(1.2), blink: blink(t, 2.1) };
    if (shelf) { const k = E(c.push + 0.06, c.push + 0.24, t); Object.assign(st, { x: -ZX, y: 60, look: 0, lookY: lerp(-2, 6, k), faceY: lerp(0, 9, k), mood: k > 0.5 ? "cheer" : "smile", head: lerp(4 * w(5), 0, k), blink: 0 }); }
    else if (t < c.car) Object.assign(st, { mood: "smile", head: t >= c.two ? 4 : 0 });
    else if (t < c.pan) Object.assign(st, { mood: "innocent", head: -4, look: 3 });
    else if (t < c.ring) Object.assign(st, { mood: "smile" });
    else if (ring) { const q = E(c.ring2, c.ring2 + 0.2, t); Object.assign(st, { mood: t < c.turn ? "innocent" : "fear", wide: 1 + 0.18 * q, look: t < c.turn ? 7 : 6 * Math.sign(Math.sin((t - c.turn) * 5)), lookY: 2, faceX: 5, head: 4 * q, blink: 0 }); }
    else if (truth) Object.assign(st, { mood: t < c.buzz ? "stern" : "smirk", look: 2, lookY: 6, head: -4 });
    P2.pose(byId("braco"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1);

    /* ---- his hands: comb + scissors; the sunglasses come off; the clipper for the truth ---- */
    const sn = Math.sin(t * 16), F0 = [0, DY + SIT - 432 + 106];
    let CL = [-118 + 5 * w(2.2), 318 + 8 * w(2.9)], CB = [112, 300 + 8 * w(2.6)], work = 1, clip = 0, nL = 240, nR = 240, SG = null;
    if (t < c.two + 0.3) {                                       // his right hand takes the sunglasses off
      const q = E(c.shades, c.shades + 0.34, t, eo), g = E(0.15, c.shades - 0.1, t), back = E(c.two - 0.05, c.two + 0.28, t);
      const at = L2(L2([130, 250], [76, F0[1] - 8], g), [172, 196], q); CB = L2(at, [112, 300], back);
      SG = q <= 0 ? [F0[0], F0[1], 0] : [at[0] - 58 * (1 - 0.55 * q), at[1] + 8 + 36 * q, 52 * q];
      nR = 230;
    }
    if (shelf) { const q = t < c.push + 0.08 ? t : c.push + 0.08; work = 0; CL = [-96, 300]; CB = [30 + 34 * Math.sin(q * 9), ZY + 60 - 388 * ZS + 24 + 8 * Math.cos(q * 9)]; nR = 330; }
    if (ring) { const q = E(c.ring2, c.ring2 + 0.2, t); CL = L2(CL, [-150, 250], q); CB = L2(CB, [128, 236], q); }
    if (truth) { const q = E(c.buzz - 0.22, c.buzz, t); work = 0; clip = 1; CL = L2(L2([-176, 250 + 5 * w(2.6)], [-90, 386], q), [-74, 338], E(c.buzz + 0.08, c.buzzE, t)); CB = [114, 420]; nR = 250; }
    const gl = SG ? 1 : 0, combOn = work && t >= c.two + 0.2 ? 1 : 0, j = clip ? 1.4 * Math.sin(t * 190) * (inW(t, c.buzz, c.buzzE) ? 1 : 0.2) : 0;
    setA("shd", "opacity", gl && t < c.two + 0.1 ? 1 : 0); if (SG) setA("shd", "transform", `translate(${f1(SG[0])} ${f1(SG[1])}) rotate(${f1(SG[2])}) scale(1.06)`);
    setA("comb", "opacity", combOn); setA("combH", "opacity", shelf || (truth) ? 0 : 1); setA("sciss", "opacity", work ? 1 : 0); setA("clip", "opacity", clip); setA("clipH", "opacity", shelf ? 0 : 1);
    setA("comb", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(-24 + 4 * w(3))}) translate(0 -34)`); setA("combH", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(-24)`);
    setA("sciss", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(38) translate(0 -20)`);
    { const e = byId("sciss"), a = ring ? 12 : 9 + 9 * sn; e.querySelector(".b1").setAttribute("transform", `rotate(${f1(-a)})`); e.querySelector(".b2").setAttribute("transform", `rotate(${f1(a)})`); }
    setA("clip", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(40) scale(1.02) translate(0 -26)`); setA("clipH", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(${clip ? 40 : 38})`);
    setA("buzL", "opacity", inW(t, c.buzz, c.buzzE) && Math.floor(t / 0.06) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(40) translate(0 -16) scale(.9)`);
    [0, 1, 2, 3].forEach((i) => { const t0 = c.buzz + 0.14 + i * 0.15, u = t - t0, on = u > 0 && u < 0.75, x = -84 - 10 * i - 46 * u * (i % 2 ? 1 : 0.5), y = 356 - i * 9 - 60 * u + 620 * u * u; setA(`tuft${i}`, "opacity", on && y < 620 ? 1 : 0); if (on) setA(`tuft${i}`, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1((i % 2 ? 1 : -1) * 300 * u)}) scale(${(0.95 + 0.12 * i).toFixed(2)})`); });   // v3: curls fly off
    setA("towel", "opacity", shelf ? 1 : 0); setA("towel", "transform", `translate(${f1(CB[0])} ${f1(CB[1] + 4)}) rotate(${f1(8 * w(9))})`);
    drawArm("kL", SL, [CL[0], CL[1] + 6], 0, { need: nL, sleeve: -0.62 });
    drawArm("kR", SR, CB, 1, { need: nR, sleeve: -0.62 });
  }

  /* ================= STREET: the Golf alone (the pitch), later the two of them and the new price ================= */
  function poseStreet(t) {
    poseSnow("ss", t); const w = (x) => Math.sin(t * x), two = t >= c.street;
    setA("sgSX", "stroke-dashoffset", f1(210 * (1 - E(c.cross, c.cross + 0.22, t, lin)))); const h = t >= c.half; setA("sgSN", "opacity", h ? 1 : 0);
    if (!two) return;
    const q = t - c.home, tk = E(c.keys, c.keys + 0.26, t, backO), late = t >= c.late;
    const d = { s: DS.s, noL: 1, noR: 1, mood: t < c.cross ? "innocent" : t < c.home ? "fear" : t < c.late ? "sad" : "dead", look: t < c.cross ? 6 : t < c.home ? 6 : 7, lookY: t > c.cross && t < c.home ? 1 : 0, wide: t > c.cross && t < c.home ? 1.2 : 1, faceX: 6, head: t < c.home ? 2 : 5 * E(c.home, c.home + 0.2, t), bob: 1.2 * w(2.2) + (inW(t, c.half, c.half + 0.3) ? -6 * Math.sin(Math.PI * (t - c.half) / 0.3) : 0), blink: blink(t, 0.4), sweat: t > c.half && t < c.home ? clamp((t - c.half) / 0.6) : 0 };
    if (late) Object.assign(d, { look: 7 * (1 - E(c.late + 0.3, c.late + 0.42, t)), lookY: 0, faceX: 6 * (1 - E(c.late + 0.3, c.late + 0.42, t)), head: 3, blink: inW(t, c.late + 0.5, c.late + 0.6) ? 1 : 0 });   // "levate": he looks at us
    P2.pose(byId("dadS"), d);
    const s = { s: SS.s, noL: 1, noR: 1, mood: t < c.half ? "smile" : t < c.home ? "cheer" : late ? "smirk" : "smile", look: -7, faceX: -6, head: -2 + 2 * w(1.8) - (late ? 3 : 0), bob: 1.2 * w(1.9) + (late ? 2 * Math.abs(w(8)) : 0), blink: blink(t, 1.1) };
    if (inW(t, c.cross - 0.2, c.half + 0.2)) Object.assign(s, { lookY: 2, head: -5 });
    { const go = E(c.street + 0.12, c.cross - 0.06, t) * (1 - E(c.home - 0.1, c.home + 0.3, t)); s.x = -56 * go; s.bob += 5 * Math.abs(Math.sin(go * Math.PI * 2)); }   // he steps up to the sign (a normal arm reaches it)
    P2.pose(byId("senS"), s);
    const A = shoulder(DS.x, DS.y, DS.s, d, 0), B = shoulder(DS.x, DS.y, DS.s, d, 1), C = shoulder(SS.x, SS.y, SS.s, s, 0), D = shoulder(SS.x, SS.y, SS.s, s, 1);
    const ask = E(c.home - 0.05, c.home + 0.18, t) * (1 - E(c.late + 0.1, c.late + 0.34, t));
    drawArm("dsL", A, L2([DS.x - 74, DS.y - 150], [DS.x - 128, DS.y - 262], ask), 0, { need: 150, palm: ask > 0.5 ? 1 : 0, rot: ask > 0.5 ? -30 : 0 });
    /* the marker crosses out 4.000, then the hand goes down; then up it comes again with the car keys */
    const up = E(c.street + 0.15, c.cross - 0.06, t), dn = E(c.half + 0.1, c.half + 0.4, t), u = E(c.cross, c.cross + 0.22, t, lin), px = (x, y) => [GF.x + GF.s * x, GF.y + GF.s * y];
    const tip = L2(px(6, -206), px(-178, -192), 1 - u), restS = [SS.x + s.x - 70, SS.y - 150];
    let H = L2(L2(restS, [tip[0] + 18, tip[1] + 40], up), restS, dn);
    if (tk > 0) H = L2(restS, [SS.x - 92, SS.y - 246 + 3 * w(3)], tk);
    setA("mark", "opacity", t < c.half + 0.36 ? 1 : 0); setA("mark", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(-24)`);
    { const on = t >= c.keys + 0.04 ? 1 : 0; setA("key", "opacity", on); setA("keyH", "opacity", on); setA("key", "transform", `translate(${f1(H[0] - 6)} ${f1(H[1] + 8)}) rotate(${f1(16 * Math.sin((t - c.keys) * 13) * Math.exp(-(t - c.keys) * 1.1) + 4 * w(5))}) scale(.92)`); setA("keyH", "transform", `translate(${f1(H[0])} ${f1(H[1])})`); }
    drawArm("ssL", C, H, 0, { need: 160 });
    drawArm("ssR", D, [SS.x + s.x + 72, SS.y - 150], 1, { need: 160 });
    drawArm("dsR", B, L2([DS.x + 74, DS.y - 150], [DS.x + 136, DS.y - 266], ask), 1, { need: 150, palm: ask > 0.5 ? 1 : 0, rot: ask > 0.5 ? 30 : 0 });
  }

  /* ================= DASHBOARD: half a million rolls back ================= */
  function poseDash(t) {
    const u = E(c.back, c.backE, t, (x) => x * x * (3 - 2 * x)), v = t < c.back ? 512304 : Math.round(lerp(512304, 150000, u)), s = String(v).padStart(6, "0");
    for (let i = 0; i < 6; i++) { const e = byId(`od${i}`); if (e.textContent !== s[i]) e.textContent = s[i]; e.setAttribute("y", f1(120 + (u > 0 && u < 1 && i > 0 ? 9 * Math.sin(t * 70 + i * 2) : 0))); }
    setA("ndl", "transform", `translate(0 -20) rotate(-90)`);
    const inn = E(c.back - 0.34, c.back - 0.04, t, eo), H = [lerp(420, 150, inn), lerp(560, 266, inn)], r = -24 + (u > 0 && u < 1 ? 26 * Math.sin(t * 22) : 0);
    setA("scr", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)})`); setA("daF", "transform", `translate(${f1(H[0])} ${f1(H[1] + 34)}) rotate(-18)`);
    drawArm("daR", [470, 1000], [H[0] + 14, H[1] + 46], 1, { need: 300 });
  }

  /* ================= SENAD'S PHONE ================= */
  function poseAd(t) {
    setA("adP", "transform", `translate(${f1(3 * Math.sin(t * 1.7))} ${f1(4 * Math.sin(t * 2.1))}) rotate(${f1(1.4 * Math.sin(t * 1.3))})`);
  }

  /* ================= THE BUS: 15:30, he came early ================= */
  function poseBus(t) {
    poseSnow("sb", t); poseClock("bk", SCK.x, SCK.y, 930);
    const q = E(c.bus, c.bus + 0.4, t, eo), a = { noL: 1, noR: 1, mood: "innocent", look: 0, lookY: 6 * E(c.bus + 0.3, c.bus + 0.5, t), faceY: 3, head: 2 * Math.sin(t * 2), bob: 5 * Math.abs(Math.sin(t * 8)) * (1 - q), y: -34 * (1 - q), blink: 0 };
    P2.pose(byId("senB"), a); const A = shoulder(BX, 690, 1, a, 0), B = shoulder(BX, 690, 1, a, 1), u = E(c.bus + 0.22, c.bus + 0.46, t), P = [BX, lerp(640, 566, u) + a.y];
    ["sbPh", "sbF"].forEach((k) => setA(k, "opacity", u > 0.3 ? 1 : 0)); setA("sbPh", "transform", `translate(${P[0]} ${f1(P[1])})`); setA("sbF", "transform", `translate(${P[0]} ${f1(P[1] + 18)})`);
    drawArm("sbL", A, L2([BX - 64, 560 + a.y], [P[0] - 40, P[1] + 22], u), 0, { need: 136 }); drawArm("sbR", B, L2([BX + 64, 560 + a.y], [P[0] + 40, P[1] + 22], u), 1, { need: 136 });
  }

