/* lib/room.js — the POV room (one SVG drawing, 1080×1920, flat illustration with soft light): lying in bed on holiday, the open
   arched balcony with the sea and a warm sunset, sheer curtains, the bedside table on the left with the phone FACE DOWN on it
   (the phone itself is the 3D CSS object #rig in film.js; the table only carries its shadow and the light leaking around it).

   Room.svg (string) goes into #room-svg. Ids film.js animates (all seek-safe, baked from the scene clock):
     #sun (y) · #sunglow (opacity) · #clouds (x) · #wv0 #wv1 #wv2 (x: far / mid / near wave rows) · #gl0 #gl1 #gl2 (opacity: the sun's
     glitter on the water) · #boat (x) · #bird + #birdw (path + wing beat) · #curtL #curtR (sway) · #pshadow #pglow (the phone's
     shadow and its screen light on the wood) · #duvet (the slow breathing rise) · Room.PHONE = where the phone lies (world px). */
(function () {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const H = 860;                       // the horizon
  const L = 180, R = 900, SPR = 520;   // the arch: jambs at x 180 / 900, springing at y 520, apex y 160
  const ARCH = `M${L} 1215 V${SPR} A360 360 0 0 1 ${R} ${SPR} V1215 Z`;
  const PHONE = { x: 172, y: 1240 };   // the phone on the bedside table (world px)
  const SUN = { x: 548, y: 742, r: 62 };
  let s = `<defs>
    <clipPath id="c-arch"><path d="${ARCH}"/></clipPath>
    <clipPath id="c-sky"><rect x="0" y="0" width="1080" height="${H}"/></clipPath>
    <linearGradient id="g-sky" x1="0" y1="${160}" x2="0" y2="${H}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#3E2E66"/><stop offset=".26" stop-color="#8A4A7E"/><stop offset=".52" stop-color="#D9627A"/>
      <stop offset=".74" stop-color="#F48A5E"/><stop offset=".9" stop-color="#FFB46A"/><stop offset="1" stop-color="#FFD592"/></linearGradient>
    <radialGradient id="g-sunglow" cx="${SUN.x}" cy="${SUN.y + 20}" r="430" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FFE7B0" stop-opacity=".95"/><stop offset=".22" stop-color="#FFC27A" stop-opacity=".55"/><stop offset=".6" stop-color="#F48A5E" stop-opacity=".18"/><stop offset="1" stop-color="#F48A5E" stop-opacity="0"/></radialGradient>
    <radialGradient id="g-sun" cx=".45" cy=".4" r=".62"><stop offset="0" stop-color="#FFFBE6"/><stop offset=".55" stop-color="#FFE29A"/><stop offset="1" stop-color="#FFB25E"/></radialGradient>
    <linearGradient id="g-sea" x1="0" y1="${H}" x2="0" y2="1215" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#F3A47C"/><stop offset=".05" stop-color="#C77373"/><stop offset=".2" stop-color="#5E6F86"/><stop offset=".45" stop-color="#2F6A78"/><stop offset="1" stop-color="#174452"/></linearGradient>
    <linearGradient id="g-path" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFD9A0" stop-opacity="0"/><stop offset=".5" stop-color="#FFD9A0" stop-opacity=".32"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient>
    <linearGradient id="g-wall" x1="0" y1="0" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#5E2F2B"/><stop offset=".3" stop-color="#9C5141"/><stop offset=".62" stop-color="#C46E4F"/><stop offset="1" stop-color="#8B4734"/></linearGradient>
    <radialGradient id="g-walllight" cx="540" cy="760" r="760" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FFB27A" stop-opacity=".75"/><stop offset=".55" stop-color="#F08A5E" stop-opacity=".25"/><stop offset="1" stop-color="#F08A5E" stop-opacity="0"/></radialGradient>
    <linearGradient id="g-jamb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F6C9A0"/><stop offset="1" stop-color="#D98F68"/></linearGradient>
    <linearGradient id="g-floor" x1="0" y1="1215" x2="0" y2="1420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#C7764F"/><stop offset="1" stop-color="#8E4A33"/></linearGradient>
    <linearGradient id="g-tile" x1="0" y1="1160" x2="0" y2="1216" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#C46B4A"/><stop offset="1" stop-color="#E08A5E"/></linearGradient>
    <linearGradient id="g-curt" x1="0" y1="0" x2="34" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0" stop-color="#FFF6EC" stop-opacity=".78"/><stop offset=".55" stop-color="#FFF1E2" stop-opacity=".42"/><stop offset="1" stop-color="#F3D6BE" stop-opacity=".66"/></linearGradient>
    <linearGradient id="g-top" x1="0" y1="1180" x2="0" y2="1305" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#A9643F"/><stop offset="1" stop-color="#7A4128"/></linearGradient>
    <linearGradient id="g-front" x1="0" y1="1320" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6A3620"/><stop offset="1" stop-color="#3B1D12"/></linearGradient>
    <radialGradient id="g-pglow" cx="0" cy="0" r="1"><stop offset="0" stop-color="#EAF2FF" stop-opacity=".95"/><stop offset=".45" stop-color="#CFE0FF" stop-opacity=".45"/><stop offset="1" stop-color="#CFE0FF" stop-opacity="0"/></radialGradient>
    <radialGradient id="g-pshadow" cx="0" cy="0" r="1"><stop offset="0" stop-color="#1E0C05" stop-opacity=".62"/><stop offset=".6" stop-color="#1E0C05" stop-opacity=".25"/><stop offset="1" stop-color="#1E0C05" stop-opacity="0"/></radialGradient>
    <linearGradient id="g-duvet" x1="0" y1="1360" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FBDDBD"/><stop offset=".25" stop-color="#F4E3CF"/><stop offset=".7" stop-color="#E4D3BF"/><stop offset="1" stop-color="#C9B49E"/></linearGradient>
    <radialGradient id="g-bump" cx="0" cy="0" r="1"><stop offset="0" stop-color="#FFF4E4" stop-opacity=".9"/><stop offset="1" stop-color="#FFF4E4" stop-opacity="0"/></radialGradient>
    <radialGradient id="g-vig" cx="540" cy="900" r="1150" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#2A0E08" stop-opacity="0"/><stop offset="1" stop-color="#2A0E08" stop-opacity=".55"/></radialGradient>
    <linearGradient id="g-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".38"/><stop offset=".3" stop-color="#FFFFFF" stop-opacity=".08"/><stop offset=".75" stop-color="#FFE2C0" stop-opacity=".18"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".45"/></linearGradient>
  </defs>`;

  // ---- the wall around the opening (warm plaster in the sunset light) ----
  s += `<rect x="-60" y="-60" width="1200" height="2040" fill="url(#g-wall)"/><rect x="-60" y="-60" width="1200" height="2040" fill="url(#g-walllight)"/>`;
  for (let i = 0; i < 14; i++) s += `<ellipse cx="${(hash(i) * 1080).toFixed(0)}" cy="${(80 + hash(i + 30) * 1100).toFixed(0)}" rx="${(60 + hash(i + 5) * 90).toFixed(0)}" ry="${(30 + hash(i + 8) * 40).toFixed(0)}" fill="#FFE0C0" opacity="${(0.02 + hash(i + 2) * 0.03).toFixed(3)}"/>`;
  // the side walls turning away (the room's corners)
  s += `<path d="M-60 -60 L70 120 L70 1250 L-60 1330 Z" fill="#4A2219" opacity=".45"/><path d="M1140 -60 L1010 120 L1010 1250 L1140 1330 Z" fill="#4A2219" opacity=".5"/>`;

  // ---- through the arch: sky, sun, clouds, sea, the far coast, a boat, a bird, the balcony ----
  s += `<g clip-path="url(#c-arch)">
    <rect x="${L - 10}" y="140" width="${R - L + 20}" height="${H - 140}" fill="url(#g-sky)"/>
    <rect id="sunglow" x="${L - 10}" y="140" width="${R - L + 20}" height="${1215 - 140}" fill="url(#g-sunglow)"/>
    <g id="clouds">
      <path d="M120 372 C220 344 330 352 420 366 C470 356 560 352 640 368 C560 382 420 392 300 390 C230 390 160 386 120 372 Z" fill="#B76A8C" opacity=".55"/>
      <path d="M150 378 C260 372 380 378 470 384 C380 392 260 394 150 378 Z" fill="#F7A387" opacity=".55"/>
      <path d="M560 470 C660 446 790 450 900 470 C990 462 1060 470 1120 484 C1010 496 860 500 740 496 C660 494 600 486 560 470 Z" fill="#C46A86" opacity=".5"/>
      <path d="M600 486 C700 480 860 484 980 492 C860 500 700 500 600 486 Z" fill="#FFB38A" opacity=".6"/>
      <path d="M40 600 C160 584 300 588 400 602 C320 612 160 614 40 600 Z" fill="#F69077" opacity=".5"/>
      <path d="M700 640 C780 630 880 632 960 642 C890 650 780 652 700 640 Z" fill="#FFC08A" opacity=".55"/>
      <path d="M300 690 C360 684 440 685 500 692 C440 698 360 698 300 690 Z" fill="#FFD29A" opacity=".45"/>
    </g>
    <g clip-path="url(#c-sky)"><g id="sun"><circle cx="${SUN.x}" cy="${SUN.y}" r="${SUN.r + 26}" fill="#FFE6A8" opacity=".35"/><circle cx="${SUN.x}" cy="${SUN.y}" r="${SUN.r}" fill="url(#g-sun)"/></g></g>
    <path d="M${L - 10} ${H} L${L - 10} ${H - 18} C230 ${H - 34} 290 ${H - 46} 340 ${H - 30} C380 ${H - 20} 420 ${H - 14} 470 ${H - 6} L470 ${H} Z" fill="#7A4A6E" opacity=".9"/>
    <path d="M760 ${H} C790 ${H - 12} 830 ${H - 18} 870 ${H - 12} C890 ${H - 8} 905 ${H - 6} ${R + 10} ${H - 6} L${R + 10} ${H} Z" fill="#A9687E" opacity=".8"/>
    <rect x="${L - 10}" y="${H}" width="${R - L + 20}" height="${1215 - H}" fill="url(#g-sea)"/>
    <rect x="${SUN.x - 150}" y="${H}" width="300" height="${1215 - H}" fill="url(#g-path)"/>`;
  // wave rows: long gentle sine strokes, closer rows lower, wider and brighter (three groups drift at their own speed)
  const rows = [[H + 9, 0.6, 1.2, 0], [H + 20, 0.7, 1.4, 0], [H + 34, 0.8, 1.7, 0], [H + 52, 1, 2, 1], [H + 76, 1.2, 2.4, 1], [H + 106, 1.5, 2.8, 1], [H + 144, 1.8, 3.2, 2], [H + 190, 2.2, 3.6, 2], [H + 246, 2.7, 4, 2], [H + 306, 3.2, 4.4, 2]];
  const grp = ["", "", ""];
  rows.forEach(([y, k, w, g], i) => {
    const wl = 70 * k, amp = 2.2 * k;
    let d = `M-240 ${y}`;
    for (let x = -240; x < 1340; x += wl) d += ` Q${x + wl / 4} ${y - amp} ${x + wl / 2} ${y} T${x + wl} ${y}`;
    grp[g] += `<path d="${d}" fill="none" stroke="#FFD7B0" stroke-opacity="${(0.12 + 0.03 * k).toFixed(2)}" stroke-width="${w}" stroke-linecap="round"/>`;
    grp[g] += `<path d="${d}" transform="translate(${wl * 0.37} ${amp * 2.6})" fill="none" stroke="#0E3440" stroke-opacity="${(0.12 + 0.02 * k).toFixed(2)}" stroke-width="${w * 1.2}" stroke-linecap="round"/>`;
  });
  grp.forEach((g, i) => { s += `<g id="wv${i}">${g}</g>`; });
  // the sun's glitter on the water: short bright dashes in a cone under the sun, in 3 groups that shimmer out of phase
  const gl = ["", "", ""];
  for (let i = 0; i < 120; i++) {
    const u = Math.pow(hash(i + 300), 1.4), y = H + 6 + u * 330, spread = 26 + u * 190;
    const x = SUN.x + (hash(i + 500) * 2 - 1) * spread, len = 8 + u * 34 + hash(i + 700) * 14, h = 2 + u * 3.5;
    gl[i % 3] += `<rect x="${(x - len / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${len.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h / 2).toFixed(1)}" fill="#FFEBC2" opacity="${(0.5 + 0.5 * hash(i + 900)).toFixed(2)}"/>`;
  }
  gl.forEach((g, i) => { s += `<g id="gl${i}">${g}</g>`; });
  s += `<g id="boat"><path d="M772 ${H - 1} L806 ${H - 1} L800 ${H + 5} L778 ${H + 5} Z" fill="#4E2F4C"/><path d="M790 ${H - 3} L790 ${H - 40} L808 ${H - 6} Z" fill="#5E3A58"/><path d="M788 ${H - 4} L788 ${H - 30} L774 ${H - 6} Z" fill="#6E4462"/></g>
    <g id="bird" opacity="0"><g id="birdw"><path d="M-22 0 Q-11 -9 0 0 Q11 -9 22 0" fill="none" stroke="#3A1E33" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
  // the balcony: terracotta tiles, a slim white iron railing in front of the sea
  s += `<rect x="${L - 10}" y="1160" width="${R - L + 20}" height="56" fill="url(#g-tile)"/>`;
  for (let k = 0; k < 13; k++) { const x0 = 540 + (k - 6) * 64, x1 = 540 + (k - 6) * 92; s += `<path d="M${x0} 1160 L${x1} 1216" stroke="#8E4632" stroke-opacity=".35" stroke-width="2"/>`; }
  s += `<path d="M${L - 10} 1186 H${R + 10}" stroke="#8E4632" stroke-opacity=".3" stroke-width="2"/>`;
  s += `<g id="rail"><rect x="${L - 10}" y="1004" width="${R - L + 20}" height="13" rx="5" fill="#F6EEE6"/><rect x="${L - 10}" y="1013" width="${R - L + 20}" height="4" fill="#B77A68" opacity=".5"/>
    <rect x="${L - 10}" y="1128" width="${R - L + 20}" height="9" rx="4" fill="#EFE3D8"/>`;
  for (let x = L + 10; x < R; x += 42) s += `<rect x="${x}" y="1015" width="6" height="146" fill="#F3E9E0"/><rect x="${x + 4}" y="1015" width="2" height="146" fill="#B77A68" opacity=".45"/>`;
  for (let x = L + 31; x < R - 10; x += 84) s += `<ellipse cx="${x}" cy="1072" rx="15" ry="26" fill="none" stroke="#F3E9E0" stroke-width="4"/>`;
  s += `</g></g>`;

  // ---- the opening's plaster jambs + the arch's reveal (the wall's thickness, lit by the sun) ----
  s += `<path d="M${L} 1215 V${SPR} A360 360 0 0 1 ${R} ${SPR} V1215" fill="none" stroke="url(#g-jamb)" stroke-width="30"/>
    <path d="M${L - 15} 1215 V${SPR} A375 375 0 0 1 ${R + 15} ${SPR} V1215" fill="none" stroke="#7A3A2A" stroke-opacity=".35" stroke-width="3"/>
    <rect x="${L - 40}" y="1212" width="${R - L + 80}" height="24" rx="4" fill="#EBC3A0"/><rect x="${L - 40}" y="1232" width="${R - L + 80}" height="8" fill="#6B3424" opacity=".4"/>`;

  // ---- the floor inside (terracotta, the railing's long shadows reaching in) ----
  s += `<path d="M-60 1236 H1140 V1440 H-60 Z" fill="url(#g-floor)"/>`;
  for (let k = 0; k < 15; k++) { const x0 = 540 + (k - 7) * 92, x1 = 540 + (k - 7) * 150; s += `<path d="M${x0} 1240 L${x1} 1440" stroke="#5E2A1C" stroke-opacity=".25" stroke-width="2"/>`; }
  s += `<path d="M-60 1290 H1140 M-60 1356 H1140" stroke="#5E2A1C" stroke-opacity=".2" stroke-width="2"/>`;
  s += `<path d="M300 1240 L780 1240 L1000 1440 L120 1440 Z" fill="#FFB27A" opacity=".2"/>`;
  for (let x = L + 10; x < R; x += 42) { const x1 = 540 + (x - 540) * 1.6; s += `<path d="M${x} 1240 L${x1 - 6} 1440 L${x1 + 6} 1440 L${x + 6} 1240 Z" fill="#5E2A1C" opacity=".12"/>`; }

  // ---- the sheer curtains (sway: #curtL / #curtR, rotated about the rod) ----
  const curtain = (id, x0, x1, dir) => {
    const w = x1 - x0, b = 1300;
    let hem = `M${x0} 128 L${x1} 128 `;
    hem += `C${x1 + dir * 10} 520 ${x1 + dir * 26} 900 ${x1 + dir * 44} ${b}`;
    for (let k = 0; k < 6; k++) { const xa = x1 + dir * 44 - (k + 0.5) * (w + 60) / 6 * (dir), xb = x1 + dir * 44 - (k + 1) * (w + 60) / 6 * (dir); hem += ` Q${xa.toFixed(0)} ${b + (k % 2 ? -14 : 14)} ${xb.toFixed(0)} ${b}`; }
    hem += ` C${x0 - dir * 20} 900 ${x0 - dir * 6} 520 ${x0} 128 Z`;
    return `<g id="${id}"><path d="${hem}" fill="url(#g-curt)"/><path d="${hem}" fill="#FFE9D2" opacity=".12"/></g>`;
  };
  s += curtain("curtL", 96, 318, -1) + curtain("curtR", 762, 984, 1);
  s += `<rect x="70" y="112" width="940" height="12" rx="6" fill="#B8874E"/><rect x="70" y="112" width="940" height="4" rx="2" fill="#FFE2B0" opacity=".5"/>
    <circle cx="70" cy="118" r="14" fill="#B8874E"/><circle cx="1010" cy="118" r="14" fill="#B8874E"/>`;

  // ---- the bed (the duvet over the legs; the foot of the bed towards the balcony) ----
  s += `<g id="duvet">
    <path d="M392 1920 L396 1500 C398 1440 420 1398 470 1384 C560 1366 760 1360 1140 1352 L1140 1920 Z" fill="url(#g-duvet)"/>
    <path d="M470 1384 C560 1366 760 1360 1140 1352 L1140 1404 C900 1410 700 1418 520 1430 C480 1420 466 1402 470 1384 Z" fill="#FFD3A8" opacity=".35"/>
    <ellipse cx="640" cy="1446" rx="110" ry="54" fill="url(#g-bump)"/><ellipse cx="822" cy="1438" rx="108" ry="52" fill="url(#g-bump)"/>
    <path d="M560 1488 C600 1508 680 1506 720 1490" fill="none" stroke="#B69E86" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
    <path d="M748 1480 C790 1498 860 1496 900 1478" fill="none" stroke="#B69E86" stroke-opacity=".3" stroke-width="6" stroke-linecap="round"/>
    <path d="M700 1520 C690 1640 650 1760 620 1920" fill="none" stroke="#B19A82" stroke-opacity=".28" stroke-width="26" stroke-linecap="round"/>
    <path d="M520 1560 C560 1660 560 1780 540 1920" fill="none" stroke="#FFF6EA" stroke-opacity=".35" stroke-width="30" stroke-linecap="round"/>
    <path d="M880 1520 C900 1640 940 1760 990 1920" fill="none" stroke="#FFF6EA" stroke-opacity=".3" stroke-width="34" stroke-linecap="round"/>
    <path d="M396 1760 C560 1700 820 1720 1140 1800 L1140 1920 L392 1920 Z" fill="#BCA58E" opacity=".35"/>
    <path d="M396 1500 C398 1440 420 1398 470 1384" fill="none" stroke="#FFE7CC" stroke-opacity=".6" stroke-width="5"/></g>`;

  // ---- the bedside table (left, close), the phone's shadow + its light on the wood, a glass of water, sunglasses ----
  s += `<path d="M-60 1178 L372 1178 L432 1304 L-60 1304 Z" fill="url(#g-top)"/>
    <path d="M-60 1178 L372 1178" stroke="#FFC28E" stroke-width="4" stroke-opacity=".75"/>
    <path d="M-60 1304 L432 1304 L432 1326 L-60 1326 Z" fill="#8A4B2E"/><path d="M-60 1304 L432 1304" stroke="#D88A5C" stroke-width="2.5" stroke-opacity=".7"/>
    <path d="M-60 1326 L432 1326 L432 1920 L-60 1920 Z" fill="url(#g-front)"/>
    <rect x="-20" y="1362" width="420" height="168" rx="10" fill="#552A18"/><rect x="-20" y="1362" width="420" height="4" fill="#9A5A38" opacity=".6"/>
    <rect x="160" y="1430" width="74" height="14" rx="7" fill="#C79A5E"/><rect x="160" y="1430" width="74" height="5" rx="3" fill="#F2D39C" opacity=".7"/>
    <path d="M432 1326 L432 1920" stroke="#2A140B" stroke-width="6" opacity=".5"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${-40 + i * 70} ${1192 + (i % 3) * 30} C${60 + i * 60} ${1196 + (i % 3) * 30} ${160 + i * 40} ${1188 + (i % 3) * 34} ${380} ${1200 + (i % 3) * 32}" fill="none" stroke="#5E2E19" stroke-opacity=".14" stroke-width="2"/>`;
  s += `<ellipse id="pglow" cx="${PHONE.x}" cy="${PHONE.y + 6}" rx="210" ry="84" fill="url(#g-pglow)" opacity="0" transform="translate(${PHONE.x} ${PHONE.y + 6}) scale(210 84) translate(${-PHONE.x} ${-PHONE.y - 6})" style="display:none"/>`;
  // (the glow and the shadow are drawn as plain transformed circles so the radial gradient stays round)
  s += `<g id="pglowg" opacity="0"><circle cx="0" cy="0" r="1" fill="url(#g-pglow)" transform="translate(${PHONE.x + 4} ${PHONE.y + 8}) scale(200 70) rotate(0)"/></g>`;
  s += `<g id="pshadow"><circle cx="0" cy="0" r="1" fill="url(#g-pshadow)" transform="translate(${PHONE.x + 14} ${PHONE.y + 16}) scale(150 52)"/></g>`;
  // a glass of water with a lemon slice
  s += `<g transform="translate(338 1212)"><ellipse cx="0" cy="8" rx="44" ry="11" fill="#1E0C05" opacity=".35"/>
      <path d="M-34 -140 L-28 0 C-20 8 20 8 28 0 L34 -140 Z" fill="#FFE8D0" opacity=".18"/>
      <path d="M-32 -96 L-28 0 C-20 8 20 8 28 0 L32 -96 Z" fill="#F7B07E" opacity=".35"/>
      <ellipse cx="0" cy="-96" rx="32" ry="7" fill="#FFD2A6" opacity=".55"/>
      <path d="M-34 -140 L-28 0 C-20 8 20 8 28 0 L34 -140 Z" fill="url(#g-glass)"/>
      <ellipse cx="0" cy="-140" rx="34" ry="8" fill="none" stroke="#FFF3E6" stroke-opacity=".7" stroke-width="2.5"/>
      <g transform="translate(4 -112) rotate(-18)"><circle cx="0" cy="0" r="17" fill="#F4D24A"/><circle cx="0" cy="0" r="13" fill="#FFF0A0"/><path d="M0 -12 V12 M-12 0 H12 M-8.5 -8.5 L8.5 8.5 M8.5 -8.5 L-8.5 8.5" stroke="#F4D24A" stroke-width="1.6"/></g>
      <path d="M-24 -130 L-20 -10" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/></g>`;
  // the sunset light falling on the room + a soft vignette (on top)
  s += `<path d="M${L} 560 L${R} 560 L1140 1920 L230 1920 Z" fill="#FFB27A" opacity=".07"/>
    <rect x="-60" y="-60" width="1200" height="2040" fill="url(#g-vig)"/>`;

  window.Room = { svg: s, PHONE, SUN, H };
})();
