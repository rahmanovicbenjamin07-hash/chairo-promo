  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  const put = (id, x, y, r = 0, s = 1) => setA(id, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`);
  const vis = (id, v) => setA(id, "opacity", v ? 1 : 0);
  const text = (id, v) => { const e = byId(id); if (e.textContent !== v) e.textContent = v; };
  /* the car swings round: 0 → 1 */
  const SW = (t) => { for (const t0 of [c.turn, c.turn2]) if (t >= t0 && t < t0 + 0.9) return (t - t0) / 0.9; return -1; };
  const meter = (t) => (BACK(t) ? 48.2 + 0.1 * Math.floor((t - c.home) / 0.7) : 3.2 + 0.1 * Math.floor(t / 1.6)).toFixed(2).replace(".", ",");

  /* ================= the mirror: the driver's eyes, then the mirror turns to Haris ================= */
  function poseMir(t) {
    const w = (x) => Math.sin(t * x), u = clamp((t - c.grab - 0.16) / 0.26), sx = Math.max(0.04, Math.abs(Math.cos(Math.PI * u))), B = u > 0.5;
    poseRoad("rm", t, 1.1, -1, 0); text("mtr2", meter(t));
    vis("mirA", !B); vis("mirB", B); setA("mirR", "transform", `rotate(${f1(3 * w(7) * (1 - u) + (B ? -3 * spring(t, c.grab + 0.42, 22, 7) : 0))}) scale(${sx.toFixed(3)} 1)`);
    P2.pose(byId("takM"), { mood: "stern", look: 0, blink: 0 });
    const h = { mood: "innocent", look: 0, lookY: 0, blink: 0, head: 0 }, q = t - c.grab;
    if (q > 0.75) Object.assign(h, { look: -5, lookY: -7, head: -6 }); if (q > 1.15) Object.assign(h, { look: 6, lookY: -7, head: 7 }); if (q > 1.55) Object.assign(h, { mood: "fearD", look: 0, lookY: 0, head: 0, wide: 1.15 });
    P2.pose(byId("harM"), h);
    const X = MR.x - (MR.w / 2 + 2) * sx; drawArm("tmA", [-420, 760], [X - 6, MR.y + 70], 0, { need: 300, sleeve: 0.84 }); put("tmF", X + 2, MR.y + 64, 0, 1.5);
  }

  /* ================= the taxi ================= */
  function poseTaxi(t) {
    const w = (x) => Math.sin(t * x), q = SW(t), on = q >= 0, e = on ? E(0, 1, q) : 0, s1 = on ? Math.sin(Math.PI * q) : 0, bob = 1.2 * w(9) + 0.8 * w(13.7);
    poseRoad("rt", t, 1.1, 1, on ? (e < 0.5 ? -7000 * e : 7000 * (1 - e)) : 0); text("mtr", meter(t));
    const lean = 9 * s1;
    setA("whl", "transform", `rotate(${f1(3 * w(1.7) + 200 * s1)} ${TX} 470)`);
    /* the driver */
    const d = { s: TS, noL: 1, noR: 1, mood: "smile", look: 0, lookY: 0, bob, lean, head: 1.4 * w(1.1), blink: blink(t, 1.2) };
    if (inW(t, c.look, c.six + 0.2)) Object.assign(d, { mood: "innocent", look: -3, lookY: -7, head: -5, blink: 0 });
    if (inW(t, LE("t2") - 0.1, c.seen)) Object.assign(d, { mood: "innocent", look: -5, lookY: -5, head: -4 });
    if (inW(t, c.seen, c.time)) Object.assign(d, { mood: "dead", look: 0, lookY: 0, head: 2, blink: 0 });
    if (inW(t, c.time, c.turn)) Object.assign(d, { mood: "innocent", look: -5, lookY: -5, head: -3 });
    if (inW(t, LS("t8") - 0.05, c.turn)) Object.assign(d, { mood: "stern", look: -5, lookY: -5, head: 2, blink: 0 });
    if (inW(t, c.turn, c.where)) Object.assign(d, { mood: "stern", look: 6, head: 6, blink: 0 });
    if (inW(t, LS("t5") - 0.1, c.phOut)) Object.assign(d, { mood: "smirk", look: -5, head: -4, blink: 0 });
    if (BACK(t)) Object.assign(d, { mood: t < c.ask ? "smile" : t < c.same ? "smirk" : "innocent", look: -4, lookY: -6, head: -4, blink: 0 });
    if (t >= c.turn2) Object.assign(d, { mood: "cheer", head: 6 });
    P2.pose(byId("takT"), d);
    const a = (200 * s1) * Math.PI / 180, WH = (x, y) => { const X = x - TX, Y = (y - 470) * 1; return [TX + X * Math.cos(a * 0.4) - Y * Math.sin(a * 0.4), 470 + X * Math.sin(a * 0.4) + Y * Math.cos(a * 0.4)]; };
    drawArm("ttL", shoulder(TX, TY, TS, d, 0), WH(TX - 76, 452), 0, { need: 130 }); drawArm("ttR", shoulder(TX, TY, TS, d, 1), WH(TX + 76, 452), 1, { need: 130 });
    /* Haris on the back seat, leaning forward between the seats */
    if (!BACK(t)) {
      const h = { s: PSC, noL: 1, noR: 1, mood: "smile", look: 4, lookY: 0, bob: bob * 1.2, lean: -lean * 1.2, head: 2 * w(2.2), blink: blink(t, 0.5) };
      if (t < c.look) Object.assign(h, { mood: "cheer", look: 0, head: 4 * w(5) });
      else if (t < c.grab) Object.assign(h, { mood: t < LS("h2") - 0.06 ? "innocent" : "innocent", look: 6, head: 4, blink: 0 });
      else if (inW(t, c.six, c.seen)) Object.assign(h, { mood: "sad", look: 4, lookY: 3 });
      else if (inW(t, c.seen, c.time)) Object.assign(h, { mood: "dead", look: 7, head: -2, blink: 0 });
      else if (inW(t, c.time, c.turn)) Object.assign(h, { mood: t > LS("h4") ? "smile" : "innocent", look: 5 });
      else if (inW(t, c.turn, c.where)) Object.assign(h, { mood: "fearD", look: 0, wide: 1.2, blink: 0 });
      else if (inW(t, c.where, LS("t5") - 0.06)) Object.assign(h, { mood: "sad", look: 4, lookY: -3, head: 4 });
      else if (t >= LS("t5") - 0.06) Object.assign(h, t < LE("t5") ? { mood: "surprised", look: 5, head: 0 } : { mood: "smile", look: 2, lookY: 7, head: 3, blink: 0 });
      P2.pose(byId("harT"), h);
      drawArm("htL", shoulder(PX0, PYY, PSC, h, 0), [-138, 384 - bob], 0, { need: 96 }); const ph = E(LS("t5") + 0.1, LS("t5") + 0.34, t) * (1 - E(c.turn2, c.turn2 + 0.1, t)), HR = L2([52, 396 - bob], [2, 404 - bob], ph); vis("hph", ph > 0.02); put("hph", HR[0], HR[1] + 60 * (1 - ph), -6); drawArm("htR", shoulder(PX0, PYY, PSC, h, 1), HR, 1, { need: 104 });
    } else {
      const h = { s: 0.96, noR: 0, mood: "smile", look: 6, lookY: -2, bob: bob * 1.2, lean: -lean, head: 5, blink: 0 }, m = { s: 0.92, mood: t < c.ask ? "dead" : "smile", look: t < c.ask ? -6 : 5, bob: bob * 1.2, lean: -lean, head: -5 + 1.5 * w(2), blink: blink(t, 0.9) };
      if (t >= c.ask) Object.assign(h, { look: t < c.same ? 5 : 6, mood: t < c.same ? "innocent" : "smirk" });
      if (t >= c.same) Object.assign(m, { mood: "stern", look: 4, head: 0, blink: 0 }); if (t >= c.turn2) { Object.assign(m, { mood: "cheer", head: -6 }); Object.assign(h, { mood: "cheer" }); }
      P2.pose(byId("harT2"), h); P2.pose(byId("minT"), m);
    }
  }

  /* ================= the barbershop ================= */
  function poseShop(t) {
    const w = (x) => Math.sin(t * x), inn = INC(t), cut = inn && t < c.after, done = CUTD(t);
    poseClock("sc", 262, -250, inn ? (done ? 1078 : 1058) : 1018); setA("sgn", "opacity", 1);
    const k = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 2, lookY: 6, faceY: 4, bob: 1.6 * w(1.9), head: 1.2 * w(1.2), blink: blink(t, 2.1) };
    if (!inn) { const q = E(c.push + 0.06, c.push + 0.24, t); Object.assign(k, { look: 0, lookY: lerp(-2, 7, q), faceY: lerp(0, 8, q) }); }
    if (inW(t, c.meter, LE("t6") + 0.1)) Object.assign(k, { mood: t < c.meter + 0.7 ? "innocent" : "dead", look: 7, lookY: 1, faceX: 5, faceY: 0, blink: 0 });
    if (done) Object.assign(k, { mood: "cheer", head: 4 });
    P2.pose(byId("kemo"), k);
    const SL = shoulder(ZX, ZY, ZS, k, 0), SR = shoulder(ZX, ZY, ZS, k, 1), stop = inW(t, c.meter + 0.1, LE("t6") + 0.1), u = t - WP;
    let CL = [-132, 384], CR = [96, 384]; if (cut) { CL = [-96 + 4 * w(5), 330 + 5 * w(4)]; CR = stop ? [96, 290] : [72 + 34 * Math.sin(u * 11), 296 + 24 * Math.cos(u * 9)]; } if (done) CR = [150, 340];
    vis("comb", cut); vis("coH", cut); put("comb", CL[0], CL[1] - 30, 24); put("coH", CL[0], CL[1], 12); const j = cut && !stop ? 1.5 * Math.sin(t * 190) : 0; vis("clip", cut); vis("clH", cut); put("clip", CR[0] + j, CR[1], -46, 1.02); put("clH", CR[0] + j, CR[1], -30);
    vis("bzC", cut && !stop && Math.floor(t / 0.06) % 2 === 0); put("bzC", CR[0], CR[1], -46, 0.9);
    drawArm("keL", SL, [CL[0], CL[1] + 4], 0, { need: 250, sleeve: -0.62 }); drawArm("keR", SR, CR, 1, { need: 240, sleeve: -0.62 });
    for (let i = 0; i < 14; i++) { const v = ((t - WP) * 1.3 + i / 14) % 1, a = (i * 0.618) % 1, on = cut && !stop; vis(`hbC${i}`, on); if (on) setA(`hbC${i}`, "transform", `translate(${f1((i % 2 ? 1 : -1) * (74 + 60 * a + 50 * v))} ${f1(300 + 40 * ((i * 0.37) % 1) - 60 * v + 420 * v * v)}) rotate(${f1(i * 60 + 400 * v)})`); }
    const h = { sit: SIT, noL: 1, noR: 1, mood: "closed", head: stop ? 0 : 1.2 * w(30), bob: 1.2 * w(2) }; if (stop) Object.assign(h, { mood: "innocent", look: 7, lookY: 1, blink: 0 });
    if (inn && !done) P2.pose(byId("harS"), h); setA("capeC", "transform", `translate(0 ${f1(0.8 * w(2))})`);
    if (done) { const g = { sit: SIT, noL: 1, noR: 1, mood: t < c.show + 0.45 ? "smile" : "cheer", look: 0, head: 7 * Math.sin((t - c.show) * 5), bob: 1.4 * w(3), blink: 0 }; P2.pose(byId("harSC"), g); drawArm("hsL", shoulder(0, DY, 1, g, 0), [-172, 484], 0, { need: 150 }); drawArm("hsR", shoulder(0, DY, 1, g, 1), [172, 484], 1, { need: 150 }); }
    if (inn) {
      const d = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: -7, faceX: -5, head: -3 + 2 * w(2), bob: 1.2 * w(1.8), blink: blink(t, 0.3) }; if (done) Object.assign(d, { mood: "cheer" });
      P2.pose(byId("takS"), d); const q = E(c.meter, c.meter + 0.2, t, eo) * (1 - E(LE("t6") + 0.1, LE("t6") + 0.35, t));
      drawArm("tsL", shoulder(HX, DY, 1, d, 0), [HX - 52, 572], 0, { need: 150 }); drawArm("tsR", shoulder(HX, DY, 1, d, 1), L2([HX + 52, 572], [HX + 112, 400 + 12 * w(11)], q), 1, { need: 160, point: q > 0.5 });
    }
  }

  /* ================= the airport ================= */
  function poseAir(t) {
    const w = (x) => Math.sin(t * x), o = E(c.doors, c.doors + 0.4, t); put("adL", -AD.w / 2 * 0.94 * o, 0); put("adR", AD.w / 2 * 0.94 * o, 0);
    const gm = { s: GR.s, noL: 1, noR: 1, mood: "smile", look: 5, bob: 1.2 * w(1.6), head: 2 * w(1.3), blink: blink(t, 2.4) }; if (t >= c.hatOff) Object.assign(gm, { mood: "surprised", wide: 1.25, look: t > LE("h7") - 0.35 && t < c.name ? 0 : 7, lookY: 0, head: 0, blink: 0 });   // the granny behind him sees it too
    P2.pose(byId("ded"), gm); drawArm("ddL", shoulder(GR.x, GR.y, GR.s, gm, 0), [GR.x - 12, GR.y - 122], 0, { need: 100 }); drawArm("ddR", shoulder(GR.x, GR.y, GR.s, gm, 1), [GR.x + 12, GR.y - 122], 1, { need: 100 });
    const h = { s: HA.s, noL: 1, noR: 1, mood: "smile", look: 6, lookY: -2, faceX: 4, head: 2 * w(2), bob: 1.4 * w(2.2), blink: blink(t, 0.2) };
    if (t < c.doors) Object.assign(h, { mood: "innocent", look: 6, head: 3 * w(6), bob: 3 * Math.abs(w(7)) }); else if (t < c.hold) Object.assign(h, { mood: "cheer", bob: 4 * Math.abs(w(8)) });
    if (inW(t, LS("h6") - 0.1, c.hatOff)) h.mood = "innocent";
    if (inW(t, c.hatOff, c.lie)) Object.assign(h, { mood: "innocent", wide: 1.2, look: 6, lookY: -4, head: 0, bob: 0, blink: 0 });
    if (inW(t, LE("m2") + 0.05, c.lie)) Object.assign(h, { mood: "dead", wide: 1, look: 0, lookY: 0, head: 1.6 * w(34), sweat: clamp((t - LE("m2")) / 0.9) });
    if (inW(t, c.lie, c.name)) Object.assign(h, { mood: "smirk", look: t < LE("h7") - 0.4 ? 6 : -6, lookY: 0, head: 5, blink: 0, sweat: clamp((t - c.lie) / 1.3) });
    if (t >= c.name) Object.assign(h, { mood: "dead", look: 0, head: 0, blink: 0 });
    P2.pose(byId("harA"), h); const b = [-140, 500 + 2 * w(2.2)]; put("bq", b[0], b[1], 8, 1.1);
    drawArm("haL", shoulder(HA.x, HA.y, HA.s, h, 0), [b[0] - 22, b[1] + 62], 0, { need: 150 }); drawArm("haR", shoulder(HA.x, HA.y, HA.s, h, 1), [b[0] + 10, b[1] + 78], 1, { need: 150 });
    /* Mina */
    if (t <= c.doors) return;
    const off = HATOFF(t), walk = 1 - E(c.her, c.her + 0.45, t), m = { s: MN.s, noL: 1, noR: 1, mood: t < c.hold ? "cheer" : "innocent", look: -6, faceX: -4, head: -2 + 2 * w(2), bob: 1.3 * w(2.3) + 7 * walk * Math.abs(w(11)), legL: 13 * walk * w(11), legR: -13 * walk * w(11), blink: blink(t, 1.3) };
    if (off) Object.assign(m, { mood: "sad", look: t < LS("m2") ? -6 : t < LE("m2") ? 0 : -6, lookY: t < LS("m2") ? 0 : 2, head: 0, blink: 0 });
    if (t >= LE("m2") + 0.1) m.mood = "innocent"; if (t >= c.name) Object.assign(m, { mood: "stern", head: -4 });
    m.on = !off; P2.pose(byId("minaH"), m); P2.pose(byId("minaB"), Object.assign({}, m, { on: off }));
    const SL = shoulder(MN.x, MN.y, MN.s, m, 0), SR = shoulder(MN.x, MN.y, MN.s, m, 1), hx = MN.x, hy = MN.y - 336 * MN.s;
    const up = E(c.hatOff - 0.22, c.hatOff + 0.06, t), dn = E(c.hatOff + 0.36, c.hatOff + 0.78, t), H0 = [MN.x - 62, 590], HT = [hx - 60, hy - 4], HP = [hx - 96, hy - 92], HL = [MN.x - 84, 576];
    let H = L2(H0, HT, up); const rise = E(c.hatOff + 0.04, c.hatOff + 0.22, t, eo); H = L2(H, HP, rise); const sd = E(c.hatOff + 0.16, c.hatOff + 0.4, t); H = L2(H, [hx - 176, hy + 30], sd); H = L2(H, HL, dn);
    vis("mhat", off); put("mhat", lerp(H[0] + 58, H[0], sd), H[1] + lerp(0, 26, dn), lerp(lerp(-14 * rise, -40, sd), -150, dn), 1.05);
    drawArm("mnL", SL, H, 0, { need: 150 }); drawArm("mnR", SR, [MN.x + 116, 474], 1, { need: 140 }); put("suit", MN.x + 116, 716, 1.2 * w(9) * walk);
  }
  /* the barber's cape whips across the whole picture; under it the time jumps */
  function wipe(t) {
    const t0 = [WP, c.after].find((q) => t >= q - 0.03 && t < q + 0.4), e = byId("wipe"), on = t0 !== undefined;
    if (e.__on !== on) { e.style.display = on ? "block" : "none"; e.__on = on; } if (!on) return;
    const u = (t - t0 - W0) / 0.18, x = 548 + 1750 * Math.sign(u) * Math.pow(Math.abs(u), 1.35); setA("wipeG", "transform", `translate(${f1(x)} 0) rotate(${f1(3 * u)} 0 960)`);
  }
  const ROOMS = [["mir", poseMir, 800], ["taxi", poseTaxi, 900], ["shop", poseShop, 1150], ["air", poseAir, 1150]];
  function poseW(t) { wipe(t); for (const [k, f, d] of ROOMS) if (Math.abs(camNow.x - OX[k]) < d) f(t); }
