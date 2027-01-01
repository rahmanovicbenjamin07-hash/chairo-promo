/* episodes/ana-ride.js: WORLD B in real 3D on one canvas: the back of his head (a ball, radius 1 at 0 0 0), the hair, the three stripes, the letters, the clipper with Kenan's hand. And the camera of world B, in every scene that plays there.
   x = right, y = up, the mirror lies at z < 0, we stand at z > 0 and always look (almost) level: that is why the top of his head is a hill and his wife rises behind it. No roll.
   RIDE(W, M) → { cam(t), plane(C, z) (where a flat picture that stands at z lies on the screen), draw(ctx, t, C, o), pt(C, lon, lat) } */
window.RIDE = function (W, M) {
  const { c, E, eo, lerp, clamp } = W, { sm3, prj, LET, TAT, TATW, edge, HSK, HC, mixH, PALE, D2R, pulse } = M, sin = Math.sin, cos = Math.cos, PI = Math.PI, hyp = Math.hypot;
  /* ================= the camera ================= */
  const F = 2200, D0 = 10.2, ZV = 6, ZG = 3, YD = (370 / F) * D0, U = (D0 + ZV) / F;   /* at the home place of the camera the head is 215 px big and lies at 540, 1330; the people in the mirror stand 1:1 in px on the plane z = -ZV; the glass hangs at -ZG */
  const lvl = (X, Y, k) => { const d = (D0 + ZV) / k; return [(X - 540) * U, YD + (960 - Y) * U, d - ZV, 0, 0]; };   /* level, px X Y of the mirror picture in the middle of the frame, k times as big. [x, y, z, yaw, pitch] */
  const orb = (lon, lat, D, tl, tt) => { const a = lon * D2R, b = lat * D2R, p = [cos(b) * sin(a) * D, sin(b) * D, cos(b) * cos(a) * D], q = tl * D2R, r = tt * D2R, T = [cos(r) * sin(q), sin(r), cos(r) * cos(q)], d = [T[0] - p[0], T[1] - p[1], T[2] - p[2]], l = hyp(...d); return [...p, Math.atan2(d[0], -d[2]) / D2R, Math.asin(d[1] / l) / D2R]; };
  const HOME = lvl(540, 960, 1), BACK = lvl(532, 960, 1.18);
  /* one glide through all the places (Catmull-Rom in time): it never stops between them */
  const KEY = [[c.b1 - 0.5, [0, 1.3, 7.6, 0, -3]], [c.b1, [0, 1.02, 6.9, 0, -4]], [c.b1 + 0.28, [-0.06, 0.55, 5.6, 0, -3]], [c.s1 + 0.04, orb(-12, -8, 3.3, -13, -3)], [c.s1 + c.sD * 0.66, orb(-13, 9, 3.15, -13.5, 14)], [c.s2 - 0.04, orb(-9, 9, 3.3, -9, 14)], [c.s2 + c.sD * 0.66, orb(1, 9, 3.7, 0, 14)], [c.s3, orb(6, 9, 4.0, 5, 14)], [c.s3 + c.sD * 0.75, orb(10, 10, 4.5, 10, 14)], [c.bald + 0.14, BACK], [c.bald + 1.6, lvl(531, 958, 1.24)]];   /* ANA is free: straight back to the chair, where he is to hear about it (owner, v4: no trip to his wife) */
  const spl = (ks, t) => { const n = ks.length; if (t <= ks[0][0]) return ks[0][1]; if (t >= ks[n - 1][0]) return ks[n - 1][1]; let i = 0; while (t > ks[i + 1][0]) i++; const [t0, a] = ks[i], [t1, b] = ks[i + 1], h = t1 - t0, u = (t - t0) / h, tan = (j, q) => { if (j <= 0 || j >= n - 1) return 0; const [x0, y0] = ks[j - 1], [x1, y1] = ks[j], [x2, y2] = ks[j + 1], s0 = (y1[q] - y0[q]) / (x1 - x0), s1 = (y2[q] - y1[q]) / (x2 - x1); return s0 * s1 <= 0 ? 0 : (2 * s0 * s1) / (s0 + s1); };
    return a.map((v, q) => { const m0 = tan(i, q) * h, m1 = tan(i + 1, q) * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b[q] + (u3 - u2) * m1; }); };
  /* after THE MOVE the other places are set by the picture file: KEYS2 = [[t, place, duration, ease], …] */
  let K2 = [], HIT = []; const later = (ks, hits = []) => { K2 = ks; HIT = hits; };   /* hits = [[t, px], …]: a blow that shakes the picture and dies away in half a second */
  const raw = (t) => { let p = spl(KEY, t); for (const [a, b, d, f] of K2) { if (t < a) break; const e = d <= 0.02 ? 1 : E(a, a + d, t, f || sm3); p = p.map((v, q) => lerp(v, b[q], e)); } for (const [a, A] of HIT) { const u = t - a; if (u > 0 && u < 0.9) { const k = (A * Math.exp(-u * 6.5) * (p[2] + ZV)) / F; p = [p[0] + k * 0.7 * sin(u * 47), p[1] + k * cos(u * 41) * Math.min(1, u * 30), ...p.slice(2)]; } } return p; };
  function cam(t) { const [x, y, z, yw, pt] = raw(t), a = yw * D2R, b = pt * D2R, f = [sin(a) * cos(b), sin(b), -cos(a) * cos(b)], r = [cos(a), 0, sin(a)], u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]]; return { p: [x, y, z], f, r, u, yw, pt }; }
  const pj = (C, P) => { const d = [P[0] - C.p[0], P[1] - C.p[1], P[2] - C.p[2]], z = d[0] * C.f[0] + d[1] * C.f[1] + d[2] * C.f[2]; return [540 + (F * (d[0] * C.r[0] + d[1] * C.r[1] + d[2] * C.r[2])) / z, 960 - (F * (d[0] * C.u[0] + d[1] * C.u[1] + d[2] * C.u[2])) / z, z]; };
  /* a flat picture at z, drawn in px as it looks from home: [x, y, k] so that p → (x + k px, y + k py) */
  const plane = (C, z) => { const dz = C.p[2] - z; if (dz < 0.12) return null; const s = dz / -C.f[2], hx = C.p[0] + C.f[0] * s, hy = C.p[1] + C.f[1] * s, d0 = D0 - z, X = 540 + (hx * F) / d0, Y = 960 - ((hy - YD) * F) / d0, k = d0 / s; return [540 - k * X, 960 - k * Y, k]; };
  const on3 = (lon, lat, r = 1) => { const p = prj(lon, lat, 0); return [p[0] * r, -p[1] * r, p[2] * r]; }, pt = (C, lon, lat) => pj(C, on3(lon, lat));

  /* ================= the stripes: a strip round the head, from the nape up to the top, the two at the sides from the top down; al = the angle on it (0 = the height of the ears, 90 = the top) ================= */
  const HW = 0.252, ST = [[c.q0, -66, 92, -48, c.qD, 0.58], [c.s1, -17.5, -48, 92, c.sD, HW], [c.s2, 11, -48, 92, c.sD, HW], [c.s3, 39.5, -48, 92, c.sD, HW], [c.q4, 86, 92, -48, c.qD, 0.56]].map(([t0, lon, a0, a1, d, hw]) => ({ t0, lon, a0, a1, d, hw, n: [cos(lon * D2R), 0, -sin(lon * D2R)], h: [sin(lon * D2R), 0, cos(lon * D2R)] }));
  const pace = (u) => { const a = 0.2; u = clamp(u); const m = 1 / (1 - a / 2); return u < a ? (m * u * u) / (2 * a) : m * (u - a / 2); };   /* starts quickly, then even */
  const alp = (s, t) => lerp(s.a0, s.a1, pace((t - s.t0) / s.d)), onS = (s, al, off = 0, r = 1) => { const w = Math.sqrt(1 - off * off), a = al * D2R; return [0, 1, 2].map((i) => r * (off * s.n[i] + w * (cos(a) * s.h[i] + (i === 1 ? sin(a) : 0)))); };
  const where = (P, s) => [P[0] * s.n[0] + P[2] * s.n[2], Math.atan2(P[1], P[0] * s.h[0] + P[2] * s.h[2]) / D2R];
  const cutAt = (P) => { let best = 1e9, k = -1; ST.forEach((s, i) => { const [o, a] = where(P, s), up = s.a1 > s.a0; if (Math.abs(o) > s.hw || a < Math.min(s.a0, s.a1) || a > Math.max(s.a0, s.a1)) return; let lo = s.t0, hi = s.t0 + s.d; for (let q = 0; q < 22; q++) { const m = (lo + hi) / 2; if (alp(s, m) < a === up) lo = m; else hi = m; } if (lo < best) { best = lo; k = i; } });
    if (k < 0) { k = P[0] < 0 ? 0 : 4; best = ST[k].t0 + ST[k].d * (0.15 + 0.3 * clamp(1 - P[1])); } return [best, k]; };   /* what lies between the stripes goes with the one on its side: in the end there is no hair left */
  /* ================= the hair: locks, always the same ones ================= */
  const rnd = (n) => { const v = sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }, TON = ["#8C5D31", "#99693A", "#A8743F", "#B17D47", "#BF8C54", "#CB9A62"];
  const LOCK = (() => { const o = [], N = 5200, GA = PI * (3 - Math.sqrt(5)); for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), th = i * GA, P = [r * sin(th), y, r * cos(th)], lat = Math.asin(y) / D2R, lon = Math.atan2(P[0], P[2]) / D2R; if (P[2] < -0.72 || lat < edge(lon + 180) + 3 * rnd(i)) continue;
      /* it grows from a whorl high up at the back: away from it and down */
      const q = [0.16, 0.9, 0.4], dn = [P[0] - q[0], P[1] - q[1], P[2] - q[2]], dt = dn[0] * P[0] + dn[1] * P[1] + dn[2] * P[2]; let v = dn.map((e, j) => e - dt * P[j]), l = hyp(...v) || 1; v = v.map((e) => e / l); const sd = [P[1] * v[2] - P[2] * v[1], P[2] * v[0] - P[0] * v[2], P[0] * v[1] - P[1] * v[0]], tw = (rnd(i + 9.5) - 0.5) * 0.9 + 0.35 * sin(lon * 0.11 + lat * 0.07); v = v.map((e, j) => e * cos(tw) + sd[j] * sin(tw));
      const len = 0.24 + 0.13 * rnd(i + 3.1), li = 0.085 + 0.075 * rnd(i + 5.7), low = clamp((lat + 30) / 22, 0.35, 1), tip = P.map((e, j) => e * (1 + li * low) + v[j] * len * low), mid = P.map((e, j) => e * (1 + li * low * 1.05) + v[j] * len * low * 0.5), sh = 0.5 + 0.3 * P[1] - 0.16 * P[0] + 0.5 * (rnd(i + 1.3) - 0.5);
      const [tc, k] = cutAt(P); o.push({ P, mid, tip, w: 0.05 + 0.018 * rnd(i + 7), col: TON[clamp(Math.floor(sh * 6), 0, 5)], tc, k, i, lat }); }
    /* the tuft on top of his head */
    [[0.3, 0.27, -0.12], [0.4, 0.3, 0.02], [0.47, 0.25, 0.14]].forEach(([x, h, q], j) => { const P = [x, Math.sqrt(1 - x * x - 0.01), -0.1], tip = [x + q, P[1] + h, -0.12], mid = [x + q * 0.1, P[1] + h * 0.6, -0.1]; o.push({ P, mid, tip, w: 0.075, col: TON[j % 2 ? 2 : 3], tc: cutAt(P)[0], k: 4, i: 9000 + j, lat: 200 + j }); });
    return o.sort((a, b) => a.lat - b.lat); })();

  /* ================= drawing ================= */
  const poly = (x, ps) => { x.beginPath(); ps.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); };
  /* the edge of the ball as we see it: an exact circle on it */
  const rim = (C, R = 1) => { const q = C.p, D = hyp(...q); if (D < R * 1.02) return null; const n = q.map((v) => v / D), h = (R * R) / D, r = R * Math.sqrt(1 - (R * R) / (D * D)); let a = [n[2], 0, -n[0]]; const l = hyp(...a) || 1; a = a.map((v) => v / l); const b = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], o = []; for (let i = 0; i < 72; i++) { const g = (i / 72) * 2 * PI; o.push(pj(C, n.map((v, j) => v * h + r * (cos(g) * a[j] + sin(g) * b[j])))); } return o.some((p) => p[2] < 0.05) ? null : o; };
  const sees = (C, P) => P[0] * (C.p[0] - P[0]) + P[1] * (C.p[1] - P[1]) + P[2] * (C.p[2] - P[2]);   /* > 0 = this side of the hill */
  const DK = "#7E5229", SCALP = "#E3B98F";
  /* the strip of skin behind the clipper */
  const strip = (x, C, s, a1) => { const L = [], Rr = [], b0 = Math.min(s.a0, a1), b1 = Math.max(s.a0, a1); for (let a = b0; ; a += 3) { const e = Math.min(a, b1); const A = onS(s, e, -s.hw), B = onS(s, e, s.hw); if (sees(C, onS(s, e)) > -0.02 || (s.hw > 0.3 && Math.max(sees(C, A), sees(C, B)) > -0.02)) { L.push(pj(C, A)); Rr.push(pj(C, B)); } if (a >= b1) break; } if (L.length > 1) { poly(x, L.concat(Rr.reverse())); x.closePath(); return true; } return false; };
  /* one letter stroke on the skin: a line whose thickness follows the surface */
  const ink = (x, C, pts, part = 1, a = 0) => { const P = []; const n = (pts.length - 1) * part; for (let i = 0; i <= Math.floor(n); i++) P.push(on3(pts[i][0] + a, pts[i][1])); if (n % 1 && part < 1) { const i = Math.floor(n), u = n - i; P.push(on3(lerp(pts[i][0], pts[i + 1][0], u) + a, lerp(pts[i][1], pts[i + 1][1], u))); } const V = P.filter((p) => sees(C, p) > 0.02); if (!V.length) return null; const q = V.map((p) => pj(C, p)), z = q.reduce((m, p) => m + p[2], 0) / q.length; x.lineWidth = ((TATW / 60) * F) / z; x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); if (q.length === 1) x.lineTo(q[0][0] + 0.1, q[0][1]); x.stroke(); return q[q.length - 1]; };
  const leaf = (x, a, m, b, w) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = hyp(dx, dy) || 1, nx = (-dy / l) * w, ny = (dx / l) * w; x.moveTo(a[0] + nx * 0.7, a[1] + ny * 0.7); x.quadraticCurveTo(m[0] + nx * 1.25, m[1] + ny * 1.25, b[0], b[1]); x.quadraticCurveTo(m[0] - nx * 1.25, m[1] - ny * 1.25, a[0] - nx * 0.7, a[1] - ny * 0.7); x.closePath(); };

  /* the clipper, seen from behind, and the hand round it; unit = 1/100 of the head's radius, 0 0 = the middle of the blade's edge, the handle down */
  const rr = (x, a, b, w, h, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
  function clipper(x, S, SD) {
    x.lineCap = "round"; x.lineJoin = "round";
    /* fore-arm and heel of the hand, behind the clipper */
    x.strokeStyle = SD; x.lineWidth = 50; x.beginPath(); x.moveTo(30, 66); x.lineTo(210, 236); x.stroke(); x.strokeStyle = S; x.lineWidth = 44; x.beginPath(); x.moveTo(30, 65); x.lineTo(210, 234); x.stroke();
    rr(x, -4, 34, 46, 58, 20, SD); rr(x, -2, 35, 42, 54, 18, S);
    /* the comb, the blade, the body */
    x.fillStyle = "#AEB6BC"; x.beginPath(); for (let i = 0; i < 11; i++) { const a = -22 + i * 4; x.moveTo(a, 9); x.lineTo(a + 0.7, 0); x.lineTo(a + 2.5, 0); x.lineTo(a + 3.2, 9); } x.fill();
    x.fillStyle = "#D5DADE"; x.beginPath(); x.moveTo(-22.5, 7); x.lineTo(22.5, 7); x.lineTo(19.5, 20); x.lineTo(-19.5, 20); x.closePath(); x.fill(); rr(x, -19.5, 15, 39, 5, 1, "#8E979D");
    x.fillStyle = "#2B3036"; x.beginPath(); x.moveTo(-18, 19); x.lineTo(18, 19); x.bezierCurveTo(20, 36, 15, 58, 15, 84); x.quadraticCurveTo(14, 97, 0, 97); x.quadraticCurveTo(-14, 97, -15, 84); x.bezierCurveTo(-15, 58, -20, 36, -18, 19); x.fill();
    x.strokeStyle = "rgba(255,255,255,.2)"; x.lineWidth = 3.6; x.beginPath(); x.moveTo(-12.5, 25); x.quadraticCurveTo(-14, 42, -10.5, 60); x.stroke(); rr(x, -6, 25, 12, 10, 4, "#15181C"); rr(x, -4.6, 26.4, 9.2, 5.6, 2.6, "#E0453B");
    /* four fingers come round from the right */
    for (let i = 0; i < 4; i++) { const y = 41 + i * 12.6, a = [-18, -20, -19, -16][i]; rr(x, a - 1, y - 0.6, 44, 13.6, 6.8, SD); rr(x, a, y, 44, 12, 6, S); rr(x, a + 1.6, y + 2.6, 6.4, 6.4, 3.2, "rgba(255,255,255,.3)"); }
    rr(x, 14, 40, 26, 50, 13, S);
  }
  /* where the blade is: on a stripe, or in the air between two of them (out to the right, down to the nape) */
  const LIFT = (P, o, r) => [P[0] * (1 + o) + r, P[1] * (1 + o), P[2] * (1 + o)];
  function blade(t) {
    for (let i = 0; i < ST.length; i++) { const s = ST[i], e = s.t0 + s.d, nx = ST[i + 1]; if (t < s.t0) { const u = sm3(clamp((t - (i ? 0 : s.t0 - 0.42)) / 0.42)); return { s, al: s.a0, o: 1.3 * (1 - u), rx: 0.9 * (1 - u), dy: -0.7 * (1 - u) }; } if (t <= e) return { s, al: alp(s, t), o: 0, rx: 0, dy: 0 };
      if (nx && t < nx.t0) { const u = sm3((t - e) / (nx.t0 - e)), v = sin(PI * u); return { s: { ...s, lon: lerp(s.lon, nx.lon, u), n: s.n.map((q, j) => lerp(q, nx.n[j], u)), h: s.h.map((q, j) => lerp(q, nx.h[j], u)) }, al: lerp(s.a1, nx.a0, u), o: 0.32 * v, rx: 0.3 * v, dy: 0 }; } }
    const s = ST[ST.length - 1], u = clamp((t - s.t0 - s.d) / 0.22); return { s, al: s.a1, o: 0.5 * u, rx: 1.5 * u, dy: -1.1 * u };   /* away, down to the right */
  }
  function drawClip(x, C, t) {
    const b = blade(t), A0 = onS(b.s, b.al), P = LIFT(A0, b.o + 0.03, b.rx); P[1] += b.dy; const a = b.al * D2R, tg = [-sin(a) * b.s.h[0], cos(a), -sin(a) * b.s.h[2]], ax = [0, 1, 2].map((i) => -tg[i] * 0.9 + A0[i] * 0.42 + b.s.n[i] * 0.34), q = pj(C, P); if (q[2] < 0.3) return; if (b.al > 96 && sees(C, A0) < -0.12 && b.o < 0.1) return;
    const e = pj(C, P.map((v, i) => v + ax[i] * 0.97)), w = pj(C, P.map((v, i) => v + b.s.n[i] * 0.2)), sc = F / q[2] / 100, yx = (e[0] - q[0]) / 97, yy = (e[1] - q[1]) / 97, L = hyp(yx, yy) || 1, xx = (w[0] - q[0]) / 20, xy = (w[1] - q[1]) / 20, r = Math.atan2(-yx, yy), m = lerp(0.35, 1, clamp(L / sc / 0.95)) * sc;
    /* square to its own axis, and as wide as the stripe */
    x.save(); x.translate(q[0], q[1]); x.rotate(clamp(r * 0.8, -0.5, 0.5)); x.transform(1, 0, 0, clamp(L / sc, 0.42, 1), 0, 0); x.scale(sc, sc); clipper(x, "#E4AE84", "#B97A50"); x.restore(); return m + xx * 0 + xy * 0;
  }

  /* o: hair (0 / 1), a = turned (degrees), pale, el (how much of the L is there), ear / body offsets are done by the caller (it moves the camera) */
  function draw(x, t, C, o = {}) {
    if (o.O) C = { ...C, p: C.p.map((v, i) => v - o.O[i]) };   /* the head has moved: the same as the camera the other way */
    const a = o.a || 0, k0 = mixH(HSK, PALE, o.pale || 0), dk = mixH("#E0A878", "#D8C8B2", o.pale || 0), rm = rim(C); if (!rm) return;
    const hair = o.hair, tail = t >= c.bald && t < c.bald + 0.5, glow = E(c.q4, c.bald, t, sm3), rim1 = rm;
    /* the ears stand off to both sides, a little in front of the middle: behind the ball */
    for (const q of [-90, 90]) { const g = (q + a) * D2R, P = pj(C, [sin(g) * 1.1, -0.05, cos(g) * 1.02]), s = F / P[2]; if (P[2] < 0.3) continue; const fr = cos(g) > 0.25; if (fr) continue; x.fillStyle = k0; x.beginPath(); x.ellipse(P[0], P[1], 0.285 * s, 0.285 * s, 0, 0, 7); x.fill(); x.fillStyle = "rgba(110,45,15,.13)"; x.beginPath(); x.ellipse(P[0] + (q < 0 ? -1 : 1) * 0.03 * s, P[1], 0.14 * s, 0.14 * s, 0, 0, 7); x.fill(); }
    x.save(); poly(x, rim1); x.closePath(); x.fillStyle = k0; x.fill(); x.clip();
    const cR = pj(C, [0, 0, 0]), R = hyp(rim1[0][0] - cR[0], rim1[0][1] - cR[1]);
    /* the shade on the side away from the light */
    x.fillStyle = dk; x.globalAlpha = 0.34; x.beginPath(); x.arc(cR[0], cR[1], R * 1.4, 0, 7); x.arc(cR[0] - R * 0.2, cR[1] - R * 0.2, R * 1.02, 0, 7, true); x.fill(); x.globalAlpha = 1;
    /* the shadow of the hair that was there */
    const shade = () => { const L = []; for (let q = -90; q <= 90; q += 4) { const p = on3(q - a * 0 , edge(q - a + 180)); L.push(pj(C, p)); } x.beginPath(); L.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.lineTo(cR[0] + R * 1.3, L[L.length - 1][1]); x.lineTo(cR[0] + R * 1.3, cR[1] - R * 1.4); x.lineTo(cR[0] - R * 1.3, cR[1] - R * 1.4); x.lineTo(cR[0] - R * 1.3, L[0][1]); x.closePath(); x.fillStyle = "#8A6A4C"; x.globalAlpha = 0.2; x.fill(); x.globalAlpha = 1; };
    const tatto = (n) => { x.strokeStyle = TAT; x.lineCap = "round"; x.lineJoin = "round"; LET.slice(1).forEach((l, i) => { if (n === undefined || i === n) l.forEach((s) => ink(x, C, s, 1, a)); }); };
    let tip = null;
    if (!hair) { shade(); x.strokeStyle = "rgba(255,255,255,.34)"; x.lineWidth = R * 0.1; x.lineCap = "round"; x.globalAlpha = glow; x.beginPath(); x.arc(cR[0], cR[1], R * 0.8, PI * 1.19, PI * 1.43); x.stroke(); x.globalAlpha = 1; /* the light on the skin lies under the ink */ tatto(); if (o.el) { x.globalAlpha = o.elO ?? 1; x.strokeStyle = TAT; x.lineCap = x.lineJoin = "round"; tip = ink(x, C, LET[0][0], o.el, a); x.globalAlpha = 1; } }
    else {
      if (t > c.q0 + c.qD) shade();   /* the left side is done: the same skin all over */
      x.beginPath(); { const L = [], cut = t > c.q0 + c.qD, q0 = !cut ? -90 : t > c.s3 + c.sD ? 54 : t > c.s2 + c.sD ? 25 : t > c.s1 + c.sD ? -3 : -30; for (let q = q0; q <= 90; q += 4) L.push(pj(C, on3(q, edge(q + 180) + 2))); if (cut) for (let q = 84; q > -26; q -= 6) L.unshift(pj(C, on3(q0, 58 - q))); L.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.lineTo(cR[0] + R * 1.3, L[L.length - 1][1]); x.lineTo(cR[0] + R * 1.3, cR[1] - R * 1.5); if (t <= c.q0 + c.qD) { x.lineTo(cR[0] - R * 1.3, cR[1] - R * 1.5); x.lineTo(cR[0] - R * 1.3, L[0][1]); } x.closePath(); x.fillStyle = DK; x.fill(); }
      ST.forEach((s, i) => { if (t <= s.t0) return; const a1 = alp(s, t); x.save(); if (strip(x, C, s, a1)) { x.fillStyle = k0; x.fill(); x.fillStyle = "#8A6A4C"; x.globalAlpha = 0.2; x.fill(); x.globalAlpha = 1; } x.restore(); });
      /* the letters, only where the hair is gone */
      ST.forEach((s, i) => { if (t <= s.t0) return; x.save(); if (strip(x, C, s, alp(s, t))) { x.clip(); tatto(); } x.restore(); });
    }
    x.restore();
    if (hair || tail) {
      const ws = F; for (const l of LOCK) { if (t >= l.tc) continue; if (sees(C, l.P) < -0.3) continue; const A = pj(C, l.P); if (A[2] < 0.25) continue; const r = (ws * l.w) / A[2]; if (A[0] < -260 || A[0] > 1340 || A[1] < -360 || A[1] > 2200) continue; const m = pj(C, l.mid), b = pj(C, l.tip); x.fillStyle = l.col; x.beginPath(); leaf(x, A, m, b, r); x.fill(); }
      /* what the blade has just taken: it jumps off to the side, turns and falls out of the picture */
      for (const l of LOCK) { const u = t - l.tc; if (u < 0 || u > 0.5 || rnd(l.i + 0.7) > 0.17 || (l.k === 4 && l.P[0] < 0.55)) continue;   /* nothing flies across the letters */ const s = ST[l.k], sd = l.k || where(l.P, s)[0] > -0.05 ? 1 : -1, v = 1.1 + 1.2 * rnd(l.i + 4), P = l.P.map((e, j) => e * (1.12 + 0.75 * u) + s.n[j] * sd * (0.1 + v * u * 1.25) + (j === 1 ? 0.3 * u - 7.5 * u * u : 0)), A = pj(C, P); if (A[2] < 0.3) continue; const g = rnd(l.i + 6) * 6 + u * (5 + 8 * rnd(l.i + 8)) * sd, ln = ((0.085 + 0.05 * rnd(l.i)) * F) / A[2], dx = cos(g) * ln, dy = sin(g) * ln; x.fillStyle = l.col; x.beginPath(); leaf(x, [A[0] - dx, A[1] - dy], [A[0] + dy * 0.3, A[1] - dx * 0.3], [A[0] + dx, A[1] + dy], ((0.03 * F) / A[2])); x.fill(); }
      if (t > c.q0 - 0.42 && t < c.bald + 0.24) drawClip(x, C, t);
    }
    return { tip, R, c: cR };
  }
  return { cam, later, lvl, orb, HOME, plane, draw, pj, pt, on3, F, D0, ZV, ZG, ST, alp };
};
