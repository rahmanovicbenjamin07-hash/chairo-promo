  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  /* things that sit on a head (the beanie): P2 head coordinates → layer px */
  const headTf = (X, Y, s, st) => `translate(${f1(X + (st.x || 0))} ${f1(Y + (st.y || 0))}) scale(${s}) translate(-80 ${f1(-432 - (st.bob || 0) + (st.sit || 0))}) translate(${f1(st.headX || 0)} ${f1(st.headY || 0)}) rotate(${f1(st.head || 0)} 80 170)`;
  const flashAt = (t) => { const f = (t0) => (t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.3)); const e = byId("flash"), v = f1(10 * f(c.snap)) / 10; if (e.__v !== v) { e.style.opacity = v; e.__v = v; } };
  const put = (id, x, y, r = 0, s = 1) => setA(id, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`);
  const vis = (id, v) => setA(id, "opacity", v ? 1 : 0);
  function bits(id, t, t0, n = 14) { for (let i = 0; i < n; i++) { const u = t - t0 - 0.05 - i * 0.05, a = (i * 0.618) % 1; vis(`${id}${i}`, u > 0 && u < 0.75); if (u > 0) setA(`${id}${i}`, "transform", `translate(${f1((i % 2 ? 1 : -1) * (84 + 60 * a + 70 * u))} ${f1(310 + 60 * ((i * 0.37) % 1) - 60 * u + 620 * u * u)}) rotate(${f1(i * 60 + 400 * u)})`); } }

  /* ---------- a home haircut: Ena behind the chair, someone in front of her. Used twice: k = "K" (Faris) and "N" (her father) ---------- */
  function homeCut(t, o) {
    const w = (x) => Math.sin(t * x), { P, tu, ck, bz, e } = o;
    const SL = shoulder(ZX, ZY, ES, e, 0), SR = shoulder(ZX, ZY, ES, e, 1);
    const on = E(o.buzz - 0.16, o.buzz, t), up = E(o.ups, o.ups + 0.2, t, (x) => backO(x, 1.5)), buzz = inW(t, o.buzz, o.ups), u = t - o.buzz;
    let CL = [-158, 226 + 6 * w(3.2)], CR = [90, 346], rot = 24 + 6 * w(3.2);
    if (t < o.buzz) CR = [90, 346];
    CL = L2(CL, [-84 + 16 * Math.sin(u * 12), 322 + 22 * Math.cos(u * 9)], on); rot = lerp(rot, 64, on);
    if (t >= o.ups) { const q = E(o.ups, o.ups + 0.18, t, eo); CL = L2(CL, [-168, 250], q); rot = lerp(64, 12, q); CR = L2([70, 340], [152, 196 + 4 * w(2.4)], up); }
    if (o.down) { const d = E(o.down, o.down + 0.22, t); CR = L2(CR, [66, 400], d); }
    vis(tu, t >= o.ups && !(o.down && t > o.down + 0.16)); put(tu, CR[0], CR[1] + 4, 5 * w(5) + 10 * spring(t, o.ups, 24, 6), 1);
    put(`${tu}h`, CR[0], CR[1]); put(ck, CL[0] + (buzz ? 1.6 * Math.sin(t * 190) : 0), CL[1], rot, 1.02); put(o.ch, CL[0], CL[1], rot);
    vis(bz, buzz && Math.floor(t / 0.06) % 2 === 0); put(bz, CL[0] - 10, CL[1], rot, 0.9);
    drawArm(P[0], SL, [CL[0], CL[1] + 4], 0, { need: 250 }); drawArm(P[1], SR, CR, 1, { need: 230 });
    bits(o.bits, t, o.buzz, 14);
    return { SL, SR, CL, CR };
  }

  /* ================= 1. the kitchen ================= */
  function poseKitchen(t) {
    const w = (x) => Math.sin(t * x);
    poseClock("kc", 216, -250, 720 + (t < c.pic ? 0 : 1));
    const e = { s: ES, noL: 1, noR: 1, mood: "smile", look: 3, lookY: 6, faceY: 3, bob: 1.6 * w(2.1), head: 4 * w(2.4), blink: blink(t, 2.1) };
    if (t < c.buzz) Object.assign(e, { look: 0, lookY: t < 1 ? 0 : 5, mood: t < 1 ? "smirk" : "smile" });
    else if (t < c.ups) Object.assign(e, { mood: "smirk", head: 3 * w(6) });
    else if (t < c.what) Object.assign(e, { mood: "fearD", look: 7, lookY: 4, head: 5, bob: 0, wide: 1.15, blink: 0 });
    else if (t < c.nista) Object.assign(e, { mood: "fearD", look: 2, lookY: 6, head: 0, bob: 0, wide: 1.15, blink: 0 });
    else if (t < c.aim) Object.assign(e, { mood: t > LE("e3") - 0.5 ? "fearD" : "smile", look: t > LE("e3") - 0.3 ? -6 : 2, lookY: 3, head: -4 });
    else if (t < c.hat) Object.assign(e, { mood: "fearD", look: 0, lookY: t < c.pic ? 7 : 6, head: 2 });
    else Object.assign(e, { mood: t > c.hatOn ? "cheer" : "smile", look: 2, lookY: 7, faceY: 5, head: t > c.hatOn ? 5 * w(5) : 0 });
    P2.pose(byId("enaK"), e);
    const A = homeCut(t, { P: ["ekL", "ekR"], tu: "tuK", ck: "ckK", ch: "clKh", bz: "bzK", e, buzz: c.buzz, ups: c.ups, down: c.aim - 0.5, bits: "hbK" });
    /* the clipper goes down, her phone comes up */
    const ph = t >= c.aim - 0.1, q = E(c.aim - 0.3, c.aim - 0.1, t), r = E(c.aim - 0.1, c.aim + 0.14, t, eo), dn = E(c.pic, c.pic + 0.2, t), hat = t >= c.hat - 0.25;
    let H = L2(A.CL, [-70, 420], q); if (ph) H = L2(L2([-70, 420], [-126, 232 + 3 * w(3)], r), [-92, 346], dn);
    if (t >= c.aim - 0.3) { put("ckK", H[0], H[1], 12, 1.02); put("clKh", H[0], H[1] + 4); drawArm("ekL", A.SL, H, 0, { need: 250 }); }
    if (t >= c.pic) { put("tuKh", 92, 346); drawArm("ekR", A.SR, [92, 346], 1, { need: 230 }); }
    vis("ckK", !ph); vis("ekP", ph && t < c.pic + 0.18); put("ekP", H[0], H[1] - 26, -6); ["ekL", "ekR", "clKh", "tuKh"].forEach((id) => vis(id, !hat));
    /* Faris */
    const d = { sit: SIT, noL: 1, noR: 1, mood: "innocent", look: 0, lookY: -6, head: 2 * w(1.8), bob: 1.2 * w(2), blink: blink(t, 0.6) };
    if (inW(t, c.buzz, c.ups)) Object.assign(d, { mood: "closed", head: -5 + 1.2 * w(40), bob: 0 });
    else if (t >= c.ups && t < c.nista) Object.assign(d, { mood: "innocent", look: t > c.ups + 0.35 ? 6 : 0, lookY: t > c.ups + 0.35 ? -5 : 0, head: 0, bob: 0, wide: 1.1, blink: 0 });
    else if (t >= c.nista && t < c.pic) Object.assign(d, { mood: t < LS("f2") - 0.1 ? "innocent" : "stern", look: t < LS("f2") ? 5 : 0, lookY: t < LS("f2") ? -5 : 0, head: -3, blink: 0 });
    else if (t >= c.pic && t < c.hat) Object.assign(d, { mood: "fearD", look: 0, lookY: 0, wide: 1.18, head: 3 * w(7), blink: 0, bob: 0 });
    else if (t >= c.hat && t < LS("f4") - 0.06) Object.assign(d, { mood: "sad", lookY: -6, headY: 6 * spring(t, c.hatOn, 22, 8), blink: inW(t, c.hatOn - 0.04, c.hatOn + 0.14) ? 1 : 0 });
    else if (t >= LS("f4") - 0.06) Object.assign(d, { mood: t < c.find ? "dead" : "innocent", look: t < c.find ? 5 : 0, lookY: t < c.find ? -4 : 6, head: t < c.find ? -3 : 0 });
    P2.pose(byId("farK"), d); P2.pose(byId("farKU"), d);
    setA("clothK", "transform", `translate(0 ${f1(0.8 * w(2))})`);
    /* the beanie, in her two hands, from above */
    vis("hatK", t >= c.hat - 0.25); const u = E(c.hat + 0.05, c.hatOn, t, (x) => x * x), hy = lerp(-190, 0, u), wob = t < c.hatOn ? 4 * w(9) * (1 - u) : 0;
    setA("hatK", "transform", `translate(0 ${f1(hy)}) ${headTf(0, DY, 1, Object.assign({}, d, { head: d.head + wob }))}`);
    const rel = E(c.hatOn + 0.12, c.hatOn + 0.4, t), HL = L2([-74, 356 + hy], [-106, 446], rel), HR = L2([74, 356 + hy], [106, 446], rel), eh = hat;
    drawArm("ehL", A.SL, HL, 0, { need: 250, off: !eh }); drawArm("ehR", A.SR, HR, 1, { need: 230, off: !eh });
  }

  /* ================= 2. the desk ================= */
  function poseDesk(t) {
    const w = (x) => Math.sin(t * x), q = E(c.push + 0.06, c.push + 0.24, t);
    const s = { s: ZS, noL: 1, noR: 1, look: 0, lookY: lerp(-2, 6, q), faceY: lerp(0, 9, q), mood: q > 0.5 ? "cheer" : "smile", bob: 1.6 * w(1.9), head: 1.2 * w(1.2) };
    P2.pose(byId("suleD"), s);
    drawArm("sdL", shoulder(0, ZY + 60, ZS, s, 0), [-110, 330], 0, { need: 250, sleeve: -0.62 }); drawArm("sdR", shoulder(0, ZY + 60, ZS, s, 1), [104, 330], 1, { need: 240, sleeve: -0.62 });
  }

  /* ================= 3. the barber's chair ================= */
  function poseChair(t) {
    const w = (x) => Math.sin(t * x), cut = t >= c.cut, fresh = t >= c.fresh;
    poseClock("sc", 232, -250, fresh ? 775 : 751);
    const d = { sit: SIT, noL: 1, noR: 1, mood: "sad", look: 0, lookY: -3, head: 2 * w(1.8), bob: 1.2 * w(2), blink: blink(t, 0.6) };
    if (t >= LE("b1") - 0.1) Object.assign(d, { mood: "innocent", look: t < LS("b2") - 0.1 ? -7 : 0, lookY: 0, blink: 0 });
    if (t >= LS("b2") + 0.05) Object.assign(d, { mood: "dead", look: 0, head: 0 });
    if (cut) Object.assign(d, { mood: "closed", head: 1.2 * w(30), bob: 0 });
    P2.pose(byId("farC"), d); P2.pose(byId("farCU"), d);
    const f = { sit: SIT, noL: 1, noR: 1, mood: t < LS("e5") ? "smile" : "dead", look: t < LS("e5") ? 0 : 7, faceX: t < LS("e5") ? 0 : 6, head: t < LS("e5") ? -5 * Math.sin((t - c.fresh) * 6) : 3, blink: 0 };
    if (t > LE("e5") - 0.35) Object.assign(f, { look: 0, faceX: 0 });
    P2.pose(byId("farCN"), f); setA("capeC", "transform", `translate(0 ${f1(0.8 * w(2))})`);
    const st = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 2, lookY: 5, faceY: 4, bob: 1.6 * w(1.9), head: 1.2 * w(1.2), blink: blink(t, 2.1) };
    if (inW(t, c.lift + 0.08, c.fell)) Object.assign(st, { mood: "innocent", lookY: 8, faceY: 7, look: 4, head: 8 * E(c.lift + 0.08, c.lift + 0.3, t), wide: 1.14, blink: 0 });
    else if (inW(t, c.fell, LS("b2") - 0.06)) Object.assign(st, { mood: "dead", lookY: 5, head: -3, blink: 0 });
    else if (inW(t, LS("b2") - 0.06, c.cut)) Object.assign(st, { mood: "smirk", lookY: 6, head: 5, blink: 0 });
    else if (fresh) Object.assign(st, { mood: "cheer", head: 3 });
    P2.pose(byId("suleC"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1);
    /* the beanie: off his head, up, then thrown to Ena */
    const up = E(c.lift, c.lift + 0.22, t, eo), thr = E(c.cut - 0.2, c.cut + 0.16, t, lin), hold = [lerp(-70, -172, up), lerp(330, 206 + 4 * w(2.6), up)];
    let hx = lerp(0, -118, up), hy = lerp(0, -132, up); if (thr > 0) { hx = lerp(hx, WX, thr); hy = lerp(hy, 120, thr) - 260 * Math.sin(Math.PI * thr); }
    vis("hatC", thr < 1); setA("hatC", "transform", `translate(${f1(hx)} ${f1(hy)}) ${headTf(0, DY, 1, up > 0 ? { sit: SIT, head: -14 * up + 160 * thr } : d)}`);
    vis("hatL", thr >= 1);
    const un = t - c.cut, on = E(c.cut - 0.06, c.cut + 0.1, t), off = E(c.fresh - 0.08, c.fresh + 0.16, t);
    const CL = L2(L2(hold, [-88, 340], on), [-150, 262], off);
    const CR = L2(L2([128, 300 + 6 * w(2.6)], [62 + 40 * Math.sin(un * 13), 306 + 26 * Math.cos(un * 11)], on), [160, 346], off);
    const buzz = inW(t, c.cut, c.fresh), j = buzz ? 1.6 * Math.sin(t * 190) : 0;
    vis("comb", t >= c.cut); put("comb", CL[0], CL[1] - 30, 24); put("clipH", CL[0], CL[1], 12);
    put("clip", CR[0] + j, CR[1], -46, 1.02); put("combH", CR[0] + j, CR[1], -30);
    vis("bzC", buzz && Math.floor(t / 0.06) % 2 === 0); put("bzC", CR[0], CR[1], -46, 0.9);
    bits("hbC", t, c.cut);
    drawArm("scL", SL, [CL[0], CL[1] + 6], 0, { need: 250, sleeve: -0.62 }); drawArm("scR", SR, CR, 1, { need: 240, sleeve: -0.62 });
    /* Ena on the waiting chair */
    const e = { sit: SIT, noL: 1, noR: 1, mood: t < LS("e5") + 0.1 ? "smile" : "cheer", look: -7, faceX: -6, head: -4 + 3 * w(4), bob: 1.5 * w(3), blink: 0 };
    if (t > LE("e5") - 0.2) Object.assign(e, { mood: "smirk" });
    P2.pose(byId("enaC"), e);
    drawArm("ecL", shoulder(WX, DY, 1, e, 0), [WX - 56, 530], 0, { need: 150 }); drawArm("ecR", shoulder(WX, DY, 1, e, 1), [WX + 56, 530], 1, { need: 150 });
  }

  /* ================= 4. lunch ================= */
  function poseLunch(t) {
    const w = (x) => Math.sin(t * x), P = LP; poseClock("lc", 250, -250, 852);
    const ask = t < LE("m1") + 0.05, b = (ph) => ({ noL: 1, noR: 1, bob: 1.3 * Math.sin(t * 2 + ph), blink: blink(t, ph) });
    const m = Object.assign(b(0.4), { s: P.mama.s, mood: ask ? "smile" : "surprised", look: 7, faceX: 7, head: 3 + 2 * w(2.3) });
    const f = Object.assign(b(1.3), { s: P.far.s, mood: "smile", look: -6, faceX: -4, head: -2 + 2 * w(2) });
    const e = Object.assign(b(2.2), { s: P.ena.s, mood: "smile", look: -6, faceX: -5, head: 2 * w(2.2) });
    if (t >= c.proud) { Object.assign(e, { mood: "cheer", head: 5, look: 0, faceX: 0 }); Object.assign(f, { mood: "dead", look: t < c.proud + 0.18 ? -4 : 7, faceX: t < c.proud + 0.18 ? -4 : 6, head: 0, blink: 0 }); }
    if (t >= c.dad) Object.assign(e, { mood: "smile", look: 7, faceX: 6 });
    const d = Object.assign(b(0.9), { s: P.tata.s, mood: t < LS("d1") ? "innocent" : "smile", look: -6, faceX: -6, head: -3 + 3 * w(3), blink: 0 });
    P2.pose(byId("mamaU"), m); P2.pose(byId("farU"), f); P2.pose(byId("enaU"), e); P2.pose(byId("tataU"), d);
    const k = 0.965, sh = (q, st, s) => { const p = shoulder(q.x, q.y, q.s, st, s); return [p[0], p[1]]; }, y = LT.y - 18; void k;
    const pair = (a, q, st, L, R) => { drawArm(`${a}L`, sh(q, st, 0), L, 0, { need: 96 }); drawArm(`${a}R`, sh(q, st, 1), R, 1, { need: 96 }); };
    pair("mu", P.mama, m, [P.mama.x - 52, y], [P.mama.x + 52, y - 4 + 5 * w(3)]); pair("fu", P.far, f, [P.far.x - 52, y], [P.far.x + 52, y]);
    /* "Ja.": her hand goes up, like at school */
    const pr = E(c.proud - 0.05, c.proud + 0.14, t); pair("eu", P.ena, e, [P.ena.x - 52, y], L2([P.ena.x + 52, y], [P.ena.x + 96, 388 + 5 * w(9)], pr * (1 - E(c.dad, c.dad + 0.3, t))));
    const hr = E(c.dad + 0.1, c.dad + 0.4, t); pair("tu", P.tata, d, [P.tata.x - 52, y], L2([P.tata.x + 52, y], [P.tata.x + 104, 372 + 5 * w(8)], hr));
  }

  /* ================= 5. the opening picture again, with her father ================= */
  function poseLast(t) {
    const w = (x) => Math.sin(t * x); poseClock("ec", 210, -250, 930);
    const e = { s: ES, noL: 1, noR: 1, mood: "smirk", look: 3, lookY: 6, faceY: 3, bob: 1.6 * w(2.1), head: 3 * w(6), blink: 0 };
    if (t >= c.ups2) Object.assign(e, { mood: "fearD", look: t < c.what2 ? 7 : 2, lookY: t < c.what2 ? 4 : 6, head: t < c.what2 ? 5 : 0, bob: 0, wide: 1.15 });
    if (t >= c.us + 0.15) Object.assign(e, { look: 8, faceX: 5, lookY: 0 });
    P2.pose(byId("enaN"), e);
    homeCut(t, { P: ["enL", "enR"], tu: "tuN", ck: "ckN", ch: "clNh", bz: "bzN", e, buzz: c.last + 0.5, ups: c.ups2, bits: "hbN" });
    const d = { sit: SIT, noL: 1, noR: 1, mood: "closed", head: -4 + 1.2 * w(40), bob: 0 };
    if (t < c.last + 0.5) Object.assign(d, { mood: "smile", head: 2 * w(3) });
    if (t >= c.ups2) Object.assign(d, { mood: "innocent", look: t > c.ups2 + 0.35 ? 6 : 0, lookY: t > c.ups2 + 0.35 ? -5 : 0, head: 0, wide: 1.12, blink: 0 });
    if (t >= c.us + 0.2) Object.assign(d, { look: 8, lookY: 0, faceX: 5 });
    P2.pose(byId("tataN"), d);
    /* Faris steps in with his phone up */
    const q = E(c.us, c.us + 0.34, t, (x) => backO(x, 1.1)), f = { s: EF.s, x: lerp(420, 0, q), noL: 1, noR: 1, mood: "smirk", look: t < c.us + 0.55 ? -7 : 0, faceX: t < c.us + 0.55 ? -5 : 0, head: -4 * q, bob: 1.5 * w(2.4), blink: 0, on: t >= c.us };
    P2.pose(byId("farN"), f); const on = t >= c.us;
    const H = [EF.x - 134 + f.x, 470 + 3 * w(2.4)]; vis("fnPh", on); vis("fnH", on); put("fnPh", H[0], H[1] - 64, -5); put("fnH", H[0] + 56, H[1] + 18, -5);
    drawArm("fnL", shoulder(EF.x, EF.y, EF.s, f, 0), [H[0] + 64, H[1] + 24], 0, { need: 190, off: !on });
  }
  const ROOMS = [["kit", poseKitchen], ["desk", poseDesk], ["chair", poseChair], ["lunch", poseLunch], ["last", poseLast]];
  function poseW(t) { flashAt(t); for (const [k, f] of ROOMS) if (Math.abs(camNow.x - OX[k]) < 1150) f(t); }
