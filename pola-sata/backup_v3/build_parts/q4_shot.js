  /* ================= the page camera: at(panel, local x, local y, zoom) ================= */
  const at = (p, x, y, k, r = 0) => cam(PN[p].x + x, PN[p].y + y + (k > 2.6 ? PN[p].oy || 0 : 0), k, r);   // a push-in aims at the drawing, a wide shot at the frame
  const SH = {
    a0: at("A", 6, 4, 2.2, -0.6), a0b: at("A", 10, 0, 2.34, 0), a1: at("A", 62, 6, 2.85, 0.6), a1b: at("A", 66, 4, 3.0, 0.4), a2: at("A", 150, -300, 4.7, 2.2), a2b: at("A", 150, -304, 5.3, 2.6),
    b0: at("B", -206, 34, 3.05, -0.8), b1: at("B", 196, 34, 3.05, 0.8),
    c0: at("C", 0, 16, 1.78, 0.5), c1: at("C", 14, 44, 1.88, 0), d0: at("D", 0, -6, 1.76, -0.5), d1: at("D", 0, 4, 1.84, 0),
    e0: at("E", 4, 0, 2.2, 0.5), e1: at("E", 92, 30, 3.2, 0), e1b: at("E", 92, 32, 3.7, 0), e2: at("E", 40, -20, 2.24, 0), e2b: at("E", 20, -10, 2.36, 0),
    f0: at("F", 8, 10, 2.02, -0.5), f1: at("F", 10, 20, 2.16, 0), e3: at("E", -6, 6, 2.3, 0.4), e3b: at("E", -10, 10, 2.44, 0.2),
    h0: at("H", 4, 0, 2.02, 0.5), h1: at("H", 8, 10, 2.2, 0),
    i0: at("I", 4, 0, 2.16, -0.5), i0b: at("I", 8, 0, 2.28, 0), i1: at("I", 150, -304, 4.6, 2), i2: at("I", -6, 4, 2.3, 0), i2b: at("I", 0, 2, 2.46, 0), i3: at("I", 8, 2, 2.34, 0), i3b: at("I", 22, -4, 2.5, 0), i4: at("I", 92, 6, 3.4, 0),
    pg: cam((PAGE.x0 + PAGE.x1) / 2, (PAGE.y0 + PAGE.y1) / 2, 0.52, -1.2), pgb: cam((PAGE.x0 + PAGE.x1) / 2, (PAGE.y0 + PAGE.y1) / 2, 0.545, -0.8),
  };
  let camNow = cam(0, 0, 2);
  /* between panels the camera pulls back a little on the way (you see the gutter and both frames), then lands */
  const fly = (A, B, q) => { const M = mixC(A, B, q), kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z), k = lerp(kA, kB, q) * (1 - 0.2 * Math.sin(Math.PI * q)); M.z = 1000 - 1000 / k; return M; };
  const mk = (A, B, q) => { const M = mixC(A, B, q), kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); M.z = 1000 - 1000 / Math.exp(lerp(Math.log(kA), Math.log(kB), q)); return M; };
  const FLY = [];
  function shot(t) {
    const hold = (A, B, a, b) => mixC(A, B, sm(a, b, t));
    /* [start, end, first framing, last framing, how we get in: "fly" / "push" / "cut", how long] */
    const S = [
      [0, c.him, SH.a0, SH.a0b], [c.him, c.clk, SH.a1, SH.a1b, "push", 0.24], [c.clk, c.pB, SH.a2, SH.a2b, "push", 0.22],
      [c.pB, c.pC, SH.b0, SH.b1, "fly", 0.36], [c.pC, c.pD, SH.c0, SH.c1, "fly", 0.36], [c.pD, c.pE, SH.d0, SH.d1, "fly", 0.36],
      [c.pE, c.mstop + 0.1, SH.e0, SH.e0, "fly", 0.4], [c.mstop + 0.1, c.capOff, SH.e1, SH.e1b, "push", 0.5], [c.capOff, c.pF, SH.e2, SH.e2b, "push", 0.12],
      [c.pF, c.pE2, SH.f0, SH.f1, "fly", 0.34], [c.pE2, c.pH, SH.e3, SH.e3b, "fly", 0.34], [c.pH, c.pI, SH.h0, SH.h1, "fly", 0.4],
      [c.pI, c.clk2, SH.i0, SH.i0b, "fly", 0.36], [c.clk2, c.her2, SH.i1, SH.i1, "push", 0.2], [c.her2, c.lamp2, SH.i2, SH.i2b, "push", 0.22], [c.lamp2, c.lookUs, SH.i3, SH.i3b, "push", 0.12],
      [c.lookUs, c.page, SH.i4, SH.i4, "push", 0.26], [c.page, 1e9, SH.pg, SH.pgb, "push", 0.62],
    ];
    let i = 0; while (i < S.length - 1 && t >= S[i + 1][0]) i++;
    const [a, b, A, B, how, d] = S[i]; let C0;
    if (A === SH.b0) C0 = mixC(A, B, E(c.panB, c.panB2, t, (x) => x * x * (3 - 2 * x)));
    else C0 = hold(A, B, a, Math.min(b, DUR));
    if (how) { const q = e3(clamp((t - a) / d)); if (q < 1) { const P = S[i - 1][3]; C0 = how === "fly" ? fly(P, C0, q) : mk(P, C0, q); } }
    C0 = jolt(jolt(jolt(C0, t, c.lamp, 0.8), t, c.shutF, 1.3), t, c.lamp2, 1.2);
    return { C: t >= c.page ? C0 : drift(C0, t, 0.3) };
  }

  /* ================= the page + the frames ================= */
  let over, pageEl, frames; const PANELS = {};
  function panel(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `pn-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z }; });
    stage.insertBefore(el, frames); PANELS[name] = { el, L, P: PN[name], vis: false };
  }
  let stage;
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter>
      <filter id="ink" x="-60%" y="-30%" width="220%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="inkg" x="-5%" y="-5%" width="110%" height="110%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg><div id="stg" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px"></div>`;
    stage = byId("stg");
    pageEl = document.createElement("div"); pageEl.className = "layer";
    pageEl.innerHTML = svgAt(PAGE.x0 - 1500, PAGE.y0 - 1500, PAGE.x1 - PAGE.x0 + 3000, PAGE.y1 - PAGE.y0 + 3000, rect(PAGE.x0 - 1500, PAGE.y0 - 1500, PAGE.x1 - PAGE.x0 + 3000, PAGE.y1 - PAGE.y0 + 3000, "#F6E7C4") + `<defs><pattern id="pdots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.4" fill="#E9D3A0"/><circle cx="19" cy="19" r="3.4" fill="#E9D3A0"/></pattern></defs>` + rect(PAGE.x0 - 1500, PAGE.y0 - 1500, PAGE.x1 - PAGE.x0 + 3000, PAGE.y1 - PAGE.y0 + 3000, "url(#pdots)"));
    stage.appendChild(pageEl);
    frames = document.createElementNS("http://www.w3.org/2000/svg", "svg"); frames.setAttribute("width", 1080); frames.setAttribute("height", 1920); frames.setAttribute("style", "position:absolute;left:0;top:0;overflow:visible");
    frames.innerHTML = Object.keys(PN).map((n) => `<polygon id="fr-${n}" fill="none" stroke="${INK}" stroke-linejoin="round"/>`).join(""); stage.appendChild(frames);
    over = document.createElement("div"); over.className = "layer"; stage.appendChild(over);
    buildPanels();
  }
  let lastBlur = "", lastCam = null;
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C, k0 = 1000 / (1000 - C0.z); camNow = C0;
    const rt = `rotate(${C0.r.toFixed(3)}deg)`; if (stage.__rt !== rt) { stage.style.transform = rt; stage.__rt = rt; }
    const pt = `translate(${(540 - k0 * C0.x).toFixed(2)}px,${(960 - k0 * C0.y).toFixed(2)}px) scale(${k0.toFixed(5)})`;
    for (const e of [pageEl, over]) if (e.__t !== pt) { e.style.transform = pt; e.__t = pt; }
    for (const n in PANELS) {
      const q = PANELS[n], P = q.P, X = 540 + k0 * (P.x - C0.x), Y = 960 + k0 * (P.y - C0.y), hw = k0 * P.w / 2, hh = k0 * P.h / 2, v = X + hw > -60 && X - hw < 1140 && Y + hh > -60 && Y - hh < 1980, fr = byId(`fr-${n}`);
      if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; fr.style.display = v ? "inline" : "none"; q.vis = v; }
      if (!v) continue;
      const j = P.j, pts = [[X - hw + k0 * j[0], Y - hh + k0 * j[1]], [X + hw + k0 * j[2], Y - hh + k0 * j[3]], [X + hw + k0 * j[4], Y + hh + k0 * j[5]], [X - hw + k0 * j[6], Y + hh + k0 * j[7]]];
      q.el.style.clipPath = `polygon(${pts.map(([a, b]) => `${a.toFixed(1)}px ${b.toFixed(1)}px`).join(",")})`;
      fr.setAttribute("points", pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ")); fr.setAttribute("stroke-width", f1(Math.max(3, 7 * k0)));
      /* the depth inside a panel: local camera = page camera − panel centre. Far out (the whole page) the panels are flat prints */
      const lx = C0.x - P.x, ly = C0.y - P.y - (P.oy || 0), Oy = Y + k0 * (P.oy || 0), flat = clamp((1.5 - k0) / 0.5);
      for (const L of q.L) {
        const kd = 1000 / Math.max(160, L.Z - C0.z), kl = lerp(kd, k0, flat), qx = lerp(1, 0.3, flat), cx = X - k0 * 0, tx = X + (540 + kl * (0 - lx) - X) * qx, ty = Oy + (960 - kl * ly - Oy) * qx; void cx;
        const tr = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${kl.toFixed(5)})`; if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      POSE[n](t);
    }
    poseWords(t); bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const vx = Math.abs(C0.x - p.C.x) * k0, vy = Math.abs(C0.y - p.C.y) * k0, jol = [c.lamp, c.shutF, c.lamp2].some((q) => t >= q && t < q + 0.3) || inW(t, c.capOff, c.capOff + 0.14);
    const bx = !jol && vx > 45 ? Math.min(16, (vx - 45) * 0.12) : 0, by = !jol && vy > 45 ? Math.min(16, (vy - 45) * 0.12) : 0, bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); stage.style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES ================= */
  const hd = (p, x, y) => () => ({ Zl: 1000, x: PN[p].x + x, y: PN[p].y + (PN[p].oy || 0) + y });
  const HEAD = {
    As: hd("A", SA.x, SA.y - 408), Am: hd("A", MZ.x, MZ.y - 444), Bm: hd("B", MB, BY - 432 * 0.66 - 14), Cm: hd("C", CM.x, CM.y - 440), Dm: hd("D", DM.x, DM.y - 446),
    Es: hd("E", SA.x, SA.y - 408), Em: hd("E", MZ.x, MZ.y - 444), Fm: hd("F", FM.x, FM.y - 456), Hk: hd("H", HX, HY - 400 * HS), Is: hd("I", SA.x, SA.y - 408), Im: hd("I", MZ.x, MZ.y - 400),
  };
  const g = 0.07;
  const BUBS = [
    { who: "As", a: 0, b: c.him - 0.01, lines: ["Rekao si", "pola sata!"], at: 0.5 },
    { who: "Am", a: LS("m1") - 0.05, b: c.clk - 0.01, lines: ["Bio sam", "kod frizera."], at: LS("m1") + 0.5 },
    { who: "up", a: c.clk + 0.2, b: c.pB + 0.06, lines: ["Pet sati", "kod frizera?!"], Tp: 1330 },
    { who: "up", a: LS("m2") - 0.05, b: c.pC + 0.02, lines: ["Ispred mene", "šest ljudi."], Tp: 214 },
    { who: "up", a: LS("m3") - 0.05, b: wT("m3", "sa") - 0.04, lines: ["Onda uđe čovjek"], Tp: 214 },
    { who: "up", a: wT("m3", "sa") - 0.04, b: c.pD + 0.02, lines: ["sa tri sina."], Tp: 214 },
    { who: "up", a: LS("m4") - 0.05, b: c.pE + 0.06, lines: ["Onda majstor", "ode na ručak."], Tp: 206 },
    { who: "Es", a: LS("s3") - 0.05, b: c.mstop + 0.2, lines: ["Skini kapu."], at: LE("s3") },
    { who: "Es", a: LS("s4") - 0.05, b: c.pF + 0.04, lines: ["Pa ti se nisi", "ni ošišao!"], at: LS("s4") + 0.6 },
    { who: "up", a: LS("m5") - 0.05, b: c.pE2 + 0.02, lines: ["Nisam došao", "na red."], Tp: 206 },
    { who: "Es", a: LS("s5") - 0.05, b: c.phIn + 0.02, lines: ["Daj taj telefon."], at: LE("s5") },
    { who: "Hk", a: LS("k1") - 0.05, b: c.cutH + 0.04, lines: ["Mirza? Izvoli!"], at: LE("k1") },
    { who: "Im", a: LS("m6") - 0.05, b: c.clk2 + 0.02, lines: ["Evo me!"], at: LE("m6") },
    { who: "Is", a: LS("s7") - 0.05, b: LS("m7") - g, lines: ["Već?!"], at: LE("s7") },
    { who: "Im", a: LS("m7") - 0.05, b: c.lamp2 - 0.01, lines: ["Rekao sam", "pola sata."], at: LE("m7") },
    { who: "Is", a: LS("s8") - 0.05, b: LS("s9") - g, lines: ["Ko se ošiša", "za pola sata?!"], at: LE("s8") },
    { who: "Is", a: LS("s9") - 0.05, b: c.page + 0.04, lines: ["Sjedi."], at: LE("s9"), bot: 420 },
  ];
