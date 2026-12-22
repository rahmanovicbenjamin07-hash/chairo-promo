/* lib/kosa.js: THE HAIR. One material for the whole film, drawn as combed locks (tapered ribbons + strand lines + a satin shine):
     KOSA.head(o)            → { back, front } SVG for a person's own hair (fringe length, sides, volume, blow)
     KOSA.flood(g, C, o)     → a depth layer of the street's hair on a canvas in screen px (surface = o.surf(x), world y)
     KOSA.fall(g, P, o)      → a bundle hanging down (out of a window, over the lens)
   Pure functions of their arguments (seek-safe): "randomness" is a hash of the lock's number. */
(function () {
  const { sin, cos, PI, max, min, abs, pow, floor } = Math, f1 = (v) => Math.round(v * 10) / 10, lerp = (a, b, p) => a + (b - a) * p, clamp = (v, a = 0, b = 1) => max(a, min(b, v));
  const h = (n) => { const x = sin(n * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
  const PAL = {
    flood: { d: "#34190D", b: "#57301B", m: ["#57301B", "#63381F", "#6E4026", "#5E351E"], l: "#A06A41", s: "#E0AC7A" },
    haris: { d: "#26150C", b: "#3A2212", m: ["#3A2212", "#442917", "#4C2F1C"], l: "#6E4629", s: "#A06F48" },
    dino: { d: "#6E4322", b: "#9A6234", m: ["#9A6234", "#A56C3B", "#8F5A2F"], l: "#C48A52", s: "#E6B57C" },
    tv: { d: "#5B2A17", b: "#8A4426", m: ["#8A4426", "#964D2C", "#7E3D22"], l: "#B5683E", s: "#DE9A6C" },
    crna: { d: "#0F0C0C", b: "#211A1A", m: ["#211A1A", "#2A2121", "#1B1515"], l: "#4A3D3B", s: "#7A6864" },
    plava: { d: "#9A7236", b: "#CDA052", m: ["#CDA052", "#D6AC60", "#C4964A"], l: "#E8C987", s: "#F7E6B8" },
    emir: { d: "#3E2615", b: "#5B3A22", m: ["#5B3A22", "#664228", "#52341E"], l: "#8A5F3C", s: "#B98A60" },
  };
  /* a ribbon: centre line p(u), half width w(u) → [left side, right side] */
  const ribbon = (p, w, n = 14) => { const A = [], B = [], q = []; for (let i = 0; i <= n; i++) q.push(p(i / n)); for (let i = 0; i <= n; i++) { const a = q[max(0, i - 1)], b = q[min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ww = w(i / n); A.push([q[i][0] + dy / L * ww, q[i][1] - dx / L * ww]); B.push([q[i][0] - dy / L * ww, q[i][1] + dx / L * ww]); } return [A, B, q]; };
  const D = (pts, z) => "M" + pts.map((q) => `${f1(q[0])} ${f1(q[1])}`).join("L") + (z ? "Z" : "");
  const bez = (a, b, c, d) => (u) => { const v = 1 - u; return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]; };
  const tip = (W) => (u) => W * (0.55 + 0.45 * sin(PI * min(1, u * 1.1 + 0.12))) * pow(max(0, 1 - pow(u, 3.2)), 0.8);
  function lockS(p, W, P, i, o = {}) {
    const [A, B, q] = ribbon(p, tip(W)), off = (k, a, b) => { const r = []; for (let j = a; j <= b; j++) r.push([lerp(A[j][0], B[j][0], k), lerp(A[j][1], B[j][1], k)]); return D(r); }, s0 = o.sh ?? 4;
    return `<path d="${D(A.concat(B.slice().reverse()), 1)}" fill="${P.m[i % P.m.length]}"/><path d="${off(0.93, 1, 13)}" stroke="${P.d}" stroke-width="${f1(W * 0.16 + 0.8)}" opacity=".55" fill="none"/><path d="${off(0.55, 2, 12)}" stroke="${P.d}" stroke-width="1.3" opacity=".4" fill="none"/>` +
      (o.noShine ? "" : `<path d="${off(0.3, s0, s0 + 4)}" stroke="${P.l}" stroke-width="${f1(W * 0.3)}" stroke-linecap="round" opacity=".85" fill="none"/><path d="${off(0.34, s0 + 1, s0 + 3)}" stroke="${P.s}" stroke-width="${f1(W * 0.14)}" stroke-linecap="round" opacity=".8" fill="none"/>`);
  }
  /* a person's hair in people2d head units (head: centre 80 106, r 60). fr = where the fringe ends (y), sl = where the sides end (y), v = volume,
     blow 0…1 = the fringe lifted off the face, sw = sideways sway of the tips, part = the fringe is drawn aside */
  function head(o) {
    const P = PAL[o.pal || "haris"], v = o.v ?? 8, fr = o.fr ?? 92, sl = o.sl ?? 120, bl = o.blow || 0, sw = o.sw || 0, cy = 100, R = 61 + v, seed = o.seed || 1;
    const yS = min(sl, 150), top = []; for (let a = -100; a <= 100; a += 5) { const r = R + 2.4 * sin(a * 0.19 + seed) + (abs(a) > 70 ? 2 : 0); top.push([80 + r * sin(a * PI / 180), cy - (r + v * 0.25) * cos(a * PI / 180)]); }
    let back = `<path d="${D(top)} L${f1(80 + 50)} ${f1(yS)} L132 96 Q126 64 80 62 Q34 64 28 96 L30 ${f1(yS)}Z" fill="${P.b}"/>`;
    /* combed strands over the crown */
    for (let i = 0; i < 9; i++) { const a = -78 + i * 19.5, x1 = 80 + (R - 3) * sin(a * PI / 180), y1 = cy - (R - 3) * cos(a * PI / 180); if (i === 4) continue; back += `<path d="M${f1(82 + a * 0.1)} ${f1(cy - R + 6)} Q${f1(lerp(82, x1, 0.55))} ${f1(y1 - 6 + abs(a) * 0.05)} ${f1(x1)} ${f1(y1 + 10)}" stroke="${i % 2 ? P.d : P.l}" stroke-width="${i % 2 ? 2 : 3}" opacity="${i % 2 ? 0.5 : 0.55}" fill="none" stroke-linecap="round"/>`; }
    let front = "";
    /* the sides: they run past the ears, over the shoulders and on down */
    const nS = 4; for (const s of [-1, 1]) for (let i = 0; i < nS; i++) { const j = i + (s > 0 ? 10 : 0) + seed * 3, xe = 80 + s * (R - 4 - i * 9 + (h(j) - 0.5) * 6 + max(0, sl - 160) * 0.16 * (1 - i * 0.3)), ye = sl - i * 9 + 14 * (h(j + 5) - 0.5); if (ye < 74) continue; const wv = clamp((sl - 140) / 120) * 9;
      front += lockS(bez([80 + s * (26 + i * 4), cy - R + 10 + i * 3], [80 + s * (R + 8 - i * 6), cy - R + 22 + i * 6], [80 + s * (R + 4 - i * 9 + wv * sin(j)), lerp(80, ye, 0.55)], [xe + sw * 0.5 + wv * cos(j * 2), ye]), 10 + clamp((sl - 130) / 100) * 4, P, j, { sh: 5 }); }
    /* the fringe: locks from the crown down over the face; order from the outside in, so the middle ones lie on top */
    const N = 9, ord = [0, 8, 1, 7, 2, 6, 3, 5, 4], len = fr - 40; for (const i of ord) { const q = (i - 4) / 4, j = i + seed * 7, xe = 80 + q * 53 + 6 * (h(j) - 0.5), yb = fr - 9 * q * q * clamp((fr - 80) / 40) + 9 * (h(j + 3) - 0.5), up = bl * (0.75 + 0.5 * h(j + 9)); if (len < 12) continue;
      const ye = lerp(yb, 30 - 22 * (1 - q * q), up), x2 = xe + sw + up * q * 26, xm = lerp(80 + q * 42, xe, 0.7);
      front += lockS(bez([80 + q * 24, cy - R + 5], [80 + q * 50, cy - R + 10 - up * 20], [xm + up * q * 34, lerp(min(74, yb - 6), 14, up)], [x2, ye]), o.dense || 11.5, P, j, { sh: 4 }); }
    return { back, front };
  }
  /* ---------------- canvas ---------------- */
  const poly = (g, A, B) => { g.beginPath(); g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < A.length; i++) g.lineTo(A[i][0], A[i][1]); for (let i = B.length - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.closePath(); };
  const run = (g, A, B, k, a, b) => { g.beginPath(); for (let j = a; j <= b; j++) { const x = lerp(A[j][0], B[j][0], k), y = lerp(A[j][1], B[j][1], k); j === a ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); };
  function lockC(g, p, w, P, i, o = {}) {
    const n = o.n || 16; let [A, B] = ribbon(p, w, n); if (o.flip) [A, B] = [B, A]; const W = o.W || 10; g.lineCap = "round"; g.lineJoin = "round";
    poly(g, A, B); g.fillStyle = P.m[((i % P.m.length) + P.m.length) % P.m.length]; g.fill();
    g.globalAlpha = 0.55; g.strokeStyle = P.d; g.lineWidth = W * 0.13; run(g, A, B, 0.95, 0, n); g.globalAlpha = 0.34; g.lineWidth = W * 0.06; run(g, A, B, 0.66, 1, n - 1); run(g, A, B, 0.42, 1, n - 1); g.globalAlpha = 0.5; g.strokeStyle = P.l; g.lineWidth = W * 0.05; run(g, A, B, 0.2, 1, n - 1); g.globalAlpha = 1;
    for (const [a, b] of o.shine || []) { sheen(g, A, B, 0.12, 0.52, a, b, P.l, 0.7); sheen(g, A, B, 0.22, 0.4, a + (b - a) * 0.2, b - (b - a) * 0.2, P.s, 0.62); }
  }
  /* the satin shine: a slim lens along the lock, between k0 and k1 of its width */
  function sheen(g, A, B, k0, k1, a, b, col, op) { const n = A.length - 1, m = 9, U = [], V = []; for (let i = 0; i <= m; i++) { const q = clamp(a + (b - a) * i / m) * n, j = min(n - 1, floor(q)), f = q - j, pa = [lerp(A[j][0], A[j + 1][0], f), lerp(A[j][1], A[j + 1][1], f)], pb = [lerp(B[j][0], B[j + 1][0], f), lerp(B[j][1], B[j + 1][1], f)], c = (k0 + k1) / 2, hw = (k1 - k0) / 2 * sin(PI * i / m); U.push([lerp(pa[0], pb[0], c - hw), lerp(pa[1], pb[1], c - hw)]); V.push([lerp(pa[0], pb[0], c + hw), lerp(pa[1], pb[1], c + hw)]); } poly(g, U, V); g.globalAlpha = op; g.fillStyle = col; g.fill(); g.globalAlpha = 1; }
  /* a depth layer of the flood. C = camera, o: { Z, surf(x) → y, t, S = lock size, dir ±1 (which way it is combed), pal, shade 0…1 (darker, further), seed, fly } */
  function flood(g, C, o) {
    const k = 1000 / (o.Z - C.z), X0 = C.x - 560 / k - 60, X1 = C.x + 560 / k + 60, P = PAL[o.pal || "flood"], S = o.S || 26, sf = o.surf, dir = o.dir || 1, yB = C.y + 980 / k; let any = false; for (let x = X0; x <= X1; x += (X1 - X0) / 12) if (sf(x) < yB) any = true; if (!any) return;
    g.save(); g.translate(540 - k * C.x, 960 - k * C.y); g.scale(k, k);
    const lob = (x) => sf(x), st = S * 0.5; g.beginPath(); g.moveTo(X0, yB + 40); for (let x = X0; x <= X1 + st; x += st) g.lineTo(x, lob(x) + S * 0.35); g.lineTo(X1 + st, yB + 40); g.closePath(); const gr = g.createLinearGradient(0, sf(C.x), 0, sf(C.x) + S * 16); gr.addColorStop(0, P.b); gr.addColorStop(1, P.d); g.fillStyle = gr; g.fill();
    /* rows from the bottom up: every lock starts at the comb line above and sweeps sideways and down to its tip */
    /* like a giant haircut in layers: every lock starts under the row above, falls in one soft S towards the comb side and ends in a point */
    const RH = S * 3.1, LEN = S * (o.LEN || 9.4), rows = min(9, Math.ceil((yB - min(sf(X0), sf(C.x), sf(X1))) / RH) + 1), flow = o.flow || 0, pitch = S * 0.92, SL = o.slant ?? 0.95;
    for (let r = rows - 1; r >= 0; r--) { const i0 = floor((X0 - LEN * 1.4 - abs(flow)) / pitch) - 1, i1 = Math.ceil((X1 + LEN * 1.4 + abs(flow)) / pitch) + 1;
      for (let ii = i0; ii <= i1; ii++) { const i = dir > 0 ? i1 + i0 - ii : ii, id = i * 7 + r * 131 + (o.seed || 0) * 977, hh = h(id), xs = (i + 0.5 * hh) * pitch + flow, L = LEN * (0.82 + 0.36 * h(id + 2)), sway = S * 0.3 * sin((o.t || 0) * 0.8 + i * 0.35 + r), wv = S * 0.42;
        if (xs + dir * L * SL < X0 - S * 2 && xs < X0 - S * 2 || xs + dir * L * SL > X1 + S * 2 && xs > X1 + S * 2) continue;
        const p = (u) => { const x = xs + dir * L * SL * (0.25 * u + 0.75 * pow(u, 1.25)) + sway * u + wv * sin(u * 4.6 + i * 0.16 + r * 1.7); return [x, sf(x) + r * RH - S * 0.1 + L * 0.62 * pow(u, 1.12) - (r ? 0 : S * 0.7 * sin(PI * min(1, u * 2.2)))]; };
        const w = (u) => S * (0.6 + 0.16 * hh) * (0.5 + 0.5 * sin(PI * min(1, u * 1.15 + 0.12))) * pow(max(0, 1 - pow(u, 3.4)), 0.75), c0 = 0.27 + 0.05 * sin(i * 0.5 + r) + 0.05 * h(id + 4);
        lockC(g, p, w, P, floor(h(id + 6) * 4), { W: S * 1.2, flip: dir < 0, shine: [[c0, c0 + 0.24 + 0.08 * hh]], n: 14 }); } }
    /* flyaways over the crest: single hairs, a few curls */
    g.lineCap = "round"; const fp = S * 2.2; for (let i = floor(X0 / fp); i <= X1 / fp; i++) { const a = h(i * 3 + 7 + (o.seed || 0)), x = (i + a) * fp + flow, y = sf(x), L = S * (1.6 + 2.2 * h(i + 40)), up = S * (0.4 + 0.7 * h(i + 80)); g.strokeStyle = i % 3 ? P.b : P.l; g.globalAlpha = 0.9; g.lineWidth = S * 0.075; g.beginPath(); g.moveTo(x - dir * L * 0.5, sf(x - dir * L * 0.5) + S * 0.3); g.bezierCurveTo(x - dir * L * 0.1, y - up * 1.5, x + dir * L * 0.4, y - up * 1.3, x + dir * L * 0.75, sf(x + dir * L * 0.75) + S * 0.1); g.stroke(); g.globalAlpha = 1; }
    if (o.shade) { g.globalCompositeOperation = "source-atop"; g.globalAlpha = o.shade; g.fillStyle = o.shadeC || "#E2C6AE"; g.fillRect(X0, -3000, X1 - X0, 9000); }
    g.restore();
  }
  /* hair hanging down from a line: P = { x, y, w, len } in the units of the current transform */
  function fall(g, q, o = {}) {
    const P = PAL[o.pal || "flood"], n = o.n || 7, t = o.t || 0; if (q.len < 4) return; const LW = q.w / n * 1.25;
    const ord = [...Array(n).keys()].sort((a, b) => abs(b - (n - 1) / 2) - abs(a - (n - 1) / 2));
    for (const i of ord) { const f = (i - (n - 1) / 2) / ((n - 1) / 2), id = i * 13 + (o.seed || 0) * 71, y0 = q.y + (o.root || 0) * h(id + 3), L = q.len * (0.82 + 0.26 * h(id)), am = q.w * 0.05 * min(1, L / (q.w * 1.2));
      const p = (u) => { const y = L * u, roll = min(1, u * L / (q.w * 0.3)); return [q.x + f * q.w * (0.42 + 0.05 * sin(u * 3 + f) + (o.spread || 0) * u) + am * sin(u * (3 + L / (q.w * 0.9)) + h(id + 1) * 3 + t * 0.7) * u, y0 + y - (o.sill ?? 0) * (1 - roll)]; };
      const s0 = (o.sh ?? 0.22) + 0.06 * h(id + 2) + (o.wave ? o.wave * sin(i * 0.45) : 0); lockC(g, p, (u) => LW * (0.75 + 0.25 * sin(PI * min(1, u + 0.2))) * pow(max(0, 1 - pow(u, 5)), 0.7), P, floor(h(id + 6) * 4), { W: LW * 2, n: 22, shine: o.lens ? [[s0, s0 + 0.13], [s0 + 0.3, s0 + 0.44], [s0 + 0.58, s0 + 0.7]] : [[s0, s0 + 0.2], [s0 + 0.42, s0 + 0.55]] }); }
  }
  window.KOSA = { head, flood, fall, lockC, lockS, ribbon, bez, tip, h, PAL };
})();
