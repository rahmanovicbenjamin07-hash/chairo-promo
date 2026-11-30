/* lib/pov.js — the barber's PHONE CAMERA recording his first run: a floodlit piste at night, first-person, drawn on a <canvas>
   every frame from the film clock (seek-safe: every pixel is a pure function of the time; no Math.random, no Date).

   The world is pseudo-3D in metres: the camera skis down +Z at speed v(t) (config cues.spdV), the piste is a plane, and
   everything (net-fence posts, floodlight masts + their light pools, pines, moguls, ski tracks, distant skiers, falling snow)
   is projected with a slight barrel (fisheye) bend, painted far → near, near things motion-blurred. On top, in screen space:
   the two ski tips (bindings, a little perspective), the pole tips (no hands, no arms), snow spray hitting the lens.

     POV.init(canvas)              → builds the background bitmaps once
     POV.state(t, c)               → the camera / skis / effects at film time t (from timing.js cues)
     POV.draw(ctx, s)              → paints one frame (1080 × 1920)
     POV.snapshot(t, c, w, h)      → a canvas with the frame at t, cropped to w × h (the cracked phone's screen) */
(function () {
  const W = 1080, H = 1920, CX = 540, CY = 960;
  const F = 880, CAMH = 1.55, HY0 = 880;            // focal (px), camera height (m), the slope's vanishing line (px)
  const FENCE = 12.5, POST_DZ = 7, MAST_X = 17.5, MAST_DZ = 46, MAST_H = 13;
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const sm = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const lerp = (a, b, u) => a + (b - a) * u;
  const mix = (c1, c2, u) => { const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; const a = p(c1), b = p(c2); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(",")})`; };
  const HAZE = "#2E416C";
  let BG = null, BGX = 0;

  /* ---------------- the background bitmap: sky, stars, moon, moonlit peaks, a forested ridge, the valley's chalet lights ---------------- */
  function makeBG() {
    const w = 2600, h = 1180; BGX = w;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const g = cv.getContext("2d");
    // v2 grade: a near-flat deep navy / ink sky (no big glossy gradient), crisp stars, a small moon glow, flat moonlit peaks + one rim
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#060B1A"); sky.addColorStop(0.75, "#0B1530"); sky.addColorStop(1, "#101C3C");
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    // stars
    for (let i = 0; i < 520; i++) {
      const x = hash(i * 3 + 1) * w, y = Math.pow(hash(i * 5 + 2), 1.3) * 760, r = 0.8 + 2.1 * Math.pow(hash(i + 9), 4);
      g.globalAlpha = 0.35 + 0.65 * hash(i + 4); g.fillStyle = "#FFFFFF";
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      if (r > 2.2) { g.globalAlpha *= 0.6; g.fillRect(x - 7, y - 0.6, 14, 1.2); g.fillRect(x - 0.6, y - 7, 1.2, 14); }
    }
    g.globalAlpha = 1;
    // the moon + its glow
    const MX = 1750, MY = 250;
    let rg = g.createRadialGradient(MX, MY, 0, MX, MY, 170);
    rg.addColorStop(0, "rgba(220,230,255,0.32)"); rg.addColorStop(0.4, "rgba(160,180,230,0.08)"); rg.addColorStop(1, "rgba(150,175,230,0)");
    g.fillStyle = rg; g.fillRect(MX - 170, MY - 170, 340, 340);
    g.fillStyle = "#F6F3EA"; g.beginPath(); g.arc(MX, MY, 46, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(196,190,170,0.5)";
    [[-14, -9, 10], [12, 14, 7], [16, -12, 5], [-5, 19, 4]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(MX + dx, MY + dy, r, 0, Math.PI * 2); g.fill(); });
    // far range: moonlit peaks (lit faces toward the moon on the right)
    const fractal = (n, seed, y0, amp, rough) => {   // midpoint displacement, seeded
      const N = (1 << n) + 1, y = new Float32Array(N); y[0] = y0 + amp * (hash(seed) - 0.5); y[N - 1] = y0 + amp * (hash(seed + 1) - 0.5);
      for (let st = N - 1, a = amp; st > 1; st >>= 1, a *= rough) for (let i = st / 2; i < N; i += st) y[i] = (y[i - st / 2] + y[i + st / 2]) / 2 + a * (hash(seed + i * 1.37 + st) - 0.5);
      return y;
    };
    const seedOf = (y) => y[0] * 0.001;
    const ridge = (y, base, lit, shade, rim) => {
      const N = y.length, dx = w / (N - 1); let top = base; for (let i = 0; i < N; i++) top = Math.min(top, y[i]);
      const path = () => { g.beginPath(); g.moveTo(0, base); for (let i = 0; i < N; i++) g.lineTo(i * dx, y[i]); g.lineTo(w, base); g.closePath(); };
      // flat fills (v2): the moonlit snow face in one colour, the shaded faces as darker wedges, the foot fading into the valley
      const gr = g.createLinearGradient(0, top, 0, base); gr.addColorStop(0, lit); gr.addColorStop(0.7, lit); gr.addColorStop(1, shade);
      g.fillStyle = gr; path(); g.fill();
      // shaded faces (turned away from the moon): darker wedges below each crest that rises to the right
      // (v2: no full-height shade wedges: they read as curtains) snow gullies: short crisp diagonal strokes down from the crest
      g.save(); path(); g.clip(); g.lineCap = "round";
      // only at the local peaks: one shaded face falling away from the moon (a soft-edged triangle), a few gullies
      for (let i = 12; i < N - 12; i++) {
        if (!(y[i] < y[i - 10] && y[i] < y[i + 10] && y[i] <= Math.min(...Array.from(y.subarray(i - 10, i + 11))))) continue;
        const x0 = i * dx, y0 = y[i], Hh = base - y0;
        g.fillStyle = "rgba(10,18,46,0.24)"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - Hh * 0.9, y0 + Hh); g.lineTo(x0 - Hh * 0.15, y0 + Hh); g.closePath(); g.fill();
        g.strokeStyle = "rgba(10,18,44,0.12)"; g.lineWidth = 2.5;
        for (let k = 0; k < 3; k++) { const ox = x0 + (k - 1) * Hh * 0.18, L = Hh * (0.3 + 0.3 * hash(i + k)); g.beginPath(); g.moveTo(ox, y0 + Hh * 0.08 + Math.abs(k - 1) * Hh * 0.12); g.lineTo(ox + L * 0.25, y0 + Hh * 0.08 + L); g.stroke(); }
      }
      g.restore();
      if (rim) { g.strokeStyle = rim; g.lineWidth = 2.2; g.beginPath(); for (let i = 0; i < N; i++) (i ? g.lineTo(i * dx, y[i] + 1) : g.moveTo(0, y[0] + 1)); g.stroke(); }
    };
    ridge(fractal(10, 11, 760, 330, 0.55), 1010, "#9FB2D8", "#24365F", "rgba(244,248,255,0.95)");
    ridge(fractal(10, 37, 900, 160, 0.52), 1060, "#4C6190", "#16244A", "rgba(205,220,248,0.55)");
    // the forested ridge (tree tips)
    g.fillStyle = "#081224"; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 14) { const y = 1010 + 26 * Math.sin(x / 210) + 10 * Math.sin(x / 57); const tip = (Math.floor(x / 14) % 2) ? 18 + 14 * hash(x) : 0; g.lineTo(x, y - tip); }
    g.lineTo(w, h); g.closePath(); g.fill();
    // the valley floor + chalet lights, a lit village, a road of lights
    g.fillStyle = "#0A1430"; g.fillRect(0, 1060, w, h - 1060);
    // the village: warm chalet windows + coloured Christmas lights (red / green / gold)
    const XC = ["255,206,120", "255,206,120", "255,206,120", "235,70,70", "90,210,120", "255,190,60"];
    for (let i = 0; i < 300; i++) {
      const cxv = hash(i * 11 + 3) * w, cyv = 1050 + Math.pow(hash(i * 13 + 1), 0.8) * 120, col = XC[Math.floor(hash(i + 77) * XC.length)];
      const r = 1.4 + 2.0 * hash(i * 17);
      let gg = g.createRadialGradient(cxv, cyv, 0, cxv, cyv, r * 4);
      gg.addColorStop(0, `rgba(${col},0.5)`); gg.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gg; g.fillRect(cxv - r * 4, cyv - r * 4, r * 8, r * 8);
      g.fillStyle = `rgb(${col})`; g.fillRect(cxv - r / 2, cyv - r / 2, r, r);
    }
    for (let i = 0; i < 40; i++) { const x = 300 + i * 52, y = 1110 + 22 * Math.sin(i / 5); g.fillStyle = "#FFC46A"; g.beginPath(); g.arc(x, y, 1.8, 0, Math.PI * 2); g.fill(); }
    return cv;
  }

  /* ---------------- v3: the SUMMIT of Jahorina: a wide night view over the valley (a bitmap, drawn once) ----------------
     We stand on top: the far ranges sit low on the horizon, our own forested slopes fall away on both sides, and the valley
     below is a carpet of warm town lights (+ coloured Christmas lights), roads of sodium lights, a lit piste winding down. */
  const SUM_HZ = 760; let SUM = null;
  function makeSummit() {
    const w = 2600, h = 1500, HZ = SUM_HZ;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const g = cv.getContext("2d");
    const sky = g.createLinearGradient(0, 0, 0, HZ + 200);
    sky.addColorStop(0, "#060B1A"); sky.addColorStop(0.7, "#0B1530"); sky.addColorStop(1, "#14234C");
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 620; i++) {
      const x = hash(i * 3 + 11) * w, y = Math.pow(hash(i * 5 + 12), 1.2) * (HZ - 90), r = 0.8 + 2.1 * Math.pow(hash(i + 19), 4);
      g.globalAlpha = 0.35 + 0.65 * hash(i + 14); g.fillStyle = "#FFFFFF"; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      if (r > 2.2) { g.globalAlpha *= 0.6; g.fillRect(x - 7, y - 0.6, 14, 1.2); g.fillRect(x - 0.6, y - 7, 1.2, 14); }
    }
    g.globalAlpha = 1;
    const MX = 1900, MY = 230;
    let rg = g.createRadialGradient(MX, MY, 0, MX, MY, 170);
    rg.addColorStop(0, "rgba(220,230,255,0.32)"); rg.addColorStop(0.4, "rgba(160,180,230,0.08)"); rg.addColorStop(1, "rgba(150,175,230,0)");
    g.fillStyle = rg; g.fillRect(MX - 170, MY - 170, 340, 340);
    g.fillStyle = "#F6F3EA"; g.beginPath(); g.arc(MX, MY, 46, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(196,190,170,0.5)";
    [[-14, -9, 10], [12, 14, 7], [16, -12, 5], [-5, 19, 4]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(MX + dx, MY + dy, r, 0, Math.PI * 2); g.fill(); });
    const fractal = (n, seed, y0, amp, rough) => {
      const N = (1 << n) + 1, y = new Float32Array(N); y[0] = y0 + amp * (hash(seed) - 0.5); y[N - 1] = y0 + amp * (hash(seed + 1) - 0.5);
      for (let st = N - 1, a = amp; st > 1; st >>= 1, a *= rough) for (let i = st / 2; i < N; i += st) y[i] = (y[i - st / 2] + y[i + st / 2]) / 2 + a * (hash(seed + i * 1.37 + st) - 0.5);
      return y;
    };
    const ridge = (y, base, lit, shade, rim) => {
      const N = y.length, dx = w / (N - 1); let top = base; for (let i = 0; i < N; i++) top = Math.min(top, y[i]);
      const gr = g.createLinearGradient(0, top, 0, base); gr.addColorStop(0, lit); gr.addColorStop(0.65, lit); gr.addColorStop(1, shade);
      g.fillStyle = gr; g.beginPath(); g.moveTo(0, base); for (let i = 0; i < N; i++) g.lineTo(i * dx, y[i]); g.lineTo(w, base); g.closePath(); g.fill();
      if (rim) { g.strokeStyle = rim; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < N; i++) (i ? g.lineTo(i * dx, y[i] + 1) : g.moveTo(0, y[0] + 1)); g.stroke(); }
    };
    // the far ranges across the valley: low on the horizon (we are on top)
    ridge(fractal(10, 51, HZ - 120, 270, 0.56), HZ + 70, "#8EA2CB", "#1E2F57", "rgba(240,246,255,0.85)");
    ridge(fractal(10, 73, HZ + 20, 60, 0.5), HZ + 120, "#3B4F80", "#121E40", "rgba(200,215,245,0.4)");
    // the valley floor
    const vf = g.createLinearGradient(0, HZ + 100, 0, h); vf.addColorStop(0, "#0C1736"); vf.addColorStop(1, "#060D22");
    g.fillStyle = vf; g.fillRect(0, HZ + 100, w, h - HZ - 100);
    // the towns: a carpet of warm lights (far = small + dense, near = bigger), coloured Christmas lights among them
    const TOWN = [[1300, 1.0, 620], [640, 0.55, 380], [1980, 0.6, 420], [260, 0.3, 260], [2380, 0.35, 260]];
    const XC = ["255,200,120", "255,214,150", "255,226,180", "255,200,120", "235,70,70", "90,210,120", "255,190,60"];
    for (let i = 0; i < 3000; i++) {
      let pick = hash(i * 1.91) * 2.8, ti = 0; while (ti < TOWN.length - 1 && pick > TOWN[ti][1]) { pick -= TOWN[ti][1]; ti++; }
      const [cx, , spread] = TOWN[ti], u = Math.pow(hash(i * 7.3 + 1), 1.5);
      const x = cx + (hash(i * 2.7 + 5) + hash(i * 4.1 + 2) - 1) * spread * (0.55 + 0.9 * u), y = HZ + 118 + u * 330 + (hash(i * 6.6) - 0.5) * 18;
      const r = 0.7 + (0.6 + 2.0 * hash(i * 17)) * (0.4 + u), xm = hash(i + 77) < 0.16, col = xm ? XC[4 + Math.floor(hash(i + 78) * 3)] : XC[Math.floor(hash(i + 79) * 4)];
      if (r > 1.3) { const gg = g.createRadialGradient(x, y, 0, x, y, r * 4); gg.addColorStop(0, `rgba(${col},0.45)`); gg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gg; g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); }
      g.fillStyle = `rgba(${col},${0.65 + 0.35 * hash(i * 3.9)})`; g.fillRect(x - r / 2, y - r / 2, r, r);
    }
    // roads: strings of sodium lights winding across the valley
    for (let k = 0; k < 7; k++) {
      const y0 = HZ + 140 + k * 45, ph = hash(k * 9.1) * 6, amp = 14 + 30 * hash(k * 3.3);
      for (let x = 0; x < w; x += 9 + 6 * (1 - k / 7)) { const y = y0 + amp * Math.sin(x / (240 + 120 * hash(k)) + ph) + (x / w - 0.5) * 30 * (hash(k + 2) - 0.5); g.fillStyle = "rgba(255,176,80,0.75)"; g.fillRect(x, y, 1.6 + k * 0.25, 1.6 + k * 0.25); }
    }
    // our own forested slopes falling away on both sides (tree tips along the edge), snowy clearings
    const slope = (x0, x1, yTop, dir) => {
      g.fillStyle = "#050C1E"; g.beginPath(); g.moveTo(x0, h); g.lineTo(x0, yTop);
      const n = 160; for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), y = yTop + (h - yTop) * Math.pow(u, 1.7); const tip = i % 2 ? 10 + 12 * hash(i * dir + 3) : 0; g.lineTo(x, y - tip); }
      g.lineTo(x1, h); g.closePath(); g.fill();
      g.strokeStyle = "rgba(150,170,215,0.16)"; g.lineWidth = 6; g.lineCap = "round";
      for (let i = 0; i < 9; i++) { const u = 0.15 + 0.08 * i, x = lerp(x0, x1, u) - dir * 60, y = yTop + (h - yTop) * Math.pow(u, 1.7) + 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x - dir * (60 + 80 * hash(i)), y + 90 + 80 * hash(i + 4)); g.stroke(); }
    };
    slope(0, 1020, HZ + 40, 1); slope(w, 1620, HZ + 30, -1);
    // a lit piste winding down the right slope: a pale ribbon + warm floodlight dots
    { g.save(); g.lineCap = "round"; const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([2350 - 520 * u + 70 * Math.sin(u * 7), HZ + 80 + 600 * Math.pow(u, 1.5)]); }
      for (const [lw, col] of [[34, "rgba(120,140,190,0.35)"], [18, "rgba(200,212,238,0.55)"]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
      pts.forEach(([x, y], i) => { if (i % 3) return; const gg = g.createRadialGradient(x + 18, y - 10, 0, x + 18, y - 10, 34); gg.addColorStop(0, "rgba(255,206,140,0.6)"); gg.addColorStop(1, "rgba(255,206,140,0)"); g.fillStyle = gg; g.fillRect(x - 16, y - 44, 68, 68); g.fillStyle = "#FFE7B8"; g.fillRect(x + 16, y - 12, 4, 4); });
      g.restore(); }
    return cv;
  }
  // the summit plateau: we stand a few metres back from the lip; the lift's top station on the left, a start gate, a small Christmas tree
  const LIP = 2.8, lipZ = (X) => LIP + 19 * sm((-X - 2.5) / 4);
  const liftX = (Z) => -6 - 0.2 * (Z - 18), liftSurf = (Z) => (Z <= 22 ? 0 : -(Z - 22) * 0.42);
  const TOWERS = [34, 50, 70, 96, 128, 168, 215];
  function drawLift(g, s) {
    const top = (Z) => [liftX(Z), Z < 22 ? 4.4 : liftSurf(Z) + 9, Z];
    const pts = [[-6, 4.4, 18], ...TOWERS.map(top)];
    g.save(); g.lineCap = "round";
    // the two cables (up + down), sagging between the towers
    const cablePt = (d, side) => {   // d = metres along the line
      let acc = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        if (d <= acc + L) { const u = (d - acc) / L, sag = 1.2 * Math.sin(Math.PI * u) * (L / 30); return [lerp(a[0], b[0], u) + side * 1.1, lerp(a[1], b[1], u) - sag, lerp(a[2], b[2], u)]; }
        acc += L;
      }
      return null;
    };
    let total = 0; for (let i = 0; i < pts.length - 1; i++) total += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1], pts[i + 1][2] - pts[i][2]);
    for (const side of [-1, 1]) {
      g.strokeStyle = "rgba(20,26,40,0.9)"; g.lineWidth = 2; g.beginPath(); let on = false;
      for (let d = 0; d < total; d += 2) { const q = cablePt(d, side), p = q && pr(q[0], q[1], q[2]); if (!p) { on = false; continue; } if (on) g.lineTo(p[0], p[1]); else { g.moveTo(p[0], p[1]); on = true; } }
      g.stroke();
      // the chairs: empty benches on hangers, gliding (down on one side, up on the other)
      for (let k = 0; k < 40; k++) {
        const d = ((k * 13 + s.t * 2.4 * side) % total + total) % total, q = cablePt(d, side); if (!q) continue;
        const a = pr(q[0], q[1], q[2]), b = pr(q[0], q[1] - 1.9, q[2]); if (!a || !b || a[2] < 3) continue;
        const sc = F / a[2], fa = fogA(a[2]);
        g.globalAlpha = fa; g.strokeStyle = "#1A2130"; g.lineWidth = Math.max(1, sc * 0.06); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
        g.fillStyle = "#222A3A"; g.fillRect(b[0] - sc * 0.75, b[1] - sc * 0.5, sc * 1.5, sc * 0.5);
        g.fillStyle = "rgba(230,238,252,0.8)"; g.fillRect(b[0] - sc * 0.75, b[1] - sc * 0.52, sc * 1.5, Math.max(1, sc * 0.09));
        g.globalAlpha = 1;
      }
    }
    // the towers: a pole up from the slope, a crossbar, a lamp + a few Christmas bulbs on top
    TOWERS.forEach((Z, i) => {
      const [X, Yt] = top(Z), a = pr(X, liftSurf(Z) - 1, Z), b = pr(X, Yt, Z); if (!a || !b) return;
      const sc = F / b[2], fa = fogA(b[2]);
      g.globalAlpha = fa; g.strokeStyle = "#141A28"; g.lineWidth = Math.max(1.5, sc * 0.45); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
      const l = pr(X - 1.4, Yt, Z), r = pr(X + 1.4, Yt, Z); if (l && r) { g.lineWidth = Math.max(1, sc * 0.25); g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(r[0], r[1]); g.stroke(); }
      g.globalAlpha = 1;
      blob(g, b[0], b[1] - sc * 0.4, Math.max(8, sc * 1.6), 0.45 * fa, "255,214,150");
      for (let k = 0; k < 5; k++) { const p = pr(X - 1.2 + k * 0.6, Yt + 0.3, Z); if (p) bulb(g, p[0], p[1], cl(sc * 0.12, 1, 6), 3000 + i * 9 + k, s.t, fa); }
    });
    g.restore();
  }
  function drawPlateau(g, s) {
    const pts = []; for (let X = -34; X <= 34; X += 1) { const p = pr(X, 0, lipZ(X)); if (p) pts.push(p); }
    if (!pts.length) return;
    let yTop = Infinity; pts.forEach((p) => (yTop = Math.min(yTop, p[1])));
    const path = () => { g.beginPath(); g.moveTo(-900, pts[0][1]); pts.forEach((p) => g.lineTo(p[0], p[1])); g.lineTo(W + 900, pts[pts.length - 1][1]); g.lineTo(W + 900, H + 900); g.lineTo(-900, H + 900); g.closePath(); };
    const gr = g.createLinearGradient(0, yTop, 0, H + 200); gr.addColorStop(0, "#93A5CB"); gr.addColorStop(0.3, "#C3D0E8"); gr.addColorStop(1, "#EDF2FA");
    g.fillStyle = gr; path(); g.fill();
    g.save(); path(); g.clip();
    // the warm pool of the station's floodlight on the plateau (left), corduroy toward the lip, glints
    { const c = pr(-6, 0, 10, 0.6); if (c) { g.save(); g.globalCompositeOperation = "lighter"; g.translate(c[0], c[1]); g.scale(1, 0.32); const r = 900, pg = g.createRadialGradient(0, 0, 0, 0, 0, r); pg.addColorStop(0, "rgba(255,190,110,0.28)"); pg.addColorStop(1, "rgba(255,190,110,0)"); g.fillStyle = pg; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); } }
    g.lineWidth = 1.5; g.strokeStyle = "rgba(30,46,90,0.14)";
    for (let X = -6; X <= 6; X += 0.85) { g.beginPath(); let on = false; for (const dz of [0.9, 1.3, 1.8, 2.3, 2.8]) { const p = pr(X, 0, P.z + dz); if (!p) { on = false; continue; } if (on) g.lineTo(p[0], p[1]); else { g.moveTo(p[0], p[1]); on = true; } } g.stroke(); }
    for (let i = 0; i < 70; i++) { const X = (hash(i * 1.7 + 3) * 2 - 1) * 9, Z = P.z + 0.6 + hash(i * 2.3) * 2.2, tw = Math.pow(Math.max(0, Math.sin(s.t * (3 + 3 * hash(i)) + i * 2.3)), 10); if (tw < 0.05) continue;
      const p = pr(X, 0, Z); if (!p) continue; const r = cl(F * 0.05 / p[2], 1, 7) * (0.6 + tw); g.fillStyle = `rgba(255,250,235,${tw})`; g.fillRect(p[0] - r * 2.4, p[1] - 0.6, r * 4.8, 1.2); g.fillRect(p[0] - 0.6, p[1] - r * 1.6, 1.2, r * 3.2); }
    g.restore();
    // the lip: a crisp moonlit edge (the slope drops away behind it)
    g.strokeStyle = "rgba(246,250,255,0.85)"; g.lineWidth = 3; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
  }
  // a box face (4 world points) as a filled quad; null when any corner is behind the camera
  function quad(g, pts, fill) { const q = pts.map(([x, y, z]) => pr(x, y, z, 0.4)); if (q.some((p) => !p)) return null; g.fillStyle = fill; g.beginPath(); q.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); return q; }
  function drawStation(g, s) {
    const X0 = -12, X1 = -6.5, Z0 = 8, Z1 = 15, HW = 4.2, HR = 6.4, XM = (X0 + X1) / 2;
    g.save();
    // the bullwheel canopy toward the drop (behind the house, so first): a slab on a pillar, the wheel under it, lights on its edge
    { const a = pr(-6, 0, 18), b = pr(-6, 4.0, 18); if (a && b) { g.strokeStyle = "#1B2130"; g.lineWidth = Math.max(2, F * 0.5 / a[2]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      const wh = []; for (let k = 0; k <= 24; k++) { const an = k / 24 * 6.283; const p = pr(-6 + 2.1 * Math.cos(an), 3.9, 18 + 2.1 * Math.sin(an)); if (p) wh.push(p); }
      g.strokeStyle = "#5C6678"; g.lineWidth = 4; g.beginPath(); wh.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
      quad(g, [[-9, 4.3, 15.5], [-3, 4.3, 15.5], [-3, 4.3, 20.5], [-9, 4.3, 20.5]], "#121826");
      quad(g, [[-9, 4.3, 15.5], [-3, 4.3, 15.5], [-3, 5.1, 15.5], [-9, 5.1, 15.5]], "#1C2333");
      quad(g, [[-3, 4.3, 15.5], [-3, 4.3, 20.5], [-3, 5.1, 20.5], [-3, 5.1, 15.5]], "#242C3E");
      quad(g, [[-9.1, 5.1, 15.4], [-2.9, 5.1, 15.4], [-2.9, 5.4, 15.4], [-9.1, 5.4, 15.4]], "#E4ECF8");
      for (let k = 0; k <= 14; k++) { const p = pr(-9 + k * 6 / 14, 4.35, 15.45); if (p) bulb(g, p[0], p[1], cl(F * 0.08 / p[2], 1, 7), 3100 + k, s.t, 1); } }
    // the house: the side wall facing the piste, the gable facing us (snowy roof edge, warm windows, a wreath, lights on the eaves)
    quad(g, [[X1, 0, Z0], [X1, 0, Z1], [X1, HW, Z1], [X1, HW, Z0]], "#2A1D15");
    for (let k = 0; k < 3; k++) { const z = Z0 + 1.2 + k * 2.1; quad(g, [[X1, 1.4, z], [X1, 1.4, z + 1.2], [X1, 2.7, z + 1.2], [X1, 2.7, z]], "#FFC46E"); }
    const gq = quad(g, [[X0, 0, Z0], [X1, 0, Z0], [X1, HW, Z0], [XM, HR, Z0], [X0, HW, Z0]], "#352619");
    quad(g, [[XM - 1.6, 1.3, Z0 - 0.01], [XM - 0.5, 1.3, Z0 - 0.01], [XM - 0.5, 2.7, Z0 - 0.01], [XM - 1.6, 2.7, Z0 - 0.01]], "#FFC46E");
    quad(g, [[XM + 0.6, 1.3, Z0 - 0.01], [XM + 1.9, 1.3, Z0 - 0.01], [XM + 1.9, 2.7, Z0 - 0.01], [XM + 0.6, 2.7, Z0 - 0.01]], "#FFC46E");
    quad(g, [[X1, 3.9, Z0 - 0.3], [XM, HR + 0.35, Z0 - 0.3], [XM, HR - 0.25, Z0 - 0.3], [X1 - 0.6, 3.9, Z0 - 0.3]], "#E4ECF8");
    quad(g, [[X0, 3.9, Z0 - 0.3], [XM, HR + 0.35, Z0 - 0.3], [XM, HR - 0.25, Z0 - 0.3], [X0 + 0.6, 3.9, Z0 - 0.3]], "#E4ECF8");
    quad(g, [[X1 + 0.3, HW, Z0 - 0.3], [X1 + 0.3, HW, Z1 + 0.3], [X1 + 0.3, HW + 0.35, Z1 + 0.3], [X1 + 0.3, HW + 0.35, Z0 - 0.3]], "#E4ECF8");
    if (gq) { g.save(); g.globalCompositeOperation = "lighter"; const c = pr(XM, 2, Z0); if (c) blob(g, c[0], c[1], F * 4 / c[2], 0.22, "255,190,100"); g.restore(); }
    { const c = pr(XM, HW + 0.9, Z0 - 0.05); if (c) { const wr = F * 0.5 / c[2]; g.strokeStyle = "#1D5A36"; g.lineWidth = Math.max(1, wr * 0.45); g.beginPath(); g.arc(c[0], c[1], wr, 0, 6.283); g.stroke(); g.fillStyle = "#D8283A"; g.beginPath(); g.arc(c[0], c[1] + wr, wr * 0.3, 0, 6.283); g.fill(); } }
    for (let k = 0; k <= 16; k++) { const u = k / 16, X = lerp(X0, X1, u), Y = HW + (HR - HW) * (1 - Math.abs(2 * u - 1)); const p = pr(X, Y - 0.1, Z0 - 0.35); if (p) bulb(g, p[0], p[1], cl(F * 0.08 / p[2], 1, 7), 3200 + k, s.t, 1); }
    for (let k = 0; k <= 12; k++) { const p = pr(X1 + 0.35, HW - 0.1, Z0 + k * (Z1 - Z0) / 12); if (p) bulb(g, p[0], p[1], cl(F * 0.08 / p[2], 1, 7), 3300 + k, s.t, 1); }
    // the floodlight on the station's corner
    { const p = pr(X1 + 0.2, HW + 0.8, Z0 + 0.4); if (p) { g.globalCompositeOperation = "lighter"; blob(g, p[0], p[1], 220, 0.55, "255,220,160"); g.globalCompositeOperation = "source-over"; g.fillStyle = "#FFF6E2"; g.beginPath(); g.arc(p[0], p[1], 9, 0, 6.283); g.fill(); g.fillStyle = "rgba(255,225,170,0.25)"; g.fillRect(p[0] - 300, p[1] - 1.5, 600, 3); } }
    g.restore();
  }
  // the start gate: two orange poles, a sagging string of Christmas lights between them
  function drawGate(g, s) {
    for (const X of [-2.2, 2.2]) { const a = pr(X, 0, 2.1), b = pr(X, 1.5, 2.1); if (!a || !b) continue; g.strokeStyle = "#FF6A1C"; g.lineCap = "round"; g.lineWidth = Math.max(3, F * 0.08 / a[2]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    for (let k = 0; k <= 18; k++) { const u = k / 18, p = pr(lerp(-2.2, 2.2, u), 1.45 - 0.35 * Math.sin(Math.PI * u), 2.1); if (p) bulb(g, p[0], p[1], cl(F * 0.05 / p[2], 1, 8), 3400 + k, s.t, 1); }
  }
  function drawSummit(g, s) {
    SUM = SUM || makeSummit();
    setCam(s);
    g.save();
    g.fillStyle = "#060B1A"; g.fillRect(0, 0, W, H);
    g.translate(CX + (s.shakeX || 0), CY + (s.shakeY || 0)); g.rotate(s.roll || 0); g.scale(s.zoom || 1, s.zoom || 1); g.translate(-CX, -CY);
    const bx = CX - SUM.width / 2 - (s.yaw || 0) * F * 0.95, by = P.hy - SUM_HZ;
    g.fillStyle = "#060B1A"; g.fillRect(-800, -900, W + 1600, by + 902);
    g.drawImage(SUM, bx, by);
    drawLift(g, s);
    drawPlateau(g, s);
    drawStation(g, s);
    // (v3: no tree / start gate up here: they hid the lift; the big decorated tree comes right after the push)

    drawSnow(g, s);
    g.restore();
  }

  /* ---------------- projection ---------------- */
  let P = null; // per-frame camera
  function setCam(s) {
    P = { x: s.camX, z: s.camZ, cy: Math.cos(s.yaw), sy: Math.sin(s.yaw), hy: HY0 + s.pitch };
  }
  // world (X, Y up, Z) → screen [x, y, zr]; null when behind the near plane (near > 0 clamps instead)
  function pr(X, Y, Z, near) {
    const dx = X - P.x, dz = Z - P.z;
    const xr = dx * P.cy - dz * P.sy;
    let zr = dx * P.sy + dz * P.cy;
    if (zr < (near || 0.35)) { if (!near) return null; zr = near; }
    let sx = CX + F * xr / zr, sy = P.hy + F * (CAMH - Y) / zr;
    // a slight barrel bend (the phone's wide lens)
    const ux = (sx - CX) / 1150, uy = (sy - CY) / 1150, k = 1 - 0.075 * Math.min(2.56, ux * ux + uy * uy);   // clamped: far off-screen points must not fold back in
    return [CX + (sx - CX) * k, CY + (sy - CY) * k, zr];
  }
  const fogA = (zr) => cl(1 - (zr - 150) / 120, 0, 1);

  /* ---------------- the world, painted far → near ---------------- */
  function drawGround(g, s) {
    const far = pr(P.x + 0, 0, P.z + 400);
    const y0 = far ? far[1] - 2 : P.hy;
    // v2: crisp white-blue snow with real contrast (two stops: the far snow in the moonlight, the near snow bright), no haze stops
    const gr = g.createLinearGradient(0, y0, 0, H + 300);
    gr.addColorStop(0, "#6A7CA6"); gr.addColorStop(0.22, "#B2C1DE"); gr.addColorStop(1, "#ECF1FA");
    g.fillStyle = gr; g.fillRect(-900, y0, W + 1800, H + 1400);
    // corduroy (groomed lines) along the piste
    g.lineWidth = 1.5; g.strokeStyle = "rgba(30,46,90,0.16)";
    for (let X = -FENCE + 0.6; X < FENCE; X += 0.85) {
      g.beginPath(); let on = false;
      for (const dz of [1.2, 1.7, 2.4, 3.3, 4.5, 6, 8, 11, 15, 21, 30, 44, 65, 95]) {
        const p = pr(X, 0, P.z + dz); if (!p) { on = false; continue; }
        if (on) g.lineTo(p[0], p[1]); else { g.moveTo(p[0], p[1]); on = true; }
      }
      g.stroke();
    }
  }
  function drawPools(g, s) {
    g.save(); g.globalCompositeOperation = "lighter";
    const k0 = Math.floor((P.z - 30) / MAST_DZ);
    for (let k = k0; k < k0 + 7; k++) {
      const side = k % 2 ? 1 : -1, Zm = 20 + k * MAST_DZ;
      const cxw = side * 9.5, czw = Zm + 4, R = 13;
      const c = pr(cxw, 0, czw, 0.9); if (!c) continue;
      const ex = pr(cxw + R, 0, czw), ey = pr(cxw, 0, czw - R * 1.1); if (!ex || !ey) continue;
      const rx = Math.max(10, Math.abs(ex[0] - c[0]) * 1.15), ry = Math.max(4, Math.abs(ey[1] - c[1]));
      if (c[2] < 12) continue;
      const a = 0.42 * fogA(c[2]) * Math.min(1, (c[2] - 12) / 10);
      g.save(); g.translate(c[0], c[1]); g.scale(1, ry / rx);
      const rg = g.createRadialGradient(0, 0, 0, 0, 0, rx);
      rg.addColorStop(0, `rgba(255,196,118,${a})`); rg.addColorStop(0.5, `rgba(255,176,96,${a * 0.4})`); rg.addColorStop(1, "rgba(255,170,90,0)");
      g.fillStyle = rg; g.beginPath(); g.arc(0, 0, rx, 0, 6.283); g.fill(); g.restore();
    }
    g.restore();
  }
  function drawBumps(g, s) {
    const k0 = Math.floor((P.z + 1) / 3.2);
    for (let k = k0 + 24; k >= k0; k--) {
      for (let j = 0; j < 3; j++) {
        const id = k * 3 + j, X = (s.forest > 0 ? P.x : 0) + (hash(id * 1.7) * 2 - 1) * (FENCE - 1.2), Z = k * 3.2 + hash(id + 0.3) * 2.5, R = 0.45 + 0.7 * hash(id * 2.9);
        const c = pr(X, 0, Z); if (!c || c[2] < 5) continue;
        const rx = F * R / c[2] * 1.05, ry = Math.max(1.2, F * CAMH * R / (c[2] * c[2]) * 1.4);
        const al = 0.6 * cl((c[2] - 5) / 5, 0, 1) * cl(1 - (c[2] - 50) / 30, 0, 1);
        g.fillStyle = `rgba(40,56,100,${0.09 * al})`; g.beginPath(); g.ellipse(c[0], c[1] + ry * 0.35, rx * 0.8, ry * 0.8, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = `rgba(246,249,255,${0.4 * al})`; g.beginPath(); g.ellipse(c[0], c[1] - ry * 0.25, rx * 0.8, ry * 0.7, 0, 0, Math.PI * 2); g.fill();
      }
    }
  }
  // sparkling snow: fixed glints on the piste that flash as the light angle changes (seeded, a sharp twinkle)
  function drawGlints(g, s) {
    const k0 = Math.floor(P.z / 1.6);
    g.save(); g.globalCompositeOperation = "lighter";
    for (let k = k0 + 1; k < k0 + 26; k++) for (let j = 0; j < 6; j++) {
      const id = k * 6 + j, X = (hash(id * 1.3 + 7) * 2 - 1) * (FENCE - 0.5), Z = k * 1.6 + hash(id * 2.1) * 1.6;
      const tw = Math.pow(Math.max(0, Math.sin(s.t * (3 + 3 * hash(id)) + id * 2.3 + Z * 0.7)), 10); if (tw < 0.05) continue;
      const p = pr(X, 0, Z); if (!p || p[2] < 1.2) continue;
      const r = cl(F * 0.05 / p[2], 1, 7) * (0.6 + tw), a = tw * cl(1 - p[2] / 42, 0, 1);
      g.fillStyle = `rgba(255,250,235,${a})`; g.fillRect(p[0] - r * 2.4, p[1] - 0.6, r * 4.8, 1.2); g.fillRect(p[0] - 0.6, p[1] - r * 1.6, 1.2, r * 3.2);
      g.beginPath(); g.arc(p[0], p[1], r * 0.5, 0, 6.283); g.fill();
    }
    g.restore();
  }
  function drawTracks(g, s) {
    for (let i = 0; i < 4; i++) {
      const x0 = (hash(i + 40) * 2 - 1) * 8, a = 2 + 2 * hash(i + 41), wl = 10 + 8 * hash(i + 42), ph = hash(i + 43) * 6;
      let prev = null;
      for (let dz = 1; dz < 70; dz *= 1.12) {
        const Z = P.z + dz, X = x0 + a * Math.sin(Z / wl + ph);
        const p = pr(X, 0, Z); if (!p) { prev = null; continue; }
        if (prev) { g.strokeStyle = `rgba(30,48,92,${0.24 * cl(1 - dz / 70, 0, 1)})`; g.lineWidth = Math.max(0.8, F * 0.09 / p[2]); g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(p[0], p[1]); g.stroke(); }
        prev = p;
      }
    }
  }
  // the drawables (collected, sorted by depth)
  function collect(s) {
    const D = [];
    // net fence: orange posts + the net between them, both sides
    const k0 = Math.floor((P.z - 10) / POST_DZ);
    for (const side of [-1, 1]) {
      for (let k = k0; k < k0 + 26; k++) {
        const Z0 = k * POST_DZ, Z1 = Z0 + POST_DZ, X = side * FENCE;
        if (side > 0 && FOREST && Z1 > FOREST.zGap) continue;   // v3: the right net ends where the forest begins (he skis out through the gap)
        const a = pr(X, 0, Z0), b = pr(X, 0, Z1);
        if (!a && !b) continue;
        const zr = Math.max(a ? a[2] : 0.5, b ? b[2] : 0.5);
        D.push({ z: (a ? a[2] : 0.4) + 0.01, f: (g) => drawPost(g, X, Z0, s) });
        D.push({ z: zr, f: (g) => drawNet(g, X, Z0, Z1, s) });
      }
    }
    // floodlight masts
    const m0 = Math.floor((P.z - 20) / MAST_DZ);
    for (let k = m0; k < m0 + 7; k++) {
      const side = k % 2 ? 1 : -1, Zm = 20 + k * MAST_DZ, p = pr(side * MAST_X, 0, Zm);
      if (side > 0 && FOREST && Zm > FOREST.z0 + 20) continue;
      if (p) D.push({ z: p[2], f: (g) => drawMast(g, side * MAST_X, Zm, side, s) });
    }
    // pines (outside the fence)
    const t0 = Math.floor((P.z - 10) / 2.2);
    for (let k = t0; k < t0 + 120; k++) {
      const side = hash(k * 1.31) > 0.5 ? 1 : -1, Z = k * 2.2 + hash(k * 2.7) * 1.6;
      const X = side * (FENCE + 2.5 + Math.pow(hash(k * 3.3), 1.6) * 38), h = 5 + hash(k * 4.1) * 8;
      if (side > 0 && FOREST && Z > FOREST.z0) continue;      // (the dense forest takes over on the right)
      const p = pr(X, 0, Z); if (!p || p[2] > 250) continue;
      D.push({ z: p[2], f: (g) => drawPine(g, X, Z, h, k, s) });
    }
    // v3: the FOREST right of the piste (the "basamake"): dense slim pines, trunks at eye level under the branch skirts, cleared
    // along the skier's own path (so they rush past on both sides) and around the crash pine
    if (FOREST) {
      const RZ = 2.6, k0 = Math.ceil(Math.max(FOREST.z0, P.z - 3) / RZ), k1 = Math.floor(Math.min(FOREST.z1, P.z + 115) / RZ);
      for (let k = k0; k <= k1; k++) for (let j = 0; j < 15; j++) {
        const X = FENCE + 1.6 + j * 2.9 + (hash(k * 7.1 + j * 3.3) - 0.5) * 1.8, Z = k * RZ + (hash(k * 3.9 + j * 1.7) - 0.5) * 1.6;
        const cx = corrX(Z); if (cx != null && Math.abs(X - cx) < 1.35 + 0.4 * hash(k * 1.3 + j)) continue;
        if (s.crashPine && Math.abs(Z - s.crashPine[1]) < 4 && Math.abs(X - s.crashPine[0]) < 3) continue;
        const p = pr(X, 0, Z); if (!p || p[2] > 125 || p[0] < -1600 || p[0] > W + 1600) continue;
        const h = 10 + hash(k * 5.3 + j * 2.1) * 7;
        D.push({ z: p[2], f: (g) => drawForestPine(g, X, Z, h, k * 31 + j, s) });
      }
    }
    // the crash pine (a lone pine at the piste edge, dead ahead at the crash; no motion ghosts: it must read as one solid tree)
    if (s.crashPine) { const [X, Z] = s.crashPine; const p = pr(X, 0, Z); if (p) D.push({ z: p[2], f: (g) => drawPine(g, X, Z, 12, 999, s, { solid: true, lights: false }) }); }
    // Christmas: the big decorated tree by the piste, the light arch over the piste, chalets with wreaths
    for (const [X, Z] of XMAS_TREES) { const p = pr(X, 0, Z); if (p && p[2] < 260) D.push({ z: p[2], f: (g) => drawXmasTree(g, X, Z, s) }); }
    for (const Z of ARCHES) { const p = pr(0, 0, Z); if (p && p[2] < 230) D.push({ z: p[2], f: (g) => drawArch(g, Z, s) }); }
    CHALETS.forEach(([X, Z, w], i) => { if (X > 0 && FOREST && Z > FOREST.z0) return; const p = pr(X, 0, Z); if (p && p[2] > 3 && p[2] < 260) D.push({ z: p[2], f: (g) => drawChalet(g, X, Z, w, i, s) }); });
    // distant skiers (people allowed in the background)
    (s.skiers || []).forEach((sk, i) => { const p = pr(sk[0], 0, sk[1]); if (p) D.push({ z: p[2], f: (g) => drawSkier(g, sk, i, s) }); });
    D.sort((a, b) => b.z - a.z);
    return D;
  }
  const warmAt = (X, Z) => { const k = Math.round((Z - 20) / MAST_DZ), Zm = 20 + k * MAST_DZ, side = k % 2 ? 1 : -1; return cl(1 - Math.hypot(Z - Zm - 4, (X - side * 9.5) * 0.8) / 22, 0, 1); };
  // the motion smear of a near object (px): drawn as fading ghost copies along the flow (a canvas blur filter is far too slow)
  function blurFor(g, zr, s, k) { return cl((s.speed || 0) * (k || 1.1) / zr - 1.2, 0, 16); }
  function ghosts(g, b, x, y, alpha, body) {
    const dx = x - CX, dy = y - P.hy, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const passes = b > 1.2 ? [[b * 3.2, 0.22], [b * 1.6, 0.4], [0, 1]] : [[0, 1]];
    for (const [o, a] of passes) { g.save(); g.globalAlpha = alpha * a; g.translate(ux * o, uy * o); body(); g.restore(); }
  }
  function drawPost(g, X, Z, s) {
    const a = pr(X, 0, Z), b = pr(X, 1.5, Z); if (!a || !b || a[2] < 1.0) return;
    const w = Math.max(1.6, F * 0.07 / a[2]);
    g.save(); g.globalAlpha = fogA(a[2]);
    const bl = blurFor(g, a[2], s, 1.4);
    const n = bl > 2 ? 3 : 1;
    for (let i = 0; i < n; i++) {   // motion ghosts toward the camera
      const o = i * (s.speed || 0) * 0.012 * (F / a[2]) * 0.04;
      g.globalAlpha = fogA(a[2]) * (i ? 0.35 : 1);
      g.strokeStyle = "#FF6A1C"; g.lineWidth = w; g.lineCap = "round";
      g.beginPath(); g.moveTo(a[0] + o * Math.sign(a[0] - CX), a[1] + o); g.lineTo(b[0] + o * Math.sign(b[0] - CX), b[1] + o); g.stroke();
    }
    g.fillStyle = "#FFFFFF"; g.globalAlpha = 0.8 * fogA(a[2]);
    const c = pr(X, 1.38, Z); if (c) { g.beginPath(); g.arc(c[0], c[1], w * 0.6, 0, 6.283); g.fill(); }
    g.restore();
  }
  function drawNet(g, X, Z0, Z1, s) {
    const NEAR = 0.8; if (P.cy > 0.05) Z0 = Math.max(Z0, P.z + (NEAR - (X - P.x) * P.sy) / P.cy);
    if (Z0 >= Z1 - 0.05) return;
    const N = 6, top = [], bot = [];
    for (let i = 0; i <= N; i++) { const Z = lerp(Z0, Z1, i / N); top.push(pr(X, 1.3, Z, 0.35)); bot.push(pr(X, 0.12, Z, 0.35)); }
    const zr = top[0][2];
    g.save(); g.globalAlpha = fogA(zr);
    blurFor(g, Math.max(zr, 0.5), s, 0.9);
    g.fillStyle = "rgba(255,98,26,0.30)"; g.beginPath();
    top.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); for (let i = N; i >= 0; i--) g.lineTo(bot[i][0], bot[i][1]); g.closePath(); g.fill();
    g.strokeStyle = "#FF7A2E"; g.lineWidth = Math.max(1, F * 0.03 / zr);
    g.beginPath(); top.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
    g.beginPath(); bot.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
    // Christmas: fairy lights along the top rope (clipped at the near plane like the net)
    if (zr < 90) {
      const kz = Math.ceil(Z0 / 0.9);
      for (let k = kz; k * 0.9 < Z1; k++) { const p = pr(X, 1.36, k * 0.9); if (!p || p[2] < 0.8) continue; bulb(g, p[0], p[1], cl(F * 0.045 / p[2], 1, 9), k * 7 + (X > 0 ? 3 : 0), s.t, 1); }
    }
    if (zr < 40) {   // the mesh
      g.lineWidth = Math.max(0.7, F * 0.012 / zr); g.strokeStyle = "rgba(255,120,50,0.75)";
      const M = 16; g.beginPath();
      for (let i = 0; i < M; i++) {
        const za = lerp(Z0, Z1, i / M), zb = lerp(Z0, Z1, (i + 1.6) / M);
        const p1 = pr(X, 0.12, za, 0.35), p2 = pr(X, 1.3, Math.min(Z1, zb), 0.35), p3 = pr(X, 1.3, za, 0.35), p4 = pr(X, 0.12, Math.min(Z1, zb), 0.35);
        if (!p1 || !p2 || !p3 || !p4) continue;
        g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.moveTo(p3[0], p3[1]); g.lineTo(p4[0], p4[1]);
      }
      g.stroke();
    }
    g.restore();
  }
  function drawMast(g, X, Z, side, s) {
    const a = pr(X, 0, Z), b = pr(X, MAST_H, Z); if (!a || !b || a[2] < 1.8) return;
    const fa = fogA(a[2]);
    g.save();
    blurFor(g, a[2], s, 1.6);
    g.globalAlpha = fa; g.strokeStyle = "#1D2538"; g.lineWidth = Math.max(2, F * 0.32 / a[2]); g.lineCap = "butt";
    g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    g.strokeStyle = "rgba(160,175,205,0.35)"; g.lineWidth = Math.max(0.8, F * 0.08 / a[2]);
    g.beginPath(); g.moveTo(a[0] - side * 2, a[1]); g.lineTo(b[0] - side * 2, b[1]); g.stroke();
    // the head: a crossbar with three lamps aimed down at the piste
    const l = pr(X - side * 1.4, MAST_H + 0.2, Z), r = pr(X + side * 1.0, MAST_H + 0.2, Z);
    if (l && r) { g.strokeStyle = "#1D2538"; g.lineWidth = Math.max(1.5, F * 0.18 / a[2]); g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(r[0], r[1]); g.stroke(); }
    g.filter = "none";
    g.globalCompositeOperation = "lighter";
    // the light cone down to the pool
    const pl = pr(side * 2.5, 0, Z + 10, 0.9), pr2 = pr(side * 16, 0, Z - 2, 0.9), lamp = pr(X - side * 0.4, MAST_H, Z);
    if (pl && pr2 && lamp) {
      const cg = g.createLinearGradient(lamp[0], lamp[1], (pl[0] + pr2[0]) / 2, (pl[1] + pr2[1]) / 2);
      cg.addColorStop(0, `rgba(255,214,150,${0.1 * fa})`); cg.addColorStop(1, "rgba(255,200,140,0)");
      g.fillStyle = cg; g.beginPath(); g.moveTo(lamp[0], lamp[1]); g.lineTo(pl[0], pl[1]); g.lineTo(pr2[0], pr2[1]); g.closePath(); g.fill();
    }
    g.globalCompositeOperation = "source-over";
    // Christmas: strings of lights from the mast's top down to the snow around its foot (a tall light-tree)
    { const r = cl(F * 0.06 / a[2], 1, 8);
      for (let j = 0; j < 7; j++) { const an = (j / 7) * 6.283 + 0.3, ex = X + Math.cos(an) * 3.2, ez = Z + Math.sin(an) * 3.2;
        for (let k = 1; k <= 12; k++) { const u = k / 12, p = pr(lerp(X, ex, u), lerp(MAST_H - 0.6, 0.2, u), lerp(Z, ez, u)); if (p && p[2] > 1) bulb(g, p[0], p[1], r, Math.round(Z) * 13 + j * 17 + k, s.t, fa); } } }
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      const p = pr(X - side * (1.2 - i * 0.9), MAST_H, Z); if (!p) continue;
      const rc = Math.max(2.2, F * 0.2 / p[2]), rgw = Math.min(170, Math.max(14, F * 1.8 / p[2]));
      const rg = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], rgw);
      rg.addColorStop(0, `rgba(255,232,180,${0.7 * fa})`); rg.addColorStop(0.2, `rgba(255,196,120,${0.24 * fa})`); rg.addColorStop(1, "rgba(255,190,120,0)");
      g.fillStyle = rg; g.fillRect(p[0] - rgw, p[1] - rgw, rgw * 2, rgw * 2);
      g.fillStyle = `rgba(255,250,235,${fa})`; g.beginPath(); g.arc(p[0], p[1], rc, 0, 6.283); g.fill();
      // a thin anamorphic streak (the phone lens)
      g.fillStyle = `rgba(255,225,170,${0.18 * fa})`; g.fillRect(p[0] - rgw * 1.6, p[1] - 1, rgw * 3.2, 2);
    }
    g.restore();
  }
  // the Christmas bulbs: warm white, red, green, gold (seeded per bulb, a slow twinkle)
  const BULB = ["255,224,160", "255,224,160", "255,72,72", "80,220,120", "255,196,64", "255,224,160"];
  function bulb(g, x, y, r, i, t, a) {
    const col = BULB[Math.floor(hash(i * 3.17) * BULB.length)], tw = 0.55 + 0.45 * Math.sin(t * (2.2 + 2 * hash(i)) + i * 1.9);
    g.fillStyle = `rgba(${col},${0.22 * a * tw})`; g.beginPath(); g.arc(x, y, r * 2.6, 0, 6.283); g.fill();
    g.fillStyle = `rgba(${col},${a * (0.6 + 0.4 * tw)})`; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
  }
  function drawPine(g, X, Z, h, k, s, o = {}) {
    const base = pr(X, 0, Z); if (!base || base[2] < 1.3) return;
    const zr = base[2], sc = F / zr;
    const w0 = h * 0.42 * sc, hp = h * sc;
    const warm = warmAt(X, Z);
    const b = o.solid ? 0 : blurFor(g, zr, s, 1.2);
    const [bx, by] = base;
    const lights = o.lights !== false && hash(k * 5.7) > 0.4 && hp > 26;
    ghosts(g, b, bx, by - hp * 0.4, fogA(zr), () => {
    // trunk (the crash pine's lowest branches reach the snow: only a stub shows)
    g.fillStyle = "#1A140F"; if (o.solid) g.fillRect(bx - w0 * 0.05, by - hp * 0.06, w0 * 0.1, hp * 0.07); else g.fillRect(bx - w0 * 0.06, by - hp * 0.14, w0 * 0.12, hp * 0.16);
    const body = o.body || mix("#0A1E1E", "#1C2620", warm * 0.5), lit = o.lit || mix("#1B3A36", "#45503E", warm * 0.6), snow = mix("#DCE6F5", "#FFE6C2", warm);
    const tiers = o.solid ? 6 : 4;
    for (let i = 0; i < tiers; i++) {
      const y1 = o.solid ? by - hp * (0.04 + 0.145 * i) : by - hp * (0.1 + 0.2 * i), y2 = o.solid ? by - hp * (0.3 + 0.13 * i) - (i === tiers - 1 ? hp * 0.1 : 0) : by - hp * (0.42 + 0.19 * i) - (i === tiers - 1 ? hp * 0.16 : 0);
      const ww = w0 * (o.solid ? 1.1 - 0.16 * i : 1 - 0.2 * i);
      g.fillStyle = body; g.beginPath(); g.moveTo(bx - ww, y1); g.lineTo(bx, y2); g.lineTo(bx + ww, y1); g.quadraticCurveTo(bx, y1 + hp * 0.03, bx - ww, y1); g.fill();
      if (o.solid && hp > 500) {   // close up: ragged needle tips along the tier's lower edge + branch strokes
        g.fillStyle = body; g.beginPath(); const nT = 28;
        for (let j = 0; j <= nT; j++) { const u = j / nT, x = bx - ww + 2 * ww * u, yb = y1 + hp * 0.03 * 4 * u * (1 - u) * 0.5; g.lineTo(x, yb + (j % 2 ? hp * 0.022 * (0.6 + hash(j + i * 31)) : -hp * 0.004)); }
        g.lineTo(bx + ww, y1 - hp * 0.02); g.lineTo(bx - ww, y1 - hp * 0.02); g.closePath(); g.fill();
        g.strokeStyle = lit; g.lineWidth = Math.max(2, hp * 0.004);
        for (let j = 0; j < 10; j++) { const sd = j % 2 ? 1 : -1, u = 0.2 + 0.75 * hash(j * 3.3 + i), x2 = bx + sd * ww * u; g.beginPath(); g.moveTo(bx + sd * ww * 0.05, y2 + (y1 - y2) * 0.35); g.lineTo(x2, y1 - hp * 0.01); g.stroke(); }
      }
      g.fillStyle = lit; g.beginPath(); g.moveTo(bx, y2); g.lineTo(bx + ww, y1); g.quadraticCurveTo(bx + ww * 0.5, y1 + hp * 0.015, bx + ww * 0.1, y1 + hp * 0.02); g.closePath(); g.fill();
      // snow lying on the tier
      g.fillStyle = snow; g.beginPath(); g.moveTo(bx - ww * 0.92, y1 - hp * 0.005); g.quadraticCurveTo(bx - ww * 0.4, y1 - hp * 0.05, bx, y1 - hp * 0.035); g.quadraticCurveTo(bx + ww * 0.45, y1 - hp * 0.06, bx + ww * 0.95, y1 - hp * 0.008); g.lineTo(bx + ww * 0.7, y1 - hp * 0.03); g.quadraticCurveTo(bx, y1 - hp * 0.08, bx - ww * 0.7, y1 - hp * 0.025); g.closePath(); g.fill();
    }
    // snow cap
    g.fillStyle = snow; g.beginPath(); g.moveTo(bx, by - hp * 1.0); g.lineTo(bx + w0 * 0.12, by - hp * 0.9); g.lineTo(bx - w0 * 0.1, by - hp * 0.9); g.closePath(); g.fill();
    // string lights draped across the tiers (seeded per pine)
    if (lights) {
      const r = cl(sc * 0.07, 1.1, 7), n = hp > 120 ? 7 : 4;
      for (let i = 0; i < 4; i++) {
        const y1 = by - hp * (0.12 + 0.2 * i), ww = w0 * (1 - 0.2 * i) * 0.86;
        for (let j = 0; j < n; j++) { const u = (j + 0.5) / n, x = bx - ww + 2 * ww * u, y = y1 - hp * 0.07 * Math.sin(Math.PI * u) - hp * 0.02; bulb(g, x, y, r, k * 31 + i * 7 + j, s.t, 1); }
      }
    }
    });
  }
  // v3: a forest pine: a bare trunk at eye level, the branch skirts start above the head, snow on the tiers (moonlight, no lights)
  function drawForestPine(g, X, Z, h, k, s) {
    const base = pr(X, 0, Z); if (!base || base[2] < 0.7) return;
    const zr = base[2], sc = F / zr, [bx, by] = base, fa = fogA(zr);
    const b = blurFor(g, zr, s, 1.25);
    ghosts(g, b, bx, by - 1.5 * sc, fa, () => {
      const tw = Math.max(1.5, 0.34 * sc);
      g.fillStyle = "#15100C"; g.fillRect(bx - tw / 2, by - 3.0 * sc, tw, 3.0 * sc);
      g.fillStyle = "rgba(170,186,220,0.35)"; g.fillRect(bx - tw / 2 + tw * 0.62, by - 3.0 * sc, tw * 0.22, 3.0 * sc);   // moonlit edge
      g.fillStyle = "rgba(200,214,240,0.55)"; g.beginPath(); g.ellipse(bx, by, tw * 1.7, Math.max(1, tw * 0.3), 0, 0, 6.283); g.fill();
      const tiers = 5, y0 = 2.2;
      for (let i = 0; i < tiers; i++) {
        const yb = y0 + (h - y0) * 0.17 * i, yt = yb + (h - y0) * (i === tiers - 1 ? 0.42 : 0.33), ww = 0.2 * h * (1 - 0.17 * i) * sc;
        const y1 = by - yb * sc, y2 = by - yt * sc;
        g.fillStyle = "#08171A"; g.beginPath(); g.moveTo(bx - ww, y1); g.lineTo(bx, y2); g.lineTo(bx + ww, y1); g.quadraticCurveTo(bx, y1 + ww * 0.12, bx - ww, y1); g.fill();
        g.fillStyle = "#132A2A"; g.beginPath(); g.moveTo(bx, y2); g.lineTo(bx + ww, y1); g.lineTo(bx + ww * 0.1, y1 + ww * 0.06); g.closePath(); g.fill();
        g.fillStyle = "rgba(176,192,224,0.8)"; g.beginPath(); g.moveTo(bx - ww * 0.9, y1 - ww * 0.02); g.quadraticCurveTo(bx - ww * 0.4, y1 - ww * 0.16, bx, y1 - ww * 0.1); g.quadraticCurveTo(bx + ww * 0.45, y1 - ww * 0.18, bx + ww * 0.92, y1 - ww * 0.03); g.lineTo(bx + ww * 0.6, y1 - ww * 0.1); g.quadraticCurveTo(bx, y1 - ww * 0.24, bx - ww * 0.6, y1 - ww * 0.08); g.closePath(); g.fill();
      }
    });
  }
  /* ---------------- Christmas in the world ---------------- */
  const XMAS_TREES = [[-15.5, 40], [8, 292]], ARCHES = [96], CHALETS = [[-26, 22, 7], [27, 68, 8], [-28, 118, 7], [26, 178, 8], [-24, 302, 8]];
  // the big decorated tree by the piste: a deep green pine, ornaments, a spiral of warm lights, a glowing star, a warm pool under it
  function drawXmasTree(g, X, Z, s, hh) {
    const base = pr(X, 0, Z); if (!base || base[2] < 1.5) return;
    const h = hh || 16, zr = base[2], sc = F / zr, hp = h * sc, w0 = h * 0.42 * sc, [bx, by] = base, fa = fogA(zr);
    g.save(); g.globalCompositeOperation = "lighter";
    const pg = g.createRadialGradient(bx, by, 0, bx, by, w0 * 1.6); pg.addColorStop(0, `rgba(255,190,110,${0.35 * fa})`); pg.addColorStop(1, "rgba(255,190,110,0)");
    g.fillStyle = pg; g.save(); g.translate(bx, by); g.scale(1, 0.22); g.beginPath(); g.arc(0, 0, w0 * 1.6, 0, 6.283); g.fill(); g.restore();
    g.restore();
    drawPine(g, X, Z, h, 777, s, { lights: false, body: "#0B2A1E", lit: "#1E5136" });
    const b = blurFor(g, zr, s, 1.2);
    ghosts(g, b, bx, by - hp * 0.4, fa, () => {
      // a spiral of warm lights
      const r = cl(sc * 0.08, 1.2, 9);
      for (let i = 0; i < 46; i++) { const u = i / 46, y = by - hp * (0.12 + 0.76 * u), ww = w0 * (1 - u) * 0.9, x = bx + ww * Math.sin(u * 6.283 * 3.2); bulb(g, x, y, r, 500 + i, s.t, 1); }
      // ornaments: red, gold, silver baubles with a highlight
      const OC = ["#D8283A", "#F2C14E", "#DDE6F0", "#D8283A", "#2F7DD8"];
      for (let i = 0; i < 30; i++) {
        const u = hash(i * 4.3) * 0.82, y = by - hp * (0.1 + 0.8 * u), ww = w0 * (1 - u - 0.08) * 0.85, x = bx + ww * (hash(i * 7.1) * 2 - 1), rr = cl(sc * 0.16, 1.4, 16);
        g.fillStyle = OC[i % OC.length]; g.beginPath(); g.arc(x, y, rr, 0, 6.283); g.fill();
        g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(x - rr * 0.35, y - rr * 0.35, rr * 0.3, 0, 6.283); g.fill();
      }
      // the star
      const sx = bx, sy = by - hp * 1.03, R = cl(sc * 0.55, 4, 60);
      g.save(); g.globalCompositeOperation = "lighter";
      const sg = g.createRadialGradient(sx, sy, 0, sx, sy, R * 4); sg.addColorStop(0, "rgba(255,220,130,0.55)"); sg.addColorStop(1, "rgba(255,210,120,0)");
      g.fillStyle = sg; g.fillRect(sx - R * 4, sy - R * 4, R * 8, R * 8); g.restore();
      g.fillStyle = "#FFD866"; g.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? R * 0.42 : R; g.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); }
      g.closePath(); g.fill();
    });
  }
  // a garland arch over the piste (text-free): two posts, a green garland curve, bulbs along it
  function drawArch(g, Z, s) {
    const XL = -(FENCE - 0.4), XR = FENCE - 0.4, HP = 5.2, HA = 7.6, N = 40;
    const pts = []; for (let i = 0; i <= N; i++) { const u = i / N, X = lerp(XL, XR, u), Y = HP + (HA - HP) * Math.sin(Math.PI * u); pts.push(pr(X, Y, Z)); }
    const p0 = pr(0, 0, Z); if (!p0) return;
    const zr = p0[2], fa = fogA(zr);
    g.save(); g.globalAlpha = fa; g.lineCap = "round";
    // posts
    for (const X of [XL, XR]) { const a = pr(X, 0, Z), b = pr(X, HP, Z); if (!a || !b) continue; g.strokeStyle = "#1A2A24"; g.lineWidth = Math.max(2, F * 0.32 / a[2]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    // the garland
    g.strokeStyle = "#103424"; g.lineWidth = Math.max(2, F * 0.42 / zr);
    g.beginPath(); let on = false; for (const p of pts) { if (!p) { on = false; continue; } if (on) g.lineTo(p[0], p[1]); else { g.moveTo(p[0], p[1]); on = true; } } g.stroke();
    g.strokeStyle = "#1E5A3A"; g.lineWidth = Math.max(1, F * 0.16 / zr); g.stroke();
    // bulbs along it (and down the posts)
    const r = cl(F * 0.1 / zr, 1.2, 10);
    pts.forEach((p, i) => { if (p) bulb(g, p[0], p[1] + r * 0.6, r, 900 + i, s.t, 1); });
    for (const X of [XL, XR]) for (let k = 0; k < 7; k++) { const p = pr(X, HP * k / 7 + 0.3, Z); if (p) bulb(g, p[0], p[1], r, 960 + k + (X > 0 ? 9 : 0), s.t, 1); }
    g.restore();
  }
  // a chalet beside the piste: an A-frame facing us, a snowy roof, warm windows, a wreath on the gable, lights on the eaves
  function drawChalet(g, X, Z, w, i, s) {
    const a = pr(X, 0, Z); if (!a) return;
    const zr = a[2], sc = F / zr, fa = fogA(zr), [x, y] = a, Wp = w * sc, Hw = 3.2 * sc, Hr = 5.2 * sc;
    const b = blurFor(g, zr, s, 1.1);
    ghosts(g, b, x, y - Hw, fa, () => {
      g.fillStyle = "#2B1D15"; g.fillRect(x - Wp / 2, y - Hw, Wp, Hw);                                   // the wooden walls
      g.fillStyle = "#3C2A1E"; g.beginPath(); g.moveTo(x - Wp * 0.62, y - Hw); g.lineTo(x, y - Hw - Hr); g.lineTo(x + Wp * 0.62, y - Hw); g.closePath(); g.fill();
      g.fillStyle = "#E4ECF8"; g.beginPath(); g.moveTo(x - Wp * 0.66, y - Hw + 0.2 * sc); g.lineTo(x, y - Hw - Hr - 0.25 * sc); g.lineTo(x + Wp * 0.66, y - Hw + 0.2 * sc);   // the snowy roof edge
      g.lineTo(x + Wp * 0.52, y - Hw - 0.1 * sc); g.lineTo(x, y - Hw - Hr + 0.55 * sc); g.lineTo(x - Wp * 0.52, y - Hw - 0.1 * sc); g.closePath(); g.fill();
      // warm windows (2 below, 1 in the gable)
      g.fillStyle = "#FFC46E";
      [[-0.28, 0.45], [0.18, 0.45]].forEach(([u, v]) => g.fillRect(x + u * Wp, y - Hw * (0.25 + v), Wp * 0.16, Hw * 0.36));
      g.fillRect(x - Wp * 0.07, y - Hw - Hr * 0.45, Wp * 0.14, Hr * 0.2);
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,190,100,0.18)"; g.beginPath(); g.ellipse(x, y - Hw * 0.5, Wp * 0.7, Hw * 0.7, 0, 0, 6.283); g.fill(); g.restore();
      // the wreath on the gable: a green ring, a red bow
      const wr = 0.55 * sc, wy = y - Hw - Hr * 0.12;
      g.strokeStyle = "#1D5A36"; g.lineWidth = Math.max(1, wr * 0.45); g.beginPath(); g.arc(x, wy, wr, 0, 6.283); g.stroke();
      g.fillStyle = "#D8283A"; g.beginPath(); g.moveTo(x, wy + wr * 0.9); g.lineTo(x - wr * 0.5, wy + wr * 0.6); g.lineTo(x - wr * 0.5, wy + wr * 1.2); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(x, wy + wr * 0.9); g.lineTo(x + wr * 0.5, wy + wr * 0.6); g.lineTo(x + wr * 0.5, wy + wr * 1.2); g.closePath(); g.fill();
      // lights along the eaves
      const r = cl(sc * 0.07, 1, 6);
      for (let k = 0; k <= 12; k++) { const u = k / 12, ex = x - Wp * 0.64 + Wp * 1.28 * u, ey = y - Hw - Hr * (1 - Math.abs(2 * u - 1)) + 0.15 * sc; bulb(g, ex, ey, r, 1200 + i * 20 + k, s.t, 1); }
    });
  }
  function drawSkier(g, sk, i, s) {
    const [X, Z, lean] = sk, p = pr(X, 0, Z); if (!p) return;
    const sc = F / p[2], hpx = 1.7 * sc, [x, y] = p;
    const cols = ["#E0402A", "#F2C230", "#2E8BE0", "#3CBF7A"];
    g.save(); g.globalAlpha = fogA(p[2]) * 0.95;
    g.translate(x, y); g.rotate(lean || 0);
    // skis
    g.strokeStyle = "#20242E"; g.lineWidth = Math.max(1, hpx * 0.04); g.beginPath(); g.moveTo(-hpx * 0.22, 0); g.lineTo(hpx * 0.06, -hpx * 0.02); g.moveTo(-hpx * 0.06, hpx * 0.02); g.lineTo(hpx * 0.24, 0); g.stroke();
    // legs (bent), jacket, helmet
    g.fillStyle = "#1B2030"; g.beginPath(); g.moveTo(-hpx * 0.12, -hpx * 0.02); g.lineTo(-hpx * 0.02, -hpx * 0.45); g.lineTo(hpx * 0.1, -hpx * 0.45); g.lineTo(hpx * 0.12, -hpx * 0.02); g.lineTo(hpx * 0.04, -hpx * 0.02); g.lineTo(hpx * 0.03, -hpx * 0.3); g.lineTo(-hpx * 0.04, -hpx * 0.02); g.closePath(); g.fill();
    g.fillStyle = cols[i % 4]; g.beginPath(); g.moveTo(-hpx * 0.1, -hpx * 0.42); g.lineTo(-hpx * 0.06, -hpx * 0.8); g.lineTo(hpx * 0.14, -hpx * 0.8); g.lineTo(hpx * 0.16, -hpx * 0.42); g.closePath(); g.fill();
    g.fillStyle = "#EDEFF4"; g.beginPath(); g.arc(hpx * 0.04, -hpx * 0.9, hpx * 0.1, 0, 6.283); g.fill();
    g.strokeStyle = "#555B68"; g.lineWidth = Math.max(0.7, hpx * 0.02); g.beginPath(); g.moveTo(-hpx * 0.08, -hpx * 0.55); g.lineTo(-hpx * 0.3, 0); g.moveTo(hpx * 0.15, -hpx * 0.55); g.lineTo(hpx * 0.34, 0); g.stroke();
    g.restore();
  }
  function drawSnow(g, s) {
    // falling flakes in a box around the camera, fixed in the world: they rush at the lens and streak with the speed
    const v = s.speed || 0, t = s.t;
    g.save(); g.lineCap = "round";
    for (let i = 0; i < 260; i++) {
      const X0 = hash(i * 1.1) * 24 - 12, Y0 = hash(i * 2.3) * 9, Z0 = hash(i * 3.7) * 40;
      const X = P.x + ((X0 - P.x) % 24 + 36) % 24 - 12;
      const Y = ((Y0 - t * (0.9 + 0.5 * hash(i)) + 0.3 * Math.sin(t * 0.9 + i)) % 9 + 9) % 9;
      const zr0 = ((Z0 - P.z) % 40 + 40) % 40 + 0.6;
      const p = pr(X + 0.2 * Math.sin(t * 1.3 + i), Y, P.z + zr0); if (!p || p[2] < 2) continue;
      const q = pr(X, Y + 0.02, P.z + zr0 + Math.max(0.05, v * 0.045));
      const r = Math.min(6, Math.max(0.8, F * 0.022 / p[2]));
      const warm = warmAt(X, P.z + zr0);
      const a = cl(1 - zr0 / 40, 0, 1) * (0.55 + 0.45 * warm) * (0.7 + 0.3 * Math.sin(t * 7 + i * 3));
      g.strokeStyle = warm > 0.3 ? `rgba(255,236,200,${a})` : `rgba(225,235,255,${a})`;
      g.lineWidth = r * 2;
      let ex = q ? q[0] - p[0] : 0, ey = q ? q[1] - p[1] : 0.1; const ln = Math.hypot(ex, ey), mx = 18 + 5 * v; if (ln > mx) { ex *= mx / ln; ey *= mx / ln; }
      g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + ex, p[1] + ey); g.stroke();
      if (warm > 0.55 && hash(i + 9) > 0.6) { g.fillStyle = `rgba(255,250,230,${a})`; g.fillRect(p[0] - r * 2.2, p[1] - 0.6, r * 4.4, 1.2); }
    }
    g.restore();
  }

  /* ---------------- screen space: skis, poles, spray on the lens ---------------- */
  function skiShape(g, bx, by, ang, len, wB, wT) {
    g.save(); g.translate(bx, by); g.rotate(ang);
    const tipY = -len;
    g.beginPath();
    g.moveTo(-wB, 0); g.lineTo(-wT, tipY + wT * 1.1);
    g.quadraticCurveTo(-wT, tipY - wT * 0.25, 0, tipY - wT * 0.3);
    g.quadraticCurveTo(wT, tipY - wT * 0.25, wT, tipY + wT * 1.1);
    g.lineTo(wB, 0); g.closePath();
    return () => g.restore();
  }
  function drawSkis(g, s) {
    if (!s.skis) return;
    const S = s.skis, vib = (s.speed || 0) * 0.25;
    const sides = S.cross > 0.12 ? [1, -1] : [-1, 1];  // the crossing ski is drawn on top
    for (const side of sides) {
      const jit = vib * Math.sin(s.t * 41 + side * 2) * 0.8;
      const bx = CX + side * (140 + S.spread * 220) + S.dx + jit, by = H + 120 - S.lift;
      const ang = S.rot + side * (0.055 + S.spread * 0.6) - side * S.cross * 1.25;
      const len = 690, wB = 84, wT = 50;
      // the shadow on the snow
      g.save(); g.translate(18, 22); g.globalAlpha = 0.35;
      let done = skiShape(g, bx, by, ang, len, wB, wT); g.fillStyle = "#0C1530"; g.fill(); done(); g.restore();
      done = skiShape(g, bx, by, ang, len, wB, wT);
      // v2: flat fills (no glossy sheen): a dark top sheet, one crisp lit edge on the left, the steel edges
      g.fillStyle = "#171C28"; g.fill();
      g.lineWidth = 5; g.strokeStyle = "#B8C2D4"; g.stroke();   // the steel edges
      g.clip();
      g.fillStyle = "#262D3E"; g.fillRect(-wB, -len - 30, wB * 0.3, len + 60);
      // the top sheet graphic: an orange band + a thin white stripe
      g.fillStyle = "#F2611A"; g.fillRect(-wB * 0.26, -len - 20, wB * 0.3, len + 40);
      g.fillStyle = "rgba(255,255,255,0.85)"; g.fillRect(wB * 0.12, -len - 20, 6, len + 40);
      // the shovel (tip) rim
      g.strokeStyle = "rgba(230,236,248,0.7)"; g.lineWidth = 7; g.beginPath(); g.moveTo(-wT * 0.8, -len + wT * 0.9); g.quadraticCurveTo(0, -len - wT * 0.55, wT * 0.8, -len + wT * 0.9); g.stroke();
      // snow dusting near the tip
      g.fillStyle = "rgba(235,242,255,0.55)";
      for (let k = 0; k < 9; k++) { g.beginPath(); g.arc((hash(k + side * 7) * 2 - 1) * wT * 0.8, -len + 40 + hash(k * 3 + side) * 160, 3 + 5 * hash(k + 2), 0, 6.283); g.fill(); }
      // the binding's toe piece + the front of the boot (bottom edge)
      g.fillStyle = "#23262E"; g.beginPath(); g.roundRect(-wB * 0.62, -300, wB * 1.24, 120, 18); g.fill();
      g.fillStyle = "#3C414D"; g.beginPath(); g.roundRect(-wB * 0.5, -292, wB, 36, 10); g.fill();
      g.fillStyle = "#E0402A"; g.fillRect(-wB * 0.18, -285, wB * 0.36, 12);
      g.fillStyle = "#9AA3B5"; g.fillRect(-wB * 0.55, -200, wB * 1.1, 8);
      g.fillStyle = "#2C303A"; g.beginPath(); g.ellipse(0, -60, wB * 0.98, 110, 0, Math.PI, 0); g.lineTo(wB, 40); g.lineTo(-wB, 40); g.fill();
      g.fillStyle = "rgba(255,255,255,0.14)"; g.beginPath(); g.ellipse(-wB * 0.25, -120, wB * 0.4, 30, 0, Math.PI, 0); g.fill();
      g.fillStyle = "#1A1D24"; g.fillRect(-wB * 0.98, -70, wB * 1.96, 10);
      done();
    }
  }
  function drawPoles(g, s) {
    for (const side of [-1, 1]) {
      const p = side < 0 ? s.poleL : s.poleR; if (!(p > 0 && p < 1)) continue;
      // the basket plants ahead-to-the-side, then drags back past the frame edge (the shaft comes in from the edge: no hands)
      const u = sm(p);
      const tx = CX + side * lerp(360, 640, u), ty = lerp(1500, 2100, u * u);
      const hx = CX + side * 720, hy = lerp(1050, 1250, u);
      g.save(); g.lineCap = "round";
      g.strokeStyle = "#20242C"; g.lineWidth = 16; g.beginPath(); g.moveTo(hx, hy); g.lineTo(tx, ty); g.stroke();
      g.strokeStyle = "rgba(220,230,245,0.45)"; g.lineWidth = 4; g.beginPath(); g.moveTo(hx - side * 3, hy - 4); g.lineTo(tx - side * 3, ty - 4); g.stroke();
      const bx = lerp(hx, tx, 0.9), by = lerp(hy, ty, 0.9);
      g.strokeStyle = "#15181E"; g.lineWidth = 7; g.beginPath(); g.ellipse(bx, by, 46, 16, side * 0.25, 0, 6.283); g.stroke();
      g.fillStyle = "rgba(230,238,252,0.6)"; g.beginPath(); g.arc(tx, ty + 4, 14, 0, 6.283); g.fill();
      g.restore();
    }
  }
  function blob(g, x, y, r, a, col) {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, `rgba(${col || "238,244,255"},${a})`); rg.addColorStop(0.55, `rgba(${col || "238,244,255"},${a * 0.6})`); rg.addColorStop(1, `rgba(${col || "238,244,255"},0)`);
    g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function drawSpray(g, s) {
    const t = s.t;
    for (const [amt, side] of [[s.sprayL, -1], [s.sprayR, 1]]) {
      if (!(amt > 0.01)) continue;
      for (let i = 0; i < 46; i++) {
        const ph = (hash(i * 1.9 + side) + t * (1.4 + hash(i) * 0.8)) % 1;
        const x0 = CX + side * 260, y0 = 1560;
        const dx = side * (120 + 700 * hash(i * 2.2)) * ph, dy = -(200 + 900 * hash(i * 3.1)) * ph;
        const r = (6 + 70 * ph * ph) * (0.5 + hash(i * 4.4));
        blob(g, x0 + dx, y0 + dy, r, amt * 0.75 * Math.sqrt(1 - ph));
      }
    }
    if (s.drops > 0.01) for (let i = 0; i < 9; i++) {
      const x = (hash(i * 5.1) < 0.5 ? 60 + 260 * hash(i) : 760 + 260 * hash(i)), y = 300 + 1300 * hash(i * 6.3), r = 18 + 38 * hash(i * 7.7);
      g.save(); g.globalAlpha = s.drops * 0.55;
      blob(g, x, y, r, 0.35); g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r * 0.55, 3.6, 5.6); g.stroke();
      g.restore();
    }
    if (s.brake > 0.01) {   // the braking spray: a wall of snow thrown at the lens from the right
      const b = s.brake;
      for (let i = 0; i < 70; i++) {
        const ph = (hash(i * 2.9) + t * (1.1 + hash(i + 3) * 0.6)) % 1;
        const x = lerp(900 + 200 * hash(i), 80 + 900 * hash(i * 1.3), ph), y = lerp(1700, 300 + 1300 * hash(i * 1.7), ph);
        blob(g, x, y, (20 + 160 * ph * ph) * (0.6 + hash(i * 5)), b * 0.8 * (1 - ph * 0.5));
      }
      g.fillStyle = `rgba(232,240,252,${0.6 * b * b})`; g.fillRect(0, 0, W, H);
    }
  }

  /* ---------------- one frame ---------------- */
  let BUF = null;
  function scene(g, s) {
    setCam(s);
    g.save();
    g.fillStyle = "#040915"; g.fillRect(0, 0, W, H);
    // roll + shake + zoom around the frame centre (everything in the world)
    g.translate(CX + (s.shakeX || 0), CY + (s.shakeY || 0)); g.rotate(s.roll || 0); g.scale(s.zoom || 1, s.zoom || 1); g.translate(-CX, -CY);
    g.fillStyle = "#040915"; g.fillRect(-800, -900, W + 1600, H + 1800);
    // the background (pans with the yaw, slower than the world: it is far)
    const bx = CX - BGX / 2 - (s.yaw || 0) * F * 0.95, by = P.hy - BG.height + 70;
    g.drawImage(BG, bx, by);
    if (by > -900) { g.fillStyle = "#040915"; g.fillRect(-800, -900, W + 1600, by + 900 + 1); g.drawImage(BG, 0, 0, BGX, 2, bx, by, BGX, 2); }
    drawGround(g, s); drawPools(g, s);
    { const w = warmAt(P.x, P.z + 5); if (w > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; const wg = g.createLinearGradient(0, P.hy + 40, 0, H + 300);
      wg.addColorStop(0, "rgba(255,200,130,0)"); wg.addColorStop(0.5, `rgba(255,196,120,${0.1 * w})`); wg.addColorStop(1, `rgba(255,205,140,${0.16 * w})`); g.fillStyle = wg; g.fillRect(-900, P.hy + 40, W + 1800, H + 1400); g.restore(); } } drawTracks(g, s); drawBumps(g, s); drawGlints(g, s);
    if (s.forest > 0) { g.fillStyle = "rgba(4,8,22," + (0.5 * s.forest) + ")"; g.fillRect(-900, P.hy - 200, W + 1800, H + 1400); }   // v3: the forest floor is out of the floodlights
    for (const d of collect(s)) d.f(g);
    g.filter = "none";
    drawSnow(g, s);
    g.restore();
    if (s.forest > 0) { const vg = g.createRadialGradient(CX, CY, 300, CX, CY, 1250); vg.addColorStop(0, "rgba(2,5,14,0)"); vg.addColorStop(1, "rgba(2,5,14," + (0.6 * s.forest) + ")"); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
  }
  let BUF2 = null;
  function draw(g, s) {
    if (s.blank) { g.fillStyle = "#040915"; g.fillRect(0, 0, W, H); return; }
    if (s.tumble != null) {
      // tumbling: the world frame, smeared by the rotation (several fading copies), sky/snow/sky
      BUF = BUF || Object.assign(document.createElement("canvas"), { width: W, height: H });
      const b = BUF.getContext("2d");
      scene(b, Object.assign({}, s, { roll: 0, zoom: 1, shakeX: 0, shakeY: 0 }));
      g.fillStyle = "#4A5D88"; g.fillRect(0, 0, W, H);
      const n = 7;
      for (let i = n - 1; i >= 0; i--) {
        g.save(); g.globalAlpha = i ? 0.28 : 1;
        g.translate(CX, CY); g.rotate(s.roll - i * s.dRoll / n); g.scale(2.1, 2.1); g.translate(-CX, -CY);
        g.drawImage(BUF, 0, 0); g.restore();
      }
      // snow thrown around by the fall: whirling chunks and arcs of white smeared by the spin
      const u = s.tumble;
      g.save(); g.lineCap = "round";
      for (let i = 0; i < 26; i++) {
        const r = 180 + 900 * ((hash(i * 2.1) + u * (1.2 + hash(i))) % 1), a0 = hash(i * 3.7) * 6.283 + s.roll * 0.8;
        g.strokeStyle = `rgba(236,242,255,${(0.18 + 0.3 * hash(i * 5.3)) * (1 - u * 0.4)})`; g.lineWidth = 6 + 26 * hash(i * 7.1);
        g.beginPath(); g.arc(CX, CY, r, a0, a0 + 0.35 + 0.5 * hash(i)); g.stroke();
      }
      for (let i = 0; i < 30; i++) {
        const a = hash(i * 1.3) * 6.283 + u * (4 + 3 * hash(i)), r = 120 + 1000 * ((hash(i * 4.4) + u * 1.3) % 1);
        blob(g, CX + Math.cos(a) * r, CY + Math.sin(a) * r * 1.5, 24 + 90 * hash(i * 6.6), 0.75);
      }
      g.restore();
    } else {
      // v3: the summit of Jahorina, cross-faded into the piste as he drops over the lip
      if (s.summit >= 0.999) drawSummit(g, s.sum);
      else {
        scene(g, s);
        if (s.summit > 0.001) { BUF2 = BUF2 || Object.assign(document.createElement("canvas"), { width: W, height: H }); const b2 = BUF2.getContext("2d"); drawSummit(b2, s.sum); g.save(); g.globalAlpha = s.summit; g.drawImage(BUF2, 0, 0); g.restore(); }
      }
      drawSkis(g, s);
      drawPoles(g, s);
    }
    drawSpray(g, s);
    if (s.burst > 0 && s.burst < 1) {   // the hit: a burst of snow off the branches + dark needle sprigs flung at the lens
      const u = s.burst, t = s.t;
      if (u < 0.18) { g.fillStyle = `rgba(236,242,252,${0.75 * (1 - u / 0.18)})`; g.fillRect(0, 0, W, H); }
      for (let i = 0; i < 46; i++) {
        const a = hash(i * 2.7) * 6.283, sp = 300 + 1300 * hash(i * 3.9), d = sp * (1 - Math.pow(1 - u, 2)) + 40;
        blob(g, CX + Math.cos(a) * d, CY - 120 + Math.sin(a) * d * 1.2, (30 + 140 * hash(i * 5.3)) * (0.6 + u), 0.85 * Math.pow(1 - u, 0.8));
      }
      g.save(); g.lineCap = "round";
      for (let i = 0; i < 34; i++) {
        const a = hash(i * 6.1 + 2) * 6.283, d = (220 + 1100 * hash(i * 1.9)) * (1 - Math.pow(1 - u, 2)) + 120 + 520 * hash(i * 4.7), x = CX + Math.cos(a) * d, y = CY - 140 + Math.sin(a) * d * 1.15;
        const L = (40 + 110 * hash(i * 8.3)) * (0.7 + u), rot = a + u * (3 + 4 * hash(i)) + t;
        g.globalAlpha = Math.min(1, 1.6 * (1 - u)); g.strokeStyle = i % 3 ? "#0E2A22" : "#1B4232";
        g.lineWidth = 5 + 6 * hash(i); g.beginPath(); g.moveTo(x - Math.cos(rot) * L / 2, y - Math.sin(rot) * L / 2); g.lineTo(x + Math.cos(rot) * L / 2, y + Math.sin(rot) * L / 2); g.stroke();
        g.lineWidth = 3; for (let k = 1; k < 5; k++) { const f = -0.4 + k * 0.2, px = x + Math.cos(rot) * L * f, py = y + Math.sin(rot) * L * f;   // needles
          for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(rot + sd * 0.8) * L * 0.25, py + Math.sin(rot + sd * 0.8) * L * 0.25); g.stroke(); } }
      }
      g.restore();
    }
    if (s.white > 0) {   // snow covers the lens
      const u = s.white;
      for (let i = 0; i < 40; i++) { if (hash(i * 9.3) > u * 1.2) continue; blob(g, hash(i * 3.3) * W, hash(i * 4.7) * H, 160 + 420 * hash(i * 5.9), 0.9); }
      g.fillStyle = `rgba(226,234,248,${sm(u)})`; g.fillRect(0, 0, W, H);
    }
  }

  /* ---------------- the camera, the skis and the effects at film time t ---------------- */
  let Zs = null;
  function integrate(c) {
    const v = c.spdV, dt = 0.01, n = Math.ceil(v.length * 10) + 2; Zs = new Float64Array(n);
    const vat = (t) => { const x = t * 10, k = Math.floor(x), u = x - k; return (v[Math.min(v.length - 1, k)] || 0) * (1 - u) + (v[Math.min(v.length - 1, k + 1)] || 0) * u; };
    for (let i = 1; i < n; i++) Zs[i] = Zs[i - 1] + vat((i - 0.5) * dt) * dt;
    return vat;
  }
  let VAT = null;
  const zAt = (t) => { const x = t * 100, k = Math.max(0, Math.min(Zs.length - 2, Math.floor(x))), u = x - k; return Zs[k] * (1 - u) + Zs[k + 1] * u; };
  const nz = (t, a) => Math.sin(t * 31 + a) * 0.5 + Math.sin(t * 47.3 + 1 + a) * 0.3 + Math.sin(t * 73.1 + 2 + a) * 0.2;
  /* v2: the run is STRAIGHT (no carving). A gentle 0.6 m drift; from the first ting on, the distracted skier drifts slowly (≤ 10°)
     toward the piste edge, where a lone pine stands: he arrives heading straight at it. The replay is the clean straight line. */
  /* v3: from the first ting he drifts toward the right edge (eyes on the phone); "Izgubiš kontrolu…": he veers hard right, out
     through the end of the net into the forest, then straight down a corridor between the pines (a small weave) to the crash. */
  const FX = 20;
  const baseX = (t) => -1.2 + 0.6 * Math.sin(Math.PI * 2 * t / 6);
  function pathX(t, c) {
    let x = baseX(t);
    if (t < c.replay) {
      x = lerp(x, 4.5, sm(cl((t - c.ting1) / (c.lookUp - c.ting1), 0, 1)));
      x = lerp(x, FX + 0.5 * Math.sin(t * 2.1), sm(cl((t - c.lookUp) / (c.forestIn - c.lookUp), 0, 1)));
    }
    return x;
  }
  // the corridor (Z → the skier's X) and the forest's extent, built once from the cues
  let FOREST = null, CORR = null;
  function buildForest(c) {
    CORR = []; for (let t = c.ting1; t < c.crash + 0.05; t += 0.02) CORR.push([zAt(t), pathX(t, c)]);
    FOREST = { z0: zAt(c.lookUp) - 75, z1: zAt(c.crash) + 70, zGap: zAt(c.exit) - 12 };
  }
  function corrX(Z) {
    if (!CORR || Z < CORR[0][0] || Z > CORR[CORR.length - 1][0]) return null;
    let a = 0, b = CORR.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (CORR[m][0] <= Z) a = m; else b = m; }
    const [z0, x0] = CORR[a], [z1, x1] = CORR[b]; return z1 > z0 ? lerp(x0, x1, (Z - z0) / (z1 - z0)) : x0;
  }
  function state(t, c) {
    if (!VAT) { VAT = integrate(c); buildForest(c); }
    const v = VAT(t);
    const run = t < c.color, rep = t >= c.replay;
    const s = { t, speed: v, camX: 0, camZ: 0, yaw: 0, roll: 0, pitch: 0, zoom: 1.08, shakeX: 0, shakeY: 0, sprayL: 0, sprayR: 0, drops: 0, brake: 0, white: 0,
      skis: { dx: 0, rot: 0, spread: 0, cross: 0, lift: 0 }, poleL: 0, poleR: 0 };
    // which stretch of world: the run starts at Z 0; the replay is the same run from the top; scene 8's background is mid-slope
    let tc = t;
    if (t >= c.crash && t < c.replay) tc = Math.min(t, c.crash);
    s.camZ = rep ? zAt(t) - zAt(c.replay) + 2 : t >= c.s8 ? 260 + zAt(t) - zAt(c.s8) : zAt(tc);
    s.camX = pathX(tc, c);
    const dxdt = (pathX(tc + 0.01, c) - pathX(tc - 0.01, c)) / 0.02, ax = (pathX(tc + 0.02, c) - 2 * pathX(tc, c) + pathX(tc - 0.02, c)) / 0.0004;
    const lose = run ? sm(cl((tc - c.lookUp) / 0.4, 0, 1)) : 0;
    const veer = run ? cl((tc - c.storm0) / (c.lookUp - c.storm0), 0, 1) * (1 - lose) : 0;
    const head = Math.atan2(dxdt, Math.max(2.5, v));
    s.yaw = head * (0.35 + 0.3 * lose);               // the camera keeps looking down the fall line (a drift, not a turn); more when he loses it
    s.roll = cl(-ax * 0.0017, -0.06, 0.06);
    s.skis.rot = cl((head - s.yaw) * 1.1, -0.35, 0.35) + cl(-ax * 0.0006, -0.06, 0.06);
    // the handheld sway at the top, the dip at the push, the speed shake
    const sh = 1.2 + v * 0.75;
    s.shakeX = sh * nz(t, 0); s.shakeY = sh * 1.2 * nz(t, 3); s.roll += v * 0.0011 * nz(t, 7);
    s.pitch = 10 * Math.sin(t * 1.3) + (t > c.push - 0.2 && t < c.push + 1.2 ? -70 * Math.sin(Math.PI * cl((t - c.push + 0.2) / 1.4, 0, 1)) : 0);
    s.skis.lift = 10 * Math.sin(t * 2.2) + 7 * v / 15 * Math.abs(Math.sin(t * 5.3));   // the bob over the snow, with the speed
    // the push: both poles plant and drag back
    if (run) { const pu = (t - c.poleL) / 0.75; s.poleL = pu; s.poleR = (t - c.poleL - 0.05) / 0.75; }
    // carving spray on every turn, a few drops left on the lens
    (c.turns || []).forEach((T, i) => {
      const e = Math.exp(-Math.pow((t - T - 0.06) / 0.2, 2));
      if (i % 2) s.sprayL += e; else s.sprayR += e;
      if (t > T) s.drops = Math.max(s.drops, Math.exp(-(t - T) * 1.4) * 0.8);
    });
    s.sprayL = Math.min(1, s.sprayL); s.sprayR = Math.min(1, s.sprayR);
    // the tings: the camera wobbles, the skis drift apart a little
    [c.ting1, c.ting2, c.ting3].forEach((T, i) => {
      if (t < T || t > T + 2.5) return;
      const u = t - T, w = Math.exp(-u * 2.6) * Math.sin(u * 17);
      s.yaw += 0.05 * w; s.roll += 0.06 * w; s.shakeX += 26 * w;
      s.skis.dx += 50 * Math.exp(-u * 1.2) * Math.sin(u * 3.5) * (i % 2 ? -1 : 1);
      s.skis.spread += 0.05 * Math.exp(-u * 1.1) * Math.sin(Math.min(Math.PI / 2, u * 4));
    });
    // the storm: the skis wander a little (the eyes are on the phone), the camera lifts a touch
    if (veer > 0 && run) { s.skis.spread += 0.03 * Math.sin(t * 6) * veer; s.skis.dx += 22 * Math.sin(t * 4.3) * veer; s.pitch += 40 * veer; }
    // v3: losing control: a hard lean into the veer, then the forest: darker, the camera shakes more and more, jolts
    if (run && t >= c.lookUp && t < c.crash) {
      const u2 = cl((t - c.lookUp) / (c.forestIn - c.lookUp), 0, 1);
      s.roll += -0.13 * Math.sin(Math.PI * u2);
      const f = sm(cl((t - c.exit + 0.3) / 0.8, 0, 1)), rise = cl((t - c.forestIn) / (c.crash - c.forestIn), 0, 1);
      s.forest = f;
      const k = 1 + f * (1.2 + 1.8 * rise);
      s.shakeX *= k; s.shakeY *= k; s.roll += f * 0.025 * (1 + 2 * rise) * nz(t * 0.7, 13);
      s.pitch += f * (22 + 40 * rise) * Math.pow(Math.max(0, Math.sin(t * 8.3)), 6) - f * 18;
    }
    // the crash pine: dead ahead at the crash (in the forest corridor)
    s.crashPine = [pathX(c.crash, c), zAt(c.crash) + 2.0];
    // the last look: the pine rushes in and fills the frame, the skier braces (no carving, no crossed skis)
    if (run && t >= c.cross && t < c.crash) {
      const u = sm((t - c.cross) / (c.crash - c.cross));
      s.zoom += 0.06 * u; s.skis.spread += 0.05 * u; s.pitch += 50 * u; s.shakeX *= 1 + u; s.shakeY *= 1 + u;
    }
    // the hit: branches + snow burst at the lens
    if (run && t >= c.crash - 0.03 && t < c.crash + 0.7) s.burst = (t - c.crash + 0.03) / 0.73;
    // tumbling: several fast rotations, sky / snow / sky; the camera is thrown back off the tree
    if (run && t >= c.crash && t < c.white + 0.4) {
      const u = cl((t - c.crash) / 0.95, 0, 1), e = 1 - Math.pow(1 - u, 1.6);
      const turns = 2.6 * 2 * Math.PI;
      s.tumble = u; s.roll = -0.25 - turns * e; s.dRoll = -turns * (1.6 * Math.pow(1 - u, 0.6)) / 30 * 2.2;
      s.camZ -= 7 * e; s.camX -= 1.5 * e;
      s.pitch = -380 + 1500 * Math.sin(e * Math.PI * 2.5);
      s.speed = 18 * (1 - u); s.skis = null;
      s.sprayL = s.sprayR = 0.9 * (1 - u) + 0.3;
    }
    if (run && t >= c.white) s.white = cl((t - c.white) / (c.still - c.white), 0, 1);
    // scene 8: a slow blurred glide (no skis, no poles; the phone is in front)
    if (t >= c.s8 && t < c.replay) { s.skis = null; s.poleL = s.poleR = 0; s.sprayL = s.sprayR = s.drops = 0; s.camX = -3 + 1.5 * Math.sin(t * 0.4); s.yaw = 0.18; s.roll = 0.02 * Math.sin(t * 0.7); s.shakeX = s.shakeY = 0; s.pitch = -40; }
    // the replay: clean, smooth, no banners; then the hockey stop: the skis swing sideways, a wall of spray at the lens
    if (rep) {
      s.shakeX *= 0.6; s.shakeY *= 0.6;
      const bu = cl((t - c.brake) / 0.75, 0, 1), e = sm(bu);
      s.yaw += 0.9 * e; s.roll += -0.16 * Math.sin(Math.PI * bu); s.skis.rot += 0.85 * e; s.skis.dx += -160 * e; s.skis.spread = 0.02 * e;
      s.brake = cl((t - c.spray) / 0.4, 0, 1);
      if (t < c.replay + 0.9) { const pu = (t - c.replay + 0.15) / 0.75; s.poleL = pu; s.poleR = pu - 0.06; }
    }
    // v3: the summit (until the push): standing at the lip, a slow pan from the lift station (left) to the valley; then he drops over
    s.summit = 1 - sm(cl((t - c.push + 0.02) / 0.36, 0, 1));
    if (s.summit > 0) {
      const pu = sm(cl((t - c.push + 0.15) / 0.55, 0, 1));
      s.sum = { t, speed: v, camX: 0.2, camZ: 0.25 * sm(cl(t / Math.max(0.5, c.push), 0, 1)) + 2.6 * pu, yaw: -0.45 * (1 - sm(cl((t - 0.25) / Math.max(0.5, c.push - 0.75), 0, 1))) + 0.05,
        pitch: -170 + 8 * Math.sin(t * 1.1) - 150 * pu, roll: 0.012 * Math.sin(t * 0.8), zoom: 1.04, shakeX: s.shakeX * 0.6, shakeY: s.shakeY * 0.6 };
    }
    // skiers ahead of us (they carve, they ski at our pace)
    s.skiers = [0, 1, 2, 3].map((i) => { const D = 28 + 26 * i + 6 * Math.sin(t * 0.45 + i * 1.3); const x = (i % 2 ? 1 : -1) * (2 + 3 * (i % 3)) + 2.6 * Math.sin(t * 1.6 + i * 2.1); return [x, s.camZ + D, 0.25 * Math.cos(t * 1.6 + i * 2.1)]; });
    return s;
  }
  function init(canvas) { BG = BG || makeBG(); return canvas.getContext("2d"); }
  function snapshot(t, c, w, h) {
    BG = BG || makeBG();
    const full = document.createElement("canvas"); full.width = W; full.height = H;
    draw(full.getContext("2d"), state(t, c));
    const out = document.createElement("canvas"); out.width = w; out.height = h;
    const k = h / H, sw = W * k;
    out.getContext("2d").drawImage(full, (w - sw) / 2, 0, sw, h);
    return out;
  }
  window.POV = { init, state, draw, snapshot, W, H };
})();
