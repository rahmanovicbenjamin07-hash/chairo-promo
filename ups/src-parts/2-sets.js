  /* ================= ONE long set: the rooms stand next to each other; the camera slides through the walls ================= */
  const OX = { kit: 0, desk: 1400, chair: 2800, lunch: 4200, last: 5600 };
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = 318;
  const ZX = -58, ZY = 410, ZS = 1.35, ES = 1.24;             // the barber / Ena, behind the chair
  const WX = 384;                                              // Ena on the waiting chair (in the barber's room)
  const near = (ox, d = 1150) => () => Math.abs(camNow.x - ox) < d;
  const both = (f, g2) => (t) => f(t) && g2(t);
  const at = (ox, body) => `<g transform="translate(${ox} 0)">${body}</g>`;
  const room = (ox, x0, y0, w, h, body) => svgAt(ox + x0, y0, w, h, at(ox, body));
  /* only this room's share of a wall / a floor: 1400 wide */
  const clip1 = (ox, y0, h, body, w0 = -700, w1 = 700) => `<svg class="lsvg" style="overflow:hidden;left:${ox + w0}px;top:${y0}px" width="${w1 - w0}" height="${h}" viewBox="${w0} ${y0} ${w1 - w0} ${h}" xmlns="http://www.w3.org/2000/svg" overflow="hidden">${body}</svg>`;

//@@REUSE@@

  const hatG = (id) => `<g id="${id}"><path d="M20 94 Q16 28 80 24 Q144 28 140 94Z" fill="${HATC}"/><path d="M38 56 V88 M58 40 V88 M80 36 V88 M102 40 V88 M122 56 V88" stroke="rgba(0,0,0,.14)" stroke-width="4"/><rect x="14" y="78" width="132" height="26" rx="13" fill="#A33C47"/><circle cx="80" cy="20" r="16" fill="#F3E7CF"/></g>`;
  const phoneBack = (id) => `<g id="${id}">${rect(-34, -62, 68, 124, INK, 12)}${circ(-18, -44, 6, "#515151")}${circ(-18, -28, 6, "#515151")}</g>`;
  const fistR = (id, sk) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -16 + i * 12, 32, 11, sk, 5)).join("")}</g>`;
  const tuftG = (id, col) => `<g id="${id}" opacity="0"><path d="M-6 8 Q-30 40 -22 78 M0 8 Q-4 48 4 88 M7 8 Q28 40 26 74 M-3 8 Q-16 52 -10 86 M4 8 Q16 50 16 84" stroke="${col}" stroke-width="13" stroke-linecap="round" fill="none"/></g>`;
  function bitsG(id, n, col) { let s = ""; for (let i = 0; i < n; i++) s += `<path id="${id}${i}" d="M-13 0 Q0 -12 13 2" stroke="${col}" stroke-width="7" stroke-linecap="round" fill="none"/>`; return s; }
  /* the checked tablecloth from the kitchen, worn as a cape: the same cut as the barber's cape, held by a clothes peg */
  function cloth(id) {
    const y = TOP + SIT, d = `M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z`;
    let s = `<defs><clipPath id="${id}c"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#F7F3E8"/><g clip-path="url(#${id}c)">`;
    for (let i = -5; i < 6; i++) s += rect(i * 40 - 10, y + 160, 20, 210, "rgba(200,68,59,.42)"); for (let i = 0; i < 6; i++) s += rect(-190, y + 172 + i * 40, 380, 20, "rgba(200,68,59,.42)");
    s += `</g>` + line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340}`, "rgba(120,40,30,.22)", 5);
    return s + rect(-9, y + 170, 18, 44, "#E7C266", 5) + line(`M0 ${y + 176} V${y + 208}`, "#B9923F", 4) + rect(-12, y + 184, 24, 7, CHROME2, 3);
  }

  /* ---------------------------------------------------------------- 1. her kitchen ---------------------------------------------------------------- */
  const KW = { wall: "#F3DFAE", tile: "#FBF3DF", cab: "#7FA08A", cabD: "#6A8B76", top: "#B57F4C" };
  function kitWall(w, W = 1400) {
    let s = rect(-700, -3000, W, 4400, w.wall); for (let x = -700; x < W - 700; x += 100) s += rect(x, -3000, 8, 3000, "rgba(255,255,255,.35)");
    s += rect(-700, -70, W, 260, w.tile); for (let x = -700; x < W - 700; x += 65) s += rect(x, -70, 4, 260, "rgba(0,0,0,.08)"); for (let y = -70; y < 190; y += 65) s += rect(-700, y, W, 4, "rgba(0,0,0,.08)");
    s += rect(-700, 190, W, 30, w.top) + rect(-700, 220, W, 420, w.cab) + [-560, -340, 120, 340].map((x) => rect(x, 252, 190, 300, w.cabD, 12) + rect(x + 80, 272, 30, 10, GOLD, 5)).join("");
    return s;
  }
  function kitchen() {
    let s = kitWall(KW);
    s += rect(-690, -400, 250, 280, KW.cab, 10) + rect(-676, -386, 108, 252, KW.cabD, 8) + rect(-560, -386, 108, 252, KW.cabD, 8);          // the hanging cupboard
    s += rect(-390, -420, 250, 300, "#FBF6EA", 12) + rect(-372, -402, 214, 264, "#A9CFE0", 4) + rect(-272, -402, 14, 264, "#FBF6EA") + path("M-410 -436 H-120 L-134 -300 Q-200 -330 -265 -300 Q-330 -330 -396 -300Z", CORAL);   // the window
    s += rect(-640, 60, 90, 130, CHROME, 14) + rect(-634, 40, 78, 24, INK, 8) + rect(-520, 110, 70, 80, "#C8443B", 12) + line("M-450 130 q30 0 26 26 q-4 20 -26 18", "#C8443B", 9);           // a coffee pot, a mug
    s += rect(330, -330, 240, 900, "#E9EDEA", 22) + rect(330, -30, 240, 10, "#B9C2BE") + rect(350, -130, 14, 80, CHROME2, 6) + rect(350, 10, 14, 120, CHROME2, 6);                             // the fridge
    s += `<g transform="rotate(-5 470 -220)">${rect(424, -272, 92, 108, "#FBF8F0", 4)}${circ(452, -226, 17, S.a)}${circ(488, -222, 17, S.b)}${path("M430 -182 q22 -36 40 0z", TEALB)}${path("M468 -180 q22 -34 40 0z", CORAL)}</g>` + path("M470 -262 q-26 -20 -18 -36 q10 -12 18 2 q8 -14 18 -2 q8 16 -18 36z", "#C8443B") + rect(400, -110, 70, 44, "#E7C266", 4) + circ(436, -112, 7, "#3C5A8C");   // the two of them, a note
    s += clockG("kc", 216, -250, 62);
    return s;
  }
  const stool = () => `<g transform="translate(${-HX} 0)">${wchairB()}</g>`, stoolF = () => `<g transform="translate(${-HX} 0)">${wchairF()}</g>`;

  /* ---------------------------------------------------------------- 2. + 3. the barbershop: the desk, then the chair ---------------------------------------------------------------- */
  const WC = { wall: "#C7DAD3", st: "rgba(255,255,255,.26)", wain: "#8A5A3B", wainL: "#9A6845", trim: "#EBDDBB" };
  const shopBase = () => { let s = rect(-700, -3000, 1400, 4400, WC.wall); for (let x = -700; x < 700; x += 140) s += rect(x, -3000, 56, 3300, WC.st);
    s += rect(-700, 190, 1400, 1400, WC.wain) + rect(-700, 172, 1400, 24, WC.trim); for (let x = -690; x < 700; x += 280) s += rect(x + 18, 236, 244, 420, WC.wainL, 10); return s; };
  function deskWall() {
    let s = shopBase() + rect(-230, -520, 460, 130, INK, 20) + txt(0, -427, 88, GOLD, "SULE", 'letter-spacing="8"');
    s += rect(-560, -60, 250, 18, WOOD, 6) + rect(-536, -150, 46, 90, "#B5563C", 10) + rect(-476, -130, 54, 70, GOLD, 10) + rect(-404, -160, 40, 100, "#3F7F78", 10) + rect(-560, -240, 250, 18, WOOD, 6) + rect(-530, -310, 60, 70, "#3C6E9C", 10) + rect(-450, -330, 40, 90, "#C8443B", 10);
    return s + rect(330, -330, 60, 470, "#FBF6EA", 24) + `<svg x="336" y="-290" width="48" height="390" viewBox="0 0 48 390">${rect(0, 0, 48, 390, "#FBF6EA")}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => path(`M0 ${i * 60 - 20} L48 ${i * 60 - 60} V${i * 60 - 34} L0 ${i * 60 + 6}Z`, i % 2 ? "#C8443B" : "#3C5A8C")).join("")}</svg>` + rect(322, -350, 76, 30, CHROME, 10) + rect(322, 108, 76, 30, CHROME, 10);
  }
  function chairWall() {
    let s = shopBase() + rect(-330, -420, 470, 540, WOOD, 26) + rect(-308, -398, 426, 496, "#DCEBF0", 14) + path("M-270 98 L-90 -398 H-20 L-200 98Z", "rgba(255,255,255,.45)");
    s += rect(330, -300, 250, 190, WOODD, 8) + rect(346, -284, 218, 158, "#F7F3E8", 3) + path("M372 -170 q60 -90 110 -40 q30 30 60 10", "none", `stroke="${CORAL}" stroke-width="12" stroke-linecap="round"`) + circ(398, -236, 16, GOLD);
    return s + clockG("sc", 232, -250, 58);
  }

  /* ---------------------------------------------------------------- 4. + 5. her parents' flat: the table, then their kitchen ---------------------------------------------------------------- */
  const LW = "#E8C9B4";
  function lunchWall() {
    let s = rect(-700, -3000, 1400, 4400, LW); for (let x = -700; x < 700; x += 120) for (let y = -900; y < 300; y += 120) s += circ(x + ((y / 120) % 2 ? 60 : 0) + 30, y, 9, "rgba(255,255,255,.4)");
    s += rect(-700, 320, 1400, 1200, "#FBF3E4") + rect(-700, 310, 1400, 18, "#D9B79E");
    s += rect(-620, -340, 330, 330, "#FBF6EA", 12) + rect(-600, -320, 290, 290, "#A9CFE0", 4) + rect(-462, -320, 14, 290, "#FBF6EA") + path("M-650 -360 H-260 L-280 20 Q-310 -110 -316 -340 H-594 Q-600 -110 -630 20Z", "#7FA08A");
    s += rect(-110, -330, 270, 200, WOODD, 8) + rect(-94, -314, 238, 168, "#CFE0E8", 3) + path("M-94 -180 L-20 -270 L40 -200 L90 -250 L144 -180 V-146 H-94Z", "#7FAE73") + circ(96, -282, 16, "#F6E3A8");
    s += rect(330, -250, 300, 900, "#9A6845", 14) + rect(350, -230, 260, 380, "#6B4A2C", 8) + [-130, -20].map((y) => rect(350, y, 260, 10, "#9A6845")).join("") + [[380, -190], [440, -190], [500, -190], [560, -190]].map(([x, y], i) => rect(x - 18, y, 36, 60, ["#E7C266", "#F4EEE2", "#B5563C", "#F4EEE2"][i], 8)).join("") + [[390, -84], [470, -84], [550, -84]].map(([x, y]) => circ(x, y + 30, 30, "#F4EEE2") + circ(x, y + 30, 18, "#A9CFE0")).join("");
    return s + clockG("lc", 250, -250, 58);
  }
  const KW2 = { wall: LW, tile: "#FBF3E4", cab: "#B57F4C", cabD: "#9A6845", top: "#6B4A2C" };
  function lastWall() {
    let s = kitWall(KW2, 1900);
    s += rect(-690, -400, 300, 280, KW2.cab, 10) + rect(-676, -386, 134, 252, KW2.cabD, 8) + rect(-534, -386, 134, 252, KW2.cabD, 8);
    s += rect(-180, -400, 260, 190, WOODD, 8) + rect(-164, -384, 228, 158, "#FBF3E4", 3) + [[-120, -310, S.b], [-50, -304, S.b], [14, -290, S.b]].map(([x, y, k], i) => circ(x, y, i === 2 ? 20 : 24, k) + path(`M${x - 34} -226 q34 -56 68 0z`, ["#5C7A55", "#6C5B9E", CORAL][i])).join("");   // the family
    s += rect(-640, 80, 120, 110, "#C8443B", 14) + rect(-660, 70, 160, 22, INK, 10) + rect(400, 100, 60, 90, "#E9EDEA", 10) + rect(480, 70, 80, 120, "#E7C266", 12);
    return s + clockG("ec", 210, -250, 62);
  }
  const LT = { y: 560 };                                        // the table top, seen a little from above
  function lunchTable() {
    const y = LT.y; let s = path(`M-500 ${y - 40} H640 L690 ${y + 60} H-540Z`, "#F7F3E8") + path(`M-540 ${y + 60} H690 V${y + 400} H540 Q470 ${y + 424} 400 ${y + 400} T260 ${y + 400} T120 ${y + 400} T-20 ${y + 400} T-160 ${y + 400} T-300 ${y + 400} T-440 ${y + 400} T-540 ${y + 400}Z`, "#EFE7D6") + [-470, -330, -190, -50, 90, 230, 370, 490, 610].map((x) => line(`M${x} ${y + 72} Q${x - 10} ${y + 220} ${x + 6} ${y + 392}`, "rgba(90,70,40,.10)", 10)).join("") + rect(-540, y + 56, 1230, 10, "#C9604B") + rect(-540, y + 350, 1230, 14, "#C9604B");
    const plate = (x, b) => ell(x, y + 18, 62, 18, "#FBFDFC") + ell(x, y + 16, 42, 11, "#DCE3E0") + b;
    s += plate(-290, ell(-290, y + 10, 30, 10, "#D9A24E")) + plate(-118, path(`M-146 ${y + 14} q28 -26 56 0z`, "#C98B3E")) + plate(82, path(`M54 ${y + 14} q28 -26 56 0z`, "#C98B3E")) + plate(300, ell(300, y + 10, 30, 10, "#D9A24E"));
    s += ell(-18, y - 8, 84, 22, "#B9C2BE") + path(`M-92 ${y - 14} q74 -70 148 0z`, "#C98B3E") + line(`M-70 ${y - 26} q52 -34 104 0 M-52 ${y - 40} q34 -18 68 0`, "#9A6327", 6);                        // the pie
    s += rect(176, y - 78, 40, 74, "#E0603F", 8) + rect(184, y - 96, 24, 22, "#E0603F", 6) + rect(-214, y - 62, 36, 58, "#CFE6EA", 6) + rect(-214, y - 38, 36, 34, "#E9B64A", 6);
    return s;
  }
  const LP = { mama: { x: -312, y: 742, s: 1.16 }, far: { x: -112, y: 742, s: 1.16 }, ena: { x: 82, y: 742, s: 1.16 }, tata: { x: 318, y: 760, s: 1.16 } };
  const EF = { x: 292, y: 846, s: 1.32 };                       // Faris next to the chair in the last room

  /* a wall between two rooms, seen from the side as the camera goes through it: slabs at depths, the front one is the cut edge */
  function wallSlabs(x, colL, colR) { const L = []; for (let Z0 = 1490; Z0 >= 850; Z0 -= 40) { const fr = Z0 < 890; L.push({ Z: Z0, html: svgAt(x - 40, -3000, 80, 6400, fr ? rect(x - 34, -3000, 68, 6400, "#F7F0E0") + rect(x - 34, -3000, 10, 6400, "rgba(0,0,0,.08)") : rect(x - 34, -3000, 34, 6400, colL) + rect(x, -3000, 34, 6400, colR)), on: near(x, 900) }); } return L; }

  const HATK = (t) => t >= c.hat;                               // the kitchen: the beanie is on its way / on
  const UNDK = (t) => t >= c.hatOn - 0.06;
  const ENC = (t) => t >= c.cut + 0.2;                          // Ena on the waiting chair: not before the camera can see all of her
  const CUTN = (t) => t >= c.fresh, HATS = (t) => t < c.lift + 0.1;
  const ctTop = (t) => lerp(2150, 1600, E(c.phOut - 0.3, c.shelf + 0.1, t)) + 560 * E(c.shelfOut - 0.1, c.shelfOut + 0.16, t, ei);
  const floor = (ox, tones, w1 = 700) => ({ Z: 1120, html: clip1(ox, 500, 1300, planks(500, 1800, 640, { tones }), -700, w1), on: near(ox) });
  function worldSet() {
    const K = OX.kit, D = OX.desk, C = OX.chair, U = OX.lunch, N = OX.last, LK = near(K), LD = near(D), LC = near(C), LU = near(U), LN = near(N);
    const L = [
      { Z: 1500, html: clip1(K, -3000, 4400, kitchen()), on: LK }, { Z: 1500, html: clip1(D, -3000, 4400, deskWall()), on: LD }, { Z: 1500, html: clip1(C, -3000, 4400, chairWall()), on: LC },
      { Z: 1500, html: clip1(U, -3000, 4400, lunchWall()), on: LU }, { Z: 1500, html: clip1(N, -3000, 4400, lastWall(), -700, 1200), on: LN },
      floor(K, ["#D9C3A0", "#CFB892", "#E1CDAC", "#C8B08A"]), floor(D), floor(C), floor(U, ["#B9824E", "#AE7743", "#C48D59", "#A56F3D"]), floor(N, ["#D6BFA2", "#CBB394", "#DEC9AE", "#C4AB8B"], 1200),
      /* 1. the kitchen */
      { Z: 1001, html: P2.el("enaK", LOOK.ena, K + ZX, ZY), on: LK },
      { Z: 1001, html: room(K, -400, -300, 800, 900, zArm("ekR", CORAL, S.b, 34) + tuftG("tuK", BROWN) + fistR("tuKh", S.b) + buzzLines("bzK") + `<g id="ckK">${clipG("clK").replace('id="cord"', "")}</g>` + `<g id="ekP">${phoneBack("ekPh")}</g>` + zArm("ekL", CORAL, S.b, 34) + fistR("clKh", S.b)), on: LK },
      { Z: 1000, html: room(K, -400, 100, 800, 700, stool()), on: LK },
      { Z: 1000, html: P2.el("farK", LOOK.faris, K, DY), on: both(LK, (t) => !UNDK(t)) },
      { Z: 1000, html: P2.el("farKU", LOOK.farisU, K, DY), on: both(LK, UNDK) },
      { Z: 1000, html: room(K, -400, 100, 800, 700, stoolF() + lap(LOOK.faris.pants, 0, 570, 700, 36)), on: LK },
      { Z: 1000, html: room(K, -600, -300, 1200, 1200, `<g id="clothK">${cloth("ck")}</g>${bitsG("hbK", 14, BROWN)}<g id="hatK" opacity="0">${hatG("hK")}</g>` + zArm("ehR", CORAL, S.b, 34) + zArm("ehL", CORAL, S.b, 34)), on: LK },
      /* 2. the desk */
      { Z: 1000, html: P2.el("suleD", LOOK.sule, D, ZY + 60) + room(D, -400, -300, 800, 1100, zArm("sdL", LOOK.sule.shirt, S.c) + zArm("sdR", LOOK.sule.shirt, S.c)), on: LD },
      /* 3. the chair */
      { Z: 1000, html: P2.el("suleC", LOOK.sule, C + ZX, ZY), on: LC },
      { Z: 1000, html: room(C, -400, 100, 800, 600, chairBack()), on: LC },
      { Z: 1000, html: P2.el("farC", LOOK.faris, C, DY), on: both(LC, (t) => !CUTN(t) && !HATS(t)) },
      { Z: 1000, html: P2.el("farCU", LOOK.farisU, C, DY), on: both(LC, HATS) },
      { Z: 1000, html: P2.el("farCN", LOOK.farisN, C, DY), on: both(LC, CUTN) },
      { Z: 1000, html: room(C, -400, 100, 800, 700, chairFront() + lap(LOOK.faris.pants, 0, 548, 640)), on: LC },
      { Z: 1000, html: room(C, -600, -300, 1200, 1200, `<g id="capeC">${cape()}</g>${bitsG("hbC", 14, BROWN)}`), on: LC },
      { Z: 1000, html: room(C, -400, -300, 800, 900, zArm("scR", LOOK.sule.shirt, S.c) + buzzLines("bzC") + clipG("clip") + fistR("combH", S.c) + `<g id="hatC">${hatG("hC")}</g>` + combG("comb") + zArm("scL", LOOK.sule.shirt, S.c) + fistR("clipH", S.c)), on: LC },
      { Z: 985, html: room(C, 0, 200, 900, 700, `<g transform="translate(${WX - HX} 0)">${wchairB()}</g>`), on: both(LC, ENC) },
      { Z: 985, html: P2.el("enaC", LOOK.ena, C + WX, DY), on: both(LC, ENC) },
      { Z: 985, html: room(C, 0, 200, 900, 700, `<g transform="translate(${WX - HX} 0)">${wchairF()}</g>` + lap(LOOK.ena.pants, WX, 566, 706, 36) + `<g id="hatL" opacity="0" transform="translate(${WX - 56} 486) scale(.7)">${hatG("hL")}</g>` + zArm("ecL", CORAL, S.b, 30) + zArm("ecR", CORAL, S.b, 30)), on: both(LC, ENC) },
      /* 4. lunch */
      { Z: 1050, html: room(U, -700, 200, 1400, 700, ["mama", "far", "ena", "tata"].map((k) => { const x = LP[k].x * 1.01; return rect(x - 92, 400, 184, 34, WOOD, 14) + rect(x - 92, 410, 18, 320, WOOD, 8) + rect(x + 74, 410, 18, 320, WOOD, 8) + rect(x - 80, 470, 160, 22, WOODD, 8); }).join("")), on: LU },
      { Z: 1040, html: P2.el("mamaU", LOOK.mama, U + LP.mama.x, LP.mama.y), on: LU }, { Z: 1040, html: P2.el("tataU", LOOK.tata, U + LP.tata.x, LP.tata.y), on: LU },
      { Z: 1040, html: P2.el("farU", LOOK.farisN, U + LP.far.x, LP.far.y), on: LU }, { Z: 1040, html: P2.el("enaU", LOOK.ena, U + LP.ena.x, LP.ena.y), on: LU },
      { Z: 1000, html: room(U, -700, 300, 1400, 1000, lunchTable()), on: LU },
      { Z: 999, html: room(U, -700, -100, 1400, 900, zArm("muL", LOOK.mama.shirt, S.b, 32) + zArm("muR", LOOK.mama.shirt, S.b, 32) + zArm("euL", CORAL, S.b, 32) + zArm("euR", CORAL, S.b, 32) + zArm("fuL", TEALB, S.a, 32) + zArm("fuR", TEALB, S.a, 32) + zArm("tuL", LOOK.tata.shirt, S.b, 32) + zArm("tuR", LOOK.tata.shirt, S.b, 32)), on: LU },
      /* 5. the last room */
      { Z: 1001, html: P2.el("enaN", LOOK.ena, N + ZX, ZY), on: LN },
      { Z: 1001, html: room(N, -400, -300, 800, 900, zArm("enR", CORAL, S.b, 34) + tuftG("tuN", GREY) + fistR("tuNh", S.b) + buzzLines("bzN") + `<g id="ckN">${clipG("clN").replace('id="cord"', "")}</g>` + zArm("enL", CORAL, S.b, 34) + fistR("clNh", S.b)), on: LN },
      { Z: 1000, html: room(N, -400, 100, 800, 700, stool()), on: LN },
      { Z: 1000, html: P2.el("tataN", LOOK.tata, N, DY), on: LN },
      { Z: 1000, html: room(N, -400, 100, 800, 700, stoolF() + lap(LOOK.tata.pants, 0, 570, 700, 36)), on: LN },
      { Z: 1000, html: room(N, -600, -300, 1200, 1200, cloth("cn") + bitsG("hbN", 14, GREY)), on: LN },
      { Z: 940, html: P2.el("farN", LOOK.farisN, N + EF.x, EF.y) + room(N, -300, -300, 1100, 1300, zArm("fnL", TEALB, S.a, 34) + `<g id="fnPh">${rect(-58, -104, 116, 208, INK, 20)}${rect(-50, -96, 100, 192, "#F2EFE6", 14)}<circle cx="0" cy="-22" r="36" fill="#000"/><g transform="translate(0 -22) scale(.088) translate(-512 -512)" fill="none" stroke="#fff" stroke-width="64" stroke-linecap="round" stroke-linejoin="round">${document.getElementById("logo-src").innerHTML}</g>${txt(0, 50, 23, INK, "Chairo")}</g>` + fistR("fnH", S.a)), on: LN },
      { scr: 1, html: svgAt(-900, -300, 4200, 1300, `<g transform="translate(${OX.desk * 0.9} 0)">${counter()}</g>`), on: (t) => ctTop(t) < 2100 && Math.abs(camNow.x - D) < 1200 },
      ...wallSlabs(700, "#E6D09C", "#B4C9C1"), ...wallSlabs(3500, "#B4C9C1", "#D9B8A1"), ...wallSlabs(4900, "#D9B8A1", "#D9B8A1"),
    ];
    L.forEach((l, i) => { l.i = i; }); L.sort((a, b) => (a.scr ? 1 : 0) - (b.scr ? 1 : 0) || (b.Z || 0) - (a.Z || 0) || a.i - b.i);
    makeSet("w", L);
  }
