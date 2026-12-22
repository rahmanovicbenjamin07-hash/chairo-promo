/* lib/arhiva.js: the archive in Kenan's head + the DRAWER in his forehead (the signature move). Pure functions of t.
   Drawer: a box on its own depth. One number z (how far the front is out, world units), the camera's own scale k. The opening in the forehead shows the
   archive through a clip; when the camera is through it, the archive IS the frame (no cut, no fade). */
window.ARH = (function () {
  const W = W2, { c, E, e3, eo, lin, lerp, clamp, inW, f1, rect, circ, path, line, txt, ell, svgAt, setA, setT, setO, byId, drawArm, shoulder, LS, LE } = W;
  const ST = { a: "#5B7F92", b: "#4C6E80", d: "#38525F", l: "#7FA3B4", ink: "#22303A", brass: "#D9A94A", brass2: "#A87B2C", card: "#F7F0DC" };
  const HW = 31, HH = 17, LEN = 190;
  const OX = 540, OY = 1660, SC = 3, EYE = -306, VY = OY + SC * EYE;       // the archive's person units: screen = (OX + 3x, OY + 3y)
  function init() {
    const host = byId("glwrap"), a = document.createElement("div"); a.id = "archv"; a.setAttribute("data-layout-ignore", "");
    const L = CAST.LOOK, S = P2.SKIN;
    const photo = (i) => `<g id="pf${i}"><path id="pfw${i}" fill="${ST.d}"/><g id="pfp${i}">${rect(-39, -96, 78, 96, "#FBF8F0", 3)}${rect(-34, -91, 68, 76, "#BFD5DC", 2)}<svg x="-34" y="-91" width="68" height="76" viewBox="4 30 152 170" overflow="hidden">${P2.svgBack("ph" + i, L.foto)}</svg>${rect(-22, -10, 44, 4, "#C9BFA8", 2)}</g><path id="pfb${i}" fill="${ST.a}"/><path id="pft${i}" fill="${ST.l}"/><path id="pfr${i}" fill="none" stroke="${ST.d}" stroke-width="2.5"/><path id="pfe${i}" fill="${ST.b}"/><path id="pfh${i}" fill="${ST.brass}"/></g>`;
    const slip = (i) => `<g id="slp${i}" opacity="0">${rect(-78, -46, 156, 92, "rgba(20,30,36,.16)", 4, 'transform="translate(3 4)"')}${rect(-78, -46, 156, 92, "#FBF8F0", 4)}${rect(-68, -38, 60, 7, "#CFC6B6", 3)}${rect(-68, -26, 90, 5, "#E0D8C8", 2)}${rect(-68, 30, 74, 5, "#E0D8C8", 2)}<g transform="rotate(-5)">${rect(-69, -15, 138, 36, "none", 6, 'stroke="#C8343B" stroke-width="4"')}${txt(0, 11, 19.5, "#C8343B", "NIJE POLOŽIO")}</g></g>`;
    const pen = (d, col = "#2B3A55", w = 4) => line(d, col, w);
    const draw = `<g id="drw" opacity="0">${rect(-84, -66, 168, 132, "#FBF8F0", 4)}${pen("M-78 44 H78", "#8E979D", 4)}
      ${rect(48, -52, 22, 50, "#2B3A55", 6)}${circ(59, -41, 7.5, "#E2333B")}${circ(59, -27, 6, "#56657F")}${circ(59, -13, 6, "#56657F")}${pen("M59 0 V44", "#2B3A55", 5)}
      ${path("M-66 26 Q-68 4 -48 2 L-34 -20 H4 L20 2 Q38 4 36 26Z", "#4C7FC9")}${path("M-30 -14 H-12 V2 H-40Z M-6 -14 H1 L12 2 H-6Z", "#DCEBF2")}${circ(-42, 28, 12, "#2B3A55")}${circ(-42, 28, 5, "#FBF8F0")}${circ(16, 28, 12, "#2B3A55")}${circ(16, 28, 5, "#FBF8F0")}
      <g id="drwD">${path("M-10 0 L-34 12 V34 L-10 24Z", "#34609F")}${pen("M-29 18 L-24 16", "#FBF8F0", 3)}</g>
      <g id="drwM">${circ(0, -20, 8, "#E4AE84")}${pen("M0 -11 V12 M0 -4 L-9 6 M0 -4 L9 4 M0 12 L-7 28 M0 12 L7 28", "#2B3A55", 4.5)}${pen("M-5 -24 H5", "#8E979D", 4)}</g></g>`;
    const wood = "#A8763F", fr = `<g id="frm" opacity="0">${rect(-64, -80, 128, 160, wood, 6)}${rect(-64, -80, 128, 160, "none", 6, 'stroke="#7E5528" stroke-width="3"')}<g id="frA">${rect(-51, -67, 102, 134, "#EDE6D6", 2)}${path("M-51 -67 H-10 L-51 10Z", "rgba(255,255,255,.55)")}${path("M20 67 H51 V8Z", "rgba(255,255,255,.4)")}</g><g id="frB">${rect(-51, -67, 102, 134, "#CDB07F", 2)}${line("M-51 -67 L51 67 M51 -67 L-51 67", "#BB9C68", 2.5)}${path("M-7 -74 h14 l-4 10 h-6Z", "#8E979D")}</g></g>`;
    let pap = ""; const cols = ["#FBF8F0", "#F1E7CF", "#FFFFFF", "#E9DFC6", "#F7D9D2"]; for (let i = 0; i < 22; i++) { const x = -176 + i * 13.2, h = 24 + (i * 37) % 30, r = -13 + (i * 53) % 27; pap += `<g transform="translate(${f1(x)} 0) rotate(${r})">${rect(-17, -h, 34, h + 24, cols[i % 5], 2, 'stroke="#C9BFA8" stroke-width="1.2"')}${rect(-11, -h + 7, 20, 2.6, "#CFC6B6", 1)}${rect(-11, -h + 13, 14, 2.6, "#CFC6B6", 1)}</g>`; }
    const big = `<g id="bigD">${pap}${rect(-420, 0, 560, 112, ST.a, 3)}${rect(-420, 0, 560, 8, ST.l, 2)}${rect(-420, 50, 560, 9, "#AEB8BE")}${rect(-420, 59, 560, 4, ST.d)}${rect(140, -12, 20, 128, ST.b, 4)}${rect(140, -12, 5, 128, ST.l, 2)}${rect(160, 36, 9, 40, ST.brass, 4)}${rect(-86, 9, 156, 62, ST.brass, 6)}${rect(-80, 15, 144, 50, ST.card, 3)}${txt(-8, 57, 47, W.INK, "EMIR", 'letter-spacing="3"')}</g>`;
    a.innerHTML = `<div id="arI"><canvas id="arC" width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas><div id="arF" class="w2s" style="transform:translate(${OX}px,${OY}px) scale(${SC})">
      ${svgAt(-300, -400, 600, 500, [0, 1, 2].map(photo).join("") + `<g id="kSh">${ell(0, 2, 62, 9, "rgba(30,40,46,.28)")}</g>`)}${P2.el("kar", L.kenan, 0, 0)}
      ${svgAt(-300, -400, 600, 600, W.zArm("aL", L.kenan.shirt, S.b, 30) + slip(0) + slip(1) + slip(2) + draw + fr + `<g id="thL">${circ(0, 0, 14, S.b)}</g>` + big + W.zArm("aR", L.kenan.shirt, S.b, 30))}</div></div>`;
    host.appendChild(a);
    const d = document.createElement("div"); d.id = "drwr"; d.setAttribute("data-layout-ignore", ""); d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;display:none"; d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0" id="drS"></svg>`; host.appendChild(d);
  }
  /* ---- the walk: how far the walls have run (units) ---- */
  const SPD = [[0, 210], [c.pull[0] - 0.15, 60], [c.slam[2] + 0.12, 0]];
  function run(t) { let s = 0; const t0 = c.din; for (let i = 0; i < SPD.length; i++) { const a = Math.max(t0, SPD[i][0]), b = Math.min(t, i + 1 < SPD.length ? SPD[i + 1][0] : 1e9); if (b > a) s += (b - a) * SPD[i][1]; } return s; }
  const outK = (t) => 1 / (1 + 11 * E(c.dout - 0.1, c.dout + 0.34, t, (x) => x * x));   // the camera backs out: everything in there goes away with the walls
  const CW = 130, WX = 150, FL = -EYE, CE = -330, F = 900, RH = (FL - CE) / 6;
  const PX = (x, z) => 540 + x * F / z, PY = (y, z) => VY + y * F / z;
  const mix = (h, h2, q) => { const p = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(h), B = p(h2); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], q))).join(",")})`; };
  function corridor(t) {
    const g = byId("arC").getContext("2d"), RT = run(t) + 300 / outK(t) - 300, off = ((RT % CW) + CW) % CW, n0 = Math.floor(RT / CW), FOG = "#F0D9A8";
    const q4 = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
    g.fillStyle = FOG; g.fillRect(0, 0, 1080, 1920);
    for (let i = 34; i >= -1; i--) {
      const z0 = Math.max(70, i * CW + off), z1 = (i + 1) * CW + off; if (z1 <= 72) continue; const fog = clamp((z1 - 350) / 3600) ** 0.8, id = ((i - n0) % 100 + 100) % 100;
      /* floor (the shop's planks) + ceiling with the strip light */
      for (let k = -3; k < 3; k++) { const w = WX / 3; q4([[PX(k * w, z0), PY(FL, z0)], [PX((k + 1) * w, z0), PY(FL, z0)], [PX((k + 1) * w, z1), PY(FL, z1)], [PX(k * w, z1), PY(FL, z1)]], mix(["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"][((k * 3 + id) % 4 + 4) % 4], FOG, fog)); g.strokeStyle = mix("#A47E58", FOG, fog); g.lineWidth = Math.max(0.6, 900 / z1); g.beginPath(); g.moveTo(PX(k * w, z0), PY(FL, z0)); g.lineTo(PX(k * w, z1), PY(FL, z1)); g.stroke(); }
      q4([[PX(-WX, z0), PY(CE, z0)], [PX(WX, z0), PY(CE, z0)], [PX(WX, z1), PY(CE, z1)], [PX(-WX, z1), PY(CE, z1)]], mix("#3F5663", FOG, fog));
      const zl = lerp(z0, z1, 0.86); q4([[PX(-34, z0), PY(CE, z0)], [PX(34, z0), PY(CE, z0)], [PX(34, zl), PY(CE, zl)], [PX(-34, zl), PY(CE, zl)]], "#FFF1C9");
      for (const s of [-1, 1]) { q4([[PX(s * WX, z0), PY(CE, z0)], [PX(s * WX, z1), PY(CE, z1)], [PX(s * WX, z1), PY(FL, z1)], [PX(s * WX, z0), PY(FL, z0)]], mix(ST.d, FOG, fog));
        for (let r = 0; r < 6; r++) { const y0 = CE + r * RH + 5, y1 = CE + (r + 1) * RH - 5, zz = (q) => Math.max(70, i * CW + off + CW * q), a = zz(0.045), b = zz(0.955), Q = (u0, v0, u1, v1) => { const A = zz(u0), B = zz(u1), Y0 = lerp(y0, y1, v0), Y1 = lerp(y0, y1, v1); return [[PX(s * WX, A), PY(Y0, A)], [PX(s * WX, B), PY(Y0, B)], [PX(s * WX, B), PY(Y1, B)], [PX(s * WX, A), PY(Y1, A)]]; };
          if (b - a < 1) continue; q4(Q(0.045, 0, 0.955, 1), mix((r + id) % 2 ? ST.a : "#557889", FOG, fog)); q4(Q(0.045, 0, 0.955, 0.06), mix(ST.l, FOG, fog));
          if (z1 < 2600) { q4(Q(0.3, 0.14, 0.7, 0.7), mix("#FBF8F0", FOG, fog)); q4(Q(0.335, 0.18, 0.665, 0.66), mix("#BFD5DC", FOG, fog)); q4(Q(0.4, 0.56, 0.6, 0.66), mix("#5A6472", FOG, fog));
            const hq = Q(0.4, 0.24, 0.6, 0.6), hx = (hq[0][0] + hq[1][0]) / 2, hy = (hq[0][1] + hq[2][1]) / 2, rx = Math.abs(hq[1][0] - hq[0][0]) / 2, ry = Math.abs(hq[3][1] - hq[0][1]) / 2; g.fillStyle = mix("#E4AE84", FOG, fog); g.beginPath(); g.ellipse(hx, hy, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = mix("#1b1512", FOG, fog); g.beginPath(); g.ellipse(hx, hy - ry * 0.12, rx * 0.98, ry * 0.86, 0, 0, 7); g.fill();
            q4(Q(0.38, 0.8, 0.62, 0.9), mix(ST.brass, FOG, fog)); } } }
    }
  }
  /* ---- Kenan inside ---- */
  const kar = (t) => {
    const walk = t < c.slam[2] + 0.1 ? 1 : 0, sp = t < c.pull[0] - 0.15 ? 1 : 0.55, w = Math.sin((t - c.inside + 0.05) / 0.42 * Math.PI) * walk, still = 1 - sp;
    const j = t >= c.pull[0] - 0.12 && t < c.slam[2] + 0.1 ? (t < c.pull[1] - 0.1 ? 0 : t < c.pull[2] - 0.1 ? 1 : 2) : -1, side = j < 0 ? 0 : j === 1 ? 1 : -1;
    const o = { x: 0, y: 0, s: 1, bob: 4 * Math.abs(w), legL: 11 * w * (sp > 0.9 ? 1 : 0.5), legR: -11 * w * (sp > 0.9 ? 1 : 0.5), head: 1.5 * w, noL: 1, noR: 1, mood: "calm", look: 0, lookY: 0, blink: W.blink(t, 0.4) };
    /* he comes from the far end of the corridor (never two big Kenans while the opening is still in his forehead) */
    const zq = E(c.din + 0.5, c.inside + 0.85, t, (x) => 1 - Math.pow(1 - x, 2.2)), z = lerp(3400, 300, zq), k = 300 / z; o.s = k; o.y = EYE * (1 - k); o.mood = "flat2";
    if (side) Object.assign(o, { mood: "cool", look: 8 * side, lookY: 1, turn: 0.35 * side, x: -24 * side });
    if (t >= c.big) Object.assign(o, { mood: t < LS("l7") - 0.05 ? "warm" : t < c.draw ? "cool" : t < c.frame ? "stunned" : "calm", look: t < c.slip[0] ? -3 : 0, lookY: t < c.slip[0] ? 7 : t < c.frame ? 6 : t < LS("l8") + 0.1 ? 0 : 7, head: 1 + (t < c.slip[0] ? 0 : 2 * W.tk(t, "l7") + 1.6 * W.tk(t, "l8")), x: 0, turn: 0 });
    if (t > c.turn + 0.45) Object.assign(o, { look: 0, lookY: 0, mood: "calm", blink: 0 });
    return Object.assign(o, { w });
  };
  function photos(t) {
    [0, 1, 2].forEach((i) => {
      const s = i === 1 ? 1 : -1, op = E(c.pull[i], c.pull[i] + 0.2, t, eo) * (1 - E(c.slam[i] - 0.16, c.slam[i], t, (x) => x * x)), on = op > 0.002; setO(`pf${i}`, on ? 1 : 0); if (!on) return;
      const z = 300 + (run(t) - run(c.pull[i])), k = 300 / z, X = (x) => s * x * k, Y = (y) => EYE + y * k, ex = 76 * op, xi = WX - ex, y0 = 28, y1 = 118, dz = 300 / (z + 60);
      setA(`pfb${i}`, "d", `M${f1(X(WX))} ${f1(Y(y0))} L${f1(X(xi))} ${f1(Y(y0))} L${f1(X(xi))} ${f1(Y(y1))} L${f1(X(WX))} ${f1(Y(y1))}Z`);
      setA(`pfw${i}`, "d", `M${f1(X(WX))} ${f1(Y(y0))} L${f1(X(xi))} ${f1(Y(y0))} L${f1(s * xi * dz)} ${f1(EYE + y0 * dz)} L${f1(s * WX * dz)} ${f1(EYE + y0 * dz)}Z`);
      setA(`pft${i}`, "d", `M${f1(X(WX))} ${f1(Y(y0))} H${f1(X(xi))} V${f1(Y(y0 + 5))} H${f1(X(WX))}Z`);
      setA(`pfr${i}`, "d", `M${f1(X(WX))} ${f1(Y(y0 + 48))} H${f1(X(xi + 6))}`);
      setA(`pfe${i}`, "d", `M${f1(X(xi))} ${f1(Y(y0 - 7))} H${f1(X(xi - 8))} V${f1(Y(y1 + 4))} H${f1(X(xi))}Z`); setA(`pfh${i}`, "d", `M${f1(X(xi - 8))} ${f1(Y(56))} H${f1(X(xi - 15))} V${f1(Y(84))} H${f1(X(xi - 8))}Z`);
      setT(`pfp${i}`, `translate(${f1(X(xi + 38))} ${f1(Y(y0 + 3))}) scale(${(k * 0.9 * op).toFixed(3)} ${(k * 0.9).toFixed(3)})`);
    });
  }
  function inside(t) {
    corridor(t); photos(t); { const q = outK(t); byId("arF").style.transform = `translate(${OX}px,${f1(VY + (OY - VY) * q)}px) scale(${(SC * q).toFixed(4)})`; } const o = kar(t); P2.pose(byId("kar"), o); const A = shoulder(0, 0, 1, Object.assign({}, o, { y: 0 }), 0), B = shoulder(0, 0, 1, Object.assign({}, o, { y: 0 }), 1);
    let HL = [A[0] - 8, A[1] + 104 + 0], HR = [B[0] + 8, B[1] + 104], thumb = null; HL[0] -= 10 * o.w; HL[1] -= 7 * Math.max(0, o.w); HR[0] -= 10 * o.w; HR[1] -= 7 * Math.max(0, -o.w);
    [0, 1, 2].forEach((i) => { const s = i === 1 ? 1 : -1, a = c.pull[i], q = E(a - 0.12, a + 0.02, t, e3) * (1 - E(c.slam[i], c.slam[i] + 0.14, t, e3)); if (q <= 0) return;
      const op = E(a, a + 0.2, t, eo) * (1 - E(c.slam[i] - 0.16, c.slam[i], t, (x) => x * x)), k = 300 / (300 + run(t) - run(a)), h = [s * (WX - 76 * op - 12) * k, EYE + 74 * k]; if (s < 0) HL = [lerp(HL[0], h[0], q), lerp(HL[1], h[1], q)]; else HR = [lerp(HR[0], h[0], q), lerp(HR[1], h[1], q)]; });
    const bq = E(c.big, c.bigIn, t, eo) ; setT("bigD", `translate(${f1(lerp(-330, 0, bq))} -74)`); setO("bigD", t >= c.big - 0.02 ? 1 : 0);
    if (t >= c.big - 0.12) { const g = E(c.big - 0.12, c.big, t, e3), h = [lerp(-164, 150, bq), -36]; const rl = E(c.bigIn + 0.1, c.bigIn + 0.4, t, e3); HR = bq < 1 ? [lerp(HR[0], Math.max(h[0] + 14, 20), g), lerp(HR[1], h[1], g)] : [lerp(164, 126, rl), lerp(-36, -78, rl)]; }
    /* the papers: each comes up out of the drawer in his hand */
    const up = (a, d = 0.2) => E(a, a + d, t, eo), P = [[-36, -188, -9], [-18, -183, 2], [2, -178, 7]], R = t >= c.slip[0] - 0.05;
    const away = E(c.draw - 0.02, c.draw + 0.18, t, e3);
    [0, 1, 2].forEach((i) => { const q = up(c.slip[i] - 0.12); setO(`slp${i}`, q > 0.02 && away < 1 ? 1 : 0); setT(`slp${i}`, `translate(${f1(P[i][0])} ${f1(lerp(-40, P[i][1], q) + 130 * away)}) rotate(${f1(P[i][2] * q)})`); });
    const dq = up(c.draw), da = E(c.frame, c.frame + 0.2, t, e3); setO("drw", dq > 0.02 && da < 1 ? 1 : 0); setT("drw", `translate(${f1(-22 * dq)} ${f1(lerp(-30, -190, dq) + 134 * da)}) rotate(${f1(-2 * dq)}) scale(1.02)`);
    const oq = E(c.cardoor, c.cardoor + 0.12, t, eo); setT("drwD", `translate(-10 0) scale(${f1(oq * 100) / 100 || 0.01} 1) translate(10 0)`); setO("drwD", oq > 0 ? 1 : 0); const mq = E(c.cardoor + 0.06, c.cardoor + 0.7, t, lin); setO("drwM", oq > 0.3 ? 1 : 0); setT("drwM", `translate(${f1(lerp(-24, -68, mq))} ${f1(16 - 2 * Math.abs(Math.sin(mq * 12)))}) scale(.95)`);
    const fq = up(c.frame + 0.04, 0.22), tq = E(c.turn, c.turn + 0.34, t, e3), cs = Math.cos(tq * Math.PI); setO("frm", fq > 0.02 ? 1 : 0); setT("frm", `translate(0 ${f1(lerp(-20, -198, fq))}) scale(${(0.93 * Math.max(0.05, Math.abs(cs))).toFixed(3)} .93)`); setO("frA", cs >= 0 ? 1 : 0); setO("frB", cs < 0 ? 1 : 0);
    if (R) { let xh = -88, yh = -143; if (t >= c.draw) { xh = -104; yh = -182; } if (t >= c.frame) { xh = -62 * Math.max(0.12, Math.abs(cs)); yh = -180; } const near = [c.slip[0], c.slip[1], c.slip[2], c.draw, c.frame + 0.04], n = near.filter((a) => t >= a - 0.12).pop(), q = n == null ? 0 : up(n - 0.12, 0.22); const lx = lerp(-60, xh, q), ly = lerp(-60, yh, q); HL = [lx, ly]; thumb = HL; if (t >= c.frame) { const g = E(c.frame, c.frame + 0.24, t, e3); HR = [lerp(126, 62 * Math.max(0.12, Math.abs(cs)), g), lerp(-78, -180, g)]; } }
    const nd = t < c.pull[0] - 0.12 ? 107 : t < c.big - 0.1 ? 112 : 122, dn = t < c.big - 0.1 && t > c.pull[0] - 0.12; drawArm("aL", A, HL, 0, { sleeve: -0.75, need: nd, down: dn }); drawArm("aR", B, HR, 1, { sleeve: -0.75, need: t > c.bigIn && t < c.frame + 0.1 ? lerp(122, 200, E(c.bigIn, c.bigIn + 0.4, t, e3)) : nd, down: dn }); setO("kSh", t < c.big ? 1 : 0); for (const q of ["aL", "aR"]) setT(q, o.s < 0.999 ? `translate(0 ${f1(o.y)}) scale(${o.s.toFixed(4)})` : ""); setT("kSh", `translate(0 ${f1(o.y)}) scale(${o.s.toFixed(4)})`); setO("thL", thumb ? 1 : 0); if (thumb) setT("thL", `translate(${f1(HL[0])} ${f1(HL[1])})`);
  }
  /* ---- the drawer: state { a: visible 0-1, z: front out (units), hole: 0/1 } ---- */
  function state(t) {
    const zIn = (u) => (u < 0.35 ? 9 * E(0.14, 0.32, u, eo) : 9 + 480 * E(0.35, 1.02, u, (x) => x * x));
    if (t >= c.din && t < c.din + c.dinD) { const u = t - c.din; return { o: E(0, 0.1, u, lin), f: E(0.08, 0.15, u, lin), z: zIn(u) }; }
    if (t >= c.din + c.dinD && t < c.dout) return { full: 1, o: 1, f: 1, z: 999 };
    if (t >= c.dout && t < c.back + 0.5) { const u = 1 - clamp((t - c.dout) / c.doutD); return { f: 1 - E(c.back + 0.16, c.back + 0.28, t, lin), o: 1 - E(c.back + 0.26, c.back + 0.36, t, lin), z: 489 * u * u }; }
    for (const [a, b, d] of [[c.creep, c.creepE, c.click1], [c.creep2, c.fing, c.click2]]) if (t >= a - 0.12 && t < d + 0.4) return { small: 1, o: E(a - 0.12, a - 0.03, t, lin) * (1 - E(d + 0.24, d + 0.34, t, lin)), f: E(a - 0.05, a + 0.02, t, lin) * (1 - E(d + 0.12, d + 0.24, t, lin)), z: 11 * E(a, a + 0.34, t, eo) * (1 - E(d - 0.12, d, t, (x) => x * x)) };
    return null;
  }
  const PUSH = (t) => (t < c.dout ? E(c.din + 0.42, c.din + c.dinD, t, (x) => x * x * x) : 1 - E(c.dout, c.back, t, (x) => 1 - Math.pow(1 - x, 3)));   // the camera's push through the opening
  function render(t, C, head) {
    const S = state(t), ar = byId("archv"), dw = byId("drwr"); const show = (e, v) => { const d = v ? "block" : "none"; if (e.style.display !== d) e.style.display = d; };
    const wg = byId("drW"); show(ar, S && !S.small && (S.full || S.z > 0.5)); show(dw, S && !S.full && !S.small); if (!(S && S.small) && wg.__on) { wg.innerHTML = ""; wg.__on = 0; } if (!S) return;
    if (S.full) { inside(t); byId("arI").style.transform = "none"; ar.style.clipPath = "none"; return; }
    const k = 1000 / (1000 - C.z), sx = (x) => 540 + k * (x - C.x), sy = (y) => 960 + k * (y - C.y), cx = sx(head[0]), cy = sy(head[1]), hw = HW * k, hh = HH * k;
    if (S.z > 0.5 && !S.small) { inside(Math.max(t, c.din)); const s = clamp(hw * 2 / 1080 * 1.0, 0.3, 1); byId("arI").style.transform = `translate(${f1((cx - 540) * (1 - PUSH(t)))}px,${f1((cy - VY) * (1 - PUSH(t)))}px) scale(${s.toFixed(4)})`; byId("arI").style.transformOrigin = `540px ${VY}px`;
      ar.style.clipPath = `inset(${f1(Math.max(0, cy - hh))}px ${f1(Math.max(0, 1080 - cx - hw))}px ${f1(Math.max(0, 1920 - cy - hh))}px ${f1(Math.max(0, cx - hw))}px round ${f1(2.4 * k)}px)`; }
    /* the box, painter's order: far → near. A plane at distance z scales by m about a point above the drawer (the camera looks down on it) */
    const VP = [cx, cy - 58 * k], M = (z) => { const d = 1 - z * k / 1000; return d < 0.045 ? null : 1 / d; }, pt = (x, y, m) => [VP[0] + (cx + x * k - VP[0]) * m, VP[1] + (cy + y * k - VP[1]) * m];
    const box = (x0, y0, x1, y1, m, f, ex = "", rx = 0) => { const a = pt(x0, y0, m), b = pt(x1, y1, m); return `<rect x="${f1(a[0])}" y="${f1(a[1])}" width="${f1(b[0] - a[0])}" height="${f1(b[1] - a[1])}" rx="${f1(rx * k * m)}" fill="${f}" ${ex}/>`; };
    const poly = (ps, f) => `<path d="M${ps.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")}Z" fill="${f}"/>`;
    let h = ""; const zF = S.z, zB = Math.max(0, zF - LEN), mB = M(zB), lim = 0.955 * 1000 / k, mF = M(zF), zN = Math.min(zF, lim), mN = M(zN - 0.001) || 22;
    /* the opening's steel lip */
    if (zF > 0.5) h += `<path fill-rule="evenodd" d="M${f1(cx - hw - 1.6 * k)} ${f1(cy - hh - 1.6 * k)} h${f1(2 * hw + 3.2 * k)} v${f1(2 * hh + 3.2 * k)} h${f1(-2 * hw - 3.2 * k)}Z M${f1(cx - hw)} ${f1(cy - hh)} v${f1(2 * hh)} h${f1(2 * hw)} v${f1(-2 * hh)}Z" fill="${ST.d}"/><path d="M${f1(cx - hw)} ${f1(cy - hh)} h${f1(2 * hw)} l${f1(-1.6 * k)} ${f1(1.8 * k)} h${f1(-2 * hw + 3.2 * k)}Z" fill="${ST.ink}" opacity=".5"/>`;
    if (mB && zF > 0.5) { const w = HW - 2.4, top = -HH + 7, bot = HH - 2;
      h += poly([pt(-w, bot, mB), pt(w, bot, mB), pt(w, bot, mN), pt(-w, bot, mN)], ST.ink) + poly([pt(-w, top, mB), pt(-w, bot, mB), pt(-w, bot, mN), pt(-w, top, mN)], ST.b) + poly([pt(w, top, mB), pt(w, bot, mB), pt(w, bot, mN), pt(w, top, mN)], ST.d);
      if (zB > 0) h += box(-w, top, w, bot, mB, ST.b);
      for (let j = 15; j >= 1; j--) { const z = zF - 3 - j * 11.5; if (z <= 0) continue; const m = M(z); if (!m) continue; const tx = -20 + ((j * 13) % 27); h += box(-w + 2, top - 1, w - 2, bot, m, j % 3 ? "#E9D3A0" : "#DDC38A", `stroke="#B99A5C" stroke-width="${f1(0.5 * k * Math.min(m, 3))}"`) + box(tx, top - 4.6, tx + 15, top - 0.6, m, j % 3 ? "#E9D3A0" : "#DDC38A", "", 1) + box(tx + 2, top - 3.7, tx + 13, top - 1.6, m, "#FBF8F0"); }
      /* the steel runners along both sides */
      h += poly([pt(-w - 2.4, 3, mB), pt(-w - 2.4, 6.5, mB), pt(-w - 2.4, 6.5, mN), pt(-w - 2.4, 3, mN)], "#C9CED3") + poly([pt(w + 2.4, 3, mB), pt(w + 2.4, 6.5, mB), pt(w + 2.4, 6.5, mN), pt(w + 2.4, 3, mN)], "#C9CED3") + poly([pt(-w - 2.4, 6.5, mB), pt(-w, 6.5, mB), pt(-w, 6.5, mN), pt(-w - 2.4, 6.5, mN)], "#8E979D") + poly([pt(w + 2.4, 6.5, mB), pt(w, 6.5, mB), pt(w, 6.5, mN), pt(w + 2.4, 6.5, mN)], "#8E979D"); }
    if (mF) { const m = mF, km = k * m; const fq = S.f ?? 1, oq = S.o ?? 1, c0 = pt(-HW * fq, -HH - 8, m), c1 = pt(HW * fq, HH + 1, m), per = 2 * (2 * HW + 2 * HH) * km, o0 = pt(-HW, -HH, m);
      /* v4: never see-through: a thin outline is drawn round the front, then the solid front opens from its middle */
      if (oq > 0 && fq < 1) h += `<rect x="${f1(o0[0])}" y="${f1(o0[1])}" width="${f1(2 * HW * km)}" height="${f1(2 * HH * km)}" rx="${f1(2 * km)}" fill="none" stroke="${ST.l}" stroke-width="${f1(1.1 * km)}" stroke-dasharray="${f1(per * oq)} ${f1(per + 9)}"/>`;
      if (fq > 0) { h += (fq < 1 ? `<clipPath id="dfc"><rect x="${f1(c0[0] - km)}" y="${f1(c0[1])}" width="${f1(c1[0] - c0[0] + 2 * km)}" height="${f1(c1[1] - c0[1])}"/></clipPath><g clip-path="url(#dfc)">` : "<g>") + (zF > 0.5 ? poly([pt(-HW, -HH, M(Math.max(0, zF - 4))), pt(HW, -HH, M(Math.max(0, zF - 4))), pt(HW, -HH, m), pt(-HW, -HH, m)], ST.l) : "") + box(-HW, -HH, HW, HH, m, ST.a, `stroke="${ST.ink}" stroke-width="${f1(0.9 * km)}"`, 2) + box(-HW + 2.2, -HH + 2.2, HW - 2.2, HH - 2.2, m, "none", `stroke="${ST.l}" stroke-width="${f1(0.7 * km)}"`, 1.2)
        + box(-22, -12.4, 22, 1.6, m, ST.brass, "", 1.4) + box(-20.4, -10.8, 20.4, 0, m, ST.card, "", 0.6); const p = pt(0, -3.0, m); h += `<text x="${f1(p[0])}" y="${f1(p[1] + 0.4 * km)}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="${f1(6.7 * km)}" fill="${W.INK}">PROŠLI PUT</text>` + box(-9, 5.6, 9, 11.6, m, ST.brass2, "", 3) + box(-9, 5.2, 9, 9.6, m, ST.brass, "", 2.2) + `</g>`; } }
    if (S.small) { wg.__on = 1; wg.setAttribute("transform", `translate(${(C.x - 540 / k).toFixed(3)} ${(C.y - 960 / k).toFixed(3)}) scale(${(1 / k).toFixed(5)})`); wg.innerHTML = (S.z > 0.5 ? `<rect x="${f1(cx - hw)}" y="${f1(cy - hh)}" width="${f1(2 * hw)}" height="${f1(2 * hh)}" fill="${ST.ink}"/>` : "") + h; } else byId("drS").innerHTML = h;
  }
  const head = (t) => { const o = kar(t); return { Zl: 1000, x: OX + SC * (o.x || 0), y: OY - SC * (326 + 66 + (o.bob || 0)), C: { x: 540, y: 960, z: 0, r: 0 } }; };
  return { init, render, state, PUSH, head, HH };
})();
