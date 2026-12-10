/* lib/sets.js — the drawn props of "Dijaspora stiže · crtano", in the flat ulica language of lib/world.js: solid fills, one
   soft shade (rgba black / white), no outlines, matte, no glow. Every function returns an HTML string; positions are layer px.
   Palette: snow #F4F7F9 / shade #DCE5EC, matte red #C8423B / #A8352F, green #2E7D57 / #1E5E40, gold #D9B45E, cream #F3ECDD,
   navy #24345A, charcoal #3A3F44. */
(function () {
  const C = { snow: "#F4F7F9", snowS: "#DCE5EC", red: "#C8423B", redD: "#A8352F", green: "#2E7D57", greenD: "#1E5E40", gold: "#D9B45E",
    cream: "#F3ECDD", navy: "#24345A", char: "#3A3F44", glass: "#9FBCCD", glassD: "#7E9DB1", wood: "#8A5A3B" };
  const svg = (w, h, vb, body) => `<svg width="${w}" height="${h}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" overflow="visible">${body}</svg>`;
  /* a positioned box in a layer: x, y = its top-left; s = scale; extra = more inline style */
  const box = (x, y, w, h, html, o = {}) => `<div ${o.id ? `id="${o.id}" ` : ""}class="pp${o.cls ? " " + o.cls : ""}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${o.z != null ? `z-index:${o.z};` : ""}${o.st || ""}">${html}</div>`;
  const shadow = (cx, cy, rx, ry = 12, a = 0.2) => `<div class="pp" style="left:${cx - rx}px;top:${cy - ry}px;width:${rx * 2}px;height:${ry * 2}px;border-radius:50%;background:radial-gradient(closest-side, rgba(40,50,60,${a}), rgba(40,50,60,${a * 0.6}) 60%, rgba(40,50,60,0))"></div>`;

  /* ---------- a car seen from behind (viewBox 400 × 260): plate with the EU band + country code, tail lights, snow on the roof,
     a little exhaust puff (class "exh", animated by the film) ---------- */
  function carRear(x, y, w, col, cc, plate, o = {}) {
    const h = w * 0.65, dk = "rgba(0,0,0,.18)";
    const body = `
      <path d="M44 120 Q50 70 96 62 L304 62 Q350 70 356 120 L372 150 Q380 160 380 176 L380 222 Q380 236 364 236 L36 236 Q20 236 20 222 L20 176 Q20 160 28 150Z" fill="${col}"/>
      <path d="M96 66 L304 66 Q330 70 340 118 L60 118 Q70 70 96 66Z" fill="#3E5266"/><path d="M110 74 L170 74 L130 114 L78 114Z" fill="rgba(255,255,255,.13)"/>
      <path d="M60 12 Q66 -2 120 -4 L280 -4 Q334 -2 340 12 Q340 30 300 30 L100 30 Q60 30 60 12Z" fill="${C.snow}"/><path d="M84 30 L316 30 L304 62 L96 62Z" fill="${col}"/><path d="M84 30 L316 30 L312 40 L88 40Z" fill="rgba(0,0,0,.08)"/>
      <path d="M70 6 Q120 -10 200 -8 Q280 -10 330 6 Q330 22 200 20 Q70 22 70 6Z" fill="${C.snow}"/><path d="M80 18 Q200 30 320 18" stroke="${C.snowS}" stroke-width="5" fill="none"/>
      <path d="M20 150 L380 150 L380 176 L20 176Z" fill="${dk}"/>
      <rect x="28" y="130" width="78" height="30" rx="10" fill="#D23A36"/><rect x="34" y="136" width="30" height="18" rx="6" fill="#E8735E"/>
      <rect x="294" y="130" width="78" height="30" rx="10" fill="#D23A36"/><rect x="336" y="136" width="30" height="18" rx="6" fill="#E8735E"/>
      <rect x="26" y="206" width="348" height="30" rx="12" fill="${C.char}"/>
      <rect x="40" y="236" width="56" height="22" rx="6" fill="#1F2326"/><rect x="304" y="236" width="56" height="22" rx="6" fill="#1F2326"/>
      <rect x="70" y="226" width="26" height="12" rx="4" fill="#6E777D"/>
      <rect x="118" y="160" width="164" height="44" rx="6" fill="#F7F7F2"/><rect x="118" y="160" width="164" height="44" rx="6" fill="none" stroke="#2A2D30" stroke-width="3"/>
      <rect x="120" y="162" width="28" height="40" rx="3" fill="#1F4FA8"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<circle cx="${134 + 7 * Math.cos(k * 0.785)}" cy="${173 + 7 * Math.sin(k * 0.785)}" r="1.6" fill="#F2C94C"/>`).join("")}
      <text x="134" y="198" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="13" fill="#fff">${cc}</text>
      <text x="216" y="192" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="${plate.length > 10 ? 22 : 25}" letter-spacing="-.4" fill="#16181A">${plate}</text>
      ${o.box ? `<rect x="120" y="-44" width="160" height="42" rx="14" fill="${C.char}"/><rect x="120" y="-50" width="160" height="12" rx="6" fill="${C.snow}"/>` : ""}
      ${o.bags ? `<rect x="88" y="-40" width="92" height="40" rx="8" fill="#7A5A3A"/><rect x="190" y="-34" width="110" height="34" rx="8" fill="#4E6B8C"/><rect x="88" y="-46" width="212" height="10" rx="5" fill="${C.snow}"/>` : ""}`;
    const exh = `<div class="exh" style="position:absolute;left:${w * 0.13}px;top:${h * 0.86}px;width:${w * 0.3}px;height:${w * 0.18}px;transform-origin:20% 80%;opacity:0">${svg(w * 0.3, w * 0.18, "0 0 120 72", `<g fill="#E9EEF2"><circle cx="24" cy="54" r="16"/><circle cx="50" cy="40" r="22"/><circle cx="84" cy="30" r="26"/><circle cx="62" cy="58" r="14"/></g>`)}</div>`;
    return shadow(x + w / 2, y + h * 0.97, w * 0.56, w * 0.05, 0.3) + box(x, y, w, h, svg(w, h, "0 0 400 260", body) + exh, o);
  }

  /* ---------- a car in profile (viewBox 420 × 170), facing right unless o.left ---------- */
  function carSide(x, y, w, col, o = {}) {
    const h = w * 0.405;
    const body = `<g ${o.left ? 'transform="translate(420 0) scale(-1 1)"' : ""}>
      <path d="M14 116 Q12 84 40 80 L104 74 L150 30 Q160 22 178 22 L292 22 Q312 22 326 36 L360 74 L392 80 Q410 86 410 110 L410 128 Q410 138 398 138 L22 138 Q14 138 14 128Z" fill="${col}"/>
      <path d="M160 34 L222 34 L222 74 L122 74Z" fill="#3E5266"/><path d="M232 34 L290 34 Q304 34 314 46 L340 74 L232 74Z" fill="#3E5266"/><path d="M176 38 L196 38 L162 70 L146 70Z" fill="rgba(255,255,255,.14)"/>
      <path d="M150 26 Q160 10 190 10 L290 10 Q316 12 326 30 Q300 22 220 22 Q170 22 150 26Z" fill="${C.snow}"/>
      <rect x="398" y="88" width="14" height="16" rx="5" fill="#F2E3B0"/><rect x="10" y="88" width="12" height="16" rx="5" fill="#D23A36"/>
      <path d="M14 112 L410 112 L410 124 L14 124Z" fill="rgba(0,0,0,.14)"/><path d="M226 80 V128" stroke="rgba(0,0,0,.16)" stroke-width="3"/>
      <rect x="250" y="88" width="20" height="5" rx="2" fill="rgba(0,0,0,.25)"/><rect x="150" y="88" width="20" height="5" rx="2" fill="rgba(0,0,0,.25)"/>
      <circle cx="96" cy="136" r="34" fill="#1F2326"/><circle cx="96" cy="136" r="16" fill="#9AA3A8"/><circle cx="330" cy="136" r="34" fill="#1F2326"/><circle cx="330" cy="136" r="16" fill="#9AA3A8"/></g>`;
    return shadow(x + w / 2, y + h * 0.99, w * 0.5, w * 0.035, 0.3) + box(x, y, w, h, svg(w, h, "0 0 420 170", body), o);
  }

  /* ---------- a rolling suitcase (viewBox 100 × 150) ---------- */
  const suitcase = (x, y, s, col, o = {}) => shadow(x + 50 * s, y + 148 * s, 46 * s, 7 * s, 0.22) + box(x, y, 100 * s, 150 * s, svg(100 * s, 150 * s, "0 0 100 150", `
    <path d="M36 0 H64 V34 H58 V6 H42 V34 H36Z" fill="#5E676D"/><rect x="8" y="30" width="84" height="108" rx="14" fill="${col}"/>
    ${[30, 50, 70].map((x) => `<rect x="${x}" y="36" width="5" height="96" rx="2" fill="rgba(0,0,0,.14)"/>`).join("")}<rect x="8" y="30" width="84" height="16" rx="8" fill="rgba(255,255,255,.18)"/>
    <circle cx="22" cy="142" r="7" fill="#1F2326"/><circle cx="78" cy="142" r="7" fill="#1F2326"/><rect x="62" y="58" width="22" height="16" rx="3" fill="#F3ECDD"/>`), o);
  /* a duffel bag */
  const duffel = (x, y, s, col) => shadow(x + 60 * s, y + 66 * s, 56 * s, 6 * s, 0.2) + box(x, y, 120 * s, 70 * s, svg(120 * s, 70 * s, "0 0 120 70", `<path d="M30 20 Q60 -6 90 20" stroke="#3A3F44" stroke-width="6" fill="none"/><rect x="4" y="18" width="112" height="50" rx="24" fill="${col}"/><path d="M14 34 H106" stroke="rgba(0,0,0,.16)" stroke-width="4"/><rect x="50" y="28" width="20" height="10" rx="3" fill="#D9B45E"/>`));

  /* ---------- a street lamp (viewBox 120 × 900); fg = drawn big in a near layer ---------- */
  const lamp = (x, y, h, o = {}) => box(x, y, h * 0.133, h, svg(h * 0.133, h, "0 0 120 900", `<rect x="52" y="40" width="16" height="860" fill="#5E676D"/><rect x="52" y="40" width="6" height="860" fill="rgba(255,255,255,.12)"/>
    <path d="M60 46 Q60 10 92 10 L110 10" stroke="#5E676D" stroke-width="10" fill="none"/><path d="M84 6 L118 6 L112 30 L90 30Z" fill="#3A3F44"/><rect x="84" y="-2" width="36" height="10" rx="5" fill="${C.snow}"/>
    <rect x="40" y="860" width="40" height="40" fill="#4A5258"/><rect x="46" y="560" width="28" height="10" rx="3" fill="#4A5258"/>`), o);

  /* ---------- far hills with snow (a Sarajevo valley), houses as small blocks ---------- */
  function hills(x, y, w, h) {
    let houses = "";
    for (let k = 0; k < 60; k++) { const hx = (k * 137) % w, hy = h * 0.42 + ((k * 53) % 90); houses += `<rect x="${hx}" y="${hy}" width="18" height="14" fill="${k % 3 ? "#E9E2D2" : "#D9CDB8"}"/><path d="M${hx - 3} ${hy} L${hx + 9} ${hy - 9} L${hx + 21} ${hy}Z" fill="${k % 2 ? "#B9564C" : "#C96A5D"}"/><path d="M${hx - 3} ${hy} L${hx + 9} ${hy - 9} L${hx + 21} ${hy} Z" fill="${C.snow}" opacity=".7"/>`; }
    return box(x, y, w, h, svg(w, h, `0 0 ${w} ${h}`, `
      <path d="M0 ${h * 0.5} Q${w * 0.12} ${h * 0.1} ${w * 0.25} ${h * 0.32} Q${w * 0.38} ${h * 0.02} ${w * 0.52} ${h * 0.28} Q${w * 0.66} ${h * 0.06} ${w * 0.8} ${h * 0.3} Q${w * 0.92} ${h * 0.14} ${w} ${h * 0.36} L${w} ${h} L0 ${h}Z" fill="#B7C9D6"/>
      <path d="M0 ${h * 0.5} Q${w * 0.12} ${h * 0.1} ${w * 0.25} ${h * 0.32} Q${w * 0.38} ${h * 0.02} ${w * 0.52} ${h * 0.28} Q${w * 0.66} ${h * 0.06} ${w * 0.8} ${h * 0.3} Q${w * 0.92} ${h * 0.14} ${w} ${h * 0.36} L${w} ${h * 0.44} Q${w * 0.8} ${h * 0.36} ${w * 0.6} ${h * 0.42} Q${w * 0.3} ${h * 0.34} 0 ${h * 0.58}Z" fill="#EEF3F7"/>
      <path d="M0 ${h * 0.62} Q${w * 0.3} ${h * 0.44} ${w * 0.55} ${h * 0.56} Q${w * 0.8} ${h * 0.46} ${w} ${h * 0.58} L${w} ${h} L0 ${h}Z" fill="#CBD8E2"/>${houses}`));
  }

  /* ---------- a row of apartment facades (viewBox w × h): cream / ochre / brick, snow on every ledge, a few balconies ---------- */
  const FC = [["#EFE3CC", "#E0D2B6"], ["#E7C9A0", "#D6B68A"], ["#D98E73", "#C67B61"], ["#E9E4D8", "#D9D2C2"], ["#C9D6C8", "#B6C6B5"]];
  function facades(x, y, w, h, seed = 0, o = {}) {
    let b = "", cx = 0, k = seed;
    while (cx < w) {
      const bw = 300 + ((k * 97) % 160), [c1, c2] = FC[k % FC.length], top = 40 + ((k * 61) % 140);
      b += `<rect x="${cx}" y="${top}" width="${bw}" height="${h - top}" fill="${c1}"/><rect x="${cx + bw - 26}" y="${top}" width="26" height="${h - top}" fill="${c2}"/>`;
      b += `<path d="M${cx - 8} ${top} L${cx + bw / 2} ${top - 70} L${cx + bw + 8} ${top}Z" fill="${k % 2 ? "#B9564C" : "#9E4A41"}"/><path d="M${cx - 8} ${top} L${cx + bw / 2} ${top - 70} L${cx + bw + 8} ${top} L${cx + bw - 10} ${top - 8} L${cx + bw / 2} ${top - 58} L${cx + 10} ${top - 8}Z" fill="${C.snow}"/>`;
      if (o.night) b += `<rect x="${cx - 10}" y="${top - 72}" width="${bw + 20}" height="${h - top + 72}" fill="#141C3C" opacity=".55"/>`;
      for (let r = 0; top + 60 + r * 150 < h - 120; r++) for (let c = 0; 40 + c * 92 < bw - 60; c++) {
        const wx = cx + 40 + c * 92, wy = top + 60 + r * 150, lit = o.night ? ((r * 5 + c * 3 + k) % 4 !== 0) : false;
        b += `<rect x="${wx - 6}" y="${wy - 6}" width="64" height="94" fill="${c2}"/><rect x="${wx}" y="${wy}" width="52" height="82" fill="${lit ? "#F2D98B" : o.night ? "#33405A" : "#9DB9CB"}"/><path d="M${wx + 26} ${wy} V${wy + 82}" stroke="${c1}" stroke-width="4"/>${o.night ? "" : `<path d="M${wx + 6} ${wy + 70} L${wx + 22} ${wy + 8}" stroke="rgba(255,255,255,.35)" stroke-width="4"/>`}<rect x="${wx - 8}" y="${wy + 82}" width="68" height="10" fill="${C.snow}"/>`;
        if ((r + c + k) % 5 === 1) b += `<rect x="${wx - 14}" y="${wy + 56}" width="80" height="30" fill="none" stroke="#5E676D" stroke-width="4"/><rect x="${wx - 16}" y="${wy + 50}" width="84" height="8" rx="4" fill="${C.snow}"/>`;
      }
      cx += bw; k++;
    }
    return box(x, y, w, h, svg(w, h, `0 -80 ${w} ${h + 80}`, b));
  }

  /* ---------- LEO'S BARBERSHOP, the shop front (viewBox 1000 × 900; the pavement line = y 900) ----------
     ids (prefix p): pSign, pDoorSign (the OTVORENO/ZATVORENO card, two faces pOpen / pShut), pDoor (the door leaf), pKey, pPole
     (the pole's stripes), pBulbs (string lights), pSticker (the Chairo sticker, this year), pGlass (the door glass, faces go behind) */
  function shop(x, y, s, p, o = {}) {
    const bulbs = Array.from({ length: 22 }, (_, k) => `<circle cx="${70 + k * 40}" cy="${312 + (k % 2) * 10}" r="9" fill="${["#D9363E", "#E8B84A", "#2E9E5B", "#F3ECDD"][k % 4]}"/>`).join("");
    const night = !!o.night;
    const glass = night ? "#E8C98A" : C.glass, glassD = night ? "#D3AE6C" : C.glassD;
    const body = `
      <rect x="0" y="0" width="1000" height="900" fill="${night ? "#8E4A42" : "#E8D9C0"}"/>
      ${Array.from({ length: 18 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<rect x="${c * 80 + (r % 2) * 40 - 20}" y="${r * 50}" width="76" height="46" fill="${night ? "rgba(0,0,0,.08)" : "rgba(160,120,80,.08)"}"/>`).join("")).join("")}
      <rect x="20" y="60" width="960" height="210" rx="16" fill="${C.greenD}"/><rect x="32" y="72" width="936" height="186" rx="10" fill="none" stroke="${C.gold}" stroke-width="7"/>
      <text id="${p}Sign" x="500" y="198" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="84" textLength="820" lengthAdjust="spacingAndGlyphs" fill="#F3E6C4">${o.sign || "LEO'S BARBERSHOP"}</text>
      <path d="M24 56 Q60 34 120 48 Q200 30 280 50 Q380 30 480 52 Q580 30 680 50 Q780 32 880 50 Q940 36 978 56 L978 66 L24 66Z" fill="${C.snow}"/>
      <path d="M0 280 L1000 280 L1000 330 L0 330Z" fill="${C.redD}"/>${Array.from({ length: 10 }, (_, k) => `<path d="M${k * 100} 280 L${k * 100 + 50} 280 L${k * 100 + 50} 330 L${k * 100} 330Z" fill="#F3ECDD"/>`).join("")}
      ${Array.from({ length: 20 }, (_, k) => `<path d="M${k * 50} 330 Q${k * 50 + 25} 356 ${k * 50 + 50} 330Z" fill="${k % 2 ? C.redD : "#F3ECDD"}"/>`).join("")}
      <path d="M-6 280 Q100 262 220 274 Q360 260 500 274 Q640 260 780 274 Q900 262 1006 280 L1006 288 L-6 288Z" fill="${C.snow}"/>
      <path d="M60 300 Q500 340 940 300" stroke="#3A3F44" stroke-width="3" fill="none"/><g id="${p}Bulbs">${bulbs}</g>
      <rect x="40" y="370" width="520" height="440" fill="${C.greenD}"/><rect x="58" y="388" width="484" height="404" fill="${glass}"/>
      <g opacity="${night ? 0.9 : 1}"><g transform="translate(-20 0)"><path d="M300 792 L300 520 Q300 430 380 430 Q460 430 460 520 L460 792Z" fill="${night ? "#C99A55" : "#B7CCD8"}"/><path d="M318 790 L318 524 Q318 450 380 450 Q442 450 442 524 L442 790Z" fill="${night ? "#F0D9A2" : "#DCE8EF"}"/>
      <rect x="350" y="640" width="64" height="90" rx="12" fill="${C.redD}"/><rect x="340" y="610" width="84" height="40" rx="14" fill="${C.red}"/><rect x="376" y="730" width="12" height="50" fill="#5E676D"/><rect x="350" y="776" width="64" height="12" rx="6" fill="#5E676D"/></g>
      <rect x="92" y="440" width="170" height="210" rx="8" fill="#2B2F2C"/><rect x="92" y="440" width="170" height="210" rx="8" fill="none" stroke="#8A5A3B" stroke-width="8"/>
      <text x="177" y="482" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${C.gold}">CIJENE</text>
      ${[["Šišanje", "15"], ["Fade", "15"], ["Brada", "8"], ["+ brada", "20"]].map(([a, b], i) => `<text x="108" y="${526 + i * 34}" font-family="Plus Jakarta Sans" font-weight="700" font-size="18" fill="#F2EFE6">${a}</text><text x="246" y="${526 + i * 34}" text-anchor="end" font-family="Plus Jakarta Sans" font-weight="800" font-size="18" fill="${C.gold}">${b} KM</text>`).join("")}
      <rect x="452" y="600" width="76" height="120" rx="6" fill="#E6D8BE"/><rect x="460" y="610" width="60" height="16" rx="3" fill="${C.red}"/><rect x="460" y="636" width="60" height="16" rx="3" fill="${C.green}"/></g>
      <path d="M70 788 L150 400 L200 400 L120 788Z" fill="rgba(255,255,255,${night ? 0.1 : 0.22})"/><path d="M190 788 L270 400 L294 400 L214 788Z" fill="rgba(255,255,255,${night ? 0.07 : 0.16})"/>
      <text x="528" y="780" text-anchor="end" font-family="Plus Jakarta Sans" font-weight="700" font-size="20" fill="${night ? "#7a4a2a" : "#F3ECDD"}" opacity=".85">EST. 2019</text>
      <rect x="34" y="800" width="532" height="20" rx="4" fill="#CFC6B6"/><path d="M30 798 Q120 784 220 796 Q330 782 440 796 Q520 786 570 798 L570 806 L30 806Z" fill="${C.snow}"/>
      <rect x="590" y="360" width="310" height="470" fill="${C.greenD}"/>
      <rect id="${p}DoorBack" x="606" y="376" width="278" height="454" fill="${night ? "#B98848" : "#6F8798"}"/>
      <rect x="912" y="380" width="46" height="300" rx="23" fill="#F3ECDD"/><g clip-path="url(#${p}poleC)"><g id="${p}Pole">${Array.from({ length: 16 }, (_, k) => `<path d="M912 ${300 + k * 40} L958 ${270 + k * 40} L958 ${290 + k * 40} L912 ${320 + k * 40}Z" fill="${k % 2 ? C.navy : C.red}"/>`).join("")}</g></g>
      <defs><clipPath id="${p}poleC"><rect x="912" y="380" width="46" height="300" rx="23"/></clipPath></defs>
      <rect x="906" y="366" width="58" height="22" rx="8" fill="#B8BDC1"/><rect x="906" y="672" width="58" height="22" rx="8" fill="#B8BDC1"/><circle cx="935" cy="360" r="12" fill="#B8BDC1"/>
      <rect x="570" y="830" width="370" height="40" fill="#B9B0A2"/><rect x="570" y="830" width="370" height="8" fill="#D5CDBF"/><path d="M566 828 Q700 816 800 826 Q880 816 944 828 L944 836 L596 836Z" fill="${C.snow}"/>
      <rect x="624" y="862" width="252" height="30" rx="6" fill="#7A4E32"/><path d="M636 870 H864 M636 884 H864" stroke="rgba(0,0,0,.18)" stroke-width="3"/>
      <rect x="0" y="870" width="1000" height="30" fill="#CFC6B6"/>`;
    const DW = 278;   // v4: the door is wider (owner: the OTVORENO / ZATVORENO card did not fit)
    const door = `<div id="${p}Door" style="position:absolute;left:${606 * s}px;top:${376 * s}px;width:${DW * s}px;height:${454 * s}px;transform-origin:0% 50%">${svg(DW * s, 454 * s, `0 0 ${DW} 454`, `
      <path fill-rule="evenodd" d="M0 0 H${DW} V454 H0Z M16 16 H${DW - 16} V402 H16Z" fill="${C.green}"/><rect x="16" y="16" width="${DW - 32}" height="386" fill="${glass}" fill-opacity="${o.inside ? 0.42 : 1}" id="${p}Glass"/>
      <path d="M30 380 L110 30 L140 30 L60 380Z" fill="rgba(255,255,255,${night ? 0.12 : 0.22})"/>
      <rect x="${DW - 46}" y="190" width="14" height="80" rx="6" fill="#C9CED3"/><rect x="16" y="402" width="${DW - 32}" height="40" fill="${C.greenD}"/>
      ${o.sticker ? `<g transform="translate(32 300)"><rect width="76" height="76" rx="18" fill="#141414"/><g transform="translate(9 12) scale(0.104)" fill="none" stroke="#F2EFE6" stroke-width="44" stroke-linecap="round" stroke-linejoin="round">${(window.ChairoCTA ? window.ChairoCTA.CHAIR : []).map((d) => `<path d="${d}" transform="translate(-232 -262)"/>`).join("")}</g></g>` : ""}`)}
      <div id="${p}DoorSign" style="position:absolute;left:${29 * s}px;top:${70 * s}px;width:${220 * s}px;height:${72 * s}px;transform-origin:50% 0%">
        <div class="dsg" id="${p}Open" style="font-size:${30 * s}px;color:#1E7A4A">OTVORENO</div>
        <div class="dsg" id="${p}Shut" style="font-size:${28 * s}px;color:#C8423B;opacity:0">ZATVORENO</div></div>
      <div id="${p}Key" style="position:absolute;left:${(DW - 60) * s}px;top:${262 * s}px;width:${44 * s}px;height:${44 * s}px;opacity:0;transform-origin:50% 50%">${svg(44 * s, 44 * s, "0 0 44 44", `<circle cx="22" cy="22" r="20" fill="#C9CED3"/><rect x="18" y="4" width="8" height="36" rx="4" fill="#8E979D"/>`)}</div></div>`;
    const inside = o.inside ? `<div style="position:absolute;left:${(606 + 25) * s}px;top:${376 * s}px;width:${228 * s}px;height:${454 * s}px;overflow:hidden">${o.inside}</div>` : "";
    return box(x, y, 1000 * s, 900 * s, svg(1000 * s, 900 * s, "0 0 1000 900", body) + inside + door, o);
  }

  /* ---------- fireworks: a burst of matte dots (class fw, animated by the film: scale up + fade) ---------- */
  const burst = (id, x, y, r, col) => box(x - r, y - r, r * 2, r * 2, svg(r * 2, r * 2, `${-r} ${-r} ${r * 2} ${r * 2}`, Array.from({ length: 18 }, (_, k) => { const a = k * Math.PI / 9; return `<path d="M${Math.cos(a) * r * 0.35} ${Math.sin(a) * r * 0.35} L${Math.cos(a) * r * 0.85} ${Math.sin(a) * r * 0.85}" stroke="${col}" stroke-width="${r * 0.06}" stroke-linecap="round"/><circle cx="${Math.cos(a) * r * 0.95}" cy="${Math.sin(a) * r * 0.95}" r="${r * 0.05}" fill="${col}"/>`; }).join("")), { id, cls: "fw", st: "opacity:0;transform-origin:50% 50%" });

  /* ---------- a person placed by the feet: World.person in a scaled box; side = the profile walker ---------- */
  const fig = (id, L, fx, fy, s = 1, o = {}) => box(fx - 80 * s, fy - 432 * s, 160 * s, 440 * s, `<div style="transform:scale(${s}) ${o.flip ? "scaleX(-1)" : ""};transform-origin:${o.flip ? "80px" : "0"} 0;width:160px;height:440px;position:relative">${(o.side ? side : World.person)(id, L)}</div>`, { id: id + "W", z: o.z, st: o.st });

  /* the profile walker (facing right), 160 × 440 like World.person: legs/arms swing about hip/shoulder (legF legB armF armB),
     head (class head) with one eye, a nose, closed mouth; the puffer, the scarf tail behind */
  function side(id, L) {
    const sk = L.skin || "#E4AE84", sh = L.shirt, pants = L.pants || "#1F2B48", hc = L.hairC || "#2a1d15";
    const dkr = "rgba(0,0,0,.18)";
    const leg = (cls, f) => `<g class="${cls}" style="transform-origin:80px 300px"><rect x="66" y="294" width="28" height="126" rx="11" fill="${pants}"/>${f ? "" : `<rect x="66" y="294" width="28" height="126" rx="11" fill="${dkr}"/>`}<path d="M64 412 Q64 432 84 434 L110 434 Q118 432 116 422 Q112 410 94 410Z" fill="#1c1c1c"/></g>`;
    const arm = (cls, f) => `<g class="${cls}" style="transform-origin:80px 200px"><rect x="67" y="190" width="26" height="104" rx="13" fill="${sh}"/>${f ? `<rect x="67" y="190" width="26" height="104" rx="13" fill="rgba(255,255,255,.16)"/><path d="M93 200 V286" stroke="rgba(0,0,0,.22)" stroke-width="3"/><path d="M67 240 H93 M67 266 H93" stroke="rgba(0,0,0,.14)" stroke-width="3"/>` : `<rect x="67" y="190" width="26" height="104" rx="13" fill="${dkr}"/>`}<circle cx="80" cy="300" r="12" fill="${sk}"/></g>`;
    const hair = L.hair === "fresh"
      ? `<path d="M24 100 Q22 50 80 46 Q130 48 134 84 Q110 70 80 70 Q50 72 40 104Z" fill="${hc}" opacity=".6"/><g fill="${hc}"><circle cx="60" cy="56" r="16"/><circle cx="82" cy="48" r="17"/><circle cx="104" cy="54" r="15"/><circle cx="46" cy="70" r="13"/></g>`
      : L.hair === "buzz" ? `<path d="M22 108 Q20 46 80 44 Q132 46 136 86 Q100 66 70 74 Q40 84 36 120Z" fill="${hc}"/>`
      : `<g fill="${hc}"><circle cx="36" cy="72" r="24"/><circle cx="60" cy="50" r="26"/><circle cx="92" cy="46" r="26"/><circle cx="118" cy="62" r="22"/><circle cx="26" cy="104" r="18"/><circle cx="40" cy="128" r="14"/></g>`;
    return `<div class="person side" id="${id}" style="width:160px;height:440px"><svg width="160" height="440" viewBox="0 0 160 440" overflow="visible">
      <ellipse cx="86" cy="432" rx="58" ry="9" fill="rgba(0,0,0,.18)"/>
      <g class="body">${leg("legB", 0)}${arm("armB", 0)}
      ${L.scarf ? `<path class="tail" d="M58 196 Q40 230 46 270 L64 268 Q60 232 72 200Z" fill="${L.scarf}"/>` : ""}
      <rect x="68" y="160" width="24" height="34" fill="${sk}"/>
      <path d="M50 206 Q50 184 80 184 Q112 184 112 206 L110 306 L52 306Z" fill="${sh}"/>${L.top === "puffer" ? [218, 244, 270].map((y) => `<path d="M50 ${y} Q80 ${y + 6} 112 ${y}" stroke="rgba(0,0,0,.16)" stroke-width="3.5" fill="none"/>`).join("") : ""}
      <rect x="52" y="292" width="58" height="14" fill="rgba(0,0,0,.18)"/>
      ${L.scarf ? `<path d="M54 186 Q82 200 112 188 L112 206 Q82 220 52 204Z" fill="${L.scarf}"/>` : ""}
      ${leg("legF", 1)}${arm("armF", 1)}
      <g class="head" style="transform-origin:80px 170px">
        <circle cx="66" cy="112" r="12" fill="${sk}"/><circle cx="82" cy="104" r="58" fill="${sk}"/><circle cx="138" cy="116" r="13" fill="${sk}"/>
        <path d="M60 62 Q100 50 130 86 Q138 120 122 150 Q138 110 100 64Z" fill="rgba(0,0,0,.05)"/>
        ${hair}${L.beanie ? `<path d="M24 92 Q22 34 82 32 Q136 34 138 92Z" fill="${L.beanie}"/><rect x="20" y="80" width="122" height="20" rx="10" fill="${L.beanie}"/><circle cx="82" cy="26" r="14" fill="#F2EFE6"/>` : ""}
        <circle cx="112" cy="100" r="10" fill="#fff" stroke="#2a2a2a" stroke-width="1.5"/><circle cx="115" cy="102" r="6" fill="#1b1b1b"/><circle cx="117" cy="99" r="2" fill="#fff"/>
        <path d="M100 82 Q112 76 124 82" stroke="${L.browC || "#2a1d15"}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <ellipse cx="108" cy="130" rx="10" ry="6" fill="#F08F7D" opacity=".45"/>
        <path class="mS" d="M112 142 Q122 148 130 140" stroke="#5a2a22" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      </g></g></svg></div>`;
  }

  window.Sets = { C, svg, box, shadow, carRear, carSide, suitcase, duffel, lamp, hills, facades, shop, burst, fig, side };
})();
