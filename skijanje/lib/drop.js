/* lib/drop.js — the stills around the crash and the app scenes (drawn once, seeded; the falling snow is drawn per frame).
     DROP.snowBed(canvas)        the night snow, seen from above: a floodlight pool, the tumble groove, a ski + a pole lying there,
                                 chunks of snow around where the phone landed (centre 540, 1260)
     DROP.crack()                the SVG markup of a cracked phone screen (390 × 844 points): a spider web from one impact point
     DROP.festive(canvas)        festive bokeh (red / green / gold lights, very out of focus) behind the client's phone
     DROP.flakes(ctx, t, n, a)   falling snow in screen space (soft flakes), for the still */
(function () {
  const W = 1080, H = 1920;
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const blob = (g, x, y, r, col, a) => { const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${col},${a})`); rg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); };

  function snowBed(cv) {
    cv.width = W; cv.height = H;
    const g = cv.getContext("2d");
    // v2 grade: crisp white snow with real contrast (lit by the floodlight from the upper left, the moon's cool shade at the
    // lower right), a fine grain instead of big soft blobs
    const base = g.createLinearGradient(0, 0, W * 0.6, H);
    base.addColorStop(0, "#D9E2F1"); base.addColorStop(0.55, "#A7B6D3"); base.addColorStop(1, "#5A6C95");
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    blob(g, 240, 380, 760, "255,206,140", 0.22);
    // the snow's grain: small crisp bumps, a shadow side and a lit side
    for (let i = 0; i < 1400; i++) {
      const x = hash(i * 1.3) * W, y = hash(i * 2.9) * H, r = 2 + 9 * Math.pow(hash(i * 4.1), 2);
      g.fillStyle = "rgba(40,56,100,0.16)"; g.beginPath(); g.ellipse(x + r * 0.3, y + r * 0.3, r, r * 0.6, 0, 0, 6.283); g.fill();
      g.fillStyle = "rgba(250,252,255,0.35)"; g.beginPath(); g.ellipse(x - r * 0.2, y - r * 0.2, r * 0.8, r * 0.45, 0, 0, 6.283); g.fill();
    }
    // sparkles in the snow
    for (let i = 0; i < 70; i++) { const x = hash(i * 9.1) * W, y = hash(i * 7.7) * H, r = 2 + 5 * hash(i * 3.3); g.fillStyle = "rgba(255,252,240,0.85)"; g.fillRect(x - r * 2, y - 0.7, r * 4, 1.4); g.fillRect(x - 0.7, y - r * 1.4, 1.4, r * 2.8); }
    // the tumble groove: a rough channel ploughed through the snow toward the phone
    g.save(); g.lineCap = "round";
    const groove = [[180, -60], [300, 260], [420, 560], [470, 860], [520, 1080]];
    const path = () => { g.beginPath(); g.moveTo(groove[0][0], groove[0][1]); for (let i = 1; i < groove.length; i++) { const [x0, y0] = groove[i - 1], [x1, y1] = groove[i]; g.quadraticCurveTo(x0 + 40, (y0 + y1) / 2, x1, y1); } };
    g.strokeStyle = "rgba(56,74,120,0.32)"; g.lineWidth = 150; path(); g.stroke();
    g.strokeStyle = "rgba(96,116,165,0.4)"; g.lineWidth = 90; path(); g.stroke();
    g.translate(-14, -10); g.strokeStyle = "rgba(246,249,255,0.6)"; g.lineWidth = 16; path(); g.stroke();
    g.restore();
    // clumps thrown up along the groove and around the phone
    for (let i = 0; i < 34; i++) {
      const a = hash(i * 3.3) * 6.283, d = 330 + 300 * hash(i * 5.7);
      const x = i < 40 ? 540 + Math.cos(a) * d : 220 + 300 * hash(i * 7.1), y = i < 40 ? 1260 + Math.sin(a) * d * 0.9 : 100 + 900 * hash(i * 8.3);
      const r = 10 + 26 * hash(i * 9.9), rot = hash(i) * 3;
      const clump = () => { g.beginPath(); for (let k = 0; k < 9; k++) { const an = k / 9 * 6.283, rr = r * (0.65 + 0.5 * hash(i * 11 + k)); const px = x + Math.cos(an + rot) * rr * 1.3, py = y + Math.sin(an + rot) * rr * 0.7; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); };
      blob(g, x + r * 0.5, y + r * 0.5, r * 1.6, "30,44,90", 0.25);
      g.fillStyle = "#BAC7E0"; clump(); g.fill();
      g.save(); g.translate(-r * 0.12, -r * 0.14); g.fillStyle = "rgba(246,249,255,0.95)"; g.scale(1, 1); clump(); g.fill(); g.restore();
    }
    // a ski lying across the top right (the same ski as in the POV)
    g.save(); g.translate(860, 260); g.rotate(-0.55);
    blob(g, 30, 40, 360, "10,16,40", 0.35);
    g.fillStyle = "#222838"; g.beginPath(); g.roundRect(-480, -46, 960, 92, 46); g.fill();
    g.strokeStyle = "#AEB8CC"; g.lineWidth = 5; g.stroke();
    g.fillStyle = "#FF6A1C"; g.fillRect(-470, -14, 940, 22); g.fillStyle = "rgba(255,255,255,0.85)"; g.fillRect(-470, 14, 940, 5);
    g.fillStyle = "#23262E"; g.beginPath(); g.roundRect(-120, -56, 240, 112, 20); g.fill();
    g.fillStyle = "#E0402A"; g.fillRect(-30, -20, 60, 14);
    g.fillStyle = "rgba(225,234,250,0.85)"; for (let k = 0; k < 8; k++) { g.beginPath(); g.ellipse(-300 + k * 90, -30 + 50 * hash(k + 3), 24 + 20 * hash(k), 14, 0, 0, 6.283); g.fill(); }
    g.restore();
    // a pole across the bottom left
    g.save(); g.translate(170, 1650); g.rotate(0.62); g.lineCap = "round";
    blob(g, 10, 30, 300, "10,16,40", 0.3);
    g.strokeStyle = "#1C2028"; g.lineWidth = 22; g.beginPath(); g.moveTo(-460, 0); g.lineTo(360, 0); g.stroke();
    g.strokeStyle = "rgba(220,230,245,0.4)"; g.lineWidth = 5; g.beginPath(); g.moveTo(-460, -6); g.lineTo(360, -6); g.stroke();
    g.strokeStyle = "#111"; g.lineWidth = 9; g.beginPath(); g.ellipse(300, 0, 22, 64, 0, 0, 6.283); g.stroke();
    g.restore();
    // v2: the tree hit: a snapped pine branch and loose sprigs of needles lying in the snow
    const sprig = (x, y, L, rot, wd) => { g.save(); g.translate(x, y); g.rotate(rot); g.lineCap = "round";
      blob(g, 10, 14, L * 0.7, "20,32,70", 0.22);
      g.strokeStyle = "#3A2A1C"; g.lineWidth = wd; g.beginPath(); g.moveTo(-L / 2, 0); g.lineTo(L / 2, 0); g.stroke();
      for (let k = 0; k < Math.round(L / 9); k++) { const px = -L / 2 + k * 9 + 6; for (const sd of [-1, 1]) { const ln = (14 + 12 * hash(k * 3 + sd + x)) * (1 - Math.abs(px) / L * 0.8);
        g.strokeStyle = k % 3 ? "#123628" : "#1C4A36"; g.lineWidth = 3.2; g.beginPath(); g.moveTo(px, 0); g.lineTo(px + ln * 0.5, sd * ln); g.stroke(); } }
      g.fillStyle = "rgba(244,248,255,0.9)"; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(-L / 2 + L * hash(k + x), -6, 10 + 8 * hash(k * 2 + y), 5, 0, 0, 6.283); g.fill(); }
      g.restore(); };
    sprig(250, 760, 300, 0.4, 9); sprig(860, 1000, 170, -0.9, 6); sprig(760, 1700, 140, 2.6, 5); sprig(140, 1180, 120, -1.9, 4); sprig(980, 560, 110, 1.2, 4);
    // the dent where the phone landed (shadow under it)
    blob(g, 560, 1300, 520, "20,30,70", 0.38);
    return cv;
  }

  // the cracked glass: an impact point, long jagged radial cracks to the edges, rings of a spider web near the impact
  function crack() {
    const IX = 262, IY = 560, out = [];
    const N = 13, rays = [];
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * Math.PI * 2 + (hash(i * 3.1) - 0.5) * 0.4;
      const pts = [[IX, IY]]; let x = IX, y = IY, a = a0;
      const len = 260 + 700 * hash(i * 5.3);
      for (let s = 0; s < 18; s++) { const st = len / 18; a += (hash(i * 31 + s) - 0.5) * 0.35; x += Math.cos(a) * st; y += Math.sin(a) * st; pts.push([x, y]); if (x < -10 || x > 400 || y < -10 || y > 854) break; }
      rays.push(pts);
    }
    const pl = (pts) => "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
    // shards near the impact catch the light
    let sh = "";
    for (let i = 0; i < N; i++) {
      const a = rays[i], b = rays[(i + 1) % N];
      if (hash(i * 7.7) > 0.45) sh += `<path d="M${IX} ${IY} L${a[2][0].toFixed(1)} ${a[2][1].toFixed(1)} L${b[2][0].toFixed(1)} ${b[2][1].toFixed(1)}Z" fill="rgba(255,255,255,${(0.06 + 0.1 * hash(i)).toFixed(2)})"/>`;
    }
    out.push(sh);
    const rings = [];
    [1, 2, 4].forEach((k, ri) => {
      let d = "M";
      for (let i = 0; i <= N; i++) { const p = rays[i % N][Math.min(k, rays[i % N].length - 1)]; d += (i ? " L" : "") + (p[0] + (hash(i + ri * 9) - 0.5) * 8).toFixed(1) + " " + (p[1] + (hash(i * 2 + ri) - 0.5) * 8).toFixed(1); }
      rings.push(d);
    });
    // fine branches off the main cracks
    let br = "";
    rays.forEach((pts, i) => pts.forEach((p, s) => {
      if (s < 2 || hash(i * 13 + s) < 0.7) return;
      const a = Math.atan2(p[1] - IY, p[0] - IX) + (hash(i + s * 3) > 0.5 ? 0.9 : -0.9), L = 30 + 70 * hash(i * s);
      br += `M${p[0].toFixed(1)} ${p[1].toFixed(1)} L${(p[0] + Math.cos(a) * L * 0.5 + 6).toFixed(1)} ${(p[1] + Math.sin(a) * L * 0.5).toFixed(1)} L${(p[0] + Math.cos(a) * L).toFixed(1)} ${(p[1] + Math.sin(a) * L).toFixed(1)} `;
    }));
    const all = rays.map(pl).join(" ") + " " + rings.join(" ") + " " + br;
    out.push(`<path d="${all}" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="2.6" transform="translate(1.2 1.6)"/>`);
    out.push(`<path d="${all}" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.3"/>`);
    out.push(`<path d="${rays.map((p) => pl(p.slice(0, 4))).join(" ")}" fill="none" stroke="rgba(255,255,255,0.95)" stroke-width="2.2"/>`);
    // the crushed centre
    let cr = "";
    for (let i = 0; i < 26; i++) { const a = hash(i * 2.2) * 6.283, r = 4 + 26 * hash(i * 3.6); cr += `<path d="M${(IX + Math.cos(a) * r).toFixed(1)} ${(IY + Math.sin(a) * r).toFixed(1)} l${(hash(i) * 10 - 5).toFixed(1)} ${(hash(i + 1) * 10 - 5).toFixed(1)} l${(hash(i + 2) * 10 - 5).toFixed(1)} ${(hash(i + 3) * 10 - 5).toFixed(1)}Z" fill="rgba(255,255,255,0.75)"/>`; }
    out.push(cr);
    out.push(`<circle cx="${IX}" cy="${IY}" r="9" fill="rgba(255,255,255,0.9)"/><circle cx="${IX}" cy="${IY}" r="22" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="1.4"/>`);
    return `<svg viewBox="0 0 390 844" width="390" height="844" aria-hidden="true" style="position:absolute;inset:0;z-index:30">${out.join("")}</svg>`;
  }

  // v2: festive bokeh behind the client's phone: a dark warm room at Christmas, red / green / gold out-of-focus lights
  function festive(cv) {
    cv.width = W; cv.height = H;
    const g = cv.getContext("2d");
    const base = g.createLinearGradient(0, 0, 0, H);
    base.addColorStop(0, "#120E14"); base.addColorStop(0.55, "#1C1418"); base.addColorStop(1, "#0E0B10");
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    blob(g, 540, 1500, 900, "255,160,80", 0.16);
    blob(g, 200, 300, 700, "200,40,50", 0.12);
    blob(g, 900, 700, 700, "40,140,80", 0.1);
    const COL = ["255,196,96", "255,214,150", "226,52,60", "60,190,110", "255,180,70", "255,230,190"];
    for (let i = 0; i < 90; i++) {
      const x = hash(i * 1.7) * W, y = 60 + hash(i * 2.3) * 1800, r = 22 + 80 * Math.pow(hash(i * 3.9), 1.5), col = COL[Math.floor(hash(i + 5) * COL.length)];
      const a = 0.1 + 0.26 * hash(i * 4.4);
      g.fillStyle = `rgba(${col},${a.toFixed(3)})`; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
      g.strokeStyle = `rgba(${col},${(a * 0.7).toFixed(3)})`; g.lineWidth = 2.5; g.stroke();
    }
    // a garland of small sharp-ish lights across the top (further away: smaller, brighter)
    for (let i = 0; i < 26; i++) { const x = -20 + i * 44, y = 170 + 60 * Math.sin(i / 3.2), col = COL[i % COL.length]; blob(g, x, y, 26, col, 0.55); }
    const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1300);
    vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.5)");
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    return cv;
  }

  function flakes(g, t, n, a) {
    g.clearRect(0, 0, W, H);
    for (let i = 0; i < n; i++) {
      const sp = 60 + 120 * hash(i * 2.1), r = 2 + 7 * Math.pow(hash(i * 3.3), 2);
      const x = hash(i * 1.7) * W + 30 * Math.sin(t * 0.8 + i), y = ((hash(i * 4.9) * (H + 200) + t * sp) % (H + 200)) - 100;
      blob(g, x, y, r * 2.2, "240,245,255", a * (0.4 + 0.6 * hash(i * 5.5)));
    }
  }
  window.DROP = { snowBed, crack, festive, flakes };
})();
