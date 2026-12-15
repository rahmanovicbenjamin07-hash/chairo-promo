  /* ================= THE SHOP: one frame ================= */
  const frozen = (t) => t >= c.frz && t < c.fix;
  function poseShop(tReal) {
    const t = frozen(tReal) ? c.frz : tReal;               // everything stops; the camera alone keeps creeping in
    const back = t >= c.fix;
    /* ---- Miro ---- */
    const st = { s: ZS, headS: 0.82, noL: 1, noR: 1, mood: "smile", look: -2, lookY: 6, faceY: 5, faceX: -2, bob: 1.6 * Math.sin(t * 1.9), head: 1.2 * Math.sin(t * 1.2), blink: blink(t, 2.1), x: 0, y: 0 };
    if (t < c.q) { /* cutting */ }
    else if (t < c.know) Object.assign(st, { mood: "smile", look: t < c.desc ? -1 : -5, head: -4 });
    else if (t < c.hush) { const k = E(c.know + 0.18, c.know + 0.34, t); Object.assign(st, { mood: "fear", wide: 1.2, look: lerp(-8, 0, k * (t > c.know + 0.45 ? 1 : 0)), lookY: lerp(2, 6, k), faceX: -8, head: -5, blink: 0, sweat: clamp((t - c.know) / 1.1) }); }
    else if (t < c.best + 0.3) Object.assign(st, { mood: "fear", wide: 1.1, look: Math.sin((t - c.hush) * 6) > 0 ? -8 : 0, lookY: 4, faceX: -3, head: 2 * Math.sin(t * 6), blink: 0 });
    else if (t < c.peek + 0.1) { const s = Math.sin((t - c.best) * 14); Object.assign(st, { mood: "fearD", wide: 1.2, look: 0, lookY: 4, faceX: 9 * s, head: 5 * s, blink: 0, sweat: clamp((t - c.best - 0.2) / 1.3) }); }
    else if (t < c.name + 0.3) Object.assign(st, { mood: "fear", wide: 1.22, look: -7, lookY: 4, faceY: 5, head: 0.6 * Math.sin(t * 22), blink: 0, pupS: 0.8 });
    else if (t < c.bat) Object.assign(st, { mood: "dead", blink: 1, head: 2.5 * Math.sin(t * 9), headY: 5 });
    else if (!back) Object.assign(st, { mood: "fear", wide: 1.16, look: -6, lookY: 5, head: 3, headY: 3, blink: 0 });
    else Object.assign(st, { mood: "cheer", head: 2 * Math.sin(t * 3) });
    P2.pose(byId("miro"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1);

    /* ---- the guy ---- */
    const g = { sit: SIT - 10, headS: 0.8, noL: 1, noR: 1, bob: 1.4 * Math.sin(t * 2.3), head: 1.6 * Math.sin(t * 1.5), mood: "smile", look: 0, lookY: 0, blink: blink(t, 0.4) };
    const talk = (id, a = 3, f = 10) => (inW(t, LS(id), LE(id)) ? a * Math.sin((t - LS(id)) * f) : 0);
    if (t < c.secret) Object.assign(g, { mood: t < 1.0 ? "smile" : "grin", lookY: t < 1.0 ? -6 : 0, head: talk("g1", 4, 8), bob: 3 * Math.abs(Math.sin(t * 8)) });
    else if (t < c.q) { const k = E(c.secret, c.secret + 0.16, t); Object.assign(g, { mood: "smirk", look: -7 * Math.sin((t - c.secret) * 6.5), head: -5 * k, headY: 5 * k, blink: 0 }); }
    else if (t < c.desc) Object.assign(g, { mood: "innocent", look: 3, lookY: -6, head: 3 });
    else if (t < c.best) Object.assign(g, { mood: t < c.know ? "smirk" : "innocent", lookY: t > c.hush ? -6 : 0, look: t > c.hush ? 3 : 0, head: talk("g2", 4, 9) });
    else if (t < c.said) { const k = E(c.best, c.best + 0.18, t, (x) => backO(x, 1.6)); Object.assign(g, { mood: "grin", wide: 1.1, head: 5 * Math.sin((t - c.best) * 8), bob: 8 * k + 3 * Math.sin(t * 9), headY: 3, blink: 0 }); }
    else if (t < c.f1) Object.assign(g, { mood: t < c.peek ? "grin" : "happy", head: 6 * Math.sin((t - c.said) * 7), bob: 5 * Math.abs(Math.sin((t - c.said) * 9)) });
    else if (t < c.name) Object.assign(g, { mood: "happy", head: -6 + 5 * Math.sin(t * 13), headY: 4 * Math.abs(Math.sin(t * 15)), bob: 7 * Math.abs(Math.sin(t * 14)) });
    else if (t < c.maja) Object.assign(g, { mood: "smile", look: -5, head: -4 });
    else if (t < c.rev) { const k = E(c.maja, c.maja + 0.3, t); Object.assign(g, { mood: "cheer", head: 9 * k, headY: 4 * k, bob: 2 * Math.sin(t * 3) }); }
    else if (t < c.look) Object.assign(g, { mood: "smile", look: -6 });
    else if (!back) { const k = E(c.look + 0.04, c.look + 0.22, t, eo); Object.assign(g, { mood: "fearD", wide: 1 + 0.32 * k, pupS: lerp(1, 0.5, k), look: -8, lookY: 1, faceX: -8 * k, head: 5 * k + 0.6 * Math.sin(t * 30), bob: 6 * k, blink: 0, sweat: t > c.look + 0.1 ? 0.35 : 0 }); }
    else Object.assign(g, { mood: t < c.slide ? "smile" : "cheer", look: 0, lookY: 0, head: 3 * Math.sin(t * 3.4) });
    P2.pose(byId("guy"), g);
    setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2) - 0.6 * Math.max(0, g.bob))})`);

    /* ---- the father ---- */
    poseDad(t);

    /* ---- Miro's hands ---- */
    const off = [st.x, st.y], work = t < c.know - 0.02 || back;
    const RR = drawKenArm("kR", "hR", SR, 1, t, off), RL = drawKenArm("kL", "hL", SL, 0, t, off), T = (R, ex = "") => `translate(${f1(R.W[0])} ${f1(R.W[1])}) rotate(${f1(R.a)}) ${ex}`;
    setA("comb", "opacity", work ? 1 : 0); setA("comb", "transform", T(RR, "scale(.72) translate(3 -78)"));
    setA("sciss", "opacity", work ? 1 : 0); setA("sciss", "transform", T(RL, "scale(.82) translate(0 -50)"));
    { const s = byId("sciss"), a = t < c.q || inW(t, c.desc + 0.3, c.know) || back ? 9 + 9 * Math.sin(t * 16) : 7; s.querySelector(".b1").setAttribute("transform", `rotate(${f1(-a)})`); s.querySelector(".b2").setAttribute("transform", `rotate(${f1(a)})`); }
    /* little locks fall while he cuts */
    for (let i = 0; i < 10; i++) { const on = t < c.q || inW(t, c.desc + 0.5, c.know) || back, u = ((t * 0.9 + i / 10) % 1 + 1) % 1; setA(`fh${i}`, "opacity", on && u < 0.75 && i % 3 === 0 ? 1 : 0); if (on) setA(`fh${i}`, "transform", `translate(${f1(-128 - 46 * u * (1 + (i % 4) * 0.3))} ${f1(300 + 330 * u * u)}) rotate(${f1(i * 50 + 300 * u)})`); }

    /* ---- each of them gets a time (after the freeze) ---- */
    const pop = (id, t0, x, y, ex = 0, z = 0.84) => { const k = E(t0, t0 + 0.22, t, (q) => backO(q, 2)), on = t >= t0; setA(id, "opacity", on ? 1 : 0); if (on) setA(id, "transform", `translate(${f1(x + ex)} ${f1(y + 2 * Math.sin(t * 3))}) scale(${Math.max(0.01, z * k).toFixed(3)})`); };
    pop("tgG", c.fix + 0.04, 0, 190); pop("tgD", c.fix + 0.2, HX, 210, 0, 1.06);
    poseClock("ck", CK.x, CK.y, 17 * 60 + 4);
    { const u = t < c.fix ? t : t - (c.fix - c.frz), y = f1(-((u * 46) % PLP)); setA("plA", "transform", `translate(0 ${y})`); setA("plB", "transform", `translate(0 ${y})`); }
  }

  const HITS = () => [c.t1, c.t2, c.t3, c.frz];             // the bat lands in his palm
  function poseDad(t) {
    const back = t >= c.fix, gone = E(c.slide, c.slide + 0.24, t, ei), spr = (t0, f, d) => spring(t, t0, f, d);
    /* the paper: py = its middle. Up = his whole head is behind it */
    const PSC = 0.66, UP = 420, BALD = 468, EYES = 513, LAPP = 600;   // v5 (owner): a smaller newspaper, just enough to hide his head
    const kB = E(c.bald - 0.04, c.bald + 0.34, t), kP = E(c.peek - 0.04, c.peek + 0.3, t), kN = E(c.all, c.all + 0.2, t), kD = back ? 1 : E(c.down, c.down + 0.34, t);
    const batOn = t >= c.down && !back, side = batOn ? kD : 0;      // v7 (owner): he lays the paper beside him and gets the bat
    let py = lerp(UP, BALD, kB); py = lerp(py, EYES, kP * (1 - 0.0 * kN)); if (back) py = LAPP;
    py += 1.6 * Math.sin(t * 1.7);
    const shake = t > c.name && t < c.down ? 0.8 * Math.sin(t * 40) : 0;
    const sX = lerp(0.94 * PSC, 0.5, side), sY = lerp(PSC * lerp(1, 0.64, back ? 1 : 0), 0.15, side), rot = 1.2 * Math.sin(t * 1.3) * (1 - side) - 4 * side;
    py = lerp(py, 574, side) - 26 * Math.sin(Math.PI * side);
    const px = HX + shake - 116 * side;
    /* the man */
    const d = { sit: SIT, headS: 0.8, noL: 1, noR: 1, faceY: 19, bob: 1 * Math.sin(t * 1.4), head: 0.8 * Math.sin(t * 1.1), headY: 0, mood: "stern", look: 0, lookY: 5, blink: blink(t, 1.2), stSX: 0.55 };
    if (t >= c.brk) { d.stSX = lerp(0.55, 1.14, E(c.brk, c.brk + 0.5, t, (x) => backO(x, 2.2))); d.stR = 4 * spr(c.brk, 18, 4); }
    if (t >= c.bald && t < c.brk) d.headY = -5 * Math.exp(-(t - c.bald) * 6) * Math.abs(Math.cos((t - c.bald) * 16));
    if (t >= c.turn && t < c.peek) d.head = 2 * Math.sin((t - c.turn) * 9) * Math.exp(-(t - c.turn) * 3);
    if (t >= c.peek) { const ey = E(c.f1 - 0.26, c.f1 - 0.12, t); Object.assign(d, { mood: t < c.f1 - 0.2 ? "surprised" : "menace", wide: t < c.f1 - 0.2 ? 1.14 : 1, look: lerp(0, 8, ey), lookY: lerp(-2, 0, ey), faceY: 19 * (1 - kP), blink: inW(t, c.peek + 0.3, c.peek + 0.37) ? 1 : 0, head: 0 }); if (inW(t, LS("f1"), LE("f1"))) d.stR = 3 * Math.sin((t - LS("f1")) * 16); if (inW(t, LS("f2"), LE("f2"))) d.stR = 3 * Math.sin((t - LS("f2")) * 16); }
    if (t >= c.down) { const k = E(c.down + 0.1, c.down + 0.4, t); Object.assign(d, { mood: "menace", look: 8, lookY: 0, faceX: 7 * k, head: 4 * k, stR: 0, stSX: 1.14, bob: -2.2 * HITS().reduce((q, h) => q + (t >= h ? Math.exp(-(t - h) * 14) : 0), 0) }); if (inW(t, LS("f2"), LE("f2"))) d.stR = 3 * Math.sin((t - LS("f2")) * 16); if (inW(t, LS("f3"), LE("f3"))) { d.stR = 3.5 * Math.sin((t - LS("f3")) * 15); } }
    if (back) Object.assign(d, { mood: "smile", look: 6, faceX: 4, head: 2, stR: 2 * Math.sin(t * 8), lookY: 0, on: gone < 1, s: Math.max(0.01, 1 - gone), y: -60 * gone });
    P2.pose(byId("dad"), d);
    { const k = Math.max(0.01, 1 - gone); ["dLap", "dFin"].forEach((q) => { setA(q, "transform", `translate(${HX} 580) scale(${k.toFixed(3)}) translate(${-HX} -580)`); setA(q, "opacity", gone < 1 ? 1 : 0); }); }
    /* he is gone: the paper stays on the empty chair */
    const left = E(c.slide + 0.08, c.slide + 0.34, t, (x) => backO(x, 0.6)); py = lerp(py, 560, left);
    /* the paper + the hands on its edges */
    setA("pap", "transform", `translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)}) scale(${lerp(sX, 0.56, left).toFixed(3)} ${lerp(sY, 0.16, left).toFixed(3)})`);
    const u = clamp((t - c.turn) / 0.42), on = u > 0 && u < 1; setA("page", "opacity", on ? 1 : 0); if (on) setA("page", "transform", `scale(${Math.cos(Math.PI * e3(u)).toFixed(3)} ${(1 + 0.06 * Math.sin(Math.PI * u)).toFixed(3)})`);
    const hy = py + lerp(46 * PSC, 12, batOn ? kD : back ? 1 : 0), hw = PW * sX - 4, d0 = Object.assign({}, d, { x: 0, y: 0 });
    const A = shoulder(HX, DY, 1, d0, 0), B = shoulder(HX, DY, 1, d0, 1); let hL = [px - hw, hy], hR = [px + hw - (on ? 60 * Math.sin(Math.PI * u) : 0), hy - (on ? 26 * Math.sin(Math.PI * u) : 0)];
    /* the bat: the hand goes into the pocket, pulls it out (it never fitted in there), one turn over the head, then taps into the other palm, the last one on the freeze */
    setA("dBat", "opacity", batOn ? 1 : 0);
    let eR = null;
    if (batOn) {
      const PK = [HX + 32, 550], TOPP = [HX + 62, 340], RG = [HX + 66, 582], RA = -74, PALMW = [HX - 46, 574], AMP = 25;
      const REST = [HX + 40, 556], RESTL = [HX - 40, 556], kp = E(c.down + 0.1, c.down + 0.4, t), kq = E(c.pock - 0.12, c.pock, t), ku = E(c.bat, c.swing - 0.04, t, eo), ks = E(c.swing, c.t1, t, (x) => x * x * (3 - 2 * x));
      let lift = 0; const H = HITS(); for (let i = 1; i < H.length; i++) if (t >= H[i - 1] && t < H[i]) lift = E(Math.max(H[i - 1] + 0.06, H[i] - 0.36), H[i] - 0.1, t, eo) * (1 - E(H[i] - 0.1, H[i], t, ei));
      const hit = H.reduce((q, h) => q + (t >= h ? Math.exp(-(t - h) * 13) * Math.cos((t - h) * 30) : 0), 0);
      let G = L2(L2(PK, TOPP, ku), RG, ks); if (t < c.bat) G = [PK[0] + 2.5 * Math.sin(t * 45), PK[1] + 2 * Math.sin(t * 38)];
      const ba = lerp(180, RA, ks) + AMP * lift + (ks >= 1 ? 1.6 * hit : 0), fa = lerp(0, RA, ks) + AMP * lift, w = fa * Math.PI / 180, SC = 0.7;
      setA("bat", "transform", `translate(${f1(G[0])} ${f1(G[1])}) rotate(${f1(ba)})`); setA("bat", "opacity", t >= c.bat ? 1 : 0);
      if (t < c.swing) setA("batW", "clip-path", "url(#batC)"); else byId("batW").removeAttribute("clip-path");
      const W = [G[0] - 23 * SC * Math.sin(w), G[1] + 23 * SC * Math.cos(w)];
      hR = t < c.bat ? L2(L2(hR, REST, kp), PK, kq) : W;
      setHand("bF", "grip", W, fa, 0); setA("bF", "transform", `translate(${f1(W[0])} ${f1(W[1])}) rotate(${f1(fa)}) scale(${SC})`); setA("bF", "opacity", t >= c.bat + 0.03 || (t >= c.down + 0.24 && t < c.pock - 0.02) ? 1 : 0);
      if (t < c.bat) { setHand("bF", "flat", hR, 172, 0); setA("bF", "transform", `translate(${f1(hR[0])} ${f1(hR[1])}) rotate(172) scale(${-SC} ${SC})`); }   // waiting: the hand lies on his knee
      const kl = E(c.down + 0.36, c.down + 0.64, t), km = E(c.bat, c.t1 - 0.1, t), Lw = [PALMW[0], PALMW[1] + 5 * hit * (t >= c.t1 ? 1 : 0)]; hL = L2(L2(hL, RESTL, kl), Lw, km);
      setHand("bP", km > 0.5 ? "open" : "flat", hL, 0, 0); setA("bP", "transform", `translate(${f1(hL[0])} ${f1(hL[1])}) rotate(${f1(lerp(-172, -16, km))}) scale(${SC})`); setA("bP", "opacity", kl > 0.25 ? 1 : 0);
      setA("pkt", "opacity", t >= c.pock - 0.06 && t < c.swing ? 1 : 0);
      eR = (S0, D) => L2(D, [(S0[0] + W[0]) / 2 + 38, (S0[1] + W[1]) / 2 + 14], clamp((S0[1] + 20 - W[1]) / 70));
      setA("fR", "opacity", t < c.down + 0.1 ? 1 : 0); setA("fL", "opacity", kl > 0.25 ? 0 : 1);
    } else { setA("fR", "opacity", 1); setA("fL", "opacity", 1); }
    /* his forehead: a fixed shine + a slow sweep of light when it comes up, and once more in the close-up */
    { const b = byId("dad"), sh = b.querySelector(".shS"), bd = b.querySelector(".shB"), sw = [c.bald + 0.16, c.eyes + 0.42].find((q) => t >= q && t < q + 0.62);
      const k = 1 + 0.28 * Math.max(0, Math.sin(Math.PI * clamp((t - c.bald - 0.1) / 0.7))); sh.setAttribute("transform", `translate(62 66) scale(${k.toFixed(3)}) translate(-62 -66)`);
      bd.setAttribute("opacity", sw === undefined ? 0 : 1); if (sw !== undefined) bd.setAttribute("transform", `translate(${f1(lerp(0, 190, sm(sw, sw + 0.62, t)))} 0)`); }
    /* v6: the elbows hang beside his body (no wings); when the hands are low the arm is almost straight */
    const elb = (S0, H, sd) => L2([S0[0] + sd * 22, S0[1] + 66], [(S0[0] + H[0]) / 2 + sd * 12, (S0[1] + H[1]) / 2], clamp((H[1] - S0[1] - 50) / 60));
    drawArm("aL", A, hL, 0, { elbow: elb(A, hL, -1) }); drawArm("aR", B, hR, 1, { elbow: eR ? eR(B, elb(B, hR, 1)) : elb(B, hR, 1) });
    setA("fL", "transform", `translate(${f1(hL[0])} ${f1(hL[1])}) rotate(${f1(rot)})`); setA("fR", "transform", `translate(${f1(hR[0])} ${f1(hR[1])}) rotate(${f1(rot)})`);
  }
