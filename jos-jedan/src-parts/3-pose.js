  let camNow = { x: 0, y: 300, z: 500, r: 0 };
  const hideLegs = (...ids) => ids.forEach((id) => { const b = byId(id); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none")); });
  /* things that sit on a head (the bows): P2 head coordinates → layer px */
  const headTf = (X, Y, s, st) => `translate(${f1(X + (st.x || 0))} ${f1(Y + (st.y || 0))}) scale(${s}) translate(-80 ${f1(-432 - (st.bob || 0) + (st.sit || 0))}) translate(${f1(st.headX || 0)} ${f1(st.headY || 0)}) rotate(${f1(st.head || 0)} 80 170)`;
  const put = (id, x, y, r = 0, s = 1) => setA(id, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`);
  const vis = (id, v) => setA(id, "opacity", v ? 1 : 0);
  const sleeveC = (id, col) => { const e = byId(id).querySelector(".sl"); if (e.getAttribute("stroke") !== col) e.setAttribute("stroke", col); };
  function snow(id, n, x, y, w, h, t, sp = 90, on = 1) { for (let i = 0; i < n; i++) { const a = (i * 0.618) % 1, b = (i * 0.377) % 1, v = sp * (0.8 + 0.5 * ((i * 0.23) % 1)); vis(`${id}${i}`, on); setA(`${id}${i}`, "cx", f1(x + w * a + 12 * Math.sin(t * 1.4 + i))); setA(`${id}${i}`, "cy", f1(y - 10 + ((b * (h + 20) + v * t) % (h + 20)))); } }
  const DAY = (t) => UP(t) && t < c.wipe1 + W0;

  /* ================= the shop ================= */
  function poseShop(t) {
    const w = (x) => Math.sin(t * x), day = DAY(t), cl = client(t);
    poseClock("sc", 172, -230, cl === 0 ? 1112 : cl === 1 ? 1186 : cl === 2 ? 1263 : cl === 3 ? 553 : A3(t) ? 1086 : 1050);
    vis("swn", !day); vis("swd", day); vis("dwn", !day); vis("dwd", day); snow("swf", 10, -520, -340, 270, 300, t, 90, !day); snow("dwf", 10, DOOR.x, DOOR.y, DOOR.w, DOOR.h, t, 100, !day);
    /* ---- Adi behind the chair ---- */
    const a = { s: ZS, noL: 1, noR: 1, mood: "smile", look: 2, lookY: 6, faceY: 4, bob: 1.6 * w(1.9), head: 1.2 * w(1.2), blink: blink(t, 2.1) };
    const call = t < c.b3 + 0.3;
    if (call) { const ln = t < c.b1 + 0.2 ? "t1" : t < c.b2 + 0.2 ? "t2" : "t3"; if (t < LE(ln) - 0.2) Object.assign(a, { look: 7, lookY: 5, faceX: 5, faceY: 3, head: 4 }); if (ln === "t3") a.mood = "sad"; }
    if (cl === 3) Object.assign(a, { mood: t < c.mine ? "smile" : "smirk", look: t < c.mine ? 7 : 0, lookY: 5, head: t < c.mine ? 4 : 2 * w(5) });
    if (A1(t) && !A2(t)) {
      Object.assign(a, { mood: "innocent", look: t < c.bell ? 0 : 7, lookY: t < c.bell ? 6 : 0, faceX: t < c.bell ? 0 : 6, head: t < c.bell ? 0 : 3 });
      if (t >= c.low) Object.assign(a, { mood: "surprised", lookY: 7, wide: 1.16, blink: 0, head: 6 });
      if (t >= c.term) Object.assign(a, { mood: "innocent", wide: 1.1 });
    }
    if (A2(t)) {
      Object.assign(a, { mood: "smile", look: 2, lookY: 7, faceY: 6, head: 3 * w(2.2) });
      if (t >= c.half) Object.assign(a, { mood: "innocent", head: 0, blink: 0 });
      if (t >= wT("h7", "pola") + 0.2) Object.assign(a, { mood: "sad", head: 4 });
      if (t >= LS("t9") - 0.1) Object.assign(a, { mood: "smile", head: -3, blink: blink(t, 1) });
      if (t >= c.p1) Object.assign(a, { mood: t < c.p3 ? "surprised" : "cheer", wide: 1.1, lookY: 8, head: t < c.p3 ? 0 : 4 * w(6), blink: 0 });
    }
    P2.pose(byId("adi"), a);
    const SL = shoulder(ZX, ZY, ZS, a, 0), SR = shoulder(ZX, ZY, ZS, a, 1), cut = cl >= 0;
    let CL, CR, oL = { need: 250, sleeve: -0.62 }, oR = { need: 240, sleeve: -0.62 };
    if (cut) { CL = [-88 + 4 * w(5), 338 + 5 * w(4)]; CR = [64 + 34 * Math.sin(t * 8), 300 + 20 * Math.cos(t * 6.4)]; }
    else if (!A2(t)) { CL = [-132, 384]; CR = [96, 384]; }
    else {                                                     // Hana in the chair: the comb, then his hands on her shoulders
      const q = E(wT("h7", "pola"), wT("h7", "pola") + 0.45, t); CL = L2([-128, 388], [-78, 452], q); CR = L2([130, 132 + 5 * w(4)], [78, 452], q); oR.elbow = L2([106, 226], [150, 290], q);
      if (q > 0.02) oL.elbow = L2([-150, 260], [-156, 290], q);
      vis("comb", q < 0.5); put("comb", CR[0] + 6, CR[1] - 34, 10); vis("coH", q < 0.5); put("coH", CR[0], CR[1], 10);
    }
    if (cut) { vis("comb", 1); put("comb", CL[0], CL[1] - 30, 24); vis("coH", 1); put("coH", CL[0], CL[1], 12); }
    if (!cut && !A2(t)) { vis("comb", 0); vis("coH", 0); }
    const j = cut ? 1.4 * Math.sin(t * 190) : 0; vis("clip", cut); vis("clH", cut); put("clip", CR[0] + j, CR[1], -46, 1.02); put("clH", CR[0] + j, CR[1], -30);
    drawArm("acL", SL, [CL[0], CL[1] + 4], 0, oL); drawArm("acR", SR, CR, 1, oR);
    /* ---- the customers ---- */
    ["k1", "k2", "k3", "k4"].forEach((k, i) => { if (cl !== i) return;
      const d = { sit: SIT, noL: 1, noR: 1, mood: i === 1 ? "dead" : "smile", look: 4 * w(0.9), head: 1.6 * w(1.8 + i * 0.3), bob: 1.2 * w(2), blink: blink(t, i) };
      if (i === 2) d.mood = "closed"; if (i === 3 && t > LE("t4") - 0.5) Object.assign(d, { mood: "cheer", head: -3 });
      P2.pose(byId(`c_${k}`), d); });
    setA("capeC", "transform", `translate(0 ${f1(0.8 * w(2))})`);
    /* ---- his phone on the trolley ---- */
    vis("trC", call); vis("trK", t >= c.ring); const rg = t >= c.ring && t < LS("c2") ? 1 : 0; vis("trW", rg && Math.floor(t / 0.07) % 2 === 0); setA("trP", "transform", `rotate(${f1(rg ? 4 * Math.sin(t * 60) : 0)})`);
    /* ---- Hana at the door ---- */
    if (AT(t)) {
      const st = { s: DH.s, noR: 1, mood: t < c.term ? "smile" : "cheer", look: -5, lookY: -6, faceX: -3, faceY: -4, head: -4 + 2 * w(2.4), bob: 1.4 * w(2.2), snow: 0.9, blink: blink(t, 0.3) };
      if (t < c.low + 0.3) Object.assign(st, { look: 0, lookY: -4, faceX: 0 });
      P2.pose(byId("hanaD"), st);
      const q = E(c.term - 0.22, c.term + 0.06, t, (x) => backO(x, 1.3)), H = L2([DH.x + 56, 606], [DH.x + 92, 452 + 2 * w(3)], q);
      vis("tick", q > 0.04); put("tick", H[0], H[1] - 52, lerp(20, 6, q), 0.95); drawArm("hdR", shoulder(DH.x, DH.y, DH.s, st, 1), H, 1, { need: 128 });
      P2.pose(byId("mamaD"), { s: 1.25, mood: "smile", look: -4, head: 3 * w(2), bob: 1.2 * w(1.7), blink: blink(t, 1.2), snow: 0.7 });
    }
    /* ---- Hana in the chair ---- */
    if (A2(t) && !A3(t)) {
      const k = { s: KS, noL: 1, noR: 1, mood: "smile", lookY: -7, faceY: -3, look: -2, head: 2.4 * w(2.1), bob: 1.4 * w(2.6), blink: blink(t, 0.7) };
      if (t >= LS("t8") - 0.1) Object.assign(k, { mood: "cheer", head: -3 });
      if (t >= c.half - 0.04) Object.assign(k, { mood: "smile", look: 0, lookY: t < wT("h7", "tobom") - 0.1 ? 0 : -7, head: t < wT("h7", "tobom") - 0.1 ? 2 : -3 });
      if (t >= LS("h8") - 0.06) Object.assign(k, { mood: "cheer", head: 5 * w(5), bob: 3 * Math.abs(w(6)) });
      P2.pose(byId("hanaC"), k); setA("capeH", "transform", `translate(0 ${f1(0.6 * w(2) - 0.3 * k.bob)})`);
    }
    /* ---- now HE is in the chair ---- */
    if (A3(t)) {
      const d = { sit: SIT, noL: 1, noR: 1, mood: "cheer", look: 0, head: 2 * w(1.8) + 1.5 * w(5), bob: 1.2 * w(2) };
      if (t >= c.ring) Object.assign(d, { mood: "innocent", look: 7, lookY: 3, faceX: 4, head: 3, blink: 0 });
      if (t >= c.full) Object.assign(d, { mood: "smirk", look: 7, head: 4 });
      if (t >= c.us - 0.2) Object.assign(d, { mood: "cheer", look: 0, faceX: 0, head: -5 + 2 * w(5) });
      P2.pose(byId("adiC"), d); setA("bows", "transform", headTf(0, DY, 1, d));
      const h = { s: HB.s, noL: 1, noR: 1, mood: "smile", look: 5, lookY: 7, faceX: 3, faceY: 5, head: 5 + 2 * w(3), bob: 1.5 * w(3) };
      if (inW(t, c.ring, c.us)) Object.assign(h, { mood: t < c.full ? "innocent" : "cheer", look: t < c.full ? 7 : 4, lookY: 3 }); if (t >= c.us) Object.assign(h, { mood: "cheer" });
      P2.pose(byId("hanaB"), h);
      const u = Math.sin(t * 5), R = [-54 + 5 * u, 336 + 12 * u], hold = inW(t, c.ring, c.full); if (hold) { R[0] = -56; R[1] = 336; }
      put("cbB", R[0] + 8, R[1] - 22, 24); put("hbRh", R[0], R[1], 0, 0.82);
      drawArm("hbR", shoulder(HB.x, HB.y, HB.s, h, 1), R, 1, { need: 130, elbow: [-96, 362] }); drawArm("hbL", shoulder(HB.x, HB.y, HB.s, h, 0), [-142, 384], 0, { need: 120 });
    }
    if (t >= c.pull) { snow("fo", 46, -700, -900, 1400, 2000, t, 190); for (let i = 0; i < 46; i++) { const a = (i * 0.618) % 1, x = a < 0.48 ? lerp(-700, -136, a / 0.48) : lerp(92, 700, (a - 0.48) / 0.52); setA(`fo${i}`, "cx", f1(x + 10 * Math.sin(t * 1.4 + i))); } }   // no flake on their faces
  }

  /* ================= the desk ================= */
  function poseDesk(t) {
    const w = (x) => Math.sin(t * x), q = E(c.push + 0.06, c.push + 0.24, t);
    const s = { s: ZS, noL: 1, noR: 1, look: 0, lookY: lerp(-2, 6, q), faceY: lerp(0, 9, q), mood: "smile", bob: 1.6 * w(1.9), head: 1.2 * w(1.2) };
    P2.pose(byId("adiD"), s);
    drawArm("sdL", shoulder(0, ZY + 60, ZS, s, 0), [-110, 330], 0, { need: 250, sleeve: -0.62 }); drawArm("sdR", shoulder(0, ZY + 60, ZS, s, 1), [104, 330], 1, { need: 240, sleeve: -0.62 });
  }

  /* ================= home ================= */
  function poseHome(t) {
    const w = (x) => Math.sin(t * x), up = UP(t), zz = SLEEP(t), pj = PJ(t);
    poseClock("hc", 80, -180, up ? 530 + (t >= c.find ? 22 : 0) : t < c.s1 + 0.3 ? 1112 : t < c.s2 + 0.3 ? 1186 : zz ? 1290 : 1263);
    const dq = E(c.morn + 0.2, c.morn + 0.75, t); setA("hwn", "opacity", f1(10 * (1 - dq)) / 10); setA("hwd", "opacity", f1(10 * dq) / 10); setA("hws", "transform", `translate(0 ${f1(150 * (1 - E(c.morn + 0.2, c.morn + 0.95, t, eo)))})`); snow("hwf", 10, HW.x, HW.y, HW.w, HW.h, t, 90, dq < 0.5);
    const ear = !up && !zz;
    const h = { s: KS, ear, noL: 1, noR: 1, mood: "smile", look: 0, lookY: -3, head: 3 * w(2.2), bob: 1.5 * w(2.4), blink: blink(t, 0.4) };
    if (t < c.s1 + 0.3) Object.assign(h, { mood: "smile", look: 3 * w(1.4), head: -5 + 3 * w(3) });
    else if (t < c.s2 + 0.3) Object.assign(h, { mood: "innocent", head: -4 });
    else if (!up && !zz) Object.assign(h, { mood: "sad", head: -9 + 1.5 * w(2), blink: Math.floor(t / 0.24) % 3 === 0 ? 1 : 0 });
    if (zz) Object.assign(h, { mood: "closed", head: 15 + 1.2 * w(1.6), headX: 3, bob: 1.8 * w(1.6), blink: 0 });
    if (up) {
      Object.assign(h, { mood: "sad", look: -6, lookY: -3, faceX: -4, head: -4, blink: 0 });
      if (t < LS("h4") - 0.2) Object.assign(h, { look: 0, lookY: 6, faceX: 0, head: 3 });
      if (t >= LS("m2")) h.mood = "innocent";
      if (t >= c.idea) Object.assign(h, { mood: "surprised", look: 0, lookY: -5, faceX: 0, head: 0, wide: 1.1 });
      if (t >= c.find) Object.assign(h, { mood: "cheer", lookY: 6, wide: 1, head: 3 * w(4) });
    }
    if (pj) P2.pose(byId("hanaHP"), h); else P2.pose(byId("hanaH"), h);
    const SL = shoulder(HK.x, HK.y, KS, h, 0), SR = shoulder(HK.x, HK.y, KS, h, 1), col = pj ? LIL : YEL; sleeveC("hhL", col); sleeveC("hhR", col); const sv = pj ? -0.7 : 0.86;
    vis("ted1", 1); put("ted1", zz ? 128 : 164, zz ? 500 : 528, zz ? 12 : 6 + 1.5 * w(2), 1); vis("blk", zz);
    /* the phone: at her ear, then slipped out of her hand, next morning in both hands */
    const q = E(c.find - 0.1, c.find + 0.16, t, eo), P = [HK.x, lerp(600, 524, q) + 1.5 * w(3)];
    vis("phH", zz || (up && t >= c.find - 0.1)); vis("phHf", up); if (zz) put("phH", -20, 586, 74, 0.82); else put("phH", P[0], P[1], 0, 0.82);
    if (zz) { drawArm("hhL", SL, SL, 0, { off: 1 }); drawArm("hhR", SR, SR, 1, { off: 1 }); }
    else if (!up) { drawArm("hhL", SL, SL, 0, { off: 1 }); drawArm("hhR", SR, [HK.x + 46, 560], 1, { need: 118, sleeve: sv }); }
    else { const p = t >= c.find - 0.1; drawArm("hhL", SL, p ? [P[0] - 27, P[1] + 4] : [HK.x - 34, 566], 0, { need: 122 }); drawArm("hhR", SR, p ? [P[0] + 27, P[1] + 4] : [HK.x + 34, 566], 1, { need: 122 }); }
    if (t >= c.b3 - 0.1) {
      const m = { s: MH.s, noL: 1, noR: 1, mood: "sad", look: 7, lookY: up ? 4 : 0, faceX: 6, head: 2 + 1.5 * w(1.7), bob: 1.4 * w(1.9), blink: blink(t, 1.1) };
      if (up) m.mood = t < LS("m2") - 0.1 ? "innocent" : "smile"; if (t >= c.idea) m.mood = "smile";
      P2.pose(byId("mamaH"), m); const g = [MH.x + 4, 594 + 2 * w(1.9)]; put("mug", g[0], g[1]);
      drawArm("mhL", shoulder(MH.x, MH.y, MH.s, m, 0), [g[0] - 28, g[1] + 2], 0, { need: 150 }); drawArm("mhR", shoulder(MH.x, MH.y, MH.s, m, 1), [g[0] + 26, g[1] + 6], 1, { need: 150 });
      if (!up) { const inn = E(c.home, c.home + 0.5, t, eo), d = { s: FH.s, x: lerp(430, 0, inn), mood: t < LS("m1") ? "smile" : "sad", look: t < LS("m1") + 0.5 ? -7 : -6, lookY: t < LS("m1") ? 0 : 5, faceX: -6, head: t < LS("m1") + 0.3 ? -2 : -7, bob: inn < 1 ? 6 * Math.abs(w(14)) : 1.2 * w(1.8), legL: inn < 1 ? 14 * w(14) : 0, legR: inn < 1 ? -14 * w(14) : 0, snow: 1, blink: 0 };
        P2.pose(byId("adiH"), d); }
    }
  }
  /* the barber's cape whips across the whole picture; under it the time jumps */
  function wipe(t) {
    const t0 = [c.wipe1, c.wipe2, c.wipe3].find((q) => t >= q - 0.03 && t < q + 0.4), e = byId("wipe"), on = t0 !== undefined;
    if (e.__on !== on) { e.style.display = on ? "block" : "none"; e.__on = on; } if (!on) return;
    const u = (t - t0 - W0) / 0.18, x = 548 + 1750 * Math.sign(u) * Math.pow(Math.abs(u), 1.35); setA("wipeG", "transform", `translate(${f1(x)} 0) rotate(${f1(3 * u)} 0 960)`);
  }
  const noHatSnow = (...ids) => ids.forEach((id) => { const e = byId(id).querySelector(".snowH"); if (e) e.style.display = "none"; });
  const ROOMS = [["shop", poseShop], ["desk", poseDesk], ["home", poseHome]];
  function poseW(t) { wipe(t); for (const [k, f] of ROOMS) if (Math.abs(camNow.x - OX[k]) < 1150) f(t); }
