/* lib/set/house.js: the rest of mom's house + the town (reusable sets, each a function of opts).
   BATHROOM   mint tiles, the mirror cabinet, the towel; the vanity in FRONT of whoever stands at it: the counter, the basin, the tap
              (#tapW = the water, posed), the drawer (#drw opens: #drwIn shows what is inside). opts: { who, arms, inDrawer }
   EXTERIOR   mom's house from the street: sky, the two-storey house (mama's upstairs window #mWin with the curtains #curL/#curR),
              the BASEMENT WINDOW at ground level (#bWin: opts.bwin = what looks out of it), the bar fence, the pavement, the street.
              opts: { atFence (figures in front of the fence), bwin }
   KITCHEN    mom's kitchen upstairs (for later episodes): counter, stove + tepsija, window with curtains, table, the analog clock.
              opts: { who, front }
   STREET     a town street in the evening (flashbacks): buildings, a restaurant with a sign (opts.sign), the pavement.
              opts: { sign, back (behind people), who, front }
   Positions: W2.SETX.bathroom / exterior / kitchen / street */
(function () {
  const W = window.W2, { svgAt, rect, circ, ell, path, line, txt, planks, clockG, INK, GOLD, WOODD, CHROME, CHROME2 } = W;

  /* ------------------------------------------------ BATHROOM ------------------------------------------------ */
  const BX = W.SETX.bathroom = { SHIFT: 190, TAP: { x: 0, y: 360 }, DRW: { x0: -190, x1: 190, y0: 440, y1: 520 }, WHO: { x: 0 } };
  function bathWall() {
    let s = rect(-3000, -2600, 6000, 3400, "#CFE8E0");
    for (let y = -2600; y < 800; y += 70) s += rect(-3000, y, 6000, 4, "#F4FBF8");
    for (let x = -3000; x < 3000; x += 70) s += rect(x, -2600, 4, 3400, "#F4FBF8");
    s += rect(-3000, 120, 6000, 24, "#7FB8AA");                                                             // a tile border stripe
    s += rect(-520, -360, 250, 330, "#F6F2EA", 16) + rect(-505, -345, 220, 300, "#BFD9E6", 10) + path("M-470 -345 L-420 -345 L-505 -200 L-505 -280Z", "rgba(255,255,255,.45)");   // the mirror cabinet
    s += rect(330, -230, 16, 60, "#B8BEC4", 6) + rect(300, -180, 130, 290, "#E8743E", 12) + rect(300, -120, 130, 18, "#F2EFE6") + rect(300, -96, 130, 10, "#F2EFE6");   // the towel
    s += rect(-200, -560, 400, 110, "#F6F2EA", 12) + circ(-120, -505, 26, "#E8C46A") + circ(-40, -505, 26, "#E8C46A") + circ(40, -505, 26, "#E8C46A") + circ(120, -505, 26, "#E8C46A");   // the vanity light (matte bulbs)
    return s;
  }
  function vanity(o) {
    const { DRW, TAP } = BX;
    let s = rect(-300, 400, 600, 260, "#F6F2EA", 14) + rect(-300, 400, 600, 14, "rgba(0,0,0,.06)", 7);
    s += rect(-320, 372, 640, 40, "#FBFBF8", 12);                                                           // the counter
    s += ell(0, 384, 180, 22, "#E6EEF2") + ell(0, 386, 160, 16, "#C9D8DF");                                  // the basin edge
    s += `<g id="tapW" opacity="0">${rect(TAP.x + 34, 318, 12, 68, "#9ED2EA", 6)}${line(`M${TAP.x + 37} 326 V380 M${TAP.x + 43} 330 V382`, "rgba(255,255,255,.7)", 2)}</g>`;
    s += rect(TAP.x - 10, 300, 20, 74, CHROME, 8) + path(`M${TAP.x - 10} 306 Q${TAP.x - 10} 290 ${TAP.x + 6} 290 L${TAP.x + 46} 290 Q${TAP.x + 54} 292 ${TAP.x + 52} 312 L${TAP.x + 30} 314 L${TAP.x + 30} 306Z`, CHROME) + rect(TAP.x - 26, 280, 52, 12, CHROME2, 6);
    /* the drawer: #drwIn = its inside (shown when it opens), #drw = the front (slides down + grows: it comes towards us) */
    s += `<g id="drwIn" opacity="0">${rect(DRW.x0 + 6, DRW.y0 - 6, DRW.x1 - DRW.x0 - 12, 70, "#5E4A3A", 6)}${o.inDrawer || ""}</g>`;
    s += `<g id="drw">${rect(DRW.x0, DRW.y0, DRW.x1 - DRW.x0, DRW.y1 - DRW.y0, "#EDE6D8", 10)}${rect(-46, DRW.y0 + 34, 92, 12, CHROME2, 6)}</g>`;
    s += rect(-290, 540, 280, 110, "#EDE6D8", 10) + rect(10, 540, 280, 110, "#EDE6D8", 10) + rect(-60, 590, 40, 10, CHROME2, 5) + rect(20, 590, 40, 10, CHROME2, 5);
    return s;
  }
  W.SET.bathroom = (o) => [
    { Z: 1160, html: svgAt(-3000, -2600, 6000, 3400, bathWall()) },
    { Z: 1140, html: svgAt(-5000, 600, 10000, 1300, planks(600, 1900, 640, { tones: ["#E9E2D4", "#E2D9C8", "#EFE8DA", "#DCD2C0"], ln: "#CDBFA6", w: 160 })) },
    { Z: 1000, html: o.who || "" },
    { Z: 1000, html: o.behindVanity || "" },
    { Z: 960, html: svgAt(-400, 200, 800, 700, `<g transform="translate(0 ${BX.SHIFT})">${vanity(o)}</g>`) },
    { Z: 960, html: o.arms || "" },
  ];

  /* ------------------------------------------------ EXTERIOR ------------------------------------------------ */
  const EX = W.SETX.exterior = { MWIN: { x: -170, y0: -620, y1: -300, w: 300 }, BWIN: { x0: -130, x1: 170, y0: 560, y1: 650 }, GROUND: 700, FENCE: 640 };
  function sky() { return rect(-5000, -4000, 10000, 5000, "#9FD3EA") + [[-700, -1400, 1], [500, -1700, 1.3], [1300, -1300, 0.9], [-1500, -1800, 1.1]].map(([x, y, k]) => ell(x, y, 160 * k, 60 * k, "#F4FAFC") + ell(x + 90 * k, y - 30 * k, 110 * k, 60 * k, "#F4FAFC")).join(""); }
  function house(o) {
    const { MWIN, BWIN } = EX;
    let s = rect(-2600, 0, 5200, 1000, "#7DB96A") + [[-1700, 260], [-1300, 330], [1300, 300], [1800, 240]].map(([x, h]) => rect(x - 160, -h, 320, h + 10, "#EBC99A") + path(`M${x - 190} ${-h} L${x} ${-h - 150} L${x + 190} ${-h}Z`, "#B9583F")).join("");   // the neighbours, far
    s += rect(-600, -760, 1200, 1460, "#F3D7A4");                                                           // the facade
    s += path("M-680 -740 L0 -1110 L680 -740Z", "#C8553D") + path("M-680 -740 L680 -740 L660 -712 L-660 -712Z", "#A8452F");
    s += rect(-600, 540, 1200, 160, "#BDB4A4") + rect(-600, 540, 1200, 12, "rgba(0,0,0,.08)");               // the plinth (the basement)
    /* mama's window upstairs: frame, glass, lace curtains (#curL/#curR part), mama behind (#mWho), the flower box */
    const mx = MWIN.x, w = MWIN.w;
    s += rect(mx - w / 2 - 22, MWIN.y0 - 22, w + 44, MWIN.y1 - MWIN.y0 + 44, "#FBF6EC", 10) + rect(mx - w / 2, MWIN.y0, w, MWIN.y1 - MWIN.y0, "#7FA9C4");
    s += `<clipPath id="mwClip"><rect x="${mx - w / 2}" y="${MWIN.y0}" width="${w}" height="${MWIN.y1 - MWIN.y0}"/></clipPath><g clip-path="url(#mwClip)"><g id="mWho">${o.mama || ""}</g>`;
    s += `<g id="curL">${path(`M${mx - w / 2} ${MWIN.y0} H${mx + 4} Q${mx - 10} ${MWIN.y0 + 160} ${mx + 4} ${MWIN.y1} H${mx - w / 2}Z`, "#FBF8F0", 'opacity=".95"')}${[0, 1, 2, 3].map((i) => line(`M${mx - w / 2 + 30 + i * 36} ${MWIN.y0} V${MWIN.y1}`, "rgba(0,0,0,.06)", 4)).join("")}</g>`;
    s += `<g id="curR">${path(`M${mx + w / 2} ${MWIN.y0} H${mx - 4} Q${mx + 10} ${MWIN.y0 + 160} ${mx - 4} ${MWIN.y1} H${mx + w / 2}Z`, "#FBF8F0", 'opacity=".95"')}${[0, 1, 2, 3].map((i) => line(`M${mx + w / 2 - 30 - i * 36} ${MWIN.y0} V${MWIN.y1}`, "rgba(0,0,0,.06)", 4)).join("")}</g></g>`;
    s += rect(mx - w / 2 - 30, MWIN.y1 + 22, w + 60, 50, "#8A5A3B", 8) + [-120, -70, -20, 30, 80, 130].map((dx, i) => circ(mx + dx, MWIN.y1 + 14, 20, i % 2 ? "#D8463C" : "#E8743E") + circ(mx + dx, MWIN.y1 + 14, 7, "#F2C230")).join("");
    s += rect(220, -620, 240, 300, "#FBF6EC", 10) + rect(240, -600, 200, 260, "#7FA9C4") + rect(334, -600, 12, 260, "#FBF6EC");   // the other window upstairs
    /* ground floor: the door (steps) + a window */
    s += rect(200, 120, 220, 430, "#8A5A3B", 8) + rect(220, 140, 180, 400, "#A06A45", 6) + circ(380, 350, 10, GOLD) + rect(170, 540, 280, 24, "#BDB4A4", 4) + rect(150, 560, 320, 24, "#B0A796", 4);
    s += rect(-470, 140, 300, 280, "#FBF6EC", 10) + rect(-450, 160, 260, 240, "#7FA9C4") + rect(-326, 160, 12, 240, "#FBF6EC") + rect(-490, 420, 340, 22, "#E2D7C0", 5);
    /* the basement window at ground level: #bWho = whoever looks out (opts.bwin) */
    s += rect(BWIN.x0 - 16, BWIN.y0 - 16, BWIN.x1 - BWIN.x0 + 32, BWIN.y1 - BWIN.y0 + 32, "#E2D7C0", 6) + rect(BWIN.x0, BWIN.y0, BWIN.x1 - BWIN.x0, BWIN.y1 - BWIN.y0, "#3E4B57");
    return s;
  }
  function fence() {
    let s = "";
    const y0 = EX.FENCE - 230, y1 = EX.FENCE;
    s += rect(-3000, y0 + 20, 6000, 16, "#2E5E4E", 6) + rect(-3000, y1 - 50, 6000, 14, "#2E5E4E", 6);
    for (let x = -3000; x < 3000; x += 58) s += rect(x, y0, 10, y1 - y0, "#2E5E4E", 4) + circ(x + 5, y0 - 4, 9, "#2E5E4E");
    for (const x of [-660, 660]) s += rect(x - 26, y0 - 40, 52, y1 - y0 + 40, "#B0A796", 6) + rect(x - 32, y0 - 52, 64, 20, "#9A9080", 4);
    return s;
  }
  W.SET.exterior = (o) => [
    { Z: 2400, html: svgAt(-5000, -4000, 10000, 5000, sky()) },
    { Z: 1300, html: svgAt(-2600, -1200, 5200, 2000, house(o)) + (o.bwin || "") },
    { Z: 1180, html: svgAt(-4000, 560, 8000, 400, rect(-4000, 600, 8000, 400, "#8CC676") + rect(-4000, 600, 8000, 10, "rgba(0,0,0,.06)")) },
    { Z: 1150, html: svgAt(-3000, 300, 6000, 400, fence()) },
    { Z: 1100, html: svgAt(-5000, 600, 10000, 1400, rect(-5000, 640, 10000, 200, "#CFC8BC") + Array.from({ length: 60 }, (_, i) => rect(-5000 + i * 170, 640, 4, 200, "#B9B2A6")).join("") + rect(-5000, 836, 10000, 26, "#9A9488") + rect(-5000, 862, 10000, 1200, "#55595E") + Array.from({ length: 30 }, (_, i) => rect(-5000 + i * 340, 1060, 160, 14, "#F2EFE6", 4)).join("")) },
    { Z: 1040, html: o.atFence || "" },
    { Z: 1000, html: o.front || "" },
  ];

  /* ------------------------------------------------ KITCHEN (later episodes) ------------------------------------------------ */
  W.SETX.kitchen = { CLK: { x: 330, y: -300, r: 70 } };
  function kitchenWall() {
    let s = rect(-3000, -2600, 6000, 3400, "#F4E2BE");
    for (let x = -3000; x < 3000; x += 120) s += rect(x, -2600, 44, 3000, "rgba(255,255,255,.2)");
    for (let y = 120; y < 420; y += 50) for (let x = -900; x < 300; x += 50) s += rect(x, y, 46, 46, (x / 50 + y / 50) % 2 ? "#FBF8F0" : "#E7EFEA", 3);   // the splashback
    s += rect(-900, -380, 520, 380, "#FBF6EC", 12) + rect(-880, -360, 480, 340, "#9FD3EA") + rect(-646, -360, 12, 340, "#FBF6EC");   // the window
    s += path("M-900 -390 H-640 Q-700 -200 -660 0 H-900Z", "#D8708C", 'opacity=".85"') + path("M-380 -390 H-640 Q-580 -200 -620 0 H-380Z", "#D8708C", 'opacity=".85"');
    s += clockG("kc", W.SETX.kitchen.CLK.x, W.SETX.kitchen.CLK.y, W.SETX.kitchen.CLK.r, "#2F5E73");
    s += rect(-200, -560, 700, 200, "#E9DCC4", 10) + rect(-180, -540, 320, 160, "#F4EEE2", 8) + rect(160, -540, 320, 160, "#F4EEE2", 8);   // the upper cabinets
    return s;
  }
  function counter() {
    let s = rect(-960, 420, 1440, 230, "#E9DCC4", 10) + rect(-980, 400, 1480, 32, "#B98A5E", 8);
    s += rect(-200, 380, 300, 30, "#3B3F45", 6) + ell(-120, 378, 60, 8, "#5A5F66") + ell(20, 378, 60, 8, "#5A5F66");   // the hob
    s += rect(-190, 340, 160, 40, "#9EA4A8", 6) + ell(-110, 340, 80, 12, "#B8BEC4") + ell(-110, 336, 70, 8, "#E7B86E");   // the tepsija (pita)
    for (const x of [-900, -620, -340, 200]) s += rect(x, 460, 240, 170, "#F1E6D0", 8) + rect(x + 100, 540, 40, 8, "#8E979D", 4);
    return s;
  }
  W.SET.kitchen = (o) => [
    { Z: 1150, html: svgAt(-3000, -2600, 6000, 3400, kitchenWall()) },
    { Z: 1130, html: svgAt(-5000, 600, 10000, 1300, planks(600, 1900, 640)) },
    { Z: 1060, html: svgAt(-1000, 300, 1600, 400, counter()) },
    { Z: 1000, html: o.who || "" },
    { Z: 960, html: svgAt(200, 380, 900, 400, rect(260, 520, 640, 30, "#D8708C", 8) + rect(280, 550, 22, 120, "#8A5A3B", 6) + rect(858, 550, 22, 120, "#8A5A3B", 6) + [0, 1, 2, 3, 4, 5].map((i) => rect(280 + i * 104, 530, 50, 12, "#F4EEE2", 4)).join("")) },
    { Z: 950, html: o.front || "" },
  ];

  /* ------------------------------------------------ STREET (evening, flashbacks) ------------------------------------------------ */
  W.SETX.street = { GROUND: 640 };
  function town(o) {
    let s = rect(-5000, -4000, 10000, 5000, "#F2B88C") + rect(-5000, -4000, 10000, 2600, "#C98FB0") + rect(-5000, -1400, 10000, 600, "#E5A2A0");   // the evening sky
    s += circ(900, -900, 110, "#FBE0A8");
    for (const [x, w, h, c] of [[-1500, 500, 1500, "#6E5A8A"], [-950, 420, 1100, "#8B6C9C"], [1050, 480, 1300, "#6E5A8A"], [1550, 520, 1000, "#8B6C9C"]]) {
      s += rect(x - w / 2, 640 - h, w, h, c); for (let yy = 640 - h + 80; yy < 500; yy += 150) for (let xx = x - w / 2 + 60; xx < x + w / 2 - 60; xx += 120) s += rect(xx, yy, 60, 80, (xx + yy) % 3 ? "#F6D98A" : "#5A4A72", 6);
    }
    /* the restaurant: a warm facade, a striped awning, the sign */
    s += rect(-720, -560, 1440, 1200, "#2F4A5E") + rect(-720, -560, 1440, 200, "#22384A");
    s += rect(-600, -520, 1200, 140, INK, 18) + txt(0, -418, 100, "#F2EFE6", o.sign || "SUSHI", 'letter-spacing="14"');
    s += Array.from({ length: 12 }, (_, i) => path(`M${-720 + i * 120} -340 h120 v90 q-60 30 -120 0Z`, i % 2 ? "#F2EFE6" : "#D8463C")).join("");
    s += rect(-620, -200, 520, 520, "#F6D98A", 10) + rect(100, -200, 520, 520, "#F6D98A", 10) + rect(-120, -120, 240, 760, "#5E3E26", 8);
    s += [[-480, 0], [-260, 60], [240, 20], [460, 80]].map(([x, y]) => circ(x, y, 40, "#E8743E", 'opacity=".55"')).join("");   // lanterns behind the glass (flat)
    return s;
  }
  /* ------------------------------------------------ GARAGE (ep2: night, behind the garages) ------------------------------------------------
     A row of old garages at night: a dark sky with a few stars and a moon, the block wall, two corrugated garage doors (one half up,
     a dark gap), ONE wall lamp with a steady warm pool of light (never flickers), cracked asphalt with a puddle. opts: { who, front, back } */
  W.SETX.garage = { GROUND: 640, LAMP: { x: 60, y: -330 } };
  function garageBack() {
    let s = rect(-5000, -4000, 10000, 5000, "#1B2140") + rect(-5000, -1400, 10000, 800, "#232A4C");
    [[-1300, -1700], [-700, -2100], [-200, -1650], [500, -2000], [1100, -1750], [1600, -2150], [-1700, -2050], [300, -1500]].forEach(([x, y], i) => { s += circ(x, y, 6 + (i % 3) * 2, "#E9E6D8"); });
    s += circ(1250, -1350, 90, "#EFE9CF") + circ(1290, -1380, 80, "#1B2140");                      // the crescent moon
    s += rect(-3000, -900, 6000, 1560, "#5A5F6E");                                                   // the block wall
    for (let y = -900, r = 0; y < 660; y += 70, r++) { s += rect(-3000, y, 6000, 4, "#4C5160"); for (let x = -3000 + (r % 2) * 90; x < 3000; x += 180) s += rect(x, y, 4, 70, "#4C5160"); }
    for (const [x0, up] of [[-1000, 0], [-340, 0.45], [320, 0]]) {
      const w = 560, top = -360, h = 640 + 20 - top;
      s += rect(x0 - 20, top - 30, w + 40, 30, "#3B3F4A") + rect(x0, top, w, h, "#1B1E25");
      const dh = h * (1 - up);
      s += rect(x0, top, w, dh, "#7E8594"); for (let y = top + 18; y < top + dh; y += 26) s += rect(x0, y, w, 6, "#6A7180");
      s += rect(x0 + w / 2 - 40, top + dh - 26, 80, 12, "#4A4F5C", 5);
    }
    s += rect(-40, -530, 200, 60, "#2C303A", 6) + txt(60, -488, 34, "#9EA4A8", "17", 'letter-spacing="2"');   // a garage number plate
    return s;
  }
  function garageLight() {
    const { x, y } = W.SETX.garage.LAMP;
    return `<path d="M${x - 40} ${y + 20} L${x - 520} 700 L${x + 520} 700 L${x + 40} ${y + 20}Z" fill="#FFE2A0" opacity=".13"/>` + ell(x, 690, 520, 60, "#FFE2A0", 'opacity=".12"') +
      rect(x - 50, y - 30, 100, 40, "#2C303A", 8) + path(`M${x - 34} ${y + 10} L${x + 34} ${y + 10} L${x + 24} ${y + 30} L${x - 24} ${y + 30}Z`, "#FFE9B8");
  }
  W.SET.garage = (o) => [
    { Z: 1400, html: svgAt(-5000, -4000, 10000, 5000, garageBack()) },
    { Z: 1150, html: svgAt(-5000, 560, 10000, 1400, rect(-5000, 600, 10000, 1400, "#34373F") + Array.from({ length: 40 }, (_, i) => rect(-5000 + i * 260, 600, 3, 1400, "#2C2F36")).join("") + ell(-420, 820, 260, 40, "#4A5878") + ell(-440, 816, 180, 24, "#5D6E92", 'opacity=".6"') + path("M300 700 L360 760 L340 840 L420 900", "none", 'stroke="#2A2C32" stroke-width="5"')) },
    { Z: 1140, html: svgAt(-1200, -800, 2400, 1700, garageLight()) },
    { Z: 1060, html: o.back || "" },
    { Z: 1000, html: o.who || "" },
    { Z: 980, html: o.front || "" },
  ];

  W.SET.street = (o) => [
    { Z: 1500, html: svgAt(-5000, -4000, 10000, 5000, town(o)) },
    { Z: 1150, html: svgAt(-5000, 560, 10000, 1400, rect(-5000, 600, 10000, 1400, "#B8A9A0") + Array.from({ length: 70 }, (_, i) => rect(-5000 + i * 150, 600, 4, 1400, "#A8988E")).join("") + rect(-5000, 600, 10000, 12, "rgba(0,0,0,.1)")) },
    { Z: 1060, html: o.back || "" },
    { Z: 1000, html: o.who || "" },
    { Z: 980, html: o.front || "" },
  ];
})();
