/* lib/nyc.js — three New York scenes at night in winter (flat illustration, 1080×1920, drawn wide so the camera can whip-pan),
   no people anywhere. One SVG (#room-svg) holds all three; film.js shows one at a time (#scA / #scB / #scC) + one shared snow layer.
     A  a Times-Square-like avenue: facades of glowing billboards in perspective (they switch ads), a chase-light ticker, a far tower,
        wet asphalt with colour reflections, a crosswalk, yellow cabs crossing, headlights/taillights on the avenue, a steaming vent,
        a traffic light
     B  the bridge + the skyline: a stone bridge tower with gothic arches, cables with lights, the lit skyline (an art-deco spire in
        Christmas colours), the river with long reflections, a ferry
     C  the plaza with the giant Christmas tree: lit art-deco facades, garlands across, the tree full of lights + a star, an ice rink
        with a ring of waving flags
   Ids film.js animates are listed in NYC.ids. */
(function () {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const X0 = -340, X1 = 1420, Y0 = -120, Y1 = 2040;           // drawn wider than the frame (whip-pans, push-ins)
  const pts = (arr) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  let defs = `<defs>
    <filter id="n-b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="n-b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="n-b22" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22"/></filter>
    <filter id="n-b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
    <linearGradient id="a-sky" x1="0" y1="${Y0}" x2="0" y2="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#05081A"/><stop offset=".6" stop-color="#1A1040"/><stop offset="1" stop-color="#4A2160"/></linearGradient>
    <linearGradient id="a-road" x1="0" y1="860" x2="0" y2="${Y1}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1C1626"/><stop offset="1" stop-color="#0C0A12"/></linearGradient>
    <linearGradient id="b-sky" x1="0" y1="${Y0}" x2="0" y2="1100" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#040818"/><stop offset=".55" stop-color="#121D48"/><stop offset="1" stop-color="#4A2E66"/></linearGradient>
    <linearGradient id="b-river" x1="0" y1="1080" x2="0" y2="1600" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1A1C40"/><stop offset="1" stop-color="#070A1A"/></linearGradient>
    <linearGradient id="b-stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E5246"/><stop offset=".5" stop-color="#8C7A64"/><stop offset="1" stop-color="#5A4E42"/></linearGradient>
    <linearGradient id="c-sky" x1="0" y1="${Y0}" x2="0" y2="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#060A1C"/><stop offset="1" stop-color="#1E2446"/></linearGradient>
    <linearGradient id="c-ice" x1="0" y1="1380" x2="0" y2="1760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#BFD8F0"/><stop offset="1" stop-color="#E4F0FB"/></linearGradient>
    <radialGradient id="n-vig" cx="540" cy="900" r="1200" gradientUnits="userSpaceOnUse"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
  </defs>`;

  /* ---------- shared: the facade mapping (two walls converging to the vanishing point) ---------- */
  const F = (side, d, h) => {
    const x = side < 0 ? lerp(-180, 452, d) : lerp(1260, 628, d), ys = lerp(1580, 872, d), yt = lerp(-300, 340, d);
    return [x, lerp(ys, yt, h)];
  };
  const quad = (side, d0, d1, h0, h1) => [F(side, d0, h0), F(side, d1, h0), F(side, d1, h1), F(side, d0, h1)];
  const inBB = (side, b, u, v) => F(side, lerp(b[0], b[1], u), lerp(b[2], b[3], v));
  const bbRect = (side, b, u0, u1, v0, v1) => [inBB(side, b, u0, v0), inBB(side, b, u1, v0), inBB(side, b, u1, v1), inBB(side, b, u0, v1)];
  const bbCircle = (side, b, cu, cv, r, asp) => { const p = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; p.push(inBB(side, b, cu + Math.cos(a) * r, cv + Math.sin(a) * r * asp)); } return p; };
  const PAL = [["#FF2E88", "#7A1FFF", "#FFE14A"], ["#00D2FF", "#0047FF", "#FFFFFF"], ["#FFB000", "#FF4A1F", "#FFF3C0"], ["#22E37A", "#008C6A", "#FFFFFF"], ["#FF4747", "#9A0020", "#FFD24A"], ["#B44CFF", "#2B00A8", "#5CF2FF"]];
  const adContent = (side, b, pal, kind) => {
    const [c1, c2, c3] = pal;
    let s = `<polygon points="${pts(quad(side, ...b))}" fill="${c2}"/><polygon points="${pts(bbRect(side, b, 0, 1, 0.45, 1))}" fill="${c1}"/>`;
    if (kind === 0) s += `<polygon points="${pts(bbCircle(side, b, 0.7, 0.45, 0.2, 1.6))}" fill="${c3}"/><polygon points="${pts(bbRect(side, b, 0.08, 0.5, 0.62, 0.74))}" fill="#FFFFFF"/><polygon points="${pts(bbRect(side, b, 0.08, 0.38, 0.4, 0.48))}" fill="#FFFFFF" opacity=".8"/>`;
    if (kind === 1) for (let k = 0; k < 4; k++) s += `<polygon points="${pts(bbRect(side, b, 0.1 + k * 0.21, 0.22 + k * 0.21, 0.15, 0.85))}" fill="${k % 2 ? c3 : "#FFFFFF"}" opacity="${k % 2 ? 1 : 0.85}"/>`;
    if (kind === 2) s += `<polygon points="${pts(bbCircle(side, b, 0.5, 0.5, 0.3, 1.5))}" fill="none" stroke="${c3}" stroke-width="10"/><polygon points="${pts(bbCircle(side, b, 0.5, 0.5, 0.14, 1.5))}" fill="${c3}"/><polygon points="${pts(bbRect(side, b, 0.15, 0.85, 0.08, 0.16))}" fill="#FFFFFF"/>`;
    return s;
  };
  const facadeWindows = (side, d0, d1, h0, h1, n, m, seed, warm) => {
    let s = "";
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const u0 = d0 + (d1 - d0) * (i + 0.2) / n, u1 = d0 + (d1 - d0) * (i + 0.7) / n, v0 = h0 + (h1 - h0) * (j + 0.25) / m, v1 = h0 + (h1 - h0) * (j + 0.75) / m;
      const on = hash(seed + i * 31 + j * 7) > 0.45;
      s += `<polygon points="${pts(quad(side, u0, u1, v0, v1))}" fill="${on ? (warm ? "#FFD27A" : "#BFE3FF") : "#1A1A2A"}" opacity="${on ? 0.85 : 1}"/>`;
    }
    return s;
  };

  /* ================= A: the avenue of billboards ================= */
  let A = `<g id="scA"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${1000 - Y0}" fill="url(#a-sky)"/>`;
  // far skyline at the vanishing point + a tall tower
  for (let i = 0; i < 9; i++) { const x = 380 + i * 40 + hash(i + 2) * 10, h = 80 + hash(i + 5) * 140; A += `<rect x="${x}" y="${880 - h}" width="${36 + hash(i) * 12}" height="${h}" fill="#140F2A"/>`; }
  A += `<rect x="505" y="300" width="70" height="580" fill="#120D26"/><rect x="520" y="230" width="40" height="80" fill="#120D26"/><rect x="536" y="150" width="8" height="90" fill="#120D26"/><circle cx="540" cy="150" r="5" fill="#FF4A4A"/><circle cx="540" cy="150" r="14" fill="#FF4A4A" opacity=".4" filter="url(#n-b4)"/>`;
  for (let i = 0; i < 40; i++) A += `<rect x="${511 + (i % 5) * 12}" y="${320 + Math.floor(i / 5) * 62}" width="6" height="16" fill="#FFD27A" opacity="${hash(i + 70) > 0.5 ? 0.8 : 0.15}"/>`;
  // the two walls (dark), their upper windows, then the billboards with glow and an alternate ad on top (switched by film.js)
  for (const side of [-1, 1]) {
    A += `<polygon points="${pts([F(side, 0, 0), F(side, 1, 0), F(side, 1, 1), F(side, 0, 1)])}" fill="#0E0B1A"/>`;
    A += facadeWindows(side, 0.55, 0.98, 0.72, 0.98, 5, 4, side * 100, side < 0);
    // street level: lit shop windows, striped awnings, small neon signs, light spilling onto the sidewalk
    const SHOP = ["#FFD27A", "#FFE6B0", "#FF9E6A", "#BFE3FF", "#FFC2E0", "#FFD27A", "#C9FFD8", "#FFE6B0"], AWN = ["#D6403A", "#2F8F6A", "#2E5FB8", "#E9B23A", "#8E3FB8"], NEON = ["#FF2E88", "#00D2FF", "#FFE14A", "#22E37A"];
    for (let i = 0; i < 8; i++) {
      const d0 = 0.01 + i * 0.122, d1 = d0 + 0.105, col = SHOP[(i + (side > 0 ? 3 : 0)) % SHOP.length];
      A += `<polygon points="${pts(quad(side, d0 - 0.01, d1 + 0.01, 0.0, 0.3))}" fill="#1A1424"/>`;
      A += `<polygon points="${pts(quad(side, d0, d1, 0.03, 0.25))}" fill="${col}" opacity=".9"/>`;
      A += `<polygon points="${pts(quad(side, d0, d1, 0.03, 0.25))}" fill="${col}" opacity=".45" filter="url(#n-b10)"/>`;
      A += `<polygon points="${pts(quad(side, d0 + 0.048, d0 + 0.056, 0.03, 0.25))}" fill="#2A2030"/><polygon points="${pts(quad(side, d0, d1, 0.13, 0.142))}" fill="#2A2030" opacity=".8"/>`;
      A += `<polygon points="${pts(quad(side, d0 - 0.005, d1 + 0.005, 0.255, 0.305))}" fill="${AWN[(i + (side > 0 ? 2 : 0)) % AWN.length]}"/>`;
      for (let k = 0; k < 5; k++) A += `<polygon points="${pts(quad(side, d0 + k * 0.022, d0 + k * 0.022 + 0.011, 0.255, 0.305))}" fill="#FFFFFF" opacity=".55"/>`;
      A += `<polygon points="${pts(quad(side, d0 + 0.015, d1 - 0.015, 0.315, 0.35))}" fill="${NEON[(i + (side > 0 ? 1 : 0)) % NEON.length]}"/><polygon points="${pts(quad(side, d0 + 0.015, d1 - 0.015, 0.315, 0.35))}" fill="${NEON[(i + (side > 0 ? 1 : 0)) % NEON.length]}" opacity=".6" filter="url(#n-b10)"/>`;
    }
  }
  const BB = [
    [-1, [0.0, 0.34, 0.42, 0.78], 0, 0, 4, 1], [-1, [0.38, 0.62, 0.5, 0.86], 1, 2, 3, 2], [-1, [0.66, 0.86, 0.46, 0.7], 2, 1, 5, 0], [-1, [0.02, 0.3, 0.1, 0.36], 3, 0, 1, 2],
    [1, [0.0, 0.3, 0.46, 0.84], 5, 2, 0, 1], [1, [0.34, 0.6, 0.4, 0.76], 4, 0, 2, 2], [1, [0.64, 0.88, 0.5, 0.74], 1, 1, 3, 0], [1, [0.04, 0.32, 0.12, 0.38], 2, 2, 4, 1],
  ];
  const alts = [];
  BB.forEach(([side, b, p1, k1, p2, k2], i) => {
    A += `<polygon points="${pts(quad(side, ...b))}" fill="${PAL[p1][0]}" opacity=".55" filter="url(#n-b22)"/>`;
    A += adContent(side, b, PAL[p1], k1);
    A += `<g id="a-alt${i}" opacity="0">${adContent(side, b, PAL[p2], k2)}</g>`;
    A += `<polygon points="${pts(quad(side, ...b))}" fill="none" stroke="#06040C" stroke-width="5"/>`;
    alts.push(`a-alt${i}`);
  });
  // the chase-light ticker on the right wall (4 phase groups) and a LED band on the left
  {
    const g = ["", "", "", ""];
    for (let k = 0; k < 44; k++) { const d = 0.02 + k * 0.021, [x, y] = F(1, d, 0.405), r = lerp(7, 2.2, d); g[k % 4] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#FFE14A"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 2.6).toFixed(1)}" fill="#FFE14A" opacity=".35" filter="url(#n-b4)"/>`; }
    A += `<polygon points="${pts(quad(1, 0.0, 0.94, 0.39, 0.42))}" fill="#08060E"/>`;
    g.forEach((h, i) => { A += `<g id="a-chase${i}">${h}</g>`; });
    const g2 = ["", "", "", ""];
    for (let k = 0; k < 40; k++) { const d = 0.02 + k * 0.022, [x, y] = F(-1, d, 0.395), r = lerp(6, 2, d); g2[k % 4] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#5CF2FF"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 2.6).toFixed(1)}" fill="#5CF2FF" opacity=".35" filter="url(#n-b4)"/>`; }
    A += `<polygon points="${pts(quad(-1, 0.0, 0.92, 0.38, 0.41))}" fill="#08060E"/>`;
    g2.forEach((h, i) => { A += `<g id="a-chaseL${i}">${h}</g>`; });
  }
  // the street: wet asphalt, colour reflections, sidewalks, lane lines, the crosswalk
  A += `<polygon points="${pts([[X0, Y1], [X0, 1580], F(-1, 0, 0), F(-1, 1, 0), F(1, 1, 0), F(1, 0, 0), [X1, 1580], [X1, Y1]])}" fill="url(#a-road)"/>`;
  BB.forEach(([side, b, p1]) => { const [x0] = F(side, b[0], 0), [x1] = F(side, b[1], 0); A += `<rect x="${Math.min(x0, x1).toFixed(0)}" y="980" width="${Math.abs(x1 - x0).toFixed(0)}" height="900" fill="${PAL[p1][0]}" opacity=".3" filter="url(#n-b22)"/>`; });
  for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, d = (Math.floor(i / 2) + 0.5) / 8, [x] = F(side, d, 0); A += `<rect x="${(x - 30).toFixed(0)}" y="${lerp(1560, 900, d).toFixed(0)}" width="60" height="${lerp(420, 120, d).toFixed(0)}" fill="#FFD27A" opacity=".2" filter="url(#n-b10)"/>`; }
  A += `<polygon points="${pts([[X0, 1640], F(-1, 0, 0), F(-1, 1, 0), [430, 878]])}" fill="#2A2436"/><polygon points="${pts([[X1, 1640], F(1, 0, 0), F(1, 1, 0), [650, 878]])}" fill="#2A2436"/>`;
  for (let k = 0; k < 14; k++) { const p0 = k / 14, p1 = (k + 0.5) / 14, y0 = lerp(880, 1900, p0 * p0), y1 = lerp(880, 1900, p1 * p1), w0 = lerp(2, 16, p0), w1 = lerp(2, 16, p1); A += `<polygon points="${pts([[540 - w0 / 2, y0], [540 + w0 / 2, y0], [540 + w1 / 2, y1], [540 - w1 / 2, y1]])}" fill="#E8C24A" opacity=".85"/>`; }
  for (let k = 0; k < 12; k++) { const x0 = 40 + k * 90; A += `<polygon points="${pts([[x0, 1700], [x0 + 56, 1700], [x0 + 64, 1790], [x0 - 4, 1790]])}" fill="#EDEDF2" opacity=".9"/>`; }
  // headlights coming down the avenue + taillights going up it (moved by film.js along their lanes)
  for (let k = 0; k < 4; k++) A += `<g id="a-hl${k}"><circle cx="-9" cy="0" r="3" fill="#FFF7D6"/><circle cx="9" cy="0" r="3" fill="#FFF7D6"/><circle cx="0" cy="0" r="16" fill="#FFF1C0" opacity=".35" filter="url(#n-b4)"/></g>`;
  for (let k = 0; k < 4; k++) A += `<g id="a-tl${k}"><circle cx="-8" cy="0" r="2.6" fill="#FF3B30"/><circle cx="8" cy="0" r="2.6" fill="#FF3B30"/><circle cx="0" cy="0" r="12" fill="#FF3B30" opacity=".35" filter="url(#n-b4)"/></g>`;
  // the steam vent (right sidewalk) — puffs are moved by film.js
  A += `<g transform="translate(900 1600)"><rect x="-26" y="-120" width="52" height="130" rx="6" fill="#FF7A1F"/>${[0, 1, 2, 3].map((k) => `<rect x="-26" y="${-110 + k * 32}" width="52" height="14" fill="#FFFFFF"/>`).join("")}<ellipse cx="0" cy="-120" rx="26" ry="8" fill="#C95A10"/></g>`;
  for (let k = 0; k < 6; k++) A += `<circle id="a-st${k}" cx="0" cy="0" r="40" fill="#E9E4F2" opacity="0" filter="url(#n-b10)"/>`;
  // the traffic light (left foreground)
  A += `<g transform="translate(96 0)"><rect x="-9" y="760" width="18" height="1300" fill="#1C1C22"/><rect x="-40" y="760" width="80" height="210" rx="14" fill="#25252C"/>
      <circle cx="0" cy="800" r="22" fill="#3A1010"/><circle cx="0" cy="865" r="22" fill="#3A3010"/><circle id="a-green" cx="0" cy="930" r="22" fill="#2BFF88"/><circle cx="0" cy="930" r="44" fill="#2BFF88" opacity=".35" filter="url(#n-b10)"/></g>`;
  // the crossing cabs (drawn at the origin, side view, facing right; film.js moves them across)
  const cab = (id, dir) => `<g id="${id}" opacity="0"><g transform="scale(${dir} 1)">
      <rect x="-190" y="-14" width="380" height="20" rx="6" fill="#FFE14A" opacity=".35" filter="url(#n-b10)"/>
      <path d="M-170 0 L-170 -48 C-170 -60 -160 -66 -146 -66 L-90 -66 L-56 -108 C-50 -114 -42 -118 -30 -118 L58 -118 C72 -118 82 -112 90 -102 L120 -66 L160 -62 C172 -60 178 -52 178 -42 L178 0 Z" fill="#FFC20E"/>
      <path d="M-48 -104 L-20 -104 L-20 -70 L-80 -70 Z M-8 -104 L54 -104 C62 -104 68 -100 74 -94 L96 -70 L-8 -70 Z" fill="#1E2A3A"/>
      <rect x="-30" y="-140" width="60" height="22" rx="4" fill="#FFF3C0"/><rect x="-170" y="-40" width="348" height="8" fill="#1A1A1A" opacity=".85"/>
      ${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${-110 + k * 22}" y="-40" width="11" height="8" fill="#FFFFFF"/>`).join("")}
      <circle cx="-110" cy="0" r="30" fill="#141414"/><circle cx="-110" cy="0" r="13" fill="#8A8A90"/><circle cx="116" cy="0" r="30" fill="#141414"/><circle cx="116" cy="0" r="13" fill="#8A8A90"/>
      <circle cx="176" cy="-40" r="8" fill="#FFF7D6"/><path d="M180 -40 L360 -70 L360 -10 Z" fill="#FFF7D6" opacity=".18" filter="url(#n-b4)"/><rect x="-172" y="-46" width="8" height="14" fill="#FF3B30"/></g>
      <rect x="${dir > 0 ? -330 : 190}" y="-110" width="140" height="110" fill="#FFC20E" opacity=".18" filter="url(#n-b10)"/></g>`;
  A += cab("a-cab0", 1) + cab("a-cab1", -1);
  A += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="url(#n-vig)"/></g>`;

  /* ================= B: the bridge + the skyline ================= */
  let B = `<g id="scB" visibility="hidden"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${1200 - Y0}" fill="url(#b-sky)"/>`;
  for (let i = 0; i < 60; i++) B += `<circle cx="${(X0 + hash(i + 900) * (X1 - X0)).toFixed(0)}" cy="${(Y0 + hash(i + 930) * 600).toFixed(0)}" r="${(0.8 + hash(i) * 1.4).toFixed(1)}" fill="#FFFFFF" opacity="${(0.4 + 0.5 * hash(i + 5)).toFixed(2)}"/>`;
  B += `<ellipse cx="700" cy="1080" rx="900" ry="200" fill="#C04A8A" opacity=".25" filter="url(#n-b22)"/>`;
  // the skyline: a far row + a near row, windows in three twinkle groups, the spire (Christmas colours), a tall obelisk tower
  const win = ["", "", ""];
  const row = (seed, n, yb, hmin, hmax, col, wcol) => {
    let s = "", x = X0;
    for (let i = 0; i < n && x < X1; i++) {
      const w = 50 + hash(seed + i) * 80, h = hmin + hash(seed + i + 50) * (hmax - hmin);
      s += `<rect x="${x.toFixed(0)}" y="${(yb - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${col}"/>`;
      for (let wy = yb - h + 14; wy < yb - 10; wy += 22) for (let wx = x + 8; wx < x + w - 10; wx += 16) if (hash(wx * 0.37 + wy * 0.11 + seed) > 0.58) win[Math.floor(hash(wx + wy) * 3)] += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="7" height="10" fill="${hash(wx + wy * 3) > 0.25 ? wcol : "#BFE3FF"}"/>`;
      x += w + 4;
    }
    return s;
  };
  B += row(10, 40, 1090, 120, 300, "#1C2250", "#FFD27A");
  // the spire tower (stepped) with red/green crown lights
  B += `<g><rect x="690" y="560" width="150" height="530" fill="#141A3E"/><rect x="710" y="470" width="110" height="100" fill="#141A3E"/><rect x="732" y="400" width="66" height="80" fill="#141A3E"/>
      <rect x="752" y="300" width="26" height="110" fill="#141A3E"/><rect x="762" y="200" width="6" height="110" fill="#141A3E"/>
      <rect x="732" y="400" width="66" height="80" fill="#2BD46A" opacity=".55"/><rect x="752" y="300" width="26" height="100" fill="#FF3B4A" opacity=".7"/><rect x="710" y="470" width="110" height="24" fill="#FF3B4A" opacity=".6"/>
      <ellipse cx="765" cy="380" rx="80" ry="160" fill="#FF3B4A" opacity=".25" filter="url(#n-b22)"/><circle cx="765" cy="200" r="5" fill="#FFFFFF"/></g>`;
  for (let wy = 580; wy < 1080; wy += 24) for (let wx = 700; wx < 830; wx += 18) if (hash(wx * 1.3 + wy) > 0.5) win[Math.floor(hash(wx + wy * 2) * 3)] += `<rect x="${wx}" y="${wy}" width="8" height="11" fill="#FFD27A"/>`;
  B += `<g><path d="M300 1090 L330 420 L410 420 L440 1090 Z" fill="#18204A"/><path d="M330 420 L370 330 L410 420 Z" fill="#1F2A5A"/><rect x="368" y="210" width="4" height="125" fill="#C9D6FF"/>
      <path d="M330 420 L300 1090" stroke="#6E86D6" stroke-width="2" opacity=".6"/><path d="M370 330 L370 1090" stroke="#6E86D6" stroke-width="1.5" opacity=".35"/></g>`;
  for (let wy = 440; wy < 1080; wy += 20) for (let wx = 318; wx < 430; wx += 14) if (hash(wx * 0.7 + wy * 1.7) > 0.62) win[Math.floor(hash(wx * 2 + wy) * 3)] += `<rect x="${wx}" y="${wy}" width="6" height="9" fill="#BFE3FF"/>`;
  B += row(40, 40, 1100, 60, 190, "#0E1230", "#FFC86A");
  win.forEach((h, i) => { B += `<g id="b-win${i}">${h}</g>`; });
  // the river and its reflections
  B += `<rect x="${X0}" y="1095" width="${X1 - X0}" height="${Y1 - 1095}" fill="url(#b-river)"/><g id="b-refl">`;
  for (let i = 0; i < 46; i++) { const x = X0 + hash(i + 300) * (X1 - X0), c = ["#FFD27A", "#FF5F9E", "#7FD1FF", "#FF3B4A", "#2BD46A"][i % 5]; B += `<rect x="${x.toFixed(0)}" y="1100" width="${(4 + hash(i) * 10).toFixed(0)}" height="${(160 + hash(i + 7) * 300).toFixed(0)}" fill="${c}" opacity="${(0.15 + 0.3 * hash(i + 9)).toFixed(2)}" filter="url(#n-b4)"/>`; }
  B += `</g>`;
  for (let k = 0; k < 10; k++) B += `<path d="M${X0} ${1120 + k * 40 + k * k * 4} H${X1}" stroke="#2A3060" stroke-width="2" opacity=".5"/>`;
  B += `<g id="b-boat"><path d="M-90 0 L90 0 L74 22 L-74 22 Z" fill="#E8EEF8"/><rect x="-60" y="-26" width="110" height="26" fill="#F4F6FA"/><rect x="-40" y="-44" width="60" height="18" fill="#F4F6FA"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${-54 + i * 12}" y="-18" width="7" height="8" fill="#FFD27A"/>`).join("")}<rect x="-100" y="22" width="200" height="40" fill="#FFD27A" opacity=".2" filter="url(#n-b4)"/></g>`;
  // the bridge: the deck with lamps, the cables, the stone tower with two gothic arches (foreground left)
  B += `<path d="M${X0} 1480 L${X1} 1240 L${X1} 1290 L${X0} 1560 Z" fill="#2A2630"/>`;
  for (let k = 0; k < 12; k++) { const p = k / 11, x = lerp(500, 1400, p), y = lerp(1400, 1250, p), s = lerp(1, 0.55, p); B += `<rect x="${x - 2 * s}" y="${y - 70 * s}" width="${4 * s}" height="${70 * s}" fill="#3A3640"/><circle cx="${x}" cy="${y - 72 * s}" r="${6 * s}" fill="#FFE2A0"/><circle cx="${x}" cy="${y - 72 * s}" r="${24 * s}" fill="#FFC86A" opacity=".35" filter="url(#n-b4)"/>`; }
  const T0 = [330, 520];   // the top of the tower (where the cables leave)
  let cable = `M${T0[0]} ${T0[1]} Q 860 1150 ${X1} 760`;
  B += `<path d="${cable}" stroke="#C9B89A" stroke-width="12" fill="none"/><path d="M${T0[0] - 40} ${T0[1] + 10} Q 820 1200 ${X1} 820" stroke="#A8987E" stroke-width="8" fill="none"/>`;
  const cablePt = (t) => { const P0 = T0, P1 = [860, 1150], P2 = [X1, 760]; return [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]]; };
  for (let k = 1; k < 26; k++) { const [x, y] = cablePt(k / 26), dy = lerp(1460, 1250, (x - 330) / 1090); if (y < dy) B += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${dy.toFixed(1)}" stroke="#9C8E78" stroke-width="2.5" opacity=".85"/>`; }
  for (let k = 0; k < 9; k++) { const x = 520 + k * 110, dy = lerp(1440, 1250, (x - 330) / 1090); B += `<path d="M${T0[0]} ${T0[1] + 20} L${x} ${dy}" stroke="#B8A88C" stroke-width="2" opacity=".7"/>`; }
  {
    let g = "";
    for (let k = 1; k < 30; k++) { const [x, y] = cablePt(k / 30); g += `<circle cx="${x.toFixed(1)}" cy="${(y - 6).toFixed(1)}" r="4" fill="#FFF1C8"/><circle cx="${x.toFixed(1)}" cy="${(y - 6).toFixed(1)}" r="14" fill="#FFE2A0" opacity=".35" filter="url(#n-b4)"/>`; }
    B += `<g id="b-cl">${g}</g>`;
  }
  B += `<g><path d="M60 1620 L60 560 L80 520 L600 520 L620 560 L620 1620 Z" fill="url(#b-stone)"/><rect x="40" y="500" width="600" height="40" fill="#9C8A72"/><rect x="40" y="490" width="600" height="14" fill="#B8A688"/>
      <path d="M130 1620 L130 900 Q130 760 220 700 Q310 760 310 900 L310 1620 Z" fill="#0E1230" opacity=".9"/><path d="M370 1620 L370 900 Q370 760 460 700 Q550 760 550 900 L550 1620 Z" fill="#0E1230" opacity=".9"/>
      <path d="M130 900 Q130 760 220 700 Q310 760 310 900" stroke="#6E604E" stroke-width="10" fill="none"/><path d="M370 900 Q370 760 460 700 Q550 760 550 900" stroke="#6E604E" stroke-width="10" fill="none"/>
      ${Array.from({ length: 14 }, (_, k) => `<path d="M60 ${580 + k * 74} H620" stroke="#5E5244" stroke-width="2" opacity=".5"/>`).join("")}
      <rect x="40" y="1600" width="600" height="60" fill="#6E604E"/></g>`;
  // the walkway in front (planks, a little snow) + a vignette
  B += `<path d="M${X0} 1700 L${X1} 1700 L${X1} ${Y1} L${X0} ${Y1} Z" fill="#3A2E26"/>`;
  for (let k = 0; k < 16; k++) { const x0 = 540 + (k - 8) * 70, x1 = 540 + (k - 8) * 190; B += `<path d="M${x0} 1700 L${x1} ${Y1}" stroke="#241A14" stroke-width="4"/>`; }
  B += `<path d="M${X0} 1700 C200 1690 600 1712 ${X1} 1696 L${X1} 1716 L${X0} 1722 Z" fill="#DCE5F4" opacity=".8"/>
    <rect x="${X0}" y="1640" width="${X1 - X0}" height="14" fill="#5A4A3E"/>${Array.from({ length: 30 }, (_, k) => `<rect x="${X0 + k * 60}" y="1654" width="8" height="46" fill="#5A4A3E"/>`).join("")}
    <rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="url(#n-vig)"/></g>`;

  /* ================= C: the plaza with the giant tree ================= */
  let C = `<g id="scC" visibility="hidden"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${1000 - Y0}" fill="url(#c-sky)"/>`;
  // the tall slab behind the tree, lit windows
  C += `<rect x="350" y="-120" width="380" height="1100" fill="#161A33"/>`;
  for (let wy = -100; wy < 980; wy += 30) for (let wx = 362; wx < 720; wx += 24) C += `<rect x="${wx}" y="${wy}" width="12" height="16" fill="${hash(wx * 0.3 + wy * 0.7) > 0.5 ? "#FFD27A" : "#22264A"}" opacity=".9"/>`;
  // side facades (art deco, warm windows) with the same perspective mapping
  for (const side of [-1, 1]) {
    C += `<polygon points="${pts([F(side, 0, 0), F(side, 1, 0), F(side, 1, 1), F(side, 0, 1)])}" fill="#2A2238"/>`;
    C += facadeWindows(side, 0.02, 0.98, 0.08, 0.98, 9, 12, side * 300 + 7, true);
    for (let k = 0; k < 6; k++) C += `<polygon points="${pts(quad(side, k * 0.17, k * 0.17 + 0.012, 0, 1))}" fill="#3E3450"/>`;
  }
  // garlands across the plaza (three twinkle groups)
  {
    const g = ["", "", ""];
    for (let r = 0; r < 3; r++) {
      const [ax, ay] = F(-1, 0.25 + r * 0.25, 0.62 - r * 0.04), [bx, by] = F(1, 0.25 + r * 0.25, 0.62 - r * 0.04), sag = 80 - r * 18;
      C += `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)} Q${((ax + bx) / 2).toFixed(1)} ${(Math.max(ay, by) + sag).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}" stroke="#1A1424" stroke-width="2" fill="none"/>`;
      for (let k = 1; k < 24; k++) { const t = k / 24, x = (1 - t) ** 2 * ax + 2 * (1 - t) * t * ((ax + bx) / 2) + t * t * bx, y = (1 - t) ** 2 * ay + 2 * (1 - t) * t * (Math.max(ay, by) + sag) + t * t * by, rr = 5 - r; g[k % 3] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="#FFE6A8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr * 3}" fill="#FFC86A" opacity=".35" filter="url(#n-b4)"/>`; }
    }
    g.forEach((h, i) => { C += `<g id="c-gar${i}">${h}</g>`; });
  }
  // the ground, the rink with its rail, the flags around it
  C += `<polygon points="${pts([[X0, Y1], [X0, 1580], F(-1, 0, 0), F(-1, 1, 0), F(1, 1, 0), F(1, 0, 0), [X1, 1580], [X1, Y1]])}" fill="#3A3448"/>
    <path d="M${X0} 1500 C200 1470 880 1470 ${X1} 1500 L${X1} ${Y1} L${X0} ${Y1} Z" fill="#E4EAF4"/>
    <ellipse cx="540" cy="1640" rx="620" ry="190" fill="url(#c-ice)"/><ellipse cx="540" cy="1640" rx="620" ry="190" fill="none" stroke="#C9A65A" stroke-width="14"/>`;
  for (let k = 0; k < 18; k++) C += `<path d="M${(200 + hash(k + 600) * 680).toFixed(0)} ${(1560 + hash(k + 640) * 160).toFixed(0)} q${(40 + hash(k) * 80).toFixed(0)} ${(-10 + hash(k + 3) * 20).toFixed(0)} ${(90 + hash(k + 1) * 80).toFixed(0)} ${(-4 + hash(k + 2) * 8).toFixed(0)}" stroke="#A8C4E0" stroke-width="2" fill="none" opacity=".7"/>`;
  const FC = ["#D6403A", "#2E5FB8", "#E9B23A", "#2F8F6A", "#FFFFFF", "#8E3FB8", "#FF7A1F", "#3DA0FF"];
  for (let k = 0; k < 16; k++) {
    const a = Math.PI * (1.05 + 0.9 * k / 15), x = 540 + Math.cos(a) * 640, y = 1640 + Math.sin(a) * 200 - 10;
    C += `<rect x="${(x - 2.5).toFixed(1)}" y="${(y - 200).toFixed(1)}" width="5" height="200" fill="#C9C9D0"/><g transform="translate(${(x + 2.5).toFixed(1)} ${(y - 196).toFixed(1)})"><g id="c-flag${k}"><rect x="0" y="0" width="70" height="44" fill="${FC[k % FC.length]}"/><rect x="0" y="16" width="70" height="12" fill="${FC[(k + 3) % FC.length]}" opacity=".9"/></g></g>`;
  }
  // the giant tree: tiers, lights in four twinkle groups, the star
  {
    const TX = 540, TB = 1430, TT = 210, TW = 720;
    C += `<ellipse cx="${TX}" cy="${(TB + TT) / 2}" rx="${TW * 0.6}" ry="${(TB - TT) * 0.6}" fill="#FFB84A" opacity=".18" filter="url(#n-b22)"/><rect x="${TX - 30}" y="${TB - 30}" width="60" height="70" fill="#3A2416"/>`;
    const tiers = 7;
    for (let k = 0; k < tiers; k++) {
      const base = TB - k * (TB - TT - 80) / tiers, w = TW / 2 * (1 - k * 0.13), top = base - (TB - TT - 80) / tiers * 1.6;
      C += `<path d="M${TX - w} ${base} Q${TX - w * 0.45} ${base - 26} ${TX} ${top} Q${TX + w * 0.45} ${base - 26} ${TX + w} ${base} Q${TX} ${base + 30} ${TX - w} ${base} Z" fill="${k % 2 ? "#1B4D36" : "#206040"}"/>
        <path d="M${TX} ${top} Q${TX + w * 0.45} ${base - 26} ${TX + w} ${base} Q${TX + w * 0.4} ${base + 16} ${TX + w * 0.1} ${base + 20} Z" fill="#0F3424" opacity=".55"/>`;
    }
    const g = ["", "", "", ""], LC = ["#FFE6A8", "#FF5A4E", "#5AD1FF", "#FFD24A", "#7DFF8A", "#FF8AD8"];
    for (let i = 0; i < 240; i++) {
      const v = Math.pow(hash(i + 1000), 0.9), y = TB - 20 - v * (TB - TT - 120), wv = TW / 2 * (1 - v * 0.9) * 0.92, x = TX + (hash(i + 1300) * 2 - 1) * wv, c = LC[i % LC.length];
      g[i % 4] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="${c}" opacity=".4" filter="url(#n-b4)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${c}"/>`;
    }
    g.forEach((h, i) => { C += `<g id="c-tl${i}">${h}</g>`; });
    let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 26 : 62; d += `${i ? "L" : "M"}${(TX + Math.cos(a) * rr).toFixed(1)} ${(TT + Math.sin(a) * rr).toFixed(1)} `; }
    C += `<circle id="c-star" cx="${TX}" cy="${TT}" r="120" fill="#FFE08A" opacity=".55" filter="url(#n-b22)"/><path d="${d}Z" fill="#FFD24A" stroke="#FFF6CC" stroke-width="3"/>`;
  }
  C += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="url(#n-vig)"/></g>`;

  /* ================= the snow (shared, over every scene) ================= */
  const TILE = 1400;
  let S = "";
  [[90, 1.4, 2.6, 0.7], [56, 2.8, 4.4, 0.85], [22, 5, 8, 0.9]].forEach(([n, r0, r1, op], L) => {
    let f = "";
    for (let i = 0; i < n; i++) {
      const x = X0 + hash(i * 13 + L * 101) * (X1 - X0), y = hash(i * 7 + L * 57 + 3) * TILE, r = r0 + (r1 - r0) * hash(i + L * 33), a = (op * (0.6 + 0.4 * hash(i + 5))).toFixed(2);
      for (const dy of [0, -TILE, TILE]) f += `<circle cx="${x.toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${r.toFixed(1)}" fill="#F2F6FF" opacity="${a}"/>`;
    }
    S += `<g id="snow${L}"${L === 2 ? ' filter="url(#n-b2)"' : ""}>${f}</g>`;
  });

  window.NYC = {
    svg: defs + A + B + C + S, TILE, F, alts,
    ids: { alts, chase: 4, cabs: ["a-cab0", "a-cab1"], hl: 4, tl: 4, steam: 6, win: 3, tree: 4, flags: 16, gar: 3 },
  };
})();
