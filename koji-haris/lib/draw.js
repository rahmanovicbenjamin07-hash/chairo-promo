/* lib/draw.js: small drawing helpers for a picture that is drawn fresh for every frame (strings of SVG), the hands (shapes of pod-peskirom's kit2d / arms, here as pure strings), an arm with a real elbow, the straight razor, the small phone. No state, no ids that change between two renders of the same frame (uid is reset per frame). */
window.DR = (function () {
  const f = (v) => Math.round(v * 100) / 100, PI = Math.PI, D2R = PI / 180, sin = Math.sin, cos = Math.cos;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, q) => a + (b - a) * q;
  let n = 0; const reset = () => { n = 0; }, uid = (p = "u") => `${p}${n++}`;
  const rect = (x, y, w, h, c, r = 0, ex = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(r)}" fill="${c}" ${ex}/>`;
  const circ = (x, y, r, c, ex = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" ${ex}/>`;
  const ell = (x, y, a, b, c, ex = "") => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${c}" ${ex}/>`;
  const path = (d, c, ex = "") => `<path d="${d}" fill="${c}" ${ex}/>`;
  const line = (d, c, w, ex = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const g = (tr, b, ex = "") => `<g ${tr ? `transform="${tr}"` : ""} ${ex}>${b}</g>`;
  const at = (x, y, r = 0, s = 1, sy = s) => `translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ""}${s !== 1 || sy !== 1 ? ` scale(${s.toFixed(4)} ${sy.toFixed(4)})` : ""}`;
  const hex = (h) => { const v = parseInt(h.slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255]; };
  const mix = (a, b, q) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(lerp(v, B[i], clamp(q))).toString(16).padStart(2, "0")).join(""); };
  const dk = (h, q = 0.42) => mix(h, "#743316", q);
  const p2 = (p) => `${f(p[0])} ${f(p[1])}`;

  /* ================= hands: centre 0 0, the fingers point up ================= */
  const HAND = {
    flat: (sk) => [[-17.5, -60, -6], [-6, -68, -2], [6, -67, 2], [17.5, -58, 7]].map(([x, y, r]) => rect(x - 6.2, y, 12.4, 60, sk, 6.2, `transform="rotate(${r} ${x} 0)"`)).join("") + rect(-6.5, -36, 13, 42, sk, 6.5, 'transform="translate(20 4) rotate(44)"') + path("M-24 -16 Q-25 24 0 27 Q25 24 24 -16Z", sk) + line("M-11.8 -16 L-12.6 -52 M0 -16 V-58 M11.8 -16 L13 -51", "rgba(0,0,0,.17)", 2.2),
    rest: (sk) => path("M-23 -12 Q-25 26 -4 30 Q20 30 24 -12Z", sk) + [[-17, -56, -1], [-5.8, -65, 0], [5.8, -64, 1], [17, -54, 2]].map(([x, y, r]) => rect(x - 6.6, y, 13.2, -y + 2, sk, 6.6, `transform="rotate(${r} ${x} 0)"`)).join("") + line("M-11.4 -10 L-11.8 -48 M0 -10 V-56 M11.4 -10 L12.2 -46", "rgba(0,0,0,.17)", 2.4) + rect(-6, -30, 12, 36, sk, 6, 'transform="translate(-21 8) rotate(-22)"'),
    open: (sk) => [[-15.5, 42, -23], [-5.6, 52, -8], [5.6, 55, 6], [15.5, 48, 20]].map(([x, l, r]) => rect(x - 6.5, -6 - l, 13, l + 14, sk, 6.5, `transform="rotate(${r} ${x} 4)"`)).join("") + rect(-6.8, -38, 13.6, 46, sk, 6.8, 'transform="translate(16 13) rotate(56)"') + path("M-22 -8 Q-26 14 -13 27 Q0 32 13 27 Q26 14 22 -8 Q0 -18 -22 -8Z", sk) + line("M-13 9 Q0 1 15 5 M-9 20 Q-3 10 9 9", "rgba(120,50,20,.22)", 2.4),
    fist: (sk) => rect(-14, -17, 27, 36, sk, 11) + [0, 1, 2, 3].map((i) => rect(-17 + [2, 0, 1, 4][i], -19 + i * 9.6, 30 - [2, 0, 1, 4][i], 10.6, sk, 5.3) + (i < 3 ? rect(-13, -9.6 + i * 9.6, 22, 1.6, "rgba(0,0,0,.18)") : "")).join(""),
    point: (sk) => g("rotate(-6)", rect(-19, -15, 38, 37, sk, 13) + rect(6.5, -60, 13.6, 62, sk, 6.8, 'transform="rotate(5 13 0)"') + line("M6.4 -14 Q5 -4 6.6 4", "rgba(0,0,0,.26)", 2.4) + [0, 1, 2].map((i) => rect(-20.5 + i * 9, -21 + [3, 0.6, 0][i], 9.6, 25, sk, 4.8)).join("") + line("M-11.2 -15 V1 M-2.2 -17 V2", "rgba(0,0,0,.2)", 2.2) + g("rotate(-14 8 9)", rect(-12, 2.6, 33, 12.6, sk, 6.3) + line("M-10 4 Q-14 8.8 -9.4 14.2 H8", "rgba(0,0,0,.2)", 2.2))),
    /* four fingers over an edge (arm of the chair, top of the chair): knuckles up, the fingers hang down */
    grip: (sk) => path("M-25 -8 Q-24 -26 0 -28 Q24 -26 25 -8 L23 8 H-23Z", sk) + [-18, -6.2, 5.8, 17.4].map((x, i) => rect(x - 6.3, -12, 12.6, [33, 39, 38, 31][i], sk, 6.3)).join("") + line("M-12.2 -6 V18 M-0.2 -6 V22 M11.700 -6 V18", "rgba(0,0,0,.2)", 2.4),
  };
  const HS = { flat: 0.62, rest: 0.62, open: 0.8, fist: 0.92, point: 0.84, grip: 0.74 };
  /* o.cont: a thin darker contour (skin on skin) */
  const hand = (k, x, y, r, s, sk, o = {}) => { const b = HAND[k](sk), q = HS[k] * s * (o.hs || 1); return g(at(x, y, r, o.m ? -q : q, q), (o.cont ? `<g stroke="${dk(sk)}" stroke-width="5.2" stroke-linejoin="round">${HAND[k](dk(sk)).replace(/stroke="rgba[^"]*" stroke-width="[^"]*"/g, 'stroke="none"')}</g>` : "") + b); };

  /* an arm: S0 shoulder, H hand; a / b = upper arm, forearm; el = where the elbow points; sl = sleeve, short = it ends over the elbow. → { s, X, H } */
  function arm(S0, H, o) {
    const s = o.s, a = (o.a || 58) * s, b = (o.b || 62) * s, w = s * (o.w || 1); let dx = H[0] - S0[0], dy = H[1] - S0[1], d = Math.hypot(dx, dy) || 1; const R = a + b - 0.5;
    if (d > R) { H = [S0[0] + dx * R / d, S0[1] + dy * R / d]; dx = H[0] - S0[0]; dy = H[1] - S0[1]; d = R; } if (d < Math.abs(a - b) + 1) d = Math.abs(a - b) + 1;
    const u = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - u * u)); let nx = -dy / d, ny = dx / d; const E = o.el || [1, 0.3]; if (nx * E[0] + ny * E[1] < 0) { nx = -nx; ny = -ny; }
    const X = [S0[0] + dx / d * u + nx * h, S0[1] + dy / d * u + ny * h], fx = H[0] - X[0], fy = H[1] - X[1], fl = Math.hypot(fx, fy) || 1, C = [H[0] - fx / fl * 15 * s, H[1] - fy / fl * 15 * s], an = Math.atan2(fx, -fy) / D2R;
    let t = "";
    if (o.short) { const M = [lerp(S0[0], X[0], 0.7), lerp(S0[1], X[1], 0.7)]; t += line(`M${p2([lerp(S0[0], X[0], 0.34), lerp(S0[1], X[1], 0.34)])} L${p2(X)}`, dk(o.sk, 0.3), 27 * w) + line(`M${p2([lerp(S0[0], X[0], 0.34), lerp(S0[1], X[1], 0.34)])} L${p2(M)}`, dk(o.sl, 0.2), 38 * w) + line(`M${p2(S0)} L${p2(X)}`, o.sk, 23 * w) + line(`M${p2(S0)} L${p2(M)}`, o.sl, 33 * w) + (h > 40 * s ? line(`M${p2(X)} L${p2(H)}`, dk(o.sk, 0.3), 27 * w) : "") + line(`M${p2(X)} L${p2(H)}`, o.sk, 23 * w); }
    else { const px = -fy / fl * 12 * w, py = fx / fl * 12 * w; t += line(`M${p2(C)} L${p2(H)}`, o.sk, 23 * w) + line(`M${p2(S0)} L${p2(X)} L${p2(C)}`, o.sl, 31 * w) + line(`M${p2([C[0] + px, C[1] + py])} L${p2([C[0] - px, C[1] - py])}`, o.cf || "rgba(0,0,0,.2)", 7 * w) + (h > 12 * s ? line(`M${p2([X[0] - nx * 13 * w, X[1] - ny * 13 * w])} L${p2([X[0] - nx * 3 * w, X[1] - ny * 3 * w])}`, "rgba(0,0,0,.16)", 3.4 * w) : ""); }
    if (o.hand) t += hand(o.hand, H[0], H[1], o.abs != null ? o.abs : an + (o.r || 0), s, o.sk, { m: o.m, hs: o.hs, cont: o.cont });
    return { s: t, X, H, an };
  }

  /* ================= the straight razor: 0 0 = the pivot, the blade lies to the left, its EDGE is the upper long side; h = the handle's angle. len = blade */
  const STEEL = "#D3DADF", STEEL2 = "#8F9AA4", STEEL3 = "#EEF3F6";
  const blade = (len = 150, hh = 34) => path(`M-26 ${f(-hh * 0.28)} L-40 ${f(-hh * 0.5)} H${-len + 8} Q${-len} ${f(-hh * 0.5)} ${-len} ${f(-hh * 0.3)} V${f(hh * 0.4)} Q${-len} ${f(hh * 0.5)} ${-len + 7} ${f(hh * 0.5)} H-36 L-26 ${f(hh * 0.3)}Z`, STEEL)
    + path(`M-38 ${f(hh * 0.22)} H${-len} V${f(hh * 0.4)} Q${-len} ${f(hh * 0.5)} ${-len + 7} ${f(hh * 0.5)} H-36Z`, STEEL2) + rect(-len + 2, -hh * 0.5, len - 44, 3.2, "#FFFFFF", 1.6) + path(`M${-len * 0.55} ${f(-hh * 0.5)} h${f(len * 0.16)} l-${f(hh * 0.5)} ${f(hh * 0.72)} h-${f(len * 0.16)}Z`, "#fff", 'opacity=".55"') + rect(-28, -hh * 0.26, 46, hh * 0.52, STEEL2, 4);
  const handle = (r, len = 170) => g(`rotate(${f(r)})`, rect(-12, -11, len, 22, "#2A211C", 10) + rect(-4, -7, len - 18, 4.5, "rgba(255,255,255,.22)", 2) + circ(0, 0, 6, "#E7C266") + circ(len - 26, 0, 5, "#E7C266"));
  /* the foam that rides on the edge: q = how much */
  const ridge = (len, hh, q, x0 = -44, w = 70) => { if (q <= 0) return ""; let o = ""; const c = -len + 14 + (len - 60) * 0.42; for (let i = -3; i <= 3; i++) o += circ(c + i * w / 7, -hh * 0.5 - 3 * q - (3 - Math.abs(i)) * 2.6 * q, (7 + (3 - Math.abs(i)) * 2.4) * (0.5 + 0.5 * q), i % 2 ? "#F1EFE6" : "#FDFCF8"); return o; };
  const razor = (x, y, r, s, o = {}) => { const len = o.len || 150, hh = o.hh || 34; return g(at(x, y, r, o.m ? -s : s, s), (o.noH ? "" : handle(o.h ?? 62, o.hl || 150)) + blade(len, hh) + ridge(len, hh, o.foam || 0)); };
  /* the small phone, its back to us (held between ear and shoulder) */
  const cell = (x, y, r, s) => g(at(x, y, r, s), rect(-15, -46, 30, 92, "#1B1D22", 8) + rect(-12.500, -43, 25, 86, "#2B2F37", 6) + rect(-9, -39, 11, 20, "#15171B", 5) + circ(-3.5, -34, 3, "#454B56") + circ(-3.5, -24.500, 3, "#454B56"));
  return { f, clamp, lerp, reset, uid, rect, circ, ell, path, line, g, at, mix, dk, p2, hand, arm, blade, handle, razor, ridge, cell, D2R, STEEL, STEEL2, STEEL3 };
})();
