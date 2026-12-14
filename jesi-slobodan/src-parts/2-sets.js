  /* ================= the world as the PHONE on the table sees it: everything from below. (0, 0) = the middle of the screen ================= */
  const bg = (Z, body) => svgAt(-2000, -2500, 4000, 5000, `<g transform="scale(${Z / 1000})">${body}</g>`);       // drawn in screen px
  const pol = (p, f) => path("M" + p.map((q) => q.join(" ")).join(" L") + "Z", f);
  const HIP = 132;
  const fig = (id) => P2.el(id, LOOK[id], 0, 0);
  /* the shirt runs on below the picture's edge (nobody is cut off at the waist) */
  const longer = (id) => {
    const b = byId(id), L = LOOK[id], h = b.querySelector(".head"), d = document.createElementNS("http://www.w3.org/2000/svg", "svg"), plain = !(L.top === "waiter" || L.top === "puffer" || L.apronL);
    d.innerHTML = `<g><path d="M32 298 L128 298 L144 900 L16 900Z" fill="${L.apronL || (L.top === "waiter" ? "#2B2F36" : L.shirt)}"/><path d="M108 298 L128 298 L144 900 L112 900Z" fill="rgba(0,0,0,.13)"/>${plain ? `<path d="M80 250 V900" stroke="rgba(0,0,0,.12)" stroke-width="3"/>` : ""}</g>`;
    h.parentNode.insertBefore(d.firstChild, h); b.querySelector(".legs").style.display = "none"; b.querySelectorAll("svg > ellipse").forEach((e) => (e.style.display = "none"));
  };
  const bigArm = (id, sl, sk, w) => { const k = w / 38; return `<g id="${id}"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 14}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w * 0.56, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect((x - 5.5) * k, -w * 1.12, 12.5 * k, w * 0.95, sk, 6 * k)).join("")}</g></g>`; };
  const armsSvg = (ids) => svgAt(-1400, -1400, 2800, 3200, ids.join(""));

  /* ---------- the restaurant: a wooden ceiling, four green walls going up, a lamp ---------- */
  const CE = { x: 330, y0: -700, y1: 150 };
  function roomBg() {
    const X = 1500, Y0 = -1900, Y1 = 1900, { x, y0, y1 } = CE;
    let s = pol([[-X, Y0], [X, Y0], [x, y0], [-x, y0]], "#3A6457") + pol([[-X, Y1], [X, Y1], [x, y1], [-x, y1]], "#335A4E") + pol([[-X, Y0], [-x, y0], [-x, y1], [-X, Y1]], "#47776A") + pol([[X, Y0], [x, y0], [x, y1], [X, Y1]], "#41705F");
    s += rect(-x, y0, 2 * x, y1 - y0, "#E7D3AC"); for (let i = 0; i < 8; i++) s += rect(-x, y0 + 106 * i, 2 * x, 5, "#D3BA8C");
    for (const bx of [-250, 0, 250]) s += rect(bx - 26, y0, 52, y1 - y0, "#A9744A") + rect(bx + 14, y0, 12, y1 - y0, "#8F5F3A");
    s += `<path d="M${-x} ${y0} H${x} V${y1} H${-x}Z" fill="none" stroke="#F4EBD8" stroke-width="20"/>`;
    s += line(`M${-X} ${Y0} L${-x} ${y0} M${X} ${Y0} L${x} ${y0}`, "#2C4F45", 6);
    /* pictures on the two side walls, seen from below; a night window on the far wall */
    s += pol([[-530, -560], [-400, -470], [-400, -270], [-530, -300]], WOODD) + pol([[-516, -534], [-412, -462], [-412, -284], [-516, -312]], "#E9C98B") + pol([[-516, -400], [-470, -440], [-412, -370], [-412, -284], [-516, -312]], "#C9733F");
    s += pol([[530, -520], [400, -436], [400, -250], [530, -276]], WOODD) + pol([[516, -496], [412, -428], [412, -262], [516, -288]], "#CFE0DC") + circ(462, -372, 34, "#D8573F");
    return s + rect(-160, -900, 320, 170, WOODD, 8) + rect(-146, -888, 292, 146, "#22344A", 4) + circ(80, -830, 24, "#F3E6B8") + rect(-6, -888, 12, 146, WOODD);
  }
  const lampG = () => `<g id="lamp">${line("M0 -600 L0 -420", "#2B2F36", 8)}${circ(0, -330, 128, "#B23A33")}${circ(0, -330, 108, "#F4E3B0")}${circ(0, -330, 46, "#FFF6DA")}<circle cx="0" cy="-330" r="128" fill="none" stroke="#8E2B26" stroke-width="8"/></g>`;
  /* on the table next to the phone: a glass of juice, a little vase */
  const flower = (x, y, col) => [0, 72, 144, 216, 288].map((a) => circ(x + 30 * Math.cos(a / 57.3), y + 30 * Math.sin(a / 57.3), 25, col)).join("") + circ(x, y, 20, "#7A3B22");
  const tableG = () => pol([[-700, 430], [-452, 430], [-486, 1200], [-680, 1200]], "#CFE3E6") + pol([[-690, 560], [-458, 560], [-486, 1200], [-680, 1200]], "#E8923A") + ell(-576, 560, 116, 22, "#F2AE5C") + `<ellipse cx="-576" cy="430" rx="124" ry="24" fill="none" stroke="#F4FAFB" stroke-width="10"/>` + line("M-620 560 L-540 320 L-470 300", "#D8573F", 20)
    + line("M560 900 Q540 620 506 520 M580 900 Q600 640 586 470", "#4E7A4A", 12) + flower(506, 506, "#D8573F") + flower(588, 450, "#E7C266") + pol([[500, 830], [660, 830], [690, 1200], [470, 1200]], "#F2EFE6");
  /* the round tray from below; on it a glass and bread (their tops look over the edge) */
  const trayG = (id) => `<g id="${id}">${rect(-150, -330, 84, 170, "#CFE3E6", 12)}${rect(-142, -270, 68, 110, "#D8573F", 8)}${ell(110, -226, 130, 34, "#F4F1EA")}${circ(90, -262, 44, "#E7C266")}${circ(140, -256, 38, "#C9733F")}${ell(0, 0, 372, 236, "#3A3F46")}${ell(0, 8, 340, 208, "#4C525A")}${ell(0, 12, 190, 112, "#434950")}</g>`;
  const SK = S.a, AW = 92;
  function tabSet() {
    const A = (id, who, w = AW) => bigArm(id, LOOK[who].shirt, LOOK[who].skin, w);
    makeSet("tab", [
      { Z: 2200, html: bg(2200, roomBg()) },
      { Z: 1700, html: bg(1700, lampG()) },
      { Z: 1300, on: (t) => t > c.waiter - 0.05 && t < c.bed, html: fig("wai1") + armsSvg([A("w1L", "wai1", 80), trayG("tr1"), A("w1R", "wai1", 80)]) },
      { Z: 1300, on: (t) => t > c.week - 0.1 && t < LS("a6") + 0.45, html: fig("wai2") + armsSvg([A("w2L", "wai2", 80), trayG("tr2"), A("w2R", "wai2", 80)]) },
      { Z: 1000, on: (t) => t < c.phIn + 0.4, html: fig("adi1") + armsSvg([A("a1L", "adi1"), A("a1R", "adi1")]) + fig("lej1") + armsSvg([A("l1L", "lej1", 84), A("l1R", "lej1", 84)]) },
      { Z: 1000, on: (t) => t >= c.phIn + 0.4, html: fig("adi2") + armsSvg([A("a2L", "adi2")]) + fig("lej2") + armsSvg([A("l2L", "lej2", 84), A("l2R", "lej2", 84)]) + armsSvg([A("a2R", "adi2")]) },
      { Z: 820, on: (t) => t < c.lift - 0.4, html: bg(820, tableG()) },
    ]);
    ["wai1", "wai2", "adi1", "adi2", "lej1", "lej2"].forEach(longer);
  }

  /* ---------- Vanja, under somebody's sink ---------- */
  function vanjaBg() {
    let s = rect(-1500, -2000, 3000, 4000, "#BFDAD8"); for (let x = -1500; x < 1500; x += 170) s += rect(x, -2000, 7, 4000, "#E6F1EF"); for (let y = -2000; y < 2000; y += 170) s += rect(-1500, y, 3000, 7, "#E6F1EF");
    /* the sink from below, the pipe with the bend */
    s += path("M-620 -760 H620 L470 -480 Q440 -430 360 -430 H-360 Q-440 -430 -470 -480Z", "#F4F1EA") + path("M-470 -480 Q-440 -430 -360 -430 H360 Q440 -430 470 -480 L462 -500 H-462Z", "#D6D0C2");
    const P = "M300 -430 V-250 Q300 -180 370 -180 Q440 -180 440 -250 Q440 -330 520 -330 H900";
    s += line(P, "#8E979D", 62) + line(P, "#C9CED3", 44) + rect(258, -400, 84, 44, "#8E979D", 8) + rect(258, -282, 84, 40, "#8E979D", 8);
    return s + line("M-300 -430 V-200 H-900", "#B98A5A", 26);
  }
  function vanjaSet() {
    makeSet("va", [
      { Z: 1600, html: bg(1600, vanjaBg() + `<g id="spray"></g>`) },
      { Z: 1000, html: fig("vanja") + armsSvg([bigArm("vaL", LOOK.vanja.shirt, S.b, 104), bigArm("vaR", LOOK.vanja.shirt, S.b, 104)]) },
    ]);
    longer("vanja");
  }
  /* ---------- Saša, in his lorry on the car park ---------- */
  const sub = (x, y, w, h, body) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  function sasaBg() {
    let s = rect(-1500, -2000, 3000, 4000, "#6B7B86") + rect(-1500, -2000, 3000, 1280, "#55636D");
    s += rect(-1200, -620, 900, 700, "#2F3940", 60) + sub(-1180, -600, 860, 660, rect(0, 0, 860, 660, "#A9D0E0") + circ(560, 110, 52, "#F6E3A6") + path("M0 480 Q240 400 470 470 T860 440 V660 H0Z", "#7FA866") + rect(0, 560, 860, 100, "#6C6F73") + rect(690, 190, 14, 380, "#8E979D") + rect(612, 150, 170, 170, "#2F6FB0", 16) + txt(697, 288, 140, "#fff", "P"));
    s += rect(300, -620, 900, 700, "#2F3940", 60) + sub(320, -600, 860, 660, rect(0, 0, 860, 660, "#A9D0E0") + path("M0 470 Q300 410 520 460 T860 430 V660 H0Z", "#7FA866") + rect(40, 300, 420, 300, "#F4F1EA", 14) + rect(70, 330, 130, 110, "#4D6A7D", 10) + rect(0, 590, 860, 80, "#6C6F73"));
    s += [-1, 1].map((q) => path(`M${q * 300} -700 H${q * 420} Q${q * 440} -300 ${q * 360} 100 H${q * 300}Z`, "#B23A33") + line(`M${q * 340} -700 Q${q * 356} -300 ${q * 322} 90`, "#8E2B26", 8)).join("");
    for (let i = -5; i <= 5; i++) s += pol([[i * 120 - 44, -704], [i * 120 + 44, -704], [i * 120, -624]], ["#E7C266", "#D8573F", "#5C9A63", "#F2EFE6"][(i + 8) % 4]);
    return s + rect(-1500, -760, 3000, 60, "#3B454C") + rect(-240, -330, 480, 900, "#3F4A52", 90) + rect(-190, -290, 380, 800, "#4A5760", 70);
  }
  const pineG = () => `<g id="pine">${line("M0 0 V90", "#F2EFE6", 5)}${path("M0 80 L58 170 H30 L74 246 H14 V276 H-14 V246 H-74 L-30 170 H-58Z", "#3E7A4A")}</g>`;
  function sasaSet() {
    makeSet("sa", [
      { Z: 1700, html: bg(1700, sasaBg()) },
      { Z: 1250, html: bg(1250, pineG()) },
      { Z: 1000, html: fig("sasa") + armsSvg([bigArm("saL", LOOK.sasa.shirt, SK, 112), bigArm("saR", LOOK.sasa.shirt, SK, 112)]) },
    ]);
    longer("sasa");
  }
  /* ---------- Adi's bed, three in the morning ---------- */
  function bedBg() {
    let s = rect(-1500, -2000, 3000, 4000, "#2C3A55"); for (let x = -1500; x < 1500; x += 150) s += rect(x, -2000, 70, 4000, "#304062");
    s += rect(-900, -560, 1800, 420, "#5E4330", 60) + rect(-860, -520, 1720, 340, "#6C4E38", 50);
    return s + path("M-520 -120 Q-560 -330 -380 -330 Q0 -380 380 -330 Q560 -330 520 -120 Q560 330 380 320 Q0 360 -380 320 Q-560 330 -520 -120Z", "#C7D0E0") + path("M-520 -120 Q-560 330 -380 320 Q0 360 380 320 Q300 280 0 290 Q-420 290 -520 -120Z", "#AEBBD0");
  }
  function bedSet() {
    makeSet("bed", [
      { Z: 1200, html: bg(1200, bedBg()) },
      { Z: 1000, html: fig("adiB") + armsSvg([bigArm("abL", LOOK.adiB.shirt, SK, 100), bigArm("abR", LOOK.adiB.shirt, SK, 100)]) + bg(1000, path("M-900 620 Q-400 520 0 590 Q420 520 900 620 V1600 H-900Z", "#6E7FA6") + path("M-900 620 Q-400 520 0 590 Q420 520 900 620 V700 Q420 600 0 670 Q-400 600 -900 700Z", "#8FA1C6") + rect(-900, -1400, 1800, 3000, "rgba(24,32,58,.34)")) },
    ]);
    longer("adiB");
  }
  function worldSet() {
    tabSet(); vanjaSet(); sasaSet(); bedSet();
    /* every place in its own box (they slide past each other like two apps on the phone) */
    for (const n in SETS) { const q = SETS[n], d = document.createElement("div"); d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;display:none"; q.el.parentNode.insertBefore(d, q.el); d.appendChild(q.el); q.el.style.display = "block"; q.box = d; }
  }
