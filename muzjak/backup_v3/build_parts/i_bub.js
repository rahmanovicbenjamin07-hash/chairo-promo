  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      if (B.who === "up") { B.Tp = B.Tp || 290; B.Bm = B.Tp + H; continue; }
      if (B.who === "cam") { B.Bm = B.bot || 1446; B.Tp = B.Bm - H; continue; }
      if (!B.bot) { const at = B.at ?? (B.a + B.b) / 2, h = HEAD[B.who](at); B.Bm = proj(h.Zl, h.x, h.y, shot(at).C)[1] - GAP; } else B.Bm = B.bot;
      B.Bm = Math.max(B.Bm, TMIN + H); B.Tp = B.Bm - H; }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  const plainPath = (L, T0, R, B0) => `M${f1(L + 32)} ${f1(T0)} H${f1(R - 32)} Q${f1(R)} ${f1(T0)} ${f1(R)} ${f1(T0 + 32)} V${f1(B0 - 32)} Q${f1(R)} ${f1(B0)} ${f1(R - 32)} ${f1(B0)} H${f1(L + 32)} Q${f1(L)} ${f1(B0)} ${f1(L)} ${f1(B0 - 32)} V${f1(T0 + 32)} Q${f1(L)} ${f1(T0)} ${f1(L + 32)} ${f1(T0)}Z`;
  let bubLast = "";
  function bubbleAt(t, C0) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2; let tx, ty;
    if (B.who === "up") { tx = B.tx || 640; ty = B.Tp - 78; } else if (B.who === "cam") { tx = 540; ty = B.Bm + 64; }
    else { const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); tx = bx + dx * m; ty = B.Bm + dy * m; }
    const me = B.who === "cam", hs = B.who === "up" || me ? null : HEAD[B.who](t), off = me ? !B.say : B.who === "up" ? false : !hs || Math.abs(proj(hs.Zl, hs.x, hs.y, C0)[0] - 540) > 640;   // the speaker is out of the picture: no tail
    const d = off ? plainPath(L, B.Tp, R, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d); byId("bubP").setAttribute("stroke-dasharray", me && !B.say ? "20 13" : "none");
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

