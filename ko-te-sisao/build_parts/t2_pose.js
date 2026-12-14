  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const said = (t, id) => t >= LS(id) - 0.06 && t < LE(id) + 0.08;
  /* the wind: it only blows for him */
  const wnd = {};
  function wind(id, t, a = 1) {
    const q = wnd[id] || (wnd[id] = ["wndA", "wndB", "wndC"].map((k) => byId(id).querySelector("." + k)));
    const g = a * (0.7 + 0.3 * fl(t, 1.3)), r = [7 * g * fl(t, 4.1) + 7 * g, 7 * g * fl(t, 4.1, 0.6) - 9 * g, 6 * g * fl(t, 5.2, 1)], o = ["30 124", "130 124", "62 58"];
    q.forEach((e, i) => { if (e) e.setAttribute("transform", `rotate(${f1(r[i])} ${o[i]})`); });
  }
  const sci = (id, H, r, sn) => { setA(`${id}A`, "transform", `rotate(${f1(-16 * sn)})`); setA(`${id}B`, "transform", `rotate(${f1(16 * sn)})`); setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) translate(0 -18)`); };
  function poseOld(t) {
    if (!ppl(t)) return;
    const hid = t >= c.niko && t < c.tz1, nije = t >= c.nije && t < c.pics, cel = t >= c.cel && t < c.zvao, zv = t >= c.zvao && t < c.p14, vid = t >= c.vidi && t < c.gasp, izl = t >= c.izl, gas = t >= c.gasp && t < c.izl, opn = t < c.niko, tz = t >= c.tz1 && t < c.nije;
    /* him, with the fresh haircut */
    const d = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1) + (zv ? 3 * Math.abs(fl(t, 9)) : 0), mood: opn ? "smile" : hid ? "innocent" : nije ? "fear" : cel ? "shock" : zv ? "angry" : vid ? (t > LS("d5") - 0.1 ? "smirk" : "innocent") : izl ? "fear" : "fear", look: opn ? 5 : hid ? (t < LS("d1") + 0.2 ? -6 : 6) : nije ? 0 : cel ? 5 : vid ? (t < LS("d5") - 0.1 ? -6 : 0) : 5, lookY: vid && t < LS("d5") - 0.1 ? -5 : 0, faceX: opn || cel || izl ? 5 : vid ? -4 + 9 * E(LS("d5") - 0.3, LS("d5"), t) : 0, head: vid ? 4 * fl(t, 3.2) : hid ? -4 : 2 * fl(t, 1.8), wide: cel ? 1.25 : nije ? 1.15 : 1, pupS: cel ? 0.7 : 1, sweat: nije ? ((t - c.nije) / 1.1) % 1 : 0, blink: cel || nije ? 0 : blink(t, 0.3), lean: izl ? -4 * E(c.izl, c.izl + 0.15, t) : 0 };
    P2.pose(byId("dn"), d); const A = shoulder(XH, GY, 1, d, 0), B = shoulder(XH, GY, 1, d, 1), hx = XH + (d.faceX || 0) * 0.2;
    const rl = [XH - 60, 494 + 2 * fl(t, 2)], rr = [XH + 60, 494 + 2 * fl(t, 2, 1)];
    let HL = rl, HR = rr, pl = 0, pr = 0;
    if (hid) { const k = E(c.niko, c.niko + 0.16, t); HR = L2(rr, [hx + 46, 236], k); }
    if (cel) { const k = E(LS("e4") + 0.1, LS("e4") + 0.26, t); HL = L2(rl, [hx - 24, 226], k); HR = L2(rr, [hx + 26, 224], k); }
    if (zv) { HR = [XH + 88, 350 + 7 * fl(t, 9)]; HL = [XH - 84, 352 + 7 * fl(t, 9)]; pl = pr = 1; }
    if (vid) { const k = E(c.vidi, c.vidi + 0.2, t); HR = L2(rr, [hx + 60, 262 - 16 * (0.5 + 0.5 * fl(t, 5))], k); }
    if (nije) { HR = [XH + 78, 372 + 5 * fl(t, 6)]; HL = [XH - 78, 372 + 5 * fl(t, 6, 1)]; pl = pr = 1; }
    const kc = cel ? E(LS("e4") + 0.1, LS("e4") + 0.26, t) : 0, ku = hid ? E(c.niko, c.niko + 0.16, t) : vid ? E(c.vidi, c.vidi + 0.2, t) : kc;
    drawArm("dnL", A, HL, 0, { need: 138, palm: pl, elbow: kc > 0.4 ? [XH - 98, 306] : null }); drawArm("dnR", B, HR, 1, { need: 138, palm: pr, elbow: ku > 0.4 ? [XH + 100, 312] : null });
    /* Emir */
    const e = { s: 1.04, noL: 1, noR: 1, bob: 1.4 * fl(t, 2.4) + (izl ? 5 * spring(t, c.izl + 0.1, 24, 6) : 0), mood: opn ? "angry" : tz ? "menace" : cel ? "angry" : gas ? "shock" : izl ? "angry" : "stern", look: tz || gas ? 0 : -6, faceX: tz || gas ? 0 : -6, head: gas ? -5 : opn ? -3 + 2 * fl(t, 3) : cel ? 3 * fl(t, 8) : 1.5 * fl(t, 2), wide: gas ? 1.25 : tz ? 1.06 : 1, pupS: gas ? 0.7 : 1, blink: tz || gas ? 0 : blink(t, 1.2) };
    P2.pose(byId("em"), e); wind("em", t, tz || gas ? 1.5 : 1); const C = shoulder(XE, GY, 1.04, e, 0), D = shoulder(XE, GY, 1.04, e, 1);
    let PL = [XE - 66, 490]; let point = 0;
    if (opn) { PL = L2([XE - 78, 380], [XH + 98, 268], E(-0.25, 0.06, t)); point = 1; }
    if (cel) { PL = [XH + 112, 240 + 4 * fl(t, 10)]; point = 1; }
    if (gas) PL = [XE - 16, 376];
    if (izl) { PL = L2([XE - 60, 400], [XE - 142, 350], E(c.izl, c.izl + 0.14, t, eo)); point = 1; }
    drawArm("emL", C, PL, 0, { need: 150, point, elbow: gas ? [XE - 104, 420] : null });
    const SR = gas ? [XE + 62, 468] : izl ? [XE + 66, 470] : [XE + 74, 420 + 4 * fl(t, 3)]; sci("sce", SR, 24 + 3 * fl(t, 2), opn ? Math.max(0, fl(t, 14)) : 0.15); drawArm("emR", D, SR, 1, { need: 146 }); setA("sceF", "transform", `translate(${f1(SR[0])} ${f1(SR[1])}) rotate(24)`);
  }
  /* a curtain: fixed at the top and at the outer edge, the inner edge breathes */
  function curtain(s, t) {
    const xo = s * 330, b = (y) => 0.5 + 0.5 * Math.sin(t * 2.2 + y * 0.006 + (s > 0 ? 1 : 0)), xi = (y) => s * (122 - 14 * b(y) - Math.max(0, y - 60) * 0.045 * b(y + 80));
    const P = [-200, 60, 220, 400, 560, 900].map((y) => [xi(y), y]); let d = `M${f1(xo)} -300 L${f1(P[0][0])} -300 `;
    for (let i = 0; i < P.length; i++) { const p = P[i], q = P[Math.max(0, i - 1)]; d += i ? `C${f1(q[0])} ${f1((q[1] + p[1]) / 2)} ${f1(p[0])} ${f1((q[1] + p[1]) / 2)} ${f1(p[0])} ${f1(p[1])} ` : `L${f1(p[0])} ${f1(p[1])} `; }
    const k = s < 0 ? "cuL" : "cuR"; setA(k, "d", d + `L${f1(xo)} 900Z`);
    setA(k + "2", "d", [0.3, 0.62].map((u) => { const X = (y) => lerp(xi(y), xo, u); return `M${f1(X(-200))} -200 C${f1(X(0))} 0 ${f1(X(160))} 160 ${f1(X(320))} 320 S${f1(X(620))} 620 ${f1(X(900))} 900`; }).join(" "));
  }
  function poseWin(t) {
    curtain(-1, t); curtain(1, t);
    const b2 = t >= c.bolji, say = said(t, "d4");
    const e = { noL: 1, noR: 1, bob: 1.2 * fl(t, 1.8), mood: b2 ? (t > LE("e7") - 0.1 ? "sad" : "sad") : "stern", look: b2 ? 0 : 4, lookY: b2 ? -3 : -5, faceX: b2 ? 0 : 5, faceY: -2, head: b2 ? -3 + 1.5 * fl(t, 1.6) : 5 + 1.5 * fl(t, 1.5), blink: b2 ? 0 : blink(t, 0.4), wide: b2 ? 1.12 : 1 };
    P2.pose(byId("em2"), e); wind("em2", t, 1.7); const C = shoulder(WXE, GY, 1, e, 0), D = shoulder(WXE, GY, 1, e, 1);
    drawArm("e2L", C, b2 ? [WXE - 10, 398 + 2 * fl(t, 2)] : [WXE - 64, 486], 0, { need: 144, elbow: b2 ? [WXE - 102, 424] : null }); drawArm("e2R", D, [WXE + 72, 480], 1, { need: 138 });
    const d = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.2, 1) + (say ? 2 * Math.abs(fl(t, 9)) : 0), mood: b2 ? "fear" : say ? "innocent" : "fear", look: say ? 0 : 6, lookY: say ? 4 : 0, faceX: 4, head: say ? 5 : 2 * fl(t, 2), blink: blink(t, 0.8), sweat: b2 ? ((t - c.bolji) / 1.3) % 1 : 0 };
    P2.pose(byId("dn2"), d); const A = shoulder(WXD, GY, 1, d, 0), B = shoulder(WXD, GY, 1, d, 1); drawArm("d2L", A, [WXD - 60, 494], 0, { need: 136 }); drawArm("d2R", B, say ? [WXD + 66, 400 + 4 * fl(t, 7)] : [WXD + 58, 494], 1, { need: 136, palm: say });
  }
  function poseCall(t) {
    const sh = t >= LS("e5") - 0.1, e = { s: 1.12, noL: 1, noR: 1, mood: sh ? "innocent" : "smile", look: sh ? 0 : -3, lookY: sh ? 0 : 5, head: sh ? 4 : 2 * fl(t, 2), bob: 1.4 * fl(t, 4) + (sh ? 6 * spring(t, LS("e5"), 20, 5) : 0), blink: blink(t, 0.2) };
    const X = 66, Y = 492; P2.pose(byId("em3"), e); wind("em3", t, 0.8); const C = shoulder(X, Y, 1.12, e, 0), D = shoulder(X, Y, 1.12, e, 1);
    const H = [-58 + 12 * fl(t, 4), 244 + 6 * fl(t, 8)]; setA("clp", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(38) translate(0 -8)`); setA("clpF", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(38)`); drawArm("e3L", C, H, 0, { need: 190, sleeve: 0.4 }); drawArm("e3R", D, sh ? [176, 350] : [124, 372], 1, { need: 180, sleeve: 0.4, palm: sh });
    P2.pose(byId("oc"), { sit: SIT, noL: 1, noR: 1, mood: "closed", head: 2 * fl(t, 1.6), bob: fl(t, 2) });
    const on = ((t - c.p14) % 0.72) < 0.5 ? 1 : 0; setA("p14G", "transform", `translate(${f1(-82 + on * 4 * fl(t, 80))} 446) rotate(${f1(-3 + on * 1.4 * fl(t, 74))})`);
    const n = Math.min(14, 9 + Math.floor(clamp((t - c.p14 - 0.1) / 0.5) * 5.01)), N = byId("p14N"); if (N.textContent !== String(n)) N.textContent = n;
  }
  function poseOut(t) {
    const nb = (q) => { const u = Math.max(0, 1 - Math.abs(t - q) / 0.24); return u * u * (3 - 2 * u); }; setA("nght", "opacity", f2(0.82 * Math.max(nb(c.grow1), nb(c.grow2))));   // two nights go by; the hair changes in the dark
    const sun = E(c.sun, c.sun + 0.2, t); setA("skyB", "opacity", f2(sun)); ["rnB", "rnF"].forEach((id, i) => { setA(id, "opacity", f2((1 - sun) * [0.75, 0.9][i])); setA(id, "transform", `translate(${f1(-((t * 180) % 60))} ${f1(((t * [1500, 1900][i]) % 211) - 400)})`); });
    const g = t >= c.grow1, b = { noL: 1, noR: 1, bob: g ? 8 * spring(t, c.grow1, 22, 6) + 8 * spring(t, c.grow2, 22, 6) : 1.2 * fl(t, 2), mood: !g ? "sad" : t < c.grow2 ? "flat" : "surprised", look: g ? 0 : 0, lookY: g ? -6 : t < c.rain + 0.5 ? 0 : 4, head: g ? 0 : 3 * fl(t, 1.7), blink: g ? 0 : blink(t, 0.1), sweat: 0 };
    ["ds0", "ds1", "ds2"].forEach((id) => P2.pose(byId(id), b));
    const y = 440 + 1.5 * fl(t, 2) - b.bob * 0.6, A = shoulder(0, GY, 1, b, 0), B = shoulder(0, GY, 1, b, 1); setA("box", "transform", `translate(0 ${f1(y)})`); drawArm("dsL", A, [-92, y + 26], 0, { need: 128 }); drawArm("dsR", B, [92, y + 26], 1, { need: 128 });
    setA("dsF1", "transform", `translate(-88 ${f1(y + 26)})`); setA("dsF2", "transform", `translate(88 ${f1(y + 26)}) scale(-1 1)`);
  }
  function poseNew(t) {
    poseClock("nc", -355, -480, 1020 + t / 60);
    const q = clamp((t - c.spin) / 0.4), cs = Math.cos(Math.PI * e3(q)), bk = cs > 0, w = Math.max(0.04, Math.abs(cs)), fr = t >= c.spin + 0.2;
    ["chB", "chF"].forEach((id) => { setA(id, "transform", `scale(${f2(fr ? w : 0.04)} 1)`); setA(id, "opacity", fr ? 1 : 0); }); setA("chK", "transform", `scale(${f2(w)} 1)`);
    P2.pose(byId("emK"), { on: !fr, sit: SIT, sx: w, noL: 1, noR: 1, head: 2 * fl(t, 2) });
    const n2 = t >= c.niko2, vr = t >= c.vrati, aj = t >= c.aja, caught = t >= c.mstop3 && !n2;
    const e = { on: fr, sit: SIT, sx: w, noL: 1, noR: 1, bob: 1.2 * fl(t, 2), mood: t < c.mstop3 ? "happy" : caught ? "shock" : aj ? "innocent" : vr ? "sad" : t < LS("e10") - 0.1 ? "innocent" : t < c.slob ? "fear" : t < LS("e11") + 0.7 ? "innocent" : "innocent", look: aj ? (t >= c.look3 ? 5 : -6) : vr ? -6 : n2 ? (t < LE("e9") + 0.1 ? 6 : t < c.slob ? 0 : -5) : -6, lookY: aj && t >= c.look3 ? -6 : t >= c.slob && !vr ? 4 : 0, faceX: vr || t >= c.slob ? -5 : 0, head: vr ? -4 : 2 * fl(t, 1.9), wide: caught ? 1.28 : vr ? 1.12 : 1, pupS: caught ? 0.65 : 1, blink: caught || vr ? 0 : blink(t, 0.5), sweat: n2 && !vr ? ((t - c.niko2) / 1.2) % 1 : 0 };
    P2.pose(byId("emS"), e); if (fr) wind("emS", t, vr ? 1.5 : 0.25); setA("cape", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
    /* Tarik */
    const a = { s: TS, noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1) + (aj ? 6 * spring(t, c.aja, 20, 6) : 0), mood: aj ? (t >= c.look3 ? "sad" : "innocent") : vr ? "flat" : caught ? "innocent" : t >= c.slob ? (t > LS("e11") + 0.35 ? "grin" : "innocent") : n2 ? "flat" : "smile", look: aj || (t >= c.slob && !vr) ? 0 : caught ? -6 : vr ? -5 : -3, lookY: aj || (t >= c.slob && !vr) ? 0 : caught ? 3 : 5, head: aj ? 4 : 2 * fl(t, 1.8), wide: caught || aj ? 1.12 : 1, blink: caught || aj ? 0 : blink(t, 0.9) };
    P2.pose(byId("tarB"), a); const L = shoulder(TX, TY, TS, a, 0), R = shoulder(TX, TY, TS, a, 1), stop = t >= c.mstop3;
    const HL = aj ? [-66, 286] : [-70 + (stop ? 0 : 10 * fl(t, 9)), 246 + (stop ? 0 : 6 * fl(t, 9))]; sci("sci", HL, aj ? -8 : 52, stop ? 0.5 : Math.max(0, fl(t, 22))); drawArm("taL", L, HL, 0, { need: 180, sleeve: 0.4 });
    const HR = aj ? [166, 300] : [98, 270 + (stop ? 0 : 8 * fl(t, 7))]; setA("cmb", "transform", `translate(${f1(HR[0] - (aj ? 0 : 10))} ${f1(HR[1] - 12)}) rotate(${aj ? -60 : -70})`); drawArm("taR", R, HR, 1, { need: 176, sleeve: 0.4 });
    /* him, coming in */
    const en = E(c.nova, c.nova + 0.42, t, eo), wk = en < 1 ? fl(t, 15) : 0, ty = t >= c.mstop3 && t < c.niko2, hurt = t >= c.slob && !vr;
    const d = { x: lerp(-150, 0, en), noL: 1, noR: 1, legL: 12 * wk, legR: -12 * wk, bob: 5 * Math.abs(wk) + 1.2 * fl(t, 2.2), mood: t < c.spin + 0.2 ? "grin" : ty ? (t < c.ty1 ? "surprised" : "shock") : aj ? (t >= c.look3 ? "innocent" : "smile") : vr ? (t > LS("e12") + 1 ? "smile" : "sad") : "sad", look: ty && t >= c.ty1 ? 0 : aj && t >= c.look3 ? 6 : 6, lookY: aj && t >= c.look3 ? -5 : 2, faceX: ty && t >= c.ty1 ? 0 : 6, head: vr ? 4 : 2 * fl(t, 2), wide: ty ? 1.22 : 1, pupS: ty ? 0.75 : 1, blink: ty || aj ? 0 : blink(t, 0.6) };
    P2.pose(byId("dk"), d); const A = shoulder(NX, DY, 1, d, 0), B = shoulder(NX, DY, 1, d, 1), hi = t < c.spin + 0.1, kv = vr ? E(c.vrati + 0.1, c.vrati + 0.4, t) : 0, JX = NX + 82, JY = 478;
    drawArm("dkL", A, [NX + d.x - 60, 514], 0, { need: 136 }); drawArm("dkR", B, hi ? [NX + d.x + 84, 356 + 9 * fl(t, 10)] : ty ? L2([NX + 60, 512], [NX + 92, 330], E(c.ty1 - 0.1, c.ty1 + 0.1, t)) : L2([NX + 60, 512], [JX, JY], kv), 1, { need: 138, palm: hi, point: ty && t >= c.ty1 });
    /* a hand comes out from under the cape */
    setA("emHand", "opacity", kv > 0.02 ? 1 : 0); if (kv > 0.02) drawArm("emH", [-84, 494], L2([-88, 494], [JX + 2, JY - 10 + 2 * fl(t, 4)], kv), 1, { need: 40, sleeve: 0.45 });
  }
