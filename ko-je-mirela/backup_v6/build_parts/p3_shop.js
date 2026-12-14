  /* ---------------------------------------------------------------- MIRELA'S SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 66, RY = 452, RS = 1.16;
  const DOOR = { x: -520, w: 210, y: -20 }, TAG = { x: 252, y: 448 };
  const WC = { wall: "#CDBCE8", st: "rgba(255,255,255,.22)", wain: "#8C74B8", wainL: "#9A84C4", trim: "#FBF3DF" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 220, 8400, 1400, WC.wain) + rect(-4200, 204, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 262, 252, 400, WC.wainL, 10);
    return s;
  }
  function shopThings() {
    // on the wall behind the chair: the price list, the clock, the window with the SAME curtain
    let s = `<g id="prc"><g transform="translate(-200 -262)">${rect(-92, 0, 184, 222, INK, 12)}${rect(-80, 12, 160, 198, "#FBF8F0", 7)}${txt(0, 52, 28, INK, "CIJENE")}${[["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].map(([a, b], i) => `<text x="-68" y="${100 + i * 44}" font-family="Plus Jakarta Sans" font-weight="700" font-size="21" fill="${INK}">${a}</text><text x="68" y="${100 + i * 44}" font-family="Plus Jakarta Sans" font-weight="800" font-size="21" fill="${INK}" text-anchor="end">${b}</text>`).join("")}</g></g>`;
    s += clockG("sc", 262, -300, 56);
    const wx = 190, wy = -190, ww = 300, wh = 290;
    s += rect(wx - 18, wy - 18, ww + 36, wh + 36, WC.trim, 6) + rect(wx, wy, ww, wh, "#8FA3DC") + rect(wx, wy + 170, ww, 120, "#F2B5A8") + `<g id="curt">${[0, 1, 2, 3, 4, 5, 6].map((i) => rect(wx + i * 43, wy, 44, wh, i % 2 ? "#FBE3A6" : "#F7D88C")).join("")}</g>` + rect(wx - 6, wy - 6, ww + 12, 24, "#E0506A", 6) + Array.from({ length: 9 }, (_, i) => circ(wx + 10 + i * 35, wy + 20, 14, "#E0506A")).join("");
    // far left: the door (its leaf opens), the street outside
    const { x, w, y } = DOOR; s += rect(x - 24, y - 24, w + 48, 660, WC.trim, 4) + rect(x, y, w, 636, "#8FA3DC") + rect(x, y + 330, w, 306, "#F2B5A8") + rect(x, 560, w, 56, "#D9C7C2") + rect(x + 120, y + 200, 90, 400, "#7FA99C") + rect(x + 140, y + 230, 40, 50, "#FBE08F", 3) + rect(x + 140, y + 310, 40, 50, "#FBE08F", 3);
    s += `<g id="leafM"><g>${rect(0, 0, w, 636, "#2E7A78", 4)}${rect(26, 30, w - 52, 280, "#B9C6E6", 8)}${rect(26, 350, w - 52, 240, "#38908D", 8)}${circ(w - 24, 336, 11, GOLD)}</g></g>`;
    s += rect(x + w / 2 - 3, y - 60, 6, 40, INK) + `<g id="bellM">${path(`M${x + w / 2 - 24} ${y - 6} q4 -36 24 -36 q20 0 24 36z`, GOLD)}${circ(x + w / 2, y - 4, 6, INK)}</g>`;
    return s;
  }
  function lapS() { let g = ""; const pc = LOOK.denis.pants;
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  const sideTable = () => rect(TAG.x - 8, 520, 16, 130, WOODD, 4) + ell(TAG.x, 654, 44, 9, WOODD) + rect(TAG.x - 70, 506, 140, 18, WOOD, 8) + `<g id="sbq"><g transform="translate(${TAG.x} 470) scale(.82)">${bouquet()}</g></g>` + path(`M${TAG.x - 40} 440 H${TAG.x + 40} L${TAG.x + 32} 508 H${TAG.x - 32}Z`, "#7FB4C4") + rect(TAG.x - 44, 434, 88, 12, "#9CCBD6", 5)
    + `<g id="tag">${line(`M${TAG.x + 4} 420 Q${TAG.x - 10} 434 ${TAG.x - 6} 446`, "#C8343B", 3)}<g transform="translate(${TAG.x - 2} 472) rotate(-4)"><g id="tagT">${rect(-48, -28, 96, 56, "#FFFDF6", 6, 'stroke="#C8343B" stroke-width="2.5"')}<g id="tagW">${txt(0, -4, 19, INK, "ZA MAJU")}${txt(0, 17, 17, "#C8343B", "5 godina")}</g></g></g></g>`;
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#C8343B" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#C8343B" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const combG = (id) => `<g id="${id}">${rect(-12, -70, 18, 120, "#D8573F", 6)}${Array.from({ length: 10 }, (_, i) => rect(-30, -64 + i * 8.5, 20, 4.5, "#D8573F", 2)).join("")}</g>`;
  const leaves = () => Array.from({ length: 9 }, (_, i) => `<g id="lf${i}" opacity="0">${[0, 60, 120].map((r) => `<path d="M-12 0 H12" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" transform="rotate(${r})"/>`).join("") + circ(0, 0, 4.5, "#FFFFFF")}</g>`).join("") + [0, 1, 2, 3].map((i) => `<g id="wd${i}" opacity="0">${line("M0 0 H150 q26 0 26 -18 q0 -16 -16 -14", "#FFFFFF", 7)}</g>`).join("");
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1250, html: svgAt(-900, -500, 1800, 1300, shopThings()) },
      { Z: 1080, html: P2.el("sj0", LOOK.majaC, -404, 620), on: (t) => t < c.close + 0.2 },
      { Z: 1080, html: svgAt(-800, -200, 800, 1000, armP("sj0L", LOOK.majaC) + armP("sj0R", LOOK.majaC)), on: (t) => t < c.close + 0.2 },
      { Z: 1000, html: P2.el("mir", LOOK.mirela, RX, RY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("sd", LOOK.denisH, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lapS() + `<g id="cape">${cape()}</g>`) },
      { Z: 1000, html: svgAt(-500, -300, 1000, 1000, armP("miR", LOOK.mirela, 31) + combG("comb") + `<g id="combH">${[0, 1, 2].map((i) => rect(-24, -15 + i * 11, 26, 10, S.b, 5)).join("")}</g>` + scissG("sci") + armP("miL", LOOK.mirela, 31) + `<g id="sciH">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5)).join("")}</g>` + Array.from({ length: 8 }, (_, i) => `<path id="fh${i}" d="M-10 0 q10 -9 20 0" stroke="${DK}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>`).join("")) },
      { Z: 985, html: svgAt(100, 100, 500, 700, sideTable()) },
      { Z: 985, html: P2.el("sj", LOOK.majaC, 0, 640) + svgAt(-900, -300, 1200, 1100, armP("sjL", LOOK.majaC) + armP("sjR", LOOK.majaC)), on: (t) => t >= c.close + 0.2 },
      { Z: 950, html: svgAt(-900, -400, 1800, 1200, leaves()) },
    ]);
  }
