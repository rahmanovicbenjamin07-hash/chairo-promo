/* episodes/film-picture.js: the picture of the whole film (Z.picture), a pure function of t.
   Two kinds of places: the COUNTER places (salter, bank, hotel, wed) share one framing, the ride moves them behind THE PHOTO, which never moves;
   the FREE places (air, bath, shop) have their own camera. Everything of the counter kind is authored 140 px higher than it is shown (view offset DY),
   so the photo's local centre is PHOTO.y − DY. Stacking (DOM order): places → the seam objects → the old photo → the new photo → desk → the punch. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, txt, svgAt, setA, setT, setO, INK, GOLD, CHROME, CHROME2, clockG, poseClock, planks, zArm, drawArm, S, cam, mixC, byId } = W;
  const L = CAST.LOOK, PH = Z.PHOTO, DY = 140, PY = PH.y - DY, PX0 = PH.x - PH.w / 2, PY0 = PY - PH.h / 2, sin = Math.sin, PI = Math.PI;
  const ZW = 1180, KW = ZW / 1000;
  const wall = (body) => ({ Z: ZW, html: `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;transform:translate(${540 * (1 - KW)}px,${960 * (1 - KW)}px) scale(${KW})">${svgAt(-1300, -400, 3700, 2500, body)}</div>` });
  const SC = 2.45, HY = 660, FY = HY + 326 * SC, AX = 200, BX = 880;
  const fig = (id, look, x, y = FY) => ({ Z: 1000, html: P2.el(id, look, x, y) });
  const P = (id, st) => P2.pose(byId(id), st);
  const sho = (x, side, y = FY, s = SC) => [x + (side ? 47 : -47) * s, y - 224 * s];
  const g = (id, b) => `<g id="${id}">${b}</g>`;
  const at = (id, x, y, r = 0, k = 1) => setT(id, `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${k})`);
  /* a hand along points: [[t, x, y], …], eased between them */
  const kf = (t, K) => { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const q = sm(K[i - 1][0], K[i][0], t); return K[i].slice(1).map((v, j) => lerp(K[i - 1][j + 1], v, q)); } return K[K.length - 1].slice(1); };
  const papers = (x, y, w, n = 3) => Array.from({ length: n }, (_, i) => rect(x + (i % 2 ? 5 : 0), y - i * 9, w, 12, i % 2 ? "#E9E3D4" : "#FBF8F0", 2) + rect(x + (i % 2 ? 5 : 0), y - i * 9 + 10, w, 2, "rgba(0,0,0,.12)")).join("");
  const calendar = (x, y, year, col) => rect(x - 92, y + 7, 184, 196, "rgba(0,0,0,.10)", 12) + rect(x - 92, y, 184, 196, "#FBF8F0", 12) + path(`M${x - 92} ${y + 74} V${y + 12} Q${x - 92} ${y} ${x - 80} ${y} H${x + 80} Q${x + 92} ${y} ${x + 92} ${y + 12} V${y + 74}Z`, col) + txt(x, y + 57, 56, "#fff", year, 'letter-spacing="-1.5"')
    + [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((q) => rect(x - 74 + q * 31, y + 92 + r * 32, 22, 20, r === 1 && q === 3 ? col : "#DDD6C6", 4)).join("")).join("") + circ(x - 46, y + 2, 7, CHROME2) + circ(x + 46, y + 2, 7, CHROME2);
  const CT = 1236, CF = 1412;
  const counter = (top, edge, front, extra = "") => ({ Z: 1000, html: svgAt(-1300, 1100, 3700, 1000, rect(-1300, CT, 3700, CF - CT, top) + rect(-1300, CT, 3700, 6, "rgba(255,255,255,.35)") + rect(-1300, CF, 3700, 34, edge) + rect(-1300, CF + 34, 3700, 700, front) + rect(-1300, CF + 34, 3700, 16, "rgba(0,0,0,.16)") + extra) });
  const hand = (id, col, sk, w = 27 * SC) => ({ Z: 1000, html: svgAt(-200, 600, 1500, 900, zArm(id, col, sk, w)) });
  const panels = (w, col) => ({ Z: 1000, html: svgAt(-1300, 1400, 3700, 700, Array.from({ length: 13 }, (_, i) => rect(-1300 + i * w, CF + 86, w - 26, 420, col, 10)).join("")) });
  const booklet = (x, y) => rect(x - 100, y + 6, 200, 16, "rgba(0,0,0,.14)", 8) + path(`M${x - 96} ${y + 12} L${x - 78} ${y - 40} H${x + 86} L${x + 100} ${y + 12}Z`, "#1F3157") + path(`M${x - 96} ${y + 12} H${x + 100} V${y + 20} H${x - 96}Z`, "#EDE6D6") + txt(x + 3, y - 6, 27, GOLD, "PASOŠ", 'letter-spacing="2"');

  /* ================= the passport office, 2016 and 2026: the same place, ten years apart ================= */
  const officeWall = (y) => { const N = y === 26; return rect(-1300, -400, 3700, 2500, N ? "#D3DBD9" : "#C9D3BE") + rect(-1300, 980, 3700, 1100, N ? "#B4C2C1" : "#B3C0A8") + rect(-1300, 972, 3700, 14, N ? "#9BADAC" : "#9DAC92")
    + rect(22, 150, 318, 116, "#2E5C4E", 14) + txt(181, 229, 62, "#F7F3E8", "ŠALTER 3", 'letter-spacing="-1"')
    + rect(700, 150, 330, 250, "#A8763F", 10) + rect(714, 164, 302, 222, "#D3A56C", 5) + (N ? [[734, 180, 90, 100, "#BFDDE6", 2], [842, 184, 76, 84, "#FBF8F0", -3], [934, 178, 70, 104, "#F6C9B8", 3], [756, 298, 110, 72, "#FBF8F0", -2], [888, 300, 100, 70, "#F2D98A", 2]] : [[736, 184, 82, 104, "#FBF8F0", -3], [840, 178, 74, 92, "#F2D98A", 2], [930, 190, 70, 96, "#FBF8F0", 4], [762, 300, 96, 70, "#BFDDE6", 2], [884, 296, 104, 74, "#FBF8F0", -2]]).map(([x, yy, w, h, f, r]) => `<g transform="rotate(${r} ${x + w / 2} ${yy + h / 2})">${rect(x, yy, w, h, f, 3)}${[0, 1, 2].map((i) => rect(x + 12, yy + 24 + i * 16, w - 24 - i * 8, 5, "rgba(0,0,0,.2)", 2)).join("")}${circ(x + w / 2, yy + 8, 6, "#C8343B")}</g>`).join(""); };
  const stamps = (x, y) => [0, 1].map((i) => `<g transform="translate(${x + i * 58} ${y})">${rect(-22, -20, 44, 20, i ? "#2E5C4E" : "#3A3B40", 5)}${rect(-8, -50, 16, 34, "#A8763F", 5)}${circ(0, -58, 17, "#C08A4A")}</g>`).join("");
  const pen = `<g transform="rotate(-24 860 1376)">${rect(800, 1370, 112, 11, "#3F6FB0", 5)}</g>`;
  W.SET.salter = ({ y }) => { const N = y === 26, sl = N ? L.salter26 : L.salter; return [
    wall(officeWall(y) + clockG("ck" + y, 520, 268, 74, "#3A3B40") + calendar(N ? 575 : 592, N ? 470 : 420, "20" + y, "#C8343B")),
    fig("sal" + y, sl, AX), ...(N ? [fig("t30", L.t30, BX), fig("t30n", L.t30n, BX)] : [fig("t20", L.t20, BX)]),
    counter("#DDC8A2", "#A8763F", "#BFA77E", stamps(66, 1352) + papers(904, 1366, 128, 4) + pen + (N ? booklet(540, 1330) : "")), panels(300, "#CDB68D"),
    hand("salR" + y, sl.shirt, S.a), hand("tL" + y, L.t20.shirt, S.a), hand("tR" + y, L.t20.shirt, S.a), ...(N ? [hand("puArm", L.salter26.shirt, S.a), hand("fist", L.t30.shirt, S.a), hand("nL", L.t30n.shirt, S.a), hand("nR", L.t30n.shirt, S.a)] : []),
  ]; };
  /* a second before each flash: he sits in front of the white screen, the clerk is at the camera (its desk is above the photo) */
  const SCR = { x0: 326, y0: 330, x1: 1010, y1: 1660 };
  W.SET.live = ({ y }) => [wall(officeWall(y) + clockG("ckL" + y, 520, 268, 74, "#3A3B40")), { Z: 1000, html: svgAt(0, 200, 1080, 1720, rect(SCR.x0 - 16, SCR.y0 - 40, SCR.x1 - SCR.x0 + 32, 44, "#6A6F75", 12) + rect(SCR.x0 - 10, SCR.y0 - 4, SCR.x1 - SCR.x0 + 20, SCR.y1 - SCR.y0, "rgba(0,0,0,.10)")) }];
  W.SET.desk = ({ y }) => { const sl = y === 26 ? L.salter26 : L.salter; return [{ Z: 1000, html: P2.el("salL" + y, sl, 150, 1590) },
    { Z: 1000, html: svgAt(-100, 1000, 1280, 1000, rect(-100, 1500, 1280, 44, "#A8763F") + rect(-100, 1500, 1280, 8, "rgba(255,255,255,.25)") + rect(-100, 1544, 1280, 500, "#BFA77E") + rect(-100, 1544, 1280, 14, "rgba(0,0,0,.16)") + stamps(470, 1500) + papers(560, 1488, 150, 4)
      + line("M880 1420 L820 1500 M880 1420 L940 1500 M880 1420 V1500", "#3A3B40", 13) + rect(858, 1390, 44, 40, "#3A3B40", 6) + rect(772, 1252, 216, 146, "#24262A", 20) + rect(838, 1222, 84, 40, "#24262A", 10) + rect(796, 1274, 132, 100, "#8FB2BE", 8) + circ(862, 1312, 22, "#F2C6A0") + path("M828 1374 Q832 1340 862 1340 Q892 1340 896 1374Z", y === 26 ? L.t30n.shirt : "#D9563F") + path("M839 1312 Q838 1288 862 1286 Q886 1288 884 1302 L862 1300Z", "#33241B") + circ(956, 1300, 11, "#C8343B") + circ(956, 1340, 14, "#4A4D53") + rect(784, 1238, 34, 16, "#C8343B", 6)) },
    hand("salLr" + y, sl.shirt, S.a)]; };

  /* ================= 2018: the bank ================= */
  W.SET.bank = () => [
    wall(rect(-1300, -400, 3700, 2500, "#A9C6D6") + Array.from({ length: 14 }, (_, i) => rect(-1300 + i * 270, -400, 8, 1400, "#98B8CA")).join("") + rect(-1300, 980, 3700, 1100, "#7FA3B8") + rect(-1300, 970, 3700, 14, "#6A90A6")
      + rect(24, 150, 380, 124, "#1F4E79", 14) + txt(238, 236, 70, "#FBF8F0", "BANKA", 'letter-spacing="2"') + circ(76, 212, 25, GOLD) + rect(66, 202, 20, 20, "#1F4E79", 2)
      + rect(690, 150, 330, 230, "#FBF8F0", 12) + rect(690, 150, 330, 52, "#1F4E79", 12) + rect(690, 184, 330, 18, "#1F4E79") + txt(855, 189, 32, "#FBF8F0", "ŠALTERI") + ["UPLATE", "ISPLATE", "KREDITI"].map((q, i) => txt(716, 252 + i * 50, 32, INK, q, 'style="text-anchor:start"') + rect(946, 223 + i * 50, 52, 38, "#1F4E79", 8) + txt(972, 253 + i * 50, 30, "#FBF8F0", String(i + 1))).join("")
      + calendar(547, 86, "2018", "#1F4E79")),
    fig("bk2", L.banka2, 455), fig("bk", L.banka, AX), fig("t22", L.t22, BX),
    counter("#C9CED3", "#8E979D", "#5F7F92", rect(28, 1290, 122, 84, "#3A3B40", 10) + rect(38, 1300, 102, 34, "#9FD0B8", 4) + [0, 1, 2, 3].map((i) => rect(40 + i * 26, 1344, 20, 9, "#8E979D", 2) + rect(40 + i * 26, 1358, 20, 9, "#8E979D", 2)).join("") + [0, 1, 2, 3].map((i) => rect(900, 1360 - i * 13, 120, 12, i % 2 ? "#7FB08A" : "#93C29D", 3)).join("") + rect(944, 1320, 30, 53, "#FBF8F0")), panels(360, "#6C8DA0"),
    hand("bkR", L.banka.shirt, S.a), hand("t22L", L.t22.shirt, S.a), hand("t22R", L.t22.shirt, S.a),
  ];

  /* ================= 2021: the hotel, the copier behind the reception ================= */
  const keyrack = () => { let s = rect(676, 140, 360, 262, "#6B4426", 12) + rect(690, 154, 332, 234, "#8A5A34", 6); for (let r = 0; r < 2; r++) for (let q = 0; q < 4; q++) { const x = 732 + q * 82, y = 182 + r * 112; s += rect(x - 32, y - 16, 64, 98, "#7A4E2C", 5) + circ(x, y, 6, GOLD); if ((r * 4 + q) % 3 !== 1) s += line(`M${x} ${y + 6} V${y + 24}`, GOLD, 4) + rect(x - 14, y + 22, 28, 44, ["#C8343B", "#E0A93A", "#2E7A78"][(r + q) % 3], 6) + txt(x, y + 52, 18, "#fff", `${r + 1}0${q + 1}`); } return s; };
  const lamp = (x) => rect(x - 6, 330, 12, 60, GOLD, 4) + path(`M${x - 44} 334 L${x - 28} 262 H${x + 28} L${x + 44} 334Z`, "#FBE7BE") + rect(x - 46, 328, 92, 9, "#E3C68C", 4);
  /* one copy of THE PHOTO: the same drawing, black and white, on a sheet of paper; its place is the sheet's centre */
  const CPW = 216, CPH = 270, cpk = 194 / PH.w;
  const copy = (i) => `<div id="cp${i}" style="position:absolute;left:${-CPW / 2}px;top:${-CPH / 2}px;width:${CPW}px;height:${CPH}px;display:none;background:#FFFFFF;border-radius:3px;box-shadow:0 0 0 2px rgba(40,30,20,.28),0 5px 12px rgba(40,30,20,.26)"><div style="position:absolute;left:11px;top:10px;width:194px;height:250px;overflow:hidden;filter:grayscale(1) contrast(1.15)"><div style="position:absolute;left:0;top:0;transform-origin:0 0;transform:scale(${cpk}) translate(${-PX0}px,${-PY0}px)">${svgAt(0, 0, 1080, 1920, rect(0, 0, 1080, 1920, "#E6EAEC"))}${P2.el("cpF" + i, L.t20, PH.x, 1034 + 326 * 2.7)}</div></div>${i === 3 ? `<div id="cpSh3" style="position:absolute;left:0;top:0;width:100%;height:100%;background:#2A2430;opacity:0"></div>` : ""}</div>`;
  const CK = 0.68, PKX = 130, PKY = 972, PKW = 86, PKH = 96;   // the second copy's size in his hands · his chest pocket: middle of the mouth, width, height
  const pocket = g("recPk", path(`M${PKX - PKW / 2} ${PKY} H${PKX + PKW / 2} V${PKY + PKH - 16} L${PKX} ${PKY + PKH} L${PKX - PKW / 2} ${PKY + PKH - 16}Z`, "#7D4557", 'stroke="#35161F" stroke-width="4" stroke-linejoin="round"') + rect(PKX - PKW / 2 - 3, PKY - 2, PKW + 6, 15, "#35161F", 4) + line(`M${PKX - PKW / 2 + 8} ${PKY + 23} H${PKX + PKW / 2 - 8}`, "rgba(255,255,255,.4)", 3));
  W.SET.hotel = () => [
    wall(rect(-1300, -400, 3700, 2500, "#D8B07E") + Array.from({ length: 44 }, (_, i) => rect(-1300 + i * 86, -400, 40, 1380, "#D1A772")).join("") + rect(-1300, 980, 3700, 1100, "#7A4E2C") + rect(-1300, 966, 3700, 18, "#5E3A20")
      + rect(24, 150, 386, 116, "#5B2E3C", 14) + txt(217, 230, 64, GOLD, "RECEPCIJA", 'letter-spacing="0"') + lamp(60) + lamp(376) + keyrack() + calendar(547, 86, "2021", "#5B2E3C")),
    { Z: 1000, html: svgAt(300, 300, 520, 900, g("cpGlow", path("M392 560 L300 330 H780 L688 560Z", "#E9FFF4")) + rect(372, 566, 336, 30, "#3A3B40", 10) + rect(384, 552, 312, 16, "#BFD9D0", 5) + g("cpBar", rect(-34, 546, 68, 24, "#F4FFFA", 10)) + rect(360, 592, 360, 420, "#E9E6DF", 16) + rect(360, 592, 360, 60, "#C9CED3", 16) + rect(384, 610, 90, 24, "#3A3B40", 6) + circ(504, 622, 11, "#5E8F4A") + circ(536, 622, 11, "#C8343B")) },
    fig("rec", L.recep, AX), { Z: 1000, html: svgAt(0, 800, 300, 400, pocket) }, fig("t25", L.t25, BX),
    counter("#EFE9DF", "#C9A25A", "#5E3A20", line("M-1200 1300 L-820 1330 L-500 1296 L-140 1352 L210 1300 L560 1340 L800 1312 L1090 1350 L1500 1296 L2300 1340 M-700 1390 L-300 1366 L240 1394 L700 1376 L1200 1396", "#DCD2C3", 5)
      + ell(92, 1370, 62, 11, "#B98A3C") + path("M36 1366 Q38 1312 92 1310 Q146 1312 148 1366Z", GOLD) + rect(86, 1296, 12, 16, "#B98A3C", 4) + circ(92, 1294, 9, "#B98A3C") + rect(866, 1348, 156, 26, "#5B2E3C", 5) + rect(872, 1366, 146, 7, "#FBF8F0") + `<g transform="rotate(-9 950 1340)">${rect(884, 1332, 128, 13, "#2B2B33", 6)}${rect(884, 1332, 22, 13, GOLD, 6)}</g>`), panels(330, "#6E4728"),
    hand("recR", L.recep.shirt, S.b), hand("recL", L.recep.shirt, S.b),
    { Z: 1000, html: copy(1) + `<div id="cpIn" style="position:absolute;left:0;top:0;width:1080px;height:1920px">${copy(2)}${copy(3)}</div>` + svgAt(-200, 200, 900, 1300, g("recH", circ(0, 0, 13.5 * SC, S.b)) + g("recLH", circ(0, 0, 13.5 * SC, S.b))) },   /* the arm goes behind the sheet, the hand on it */
    hand("t25L", L.t25.shirt, S.a), hand("t25R", L.t25.shirt, S.a),
  ];

  /* ================= 2024: the wedding ================= */
  const GS = [[60, 0.0], [330, 1.3], [700, 2.1], [1010, 3.4]];
  const flower = (x, y, r, col) => [0, 1, 2, 3, 4].map((i) => circ(x + r * 0.62 * Math.cos(i * 1.257 - 1.57), y + r * 0.62 * sin(i * 1.257 - 1.57), r * 0.52, col)).join("") + circ(x, y, r * 0.34, GOLD);
  W.SET.wed = () => [
    wall(rect(-1300, -400, 3700, 2500, "#F0D9CC") + Array.from({ length: 19 }, (_, i) => path(`M${-1300 + i * 200} -400 H${-1160 + i * 200} Q${-1180 + i * 200} 400 ${-1150 + i * 200} 980 H${-1290 + i * 200} Q${-1310 + i * 200} 300 ${-1300 + i * 200} -400Z`, "#E9CDBF")).join("") + rect(-1300, 980, 3700, 1100, "#C99F8B")
      + path("M-1300 40 Q-1000 190 -700 40 Q-400 190 -100 40 Q200 190 500 40 Q800 190 1100 40 Q1400 190 1700 40 Q2000 190 2400 40", "none", 'stroke="#6E9A6A" stroke-width="22" stroke-linecap="round"') + Array.from({ length: 24 }, (_, i) => flower(-1260 + i * 150, 60 + 58 * Math.abs(sin((i * 150 + 40) / 300 * PI)), 27, i % 2 ? "#F7F3E8" : "#E58D8D")).join("")
      + rect(330, 98, 420, 150, "#FBF8F0", 16) + rect(340, 108, 400, 130, "#FBF8F0", 12, 'stroke="#E7C266" stroke-width="5"') + txt(540, 166, 48, "#8C4A5E", "TARIK + LEJLA", 'letter-spacing="-1"') + txt(540, 222, 46, INK, "2024")),
    { Z: 1000, html: GS.map(([x], i) => P2.el("gs" + i, L.guests[i], x, 1120)).join("") },
    fig("mat", L.mat, 170), { Z: 1000, html: P2.el("lejB", L.lejB, 555, 1288) }, fig("t28", L.t28, 900),
    counter("#FBF8F0", "#E9E2D4", "#F4EFE4", Array.from({ length: 30 }, (_, i) => path(`M${-1300 + i * 124} ${CF} q62 44 124 0Z`, "#E9E2D4")).join("") + rect(46, 1296, 200, 74, "#5B2E3C", 8) + rect(54, 1290, 184, 72, "#FBF8F0", 5) + rect(144, 1290, 4, 72, "#D8D0C0") + [0, 1, 2].map((i) => rect(68, 1306 + i * 16, 62, 5, "#BDB4A2", 2) + rect(160, 1306 + i * 16, 62, 5, "#BDB4A2", 2)).join("") + rect(918, 1286, 60, 92, "#CFE3E6", 10) + [[925, 1262], [948, 1238], [974, 1264]].map(([x, y], i) => flower(x, y, 30, ["#E58D8D", "#F7F3E8", "#E9B24A"][i])).join("")), panels(400, "#EDE6D8"),
    hand("matR", L.mat.shirt, S.a), hand("t28L", L.t28.shirt, S.a), hand("t28R", L.t28.shirt, S.a), hand("lejA", S.a, S.a, 22 * 2.1),
  ];

  /* ================= the seams: real objects, floor to ceiling, centred on x 0 ================= */
  const H1 = 190, H2 = 260, H3 = 210, H4 = 74;
  const frameG = (a, b) => rect(-H4, -400, 2 * H4, 2700, a) + rect(-H4 + 16, -400, 10, 2700, b) + rect(H4 - 26, -400, 10, 2700, b) + rect(-14, -400, 28, 2700, b);
  W.SET.seams = () => {
    let sh = rect(-H1, -200, 2 * H1, 2200, "#B9C0B4"); for (let x = -H1 + 30; x < H1 - 30; x += 40) sh += rect(x, -200, 9, 2200, "#939C8F") + rect(x + 9, -200, 9, 2200, "#D3D9CE");
    sh += rect(-H1, -200, 30, 2200, "#5E6A62") + rect(H1 - 30, -200, 30, 2200, "#5E6A62") + rect(-H1 + 6, -200, 6, 2200, "rgba(255,255,255,.25)") + rect(-H1, -200, 2 * H1, 260, "#5E6A62") + rect(-H1 + 3, 560, 24, 190, "#2F3A34", 12) + rect(-H1, 1760, 2 * H1, 50, "#5E6A62");
    const door = rect(-H2, -200, 2 * H2, 450, "#6B4426") + rect(-H2, 236, 2 * H2, 22, GOLD) + txt(0, 170, 104, GOLD, "HOTEL", 'letter-spacing="6"') + g("leaves", "") + rect(-13, 250, 26, 1700, "#B98A3C") + rect(-13, 250, 9, 1700, GOLD) + rect(-H2, 250, 26, 1700, "#8A5A34") + rect(H2 - 26, 250, 26, 1700, "#8A5A34") + rect(-H2, 250, 8, 1700, GOLD) + rect(H2 - 8, 250, 8, 1700, GOLD);
    const light = `<defs><linearGradient id="lgt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#DFFFF0" stop-opacity="0"/><stop offset=".3" stop-color="#E9FFF5" stop-opacity=".85"/><stop offset=".45" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#E9FFF5" stop-opacity=".85"/><stop offset="1" stop-color="#DFFFF0" stop-opacity="0"/></linearGradient></defs>` + rect(-H3, -200, 2 * H3, 2200, "url(#lgt)");
    return [{ Z: 1000, html: svgAt(-400, -400, 1900, 2700, g("seamA", sh) + g("seamB", door) + g("seamC", light) + g("seamD", frameG("#A8763F", "#8A5A34")) + g("seamE", frameG("#FBF8F0", "#D5DBDA")) + g("seamF", frameG("#3A3B40", "#26272B"))) }];
  };
  const leaves = (a) => { const q = [0, 1, 2, 3].map((i) => a + i * PI / 2).sort((x, y) => sin(x) - sin(y)); return q.map((r) => { const x = (H2 - 34) * Math.cos(r), d = sin(r) * 26, w = Math.abs(x), n = sin(r) > 0 ? 0.34 : 0.2; return `<path d="M0 270 L${f1(x)} ${f1(270 + d)} V${f1(1926 + d)} L0 1926Z" fill="rgba(222,240,244,${n})"/>` + line(`M${f1(x * 0.35)} 330 L${f1(x * 0.12)} 700`, "rgba(255,255,255,.35)", 9) + rect(x - 9, 270 + d, 18, 1656, sin(r) > 0 ? "#D9B25E" : "#A97F38", 4) + (w > 60 ? line(`M0 1110 L${f1(x)} ${f1(1110 + d)}`, "#C49A48", 14) : ""); }).join(""); };

  /* ================= THE PHOTO (old: s "", new: s "N"): the clip is the only thing that changes, and only until the border has closed ================= */
  const FS = 2.7, FHY = 1034, HOLE = [PX0 + 38, 1142];
  W.SET.photo = ({ s, look }) => [{ Z: 1000, html: `<div id="phAll${s}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:${PH.x}px ${PY}px"><div id="phShadow${s}">${svgAt(0, 600, 1080, 900, ell(PH.x, PY0 + PH.h + PH.border + 4, PH.w / 2 + 40, 15, "rgba(40,30,20,.26)"))}</div><div id="phCard${s}" style="position:absolute;background:#FFFFFF;border-radius:6px;box-shadow:0 10px 26px rgba(30,25,20,.28)"></div><div id="phClip${s}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden">${svgAt(0, 0, 1080, 1920, rect(0, 0, 1080, 1920, "#DFE8EC"))}${P2.el("tPh" + s, look, PH.x, FHY + 326 * FS)}</div>${s ? "" : svgAt(0, 0, 1080, 1920, `<g id="hole" opacity="0">${circ(HOLE[0], HOLE[1], 19, "#C9B48C")}${path(`M${HOLE[0] - 19} ${HOLE[1]} a19 19 0 0 1 38 0 a19 15 0 0 0 -38 0Z`, "rgba(60,40,20,.4)")}</g>`)}</div>` }];
  /* the hole punch: a pair of pliers in the clerk's hand; its jaws stay outside the photo until the click */
  W.SET.punch = () => [{ Z: 1000, html: svgAt(-300, 700, 1200, 700, `<g id="puT">${g("puU", path("M-190 -34 Q-120 -46 -70 -26 L18 -20 Q30 -18 30 -6 L28 2 H-60 L-190 -8Z", "#8E979D") + rect(-6, -34, 26, 18, "#5E676D", 5))}${path("M-190 34 Q-120 44 -70 26 L22 20 Q32 18 30 8 H-60 L-190 10Z", "#6F787E")}${circ(-62, 2, 13, "#3A3B40")}</g>` + `<g id="puH">${circ(0, 0, 33, S.a)}</g>`) }];

  /* ================= the airport ================= */
  const AS = 2.7, AH = 805, AF = AH + 326 * AS, PX = 225, TX = 822, DT = 1392;
  const PP = { w: 252, h: 348 };
  const passport = (id, look) => `<div id="pp${id}" style="position:absolute;left:0;top:0;width:0;height:0">
      <div id="ppA${id}">${svgAt(-150, -200, 300, 400, rect(-PP.w / 2 + 5, -PP.h / 2 + 7, PP.w, PP.h, "rgba(20,20,30,.2)", 16) + rect(-PP.w / 2, -PP.h / 2, PP.w, PP.h, "#1F3157", 16) + rect(-PP.w / 2, -PP.h / 2, 14, PP.h, "#17264A", 7) + circ(0, -34, 50, "none", 'stroke="#E7C266" stroke-width="5"') + ell(0, -34, 21, 50, "none", 'stroke="#E7C266" stroke-width="4"') + line("M-50 -34 H50 M-43 -60 H43 M-43 -8 H43", GOLD, 4) + txt(4, 84, 46, GOLD, "PASOŠ", 'letter-spacing="3"') + rect(-22, 112, 44, 28, "none", 7, 'stroke="#E7C266" stroke-width="4"') + circ(0, 126, 6, GOLD))}</div>
      <div id="ppB${id}">${svgAt(-150, -200, 300, 400, rect(-PP.w / 2 + 5, -PP.h / 2 + 7, PP.w, PP.h, "rgba(20,20,30,.2)", 16) + rect(-PP.w / 2, -PP.h / 2, PP.w, PP.h, "#1F3157", 16) + rect(-PP.w / 2 + 8, -PP.h / 2 + 8, PP.w - 16, PP.h - 16, "#F4EEDF", 9) + [0, 1, 2, 3, 4].map((i) => line(`M-118 ${-140 + i * 70} Q-50 ${-170 + i * 70} 0 ${-140 + i * 70} T118 ${-140 + i * 70}`, "#E7DDC6", 4)).join("") + rect(-94, -157, 188, 240, "#fff", 4) + rect(-98, 98, 120, 11, "#A79F8C", 4) + rect(-98, 116, 84, 9, "#C4BCA8", 4) + rect(-104, 136, 208, 9, "#7E786A", 2) + rect(-104, 150, 208, 9, "#7E786A", 2))}
        <div style="position:absolute;left:-88px;top:-151px;width:176px;height:228px;overflow:hidden;background:#DFE8EC"><div style="position:absolute;left:0;top:0;width:0;height:0">${P2.el("ppF" + id, look, 88, 104 + 326 * 1.08)}</div></div></div></div>`;
  const plane = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${path("M-150 0 Q-150 -26 -110 -28 H96 Q142 -26 160 -4 Q150 16 100 18 H-110 Q-146 18 -150 0Z", "#FBF8F0")}${path("M-148 -10 L-176 -74 H-138 L-104 -26Z", "#C8343B")}${path("M-10 6 L-66 66 H-36 L52 8Z", "#C9CED3")}${[0, 1, 2, 3, 4, 5].map((i) => rect(-80 + i * 26, -14, 13, 12, "#6A90A6", 4)).join("")}${path("M118 -18 Q138 -16 146 -8 H116Z", "#3A4C59")}</g>`;
  W.SET.air = ({ y }) => { const N = y === 2, po = N ? L.pol26 : L.pol, ta = N ? L.t31 : L.t21; return [
    { Z: 1180, html: svgAt(-900, -500, 2900, 2900, rect(-900, -500, 2900, 2900, "#D9E1E6") + rect(-900, 1250, 2900, 1100, "#B7C3CB")
      + rect(-300, 470, 1700, 620, "#6F8797", 10) + [0, 1, 2, 3].map((i) => rect(-286 + i * 424, 484, 408, 592, N ? "#F6D9B8" : "#BFE1F0") + rect(-286 + i * 424, 940, 408, 136, "#A9B4AE") + path(`M${-286 + i * 424} 700 l120 -216 h80 l-200 360Z`, "rgba(255,255,255,.28)")).join("") + (N ? plane(560, 690, 0.95) : plane(520, 700, 0.95))
      + rect(-20, 190, 700, 128, "#1F4E79", 14) + txt(330, 274, 58, "#FBF8F0", "PASOŠKA KONTROLA", 'letter-spacing="-1.5"') + rect(740, 190, 340, 200, "#1B1D22", 12) + [0, 1, 2].map((r) => rect(762, 214 + r * 54, 180, 26, r === 1 ? "#E0A93A" : "#5C6570", 4) + rect(964, 214 + r * 54, 92, 26, "#5C6570", 4)).join("")) },
    ...(N ? [{ Z: 1000, html: P2.el("lejS", L.lej, 988, AH + 50 + 326 * 2.15) }] : []),
    { Z: 1000, html: P2.el("tar" + y, ta, N ? TX - 58 : TX, AF) }, { Z: 1000, html: P2.el("pol" + y, po, PX, AF) },
    { Z: 1000, html: svgAt(-900, 1300, 2900, 1000, rect(-900, DT, 2900, 84, "#E6E9EB") + rect(-900, DT, 2900, 8, "rgba(255,255,255,.7)") + rect(-900, DT + 84, 2900, 26, "#8E979D") + rect(-900, DT + 110, 2900, 900, "#1F4E79") + rect(-900, DT + 110, 2900, 16, "rgba(0,0,0,.2)") + rect(-900, DT + 190, 2900, 18, "#E7C266") + rect(690, DT + 24, 250, 34, "#C9CED3", 8)) },
    ...(N ? [{ Z: 1000, html: svgAt(-300, 600, 1500, 1100, zArm("poR" + y, po.shirt, S.b, 27 * AS)) }] : []),   /* years later the page stays open: the arm behind it, the hand on it, so the sleeve never covers the photo */
    { Z: 1000, html: passport(y, N ? L.t30n : L.t20) },
    { Z: 1000, html: svgAt(-300, 600, 1500, 1100, (N ? g("poH", circ(0, 0, 13.5 * AS, S.b)) : zArm("poR" + y, po.shirt, S.b, 27 * AS)) + g("st" + y, rect(-40, -26, 80, 26, "#3A3B40", 6) + rect(-13, -84, 26, 62, "#A8763F", 8) + circ(0, -96, 28, "#C08A4A")) + zArm("poL" + y, po.shirt, S.b, 27 * AS)) },
  ]; };

  /* ================= the bathroom: 2016 and renovated ================= */
  const BS = 2.9, BH = 905, BF = BH + 326 * BS, B16 = 560, B26 = 680;
  const scissors = (id) => `<g id="${id}"><g id="${id}a">${path("M-7 6 L-3 -112 L6 -96 L9 6Z", CHROME)}${circ(-15, 40, 21, "none", 'stroke="#C8343B" stroke-width="11"')}${line("M-2 4 L-10 20", "#C8343B", 11)}</g><g id="${id}b">${path("M7 6 L3 -112 L-6 -96 L-9 6Z", CHROME2)}${circ(17, 40, 21, "none", 'stroke="#C8343B" stroke-width="11"')}${line("M2 4 L10 20", "#C8343B", 11)}</g>${circ(0, 0, 6, "#5E676D")}</g>`;
  const openS = (id, a) => { setT(id + "a", `rotate(${f1(-a)})`); setT(id + "b", `rotate(${f1(a)})`); };
  const tiles = (col, ln, x0 = -900, x1 = 2000, y0 = -500, y1 = 2300, s = 118) => { let q = rect(x0, y0, x1 - x0, y1 - y0, col); for (let x = x0; x < x1; x += s) q += rect(x, y0, 5, y1 - y0, ln); for (let y = y0; y < y1; y += s) q += rect(x0, y, x1 - x0, 5, ln); return q; };
  W.SET.bath = ({ y }) => { const N = y === 26; return [
    { Z: 1180, html: svgAt(-900, -500, 2900, 2900, N
      ? tiles("#E8EEEC", "#D3DCD9") + rect(-900, 1330, 2900, 1000, "#5E8A81") + rect(-900, 1320, 2900, 14, "#4A7068")
        + rect(-40, 330, 420, 1700, "#D5DBDA", 8) + rect(-14, 356, 368, 1700, "#8C6A4A", 4) + rect(20, 400, 300, 560, "#9C7853", 6) + rect(20, 1010, 300, 700, "#9C7853", 6)
        + rect(800, 420, 330, 18, "#8C6A4A", 6) + rect(830, 330, 46, 90, "#5E8A81", 10) + rect(890, 350, 40, 70, "#FBF8F0", 8) + rect(944, 318, 34, 102, "#D9A53A", 8) + path("M1050 420 q-46 -60 -30 -110 q22 30 30 60 q6 -50 34 -74 q10 60 -8 124Z", "#4E8A5E") + rect(1024, 392, 56, 30, "#C98F5E", 6)
      : tiles("#EBC9B4", "#DDB59D") + rect(-900, 1330, 2900, 1000, "#C98F7A") + rect(-900, 1318, 2900, 16, "#B47A66") + [0, 1, 2, 3, 4].map((i) => flower(-120 + i * 354, 1240, 32, "#C8675A")).join("")
        + rect(-60, 330, 400, 1700, "#A8763F", 8) + rect(-34, 356, 348, 1700, "#C79A66", 4) + rect(0, 400, 280, 560, "#BA8C58", 6) + rect(0, 1010, 280, 700, "#BA8C58", 6) + circ(290, 1030, 17, GOLD)
        + rect(820, 470, 300, 16, CHROME2, 8) + path("M850 480 H1080 V900 Q964 926 850 900Z", "#4C7FC9") + path("M850 800 H1080 V836 H850Z", "#FBF8F0")) },
    ...(N ? [{ Z: 1000, html: P2.el("lejT", L.lej, 235, 1010 + 326 * 2.5) }, { Z: 1000, html: P2.el("tB26", L.t30, B26, BF) }] : [{ Z: 1000, html: ["a", "b", "c", "d"].map((k) => P2.el("tB" + k, L["t20" + k], B16, BF)).join("") }, { Z: 1000, html: svgAt(-300, 300, 1700, 1500, zArm("bL", L.t20.shirt, S.a, 27 * BS) + g("bPh", rect(-29, -102, 58, 203, "#141414", 20))) }]),
    { Z: 1000, html: svgAt(-300, 1200, 2300, 1100, N
      ? rect(-300, 1452, 2300, 60, "#C79A66") + rect(-300, 1452, 2300, 8, "rgba(255,255,255,.35)") + rect(-300, 1512, 2300, 700, "#8C6A4A") + ell(620, 1452, 270, 40, "#FFFFFF") + ell(620, 1450, 236, 27, "#D3DCD9") + path("M350 1456 Q370 1580 620 1586 Q870 1580 890 1456Z", "#FFFFFF") + rect(900, 1330, 18, 126, "#26272B", 6) + rect(780, 1330, 138, 18, "#26272B", 8)
      : rect(-300, 1452, 1700, 62, "#E9DCCB") + rect(-300, 1452, 1700, 8, "rgba(255,255,255,.5)") + rect(-300, 1514, 1700, 900, "#A8763F") + rect(-300, 1514, 1700, 14, "rgba(0,0,0,.16)") + [0, 1, 2, 3].map((i) => rect(-190 + i * 370, 1610, 340, 420, "#BA8C58", 8)).join("") + ell(600, 1462, 330, 46, "#FBF8F0") + ell(600, 1460, 290, 32, "#D9E1E0") + ell(600, 1474, 26, 7, "#8E979D") + path("M270 1466 Q292 1600 600 1606 Q908 1600 930 1466 Q800 1508 600 1508 Q400 1508 270 1466Z", "#FBF8F0")) },
    { Z: 1000, html: svgAt(-300, 300, 1700, 1500, (N ? "" : rect(150, 640, 6, 10, "none")) + (N ? zArm("bT", L.t30.shirt, S.a, 27 * BS) + zArm("lA", L.lej.shirt, S.a, 27 * 2.5) + scissors("sc26") + `<g id="lH">${circ(0, 0, 32, S.a)}</g>` : Array.from({ length: 21 }, (_, i) => rect(-13, -3, 26, 6, i % 3 ? "#33241B" : "#4A3527", 3, `id="hr${i}"`)).join("") + zArm("bR", L.t20.shirt, S.a, 27 * BS) + scissors("sc16") + `<g id="bH">${circ(0, 0, 38, S.a)}</g>` + g("clump", path("M-52 10 Q-60 -26 -20 -30 Q6 -52 34 -26 Q66 -18 52 16 Q22 36 -12 24 Q-42 34 -52 10Z", "#33241B") + line("M-30 -8 Q-8 -22 14 -8 M-8 12 Q14 0 34 8", "rgba(255,255,255,.22)", 6)))) },
    /* the note is stuck to the mirror, and the mirror is the glass we look through */
    ...(N ? [] : [{ Z: 1000, html: svgAt(0, 500, 500, 500, `<g transform="rotate(-4 178 690)">${rect(44, 612, 280, 168, "rgba(0,0,0,.16)", 6)}${rect(38, 604, 280, 168, "#F7E08A", 6)}${txt(178, 676, 58, INK, "PASOŠ", 'letter-spacing="-1"')}${txt(178, 738, 45, "#C8343B", "sutra 8:00", 'letter-spacing="-1"')}${rect(140, 588, 80, 30, "rgba(255,255,255,.7)", 3)}</g>`) }]),
  ]; };

  /* ================= Kenan's shop, evening (the seat geometry of platio-na-maturi) ================= */
  const KF = 640, SIT = 60, KX = 158, KY = 622, YS = KF - 432 + SIT, LEATHER = "#2B2C30", LEATH2 = "#1E1F22";
  const capeD = `M-38 ${YS + 172} Q-92 ${YS + 186} -112 ${YS + 226} Q-146 ${YS + 252} -150 ${YS + 300} L-142 ${YS + 340} Q-100 ${YS + 328} -72 ${YS + 346} Q-36 ${YS + 332} 0 ${YS + 348} Q36 ${YS + 332} 72 ${YS + 346} Q100 ${YS + 328} 142 ${YS + 340} L150 ${YS + 300} Q146 ${YS + 252} 112 ${YS + 226} Q92 ${YS + 186} 38 ${YS + 172} Q0 ${YS + 190} -38 ${YS + 172}Z`;
  W.SET.shop = () => { let w = rect(-2400, -2000, 4800, 2640, "#E6DCCB"); for (let x = -150; x < 1400; x += 34) w += rect(x, -900, 20, 1510, x % 68 ? "#D3BB97" : "#C6AB87");
    w += rect(-2400, 600, 4800, 40, "#C6BBA8") + rect(-130, 4, 376, 72, INK, 16) + txt(58, 54, 41, "#F2EFE6", "BRKO BARBER", 'letter-spacing="2"');
    w += rect(-112, 110, 224, 420, "#2B2C30", 26) + rect(-100, 122, 200, 396, "#BFD0D8", 18) + path("M-60 122 L-20 122 L-100 260 V190Z", "rgba(255,255,255,.4)");
    w += rect(232, 250, 190, 14, "#8E6A45", 5) + rect(250, 182, 30, 68, "#2E7A78", 8) + rect(258, 170, 14, 14, INK, 3) + rect(292, 198, 34, 52, "#C8343B", 8) + rect(338, 176, 26, 74, "#E0A93A", 7);
    w += rect(-470, 90, 260, 420, "#3A3B40", 8) + rect(-456, 104, 232, 392, "#24355C") + [[-446, 230, 80], [-354, 180, 62], [-284, 260, 56]].map(([x, y, q]) => rect(x, y, q, 496 - y, "#172440") + [0, 1, 2, 3].map((r) => [0, 1].map((k) => rect(x + 9 + k * (q / 2 - 2), y + 16 + r * 52, q / 2 - 18, 26, (r * 3 + k + q) % 4 ? "#F2C76A" : "#2C3D66", 3)).join("")).join("")).join("") + circ(-262, 146, 17, "#F7EFD2") + rect(-346, 104, 9, 392, "#3A3B40");
    return [
      { Z: 1000, html: svgAt(-2400, -2000, 4800, 2640, w) }, { Z: 1000, html: svgAt(-2400, 560, 4800, 900, planks(600, 1400, 640, { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58" }) + ell(0, 664, 170, 22, "rgba(60,35,15,.16)")) },
      { Z: 1000, html: P2.el("ken", L.kenan, KX, KY) },
      { Z: 1000, html: svgAt(-200, 100, 600, 700, rect(-128, 378, 256, 216, LEATHER, 44) + rect(-104, 398, 208, 174, LEATH2, 32) + rect(-134, 566, 268, 48, LEATHER, 22) + rect(-166, 494, 42, 104, LEATHER, 18) + rect(124, 494, 42, 104, LEATHER, 18) + rect(-172, 484, 54, 18, CHROME, 9) + rect(118, 484, 54, 18, CHROME, 9) + rect(-28, 614, 56, 40, CHROME, 8) + ell(0, 660, 130, 18, CHROME)) },
      { Z: 1000, html: P2.el("cl", L.t30f, 0, KF) },
      { Z: 1000, html: svgAt(-600, -300, 1300, 1200, [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, 566, 30, 78, L.t30f.pants, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, "#1c1c1c"); }).join("") + zArm("clL", L.t30f.shirt, S.a, 26) + zArm("clR", L.t30f.shirt, S.a, 26) + g("cape", `<path d="${capeD}" fill="#3F6FB0"/><path d="M-40 ${YS + 170} Q0 ${YS + 192} 40 ${YS + 170} L43 ${YS + 187} Q0 ${YS + 209} -43 ${YS + 187}Z" fill="rgba(255,255,255,.38)"/><path d="M-60 ${YS + 230} Q-74 ${YS + 280} -70 ${YS + 336} M60 ${YS + 230} Q74 ${YS + 280} 70 ${YS + 336} M0 ${YS + 240} V${YS + 338}" stroke="rgba(0,0,0,.10)" stroke-width="8" fill="none" stroke-linecap="round"/>`)
        + Array.from({ length: 8 }, (_, i) => rect(-4, -1.2, 8, 2.4, "#33241B", 1, `id="kh${i}"`)).join("") + g("trim", rect(-15, -16, 30, 70, "#2B3036", 11) + rect(-4, 10, 8, 18, "#C8343B", 4) + path("M-17 -14 H17 L14 -32 H-14Z", CHROME) + path("M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8", "none", `stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"`)) + g("brsh", rect(-7, -6, 14, 52, "#8E6A45", 6) + path("M-15 -6 H15 L22 -44 Q0 -54 -22 -44Z", "#F4EFE2") + line("M-9 -10 L-13 -42 M0 -10 V-46 M9 -10 L13 -42", "#DCD3BF", 3)) + zArm("kL", L.kenan.shirt, S.b, 28) + zArm("kR", L.kenan.shirt, S.b, 28)) },
    ]; };

  /* ================= which place is on, and the seams between them ================= */
  const CC = { x: 540, y: 960, z: 0, r: 0, oy: DY }, C1 = { x: 540, y: 960, z: 0, r: 0 }, shopC = cam(58, 385, 2.3);
  const PAN = 465;   // px: he ends at screen x 215, the phone stands to the right of him
  const push = (t) => E(c.naz, c.naz + 0.4, t, e3) * (1 - E(c.back, c.back + 0.34, t, e3));
  const airC = (t) => mixC(C1, cam(528, 930, 1.72), t < c.sB ? push(t) : 0);
  const V = {
    air1: { sets: ["air1"], C: airC }, bath16: { sets: ["bath16"], C: () => C1 }, live16: { sets: ["live16", "photo", "desk16"], C: () => CC, photo: 1 },
    sal16: { sets: ["salter16"], C: () => CC, ph: "photo" }, bank: { sets: ["bank"], C: () => CC, ph: "photo" }, hotel: { sets: ["hotel"], C: () => CC, ph: "photo" }, wed: { sets: ["wed"], C: () => CC, ph: "photo" },
    sal26: { sets: ["salter26"], C: () => CC, ph: "photo", punch: 1 }, bath26: { sets: ["bath26"], C: (t) => mixC(C1, { ...C1, x: 540 + PAN }, E(c.pan, c.pan1, t, e3)) }, shop: { sets: ["shop"], C: () => shopC },
    live26: { sets: ["live26", "photoN", "desk26"], C: () => CC }, sal27: { sets: ["salter26", "photoN"], C: () => CC }, air2: { sets: ["air2"], C: (t) => mixC(C1, cam(515, 934, 1.08), E(c.open2, c.open2 + 0.4, t, e3) * (1 - E(c.down, c.stamp - 0.06, t, e3))) },
  };
  const PL = [["air1", 0], ["bath16", c.sB], ["live16", c.cut1], ["sal16", c.close], ["bank", c.seam1], ["hotel", c.seam2], ["wed", c.seam3], ["sal26", c.seam4], ["bath26", c.sR], ["shop", c.sS], ["live26", c.cut2], ["sal27", c.close2], ["air2", c.slam]];
  const SEAMS = [["air1", "bath16", c.sB, c.sB1, H4, "seamD"], ["sal16", "bank", c.seam1, c.seam1End, H1, "seamA"], ["bank", "hotel", c.seam2, c.seam2End, H2, "seamB"], ["hotel", "wed", c.seam3, c.seam3End, H3, "seamC"], ["wed", "sal26", c.seam4, c.seam4End, H1, "seamA"],
    ["sal26", "bath26", c.sR, c.sR1, H4, "seamE"], ["bath26", "shop", c.sS, c.sS1, H4, "seamF"], ["sal27", "air2", c.slam, c.slam1, H1, "seamA"]].map(([a, b, t0, t1, H, id]) => ({ a, b, t0, t1, H, id }));
  const ease = (x) => { const s = x * x * (3 - 2 * x); return lerp(x, s, 0.85); };
  const moved = (C0, px) => Object.assign({}, C0, { x: C0.x + px * (1000 - C0.z) / 1000 });
  const shot = (t) => {
    const q = SEAMS.find((s) => t >= s.t0 && t < s.t1);
    if (q) { const A = V[q.a], B = V[q.b], W0 = 1080 + 2 * q.H, s = W0 * ease((t - q.t0) / (q.t1 - q.t0)), e = 1080 + q.H - s, x = clamp(e, 0, 1080), v = [];
      if (e > 0) for (const n of A.sets) v.push([n, moved(A.C(t), s), `inset(-200px ${f1(1080 - x)}px -200px 0px)`]);
      if (e < 1080) for (const n of B.sets) v.push([n, moved(B.C(t), s - W0), `inset(-200px 0px -200px ${f1(x)}px)`]);
      v.push(["seams", CC, "none"]); if (A.ph && B.ph) v.push(["photo", CC, "none"]);
      return { s: q.a, C: A.C(t), views: v, seam: q, e }; }
    let n = PL[0][0]; for (const [k, a] of PL) if (t >= a) n = k; const D = V[n], C0 = D.C(t), v = D.sets.map((k) => [k, C0, "none"]);
    if (D.ph && !(n === "sal26" && t > c.drop + 0.75)) v.push(["photo", C0, "none"]); if (D.punch) v.push(["punch", C0, "none"]);
    return { s: n, C: C0, views: v };
  };

  /* ================= poses ================= */
  const AO = { need: 118 * SC, sleeve: 0.35, reach: 345 }, LS1 = { ...AO, sleeve: 0.86 };
  const br = (t, ph = 0) => 1.6 * sin(t * 2.2 + ph), tk = (t, id) => (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) * Math.min(1, (LE(id) - t) * 8) : 0);
  const off = (id) => drawArm(id, [0, 0], [0, 0], 0, { off: 1 });
  const rest = (idL, idR, x, o = AO, dx = 0) => { const a = sho(x, 0), b = sho(x, 1); drawArm(idL, [a[0] + dx, a[1]], [x - 80 + dx, 1262], 0, o); drawArm(idR, [b[0] + dx, b[1]], [x + 126 + dx, 1262], 1, o); };
  function photoPose(s, t, k0) {   // k0 = { close, closed, flash, look }
    const k = E(k0.close, k0.closed, t, eo), a = { ...SCR, y1: 1560 }, on = t >= k0.close;
    const x0 = lerp(a.x0, PX0, k), y0 = lerp(a.y0, PY0, k), x1 = lerp(a.x1, PX0 + PH.w, k), y1 = lerp(a.y1, PY0 + PH.h, k), b = on ? PH.border : 0;
    const cl = byId("phClip" + s), cd = byId("phCard" + s), v = `inset(${f1(y0)}px ${f1(1080 - x1)}px ${f1(1920 - y1)}px ${f1(x0)}px)`;
    if (cl.__v !== v) { cl.style.clipPath = v; cl.__v = v; cd.style.left = f1(x0 - b) + "px"; cd.style.top = f1(y0 - b) + "px"; cd.style.width = f1(x1 - x0 + 2 * b) + "px"; cd.style.height = f1(y1 - y0 + 2 * b) + "px"; }
    const show = on ? "visible" : "hidden"; if (cd.__s !== show) { cd.style.visibility = show; cd.__s = show; }
    const so = String(+sm(k0.closed - 0.08, k0.closed, t).toFixed(2)), se = byId("phShadow" + s); if (se.__o !== so) { se.style.opacity = so; se.__o = so; }
  }
  const css = (id, k, v) => { const e = byId(id); if (e["__" + k] !== v) { e.style[k] = v; e["__" + k] = v; } };
  const desk = (y, press) => (t) => { const k = sm(press - 0.18, press, t); P("salL" + y, { s: FS, bob: br(t), mood: "bored", look: 4, lookY: 3, head: 3 + tk(t, y === 16 ? "l8" : "l21"), noR: 1 }); drawArm("salLr" + y, sho(150, 1, 1590, FS), [lerp(286, 300, k), lerp(1472, 1486, k)], 1, AO); };
  function airPose(y) { return (t) => {
    const N = y === 2, s = AS, f = N ? E(c.open2, c.open2 + 0.28, t, e3) * (1 - E(c.down, c.down + 0.18, t, e3)) : E(c.naz, c.naz + 0.28, t, e3), l0 = N ? "l24" : "l1";
    const low = N ? E(c.down, c.stamp - 0.06, t, e3) : 0, back = N ? 0 : E(c.back, c.back + 0.34, t, e3), big = N ? f : 0;
    /* the passport: held up beside his face → turned to us (2017) / the same turn, held out bigger and dead still, then closed on its way down to the desk (years later) */
    const x = lerp(N ? 508 : 528, 505, low), yy = 1085 + 40 * back + 120 * big * (1 - low) + low * 350, pk = 1 + 0.45 * big, sy = lerp(1, 0.24, low) * pk, r = lerp(-4, 0, low), sx = Math.max(0.04, Math.abs(Math.cos(PI * f))) * pk;
    css("pp" + y, "transform", `translate(${f1(x)}px,${f1(yy)}px) rotate(${f1(r)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`);
    css("ppA" + y, "visibility", f > 0.5 ? "hidden" : "inherit"); css("ppB" + y, "visibility", f > 0.5 ? "inherit" : "hidden");
    P("ppF" + y, { s: 1.08, ...(N ? { mood: "shut", blink: 1 } : { mood: "cringe", wide: 1.12 }), on: f > 0.5 ? undefined : false });
    const up = sm(c.lookUp, c.lookUp + 0.3, t);
    if (!N) { const a = sm(0.32, 0.5, t) * (1 - sm(0.86, 1.0, t));     // the photo → Tarik → the photo
      P("pol1", { s, bob: br(t), mood: t > c.back ? "worry" : "serious", look: t < c.naz ? 6 : lerp(5, 7, up), lookY: t < c.naz ? lerp(6, -1, a) : lerp(7, -2, up), head: lerp(4, 1, Math.max(a, up)) + 1.5 * (tk(t, l0) + tk(t, "l3")), noR: 1, noL: 1 });
      P("tar1", { s, bob: br(t, 1), mood: t < c.naz ? "calm" : "fed", look: t < LS("l2") ? -6 : t < c.back ? 0 : -6, lookY: t > c.naz && t < c.back ? 5 : 0, head: t > c.naz && t < c.back ? 5 : -2 + 1.5 * tk(t, "l2"), blink: inW(t, c.naz, c.naz + 0.12) ? 1 : 0 }); }
    else { const n = sm(c.nod, c.nod + 0.12, t) * (1 - sm(c.nod + 0.2, c.nod + 0.36, t)), a = sm(c.open2 + 0.1, c.open2 + 0.24, t) * (1 - sm(c.quiet, c.quiet + 0.14, t)) + sm(c.peek + 0.02, c.peek + 0.14, t) * (1 - sm(c.nod - 0.16, c.nod - 0.04, t));   // the photo → Tarik → the photo → Tarik
      P("pol2", { s, bob: br(t), mood: t > c.nod ? "pleased" : "serious", look: 6, lookY: t > c.down ? 7 : lerp(-1, 7, a), head: lerp(1, 4, a) + 6 * n + 1.5 * tk(t, l0), headY: 5 * n, noR: 1, noL: 1 });
      const q = sm(c.shut, c.shut + 0.05, t); P("tar2", { s, bob: br(t, 1), mood: "calm", look: -6, lookY: 0, head: -2 + 3 * sm(c.shut, c.shut + 0.4, t), blink: q > 0.5 ? 1 : 0 });
      P("lejS", { s: 2.15, bob: br(t, 2), mood: t > c.stamp ? "done" : "bite", look: t > c.shut + 0.3 ? -6 : -4, lookY: t > c.quiet ? 0 : 5, head: -5, noL: 1 }); }
    const S1 = sho(PX, 1, AF, s), S0 = sho(PX, 0, AF, s), o = { need: 118 * s, sleeve: 0.35, reach: 400, down: 1 };
    const ph = drawArm("poR" + y, S1, [x - 118 * (N ? sx : 1), yy + lerp(96 + 74 * big, -8, low)], 1, o); if (N) at("poH", ph[0], ph[1]);
    const st = N ? kf(t, [[c.down, 150, 1430], [c.stamp - 0.14, 440, 1300], [c.stamp, 500, 1434], [c.stamp + 0.14, 500, 1434], [c.stamp + 0.4, 300, 1420]]) : [150, 1430]; at("st" + y, st[0], st[1] - 10); setO("st" + y, N ? 1 : 0);
    if (N) drawArm("poL" + y, S0, [st[0], st[1] - 100], 0, { ...o, reach: 560 }); else drawArm("poL" + y, S0, [70, DT - 16], 0, o);
  }; }
  /* the hotel copies: the paper goes where the hand takes it. Both come down BEHIND the big photo (never past his face). Sheet 1 is dropped on the counter against the bell.
     Sheet 2 comes out at chest height, is folded once (its right half, copy 3, turns away behind the left half), and his other hand slides it into the chest pocket: a corner with the hair stays out; one pat */
  function copies(t) {
    const OUT = [540, 438], IN = [540, 438 + 280], show = (i, on) => css("cp" + i, "display", on ? "block" : "none"), clip = (i, v) => css("cp" + i, "clipPath", v);
    const place = (i, x, y, r = 0, k = 1, kx = 1) => { show(i, 1); css("cp" + i, "transform", `translate(${f1(x)}px,${f1(y)}px) rotate(${f1(r)}deg) scale(${(k * kx).toFixed(3)},${k.toFixed(3)})`); };
    const face = { s: 2.7, bob: 3, mood: "cringe", look: 0, lookY: 0, wide: 1.12 }; for (const i of [1, 2, 3]) P("cpF" + i, face);
    const out = (i, a) => { const y = lerp(IN[1], OUT[1], E(a, a + 0.24, t, eo)), cut = y + CPH / 2 - 556; place(i, OUT[0], y); clip(i, cut > 0 ? `inset(-30px -30px ${f1(cut)}px -30px)` : "none"); };
    const pb = -br(t) * SC, G = [480, 560];
    /* sheet 2: [t, centre x, centre y, size, tilt]; from the fold on, the centre is the fold line and the slip is the 73 px to its left */
    const X = kf(t, [[c.grab2, ...OUT, 1, 0], [c.grab2 + 0.11, 480, 905, 0.78, 0], [c.chest, 206, 985, CK, 0], [c.fold, 206, 985, CK, 0], [c.folded, 198, 975, CK, 0], [c.slide, PKX + 36, PKY - 86, CK, 0], [c.slid, PKX + 36, PKY + 38, CK, -5]]);
    const fo = E(c.fold, c.folded, t, lin), kx = Math.cos(PI / 2 * fo), half = CPW / 2 * CK, tap = sin(PI * clamp((t - c.pat) / 0.12));
    /* sheet 1 */
    const H = kf(t, [[c.cp1 + 0.08, 330, 1190], [c.grab1 - 0.02, ...G], [c.grab1 + 0.02, ...G], [c.grab1 + 0.12, 440, 1030], [c.let1, 190, 1090], [c.let1 + 0.06, 200, 1080], [c.cp2 + 0.08, 262, 1010], [c.grab2 - 0.02, ...G], [c.grab2, ...G]]);
    const k1 = sm(c.grab1 + 0.02, c.let1, t), d1 = E(c.let1, c.land1, t, (x) => x * x);
    if (t < c.cp1) show(1, 0); else if (t < c.grab1 + 0.02) out(1, c.cp1); else { clip(1, "none"); if (t < c.let1) place(1, H[0] + 60 * (1 - k1), H[1] - 122); else place(1, lerp(190, 152, d1), lerp(968, 1272, d1), -4 * d1); }
    /* sheet 2 */
    const folding = t >= c.fold && t < c.folded; show(3, folding);
    if (t < c.cp2) show(2, 0); else if (t < c.grab2) out(2, c.cp2);
    else { const inP = sm(c.slide, c.slid, t); place(2, X[0], X[1] + pb * inP + 4 * tap, X[3], X[2]); clip(2, t < c.fold ? "none" : "inset(-30px 50% -30px -30px)"); }
    if (folding) { place(3, X[0], X[1], 0, X[2], Math.max(0.02, kx)); clip(3, "inset(-30px -30px -30px 50%)"); css("cpSh3", "opacity", String(+(0.45 * fo).toFixed(2))); }
    css("cpIn", "clipPath", t >= c.slide - 0.02 ? `polygon(-200px -400px, 1280px -400px, 1280px ${f1(PKY + pb)}px, -200px ${f1(PKY + pb)}px)` : "none");   // below its mouth the slip is inside the pocket
    setT("recPk", `translate(0 ${f1(pb)})`);
    /* the hand by the copier: takes the sheet down behind the photo, holds its right edge, turns that half away, goes back */
    const q = sm(c.grab2, c.chest, t), HR = t < c.grab2 ? H : t < c.fold ? [X[0] + lerp(-60, half, q), X[1] + lerp(122, 26, q)] : kf(t, [[c.fold, 206 + half, 1011], [c.fold + 0.08, 258, 1006], [c.folded + 0.1, 370, 1060], [c.slid, 330, 1190]]);
    const h = drawArm("recR", sho(AX, 1), HR, 1, { ...LS1, need: lerp(LS1.need, 150, q) }); at("recH", h[0], h[1]);
    /* the other hand: takes the left edge, slides the slip in beside the pocket, one pat on the pocket, down again */
    const edge = [206 - half - 10, 1005], R0 = [70, 1146], HL = kf(t, [[c.grab2 - 0.02, ...R0], [c.chest, ...edge], [c.fold, ...edge], [c.folded, 198 - half - 12, 985], [c.slide, PKX - 50, PKY - 40], [c.slid, PKX - 54, PKY + 26], [c.pat - 0.05, PKX - 58, PKY + 44], [c.pat, PKX - 6, PKY + 58], [c.pat + 0.05, PKX - 6, PKY + 58], [c.pat + 0.24, ...R0]]);
    const u = sm(c.grab2, c.chest, t) * (1 - sm(c.pat + 0.05, c.pat + 0.24, t)), l = drawArm("recL", [75, 888], [HL[0], HL[1] + pb], 0, { ...LS1, need: lerp(262, 140, u) }); at("recLH", l[0], l[1], 0, 1 - 0.06 * tap);
  }
  const pose = {
    air1: airPose(1), air2: airPose(2),
    bath16: (t) => {
      const st = t < c.snip1 ? "a" : t < c.snip2 ? "b" : t < c.snip3 ? "c" : "d", ear = t < c.grab, fz = t > c.snip3 + 0.04, sci = sm(c.hang, c.hang + 0.12, t) * (1 - sm(c.grab + 0.24, c.grab + 0.4, t));
      /* one deliberate change per phrase: listens, hopeful → steps away with the phone → the note on "ujutro u osam" → "nijedan": the face falls, he turns away → "nema": shoulders down → eyes to the scissors
         [t, step, lean, head, look, lookY, slump] */
      const Q = kf(t, [[c.b1, -34, -1, -3, 3, -4, 0], [c.b1 + 0.34, 62, 3, 4, 7, -3, 0], [c.b2, 62, 3, 4, 7, -3, 0], [c.b2 + 0.32, -46, -3, -6, -9, -4, 0], [c.b3, -46, -3, -6, -9, -4, 0], [c.b3 + 0.36, 44, 2.5, 3, 6, 5, 8], [c.b4, 44, 2.5, 3, 6, 5, 8], [c.b4 + 0.34, 10, 0, 5, 0, 8, 20], [c.b5, 10, 0, 5, 0, 8, 20], [c.b5 + 0.26, 0, -1, -3, -8, 9, 6], [c.hang, 0, -1, -3, -8, 9, 6], [c.hang + 0.16, 0, 0, 0, -8, 9, 0]]);
      const pace = Q[0], chk = Math.max(sm(c.snip1 + 0.12, c.snip1 + 0.24, t) * (1 - sm(c.snip2 - 0.16, c.snip2 - 0.04, t)), sm(c.snip2 + 0.12, c.snip2 + 0.26, t) * (1 - sm(c.snip3 - 0.2, c.snip3 - 0.06, t)));
      const X = B16 + pace; let mood = t < c.b3 + 0.12 ? "surprised" : t < c.b4 + 0.1 ? "worry" : t < c.hang ? "nervous" : t < c.snip3 ? "serious" : "terrified", look = t < c.hang + 0.16 ? Q[3] : 0, lookY = t < c.hang + 0.16 ? Q[4] : 0;
      if (t >= c.hang + 0.16 && sci > 0) { look = -8 * sci; lookY = 9 * sci; } if (t > c.grab + 0.3) { look = 3; lookY = -5; } if (chk > 0.5) { look = 0; lookY = 0; } if (fz) { look = 0; lookY = t < c.eyesUp ? 8 : -9; }
      for (const k of ["a", "b", "c", "d"]) P("tB" + k, { on: st === k, s: BS, x: pace, bob: (fz ? 0 : br(t)) - Q[5], lean: Q[1], mood, look, lookY, blink: [c.b1, c.b2, c.b3 + 0.06, c.b4, c.b5].some((a) => inW(t, a + 0.04, a + 0.14)) ? 1 : 0, wide: fz ? 1.1 : 1, head: fz ? 0 : 6 * chk * (t < c.snip2 ? 1 : -1) + Q[2] + 1.5 * tk(t, "l6") + 1.5 * tk(t, "l7"), ear: ear ? 1 : 0, noR: 1, noL: !ear && t < c.grab + 0.26 ? 1 : 0, armL: 4 });
      { const on = !ear && t < c.grab + 0.26, q = E(c.grab - 0.02, c.grab + 0.26, t, e3), h = [lerp(337, 400, q) + pace, lerp(951, 1560, q)]; drawArm("bL", [X - 47 * BS, BF - 224 * BS], h, 0, { need: 118 * BS, sleeve: 0.1, off: !on }); setO("bPh", on ? 1 : 0); if (on) at("bPh", h[0] + 17, h[1] - 26, 8 + 30 * q); }   // the phone goes down, it never just vanishes
      const tip = (hx, hy, dx, dy) => [B16 + (hx - 80) * BS + dx, BH + (hy - 106) * BS + dy], A = tip(74, 86, 149, 26), B = tip(100, 74, 149, 26), D = tip(140, 88, 52, 142), LOW = [820, 1330];
      const H = t < c.grab ? [LOW[0], 1420] : kf(t, [[c.grab, 820, 1420], [c.grab + 0.16, 390, 1430], [c.snip1 - 0.06, ...A], [c.snip1 + 0.12, ...A], [c.snip2 - 0.05, ...B], [c.snip2 + 0.12, ...B], [c.snip3 - 0.06, ...D], [c.snip3 + 0.06, D[0] + 14, D[1] + 8]]);
      const held = t >= c.grab + 0.16, S1 = [X + 47 * BS, BF - 224 * BS]; drawArm("bR", S1, H, 1, { need: 118 * BS, sleeve: -0.62, reach: 520 }); at("bH", H[0], H[1]);
      const sr = held ? kf(t, [[c.grab + 0.16, -70], [c.grab + 0.4, -80], [c.snip2 + 0.14, -80], [c.snip3 - 0.08, -20]])[0] : -78; if (held) at("sc16", H[0] - 6, H[1] - 8, sr, 1.35); else at("sc16", 300, 1424, -78, 1.35);
      const ang = (q) => 17 * (1 - sm(q - 0.05, q, t)) + 17 * sm(q + 0.1, q + 0.22, t); openS("sc16", !held ? 4 : t < c.snip1 + 0.1 ? ang(c.snip1) : t < c.snip2 + 0.1 ? ang(c.snip2) : t < c.snip3 ? ang(c.snip3) : 2);
      for (let i = 0; i < 21; i++) { const b = Math.floor(i / 7), q = [c.snip1, c.snip2, c.snip3][b], u = t - q - (i % 7) * 0.018, p = [A, B, D][b], x0 = p[0] - [110, 110, 52][b] + ((i * 37) % 70) - 35, y0 = p[1] - [24, 24, 142][b] + ((i * 23) % 40), yy = y0 + 70 * u + 1500 * u * u, on = u > 0 && yy < 1476; setO("hr" + i, on ? 1 : 0); if (on) at("hr" + i, x0 + 26 * sin(i * 2.1) * u * 3, yy, 60 * i + 300 * u, 1); }
      { const u = clamp((t - c.snip3) / (c.clump - c.snip3)), x = lerp(740, 650, u), y = lerp(890, 1438, u * u) - (t > c.clump ? 16 * sin(clamp((t - c.clump) / 0.12) * PI) : 0); setO("clump", t >= c.snip3 ? 1 : 0); at("clump", x, y, 185 * u, 0.9); }
    },
    live16: (t) => poseClock("ckL16", 520, 268, 480), live26: (t) => poseClock("ckL26", 520, 268, 480),
    desk16: desk(16, c.flash - 0.1), desk26: desk(26, c.flash2 - 0.1),
    salter16: (t) => { poseClock("ck16", 520, 268, 480); const a = sm(c.closed - 0.1, c.closed + 0.22, t), g2 = sm(c.face, c.face + 0.18, t);
      P("sal16", { s: SC, bob: br(t), mood: "bored", look: 5, lookY: 4, head: 3 + 1.5 * tk(t, "l10"), noR: 1 }); drawArm("salR16", sho(AX, 1), [330, 1190], 1, AO);
      P("t20", { s: SC, bob: br(t, 1), mood: g2 > 0.4 ? "terrified" : a > 0.5 ? "nervous" : "calm", look: g2 > 0.4 ? 0 : -6, lookY: g2 > 0.4 ? 0 : 5 * a * (1 - sm(LS("l9") + 0.3, LS("l9") + 0.5, t)), lean: -5 * a, head: -4 * a + 1.5 * tk(t, "l9") + 4 * g2, headY: 8 * g2, noL: 1, noR: 1, wide: 1 + 0.12 * g2 }); rest("tL16", "tR16", BX, AO, -26 * a); },
    bank: (t) => { const p = E(c.pop, c.pop + 0.26, t, eb), up = sm(c.pop + 0.05, c.pop + 0.3, t);
      const back = sm(LS("l11"), LS("l11") + 0.16, t) * (1 - sm(c.pop + 0.15, c.pop + 0.35, t)); P("bk", { s: SC, bob: br(t), mood: "joy", look: lerp(5, 9, back), lookY: lerp(5, -3, back), head: 4 + 4 * back, turn: 0.4 * back, noR: 1 }); drawArm("bkR", sho(AX, 1), [330, 1190], 1, LS1);
      P("bk2", { s: SC, x: 0, y: lerp(560, -46, p), on: t > c.pop - 0.02, mood: up > 0.6 ? "laugh" : "surprised", lookY: 5, head: 2.5 * sin((t - c.pop) * 14) * sm(c.pop + 0.3, c.pop + 0.45, t) });
      P("t22", { s: SC, bob: br(t, 1), mood: "fed", look: 3 * up, lookY: -7 * up, head: 5 * up, noL: 1, noR: 1 }); rest("t22L", "t22R", BX, LS1); },
    hotel: (t) => { const q = sm(c.copy, c.copy + 0.15, t), u = ((t - c.copy) / 0.9) % 2, bx = lerp(420, 660, u < 0 ? 0 : u < 1 ? u : 2 - u);
      setT("cpBar", `translate(${f1(bx)} 0)`); setO("cpBar", q); setO("cpGlow", 0.62 * q);
      const L0 = LS("l12") + 0.3, rl = kf(t, [[L0, 5, 5], [L0 + 0.12, 7, 0], [c.grab1 - 0.14, 7, 0], [c.grab1, 6, -4], [c.let1 - 0.08, 6, -4], [c.let1 + 0.06, -2, 8], [c.cp2 + 0.05, -2, 8], [c.cp2 + 0.2, 6, -4], [c.grab2, 6, -4], [c.chest, 0, 0]]), tl = kf(t, [[c.cp1, -5, 3], [c.cp1 + 0.14, -8, -4], [c.grab1 + 0.06, -8, -4], [c.land1, -9, 6], [c.cp2 + 0.02, -9, 6], [c.cp2 + 0.18, -8, -4], [c.grab2, -8, -4], [c.chest, -9, 2]]);
      P("rec", { s: SC, bob: br(t), mood: "polite", look: rl[0], lookY: rl[1], head: 2 * (1 - sm(c.grab2, c.chest, t)) + 1.5 * tk(t, "l12"), noR: 1, noL: 1 }); 
      copies(t);
      P("t25", { s: SC, bob: br(t, 1), mood: t > c.flat ? "fed" : "cool", look: tl[0], lookY: tl[1], head: -3 + 3 * sm(c.flat, c.flat + 0.14, t), blink: inW(t, c.flat - 0.05, c.flat + 0.05) ? 1 : 0, noL: 1, noR: 1 }); rest("t25L", "t25R", BX, LS1); },
    wed: (t) => { const b = sm(c.bride, c.bride + 0.2, t), j = sm(c.joy, c.joy + 0.12, t), ph = t < c.lk1 ? 0 : t < c.lk2 ? 1 : t < c.lk3 ? 2 : t < LS("l14") ? 1 : 0;
      GS.forEach(([x, f], i) => P("gs" + i, { s: 1.45, bob: j ? 5 * Math.abs(sin((t - c.joy) * 11 + f)) * j : br(t, f), mood: j > 0.5 ? "laugh" : "pleased", look: x < 540 ? 4 : -4, lookY: 3, head: 3 * sin(f * 5) }));
      P("mat", { s: SC, bob: br(t), mood: j > 0.5 ? "done" : b > 0.5 ? "worry" : "serious", look: lerp(5, 8, b), lookY: lerp(6, -1, b), head: 3 + 1.5 * tk(t, "l13"), turn: 0.35 * b, noR: 1 }); drawArm("matR", sho(170, 1), [300, 1200], 1, LS1);
      const sm2 = t > c.arm; P("lejB", { s: 2.1, bob: br(t, 2), mood: j > 0.5 ? "done" : sm2 ? "pleased" : "serious", look: ph === 1 ? 0 : ph === 2 ? 9 : sm2 ? 7 : -5, lookY: ph === 1 ? 9 : 0, head: (ph === 1 ? 3 : ph === 2 ? 4 : 0) + 1.5 * tk(t, "l14") + 5 * sm(c.arm, c.arm + 0.3, t), headX: 6 * sm(c.arm, c.arm + 0.3, t), noR: 1 });
      P("t28", { s: SC, bob: br(t, 1), mood: j > 0.5 ? "done" : t > c.bride ? "worry" : "proud", look: t > c.bride ? -8 : -4, lookY: 0, head: -3, noL: 1, noR: 1 }); rest("t28L", "t28R", 900, LS1);
      const a = E(c.arm - 0.1, c.arm + 0.2, t, e3); drawArm("lejA", [555 + 47 * 2.1, 1288 - 224 * 2.1], [lerp(700, 826, a), lerp(1080, 1000, a)], 1, { need: 248, sleeve: -0.1, reach: 330, down: 1 }); },
    salter26: (t) => { poseClock("ck26", 520, 268, 480); const one = t < c.cut2;
      P("sal26", { s: SC, bob: br(t), mood: "bored", look: 5, lookY: 5, head: 3 + 1.5 * (tk(t, "l15") + tk(t, "l17") + tk(t, "l23")), noR: 1 });
      if (!(t > c.reach && t < c.punch + 0.6)) off("puArm");
      if (one && t > c.reach - 0.02 && t < c.punch + 0.62) off("salR26"); else drawArm("salR26", sho(AX, 1), [330, 1190], 1, AO);
      P("t30", { on: one, s: SC, bob: br(t, 1) + 14 * E(c.fist, c.fist + 0.12, t, eo) * (1 - sm(c.fist + 0.2, c.fist + 0.5, t)), mood: t < c.fist ? "cool" : t < c.smile ? "joy" : t < c.osam + 0.1 ? "serious" : "terrified", look: t < c.smile ? -4 : -7, lookY: t < c.fist ? 4 : 0, head: -3 + 1.5 * tk(t, "l16"), noL: 1, noR: 1 });
      P("t30n", { on: !one, s: SC, x: 330 * (1 - E(c.lean, c.lean + 0.36, t, eo)), bob: br(t, 1), lean: -5, mood: t < c.see ? "proud" : t < c.her ? "terrified" : "worry", look: t < c.her ? -6 : -8, lookY: t < c.her ? 7 : -1, head: -4 + 1.2 * tk(t, "l22"), noL: 1, noR: 1 });
      if (one) { const f = E(c.fist, c.fist + 0.16, t, eb), a = sho(BX, 0), b = sho(BX, 1); off("tL26"); off("tR26"); off("nL"); off("nR"); drawArm("fist", a, [lerp(800, 652, f), lerp(1262, 640, f)], 0, LS1); byId("fist").querySelector(".hd").innerHTML !== FIST && (byId("fist").querySelector(".hd").innerHTML = FIST); }
      else { off("fist"); off("tL26"); off("tR26"); const dx = 330 * (1 - E(c.lean, c.lean + 0.36, t, eo)) - 26; rest("nL", "nR", BX, AO, dx); } },
    photo: (t) => { photoPose("", t, { close: c.close, closed: c.closed });
      const u = Math.min(t, c.flash - 0.02), l = sm(c.look, c.look + 0.16, u); P("tPh", { s: FS, bob: 3 * l, mood: "cringe", look: lerp(-6, 0, l), lookY: lerp(3, 0, l), head: lerp(-5, 0, l), wide: lerp(1, 1.12, l) });
      setO("hole", t >= c.punch ? 1 : 0); const d = Math.max(0, t - c.drop); css("phAll", "transform", d > 0 ? `translate(${f1(-30 * d)}px,${f1(4200 * d * d)}px) rotate(${f1(-26 * d)}deg)` : "none"); if (d > 0) css("phShadow", "opacity", "0"); },
    photoN: (t) => { photoPose("N", t, { close: c.close2, closed: c.closed2 }); const w = sm(c.wide, c.wide + 0.18, t), sh = t >= c.flash2 + 0.02; P("tPhN", sh ? { s: FS, bob: 3, mood: "shut", blink: 1 } : { s: FS, bob: 3 * w, mood: "proud", look: 0, lookY: -1, wide: 1 + 0.2 * w }); },
    punch: (t) => { const vis = t > c.reach && t < c.punch + 0.6 && t > c.seam4End, q = E(c.reach, c.reach + 0.3, t, e3), bite = E(c.punch - 0.07, c.punch, t, (x) => x * x) * (1 - E(c.punch + 0.1, c.punch + 0.2, t, e3)), out = E(c.punch + 0.2, c.punch + 0.58, t, e3);
      const x = lerp(lerp(150, HOLE[0] - 104, q), HOLE[0] + 4, bite) - 170 * out, yy = lerp(1210, HOLE[1], q) + 200 * out; setO("puT", vis ? 1 : 0); setO("puH", vis ? 1 : 0); if (!vis) return off("puArm");
      at("puT", x, yy); setT("puU", `rotate(${f1(-13 * (1 - bite))} -62 2)`); at("puH", x - 150, yy + 2); drawArm("puArm", sho(AX, 1), [x - 150, yy + 2], 0, AO); },
    bath26: (t) => {
      const tk2 = E(c.take, c.take + 0.3, t, e3), hov = [470 + 5 * sin(t * 9) * (1 - tk2), 1392], wd = E(c.take + 0.06, c.take + 0.34, t, e3);
      /* the booking: he looks at the phone, down to each tap, and his face opens up step by step */
      const K = kf(t, [[LS("l19") + 0.1, -9, 0, -2], [c.phUp + 0.3, 8, 3, 1], [c.tapIcon + 0.2, 8, 3, 1], [c.tapIcon + 0.42, 9, 0, -2], [c.tapK - 0.02, 9, 0, -2], [c.tapK + 0.2, 8, 6, 2], [c.tapF, 8, 6, 2], [c.tapF + 0.2, 9, 2, 1], [c.at18, 9, 2, 1], [c.tapBook, 8, 8, 2.5], [c.done, 8, 8, 2.5], [c.done + 0.2, 8, 1, -5]]), nod = (a) => 2.5 * sin(PI * E(a, a + 0.3, t, lin));
      P("tB26", { s: BS, bob: br(t), mood: t < c.take ? "nervous" : t < LS("l19") + 0.1 ? "surprised" : t < c.tapIcon + 0.3 ? "cool" : t < c.tapK + 0.1 ? "surprised" : t < c.tapBook ? "pleased" : t < c.done + 0.06 ? "serious" : "proud", look: t < LS("l18") ? -7 : t < LS("l19") ? -9 : K[0], lookY: t < LS("l18") ? 9 : t < LS("l19") ? 0 : K[1], head: t < LS("l18") ? -4 : K[2] + nod(c.tapK + 0.02) + nod(c.tapF + 0.02) + tk(t, "l19") * 0.8, blink: [c.phUp + 0.05, c.tapIcon + 0.24, c.done].some((q) => inW(t, q, q + 0.1)) ? 1 : 0, noL: 1, noR: 0, armR: -4 });
      drawArm("bT", [B26 - 47 * BS, BF - 224 * BS], [lerp(hov[0], 560, wd), lerp(hov[1], 1436, wd)], 0, { need: 118 * BS, sleeve: 0.86, reach: 420 });
      P("lejT", { s: 2.5, bob: br(t, 2), mood: t > LS("l19") + 0.3 ? "pleased" : "bored", look: t < c.take ? 5 : 7, lookY: t < LS("l18") ? 7 : 0, head: 3 + 1.5 * tk(t, "l18"), noR: 1 });
      const LH = kf(t, [[c.take - 0.3, 330, 1300], [c.take, 352, 1428], [c.take + 0.06, 352, 1428], [c.take + 0.36, 296, 1180]]); drawArm("lA", [235 + 47 * 2.5, 1010 + 326 * 2.5 - 224 * 2.5], LH, 1, { need: 118 * 2.5, sleeve: 0.86, reach: 345 }); at("lH", LH[0], LH[1]);
      const g3 = t >= c.take + 0.03; openS("sc26", 4); if (g3) at("sc26", LH[0] + 4, LH[1] - 22, lerp(66, 12, tk2), 1); else at("sc26", 356, 1430, 66, 1); },
    shop: (t) => { const b = sm(c.brush, c.brush + 0.14, t), off2 = E(c.cape, c.cape + 0.34, t, e3), g4 = t > c.cape;
      P("ken", { x: 0, y: KY - 640 + 18, bob: br(t), mood: t > LS("l20") + 0.9 ? "cool" : "serious", look: t > LS("l20") + 0.2 && t < LS("l20") + 0.75 ? -3 : -8, lookY: 6, head: -5 + 1.5 * tk(t, "l20"), lean: -3, noL: 1, noR: 1 });
      P("cl", { sit: SIT, noLegs: 1, noL: 1, noR: 1, bob: br(t, 1), mood: g4 ? "proud" : "calm", look: g4 ? 0 : 4, lookY: 0, head: 3 * (1 - off2) });
      const k = sm(c.stroke, c.strokeEnd, t), KL = [KX - 47, KY - 224], KR = [KX + 47, KY - 224];
      const T1 = [lerp(108, 113, k), lerp(440, 374, k)], T2 = kf(t, [[c.strokeEnd, 113, 374], [c.strokeEnd + 0.14, 130, 430]]), H1 = t < c.strokeEnd ? T1 : T2, u = t < c.strokeEnd ? 0 : 1;
      const BR = [70 + 9 * sin((t - c.brush) * 21), 458], CP = kf(t, [[c.cape, 52, 452], [c.cape + 0.22, 236, 392], [c.cape + 0.5, 205, 500]]), H = g4 ? CP : u && b > 0 ? [lerp(H1[0], BR[0], b), lerp(H1[1], BR[1], b)] : H1;
      drawArm("kL", KL, H, 0, { need: 118, sleeve: -0.6, reach: 150, down: 1 }); drawArm("kR", KR, [KX + 62, 520], 1, { need: 118, sleeve: -0.6 });
      setO("trim", u ? 0 : 1); at("trim", H[0] - 17, H[1] - 14, -52, 1); setO("brsh", u && !g4 ? 1 : 0); at("brsh", H[0] - 14, H[1] - 9, -58, 1);
      for (let i = 0; i < 8; i++) { const q = c.stroke + 0.05 + i * 0.09, v = t - q, on = v > 0 && v < 0.5 && q < c.strokeEnd; setO("kh" + i, on ? 1 : 0); if (on) at("kh" + i, 66 + 12 * v + (i % 3) * 5, 372 + 40 * v + 420 * v * v, 70 * i + 200 * v); }
      setT("cape", `translate(${f1(560 * off2)} ${f1(-110 * sin(off2 * PI * 0.7))}) rotate(${f1(46 * off2)} 40 440)`); setO("cape", off2 >= 1 ? 0 : 1);
      drawArm("clL", [-47, KF + SIT - 224], [-142, 488], 0, { need: 118, sleeve: 0.86, off: !g4 }); drawArm("clR", [47, KF + SIT - 224], [142, 488], 1, { need: 118, sleeve: 0.86, off: !g4 }); },
    seams: (t) => { const sh = shot(t), q = sh.seam; for (const id of ["seamA", "seamB", "seamC", "seamD", "seamE", "seamF"]) setO(id, q && q.id === id ? 1 : 0); if (!q) return; setT(q.id, `translate(${f1(sh.e)} 0)`); if (q.id === "seamB") { const e = byId("leaves"), h = leaves(0.5 + (t - q.t0) * 5.2); if (e.__h !== h) { e.innerHTML = h; e.__h = h; } } },
  };
  const FIST = `${rect(-34, -36, 68, 66, S.a, 24)}${line("M-15 -34 V-10 M2 -36 V-10 M19 -34 V-10", "rgba(0,0,0,.16)", 5)}${rect(-38, -8, 56, 24, S.a, 12)}${line("M-32 16 H14", "rgba(0,0,0,.14)", 4)}`;

  /* ================= bubbles: one line, y 420, dead still, over the speaker ================= */
  const hd = (x, y, C0 = CC) => () => ({ Zl: 1000, x, y, C: C0 });
  const heads = { pol: hd(PX, AH - 175, C1), tar: hd(TX, AH - 200, C1), tel: hd(330, 850, C1), tb: hd(B16, BH - 225, C1), tb2: hd(B26 - PAN, BH - 225, C1), lt: hd(235, 1010 - 180, C1), salL: hd(150, 450), sal: hd(AX, 430), t: hd(BX, 480), bk: hd(AX, 490), mat: hd(170, 510), lejB: hd(555, 460), ken: hd(KX, 214, shopC) };
  const B = (id, who, x = {}) => ({ who, a: LS(id), b: LE(id) + 0.1, lines: [Z.vo.find((v) => v.id === id).say], fx: 1, top: 420, ...x });
  const bubbles = [B("l1", "pol", { a: 0 }), B("l2", "tar", { b: c.naz + 0.42 }), B("l3", "pol"), B("l5", "tel"), B("l6", "tb"), B("l7", "tb"), B("l8", "salL"), B("l9", "t"), B("l10", "sal"), B("l11", "bk"), B("l12", "sal", { b: c.copy + 0.1, lines: ["Moram kopirati."] }), B("l12", "sal", { a: c.copy + 0.1, lines: ["Dvaput."] }), B("l13", "mat"), B("l14", "lejB"), B("l15", "sal"), B("l16", "t"), B("l17", "sal"),
    B("l18", "lt", { b: c.pan }), B("l19", "tb2", { lines: ["Ne treba."], b: c.tapIcon - 0.1 }), B("l20", "ken"), B("l21", "salL"), B("l22", "t"), B("l23", "sal"), B("l24", "pol"), B("l25", "pol")];
  bubbles.forEach((q, i) => { const n = bubbles[i + 1]; if (n && n.a - q.b < 0.15) q.b = n.a; });
  return { sets: [["air", { y: 1 }, "air1"], ["bath", { y: 16 }, "bath16"], ["live", { y: 16 }, "live16"], ["live", { y: 26 }, "live26"], ["salter", { y: 16 }, "salter16"], ["bank"], ["hotel"], ["wed"], ["salter", { y: 26 }, "salter26"], ["bath", { y: 26 }, "bath26"], ["shop"], ["air", { y: 2 }, "air2"], ["seams"],
    ["photo", { s: "", look: L.t20 }], ["photo", { s: "N", look: L.t30n }, "photoN"], ["desk", { y: 16 }, "desk16"], ["desk", { y: 26 }, "desk26"], ["punch"]], shot, pose, bubbles, heads };
};
