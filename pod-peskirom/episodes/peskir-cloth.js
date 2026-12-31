/* episodes/peskir-cloth.js: the towel. CLOTH(W, M) →
   html(id) / draw(id, state): one towel = an outline of 12 points + the waffle weave (cells of 13 units: a thread of 4, a gap of 9), a pure function of its state; states can be mixed (mix), so it never swaps drawings;
   weave(ctx, …): the SAME cells drawn as ropes for THE MOVE: at the head's own matrix times the camera, so the cloth on his face is the cloth we fly through. AIM = the gap we go through. */
window.CLOTH = function (W, M) {
  const { f1, lerp, clamp, byId, setA, setO, setT, ell, path } = W, P = 13, G = 9, AIM = [80, 124], X = [-7, 7], Y = [-6, 7];
  const FACE = [[11, 92], [45, 77], [80, 73], [115, 77], [149, 92], [157, 128], [164, 168], [153, 207], [80, 187], [7, 207], [-4, 168], [3, 128]];   /* laid over the face: the two lower corners hang down at the sides */
  /* the shout: hinged at the forehead, the free edge blown up from the chin over the hair; the two lower corners stay in his fists, the whole face is free */
  const BLOW = [[14, 88], [46, 75], [80, 71], [114, 75], [146, 88], [153, 72], [160, 48], [161, 20], [80, 8], [-1, 20], [0, 48], [7, 72]];
  const closed = (p) => { const n = p.length; let d = `M${f1(p[0][0])} ${f1(p[0][1])}`; for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; d += ` C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; } return d + "Z"; };
  let pits = ""; for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const x = AIM[0] + i * P - G / 2, y = AIM[1] + j * P - G / 2, r = 1.8, s = G - 2 * r; pits += `M${x + r} ${y} h${s} q${r} 0 ${r} ${r} v${s} q0 ${r} ${-r} ${r} h${-s} q${-r} 0 ${-r} ${-r} v${-s} q0 ${-r} ${r} ${-r}Z`; }
  const BASE = "#FBF8F2", PIT = "#EFE9DD";
  /* s1 = the soft shade of the right side; eyes, nose, mouth = what shows through the wet cloth */
  const html = (id) => `<g id="${id}"><clipPath id="${id}C"><path id="${id}O"/></clipPath><path id="${id}B" fill="${BASE}"/><g clip-path="url(#${id}C)"><g id="${id}W"><path d="${pits}" fill="${PIT}"/><g id="${id}S"><path d="M-40 160 H200" stroke="#5F9C95" stroke-width="5"/><path d="M-40 168 H200" stroke="#5F9C95" stroke-width="2.400"/></g></g>
    <g id="${id}F"><path d="M-8 186 Q36 170 80 166 Q124 170 168 186" stroke="#5F9C95" stroke-width="5" fill="none"/><path d="M-8 194 Q36 178 80 174 Q124 178 168 194" stroke="#5F9C95" stroke-width="2.400" fill="none"/>
      <path d="M120 70 Q140 120 126 220 L190 220 V70Z" fill="rgba(96,74,44,.12)"/><path d="M4 106 Q80 78 156 106" stroke="rgba(110,88,58,.26)" stroke-width="3.400" fill="none"/><path d="M4 97 Q80 68 156 97" stroke="#fff" stroke-width="8" fill="none"/>
      <path d="M21 112 Q14 150 17 200 M30 134 Q25 160 28 196 M139 112 Q146 150 143 200 M130 134 Q135 160 132 196" stroke="rgba(110,88,58,.3)" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M25 114 Q19 150 22 200 M143 114 Q150 150 148 200" stroke="#fff" stroke-width="3.600" fill="none" stroke-linecap="round"/>
      <g id="${id}E"><path d="M45 113 Q58 104 71 113 M89 113 Q102 104 115 113" stroke="rgba(105,82,52,.4)" stroke-width="3.400" fill="none" stroke-linecap="round"/></g><path d="M75 128 Q81 132 87 126" stroke="rgba(105,82,52,.34)" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M80 106 Q77 118 78 125" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g id="${id}K" stroke="rgba(105,82,52,.42)" stroke-width="3" fill="none" stroke-linecap="round"><path d="M56 144 Q46 141 34 144 M104 144 Q114 141 126 144 M59 158 Q52 165 47 176 M101 158 Q108 165 113 176 M66 134 Q62 128 54 124 M94 134 Q98 128 106 124"/></g><ellipse id="${id}M" cx="80" cy="148" rx="14" ry="4" fill="rgba(120,94,60,.3)"/><ellipse id="${id}m" cx="80" cy="149" rx="9" ry="3" fill="rgba(108,80,48,.34)"/></g></g><path id="${id}L" fill="none" stroke="rgba(110,88,58,.5)" stroke-width="4" stroke-linejoin="round"/></g>`;
  const mat = (m) => `matrix(${m.map((v) => v.toFixed(4)).join(" ")})`;
  /* on the face of a posed person: the points and the weave follow the head */
  const on = (st, o = {}) => { const q = (x, y) => M.hp(st, x, y), a = q(0, 0), b = q(100, 0), c = q(0, 100), pf = o.puff || 0, sk = o.suck || 0, bw = o.blow || 0, fl = o.fl || 0;
    const pts = FACE.map(([x, y], i) => { let X1 = x, Y1 = y; if (i === 8) Y1 += 22 * pf - 7 * sk; if (i === 7 || i === 9) { Y1 -= 10 * pf + 3 * sk; X1 += (i === 7 ? 1 : -1) * (16 * pf - 7 * sk); } if (i === 6 || i === 10) X1 += (i === 6 ? 1 : -1) * (10 * pf - 5 * sk); if (bw) { const j = i === 7 || i === 6 ? 1 : i === 9 || i === 10 ? -1 : 0, z = Math.sin(fl * 46 + (j > 0 ? 0 : 1.9)); X1 = lerp(X1, BLOW[i][0] + 3 * j * z + (i === 8 ? 30 * Math.sin(fl * 31) : 0), bw); Y1 = lerp(Y1, BLOW[i][1] + (j ? 5 * z : i === 8 ? 13 * Math.sin(fl * 44) : 0), bw); } return q(X1, Y1); });
    return { p: pts, m: [(b[0] - a[0]) / 100, (b[1] - a[1]) / 100, (c[0] - a[0]) / 100, (c[1] - a[1]) / 100, a[0], a[1]], f: 1 - bw, bw, open: 0, suck: 0, puff: 0, eyes: 0, ...o }; };
  /* a loose piece: middle, width, height, degrees; sag = the upper edge hangs through, w = the wave of the lower edge */
  const loose = (cx, cy, w, h, r = 0, o = {}) => { const s = o.s || 2.1, a = r * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), sg = o.sag || 0, wv = o.wave || 0, tp = o.taper ?? 1, q = (x, y) => [cx + x * ca - y * sa, cy + x * sa + y * ca], u = w / 2, v = h / 2;
    return { p: [q(-u * tp, -v), q(-u * 0.5 * tp, -v + sg), q(0, -v + sg * 1.25), q(u * 0.5 * tp, -v + sg), q(u * tp, -v), q(u * lerp(tp, 1, 0.4), -v * 0.3), q(u, v * 0.35), q(u, v), q(0, v + wv), q(-u, v), q(-u, v * 0.35), q(-u * lerp(tp, 1, 0.4), -v * 0.3)], m: [s * ca, s * sa, -s * sa, s * ca, cx - s * (ca * AIM[0] - sa * AIM[1]), cy - s * (sa * AIM[0] + ca * AIM[1])], f: 0, open: 0, suck: 0, puff: 0, eyes: 0 }; };
  const mix = (A, B, q) => (q <= 0 ? A : q >= 1 ? B : { p: A.p.map((v, i) => [lerp(v[0], B.p[i][0], q), lerp(v[1], B.p[i][1], q)]), m: A.m.map((v, i) => lerp(v, B.m[i], q)), f: lerp(A.f, B.f, q), open: lerp(A.open, B.open, q), suck: lerp(A.suck, B.suck, q), puff: lerp(A.puff, B.puff, q), eyes: lerp(A.eyes, B.eyes, q) });
  function draw(id, s) {
    const d = closed(s.p); ["O", "B", "L"].forEach((k) => setA(id + k, "d", d)); setT(id + "W", mat(s.m)); setT(id + "F", mat(s.m)); setO(id + "F", s.f); setO(id + "S", 1 - s.f); setT(id + "S", `translate(0 ${f1(-133 * (s.bw || 0))})`); if (s.f <= 0) return;
    const op = clamp(s.open), sk = clamp(s.suck), pf = clamp(s.puff);
    /* talking: a soft hollow at the mouth; sucked in: flat and tight, the creases run together, no hole; ny = at the nose (he sniffs) */
    const ny = s.ny ? 1 : 0; setA(id + "M", "cy", 148 - 19 * ny); setA(id + "m", "cy", 149 - 19 * ny); setA(id + "M", "rx", f1(13 + 4 * op + 2 * ny * sk)); setA(id + "M", "ry", f1(2.2 + 9 * op + 1 * sk + 7 * ny * sk)); setO(id + "M", clamp(1.6 - 2 * pf) * (0.5 + 0.5 * Math.max(op, ny * sk))); setA(id + "m", "rx", f1(8 + 3 * op)); setA(id + "m", "ry", f1(1 + 5.5 * op + 4 * ny * sk)); setO(id + "m", clamp(1.6 - 2 * pf) * Math.max(op, ny * sk)); setO(id + "K", clamp(1.6 - 2 * pf) * (0.18 + 0.82 * Math.max(sk, 0.3 * op)));
    setT(id + "E", `translate(0 ${f1(-7 * s.eyes)})`); setO(id + "E", 0.3 + 0.7 * s.eyes);
  }

  /* ================= THE MOVE: the same cells as ropes. A = local → screen matrix, k = zoom against the shop; out = the towel's outline on the screen ================= */
  const step = (k, a, b) => { const x = clamp((Math.log(k) - Math.log(a)) / (Math.log(b) - Math.log(a))); return x * x * (3 - 2 * x); };
  const DARK = "#3A170E", ROPE = 4;
  function weave(ctx, A, k, d) {
    const pit = step(k, 1.35, 5), rp = step(k, 1.5, 5.5), hole = step(k, 4.2, 9), R2 = ROPE / 2, H = P / 2;
    ctx.save(); if (d && k < 14) ctx.clip(new Path2D(d)); ctx.transform(...A);
    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }, inv = 1 / Math.hypot(A[0], A[1]), ix = [], iy = [];
    for (let i = X[0]; i <= X[1]; i++) { const x = (A[0] * (AIM[0] + i * P) + A[4]); if (x > -P / inv && x < 1080 + P / inv) ix.push(i); } for (let j = Y[0]; j <= Y[1]; j++) { const y = (A[3] * (AIM[1] + j * P) + A[5]); if (y > -P / inv && y < 1920 + P / inv) iy.push(j); }
    /* the gaps: from the cream of the cloth to the dark behind it; in the middle one the dark opens */
    ctx.fillStyle = DARK; for (const i of ix) for (const j of iy) { ctx.globalAlpha = pit * (1 - hole); if (ctx.globalAlpha > 0.003) rr(AIM[0] + i * P - G / 2 - 0.05, AIM[1] + j * P - G / 2 - 0.05, G + 0.1, G + 0.1, 1.8); }
    if (rp > 0) { ctx.globalAlpha = rp; const yarn = (g) => { [[0, "#A98F6C"], [0.16, "#DCCDB2"], [0.42, "#FBF7EE"], [0.62, "#F4EDDD"], [0.86, "#CDBB9C"], [1, "#97795A"]].forEach(([o, c]) => g.addColorStop(o, c)); return g; };
      const fib = step(k, 2.5, 9);
      const rope = (vert, c, a, b) => { /* one straight piece: middle line c, from a to b */
        const g = vert ? ctx.createLinearGradient(c - R2, 0, c + R2, 0) : ctx.createLinearGradient(0, c - R2, 0, c + R2); ctx.fillStyle = yarn(g); if (vert) ctx.fillRect(c - R2, a, ROPE, b - a); else ctx.fillRect(a, c - R2, b - a, ROPE);
        if (fib > 0.02) { ctx.save(); ctx.globalAlpha = rp * fib * 0.42; ctx.strokeStyle = "#A98C66"; ctx.lineWidth = 0.2; ctx.beginPath(); const s0 = Math.ceil(a / 1.3) * 1.3; for (let s = s0; s < b; s += 1.3) { if (vert) { ctx.moveTo(c - R2, s + 0.7); ctx.quadraticCurveTo(c, s + 0.45, c + R2, s - 0.7); } else { ctx.moveTo(s + 0.7, c + R2); ctx.quadraticCurveTo(s + 0.45, c, s - 0.7, c - R2); } } ctx.stroke(); ctx.restore(); } };
      const x0 = AIM[0] + (X[0] - 1) * P, x1 = AIM[0] + (X[1] + 1) * P, y0 = AIM[1] + (Y[0] - 1) * P, y1 = AIM[1] + (Y[1] + 1) * P, xs = [], ys = []; for (let i = X[0] - 1; i <= X[1]; i++) if (ix.includes(i) || ix.includes(i + 1)) xs.push(i); for (let j = Y[0] - 1; j <= Y[1]; j++) if (iy.includes(j) || iy.includes(j + 1)) ys.push(j);
      const lx = xs.length ? AIM[0] + (xs[0] - 0.5) * P : x0, rx = xs.length ? AIM[0] + (xs[xs.length - 1] + 1.5) * P : x1, ty = ys.length ? AIM[1] + (ys[0] - 0.5) * P : y0, by = ys.length ? AIM[1] + (ys[ys.length - 1] + 1.5) * P : y1;
      for (const i of xs) rope(true, AIM[0] + (i + 0.5) * P, ty, by); for (const j of ys) rope(false, AIM[1] + (j + 0.5) * P, lx, rx);
      for (const i of xs) for (const j of ys) { const cx = AIM[0] + (i + 0.5) * P, cy = AIM[1] + (j + 0.5) * P, over = ((i + j) % 2 + 2) % 2 === 0;   /* over and under by turns; the lower thread is shaded where it dives */
        ctx.save(); ctx.fillStyle = "rgba(90,62,36,.42)"; ctx.globalAlpha = rp; if (over) { ctx.fillRect(cx - R2 - 0.75, cy - R2, 0.75, ROPE); ctx.fillRect(cx + R2, cy - R2, 0.75, ROPE); } else { ctx.fillRect(cx - R2, cy - R2 - 0.75, ROPE, 0.75); ctx.fillRect(cx - R2, cy + R2, ROPE, 0.75); } ctx.restore(); if (over) rope(true, cx, cy - R2 - 0.1, cy + R2 + 0.1); }
    }
    ctx.restore();
  }
  /* the gap we go through, as a polygon on the screen (a little larger: its edge lies under the threads) */
  const gap = (A, g = G / 2 + 0.7) => { const q = (x, y) => `${(A[0] * x + A[2] * y + A[4]).toFixed(1)} ${(A[1] * x + A[3] * y + A[5]).toFixed(1)}`; return `path("M${q(AIM[0] - g, AIM[1] - g)} L${q(AIM[0] + g, AIM[1] - g)} L${q(AIM[0] + g, AIM[1] + g)} L${q(AIM[0] - g, AIM[1] + g)}Z")`; };
  return { html, draw, on, loose, mix, weave, gap, AIM, closed, step };
};
