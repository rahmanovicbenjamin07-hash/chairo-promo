/* POWER UP — an original anime-style fighter powering up, drawn frame by frame on a 2D canvas.
   draw(t) is a pure function of time; one paused GSAP timeline drives it. Seeded randomness only. */
(function () {
  const DUR = 13, S = 1.5;
  const cv = document.getElementById("cv"), g = cv.getContext("2d");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const noise1 = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
  const mix = (c1, c2, p) => { const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16); const r = Math.round(lerp(a >> 16, b >> 16, p)), gg = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, p)), bb = Math.round(lerp(a & 255, b & 255, p)); return `rgb(${r},${gg},${bb})`; };

  /* ---------- timing ---------- */
  const T_OPEN = 1.6, T_CLENCH = 2.9, T_SCREAM = 4.3, T_PUSH = 9.0, T_FINAL = 11.3;
  const power = (t) => Math.max(0.12 * smooth(T_OPEN, T_OPEN + 1, t) + 0.22 * smooth(T_CLENCH, T_SCREAM, t), smooth(T_SCREAM, T_SCREAM + 0.5, t));
  const shakeAmt = (t) => 2 * smooth(T_OPEN, T_SCREAM, t) + 26 * Math.exp(-Math.max(0, t - T_SCREAM) * 2.2) * (t > T_SCREAM ? 1 : 0) + 4 * smooth(T_SCREAM, T_SCREAM + 0.4, t) + 30 * Math.exp(-Math.max(0, t - T_FINAL) * 3) * (t > T_FINAL ? 1 : 0);

  /* ---------- palette ---------- */
  const C = { ink: "#140c18", skin: "#f2c6a0", skinS: "#d49a74", gi: "#22305a", giS: "#151d3b", trim: "#ebe6dc", sash: "#cf2f2c", sashS: "#8d1c20", pants: "#1b2346", pantsS: "#10162e", band: "#efe8db", bandS: "#c9bfae", hair: "#231a2c", hairS: "#140f1a", gold: "#ffd640", goldS: "#e88f12", goldH: "#fff6c4" };

  /* ---------- path helpers ---------- */
  function smoothPath(pts, closed = true) {
    const n = pts.length; g.beginPath();
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (i === 0) g.moveTo(p1[0], p1[1]);
      const a = closed || i > 0 ? p0 : p1, d = closed || i < n - 2 ? p3 : p2;
      g.bezierCurveTo(p1[0] + (p2[0] - a[0]) / 6, p1[1] + (p2[1] - a[1]) / 6, p2[0] - (d[0] - p1[0]) / 6, p2[1] - (d[1] - p1[1]) / 6, p2[0], p2[1]);
    }
    if (closed) g.closePath();
  }
  const mirror = (half) => [...half, ...half.slice().reverse().map(([x, y]) => [-x, y])];
  function shape(pts, fill, opts = {}) {
    smoothPath(pts, opts.closed !== false);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (opts.shade) { g.save(); g.clip(); opts.shade(); g.restore(); }
    if (opts.rim) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = opts.rim; g.lineWidth = opts.rimW || 7; g.shadowColor = opts.rim; g.shadowBlur = 18; smoothPath(pts, opts.closed !== false); g.stroke(); g.restore(); }
    if (opts.line !== false) { smoothPath(pts, opts.closed !== false); g.strokeStyle = C.ink; g.lineWidth = opts.lw || 5; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(); }
  }
  const line = (pts, w, col = C.ink) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); };

  /* ---------- background ---------- */
  function background(t, P) {
    const sky = g.createLinearGradient(0, 0, 0, 1080);
    sky.addColorStop(0, mix("#090b22", "#2a1207", P)); sky.addColorStop(0.6, mix("#1d1640", "#5a2a0a", P)); sky.addColorStop(1, mix("#2b1a45", "#8a4410", P));
    g.fillStyle = sky; g.fillRect(-200, -200, 2320, 1480);
    // storm clouds swirling
    for (let i = 0; i < 16; i++) {
      const a = i * 0.9 + t * (0.05 + 0.25 * P) * (i % 2 ? 1 : -1), r = 520 + 260 * hash(i), x = 960 + Math.cos(a) * r * 1.4, y = 420 + Math.sin(a) * r * 0.45 - 120;
      const rad = 180 + 120 * hash(i + 4), gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, `rgba(${mix("#3a3168", "#ff9a2a", P * 0.7).slice(4, -1)},${0.35 + 0.2 * P})`); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // a distant flash before he wakes
    const far = Math.max(0, 1 - Math.abs(t - 0.9) / 0.08) + 0.6 * Math.max(0, 1 - Math.abs(t - 1.05) / 0.06);
    if (far > 0) { g.fillStyle = `rgba(160,170,255,${0.25 * far})`; g.fillRect(-200, -200, 2320, 1480); }
    // the pillar of light behind him
    if (P > 0.05) {
      const pg = g.createLinearGradient(760, 0, 1160, 0); pg.addColorStop(0, "rgba(255,180,40,0)"); pg.addColorStop(0.5, `rgba(255,214,90,${0.55 * P})`); pg.addColorStop(1, "rgba(255,180,40,0)");
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = pg; g.fillRect(760 - 60 * P, -200, 400 + 120 * P, 1480); g.restore();
      const rg = g.createRadialGradient(960, 640, 50, 960, 640, 900); rg.addColorStop(0, `rgba(255,190,60,${0.55 * P})`); rg.addColorStop(1, "rgba(255,120,20,0)");
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = rg; g.fillRect(-200, -200, 2320, 1480); g.restore();
    }
  }
  /* ---------- rocks, dust ---------- */
  const ROCKS = Array.from({ length: 22 }, (_, i) => ({ x: 120 + 1680 * hash(i * 3.1), sz: 14 + 46 * hash(i + 9), sp: 0.4 + 0.9 * hash(i + 2), ph: hash(i + 5), rot: (hash(i + 7) - 0.5) * 3, front: hash(i + 11) > 0.7, pts: Array.from({ length: 7 }, (_, k) => 0.65 + 0.35 * hash(i * 7 + k)) }));
  function rocks(t, P, front) {
    ROCKS.forEach((r, i) => {
      if (r.front !== front) return;
      const rise = Math.max(0, t - T_OPEN - r.ph * 1.5), y = 1160 - rise * (40 + 180 * P) * r.sp - 30 * Math.sin(t * 2 + i) * smooth(T_OPEN, T_OPEN + 1, t);
      if (y < -100) return;
      const x = r.x + Math.sin(t * 0.8 + i) * 20 + (r.x < 960 ? -1 : 1) * rise * 6 * P, a = r.rot * t;
      g.save(); g.translate(x, y); g.rotate(a);
      const pts = r.pts.map((k, j) => [Math.cos(j / 7 * Math.PI * 2) * r.sz * k, Math.sin(j / 7 * Math.PI * 2) * r.sz * k * 0.8]);
      shape(pts, "#5a4a52", { lw: 4, shade: () => { g.fillStyle = "#3a2e36"; g.fillRect(-r.sz, 0, r.sz * 2, r.sz); if (P > 0.1) { g.fillStyle = `rgba(255,200,80,${0.6 * P})`; g.fillRect(-r.sz, -r.sz, r.sz * 2, r.sz * 0.35); } } });
      g.restore();
    });
  }
  function dust(t, P) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 140; i++) {
      const sp = 60 + 220 * hash(i + 1), y = 1100 - ((t * sp * (0.3 + P) + hash(i) * 1200) % 1300), x = 960 + (hash(i + 3) - 0.5) * 1700 + Math.sin(t * 2 + i) * 30;
      const s = 1.5 + 3 * hash(i + 5); g.fillStyle = P > 0.2 ? `rgba(255,${190 + 50 * hash(i)},90,${0.5 * P})` : "rgba(150,160,220,.25)"; g.fillRect(x, y, s, s * (1 + 3 * P));
    }
    g.restore();
  }
  /* ---------- aura ---------- */
  function aura(t, P, layer) {
    if (P < 0.02) return;
    g.save(); g.globalCompositeOperation = "lighter";
    const N = 46;
    for (let k = 0; k < N; k++) {
      const a = (k / N) * Math.PI * 2, bx = 960 + Math.cos(a) * (250 + 40 * layer), by = 620 + Math.sin(a) * (430 + 30 * layer) * 0.92;
      const fl = noise1(t * 7 + k * 3.3 + layer * 9), L = (70 + 190 * fl) * P * (layer ? 0.7 : 1.15) * (by > 900 ? 0.6 : 1), w = (38 + 30 * hash(k)) * (layer ? 0.7 : 1);
      const sway = Math.sin(t * 9 + k) * 18 * P;
      const tipX = bx + sway + (bx - 960) * 0.12, tipY = by - L - 60 * P;
      const gr = g.createLinearGradient(bx, by, tipX, tipY);
      if (layer === 0) { gr.addColorStop(0, `rgba(255,170,30,${0.5 * P})`); gr.addColorStop(1, "rgba(255,120,0,0)"); } else { gr.addColorStop(0, `rgba(255,250,200,${0.7 * P})`); gr.addColorStop(1, "rgba(255,220,90,0)"); }
      g.fillStyle = gr; g.beginPath(); g.moveTo(bx - w, by); g.quadraticCurveTo(bx - w * 0.6 + sway * 0.5, by - L * 0.6, tipX, tipY); g.quadraticCurveTo(bx + w * 0.6 + sway * 0.5, by - L * 0.6, bx + w, by); g.closePath(); g.fill();
    }
    g.restore();
  }
  /* ---------- lightning ---------- */
  function bolt(seed, x0, y0, len, ang) {
    const pts = [[x0, y0]]; let x = x0, y = y0, a = ang;
    for (let i = 0; i < 9; i++) { a += (hash(seed + i) - 0.5) * 1.3; x += Math.cos(a) * len / 9; y += Math.sin(a) * len / 9; pts.push([x, y]); }
    return pts;
  }
  function lightning(t, P) {
    if (P < 0.08) return;
    const slot = Math.floor(t * 10);
    g.save(); g.globalCompositeOperation = "lighter";
    for (let k = 0; k < 6; k++) {
      const s = slot * 13 + k * 7; if (hash(s) > 0.35 + 0.45 * P) continue;
      const a = hash(s + 1) * Math.PI * 2, x0 = 960 + Math.cos(a) * 180, y0 = 640 + Math.sin(a) * 330, pts = bolt(s, x0, y0, 140 + 200 * hash(s + 2), a + (hash(s + 3) - 0.5));
      line(pts, 10, "rgba(120,200,255,.35)"); g.shadowColor = "#9ad8ff"; g.shadowBlur = 24; line(pts, 3.5, "rgba(235,248,255,.95)"); g.shadowBlur = 0;
    }
    g.restore();
  }

  /* ---------- the fighter ---------- */
  function arm(k, t, P, clench) {
    const tr = clench * Math.sin(t * 60 + k) * 2.5;
    const sh = [k * 214, 604], el = [k * (262 + 6 * P), 768], wr = [k * (284 + 10 * P), 898 + tr];
    const c = (u) => u < 0.5 ? [lerp(sh[0], el[0], u * 2), lerp(sh[1], el[1], u * 2)] : [lerp(el[0], wr[0], (u - 0.5) * 2), lerp(el[1], wr[1], (u - 0.5) * 2)];
    const wf = (u) => (1 + 0.08 * P) * (u < 0.12 ? lerp(70, 72, u / 0.12) : u < 0.3 ? lerp(72, 64, (u - 0.12) / 0.18) : u < 0.5 ? lerp(64, 46, (u - 0.3) / 0.2) : u < 0.68 ? lerp(46, 56, (u - 0.5) / 0.18) : lerp(56, 42, (u - 0.68) / 0.32));
    const L = [], R = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16, p = c(u), q = c(Math.min(1, u + 0.02)), pp = c(Math.max(0, u - 0.02)), dx = q[0] - pp[0], dy = q[1] - pp[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d, w = wf(u) / 2; L.push([p[0] + nx * w, p[1] + ny * w]); R.push([p[0] - nx * w, p[1] - ny * w]); }
    const outline = [...L, ...R.reverse()];
    shape(outline, C.skin, { rim: P > 0.1 ? `rgba(255,210,90,${0.9 * P})` : null, shade: () => { g.fillStyle = C.skinS; g.beginPath(); g.ellipse(sh[0] - k * 30, 720, 34, 160, 0, 0, Math.PI * 2); g.fill(); } });
    // muscle lines: bicep, forearm
    line([[lerp(sh[0], el[0], 0.3) - k * 18, 660], [lerp(sh[0], el[0], 0.55) - k * 6, 700]], 3.5);
    line([[el[0] + k * 10, 790], [el[0] + k * 2, 830]], 3);
    // bandage wraps on the forearm
    for (let i = 0; i < 5; i++) { const u = 0.78 + i * 0.045, p = c(u), w = wf(u) / 2 + 2; g.save(); g.translate(p[0], p[1]); g.rotate(Math.atan2(wr[1] - el[1], wr[0] - el[0]) + Math.PI / 2 + 0.15 * k); g.fillStyle = i % 2 ? C.band : C.bandS; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.rect(-w, -7, w * 2, 14); g.fill(); g.stroke(); g.restore(); }
    // fist
    g.save(); g.translate(wr[0] + k * 6, wr[1] + 34); g.rotate(-0.12 * k);
    const fw = 36 * (1 + 0.06 * P);
    shape([[-fw, -26], [fw, -26], [fw + 4, 10], [fw - 6, 34], [-fw + 6, 36], [-fw - 4, 8]], C.skin, { rim: P > 0.1 ? `rgba(255,210,90,${0.9 * P})` : null, shade: () => { g.fillStyle = C.skinS; g.fillRect(-fw - 10, 14, fw * 2 + 20, 40); } });
    for (let i = 0; i < 3; i++) line([[-fw + 16 + i * 18, 4], [-fw + 16 + i * 18, 30]], 3);
    line([[-k * fw * 0.9, -18], [-k * fw * 0.2, -4]], 3.5);
    g.restore();
  }
  function torso(t, P, breath) {
    const b = 1 + 0.06 * P;
    // pants
    shape(mirror([[0, 880], [160, 880], [178, 960], [190, 1120]]), C.pants, { shade: () => { g.fillStyle = C.pantsS; g.fillRect(80, 880, 140, 260); } });
    line([[70, 920], [86, 1100]], 3.5); line([[-70, 920], [-86, 1100]], 3.5);
    // gi body
    const gi = mirror([[0, 548], [56, 552], [130, 566], [206 * b, 590 + breath], [214 * b, 640], [192 * b, 700], [176, 790], [158, 870], [162, 900]]);
    shape(gi, C.gi, { rim: P > 0.1 ? `rgba(255,200,80,${P})` : null, rimW: 9, shade: () => { g.fillStyle = C.giS; g.beginPath(); g.moveTo(90, 560); g.lineTo(230, 600); g.lineTo(200, 920); g.lineTo(110, 920); g.closePath(); g.fill(); } });
    // chest showing through the V
    shape([[-56, 552], [56, 552], [30, 640], [12, 720], [-12, 720], [-30, 640]], C.skin, { shade: () => { g.fillStyle = C.skinS; g.beginPath(); g.ellipse(36, 650, 30, 90, 0, 0, Math.PI * 2); g.fill(); } });
    line([[-48, 640], [-18, 656], [-4, 650]], 3.5); line([[48, 640], [18, 656], [4, 650]], 3.5); line([[0, 664], [0, 712]], 3);
    // white trim along the V and the armholes
    line([[-58, 550], [-30, 640], [-14, 730], [0, 760]], 16, C.trim); line([[58, 550], [30, 640], [14, 730], [0, 760]], 16, C.trim);
    line([[-58, 550], [-30, 640], [-14, 730], [0, 760]], 3); line([[58, 550], [30, 640], [14, 730], [0, 760]], 3);
    [-1, 1].forEach((k) => { line([[k * 204 * b, 592], [k * 196 * b, 650], [k * 186 * b, 700]], 12, C.trim); });
    // folds
    line([[-120, 720], [-96, 780]], 3); line([[110, 740], [92, 800]], 3); line([[-60, 790], [-40, 850]], 3);
    // sash with a knot and fluttering tails
    shape(mirror([[0, 858], [166, 852], [170, 906], [0, 912]]), C.sash, { shade: () => { g.fillStyle = C.sashS; g.fillRect(0, 884, 200, 40); } });
    const wv = (i) => Math.sin(t * (6 + 6 * P) + i) * (10 + 26 * P);
    shape([[96, 876], [124, 880], [150 + wv(1), 990], [128 + wv(2), 1000]], C.sash, { shade: () => { g.fillStyle = C.sashS; g.fillRect(130, 880, 60, 140); } });
    shape([[110, 880], [134, 884], [196 + wv(3), 970], [176 + wv(4), 984]], C.sash);
    g.beginPath(); g.ellipse(112, 882, 22, 20, 0, 0, Math.PI * 2); g.fillStyle = C.sash; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; g.stroke();
  }
  function head(t, P, eyesOpen, rage, shout) {
    g.save(); g.translate(0, 410);
    // neck + traps
    shape([[-44, 70], [44, 70], [60, 150], [-60, 150]], C.skin, { line: true, shade: () => { g.fillStyle = C.skinS; g.fillRect(-60, 70, 120, 34); } });
    line([[-20, 110], [-6, 140]], 3); line([[20, 110], [6, 140]], 3);
    // ears
    [-1, 1].forEach((k) => { g.beginPath(); g.ellipse(k * 84, 10, 13, 24, 0, 0, Math.PI * 2); g.fillStyle = C.skin; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; g.stroke(); line([[k * 84, 0], [k * 88, 18]], 3); });
    // face
    const face = mirror([[0, -92], [56, -84], [79, -34], [84, 6], [80, 40], [66, 74], [40, 100], [16, 112]]);
    shape(face, C.skin, { rim: P > 0.1 ? `rgba(255,214,100,${P})` : null, shade: () => { g.fillStyle = C.skinS; g.beginPath(); g.moveTo(60, -60); g.quadraticCurveTo(110, 30, 30, 120); g.lineTo(120, 120); g.lineTo(120, -60); g.fill(); g.beginPath(); g.ellipse(0, 112, 50, 14, 0, 0, Math.PI * 2); g.fill(); } });
    // brows: angry, lower and tighter with rage
    [-1, 1].forEach((k) => {
      const inner = lerp(-8, 6, rage), outer = lerp(-26, -32, rage);
      shape([[k * 10, inner], [k * 72, outer], [k * 76, outer + 9], [k * 14, inner + 11]], P > 0.3 ? mix(C.hair, C.gold, P) : C.hair, { lw: 4 });
    });
    // eyes
    [-1, 1].forEach((k) => {
      if (eyesOpen < 0.5) { line([[k * 16, 20], [k * 40, 25], [k * 66, 16]], 5); return; }
      const top = lerp(4, 9, rage);
      const eye = [[k * 14, 20], [k * 22, top], [k * 62, top - 6], [k * 70, 12], [k * 42, 26]];
      g.save();
      shape(eye, P > 0.45 ? "#fff8d0" : "#ffffff", { lw: 4, shade: () => {
        if (P <= 0.45) { g.fillStyle = "#3a2a5a"; g.beginPath(); g.arc(k * 41, 15, 10, 0, Math.PI * 2); g.fill(); g.fillStyle = C.ink; g.beginPath(); g.arc(k * 41, 15, 4, 0, Math.PI * 2); g.fill(); g.fillStyle = "#fff"; g.fillRect(k * 41 - 2, 9, 4, 4); }
        else { g.fillStyle = `rgba(60,200,220,${(P - 0.45) * 1.4})`; g.beginPath(); g.arc(k * 41, 15, 9, 0, Math.PI * 2); g.fill(); }
      } });
      if (P > 0.45) { g.globalCompositeOperation = "lighter"; g.shadowColor = "#ffe27a"; g.shadowBlur = 30; smoothPath(eye); g.fillStyle = `rgba(255,240,170,${0.5 * P})`; g.fill(); }
      g.restore();
      line([[k * 14, 20], [k * 22, top - 1], [k * 62, top - 7], [k * 72, 11]], 6);
      if (rage > 0.3) line([[k * 26, 36], [k * 44, 42]], 2.5);
    });
    // nose
    line([[2, 34], [8, 54], [0, 58]], 3.5);
    // mouth
    if (shout > 0.05) {
      const o = shout;
      shape([[-30 * (0.7 + 0.3 * o), 74], [30 * (0.7 + 0.3 * o), 74], [24, 78 + 26 * o], [0, 82 + 32 * o], [-24, 78 + 26 * o]], "#5a1420", { lw: 5, shade: () => { g.fillStyle = "#f4f0ea"; g.fillRect(-40, 70, 80, 9); g.fillRect(-18, 74 + 26 * o, 36, 9); g.fillStyle = "#c0465a"; g.beginPath(); g.ellipse(0, 86 + 28 * o, 14, 6, 0, 0, Math.PI * 2); g.fill(); } });
    } else line([[-22, 80], [0, 78], [22, 80]], 4.5);
    // scar on the cheek: makes him his own
    line([[-58, 46], [-40, 64]], 3, "#b0705a"); line([[-56, 60], [-46, 52]], 2.5, "#b0705a");
    // headband
    shape(mirror([[0, -66], [80, -54], [82, -36], [0, -46]]), C.sash, { lw: 4, shade: () => { g.fillStyle = C.sashS; g.fillRect(-90, -48, 180, 14); } });
    const tw = (i) => Math.sin(t * (7 + 8 * P) + i) * (14 + 30 * P);
    shape([[-78, -52], [-86, -40], [-170 + tw(1), -16 + tw(2) * 0.5], [-160 + tw(1), -40 + tw(2) * 0.5]], C.sash, { lw: 4 });
    shape([[-80, -46], [-84, -36], [-150 + tw(3), 24 + tw(4) * 0.4], [-138 + tw(3), 8 + tw(4) * 0.4]], C.sash, { lw: 4 });
    g.restore();
  }
  // hair: spikes around the skull; with power they sweep up, lengthen and turn gold
  const SPIKES = [
    [-168, 58, 40], [-150, 76, 44], [-132, 92, 46], [-114, 104, 46], [-96, 110, 46], [-78, 106, 46], [-60, 96, 46], [-42, 84, 44], [-22, 70, 40], [-8, 54, 36],
    [-158, 66, 40], [-120, 80, 40], [-90, 88, 40], [-66, 80, 40], [-36, 70, 38],
  ];
  const BANGS = [[-26, 66], [-6, 74], [16, 70], [34, 60]];
  function hair(t, P, front) {
    g.save(); g.translate(0, 410);
    const R = 88, cy = -34, fl = (i) => Math.sin(t * (10 + 10 * P) + i * 1.7) * 4 * P;
    const fill = (shadow) => P < 0.02 ? (shadow ? C.hairS : C.hair) : mix(shadow ? C.hairS : C.hair, shadow ? C.goldS : C.gold, smooth(0, 1, P));
    if (!front) {
      SPIKES.forEach(([deg, len, w], i) => {
        const a0 = (deg * Math.PI) / 180, a = lerp(a0, -Math.PI / 2 + (a0 + Math.PI / 2) * 0.55, P), L = len * (1 + 0.55 * P), bx = Math.cos(a0) * R, by = cy + Math.sin(a0) * R * 0.95;
        const tx = bx + Math.cos(a) * L + fl(i), ty = by + Math.sin(a) * L - 20 * P, nx = -Math.sin(a0), ny = Math.cos(a0);
        const pts = [[bx + nx * w * 0.55, by + ny * w * 0.55], [tx, ty], [bx - nx * w * 0.55, by - ny * w * 0.55], [bx * 0.6, by * 0.6 + cy * 0.4]];
        g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.quadraticCurveTo((pts[0][0] + tx) / 2 + nx * 6, (pts[0][1] + ty) / 2 + ny * 6, tx, ty); g.quadraticCurveTo((pts[2][0] + tx) / 2 - nx * 6, (pts[2][1] + ty) / 2 - ny * 6, pts[2][0], pts[2][1]); g.lineTo(pts[3][0], pts[3][1]); g.closePath();
        g.fillStyle = fill(i % 3 === 0); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; g.lineJoin = "round"; g.stroke();
        if (P > 0.3) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,250,210,${0.6 * P})`; g.lineWidth = 4; g.beginPath(); g.moveTo(bx * 0.95, by * 0.95 + 4); g.lineTo(lerp(bx, tx, 0.7), lerp(by, ty, 0.7)); g.stroke(); g.restore(); }
      });
      // skull cap
      g.beginPath(); g.ellipse(0, cy - 8, 92, 70, 0, Math.PI, Math.PI * 2); g.lineTo(92, cy + 10); g.lineTo(-92, cy + 10); g.closePath(); g.fillStyle = fill(false); g.fill();
    } else {
      BANGS.forEach(([x, len], i) => {
        const L = len * (1 - 0.45 * P), bx = x, by = -86, tx = x + (i - 1.5) * 10 * (1 - P) + fl(i), ty = by + L;
        g.beginPath(); g.moveTo(bx - 20, by); g.quadraticCurveTo(bx - 10, by + L * 0.5, tx, ty); g.quadraticCurveTo(bx + 12, by + L * 0.5, bx + 22, by); g.closePath();
        g.fillStyle = fill(i % 2 === 1); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; g.stroke();
      });
    }
    if (!front && P > 0.3) { g.globalCompositeOperation = "lighter"; const gr = g.createRadialGradient(0, -110, 10, 0, -110, 260); gr.addColorStop(0, `rgba(255,230,120,${0.35 * P})`); gr.addColorStop(1, "rgba(255,200,60,0)"); g.fillStyle = gr; g.fillRect(-300, -380, 600, 500); }
    g.restore();
  }
  /* ---------- overlays ---------- */
  function speedLines(t, k) {
    if (k <= 0.01) return;
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2 + hash(i) * 0.05, r0 = 380 + 300 * hash(i + Math.floor(t * 20)), r1 = r0 + 400 + 500 * hash(i + 3); g.strokeStyle = `rgba(255,240,200,${0.35 * k * hash(i + 7)})`; g.lineWidth = 2 + 4 * hash(i + 2); g.beginPath(); g.moveTo(960 + Math.cos(a) * r0, 560 + Math.sin(a) * r0); g.lineTo(960 + Math.cos(a) * r1, 560 + Math.sin(a) * r1); g.stroke(); }
    g.restore();
  }
  function shock(t) {
    const a = t - T_SCREAM; if (a < 0 || a > 1.2) return;
    const r = 80 + a * 1400, alpha = 1 - a / 1.2;
    g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,236,170,${0.8 * alpha})`; g.lineWidth = 30 * alpha + 4; g.beginPath(); g.ellipse(960, 620, r, r * 0.55, 0, 0, Math.PI * 2); g.stroke(); g.restore();
  }

  /* ---------- the frame ---------- */
  function draw(t) {
    t = clamp(t, 0, DUR - 1 / 60);
    const P = power(t), eyesOpen = t >= T_OPEN ? 1 : 0, rage = smooth(T_OPEN, T_SCREAM, t), clench = smooth(T_CLENCH, T_CLENCH + 0.3, t);
    const shout = smooth(T_SCREAM - 0.15, T_SCREAM + 0.05, t) * (1 - 0.35 * smooth(T_SCREAM + 2.5, T_SCREAM + 3.5, t)) + 0.6 * smooth(T_FINAL - 0.1, T_FINAL, t);
    const sh = shakeAmt(t), sx = (noise1(t * 30) - 0.5) * 2 * sh, sy = (noise1(t * 30 + 50) - 0.5) * 2 * sh;
    const push = smooth(T_PUSH, T_FINAL, t), zoom = lerp(1, 1.85, push * push) + 0.04 * Math.sin(t * 0.5) + 0.06 * smooth(T_SCREAM, T_SCREAM + 0.3, t) * Math.exp(-Math.max(0, t - T_SCREAM - 0.3));
    const fy = lerp(560, 420, push), breath = Math.sin(t * 2.2) * 2;
    g.setTransform(S, 0, 0, S, 0, 0);
    g.clearRect(0, 0, 1920, 1080);
    g.save();
    g.translate(960 + sx, fy + sy); g.scale(zoom, zoom); g.translate(-960, -fy);
    background(t, P);
    rocks(t, P, false);
    aura(t, P, 0);
    aura(t, P, 1);
    g.save(); g.translate(960, breath * 0.5);
    [-1, 1].forEach((k) => arm(k, t, P, clench));
    torso(t, P, breath);
    hair(t, P, false);
    head(t, P, eyesOpen, rage, shout);
    hair(t, P, true);
    g.restore();
    g.save(); g.globalAlpha = 0.22; aura(t, P, 1); g.restore();
    lightning(t, P);
    rocks(t, P, true);
    dust(t, P);
    shock(t);
    speedLines(t, smooth(T_SCREAM - 0.05, T_SCREAM + 0.1, t) * (1 - smooth(T_SCREAM + 0.6, T_SCREAM + 1.6, t)) + 0.35 * P * (1 - smooth(T_SCREAM + 1.6, T_SCREAM + 2.5, t)) + 0.8 * smooth(T_FINAL - 0.1, T_FINAL, t));
    g.restore();
    // flashes, vignette, letterbox, fades
    const flash = Math.max(Math.exp(-Math.max(0, t - T_SCREAM) * 9) * (t >= T_SCREAM ? 1 : 0), smooth(T_FINAL, T_FINAL + 0.25, t));
    if (flash > 0.001) { g.fillStyle = `rgba(255,250,235,${flash * 0.9})`; g.fillRect(0, 0, 1920, 1080); }
    const vg = g.createRadialGradient(960, 540, 300, 960, 540, 1150); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.65)"); g.fillStyle = vg; g.fillRect(0, 0, 1920, 1080);
    const fade = Math.max(1 - smooth(0, 0.8, t), smooth(DUR - 1.1, DUR - 0.2, t));
    if (fade > 0) { g.fillStyle = `rgba(0,0,0,${fade})`; g.fillRect(0, 0, 1920, 1080); }
    g.fillStyle = "#000"; g.fillRect(0, 0, 1920, 108); g.fillRect(0, 972, 1920, 108);
  }

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: DUR }, 0);
  tl.eventCallback("onUpdate", () => draw(tl.time()));
  draw(0);
  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
