  /* ================= the people ================= */
  const BK = "#241B18";
  const LOOK = {
    medo: { shirt: "#3B3B42", top: "puffer", hair: "shag", hairC: BK, beard: "wild", beardC: BK, skin: S.b, pants: "#2B2B33", browC: BK, browW: 11, belt: false },
    medoC: { shirt: "#3B3B42", top: "puffer", hair: "fade", hairC: BK, beard: 1, beardC: BK, skin: S.b, pants: "#2B2B33", browC: BK, browW: 11, belt: false },
    bar: { shirt: "#FBF8F0", top: "tee", hair: "side", hairC: "#B5692E", skin: S.a, pants: "#2B3A55", apron: "#2E7A78", browC: "#8A4A1E", browW: 5, belt: false },
    red: { shirt: "#D8453C", top: "hoodie", acc2: "#B8333B", hair: "curly", hairC: "#4A2E20", skin: S.a, pants: "#2B3A55", browC: "#3A2218", belt: false },
    old: { shirt: "#6E8F5A", top: "cardigan", acc2: "#F4EEE2", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", glasses: 1, skin: S.b, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    mama: { shirt: "#D86A8A", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#8A5A4A", lashes: 1, lipC: "#C8343B", earrings: "#E7C266", skin: S.b, pants: "#3A3F4A", browC: "#6A3A2A", browW: 6, belt: false },
  };
  const GY = 640;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const miniPhone = (id, k = 1) => `<g id="${id}"><g transform="scale(${k})">${rect(-21, -40, 42, 80, "#16181B", 9)}${circ(-9, -28, 5, "#3A4048")}${circ(3, -28, 5, "#3A4048")}</g></g>`;
  const clipperG = (id) => `<g id="${id}">${rect(-15, -34, 30, 92, "#1E1E24", 11)}${rect(-15, 4, 30, 9, GOLD)}${path("M-17 -34 H17 L13 -52 H-13Z", "#C9CED3")}${Array.from({ length: 6 }, (_, i) => rect(-12 + i * 4.4, -60, 2.6, 9, "#8E979D")).join("")}</g>`;
  const lolly = (id, a = "#E5475B", b = "#F9C4CC") => `<g id="${id}">${line("M0 34 V-20", "#FBF8F0", 7)}${circ(0, -44, 30, a)}${line("M0 -44 m-15 0 a15 15 0 1 1 15 15 a9 9 0 1 1 -2 -18", b, 6)}</g>`;
  /* warm wood boards + a strip of plaster: a saloon, but a clean, bright one */
  function boards(x0, x1, y0, y1, a = "#E0A560", b = "#D49651", l = "#B97B3C") {
    let s = rect(x0, y0, x1 - x0, y1 - y0, a); for (let x = x0, i = 0; x < x1; x += 92, i++) { if (i % 3 === 1) s += rect(x, y0, 92, y1 - y0, b); s += rect(x, y0, 4, y1 - y0, l); }
    for (let i = 0; i < 26; i++) { const x = x0 + ((i * 377) % (x1 - x0)), y = y0 + 40 + ((i * 211) % Math.max(60, y1 - y0 - 80)); s += ell(x, y, 5, 8, l); }
    return s;
  }

  /* ---------------------------------------------------------------- THE DOOR: he stands in it ---------------------------------------------------------------- */
  const MS = 1.46, DW = 178, DT = -70;
  function streetOut() {
    let s = rect(-2000, -1600, 4000, 2240, "#F9E0A6") + circ(120, -60, 190, "#FBF0C8");
    [[-420, 330, 260, "#E8B98A"], [-150, 250, 300, "#DDA477"], [170, 300, 260, "#E8B98A"], [430, 360, 220, "#DDA477"]].forEach(([x, y, w, f]) => { s += rect(x - w / 2, y, w, 500, f) + path(`M${x - w / 2 - 14} ${y} L${x} ${y - 74} L${x + w / 2 + 14} ${y}Z`, "#B8664A") + rect(x - 50, y + 50, 36, 50, "#FBF3DF") + rect(x + 20, y + 50, 36, 50, "#FBF3DF"); });
    return s + rect(-2000, 600, 4000, 1200, "#E9D2A8");
  }
  function doorWall() {
    const hole = `M${-DW} ${DT} V640 H${DW} V${DT}Z`;
    let s = `<path fill-rule="evenodd" d="M-2400 -1800 H2400 V640 H-2400Z ${hole}" fill="#E0A560"/>`;
    for (let x = -2400, i = 0; x < 2400; x += 92, i++) { const inH = x > -DW - 8 && x < DW; s += rect(x, -1800, 4, inH ? 1800 + DT : 2440, "#B97B3C"); if (i % 3 === 1) { const a = Math.max(x + 4, -2400), w = 88; if (a + w < -DW || a > DW) s += rect(a, -1800, w, 2440, "#D49651"); else s += rect(a, -1800, w, 1800 + DT, "#D49651"); } }
    s += `<path fill-rule="evenodd" d="M${-DW - 34} ${DT - 34} H${DW + 34} V640 H${-DW - 34}Z ${hole}" fill="#8A5A3B"/>`;
    s += rect(-128, DT - 132, 256, 84, INK, 13) + rect(-120, DT - 124, 240, 68, "none", 9, `stroke="${GOLD}" stroke-width="4"`) + txt(0, DT - 73, 50, "#FBF8F0", "FRIZER", 'letter-spacing="2"');
    return s;
  }
  /* one little swing door; origin = the hinge at x 0 */
  const wing = (id, d) => `<g id="${id}">${path(`M0 300 Q${d * 92} 262 ${d * (DW - 4)} 306 V520 H0Z`, "#A8693A")}${[0, 1, 2, 3, 4].map((i) => rect(Math.min(d * 18, d * (DW - 22)), 336 + i * 34, DW - 40, 14, "#8A5130", 6)).join("")}${circ(d * (DW - 22), 414, 9, GOLD)}</g>`;
  const wings = (k) => `<g transform="translate(${-DW} 0)">${wing("wL" + k, 1)}</g><g transform="translate(${DW} 0)">${wing("wR" + k, -1)}</g>`;
  const stepZ = (t) => lerp(1200, 985, E(c.push + 0.16, c.push + 0.72, t, (x) => x));
  function doorSet() {
    makeSet("door", [
      { Z: 1900, html: svgAt(-2000, -1600, 4000, 3400, streetOut()) },
      { Z: 1030, html: svgAt(-2400, -1800, 4800, 2440, doorWall()) },
      { Z: 1030, html: svgAt(-5000, 638, 10000, 1300, planks(638, 1900, 760, { tones: ["#C98A4E", "#BE7F44", "#D2955A", "#B8773C"] })) },
      { Z: 1034, html: svgAt(-400, 200, 800, 400, wings("b")), on: (t) => t >= c.push + 0.42 },
      { Z: 1200, zf: stepZ, html: P2.el("md", LOOK.medo, 0, GY) + svgAt(-700, -200, 1400, 1100, armP("mdL", LOOK.medo, 46) + miniPhone("mdp", 1.5) + armP("mdR", LOOK.medo, 46) + `<g id="lapel"></g><g id="mdF">${fingers("mdf", S.b, 1.6)}</g>`) },
      { Z: 1026, html: svgAt(-400, 200, 800, 400, wings("a")), on: (t) => t < c.push + 0.42 },
    ]);
  }

  /* ---------------------------------------------------------------- THE WAITING BENCH ---------------------------------------------------------------- */
  const R1 = -92, R2 = 104, BY = 660;
  const knees = (x, pc) => [-1, 1].map((d) => { const kx = x + d * 34; return rect(kx - 14, 566, 28, 92, pc, 10) + ell(kx + d * 5, 664, 24, 11, "#1c1c1c") + `<rect x="${kx - 25}" y="524" width="50" height="56" rx="22" fill="${pc}"/>` + line(`M${kx - 16} 575 Q${kx} 583 ${kx + 16} 575`, "rgba(0,0,0,.28)", 3); }).join("");
  function benchWall() {
    let s = rect(-2600, -2000, 5200, 2600, "#F3D9A4") + boards(-2600, 2600, 330, 760) + planks(760, 1500, 760, { tones: ["#C98A4E", "#BE7F44", "#D2955A", "#B8773C"] });
    s += rect(-2600, 316, 5200, 22, "#8A5A3B");
    s += rect(-300, 10, 150, 190, "#8A5A3B", 6) + rect(-286, 24, 122, 162, "#FBF3DF") + path("M-270 170 Q-225 60 -180 170Z", "#D8453C") + circ(-225, 78, 22, "#E0B08A") + rect(170, 30, 150, 150, "#8A5A3B", 6) + rect(184, 44, 122, 122, "#BFE0EA") + path("M184 166 L230 96 L262 136 L282 112 L306 166Z", "#5B8C5A");
    return s;
  }
  function benchSet() {
    makeSet("bench", [
      { Z: 1300, html: svgAt(-2600, -2000, 5200, 3400, benchWall()) },
      { Z: 1040, html: svgAt(-500, 400, 1000, 800, rect(-330, 400, 660, 34, "#8A5A3B", 12) + rect(-330, 455, 660, 34, "#8A5A3B", 12) + rect(-340, 566, 680, 34, "#A8693A", 10) + [-300, 0, 276].map((x) => rect(x, 596, 26, 84, "#8A5A3B", 4)).join("") + ell(0, 684, 340, 14, "#B97B3C")) },
      { Z: 1000, html: P2.el("rd", LOOK.red, R1, BY) + P2.el("ol", LOOK.old, R2, BY) + svgAt(-400, 480, 800, 260, knees(R1, LOOK.red.pants) + knees(R2, LOOK.old.pants)) },
      { Z: 990, html: svgAt(-600, 100, 1200, 1000, armP("rdL", LOOK.red) + miniPhone("rdp") + `<g id="rdF">${fingers("rdf", S.a)}</g>` + armP("rdR", LOOK.red) + `<g id="paper">${rect(-92, -62, 184, 124, "#FBF8F0", 4)}${rect(-2, -62, 4, 124, "#D9D2C2")}${rect(-80, -48, 66, 12, "#8A8F93")}${rect(14, -48, 64, 46, "#C9CED3")}${[-24, -10, 4, 18, 32, 46].map((y) => rect(-80, y, 66, 5, "#C9C2B2")).join("")}${[10, 24, 38].map((y) => rect(14, y, 64, 5, "#C9C2B2")).join("")}</g>` + armP("olL", LOOK.old) + armP("olR", LOOK.old)) },
    ]);
  }

  /* ---------------------------------------------------------------- THE CHAIR ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 124, RY = 500, RS = 0.94, CK = { x: -206, y: -188 };
  const CS = 1.28;                                     // he is bigger than the chair
  function shopWall() {
    let s = rect(-3200, -2400, 6400, 2700, "#F3D9A4") + boards(-3200, 3200, 250, 1200) + rect(-3200, 234, 6400, 22, "#8A5A3B");
    s += rect(10, -190, 300, 300, "#8A5A3B", 16) + rect(28, -172, 264, 264, "#DCEEF2", 8) + path("M28 10 L180 -172 H240 L28 80Z", "rgba(255,255,255,.6)") + rect(-20, 128, 360, 22, "#8A5A3B", 6) + rect(20, 84, 24, 44, "#D8453C", 5) + rect(56, 74, 22, 54, "#2F7FA8", 5) + rect(92, 90, 28, 38, "#E7B23C", 5) + rect(252, 80, 22, 48, "#5B8C5A", 5);
    /* ceiling beam + a wagon-wheel lamp */
    s += rect(-3200, -2400, 6400, 1990, "#8A5A3B") + rect(-3200, -424, 6400, 18, "#6E4529");
    s += `<g id="wheel">${line("M0 -410 V-330", "#5E3E26", 7)}${line("M0 -340 L-112 -262 M0 -340 L112 -262", "#5E3E26", 5)}${[-96, -50, 0, 50, 96].map((x, i) => rect(x - 5, -262 + (i % 2 ? 8 : i === 2 ? 12 : 0), 10, 18, "#FBF3DF", 2) + circ(x, -234 + (i % 2 ? 8 : i === 2 ? 12 : 0), 17, "#FFE9A8")).join("")}<ellipse cx="0" cy="-262" rx="120" ry="20" fill="none" stroke="#6E4529" stroke-width="15"/>${line("M-112 -262 H112 M-54 -279 L54 -245 M54 -279 L-54 -245", "#6E4529", 7)}</g>`;
    return s + `<g id="ckAll">${clockG("ck", CK.x, CK.y, 62, "#5E3E26")}</g>`;
  }
  const lapS = (pc) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 24, 11, "#1c1c1c"); }).join("");
  const big = (s) => `<g transform="translate(0 ${f1(DY * (1 - CS))}) scale(${CS})">${s}</g>`;
  function chairSet() {
    makeSet("sal", [
      { Z: 1350, html: svgAt(-3200, -2400, 6400, 3600, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 560, 10000, 1300, planks(560, 1800, 680, { tones: ["#C98A4E", "#BE7F44", "#D2955A", "#B8773C"] })) },
      { Z: 1030, html: P2.el("os", LOOK.old, 0, 0), on: (t) => t >= c.last },
      { Z: 1016, html: P2.el("rs", LOOK.red, 0, 0), on: (t) => t >= c.lean },
      { Z: 1010, html: P2.el("ba", LOOK.bar, RX, RY) },
      { Z: 1000, html: svgAt(-500, 100, 1000, 700, chairBack()), on: (t) => t < c.chair },
      { Z: 1000, html: svgAt(-500, 100, 1000, 700, chairFront()), on: (t) => t < c.chair },
      { Z: 1000, html: svgAt(-600, -100, 1200, 900, `<g id="cbBig">${big(chairBack())}</g>`), on: (t) => t >= c.chair },
      { Z: 1000, html: P2.el("mh", LOOK.medo, 0, DY), on: (t) => t >= c.chair && t < c.cut + 0.55 },
      { Z: 1000, html: P2.el("mc", LOOK.medoC, 0, DY), on: (t) => t >= c.cut + 0.55 },
      { Z: 1000, html: svgAt(-600, -100, 1200, 900, `<g id="mArmS">${armP("mhR", LOOK.medo, 38)}</g>`), on: (t) => t >= c.chair },
      { Z: 1000, html: svgAt(-600, -100, 1200, 900, big(chairFront() + `<g id="lapM">${lapS("#2B2B33") + cape()}</g>`)), on: (t) => t >= c.chair },
      { Z: 985, html: svgAt(-700, -400, 1400, 1300, armP("baL", LOOK.bar) + clipperG("clp") + `<g id="baK">${[0, 1, 2].map((i) => rect(-14, -12 + i * 10, 25, 9, S.a, 5)).join("")}</g>` + armP("baR", LOOK.bar) + miniPhone("bap") + `<g id="baF">${fingers("baf", S.a)}</g>` + lolly("log", "#7DB84A", "#D6EDB8") + lolly("lol") + `<g id="mArm">${miniPhone("mhp", 1.25)}<g id="mhF">${fingers("mhf", S.b, 1.35)}</g></g><g id="hairs">${[0, 1, 2, 3, 4, 5].map((i) => `<path id="hr${i}" d="M0 0 q12 -10 8 -26" stroke="${BK}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>`).join("")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- MAMA on the phone: we look at the screen ---------------------------------------------------------------- */
  function kitchen() {
    let s = rect(-600, -600, 1200, 1400, "#BFE0D4"); for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) s += rect(-590 + x * 132, -80 + y * 74, 126, 68, (x + y) % 2 ? "#D8EEE5" : "#CBE7DC", 4);
    s += rect(-600, -420, 420, 250, "#E9A86A", 8) + rect(-586, -406, 190, 222, "#F2BC82", 6) + rect(-384, -406, 190, 222, "#F2BC82", 6) + circ(-410, -290, 8, "#8A5A3B") + circ(-370, -290, 8, "#8A5A3B");
    s += rect(150, -380, 260, 280, "#FBF3DF", 6) + rect(166, -364, 228, 248, "#F9E0A6") + path("M150 -380 H410 V-330 Q340 -300 280 -330 Q210 -300 150 -330Z", "#E5475B");
    s += rect(-600, 290, 1200, 600, "#C98A4E") + rect(-600, 276, 1200, 22, "#FBF3DF");
    return s + `<g id="pot">${rect(-300, 168, 150, 110, "#D8453C", 14)}${rect(-316, 160, 182, 18, "#B8333B", 8)}${rect(-238, 144, 26, 18, "#26262B", 6)}</g>` + [0, 1].map((i) => `<path id="stm${i}" d="M0 0 q14 -18 0 -36 q-14 -18 0 -36" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round" opacity="0"/>`).join("");
  }
  const PW = 238, PH = 206;                            // half width of the screen; the phone lies across the picture
  function momFrame() {
    const hole = `M${-PW + 30} ${-PH} H${PW - 30} Q${PW} ${-PH} ${PW} ${-PH + 30} V${PH - 30} Q${PW} ${PH} ${PW - 30} ${PH} H${-PW + 30} Q${-PW} ${PH} ${-PW} ${PH - 30} V${-PH + 30} Q${-PW} ${-PH} ${-PW + 30} ${-PH}Z`;
    let s = `<path fill-rule="evenodd" d="M-1600 -1400 H1600 V1400 H-1600Z ${hole}" fill="#F3D9A4"/><path fill-rule="evenodd" d="M${-PW + 24} ${-PH - 20} H${PW - 24} Q${PW + 20} ${-PH - 20} ${PW + 20} ${-PH + 24} V${PH - 24} Q${PW + 20} ${PH + 20} ${PW - 24} ${PH + 20} H${-PW + 24} Q${-PW - 20} ${PH + 20} ${-PW - 20} ${PH - 24} V${-PH + 24} Q${-PW - 20} ${-PH - 20} ${-PW + 24} ${-PH - 20}Z ${hole}" fill="#16181B"/>`;
    s += rect(-PW + 26, -PH + 66, 128, 44, "#16181B", 22) + txt(-PW + 90, -PH + 98, 28, "#FFFFFF", "MAMA") + circ(PW - 46, PH - 44, 25, "#F0433A") + `<path transform="translate(${PW - 60} ${PH - 58}) scale(1.16) rotate(135 12 12)" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" fill="#FFFFFF"/>`;
    return s;
  }
  function momSet() {
    makeSet("mom", [
      { Z: 1200, html: svgAt(-600, -600, 1200, 1500, kitchen()) },
      { Z: 1000, html: P2.el("mm", LOOK.mama, 0, 386) + svgAt(-400, -300, 800, 900, armP("mmR", LOOK.mama, 33)) },
      { Z: 990, html: svgAt(-1600, -1400, 3200, 2800, momFrame()) },
    ]);
  }
