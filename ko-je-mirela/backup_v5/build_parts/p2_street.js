  /* ---------------------------------------------------------------- STREET ----------------------------------------------------------------
     one street, three stops: A (the tree), B (the flower stall), C (the door KOD MIRELE). Early evening, flat colours. */
  const XB = 1500, XC = 3000, TREE = 60, DRS = { x: XC + 92, w: 190, y: 96 }, WIN = { x: XC - 330, w: 350, y: 110, h: 270 }, FCL = { x: XC - 155, y: 14 };
  function skyS() {
    return rect(-7000, -4000, 16000, 5200, "#8FA3DC") + rect(-7000, -900, 16000, 2000, "#B9A9DC") + rect(-7000, -420, 16000, 1500, "#F2B5A8") + rect(-7000, -60, 16000, 1200, "#F8CFA6") + [[-500, -1000], [900, -860], [2300, -1040], [3700, -900]].map(([x, y]) => path(`M${x} ${y} q60 -60 150 -26 q60 -60 150 0 q90 -10 90 44 h-420 q-30 -8 30 -18Z`, "#DCCBEA")).join("");
  }
  function housesS() {
    let s = ""; const C = [["#D9826E", "#A9584A"], ["#E9C77E", "#B98B42"], ["#7FA99C", "#54796C"], ["#E3A06C", "#B06E40"], ["#8FA8CC", "#5F7BA3"], ["#CF8F9E", "#9C5F70"]];
    for (let k = 0; k < 15; k++) { const x = -2200 + k * 480, w = 452, h = [900, 700, 1020, 760, 940, 820][k % 6], [col, rf] = C[k % 6];
      s += rect(x, 560 - h, w, h + 400, col) + path(`M${x - 14} ${562 - h} L${x + w / 2} ${562 - h - 120} L${x + w + 14} ${562 - h}Z`, rf) + path(`M${x + w / 2 - 110} ${562 - h - 64} L${x + w / 2} ${562 - h - 128} L${x + w / 2 + 110} ${562 - h - 64} q-18 22 -36 4 q-18 24 -38 2 q-18 26 -36 0 q-20 24 -38 0 q-16 20 -36 -2 q-20 16 -36 -4Z`, "#FFFFFF");
      for (let r = 0; r < Math.floor(h / 170); r++) for (let i = 0; i < 3; i++) { const wx = x + 48 + i * 146, wy = 600 - h + r * 170; s += rect(wx - 6, wy - 6, 76, 102, "#FBF3DF", 5) + rect(wx, wy, 64, 90, (r * 2 + i + k) % 3 ? "#FBE08F" : "#6F86A8", 3) + rect(wx + 29, wy, 6, 90, "#FBF3DF"); } }
    return s;
  }
  const pave = () => rect(-7000, 560, 16000, 1400, "#8E8AA0") + rect(-7000, 596, 16000, 1400, "#D9C7C2") + rect(-7000, 596, 16000, 14, "#B9A5A4") + Array.from({ length: 90 }, (_, i) => line(`M${-5000 + i * 150} 610 L${-8200 + i * 250} 1500`, "#C8B4B0", 4)).join("") + [700, 830, 1040].map((y) => line(`M-7000 ${y} H9000`, "#C8B4B0", 4)).join("");
  const treeG = () => path(`M${TREE - 40} 612 Q${TREE - 30} 300 ${TREE - 34} -300 H${TREE + 34} Q${TREE + 30} 300 ${TREE + 42} 612 Q${TREE} 600 ${TREE - 40} 612Z`, "#7A5238") + path(`M${TREE + 8} 606 Q${TREE + 10} 300 ${TREE + 10} -300 H${TREE + 34} Q${TREE + 30} 300 ${TREE + 42} 612Z`, "#6A452E") + line(`M${TREE - 18} 120 q6 60 0 120 M${TREE + 4} 260 q6 50 -2 110 M${TREE - 22} 400 q8 50 0 100`, "#5E3E26", 5)
    + [["M-10 120 Q-60 20 -150 -40", 26], ["M0 60 Q60 -40 150 -70", 26], ["M-90 0 Q-120 -60 -110 -130", 15], ["M80 -40 Q110 -110 90 -170", 15], ["M-4 -60 Q-30 -160 -70 -220", 22], ["M6 -80 Q40 -190 30 -260", 20], ["M110 -60 Q150 -110 200 -120", 12], ["M-120 -26 Q-170 -30 -200 -80", 12]].map(([d, w]) => `<g transform="translate(${TREE} -60)">${line(d, "#7A5238", w)}</g>`).join("")
    + [[-126, -36, 54, -24], [118, -70, 50, -14], [-96, -100, 26, 60], [92, -126, 26, -60], [166, -116, 34, -10]].map(([x, y, w, r]) => ell(TREE + x, y - 72, w / 2, 8, "#FFFFFF", `transform="rotate(${r} ${TREE + x} ${y - 72})"`)).join("") + ell(TREE, 606, 74, 13, "#FFFFFF");
  const flower = (x, y, col, r) => { let s = ""; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + x; s += circ(x + r * 0.58 * Math.cos(a), y + r * 0.58 * Math.sin(a), r * 0.46, col); } return s + circ(x, y, r * 0.36, col === "#F6D36B" ? "#C77F2A" : "#E7B23C"); };
  const FC = ["#E8637A", "#F6D36B", "#F2EFE6", "#F0A04B", "#C88BD0"];
  function bucket(x, y, k, w = 92) {
    const P = Array.from({ length: 9 }, (_, i) => [x - 40 + (i % 3) * 40 + ((i * 7) % 5 - 2) * 3, y - 96 + Math.floor(i / 3) * 24 - (i % 2) * 8]);
    return P.map(([fx, fy]) => line(`M${f1(x + (fx - x) * 0.4)} ${y} L${f1(fx)} ${f1(fy)}`, "#3F8A58", 5)).join("") + P.map(([fx, fy]) => flower(fx, fy, FC[k % 5], 20)).join("")
      + path(`M${x - w / 2} ${y - 26} H${x + w / 2} L${x + w / 2 - 10} ${y + 56} H${x - w / 2 + 10}Z`, ["#7FB4C4", "#C9CED3", "#E9CFA3"][k % 3]) + rect(x - w / 2 - 4, y - 32, w + 8, 12, ["#6A9DAE", "#A9B1B7", "#CFB080"][k % 3], 5);
  }
  const stallBack = () => rect(XB - 236, -200, 16, 830, "#8A5A3B", 4) + rect(XB + 186, -200, 16, 830, "#8A5A3B", 4);
  const stallFront = () => rect(XB - 250, 470, 466, 150, "#A87142", 6) + [0, 1, 2, 3, 4].map((i) => rect(XB - 244 + i * 92, 478, 84, 136, i % 2 ? "#B98050" : "#C08A58", 4)).join("") + [0, 1, 2, 3].map((i) => bucket(XB - 190 + i * 112, 430, i)).join("");
  function canopy() { let s = ""; const n = 9, x0 = XB - 290, w = 550 / n; for (let i = 0; i < n; i++) { const x = x0 + i * w, col = i % 2 ? "#FBF3DF" : "#E0506A"; s += rect(x, -180, w + 0.5, 150, col) + path(`M${f1(x)} -31 h${f1(w)} q0 34 -${f1(w / 2)} 34 q-${f1(w / 2)} 0 -${f1(w / 2)} -34Z`, col); } return s + rect(x0, -180, 550, 12, "rgba(0,0,0,.10)") + rect(XB - 135, -150, 240, 72, INK, 12) + txt(XB - 15, -98, 46, "#FBF8F0", "CVIJEĆE", 'letter-spacing="1"'); }
  /* the house of KOD MIRELE: a hole for the door */
  function facade() {
    const { x, w, y } = DRS; let s = `<path fill-rule="evenodd" d="M${XC - 900} -3000 H${XC + 900} V600 H${XC - 900}Z M${x} ${y} V600 H${x + w} V${y}Z" fill="#B7739A"/>`;
    for (let r = 0; r < 26; r++) for (let i = 0; i < 12; i++) if ((r * 5 + i * 3) % 7 === 0) { const bx = XC - 880 + i * 150 + (r % 2) * 60, by = -640 + r * 48; if (by > 540 || (by > 60 && bx > WIN.x - 110 && bx < x + w + 60) || (by > -200 && bx > XC - 290 && bx < XC + 340)) continue; s += rect(bx, by, 58, 20, "#C585AA", 4); }
    s += `<path fill-rule="evenodd" d="M${x - 24} ${y - 24} H${x + w + 24} V600 H${x - 24}Z M${x} ${y} V600 H${x + w} V${y}Z" fill="#FBF3DF"/>` + rect(x - 40, 594, w + 80, 20, "#A58E9A", 4);
    // the window: the lit curtain, the frame, the sill
    s += rect(WIN.x - 20, WIN.y - 20, WIN.w + 40, WIN.h + 40, "#FBF3DF", 6) + rect(WIN.x, WIN.y, WIN.w, WIN.h, "#FBE3A6");
    s += `<clipPath id="winC"><rect x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}"/></clipPath><g clip-path="url(#winC)">${shadowsG()}</g>`;
    for (let i = 0; i < 8; i++) s += rect(WIN.x + 6 + i * 45, WIN.y, 15, WIN.h, "rgba(199,127,72,.16)");
    s += rect(WIN.x - 6, WIN.y - 6, WIN.w + 12, 24, "#E0506A", 6) + Array.from({ length: 10 }, (_, i) => circ(WIN.x + 14 + i * 36, WIN.y + 20, 14, "#E0506A")).join("") + rect(WIN.x - 34, WIN.y + WIN.h + 14, WIN.w + 68, 20, "#E9D9C0", 6);
    s += rect(XC + 54, -128, 266, 176, INK, 18) + rect(XC + 64, -118, 246, 156, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(XC + 187, -52, 56, GOLD, "KOD") + txt(XC + 187, 14, 56, GOLD, "MIRELE", 'letter-spacing="1"') + clockG("fc", FCL.x, FCL.y, 50);
    return s;
  }
  /* the shadows: he sits, she bends over his head. It looks like an embrace; it is a haircut */
  function shadowsG() {
    const D = "#8B5A4A", mx = WIN.x + 130, by = WIN.y + WIN.h;
    return `<g opacity=".82"><g id="shHe"><path d="M${mx - 86} ${by + 10} Q${mx - 84} ${by - 62} ${mx - 30} ${by - 74} H${mx + 30} Q${mx + 84} ${by - 62} ${mx + 86} ${by + 10}Z" fill="${D}"/>${circ(mx, by - 118, 44, D)}${[[-34, -140, 20], [0, -160, 26], [32, -142, 22], [-44, -112, 14], [42, -110, 14]].map(([a, b, r]) => circ(mx + a, by + b, r, D)).join("")}${rect(mx - 16, by - 86, 32, 24, D)}</g>
      <g id="shShe"><path d="M${mx + 72} ${by + 10} L${mx + 84} ${by - 106} Q${mx + 88} ${by - 136} ${mx + 122} ${by - 138} Q${mx + 160} ${by - 136} ${mx + 166} ${by - 100} L${mx + 178} ${by + 10}Z" fill="${D}"/>${circ(mx + 112, by - 180, 38, D)}${circ(mx + 120, by - 214, 26, D)}${circ(mx + 92, by - 204, 18, D)}${circ(mx + 142, by - 196, 20, D)}<g id="shArm">${line(`M${mx + 104} ${by - 118} Q${mx + 66} ${by - 112} ${mx + 34} ${by - 150}`, D, 21)}${line(`M${mx + 104} ${by - 108} Q${mx + 60} ${by - 70} ${mx + 30} ${by - 104}`, D, 21)}</g></g></g>`;
  }
  const doorS = () => `<g>${rect(0, 0, DRS.w, 504, "#2E7A78", 4)}${rect(26, 30, DRS.w - 52, 230, "#F8DFA0", 8)}${rect(DRS.w / 2 - 4, 30, 8, 230, "#2E7A78")}${rect(26, 300, DRS.w - 52, 170, "#38908D", 8)}${circ(DRS.w - 20, 284, 10, GOLD)}</g>`;
  /* the people change place in the middle of the whip, never while we look at them */
  const ST = c.stall + 0.16, DO = c.door + 0.15;
  const majZ = (t) => (t < ST ? 1160 : t < DO ? 1040 : 1000);
  const inStreet = (t) => t >= c.street && t < c.burst;
  function streetSet() {
    makeSet("street", [
      { Z: 4000, html: svgAt(-7000, -4000, 16000, 6000, skyS()) },
      { Z: 1900, html: svgAt(-3000, -1200, 9000, 2400, housesS()) },
      { Z: 1320, html: svgAt(-7000, 560, 16000, 1400, pave()) },
      { Z: 1200, html: svgAt(DRS.x - 30, 60, 260, 560, rect(DRS.x - 20, 70, 240, 540, "#F8DFA0") + rect(DRS.x - 20, 440, 240, 170, "#E3A877")), on: (t) => t >= c.door },
      { Z: 1200, html: P2.el("dBin", LOOK.denisS, DRS.x + DRS.w / 2, 606, 1) + svgAt(DRS.x - 100, 0, 500, 700, `<g id="bqB">${bouquet()}</g>`), on: (t) => t >= c.in + 0.3 && t < c.shut + 0.1 },
      { Z: 1200, html: svgAt(DRS.x - 300, 0, 800, 700, `<g id="leafSW">${doorS()}</g>`), on: (t) => t >= c.door },
      { Z: 1200, html: svgAt(XC - 900, -3000, 1800, 3700, facade()), on: (t) => t >= c.door - 0.3 },
      { Z: 1080, html: svgAt(XB - 400, -400, 800, 1100, stallBack()) },
      { Z: 1060, html: P2.el("vend", LOOK.vendor, XB + 58, 600) + svgAt(XB - 300, -100, 700, 800, armP("vL", LOOK.vendor) + armP("vR", LOOK.vendor)), on: (t) => t >= c.stall && t < c.door + 0.3 },
      { Z: 1300, zf: majZ, html: P2.el("mj", LOOK.majaC, 0, GY), on: inStreet },
      { Z: 1040, html: svgAt(XB - 260, 100, 300, 300, `<g id="mjF" opacity="0">${flower(-34, 4, "#F6D36B", 24)}${flower(2, -14, "#E8637A", 27)}${flower(38, 4, "#F2EFE6", 24)}${ell(-58, 14, 22, 9, "#3F8A58", 'transform="rotate(20 -58 14)"')}${ell(62, 14, 22, 9, "#3F8A58", 'transform="rotate(-20 62 14)"')}</g>`) },
      { Z: 1150, html: svgAt(-500, -800, 1200, 1500, treeG()) },
      { Z: 1000, html: svgAt(XB - 400, 200, 800, 500, stallFront()) },
      { Z: 990, html: svgAt(XB - 400, -300, 800, 500, canopy()) },
      { Z: 960, html: P2.el("dn", LOOK.denisS, 0, GY) + svgAt(-300, -300, 2600, 1100, armP("dnL", LOOK.denis) + `<g id="bq" opacity="0">${bouquet()}</g>` + armP("dnR", LOOK.denis)), on: (t) => t >= c.street && t < DO },
      { Z: 1120, html: P2.el("dB", LOOK.denisS, DRS.x + DRS.w / 2, 606, 1) + svgAt(DRS.x - 100, 0, 500, 700, `<g id="bqA">${bouquet()}</g>`), on: (t) => t >= c.door && t < c.in + 0.3 },
    ]);
  }
