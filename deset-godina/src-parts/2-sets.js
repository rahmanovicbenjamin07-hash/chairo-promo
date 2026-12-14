  /* ================= places ================= */
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = 318;
  const ZX = -58, ZY = 410, ZS = 1.35;
  const CLK = { x: 196, y: -150, r: 58 };
  const WC = { wall: "#C9D6B4", st: "rgba(255,255,255,.26)", wain: "#8A5A3B", wainL: "#9A6845", trim: "#EBDDBB" };
  const CARB = "#3E8E87", CARD = "#2F736D", CARL = "#57A69F";

//@@REUSE@@

  /* the policeman's cap, in P2 head coordinates (it follows the head) */
  const capG = (id) => `<g id="${id}"><path d="M18 74 Q8 34 34 24 Q80 8 126 24 Q152 34 142 74Z" fill="${NAVY}"/><path d="M34 24 Q80 8 126 24 Q100 34 80 34 Q60 34 34 24Z" fill="rgba(255,255,255,.12)"/><rect x="20" y="62" width="120" height="20" rx="6" fill="#141B2C"/><path d="M28 80 Q80 72 132 80 Q128 98 80 98 Q32 98 28 80Z" fill="#141414"/><circle cx="80" cy="50" r="12" fill="${GOLD}"/><circle cx="80" cy="50" r="6" fill="#C8343B"/></g>`;
  const starG = (id) => `<g id="${id}" opacity="0"><path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill="#FFFDF6"/></g>`;
  const phoneBack = (id) => `<g id="${id}">${rect(-34, -62, 68, 124, INK, 12)}${circ(-18, -44, 6, "#515151")}${circ(-18, -28, 6, "#515151")}</g>`;
  const fistsG = (id, sk = S.a) => `<g id="${id}">${[-1, 1].map((s) => `<g class="f${s < 0 ? "L" : "R"}">` + [0, 1, 2].map((i) => rect(s < 0 ? -44 : 22, -14 + i * 12, 22, 10, sk, 5)).join("") + "</g>").join("")}</g>`;
  const fist = (id, sk) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-14, -16 + i * 12, 30, 11, sk, 5)).join("")}</g>`;

  /* ---------------------------------------------------------------- THE CARD ---------------------------------------------------------------- */
  const PH = { x: -395, y: -172, w: 270, h: 380, cx: -260, s: 1.3 };   // the photo on the card; his head centre = (cx, 0)
  const IDBG = "#DDE8EC";
  function cardFace(year) {
    let s = rect(-424, -262, 860, 540, "rgba(20,30,40,.25)", 36) + rect(-430, -270, 860, 540, "#E9F0EE", 36);
    for (let i = 0; i < 9; i++) s += line(`M-420 ${-120 + i * 42} Q-210 ${-160 + i * 42} 0 ${-120 + i * 42} T420 ${-120 + i * 42}`, i % 2 ? "#D3E2E4" : "#F0DDCF", 5);
    s += path("M-430 -234 Q-430 -270 -394 -270 H394 Q430 -270 430 -234 V-186 H-430Z", "#4F86A6") + txt(0, -208, 54, "#FBF8F0", "LIČNA KARTA", 'letter-spacing="6"');
    const T1 = (x, y, sz, f, str, w = 800) => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="${w}" font-size="${sz}" fill="${f}">${str}</text>`;
    s += T1(-84, -112, 30, "#5F7480", "IME", 700) + T1(-84, -50, 66, INK, "ALEN") + T1(-84, 12, 30, "#5F7480", "VAŽI DO", 700) + T1(-84, 82, 66, INK, `14. 12. ${year}.`);
    s += line("M-70 176 q30 -54 44 -8 q10 34 30 -14 q16 -32 24 6 q10 26 40 -10 q20 -20 34 2 h60", "#33507E", 6);
    return s + rect(300, 124, 92, 70, GOLD, 12) + line("M300 148 H392 M300 170 H392 M330 124 V194 M362 124 V194", "#B9923F", 4) + rect(PH.x - 8, PH.y - 8, PH.w + 16, PH.h + 16, "#FBF8F0", 12);
  }
  const photoBox = (id, look) => `<div style="position:absolute;left:${PH.x}px;top:${PH.y}px;width:${PH.w}px;height:${PH.h}px;overflow:hidden;background:${IDBG};border-radius:6px">${P2.el(id, look, PH.cx - PH.x, -PH.y + 326 * PH.s)}</div>`;
  /* the two hands that hold it: the sleeves come up from below the frame */
  const holdHands = (sl, sk) => [-1, 1].map((s) => `<g transform="translate(${s * 372} 250) scale(${s} 1)">` + path("M-70 1200 L-40 130 Q-30 60 40 60 H150 L260 1200Z", sl) + rect(-44, 96, 190, 40, "rgba(0,0,0,.16)", 14) + path("M-30 100 Q-52 20 -8 -30 Q60 -60 120 -10 Q150 40 130 100Z", sk) + `<path d="M6 40 Q-34 -10 -66 -46" stroke="${sk}" stroke-width="54" stroke-linecap="round" fill="none"/><path d="M-78 -66 q-14 12 -4 26" stroke="rgba(0,0,0,.14)" stroke-width="6" stroke-linecap="round" fill="none"/>` + "</g>").join("");
  const IDS = 3.1, IDY = -560 + 326 * IDS;      // the man himself, behind his card
  const NEWID = (t) => t >= c.snap, CAR2 = (t) => t >= c.road2, INCAR = (t) => !NEWID(t) || CAR2(t), ATDESK = (t) => NEWID(t) && !CAR2(t);   // CAR2 = the opening picture again, with the new card
  const flakes = (id) => Array.from({ length: 30 }, (_, i) => `<circle id="${id}${i}" r="${5 + (i * 7) % 5}" fill="#FFFFFF"/>`).join("");
  function idcSet() {
    makeSet("idc", [
      { Z: 1320, html: svgAt(-4000, -4000, 8000, 8000, rect(-4000, -4000, 8000, 8000, "#A9D2E6") + rect(-4000, -1080, 8000, 5000, CARB) + rect(-4000, -1080, 8000, 26, CARL) + rect(-560, -1000, 1120, 880, "#2B3A44", 70) + rect(-330, -700, 660, 600, "#3A4B57", 120) + rect(-900, -1000, 250, 880, "#2B3A44", 60) + rect(650, -1000, 250, 880, "#2B3A44", 60)), on: INCAR },
      { Z: 1319, html: svgAt(-4000, -2400, 8000, 1500, rect(-4000, -2400, 8000, 1330, "#C6D6E0") + path("M-4000 -1100 H4000 V-1056 Q2000 -1030 900 -1058 Q300 -1034 -300 -1056 Q-1200 -1030 -4000 -1056Z", "#FBFDFE")), on: CAR2 },
      { Z: 1300, html: P2.el("idC", LOOK.alenN, 0, IDY), on: CAR2 },
      { Z: 1300, html: P2.el("idA", LOOK.alen, 0, IDY), on: (t) => !NEWID(t) },
      { Z: 1290, html: svgAt(-2000, -300, 4000, 3000, rect(-2000, -126, 4000, 2800, CARB) + rect(-560, -140, 1120, 34, "#2B2B30", 14) + rect(-2000, 560, 4000, 26, CARL) + rect(330, 60, 170, 40, "#2B2B30", 18)), on: INCAR },
      { Z: 1500, html: svgAt(-4000, -4000, 8000, 8000, rect(-4000, -4000, 8000, 8000, "#E3D6BC") + rect(-4000, -60, 8000, 22, "#F4EBD6") + rect(-4000, -38, 8000, 4000, "#C9B48E") + rect(-620, -1080, 560, 120, "#4F86A6", 14) + txt(-340, -998, 64, "#FBF8F0", "PREUZIMANJE")), on: ATDESK },
      { Z: 1300, html: P2.el("idB", LOOK.alenN, 0, IDY), on: ATDESK },
      { Z: 1100, html: svgAt(-3000, 200, 6000, 3000, rect(-3000, 236, 6000, 3000, "#A87142") + rect(-3000, 236, 6000, 40, "#B98A5C")), on: ATDESK },
      { Z: 1000, html: svgAt(-600, -400, 1200, 900, cardFace("2026")) + photoBox("ph1", LOOK.alen), on: (t) => !NEWID(t) },
      { Z: 1000, html: svgAt(-600, -400, 1200, 900, cardFace("2036")) + photoBox("ph2", LOOK.alenN) + svgAt(PH.x, PH.y, PH.w, PH.h, `<g id="sn2">${sneezeG()}</g>`), on: NEWID },
      { Z: 980, html: svgAt(-900, -200, 1800, 1900, holdHands(NAVY, S.b)), on: INCAR },
      { Z: 980, html: svgAt(-900, -200, 1800, 1900, holdHands("#3F7F78", S.b)), on: ATDESK },
      { Z: 930, html: svgAt(-700, -1000, 1400, 2000, flakes("fi")), on: CAR2 },
    ]);
  }
  /* the sneeze: drops + a puff, centred at the mouth (0,0 = the mouth, P2 scale 1) */
  function sneezeG() {
    let s = line("M-66 -6 L-88 -16 M-70 10 H-96 M-66 26 L-88 36 M66 -6 L88 -16 M70 10 H96 M66 26 L88 36", "#7FA9BC", 6);
    [[-104, -22], [-110, 14], [-100, 46], [104, -22], [110, 14], [100, 46]].forEach(([x, y], i) => { s += path(`M${x} ${y - 9} q8 11 0 16 q-8 -5 0 -16z`, "#7FC4E0"); void i; });
    return s;
  }

  /* ---------------------------------------------------------------- THE ROAD ---------------------------------------------------------------- */
  const AH = { x: 112, y: 621, s: 1.1 }, C1 = { x: -208, y: 800, s: 1.48 }, C2 = { x: 168, y: 322, s: 1.25 };
  const DUSK = (t) => t >= c.road2;
  function land(d) {
    let s = rect(-5000, -4000, 10000, 5200, d ? "#C6D6E0" : "#A9D2E6") + (d ? "" : circ(-420, -700, 110, "#F6E3A8"));
    if (!d) s += [[-500, -420, 1], [420, -560, 1.3], [40, -820, 0.9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${ell(0, 0, 130, 44, "#F4FAFC") + circ(-46, -26, 46, "#F4FAFC") + circ(30, -38, 60, "#F4FAFC")}</g>`).join("");
    s += path("M-3000 520 L-1500 60 L-900 300 L-300 -60 L260 280 L800 20 L1700 360 L3000 120 V900 H-3000Z", d ? "#AFC3D0" : "#8FB3B8") + path("M-3000 620 Q-1500 300 -400 470 Q500 320 1300 480 Q2200 380 3000 560 V900 H-3000Z", d ? "#E9F0F4" : "#7FAE73");
    for (let i = 0; i < 13; i++) { const x = -1900 + i * 320 + 60 * Math.sin(i * 5), h = 190 + 50 * Math.sin(i * 3.1), y = 560; s += rect(x - 9, y - 40, 18, 60, "#6B4A2C") + path(`M${x} ${y - h} L${x + 62} ${y - 34} H${x - 62}Z`, d ? "#5B7F72" : "#4F8A5E") + path(`M${x} ${y - h + 10} L${x + 22} ${y - h * 0.6} Q${x} ${y - h * 0.66} ${x - 22} ${y - h * 0.6}Z`, d ? "#FFFFFF" : "#EEF5F6"); }
    return s;
  }
  const asphalt = (d) => rect(-6000, 560, 12000, 2400, d ? "#8C949C" : "#646A72") + rect(-6000, 560, 12000, d ? 54 : 26, d ? "#F2F6F8" : "#C9CFCB") + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => path(`M${i * 420 - 130} 1010 H${i * 420 + 130} L${i * 420 + 150} 1050 H${i * 420 - 150}Z`, d ? "#E4E9EC" : "#F2EFE6")).join("");
  const rail = (d) => rect(-5000, 470, 10000, 46, d ? "#F4F8FA" : "#D3DADC", 10) + rect(-5000, 488, 10000, 8, "rgba(0,0,0,.14)") + Array.from({ length: 21 }, (_, i) => rect(-4000 + i * 400, 500, 24, 110, d ? "#9FABB2" : "#AEB8BC")).join("");
  /* the car, side view: the window is open; he sits behind the door */
  function carIn(d) { return path("M-470 100 Q-470 74 -440 72 H196 Q222 72 240 92 L372 356 H-500Z", CARB) + path("M-436 128 Q-434 110 -416 110 H-118 V352 H-470Z", "#2B3A44") + path("M-60 112 H186 Q200 112 208 124 L322 352 H-60Z", "#2B3A44") + rect(-34, 190, 90, 170, "#3A4B57", 30) + path("M214 136 L318 350 H290 L196 140Z", d ? "#DCE8EF" : "#A9D2E6") + (d ? path("M-462 76 Q-456 44 -420 46 Q-280 30 -140 42 Q20 28 190 46 Q232 48 238 78 Q180 66 20 72 Q-200 62 -462 76Z", "#FBFDFE") : ""); }
  function carDoor() {
    let s = path("M-520 352 H372 Q520 366 580 400 Q610 424 610 500 V640 H-540 V400 Q-536 360 -520 352Z", CARB) + path("M-540 520 H610 V640 H-540Z", CARD) + rect(-540, 506, 1150, 12, CARL) + rect(-546, 628, 1162, 34, "#2B2B30", 12);
    s += line("M-88 120 V620 M338 366 V500", CARD, 6) + rect(-40, 420, 66, 16, "#2B2B30", 8) + rect(-70, 344, 400, 16, "#2B2B30", 8);
    s += path("M296 660 Q298 540 400 540 Q502 540 506 660Z", "#22262A") + circ(402, 658, 82, "#17191C") + circ(402, 658, 46, CHROME) + circ(402, 658, 16, CHROME2) + [0, 72, 144, 216, 288].map((a) => rect(397, 618, 10, 26, CHROME2, 4).replace("/>", ` transform="rotate(${a} 402 658)"/>`)).join("");
    s += path("M-472 660 Q-470 540 -380 540 Q-282 540 -278 660Z", "#22262A") + circ(-376, 658, 82, "#17191C") + circ(-376, 658, 46, CHROME) + rect(566, 412, 40, 50, "#FBE7B8", 10);
    return s + path("M316 318 h60 q14 0 14 16 v28 h-74z", CARD);   // the mirror
  }
  const miniCard = (look, pid) => rect(-92, -58, 184, 116, "#E9F0EE", 10, 'stroke="#4F86A6" stroke-width="4"') + path("M-92 -48 Q-92 -58 -82 -58 H82 Q92 -58 92 -48 V-34 H-92Z", "#4F86A6") + `<svg x="-82" y="-26" width="62" height="74" viewBox="-14 -8 188 224">${rect(-14, -8, 188, 224, IDBG)}<g id="${pid}">${P2.svg("mc", look)}</g></svg>` + rect(-6, -14, 60, 12, INK, 4) + rect(-6, 10, 84, 10, "#8FA3AD", 4) + rect(-6, 30, 70, 10, "#8FA3AD", 4);
  const WALKIE = rect(-16, -40, 32, 80, "#1B1F26", 8) + rect(-10, -78, 8, 40, "#1B1F26", 3) + rect(-10, -28, 20, 14, "#8FA3AD", 3);
  function roadSet() {
    makeSet("road", [
      { Z: 2400, html: svgAt(-5000, -4000, 10000, 5200, land(0)), on: (t) => !DUSK(t) },
      { Z: 2400, html: svgAt(-5000, -4000, 10000, 5200, land(1)), on: DUSK },
      { Z: 1160, html: svgAt(-6000, 400, 12000, 2600, asphalt(0) + rail(0)), on: (t) => !DUSK(t) },
      { Z: 1160, html: svgAt(-6000, 400, 12000, 2600, asphalt(1) + rail(1)), on: DUSK },
      { Z: 1090, html: P2.el("cop2", LOOK.cop2, C2.x, C2.y) + svgAt(-200, -400, 1000, 1000, capG("cap2")), on: (t) => inW(t, c.laugh - 0.1, c.card) },
      { Z: 1060, html: svgAt(-600, 0, 1400, 800, ell(20, 742, 620, 26, "rgba(0,0,0,.25)") + carIn(0)), on: (t) => !DUSK(t) },
      { Z: 1060, html: svgAt(-600, 0, 1400, 800, ell(20, 742, 620, 26, "rgba(0,0,0,.25)") + carIn(1)), on: DUSK },
      { Z: 1060, html: P2.el("al1", LOOK.alen, AH.x, AH.y) + svgAt(-200, -200, 800, 800, `<g id="lock">${line("M0 0 Q-4 -40 22 -66 Q44 -84 40 -54", BLOND, 13)}</g>`), on: (t) => !DUSK(t) },
      { Z: 1060, html: P2.el("al2", LOOK.alenN, AH.x, AH.y), on: DUSK },
      { Z: 1060, html: svgAt(-700, 0, 1500, 900, carDoor()) },
      { Z: 1060, html: svgAt(-200, 0, 800, 700, phoneBack("roPh") + fistsG("roF")), on: (t) => inW(t, c.find, c.shelf) },
      { Z: 960, html: P2.el("cop", LOOK.cop, C1.x, C1.y) + svgAt(-900, -200, 1600, 1100, capG("cap1") + zArm("coL", NAVY, S.b, 44) + `<g id="wk">${WALKIE}</g>` + fist("wkH", S.b) + zArm("coR", NAVY, S.b, 44) + `<g id="mc1">${miniCard(LOOK.alen, "mp1")}</g><g id="mc2">${miniCard(LOOK.alenN, "mp2")}</g>` + fist("mcH", S.b)) },
      { Z: 900, html: svgAt(-700, -700, 1400, 2000, flakes("fr")), on: DUSK },
    ]);
  }

  /* ---------------------------------------------------------------- THE SHOP ---------------------------------------------------------------- */
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall); for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 190, 8400, 1400, WC.wain) + rect(-4200, 172, 8400, 24, WC.trim); for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 236, 252, 420, WC.wainL, 10);
    s += circ(-50, -120, 250, WOODD) + circ(-50, -120, 226, "#DCE9E4") + path("M-200 -10 L-20 -344 H50 L-130 86Z", "rgba(255,255,255,.45)");                    // a round mirror
    s += rect(330, -330, 60, 470, "#FBF6EA", 24) + `<svg x="336" y="-290" width="48" height="390" viewBox="0 0 48 390">${rect(0, 0, 48, 390, "#FBF6EA")}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => path(`M0 ${i * 60 - 20} L48 ${i * 60 - 60} V${i * 60 - 34} L0 ${i * 60 + 6}Z`, i % 2 ? "#C8443B" : "#3C5A8C")).join("")}</svg>` + rect(322, -350, 76, 30, CHROME, 10) + rect(322, 108, 76, 30, CHROME, 10);
    s += rect(-640, -60, 220, 18, WOOD, 6) + rect(-620, -150, 46, 90, "#B5563C", 10) + rect(-560, -130, 50, 70, GOLD, 10) + rect(-496, -160, 40, 100, "#3F7F78", 10);
    return s + rect(-300, -775, 500, 130, INK, 20) + txt(-50, -682, 82, GOLD, "VEDO", 'letter-spacing="8"') + clockG("sc", CLK.x, CLK.y, CLK.r);
  }
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut);
  const ctTop = (t) => (SHELF(t) ? 1600 : 2100);
  const SEATED = (t) => !SHELF(t);
  function bitsG(id, n) { let s = ""; for (let i = 0; i < n; i++) s += `<path id="${id}${i}" d="M-13 0 Q0 -12 13 2" stroke="${BLOND}" stroke-width="7" stroke-linecap="round" fill="none"/>`; return s; }
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: P2.el("vedo", LOOK.vedo, ZX, ZY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()), on: SEATED },
      { Z: 1000, html: P2.el("alS", LOOK.alen, 0, DY), on: (t) => SEATED(t) && t < c.fresh },
      { Z: 1000, html: P2.el("alT", LOOK.alenN, 0, DY), on: (t) => SEATED(t) && t >= c.fresh },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lap(LOOK.alen.pants, 0, 548, 640)), on: SEATED },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, `<g id="cape">${cape()}</g>${bitsG("bt", 14)}`), on: SEATED },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, zArm("kR", LOOK.vedo.shirt, S.c) + combG("comb") + `<g id="combH">${circ(0, 0, 18, S.c)}${[0, 1, 2].map((i) => rect(-26, -15 + i * 11, 26, 10, S.c, 5)).join("")}</g>` + buzzLines("buzL") + clipG("clip") + zArm("kL", LOOK.vedo.shirt, S.c) + `<g id="clipH">${[0, 1, 2].map((i) => rect(-20, -16 + i * 12, 32, 11, S.c, 5)).join("")}</g>` + starG("star")) },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ---------------------------------------------------------------- THE PHOTO: through the office camera ---------------------------------------------------------------- */
  const BS = 2.2, BY = 326 * 2.2;
  function viewG() {
    const cr = (x, y, sx, sy) => line(`M${x} ${y + sy * 90} V${y} H${x + sx * 90}`, "#FBF8F0", 12);
    return cr(-225, -330, 1, 1) + cr(225, -330, -1, 1) + cr(-225, 330, 1, -1) + cr(225, 330, -1, -1) + `<ellipse cx="0" cy="10" rx="162" ry="208" fill="none" stroke="#FBF8F0" stroke-width="7" stroke-dasharray="22 20"/>`;
  }
  function boothSet() {
    makeSet("booth", [
      { Z: 1300, html: svgAt(-3000, -3000, 6000, 6000, rect(-3000, -3000, 6000, 6000, "#B9C9CF") + rect(-520, -1400, 1040, 4000, IDBG) + rect(-560, -1400, 40, 4000, "#8FA3AD") + rect(520, -1400, 40, 4000, "#8FA3AD")) },
      { Z: 1000, html: P2.el("alB", LOOK.alenN, 0, BY) + svgAt(-500, -900, 1000, 1400, `<g id="sn1">${sneezeG()}</g><path id="oneH" d="M-30 6 Q-8 -24 34 4" stroke="${BLOND}" stroke-width="9" stroke-linecap="round" fill="none"/>`) },
      { Z: 900, html: svgAt(-700, -900, 1400, 1800, `<g id="vf">${viewG()}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- THE COUNTER ---------------------------------------------------------------- */
  const TT = { x: -176, y: 610, s: 1.32 }, AO = { x: 182, y: 742, s: 1.34 };
  function officeWall() {
    let s = rect(-4000, -3000, 8000, 3700, "#E3D6BC") + rect(-4000, 250, 8000, 400, "#C9B48E") + rect(-4000, 236, 8000, 18, "#F4EBD6");
    s += rect(-420, -380, 500, 104, "#4F86A6", 14) + txt(-170, -309, 58, "#FBF8F0", "PREUZIMANJE");
    s += rect(150, -400, 210, 150, INK, 14) + txt(255, -300, 104, "#E0603F", "47") + clockG("oc", 452, -324, 62);
    return s;
  }
  function desk() {
    let s = rect(-1400, 400, 1480, 60, "#A87142", 10) + rect(-1400, 448, 1440, 420, "#8A5A3B") + [-380, -190, 0].map((x) => rect(x - 80, 486, 150, 230, "#9A6845", 10)).join("") + rect(-1400, 700, 1440, 30, "#5E3E26");
    s += rect(-372, 344, 120, 62, "#3A3F46", 8) + rect(-362, 350, 100, 44, "#8FA3AD", 4) + rect(-330, 404, 40, 10, "#3A3F46");                                                    // the photo camera's little screen
    s += rect(-268, 500, 170, 200, "#FBF8F0", 6) + txt(-183, 556, 36, "#C8443B", "SAMO") + txt(-183, 600, 36, "#C8443B", "JEDNA") + txt(-183, 644, 36, "#C8443B", "FOTKA") + line("M-226 672 H-140", "#B9B2A6", 6);
    return s + rect(-18, 380, 80, 22, "#C8443B", 6) + rect(-10, 374, 64, 10, "#7E2320", 4);                                                                                         // the ink pad
  }
  const stampG = (id) => `<g id="${id}">${rect(-30, -14, 60, 20, "#5E3E26", 5)}${rect(-9, -58, 18, 48, "#8A5A3B", 6)}${circ(0, -66, 18, "#8A5A3B")}</g>`;
  function officeSet() {
    makeSet("office", [
      { Z: 1500, html: svgAt(-4000, -3000, 8000, 4200, officeWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640, { tones: ["#B9AF9C", "#AFA591", "#C2B8A6", "#A89E8A"] })) },
      { Z: 1040, html: P2.el("teta", LOOK.teta, TT.x, TT.y) },
      { Z: 1010, html: svgAt(-1500, 300, 1700, 700, desk()) },
      { Z: 1005, html: svgAt(-700, -200, 1000, 800, stampG("stamp") + zArm("teL", LOOK.teta.shirt, S.b, 38) + zArm("teR", LOOK.teta.shirt, S.b, 38) + fist("stH", S.b)) },
      { Z: 960, html: P2.el("alO", LOOK.alenN, AO.x, AO.y) + svgAt(-300, -200, 1000, 1100, zArm("aoL", PURP, S.a, 32) + zArm("aoR", PURP, S.a, 32) + `<g id="mcO">${miniCard(LOOK.alenN, "mp3")}</g>` + fist("moH", S.a)) },
    ]);
  }
