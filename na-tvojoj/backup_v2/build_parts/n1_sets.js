  /* ================= the people ================= */
  const DK = "#33241C";
  const LOOK = {
    dam: { shirt: "#2F3B57", top: "suit", acc2: "#FFFFFF", hair: "shagB", hairC: DK, skin: S.a, pants: "#2F3B57", browC: "#241812", browW: 7, belt: false },
    damC: { shirt: "#2F3B57", top: "suit", acc2: "#FFFFFF", hair: "clean", hairC: DK, skin: S.a, pants: "#2F3B57", browC: "#241812", browW: 7, belt: false },
    sanja: { shirt: "#FFFFFF", top: "dress", hair: "mbun", hairC: "#6A3A22", skin: S.a, lashes: 1, lipC: "#C8443B", earrings: "#E7C266", browC: "#4A2416", browW: 5, belt: false },
    maj: { shirt: "#7A4A5A", top: "suit", acc2: "#FFFFFF", hair: "dome", hairC: "#B9BEC3", stache: "#B9BEC3", glasses: 1, skin: S.b, pants: "#7A4A5A", browC: "#9AA0A6", browW: 7, belt: false },
    kum: { shirt: "#2E7A78", top: "suit", acc2: "#FFFFFF", hair: "side", hairC: "#C4762C", skin: S.a, pants: "#2E7A78", browC: "#9A5A20", browW: 6, belt: false },
    den: { shirt: "#F4F1EA", top: "tee", hair: "fade", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", apron: "#2E2E33", browC: "#1F1A18", browW: 8, belt: false },
    denS: { shirt: "#4A4F8A", top: "suit", acc2: "#FFFFFF", hair: "fade", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#4A4F8A", browC: "#1F1A18", browW: 8, belt: false },
    f2: { shirt: "#3F6FA8", top: "suit", acc2: "#FFFFFF", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#3F6FA8", browC: "#A04A20", belt: false },
    f3: { shirt: "#4C7A4A", top: "suit", acc2: "#FFFFFF", hair: "bald", hairC: "#8A8F93", beard: 1, beardC: "#8A8F93", skin: S.b, pants: "#3A3F4A", browC: "#777E83", belt: false },
    tetka: { shirt: "#D86A8A", top: "cardigan", acc2: "#F4EEE2", hair: "lady", hairC: "#8A4A2C", lashes: 1, lipC: "#C8343B", earrings: "#E7C266", skin: S.a, pants: "#3A3F4A", browC: "#5A2E1E", browW: 5, belt: false },
    amidza: { shirt: "#8A5A3B", top: "suit", acc2: "#FFFFFF", hair: "side", hairC: "#6E6E72", skin: S.b, pants: "#3A3F4A", browC: "#55555A", belt: false },
    nana: { shirt: "#5B7FA8", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#D5D8DB", glasses: 1, skin: S.a, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    novi: { shirt: "#3E3E46", top: "suit", acc2: "#FFFFFF", hair: "wild", hairC: "#C4602C", skin: S.a, pants: "#3E3E46", browC: "#A04A20", browW: 7, belt: false },
  };
  const GY = 600, FY = 660, BX = -112, NX = 112;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk) => `<g id="${id}">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g>`;
  const miniPhone = (id) => `<g id="${id}">${rect(-21, -40, 42, 80, "#16181B", 9)}${circ(-9, -28, 5, "#3A4048")}${circ(3, -28, 5, "#3A4048")}</g>`;
  const heart = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 30 C-44 0 -34 -34 -12 -34 C-2 -34 0 -24 0 -20 C0 -24 2 -34 12 -34 C34 -34 44 0 0 30Z" fill="${f}"/>`;
  /* a portrait: the head of a person in a round frame (nested svg) */
  let nPor = 0;
  const portrait = (L, x, y, r, bg) => { const id = `por${nPor++}`; return circ(x, y, r + 9, GOLD) + `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${rect(x - r, y - r, 2 * r, 2 * r, bg)}<svg x="${x - r * 1.04}" y="${y - r * 1.12}" width="${r * 2.08}" height="${r * 2.4}" viewBox="-10 -4 180 208" overflow="visible">${P2.svg("pp" + id, L)}</svg></g>`; };
  const bulbs = (x0, x1, y0, sag, n, cols) => { const mx = (x0 + x1) / 2; let s = line(`M${x0} ${y0} Q${mx} ${y0 + 2 * sag} ${x1} ${y0}`, "#8A7A6A", 4); for (let i = 1; i < n; i++) { const u = i / n, x = lerp(x0, x1, u), y = y0 + 4 * sag * u * (1 - u); s += path(`M${f1(x - 17)} ${f1(y)} H${f1(x + 17)} L${f1(x)} ${f1(y + 34)}Z`, cols[i % cols.length]); } return s; };

  /* ---------------------------------------------------------------- THE STREET in front of the closed shop ---------------------------------------------------------------- */
  const CK = { x: -192, y: -86 };
  function facade(wall, brick, trim, door, no) {
    let s = rect(-3000, -2400, 6000, 3000, wall);
    for (let r = 0; r < 30; r++) for (let i = 0; i < 24; i++) if ((r * 5 + i * 3) % 7 === 0) s += rect(-1500 + i * 130 + (r % 2) * 60, -800 + r * 46, 56, 18, brick, 4);
    s += rect(-3000, 548, 6000, 52, trim);
    if (no) return s;
    s += `<g id="sgn">` + rect(-112, -150, 350, 128, INK, 18) + rect(-102, -140, 330, 108, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(63, -60, 76, "#FBF8F0", "FRIZER", 'letter-spacing="2"') + "</g>" + `<g id="ckG">${clockG("ck", CK.x, CK.y, 46)}</g>`;
    // the shutter is down, a note hangs on it
    s += rect(-4, 66, 336, 534, "#FBF3DF", 6) + rect(18, 88, 292, 512, "#B9C2C9");
    for (let i = 0; i < 18; i++) s += rect(18, 88 + i * 28.4, 292, 5, "#98A3AC");
    s += rect(48, 150, 196, 80, "#D8453C", 10) + txt(146, 200, 27, "#FFFFFF", "ZATVORENO");
    s += rect(-560, 110, 300, 250, "#FBF3DF", 6) + rect(-540, 130, 260, 210, "#7FB3C4") + path("M-540 280 L-400 130 H-340 L-540 340Z", "rgba(255,255,255,.35)");
    return s;
  }
  const pave = (a = "#E4D8CC", b = "#CDBDB0") => rect(-5000, 596, 10000, 1400, a) + rect(-5000, 596, 10000, 14, b) + Array.from({ length: 60 }, (_, i) => line(`M${-4400 + i * 150} 610 L${-7300 + i * 250} 1500`, b, 4)).join("") + [690, 820, 1030].map((y) => line(`M-5000 ${y} H5000`, b, 4)).join("");
  /* the best man's car, decorated; origin = under the middle of the window */
  function carBody() {
    let s = path("M-300 470 Q-300 396 -226 388 L-176 384 L-128 292 Q-118 270 -92 270 H108 Q132 270 146 290 L204 384 L286 398 Q320 406 320 452 V540 H-300Z", "#D8453C");
    s += path("M-132 382 L-96 304 Q-92 296 -82 296 H-14 V382Z", "#CFE6EA") + `<path d="M14 296 H96 Q108 296 114 306 L158 382 H14Z" fill="#8FB3BF"/>`;
    s += rect(-300, 452, 620, 12, "#B8333B") + rect(-290, 520, 600, 26, "#8E2C33", 10) + rect(-70, 412, 46, 10, "#B8333B", 5) + rect(60, 412, 46, 10, "#B8333B", 5) + ell(-284, 428, 14, 20, "#FBE08F") + rect(300, 410, 18, 34, "#8E2C33", 5);
    s += rect(-76, 262, 170, 14, "#8E2C33", 6) + [-176, 198].map((x) => circ(x, 552, 56, "#26262B") + circ(x, 552, 28, CHROME) + circ(x, 552, 9, "#8E979D")).join("");
    // the ribbon over the bonnet, the flowers
    s += path("M-296 420 L-150 372 L-146 384 L-292 434Z", "#FBF8F0") + path("M-236 388 q-26 -30 -40 -6 q6 22 40 6 q26 -32 42 -8 q-6 24 -42 8Z", "#FBF8F0") + circ(-236, 387, 10, "#F08BA6");
    return s;
  }
  const carX = (t) => lerp(1250, 196, E(c.car, c.car + 0.5, t, eo)) + 900 * E(c.phOut, c.phOut + 0.2, t);
  function streetSet() {
    makeSet("str", [
      { Z: 1200, html: svgAt(-3000, -2400, 6000, 3060, facade("#9FD3C7", "#8CC4B7", "#5FA394", "#F4A65E")) },
      { Z: 1190, html: svgAt(-5000, 590, 10000, 1410, pave()) },
      { Z: 1000, html: P2.el("dm", LOOK.dam, 0, GY) + svgAt(-600, -200, 1200, 1000, armP("dmR", LOOK.dam)) },
      { Z: 941, html: P2.el("km", LOOK.kum, 0, 0), on: (t) => t >= c.car },
      { Z: 940, html: svgAt(-700, 0, 1600, 800, `<g id="carA">${carBody()}</g>`), on: (t) => t >= c.car },
      { Z: 934, html: svgAt(-700, 0, 1600, 800, armP("kmL", LOOK.kum) + armP("kmR", LOOK.kum) + miniPhone("kmp") + `<g id="kmF">${fingers("kmf", S.a)}</g>`), on: (t) => t >= c.car },
    ]);
  }

  /* ---------------------------------------------------------------- THE WEDDING HALL ---------------------------------------------------------------- */
  const PCOL = ["#F08BA6", "#F6C65B", "#8FC7BD", "#FFFFFF", "#E8805A"];
  function hallWall() {
    let s = rect(-3000, -2400, 6000, 3400, "#F7D9C4");
    for (let x = -3000; x < 3000; x += 130) s += rect(x, -2400, 50, 2900, "rgba(255,255,255,.28)");
    s += rect(-3000, 470, 6000, 800, "#E7A88E") + rect(-3000, 456, 6000, 20, "#FBF3DF");
    return s;
  }
  function banner() {
    let s = rect(-392, -196, 784, 292, "#FFFFFF", 26) + rect(-378, -182, 756, 264, "none", 18, `stroke="#F08BA6" stroke-width="6"`);
    s += portrait(LOOK.dam, -238, -62, 92, "#BFE0EA") + portrait(LOOK.sanja, 238, -62, 92, "#F9D3DC") + heart(0, -82, 2.0, "#E5475B");
    s += txt(0, 62, 44, "#7A4A5A", "DAMIR I SANJA", 'letter-spacing="1"');
    return s;
  }
  const podium = () => rect(-300, 374, 600, 30, "#FBF3DF", 8) + rect(-284, 402, 568, 240, "#D98F78");
  const bottle = (x, f) => path(`M${x - 13} 498 V440 Q${x - 13} 426 ${x - 6} 420 V396 H${x + 6} V420 Q${x + 13} 426 ${x + 13} 440 V498Z`, f) + rect(x - 13, 450, 26, 24, "#FBF8F0") + rect(x - 7, 390, 14, 9, "#D8453C", 2);
  const glassJ = (x, f) => path(`M${x - 14} 456 H${x + 14} L${x + 10} 498 H${x - 10}Z`, "rgba(255,255,255,.75)") + path(`M${x - 12.6} 468 H${x + 12.6} L${x + 9.6} 496 H${x - 9.6}Z`, f);
  const roast = (x) => ell(x, 496, 66, 14, "#FFFFFF") + ell(x, 493, 52, 9, "#E9E4D8") + path(`M${x - 40} 490 Q${x - 36} 458 ${x - 6} 456 Q${x + 34} 454 ${x + 40} 488 Q${x} 498 ${x - 40} 490Z`, "#A8602F") + path(`M${x - 30} 478 Q${x - 10} 462 ${x + 20} 464`, "none", 'stroke="#C98148" stroke-width="5" stroke-linecap="round"') + line(`M${x + 34} 470 L${x + 54} 456`, "#F4EEE2", 9) + circ(x + 56, 452, 6, "#F4EEE2") + circ(x - 48, 488, 7, "#5FA45A") + circ(x - 56, 492, 6, "#78B86C");
  function tableH() {
    let s = rect(-640, 500, 1280, 420, "#FFFFFF", 8) + rect(-650, 490, 1300, 22, "#FFFFFF", 11) + rect(-650, 506, 1300, 7, "#E4DACC", 3);
    for (let i = 0; i < 16; i++) s += rect(-624 + i * 80, 514, 34, 406, "#FBEDE8");
    for (let i = 0; i < 8; i++) { const x = -640 + i * 160; s += path(`M${x} 512 Q${x + 80} 622 ${x + 160} 512Z`, "#F9D3DC") + circ(x, 522, 14, "#F08BA6"); }
    return s + `<g id="plat"><g transform="translate(0 -172) scale(1.35)">${roast(0)}</g></g>` + bottle(10, "#E8805A") + glassJ(-34, "#F2A65A") + glassJ(48, "#F2A65A") + bottle(-240, "#5FA45A") + bottle(246, "#E8805A") + roast(-132) + roast(134) + `<g id="cellB">${rect(-212, 484, 62, 12, "#16181B", 5)}${rect(-208, 482, 54, 4, "#5FC27E", 2)}</g>`;
  }
  const forkG = () => `<g id="fork">${line("M0 34 L0 -30", CHROME, 7)}${rect(-9, -52, 4, 22, CHROME, 2)}${rect(-2, -52, 4, 22, CHROME, 2)}${rect(5, -52, 4, 22, CHROME, 2)}${rect(-10, -34, 20, 8, CHROME, 3)}<g id="bite">${path("M-20 -50 Q-16 -76 4 -74 Q24 -70 20 -50 Q0 -42 -20 -50Z", "#A8602F")}</g></g>`;
  function hallSet() {
    makeSet("hall", [
      { Z: 1600, html: svgAt(-3000, -2400, 6000, 3400, hallWall()) },
      { Z: 1400, html: svgAt(-1400, -700, 2800, 900, bulbs(-1200, 0, -330, 90, 13, PCOL) + bulbs(0, 1200, -330, 90, 13, PCOL) + bulbs(-700, 700, -430, 110, 15, PCOL)) },
      { Z: 1250, html: svgAt(-500, -300, 1000, 500, `<g id="bann">${banner()}</g>`) },
      { Z: 1240, html: svgAt(-500, 300, 1000, 500, podium()) + P2.el("cd", LOOK.damC, -62, 386) + P2.el("cs2", LOOK.sanja, 62, 386), on: (t) => t >= c.hall },
      { Z: 1060, html: P2.el("u1", LOOK.amidza, -345, FY) + P2.el("u2", LOOK.nana, 340, FY) },
      { Z: 1000, html: P2.el("mb", LOOK.maj, BX, FY) },
      { Z: 1000, html: P2.el("te", LOOK.tetka, NX, FY), on: (t) => t < c.hall },
      { Z: 1000, html: P2.el("dn", LOOK.denS, NX, FY), on: (t) => t >= c.hall },
      { Z: 980, html: svgAt(-660, 360, 1320, 600, tableH()) },
      { Z: 976, html: svgAt(-660, 0, 1320, 800, armP("mbL", LOOK.maj) + `<g id="mbp">${rect(-11, -38, 22, 76, "#16181B", 8)}</g><g id="mbF">${fingers("mbf", S.b)}</g>` + forkG() + armP("mbR", LOOK.maj) + `<g id="dnA">${armP("dnL", LOOK.denS) + armP("dnR", LOOK.denS)}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- TWO MORE WEDDINGS, and the next groom ---------------------------------------------------------------- */
  const plainWall = (f, st, cols, y = 20) => rect(-3000, -2400, 6000, 4600, f) + Array.from({ length: 46 }, (_, i) => rect(-3000 + i * 130, -2400, 46, 4600, st)).join("") + bulbs(-900, 0, y, 60, 11, cols) + bulbs(0, 900, y, 60, 11, cols);
  const balloons = (x, y, cols) => cols.map((f, i) => { const bx = x + [-46, 40, 0][i], by = y + [10, 0, -60][i]; return line(`M${bx} ${by + 44} Q${bx + 8} ${by + 120} ${x} ${y + 210}`, "#8A7A6A", 3) + ell(bx, by, 40, 50, f) + path(`M${bx - 6} ${by + 56} L${bx} ${by + 48} L${bx + 6} ${by + 56}Z`, f); }).join("");
  function smallSets() {
    makeSet("w2", [
      { Z: 1300, html: svgAt(-3000, -2400, 6000, 4600, plainWall("#B9A6DA", "rgba(255,255,255,.16)", ["#F6C65B", "#FFFFFF", "#F08BA6"])) },
      { Z: 1200, html: svgAt(-800, -200, 1600, 800, balloons(-290, 230, ["#F08BA6", "#F6C65B", "#8FC7BD"]) + balloons(290, 230, ["#8FC7BD", "#F08BA6", "#FFFFFF"])) },
      { Z: 1000, html: P2.el("a2", LOOK.f2, 0, GY) + svgAt(-400, -100, 800, 800, scissG("sc2") + armP("a2R", LOOK.f2)) },
    ]);
    makeSet("w3", [
      { Z: 1300, html: svgAt(-3000, -2400, 6000, 4600, plainWall("#F6CE6B", "rgba(255,255,255,.22)", ["#E5475B", "#FFFFFF", "#3F8FA8"])) },
      { Z: 1200, html: svgAt(-800, -200, 1600, 800, balloons(-290, 230, ["#E5475B", "#FFFFFF", "#3F8FA8"]) + balloons(290, 230, ["#3F8FA8", "#E5475B", "#FFFFFF"])) },
      { Z: 1000, html: P2.el("a3", LOOK.f3, 0, GY) + svgAt(-400, -100, 800, 800, scissG("sc3") + armP("a3R", LOOK.f3)) },
    ]);
    makeSet("nx", [
      { Z: 1200, html: svgAt(-3000, -2400, 6000, 3060, facade("#F0A7A0", "#E39389", "#C97268", "", 1) + rect(60, 60, 260, 540, "#FBF3DF", 6) + rect(82, 82, 216, 518, "#3F8FA8") + rect(104, 110, 172, 220, "#CFE6EA", 6)) },
      { Z: 1000, html: P2.el("nv", LOOK.novi, 0, GY) },
    ]);
  }

  /* ---------------------------------------------------------------- DENIS'S SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 66, RY = 452, RS = 1.16;
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, "#FBE3B0");
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, "rgba(255,255,255,.3)");
    return s + rect(-4200, 230, 8400, 1400, "#4F9DB0") + rect(-4200, 214, 8400, 24, "#FBF3DF");
  }
  function shopThings() {
    let s = rect(-350, -250, 250, 300, "#8A5A3B", 14) + rect(-334, -234, 218, 268, "#E6F3F6", 8) + path("M-334 -60 L-200 -234 H-146 L-334 20Z", "rgba(255,255,255,.6)") + rect(-366, 70, 282, 20, "#8A5A3B", 6) + rect(-340, 32, 24, 38, "#D8453C", 5) + rect(-304, 24, 22, 46, "#2F5FA8", 5) + rect(-268, 38, 26, 32, "#E7B23C", 5) + rect(-176, 30, 20, 40, "#5B8C5A", 5);
    return s + clockG("sc", 286, -60, 56);
  }
  const lapS = (pc) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const knuck = (id) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5)).join("")}</g>`;
  /* the invitation: the same two portraits as on the banner */
  const invite = () => `<g id="inv">${rect(-86, -112, 172, 224, "#FFFFFF", 12)}${rect(-77, -103, 154, 206, "none", 8, 'stroke="#F08BA6" stroke-width="4"')}${portrait(LOOK.dam, 0, -36, 50, "#BFE0EA")}${heart(0, 34, 0.5, "#E5475B")}${txt(0, 72, 25, "#7A4A5A", "DAMIR")}${txt(0, 96, 19, "#7A4A5A", "I SANJA")}</g>`;
  function shopSet() {
    makeSet("sal", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1250, html: svgAt(-900, -500, 1800, 1300, shopThings()) },
      { Z: 1000, html: P2.el("ed", LOOK.den, RX, RY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("ct", LOOK.dam, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lapS("#2F3B57") + `<g id="cape">${cape()}</g>`) },
      { Z: 990, html: svgAt(-500, -300, 1000, 1000, armP("edL", LOOK.den, 31) + scissG("sci") + knuck("edK") + armP("edR", LOOK.den, 31) + invite() + `<g id="edF">${fingers("edf", S.b)}</g>`) },
    ]);
  }
