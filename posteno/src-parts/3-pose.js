  /* seated people: the standing legs + their shadow of the P2 figure stay hidden (the lap is drawn separately) */
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  /* ================= SHOP: one frame ================= */
  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  function poseShop(t) {
    const w = (x) => Math.sin(t * x), shelf = SHELF(t), hook = t < c.two, ring = inW(t, c.ring, c.bus), truth = t >= c.ask;
    poseSnow("sw", t); poseClock("sc", CLK.x, CLK.y, shelf ? 931 : 951 + t / 20);

    /* ---- Dado in the chair ---- */
    const d = { sit: SIT, noL: 1, noR: 1, ear: inW(t, c.call + 0.1, c.bus) ? 1 : 0, mood: "smile", bob: 1.3 * w(2.1), head: 2 * w(1.6), look: 0, lookY: 0, blink: blink(t, 0.7) };
    if (hook) { const k = E(c.shades, c.shades + 0.16, t); Object.assign(d, { mood: "smirk", head: 0, bob: 0, wide: 1 + 0.1 * k, look: 0, blink: inW(t, c.shades + 0.3, c.shades + 0.38) ? 1 : 0 }); }
    else if (t < c.car) Object.assign(d, { mood: "innocent", look: -5, lookY: -4, head: 3, blink: 0 });
    else if (t < c.pan) Object.assign(d, { mood: "smirk", look: t < LE("b2") ? -5 : 2, lookY: t < LE("b2") ? -4 : 0, head: 4 * w(5), bob: 3 * Math.abs(w(7)) });
    else if (t < c.call) Object.assign(d, { mood: "cheer", head: 5 * w(5.4) });
    else if (t < c.ring) Object.assign(d, { mood: "smirk", head: -5 + 2 * w(6), look: 0 });
    else if (t < c.pick) Object.assign(d, { mood: "smile", head: -6, look: 3 * w(3), lookY: -3 });
    else if (t < c.turn) Object.assign(d, { mood: t < LS("d5") ? "innocent" : "smile", head: -5 + 3 * E(LS("d5"), LS("d5") + 0.3, t), look: 2 * w(4) });
    else if (t < c.bus) { const q = E(c.turn + 0.3, c.stare + 0.3, t); Object.assign(d, { mood: "fear", wide: 1.1 + 0.16 * q, pupS: 1 - 0.4 * q, look: 7 * q, turn: 0.5 * q, head: 4 * q + 0.5 * w(24), bob: 0, blink: 0, sweat: clamp((t - c.stare) / 0.8) }); }
    else if (truth) {
      const bz = t >= c.buzz, tr = t >= c.truth;
      Object.assign(d, { mood: tr ? "dead" : "fear", wide: tr ? 1 : 1.2, look: tr ? 0 : bz ? -6 : 7, lookY: bz && !tr ? -1 : 0, turn: 0, head: (bz ? 5 : 2) + 0.7 * w(40), headY: tr ? 5 * E(c.truth, c.truth + 0.2, t) : 0, bob: 0, blink: inW(t, c.truth + 0.02, c.truth + 0.5) ? 1 : 0, sweat: tr ? 0.6 : clamp((t - c.ask) / 0.9) });
    }
    P2.pose(byId("dado"), d);
    setA("cape", "transform", `translate(0 ${f1(0.8 * w(2))})`);

    /* ---- Senad on the waiting chair: first only the phone, then the eyes ---- */
    const onEar = inW(t, c.pick, c.bus), up = t >= c.lookUp && t < c.call + 0.3, sees = t >= c.ring2;
    const s = { flip: 1, sit: SIT, noL: 1, noR: 1, ear: onEar ? 1 : 0, mood: "smile", bob: 1.2 * w(1.9), head: 1.4 * w(1.3), look: 1, lookY: 6, faceY: 4, blink: blink(t, 1.5) };
    if (up) { const q = E(c.lookUp, c.lookUp + 0.16, t); Object.assign(s, { mood: t > c.lookUp + 0.3 ? "dead" : "innocent", look: 7 * E(c.lookUp + 0.16, c.lookUp + 0.3, t), lookY: lerp(6, 0, q), faceY: lerp(4, -2, q), wide: 1 + 0.12 * q, head: 3 * q, blink: 0 }); }
    else if (t >= c.call + 0.3 && t < c.ring) Object.assign(s, { mood: "dead", look: 7, lookY: 0, faceY: 0, blink: 0 });
    else if (ring && !onEar) Object.assign(s, { mood: "dead", look: sees && t > c.ring2 + 0.15 ? 7 : 0, lookY: sees && t > c.ring2 + 0.15 ? 0 : 6, faceY: 2, blink: 0, head: 0.8 * w(60) });
    else if (onEar) { const q = E(c.turn - 0.2, c.turn + 0.1, t); Object.assign(s, { mood: t < c.turn ? "smile" : "smirk", look: 5 + 2 * q, lookY: 0, faceY: 0, turn: 0.5 * q, head: 3 * q, blink: inW(t, c.stare + 0.3, c.stare + 0.38) ? 1 : 0 }); }
    else if (truth) Object.assign(s, { mood: t < LS("d6") ? "smile" : "smirk", look: 7, lookY: 0, faceY: 0, turn: 0.4, head: 3 + 2 * w(2.4), blink: inW(t, LE("s4") + 0.1, LE("s4") + 0.2) ? 1 : 0 });
    P2.pose(byId("senW"), s);
    { const A = shoulder(HX, DY, 1, s, 0), B = shoulder(HX, DY, 1, s, 1), hold = !onEar && !truth, jit = ring && !onEar ? 2.4 * Math.sin(t * 160) : 0, P = [HX + jit, 560 + 2 * w(2.2)], lapL = [HX - 34, 566], lapR = [HX + 34, 566];
      ["sPh", "sF"].forEach((q) => setA(q, "opacity", hold ? 1 : 0)); setA("sPh", "transform", `translate(${f1(P[0])} ${f1(P[1])})`); setA("sF", "transform", `translate(${f1(P[0])} ${f1(P[1] + 18)})`);
      drawArm("sL", A, hold ? [P[0] - 40, P[1] + 22] : lapL, 0, { need: 136 });
      drawArm("sR", B, hold ? [P[0] + 40, P[1] + 22] : lapR, 1, { need: 136, off: onEar }); }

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
    if (truth) { const q = E(c.buzz - 0.22, c.buzz, t); work = 0; clip = 1; CL = L2([-176, 250 + 5 * w(2.6)], [-104, 366], q); CB = [114, 420]; nR = 250; }
    const gl = SG ? 1 : 0, combOn = work && t >= c.two + 0.2 ? 1 : 0, j = clip ? 1.4 * Math.sin(t * 190) * (inW(t, c.buzz, c.truth) ? 1 : 0.2) : 0;
    setA("shd", "opacity", gl && t < c.two + 0.1 ? 1 : 0); if (SG) setA("shd", "transform", `translate(${f1(SG[0])} ${f1(SG[1])}) rotate(${f1(SG[2])}) scale(1.06)`);
    setA("comb", "opacity", combOn); setA("combH", "opacity", shelf || (truth) ? 0 : 1); setA("sciss", "opacity", work ? 1 : 0); setA("clip", "opacity", clip); setA("clipH", "opacity", shelf ? 0 : 1);
    setA("comb", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(-24 + 4 * w(3))}) translate(0 -34)`); setA("combH", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(-24)`);
    setA("sciss", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(38) translate(0 -20)`);
    { const e = byId("sciss"), a = ring ? 12 : 9 + 9 * sn; e.querySelector(".b1").setAttribute("transform", `rotate(${f1(-a)})`); e.querySelector(".b2").setAttribute("transform", `rotate(${f1(a)})`); }
    setA("clip", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(40) scale(1.02) translate(0 -26)`); setA("clipH", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(${clip ? 40 : 38})`);
    setA("buzL", "opacity", inW(t, c.buzz, c.truth) && Math.floor(t / 0.06) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(40) translate(0 -16) scale(.9)`);
    setA("towel", "opacity", shelf ? 1 : 0); setA("towel", "transform", `translate(${f1(CB[0])} ${f1(CB[1] + 4)}) rotate(${f1(8 * w(9))})`);
    drawArm("kL", SL, [CL[0], CL[1] + 6], 0, { need: nL, sleeve: -0.62 });
    drawArm("kR", SR, CB, 1, { need: nR, sleeve: -0.62 });
  }

  /* ================= STREET: the Golf alone (the pitch), later the two of them and the new price ================= */
  function poseStreet(t) {
    poseSnow("ss", t); const w = (x) => Math.sin(t * x), two = t >= c.street;
    setA("sgSX", "stroke-dashoffset", f1(210 * (1 - E(c.cross, c.cross + 0.22, t, lin)))); const h = t >= c.half; setA("sgSN", "opacity", h ? 1 : 0);
    if (!two) return;
    const q = t - c.home, tk = E(c.ticket, c.ticket + 0.34, t), tk2 = E(c.ticket + 0.34, c.ticket + 0.8, t), late = t >= c.late;
    const d = { s: DS.s, noL: 1, noR: 1, mood: t < c.cross ? "innocent" : t < c.home ? "fear" : t < c.ticket ? "sad" : "innocent", look: t < c.cross ? 6 : t < c.home ? 6 : 7, lookY: t > c.cross && t < c.home ? 1 : 0, wide: t > c.cross && t < c.home ? 1.2 : 1, faceX: 6, head: t < c.home ? 2 : 5 * E(c.home, c.home + 0.2, t), bob: 1.2 * w(2.2) + (inW(t, c.half, c.half + 0.3) ? -6 * Math.sin(Math.PI * (t - c.half) / 0.3) : 0), blink: blink(t, 0.4), sweat: t > c.half && t < c.home ? clamp((t - c.half) / 0.6) : 0 };
    if (late) Object.assign(d, { look: 5, lookY: 6, mood: "sad", head: 6 });
    P2.pose(byId("dadS"), d);
    const s = { s: SS.s, noL: 1, noR: 1, mood: t < c.half ? "smile" : t < c.home ? "cheer" : late ? "smirk" : "smile", look: -7, faceX: -6, head: -2 + 2 * w(1.8) - (late ? 3 : 0), bob: 1.2 * w(1.9) + (late ? 2 * Math.abs(w(8)) : 0), blink: blink(t, 1.1) };
    if (inW(t, c.cross - 0.2, c.half + 0.2)) Object.assign(s, { lookY: 2, head: -5 });
    { const go = E(c.street + 0.12, c.cross - 0.06, t) * (1 - E(c.home - 0.1, c.home + 0.3, t)); s.x = -56 * go; s.bob += 5 * Math.abs(Math.sin(go * Math.PI * 2)); }   // he steps up to the sign (a normal arm reaches it)
    P2.pose(byId("senS"), s);
    const A = shoulder(DS.x, DS.y, DS.s, d, 0), B = shoulder(DS.x, DS.y, DS.s, d, 1), C = shoulder(SS.x, SS.y, SS.s, s, 0), D = shoulder(SS.x, SS.y, SS.s, s, 1);
    const ask = E(c.home - 0.05, c.home + 0.18, t) * (1 - E(c.ticket - 0.1, c.ticket + 0.1, t));
    drawArm("dsL", A, L2([DS.x - 74, DS.y - 150], [DS.x - 128, DS.y - 262], ask), 0, { need: 150, palm: ask > 0.5 ? 1 : 0, rot: ask > 0.5 ? -30 : 0 });
    /* the marker crosses out 4.000, then the hand goes down; then the ticket goes over to Dado */
    const up = E(c.street + 0.15, c.cross - 0.06, t), dn = E(c.half + 0.1, c.half + 0.4, t), u = E(c.cross, c.cross + 0.22, t, lin), px = (x, y) => [GF.x + GF.s * x, GF.y + GF.s * y];
    const tip = L2(px(6, -206), px(-178, -192), 1 - u), restS = [SS.x + s.x - 70, SS.y - 150];
    let H = L2(L2(restS, [tip[0] + 18, tip[1] + 40], up), restS, dn);
    const mid = [12, SS.y - 236], give = [DS.x + 92, DS.y - 196 + 3 * w(2)];
    if (tk > 0) H = L2(restS, mid, tk); if (tk2 > 0) H = L2(mid, restS, E(c.ticket + 0.8, c.ticket + 1.1, t));
    const T = tk2 > 0 ? L2([mid[0] - 10, mid[1] - 52], [give[0] + 4, give[1] - 52], E(c.ticket + 0.62, c.ticket + 0.95, t)) : [H[0] - 10, H[1] - 52];
    setA("mark", "opacity", t < c.half + 0.36 ? 1 : 0); setA("mark", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(-24)`);
    setA("tk", "opacity", t >= c.ticket + 0.06 ? 1 : 0); setA("tk", "transform", `translate(${f1(T[0])} ${f1(T[1])}) rotate(${f1(-5 + 3 * w(2.6))}) scale(1.06)`);
    drawArm("ssL", C, H, 0, { need: 160, point: late && tk2 >= 1 ? 0 : 0 }); setA("tkH", "opacity", inW(t, c.ticket + 0.06, c.ticket + 0.8) ? 1 : 0); setA("tkH", "transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    { const on = t >= c.ticket + 0.62; setA("tkH2", "opacity", on ? 1 : 0); setA("tkH2", "transform", `translate(${f1(T[0] - 26)} ${f1(T[1] + 46)})`); }
    const fin = late ? E(c.late, c.late + 0.2, t) : 0; drawArm("ssR", D, L2([SS.x + s.x + 72, SS.y - 150], [SS.x + 96, SS.y - 330 + 6 * w(13)], fin), 1, { need: 160, point: fin > 0.5 ? 1 : 0 });
    const reach = E(c.ticket + 0.4, c.ticket + 0.66, t), gr = E(c.ticket + 0.66, c.ticket + 0.95, t), R0 = [DS.x + 74, DS.y - 150];
    drawArm("dsR", B, reach > 0 ? L2(L2(R0, [mid[0] - 54, mid[1] - 6], reach), [give[0] - 24, give[1] - 4], gr) : L2(R0, [DS.x + 136, DS.y - 266], ask), 1, { need: 150, palm: ask > 0.5 ? 1 : 0, rot: ask > 0.5 ? 30 : 0 });
  }

  /* ================= DASHBOARD: half a million rolls back ================= */
  function poseDash(t) {
    const u = E(c.back, c.backE, t, (x) => x * x * (3 - 2 * x)), v = t < c.back ? 512304 : Math.round(lerp(512304, 150000, u)), s = String(v).padStart(6, "0");
    for (let i = 0; i < 6; i++) { const e = byId(`od${i}`); if (e.textContent !== s[i]) e.textContent = s[i]; e.setAttribute("y", f1(120 + (u > 0 && u < 1 && i > 0 ? 9 * Math.sin(t * 70 + i * 2) : 0))); }
    setA("ndl", "transform", `translate(0 -20) rotate(${f1(-88 + 2 * Math.sin(t * 30))})`);
    const inn = E(c.back - 0.34, c.back - 0.04, t, eo), H = [lerp(420, 150, inn), lerp(560, 318, inn)], r = -24 + (u > 0 && u < 1 ? 26 * Math.sin(t * 22) : 0);
    setA("scr", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)})`); setA("daF", "transform", `translate(${f1(H[0])} ${f1(H[1] + 34)}) rotate(-18)`);
    drawArm("daR", [470, 1000], [H[0] + 14, H[1] + 46], 1, { need: 300 });
  }

  /* ================= SENAD'S PHONE ================= */
  function poseAd(t) {
    const call = t >= c.ring; setA("adA", "opacity", call ? 0 : 1); setA("adC", "opacity", call ? 1 : 0);
    const j = call ? 5 * Math.sin(t * 170) : 0; setA("adP", "transform", `translate(${f1(j + 3 * Math.sin(t * 1.7))} ${f1(4 * Math.sin(t * 2.1))}) rotate(${f1(1.4 * Math.sin(t * 1.3) + 0.1 * j)})`);
  }

  /* ================= THE BUS: 15:30, he came early ================= */
  function poseBus(t) {
    poseSnow("sb", t); poseClock("bk", SCK.x, SCK.y, 930);
    const q = E(c.bus, c.bus + 0.4, t, eo), a = { noL: 1, noR: 1, mood: "innocent", look: 0, lookY: 6 * E(c.bus + 0.3, c.bus + 0.5, t), faceY: 3, head: 2 * Math.sin(t * 2), bob: 5 * Math.abs(Math.sin(t * 8)) * (1 - q), y: -34 * (1 - q), blink: 0 };
    P2.pose(byId("senB"), a); const A = shoulder(BX, 690, 1, a, 0), B = shoulder(BX, 690, 1, a, 1), u = E(c.bus + 0.22, c.bus + 0.46, t), P = [BX, lerp(640, 566, u) + a.y];
    ["sbPh", "sbF"].forEach((k) => setA(k, "opacity", u > 0.3 ? 1 : 0)); setA("sbPh", "transform", `translate(${P[0]} ${f1(P[1])})`); setA("sbF", "transform", `translate(${P[0]} ${f1(P[1] + 18)})`);
    drawArm("sbL", A, L2([BX - 64, 560 + a.y], [P[0] - 40, P[1] + 22], u), 0, { need: 136 }); drawArm("sbR", B, L2([BX + 64, 560 + a.y], [P[0] + 40, P[1] + 22], u), 1, { need: 136 });
  }

  /* ================= THE BUS STOP, 17:50 ================= */
  function poseStop(t) {
    poseSnow("sp", t); const w = (x) => Math.sin(t * x), gt = t - c.pass, gx = gt < 0.4 ? lerp(-1150, -170, E(0, 0.4, gt, eo)) : gt < 1.7 ? lerp(-170, 70, (gt - 0.4) / 1.3) : lerp(70, 1500, E(1.7, 2.3, gt, ei));   // Senad slows down to look, then drives off
    setA("golfP", "transform", `translate(${f1(gx)} ${f1(604 + 2 * w(40))}) scale(.95)`);
    const us = t >= c.us, nod = inW(t, LS("n1"), LE("n1")), d = { s: DB.s, noL: 1, noR: 1, mood: us ? "dead" : "sad", bob: 1.2 * w(2), head: us ? -3 : 3, look: t < c.pass + 0.9 ? lerp(-6, 7, E(c.pass, c.pass + 0.9, t)) : us ? 0 : 7, lookY: t < c.baka ? -1 : us ? 0 : 2, faceX: us ? 0 : 5, blink: us && inW(t, c.us + 0.3, c.us + 0.42) ? 1 : 0 };
    P2.pose(byId("dadB"), d);
    const b = { s: BB.s, noL: 1, noR: 1, mood: t < c.baka ? "innocent" : "smile", look: t < c.baka ? 5 : -7, faceX: t < c.baka ? 2 : -7, head: t < c.baka ? 2 : -5 + (nod ? 3 * w(9) : 0), bob: 1.1 * w(1.7), blink: blink(t, 0.9) };
    if (us) Object.assign(b, { mood: "cheer" });
    P2.pose(byId("bakaF"), b);
    const A = shoulder(DB.x, DB.y, DB.s, d, 0), B = shoulder(DB.x, DB.y, DB.s, d, 1), P = [DB.x - 2, DB.y - 222 + 2 * w(2)];
    setA("tkB", "transform", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(-4 + 2 * w(1.6))})`); setA("tkBH", "transform", `translate(${f1(P[0] - 34)} ${f1(P[1] + 50)})`);
    drawArm("dbL", A, [P[0] - 40, P[1] + 52], 0, { need: 150 }); drawArm("dbR", B, [DB.x + 72, DB.y - 148], 1, { need: 150 });
    const C = shoulder(BB.x, BB.y, BB.s, b, 0), D = shoulder(BB.x, BB.y, BB.s, b, 1), bg = [BB.x, BB.y - 150];
    setA("bag", "transform", `translate(${bg[0]} ${bg[1]})`); drawArm("bkL", C, [bg[0] - 20, bg[1] - 4], 0, { need: 136 }); drawArm("bkR", D, [bg[0] + 20, bg[1] - 4], 1, { need: 136 });
  }
