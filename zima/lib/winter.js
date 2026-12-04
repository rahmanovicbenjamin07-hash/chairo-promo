/* lib/winter.js — v2: the POV winter NIGHT scene (one SVG drawing, 1080×1920, flat illustration): sitting at a small table inside a
   mountain chalet, a BIG window in front (user v1 note: bigger window, smaller table + lamp; night, lots of lights; a Christmas tree in
   the corner). Outside: a starry sky and the moon, moonlit peaks, the ski slope under floodlights with skiers, a chairlift with little
   lights, A-frame chalets with glowing windows and coloured string lights, village lights, a lamp post, snow falling. Inside: fairy lights
   along the beam, a decorated Christmas tree (twinkling lights, star) in the left corner in front of the window, and on the table a
   steaming mug of tea, gingerbread cookies, a small candle lantern.

   Scene.svg (string) goes into #room-svg. Ids film.js animates (all seek-safe, baked from the clock):
     #snow0 #snow1 #snow2 (falling snow) · #sk0.. (skiers) · #cu0.. #cd0.. (chairlift chairs) · #sm{c}_{k} (chimney smoke)
     · #st0 #st1 #st2 (tea steam) · #fl0..2 (fairy lights) · #sg0..2 (stars) · #cl0..2 (chalet string lights) · #ct0..2 (tree lights)
     · #tstar (the tree's star glow) · #flame + #lglow (the candle) · #clouds (x)
   The outside is drawn in its own coordinates (the v1 layout) inside #outer, scaled up uniformly to fill the bigger window. */
(function () {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const V = { x0: 52, x1: 1028, y0: 64, y1: 1420 };        // the window (frame px)
  const IN = { x0: 82, y0: 96 }, K = 1.24;                  // the outside's own coordinates → frame: x' = 540 + (x − 540)·K, y' = V.y0 + (y − IN.y0)·K
  const OUT = { x0: 540 - (540 - V.x0) / K, x1: 540 + (V.x1 - 540) / K, y0: IN.y0, y1: IN.y0 + (V.y1 - V.y0) / K }; // the view in outside coords
  let s = `<defs>
    <clipPath id="w-view"><rect x="${V.x0}" y="${V.y0}" width="${V.x1 - V.x0}" height="${V.y1 - V.y0}"/></clipPath>
    <linearGradient id="w-sky" x1="0" y1="${OUT.y0}" x2="0" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#060E22"/><stop offset=".45" stop-color="#11244B"/><stop offset=".82" stop-color="#263F72"/><stop offset="1" stop-color="#3B5688"/></linearGradient>
    <radialGradient id="w-moonglow" cx="230" cy="230" r="300" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#DCE6FF" stop-opacity=".55"/><stop offset=".25" stop-color="#9FB4E0" stop-opacity=".22"/><stop offset="1" stop-color="#9FB4E0" stop-opacity="0"/></radialGradient>
    <linearGradient id="w-snowA" x1="0" y1="300" x2="0" y2="780" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#CBD7EC"/><stop offset="1" stop-color="#7488AE"/></linearGradient>
    <linearGradient id="w-snowB" x1="0" y1="430" x2="0" y2="940" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#DCE5F4"/><stop offset="1" stop-color="#93A6C6"/></linearGradient>
    <linearGradient id="w-ground" x1="0" y1="860" x2="0" y2="1200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#D3DDEE"/><stop offset="1" stop-color="#93A3C2"/></linearGradient>
    <linearGradient id="w-haze" x1="0" y1="640" x2="0" y2="780" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3A5585" stop-opacity="0"/><stop offset=".6" stop-color="#4A6698" stop-opacity=".6"/><stop offset="1" stop-color="#3A5585" stop-opacity="0"/></linearGradient>
    <radialGradient id="w-warm" cx="0" cy="0" r="1"><stop offset="0" stop-color="#FFC45A" stop-opacity=".75"/><stop offset=".45" stop-color="#FFB043" stop-opacity=".25"/><stop offset="1" stop-color="#FFB043" stop-opacity="0"/></radialGradient>
    <radialGradient id="w-cool" cx="0" cy="0" r="1"><stop offset="0" stop-color="#FFF4D6" stop-opacity=".9"/><stop offset=".35" stop-color="#FFEBC0" stop-opacity=".3"/><stop offset="1" stop-color="#FFEBC0" stop-opacity="0"/></radialGradient>
    <linearGradient id="w-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E1C10"/><stop offset=".5" stop-color="#47301E"/><stop offset="1" stop-color="#2B190E"/></linearGradient>
    <linearGradient id="w-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24150B"/><stop offset="1" stop-color="#3E2817"/></linearGradient>
    <linearGradient id="w-table" x1="0" y1="1480" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8A5634"/><stop offset=".5" stop-color="#6E4026"/><stop offset="1" stop-color="#4A2A17"/></linearGradient>
    <linearGradient id="w-mug" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9C7AE"/><stop offset=".35" stop-color="#FBF1E2"/><stop offset=".8" stop-color="#EAD9C2"/><stop offset="1" stop-color="#BFA98C"/></linearGradient>
    <radialGradient id="w-tea" cx=".45" cy=".45" r=".6"><stop offset="0" stop-color="#C77B3A"/><stop offset=".7" stop-color="#9C5527"/><stop offset="1" stop-color="#7A3E1B"/></radialGradient>
    <radialGradient id="w-frost" cx="0" cy="0" r="1"><stop offset="0" stop-color="#DCE8FF" stop-opacity=".35"/><stop offset=".6" stop-color="#DCE8FF" stop-opacity=".1"/><stop offset="1" stop-color="#DCE8FF" stop-opacity="0"/></radialGradient>
    <radialGradient id="w-vig" cx="540" cy="860" r="1150" gradientUnits="userSpaceOnUse"><stop offset=".6" stop-color="#05070E" stop-opacity="0"/><stop offset="1" stop-color="#05070E" stop-opacity=".5"/></radialGradient>
    <filter id="w-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="w-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="w-soft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>
  </defs>`;

  /* ================= outside (own coordinates, scaled into the window) ================= */
  let o = `<rect x="${OUT.x0 - 20}" y="${OUT.y0 - 20}" width="${OUT.x1 - OUT.x0 + 40}" height="${OUT.y1 - OUT.y0 + 40}" fill="url(#w-sky)"/>
    <rect x="${OUT.x0 - 20}" y="${OUT.y0 - 20}" width="${OUT.x1 - OUT.x0 + 40}" height="700" fill="url(#w-moonglow)"/>`;
  // stars (three twinkle groups) + the moon
  {
    const g = ["", "", ""];
    for (let i = 0; i < 110; i++) {
      const x = OUT.x0 + hash(i * 3 + 1) * (OUT.x1 - OUT.x0), y = OUT.y0 + 4 + Math.pow(hash(i * 5 + 2), 1.4) * 520, r = 0.7 + 1.6 * Math.pow(hash(i + 9), 3);
      g[i % 3] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#FFFFFF" opacity="${(0.5 + 0.5 * hash(i + 4)).toFixed(2)}"/>`;
      if (r > 1.9) g[i % 3] += `<path d="M${(x - 5).toFixed(1)} ${y.toFixed(1)} H${(x + 5).toFixed(1)} M${x.toFixed(1)} ${(y - 5).toFixed(1)} V${(y + 5).toFixed(1)}" stroke="#FFFFFF" stroke-width=".8" opacity=".7"/>`;
    }
    g.forEach((h, i) => { o += `<g id="sg${i}">${h}</g>`; });
  }
  o += `<circle cx="230" cy="230" r="40" fill="#F6F2E4"/><circle cx="216" cy="222" r="8" fill="#E4DCC6"/><circle cx="242" cy="244" r="6" fill="#E4DCC6"/><circle cx="246" cy="214" r="4" fill="#E4DCC6"/>`;
  const cloud = (x, y, w, op) => `<g opacity="${op}"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.12}" fill="#3A5080"/><ellipse cx="${x + w * 0.35}" cy="${y - w * 0.06}" rx="${w * 0.5}" ry="${w * 0.1}" fill="#4A6192"/></g>`;
  o += `<g id="clouds">${cloud(560, 190, 150, 0.55)}${cloud(860, 300, 110, 0.45)}${cloud(120, 380, 90, 0.4)}</g>`;

  // far range: moonlit peaks
  const FAR = [[0, 640], [150, 480], [220, 540], [330, 360], [430, 500], [520, 430], [610, 520], [730, 330], [840, 470], [930, 400], [1080, 540]];
  o += `<path d="M${FAR.map((p) => p.join(" ")).join(" L")} L1080 800 L0 800 Z" fill="url(#w-snowA)"/>`;
  for (let i = 1; i < FAR.length - 1; i++) {
    const [ax, ay] = FAR[i], [bx, by] = FAR[i + 1];
    if (ay > FAR[i - 1][1] || ay > by) continue;
    o += `<path d="M${ax} ${ay} L${bx} ${by} L${bx - 10} 800 L${ax + 30} 800 Z" fill="#56698F" opacity=".7"/>`;
    for (let k = 0; k < 4; k++) { const sx = ax + 6 + k * 14 + hash(i * 9 + k) * 8, sy = ay + 30 + k * 26; o += `<path d="M${sx} ${sy} l${10 + hash(k + i) * 10} ${28 + hash(i + k * 3) * 20}" stroke="#3A4A6C" stroke-width="3" stroke-linecap="round" opacity=".6"/>`; }
  }
  o += `<rect x="0" y="640" width="1080" height="160" fill="url(#w-haze)"/>`;

  // the ski mountain + the floodlit piste
  o += `<path d="M120 960 L430 690 L560 560 L700 440 L790 500 L870 470 L1100 580 L1100 960 Z" fill="url(#w-snowB)"/>
    <path d="M700 440 L790 500 L870 470 L1100 580 L1100 960 L760 960 C760 760 730 600 700 440 Z" fill="#6E83A8" opacity=".55"/>`;
  const PISTE = (u) => { const y = 478 + u * (900 - 478); const x = 700 + (520 - 700) * u + 70 * Math.sin(u * Math.PI * 2.2); return [x, y]; };
  {
    const L = [], R = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40, [x, y] = PISTE(u), w = 22 + u * 70; L.push(`${(x - w).toFixed(1)} ${y.toFixed(1)}`); R.push(`${(x + w).toFixed(1)} ${y.toFixed(1)}`); }
    o += `<path d="M${L.join(" L")} L${R.reverse().join(" L")} Z" fill="#EEF3FF"/>`;
    for (let i = 0; i < 14; i++) { const u = (i + 0.5) / 14, [x, y] = PISTE(u), w = 22 + u * 70; o += `<path d="M${(x - w * 0.8).toFixed(1)} ${y.toFixed(1)} L${(x + w * 0.8).toFixed(1)} ${(y + 3).toFixed(1)}" stroke="#C3CFE4" stroke-width="${1.5 + u * 2}" opacity=".8"/>`; }
    // floodlights along the piste: a pole, a lamp, a warm pool of light on the snow
    for (let k = 0; k < 6; k++) {
      const u = 0.08 + k * 0.165, [x, y] = PISTE(u), w = 22 + u * 70, side = k % 2 ? 1 : -1, px = x + side * (w + 16), ph = 26 + u * 26;
      o += `<ellipse cx="${x.toFixed(1)}" cy="${(y + 4).toFixed(1)}" rx="${(w * 1.1).toFixed(1)}" ry="${(10 + u * 18).toFixed(1)}" fill="#FFE7B0" opacity=".38" filter="url(#w-soft)"/>
        <path d="M${px.toFixed(1)} ${y.toFixed(1)} L${px.toFixed(1)} ${(y - ph).toFixed(1)}" stroke="#2A3350" stroke-width="${(1.6 + u * 1.4).toFixed(1)}"/>
        <circle cx="${px.toFixed(1)}" cy="${(y - ph).toFixed(1)}" r="${(10 + u * 10).toFixed(1)}" fill="#FFF1C8" opacity=".55" filter="url(#w-glow)"/><circle cx="${px.toFixed(1)}" cy="${(y - ph).toFixed(1)}" r="${(2.2 + u * 1.6).toFixed(1)}" fill="#FFF8E2"/>`;
    }
  }
  const pine = (x, y, h, col, snow) => {
    const w = h * 0.42;
    let p = `<rect x="${(x - h * 0.04).toFixed(1)}" y="${(y - h * 0.1).toFixed(1)}" width="${(h * 0.08).toFixed(1)}" height="${(h * 0.12).toFixed(1)}" fill="#2A1C12"/>`;
    for (let k = 0; k < 4; k++) {
      const ty = y - h * 0.1 - k * h * 0.22, tw = w * (1 - k * 0.2), th = h * 0.36;
      p += `<path d="M${(x - tw).toFixed(1)} ${ty.toFixed(1)} L${x.toFixed(1)} ${(ty - th).toFixed(1)} L${(x + tw).toFixed(1)} ${ty.toFixed(1)} Z" fill="${col}"/>`;
      if (snow) p += `<path d="M${(x - tw * 0.55).toFixed(1)} ${(ty - th * 0.45).toFixed(1)} L${x.toFixed(1)} ${(ty - th).toFixed(1)} L${(x + tw * 0.55).toFixed(1)} ${(ty - th * 0.45).toFixed(1)} Q${x.toFixed(1)} ${(ty - th * 0.36).toFixed(1)} ${(x - tw * 0.55).toFixed(1)} ${(ty - th * 0.45).toFixed(1)} Z" fill="#D9E3F3"/>
        <path d="M${(x - tw).toFixed(1)} ${ty.toFixed(1)} Q${(x - tw * 0.4).toFixed(1)} ${(ty - 4).toFixed(1)} ${(x - tw * 0.1).toFixed(1)} ${(ty - 1).toFixed(1)}" stroke="#D9E3F3" stroke-width="${Math.max(1.5, h * 0.03).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
    }
    return p;
  };
  const offPiste = (x, y) => { const u = (y - 478) / (900 - 478); if (u < 0 || u > 1) return true; const [px] = PISTE(u), w = 22 + u * 70; return Math.abs(x - px) > w + 22; };
  {
    const patches = [[480, 700, 60, 8], [880, 640, 80, 10], [990, 760, 70, 9], [300, 860, 90, 8], [800, 820, 60, 7], [600, 650, 40, 5], [1040, 640, 50, 6]];
    patches.forEach(([cx, cy, rad, n], j) => {
      const trees = [];
      for (let k = 0; k < n; k++) { const x = cx + (hash(j * 31 + k) * 2 - 1) * rad, y = cy + (hash(j * 17 + k + 5) * 2 - 1) * rad * 0.45; if (offPiste(x, y)) trees.push([x, y]); }
      trees.sort((a, b) => a[1] - b[1]).forEach(([x, y], k) => { o += pine(x, y, 22 + (y - 600) * 0.06 + hash(k + j) * 8, k % 2 ? "#1B3A30" : "#234638", true); });
    });
  }
  // the chairlift (little red lights on the pylons)
  const LIFT = { a: [410, 905], b: [770, 505] };
  {
    const [ax, ay] = LIFT.a, [bx, by] = LIFT.b;
    for (let k = 1; k <= 4; k++) { const p = k / 5, x = ax + (bx - ax) * p, y = ay + (by - ay) * p; o += `<path d="M${x.toFixed(1)} ${(y + 4).toFixed(1)} L${x.toFixed(1)} ${(y + 46 - p * 10).toFixed(1)}" stroke="#2A3350" stroke-width="3"/><path d="M${(x - 9).toFixed(1)} ${(y + 3).toFixed(1)} L${(x + 13).toFixed(1)} ${(y + 3).toFixed(1)}" stroke="#2A3350" stroke-width="3"/><circle cx="${(x + 13).toFixed(1)}" cy="${(y + 1).toFixed(1)}" r="2.4" fill="#FF5A4E"/><circle cx="${(x + 13).toFixed(1)}" cy="${(y + 1).toFixed(1)}" r="7" fill="#FF5A4E" opacity=".35" filter="url(#w-soft2)"/>`; }
    o += `<path d="M${ax - 4} ${ay} L${bx - 4} ${by}" stroke="#1E2438" stroke-width="1.6"/><path d="M${ax + 8} ${ay + 2} L${bx + 8} ${by + 2}" stroke="#1E2438" stroke-width="1.6"/>
      <rect x="${ax - 22}" y="${ay - 6}" width="46" height="26" rx="3" fill="#4A2E1C"/><rect x="${ax - 14}" y="${ay}" width="10" height="9" fill="#FFC24F"/><rect x="${ax + 4}" y="${ay}" width="10" height="9" fill="#FFC24F"/><path d="M${ax - 26} ${ay - 6} L${ax + 1} ${ay - 22} L${ax + 28} ${ay - 6} Z" fill="#DCE5F4"/>
      <rect x="${bx - 16}" y="${by - 8}" width="34" height="20" rx="3" fill="#4A2E1C"/><rect x="${bx - 8}" y="${by - 3}" width="16" height="8" fill="#FFC24F"/><path d="M${bx - 20} ${by - 8} L${bx + 1} ${by - 20} L${bx + 22} ${by - 8} Z" fill="#DCE5F4"/>`;
  }
  const chair = (id, people) => `<g id="${id}"><path d="M0 0 L0 12" stroke="#1E2438" stroke-width="1.4"/><path d="M-7 12 L7 12 L7 17 L-7 17 Z" fill="#1A1E28"/><path d="M-7 12 L-7 4" stroke="#1A1E28" stroke-width="1.6"/>${people ? `<circle cx="-2" cy="7" r="2.4" fill="${people}"/><rect x="-4" y="9" width="5" height="5" rx="1" fill="${people}"/>` : ""}</g>`;
  const COLS = ["#FF5A4E", "#FFC23A", "#3DA0FF", "#B56BFF", "#2FD3A0"];
  for (let k = 0; k < 9; k++) o += chair(`cu${k}`, hash(k + 70) > 0.35 ? COLS[k % COLS.length] : null);
  for (let k = 0; k < 9; k++) o += chair(`cd${k}`, null);
  const SKIERS = [];
  for (let k = 0; k < 6; k++) {
    const col = COLS[k % COLS.length];
    SKIERS.push({ id: `sk${k}`, off: k / 6 + hash(k + 90) * 0.08, speed: 0.07 + hash(k + 11) * 0.03, carve: 0.55 + hash(k + 2) * 0.35, ph: hash(k + 40) * 6 });
    o += `<g id="sk${k}" opacity="0"><path d="M-9 4 L9 2" stroke="#12151C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M-3 4 L-1 -3 L3 -3 L4 3" stroke="#1E2630" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="-4" y="-12" width="8" height="10" rx="3" fill="${col}"/><circle cx="0" cy="-15" r="3.2" fill="#F2D2B6"/><path d="M-3.3 -16 Q0 -20 3.3 -16 Z" fill="${col === "#FFC23A" ? "#3DA0FF" : "#FFC23A"}"/>
      <circle cx="0" cy="-15" r="1.4" fill="#FFFFFF"/></g>`;
  }

  // the valley: snow, village lights in the distance, chalets with glowing windows + string lights, smoke, a snowman, a lamp post
  o += `<path d="M0 920 C260 880 420 930 600 900 C760 872 900 900 1080 880 L1080 1260 L0 1260 Z" fill="url(#w-ground)"/>
    <path d="M0 990 C300 960 520 1010 760 980 C880 965 960 975 1080 970" stroke="#B5C3DB" stroke-width="18" fill="none" opacity=".5"/>`;
  for (let i = 0; i < 26; i++) { const x = 300 + hash(i + 200) * 700, y = 880 + hash(i + 230) * 30; o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.4 + hash(i) * 1.4).toFixed(1)}" fill="#FFD27A"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#FFC45A" opacity=".3" filter="url(#w-soft2)"/>`; }
  [[360, 905, 26], [440, 912, 22], [900, 890, 24], [200, 920, 22]].forEach(([x, y, w]) => { o += `<path d="M${x - w / 2 - 3} ${y} L${x} ${y - w * 1.1} L${x + w / 2 + 3} ${y} Z" fill="#DCE5F4"/><path d="M${x - w / 2} ${y} L${x} ${y - w} L${x + w / 2} ${y} Z" fill="#3E2618"/><path d="M${x - w / 5} ${y} L${x} ${y - w * 0.45} L${x + w / 5} ${y} Z" fill="#FFC24F"/><circle cx="${x}" cy="${y - w * 0.2}" r="${w * 0.5}" fill="#FFC45A" opacity=".25" filter="url(#w-soft)"/>`; });
  const CHIMNEYS = [];
  const lightsG = ["", "", ""];
  const chalet = (x, base, w) => {
    const h = w * 1.18, L = x - w / 2, R = x + w / 2;
    let c = `<ellipse cx="${x}" cy="${base + 26}" rx="${w * 0.95}" ry="${w * 0.2}" fill="#FFC45A" opacity=".32" filter="url(#w-soft)"/>`;
    const chx = x + w * 0.2, chy = base - h * 0.62;
    c += `<rect x="${chx - w * 0.05}" y="${chy - w * 0.16}" width="${w * 0.1}" height="${w * 0.26}" fill="#3A302C"/><rect x="${chx - w * 0.065}" y="${chy - w * 0.19}" width="${w * 0.13}" height="${w * 0.05}" rx="2" fill="#DCE5F4"/>`;
    CHIMNEYS.push([chx, chy - w * 0.19, w / 160]);
    c += `<path d="M${L - 18} ${base + 2} L${x} ${base - h - 12} L${R + 18} ${base + 2} Z" fill="#DCE5F4"/>
      <path d="M${L - 12} ${base} L${x} ${base - h} L${R + 12} ${base} Z" fill="#24160D"/>
      <path d="M${L + 6} ${base} L${x} ${base - h + 26} L${R - 6} ${base} Z" fill="#5E3A22"/>`;
    for (let k = 1; k < 9; k++) { const y = base - (h - 26) * k / 9, half = (w / 2 - 6) * (1 - k / 9); c += `<path d="M${(x - half).toFixed(1)} ${y.toFixed(1)} L${(x + half).toFixed(1)} ${y.toFixed(1)}" stroke="#432918" stroke-width="1.6" opacity=".7"/>`; }
    const wy = base - h * 0.42, ww = w * 0.32;
    c += `<path d="M${x - ww} ${wy} L${x} ${wy - ww * 1.4} L${x + ww} ${wy} Z" fill="#FFB84A" opacity=".55" filter="url(#w-glow)"/>
      <path d="M${x - ww} ${wy} L${x} ${wy - ww * 1.4} L${x + ww} ${wy} Z" fill="#FFCF66"/><path d="M${x} ${wy} L${x} ${wy - ww * 1.4} M${x - ww * 0.5} ${wy} L${x - ww * 0.5} ${wy - ww * 0.7} M${x + ww * 0.5} ${wy} L${x + ww * 0.5} ${wy - ww * 0.7}" stroke="#3E2414" stroke-width="2.4"/>
      <path d="M${x - ww} ${wy} L${x} ${wy - ww * 1.4} L${x + ww} ${wy}" stroke="#3E2414" stroke-width="3" fill="none"/>
      <rect x="${L + w * 0.12}" y="${wy + 4}" width="${w * 0.76}" height="6" fill="#2A190E"/>`;
    for (let k = 0; k <= 8; k++) c += `<rect x="${L + w * 0.12 + k * w * 0.095}" y="${wy + 10}" width="2.6" height="${w * 0.11}" fill="#2A190E"/>`;
    c += `<rect x="${L + w * 0.12}" y="${wy + 10 + w * 0.11}" width="${w * 0.76}" height="4" fill="#2A190E"/>
      <rect x="${L + w * 0.18}" y="${base - w * 0.3}" width="${w * 0.18}" height="${w * 0.16}" fill="#FFCF66" stroke="#3E2414" stroke-width="2.4"/>
      <rect x="${R - w * 0.36}" y="${base - w * 0.3}" width="${w * 0.18}" height="${w * 0.16}" fill="#FFCF66" stroke="#3E2414" stroke-width="2.4"/>
      <rect x="${x - w * 0.07}" y="${base - w * 0.32}" width="${w * 0.14}" height="${w * 0.32}" fill="#2A190E"/><circle cx="${x + w * 0.04}" cy="${base - w * 0.16}" r="2" fill="#FFCF66"/>
      <path d="M${L + 4} ${base} Q${x} ${base - 10} ${R - 4} ${base} L${R + 8} ${base + 8} L${L - 8} ${base + 8} Z" fill="#DCE5F4"/>`;
    // coloured string lights along both roof edges (twinkle in three groups)
    const LC = ["#FF5A4E", "#FFD24A", "#5AD1FF", "#7DFF8A"];
    for (let k = 0; k <= 16; k++) {
      const p = k / 16, side = p <= 0.5 ? 0 : 1, q = side ? (p - 0.5) * 2 : p * 2;
      const bx = side ? x + (R + 14 - x) * q : (L - 14) + (x - (L - 14)) * q, by = side ? (base - h - 6) + (h + 6) * q : base - (h + 6) * q;
      lightsG[k % 3] += `<circle cx="${bx.toFixed(1)}" cy="${(by + 6).toFixed(1)}" r="7" fill="${LC[k % 4]}" opacity=".45" filter="url(#w-soft2)"/><circle cx="${bx.toFixed(1)}" cy="${(by + 6).toFixed(1)}" r="2.6" fill="${LC[k % 4]}"/>`;
    }
    return c;
  };
  o += pine(140, 1010, 150, "#173328", true) + pine(950, 990, 170, "#173328", true);
  o += chalet(300, 1040, 150) + chalet(720, 1010, 120);
  o += pine(560, 1050, 120, "#1B3A2E", true);
  o += chalet(520, 1110, 190);
  lightsG.forEach((h, i) => { o += `<g id="cl${i}">${h}</g>`; });
  // a lamp post by the path, the snowman, a fence
  o += `<g transform="translate(700 1150)"><circle cx="0" cy="-118" r="46" fill="#FFE2A0" opacity=".45" filter="url(#w-glow)"/><ellipse cx="0" cy="6" rx="60" ry="12" fill="#FFE2A0" opacity=".35" filter="url(#w-soft)"/>
      <rect x="-3" y="-110" width="6" height="114" fill="#1E2230"/><path d="M-12 -110 L12 -110 L8 -130 L-8 -130 Z" fill="#1E2230"/><rect x="-7" y="-128" width="14" height="16" fill="#FFF0C4"/><path d="M-12 -132 L0 -142 L12 -132 Z" fill="#DCE5F4"/></g>`;
  o += `<g transform="translate(860 1112)"><ellipse cx="0" cy="8" rx="34" ry="7" fill="#8E9EBE"/><circle cx="0" cy="-14" r="26" fill="#E4EBF6"/><circle cx="0" cy="-52" r="18" fill="#E4EBF6"/>
      <circle cx="-6" cy="-56" r="2.2" fill="#12151C"/><circle cx="6" cy="-56" r="2.2" fill="#12151C"/><path d="M0 -51 L14 -48 L0 -47 Z" fill="#F08A2E"/>
      <path d="M-16 -38 Q0 -32 16 -38 L18 -32 Q0 -26 -18 -32 Z" fill="#D6403A"/><path d="M10 -34 L16 -14 L22 -16 L15 -34 Z" fill="#D6403A"/>
      <rect x="-14" y="-74" width="28" height="6" rx="2" fill="#12151C"/><rect x="-9" y="-92" width="18" height="20" rx="2" fill="#12151C"/>
      <path d="M-24 -20 L-46 -36 M24 -20 L44 -38" stroke="#4A2E1C" stroke-width="3" stroke-linecap="round"/></g>`;
  for (let k = 0; k < 9; k++) { const x = 600 + k * 46; o += `<rect x="${x}" y="${1150 - (k % 2) * 3}" width="8" height="38" fill="#3E2618"/><rect x="${x - 2}" y="${1146 - (k % 2) * 3}" width="12" height="6" rx="3" fill="#DCE5F4"/>`; }
  o += `<rect x="598" y="1160" width="380" height="5" fill="#3E2618"/><rect x="598" y="1174" width="380" height="5" fill="#3E2618"/>`;
  o += pine(90, 1200, 240, "#122A21", true) + pine(1010, 1200, 260, "#122A21", true);
  o += `<path d="M0 1180 C300 1160 700 1190 1080 1170 L1080 1300 L0 1300 Z" fill="#AAB8D2"/>`;
  CHIMNEYS.forEach(([x, y, k], c) => { for (let j = 0; j < 4; j++) o += `<circle id="sm${c}_${j}" cx="0" cy="0" r="10" fill="#B4C2DC" opacity="0" filter="url(#w-soft)"/>`; });
  const TILE = 1200;
  [[80, 1.4, 2.6, 0.75], [50, 2.8, 4.2, 0.9], [20, 5, 7.5, 0.95]].forEach(([n, r0, r1, op], L) => {
    let f = "";
    for (let i = 0; i < n; i++) {
      const x = OUT.x0 + hash(i * 13 + L * 101) * (OUT.x1 - OUT.x0), y = hash(i * 7 + L * 57 + 3) * TILE, r = r0 + (r1 - r0) * hash(i + L * 33), a = (op * (0.6 + 0.4 * hash(i + 5))).toFixed(2);
      f += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#F2F6FF" opacity="${a}"/><circle cx="${x.toFixed(1)}" cy="${(y - TILE).toFixed(1)}" r="${r.toFixed(1)}" fill="#F2F6FF" opacity="${a}"/>`;
    }
    o += `<g id="snow${L}"${L === 2 ? ' filter="url(#w-soft2)"' : ""}>${f}</g>`;
  });
  s += `<g clip-path="url(#w-view)"><g transform="translate(${540 - 540 * K} ${V.y0 - IN.y0 * K}) scale(${K})">${o}</g>
    <circle cx="0" cy="0" r="1" fill="url(#w-frost)" transform="translate(${V.x0} ${V.y1}) scale(260 220)"/><circle cx="0" cy="0" r="1" fill="url(#w-frost)" transform="translate(${V.x1} ${V.y1}) scale(240 200)"/>
    <path d="M${V.x0} ${V.y0 + 300} L${V.x0 + 340} ${V.y0} L${V.x0 + 420} ${V.y0} L${V.x0} ${V.y0 + 380} Z" fill="#FFFFFF" opacity=".04"/>
    <path d="M${V.x0} ${V.y1 - 30} C${V.x0 + 140} ${V.y1 - 50} ${V.x0 + 340} ${V.y1 - 34} ${V.x0 + 500} ${V.y1 - 44} C${V.x0 + 660} ${V.y1 - 54} ${V.x1 - 160} ${V.y1 - 32} ${V.x1} ${V.y1 - 46} L${V.x1} ${V.y1} L${V.x0} ${V.y1} Z" fill="#C9D4E8"/></g>`;

  /* ================= inside: frame, fairy lights, the Christmas tree ================= */
  s += `<rect x="-60" y="-60" width="${V.x0 + 60}" height="1600" fill="url(#w-wood)"/><rect x="${V.x1}" y="-60" width="${1140 - V.x1}" height="1600" fill="url(#w-wood)"/>
    <rect x="-60" y="-60" width="1200" height="${V.y0 + 60}" fill="url(#w-beam)"/>
    <path d="M${V.x0} ${V.y0} L${V.x1} ${V.y0} L${V.x1} ${V.y1} L${V.x0} ${V.y1} Z" fill="none" stroke="#1C0F07" stroke-width="10"/>
    <rect x="-60" y="${V.y1}" width="1200" height="32" fill="#7A4E2E"/><rect x="-60" y="${V.y1}" width="1200" height="5" fill="#A87448"/><rect x="-60" y="${V.y1 + 32}" width="1200" height="40" fill="#2E1C10"/>`;
  {
    const pts = [[-20, 36], [270, 78], [540, 48], [810, 80], [1100, 38]];
    let wire = `M${pts[0].join(" ")}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; wire += ` Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 34} ${x1} ${y1}`; }
    s += `<path d="${wire}" stroke="#140C06" stroke-width="2.2" fill="none"/>`;
    const g = ["", "", ""];
    for (let k = 0; k < 28; k++) {
      const u = (k + 0.5) / 28, seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1))), lu = u * (pts.length - 1) - seg;
      const [x0, y0] = pts[seg], [x1, y1] = pts[seg + 1], cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + 34;
      const x = (1 - lu) ** 2 * x0 + 2 * (1 - lu) * lu * cx + lu * lu * x1, y = (1 - lu) ** 2 * y0 + 2 * (1 - lu) * lu * cy + lu * lu * y1;
      g[k % 3] += `<circle cx="${x.toFixed(1)}" cy="${(y + 9).toFixed(1)}" r="20" fill="#FFC45A" opacity=".4" filter="url(#w-soft)"/><ellipse cx="${x.toFixed(1)}" cy="${(y + 9).toFixed(1)}" rx="5" ry="7" fill="#FFE6A8"/><rect x="${(x - 2.5).toFixed(1)}" y="${(y - 1).toFixed(1)}" width="5" height="5" fill="#2A1C10"/>`;
    }
    g.forEach((h, i) => { s += `<g id="fl${i}">${h}</g>`; });
  }
  // the Christmas tree in the left corner, in front of the window (its foot hidden behind the table)
  {
    const TX = 175, TB = 1560, TH = 640, TW = 400;
    let t = `<ellipse cx="${TX}" cy="${TB - TH * 0.45}" rx="${TW * 0.75}" ry="${TH * 0.55}" fill="#FFB84A" opacity=".18" filter="url(#w-glow)"/>
      <rect x="${TX - 16}" y="${TB - 70}" width="32" height="70" fill="#3A2416"/>`;
    const tiers = 5;
    for (let k = 0; k < tiers; k++) {
      const base = TB - 50 - k * (TH - 80) / tiers, w = TW / 2 * (1 - k * 0.17), top = base - (TH - 80) / tiers * 1.55;
      t += `<path d="M${TX - w} ${base} Q${TX - w * 0.5} ${base - 18} ${TX} ${top} Q${TX + w * 0.5} ${base - 18} ${TX + w} ${base} Q${TX} ${base + 22} ${TX - w} ${base} Z" fill="${k % 2 ? "#1F5A40" : "#246646"}"/>
        <path d="M${TX} ${top} Q${TX + w * 0.5} ${base - 18} ${TX + w} ${base} Q${TX + w * 0.4} ${base + 12} ${TX + w * 0.1} ${base + 14} Z" fill="#123A28" opacity=".55"/>
        <path d="M${TX - w} ${base} Q${TX} ${base + 22} ${TX + w} ${base}" stroke="#2F7A54" stroke-width="4" fill="none" opacity=".7"/>`;
    }
    // ornaments
    const OC = ["#D6403A", "#E9B23A", "#3D7FD9", "#C0392B", "#F2EFE6"];
    for (let i = 0; i < 16; i++) {
      const v = 0.12 + 0.82 * hash(i + 300), y = TB - 70 - v * (TH - 120), wv = TW / 2 * (1 - v * 0.85) * 0.85, x = TX + (hash(i + 330) * 2 - 1) * wv, r = 9 + hash(i + 360) * 6;
      t += `<path d="M${x.toFixed(1)} ${(y - r - 6).toFixed(1)} L${x.toFixed(1)} ${(y - r).toFixed(1)}" stroke="#C9A15A" stroke-width="1.6"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${OC[i % OC.length]}"/><circle cx="${(x - r * 0.35).toFixed(1)}" cy="${(y - r * 0.35).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#FFFFFF" opacity=".55"/>`;
    }
    // garland lights in three twinkle groups (warm white + colours), wrapped in swoops
    const g = ["", "", ""], LC = ["#FFE6A8", "#FF6A5A", "#FFE6A8", "#6AD1FF", "#FFE6A8", "#FFD24A"];
    for (let k = 0; k < 44; k++) {
      const row = Math.floor(k / 11), p = (k % 11) / 10, v = 0.14 + row * 0.2 + p * 0.1, y = TB - 70 - v * (TH - 120), wv = TW / 2 * (1 - v * 0.85) * 0.9;
      const x = TX + (p * 2 - 1) * wv * (row % 2 ? -1 : 1), c = LC[k % LC.length];
      g[k % 3] += `<circle cx="${x.toFixed(1)}" cy="${(y + Math.sin(p * Math.PI) * 14).toFixed(1)}" r="13" fill="${c}" opacity=".5" filter="url(#w-soft)"/><circle cx="${x.toFixed(1)}" cy="${(y + Math.sin(p * Math.PI) * 14).toFixed(1)}" r="4" fill="${c}"/>`;
    }
    g.forEach((h, i) => { t += `<g id="ct${i}">${h}</g>`; });
    // the star
    let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 15 : 36; d += `${i ? "L" : "M"}${(TX + Math.cos(a) * rr).toFixed(1)} ${(TB - TH - 8 + Math.sin(a) * rr).toFixed(1)} `; }
    t += `<circle id="tstar" cx="${TX}" cy="${TB - TH - 8}" r="60" fill="#FFD86A" opacity=".55" filter="url(#w-glow)"/><path d="${d}Z" fill="#FFD24A" stroke="#FFF2C0" stroke-width="2"/>`;
    s += t;
  }

  /* ================= the table (smaller): tea, cookies, a small lantern ================= */
  const TY = 1494;
  s += `<path d="M-60 ${TY} L1140 ${TY} L1140 1980 L-60 1980 Z" fill="url(#w-table)"/><path d="M-60 ${TY} L1140 ${TY}" stroke="#B07A4E" stroke-width="4"/>
    <ellipse cx="200" cy="${TY + 40}" rx="420" ry="120" fill="#FFB84A" opacity=".16" filter="url(#w-glow)"/>`;
  for (let k = -6; k <= 6; k++) { const x0 = 540 + k * 90, x1 = 540 + k * 200; s += `<path d="M${x0} ${TY + 2} L${x1} 1980" stroke="#3A2214" stroke-width="2.5" opacity=".4"/>`; }
  // the lantern (small, right)
  s += `<g transform="translate(935 1592) scale(.72)"><circle id="lglow" cx="0" cy="-40" r="130" fill="url(#w-warm)"/>
      <ellipse cx="0" cy="8" rx="56" ry="12" fill="#140A04" opacity=".45"/>
      <rect x="-38" y="-92" width="76" height="96" rx="6" fill="#FFF2D6" opacity=".25"/><rect x="-6" y="-46" width="12" height="44" rx="2" fill="#F6EEDC"/>
      <g id="flame"><path d="M0 -68 C8 -58 6 -50 0 -46 C-6 -50 -8 -58 0 -68 Z" fill="#FFC43A"/><path d="M0 -62 C3 -56 3 -52 0 -49 C-3 -52 -3 -56 0 -62 Z" fill="#FFF3C0"/></g>
      <path d="M-40 -94 L40 -94 L40 4 L-40 4 Z" fill="none" stroke="#18181C" stroke-width="5"/><path d="M0 -94 L0 4" stroke="#18181C" stroke-width="3"/>
      <path d="M-46 -94 L0 -124 L46 -94 Z" fill="#18181C"/><circle cx="0" cy="-132" r="9" fill="none" stroke="#18181C" stroke-width="4"/><rect x="-46" y="2" width="92" height="9" rx="3" fill="#18181C"/></g>`;
  // gingerbread cookies (small plate, left of the mug)
  {
    const man = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.8)"><circle cx="0" cy="-30" r="14" fill="#B56A30"/><path d="M-12 -18 L12 -18 L26 -8 L22 -2 L10 -8 L14 22 L6 26 L0 8 L-6 26 L-14 22 L-10 -8 L-22 -2 L-26 -8 Z" fill="#B56A30"/>
      <path d="M-20 -6 L-12 -12 M20 -6 L12 -12 M-8 20 L-4 12 M8 20 L4 12" stroke="#FFF7EA" stroke-width="2.4" stroke-linecap="round"/><circle cx="-5" cy="-32" r="2" fill="#FFF7EA"/><circle cx="5" cy="-32" r="2" fill="#FFF7EA"/><path d="M-5 -24 Q0 -20 5 -24" stroke="#FFF7EA" stroke-width="2" fill="none"/>
      <circle cx="0" cy="-6" r="2.5" fill="#D6403A"/><circle cx="0" cy="4" r="2.5" fill="#2E7CC4"/></g>`;
    const star = (x, y, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 11 : 25; d += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr * 0.62).toFixed(1)} `; } return `<g transform="translate(${x} ${y}) rotate(${r})"><path d="${d}Z" fill="#C27A3C"/><path d="${d}Z" fill="none" stroke="#FFF7EA" stroke-width="2.2" transform="scale(.72)"/></g>`; };
    s += `<g transform="translate(400 1760)"><ellipse cx="6" cy="14" rx="150" ry="44" fill="#140A04" opacity=".35"/><ellipse cx="0" cy="0" rx="146" ry="46" fill="#EFE9DF"/><ellipse cx="0" cy="-3" rx="110" ry="31" fill="#E4DDD1"/>
      <path d="M-146 0 A146 46 0 0 0 146 0" stroke="#2E5E8E" stroke-width="4" fill="none" opacity=".7"/>
      ${man(-50, -4, -18)}${star(30, -10, 12)}${man(64, 12, 22)}</g>`;
  }
  // the mug (smaller): coaster, handle, body + Nordic band, tea, lemon, the tag, steam
  {
    const X = 700, TOP = 1600, W = 92, HH = 172, RY = 24;
    let m = `<ellipse cx="${X + 12}" cy="${TOP + HH + 22}" rx="${W + 56}" ry="${RY + 14}" fill="#140A04" opacity=".4"/>
      <ellipse cx="${X}" cy="${TOP + HH + 12}" rx="${W + 36}" ry="${RY + 10}" fill="#5A3420"/><ellipse cx="${X}" cy="${TOP + HH + 7}" rx="${W + 34}" ry="${RY + 8}" fill="#9A6A40"/>
      <path d="M${X + W - 6} ${TOP + 46} C${X + W + 64} ${TOP + 38} ${X + W + 68} ${TOP + 130} ${X + W - 6} ${TOP + 136}" stroke="#E2D2BC" stroke-width="24" fill="none" stroke-linecap="round"/>
      <path d="M${X - W} ${TOP} L${X - W + 6} ${TOP + HH} A${W - 6} ${RY} 0 0 0 ${X + W - 6} ${TOP + HH} L${X + W} ${TOP} Z" fill="url(#w-mug)"/>`;
    const by = TOP + 70;
    m += `<path d="M${X - W + 2} ${by} A${W} ${RY} 0 0 0 ${X + W - 2} ${by} L${X + W - 3} ${by + 44} A${W - 2} ${RY} 0 0 1 ${X - W + 3} ${by + 44} Z" fill="#C0392B"/>`;
    for (let k = -2; k <= 2; k++) { const fx = X + k * 36, fy = by + 26 + Math.cos(k * 0.5) * 9; m += `<g transform="translate(${fx} ${fy}) scale(${(1 - Math.abs(k) * 0.14) * 0.8} .8)"><path d="M0 -14 L0 14 M-12 -7 L12 7 M-12 7 L12 -7" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="0" r="3" fill="#FFFFFF"/></g>`; }
    m += `<ellipse cx="${X}" cy="${TOP}" rx="${W}" ry="${RY}" fill="#F7F0E6"/><ellipse cx="${X}" cy="${TOP + 3}" rx="${W - 10}" ry="${RY - 6}" fill="url(#w-tea)"/>
      <g transform="translate(${X + 30} ${TOP + 3}) scale(.8 .25)"><circle r="30" fill="#F4D24A"/><circle r="24" fill="#FFF0A0"/></g>
      <path d="M${X - 46} ${TOP + 2} C${X - 80} ${TOP - 24} ${X - 104} ${TOP + 8} ${X - W - 18} ${TOP + 62}" stroke="#F2ECE0" stroke-width="2" fill="none"/>
      <g transform="translate(${X - W - 18} ${TOP + 62}) rotate(8)"><rect x="-18" y="0" width="36" height="32" rx="3" fill="#F5E6C8"/><rect x="-18" y="0" width="36" height="8" rx="3" fill="#C0392B"/></g>
      <path d="M${X - W + 12} ${TOP + 24} L${X - W + 18} ${TOP + HH - 16}" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity=".4"/>`;
    for (let i = 0; i < 3; i++) { const sx = X - 32 + i * 32; m += `<path id="st${i}" d="M${sx} ${TOP - 8} C${sx - 20} ${TOP - 48} ${sx + 20} ${TOP - 80} ${sx} ${TOP - 120} C${sx - 18} ${TOP - 152} ${sx + 14} ${TOP - 176} ${sx} ${TOP - 208}" stroke="#FFFFFF" stroke-width="13" fill="none" stroke-linecap="round" opacity="0" filter="url(#w-soft)"/>`; }
    s += m;
  }
  s += `<rect x="-60" y="-60" width="1200" height="2040" fill="url(#w-vig)"/>`;

  window.Scene = { svg: s, PISTE, LIFT, CHIMNEYS, SKIERS, TILE, V };
})();
