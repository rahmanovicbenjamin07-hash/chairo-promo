  /* ---------------------------------------------------------------- SHOP: two chairs, one partition ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, XS = 108, XW = 205, TZ = 1120, TY = 700, TS = 1.5;      // seats: ±XS in the split, ±XW in the open room
  const ZOOM = (t) => (t < c.back ? E(c.zoom, c.zoom + 0.5, t) : 1 - E(c.back, c.back + 0.42, t));   // 0 = the split screen, 1 = one open room
  const XX = (t) => lerp(XS, lerp(XW, 181, E(c.turn + 0.35, c.turn + 0.95, t)), ZOOM(t));
  const PX0 = (t) => (t < c.split + 0.3 ? 230 * (1 - E(c.split, c.split + 0.24, t, eo)) : t < c.back ? 760 * E(c.pull, c.pull + 0.62, t, e3) : 760 * (1 - E(c.back, c.back + 0.36, t, eo)));   // the partition
  const SEAM = (t) => (t < c.split + 0.3 ? PX0(t) : 0);
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut), ctTop = (t) => (SHELF(t) ? 1235 : 2100);
  const BOSS_ON = (t) => t >= c.split && !SHELF(t), ROOM = (t) => !SHELF(t);
  const CLIP_ON = (t) => t >= c.split && XX(t) < 178;
  const WC = { wall: "#F0E2C2", st: "rgba(255,255,255,.35)", wain: "#31486B", wainL: "#3D577E", trim: "#141414" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 250, 8400, 1400, WC.wain) + rect(-4200, 238, 8400, 16, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 290, 252, 420, WC.wainL, 10);
    // left: the window, houses across the street
    const K = `stroke="${INK}" stroke-width="7"`;
    s += rect(-560, -420, 400, 470, "#FBF8F0", 12, K) + rect(-534, -394, 348, 418, "#A9D4E6", 4, K) + `<svg x="-531" y="-391" width="342" height="412" viewBox="0 0 342 412">` + circ(270, 80, 34, "#F6D36B") + rect(0, 200, 130, 260, "#E0785A") + path("M-10 202 L64 130 L140 202Z", "#B65440") + rect(150, 160, 120, 310, "#F1D38A") + path("M140 162 L210 94 L280 162Z", "#C99A44") + [[24, 236], [78, 236], [172, 200], [222, 200], [172, 280], [222, 280]].map(([a, b]) => rect(a, b, 34, 46, "#FBF3DF", 3) + rect(a + 4, b + 4, 26, 38, "#6E93AC", 2)).join("") + `</svg>` + rect(-367, -394, 12, 418, "#FBF8F0") + rect(-580, 44, 440, 24, WOODD, 6, K);
    // right: the clock + the prices
    s += clockG("sc", 230, -250, 92);
    s += rect(390, -380, 212, 280, "#FBF8F0", 12, K) + txt(496, -322, 34, INK, "CIJENE");
    [["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].forEach(([a, b], i) => { s += `<text x="410" y="${-262 + i * 54}" font-family="Plus Jakarta Sans" font-weight="700" font-size="25" fill="${INK}">${a}</text><text x="582" y="${-262 + i * 54}" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="${INK}" text-anchor="end">${b}</text>`; });
    s += rect(150, -30, 330, 20, WOODD, 6, K) + rect(180, -110, 46, 80, "#2E6E69", 10, K) + rect(246, -92, 60, 62, "#D8643F", 8, K) + rect(330, -126, 40, 96, "#E7C266", 10, K) + rect(390, -86, 66, 56, "#FBF8F0", 10, K);
    return s + rect(-250, -748, 500, 130, INK, 20) + txt(0, -655, 82, GOLD, "TARIK", 'letter-spacing="6"');
  }
  /* the partition seen on edge: in the split screen it is just "the line"; in the room it stands on a foot with two wheels */
  const partition = () => `<g id="panel">${rect(0, -236, 250, 880, "#E9DFC6", 6, `stroke="${INK}" stroke-width="5"`)}${rect(24, -206, 202, 820, "#D9CBA8", 4)}</g>` + rect(-30, 668, 60, 18, "#8E979D", 6, `stroke="${INK}" stroke-width="4"`) + circ(-22, 692, 11, INK) + circ(22, 692, 11, INK) + rect(-7, -260, 14, 936, "#FBF8F0", 3, `stroke="${INK}" stroke-width="4"`);
  const fingers = () => [0, 1, 2, 3].map((i) => rect(-13, -30 + i * 15, 27, 14, S.c, 7, `stroke="${INK}" stroke-width="2.5"`)).join("");
  const dryer = () => `<g id="dryG">${rect(-13, -10, 26, 66, "#2F4468", 9)}${rect(-40, -38, 78, 40, "#D8643F", 18)}${path("M34 -34 H62 V-4 H34Z", "#2B3036")}${circ(-22, -18, 10, "#A94A2C")}</g>`;
  const air = () => `<g id="airG" opacity="0" fill="none" stroke="#FBF8F0" stroke-width="7" stroke-linecap="round"><path d="M70 -34 q16 -10 32 0 q16 10 30 0"/><path d="M72 -18 q18 -9 36 0 q16 9 32 0"/><path d="M70 -2 q16 -10 32 0 q16 10 30 0"/></g>`;
  const LEATHER = "#C9783E", LEATH2 = "#A95F2D";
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
    return s + `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2F4468"/>`;
  }
  function counter() {
    let s = rect(-900, 0, 2900, 900, WOODD) + rect(-900, 0, 2900, 34, "#9A6B43") + rect(-900, 34, 2900, 8, "rgba(0,0,0,.2)");
    s += rect(60, -148, 84, 150, "#2E6E69", 18) + rect(60, -100, 84, 52, "#F4F1EA") + rect(84, -176, 36, 32, INK, 6) + path("M44 -206 h80 v32 h-52 l-12 24 h-12z", INK);
    s += rect(196, -96, 96, 98, "#9CCBD6", 14) + rect(188, -110, 112, 24, CHROME, 8) + rect(214, -196, 13, 110, INK, 5) + rect(240, -214, 15, 128, "#E0603F", 5) + rect(268, -184, 12, 96, GOLD, 5);
    return s + path("M852 -44 h104 l-12 46 h-80z", "#F4F1EA") + path("M876 -92 q28 -22 56 0 l-6 52 h-44z", GOLD) + rect(892, -150, 24, 62, INK, 8);
  }
  let hairs = ""; for (let i = 0; i < 12; i++) hairs += `<path id="fh${i}" d="M-11 0 q11 -10 22 0" stroke="${EH}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`;
  function bedWall() {
    let s = rect(-3000, -2400, 6000, 4800, "#D8C9E2"); for (let x = -3000; x < 3000; x += 150) s += rect(x, -2400, 60, 4800, "rgba(255,255,255,.2)");
    s += rect(-620, -420, 420, 460, "#FBF3DF", 14) + rect(-596, -396, 372, 412, "#F6D9A8", 6) + circ(-410, -90, 70, "#F2B45C") + rect(-596, -40, 372, 56, "#D98C7A") + rect(-418, -396, 12, 412, "#FBF3DF") + path("M-660 -450 H-560 Q-570 -200 -640 70 H-680Z M-160 -450 H-260 Q-250 -200 -180 70 H-140Z", "#3F8A6B");
    return s + clockG("bc", 330, -230, 110);
  }
  function shopSet() {
    makeSet("bed", [
      { Z: 1500, html: svgAt(-3000, -2400, 6000, 4800, bedWall()) },
      { Z: 1000, html: svgAt(-700, 0, 1400, 900, rect(-330, 250, 660, 420, WOOD, 40) + rect(-300, 280, 600, 380, WOODD, 26) + rect(-190, 300, 380, 190, "#FBF8F0", 60)) },
      { Z: 1000, ink: 1, html: P2.el("emB", LOOK.emir, 0, 700) },
      { Z: 1000, ink: 1, html: svgAt(-1400, 300, 2800, 1300, path("M-420 560 Q-300 520 -150 548 Q0 570 150 548 Q300 520 420 560 L480 1500 H-480Z", "#C9783E") + path("M-420 560 Q-300 520 -150 548 Q0 570 150 548 Q300 520 420 560 L424 616 Q300 576 150 604 Q0 626 -150 604 Q-300 576 -424 616Z", "#FBF8F0") + zArm("bL", LOOK.emir.shirt, S.a, 30) + zArm("bR", LOOK.emir.shirt, S.a, 30) + `<g id="bPh">${rect(-34, -62, 68, 124, INK, 12)}${circ(-18, -44, 6, "#515151")}</g>` + `<g id="bF">${[-1, 1].map((s) => [0, 1, 2].map((i) => rect(s * 30 - 11, -12 + i * 13, 22, 11, S.a, 5)).join("")).join("")}</g>`) },
    ]);
    const M = (t) => -XX(t), Q = (t) => XX(t) + SEAM(t), B = svgAt;
    const seat = (id, L, side, dx, on) => [
      { Z: 1000, side, dx, on, html: B(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, side, dx, on, ink: 1, html: P2.el(id, L, 0, DY) },
      { Z: 1000, side, dx, on, html: B(-400, 100, 800, 700, chairFront() + lap(L.pants, 0, 548, 640)) },
      { Z: 1000, side, dx, on, ink: 1, html: B(-600, -800, 1200, 1600, `<g id="cape${id}">${cape()}</g>`) },
    ];
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640, { tones: ["#B98552", "#AE7A48", "#C08E5C", "#A87543"] })) },
      { Z: TZ, ink: 1, on: (t) => SHELF(t) || ZOOM(t) > 0.02, html: P2.el("tarik", LOOK.tarik, 0, TY) + svgAt(-500, -300, 1000, 1100, zArm("tR", LOOK.tarik.shirt, S.c, 42)) },
      ...seat("emir", LOOK.emir, "L", M, ROOM), ...seat("boss", LOOK.boss, "R", Q, BOSS_ON),
      { Z: 1000, side: "L", ink: 1, dx: () => 0, on: (t) => ROOM(t) && t < c.hand, html: svgAt(-600, -200, 1000, 900, clipG("clip") + zArm("kL", LOOK.tarik.shirt, S.c, 34) + `<g id="clipH">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 30, 10, S.c, 5)).join("")}</g>`) },
      { Z: 1000, side: "L", dx: () => 0, on: (t) => ROOM(t) && t < c.hand, html: svgAt(-600, -200, 1000, 900, buzzLines("buzL") + hairs) },
      { Z: 1000, side: "R", ink: 1, dx: () => 0, on: (t) => BOSS_ON(t) && inW(t, c.blow - 0.3, c.hand), html: svgAt(-600, -200, 1200, 900, `<g id="dry">${dryer()}</g>` + zArm("kR", LOOK.tarik.shirt, S.c, 34) + `<g id="dryH">${[0, 1, 2].map((i) => rect(-14, -14 + i * 11, 30, 10, S.c, 5)).join("")}</g><g id="air">${air()}</g>`) },
      { Z: 960, on: (t) => ROOM(t) && PX0(t) < 700 && t >= c.split, html: svgAt(-200, -400, 400, 1200, `<g id="part">${partition()}<g id="partH" transform="translate(0 170)">${fingers()}</g></g>`) },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
    const tint = (id, col) => { const d = document.createElement("div"); d.id = id; d.style.cssText = `position:absolute;left:-200px;top:-200px;height:2400px;width:0;background:${col};mix-blend-mode:multiply;opacity:0`; SETS.shop.el.appendChild(d); };
    tint("tnL", "#FFE3B4"); tint("tnR", "#C9DCFA");
  }

  /* ---------------------------------------------------------------- THE OFFICE, next day ---------------------------------------------------------------- */
  const OX = { sara: -194, boss: -2, emir: 182 }, OY = 690, OS = 1.18;
  function officeWall() {
    const K = `stroke="${INK}" stroke-width="7"`;
    let s = rect(-4000, -3000, 8000, 4400, "#CFE0E6"); for (let x = -4000; x < 4000; x += 160) s += rect(x, -3000, 64, 3700, "rgba(255,255,255,.28)");
    s += rect(-4000, 560, 8000, 30, "#FBF8F0", 0, K);
    // whiteboard: the meeting that never was
    s += rect(-560, -420, 470, 330, "#FBF8F0", 12, K) + txt(-325, -320, 54, "#2F4468", "SASTANAK") + txt(-325, -246, 44, "#B5475A", "10:00") + line("M-500 -190 H-300 M-500 -150 H-360", "#9FB3BD", 9) + line("M-250 -130 L-200 -180 L-160 -156 L-120 -210", "#3F8A6B", 9);
    // the window: the town
    s += rect(40, -460, 520, 440, "#FBF8F0", 12, K) + rect(66, -434, 468, 388, "#A9D4E6", 4, K) + `<svg x="69" y="-431" width="462" height="382" viewBox="0 0 462 382">` + circ(380, 76, 34, "#F6D36B") + ell(110, 90, 60, 18, "#FBF8F0") + ell(150, 78, 44, 18, "#FBF8F0") + rect(20, 180, 110, 260, "#E0785A") + path("M8 182 L75 118 L142 182Z", "#B65440") + rect(160, 130, 120, 310, "#F1D38A") + rect(310, 210, 130, 240, "#D98C7A") + path("M298 212 L375 150 L452 212Z", "#A85A4C") + [[40, 214], [86, 214], [180, 160], [226, 160], [180, 226], [226, 226], [334, 240], [384, 240], [180, 290], [226, 290], [334, 300], [384, 300]].map(([a, b]) => rect(a, b, 30, 42, "#FBF3DF", 3) + rect(a + 4, b + 4, 22, 34, "#6E93AC", 2)).join("") + `</svg>` + rect(294, -434, 12, 388, "#FBF8F0");
    return s;
  }
  const plant = () => { const K = `stroke="${INK}" stroke-width="5"`; let s = ""; [[-50, -190, -34], [50, -196, 34], [0, -236, 0], [-84, -120, -62], [84, -126, 62]].forEach(([x, y, r]) => (s += ell(x, y, 30, 76, "#3F8A58", `transform="rotate(${r} ${x} ${y})" ${K}`))); return s + path("M-60 -70 H60 L44 60 H-44Z", "#D8643F", K); };
  function officeSet() {
    makeSet("office", [
      { Z: 1500, html: svgAt(-4000, -3000, 8000, 4400, officeWall()) },
      { Z: 1200, html: svgAt(-5000, 560, 10000, 1400, planks(560, 1900, 640, { tones: ["#B98552", "#AE7A48", "#C08E5C", "#A87543"] })) },
      { Z: 1150, html: svgAt(300, -100, 500, 900, `<g transform="translate(560 640) scale(1.15)">${plant()}</g>`) },
      { Z: 1000, ink: 1, html: P2.el("sara", LOOK.sara, OX.sara, OY) },
      { Z: 1000, ink: 1, html: P2.el("bossO", LOOK.bossO, OX.boss, OY) },
      { Z: 1000, ink: 1, html: P2.el("emirO", LOOK.emirO, OX.emir, OY) + svgAt(-600, -300, 1200, 1200, zArm("eL", LOOK.emirO.shirt, S.a, 30) + zArm("eR", LOOK.emirO.shirt, S.a, 30)) },
      { Z: 1000, ink: 1, html: svgAt(-600, -300, 1200, 1200, `<g id="fold">${rect(-50, -62, 100, 124, "#E7C266", 8)}${rect(-34, -46, 68, 10, "#B8863A", 4)}${rect(-34, -26, 48, 8, "#B8863A", 4)}</g>` + zArm("saL", S.a, S.a, 26) + zArm("saR", S.a, S.a, 26)) },
    ]);
  }
