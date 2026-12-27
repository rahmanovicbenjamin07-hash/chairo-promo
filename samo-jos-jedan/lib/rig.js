/* lib/rig.js: limbs and hands of "Samo još jedan" (on top of people2d / engine2d). Pure functions of their arguments.
   RIG.arm(id, sleeve, skin, o)      → svg markup of one arm (skin, hand, sleeve)            RIG.poseArm(id, S, H, o) → one frame
       S = shoulder, H = WRIST (layer units). o.len = the arm's length, o.pole = where the elbow points ([x, y]). The elbow = mid + bend · (pole projected across S→H),
       never a sign flip: when the arm points along the pole it only gets shorter, so an elbow can never jump to the other side.
       o.hand: "rest" | "fist" | "open" | "flat"; o.hrot = extra hand rotation (0 = along the forearm); o.off hides the arm
   RIG.legs(id, col, shoe)           → two legs; RIG.poseLegs(id, X, FY, s, q, o)  q = 1 seated (thighs towards us, painted over the hem) … 0 standing: one rig, nothing is swapped on the way up */
(function () {
  const { f1, byId, setA, lerp, clamp, rect, circ, ell, path, line } = W2, DK = "rgba(0,0,0,.15)";
  const cap = (x, y0, y1, w, f, r = 0, ox = x, oy = y1) => `<rect x="${f1(x - w / 2)}" y="${f1(y0)}" width="${f1(w)}" height="${f1(y1 - y0)}" rx="${f1(w / 2)}" fill="${f}"${r ? ` transform="rotate(${r} ${f1(ox)} ${f1(oy)})"` : ""}/>`;
  /* hands: the wrist at 0,0, the fingers towards −y, the thumb on the +x side (o.flip mirrors) */
  const HAND = {
    rest: (sk, nl) => cap(12.5, -19, 0, 8.8, sk, 26, 10, -2) + `<rect x="-13.5" y="-17" width="27" height="23" rx="10" fill="${sk}"/>` + [[-9.8, -23], [-3.3, -26.5], [3.4, -26], [9.8, -22]].map(([x, y]) => cap(x, y, -6, 7.4, sk)).join("") + line("M-6.5 -21 V-13 M0.1 -23.5 V-13 M6.6 -21.5 V-13", DK, 1.5) + (nl ? [[-9.8, -21], [-3.3, -24.5], [3.4, -24], [9.8, -20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.7" ry="3.6" fill="${nl}"/>`).join("") + `<path d="M-7 -9.5 h7" stroke="#E7C266" stroke-width="2.6" stroke-linecap="round"/>` : ""),
    open: (sk) => [-34, -13, 7, 27].map((r, i) => cap(0, [-31, -35, -34, -30][i], -6, 7.4, sk, r, 0, -4)).join("") + cap(0, -25, 0, 8.4, sk, 66, 0, -2) + `<ellipse cx="0" cy="-7" rx="13" ry="13" fill="${sk}"/>`,
    fist: (sk) => `<rect x="-14" y="-24" width="28" height="29" rx="11" fill="${sk}"/>` + line("M-6.6 -23 V-12 M0 -24 V-12 M6.6 -23 V-12", DK, 1.7) + cap(0, -13, 13, 8.6, sk, 76, 0, -7) + line("M-10 -3.4 Q0 -1 10 -5.6", DK, 1.5),
  };
  const arm = (id, sl, sk, o = {}) => { const w = o.w || 30; return `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 9}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${Object.entries(HAND).map(([k, f]) => `<g class="h-${k}" opacity="0">${f(sk, o.nails)}</g>`).join("")}</g><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path class="cu" fill="none" stroke="${o.cuff || "rgba(0,0,0,.18)"}" stroke-width="${w - 1}" stroke-linecap="butt"/></g>`; };
  function poseArm(id, S, H, o = {}) {
    const g = byId(id); if (!g) return H; setA(id, "opacity", o.off ? 0 : 1); if (o.off) return H;
    const L = o.len || 118; let dx = H[0] - S[0], dy = H[1] - S[1], d = Math.hypot(dx, dy) || 1;
    if (o.max && d > o.max) { H = [S[0] + dx * o.max / d, S[1] + dy * o.max / d]; dx = H[0] - S[0]; dy = H[1] - S[1]; d = o.max; }
    const ux = dx / d, uy = dy / d, P = o.pole || [-0.4, 0.9], pl = Math.hypot(P[0], P[1]), px = P[0] / pl, py = P[1] / pl, pu = px * ux + py * uy, bend = d < L ? Math.sqrt((L / 2) ** 2 - (d / 2) ** 2) : 0;
    const ex = S[0] + dx / 2 + bend * (px - pu * ux), ey = S[1] + dy / 2 + bend * (py - pu * uy), p = o.sleeve ?? 0.8, q = (s) => g.querySelector("." + s), set = (e, k, v) => { if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
    set(q("sk"), "d", `M${f1(S[0])} ${f1(S[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    const e1 = p < 0 ? [lerp(S[0], ex, -p), lerp(S[1], ey, -p)] : [lerp(ex, H[0], p), lerp(ey, H[1], p)], e0 = p < 0 ? S : [ex, ey];
    set(q("sl"), "d", p < 0 ? `M${f1(S[0])} ${f1(S[1])} L${f1(e1[0])} ${f1(e1[1])}` : `M${f1(S[0])} ${f1(S[1])} L${f1(ex)} ${f1(ey)} L${f1(e1[0])} ${f1(e1[1])}`);
    { const l = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]) || 1, vx = (e1[0] - e0[0]) / l, vy = (e1[1] - e0[1]) / l; set(q("cu"), "d", `M${f1(e1[0] + vx * 3)} ${f1(e1[1] + vy * 3)} L${f1(e1[0] + vx * 10)} ${f1(e1[1] + vy * 10)}`); }
    const r = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90 + (o.hrot || 0), k = o.hs || 1;
    set(q("hd"), "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) scale(${(o.flip ? -1 : 1) * k} ${k})`);
    for (const h in HAND) set(q("h-" + h), "opacity", (o.hand || "rest") === h ? "1" : "0");
    return H;
  }
  const legs = (id, col, shoe = "#1c1c1c", o = {}) => `<clipPath id="${id}c" clipPathUnits="userSpaceOnUse"><rect id="${id}cr" x="-3000" y="0" width="6000" height="3000"/></clipPath><ellipse id="${id}s" cx="0" cy="0" rx="10" ry="3" fill="rgba(60,35,15,.17)"/><g clip-path="url(#${id}c)">${[0, 1].map((i) => `<path id="${id}b${i}" fill="none" stroke="${col}" stroke-linecap="round" stroke-linejoin="round"/><path id="${id}k${i}" fill="none" stroke="rgba(255,255,255,.10)" stroke-linecap="round"/>`).join("")}<path id="${id}g" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="3" stroke-linecap="round"/></g>${[0, 1].map((i) => `<g id="${id}f${i}">${o.slipper ? slipper(i) : `<ellipse cx="0" cy="0" rx="22" ry="11" fill="${shoe}"/><path d="M-20 4 Q0 13 20 4" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2.5"/>`}</g>`).join("")}`;
  const slipper = () => `<ellipse cx="0" cy="1" rx="25" ry="12" fill="#7A5A3A"/><path d="M-24 0 Q-22 -17 0 -18 Q22 -17 24 0 Q0 9 -24 0Z" fill="#B5473F"/><path d="M-13 -15 V2 M0 -18 V4 M13 -15 V2 M-22 -7 Q0 -1 22 -7" stroke="#E7C266" stroke-width="2.4" fill="none"/><path d="M-24 0 Q0 9 24 0" stroke="#F2EFE6" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  /* o.foot = [[dx, dy], [dx, dy]] per foot (stretched out / a step), o.knee = [dy, dy] (the bouncing knee), o.up = the body's bob (the trousers rise with the hem), o.spread */
  function poseLegs(id, X, FY, s, q, o = {}) {
    const hip = FY - lerp(132, 70, q) * s, sit = lerp(0, 1, q), F = o.foot || [[0, 0], [0, 0]], up = (o.up || 0) * s, w = lerp(28, 37, sit) * s;
    setA(`${id}cr`, "y", f1(hip + 4 * s - 24 * s * sit - up)); setA(`${id}s`, "cx", f1(X)); setA(`${id}s`, "cy", f1(FY + 2)); setA(`${id}s`, "rx", f1(66 * s)); setA(`${id}s`, "ry", f1(9 * s));
    [0, 1].forEach((i) => { const sd = i ? 1 : -1, hx = X + sd * 17 * s, kx = X + sd * lerp(18, 31, sit) * s * (o.spread || 1) + F[i][0] * 0.45, ky = lerp(FY - 70 * s, hip + 10 * s, sit) + F[i][1] * 0.25 + (o.knee ? o.knee[i] : 0), fx = X + sd * lerp(19, 31, sit) * s * (o.spread || 1) + F[i][0], fy = FY - 14 * s + F[i][1];
      setA(`${id}b${i}`, "d", `M${f1(hx)} ${f1(hip + 4 * s - up)} L${f1(kx)} ${f1(ky)} L${f1(fx)} ${f1(fy)}`); setA(`${id}b${i}`, "stroke-width", f1(w));
      setA(`${id}k${i}`, "d", `M${f1(kx - 6 * s)} ${f1(ky - 6 * s * sit)} L${f1(kx - 6 * s + (fx - kx) * 0.6)} ${f1(ky + (fy - ky) * 0.6)}`); setA(`${id}k${i}`, "stroke-width", f1(5 * s));
      setA(`${id}f${i}`, "transform", `translate(${f1(fx + sd * 4 * s)} ${f1(fy + 8 * s)}) rotate(${f1((o.frot || [0, 0])[i])}) scale(${f1(s * 100) / 100} ${f1(s * 100 * (o.toe ? 1 + o.toe : 1)) / 100})`); });
    setA(`${id}g`, "d", sit > 0.4 ? `M${f1(X)} ${f1(hip - 2 * s)} V${f1(hip + 22 * s)}` : "M0 0");
  }
  window.RIG = { arm, poseArm, legs, poseLegs, HAND, cap };
})();
