  /* ================= places: the barber chair at x 0 (Dado), the waiting chair at HX (Senad), the barber at ZX ================= */
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = 318, HZl = 985;
  const ZX = -58, ZY = 410, ZS = 1.35;
  const CLK = { x: 560, y: -610, r: 104 };
  const WC = { wall: "#F0DFC0", st: "rgba(255,255,255,.30)", wain: "#7C3B34", wainL: "#8C473E", trim: "#E9D2A8" };
  const SNOW = "#F7FAFC", SNOW2 = "#DCE7EF", SKY = "#BFE0EE", CARC = "#C8443B", CARD = "#A3342D";

//@@REUSE@@

  /* ---------- the Golf: side view, nose to the right, (0,0) = the ground under its middle, 760 wide ---------- */
  /* his gold chain over the coat (the figure at X, Y, scale s) */
  const coatChain = (X, Y, s) => { let o = ""; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.04 + 0.92 * i / 10); o += circ(X - 24 * s * Math.cos(a), Y + s * (-238 + 34 * Math.sin(a)), 4.4 * s, i % 2 ? "#E7C266" : "#D2A63E"); } return o + circ(X, Y - 198 * s, 9 * s, "#E7C266") + circ(X, Y - 198 * s, 5 * s, "#D2A63E"); };
  function golfG(o = {}) {
    let s = ell(0, 2, 400, 16, "rgba(20,40,60,.22)");
    s += path("M-372 -58 L-376 -140 Q-374 -164 -352 -168 L-300 -282 Q-292 -298 -270 -298 H56 Q78 -298 92 -284 L184 -182 L346 -166 Q374 -162 376 -138 L380 -58Z", CARC);
    s += path("M-324 -174 L-276 -272 Q-272 -278 -264 -278 H-112 V-174Z M-92 -278 H50 Q60 -278 66 -272 L150 -178 V-174 H-92Z", o.night ? "#35506E" : "#9CC3D3");
    if (o.driver) s += `<svg x="-92" y="-278" width="242" height="104" viewBox="-92 -278 242 104"><g transform="translate(-60 -286) scale(.78)">${P2.svg(o.driver, LOOK.senadN)}</g></svg>`;
    s += path("M-300 -174 L-254 -274 H-226 L-272 -174Z M-40 -174 L14 -278 H38 L-14 -174Z", "rgba(255,255,255,.22)");
    s += path("M-372 -58 L-374 -104 H379 L380 -58Z", CARD) + rect(-382, -122, 768, 18, "#2B2B30", 6) + rect(-398, -104, 64, 40, "#2B2B30", 12) + rect(342, -104, 62, 40, "#2B2B30", 12);
    s += line("M-102 -292 V-70 M112 -176 V-70", CARD, 5) + rect(-92, -156, 40, 12, "#2B2B30", 5) + rect(-298, -156, 36, 12, "#2B2B30", 5);
    s += rect(354, -158, 24, 34, "#FBE7B8", 8) + rect(-378, -158, 20, 34, "#7E2320", 6) + rect(150, -196, 40, 26, CARD, 10) + line("M-250 -298 L-290 -350", "#2B2B30", 5);
    // half a million kilometres: a bit of rust, a dent
    s += path("M-318 -76 q20 -18 44 -8 q10 12 -6 20 h-34Z M308 -84 q14 -12 30 -2 q4 14 -10 18 h-18Z", "#8A5A3B") + line("M-20 -132 q26 12 52 0", CARD, 4);
    [-236, 244].forEach((x) => (s += path(`M${x - 84} -56 Q${x - 80} -140 ${x} -140 Q${x + 80} -140 ${x + 84} -56Z`, "#22262A") + circ(x, -60, 62, "#17191C") + circ(x, -60, 34, CHROME) + circ(x, -60, 12, CHROME2) + [0, 72, 144, 216, 288].map((a) => rect(x - 4, -90, 8, 20, CHROME2, 3).replace("/>", ` transform="rotate(${a} ${x} -60)"/>`)).join("")));
    if (o.snow !== false) s += path("M-296 -290 Q-290 -316 -262 -318 Q-160 -330 -80 -320 Q20 -330 62 -314 Q88 -306 92 -290 Q60 -298 20 -294 Q-60 -302 -140 -294 Q-240 -300 -296 -290Z", SNOW) + path("M190 -184 Q260 -198 340 -172 Q346 -164 334 -164 Q262 -176 190 -176Z", SNOW);
    if (o.sign) s += `<g id="${o.sign}">${priceG(o.sign)}</g>`;
    return s;
  }
  /* the paper in the side windows: PRODAJEM + the price; Senad crosses it out later */
  const priceG = (id) => rect(-214, -286, 290, 136, "rgba(0,0,0,.16)", 8) + rect(-220, -294, 290, 136, "#FBF8F0", 8) + txt(-75, -246, 46, INK, "PRODAJEM") +
    `<g id="${id}P">${txt(-75, -182, 62, "#C8443B", "4.000 €")}</g><path id="${id}X" d="M-178 -192 L26 -214" stroke="#1F5FA8" stroke-width="11" stroke-linecap="round" fill="none" stroke-dasharray="210" stroke-dashoffset="210"/><g id="${id}N" opacity="0"><g transform="rotate(-4 -75 -200)">${rect(-204, -236, 258, 78, "#1F5FA8", 10)}${txt(-75, -176, 64, "#FBF8F0", "2.000 €")}</g></g>`;

  /* houses with snow on the roofs (x, y = the ground line, w wide) */
  function houseRow(y, list, night) {
    let s = ""; list.forEach(([x, w, h, col, rf], k) => { s += rect(x, y - h, w, h + 40, col) + path(`M${x - 14} ${y - h + 4} L${x + w / 2} ${y - h - w * 0.3} L${x + w + 14} ${y - h + 4}Z`, rf) + path(`M${x - 20} ${y - h + 2} L${x + w / 2} ${y - h - w * 0.32 - 8} L${x + w + 20} ${y - h + 2} L${x + w * 0.8} ${y - h - w * 0.07} L${x + w / 2} ${y - h - w * 0.2} L${x + w * 0.2} ${y - h - w * 0.07}Z`, night ? "#C9D6E8" : SNOW);
      const n = Math.max(1, Math.floor(h / 130)); for (let r = 0; r < n; r++) for (let i = 0; i < 2; i++) { const wx = x + w * (i ? 0.6 : 0.16), wy = y - h + 34 + r * 120, lit = night ? (r + i + k) % 3 !== 1 : 0; s += rect(wx - 5, wy - 5, w * 0.24 + 10, 80, night ? "#E9E3D4" : "#FBF3DF", 4) + rect(wx, wy, w * 0.24, 70, lit ? "#F6D36B" : night ? "#33476B" : "#7F9FB8", 2); } });
    return s;
  }
  const HROW = [[-1500, 300, 560, "#D98C7A", "#A85A4C"], [-1180, 260, 420, "#F1D38A", "#C99A44"], [-900, 320, 620, "#8DB7A8", "#5C8C7C"], [-560, 270, 460, "#F0B27A", "#C77F48"], [-270, 320, 600, "#9CB9D6", "#6686A8"], [70, 280, 440, "#E7A46B", "#B9713F"], [370, 330, 640, "#D98C7A", "#A85A4C"], [720, 280, 480, "#F3E0B2", "#C99A44"], [1020, 340, 600, "#8DB7A8", "#5C8C7C"], [1380, 300, 460, "#F1D38A", "#C99A44"]];

  /* falling snow: n flakes in a box; posed by poseSnow */
  const FL = {};
  function snowG(id, n, x, y, w, h, r = 8, v = 130) { FL[id] = { n, x, y, w, h, v }; let s = ""; for (let i = 0; i < n; i++) s += `<circle id="${id}${i}" r="${(r * (0.55 + ((i * 37) % 10) / 14)).toFixed(1)}" fill="${SNOW}"/>`; return s; }
  function poseSnow(id, t) { const F = FL[id]; for (let i = 0; i < F.n; i++) { const a = (i * 0.618034) % 1, b = (i * 0.754877) % 1, v = F.v * (0.7 + ((i * 29) % 10) / 16); setA(`${id}${i}`, "transform", `translate(${f1(F.x + a * F.w + 22 * Math.sin(t * 1.1 + i))} ${f1(F.y + ((b * F.h + v * t) % F.h))})`); } }

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const WIN = { x: 96, y: -450, w: 700, h: 560 };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 190, 8400, 1400, WC.wain) + rect(-4200, 172, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 236, 252, 420, WC.wainL, 10);
    // the big shop window: the street, the snow, the Golf at the kerb
    const { x, y, w, h } = WIN; s += rect(x - 26, y - 26, w + 52, h + 52, "#5E3E26", 16) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` + rect(0, 0, w, h, SKY) + `<g transform="translate(520 400) scale(.62)">${houseRow(0, HROW)}</g>` + rect(0, 396, w, 200, SNOW) + rect(0, 462, w, 120, SNOW2) +
      `<g transform="translate(350 520) scale(.8)">${golfG({ sign: "sgW" })}</g>` + snowG("sw", 26, 0, -20, w, h + 40, 7, 110) + "</svg>" + rect(x + 118, y, 16, h, "#5E3E26") + rect(x - 46, y + h + 22, w + 92, 22, "#4A2F1C", 8);
    // the price list + the sign
    s += rect(-470, -330, 212, 280, INK, 14) + rect(-456, -316, 184, 252, "#FBF8F0", 8) + txt(-364, -274, 30, INK, "CIJENE");
    [["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].forEach(([a, b], i) => { s += `<text x="-442" y="${-220 + i * 54}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="${INK}">${a}</text><text x="-286" y="${-220 + i * 54}" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${INK}" text-anchor="end">${b}</text>`; });
    return s + rect(-300, -700, 500, 130, INK, 20) + txt(-50, -607, 82, GOLD, "BRACO", 'letter-spacing="6"') + clockG("sc", CLK.x, CLK.y, CLK.r);
  }
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut);
  const ctTop = (t) => (SHELF(t) ? 1600 : 2100);
  const SEATED = (t) => !SHELF(t);

  /* the sunglasses (centre = the bridge of the nose) and the chain on the cape */
  const shadesG = () => `<g id="shd">${line("M-58 -8 L-34 -10 M58 -8 L34 -10", INK, 7)}${path("M-44 -15 Q-22 -22 -5 -14 Q-2 14 -22 17 Q-44 16 -44 -15Z M44 -15 Q22 -22 5 -14 Q2 14 22 17 Q44 16 44 -15Z", INK)}${line("M-6 -9 Q0 -14 6 -9", INK, 6)}${path("M-38 -10 L-28 -13 L-34 4Z M10 -10 L20 -13 L14 4Z", "rgba(255,255,255,.35)")}</g>`;
  const chainG = () => { let s = ""; for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.06 + 0.88 * i / 14); s += circ(-58 * Math.cos(a), TOP + SIT + 186 + 52 * Math.sin(a), 6.5, i % 2 ? "#E7C266" : "#D2A63E"); } return s + circ(0, TOP + SIT + 248, 17, "#E7C266") + circ(0, TOP + SIT + 248, 10, "#D2A63E"); };
  /* a phone seen from behind, in a hand */
  const phoneBack = (id) => `<g id="${id}">${rect(-34, -62, 68, 124, INK, 12)}${circ(-18, -44, 6, "#515151")}${circ(-18, -28, 6, "#515151")}</g>`;
  const fistsG = (id) => `<g id="${id}">${[-1, 1].map((s) => [0, 1, 2].map((i) => rect(s < 0 ? -44 : 22, -14 + i * 12, 22, 10, S.a, 5)).join("")).join("")}</g>`;

  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: P2.el("braco", LOOK.braco, ZX, ZY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()), on: SEATED },
      { Z: 1000, html: P2.el("dado", LOOK.dado, 0, DY), on: SEATED },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lap(LOOK.dado.pants, 0, 548, 640)), on: SEATED },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, `<g id="cape">${cape()}${chainG()}</g>`), on: SEATED },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, zArm("kR", LOOK.braco.shirt, S.c) + combG("comb") + `<g id="combH">${circ(0, 0, 18, S.c)}${[0, 1, 2].map((i) => rect(-26, -15 + i * 11, 26, 10, S.c, 5)).join("")}</g>` + shadesG() + scissG("sciss") + buzzLines("buzL") + clipG("clip") + zArm("kL", LOOK.braco.shirt, S.c) + `<g id="clipH">${[0, 1, 2].map((i) => rect(-20, -16 + i * 12, 32, 11, S.c, 5)).join("")}</g>` + `<g id="towel" opacity="0">${path("M-52 -14 Q-30 -30 0 -24 Q34 -32 54 -12 Q62 14 40 22 Q0 32 -42 20 Q-60 10 -52 -14Z", "#F7F3E8")}${line("M-34 -8 Q0 -16 36 -6 M-30 8 Q0 2 34 10", "#D8D0BE", 4)}</g>`) },
      { Z: HZl, html: svgAt(0, 200, 700, 700, wchairB()), on: SEATED },
      { Z: HZl, html: P2.el("senW", LOOK.senad, HX, DY), on: SEATED },
      { Z: HZl, html: svgAt(0, 200, 700, 700, wchairF() + lap(LOOK.senad.pants, HX, 566, 706, 38)), on: SEATED },
      { Z: HZl, html: svgAt(0, 200, 700, 700, zArm("sL", LOOK.senad.shirt, S.a, 30) + zArm("sR", LOOK.senad.shirt, S.a, 30) + phoneBack("sPh") + fistsG("sF")), on: SEATED },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ---------------------------------------------------------------- STREET: the Golf in front of the shop ---------------------------------------------------------------- */
  const GF = { x: 76, y: 610, s: 1.22 }, DS = { x: -262, y: 704, s: 1.14 }, SS = { x: 262, y: 704, s: 1.14 };
  function front() {
    let s = rect(-4000, 560, 8000, 200, "#D3DDE5") + rect(-620, -420, 1300, 990, "#E9D2A8") + rect(-620, -420, 1300, 26, SNOW) + rect(-640, -440, 1340, 36, SNOW, 18);
    s += rect(-520, -330, 1100, 150, INK, 18) + txt(30, -224, 100, GOLD, "BRACO", 'letter-spacing="10"');
    s += rect(-520, -130, 700, 560, "#5E3E26", 12) + rect(-496, -106, 652, 512, "#F6DDA6", 6) + rect(-176, -106, 12, 512, "#5E3E26") + rect(250, -130, 280, 700, "#5E3E26", 12) + rect(276, -104, 228, 480, "#F6DDA6", 6) + circ(292, 420, 12, GOLD) + path("M-496 406 L-300 -106 H-230 L-426 406Z", "rgba(255,255,255,.3)");
    return s + rect(-660, 548, 1380, 30, SNOW, 14);
  }
  const ground = (y, a = SNOW, b = SNOW2) => rect(-6000, y, 12000, 1800, a) + [[-900, 60, 700], [200, 110, 900], [-200, 190, 1200], [900, 240, 800], [-1300, 290, 900]].map(([x, dy, w]) => ell(x, y + dy, w / 2, 13, b)).join("");
  function streetSet() {
    makeSet("street", [
      { Z: 2400, html: svgAt(-6000, -4000, 12000, 6000, rect(-6000, -4000, 12000, 6000, SKY) + `<g transform="scale(1.5)">${houseRow(480, HROW)}</g>`) },
      { Z: 1500, html: svgAt(-4000, -1000, 8000, 2400, front()) },
      { Z: 1180, html: svgAt(-6000, 560, 12000, 1900, ground(570)) },
      { Z: 1060, html: svgAt(-600, 100, 1300, 700, `<g transform="translate(${GF.x} ${GF.y}) scale(${GF.s})">${golfG({ sign: "sgS" })}</g>`) },
      { Z: 1000, html: P2.el("dadS", LOOK.dadoN, DS.x, DS.y) + P2.el("senS", LOOK.senadN, SS.x, SS.y) + svgAt(-700, -200, 1400, 1100, coatChain(DS.x, DS.y, DS.s) + zArm("dsL", LEATHERJ, S.b, 32) + zArm("dsR", LEATHERJ, S.b, 32) + zArm("ssR", MUST, S.a, 32) + `<g id="mark">${rect(-7, -46, 14, 60, "#1F5FA8", 5)}${rect(-5, -58, 10, 14, INK, 4)}</g>` + zArm("ssL", MUST, S.a, 32) + `<g id="tk">${ticketG()}</g>` + fist("tkH", S.a) + fist("tkH2", S.b)), on: (t) => t >= c.street },
      { Z: 820, html: svgAt(-900, -900, 1800, 2200, snowG("ss", 34, -800, -800, 1600, 2000, 8, 170) + bank()) },
    ]);
  }
  /* a ploughed snow bank in the foreground: it fills the bottom of the portrait frame */
  const bank = () => `<g transform="translate(0 -112)">` + path("M-900 900 Q-640 770 -420 812 Q-220 748 20 806 Q230 752 430 800 Q640 760 900 880 V1300 H-900Z", "#E6EEF5") + path("M-900 960 Q-600 850 -340 890 Q-60 830 240 884 Q520 840 900 940 V1500 H-900Z", SNOW) + "</g>";
  const fist = (id, sk) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-14, -16 + i * 12, 30, 11, sk, 5)).join("")}</g>`;
  function ticketG() { return rect(-62, -44, 124, 88, "#FBF8F0", 8, 'stroke="#2F7FA8" stroke-width="5"') + rect(-62, -44, 124, 30, "#2F7FA8", 8) + txt(0, -21, 22, "#FBF8F0", "AUTOBUS") + txt(0, 26, 40, INK, "18:00"); }

  /* ---------------------------------------------------------------- DASHBOARD: the odometer ---------------------------------------------------------------- */
  function dashBody() {
    let s = rect(-1400, -1400, 2800, 900, SKY) + rect(-1400, -760, 2800, 300, SNOW) + rect(-1400, -540, 2800, 2200, "#3A3A40") + rect(-1400, -540, 2800, 34, "#4A4A52");
    s += path("M-430 190 V-170 Q-430 -420 -180 -430 H180 Q430 -420 430 -170 V190Z", "#26262B") + path("M-388 160 V-160 Q-388 -380 -170 -388 H170 Q388 -380 388 -160 V160Z", "#141416");
    // the speedometer arc
    for (let i = 0; i <= 12; i++) { const a = Math.PI * (1 + i / 12), q = i % 2 ? 26 : 44; s += line(`M${f1(300 * Math.cos(a))} ${f1(-20 + 300 * Math.sin(a))} L${f1((300 - q) * Math.cos(a))} ${f1(-20 + (300 - q) * Math.sin(a))}`, "#F2EFE6", i % 2 ? 6 : 9); if (i % 2 === 0) s += txt(f1(222 * Math.cos(a)), f1(-8 + 222 * Math.sin(a)), 34, "#F2EFE6", i * 20); }
    s += `<g id="ndl">${rect(-6, -210, 12, 200, "#E0603F", 5)}</g>` + circ(0, -20, 30, "#3A3A40");
    // the odometer: six drums
    s += rect(-232, 42, 464, 108, "#2B2B30", 14);
    for (let i = 0; i < 6; i++) s += rect(-220 + i * 63, 52, 57, 88, i === 5 ? "#F2EFE6" : "#0B0B0D", 6) + `<text id="od${i}" x="${-191.5 + i * 63}" y="120" font-family="Plus Jakarta Sans" font-weight="800" font-size="68" fill="${i === 5 ? "#C8443B" : "#F2EFE6"}" text-anchor="middle">0</text>` + rect(-220 + i * 63, 52, 57, 16, "rgba(0,0,0,.3)", 6) + rect(-220 + i * 63, 124, 57, 16, "rgba(0,0,0,.3)", 6);
    return s + txt(192, 116, 40, "#F2EFE6", "km");
  }
  function dashSet() {
    makeSet("dash", [
      { Z: 1000, html: svgAt(-1400, -1400, 2800, 3000, dashBody()) },
      { Z: 940, html: svgAt(-800, 100, 1600, 1600, path("M-560 1300 A560 560 0 0 1 560 1300 L480 1300 A480 480 0 0 0 -480 1300Z", "#1B1B1F").replace("M-560", "M-560")) },
      { Z: 900, html: svgAt(-600, -300, 1400, 1500, `<g id="scr">${rect(-7, -150, 14, 120, CHROME, 4)}${path("M-7 -150 L-9 -172 H9 L7 -150Z", CHROME2)}${rect(-20, -36, 40, 110, "#E0A52B", 12)}${rect(-8, -28, 5, 94, "#B8821B", 2)}</g>` + zArm("daR", LEATHERJ, S.b, 78) + `<g id="daF">${[0, 1, 2].map((i) => rect(-40, -34 + i * 25, 72, 22, S.b, 11)).join("")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- SENAD'S PHONE: the ad, then the call ---------------------------------------------------------------- */
  function adPhone() {
    let s = rect(-226, -446, 452, 892, "#0E0E10", 74) + rect(-208, -428, 416, 856, "#F7F4EC", 58);
    s += `<g id="adA"><svg x="-208" y="-428" width="416" height="856" viewBox="-208 -428 416 856"><rect x="-208" y="-428" width="416" height="856" rx="58" fill="#F7F4EC"/>` + rect(-208, -428, 416, 124, "#2F7FA8") + txt(0, -326, 40, "#FBF8F0", "OGLASI") +
      `<svg x="-208" y="-304" width="416" height="280" viewBox="0 0 416 280">` + rect(0, 0, 416, 280, SKY) + `<g transform="translate(230 206) scale(.42)">${houseRow(0, HROW)}</g>` + rect(0, 200, 416, 90, SNOW) + `<g transform="translate(208 248) scale(.5)">${golfG({})}</g></svg>` +
      `<text x="-180" y="34" font-family="Plus Jakarta Sans" font-weight="800" font-size="44" fill="${INK}">Golf, kao nov</text>` + rect(-184, 58, 368, 78, "#FBE3A0", 14) + txt(0, 112, 46, INK, "150.000 km") + `<text x="-180" y="206" font-family="Plus Jakarta Sans" font-weight="800" font-size="62" fill="#C8443B">4.000 €</text><text x="-180" y="256" font-family="Plus Jakarta Sans" font-weight="600" font-size="30" fill="#6B6459">Prodaje: Dado</text>` + rect(-184, 292, 368, 86, "#2F8F5B", 43) + txt(0, 348, 38, "#FBF8F0", "Nazovi") + `</svg></g>`;
    s += `<g id="adC">${rect(-208, -428, 416, 856, "#1E2A38", 58)}${circ(0, -190, 84, "#D3DDE5")}<g transform="translate(0 -160) scale(.19)">${golfG({ snow: false })}</g>${txt(0, -40, 54, "#FBF8F0", "Dado Golf")}${txt(0, 12, 34, "#B9C6D4", "zove…")}${circ(-108, 262, 58, "#D8473F")}${circ(108, 262, 58, "#34A862")}<path d="M-30 -8 Q0 -30 30 -8 L24 12 L10 8 V-4 Q0 -8 -10 -4 V8 L-24 12Z" fill="#fff" transform="translate(-108 264)"/><path d="M-30 -8 Q0 -30 30 -8 L24 12 L10 8 V-4 Q0 -8 -10 -4 V8 L-24 12Z" fill="#fff" transform="translate(108 264) rotate(-125)"/></g>`;
    return s + rect(-62, -412, 124, 34, "#0E0E10", 17);
  }
  function adSet() {
    const arm = (s) => `<path d="M${s * 560} 1100 Q${s * 420} 520 ${s * 262} 330" stroke="${MUST}" stroke-width="150" stroke-linecap="round" fill="none"/>` + path(`M${s * 300} 430 Q${s * 190} 400 ${s * 196} 250 Q${s * 200} 120 ${s * 250} 110 Q${s * 330} 150 ${s * 330} 320Z`, S.a) + `<path d="M${s * 262} 300 Q${s * 214} 250 ${s * 196} 170" stroke="${S.a}" stroke-width="54" stroke-linecap="round" fill="none"/>`;
    makeSet("ad", [
      { Z: 1500, html: svgAt(-3000, -3000, 6000, 6000, rect(-3000, -3000, 6000, 6000, "#C48B54") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => rect(-1800 + i * 380, -3000, 6, 6000, "#A87142")).join("") + path("M-420 1400 L-330 120 Q-320 40 -240 40 H-60 L-30 1400Z M420 1400 L330 120 Q320 40 240 40 H60 L30 1400Z", "#3C4A52")) },
      { Z: 1000, html: svgAt(-700, -600, 1400, 1800, `<g id="adP">${arm(-1).split('<path d="M-262')[0]}${arm(1).split('<path d="M262')[0]}${adPhone()}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- THE BUS: he came early ---------------------------------------------------------------- */
  const SCK = { x: 196, y: -96, r: 84 };
  const BX = -104;
  function busG() {
    const B = "#F4F1EA", BL = "#2F7FA8", W = "#35536B"; let s = ell(-60, 626, 860, 22, "rgba(20,40,60,.2)");
    s += path("M-850 -60 H690 Q760 -60 766 30 L776 540 Q776 576 740 576 H-900 V-10 Q-900 -60 -850 -60Z", B) + rect(-900, 330, 1670, 130, BL) + rect(-900, 312, 1668, 14, GOLD) + rect(-900, 554, 1674, 22, "#4A5560", 8) + rect(-860, 92, 660, 190, W, 20) + rect(170, 92, 540, 190, W, 20);
    [[-760, "#C9885E", "#3a2418", "#C8443B"], [-520, "#E4AE84", "#8A5A3B", "#3D8C84"], [-290, "#F2C6A0", "#1b1512", "#7A4A78"], [300, "#F2C6A0", "#8A5A3B", "#3D8C84"], [560, "#E4AE84", "#D8D3CA", "#8A5FA0"]].forEach(([x, sk, h, j]) => { s += rect(x - 62, 216, 124, 66, j, 26) + circ(x, 176, 42, sk) + path(`M${x - 44} 176 Q${x - 44} 124 ${x} 124 Q${x + 44} 124 ${x + 44} 176 Q${x + 20} 148 ${x} 150 Q${x - 20} 148 ${x - 44} 176Z`, h) + line(`M${x - 22} 182 h14 M${x + 8} 182 h14`, INK, 4); });
    [-640, -410, 430].forEach((x) => (s += rect(x - 6, 92, 12, 190, B)));
    [-640, 540].forEach((x) => (s += path(`M${x - 104} 576 Q${x - 100} 450 ${x} 450 Q${x + 100} 450 ${x + 104} 576Z`, "#2A3138") + circ(x, 548, 78, "#1E2226") + circ(x, 548, 40, CHROME) + circ(x, 548, 14, CHROME2)));
    s += rect(-116, 62, 234, 508, "#4A5560", 14) + rect(-104, 74, 210, 490, "#26343F", 8) + rect(-104, 400, 210, 60, "#35485A") + rect(-104, 460, 210, 52, "#43586C") + rect(-104, 512, 210, 50, "#526A80") + line("M-80 150 V430", GOLD, 9);
    return s + rect(-200, -42, 400, 88, INK, 14) + txt(0, 24, 62, "#FFC34D", "AUTOBUS", 'letter-spacing="4"') + path("M-880 -64 Q-600 -92 -200 -78 Q300 -96 720 -62 Q600 -52 200 -56 Q-400 -48 -880 -64Z", SNOW);
  }
  function busSet() {
    makeSet("bus", [
      { Z: 2400, html: svgAt(-6000, -4000, 12000, 6000, rect(-6000, -4000, 12000, 6000, SKY) + `<g transform="scale(1.5)">${houseRow(480, HROW)}</g>`) },
      { Z: 1180, html: svgAt(-6000, 560, 12000, 1900, ground(570)) },
      { Z: 1130, html: svgAt(-1400, -200, 2400, 900, `<g transform="translate(-130 0)">${busG()}</g>`) },
      { Z: 1000, html: svgAt(100, -300, 500, 1100, rect(SCK.x - 12, SCK.y + 90, 24, 600, "#4A5560", 6) + ell(SCK.x, 690, 90, 14, SNOW2) + clockG("bk", SCK.x, SCK.y, SCK.r, "#2F7FA8") + rect(SCK.x - 104, SCK.y + 116, 208, 66, "#C8443B", 12) + txt(SCK.x, SCK.y + 162, 37, CREAM, "STANICA")) },
      { Z: 1000, html: P2.el("senB", LOOK.senad, BX, 690) + svgAt(-400, 0, 800, 900, zArm("sbL", MUST, S.a, 30) + zArm("sbR", MUST, S.a, 30) + phoneBack("sbPh") + fistsG("sbF")) },
      { Z: 820, html: svgAt(-900, -900, 1800, 2200, snowG("sb", 34, -800, -800, 1600, 2000, 8, 170) + bank()) },
    ]);
  }

  /* ---------------------------------------------------------------- THE BUS STOP, 17:50 ---------------------------------------------------------------- */
  const DB = { x: -120, y: 680, s: 1.1 }, BB = { x: 168, y: 680, s: 0.98 };
  function shelter() {
    let s = rect(-360, -60, 720, 560, "rgba(176,208,232,.28)", 8) + path("M-330 500 L-120 -60 H-30 L-240 500Z M60 500 L270 -60 H320 L110 500Z", "rgba(255,255,255,.12)");
    s += rect(-372, -90, 24, 770, "#2B3A55", 6) + rect(348, -90, 24, 770, "#2B3A55", 6) + rect(-10, -60, 12, 560, "#2B3A55") + rect(-372, 490, 744, 16, "#2B3A55");
    s += rect(-420, -134, 840, 54, "#C8443B", 12) + path("M-430 -126 Q-420 -164 -300 -160 Q-100 -178 60 -164 Q280 -178 410 -158 Q440 -150 430 -126Z", "#E4EDF8") + rect(-300, 520, 600, 30, WOOD, 10) + rect(-260, 548, 22, 120, "#2B3A55") + rect(238, 548, 22, 120, "#2B3A55");
    return s;
  }
  const timeBoard = () => rect(206, -10, 124, 150, "#2F7FA8", 12) + txt(268, 44, 40, CREAM, "BUS") + rect(218, 62, 100, 62, "#FBF8F0", 8) + txt(268, 105, 33, INK, "18:00");
  function stopSet() {
    makeSet("stop", [
      { Z: 2400, html: svgAt(-6000, -4000, 12000, 6000, rect(-6000, -4000, 12000, 6000, "#2C4170") + [[-700, -900], [-300, -1250], [240, -1000], [620, -1300], [900, -800], [-1000, -1300], [60, -700]].map(([x, y]) => circ(x, y, 9, "#E9EFFA")).join("") + circ(430, -760, 90, "#F6E7B8") + `<g transform="scale(1.5)">${houseRow(480, HROW.map((h) => [h[0], h[1], h[2] * 0.8, { "#D98C7A": "#7C5568", "#F1D38A": "#8A7C74", "#8DB7A8": "#4F7384", "#F0B27A": "#86686B", "#9CB9D6": "#566F9C", "#E7A46B": "#80636C", "#F3E0B2": "#8B8283" }[h[3]] || h[3], "#3B4A70"]), 1)}</g>`) },
      { Z: 1300, html: svgAt(-6000, 560, 12000, 1900, ground(556, "#B9CAE4", "#A3B6D6")) },
      { Z: 1200, html: svgAt(-1400, 0, 2800, 800, `<g id="golfP">${golfG({ night: 1, driver: "drv" })}${path("M404 -140 L760 -60 L760 20 L404 -110Z", "rgba(251,231,184,.28)")}</g>`) },
      { Z: 1080, html: svgAt(-600, -300, 1200, 1100, shelter() + timeBoard()) },
      { Z: 1060, html: svgAt(-6000, 660, 12000, 1900, ground(664, "#D5E1F2", "#BFCEE6")) },
      { Z: 1000, html: P2.el("bakaF", LOOK.baka, BB.x, BB.y) + P2.el("dadB", LOOK.dadoN, DB.x, DB.y) + svgAt(-600, -200, 1200, 1100, coatChain(DB.x, DB.y, DB.s) + zArm("dbL", LEATHERJ, S.b, 32) + zArm("dbR", LEATHERJ, S.b, 32) + `<g id="tkB">${ticketG()}</g>` + fist("tkBH", S.b) + zArm("bkR", LOOK.baka.shirt, S.a, 30) + zArm("bkL", LOOK.baka.shirt, S.a, 30) + `<g id="bag">${rect(-44, 8, 88, 76, "#8C5A34", 16)}${line("M-24 10 Q0 -34 24 10", "#8C5A34", 8)}${rect(-10, 36, 20, 14, GOLD, 4)}</g>`) },
      { Z: 820, html: svgAt(-900, -900, 1800, 2200, snowG("sp", 34, -800, -800, 1600, 2000, 8, 120)) },
    ]);
  }
