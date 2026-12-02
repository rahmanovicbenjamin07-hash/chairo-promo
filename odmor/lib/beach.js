/* lib/beach.js — the POV beach (one SVG drawing, 1080×1920, flat illustration, bright midday): lying on a sunbed under a striped
   umbrella, looking past his own feet at the open sea; ships on the water, gulls and a sea eagle in the sky; the phone lies FACE
   DOWN on the towel beside his right leg (the phone itself is the 3D CSS object #rig in film.js; the towel only carries its shadow
   and the light leaking around it).

   Beach.svg (string) goes into #room-svg. Ids film.js animates (all seek-safe, baked from the scene clock):
     #clouds (x) · #ferry #sail #tanker (x) · #wv0 #wv1 #wv2 (x/y: far / mid / near wave rows) · #gl0 #gl1 #gl2 (opacity: glitter)
     · #foam0 #foam1 (y/opacity: the wash on the shore) · #gull0 #gull1 (+ #gull0w #gull1w wing beat) · #eagle (+ #eaglew)
     · #fringe (the umbrella's scallops sway) · #footL #footR (a small wiggle) · #pshadow #pglowg (the phone's shadow + its light)
     Beach.PHONE = where the phone lies (frame px). */
(function () {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const H = 800;                        // the horizon
  const SHORE = 1190;                   // where the water meets the sand
  const PHONE = { x: 830, y: 1640 };    // the phone on the towel (frame px)
  let s = `<defs>
    <linearGradient id="b-sky" x1="0" y1="0" x2="0" y2="${H}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#2E7CCB"/><stop offset=".45" stop-color="#5DA7E2"/><stop offset=".82" stop-color="#A8D5F1"/><stop offset="1" stop-color="#E2F2FA"/></linearGradient>
    <radialGradient id="b-sunglare" cx="930" cy="300" r="520" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".18" stop-color="#FFF7DC" stop-opacity=".7"/><stop offset=".5" stop-color="#FFF3D0" stop-opacity=".22"/><stop offset="1" stop-color="#FFF3D0" stop-opacity="0"/></radialGradient>
    <linearGradient id="b-sea" x1="0" y1="${H}" x2="0" y2="${SHORE}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#1D5E9C"/><stop offset=".25" stop-color="#2373B3"/><stop offset=".55" stop-color="#2597BC"/><stop offset=".82" stop-color="#43C1C6"/><stop offset="1" stop-color="#8FE0D4"/></linearGradient>
    <linearGradient id="b-haze" x1="0" y1="${H - 40}" x2="0" y2="${H + 60}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#E8F5FB" stop-opacity="0"/><stop offset=".45" stop-color="#E8F5FB" stop-opacity=".55"/><stop offset="1" stop-color="#E8F5FB" stop-opacity="0"/></linearGradient>
    <linearGradient id="b-sand" x1="0" y1="${SHORE}" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#F3DDB0"/><stop offset=".35" stop-color="#EFD19B"/><stop offset="1" stop-color="#E0B97F"/></linearGradient>
    <linearGradient id="b-wet" x1="0" y1="${SHORE - 6}" x2="0" y2="${SHORE + 70}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#B99567"/><stop offset="1" stop-color="#D9BC8C" stop-opacity="0"/></linearGradient>
    <linearGradient id="b-umb" x1="0" y1="0" x2="0" y2="330" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="b-skin" x1="0" y1="1300" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#E6AE86"/><stop offset="1" stop-color="#D2926A"/></linearGradient>
    <linearGradient id="b-skinside" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#B9774F" stop-opacity=".55"/><stop offset=".35" stop-color="#B9774F" stop-opacity="0"/><stop offset=".7" stop-color="#FFE2C8" stop-opacity="0"/><stop offset="1" stop-color="#FFE2C8" stop-opacity=".35"/></linearGradient>
    <radialGradient id="b-pglow" cx="0" cy="0" r="1"><stop offset="0" stop-color="#EAF2FF" stop-opacity=".9"/><stop offset=".5" stop-color="#D6E6FF" stop-opacity=".35"/><stop offset="1" stop-color="#D6E6FF" stop-opacity="0"/></radialGradient>
    <radialGradient id="b-pshadow" cx="0" cy="0" r="1"><stop offset="0" stop-color="#1C2A3A" stop-opacity=".38"/><stop offset=".55" stop-color="#1C2A3A" stop-opacity=".12"/><stop offset="1" stop-color="#1C2A3A" stop-opacity="0"/></radialGradient>
    <radialGradient id="b-vig" cx="540" cy="960" r="1180" gradientUnits="userSpaceOnUse"><stop offset=".6" stop-color="#0B2236" stop-opacity="0"/><stop offset="1" stop-color="#0B2236" stop-opacity=".35"/></radialGradient>
    <clipPath id="b-c-sky"><rect x="0" y="0" width="1080" height="${H}"/></clipPath>
    <clipPath id="b-c-sea"><rect x="-60" y="${H}" width="1200" height="${SHORE - H + 40}"/></clipPath>
  </defs>`;

  // ---- the sky: bright blue, the sun's glare in the top right, soft cumulus drifting ----
  s += `<rect x="-60" y="-60" width="1200" height="${H + 60}" fill="url(#b-sky)"/>
    <rect x="-60" y="-60" width="1200" height="${H + 60}" fill="url(#b-sunglare)"/>`;
  const cloud = (x, y, k, o) => {
    let p = "";
    const puffs = [[0, 0, 70], [62, -26, 58], [120, -8, 64], [176, 6, 46], [-52, 10, 44], [40, 22, 60], [110, 26, 52]];
    puffs.forEach(([dx, dy, r]) => { p += `<circle cx="${(x + dx * k).toFixed(0)}" cy="${(y + dy * k).toFixed(0)}" r="${(r * k).toFixed(0)}" fill="#FFFFFF"/>`; });
    p += `<rect x="${(x - 90 * k).toFixed(0)}" y="${(y + 20 * k).toFixed(0)}" width="${(300 * k).toFixed(0)}" height="${(42 * k).toFixed(0)}" rx="${(21 * k).toFixed(0)}" fill="#FFFFFF"/>`;
    p += `<path d="M${(x - 90 * k).toFixed(0)} ${(y + 50 * k).toFixed(0)} H${(x + 210 * k).toFixed(0)}" stroke="#C9DDEC" stroke-width="${(14 * k).toFixed(0)}" stroke-linecap="round" opacity=".7"/>`;
    return `<g opacity="${o}">${p}</g>`;
  };
  s += `<g id="clouds" clip-path="url(#b-c-sky)">${cloud(130, 470, 0.9, 0.92)}${cloud(700, 560, 0.62, 0.85)}${cloud(-40, 660, 0.5, 0.7)}${cloud(930, 680, 0.42, 0.65)}${cloud(430, 720, 0.3, 0.6)}</g>`;

  // ---- birds (in the sky): two gulls, one sea eagle soaring higher ----
  const gull = (id) => `<g id="${id}" opacity="0"><g id="${id}w"><path d="M-30 0 Q-16 -14 -2 -1 L0 2 L2 -1 Q16 -14 30 0" fill="none" stroke="#3E4A56" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-24 -3 Q-14 -10 -4 -2 M24 -3 Q14 -10 4 -2" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".55"/></g></g>`;
  s += gull("gull0") + gull("gull1");
  {
    // the eagle, seen from below: broad wings with fingered tips, a fanned tail, white head
    const wing = `M0 -6 C-18 -14 -46 -19 -70 -18 L-88 -24 L-82 -15 L-98 -18 L-87 -9 L-100 -8 L-86 -2 L-96 4 L-76 3 C-52 8 -28 8 -10 10 Z`;
    s += `<g id="eagle" opacity="0"><g id="eaglew">
        <path d="${wing}" fill="#3B2A20"/><path d="${wing}" transform="scale(-1 1)" fill="#3B2A20"/>
        <path d="M-60 -10 C-40 -12 -22 -9 -8 -4 M60 -10 C40 -12 22 -9 8 -4" stroke="#6B4D38" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M-9 8 L9 8 L15 30 Q0 35 -15 30 Z" fill="#F4F0E6"/>
        <ellipse cx="0" cy="2" rx="11" ry="20" fill="#3B2A20"/><circle cx="0" cy="-18" r="9" fill="#F4F0E6"/><path d="M-3 -26 L0 -32 L3 -26 Z" fill="#E9B23A"/></g></g>`;
  }

  // ---- the sea: far coast, haze on the horizon, wave rows, glitter under the sun, ships ----
  s += `<path d="M-60 ${H} L-60 ${H - 52} C10 ${H - 70} 70 ${H - 98} 150 ${H - 92} C220 ${H - 86} 260 ${H - 58} 330 ${H - 40} C380 ${H - 26} 420 ${H - 10} 470 ${H} Z" fill="#7FA7BE"/>
    <path d="M-60 ${H} L-60 ${H - 30} C40 ${H - 44} 120 ${H - 52} 200 ${H - 40} C260 ${H - 30} 320 ${H - 14} 380 ${H} Z" fill="#6C97B0"/>
    <path d="M820 ${H} C860 ${H - 22} 930 ${H - 34} 1000 ${H - 30} C1060 ${H - 26} 1100 ${H - 18} 1140 ${H - 12} L1140 ${H} Z" fill="#94B8CC"/>`;
  s += `<rect x="-60" y="${H}" width="1200" height="${SHORE - H + 40}" fill="url(#b-sea)"/>`;
  s += `<rect x="-60" y="${H - 40}" width="1200" height="100" fill="url(#b-haze)"/>`;
  // a band of light on the water towards the sun (right)
  s += `<path d="M760 ${H} L1000 ${H} L1140 ${SHORE} L520 ${SHORE} Z" fill="#E9FBFF" opacity=".12"/>`;
  {
    const rows = [[H + 10, 0.5, 1.2, 0], [H + 22, 0.6, 1.4, 0], [H + 38, 0.7, 1.6, 0], [H + 58, 0.9, 2, 1], [H + 84, 1.1, 2.4, 1], [H + 116, 1.4, 2.8, 1],
      [H + 156, 1.8, 3.2, 2], [H + 204, 2.2, 3.8, 2], [H + 262, 2.7, 4.4, 2], [H + 328, 3.3, 5, 2]];
    const grp = ["", "", ""];
    rows.forEach(([y, k, w, g]) => {
      const wl = 64 * k, amp = 2.4 * k;
      let d = `M-260 ${y}`;
      for (let x = -260; x < 1360; x += wl) d += ` Q${(x + wl / 4).toFixed(1)} ${(y - amp).toFixed(1)} ${(x + wl / 2).toFixed(1)} ${y} T${(x + wl).toFixed(1)} ${y}`;
      grp[g] += `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-opacity="${(0.16 + 0.03 * k).toFixed(2)}" stroke-width="${w}" stroke-linecap="round"/>`;
      grp[g] += `<path d="${d}" transform="translate(${(wl * 0.37).toFixed(1)} ${(amp * 2.4).toFixed(1)})" fill="none" stroke="#0D3E6E" stroke-opacity="${(0.12 + 0.02 * k).toFixed(2)}" stroke-width="${(w * 1.15).toFixed(1)}" stroke-linecap="round"/>`;
    });
    grp.forEach((g, i) => { s += `<g id="wv${i}" clip-path="url(#b-c-sea)">${g}</g>`; });
    const gl = ["", "", ""];
    for (let i = 0; i < 140; i++) {
      const u = Math.pow(hash(i + 300), 1.3), y = H + 8 + u * (SHORE - H - 40), spread = 40 + u * 260;
      const x = 900 + (hash(i + 500) * 2 - 1) * spread - u * 120, len = 6 + u * 30 + hash(i + 700) * 12, h = 2 + u * 3;
      gl[i % 3] += `<rect x="${(x - len / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${len.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h / 2).toFixed(1)}" fill="#FFFFFF" opacity="${(0.45 + 0.55 * hash(i + 900)).toFixed(2)}"/>`;
    }
    gl.forEach((g, i) => { s += `<g id="gl${i}">${g}</g>`; });
  }
  // ships: a white ferry far out on the horizon, a small tanker beyond it, a sailing boat closer in
  s += `<g id="tanker"><path d="M180 ${H - 1} L262 ${H - 1} L256 ${H + 4} L186 ${H + 4} Z" fill="#5A6E80"/><rect x="246" y="${H - 11}" width="12" height="10" fill="#6F8496"/><rect x="194" y="${H - 6}" width="44" height="5" fill="#8C6A5A"/></g>`;
  s += `<g id="ferry">
      <path d="M560 ${H + 2} L748 ${H + 2} L738 ${H + 16} L574 ${H + 16} Z" fill="#F6F8FA"/><path d="M566 ${H + 10} L744 ${H + 10} L740 ${H + 16} L572 ${H + 16} Z" fill="#2F5F8F"/>
      <path d="M584 ${H - 10} L724 ${H - 10} L716 ${H + 2} L590 ${H + 2} Z" fill="#FFFFFF"/><path d="M604 ${H - 20} L700 ${H - 20} L694 ${H - 10} L608 ${H - 10} Z" fill="#EEF2F6"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${592 + i * 10.5}" y="${H - 6}" width="5" height="3" fill="#4F7DA6"/>`).join("")}
      <rect x="664" y="${H - 34}" width="14" height="15" rx="2" fill="#2F5F8F"/><rect x="664" y="${H - 34}" width="14" height="4" fill="#D64B3A"/>
      <path d="M560 ${H + 17} L752 ${H + 17}" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="2"/></g>`;
  s += `<g id="sail">
      <path d="M262 ${H + 112} L330 ${H + 112} L322 ${H + 124} L272 ${H + 124} Z" fill="#FFFFFF"/><path d="M266 ${H + 120} L326 ${H + 120}" stroke="#2F5F8F" stroke-width="3"/>
      <path d="M296 ${H + 110} L296 ${H + 20} L336 ${H + 106} Z" fill="#FFFFFF"/><path d="M292 ${H + 108} L292 ${H + 36} L262 ${H + 104} Z" fill="#F3F6F9"/>
      <path d="M296 ${H + 20} L296 ${H + 112}" stroke="#8A96A2" stroke-width="2"/>
      <path d="M258 ${H + 128} Q296 ${H + 134} 336 ${H + 128}" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;

  // ---- the shore: wet sand, the foam washing in and out ----
  s += `<rect x="-60" y="${SHORE - 4}" width="1200" height="${1920 - SHORE + 64}" fill="url(#b-sand)"/>
    <rect x="-60" y="${SHORE - 4}" width="1200" height="74" fill="url(#b-wet)"/>`;
  const foam = (id, y, a, o) => {
    let d = `M-80 ${y}`;
    for (let x = -80; x < 1180; x += 90) d += ` Q${x + 45} ${y + (hash(x + a) * 2 - 1) * 9 + 6} ${x + 90} ${y + (hash(x + a + 1) * 2 - 1) * 5}`;
    return `<g id="${id}" opacity="${o}"><path d="${d} L1180 ${y - 40} L-80 ${y - 40} Z" fill="#BFEDE6" opacity=".55"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/></g>`;
  };
  s += foam("foam1", SHORE + 18, 3, 0.7) + foam("foam0", SHORE + 6, 1, 0.95);
  // sand texture: small specks + a few soft ripples
  for (let i = 0; i < 160; i++) {
    const y = SHORE + 60 + Math.pow(hash(i + 40), 0.8) * (1920 - SHORE - 60), x = hash(i + 80) * 1080, r = 1 + (y - SHORE) / 700 * 2.2 * hash(i + 120);
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${hash(i + 7) > 0.5 ? "#C79B62" : "#FFF3DA"}" opacity=".5"/>`;
  }
  for (let i = 0; i < 9; i++) { const y = SHORE + 110 + i * 70 + hash(i) * 20; s += `<path d="M${-40 + hash(i + 3) * 200} ${y} C${300} ${y - 10} ${700} ${y + 12} ${1120} ${y - 4}" stroke="#C99E66" stroke-opacity=".16" stroke-width="${3 + i * 0.6}" fill="none"/>`; }
  // a coconut drink on the sand (right) and a straw hat (left)
  s += `<g transform="translate(990 1372)"><ellipse cx="0" cy="34" rx="44" ry="12" fill="#7A5A3A" opacity=".3"/>
      <circle cx="0" cy="0" r="38" fill="#6E4A2C"/><path d="M-30 -18 Q0 -34 30 -18" stroke="#8C6440" stroke-width="5" fill="none"/>
      <ellipse cx="0" cy="-22" rx="27" ry="9" fill="#F8F1E2"/><path d="M4 -24 L34 -92" stroke="#E8526A" stroke-width="6" stroke-linecap="round"/>
      <path d="M-14 -26 L-22 -84" stroke="#B88A50" stroke-width="3"/><path d="M-62 -92 Q-22 -118 18 -90 Z" fill="#F2B33D"/><path d="M-22 -104 L-22 -84" stroke="#B88A50" stroke-width="3"/></g>`;
  s += `<g transform="translate(110 1430) rotate(-8)"><ellipse cx="0" cy="18" rx="120" ry="22" fill="#7A5A3A" opacity=".22"/>
      <ellipse cx="0" cy="0" rx="118" ry="40" fill="#E8C779"/><ellipse cx="0" cy="-8" rx="66" ry="28" fill="#D9B262"/><ellipse cx="0" cy="-12" rx="54" ry="20" fill="#E9C97C"/>
      <path d="M-64 -2 Q0 14 64 -2" stroke="#2E5E8E" stroke-width="9" fill="none"/>
      <path d="M-100 8 Q0 34 100 8" stroke="#C9A25A" stroke-width="2" fill="none" opacity=".7"/></g>`;

  // ---- the sunbed + towel (under him), his legs and feet ----
  // the sunbed frame (white wood) peeks out on both sides of the towel
  s += `<path d="M84 1920 L276 1300 L824 1300 L1030 1920 Z" fill="#F4F1EA"/><path d="M84 1920 L276 1300" stroke="#C9C3B6" stroke-width="10"/><path d="M1030 1920 L824 1300" stroke="#C9C3B6" stroke-width="10"/>
    <path d="M276 1300 L824 1300 L830 1318 L270 1318 Z" fill="#D9D3C6"/>`;
  {
    // the towel: stripes running along the bed, converging with the perspective
    const TB = [110, 1004], TT = [296, 804], NS = 13, cols = ["#2E7CB8", "#F6F2E7", "#F06A4A", "#F6F2E7"];
    for (let i = 0; i < NS; i++) {
      const a = i / NS, b = (i + 1) / NS;
      const xb0 = TB[0] + (TB[1] - TB[0]) * a, xb1 = TB[0] + (TB[1] - TB[0]) * b, xt0 = TT[0] + (TT[1] - TT[0]) * a, xt1 = TT[0] + (TT[1] - TT[0]) * b;
      s += `<path d="M${xb0.toFixed(1)} 1920 L${xt0.toFixed(1)} 1316 L${xt1.toFixed(1)} 1316 L${xb1.toFixed(1)} 1920 Z" fill="${cols[i % 4]}"/>`;
    }
    s += `<path d="M296 1316 L804 1316 L800 1334 L300 1334 Z" fill="#FFFFFF" opacity=".55"/>
      <path d="M${TB[0]} 1920 L${TT[0]} 1316 M${TB[1]} 1920 L${TT[1]} 1316" stroke="#1C2A3A" stroke-opacity=".18" stroke-width="4"/>
      <path d="M110 1920 L296 1316 L804 1316 L1004 1920 Z" fill="#0B2236" opacity=".08"/>`;
  }
  // the legs: from the hips (bottom) to the ankles, converging with the perspective; feet up, toes pointing at the sea
  const leg = (cx0, cx1, side) => {
    // centre line from (cx0, 1920) to (cx1, 1430); half widths: thigh 118, knee 66, calf 62, ankle 30
    const at = (y) => cx0 + (cx1 - cx0) * (1920 - y) / 490;
    const hw = [[1920, 118], [1800, 98], [1700, 70], [1650, 64], [1590, 66], [1520, 52], [1460, 34], [1430, 30]];
    const L = hw.map(([y, w]) => `${(at(y) - w).toFixed(1)} ${y}`), R = hw.map(([y, w]) => `${(at(y) + w).toFixed(1)} ${y}`).reverse();
    const d = `M${L[0]} C${L.slice(1, 4).join(" ")} S${L.slice(4, 6).join(" ")} S${L[6]} ${L[7]} L${R[0]} C${R.slice(1, 4).join(" ")} S${R.slice(4, 6).join(" ")} S${R[6]} ${R[7]} Z`;
    const k = at(1665);
    return `<path d="${d}" fill="url(#b-skin)"/><path d="${d}" fill="url(#b-skinside)"/>
      <path d="M${(k - 24).toFixed(1)} 1668 Q${k.toFixed(1)} 1652 ${(k + 24).toFixed(1)} 1668" stroke="#B9774F" stroke-opacity=".45" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M${(at(1600) + side * 40).toFixed(1)} 1600 Q${(at(1520) + side * 34).toFixed(1)} 1520 ${(at(1460) + side * 22).toFixed(1)} 1462" stroke="#FFE2C8" stroke-opacity=".35" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  };
  const foot = (id, ax, side) => {
    // the top of the foot, standing up from the ankle (ax, 1446), toes at the top, tilted outward; drawn for the right foot and
    // mirrored for the left (the big toe is always on the inside). #footL / #footR (inner group) wiggle about the ankle.
    const toes = [[-24, 0, 13], [-6, -4, 11], [10, -2, 10], [24, 2, 9], [35, 8, 8]];
    return `<g transform="translate(${ax} 1446) rotate(${side * 9})"><g id="${id}"><g transform="scale(${side} 1)">
      <path d="M-30 6 C-40 -30 -44 -70 -36 -100 C-30 -116 -16 -124 2 -124 C24 -124 44 -114 46 -96 C48 -70 42 -30 30 6 Z" fill="#E6AE86"/>
      <path d="M30 4 C40 -30 44 -70 40 -98" stroke="#C98A62" stroke-opacity=".45" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-14 -12 C-18 -44 -16 -80 -8 -104" stroke="#FFE2C8" stroke-opacity=".45" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${toes.map(([dx, dy, r]) => `<circle cx="${dx}" cy="${-120 + dy}" r="${r}" fill="#E9B48C"/><circle cx="${dx - 2}" cy="${-123 + dy}" r="${(r * 0.45).toFixed(1)}" fill="#F6CDB0" opacity=".8"/>`).join("")}
    </g></g></g>`;
  };
  s += leg(338, 436, -1) + leg(648, 610, 1);
  s += foot("footL", 434, -1) + foot("footR", 612, 1);
  // the swim shorts across the bottom (coral, white palm leaves)
  s += `<path d="M170 1920 C180 1850 200 1790 236 1768 C300 1790 380 1800 450 1786 C490 1798 560 1800 600 1786 C660 1800 760 1792 840 1770 C880 1800 900 1860 906 1920 Z" fill="#F06A4A"/>
    <path d="M236 1768 C300 1790 380 1800 450 1786 C490 1798 560 1800 600 1786 C660 1800 760 1792 840 1770" stroke="#C94C33" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M505 1800 L500 1920" stroke="#C94C33" stroke-width="6" stroke-opacity=".6"/>`;
  for (let i = 0; i < 9; i++) {
    const x = 230 + hash(i + 11) * 640, y = 1820 + hash(i + 31) * 80, r = -40 + hash(i + 51) * 80;
    s += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)})" opacity=".85"><path d="M0 0 Q14 -16 30 -4 Q14 -6 0 0 Z M0 0 Q-6 -20 6 -34 Q4 -16 0 0 Z M0 0 Q-20 -12 -30 2 Q-14 -2 0 0 Z" fill="#FFF4E6"/></g>`;
  }

  // ---- the umbrella above (seen from under it): striped panels, a scalloped rim that sways in the breeze ----
  {
    const VP = { x: 540, y: -520 }, NP = 9, x0 = -140, x1 = 1220;
    const rim = (x) => 196 + Math.pow((x - 540) / 680, 2) * 150;   // the rim's curve (higher in the middle)
    let panels = "";
    for (let i = 0; i < NP; i++) {
      const a = x0 + (x1 - x0) * i / NP, b = x0 + (x1 - x0) * (i + 1) / NP;
      panels += `<path d="M${VP.x} ${VP.y} L${a.toFixed(1)} ${rim(a).toFixed(1)} Q${((a + b) / 2).toFixed(1)} ${(rim((a + b) / 2) + 34).toFixed(1)} ${b.toFixed(1)} ${rim(b).toFixed(1)} Z" fill="${i % 2 ? "#F4EEE2" : "#2A8C9A"}"/>`;
    }
    let fringe = "";
    for (let i = 0; i < NP; i++) {
      const a = x0 + (x1 - x0) * i / NP, b = x0 + (x1 - x0) * (i + 1) / NP;
      for (let j = 0; j < 7; j++) { const x = a + (b - a) * (j + 0.5) / 7, y = rim(x) + 34 * Math.sin(Math.PI * (j + 0.5) / 7) - 6; fringe += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l0 22" stroke="${i % 2 ? "#E9DFCB" : "#1F6E79"}" stroke-width="5" stroke-linecap="round"/>`; }
    }
    s += `<g id="umb">${panels}<rect x="-60" y="-60" width="1200" height="420" fill="url(#b-umb)"/>
      <path d="M${VP.x} ${VP.y} L${VP.x} 120" stroke="#FFFFFF" stroke-opacity=".12" stroke-width="6"/><g id="fringe">${fringe}</g></g>`;
  }
  // a soft vignette on top
  s += `<rect x="-60" y="-60" width="1200" height="2040" fill="url(#b-vig)"/>`;

  window.Beach = { svg: s, PHONE, H, SHORE };
})();
