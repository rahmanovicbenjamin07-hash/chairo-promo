  /* ---------------------------------------------------------------- IN FRONT OF THE BARBER'S ----------------------------------------------------------------
     what the hidden phone sees: the facade FRIZER, the window with the queue, the door. Three times of day. */
  const WIN = { x: -270, y: 84, w: 330, h: 270 }, DRS = { x: 108, y: 84, w: 176 }, FCL = { x: 196, y: -96 };
  const SKY = ["#A9D8EC", "#8CCBEA", "#F6C48E"];
  const WCOL = "#F1C583";
  function skyF() { return SKY.map((f, i) => `<g id="sky${i}">${rect(-4000, -3000, 8000, 4000, f)}</g>`).join(""); }
  function facadeF() {
    const { x, w, y } = DRS; let s = `<path fill-rule="evenodd" d="M-1300 -520 H1300 V600 H-1300Z M${x} ${y} V600 H${x + w} V${y}Z M${WIN.x} ${WIN.y} V${WIN.y + WIN.h} H${WIN.x + WIN.w} V${WIN.y}Z" fill="${WCOL}"/>`;
    for (let r = 0; r < 24; r++) for (let i = 0; i < 19; i++) if ((r * 5 + i * 3) % 7 === 0) { const bx = -1280 + i * 140 + (r % 2) * 60, by = -500 + r * 46; if ((by > 30 && by < 380 && bx > WIN.x - 100 && bx < x + w + 60) || (by > 370 && bx > x - 100 && bx < x + w + 60) || (by > -230 && by < 60 && bx > -330 && bx < 300)) continue; s += rect(bx, by, 60, 20, "#E5B26A", 4); }
    s += rect(-1300, -542, 2600, 30, "#FBF3DF", 4) + rect(-1300, 548, 2600, 52, "#D9A25C");
    s += `<path fill-rule="evenodd" d="M${x - 22} ${y - 22} H${x + w + 22} V600 H${x - 22}Z M${x} ${y} V600 H${x + w} V${y}Z" fill="#FBF3DF"/>` + `<path fill-rule="evenodd" d="M${WIN.x - 20} ${WIN.y - 20} H${WIN.x + WIN.w + 20} V${WIN.y + WIN.h + 20} H${WIN.x - 20}Z M${WIN.x} ${WIN.y} V${WIN.y + WIN.h} H${WIN.x + WIN.w} V${WIN.y}Z" fill="#FBF3DF"/>` + rect(WIN.x - 32, WIN.y + WIN.h + 14, WIN.w + 64, 20, "#E9D9C0", 6);
    s += rect(-250, -198, 330, 118, INK, 18) + rect(-240, -188, 310, 98, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(-85, -114, 72, "#FBF8F0", "FRIZER", 'letter-spacing="2"') + clockG("fc", FCL.x, FCL.y, 52);
    // the barber pole by the door
    s += rect(300, 150, 34, 190, "#FBF8F0", 10) + `<clipPath id="poleC"><rect x="304" y="160" width="26" height="170"/></clipPath><g clip-path="url(#poleC)"><g id="pole">${Array.from({ length: 10 }, (_, i) => path(`M300 ${110 + i * 40} l34 -20 v14 l-34 20z`, i % 2 ? "#2F5FA8" : "#D8453C")).join("")}</g></g>` + rect(296, 140, 42, 16, "#C9CED3", 6) + rect(296, 336, 42, 16, "#C9CED3", 6);
    return s;
  }
  const inside = () => rect(-420, 40, 800, 620, "#BFDDE6") + rect(-420, 300, 800, 320, "#8FC0C9") + rect(WIN.x + 30, 112, 70, 54, "#FBF3DF", 4) + rect(WIN.x + 38, 120, 54, 38, "#F3A6A0", 2) + rect(84, 560, 240, 60, "#C48B54");
  const leafDoor = () => `<g id="fdoor">${rect(0, 0, DRS.w, 516, "#2E7A78", 4)}${rect(24, 28, DRS.w - 48, 240, "#CFE6EA", 8)}${rect(24, 306, DRS.w - 48, 180, "#38908D", 8)}${circ(DRS.w - 18, 290, 10, GOLD)}</g>`;
  const paveF = () => rect(-5000, 596, 10000, 1400, "#DCCFC6") + rect(-5000, 596, 10000, 14, "#B9A79E") + Array.from({ length: 60 }, (_, i) => line(`M${-4400 + i * 150} 610 L${-7300 + i * 250} 1500`, "#CBBAB0", 4)).join("") + [690, 820, 1030].map((y) => line(`M-5000 ${y} H5000`, "#CBBAB0", 4)).join("");
  const QX = [-228, -146, -64, 18], QK = ["w1", "w2", "w3", "w4"], QS = 0.66, QY = 446;
  const scooter = () => `<g id="scoo">${line("M-58 0 H52", "#3A3F4A", 13)}${circ(-64, 8, 17, INK)}${circ(-64, 8, 7, CHROME)}${circ(64, 8, 17, INK)}${circ(64, 8, 7, CHROME)}${line("M62 4 L48 -150", "#3A3F4A", 11)}${line("M22 -150 H74", INK, 11)}</g>`;
  const att = (t) => (t < c.noon ? 0 : t < c.three ? 1 : 2);
  const teenX = (t) => lerp(-560, DRS.x + DRS.w / 2 - 6, E(c.teen, c.teenIn, t, (x) => 1 - Math.pow(1 - x, 1.8)));
  const teenIn = (t) => E(c.teenIn, c.teenIn + 0.26, t);
  function frontSet() {
    makeSet("front", [
      { Z: 4000, html: svgAt(-4000, -3000, 8000, 4000, skyF()) },
      { Z: 1300, html: svgAt(-420, 40, 800, 620, inside()) },
      { Z: 1240, html: QK.map((k, i) => P2.el(`q${i}`, LOOK[k], QX[i], QY)).join(""), on: (t) => t < c.call - 0.1 },
      { Z: 1250, html: P2.el("fe", LOOK.edo, -104, 424) + P2.el("fcl", LOOK.w2, -196, 492), on: (t) => t >= c.call - 0.1 },
      { Z: 1240, html: svgAt(-400, 0, 800, 700, armP("feL", LOOK.edo, 24) + armP("feR", LOOK.edo, 24) + `<g transform="translate(0 0)">${clipperG("fcp")}</g>` + `<g id="capeF">${path("M-256 560 L-240 356 Q-196 326 -152 356 L-136 560Z", "#F7F3E8")}</g>` + `<g id="fph">${rect(-13, -24, 26, 48, "#16181B", 6)}${rect(-10, -20, 20, 40, "#5FC27E", 4)}</g>${[0, 1, 2].map((i) => `<path id="fw${i}" d="M0 0 q8 -12 0 -24" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>`).join("")}`), on: (t) => t >= c.call - 0.1 },
      { Z: 1210, html: P2.el("teen", LOOK.teen, 0, 596) + svgAt(-300, 300, 600, 400, armP("teL", LOOK.teen, 24) + armP("teR", LOOK.teen, 24) + scooter()), on: (t) => t >= c.teenIn && t < c.shutD + 0.1 },
      { Z: 1202, html: svgAt(DRS.x - 100, 60, 400, 600, leafDoor()) },
      { Z: 1200, html: svgAt(-1300, -600, 2600, 1260, facadeF()) },
      { Z: 1190, html: svgAt(-5000, 590, 10000, 1410, paveF()) },
      { Z: 1150, html: P2.el("smB", Object.assign({}, LOOK.sam, { hair: "wild" }), 0, GY, 1), on: (t) => t >= c.app1 && t < c.pass },
      { Z: 1000, zf: (t) => lerp(1000, 800, runK(t)), html: P2.el("sm", LOOK.sam, 0, GY) + svgAt(-400, -300, 800, 1000, `<g id="cmbG">${comb("cmb")}</g>` + armP("smL", LOOK.sam) + miniPhone("smp") + `<g id="roseG">${rose("rs")}</g>` + petals("pt") + armP("smR", LOOK.sam) + `<g id="nts">${[0, 1, 2].map((i) => `<g id="nt${i}" opacity="0">${ell(0, 0, 9, 7, INK)}${line("M8 -2 V-34 q12 4 14 14", INK, 5)}</g>`).join("")}</g>`), on: (t) => t < c.app1 || t >= c.pass },
      { Z: 950, html: P2.el("teen2", LOOK.teen, 0, 640) + svgAt(-300, 300, 600, 400, armP("te2L", LOOK.teen, 24) + armP("te2R", LOOK.teen, 24) + scooter().replace('id="scoo"', 'id="scoo2"')), on: (t) => t >= c.teen && t < c.teenIn },
    ]);
  }
  /* ---------------------------------------------------------------- THE OTHER SIDE: the bush, and who is in it ---------------------------------------------------------------- */
  const TX = 60, TY = 548, SX = -150, SY = 640, HB = 426;
  function housesB() {
    let s = rect(-4000, -3000, 8000, 4600, "#F6C48E") + rect(-4000, -300, 8000, 1900, "#F9D7A4"); const C = [["#E39A7B", "#B8664A"], ["#8FB8C9", "#5C8CA0"], ["#E9D08A", "#BD9A4A"], ["#B9A0CC", "#8A6FA4"]];
    for (let k = 0; k < 9; k++) { const x = -1500 + k * 340, w = 318, h = [760, 600, 860, 680][k % 4], [col, rf] = C[k % 4]; s += rect(x, 560 - h, w, h + 400, col) + path(`M${x - 12} ${562 - h} L${x + w / 2} ${562 - h - 100} L${x + w + 12} ${562 - h}Z`, rf);
      for (let r = 0; r < Math.floor(h / 150); r++) for (let i = 0; i < 2; i++) s += rect(x + 46 + i * 140, 600 - h + r * 150, 74, 92, "#FBF3DF", 5) + rect(x + 52 + i * 140, 606 - h + r * 150, 62, 80, (r + i + k) % 3 ? "#FBE08F" : "#7F95B4", 3); }
    return s;
  }
  function bush(y0, seed, f, d, hl) {
    let s = ""; const blobs = Array.from({ length: 13 }, (_, i) => [-780 + i * 130 + ((i * 37 + seed) % 40), y0 + 60 + ((i * 53 + seed) % 46), 104 + ((i * 29 + seed) % 28)]);
    s += blobs.map(([x, y, r]) => circ(x, y, r, f)).join("") + rect(-1000, y0 + 70, 2000, 1000, f);
    for (let i = 0; i < 190; i++) { const x = -560 + (i * 137 + seed * 11) % 1120, y = y0 + 6 + (i * 89 + seed * 7) % 440, a = -90 + ((i * 67) % 130) - 65; s += `<g transform="translate(${x} ${y}) rotate(${a})">${path("M0 0 Q26 -20 62 0 Q26 20 0 0Z", i % 3 ? d : hl)}${line("M8 0 H50", "rgba(255,255,255,.12)", 3)}</g>`; }
    return s;
  }
  function backSet() {
    makeSet("bush", [
      { Z: 1700, html: svgAt(-4000, -3000, 8000, 4600, housesB()) },
      { Z: 1090, html: svgAt(-1100, 200, 2200, 1200, bush(HB - 70, 5, "#3B7A54", "#2F6746", "#4E9468")) },
      { Z: 1000, html: P2.el("tr", LOOK.tar, TX, TY) + svgAt(-400, -300, 900, 1000, `<g id="twg">${[[-50, -58, -120], [-18, -84, -80], [40, -70, -50], [66, -30, -20], [-70, -16, 170]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})">${path("M0 0 Q18 -15 44 0 Q18 15 0 0Z", i % 2 ? "#5FA45A" : "#4E9468")}</g>`).join("")}${line("M22 -70 L34 -112 M30 -96 L46 -108", "#6A452E", 7)}</g>${pigeon("pg")}`) },
      { Z: 985, html: svgAt(-400, -300, 900, 1100, armP("trL", LOOK.tar) + miniPhone("trp") + armP("trR", LOOK.tar) + `<g id="trF">${fingers("trf", S.a)}</g>`) },
      { Z: 960, html: svgAt(-1100, 300, 2200, 1300, bush(HB, 31, "#4A8F63", "#3B7A54", "#63AB7C")) },
      { Z: 900, html: P2.el("sb", LOOK.sam, SX, SY) + svgAt(-500, -200, 900, 1000, `<g id="cmb2G">${comb("cmb2")}</g>` + armP("sbL", LOOK.sam) + armP("sbR", LOOK.sam) + miniPhone("sbp") + `<g id="sbF">${fingers("sbf", S.a)}</g>`), on: (t) => t >= c.duo - 0.12 },
    ]);
  }
  /* ---------------------------------------------------------------- THE SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 66, RY = 452, RS = 1.16;
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, "#BFDDE6");
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, "rgba(255,255,255,.25)");
    s += rect(-4200, 230, 8400, 1400, "#2F8F87") + rect(-4200, 214, 8400, 24, "#FBF3DF");
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 272, 252, 400, "#3A9C93", 10);
    return s;
  }
  function shopThings() {
    let s = rect(-330, -240, 230, 280, "#8A5A3B", 14) + rect(-314, -224, 198, 248, "#E6F3F6", 8) + path("M-314 -60 L-190 -224 H-140 L-314 10Z", "rgba(255,255,255,.6)") + rect(-346, 60, 262, 20, "#8A5A3B", 6) + rect(-322, 22, 24, 38, "#D8453C", 5) + rect(-288, 14, 22, 46, "#2F5FA8", 5) + rect(-254, 28, 26, 32, "#E7B23C", 5) + rect(-170, 20, 20, 40, "#5B8C5A", 5);
    return s + clockG("sc", 236, -216, 56);
  }
  const lapS = (pc) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const ficus = () => path("M246 566 H346 L334 664 H258Z", "#C8573B") + rect(238, 556, 116, 20, "#D96A4C", 6) + line("M296 560 Q290 470 300 380", "#7A5238", 12) + [[300, 384, -90], [300, 400, -130], [298, 404, -46], [296, 440, -160], [298, 446, -16], [294, 486, 160], [296, 490, 20], [300, 372, -70], [298, 420, -110], [296, 470, -30], [294, 462, -150]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})">${path("M0 0 Q30 -28 78 0 Q30 28 0 0Z", i % 2 ? "#4A8F63" : "#5FA45A")}${line("M6 0 H60", "rgba(0,0,0,.14)", 3)}</g>`).join("");
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const knuck = (id) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5)).join("")}</g>`;
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1250, html: svgAt(-900, -500, 1800, 1300, shopThings()) },
      { Z: 1060, html: svgAt(150, 300, 400, 400, ficus()), on: (t) => t < c.vf2 },
      { Z: 1000, html: P2.el("ed", LOOK.edo, RX, RY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("cs", LOOK.samC, 0, DY), on: (t) => t < c.vf2 },
      { Z: 1000, html: P2.el("ct", LOOK.tar, 0, DY), on: (t) => t >= c.vf2 },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + `<g id="lapA">${lapS("#2B3A55")}</g><g id="lapB">${lapS("#3A3F4A")}</g>` + `<g id="cape">${cape()}</g>`) },
      { Z: 990, html: svgAt(-500, -300, 1000, 1000, armP("edR", LOOK.edo, 31) + scissG("sci") + clipperG("cpr") + armP("edL", LOOK.edo, 31) + knuck("edK")) },
      { Z: 985, html: P2.el("wt", LOOK.tar, -212, 660) + svgAt(-500, 100, 700, 700, armP("wtL", LOOK.tar) + armP("wtR", LOOK.tar)), on: (t) => t < c.vf2 },
    ]);
  }
  /* the last picture: the new whisperer behind the ficus */
  function ficSet() {
    makeSet("fic", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1000, html: P2.el("fs", LOOK.samC, 0, 600) + svgAt(-400, -200, 800, 900, armP("fsL", LOOK.samC) + miniPhone("fsp") + armP("fsR", LOOK.samC) + `<g id="fsF">${fingers("fsf", S.a)}</g>`) },
    ]);
  }
