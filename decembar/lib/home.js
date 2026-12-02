/* lib/home.js — "147 poruka": three December evening interiors (flat illustration, 1080×1920, warm night light, no people).
   One SVG (#room-svg) holds all three; film.js shows one at a time.
     #h1  the living room: a green velvet couch, the Christmas tree with lights + gifts, a snowy window, a coffee table with a
          steaming mug, candles and mandarins, a floor lamp, garland lights   (also the blurred backdrop of the hook)
     #h2  the family dinner table: a long festive table in perspective, plates, glasses, a roast, candles, a pine centrepiece
     #h3  the bedroom at midnight: the bed, the nightstand with a clock at 00:13 and a phone lighting the dark room, the moon
   Ids film.js animates: #h1-tl0..3 #h1-star #h1-st0..2 #h1-cd #h1-snow · #h2-fl0..2 #h2-snow · #h3-glow #h3-snow */
(function () {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const X0 = -240, X1 = 1320, Y0 = -120, Y1 = 2040;
  let defs = `<defs>
    <filter id="d-b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="d-b12" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="d-b26" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="26"/></filter>
    <linearGradient id="d-wall1" x1="0" y1="0" x2="0" y2="1500" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2A1414"/><stop offset="1" stop-color="#5A2A22"/></linearGradient>
    <linearGradient id="d-night" x1="0" y1="0" x2="0" y2="1" ><stop offset="0" stop-color="#0A1430"/><stop offset="1" stop-color="#22305A"/></linearGradient>
    <linearGradient id="d-velvet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F6A4E"/><stop offset="1" stop-color="#1B4433"/></linearGradient>
    <linearGradient id="d-floor" x1="0" y1="1500" x2="0" y2="2040" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5A3420"/><stop offset="1" stop-color="#2E1A0E"/></linearGradient>
    <linearGradient id="d-wall2" x1="0" y1="0" x2="0" y2="1100" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#14261E"/><stop offset="1" stop-color="#244234"/></linearGradient>
    <linearGradient id="d-cloth" x1="0" y1="900" x2="0" y2="2040" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#E9DFCC"/><stop offset="1" stop-color="#F8F2E6"/></linearGradient>
    <linearGradient id="d-wall3" x1="0" y1="0" x2="0" y2="1600" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#070B18"/><stop offset="1" stop-color="#121A30"/></linearGradient>
    <radialGradient id="d-warm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFC45A" stop-opacity=".7"/><stop offset=".5" stop-color="#FFB043" stop-opacity=".22"/><stop offset="1" stop-color="#FFB043" stop-opacity="0"/></radialGradient>
    <radialGradient id="d-cold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#BFD8FF" stop-opacity=".75"/><stop offset=".45" stop-color="#7FA8FF" stop-opacity=".2"/><stop offset="1" stop-color="#7FA8FF" stop-opacity="0"/></radialGradient>
    <radialGradient id="d-vig" cx="540" cy="960" r="1150" gradientUnits="userSpaceOnUse"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
    <clipPath id="d-win1"><rect x="650" y="250" width="330" height="560"/></clipPath>
    <clipPath id="d-win2"><rect x="700" y="160" width="260" height="380"/></clipPath>
    <clipPath id="d-win3"><rect x="90" y="280" width="320" height="520"/></clipPath>
  </defs>`;
  const snowIn = (id, x0, y0, w, h, n, seed) => {
    let f = "";
    for (let i = 0; i < n; i++) { const x = x0 + hash(i * 7 + seed) * w, y = y0 + hash(i * 13 + seed + 1) * h, r = 1.5 + hash(i + seed) * 3; for (const dy of [0, -h]) f += `<circle cx="${x.toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${r.toFixed(1)}" fill="#FFFFFF" opacity=".85"/>`; }
    return `<g id="${id}">${f}</g>`;
  };
  const tree = (pfx, TX, TB, TH, TW) => {
    let t = `<ellipse cx="${TX}" cy="${TB - TH * 0.45}" rx="${TW * 0.8}" ry="${TH * 0.6}" fill="#FFB84A" opacity=".2" filter="url(#d-b26)"/><rect x="${TX - 18}" y="${TB - 60}" width="36" height="60" fill="#3A2416"/>`;
    for (let k = 0; k < 6; k++) {
      const base = TB - 40 - k * (TH - 80) / 6, w = TW / 2 * (1 - k * 0.15), top = base - (TH - 80) / 6 * 1.6;
      t += `<path d="M${TX - w} ${base} Q${TX - w * 0.45} ${base - 20} ${TX} ${top} Q${TX + w * 0.45} ${base - 20} ${TX + w} ${base} Q${TX} ${base + 26} ${TX - w} ${base} Z" fill="${k % 2 ? "#1B4D36" : "#206040"}"/>
        <path d="M${TX} ${top} Q${TX + w * 0.45} ${base - 20} ${TX + w} ${base} Q${TX + w * 0.4} ${base + 14} ${TX + w * 0.1} ${base + 18} Z" fill="#0F3424" opacity=".55"/>`;
    }
    const OC = ["#D6403A", "#E9B23A", "#3D7FD9", "#C0392B", "#F2EFE6"];
    for (let i = 0; i < 18; i++) { const v = 0.1 + 0.8 * hash(i + 300), y = TB - 60 - v * (TH - 140), wv = TW / 2 * (1 - v * 0.85) * 0.8, x = TX + (hash(i + 330) * 2 - 1) * wv, r = 10 + hash(i + 360) * 7; t += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${OC[i % OC.length]}"/><circle cx="${(x - r * 0.35).toFixed(1)}" cy="${(y - r * 0.35).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#FFFFFF" opacity=".55"/>`; }
    const g = ["", "", "", ""], LC = ["#FFE6A8", "#FF5A4E", "#5AD1FF", "#FFD24A", "#7DFF8A", "#FF8AD8"];
    for (let i = 0; i < 110; i++) { const v = Math.pow(hash(i + 1000), 0.9), y = TB - 40 - v * (TH - 120), wv = TW / 2 * (1 - v * 0.9) * 0.9, x = TX + (hash(i + 1300) * 2 - 1) * wv, c = LC[i % LC.length]; g[i % 4] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="${c}" opacity=".45" filter="url(#d-b4)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="${c}"/>`; }
    g.forEach((h, i) => { t += `<g id="${pfx}-tl${i}">${h}</g>`; });
    let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 18 : 44; d += `${i ? "L" : "M"}${(TX + Math.cos(a) * rr).toFixed(1)} ${(TB - TH + Math.sin(a) * rr).toFixed(1)} `; }
    t += `<circle id="${pfx}-star" cx="${TX}" cy="${TB - TH}" r="80" fill="#FFE08A" opacity=".55" filter="url(#d-b26)"/><path d="${d}Z" fill="#FFD24A" stroke="#FFF6CC" stroke-width="3"/>`;
    return t;
  };
  const garland = (pfx, y, sag, n) => {
    const g = ["", "", ""]; let wire = `M${X0} ${y}`;
    const pts = []; for (let k = 0; k <= 4; k++) pts.push([X0 + k * (X1 - X0) / 4, y + (k % 2 ? 26 : 0)]);
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; wire += ` Q${(x0 + x1) / 2} ${Math.max(y0, y1) + sag} ${x1} ${y1}`; }
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5) / n, seg = Math.min(3, Math.floor(u * 4)), lu = u * 4 - seg, [x0, y0] = pts[seg], [x1, y1] = pts[seg + 1], cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + sag;
      const x = (1 - lu) ** 2 * x0 + 2 * (1 - lu) * lu * cx + lu * lu * x1, yy = (1 - lu) ** 2 * y0 + 2 * (1 - lu) * lu * cy + lu * lu * y1;
      g[k % 3] += `<circle cx="${x.toFixed(1)}" cy="${(yy + 8).toFixed(1)}" r="16" fill="#FFC45A" opacity=".4" filter="url(#d-b4)"/><ellipse cx="${x.toFixed(1)}" cy="${(yy + 8).toFixed(1)}" rx="4.5" ry="6.5" fill="#FFE6A8"/>`;
    }
    return `<path d="${wire}" stroke="#140C06" stroke-width="2" fill="none"/>` + g.map((h, i) => `<g id="${pfx}-gl${i}">${h}</g>`).join("");
  };

  /* ================= h1: the living room ================= */
  let A = `<g id="h1"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="1700" fill="url(#d-wall1)"/>`;
  for (let i = 0; i < 18; i++) A += `<rect x="${X0 + i * 90}" y="${Y0}" width="40" height="1700" fill="#FFFFFF" opacity=".025"/>`;
  // the window: night, snow, far lights; frame + curtains
  A += `<g clip-path="url(#d-win1)"><rect x="650" y="250" width="330" height="560" fill="url(#d-night)"/>`;
  for (let i = 0; i < 18; i++) A += `<circle cx="${(660 + hash(i + 40) * 310).toFixed(0)}" cy="${(640 + hash(i + 60) * 140).toFixed(0)}" r="${(2 + hash(i) * 3).toFixed(1)}" fill="#FFD27A" opacity=".85"/>`;
  A += `<path d="M650 760 Q760 720 860 750 Q930 770 980 740 L980 810 L650 810 Z" fill="#D9E3F2"/>${snowIn("h1-snow", 650, 250, 330, 560, 40, 11)}</g>
    <rect x="650" y="250" width="330" height="560" fill="none" stroke="#EDE5D6" stroke-width="16"/><path d="M815 250 V810 M650 530 H980" stroke="#EDE5D6" stroke-width="10"/>
    <path d="M600 210 C640 400 630 650 610 860 L660 860 C670 650 668 400 650 210 Z" fill="#8E2A26"/><path d="M1030 210 C990 400 1000 650 1020 860 L970 860 C960 650 962 400 980 210 Z" fill="#8E2A26"/>
    <rect x="590" y="200" width="450" height="14" rx="7" fill="#C9A15A"/>`;
  A += garland("h1", 130, 70, 30);
  // floor + rug
  A += `<rect x="${X0}" y="1500" width="${X1 - X0}" height="${Y1 - 1500}" fill="url(#d-floor)"/>
    <ellipse cx="620" cy="1790" rx="620" ry="150" fill="#7A2A26"/><ellipse cx="620" cy="1790" rx="540" ry="118" fill="none" stroke="#E9B23A" stroke-width="6" opacity=".6"/>`;
  // the tree (left) + gifts
  A += tree("h1", 240, 1520, 1060, 560);
  [[120, 1500, 110, 90, "#D6403A", "#E9B23A"], [250, 1520, 140, 70, "#2E5FB8", "#F2EFE6"], [380, 1510, 90, 110, "#2F8F6A", "#D6403A"]].forEach(([x, y, w, h, c1, c2]) => {
    A += `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="6" fill="${c1}"/><rect x="${x - 8}" y="${y - h}" width="16" height="${h}" fill="${c2}"/><rect x="${x - w / 2}" y="${y - h / 2 - 7}" width="${w}" height="14" fill="${c2}"/>
      <path d="M${x} ${y - h} C${x - 30} ${y - h - 34} ${x - 40} ${y - h - 6} ${x} ${y - h} C${x + 30} ${y - h - 34} ${x + 40} ${y - h - 6} ${x} ${y - h} Z" fill="${c2}"/>`;
  });
  // the floor lamp (right), warm
  A += `<g transform="translate(1040 0)"><circle cx="0" cy="900" r="220" fill="url(#d-warm)"/><path d="M-70 840 L70 840 L46 960 L-46 960 Z" fill="#F2D9A0"/><rect x="-5" y="960" width="10" height="560" fill="#2A2A2E"/><ellipse cx="0" cy="1522" rx="60" ry="12" fill="#2A2A2E"/></g>`;
  // the couch
  A += `<path d="M380 1520 L380 1180 C380 1130 410 1110 460 1110 L1180 1110 L1180 1520 Z" fill="url(#d-velvet)"/>
    <rect x="350" y="1300" width="860" height="200" rx="46" fill="#2A5E45"/><rect x="330" y="1250" width="110" height="270" rx="50" fill="#245540"/>
    <rect x="460" y="1170" width="230" height="160" rx="40" fill="#C0392B" transform="rotate(-6 575 1250)"/><rect x="720" y="1170" width="220" height="150" rx="40" fill="#EDE5D6" transform="rotate(5 830 1245)"/>
    <path d="M900 1300 C960 1280 1080 1290 1180 1300 L1180 1480 C1080 1470 980 1460 940 1440 Z" fill="#D9B98C"/>
    ${Array.from({ length: 6 }, (_, k) => `<path d="M${920 + k * 40} 1300 L${930 + k * 40} 1460" stroke="#B8946A" stroke-width="5" opacity=".6"/>`).join("")}`;
  // the coffee table: mug (steam), candles, mandarins
  A += `<path d="M240 1640 L1000 1640 L1060 1700 L180 1700 Z" fill="#8A5634"/><rect x="180" y="1700" width="880" height="26" fill="#5E3420"/><rect x="220" y="1726" width="20" height="120" fill="#5E3420"/><rect x="1000" y="1726" width="20" height="120" fill="#5E3420"/>
    <g transform="translate(720 1620)"><rect x="-44" y="-70" width="88" height="80" rx="12" fill="#F2EFE6"/><rect x="-44" y="-40" width="88" height="20" fill="#C0392B"/><path d="M44 -52 C78 -52 78 -8 44 -8" stroke="#F2EFE6" stroke-width="12" fill="none"/><ellipse cx="0" cy="-70" rx="44" ry="10" fill="#8A4A22"/>
      ${[0, 1, 2].map((i) => `<path id="h1-st${i}" d="M${-20 + i * 20} -80 C${-36 + i * 20} -120 ${-4 + i * 20} -150 ${-20 + i * 20} -190" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity="0" filter="url(#d-b4)"/>`).join("")}</g>
    <g transform="translate(400 1640)"><rect x="-14" y="-90" width="28" height="90" rx="4" fill="#F6EEDC"/><rect x="26" y="-60" width="24" height="60" rx="4" fill="#F6EEDC"/>
      <g id="h1-cd"><path d="M0 -112 C8 -102 6 -94 0 -90 C-6 -94 -8 -102 0 -112 Z" fill="#FFC43A"/><path d="M38 -82 C45 -73 43 -66 38 -62 C33 -66 31 -73 38 -82 Z" fill="#FFC43A"/><circle cx="18" cy="-90" r="60" fill="url(#d-warm)"/></g></g>
    <g transform="translate(560 1650)"><ellipse cx="0" cy="0" rx="70" ry="20" fill="#E9DFCC"/>${[[-26, -14], [10, -18], [-6, -34], [30, -6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#F28A1E"/><circle cx="${x - 6}" cy="${y - 6}" r="5" fill="#FFC27A" opacity=".7"/>`).join("")}</g>`;
  A += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="url(#d-vig)"/></g>`;

  /* ================= h2: the dinner table ================= */
  let B = `<g id="h2" visibility="hidden"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="1300" fill="url(#d-wall2)"/>`;
  B += `<g clip-path="url(#d-win2)"><rect x="700" y="160" width="260" height="380" fill="url(#d-night)"/>${snowIn("h2-snow", 700, 160, 260, 380, 26, 23)}</g><rect x="700" y="160" width="260" height="380" fill="none" stroke="#EDE5D6" stroke-width="12"/><path d="M830 160 V540" stroke="#EDE5D6" stroke-width="8"/>
    <rect x="150" y="220" width="300" height="230" rx="6" fill="#C9A15A"/><rect x="166" y="236" width="268" height="198" fill="#3A5A4A"/><path d="M166 400 C230 320 300 350 340 380 C380 340 410 330 434 350 L434 434 L166 434 Z" fill="#6E8E6A"/>`;
  B += garland("h2", 100, 60, 26);
  B += `<rect x="${X0}" y="1000" width="${X1 - X0}" height="${Y1 - 1000}" fill="#2A1A10"/>`;
  // chair backs on both sides
  for (let k = 0; k < 3; k++) { const y = 1000 + k * 260, s = 0.7 + k * 0.25; B += `<rect x="${170 - k * 120}" y="${y}" width="${70 * s}" height="${220 * s}" rx="14" fill="#5E3420"/><rect x="${900 + k * 80}" y="${y}" width="${70 * s}" height="${220 * s}" rx="14" fill="#5E3420"/>`; }
  // the table cloth in perspective
  B += `<path d="M300 920 L780 920 L1240 ${Y1} L-160 ${Y1} Z" fill="url(#d-cloth)"/><path d="M300 920 L780 920" stroke="#FFFFFF" stroke-width="4"/>
    <path d="M520 920 L560 920 L640 ${Y1} L440 ${Y1} Z" fill="#B8322C" opacity=".85"/>`;
  // place settings (left + right, three rows in depth)
  for (let k = 0; k < 3; k++) {
    const y = 1080 + k * 290 + k * k * 30, s = 0.6 + k * 0.32;
    for (const side of [-1, 1]) {
      const x = 540 + side * (190 + k * 120);
      B += `<ellipse cx="${x}" cy="${y}" rx="${110 * s}" ry="${44 * s}" fill="#FFFFFF" stroke="#D9CFBC" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="${78 * s}" ry="${30 * s}" fill="#F4EEE2"/>
        <ellipse cx="${x - 14 * s}" cy="${y - 4 * s}" rx="${34 * s}" ry="${14 * s}" fill="#9A5A2E"/><circle cx="${x + 24 * s}" cy="${y + 2 * s}" r="${12 * s}" fill="#5AA04A"/><circle cx="${x + 34 * s}" cy="${y - 8 * s}" r="${9 * s}" fill="#E9B23A"/>
        <rect x="${x - side * 140 * s - 5 * s}" y="${y - 40 * s}" width="${8 * s}" height="${84 * s}" rx="${3 * s}" fill="#C9C9D0"/>
        <path d="M${x + side * 120 * s} ${y - 90 * s} L${x + side * 120 * s - 24 * s} ${y - 150 * s} L${x + side * 120 * s + 24 * s} ${y - 150 * s} Z" fill="#E9F0F8" opacity=".55"/><path d="M${x + side * 120 * s} ${y - 90 * s} V${y - 40 * s}" stroke="#E9F0F8" stroke-width="${3 * s}" opacity=".7"/><path d="M${x + side * 120 * s - 16 * s} ${y - 128 * s} L${x + side * 120 * s + 16 * s} ${y - 128 * s} L${x + side * 120 * s} ${y - 100 * s} Z" fill="#8E1E2E" opacity=".85"/>`;
    }
  }
  // centrepiece: the roast, the bread, the pine garland with ornaments, three candles (flames animated)
  B += `<g transform="translate(540 1300)"><ellipse cx="0" cy="20" rx="170" ry="60" fill="#E9DFCC" stroke="#C9A15A" stroke-width="5"/><path d="M-110 10 C-110 -60 110 -60 110 10 C80 40 -80 40 -110 10 Z" fill="#A85A24"/><path d="M-80 -10 C-40 -40 40 -40 80 -10" stroke="#D88A4A" stroke-width="10" fill="none"/>${[-60, 0, 60].map((x) => `<circle cx="${x}" cy="30" r="14" fill="#3F8F3A"/>`).join("")}</g>
    <g transform="translate(540 1060)">${Array.from({ length: 16 }, (_, i) => `<path d="M${-200 + i * 25} 0 l-14 -20 M${-200 + i * 25} 0 l-14 18" stroke="${i % 2 ? "#2F6A46" : "#3B7A54"}" stroke-width="6" stroke-linecap="round"/>`).join("")}${[-150, -60, 40, 130].map((x, i) => `<circle cx="${x}" cy="-6" r="13" fill="${["#D6403A", "#E9B23A", "#D6403A", "#3D7FD9"][i]}"/>`).join("")}</g>`;
  [[440, 1040, 0], [540, 1020, 1], [640, 1040, 2]].forEach(([x, y, i]) => { B += `<rect x="${x - 12}" y="${y - 140}" width="24" height="140" rx="4" fill="#F6EEDC"/><circle cx="${x}" cy="${y - 160}" r="70" fill="url(#d-warm)"/><g id="h2-fl${i}"><path d="M${x} ${y - 172} C${x + 9} ${y - 160} ${x + 7} ${y - 150} ${x} ${y - 146} C${x - 7} ${y - 150} ${x - 9} ${y - 160} ${x} ${y - 172} Z" fill="#FFC43A"/><path d="M${x} ${y - 164} C${x + 4} ${y - 158} ${x + 4} ${y - 153} ${x} ${y - 150} C${x - 4} ${y - 153} ${x - 4} ${y - 158} ${x} ${y - 164} Z" fill="#FFF3C0"/></g>`; });
  B += `<ellipse cx="540" cy="1200" rx="520" ry="300" fill="#FFB84A" opacity=".14" filter="url(#d-b26)"/><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="url(#d-vig)"/></g>`;

  /* ================= h3: the bedroom at midnight ================= */
  let C = `<g id="h3" visibility="hidden"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="1700" fill="url(#d-wall3)"/>`;
  C += `<g clip-path="url(#d-win3)"><rect x="90" y="280" width="320" height="520" fill="#0C1A3A"/><circle cx="300" cy="380" r="46" fill="#F4F1E4"/><circle cx="300" cy="380" r="120" fill="#BFD0FF" opacity=".2" filter="url(#d-b12)"/>${snowIn("h3-snow", 90, 280, 320, 520, 30, 37)}</g>
    <rect x="90" y="280" width="320" height="520" fill="none" stroke="#2A3452" stroke-width="14"/><path d="M250 280 V800 M90 540 H410" stroke="#2A3452" stroke-width="9"/>
    <path d="M90 800 L410 800 L560 1640 L-120 1640 Z" fill="#9FB4FF" opacity=".05"/>`;
  // the phone's cold light on the wall + ceiling (pulses as messages come in)
  C += `<circle id="h3-glow" cx="0" cy="0" r="1" fill="url(#d-cold)" transform="translate(900 1180) scale(520 420)"/>`;
  C += `<rect x="${X0}" y="1600" width="${X1 - X0}" height="${Y1 - 1600}" fill="#0A0E1A"/>`;
  // the bed: headboard, pillows, duvet folded back
  C += `<rect x="180" y="980" width="660" height="280" rx="30" fill="#1C2440"/><path d="M120 1240 L900 1240 L960 1700 L60 1700 Z" fill="#2A3558"/>
    <rect x="200" y="1150" width="280" height="130" rx="50" fill="#C9D2E8"/><rect x="520" y="1150" width="280" height="130" rx="50" fill="#BCC6DE"/>
    <path d="M80 1400 C300 1360 700 1380 940 1400 L980 1720 L40 1720 Z" fill="#3E4E80"/><path d="M80 1400 C300 1360 700 1380 940 1400 L944 1440 C700 1420 300 1410 76 1446 Z" fill="#6A7CB0"/>
    ${Array.from({ length: 5 }, (_, k) => `<path d="M${160 + k * 170} 1450 C${180 + k * 170} 1560 ${170 + k * 170} 1640 ${150 + k * 170} 1720" stroke="#2E3C66" stroke-width="10" fill="none" opacity=".6"/>`).join("")}`;
  // the nightstand: the clock (00:13), the phone lying face up and glowing
  C += `<rect x="860" y="1240" width="240" height="320" rx="10" fill="#1A2036"/><rect x="860" y="1240" width="240" height="22" fill="#262E4A"/>
    <rect x="880" y="1150" width="150" height="80" rx="12" fill="#0E1220"/><text x="955" y="1205" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="42" fill="#FF5A4E" letter-spacing="2">00:13</text>
    <circle cx="955" cy="1190" r="70" fill="#FF5A4E" opacity=".12" filter="url(#d-b12)"/>
    <g transform="translate(1040 1236) rotate(-8)"><rect x="-56" y="-14" width="112" height="22" rx="6" fill="#0E0E12"/><rect x="-50" y="-16" width="100" height="10" rx="3" fill="#CFE2FF"/></g>`;
  C += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="url(#d-vig)"/></g>`;

  /* ================= h4: the dark, warm bokeh behind the "how it works" steps ================= */
  let D = `<g id="h4" visibility="hidden"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="#120D0A"/><ellipse cx="540" cy="1000" rx="900" ry="1100" fill="#3A2416" opacity=".55" filter="url(#d-b26)"/>`;
  for (let i = 0; i < 24; i++) D += `<circle cx="${(hash(i + 400) * 1080).toFixed(0)}" cy="${(hash(i + 430) * 1920).toFixed(0)}" r="${(30 + hash(i + 460) * 80).toFixed(0)}" fill="${i % 3 ? "#FFB84A" : "#FF6A5A"}" opacity="${(0.06 + 0.12 * hash(i + 490)).toFixed(2)}" filter="url(#d-b26)"/>`;
  D += `</g>`;
  window.HOME = { svg: defs + A + B + C + D };
})();
