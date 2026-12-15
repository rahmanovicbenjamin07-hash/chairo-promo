  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = -312, HZl = 985;                              // Adnan on the waiting chair
  const ZX = 58, ZY = 410, ZS = 1.35;                      // Kenan behind the barber chair (the chair + the cape hide where his legs end)
  const DX = -70, DSY = 730, DSS = 1.52, DZ = 950;         // the groom on his feet
  const CLK = { x: -400, y: -560, r: 112 }, SU = { x: 720, y: -80 };
  const WC = { wall: "#BFDCD2", st: "rgba(255,255,255,.24)", wain: "#2E6E69", wainL: "#3A7D77", trim: "#E7C266" };

  /* one white flower (the groom's lapel = the one in Adnan's hair = the one on his suit in the hall) */
  const flowerG = (x, y, r) => { let s = ""; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; s += circ(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r * 0.5, "#FBF8F0", 'stroke="#D8CDB4" stroke-width="1.5"'); } return s + circ(x, y, r * 0.36, "#E7C266"); };
  function bouquet() {
    /* the bridal bouquet: white + rose; the grip = (0,0), the flowers ~100 above it */
    const FL = [[-62, -100, "#FBF8F0", 26], [-30, -138, "#E58A9B", 26], [12, -148, "#FBF8F0", 28], [52, -130, "#E58A9B", 25], [72, -92, "#FBF8F0", 24], [-22, -96, "#FBF8F0", 27], [24, -102, "#E58A9B", 28], [-48, -62, "#E58A9B", 23], [52, -58, "#FBF8F0", 22], [2, -64, "#FBF8F0", 25]];
    let s = ""; [[-92, -108, -62], [96, -104, 62], [-56, -166, -26], [50, -168, 24], [0, -182, 0], [-86, -62, -96], [86, -54, 98]].forEach(([x, y, r]) => (s += ell(x, y, 13, 30, "#3F8A58", `transform="rotate(${r} ${x} ${y})"`)));
    s += circ(0, -100, 84, "#4E9A66") + path("M-30 -34 Q0 -22 30 -34 L16 34 Q0 42 -16 34Z", "#FBF8F0") + line("M-22 -6 H22 M-20 8 H20", "#E7C266", 6);
    FL.forEach(([x, y, col, r], k) => { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + k; s += circ(x + r * 0.58 * Math.cos(a), y + r * 0.58 * Math.sin(a), r * 0.48, col); } s += circ(x, y, r * 0.34, col === "#FBF8F0" ? "#E7C266" : "#B94E64"); });
    return s + `<g class="rib">${line("M10 30 Q26 52 18 78 M-4 34 Q-12 58 -2 84", "#E58A9B", 7)}</g>`;
  }
  function suitG() {
    /* the groom's suit on its hanger (centre SU.x, SU.y): the jacket, the white flower, the tag */
    const { x, y } = SU; let s = rect(x - 150, y - 262, 300, 18, WOODD, 8) + line(`M${x} ${y - 208} V${y - 256} q0 -24 16 -24 q18 2 14 22`, CHROME2, 8) + path(`M${x - 92} ${y - 176} Q${x} ${y - 246} ${x + 92} ${y - 176} L${x + 92} ${y - 162} H${x - 92}Z`, WOOD);
    s += rect(x - 64, y + 120, 56, 150, "#1A1D24", 6) + rect(x + 8, y + 120, 56, 150, "#1A1D24", 6);
    s += path(`M${x - 40} ${y - 196} L${x - 128} ${y - 158} Q${x - 152} ${y - 144} ${x - 154} ${y - 112} L${x - 164} ${y + 118} L${x - 116} ${y + 122} L${x - 108} ${y - 40} L${x - 104} ${y + 158} H${x + 104} L${x + 108} ${y - 40} L${x + 116} ${y + 122} L${x + 164} ${y + 118} L${x + 154} ${y - 112} Q${x + 152} ${y - 144} ${x + 128} ${y - 158} L${x + 40} ${y - 196}Z`, "#23272F");
    s += path(`M${x - 40} ${y - 196} Q${x} ${y - 176} ${x + 40} ${y - 196} L${x} ${y + 10}Z`, "#FBF8F0") + path(`M${x - 40} ${y - 196} L${x - 74} ${y - 130} L${x - 46} ${y - 106} L${x} ${y + 14} L${x - 18} ${y - 80}Z M${x + 40} ${y - 196} L${x + 74} ${y - 130} L${x + 46} ${y - 106} L${x} ${y + 14} L${x + 18} ${y - 80}Z`, "#363C47");
    s += `<g id="sbow">`+path(`M${x - 34} ${y - 182} L${x} ${y - 164} L${x - 34} ${y - 142}Z M${x + 34} ${y - 182} L${x} ${y - 164} L${x + 34} ${y - 142}Z`, INK) + circ(x, y - 163, 9, INK)+"</g>" + circ(x, y + 50, 7, "#0E1014") + circ(x, y + 92, 7, "#0E1014") + line(`M${x - 104} ${y - 70} V${y + 110} M${x + 104} ${y - 70} V${y + 110}`, "#15181E", 5);
    s += flowerG(x + 72, y - 74, 25) + path(`M${x + 62} ${y - 48} q10 20 4 34 M${x + 80} ${y - 50} q2 18 12 28`, "none", 'stroke="#3F8A58" stroke-width="6" stroke-linecap="round"');
    return s;
  }
  const tagG = () => `<g id="tag">${line("M0 0 L0 34", "#8C6A3A", 5)}${rect(-182, 24, 364, 144, "#FBF8F0", 14, `stroke="${INK}" stroke-width="5"`)}${circ(0, 42, 8, "#8C6A3A")}${txt(0, 106, 48, INK, "MLADOŽENJA")}${txt(0, 150, 42, "#8C2F39", "Damir")}</g>`;
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    // the shop window (left): houses across the street
    s += `<g transform="translate(140 0)">`; s += rect(-1130, -420, 470, 520, "#FBF3DF", 14) + rect(-1106, -396, 422, 472, "#F3A98C", 6) + `<svg x="-1106" y="-396" width="422" height="472" viewBox="0 0 422 472">` + rect(0, 0, 422, 90, "#8FA6CC") + rect(0, 90, 422, 70, "#D9A7B0") + rect(0, 230, 422, 200, "#F8CF8E") + circ(316, 178, 62, "#F6B24A") + circ(316, 178, 44, "#FBD777") + rect(0, 214, 140, 260, "#E0785A") + path("M-10 216 L70 140 L150 216Z", "#B65440") + rect(150, 170, 130, 310, "#F1D38A") + path("M140 172 L215 100 L290 172Z", "#C99A44") + rect(292, 236, 150, 240, "#D98C7A") + path("M282 238 L360 170 L440 238Z", "#A85A4C") + [[24, 250], [80, 250], [174, 210], [226, 210], [174, 290], [226, 290], [318, 276], [370, 276], [24, 330], [80, 330]].map(([a, b]) => rect(a, b, 34, 46, "#FBF3DF", 3) + rect(a + 4, b + 4, 26, 38, "#6E93AC", 2)).join("") + rect(0, 420, 422, 60, "#8E979D") + `</svg>` + rect(-902, -396, 12, 472, "#FBF3DF") + rect(-1106, -170, 422, 12, "#FBF3DF") + rect(-1150, 96, 510, 24, WOODD, 6) + "</g>";
    // the price list between the chair and the suit
    s += rect(190, -330, 212, 280, INK, 14) + rect(204, -316, 184, 252, "#FBF8F0", 8) + txt(296, -274, 30, INK, "CIJENE");
    [["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].forEach(([a, b], i) => { s += `<text x="218" y="${-220 + i * 54}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="${INK}">${a}</text><text x="374" y="${-220 + i * 54}" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${INK}" text-anchor="end">${b}</text>`; });
    s += `<g id="scAll">${clockG("sc", CLK.x, CLK.y, CLK.r)}</g>` + rect(-190, -736, 500, 130, INK, 20) + txt(60, -643, 82, GOLD, "KENAN", 'letter-spacing="6"');
    // the suit, and the bouquet in a glass on the shelf under it
    s += `<g id="suitW">${suitG()}</g><g transform="translate(${SU.x - 8} ${SU.y + 2})">${tagG()}</g>`;
    s += `<g id="bqW"><g transform="translate(${SU.x + 300} ${SU.y + 196}) scale(.98)">${bouquet()}</g></g>` + rect(SU.x + 254, SU.y + 178, 92, 112, "#9CCBD6", 16) + rect(SU.x + 262, SU.y + 218, 76, 66, "#7FB6C4", 10) + rect(SU.x + 208, SU.y + 286, 190, 22, WOODD, 8);
    return s;
  }
  const LEATHER = "#DDA23A", LEATH2 = "#C48A28";
  function chairBack() {
    let s = rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6);
    return s + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  }
  function chairFront() {
    let s = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8);
    s += rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    return s + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  }
  const lap = (pc, x, y0, y1, w = 34) => [-1, 1].map((sx) => { const cx = x + sx * 23; return rect(cx - w / 2, y0, w, y1 - y0, pc, 13) + ell(cx, y0 + 9, w / 2 + 3, 15, pc) + ell(cx + sx * 4, y1, 22, 10, "#1c1c1c"); }).join("");
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    return s + `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#E0603F"/>`;
  }
  /* the waiting chair (wood) */
  const wchairB = () => rect(HX - 92, 350, 18, 360, WOOD, 8) + rect(HX + 74, 350, 18, 360, WOOD, 8) + rect(HX - 96, 350, 192, 30, WOOD, 12) + rect(HX - 84, 420, 168, 24, WOODD, 8) + rect(HX - 84, 486, 168, 24, WOODD, 8) + ell(HX, 716, 120, 14, "rgba(0,0,0,.18)");
  const wchairF = () => rect(HX - 98, 584, 196, 30, WOOD, 12) + rect(HX - 92, 606, 184, 10, WOODD, 4) + rect(HX - 92, 610, 18, 106, WOOD, 6) + rect(HX + 74, 610, 18, 106, WOOD, 6);
  /* the wedding invitation */
  function inviteG() {
    let s = rect(-104, -112, 208, 224, "#E58A9B", 12) + rect(-95, -103, 190, 206, "#FBF8F0", 8);
    s += path("M0 -50 C-12 -72 -44 -62 -38 -36 C-34 -18 -12 -8 0 4 C12 -8 34 -18 38 -36 C44 -62 12 -72 0 -50Z", "#D8475E") + txt(0, -76, 21, "#8C2F39", "VJENČANJE", 'letter-spacing="1"') + txt(0, 46, 27, INK, "Amra i Damir", 'letter-spacing="-0.8"') + txt(0, 80, 22, "#8C2F39", "danas u 18 h");
    return s;
  }
  const scissG = (id) => `<g id="${id}"><g class="b1"><path d="M-5 0 L-3 -74 Q2 -80 5 -72 L6 0Z" fill="${CHROME}"/><circle cx="-13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g><g class="b2"><path d="M-6 0 L-5 -72 Q-2 -80 3 -74 L5 0Z" fill="${CHROME2}"/><circle cx="13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g></g>`;
  let hairs = ""; for (let i = 0; i < 12; i++) hairs += `<path id="fh${i}" d="M-11 0 q11 -10 22 0" stroke="${HAIRC}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`;

  function counter() {
    let s = rect(-900, 0, 2900, 900, WOODD) + rect(-900, 0, 2900, 34, "#9A6B43") + rect(-900, 34, 2900, 8, "rgba(0,0,0,.2)");
    s += rect(60, -148, 84, 150, "#2E6E69", 18) + rect(60, -100, 84, 52, "#F4F1EA") + rect(84, -176, 36, 32, INK, 6) + path("M44 -206 h80 v32 h-52 l-12 24 h-12z", INK);
    s += rect(196, -96, 96, 98, "#9CCBD6", 14) + rect(188, -110, 112, 24, CHROME, 8) + rect(214, -196, 13, 110, INK, 5) + rect(240, -214, 15, 128, "#E0603F", 5) + rect(268, -184, 12, 96, GOLD, 5);
    return s + path("M852 -44 h104 l-12 46 h-80z", "#F4F1EA") + path("M876 -92 q28 -22 56 0 l-6 52 h-44z", GOLD) + rect(892, -150, 24, 62, INK, 8);
  }
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut);
  const ctTop = (t) => (SHELF(t) ? 1600 : 2100);
  const ADN_W = (t) => t < c.chair && !SHELF(t), DAM_ON = (t) => t < c.stand && !SHELF(t), DAMS_ON = (t) => inW(t, c.stand, c.chair), ADN_C = (t) => t >= c.chair;
  const CAPE_ON = (t) => !SHELF(t) && (t < c.off + 0.6 || t >= c.chair), CHAIR_ON = (t) => !SHELF(t);

  function bedWall() {
    let s = rect(-3000, -2400, 6000, 4800, "#8593BD"); for (let x = -3000; x < 3000; x += 150) s += rect(x, -2400, 60, 4800, "rgba(255,255,255,.2)");
    s += rect(-620, -420, 420, 460, "#FBF3DF", 14) + rect(-596, -396, 372, 412, "#26335E", 6) + circ(-330, -290, 44, "#F6E7B8") + circ(-312, -302, 38, "#26335E") + [[-540, -330], [-470, -250], [-540, -170], [-380, -180], [-290, -130]].map(([a, b]) => circ(a, b, 6, "#F6E7B8")).join("") + rect(-596, -40, 372, 56, "#3D4A78") + rect(-418, -396, 12, 412, "#FBF3DF") + path("M-660 -450 H-560 Q-570 -200 -640 70 H-680Z M-160 -450 H-260 Q-250 -200 -180 70 H-140Z", "#E0785A");
    return s + clockG("bc", 330, -230, 110);
  }
  function shopSet() {
    makeSet("bed", [
      { Z: 1500, html: svgAt(-3000, -2400, 6000, 4800, bedWall()) },
      { Z: 1000, html: svgAt(-700, 0, 1400, 900, rect(-330, 250, 660, 420, WOOD, 40) + rect(-300, 280, 600, 380, WOODD, 26) + rect(-190, 300, 380, 190, "#FBF8F0", 60)) },
      { Z: 1000, html: P2.el("adnB", LOOK.adnan, 0, 700) },
      { Z: 1000, html: svgAt(-1400, 300, 2800, 1300, path("M-420 560 Q-300 520 -150 548 Q0 570 150 548 Q300 520 420 560 L480 1500 H-480Z", "#E7A93B") + path("M-420 560 Q-300 520 -150 548 Q0 570 150 548 Q300 520 420 560 L424 616 Q300 576 150 604 Q0 626 -150 604 Q-300 576 -424 616Z", "#FBF8F0") + zArm("bL", LOOK.adnan.shirt, S.a, 30) + zArm("bR", LOOK.adnan.shirt, S.a, 30) + `<g id="bPh">${rect(-34, -62, 68, 124, INK, 12)}${circ(-18, -44, 6, "#515151")}</g>` + `<g id="bF">${[-1, 1].map((s) => [0, 1, 2].map((i) => rect(s * 30 - 11, -12 + i * 13, 22, 11, S.a, 5)).join("")).join("")}</g>`) },
    ]);
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1400, html: svgAt(-3000, -2000, 6000, 4000, rect(-3000, -2000, 6000, 4000, "rgba(28,36,78,.42)")), on: SHELF },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: P2.el("kenan", LOOK.kenan, ZX, ZY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()), on: CHAIR_ON },
      { Z: 1000, html: P2.el("damB", LOOK.damB, 0, DY), on: DAM_ON },
      { Z: 1000, html: P2.el("adnC", LOOK.adnan, 0, DY) + P2.el("adnD", LOOK.adnD, 0, DY) + svgAt(-200, 0, 400, 500, `<g id="flC">${flowerG(0, 0, 25)}</g>`), on: ADN_C },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront()), on: CHAIR_ON },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, lap(LOOK.damB.pants, 0, 548, 640) + zArm("gL", LOOK.damB.shirt, S.b, 30) + zArm("gR", LOOK.damB.shirt, S.b, 30)), on: DAM_ON },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, lap(LOOK.adnan.pants, 0, 548, 640)), on: ADN_C },
      { Z: 1000, html: svgAt(-600, -800, 1500, 1500, `<g id="cape">${cape()}</g>`), on: CAPE_ON },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, zArm("kR", LOOK.kenan.shirt) + combG("comb") + `<g id="towel" opacity="0">${path("M-52 -14 Q-30 -30 0 -24 Q34 -32 54 -12 Q62 14 40 22 Q0 32 -42 20 Q-60 10 -52 -14Z", "#F7F3E8")}${line("M-34 -8 Q0 -16 36 -6 M-30 8 Q0 2 34 10", "#D8D0BE", 4)}</g>` + kHand("hR") + buzzLines("buzL") + clipG("clip") + scissG("sciss") + zArm("kL", LOOK.kenan.shirt) + kHand("hL") + hairs) },
      { Z: HZl, html: svgAt(-600, 200, 600, 700, wchairB()), on: (t) => !SHELF(t) },
      { Z: HZl, html: P2.el("adnW", LOOK.adnan, HX, DY), on: ADN_W },
      { Z: HZl, html: svgAt(-600, 200, 600, 700, wchairF()), on: (t) => !SHELF(t) },
      { Z: HZl, html: svgAt(-600, 200, 600, 700, lap(LOOK.adnan.pants, HX, 566, 706, 38) + zArm("aL", LOOK.adnan.shirt, S.a, 28) + `<g id="aRbk">` + zArm("aRb", LOOK.adnan.shirt, S.a, 28) + `</g><g id="inv">${inviteG()}</g><g id="aRfr">` + zArm("aR", LOOK.adnan.shirt, S.a, 28) + `</g>` + `<g id="invH">${[0, 1, 2].map((i) => rect(-4, -14 + i * 10, 22, 9, S.a, 4.5)).join("")}</g><g id="invH2">${[0, 1, 2].map((i) => rect(-18, -14 + i * 10, 22, 9, S.a, 4.5)).join("")}</g>`), on: ADN_W },
      { Z: DZ, html: P2.el("damS", LOOK.damS, DX, DSY) + svgAt(-700, -500, 1400, 1300, zArm("dR", LOOK.damS.shirt, S.b, 38) + `<g id="bqS">${bouquet()}</g><g id="bqSH">${[0, 1, 2].map((i) => rect(-20, -16 + i * 12, 38, 11, S.b, 5)).join("")}</g>` + `<g id="flS">${flowerG(0, 0, 25)}</g>` + zArm("dL", LOOK.damS.shirt, S.b, 38)), on: DAMS_ON },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ---------------------------------------------------------------- THE HALL ---------------------------------------------------------------- */
  const BR = { x: -330, g: -500, y: 590, Z: 1150 }, AX = 130, MX = 318, HY = 640;
  const GX = [-190, -84, 22, 252, 400, 520, 640];
  function hallWall() {
    let s = rect(-4000, -3000, 8000, 4200, "#F4C9A8"); for (let x = -4000; x < 4000; x += 150) s += rect(x, -3000, 60, 3600, "rgba(255,255,255,.2)");
    // tall evening windows with cream curtains
    [-1150, -60, 620, 1300].forEach((x) => { s += rect(x - 130, -560, 260, 760, "#FBF3DF", 130) + rect(x - 108, -538, 216, 720, "#3B4A78", 108) + [[-60, -380], [30, -440], [60, -250], [-30, -120], [44, -40]].map(([a, b]) => circ(x + a, b, 6, "#F6E7B8")).join("") + rect(x - 6, -538, 12, 720, "#FBF3DF") + path(`M${x - 170} -600 Q${x - 60} -300 ${x - 150} 260 H${x - 210} V-600Z M${x + 170} -600 Q${x + 60} -300 ${x + 150} 260 H${x + 210} V-600Z`, "#E9D2BF"); });
    s += rect(-4000, 210, 8000, 900, "#E0A98A") + rect(-4000, 200, 8000, 20, "#FBF3DF");
    // the names over the stage
    s += `<g transform="translate(-84 0)">` + rect(-900, -470, 560, 230, "#FBF8F0", 30) + rect(-880, -450, 520, 190, "none", 20, 'stroke="#E7C266" stroke-width="8"') + txt(-620, -352, 72, INK, "Amra i Damir", 'letter-spacing="-2"') + path("M-620 -318 C-626 -332 -648 -326 -644 -310 C-642 -298 -628 -292 -620 -284 C-612 -292 -598 -298 -596 -310 C-592 -326 -614 -332 -620 -318Z", "#D8475E") + "</g>";
    return s;
  }
  const bulbs = () => { let s = ""; for (let k = 0; k < 7; k++) { const x0 = -1500 + k * 460; s += line(`M${x0} -640 Q${x0 + 230} -470 ${x0 + 460} -640`, "#8C6A3A", 5); for (let i = 0; i <= 6; i++) { const u = i / 6, x = x0 + 460 * u, y = -640 + 4 * 85 * u * (1 - u); s += rect(x - 5, y, 10, 14, "#8C6A3A", 3) + circ(x, y + 26, 15, i % 2 ? "#F6D36B" : "#FBE7B8"); } } return s; };
  function cake() {
    let s = rect(-140, 0, 280, 360, "#FBF8F0", 10) + [-90, -30, 30, 90].map((x) => line(`M${x} 14 Q${x - 8} 180 ${x - 2} 350`, "#E9E0CC", 6)).join("") + rect(-152, -14, 304, 26, "#E9D9B8", 10);
    s += rect(-96, -84, 192, 72, "#FBF8F0", 10) + rect(-70, -146, 140, 64, "#FBF8F0", 10) + rect(-44, -200, 88, 56, "#FBF8F0", 10) + [[-96, 192, -24], [-70, 140, -94], [-44, 88, -156]].map(([x, w, y]) => rect(x, y, w, 12, "#E58A9B", 5)).join("");
    return s + path("M0 -212 C-8 -228 -30 -220 -26 -202 C-24 -190 -8 -182 0 -174 C8 -182 24 -190 26 -202 C30 -220 8 -228 0 -212Z", "#D8475E", 'transform="translate(0 -26)"');
  }
  function hallSet() {
    makeSet("hall", [
      { Z: 1800, html: svgAt(-4000, -3000, 8000, 4200, hallWall()) },
      { Z: 1500, html: svgAt(-1700, -700, 3600, 400, bulbs()) },
      { Z: 1250, html: svgAt(-5000, 470, 10000, 1500, planks(470, 1900, 640, { tones: ["#C98F5C", "#BF844F", "#D29A68", "#B97E4A"] })) },
      { Z: 1290, html: GUEST.map((L, i) => P2.el(`gu${i}`, L, GX[i], 600)).join("") },
      { Z: BR.Z, html: svgAt(-900, 500, 900, 400, rect(-760, 590, 620, 60, "#FBF3DF", 8) + rect(-760, 590, 620, 14, "#E7C266", 6)) },
      { Z: BR.Z, html: svgAt(-700, -100, 700, 800, path(`M${BR.x - 62} 190 Q${BR.x - 130} 420 ${BR.x - 110} 586 H${BR.x + 110} Q${BR.x + 130} 420 ${BR.x + 62} 190Z`, "#FDFBF6") + line(`M${BR.x - 84} 300 Q${BR.x - 104} 440 ${BR.x - 88} 570 M${BR.x + 84} 300 Q${BR.x + 104} 440 ${BR.x + 88} 570`, "#E9E3D4", 5)) },
      { Z: BR.Z, html: P2.el("hDam", LOOK.damS, BR.g, BR.y) + P2.el("hBri", LOOK.bride, BR.x, BR.y) + svgAt(-900, -300, 1000, 1000, zArm("brL", S.a, S.a, 24) + `<g id="bqB">${bouquet().replace(/<g class="rib">.*?<\/g>/, "")}</g>` + zArm("brR", S.a, S.a, 24) + zArm("hdL", LOOK.damS.shirt, S.b, 27) + zArm("hdR", LOOK.damS.shirt, S.b, 27)) },
      { Z: 1040, html: svgAt(-400, 0, 500, 900, `<g transform="translate(-96 520) scale(.8)">${cake()}</g>`) },
      { Z: 1000, html: P2.el("mia", LOOK.mia, MX, HY) + P2.el("adnH", LOOK.adnH, AX, HY) },
      { Z: 1000, html: svgAt(-600, -900, 1400, 1700, zArm("miL", S.b, S.b, 24) + zArm("miR", S.b, S.b, 24) + zArm("haR", LOOK.adnH.shirt, S.a, 27) + zArm("haL", LOOK.adnH.shirt, S.a, 27) + `<g id="bqH">${bouquet()}</g><g id="haF">${[0, 1, 2].map((i) => rect(-26, -14 + i * 11, 24, 10, S.a, 5) + rect(4, -18 + i * 11, 24, 10, S.a, 5)).join("")}</g>` + `<g id="spark" opacity="0"><path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill="#E7C266"/><path d="M34 -40 Q36 -28 48 -26 Q36 -24 34 -12 Q32 -24 20 -26 Q32 -28 34 -40Z" fill="#FBF8F0"/></g>`) },
    ]);
  }
