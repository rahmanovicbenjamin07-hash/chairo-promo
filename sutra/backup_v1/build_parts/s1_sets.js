  /* ================= the people ================= */
  const DK = "#2B1D18", AUB = "#7A3420";
  const HIM = { hair: "wild", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false }, HER = { hair: "lana", hairC: AUB, lashes: 1, lipC: "#C8343B", skin: S.a, pants: "#5A4A78", browC: "#5A2414", browW: 5, belt: false };
  const LOOK = {
    himS: Object.assign({}, HIM, { shirt: "#2F4A7C", top: "tie" }), himN: Object.assign({}, HIM, { shirt: "#2F4A7C", top: "tie", hair: "clean" }), himC: Object.assign({}, HIM, { shirt: "#4E8D6E", top: "puffer" }),
    herS: Object.assign({}, HER, { shirt: "#C2426F", top: "coat", acc2: "#FBF3DF", earrings: "#E7C266" }), herC: Object.assign({}, HER, { shirt: "#5F7FB8", top: "puffer" }),
    pun: { shirt: "#7A5AA0", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#B9B4B4", glasses: 1, lipC: "#B5483F", lashes: 1, skin: S.a, pants: "#3A3F4A", browC: "#8E8886", browW: 5, belt: false },
    man: { shirt: "#FBF8F0", top: "shirt", hair: "dome", hairC: "#8E8886", stache: "#8E8886", skin: S.b, pants: "#2B3A55", apronL: "#2E7A78", browC: "#6E6866", browW: 6, belt: false },
    bar: { shirt: "#FBF8F0", top: "tee", hair: "side", hairC: "#B5692E", skin: S.a, pants: "#2B3A55", apron: "#2E7A78", browC: "#8A4A1E", browW: 5, belt: false },
  };
  const XW = -106, XH = 108, PS = 0.9, PY = 612, XP = -24, PPS = 0.72, PPY = 478, XM = -380, MS = 1.35, MY = 812;
  const CAR = "#F2B632", CARD = "#DB9A20", CARL = "#F8CB63", ROAD = "#8E949E";
  const armP = (id, L, w = 25) => zArm(id, L.shirt, L.skin, w);

  /* ================= which day it is: 0 = today (Friday), 1 = Monday (rain), 2 = Wednesday (snow), 3 = Thursday (night) ================= */
  const dayOf = (t) => (t >= c.mon && t < c.wed ? 1 : t >= c.wed && t < c.thu ? 2 : t >= c.thu && t < c.now ? 3 : 0);
  /* how far the car has driven (layer px): it slows down into each stop; the weekdays have their own drive */
  const V = 1700, SLOW = 1.1;
  const run = (t, t0, t1) => { const a = t1 - SLOW; if (t <= t0) return 0; if (t <= a) return V * (t - t0); const u = Math.min(t, t1) - a; return V * (a - t0) + V * u - V * u * u / (2 * SLOW); };
  const dist = (t) => (dayOf(t) ? V * t + 900 * dayOf(t) : run(t, -2, c.park1) + run(t, c.go, c.park2));
  const moving = (t) => dayOf(t) > 0 || t < c.park1 || (t >= c.go && t < c.park2);

  /* ================= the landscape: sky, hills, snow, the road to the vanishing point (0, 300) ================= */
  const VP = 300;
  const DAYS = [
    { sky: "#A6DCEC", hill: "#CFE6EC", hill2: "#B4D6DF", gr: "#EDF3F4", road: ROAD }, { sky: "#9DB4C2", hill: "#86A58F", hill2: "#74957F", gr: "#9DBF86", road: "#7E858F" },
    { sky: "#C6D9E4", hill: "#E4EEF2", hill2: "#D3E2E9", gr: "#F4F8F9", road: "#A2A8B1" }, { sky: "#2E3F70", hill: "#465A8C", hill2: "#3B4D7D", gr: "#8FA3CC", road: "#59617A" },
  ];
  function land(i) {
    const D = DAYS[i]; let s = rect(-9000, -9000, 18000, 9300, D.sky);
    if (i === 0) s += circ(-1150, -1900, 330, "#FFE08A") + [[900, -2300, 1], [-300, -2900, 1.2], [1700, -1500, 0.8]].map(([x, y, k]) => `<g fill="#FFFFFF">${circ(x - 260 * k, y, 170 * k, "#FFFFFF")}${circ(x, y - 80 * k, 250 * k, "#FFFFFF")}${circ(x + 280 * k, y, 180 * k, "#FFFFFF")}${rect(x - 380 * k, y, 780 * k, 170 * k, "#FFFFFF", 85 * k)}</g>`).join("");
    if (i === 3) s += circ(1200, -2100, 300, "#F6EBC2") + circ(1320, -2180, 260, D.sky) + [[-1500, -2600], [-700, -1700], [200, -2900], [-1900, -1300], [1900, -900], [600, -1500]].map(([x, y]) => circ(x, y, 34, "#F6EBC2")).join("");
    s += path("M-9000 300 V-200 Q-3400 -900 -1900 -260 Q-900 -1150 300 -240 Q1500 -1250 2600 -300 Q5000 -1000 9000 -200 V300Z", D.hill) + path("M-9000 300 V60 Q-2400 -420 -900 40 Q700 -520 2100 20 Q4000 -300 9000 60 V300Z", D.hill2);
    s += rect(-9000, VP, 18000, 12000, D.gr) + path(`M-14 ${VP} L14 ${VP} L8200 ${VP + 9000} L-8200 ${VP + 9000}Z`, D.road);
    return s;
  }
  const pine = (sn) => path("M-34 0 H34 V-70 H-34Z", "#7A5336") + path("M-190 -50 L0 -330 L190 -50Z", "#3E8A72") + path("M-155 -210 L0 -450 L155 -210Z", "#4B9B81") + path("M-115 -360 L0 -560 L115 -360Z", "#3E8A72") + (sn ? path("M-115 -360 L0 -560 L115 -360 Q70 -330 40 -372 Q0 -330 -42 -372 Q-72 -332 -115 -360Z", "#FFFFFF") : "");
  const houseG = (col, rf) => rect(-260, -420, 520, 420, col) + path("M-310 -410 L0 -680 L310 -410Z", rf) + path("M-310 -410 L0 -680 L310 -410 L262 -410 L0 -628 L-262 -410Z", "#FFFFFF") + rect(-60, -210, 120, 210, "#7A5336", 6) + rect(-200, -330, 110, 110, "#FFE9A8", 6) + rect(90, -330, 110, 110, "#FFE9A8", 6) + line("M-145 -330 V-220 M145 -330 V-220 M-200 -275 H-90 M90 -275 H200", "#FFFFFF", 8);
  const lamp = () => rect(-9, -620, 18, 620, "#5B6470", 6) + path("M-9 -610 Q-10 -660 60 -660 H110 V-636 H60 Q10 -636 9 -600Z", "#5B6470") + rect(70, -640, 60, 22, "#FFE9A8", 8);
  const SIDE = [["pine", -620], ["house", 900, "#E5674B", "#A9432F"], ["pine", 640], ["lamp", -520], ["house", -980, "#5FA9B8", "#3E7480"], ["pine", 780], ["pine", -860], ["lamp", 500], ["house", 1020, "#8E6BB0", "#6A4D8A"], ["pine", -600], ["house", -900, "#F0C05A", "#B9842B"], ["pine", 600]];
  const GAP = 460, SPAN = SIDE.length * GAP;
  const sideLayers = (dir) => SIDE.map(([k, x, a, b], i) => ({ zf: (t) => { const u = (((i * GAP + dir * dist(t)) % SPAN) + SPAN) % SPAN; return 700 + u; }, side: 1,
    html: svgAt(x - 400, 90, 800, 720, `<g transform="translate(${x} 792)">${k === "pine" ? pine(1) : k === "house" ? houseG(a, b) : lamp()}</g>`) }));

  /* ================= the car from the front ================= */
  const GLASS = "M-208 452 L-176 142 Q0 118 176 142 L208 452 Q0 466 -208 452Z";
  function shell() {
    let s = ell(0, 800, 330, 26, "rgba(40,50,70,.28)") + rect(-238, 700, 88, 102, "#2A2D33", 16) + rect(150, 700, 88, 102, "#2A2D33", 16);
    s += `<path fill-rule="evenodd" d="M-240 474 L-198 130 Q-192 108 -160 104 Q0 88 160 104 Q192 108 198 130 L240 474 Q268 486 268 546 V716 Q268 738 244 738 H-244 Q-268 738 -268 716 V546 Q-268 486 -240 474Z ${GLASS}" fill="${CAR}"/>`;
    s += path("M-240 474 Q0 498 240 474 Q262 484 266 520 Q0 552 -266 520 Q-262 484 -240 474Z", CARL) + line("M-150 506 Q-120 560 -122 600 M150 506 Q120 560 122 600", CARD, 6);
    s += circ(-196, 604, 46, CARD) + circ(196, 604, 46, CARD) + circ(-196, 604, 37, "#FFF6DC") + circ(196, 604, 37, "#FFF6DC") + circ(-196, 604, 18, "#F3E2B0") + circ(196, 604, 18, "#F3E2B0");
    s += rect(-118, 582, 236, 46, "#3A3F49", 20) + line("M-96 597 H96 M-96 613 H96", "#6A717E", 5) + rect(-268, 668, 536, 46, "#C9CED3", 20) + rect(-268, 694, 536, 20, "#AEB5BC", 10) + rect(-76, 662, 152, 44, "#FFFFFF", 6) + rect(-76, 662, 20, 44, "#2F5FB0", 5) + txt(10, 694, 28, INK, "M19 · 121");
    s += path("M-236 420 Q-292 408 -296 446 Q-294 474 -238 466Z", CARD) + path("M236 420 Q292 408 296 446 Q294 474 238 466Z", CARD);
    s += `<path d="${GLASS}" fill="none" stroke="#3A3F49" stroke-width="7"/>` + line("M-150 462 L-40 448 M40 462 L150 448", "#3A3F49", 6);
    /* the guests' white ribbons: only today */
    s += `<g id="bow">${[[-266, 440], [266, 440], [0, 536]].map(([x, y]) => `<g transform="translate(${x} ${y})">${path("M0 0 Q-44 -34 -48 -2 Q-46 28 0 0Z M0 0 Q44 -34 48 -2 Q46 28 0 0Z", "#FFFFFF")}${line("M-4 4 L-18 40 M4 4 L18 40", "#FFFFFF", 9)}${circ(0, 0, 9, "#E6E2D8")}</g>`).join("")}</g>`;
    return s;
  }
  const inside = () => `<path fill-rule="evenodd" d="M-216 470 L-190 126 Q0 102 190 126 L216 470Z M-128 176 Q0 166 128 176 L136 276 Q0 284 -136 276Z" fill="#E8D4B2"/>` + `<path d="M-128 176 Q0 166 128 176 L136 276 Q0 284 -136 276Z" fill="none" stroke="#C9AE84" stroke-width="7"/>` + path("M-204 330 Q0 306 204 330 L214 470 H-214Z", "#B8734A") + line("M-70 322 V470 M70 322 V470", "#9C5D39", 5);
  const headrest = (x) => rect(x - 70, 372, 140, 110, "#9C5D39", 26) + rect(x - 40, 300, 80, 70, "#9C5D39", 20);
  const chair = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${line("M-40 0 L-34 -110 M40 0 L34 -110 M-36 -100 V-230 M36 -100 V-230", "#8A5A3B", 13)}${rect(-46, -122, 92, 20, "#C98B5E", 8)}${rect(-40, -232, 80, 24, "#C98B5E", 8)}${rect(-38, -186, 76, 16, "#C98B5E", 6)}</g>`;
  const drops = (n, w, f) => { let s = ""; for (let i = 0; i < n; i++) { const x = ((i * 197) % w) - w / 2, y = (i * 331) % 900; s += f(x, y, i) + f(x, y - 900, i); } return s; };
  function frontSet() {
    const L = [0, 1, 2, 3].map((i) => ({ Z: 6600, html: svgAt(-9000, -9000, 18000, 21000, land(i)), on: (t) => dayOf(t) === i }));
    const body = [
      { Z: 1150, html: svgAt(40, -140, 260, 960, rect(183, 10, 14, 800, "#5B6470", 5) + clockG("pk", 190, -36, 50, "#5B6470")), on: (t) => t >= c.now && t < c.go },
      { Z: 1060, html: svgAt(-720, 400, 400, 440, chair(-486, 806, 1.1) + chair(-478, 758, 1.1)), on: (t) => t >= c.empty },
      { Z: 1040, html: P2.el("mn", LOOK.man, XM, MY) + svgAt(-620, 200, 560, 640, armP("mnL", LOOK.man, 36) + armP("mnR", LOOK.man, 36)), on: (t) => t >= c.cika - 0.1 },
      { Z: 1018, html: svgAt(-230, 90, 460, 400, inside()) },
      { Z: 1010, html: P2.el("pn", LOOK.pun, XP, PPY) + svgAt(-120, 140, 300, 330, `<g id="zz" opacity="0">${txt(0, 0, 34, "#2F4A7C", "Z")}</g><g id="zz2" opacity="0">${txt(0, 0, 26, "#2F4A7C", "Z")}</g>`), on: (t) => dayOf(t) === 0 },
      { Z: 1008, html: svgAt(-120, 340, 200, 130, `<g id="gift">${rect(-66, 392, 86, 76, "#C8343B", 6) + rect(-31, 392, 16, 76, "#F8E3A8") + rect(-70, 380, 94, 20, "#DB4A4F", 6) + rect(-31, 380, 16, 20, "#F8E3A8")}${path("M-23 380 Q-62 350 -58 374 Q-54 388 -23 380Z M-23 380 Q16 350 12 374 Q8 388 -23 380Z", "#F8E3A8")}</g>`), on: (t) => dayOf(t) === 0 },
      { Z: 1005, html: svgAt(-230, 280, 460, 200, headrest(XW) + headrest(XH)) },
      { Z: 1000, html: P2.el("wS", LOOK.herS, XW, PY), on: (t) => dayOf(t) === 0 }, { Z: 1000, html: P2.el("wC", LOOK.herC, XW, PY), on: (t) => dayOf(t) > 0 },
      { Z: 1000, html: P2.el("hS", LOOK.himS, XH, PY), on: (t) => dayOf(t) === 0 && t < c.wait }, { Z: 1000, html: P2.el("hN", LOOK.himN, XH, PY), on: (t) => t >= c.in }, { Z: 1000, html: P2.el("hC", LOOK.himC, XH, PY), on: (t) => dayOf(t) > 0 },
      { Z: 998, html: svgAt(-260, 100, 520, 420, `<g id="aT2">${armP("wSL", LOOK.herS) + armP("wSR", LOOK.herS)}</g><g id="aW2">${armP("wCL", LOOK.herC) + armP("wCR", LOOK.herC)}</g>`) },
      { Z: 996, html: svgAt(-230, 400, 460, 90, path("M-212 440 Q0 424 212 440 L216 476 H-216Z", "#5B463B")) },
      { Z: 994, html: svgAt(0, 360, 240, 160, `<g id="whl"><ellipse cx="${XH}" cy="462" rx="66" ry="42" fill="none" stroke="#2A2D33" stroke-width="15"/></g>`) },
      { Z: 992, html: svgAt(-260, 100, 520, 420, `<g id="aToday">${armP("hSL", LOOK.himS) + armP("hSR", LOOK.himS)}</g><g id="aWeek">${armP("hCL", LOOK.himC) + armP("hCR", LOOK.himC)}</g>`) },
      { Z: 985, html: svgAt(-340, 60, 680, 780, shell()) },
      { Z: 940, html: svgAt(-700, -900, 1400, 1800, `<g id="rain">${drops(70, 1300, (x, y) => line(`M${x} ${y} l-9 44`, "#DDEBF2", 4))}</g>`), on: (t) => dayOf(t) === 1 },
      { Z: 940, html: svgAt(-700, -900, 1400, 1800, `<g id="snow">${drops(64, 1300, (x, y, i) => circ(x, y, 5 + (i % 3) * 2, "#FFFFFF"))}</g>`), on: (t) => dayOf(t) === 2 },
    ];
    const sides = sideLayers(1); makeSet("front", L.concat(sides, body)); stack("front", L.length, sides.length);
  }
  /* moving roadside things are sorted by depth every frame; everything after them stays on top */
  function stack(name, a, n) { SETS[name].L.forEach((q, i) => { if (i < a) q.el.style.zIndex = 0; else if (i < a + n) q.side = 1; else q.el.style.zIndex = 3000 + i; }); }

  /* ================= the road from inside: the phone on the dashboard, the invitation, the place ahead ================= */
  const pole = (x, y) => rect(x - 22, y, 44, 190, "#FFFFFF", 12) + [0, 1, 2, 3].map((i) => path(`M${x - 22} ${y + 34 + i * 44} L${x + 22} ${y + 10 + i * 44} V${y + 28 + i * 44} L${x - 22} ${y + 52 + i * 44}Z`, i % 2 ? "#2F5FB0" : "#C8343B")).join("") + rect(x - 28, y - 14, 56, 22, "#C9CED3", 8) + rect(x - 28, y + 182, 56, 22, "#C9CED3", 8);
  const shopG = () => rect(-520, -260, 1040, 1060, "#3F9C94") + rect(-560, -300, 1120, 60, "#FFFFFF", 14) + rect(-250, -110, 500, 150, "#1B1F27", 18) + rect(-238, -98, 476, 126, "none", 12, 'stroke="#E7C266" stroke-width="6"') + txt(0, 0, 104, "#F4EEDF", "FRIZER") + rect(-420, 120, 420, 420, "#FFE9B5", 10) + rect(60, 120, 260, 680, "#E8553D", 10) + rect(96, 160, 188, 280, "#FFE9B5", 8) + pole(400, 150) + pole(-470, 150);
  const hallG = () => rect(-620, -260, 1240, 1060, "#F3B7B0") + rect(-660, -300, 1320, 60, "#FFFFFF", 14) + rect(-400, -130, 800, 140, "#FFFFFF", 18) + txt(0, -34, 80, "#B23A5E", "SALON ZA SVADBE") + rect(-150, 150, 300, 650, "#8A5A3B", 10) + rect(-130, 170, 260, 630, "#5E3E26", 8) + [-470, 350].map((x) => rect(x, 160, 130, 300, "#CFE6EA", 8) + line(`M${x + 65} 160 V460 M${x} 310 H${x + 130}`, "#FFFFFF", 8)).join("") + line("M-600 70 Q-400 150 -200 70 Q0 150 200 70 Q400 150 600 70", "#FFFFFF", 7) + [-500, -400, -300, -100, 0, 100, 300, 400, 500].map((x, i) => path(`M${x - 22} 108 H${x + 22} L${x} 150Z`, ["#E7C266", "#C8475E", "#5FA9B8"][i % 3])).join("");
  const ahead = (stopT) => (t) => 1440 + Math.max(0, dist(stopT) - dist(t));
  function navPhone() {
    let s = rect(-12, 120, 24, 70, "#2A2D33", 6) + rect(-72, -132, 144, 268, "#16181B", 24) + `<g clip-path="url(#scrC)">` + rect(-64, -124, 128, 252, "#EDE6D3");
    s += `<g id="nvMap">${line("M-80 60 H80 M-30 -140 V140 M40 -140 V140 M-80 -30 H80", "#FFFFFF", 14)}${rect(-60, 70, 26, 40, "#CFE0B8", 4)}${rect(50, -18, 30, 66, "#CFE0B8", 4)}${line("M40 140 V20 Q40 -30 0 -30 H-30 V-60", "#2F7BE0", 12)}${path("M-30 -92 L-14 -52 L-30 -62 L-46 -52Z", "#2F5FB0")}</g>`;
    s += rect(-64, -124, 128, 78, "#2E8B57") + txt(0, -92, 21, "#FFFFFF", "Stigli ste") + `<g id="nvA">${txt(0, -64, 21, "#FFFFFF", "Frizer")}</g><g id="nvB">${txt(0, -64, 21, "#FFFFFF", "Svadba")}</g>`;
    s += `<g id="nvD">${rect(-64, -124, 128, 252, "#24466A")}${txt(0, -54, 25, "#FFFFFF", "danas")}${txt(0, -16, 31, "#FFE08A", "petak")}${txt(0, 18, 18, "#FFFFFF", "18. decembar")}</g></g>` + rect(-18, -118, 36, 9, "#0b0b0b", 5);
    return s;
  }
  const invite = () => rect(-68, -96, 136, 192, "#FFFFFF", 8) + rect(-60, -88, 120, 176, "none", 6, 'stroke="#E7C266" stroke-width="3"') + path("M0 -42 Q-22 -70 -32 -52 Q-36 -36 0 -14 Q36 -36 32 -52 Q22 -70 0 -42Z", "#C8343B") + txt(0, 16, 22, "#B23A5E", "SVADBA") + txt(0, 46, 24, INK, "subota") + txt(0, 72, 17, INK, "19. decembar");
  function roadSet() {
    const L = [{ Z: 6600, html: svgAt(-9000, -9000, 18000, 21000, land(0)) }], sides = sideLayers(-1);
    makeSet("road", L.concat(sides, [
      { zf: ahead(c.park1), html: svgAt(-680, -320, 1360, 1140, shopG()), on: (t) => t < c.go },
      { zf: ahead(c.park2), html: svgAt(-680, -320, 1360, 1140, hallG()), on: (t) => t >= c.go },
      { zf: (t) => ahead(c.park2)(t) - 30, html: P2.el("mr", LOOK.man, 385, 700) + svgAt(-500, 200, 1000, 560, armP("mrL", LOOK.man, 27) + armP("mrR", LOOK.man, 27) + chair(-420, 700, 1) + chair(-414, 652, 1) + chair(-408, 604, 1)), on: (t) => t >= c.go },
      { Z: 1010, html: svgAt(-900, -900, 1800, 2200, path("M-900 -900 H900 V-70 Q0 -110 -900 -70Z", "#E8D4B2") + path("M-900 478 Q0 440 900 478 V1300 H-900Z", "#5B463B") + path("M-900 478 Q0 440 900 478 V506 Q0 468 -900 506Z", "#73594B") + rect(20, -110, 12, 60, "#3A3F49") + rect(-70, -62, 190, 56, "#3A3F49", 20) + rect(-62, -54, 174, 40, "#CFE6EC", 14) + `<g id="frs">${line("M26 -8 V14", "#3A3F49", 3)}${path("M26 10 L42 38 H34 L46 62 H6 L18 38 H10Z", "#E7B23C")}${rect(21, 60, 10, 11, "#7A5336")}</g>`) },
      { Z: 1000, html: svgAt(-260, 150, 520, 420, `<defs><clipPath id="scrC"><rect x="-64" y="-124" width="128" height="252" rx="18"/></clipPath></defs><g id="inv" transform="translate(-100 372) rotate(-4)">${invite()}</g><g id="nvP" transform="translate(66 344)">${navPhone()}</g>`) },
      { Z: 990, html: svgAt(-500, 480, 1000, 900, rect(150, 560, 130, 70, "#3F302A", 16) + line("M166 582 H264 M166 596 H264 M166 610 H264", "#73594B", 6) + rect(-40, 600, 170, 90, "#3F302A", 14) + rect(-24, 616, 138, 34, "#2E8B57", 6) + circ(-8, 672, 9, "#73594B") + circ(98, 672, 9, "#73594B") + `<g id="whR"><circle cx="-190" cy="790" r="180" fill="none" stroke="#2A2D33" stroke-width="30"/>${line("M-190 790 V960 M-360 780 H-20", "#2A2D33", 26)}${circ(-190, 790, 52, "#3A3F49")}</g><g id="whH">${line("M-64 900 L-58 700", "#2F4A7C", 44)}${circ(-60, 668, 25, S.a)}</g>`) },
    ])); stack("road", L.length, sides.length);
    SETS.road.L.slice(L.length + sides.length).forEach((q, i) => { q.el.style.zIndex = 3000 + i; });
  }
