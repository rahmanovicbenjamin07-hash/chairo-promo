  /* ================= places: the boy in the car seat at x 0, his dad on the waiting chair at HX, the barber at ZX ================= */
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = 318, HZl = 985;
  const ZX = -58, ZY = 410, ZS = 1.35;
  const KS = 0.76, KY = 628;                              // the boy: small; his head centre lands at y 380
  const CLK = { x: 190, y: -150, r: 58 };
  const WC = { wall: "#BFD9E3", st: "rgba(255,255,255,.28)", wain: "#F3E7CF", wainL: "#E7D6B4", trim: "#FBF6EA" };
  const CARC = "#E0693F", CARD = "#B94F2B", CARL = "#EE8A5E";

//@@REUSE@@

  /* the beanie (people2d's own shape, as a separate thing that can be lifted): drawn in P2 box coordinates */
  const hatG = (id) => `<g id="${id}"><path d="M22 92 Q20 30 80 28 Q140 30 138 92Z" fill="${HATC}"/><path d="M38 58 V86 M58 42 V86 M80 38 V86 M102 42 V86 M122 58 V86" stroke="rgba(0,0,0,.14)" stroke-width="4"/><rect x="17" y="78" width="126" height="24" rx="12" fill="#A33C47"/><circle cx="80" cy="22" r="15" fill="#F3E7CF"/></g>`;
  const starG = (id) => `<g id="${id}" opacity="0"><path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill="#FFFDF6"/></g>`;

  /* ---------- the car seat (a barber's chair for children), seen from the front ---------- */
  function carBack() {
    return rect(-34, 600, 68, 120, CHROME2, 10) + rect(-146, 388, 292, 240, "#3C5A8C", 60) + rect(-118, 412, 236, 180, "#33507E", 46) + rect(-66, 352, 132, 70, "#3C5A8C", 30);
  }
  function carFront() {
    let s = ell(0, 742, 168, 24, CHROME2) + ell(0, 734, 168, 20, CHROME) + rect(-36, 690, 72, 46, CHROME, 8);
    s += rect(-186, 636, 62, 76, "#22262A", 22) + rect(124, 636, 62, 76, "#22262A", 22);                                   // the wheels
    s += path("M-196 600 Q-196 538 -150 530 Q-120 500 -70 496 H70 Q120 500 150 530 Q196 538 196 600 V662 Q196 690 168 690 H-168 Q-196 690 -196 662Z", CARC);
    s += path("M-110 512 Q0 486 110 512 Q120 540 112 552 Q0 530 -112 552 Q-120 540 -110 512Z", CARL) + path("M-196 622 H196 V662 Q196 690 168 690 H-168 Q-196 690 -196 662Z", CARD);
    s += circ(-138, 592, 36, "#FBF6EA") + circ(-138, 592, 24, "#F6D36B") + circ(138, 592, 36, "#FBF6EA") + circ(138, 592, 24, "#F6D36B") + circ(-130, 584, 7, "#FFFDF6") + circ(146, 584, 7, "#FFFDF6");
    s += path("M-78 584 H78 Q74 626 0 628 Q-74 626 -78 584Z", "#2B2B30") + line("M-52 592 V614 M-26 592 V620 M0 592 V622 M26 592 V620 M52 592 V614", CHROME, 6);   // a smiling grille
    return s + rect(-206, 652, 412, 24, CHROME, 12) + rect(-58, 642, 116, 42, "#FBF6EA", 8) + txt(0, 674, 30, INK, "NENO 1");
  }
  /* the boy's cape: the adult one, scaled to his neck */
  const CTK = `translate(0 433) scale(.76) translate(0 -448)`;

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  function shopWall(clk, sign = 1) {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 190, 8400, 1400, WC.wain) + rect(-4200, 172, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 236, 252, 420, WC.wainL, 10);
    // the mirror behind the chair, the shelf with bottles
    s += rect(-420, -420, 520, 560, WOOD, 26) + rect(-398, -398, 476, 516, "#DCEBF0", 14) + path("M-360 118 L-160 -398 H-90 L-290 118Z M-40 118 L78 -190 V-60 L20 118Z", "rgba(255,255,255,.45)");
    s += rect(-760, -40, 250, 18, WOOD, 6) + rect(-736, -130, 46, 90, TEAL, 10) + rect(-676, -112, 54, 72, GOLD, 10) + rect(-606, -140, 40, 100, CARC, 10);
    // how tall are you? a giraffe on the wall
    s += rect(560, -300, 34, 760, "#E9B64A", 16) + rect(548, -372, 96, 92, "#E9B64A", 34) + circ(606, -332, 6, INK) + rect(560, -404, 8, 40, WOODD, 4) + rect(584, -404, 8, 40, WOODD, 4) + [[-240, "130"], [-60, "120"], [120, "110"], [300, "100"]].map(([y, n]) => rect(594, y, 34, 6, WOODD) + txt(664, y + 14, 34, WOODD, n)).join("") + [[-200], [-110], [-20], [70], [170], [260], [360]].map(([y], i) => ell(577 + (i % 2 ? 6 : -5), y, 8, 14, "#B97A2B")).join("");
    // the drawings the children left
    s += `<g transform="rotate(-4 420 -300)">${rect(330, -390, 176, 138, "#FBF8F0", 4)}${circ(380, -330, 20, "#E7C266")}${line("M440 -344 v46 M440 -330 l-22 18 M440 -330 l22 18 M440 -298 l-16 30 M440 -298 l16 30", "#3C5A8C", 6)}${circ(440, -358, 15, "#E0693F")}</g>`;
    return s + (sign ? rect(-300, -775, 500, 130, INK, 20) + txt(-50, -682, 82, GOLD, "NENO", 'letter-spacing="8"') : "") + clockG(clk, CLK.x, CLK.y, CLK.r);
  }
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut);
  const ctTop = (t) => (SHELF(t) ? 1600 : 2100);
  const SEATED = (t) => !SHELF(t);

  /* a phone seen from behind, in two hands */
  const phoneBack = (id) => `<g id="${id}">${rect(-34, -62, 68, 124, INK, 12)}${circ(-18, -44, 6, "#515151")}${circ(-18, -28, 6, "#515151")}</g>`;
  const fistsG = (id, sk = S.a) => `<g id="${id}">${[-1, 1].map((s) => `<g class="f${s < 0 ? "L" : "R"}">` + [0, 1, 2].map((i) => rect(s < 0 ? -44 : 22, -14 + i * 12, 22, 10, sk, 5)).join("") + "</g>").join("")}</g>`;

  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall("sc")) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: P2.el("neno", LOOK.neno, ZX, ZY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, carBack()), on: SEATED },
      { Z: 1000, html: P2.el("kid", LOOK.kid, 0, KY), on: SEATED },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, `<g id="cape"><g transform="${CTK}">${cape()}</g></g>${carFront()}`), on: SEATED },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, zArm("kR", LOOK.neno.shirt, S.c) + combG("comb") + `<g id="combH">${circ(0, 0, 18, S.c)}${[0, 1, 2].map((i) => rect(-26, -15 + i * 11, 26, 10, S.c, 5)).join("")}</g>` + buzzLines("buzL") + clipG("clip") + zArm("kL", LOOK.neno.shirt, S.c) + `<g id="clipH">${[0, 1, 2].map((i) => rect(-20, -16 + i * 12, 32, 11, S.c, 5)).join("")}</g>`) },
      { Z: HZl, html: svgAt(0, 200, 700, 700, wchairB()), on: SEATED },
      { Z: HZl, html: P2.el("dad", LOOK.tata, HX, DY), on: SEATED },
      { Z: HZl, html: svgAt(0, 200, 700, 700, wchairF() + lap(LOOK.tata.pants, HX, 566, 706, 38)), on: SEATED },
      { Z: HZl, html: svgAt(0, 0, 700, 900, zArm("sL", MUST, S.a, 30) + phoneBack("sPh") + fistsG("sF") + `<g id="hatW">${hatG("hat")}</g>` + zArm("sR", MUST, S.a, 30) + starG("star")), on: SEATED },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ---------------------------------------------------------------- THE REST: half an hour of peace ---------------------------------------------------------------- */
  const PEACE = (t) => t >= c.peace;
  const clothG = (id) => `<g id="${id}">${path("M-52 -10 Q-30 -26 0 -22 Q34 -28 54 -8 Q60 12 40 18 Q0 26 -42 16 Q-58 8 -52 -10Z", "#F7F3E8")}${line("M-34 -4 Q0 -12 36 -3 M-28 8 Q0 2 32 9", "#D8D0BE", 4)}</g>`;
  function restSet() {
    makeSet("rest", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall("rc", 0)) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: P2.el("nenoR", LOOK.neno, ZX, ZY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("dadR", LOOK.tata, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lap(LOOK.tata.pants, 0, 548, 640)) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, `<g id="capeR">${cape()}</g>`) },
      { Z: 1000, html: svgAt(-400, -300, 900, 900, `<g id="mug">${path("M22 -20 q34 0 34 24 t-34 24", "none", `stroke="${CARC}" stroke-width="9"`)}${rect(-26, -34, 52, 66, CARC, 10)}${rect(-26, -8, 52, 14, "#FBF6EA")}</g>` + zArm("rL", LOOK.neno.shirt, S.c) + `<g id="mugH">${[0, 1, 2].map((i) => rect(-20, -14 + i * 12, 34, 11, S.c, 5)).join("")}</g>` + zArm("rR", LOOK.neno.shirt, S.c) + clothG("cloth") + `<g id="clothH">${[0, 1, 2, 3].map((i) => rect(-26 + i * 13, -24, 11, 26, S.c, 5.5)).join("")}</g>` + starG("starR")) },
      { Z: HZl, html: svgAt(0, 200, 700, 700, wchairB()) },
      { Z: HZl, html: P2.el("kidR", LOOK.kidN, HX, 672) },
      { Z: HZl, html: svgAt(0, 200, 700, 700, wchairF() + `<g id="kLegs">${[-1, 1].map((s) => `<g id="kl${s < 0 ? "L" : "R"}">${rect(HX + s * 21 - 15, 566, 30, 92, LOOK.kid.pants, 12)}${ell(HX + s * 21, 575, 18, 13, LOOK.kid.pants)}${ell(HX + s * 23, 660, 21, 11, "#F4F1EA")}</g>`).join("")}</g>`) },
      { Z: HZl, html: svgAt(0, 100, 700, 800, zArm("krL", LOOK.kid.shirt, S.a, 26) + zArm("krR", LOOK.kid.shirt, S.a, 26) + phoneBack("krPh") + fistsG("krF")) },
    ]);
  }

  /* ---------------------------------------------------------------- HOME: an hour earlier, the living room ---------------------------------------------------------------- */
  const DH = { x: 34, y: 636 }, MH = { x: -216, y: 704, s: 1.06 }, KH = { x: 262, y: 556, s: 0.76 };
  const SOFA = "#5C8C7C", SOFAD = "#4A7567";
  function homeWall() {
    let s = rect(-4000, -3000, 8000, 4200, "#F0CDB0"); for (let x = -4000; x < 4000; x += 150) s += rect(x, -3000, 14, 3500, "rgba(255,255,255,.35)");
    s += rect(-4000, 452, 8000, 60, "#FBF3E4");
    s += rect(-620, -330, 280, 860, "#FBF3E4", 10) + rect(-592, -302, 224, 832, "#C9935F", 6) + rect(-566, -270, 172, 300, "#B57F4C", 6) + rect(-566, 70, 172, 400, "#B57F4C", 6) + circ(-392, 130, 12, GOLD);            // the door
    s += rect(150, -330, 340, 300, "#FBF3E4", 12) + rect(170, -310, 300, 260, "#A9CFE0", 4) + rect(313, -310, 14, 260, "#FBF3E4") + rect(170, -186, 300, 12, "#FBF3E4") + path("M120 -350 H520 L500 -10 Q470 -120 464 -330 H176 Q170 -120 140 -10Z", "#D8885F");   // the window
    s += rect(-250, -300, 250, 190, WOODD, 8) + rect(-234, -284, 218, 158, "#FBF3E4", 3) + circ(-158, -214, 26, S.b) + path("M-190 -150 q32 -42 64 0 v24 h-64z", PLUM) + circ(-94, -206, 26, S.a) + path("M-126 -144 q32 -42 64 0 v18 h-64z", MUST) + circ(-126, -166, 19, S.a) + path("M-146 -172 q20 -32 40 0z", GING);   // the family photo: everyone
    s += clockG("hc", 78, -206, 54);
    return s;
  }
  function sofaB() { return rect(-150, 330, 560, 260, SOFA, 54) + line("M130 352 V560", SOFAD, 6) + rect(-176, 408, 70, 250, SOFAD, 30) + rect(366, 408, 70, 250, SOFAD, 30); }
  function sofaF() { return rect(-120, 556, 500, 70, SOFA, 26) + rect(-120, 604, 500, 60, SOFAD, 12) + line("M130 560 V612", SOFAD, 5) + rect(-96, 660, 22, 34, WOODD, 5) + rect(334, 660, 22, 34, WOODD, 5); }
  const potG = (id) => `<g id="${id}">${path("M-52 -22 H52 L44 34 Q42 44 30 44 H-30 Q-42 44 -44 34Z", CHROME)}${rect(-60, -32, 120, 16, CHROME2, 8)}${rect(-84, -16, 30, 12, "#2B2B30", 6)}${rect(54, -16, 30, 12, "#2B2B30", 6)}</g>`;
  const spoonG = (id) => `<g id="${id}">${rect(-6, -86, 12, 100, "#C9935F", 6)}${ell(0, -98, 18, 24, "#C9935F")}${ell(0, -98, 10, 15, "#A87142")}</g>`;
  function toys() {
    let s = `<g transform="translate(-60 806) rotate(-12)">${rect(-50, -40, 100, 34, CARC, 12)}${rect(-26, -62, 54, 28, CARC, 10)}${rect(-16, -56, 34, 18, "#BFE0EE", 5)}${circ(-28, -6, 14, "#22262A")}${circ(28, -6, 14, "#22262A")}</g>`;
    [[110, 770, "#E7C266"], [164, 776, "#3C5A8C"], [138, 724, "#5C9A63"], [-210, 850, "#5C9A63"], [290, 830, CARC]].forEach(([x, y, col], i) => { s += rect(x, y, 50, 46, col, 6) + rect(x + 8, y - 8, 12, 10, col, 4) + rect(x + 29, y - 8, 12, 10, col, 4); void i; });
    return s + path("M220 760 q30 -26 60 0 q14 26 -10 34 h-40 q-24 -8 -10 -34z", "#E9B64A") + circ(250, 730, 26, "#E9B64A") + circ(232, 710, 9, "#B97A2B") + circ(268, 710, 9, "#B97A2B") + circ(242, 728, 4, INK) + circ(258, 728, 4, INK) + ell(250, 740, 8, 5, "#B97A2B");
  }
  /* sitting on the sofa, seen from the front: the thighs point at us (two round knees), the shins hang from them */
  const seatLap = (pc, x) => [-1, 1].map((s) => rect(x + s * 31 - 16, 606, 32, 88, "#33404A", 12) + ell(x + s * 34, 694, 23, 11, "#1c1c1c") + rect(x + s * 29 - 26, 566, 52, 60, pc, 25)).join("");
  const MOMCU = (t) => t >= c.mom;
  function homeSet() {
    makeSet("home", [
      { Z: 1400, html: svgAt(-4000, -3000, 8000, 4200, homeWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1040, html: svgAt(-700, 100, 1400, 800, sofaB()) },
      { Z: 1030, html: svgAt(100, 500, 400, 120, ell(KH.x, 566, 62, 10, "rgba(0,0,0,.18)")) + P2.el("kidH", LOOK.kid, KH.x, KH.y) + svgAt(-200, -200, 900, 1000, zArm("khL", LOOK.kid.shirt, S.a, 26) + potG("pot") + spoonG("spoon") + zArm("khR", LOOK.kid.shirt, S.a, 26)), on: (t) => !MOMCU(t) },
      { Z: 1020, html: svgAt(-700, 100, 1400, 800, sofaF()) },
      { Z: 1000, html: P2.el("dadH", LOOK.tata, DH.x, DH.y) + svgAt(-500, 100, 1100, 900, seatLap(LOOK.tata.pants, DH.x) + zArm("dhL", MUST, S.a, 30) + zArm("dhR", MUST, S.a, 30) + phoneBack("dhPh") + fistsG("dhF") + `<g id="ball">${circ(0, 0, 34, "#FBF6EA")}${path("M-33 -6 A34 34 0 0 1 -6 -33 Q4 -4 -33 -6Z M33 6 A34 34 0 0 1 6 33 Q-4 4 33 6Z", CARC)}${circ(0, 0, 9, "#3C5A8C")}</g>`), on: (t) => !MOMCU(t) },
      { Z: 960, html: P2.el("mom", LOOK.mama, MH.x, MH.y) + svgAt(-700, -100, 1000, 1000, zArm("moL", PLUM, S.b, 31) + zArm("moR", PLUM, S.b, 31)) },
      { Z: 900, html: svgAt(-500, 600, 1100, 500, toys()) },
    ]);
  }

  /* ---------------------------------------------------------------- HIS DRAWING: the class photo, in crayon ---------------------------------------------------------------- */
  const seedR = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const wob = (pts, close) => { let d = ""; pts.forEach(([x, y], i) => { d += `${i ? "L" : "M"}${f1(x)} ${f1(y)} `; }); return d + (close ? "Z" : ""); };
  function cCirc(x, y, r, k) { const p = []; for (let i = 0; i <= 22; i++) { const a = i / 22 * Math.PI * 2 + 0.3, q = r * (1 + 0.05 * Math.sin(a * 3 + k)); p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } return wob(p); }
  function scrib(x, y, w, h, n, col, sw, k = 1) { const p = []; for (let i = 0; i <= n; i++) p.push([x + (i % 2 ? w : 0) + 12 * (seedR(i + k * 9) - 0.5), y + h * i / n + 8 * (seedR(i * 3 + k) - 0.5)]); return line(wob(p), col, sw); }
  function cKid(x, y, s, shirt, hair, k, me) {
    let g = scrib(-34, 66, 68, 96, 13, shirt, 13, k) + line("M-34 74 L-70 128 M34 74 L70 128 M-18 166 L-22 232 M18 166 L22 232", "#3A3A40", 8) + line("M-22 232 h-18 M22 232 h18", "#3A3A40", 10);
    g += scrib(-40, -44, 80, 92, 12, "#F0C49C", 15, k + 3) + line(cCirc(0, 0, 58, k), "#3A3A40", 7) + circ(-20, -8, 7, "#3A3A40") + circ(20, -8, 7, "#3A3A40") + line(me ? "M-32 14 Q0 52 32 14" : "M-18 20 Q0 34 18 20", me ? "#C8443B" : "#3A3A40", me ? 9 : 7);
    if (hair === "mop") g += line("M-60 -10 L-72 -56 L-44 -40 L-46 -86 L-16 -56 L-4 -98 L14 -58 L38 -88 L42 -44 L70 -58 L60 -10", k % 2 ? "#6B4A2C" : "#E0A52B", 13);
    if (hair === "tails") g += line("M-56 -20 Q-40 -64 0 -62 Q40 -64 56 -20 M-58 -10 Q-96 0 -86 46 M58 -10 Q96 0 86 46", "#1B1512", 13) + circ(-62, -8, 9, "#C8443B") + circ(62, -8, 9, "#C8443B");
    if (hair === "cut") g += line("M-56 -16 Q-50 -66 0 -64 Q50 -66 56 -16 M-44 -34 L-30 -56 M-18 -36 L-6 -60 M10 -36 L20 -60 M34 -32 L40 -50", "#1B1512", 14);
    if (hair === "bald") g += line("M-18 -42 Q0 -50 20 -42", "#FFFDF6", 8) + line("M0 -76 V-104 M-40 -66 L-56 -90 M40 -66 L56 -90 M-64 -40 L-88 -54 M64 -40 L88 -54", "#E0A52B", 9);
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  }
  function drawing() {
    let s = rect(-1400, -1800, 2800, 3600, "#C48B54") + [0, 1, 2, 3, 4, 5].map((i) => rect(-1400 + i * 470, -1800, 6, 3600, "#A87142")).join("") + `<g transform="rotate(-2)">` + rect(-452, -716, 920, 1420, "rgba(60,35,15,.22)", 8) + rect(-466, -730, 920, 1420, "#FBF8F0", 8);
    let g = scrib(-410, 470, 820, 150, 20, "#7DB36A", 20, 2) + line(cCirc(-330, -600, 60, 2), "#E7B23A", 14) + scrib(-366, -636, 72, 72, 9, "#E7B23A", 12, 5) + line("M-250 -600 h40 M-268 -542 l30 26 M-330 -520 v36", "#E7B23A", 11);
    g += `<g transform="translate(0 -470)">` + line("M-250 -70 L252 -74 L256 88 L-254 92Z", "#3F7F5A", 12) + txt(0, 32, 92, "#3F7F5A", "ŠKOLA") + "</g>";
    g += cKid(-300, -140, 0.95, "#C8443B", "mop", 1) + cKid(-112, -170, 0.95, "#3C5A8C", "tails", 2) + cKid(96, -166, 0.95, "#E0A52B", "cut", 3) + cKid(296, -140, 0.95, "#8A4B6B", "mop", 4);
    g += `<g id="meG">${cKid(0, 206, 1.62, "#5C9A63", "bald", 5, 1)}</g>`;
    s += `<g filter="url(#crayon)">${g}${line("M236 206 L150 196 M176 172 L150 196 L180 216", "#C8443B", 12)}${txt(312, 232, 96, "#C8443B", "JA")}</g></g>`;
    return s;
  }
  function drawSet() {
    makeSet("draw", [{ Z: 1000, html: `<svg width="0" height="0" style="position:absolute"><defs><filter id="crayon" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="13"/></filter></defs></svg>` + svgAt(-1400, -1800, 2800, 3600, drawing()) }]);
  }
