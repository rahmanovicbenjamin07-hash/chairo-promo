/* lib/cars.js: the street action of "Kolika je plata?": the new dark sedan, Senad's old cream van, the lamp post, the fallen rear light. Flat side view, noses to the RIGHT.
   Units: the ground is y = 0 (tyres touch it), up is negative. Sedan nose x = 0, tail x = -600, roof y = -185. Van bumper x = 0, tail x = -522, roof y = -294.
   CARS.html() → ONE svg <g> (ids cr…) · CARS.pose(q) → a pure function of q, any order, every frame (all fields optional, see DEF at the bottom).
   No logo, star, badge, plate or lettering anywhere. */
(function () {
  const f = (v) => Math.round(v * 100) / 100, cl = (v) => Math.max(0, Math.min(1, v || 0)), lerp = (a, b, k) => a + (b - a) * k;
  const p = (d, fill, ex = "") => `<path d="${d}" fill="${fill}" ${ex}/>`, s = (d, c, w, ex = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const c = (x, y, r, fill, ex = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${ex}/>`, el = (x, y, a, b, fill, ex = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" ${ex}/>`;
  const r = (x, y, w, h, fill, q = 0, ex = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${fill}" ${ex}/>`;
  const lg = (id, x1, y1, x2, y2, st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o, k, a]) => `<stop offset="${o}" stop-color="${k}"${a == null ? "" : ` stop-opacity="${a}"`}/>`).join("")}</linearGradient>`;
  /* two paths with the same commands → a path in between: every number is mixed */
  const mix = (A, B) => { const na = A.match(/-?[\d.]+/g).map(Number), nb = B.match(/-?[\d.]+/g).map(Number), sk = A.split(/-?[\d.]+/); if (na.length !== nb.length) throw new Error("cars.js mix: " + na.length + " / " + nb.length); return (k) => { let o = sk[0]; for (let i = 0; i < na.length; i++) o += f(na[i] + (nb[i] - na[i]) * k) + sk[i + 1]; return o; }; };

  /* ================= THE SEDAN ================= */
  const SEDAN_L = 600, WF = -106, WR = -464, WHR = 47, WY = -47;
  const K = { deep: "#0B0F16", lo: "#141B28", mid: "#212C40", up: "#33435D", sky: "#6E86A5", hi: "#C4D3E4", line: "#080B11", chrome: "#E6EBEF", chromeD: "#97A3AF" };
  /* the outline runs from the foot of the windscreen: nose → front arch → sill → rear arch → tail → boot → roof. [clean, hit] */
  const NOSE = mix("C -146 -120 -88 -115 -38 -106 C -20 -102 -9 -97 -5 -88 C 0 -70 0 -53 -5 -38 C -7 -32 -11 -29 -18 -28 L -57 -28", "C -150 -112 -108 -97 -64 -90 C -48 -88 -34 -86 -28 -78 C -21 -68 -30 -52 -34 -44 C -38 -38 -40 -33 -44 -30 L -57 -28");
  const TAIL = mix("L -556 -31 C -578 -31 -590 -35 -594 -47 C -599 -60 -601 -80 -600 -96 C -599.5 -108 -599 -118 -597 -127 C -592 -130.5 -580 -129 -566 -128.5 C -546 -128 -526 -131 -508 -136", "L -550 -33 C -568 -33 -580 -38 -581 -48 C -574 -60 -560 -76 -566 -96 C -564 -110 -570 -124 -577 -138 C -573 -147 -564 -152 -556 -147 C -545 -137 -532 -151 -508 -136");
  const ARCH = (x) => `A 51.5 51.5 0 1 0 ${x - 47.9} -28`;
  const bodyD = (a, b, w) => `M -196 -124 ${NOSE(b)} L ${WF + 47.9} -28 ${ARCH(WF)} L -196 -26 L -376 -26 L ${WR + 47.9} -28 ${ARCH(WR)} ${TAIL(a)} ${w > 0 ? roofD(w) : "C -480 -149 -448 -165 -412 -175 C -372 -186 -322 -186 -284 -176 C -250 -164 -222 -143 -196 -124"} Z`;
  const DLO = "M -213 -127 C -238 -145 -262 -159 -290 -167 C -324 -176 -372 -176 -407 -166 C -434 -158 -456 -148 -474 -139 C -480 -135 -479 -131 -472 -130.5 C -400 -127.5 -300 -126 -213 -127 Z";
  const BAY = mix("M -196 -122 L -112 -113 L -46 -106 L -14 -80 L -16 -34 L -50 -30 L -56 -60 L -160 -90 Z", "M -196 -122 L -109 -152 L -48 -105 L -28 -76 L -36 -36 L -52 -30 L -56 -60 L -160 -90 Z");
  const BONNET_A = mix("M -196 -124 L -112 -116 L -108 -112 L -200 -118 Z", "M -196 -124 L -112 -153 L -106 -147 L -200 -117 Z"), BONNET_B = mix("M -112 -116 C -84 -113 -60 -110 -38 -106 L -36 -102 C -58 -107 -82 -110 -108 -112 Z", "M -112 -153 C -92 -138 -70 -118 -47 -107 L -44 -98 C -68 -106 -92 -124 -106 -147 Z");
  const well = (x) => p(`M ${x + 47.6} -26 A 52 52 0 1 0 ${x - 47.6} -26 Z`, "#06080C");
  const wheel = (id, x) => {
    const sp = [], N = 10; for (let i = 0; i < N; i++) sp.push(`<path d="M-2.7 -8 L-5 -36.5 L-1.5 -36.5 L0 -19 L1.5 -36.5 L5 -36.5 L2.7 -8Z" transform="rotate(${i * 360 / N})"/>`);
    return `<g transform="translate(${x} ${WY})">` + c(0, 0, WHR, "#1A1E24") + `<circle r="43" fill="none" stroke="#343B44" stroke-width="1.5"/>` + c(0, 0, 39, "#D3DAE0") + c(0, 0, 36, "#1B2027") + c(0, 0, 23, "#3C444E") + c(0, 0, 21, "#2B323B")
      + `<g id="${id}"><g fill="#DCE2E7">${sp.join("")}</g>` + c(0, 0, 10, "#DCE2E7") + `</g>` + c(0, 0, 6.4, "#8E99A4") + c(0, 0, 4.4, "#C9D1D8") + `<path d="M-47 0 A47 47 0 0 1 47 0 A 50 33 0 0 0 -47 0Z" fill="#05070A" opacity=".34"/></g>`;
  };
  /* rear light: slim, runs round the corner. The hole it leaves is the same shape, pushed in */
  const RL = "M -600 -109 C -584 -113.5 -560 -116 -528 -115.5 L -536 -104.5 C -560 -104 -584 -101 -600.8 -96 Z";
  const HOLE = mix("M -600 -109 C -586 -113 -560 -115 -532 -114 L -538 -105 C -560 -104 -584 -101 -600 -95 Z", "M -567 -118 C -560 -122 -548 -122 -524 -117 L -531 -101 C -542 -98 -554 -92 -567 -88 Z");
  const HL = "M -8 -91 C -24 -98.5 -50 -104 -88 -106.5 L -74 -95.5 C -52 -92.5 -28 -87.5 -5.5 -82 Z";
  const HLH = mix("M -8 -91 C -24 -98 -50 -104 -88 -106 L -74 -95 C -52 -92 -28 -87 -5 -82 Z", "M -30 -84 C -38 -93 -54 -101 -90 -106 L -76 -88 C -60 -80 -44 -72 -30 -69 Z");
  const sedan = () => `
    <g id="crSa"><path id="crBay" d="" fill="#07090D" opacity="0"/>${well(WF)}${well(WR)}${p("M -520 -52 H -62 V -26 Q -64 -20 -72 -20 H -506 Q -518 -21 -520 -30Z", "#090C11")}</g>
    ${wheel("crW1", WF)}${wheel("crW2", WR)}
    <g id="crSb">
      <g id="crBayD" opacity="0">${s("M -150 -118 L -118 -128 L -84 -108 M -128 -112 H -96", "#39424E", 5)}${s("M -95 -102 C -86 -115 -73 -112 -64 -101", "#5A6673", 3)}</g>
      <path id="crBody" d="" fill="url(#crGb)"/>
      <g clip-path="url(#crCb)">
        ${r(-612, -92, 640, 80, "url(#crGl)")}
        <path id="crShL" d="M -60 -101 C -180 -118 -400 -124 -600 -117 L -600 -113 C -400 -117 -190 -110 -70 -96 Z" fill="url(#crGh2)"/>
        ${p("M -196 -124 C -146 -120 -88 -115 -38 -106 L -78 -108.5 C -112 -113 -160 -117.5 -204 -120 Z", K.hi, 'opacity=".34" id="crBoL"')}
        ${p("M -158 -46 C -230 -66 -340 -69 -414 -50 C -340 -61 -240 -59 -158 -46 Z", K.sky, 'opacity=".34"')}
      </g>
      ${p("M -199 -125 C -224 -143 -252 -163 -286 -175 L -281 -167.5 C -256 -159 -232 -145 -209 -127 Z", "#121924")}${s("M -222 -138.5 C -240 -151 -258 -161 -276 -168.5", "#8FA5BA", 1.6, 'opacity=".7"')}
      ${p("M -506 -136.5 C -479 -149 -447 -164.5 -414 -174 L -421 -168 C -448 -160 -472 -149 -494 -136 Z", "#121924")}
      ${s("M -300 -178 C -334 -183.5 -372 -183 -404 -175.5", K.sky, 2, 'opacity=".85" id="crRo"')}<g id="crRd" opacity="0">${s(`M ${ROOF_X - 26} -174 Q ${ROOF_X - 10} -176 ${ROOF_X} -173 Q ${ROOF_X + 12} -179 ${ROOF_X + 30} -181`, K.hi, 1.8, 'opacity=".9"')}${s(`M ${ROOF_X} -172 L ${ROOF_X - 8} -168.5 M ${ROOF_X + 2} -172 L ${ROOF_X + 12} -170`, K.line, 1.6)}</g>
      <g clip-path="url(#crCw)">${r(-490, -180, 290, 60, "url(#crGg)")}
        <g fill="#1F2B38" opacity=".8">${[[-318, 0], [-420, -1]].map(([x, y]) => `<path d="M${x - 9} -120 L${x - 21} ${y - 141} Q${x - 22} ${y - 146} ${x - 17} ${y - 146.5} L${x - 8} ${y - 147} Q${x - 4} ${y - 147} ${x - 2} ${y - 142} L${x + 11} -120Z"/><path d="M${x - 25} ${y - 160} Q${x - 26} ${y - 163.5} ${x - 22} ${y - 164} L${x - 13} ${y - 164.5} Q${x - 9} ${y - 164.5} ${x - 8.5} ${y - 161} L${x - 7} ${y - 152.5} Q${x - 7} ${y - 150} ${x - 10} ${y - 150} L${x - 20} ${y - 149.6} Q${x - 23} ${y - 149.6} ${x - 23.4} ${y - 152}Z"/><path d="M${x - 18} ${y - 150} l1 5 h2 l-1 -5Z M${x - 11} ${y - 150} l1 5 h2 l-1 -5Z"/>`).join("")}<path d="M-262 -122 L-250 -141 L-247 -139 L-256 -122Z"/></g>
        ${p("M -262 -120 L -306 -180 H -278 L -234 -120Z M -222 -120 L -266 -180 H -258 L -214 -120Z", "#fff", 'opacity=".26"')}${p("M -396 -120 L -440 -180 H -416 L -372 -120Z", "#fff", 'opacity=".2"')}
        ${p("M -339 -120 L -346 -180 H -355 L -350 -120Z", "#0C1118")}${p("M -447 -120 L -440 -170 H -444 L -453 -120Z", "#0C1118")}</g>
      ${s(DLO, K.chrome, 2.6)}${s("M -213 -127 C -300 -126 -400 -127.5 -472 -130.5", K.chrome, 3.4)}
      ${s("M -204 -121 C -211 -100 -205 -62 -192 -30 M -345 -123 C -348 -96 -346 -58 -342 -29 M -453 -128 C -452 -110 -438 -103 -424 -88 C -411 -73 -408 -50 -404 -29", K.line, 1.7, 'opacity=".85"')}
      <path id="crShut" d="M -200 -119.5 C -156 -115.5 -112 -111.5 -86 -107.5" fill="none" stroke="${K.line}" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
      ${r(-336, -108.5, 26, 4.4, K.chrome, 2.2)}${r(-428, -110.5, 26, 4.4, K.chrome, 2.2)}${s("M -335 -103 H -312 M -427 -105 H -404", K.line, 1.4, 'opacity=".6"')}
      ${s("M -162 -33 H -408", K.chromeD, 2.4)}${[WF, WR].map((x) => s(`M ${x + 44} -73 A 51.5 51.5 0 0 0 ${x - 49.6} -61`, "#7088A8", 1.5, 'opacity=".55"')).join("")}
      <g>${p("M -238 -128 L -226 -126 L -222 -131 L -232 -134Z", K.deep)}${p("M -250 -145 C -246 -150 -228 -149 -222 -143 C -219 -139 -220 -133 -225 -131.5 C -234 -130 -246 -131 -249 -134 C -251 -137 -252 -142 -250 -145Z", K.up)}${s("M -247 -146 C -240 -148.5 -230 -147 -224 -142.5", K.hi, 2, 'opacity=".8"')}${s("M -247 -135.5 H -227", K.line, 1.6)}<path id="crBm" d="M -240 -139.5 H -226" stroke="#FFB02E" stroke-width="3" stroke-linecap="round" opacity="0"/></g>
      <g id="crRt">${s("M -594 -127 C -580 -126 -556 -125.5 -536 -127.5 C -526 -129 -518 -131 -510 -133.6", K.hi, 1.8, 'opacity=".55"')}${s("M -598 -84 C -582 -80 -556 -77 -526 -78", K.sky, 1.4, 'opacity=".35"')}${p("M -578 -39.5 L -546 -38 L -549 -32 L -573 -32.5Z", K.chromeD)}${p("M -574 -38 L -550 -37 L -552 -33.5 L -571 -33.8Z", "#0A0D12")}</g>
      <!-- the tail -->
      <g id="crRL">${p(RL, "#8E0F1B")}${s("M -597.5 -106 C -582 -110.4 -560 -112.8 -537 -112.6", "#FF4B4B", 2.4)}<path id="crBr" d="M -600 -102.5 C -586 -106.5 -566 -108.6 -546 -109 L -548 -105 C -564 -104.6 -585 -101.5 -600.4 -97.4Z" fill="#6B0A14"/></g>
      ${s("M -596 -66 C -580 -62 -548 -58 -522 -57", K.line, 1.5, 'opacity=".8" id="crRb"')}
      <path id="crRc" d="M -594 -46 C -580 -42 -560 -41 -528 -41" fill="none" stroke="${K.chromeD}" stroke-width="2.6" stroke-linecap="round"/>
      <g id="crTd" opacity="0">
        ${p("M -577 -138 C -573 -147 -564 -152 -556 -147 L -548 -141 L -556 -128 L -568 -124Z", "#5A7092")}${p("M -548 -141 C -540 -142 -530 -148 -508 -136 L -530 -127 L -556 -128Z", "#2A3850")}${p("M -577 -138 L -568 -124 L -556 -128 L -530 -127 L -548 -121 L -567 -117Z", K.deep)}${s("M -576 -139 C -572 -147 -564 -151 -556 -146.5 L -548 -141 C -538 -142 -530 -146 -512 -137.5", K.hi, 2, 'opacity=".9"')}${s("M -548 -141 L -556 -128", K.hi, 1.4, 'opacity=".5"')}
        <path id="crHo" d="" fill="#05070A"/>${p("M -567 -118 L -556 -121 L -560 -113 L -567 -110Z M -524 -117 L -534 -118 L -531 -110 L -527 -109Z", "#C3202B")}${s("M -552 -108 C -556 -98 -564 -96 -562 -84 M -544 -106 C -546 -96 -540 -90 -546 -80", "#D8A13A", 1.8)}${s("M -546 -80 l -1 5", "#F2EFE6", 4)}
        ${p("M -567 -88 L -540 -94 L -520 -74 L -536 -62 L -574 -56 L -564 -74Z", "#0E141E")}${p("M -540 -94 L -531 -101 L -506 -84 L -520 -74Z", "#3C4E6B")}${p("M -536 -62 L -520 -74 L -514 -58 L -528 -46 L -580 -48 L -574 -56Z", "#2B3850")}${s("M -567 -88 L -540 -94 L -520 -74 L -536 -62 L -574 -56 M -520 -74 L -506 -84", "#7F97B5", 1.6, 'opacity=".8"')}
        ${s("M -574 -52 L -548 -48 M -556 -70 L -534 -76 M -560 -66 L -546 -70", "#D5DEE8", 1.4, 'opacity=".7"')}
        <g transform="translate(-540 -38) rotate(-9)">${s("M -36 0 H 4", K.chromeD, 2.6)}</g>
      </g>
      <!-- the nose -->
      <g id="crGr">${p("M -5 -89 C -1 -77 0 -64 -2.6 -50 L -16 -52 C -14 -64 -14 -78 -17 -93Z", "#0A0D12")}${s("M -14.6 -83 L -3.4 -80.6 M -14 -75 L -2 -73.2 M -13.8 -67 L -1.4 -65.6 M -14.2 -59 L -1.6 -58", K.chromeD, 1.8)}${s("M -17 -93 L -5 -89 C -1 -77 0 -64 -2.6 -50 L -16 -52 C -14 -64 -14 -78 -17 -93Z", K.chrome, 2)}</g>
      <g id="crHL">${p(HL, "#0C1118")}${p("M -12 -89.5 C -28 -96.5 -50 -101.5 -77 -104 L -69 -97 C -50 -94 -28 -89 -11 -85Z", "#9DB4C9")}${c(-33, -92.6, 3.4, "#F4FAFF")}${c(-47, -95.6, 3.2, "#F4FAFF")}${s("M -13 -90 C -28 -97 -52 -102 -79 -104.2", "#fff", 2)}<path id="crBf" d="M -7 -85.5 C -28 -89.5 -52 -94.5 -76 -97.5 L -73 -95 C -52 -92 -28 -87 -6 -81.6Z" fill="#3A4552"/></g>
      <g id="crNd" opacity="0">
        <path id="crHh" d="" fill="#06080C"/>${s("M -36 -80 L -52 -88 L -48 -79 L -66 -92 M -40 -73 L -56 -82", "#B8C8D6", 1.8)}${p("M -84 -101 L -70 -98 L -76 -92Z M -58 -96 L -50 -93.5 L -56 -89Z M -30 -82 L -37 -87 L -36 -78Z", "#CFE0EC")}
        ${p("M -27 -74 L -46 -66 L -36 -44 L -34 -44 C -30 -52 -21 -66 -27 -74Z", "#38485F")}${p("M -46 -66 L -58 -58 L -56 -30 L -44 -30 L -36 -44Z", "#0C111A")}
        <path id="crBA" d="" fill="#5E7594"/><path id="crBB" d="" fill="#1B2536"/><path id="crBE" d="" fill="none" stroke="${K.hi}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
        
      </g>
      <g id="crBu">${p("M -2 -54 C -1 -47 -3 -41 -5 -37 C -7 -32 -11 -29 -18 -28 L -55 -28 C -56 -36 -59 -44 -63 -50 C -44 -56 -22 -58 -2 -54Z", "url(#crGb2)")}${p("M -8 -45 L -44 -42 L -48 -35 L -14 -34Z", "#080B10")}${s("M -5 -38 C -20 -36.5 -36 -36 -52 -36", K.chromeD, 2.2)}${s("M -2 -54 C -22 -58 -44 -56 -63 -50", K.line, 1.5, 'opacity=".8"')}<path id="crBuC" d="M -20 -56.5 L -26 -46 L -18 -41 L -24 -30" fill="none" stroke="#C9D6E3" stroke-width="1.6" opacity="0"/></g>
    </g>`;

  /* ================= SENAD: a head in the film's style (people2d head box 160 wide: eyes at y 106, chin 166) ================= */
  const SENAD = { hat: "#3F5B66", hatD: "#2F4650", skin: "#E4AE84", hair: "#4A3A2E", jacket: "#6F7F6A", jacketD: "#566552", shirt: "#3B3F45", stubble: "#1B1512", browW: 7.5 };
  const M = "#5a2a22";
  const senad = () => `<g id="crSe">
      <g id="crDb">${p("M8 236 Q10 184 58 178 L104 178 Q150 184 152 236Z", SENAD.jacket)}${p("M112 180 Q150 186 152 236 H124 Q126 204 112 180Z", SENAD.jacketD)}${r(66, 156, 28, 34, SENAD.skin)}${p("M56 178 Q80 196 104 178 L108 186 Q82 208 52 186Z", SENAD.jacketD)}</g>
      <g id="crSh"><g id="crSr">${c(22, 110, 12, SENAD.skin)}${c(138, 110, 12, SENAD.skin)}${c(20, 111, 6, "rgba(0,0,0,.1)")}${c(140, 111, 6, "rgba(0,0,0,.1)")}</g>${c(80, 106, 60, SENAD.skin)}
        ${p("M110 56 Q140 80 138 118 Q132 150 104 162 Q128 128 110 56Z", "rgba(0,0,0,.07)")}${p("M26 122 Q32 164 80 165 Q128 164 134 122 Q124 146 104 150 Q80 156 56 150 Q36 146 26 122Z", SENAD.stubble, 'opacity=".3"')}${p("M26 122 Q32 164 80 165 Q128 164 134 122 Q126 138 108 133 Q80 128 52 133 Q34 138 26 122Z", SENAD.stubble, 'opacity=".13"')}
        ${p("M20 112 Q17 92 24 84 L36 84 Q32 96 32 112Z M140 112 Q143 92 136 84 L124 84 Q128 96 128 112Z", SENAD.hair)}
        ${p("M21 90 Q17 26 80 24 Q143 26 139 90Z", SENAD.hat)}${p("M104 27 Q143 36 139 90 H122 Q126 50 104 27Z", "rgba(0,0,0,.12)")}${s("M40 50 V68 M60 38 V68 M80 34 V68 M100 38 V68 M120 50 V68", "rgba(0,0,0,.16)", 4)}${r(16, 69, 128, 25, SENAD.hat, 12)}${r(16, 69, 128, 25, "rgba(255,255,255,.13)", 12)}${s("M34 75 V88 M50 75 V88 M66 75 V88 M82 75 V88 M98 75 V88 M114 75 V88 M128 75 V88", "rgba(0,0,0,.13)", 3.4)}
        <g id="crSf">${el(46, 131, 11, 7, "#F08F7D", 'opacity=".45"')}${el(114, 131, 11, 7, "#F08F7D", 'opacity=".45"')}
          <g id="crSe0">${c(60, 113, 12, "#fff", 'stroke="#2a2a2a" stroke-width="1.8"')}${c(100, 113, 12, "#fff", 'stroke="#2a2a2a" stroke-width="1.8"')}<g id="crSp">${c(61, 114, 6.8, "#1b1b1b")}${c(63.2, 111, 2.1, "#fff")}${c(101, 114, 6.8, "#1b1b1b")}${c(103.2, 111, 2.1, "#fff")}</g></g>
          <g id="crS0">${s("M47 99 Q60 94 73 99 M87 99 Q100 94 113 99", SENAD.hair, 7.5)}${s("M66 146 Q80 150 94 145", M, 4.8)}</g>
          <g id="crS1" opacity="0">${p("M46 109 Q60 95 74 109Z", SENAD.skin)}${s("M48 109 H72", "#2a2a2a", 3)}${s("M46 101 Q60 97 73 103 M88 95 Q101 86 114 93", SENAD.hair, 7.5)}${s("M66 147 Q78 143 90 147", M, 4.8)}${p("M86 146 Q98 141 101 149 Q101 158 92 157 Q86 154 86 146Z", "#E06A66")}${s("M91 148 Q95 150 95.5 154", "#B84743", 1.8)}</g>
          <g id="crS2" opacity="0">${s("M45 96 Q57 87 71 92 M89 92 Q103 87 115 96", SENAD.hair, 7.5)}${el(80, 148, 11, 8.5, "#4a1f1a")}${p("M71 143.5 Q80 139 89 143.5 L88 146 H72Z", "#fff")}</g>
          ${s("M76 120 Q80 132 84 122", "rgba(0,0,0,.25)", 3.2)}</g></g></g>`;

  /* ================= THE VAN ================= */
  const VAN_L = 522, VF = -94, VR = -410, VWR = 43;
  const V = { a: "#EBDDB8", b: "#D8C79C", d: "#B9A679", l: "#F8EFD6", line: "#8C7B55", rust: "#B0622B", rustD: "#7E431E", st: "#B8C0C6", stD: "#7F8A92", dk: "#23272C" };
  const VB = `M -10 -60 L -7 -126 C -7 -143 -13 -151 -27 -157 L -46 -166 L -82 -272 C -87 -287 -97 -294 -113 -294 L -496 -294 C -512 -294 -519 -287 -519 -271 L -519 -58 C -519 -51 -515 -47 -508 -47 L ${VR - 49.8} -47 A 50 50 0 0 1 ${VR + 49.8} -47 L ${VF - 49.8} -47 A 50 50 0 0 1 ${VF + 49.8} -47 L -22 -47 C -14 -47 -10 -51 -10 -60 Z`;
  const WIN = "M -62 -160 L -96 -262 Q -99 -271 -108 -271 L -180 -271 Q -190 -271 -190 -261 L -190 -170 Q -190 -160 -180 -160 Z";
  const vwell = (x) => p(`M ${x + 51} -40 A 51 51 0 0 0 ${x - 51} -40 Z`, "#15120E");
  const vwheel = (id, x) => `<g transform="translate(${x} ${-VWR})">` + c(0, 0, VWR, "#1D1F23") + `<circle r="37" fill="none" stroke="#33373D" stroke-width="2"/>` + `<g id="${id}">` + c(0, 0, 27, "#A9B0B5") + c(0, 0, 23.5, "#8B9399") + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<ellipse cx="0" cy="-17" rx="3.4" ry="4.4" fill="#33383E" transform="rotate(${i * 45})"/>`).join("") + p("M -22 9 A24 24 0 0 0 -4 23.5 A28 28 0 0 1 -22 9Z", V.rust, 'opacity=".85"') + c(0, 0, 10.5, "#C9CFD3") + c(-2, -2, 5, "#E4E8EA") + "</g></g>";
  const van = () => `
    <g id="crVa">${vwell(VF)}${vwell(VR)}${r(-500, -60, 480, 26, "#17150F", 4)}</g>${vwheel("crV1", VF)}${vwheel("crV2", VR)}
    <g id="crVb">
      ${p(VB, "url(#crGv)")}
      <g clip-path="url(#crCv)">
        ${r(-520, -122, 520, 80, V.b, 0, 'opacity=".75"')}${r(-520, -128, 520, 13, "#A9703F", 0, 'opacity=".8"')}${r(-520, -111, 520, 4, "#A9703F", 0, 'opacity=".55"')}
        ${r(-520, -295, 460, 13, V.l, 0, 'opacity=".9"')}${s("M -520 -279 H -80", V.d, 2, 'opacity=".55"')}
        ${p("M -498 -262 H -372 Q -364 -262 -364 -254 V -150 Q -364 -142 -372 -142 H -498 Q -506 -142 -506 -150 V -254 Q -506 -262 -498 -262Z M -346 -262 H -224 Q -216 -262 -216 -254 V -150 Q -216 -142 -224 -142 H -346 Q -354 -142 -354 -150 V -254 Q -354 -262 -346 -262Z", V.b, 'opacity=".55"')}${s("M -504 -152 V -254 Q -504 -260 -498 -260 H -372 M -352 -152 V -254 Q -352 -260 -346 -260 H -224", V.d, 2, 'opacity=".8"')}${s("M -366 -250 V -150 Q -366 -144 -372 -144 H -498 M -218 -250 V -150 Q -218 -144 -224 -144 H -346", V.l, 2.4)}
        ${p("M -328 -166 Q -300 -212 -262 -198 Q -236 -186 -244 -160 Q -284 -146 -328 -166Z", V.d, 'opacity=".34"')}${s("M -322 -170 Q -298 -206 -264 -195", V.d, 2.4, 'opacity=".9"')}${s("M -314 -160 Q -280 -150 -248 -163", V.l, 2.6)}
        ${p("M -466 -96 L -372 -100 L -368 -62 L -470 -58Z", "#E3DAC4", 'opacity=".0"')}
        <!-- rust round the arches and along the sill -->
        ${p(`M ${VR - 62} -47 C ${VR - 66} -76 ${VR - 46} -106 ${VR - 12} -108 C ${VR + 10} -110 ${VR + 20} -101 ${VR + 38} -92 C ${VR + 52} -84 ${VR + 56} -70 ${VR + 60} -47Z`, V.rust)}${p(`M ${VR - 56} -47 C ${VR - 58} -74 ${VR - 40} -99 ${VR - 8} -100 C ${VR + 22} -100 ${VR + 50} -80 ${VR + 53} -47Z`, V.rustD)}
        ${p(`M ${VF - 60} -47 C ${VF - 62} -70 ${VF - 54} -84 ${VF - 40} -92 C ${VF - 30} -96 ${VF - 22} -106 ${VF - 4} -103 C ${VF + 14} -104 ${VF + 44} -90 ${VF + 52} -47Z`, V.rust)}${p(`M ${VF - 54} -47 C ${VF - 56} -72 ${VF - 38} -96 ${VF - 4} -97 C ${VF + 26} -96 ${VF + 48} -76 ${VF + 51} -47Z`, V.rustD)}
        ${p("M -340 -47 C -336 -58 -322 -54 -316 -60 C -306 -66 -296 -56 -284 -58 C -270 -60 -262 -52 -256 -47Z M -519 -84 C -508 -82 -506 -72 -500 -66 C -494 -58 -486 -58 -482 -47 H -519Z M -204 -47 C -200 -56 -192 -54 -188 -60 C -180 -58 -178 -52 -172 -47Z", V.rust)}${[[-478, -98, 3], [-470, -108, 2], [-352, -98, 3.4], [-344, -88, 2], [-36, -112, 2.6], [-176, -98, 2.6], [-168, -88, 1.8], [-300, -74, 2.4], [-498, -100, 2.2]].map(([x, y, q]) => c(x, y, q, V.rust)).join("")}
        ${p("M -50 -160 L -86 -268 L -96 -262 L -62 -160Z", V.a)}
      </g>
      ${p("M -46 -166 L -82 -272 C -84 -278 -87 -283 -91 -287 L -96 -276 L -58 -164Z", "#2B3841")}${s("M -57 -176 L -88 -266", "#9DB3BF", 2.4, 'opacity=".75"')}
      ${s("M -200 -286 V -52 M -211 -286 V -52", V.line, 1.8, 'opacity=".5"')}${s("M -512 -138 H -214", V.line, 3.4, 'opacity=".7"')}${s("M -56 -154 C -50 -130 -49 -100 -52 -84 M -200 -156 V -52", V.line, 2, 'opacity=".8"')}
      ${p(WIN, "#33424C")}<g clip-path="url(#crCn)">${r(-192, -274, 140, 116, "url(#crGn)")}${r(-192, -214, 20, 60, "#2A2F33", 6)}
        <g transform="translate(-192 -281) scale(.735)">${senad()}</g>
        ${p("M -112 -156 L -152 -274 H -138 L -98 -156Z", "#fff", 'opacity=".12"')}</g>
      <g id="crSw">${s("M -90 -158 L -78 -196", "#1B1E22", 6.5)}<g id="crDh">${c(-86, -170, 9.6, SENAD.skin)}${s("M -92 -172 H -82 M -91.5 -167.6 H -82.5", "rgba(0,0,0,.2)", 1.6)}</g></g>
      ${s(WIN, V.dk, 4.6)}${r(-194, -161, 134, 7, V.d, 3)}${r(-192, -144, 26, 7, V.dk, 3.5)}
      ${s("M -66 -176 L -44 -190", V.dk, 4)}${r(-50, -216, 15, 42, V.dk, 5)}${r(-48.5, -213, 4, 36, "#59646C", 2)}
      ${s("M -52 -167 L -72 -222", V.dk, 2.6)}
      ${s("M -27 -157 L -46 -166", V.l, 3)}${p("M -8 -104 L -22 -104 L -22 -96 L -8.6 -96Z", "#E08A2E")}
      ${el(-15, -128, 10, 15.5, V.stD)}<ellipse id="crVl" cx="-13.5" cy="-128" rx="8" ry="13" fill="#D9DDD6"/>${s("M -16 -137 V -119 M -11.5 -138 V -118", "#A7ACA8", 1.4, 'opacity=".7"')}
      ${p("M -38 -92 C -30 -93 -26 -88 -18 -88 C -10 -88 -6 -92 4 -92 C 9 -92 11 -90 11 -86 L 10 -64 C 10 -59 8 -57 4 -57 L -36 -57 C -41 -57 -43 -60 -43 -64 L -43 -86 C -43 -90 -42 -92 -38 -92Z", V.st)}${p("M 10.3 -70 L 10 -64 C 10 -59 8 -57 4 -57 L -36 -57 C -41 -57 -43 -60 -43 -64 L -43 -69 C -30 -67 -22 -73 -14 -72 C -6 -71 0 -68 10.3 -70Z", V.stD)}${s("M -38 -88 C -30 -89 -26 -84 -18 -84 C -10 -84 -6 -88 4 -88", "#F1F4F6", 2.4)}${s("M -20 -84 L -17 -73", "#8A959C", 1.8)}${p("M -43 -66 C -37 -68 -34 -62 -30 -57 H -36 C -41 -57 -43 -60 -43 -64Z M -2 -57 C 0 -62 5 -62 9.6 -61 C 9 -58 7 -57 4 -57Z", V.rust, 'opacity=".9"')}${c(-34, -78, 2, "#66717A")}${c(2, -79, 2, "#66717A")}
      ${r(-526, -78, 32, 18, V.stD, 4)}${s("M -522 -74 H -500", "#C9D0D4", 2.2)}${r(-523, -156, 9, 34, "#A33327", 3)}
      <g id="crVg" opacity="0">${c(-11, -128, 58, "url(#crGw)")}</g>
    </g>`;

  /* ================= THE LAMP POST: foot (0,0); above the plinth the pole bends at y = -KINK; the arm and the lamp hang on the sedan's side ================= */
  const KINK = 104, TOP = 468, PC = { a: "#2F3A40", l: "#54646C", d: "#1D2529" };
  const lampHead = `<g>${s(`M 0 ${-TOP + 20} C 0 ${-TOP - 26} -14 ${-TOP - 46} -42 ${-TOP - 46} C -62 ${-TOP - 46} -70 ${-TOP - 36} -70 ${-TOP - 20}`, PC.a, 8)}${s(`M -2 ${-TOP + 10} C -2 ${-TOP - 24} -16 ${-TOP - 47.5} -42 ${-TOP - 47.5}`, PC.l, 2)}${s(`M -4 ${-TOP + 16} C -30 ${-TOP + 10} -38 ${-TOP - 14} -28 ${-TOP - 24} C -20 ${-TOP - 28} -16 ${-TOP - 18} -22 ${-TOP - 14}`, PC.a, 3.6)}
      <g transform="translate(-70 ${-TOP - 22})">${r(-7, -4, 14, 12, PC.a, 3)}${p("M -9 8 H 9 C 14 14 30 22 33 36 H -33 C -30 22 -14 14 -9 8Z", PC.a)}${p("M -9 8 H -2 C -8 16 -22 24 -25 36 H -33 C -30 22 -14 14 -9 8Z", PC.l)}${r(-36, 34, 72, 7, PC.d, 3.5)}${p("M -24 41 H 24 C 23 57 13 65 0 65 C -13 65 -23 57 -24 41Z", "#F3E7BE")}${p("M -24 41 H -12 C -12 54 -8 62 0 65 C -13 65 -23 57 -24 41Z", "#FFF9E2")}<path id="crPb" d="M -24 41 H 24 C 23 57 13 65 0 65 C -13 65 -23 57 -24 41Z" fill="#7F868A" opacity="0"/></g></g>`;
  /* the lamp's own outline, for finding where it touches the roof (post coordinates, upright) */
  const HULL = [[-42, -46], [-58, -44], [-70, -34], [-79, -14], [-100, 4], [-106, 12], [-106, 19], [-94, 19], [-93, 32], [-86, 40], [-70, 43], [-54, 40]].map(([x, y]) => [x, -TOP + y]);
  const post = () => `<g id="crPl"><g>${p("M -17 0 L -16 -10 H 16 L 17 0Z", PC.d)}${p("M -13 -10 C -13 -24 -9 -30 -8.5 -44 H 8.5 C 9 -30 13 -24 13 -10Z", PC.a)}${p("M -13 -10 C -13 -24 -9 -30 -8.5 -44 H -3.5 C -4 -30 -7 -24 -7 -10Z", PC.l)}${r(-11.5, -51, 23, 8, PC.a, 3)}</g></g>
      <path id="crPp" d="" fill="none" stroke="${PC.a}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path id="crPq" d="" fill="none" stroke="${PC.l}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path id="crPk" d="" fill="none" stroke="#9FB0B8" stroke-width="2" stroke-linecap="round" opacity="0"/>
      <g id="crPh">${r(-8.5, -320, 17, 7, PC.a, 3)}${r(-8, -TOP + 14, 16, 8, PC.a, 3)}${lampHead}</g>`;

  const LIGHT = `${p("M -27 -5 C -18 -10 6 -12 25 -9 L 17 2 C 4 2 -14 5 -26 9 L -21 2Z", "#A5131F")}${s("M -21 -2 C -10 -6 4 -7.5 17 -6.5", "#FF6A66", 3)}${p("M 25 -9 L 17 2 L 23 1 L 20 -3Z", "#2A2E33")}${s("M 20 -2 C 28 0 26 7 33 6", "#D8A13A", 1.8)}`;

  const defs = `<defs>
    ${lg("crGb", 0, -186, 0, -26, [[0, "#3B4D69"], [0.34, "#2F3E57"], [0.44, "#33445F"], [0.62, K.mid], [1, K.lo]])}${lg("crGb2", 0, -58, 0, -28, [[0, "#1D2738"], [1, "#121825"]])}${lg("crGl", 0, -92, 0, -26, [[0, "#0C111A", 0], [0.4, "#0C111A", 0.4], [1, "#070A10", 0.72]])}${lg("crGh2", -600, 0, -60, 0, [[0, K.hi, 0.12], [0.3, "#D5E1EE", 0.72], [0.62, "#D5E1EE", 0.6], [1, K.hi, 0.12]])}
    ${lg("crGg", 0, -176, 0, -126, [[0, "#4B6072"], [1, "#93AABA"]])}${lg("crGn", 0, -274, 0, -158, [[0, "#6E8490"], [1, "#A6B8C0"]])}${lg("crGv", 0, -294, 0, -47, [[0, "#F2E6C6"], [0.5, V.a], [1, "#DCCB9F"]])}
    <radialGradient id="crGw"><stop offset="0" stop-color="#FFFBE6"/><stop offset=".25" stop-color="#FFF1B8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A0" stop-opacity="0"/></radialGradient>
    <radialGradient id="crGo"><stop offset="0" stop-color="#FFF4CF"/><stop offset=".16" stop-color="#FFC04A" stop-opacity=".98"/><stop offset=".48" stop-color="#FF9A2E" stop-opacity=".42"/><stop offset="1" stop-color="#FF8A1E" stop-opacity="0"/></radialGradient><radialGradient id="crGs"><stop offset="0" stop-color="#14181F" stop-opacity=".55"/><stop offset=".7" stop-color="#14181F" stop-opacity=".34"/><stop offset="1" stop-color="#14181F" stop-opacity="0"/></radialGradient>
    <clipPath id="crCb"><path id="crCbp" d=""/></clipPath><clipPath id="crCw"><path d="${DLO}"/></clipPath><clipPath id="crCv"><path d="${VB}"/></clipPath><clipPath id="crCn"><path d="${WIN}"/></clipPath></defs>`;
  const html = () => `<g id="crAll">${defs}
    <g id="crV">${el(-262, 1, 282, 12, "url(#crGs)")}${van()}</g>
    <g id="crS">${el(-300, 1, 322, 11, "url(#crGs)")}${sedan()}<g id="crGlow" opacity="0">${c(-38, -91, 74, "url(#crGo)")}${c(-584, -103, 74, "url(#crGo)")}${el(-14, 0, 96, 9, "url(#crGo)", 'opacity=".5"')}${el(-600, 0, 96, 9, "url(#crGo)", 'opacity=".5"')}</g></g>
    <g id="crP">${el(0, 1, 34, 6, "url(#crGs)")}${post()}</g>
    <g id="crLi" opacity="0">${LIGHT}</g></g>`;

  /* ================= posing ================= */
  const $ = (i) => document.getElementById(i), A = (i, k, v) => { const e = $(i); if (!e) return; const n = "__" + k; v = String(v); if (e[n] !== v) { e.setAttribute(k, v); e[n] = v; } };
  const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  /* the post: the plinth leans a little, the pole above the bend leans fully → the bend's place and both angles */
  const postAt = (tilt) => { const lo = tilt * 0.16, a = lo * Math.PI / 180, B = rot(0, -KINK, a); return { lo, B }; };
  const headPt = (tilt, x, y) => { const { B } = postAt(tilt), q = rot(x, y + KINK, tilt * Math.PI / 180); return [B[0] + q[0], B[1] + q[1]]; };
  /* the sedan's upper outline (nose → tail), sampled */
  const bez = (P) => { const o = []; for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t; o.push([0, 1].map((k) => u * u * u * P[k] + 3 * u * u * t * P[k + 2] + 3 * u * t * t * P[k + 4] + t * t * t * P[k + 6])); } return o; };
  const ROOF = [...bez([-196, -124, -222, -143, -250, -164, -284, -176]), ...bez([-284, -176, -322, -186, -372, -186, -412, -175]), ...bez([-412, -175, -448, -165, -480, -149, -508, -136])];
  const roofY = (x) => { for (let i = 1; i < ROOF.length; i++) if (x <= ROOF[i - 1][0] && x >= ROOF[i][0]) { const k = (ROOF[i - 1][0] - x) / ((ROOF[i - 1][0] - ROOF[i][0]) || 1); return lerp(ROOF[i - 1][1], ROOF[i][1], k); } return 0; };
  const ROOF_X = -384, roofD = (w) => ROOF.slice().reverse().map(([x, y]) => `L ${f(x)} ${f(y + 6.5 * w * Math.exp(-Math.pow((x - ROOF_X) / 17, 2)))}`).join(" ");
  const AT_POST = 10;   // with hit2 = 1 the nose sits round the post when sedan x = post x + AT_POST
  function POST_ON_ROOF(x = 0, postX = x - AT_POST) { const d = postX - x; for (let t = -20; t > -95; t -= 0.1) for (const [u, v] of HULL) { const [X, Y] = headPt(t, u, v), rx = X + d; if (rx < -196 && rx > -508 && Y >= roofY(rx) - 1) return Math.round(t * 10) / 10; } return -70; }
  const DEF = { x: 0, rock: 0, blink: 0, hit1: 0, hit2: 0, lightX: -640, lightY: -9, lightR: 0, roof: 0, vx: -640, vrock: 0, vshake: 0, vlamp: 0 };
  function pose(q0) {
    const q = Object.assign({}, DEF, q0), a = cl(q.hit1), b = cl(q.hit2), bl = cl(q.blink);
    /* the sedan */
    A("crS", "transform", `translate(${f(q.x)} 0)`); const rk = `rotate(${f(q.rock)} -285 -50)`; A("crSa", "transform", rk); A("crSb", "transform", rk);
    const wa = (x, R) => `rotate(${f(((x / R) * 57.2958) % 360)})`; A("crW1", "transform", wa(q.x, WHR)); A("crW2", "transform", wa(q.x + 5, WHR));
    const w = cl(q.roof), D = bodyD(a, b, w); A("crRo", "opacity", f(0.85 * (1 - w))); A("crRd", "opacity", f(w)); A("crBody", "d", D); A("crCbp", "d", D);
    /* tail */
    A("crTd", "opacity", f(Math.min(1, a * 1.6))); A("crRL", "opacity", a > 0.3 ? 0 : 1); A("crRL", "transform", `translate(${f(18 * a)} ${f(-4 * a)})`); A("crHo", "d", HOLE(a)); A("crRt", "opacity", a > 0.3 ? 0 : 1); A("crRb", "opacity", a > 0.3 ? 0 : 0.8); A("crRc", "opacity", a > 0.3 ? 0 : 1);
    A("crShL", "d", `M -60 -101 C -180 -118 -400 -124 ${f(lerp(-600, -520, a))} ${f(lerp(-117, -123, a))} L ${f(lerp(-600, -520, a))} ${f(lerp(-113, -120, a))} C -400 -117 -190 -110 -70 -96 Z`);
    /* nose */
    A("crNd", "opacity", f(Math.min(1, b * 1.8))); A("crBay", "opacity", b > 0.02 ? 1 : 0); A("crBay", "d", BAY(b)); A("crBayD", "opacity", b > 0.6 ? 1 : 0); A("crHL", "opacity", b > 0.3 ? 0 : 1); A("crHh", "d", HLH(b)); A("crBoL", "opacity", f(0.34 * (1 - b))); A("crShut", "opacity", b > 0.3 ? 0 : 0.8);
    A("crBA", "d", BONNET_A(b)); A("crBB", "d", BONNET_B(b)); A("crBE", "d", `M -196 -124 L ${f(-112)} ${f(lerp(-116, -153, b))} C ${f(lerp(-84, -92, b))} ${f(lerp(-113, -138, b))} ${f(lerp(-60, -70, b))} ${f(lerp(-110, -118, b))} ${f(lerp(-38, -47, b))} ${f(lerp(-106, -107, b))}`);
    A("crGr", "transform", `translate(${f(-20 * b)} ${f(3 * b)}) rotate(${f(-13 * b)} -8 -52)`); A("crBu", "transform", `translate(${f(-8 * b)} ${f(3 * b)}) rotate(${f(19 * (q.bum ?? b))} -60 -46)`); A("crBuC", "opacity", b > 0.5 ? 0.8 : 0);
    /* the indicators */
    A("crBf", "fill", bl > 0.35 ? "#FFC64D" : "#3A4552"); A("crBr", "fill", bl > 0.35 ? "#FFC64D" : "#6B0A14"); A("crBm", "opacity", bl > 0.35 ? 1 : 0); A("crGlow", "opacity", f(bl));
    A("crLi", "opacity", a > 0.3 ? 1 : 0); A("crLi", "transform", `translate(${f(q.lightX)} ${f(q.lightY)}) rotate(${f(q.lightR)})`);
    /* the van */
    const sh = q.t == null ? q.vshake : q.vshake * (0.65 * Math.sin(q.t * 83) + 0.35 * Math.sin(q.t * 131)), vr = `translate(0 ${f(1.7 * sh)}) rotate(${f(q.vrock + 0.12 * sh)} -250 -46)`;
    A("crV", "transform", `translate(${f(q.vx)} 0)`); A("crVa", "transform", vr); A("crVb", "transform", vr); A("crV1", "transform", wa(q.vx, VWR)); A("crV2", "transform", wa(q.vx + 9, VWR)); A("crVg", "opacity", f(cl(q.vlamp))); A("crVl", "fill", q.vlamp > 0.35 ? "#FFF6CF" : "#D9DDD6");
    /* Senad */
    const se = q.senad || {}, m = { calm: 0, push: 1, oops: 2 }[se.mood] ?? 0, L = Math.max(-8, Math.min(8, se.look ?? 5)); [0, 1, 2].forEach((i) => A("crS" + i, "opacity", i === m ? 1 : 0));
    A("crSf", "transform", `translate(${f(0.9 * L)} 0)`); A("crSr", "transform", `translate(${f(-0.5 * L)} 0)`); A("crSp", "transform", `translate(${f(0.62 * L)} ${m === 1 ? 1 : 0})`); A("crSe0", "transform", m === 2 ? "translate(-9.6 -13.56) scale(1.12)" : "");
    A("crSh", "transform", `translate(0 ${f(1.2 * sh)}) rotate(${f(m === 1 ? 4 : m === 2 ? -3 : 0)} 80 170)`);
    /* the post */
    const po = Object.assign({ x: q.x + 60, tilt: 0 }, q.post), { lo, B } = postAt(po.tilt), th = po.tilt * Math.PI / 180, up = (y) => { const w = rot(0, y + KINK, th); return `${f(B[0] + w[0])} ${f(B[1] + w[1])}`; }, dn = (y) => rot(0, y, lo * Math.PI / 180).map(f).join(" ");
    A("crP", "transform", `translate(${f(po.x)} 0)`); A("crPl", "transform", `rotate(${f(lo)})`); const pd = `M ${dn(-46)} L ${dn(-KINK + 16)} Q ${f(B[0])} ${f(B[1])} ${up(-KINK - 16)} L ${up(-TOP + 18)}`; A("crPp", "d", pd); A("crPq", "d", pd); A("crPq", "transform", `translate(${f(-2.6 * Math.cos(th))} ${f(-2.6 * Math.sin(th) * -1 * -1)})`);
    A("crPh", "transform", `translate(${f(B[0])} ${f(B[1])}) rotate(${f(po.tilt)}) translate(0 ${KINK})`); A("crPb", "opacity", po.dark ? 1 : 0); A("crPk", "opacity", Math.abs(po.tilt) > 14 ? 0.9 : 0); A("crPk", "d", `M ${f(B[0] - 3)} ${f(B[1] + 8)} l 7 -4 M ${f(B[0] - 4)} ${f(B[1] + 2)} l 7 -5`);
  }
  window.CARS = { html, pose, SEDAN_L, VAN_L, SENAD, POST_ON_ROOF, AT_POST, touch: (x, hit1 = 0) => x - 611 + 32 * cl(hit1), ROOF_X };
})();
