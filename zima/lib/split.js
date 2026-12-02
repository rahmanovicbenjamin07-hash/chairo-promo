/* lib/split.js — the 3-way split (user v3 note: no salon, no people): three places where three different clients book a slot on
   their phone, each a band of the vertical frame (1080 × 630). No people are drawn — just the place and the phone.
     0. a night tram: the window with city lights sliding past (#tr-city moves), blue seats, a yellow handrail
     1. a café: warm wall, string-light bokeh, a wooden table with a latte (heart art) and a croissant, a plant
     2. home: a couch with cushions, a floor lamp, a window with snow, a side table with a candle
   Split.places[k] = SVG markup for band k (viewBox 0 0 1080 630). Split.home = the dark, warm bokeh behind the phone after the split. */
(function () {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const W = 1080, H = 630;
  const defs = (k) => `<defs><filter id="sp-blur${k}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="sp-glow${k}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>
    <radialGradient id="sp-vig${k}" cx="540" cy="315" r="720" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs>`;

  // 0 — the night tram
  let a = defs(0) + `<g filter="url(#sp-blur0)"><rect width="${W}" height="${H}" fill="#18243C"/>
    <rect x="40" y="60" width="1000" height="330" rx="26" fill="#0A1222"/>
    <g><svg x="40" y="60" width="1000" height="330" viewBox="0 0 1000 330"><g id="tr-city">`;
  for (let i = 0; i < 70; i++) {
    const x = hash(i + 1) * 2000, y = 60 + hash(i + 2) * 240, r = 10 + hash(i + 3) * 34, c = ["#FFC24F", "#FF7A52", "#7FD1FF", "#FFE6A8", "#FF5FA2"][i % 5];
    a += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${c}" opacity="${(0.25 + 0.45 * hash(i + 4)).toFixed(2)}" filter="url(#sp-glow0)"/>`;
  }
  for (let i = 0; i < 14; i++) { const x = i * 150 + hash(i + 50) * 60, h = 120 + hash(i + 60) * 160; a += `<rect x="${x.toFixed(0)}" y="${330 - h}" width="${(90 + hash(i) * 50).toFixed(0)}" height="${h}" fill="#0F1A30"/>`; for (let j = 0; j < 6; j++) a += `<rect x="${(x + 12 + (j % 3) * 26).toFixed(0)}" y="${(330 - h + 20 + Math.floor(j / 3) * 34).toFixed(0)}" width="12" height="16" fill="#FFD27A" opacity="${hash(i * 6 + j) > 0.4 ? 0.8 : 0.15}"/>`; }
  a += `</g></svg></g>
    <rect x="40" y="60" width="1000" height="330" rx="26" fill="none" stroke="#3A4660" stroke-width="16"/><path d="M540 60 V390" stroke="#3A4660" stroke-width="14"/>
    <path d="M60 80 L360 80 L80 380 Z" fill="#FFFFFF" opacity=".05"/>
    <rect x="0" y="420" width="${W}" height="${H - 420}" fill="#22304F"/>`;
  for (const x of [120, 470, 820]) a += `<rect x="${x}" y="400" width="280" height="260" rx="30" fill="#2E5FB8"/><rect x="${x + 16}" y="416" width="248" height="70" rx="18" fill="#3D72CC"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${x + 40 + i * 40}" cy="${520 + (i % 2) * 30}" r="6" fill="#F2B233" opacity=".6"/>`).join("")}`;
  a += `<rect x="980" y="0" width="18" height="${H}" rx="9" fill="#F2B233"/><rect x="984" y="0" width="5" height="${H}" fill="#FFF0B0" opacity=".6"/>
    <rect x="0" y="16" width="${W}" height="10" fill="#F2B233" opacity=".8"/></g><rect width="${W}" height="${H}" fill="url(#sp-vig0)"/>`;

  // 1 — the café
  let b = defs(1) + `<g filter="url(#sp-blur1)"><rect width="${W}" height="${H}" fill="#5A3A28"/>`;
  for (let i = 0; i < 12; i++) b += `<rect x="${i * 96}" y="0" width="48" height="${H}" fill="#FFFFFF" opacity=".03"/>`;
  b += `<path d="M-20 70 Q270 150 540 90 Q810 30 1100 110" stroke="#2A1A10" stroke-width="3" fill="none"/>`;
  for (let i = 0; i < 18; i++) { const u = i / 17, x = -20 + u * 1120, y = u < 0.5 ? 70 + Math.sin(u * 2 * Math.PI) * 50 : 90 + Math.sin(u * 2 * Math.PI) * -40; b += `<circle cx="${x.toFixed(0)}" cy="${(y + 12).toFixed(0)}" r="26" fill="#FFC86A" opacity=".45" filter="url(#sp-glow1)"/><circle cx="${x.toFixed(0)}" cy="${(y + 12).toFixed(0)}" r="7" fill="#FFF1C8"/>`; }
  b += `<rect x="760" y="150" width="240" height="260" rx="14" fill="#3A2416"/>${Array.from({ length: 3 }, (_, r) => `<rect x="772" y="${168 + r * 82}" width="216" height="8" fill="#6B4329"/>` + Array.from({ length: 5 }, (_, c) => `<rect x="${784 + c * 40}" y="${120 + r * 82}" width="26" height="${40 + (c % 3) * 6}" rx="4" fill="${["#D6403A", "#E9B23A", "#2F8F6A", "#F2EFE6", "#2E5FB8"][(r + c) % 5]}" transform="translate(0 ${4 - (c % 3) * 6})"/>`).join("")).join("")}
    <g transform="translate(120 330)"><rect x="-40" y="0" width="80" height="80" rx="10" fill="#C0643A"/><path d="M0 0 C-60 -60 -70 -140 -30 -170 C-20 -120 -10 -60 0 0 Z M0 0 C50 -50 90 -120 60 -170 C40 -110 20 -60 0 0 Z M0 0 C-10 -70 10 -150 20 -200 C30 -140 20 -70 0 0 Z" fill="#2F6A46"/></g>
    <path d="M0 430 L${W} 430 L${W} ${H} L0 ${H} Z" fill="#9A6A40"/><path d="M0 430 L${W} 430" stroke="#C08A55" stroke-width="6"/>`;
  for (let i = 0; i < 8; i++) b += `<path d="M${i * 150} 434 L${i * 150 - 60} ${H}" stroke="#7A4E2E" stroke-width="3" opacity=".5"/>`;
  b += `<g transform="translate(210 500)"><ellipse cx="0" cy="40" rx="120" ry="30" fill="#F4F0E8"/><ellipse cx="0" cy="34" rx="90" ry="22" fill="#E8E2D6"/>
      <path d="M-56 30 C-50 -10 50 -10 56 30 Z" fill="#E9B062"/><path d="M-40 20 C-30 -2 30 -2 40 20" stroke="#C88A3E" stroke-width="5" fill="none"/><path d="M-50 26 L-36 4 M-20 22 L-10 -4 M10 22 L18 -4 M36 24 L46 4" stroke="#C88A3E" stroke-width="4"/></g>
    <g transform="translate(860 470)"><ellipse cx="0" cy="62" rx="110" ry="26" fill="#F4F0E8"/><path d="M-62 -10 L-52 60 C-30 72 30 72 52 60 L62 -10 Z" fill="#F7F3EC"/><path d="M60 0 C110 0 110 50 56 50" stroke="#F7F3EC" stroke-width="14" fill="none"/>
      <ellipse cx="0" cy="-10" rx="62" ry="18" fill="#F7F3EC"/><ellipse cx="0" cy="-8" rx="54" ry="14" fill="#8A5530"/><path d="M0 2 C-14 -10 -22 -22 -8 -24 C-2 -24 0 -18 0 -16 C0 -18 2 -24 8 -24 C22 -22 14 -10 0 2 Z" fill="#F4E6D0"/></g>
    </g><rect width="${W}" height="${H}" fill="url(#sp-vig1)"/>`;

  // 2 — home: couch, lamp, a snowy window, a candle
  let c = defs(2) + `<g filter="url(#sp-blur2)"><rect width="${W}" height="${H}" fill="#2B3A4E"/>
    <rect x="620" y="60" width="300" height="300" rx="10" fill="#0E1A32"/><rect x="620" y="60" width="300" height="300" rx="10" fill="none" stroke="#E9E1D2" stroke-width="14"/><path d="M770 60 V360 M620 210 H920" stroke="#E9E1D2" stroke-width="10"/>`;
  for (let i = 0; i < 30; i++) c += `<circle cx="${(630 + hash(i + 80) * 280).toFixed(0)}" cy="${(70 + hash(i + 90) * 280).toFixed(0)}" r="${(2 + hash(i) * 3).toFixed(1)}" fill="#FFFFFF" opacity=".85"/>`;
  c += `<g transform="translate(170 0)"><circle cx="0" cy="170" r="120" fill="#FFC86A" opacity=".45" filter="url(#sp-glow2)"/><path d="M-60 120 L60 120 L40 210 L-40 210 Z" fill="#F2D9A0"/><rect x="-4" y="210" width="8" height="360" fill="#2A2A2E"/><ellipse cx="0" cy="572" rx="50" ry="10" fill="#2A2A2E"/></g>
    <rect x="0" y="540" width="${W}" height="90" fill="#6B4A33"/>
    <path d="M260 560 L260 380 C260 340 290 320 330 320 L900 320 C940 320 970 340 970 380 L970 560 Z" fill="#C98F2E"/>
    <rect x="230" y="420" width="770" height="150" rx="40" fill="#D9A23A"/><rect x="200" y="400" width="80" height="180" rx="36" fill="#B9801F"/><rect x="950" y="400" width="80" height="180" rx="36" fill="#B9801F"/>
    <rect x="320" y="350" width="170" height="120" rx="30" fill="#2E5FB8" transform="rotate(-8 405 410)"/><rect x="760" y="350" width="150" height="110" rx="28" fill="#E9E1D2" transform="rotate(7 835 405)"/>
    <path d="M520 430 C560 400 700 400 740 430 L740 500 L520 500 Z" fill="#8E2F2A" opacity=".85"/>
    <g transform="translate(90 520)"><rect x="-50" y="0" width="100" height="70" rx="8" fill="#5A3A28"/><rect x="-12" y="-46" width="24" height="46" rx="4" fill="#F6EEDC"/><path d="M0 -70 C8 -60 6 -52 0 -48 C-6 -52 -8 -60 0 -70 Z" fill="#FFC43A"/><circle cx="0" cy="-58" r="40" fill="#FFC86A" opacity=".35" filter="url(#sp-glow2)"/></g>
    </g><rect width="${W}" height="${H}" fill="url(#sp-vig2)"/>`;

  // after the split: the dark, warm bokeh behind the barber's phone (no place, no people)
  let h = `<defs><filter id="hm-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="22"/></filter>
    <radialGradient id="hm-bg" cx="540" cy="900" r="1200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2A1D14"/><stop offset=".6" stop-color="#17110C"/><stop offset="1" stop-color="#0B0907"/></radialGradient></defs>
    <rect x="-60" y="-60" width="1200" height="2040" fill="url(#hm-bg)"/>`;
  for (let i = 0; i < 26; i++) h += `<circle cx="${(hash(i + 400) * 1080).toFixed(0)}" cy="${(hash(i + 430) * 1920).toFixed(0)}" r="${(30 + hash(i + 460) * 80).toFixed(0)}" fill="${i % 3 ? "#FFB84A" : "#FFDFA0"}" opacity="${(0.08 + 0.14 * hash(i + 490)).toFixed(2)}" filter="url(#hm-glow)"/>`;

  window.Split = { places: [a, b, c], home: h, W, H };
})();
