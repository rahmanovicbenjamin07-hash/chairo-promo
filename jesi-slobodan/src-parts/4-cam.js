  const R0 = (x, y, k, r = 0) => cam(x, y, k, r);
  const SH = {
    a0: R0(0, 10, 1.0), a1: R0(0, 0, 1.03), b0: R0(-70, 6, 1.1), b1: R0(-78, 4, 1.15), c0: R0(70, 6, 1.1), c1: R0(76, 4, 1.14),
    v0: R0(0, 0, 1.04), v1: R0(0, -20, 1.14), s0: R0(0, 0, 1.04), s1: R0(0, -20, 1.14),
    d0: R0(-50, 0, 1.06), d1: R0(-60, 0, 1.12), e0: R0(60, 0, 1.06), e1: R0(70, 0, 1.12), f0: R0(0, 0, 1.06), f1: R0(0, -8, 1.16), g0: R0(0, -8, 1.18), g1: R0(0, -8, 1.2), h0: R0(-120, -10, 1.32), h1: R0(-124, -12, 1.36),
    i0: R0(60, 20, 1.06), i1: R0(66, 24, 1.1), j0: R0(0, -110, 0.98), j1: R0(0, -120, 1.02), k0: R0(-34, -170, 1.06), k1: R0(-34, -176, 1.11), m0: R0(0, 0, 1.0), m1: R0(0, 0, 1.04),
    n0: R0(0, 10, 1.02), n1: R0(0, 0, 1.1), o0: R0(-70, 0, 1.12), o1: R0(-84, 0, 1.2), p0: R0(0, -10, 0.98), p1: R0(30, 0, 1.08), q0: R0(0, 0, 1.04), q1: R0(0, 0, 1.08), r0: R0(0, -40, 1.0), r1: R0(0, -50, 1.04), u0: R0(-14, -30, 1.08), u1: R0(-16, -34, 1.12),
  };
  /* one place after another: they slide past each other sideways, like two apps on a phone */
  const SL = 0.26, PLACES = [[0, "tab"], [c.va, "va"], [c.vaOut, "tab"], [c.sa, "sa"], [c.saOut, "tab"], [c.bed, "bed"], [c.bedOut, "tab"], [c.phIn, "va"], [c.week, "tab"]];
  const SEQ = [   // [start, length, from, to (a drift pair), end]
    [0, 0, SH.a0, SH.a1, LS("l1") - 0.1], [LS("l1") - 0.16, 0.34, SH.b0, SH.b1, LS("a1") - 0.1], [LS("a1") - 0.14, 0.3, SH.c0, SH.c1, c.va + 0.2],
    [c.vaOut, 0, SH.d0, SH.d1, LS("a2") - 0.1], [LS("a2") - 0.14, 0.3, SH.e0, SH.e1, c.sa + 0.2],
    [c.saOut, 0, SH.f0, SH.f1, c.hush], [c.hush, 0.12, SH.g0, SH.g1, LS("l4") - 0.08], [LS("l4") - 0.1, 0.2, SH.h0, SH.h1, LS("a4") - 0.06], [LS("a4") - 0.1, 0.22, SH.i0, SH.i1, c.up],
    [c.up, 0.5, SH.j0, SH.j1, c.tray], [c.tray - 0.04, 0.3, SH.k0, SH.k1, c.sit], [c.sit, 0.45, SH.m0, SH.m1, c.bed + 0.2],
    [c.bedOut, 0, SH.o0, SH.o1, c.phIn + 0.2],
    [c.week, 0, SH.p0, SH.p1, c.push], [c.push - 0.04, 0.3, SH.q0, SH.q1, c.lift - 0.36], [c.lift - 0.35, 0, SH.r0, SH.r1, LS("l8") - 0.1], [LS("l8") - 0.14, 0.3, SH.u0, SH.u1, DUR],
  ];
  const OTHER = {
    va: (t) => (t < c.phIn - 0.1 ? mixC(SH.v0, SH.v1, sm(c.va, c.vaOut + 0.3, t)) : mixC(SH.v0, SH.v1, 0.5 * sm(c.phIn, c.week, t))),
    sa: (t) => mixC(SH.s0, SH.s1, sm(c.sa, c.saOut + 0.3, t)), bed: (t) => mixC(SH.n0, SH.n1, sm(c.bed, c.bedOut + 0.3, t)),
  };
  function camAt(s, t) {
    let C = null;
    if (OTHER[s]) C = OTHER[s](t);
    else for (const [t0, d, A, B, t1] of SEQ) { if (t < t0) break; const here = mixC(A, B, sm(t0, t1, t)); if (!C || !d) { C = here; continue; } C = mixC(C, here, E(t0, t0 + d, t)); }
    C = drift(C, t, 0.5); for (const b of c.buzz) C = jolt(C, t, b, 1.5, 0.28); return C;   // the phone buzzes: the whole picture shakes
  }
  function shot(t) {
    let i = 0; while (i + 1 < PLACES.length && t >= PLACES[i + 1][0] - SL / 2) i++;
    const [t0, b] = PLACES[i], u = i ? E(t0 - SL / 2, t0 + SL / 2, t) : 1;
    return { s: b, C: camAt(b, Math.max(t, t0)), u, a: i ? PLACES[i - 1][1] : null, b, t0 };
  }
  /* ================= build + one frame ================= */
  function build() { host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`; worldSet(); }
  const POSE = { tab: poseTab, va: poseVa, sa: poseSa, bed: poseBed };
  let lastBlur = "";
  function drawSet(n, t, C, dx) {
    const q = SETS[n]; if (!q.vis) { q.box.style.display = "block"; q.vis = true; }
    const bt = `translateX(${dx.toFixed(1)}px)`; if (q.__bt !== bt) { q.box.style.transform = bt; q.__bt = bt; }
    const rt = `rotate(${C.r.toFixed(3)}deg) scale(1.012)`; if (q.__rt !== rt) { q.el.style.transform = rt; q.__rt = rt; }
    for (const L of q.L) {
      const vis = L.Z - C.z >= 190 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
      const k = 1000 / (L.Z - C.z), tr = `translate(${(540 - k * C.x).toFixed(2)}px,${(960 - k * C.y).toFixed(2)}px) scale(${k.toFixed(5)})`; if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[n](t);
  }
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), two = sh.u < 1;
    for (const n in SETS) if (n !== sh.b && !(two && n === sh.a) && SETS[n].vis !== false) { SETS[n].box.style.display = "none"; SETS[n].vis = false; }
    if (two) drawSet(sh.a, Math.min(t, sh.t0 + 0.14), camAt(sh.a, Math.min(t, sh.t0 - 0.001)), -1080 * sh.u);
    drawSet(sh.b, two ? Math.max(t, sh.t0 + 0.001) : t, sh.C, 1080 * (1 - sh.u));
    bubbleAt(t, sh.C);
    const bx = two ? 34 * Math.sin(Math.PI * sh.u) : 0, bl = `${bx.toFixed(1)} 0`; if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.6 ? "url(#mblur)" : "none"; lastBlur = bl; }
  }
