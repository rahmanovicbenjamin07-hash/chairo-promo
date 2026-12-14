  /* ================= ONE room, three years. The camera dives into the calendar on the wall and comes out in another year ================= */
  const OX = { shop: 0 };
  const DY = 640, SIT = 70, TOP = DY - 432, HX = 318;
  const ZX = -58, ZY = 410, ZS = 1.3, TS = 1.2;                // the barber behind his chair; the teenager in the same place
  const KS = 0.8, KY = 640, K2 = 690;                          // the boy on the board; the boy on the waiting chair
  const TSW = { x: -232, y: 716, s: 1.24 }, TBY = 450, OLD = { x: 322, y: 716, s: 1.3 };
  const room = (ox, x0, y0, w, h, body) => svgAt(ox + x0, y0, w, h, body);
  const clip1 = (ox, y0, h, body, w0 = -700, w1 = 900) => `<svg class="lsvg" style="overflow:hidden;left:${ox + w0}px;top:${y0}px" width="${w1 - w0}" height="${h}" viewBox="${w0} ${y0} ${w1 - w0} ${h}" xmlns="http://www.w3.org/2000/svg" overflow="hidden">${body}</svg>`;

//@@REUSE@@

  const fistR = (id, sk) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -16 + i * 12, 32, 11, sk, 5)).join("")}</g>`;
  const W0 = 0.17, WIPES = [c.w1, c.w2, c.w3, c.w4, c.w5];
  const F1 = c.cal1 + 0.62, F2 = c.cal2 + 0.7;                 // the year changes while the calendar fills the picture
  /* the scene: 0 the boy · 1 the boy, cut · 2 sixteen · 3 sixteen, cut · 4 with a broom · 5 Meho in the chair · 6 2026 · 7 old Meho in the chair */
  const SC = (t) => (t < c.w1 + W0 ? 0 : t < F1 ? 1 : t < c.w2 + W0 ? 2 : t < c.w3 + W0 ? 3 : t < c.w4 + W0 ? 4 : t < F2 ? 5 : t < c.w5 + W0 ? 6 : 7);
  const sc = (...n) => (t) => n.includes(SC(t));

  const DOOR = { x: 420, y: -230, w: 250, h: 800 };
  const frame = (x, y, w, h, bg, body) => rect(x - 9, y - 9, w + 18, h + 18, WOODD, 6) + rect(x, y, w, h, bg) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  /* the two pictures on the wall: the boy with his hands on his ears; Meho with that haircut */
  const pic1 = (x, y) => frame(x, y, 128, 108, "#F3E3BE", circ(40, 44, 20, MS) + path("M18 108 Q18 70 40 68 Q62 70 62 108Z", BLUE) + path("M20 38 Q22 20 40 20 Q60 20 60 38 Q50 30 40 31 Q28 30 20 38Z", "#2A1D15") + path("M28 52 Q40 46 52 52 Q46 58 40 55 Q34 58 28 52Z", "#2A1D15") + circ(92, 66, 18, SK) + path("M72 108 Q72 88 92 86 Q112 88 112 108Z", GREEN) + path("M72 62 Q74 44 92 43 Q110 44 112 62 Q102 53 92 54 Q80 53 72 62Z", BR) + circ(73, 68, 8, SK) + circ(111, 68, 8, SK));
  const pic2 = (x, y) => frame(x, y, 128, 108, "#D5E4DC", circ(64, 54, 25, MS) + path("M32 108 Q32 84 64 82 Q96 84 96 108Z", BLUE) + circ(45, 34, 10, "#7B756D") + circ(52, 26, 9, "#7B756D") + circ(84, 26, 11, "#7B756D") + circ(88, 15, 7, "#7B756D") + path("M48 64 Q64 56 80 64 Q72 72 64 67 Q56 72 48 64Z", "#6E675F"));
  const sign = (x, w, s, bg, fg) => rect(x - w / 2, -704, w, 120, bg, 20) + txt(x, -618, 82, fg, s, 'letter-spacing="10"');
  const mirror = (f) => rect(-480, -340, 250, 330, f, 12) + rect(-464, -324, 218, 298, "#CFE3E6") + path("M-464 -120 L-340 -324 H-290 L-464 -60Z", "rgba(255,255,255,.5)");
  function era0() {          // 2004: warm wallpaper with flowers, brown wood, the radio
    let s = rect(-700, -3000, 1600, 4400, "#EFD9A6"); for (let y = -900; y < 180; y += 110) for (let x = -690; x < 900; x += 110) { const X = x + ((y / 110) % 2 ? 55 : 0); s += circ(X, y, 9, "#DDB268") + circ(X, y, 4, "#B5743C"); }
    s += rect(-700, 190, 1600, 1400, "#8F6A48") + rect(-700, 172, 1600, 24, "#6E4E33"); for (let x = -690; x < 900; x += 160) s += rect(x, 200, 6, 600, "#7C5A3C");
    s += sign(-50, 400, "MEHO", "#7A3B2E", "#F7E7BE") + mirror("#6E4E33") + rect(-500, 20, 290, 18, "#6E4E33", 6);
    return s + rect(-478, -74, 150, 94, "#B5563C", 12) + rect(-466, -62, 74, 70, "#E9DFC8", 8) + [0, 1, 2, 3].map((i) => rect(-458, -54 + i * 15, 58, 6, "#B9A98A", 3)).join("") + circ(-360, -42, 17, "#E9DFC8") + circ(-360, -2, 10, "#E9DFC8") + line("M-340 -74 L-296 -170", CHROME2, 6) + rect(-300, -24, 50, 44, "#3F6C93", 8);
  }
  function era1() {          // 2014: green stripes, the small television
    let s = rect(-700, -3000, 1600, 4400, "#CFE0CC"); for (let x = -700; x < 900; x += 140) s += rect(x, -3000, 62, 3300, "rgba(255,255,255,.34)");
    s += rect(-700, 190, 1600, 1400, "#4F7F78") + rect(-700, 172, 1600, 24, "#F4F1EA"); for (let x = -690; x < 900; x += 280) s += rect(x + 18, 236, 244, 420, "#5C8F87", 10);
    s += sign(-50, 400, "MEHO", "#24363A", "#F2EFE6") + mirror("#F4F1EA") + rect(-500, 20, 290, 18, "#F4F1EA", 6);
    s += rect(-486, -104, 160, 124, "#2B3036", 12) + rect(-474, -92, 112, 92, "#7FB2C6", 8) + path("M-474 -30 Q-440 -60 -410 -34 T-362 -40 V0 H-474Z", "#5C9A63") + circ(-342, -70, 8, CHROME2) + circ(-342, -44, 8, CHROME2) + line("M-420 -104 L-450 -160 M-400 -104 L-372 -156", CHROME2, 5) + rect(-300, -56, 30, 76, "#D8573F", 8) + rect(-262, -36, 36, 56, GOLD, 8);
    return s + pic1(72, -210);
  }
  function era2() {          // 2026: calm cream, dark blue, his own name next to the old one
    let s = rect(-700, -3000, 1600, 4400, "#EDE4D3") + rect(-700, 190, 1600, 1400, "#2F4A5C") + rect(-700, 172, 1600, 24, WOOD); for (let x = -690; x < 900; x += 280) s += rect(x + 18, 236, 244, 420, "#385669", 10);
    s += sign(-20, 700, "MEHO I TARIK", INK, GOLD) + rect(-488, -344, 262, 338, INK, 60) + rect(-474, -330, 234, 310, "#CFE3E6", 50) + path("M-474 -120 L-350 -330 H-300 L-474 -60Z", "rgba(255,255,255,.5)") + rect(-500, 20, 290, 18, WOOD, 6);
    s += path("M-470 -34 h56 l-8 54 h-40z", "#C9733F") + path("M-442 -34 q-44 -30 -34 -78 q36 18 34 78z M-442 -34 q44 -34 30 -84 q-36 22 -30 84z M-442 -34 q-8 -60 0 -100 q14 40 0 100z", "#4E7A63") + rect(-372, -30, 34, 50, "#E9DFC8", 8) + rect(-326, -46, 30, 66, INK, 8) + rect(-284, -24, 44, 44, GOLD, 8);
    return s + pic1(72, -210) + pic2(72, -72);
  }
  const CX = 290, CY = -58, CW = 168, CH = 190;                // the calendar on its nail
  const yearT = (id) => `<text id="${id}" x="${CX}" y="${CY + 18}" font-family="Plus Jakarta Sans" font-weight="800" font-size="62" fill="${INK}" text-anchor="middle" letter-spacing="-1">2004</text>`;
  const calG = () => circ(CX, CY - CH / 2 - 16, 7, "#6C6A66") + line(`M${CX - 30} ${CY - CH / 2} L${CX} ${CY - CH / 2 - 14} L${CX + 30} ${CY - CH / 2}`, "#6C6A66", 4) + rect(CX - CW / 2 + 7, CY - CH / 2 + 8, CW, CH, "rgba(0,0,0,.14)", 10) + rect(CX - CW / 2, CY - CH / 2, CW, CH, "#FBF8F0", 10)
    + path(`M${CX - CW / 2} ${CY - CH / 2 + 42} V${CY - CH / 2 + 10} q0 -10 10 -10 H${CX + CW / 2 - 10} q10 0 10 10 V${CY - CH / 2 + 42}Z`, "#C8443B") + [-48, 0, 48].map((x) => rect(CX + x - 4, CY - CH / 2 - 10, 8, 26, CHROME2, 4)).join("")
    + yearT("yr") + [0, 1].map((r) => [0, 1, 2, 3, 4].map((i) => rect(CX - 66 + i * 28, CY + 38 + r * 24, 20, 15, (i + r) % 4 === 2 ? "#E3B7AE" : "#E4DCCB", 4)).join("")).join("")
    + `<g id="pgF">${rect(CX - CW / 2, CY - CH / 2 + 42, CW, CH - 42, "#F4EEDF", 8)}${yearT("yrF")}</g>`;
  function doorG() {
    const D = DOOR;
    return `<svg x="${D.x}" y="${D.y}" width="${D.w}" height="${D.h}" viewBox="${D.x} ${D.y} ${D.w} ${D.h}">${rect(D.x, D.y, D.w, D.h, "#BFDCE8") + circ(D.x + 190, D.y + 90, 30, "#F6E3A6") + rect(D.x - 20, -40, 130, 300, "#D9A27C") + rect(D.x + 120, 10, 150, 260, "#B98A6E") + [0, 1, 2].map((r) => rect(D.x + 18, -10 + r * 74, 30, 42, "#7FA3B5", 3) + rect(D.x + 66, -10 + r * 74, 30, 42, "#7FA3B5", 3) + rect(D.x + 150, 40 + r * 70, 30, 40, "#7FA3B5", 3)).join("") + rect(D.x, 220, D.w, 400, "#A9ADB3")}</svg>`
      + line(`M${D.x} ${D.y + D.h} V${D.y} H${D.x + D.w} V${D.y + D.h}`, WOOD, 26) + rect(D.x, 452, D.w, 120, WOOD) + rect(D.x + 18, 180, 12, 90, GOLD, 6);
  }
  const wall = () => `<g id="e0">${era0()}</g><g id="e1">${era1()}</g><g id="e2">${era2()}</g>` + doorG() + calG() + clockG("sc", 290, -270, 56);

  const board = () => rect(-178, 500, 356, 26, "#C9935F", 8) + rect(-178, 518, 356, 8, "#A87142", 4);
  const kidLegs = (x, y, pc, sh, h = 74) => [-1, 1].map((s) => rect(x + s * 20 - 14, y, 28, h, pc, 12) + ell(x + s * 22, y + h + 4, 20, 11, sh)).join("");
  /* the broom: the grip is at 0, 0 */
  const broomG = (id) => `<g id="${id}">${rect(-7, -150, 14, 372, "#C9935F", 7) + rect(-34, 206, 68, 26, "#B5443A", 8) + path("M-34 230 H34 L54 290 H-54Z", "#E2BE73") + line("M-20 238 L-30 284 M0 238 V286 M20 238 L30 284", "#C79E50", 4)}</g>`;
  const caneG = (id) => `<g id="${id}">${line("M0 190 V-14 Q0 -44 -30 -44 Q-52 -44 -52 -22", "#7A4E2F", 13)}</g>`;
  const phoneBk = (id) => `<g id="${id}">${rect(-27, -84, 54, 106, "#1B1D22", 11) + rect(-20, -76, 22, 26, "#2E323A", 7) + circ(-13, -68, 4.5, "#59606B") + circ(-13, -57, 4.5, "#59606B")}</g>`;
  const curls = (id, n, col) => `<g id="${id}">${Array.from({ length: n }, (_, i) => `<path transform="translate(${f1(-112 + 300 * ((i * 0.618) % 1))} ${f1(706 + 66 * ((i * 0.43) % 1))}) rotate(${i * 67})" d="M-11 0 q11 -15 22 0" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
  const pockets = () => [-1, 1].map((q) => path(`M${q * 34} 560 q${q * 34} -10 ${q * 44} 16 q${q * -6} 30 ${q * -26} 26 q${q * -16} -8 ${q * -18} -42z`, "#F2EFE6", 'stroke="#D8D1C0" stroke-width="3"')).join("");

  function worldSet() {
    const C = 0, big = (body, x = -600, w = 1300) => room(C, x, -300, w, 1200, body);
    const fl = (tones, ...n) => ({ Z: 1120, html: clip1(C, 500, 1300, planks(500, 1800, 640, { tones })), on: sc(...n) });
    const one = (id, look, x, y, ...n) => ({ Z: 1000, html: P2.el(id, look, x, y), on: sc(...n) });
    const L = [
      { Z: 1500, html: clip1(C, -3000, 4400, wall()) },
      fl(["#B9834E", "#AD7743", "#C48F59", "#A46F3D"], 0, 1), fl(["#CF9862", "#C48B54", "#D7A36E", "#BD8450"], 2, 3, 4, 5), fl(["#D8B88C", "#CFAE80", "#E0C399", "#C6A475"], 6, 7),
      /* who stands behind the chair */
      { Z: 1001, html: P2.el("meho0", LOOK.meho0, ZX, ZY), on: sc(0, 1) }, { Z: 1001, html: P2.el("meho1", LOOK.meho1, ZX, ZY), on: sc(2, 3, 4) },
      { Z: 1001, html: P2.el("teenB", LOOK.teenA, ZX, TBY), on: sc(5) }, { Z: 1001, html: P2.el("tarik", LOOK.tarik, ZX, ZY), on: sc(6, 7) },
      { Z: 1000, html: room(C, -400, 100, 800, 600, chairBack()) },
      /* who sits in it */
      one("teenL", LOOK.teenL, 0, DY, 2), one("teenC", LOOK.teenC, 0, DY, 3), one("mehoX", LOOK.mehoX, 0, DY, 5), one("custC", LOOK.cust2, 0, DY, 6), one("oldC", LOOK.old, 0, DY, 7),
      { Z: 1000, html: room(C, -400, 100, 800, 700, chairFront()) },
      { Z: 1000, html: big(lap("#3A4254", 0, 548, 640) + `<g id="pkt">${pockets()}</g>`), on: sc(3) },
      { Z: 1000, html: big(lap("#3A4254", 0, 548, 640)), on: sc(2) }, { Z: 1000, html: big(lap("#33363F", 0, 548, 640)), on: sc(5) }, { Z: 1000, html: big(lap("#3C4A52", 0, 548, 640)), on: sc(6) }, { Z: 1000, html: big(lap("#5A5046", 0, 548, 640)), on: sc(7) },
      { Z: 1000, html: room(C, -400, 100, 800, 800, board() + kidLegs(0, 520, "#4B6A9B", "#C8443B")), on: sc(0, 1) },
      one("kid0", LOOK.kid0, 0, KY, 0), one("kid1", LOOK.kid1, 0, KY, 1),
      { Z: 1000, html: big(zArm("kaL", GREEN, SK, 30) + zArm("kaR", GREEN, SK, 30)), on: sc(0, 1) },
      { Z: 1000, html: big(zArm("ttL", GREEN, SK, 36) + zArm("ttR", GREEN, SK, 36)), on: sc(3) },
      { Z: 1000, html: room(C, -600, 0, 1200, 900, `<g id="capeC">${cape()}</g>`), on: sc(2, 5, 6, 7) },
      { Z: 1000, html: big(`<g id="hairF">${curls("cf", 9, BR)}</g>`), on: sc(4) },
      /* his hands and what is in them */
      { Z: 1000, html: big(broomG("brM") + zArm("bmR", BLUE, MS) + scissG("sciM") + fistR("sfM", MS) + `<g id="cbM">${combG("cbMi")}</g>` + zArm("bmL", BLUE, MS) + fistR("cfM", MS)), on: sc(0, 1, 2, 3, 4) },
      { Z: 1000, html: big(clipG("clip") + zArm("btR", GREEN, SK) + fistR("cfT", SK) + zArm("btL", GREEN, SK)), on: sc(5, 6, 7) },
      /* the waiting chair */
      { Z: 990, html: big(wchairB()) }, { Z: 989, html: P2.el("cust", LOOK.cust, HX, DY), on: sc(4) }, { Z: 989, html: P2.el("kid2", LOOK.kid2, HX, K2), on: sc(7) },
      { Z: 988, html: big(wchairF()) },
      { Z: 988, html: big(lap("#3C4A52", HX, 566, 706, 36) + zArm("cuL", "#B5743C", S.c, 34) + zArm("cuR", "#B5743C", S.c, 34)), on: sc(4) },
      { Z: 988, html: big(kidLegs(HX, 572, "#4B6A9B", "#3F6C93", 80) + zArm("k2L", "#D9A441", SK, 29) + zArm("k2R", "#D9A441", SK, 29)), on: sc(7) },
      /* sixteen, with the broom; old Meho at the door */
      { Z: 982, html: P2.el("teenS", LOOK.teenA, TSW.x, TSW.y) + big(broomG("brT") + zArm("tsL", GREEN, SK, 36) + zArm("tsR", GREEN, SK, 36)), on: sc(4) },
      { Z: 982, html: P2.el("oldS", LOOK.old, OLD.x, OLD.y) + big(caneG("cane") + phoneBk("oph") + zArm("osL", BLUE, MS, 40) + zArm("osR", BLUE, MS, 40)), on: (t) => SC(t) === 6 && t > c.in - 0.02 },
    ];
    L.forEach((l, i) => { l.i = i; }); L.sort((a, b) => (b.Z || 0) - (a.Z || 0) || a.i - b.i);
    makeSet("w", L);
    const w = document.createElement("div"); w.id = "wipe"; w.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;display:none;overflow:hidden;z-index:40";
    w.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;overflow:visible"><g id="wipeG"><path d="M-980 -60 Q-860 240 -1010 520 Q-1120 820 -930 1100 Q-820 1420 -1000 1990 H960 Q860 1600 990 1260 Q1090 940 930 660 Q850 340 1000 -60Z" fill="#F7F3E8"/><path d="M-560 -60 Q-460 500 -600 980 Q-660 1500 -520 1990 M-140 -60 Q-40 520 -170 1020 Q-240 1500 -110 1990 M300 -60 Q400 480 260 1000 Q190 1500 330 1990 M680 -60 Q760 500 650 1000 Q590 1500 690 1990" stroke="#E0D8C6" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M1000 -60 Q850 340 930 660 Q1090 940 990 1260 Q860 1600 960 1990" stroke="#2E5E7E" stroke-width="46" fill="none"/></g></svg>`;
    document.getElementById("glwrap").appendChild(w);
  }
