/* episodes/signature-picture.js: the picture of the signature move (Z.picture), a pure function of t.
   World = screen px at depth Z 1000 (camera at 540, 960, k 1). Walls sit deeper (ZW) and slide a little slower.
   Stacking (DOM order): places → the seam objects → THE PHOTO → live desk. A place = a set + its pose; the ride pushes A out and B in, clipped at the seam's centre line.
   Nothing that slides is ever above the photo. */
window.Z.picture = function (W) {
  const { c, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, txt, svgAt, setA, setT, setO, INK, GOLD, CHROME, CHROME2, clockG, poseClock, zArm, drawArm, S, cam } = W;
  const L = CAST.LOOK, PH = Z.PHOTO, PX0 = PH.x - PH.w / 2, PY0 = PH.y - PH.h / 2;
  const ZW = 1180, KW = ZW / 1000;
  /* a wall authored in screen px, pushed back to ZW */
  const wall = (body) => ({ Z: ZW, html: `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;transform:translate(${540 * (1 - KW)}px,${960 * (1 - KW)}px) scale(${KW})">${svgAt(-1300, -100, 3700, 2200, body)}</div>` });
  const SC = 2.45, HY = 660, FY = HY + 326 * SC, AX = 200, BX = 880;      // both big above the photo: clerk left, Tarik right
  const man = (id, look, x, y = FY) => ({ Z: 1000, html: P2.el(id, look, x, y) });
  const P = (id, st) => P2.pose(document.getElementById(id), st);
  const sho = (x, side, y = FY, s = SC) => [x + (side ? 47 : -47) * s, y - 224 * s];
  const papers = (x, y, w, n = 3) => Array.from({ length: n }, (_, i) => rect(x + (i % 2 ? 5 : 0), y - i * 9, w, 12, i % 2 ? "#E9E3D4" : "#FBF8F0", 2) + rect(x + (i % 2 ? 5 : 0), y - i * 9 + 10, w, 2, "rgba(0,0,0,.12)")).join("");
  const calendar = (x, y, year, col) => rect(x - 92, y + 7, 184, 196, "rgba(0,0,0,.10)", 12) + rect(x - 92, y, 184, 196, "#FBF8F0", 12) + path(`M${x - 92} ${y + 74} V${y + 12} Q${x - 92} ${y} ${x - 80} ${y} H${x + 80} Q${x + 92} ${y} ${x + 92} ${y + 12} V${y + 74}Z`, col) + txt(x, y + 57, 56, "#fff", year, 'letter-spacing="-1.5"')
    + [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((q) => rect(x - 74 + q * 31, y + 92 + r * 32, 22, 20, r === 1 && q === 3 ? col : "#DDD6C6", 4)).join("")).join("") + circ(x - 46, y + 2, 7, CHROME2) + circ(x + 46, y + 2, 7, CHROME2);
  const plant = (x, y, k = 1, pot = "#B8543E") => `<g transform="translate(${x} ${y}) scale(${k})">${[[-62, -150, -20], [58, -156, 20], [-34, -206, -8], [32, -212, 9], [0, -232, 0]].map(([a, b, r], i) => `<path d="M0 -20 Q${a * 0.3} ${b * 0.6} ${a} ${b} Q${a * 1.15 + 14} ${b * 0.5} 0 -20Z" fill="${i % 2 ? "#4E8A5E" : "#3E7550"}"/><path d="M0 -20 Q${a * 0.5} ${b * 0.55} ${a} ${b}" stroke="rgba(255,255,255,.18)" stroke-width="3" fill="none"/>`).join("")}<path d="M-44 -34 H44 L34 40 H-34Z" fill="${pot}"/><rect x="-50" y="-44" width="100" height="20" rx="6" fill="${pot}"/><rect x="-50" y="-28" width="100" height="5" fill="rgba(0,0,0,.14)"/></g>`;
  /* the counter every place has: the same height, its own material */
  const CT = 1236, CF = 1412;
  const counter = (top, edge, front, extra = "", panel = "") => ({ Z: 1000, html: svgAt(-1300, 1100, 3700, 1000, rect(-1300, CT, 3700, CF - CT, top) + rect(-1300, CT, 3700, 6, "rgba(255,255,255,.35)") + panel + rect(-1300, CF, 3700, 34, edge) + rect(-1300, CF + 34, 3700, 700, front) + rect(-1300, CF + 34, 3700, 16, "rgba(0,0,0,.16)") + extra) });
  const hand = (id, col, sk) => ({ Z: 1000, html: svgAt(-200, 600, 1500, 900, zArm(id, col, sk, 27 * SC)) });
  const front = (id, w, col) => Array.from({ length: 13 }, (_, i) => rect(-1300 + i * w, CF + 86, w - 26, 420, col, 10)).join("");

  /* ================= 2016: the counter office ================= */
  const officeWall = (ck) => rect(-1300, -100, 3700, 2200, "#C9D3BE") + rect(-1300, 980, 3700, 1100, "#B3C0A8") + rect(-1300, 972, 3700, 14, "#9DAC92")
    + rect(22, 150, 318, 116, "#2E5C4E", 14) + txt(181, 229, 62, "#F7F3E8", "ŠALTER 3", 'letter-spacing="-1"')
    + rect(700, 150, 330, 250, "#A8763F", 10) + rect(714, 164, 302, 222, "#D3A56C", 5) + [[736, 184, 82, 104, "#FBF8F0", -3], [840, 178, 74, 92, "#F2D98A", 2], [930, 190, 70, 96, "#FBF8F0", 4], [762, 300, 96, 70, "#BFDDE6", 2], [884, 296, 104, 74, "#FBF8F0", -2]].map(([x, y, w, h, f, r]) => `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})">${rect(x, y, w, h, f, 3)}${[0, 1, 2].map((i) => rect(x + 12, y + 24 + i * 16, w - 24 - i * 8, 5, "rgba(0,0,0,.2)", 2)).join("")}${circ(x + w / 2, y + 8, 6, "#C8343B")}</g>`).join("")
    + clockG(ck, 520, 268, 74, "#3A3B40");
  const stamps = (x, y) => [0, 1].map((i) => `<g transform="translate(${x + i * 58} ${y})">${rect(-22, -20, 44, 20, i ? "#2E5C4E" : "#3A3B40", 5)}${rect(-8, -50, 16, 34, "#A8763F", 5)}${circ(0, -58, 17, "#C08A4A")}</g>`).join("");
  W.SET.salter = () => [
    wall(officeWall("ckS") + calendar(592, 420, "2016", "#C8343B")),
    man("sal", L.salter, AX), man("t20", L.t20, BX),
    counter("#DDC8A2", "#A8763F", "#BFA77E", stamps(66, 1352) + papers(904, 1366, 128, 4) + `<g transform="rotate(-24 860 1376)">${rect(800, 1370, 112, 11, "#3F6FB0", 5)}</g>`, "") , { Z: 1000, html: svgAt(-1300, 1400, 3700, 700, front("", 300, "#CDB68D")) },
    hand("salR", L.salter.shirt, S.a), hand("t20L", L.t20.shirt, S.a), hand("t20R", L.t20.shirt, S.a),
  ];
  /* the same office a second earlier: he sits in front of the white screen, the clerk is at the camera (its desk is above the photo) */
  const SCR = { x0: 326, y0: 330, x1: 1010, y1: 1660 };
  W.SET.live = () => [wall(officeWall("ckL")), { Z: 1000, html: svgAt(0, 200, 1080, 1720, rect(SCR.x0 - 16, SCR.y0 - 40, SCR.x1 - SCR.x0 + 32, 44, "#6A6F75", 12) + rect(SCR.x0 - 10, SCR.y0 - 4, SCR.x1 - SCR.x0 + 20, SCR.y1 - SCR.y0, "rgba(0,0,0,.10)")) }];
  W.SET.desk = () => [{ Z: 1000, html: P2.el("salL", L.salter, 150, 1590) },
    { Z: 1000, html: svgAt(-100, 1000, 1280, 1000, rect(-100, 1500, 1280, 44, "#A8763F") + rect(-100, 1500, 1280, 8, "rgba(255,255,255,.25)") + rect(-100, 1544, 1280, 500, "#BFA77E") + rect(-100, 1544, 1280, 14, "rgba(0,0,0,.16)") + stamps(470, 1500) + papers(560, 1488, 150, 4)
      /* the camera, seen from behind, on a short tripod */
      + line("M880 1420 L820 1500 M880 1420 L940 1500 M880 1420 V1500", "#3A3B40", 13) + rect(858, 1390, 44, 40, "#3A3B40", 6) + rect(772, 1252, 216, 146, "#24262A", 20) + rect(838, 1222, 84, 40, "#24262A", 10) + rect(796, 1274, 132, 100, "#8FB2BE", 8) + circ(862, 1312, 22, "#F2C6A0") + path("M828 1374 Q832 1340 862 1340 Q892 1340 896 1374Z", "#D9563F") + path("M839 1312 Q838 1288 862 1286 Q886 1288 884 1302 L862 1300Z", "#33241B") + circ(956, 1300, 11, "#C8343B") + circ(956, 1340, 14, "#4A4D53") + rect(784, 1238, 34, 16, "#C8343B", 6)) },
    hand("salLr", L.salter.shirt, S.a)];

  /* ================= 2018: the bank ================= */
  W.SET.bank = () => [
    wall(rect(-1300, -100, 3700, 2200, "#A9C6D6") + Array.from({ length: 14 }, (_, i) => rect(-1300 + i * 270, -100, 8, 1100, "#98B8CA")).join("") + rect(-1300, 980, 3700, 1100, "#7FA3B8") + rect(-1300, 970, 3700, 14, "#6A90A6")
      + rect(24, 150, 380, 124, "#1F4E79", 14) + txt(238, 236, 70, "#FBF8F0", "BANKA", 'letter-spacing="2"') + circ(76, 212, 25, GOLD) + rect(66, 202, 20, 20, "#1F4E79", 2)
      + rect(690, 150, 330, 230, "#FBF8F0", 12) + rect(690, 150, 330, 52, "#1F4E79", 12) + rect(690, 184, 330, 18, "#1F4E79") + txt(855, 189, 32, "#FBF8F0", "ŠALTERI") + ["UPLATE", "ISPLATE", "KREDITI"].map((q, i) => txt(716, 252 + i * 50, 32, INK, q, 'style="text-anchor:start"') + rect(946, 223 + i * 50, 52, 38, "#1F4E79", 8) + txt(972, 253 + i * 50, 30, "#FBF8F0", String(i + 1))).join("")
      + calendar(592, 420, "2018", "#1F4E79")),
    man("bk2", L.banka2, 440, FY), man("bk", L.banka, AX), man("t22", L.t22, BX),
    counter("#C9CED3", "#8E979D", "#5F7F92", rect(28, 1290, 122, 84, "#3A3B40", 10) + rect(38, 1300, 102, 34, "#9FD0B8", 4) + [0, 1, 2, 3].map((i) => rect(40 + i * 26, 1344, 20, 9, "#8E979D", 2) + rect(40 + i * 26, 1358, 20, 9, "#8E979D", 2)).join("") + [0, 1, 2, 3].map((i) => rect(900, 1360 - i * 13, 120, 12, i % 2 ? "#7FB08A" : "#93C29D", 3)).join("") + rect(944, 1320, 30, 53, "#FBF8F0"), ""), { Z: 1000, html: svgAt(-1300, 1400, 3700, 700, front("", 360, "#6C8DA0")) },
    hand("bkR", L.banka.shirt, S.a), hand("t22L", L.t22.shirt, S.a), hand("t22R", L.t22.shirt, S.a),
  ];

  /* ================= 2021: the hotel ================= */
  const keyrack = () => { let s = rect(676, 140, 360, 262, "#6B4426", 12) + rect(690, 154, 332, 234, "#8A5A34", 6); for (let r = 0; r < 2; r++) for (let q = 0; q < 4; q++) { const x = 732 + q * 82, y = 182 + r * 112; s += rect(x - 32, y - 16, 64, 98, "#7A4E2C", 5) + circ(x, y, 6, GOLD); if ((r * 4 + q) % 3 !== 1) s += line(`M${x} ${y + 6} V${y + 24}`, GOLD, 4) + rect(x - 14, y + 22, 28, 44, ["#C8343B", "#E0A93A", "#2E7A78"][(r + q) % 3], 6) + txt(x, y + 52, 18, "#fff", `${r + 1}0${q + 1}`); } return s; };
  const lamp = (x) => rect(x - 6, 330, 12, 60, GOLD, 4) + path(`M${x - 44} 334 L${x - 28} 262 H${x + 28} L${x + 44} 334Z`, "#FBE7BE") + rect(x - 46, 328, 92, 9, "#E3C68C", 4);
  W.SET.hotel = () => [
    wall(rect(-1300, -100, 3700, 2200, "#D8B07E") + Array.from({ length: 44 }, (_, i) => rect(-1300 + i * 86, -100, 40, 1080, "#D1A772")).join("") + rect(-1300, 980, 3700, 1100, "#7A4E2C") + rect(-1300, 966, 3700, 18, "#5E3A20")
      + rect(24, 150, 386, 116, "#5B2E3C", 14) + txt(217, 230, 64, GOLD, "RECEPCIJA", 'letter-spacing="0"') + lamp(60) + lamp(376) + keyrack() + calendar(592, 420, "2021", "#5B2E3C")),
    man("rec", L.recep, AX), man("t25", L.t25, BX),
    counter("#EFE9DF", "#C9A25A", "#5E3A20", line("M-1200 1300 L-820 1330 L-500 1296 L-140 1352 L210 1300 L560 1340 L800 1312 L1090 1350 L1500 1296 L2300 1340 M-700 1390 L-300 1366 L240 1394 L700 1376 L1200 1396", "#DCD2C3", 5)
      + ell(92, 1370, 62, 11, "#B98A3C") + path("M36 1366 Q38 1312 92 1310 Q146 1312 148 1366Z", GOLD) + rect(86, 1296, 12, 16, "#B98A3C", 4) + circ(92, 1294, 9, "#B98A3C") + path("M52 1352 Q54 1326 78 1320", "none", 'stroke="rgba(255,255,255,.6)" stroke-width="6" stroke-linecap="round"')
      + rect(866, 1348, 156, 26, "#5B2E3C", 5) + rect(872, 1366, 146, 7, "#FBF8F0") + `<g transform="rotate(-9 950 1340)">${rect(884, 1332, 128, 13, "#2B2B33", 6)}${rect(884, 1332, 22, 13, GOLD, 6)}</g>`, ""), { Z: 1000, html: svgAt(-1300, 1400, 3700, 700, front("", 330, "#6E4728") ) },
    hand("recR", L.recep.shirt, S.b), hand("t25L", L.t25.shirt, S.a), hand("t25R", L.t25.shirt, S.a),
  ];

  /* ================= the seams: real objects, floor to ceiling, centred on x 0 ================= */
  const H1 = 190, H2 = 260;
  W.SET.seams = () => {
    let sh = rect(-H1, -20, 2 * H1, 1960, "#B9C0B4"); for (let x = -H1 + 30; x < H1 - 30; x += 40) sh += rect(x, -20, 9, 1960, "#939C8F") + rect(x + 9, -20, 9, 1960, "#D3D9CE");
    sh += rect(-H1, 0, 30, 1960, "#5E6A62") + rect(H1 - 30, 0, 30, 1960, "#5E6A62") + rect(-H1 + 6, 0, 6, 1960, "rgba(255,255,255,.25)") + rect(-H1, 0, 2 * H1, 60, "#5E6A62") + rect(-H1 + 3, 560, 24, 190, "#2F3A34", 12) + rect(-H1, 1870, 2 * H1, 50, "#5E6A62");
    const door = rect(-H2, 0, 2 * H2, 250, "#6B4426") + rect(-H2, 236, 2 * H2, 22, GOLD) + txt(0, 170, 104, GOLD, "HOTEL", 'letter-spacing="6"') + `<g id="leaves"></g>` + rect(-13, 250, 26, 1600, "#B98A3C") + rect(-13, 250, 9, 1600, GOLD) + rect(-H2, 250, 26, 1610, "#8A5A34") + rect(H2 - 26, 250, 26, 1610, "#8A5A34") + rect(-H2, 250, 8, 1610, GOLD) + rect(H2 - 8, 250, 8, 1610, GOLD) + rect(-H2, 1840, 2 * H2, 90, "#6B4426") + rect(-H2, 1840, 2 * H2, 14, GOLD);
    return [{ Z: 1000, html: svgAt(-400, -40, 1900, 2000, `<g id="seamA">${sh}</g><g id="seamB">${door}</g>`) }];
  };
  const leaves = (a) => { const q = [0, 1, 2, 3].map((i) => a + i * Math.PI / 2).sort((x, y) => Math.sin(x) - Math.sin(y)); return q.map((r) => { const x = (H2 - 34) * Math.cos(r), d = Math.sin(r) * 26, x0 = Math.min(0, x), w = Math.abs(x), n = Math.sin(r) > 0 ? 0.34 : 0.2; return `<path d="M0 270 L${f1(x)} ${f1(270 + d)} V${f1(1826 + d)} L0 1826Z" fill="rgba(222,240,244,${n})"/>` + line(`M${f1(x * 0.35)} 330 L${f1(x * 0.12)} 700`, "rgba(255,255,255,.35)", 9) + rect(x - 9, 270 + d, 18, 1556, Math.sin(r) > 0 ? "#D9B25E" : "#A97F38", 4) + (w > 60 ? line(`M0 1110 L${f1(x)} ${f1(1110 + d)}`, "#C49A48", 14) : ""); }).join(""); };

  /* ================= THE PHOTO: the clip is the only thing that ever changes, and only until c.closed ================= */
  const FS = 2.7, FHY = 1034;
  W.SET.photo = () => [{ Z: 1000, html: `<div id="phShadow">${svgAt(0, 600, 1080, 900, ell(PH.x, PY0 + PH.h + PH.border + 4, PH.w / 2 + 40, 15, "rgba(40,30,20,.26)"))}</div><div id="phCard" style="position:absolute;background:#FFFFFF;border-radius:6px;box-shadow:0 10px 26px rgba(30,25,20,.28)"></div><div id="phClip" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden">${svgAt(0, 0, 1080, 1920, rect(0, 0, 1080, 1920, "#DFE8EC"))}${P2.el("tPh", L.t20, PH.x, FHY + 326 * FS)}</div>` }];

  /* ================= the ride: which places are on, where the seam is ================= */
  const ease = (x) => { const s = x * x * (3 - 2 * x); return lerp(x, s, 0.85); };
  const SEAMS = [{ a: "salter", b: "bank", t0: c.seam1, t1: c.seam1End, H: H1, id: "seamA" }, { a: "bank", b: "hotel", t0: c.seam2, t1: c.seam2End, H: H2, id: "seamB" }];
  const C = (dx = 0) => ({ x: 540 + dx, y: 960, z: 0, r: 0 });
  const shot = (t) => {
    if (t < c.close) return { s: "live", C: C(), views: [["live", C(), "none"], ["photo", C(), "none"], ["desk", C(), "none"]] };
    for (const q of SEAMS) if (inW(t, q.t0, q.t1)) { const W0 = 1080 + 2 * q.H, s = W0 * ease((t - q.t0) / (q.t1 - q.t0)), e = 1080 + q.H - s, x = clamp(e, 0, 1080);
      const v = []; if (e > 0) v.push([q.a, C(s), `inset(0px ${f1(1080 - x)}px 0px 0px)`]); if (e < 1080) v.push([q.b, C(s - W0), `inset(0px 0px 0px ${f1(x)}px)`]);
      v.push(["seams", C(), "none"], ["photo", C(), "none"]); return { s: q.a, C: C(), views: v, seam: q, e }; }
    const s = t < c.seam1 ? "salter" : t < c.seam2 ? "bank" : "hotel";
    return { s, C: C(), views: [[s, C(), "none"], ["photo", C(), "none"]] };
  };

  /* ================= poses ================= */
  const AO = { need: 118 * SC, sleeve: 0.35, reach: 345 };
  const br = (t, ph = 0) => 1.6 * Math.sin(t * 2.2 + ph);
  const pose = {
    live: (t) => poseClock("ckL", 520, 268, 480),
    desk: (t) => { const k = sm(c.press - 0.18, c.press, t); P("salL", { s: FS, bob: br(t), mood: "bored", look: 4, lookY: 3, head: 3, noR: 1 }); drawArm("salLr", sho(150, 1, 1590, FS), [lerp(286, 300, k), lerp(1472, 1486, k)], 1, AO); },
    salter: (t) => { poseClock("ckS", 520, 268, 480); const g = sm(c.closed - 0.1, c.closed + 0.22, t);
      P("sal", { s: SC, bob: br(t), mood: "bored", look: 5, lookY: 4, head: 3, noR: 1, blink: 0 }); drawArm("salR", sho(AX, 1), [330, 1190], 1, AO);
      P("t20", { s: SC, bob: br(t, 1), mood: g > 0.5 ? "terrified" : "calm", look: -6, lookY: 5 * g, lean: -5 * g, head: -4 * g, noL: 1, noR: 1, wide: 1 + 0.08 * g }); drawArm("t20L", [sho(BX, 0)[0] - 26 * g, sho(BX, 0)[1]], [800, 1262], 0, AO); drawArm("t20R", [sho(BX, 1)[0] - 26 * g, sho(BX, 1)[1]], [1006, 1262], 1, AO); },
    bank: (t) => { const p = E(c.pop, c.pop + 0.26, t, eb), up = sm(c.pop + 0.05, c.pop + 0.3, t);
      P("bk", { s: SC, bob: br(t), mood: "joy", look: t > c.pop + 0.1 ? 2 : 5, lookY: 5, head: 4, noR: 1 }); drawArm("bkR", sho(AX, 1), [330, 1190], 1, AO);
      P("bk2", { s: SC, x: 0, y: lerp(560, -118, p), on: t > c.pop - 0.02, mood: up > 0.6 ? "laugh" : "surprised", lookY: 5, head: 5 * Math.sin((t - c.pop) * 14) * sm(c.pop + 0.3, c.pop + 0.45, t) * 0.5 });
      P("t22", { s: SC, bob: br(t, 1), mood: "fed", look: 3 * up, lookY: -7 * up, head: 5 * up, noL: 1, noR: 1 }); drawArm("t22L", sho(BX, 0), [800, 1262], 0, AO); drawArm("t22R", sho(BX, 1), [1006, 1262], 1, AO); },
    hotel: (t) => { const n = sm(c.nod, c.nod + 0.3, t);
      P("rec", { s: SC, bob: br(t), mood: "polite", look: 5 + n, lookY: lerp(5, -1, n), head: 3 - 5 * n, noR: 1 }); drawArm("recR", sho(AX, 1), [330, 1190], 1, AO);
      P("t25", { s: SC, bob: br(t, 1), mood: "cool", look: -5, lookY: lerp(4, 0, n), head: -3, noL: 1, noR: 1 }); drawArm("t25L", sho(BX, 0), [800, 1262], 0, AO); drawArm("t25R", sho(BX, 1), [1006, 1262], 1, AO); },
    seams: (t) => { const sh = shot(t), q = sh.seam; for (const id of ["seamA", "seamB"]) setO(id, q && q.id === id ? 1 : 0); if (!q) return; setT(q.id, `translate(${f1(sh.e)} 0)`); if (q.id === "seamB") { const g = document.getElementById("leaves"), h = leaves(0.5 + (t - q.t0) * 5.2); if (g.__h !== h) { g.innerHTML = h; g.__h = h; } } },
    photo: (t) => { const k = E(c.close, c.closed, t, eo), a = { ...SCR, y1: 1560 }, on = t >= c.close;
      const x0 = lerp(a.x0, PX0, k), y0 = lerp(a.y0, PY0, k), x1 = lerp(a.x1, PX0 + PH.w, k), y1 = lerp(a.y1, PY0 + PH.h, k), b = on ? PH.border : 0;
      const cl = document.getElementById("phClip"), cd = document.getElementById("phCard"), v = `inset(${f1(y0)}px ${f1(1080 - x1)}px ${f1(1920 - y1)}px ${f1(x0)}px)`;
      if (cl.__v !== v) { cl.style.clipPath = v; cl.__v = v; cd.style.left = f1(x0 - b) + "px"; cd.style.top = f1(y0 - b) + "px"; cd.style.width = f1(x1 - x0 + 2 * b) + "px"; cd.style.height = f1(y1 - y0 + 2 * b) + "px"; }
      const show = on ? "visible" : "hidden"; if (cd.__s !== show) { cd.style.visibility = show; cd.__s = show; } const so = String(+sm(c.closed - 0.08, c.closed, t).toFixed(2)), se = document.getElementById("phShadow"); if (se.__o !== so) { se.style.opacity = so; se.__o = so; }
      /* he moves only before the flash; from c.flash his pose is a constant */
      const u = Math.min(t, c.flash - 0.1), l = sm(c.look, c.look + 0.16, u); P("tPh", { s: FS, bob: 3 * l, mood: "cringe", look: lerp(-6, 0, l), lookY: lerp(3, 0, l), head: lerp(-5, 0, l), wide: lerp(1, 1.12, l) }); },
  };
  return { sets: [["live"], ["salter"], ["bank"], ["hotel"], ["seams"], ["photo"], ["desk"]], shot, pose, bubbles: [], heads: {} };
};
