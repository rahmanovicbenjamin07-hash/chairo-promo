  /* ================= the people ================= */
  const AUB = "#A9502B", DK = "#C9923E";
  const LOOK = {
    maja: { shirt: "#E8637A", top: "hoodie", acc2: "#C94C63", hair: "mbun", hairC: AUB, skin: S.a, pants: "#F2C6CF", boot: "#F7F3E8", browC: "#7E3A1F", lashes: 1, lipC: "#B5483F", browW: 5, belt: false },
    majaC: { shirt: "#D8B07A", top: "coat", acc2: "#E8637A", hair: "mbun", hairC: AUB, skin: S.a, pants: "#F2C6CF", slip: 1, browC: "#7E3A1F", lashes: 1, lipC: "#B5483F", browW: 5, shades: 1, belt: false },
    maja2: { shirt: "#2E7A78", top: "coat", acc2: "#E8637A", hair: "mbun", hairC: AUB, skin: S.a, pants: "#2B3A55", browC: "#7E3A1F", lashes: 1, lipC: "#B5483F", browW: 5, belt: false },
    denis: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA", hair: "shag", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#8A5E20", browW: 7, belt: false },
    denisS: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA", scarf: "#E7B23C", hair: "shag", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#8A5E20", browW: 7, belt: false },
    denisH: { shirt: "#F4F1EA", top: "shirt", hair: "half", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#8A5E20", browW: 7, belt: false },
    denis2: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA", hair: "clean", hairC: DK, skin: S.a, pants: "#3F5C8A", browC: "#8A5E20", browW: 7, belt: false },
    mirela: { shirt: "#2E7A78", top: "cardigan", acc2: "#F4EEE2", hair: "mperm", hairC: "#8E6AAE", glasses: 1, earrings: GOLD, lipC: "#C8343B", lashes: 1, skin: S.b, pants: "#3A3F4A", apron: "#E8A0B4", browC: "#6E4F8C", browW: 5, belt: false },
    vendor: { shirt: "#5B8C5A", top: "sweater", acc2: "#E8D9B8", hair: "fade", hairC: "#8A8F93", stache: "#8A8F93", skin: S.b, pants: "#3A3F4A", apron: "#C8573B", browC: "#777E83", belt: false },
    damir: { shirt: "#C8343B", top: "puffer", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#2B2B33", browC: "#A04A20", belt: false },
  };
  const GY = 600;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  /* a small phone in a hand: the screen towards us, the push on it */
  const miniPhone = (id, wp) => `<g id="${id}">${rect(-27, -50, 54, 100, "#16181B", 11)}${`<rect id="${id}w" x="-23" y="-46" width="46" height="92" rx="8" fill="${wp}"/>`}${rect(-9, -42, 18, 6, "#000", 3)}${rect(-20, -22, 40, 19, "#1C1C1E", 5)}${rect(-17, -18, 10, 10, "#F2EFE6", 3)}${rect(-4, -18, 20, 4, "#F2EFE6", 2)}${rect(-4, -11, 15, 4, "#9A9AA0", 2)}</g>`;
  const fingers = (id, sk) => `<g id="${id}">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g>`;
  const perfume = (id) => `<g id="${id}">${rect(-15, -26, 30, 42, "#9CCBD6", 7)}${rect(-15, -8, 30, 24, "#7FB4C4", 7)}${rect(-7, -38, 14, 13, GOLD, 3)}${rect(-9, -46, 18, 9, INK, 3)}</g>`;
  const puffs = (id) => Array.from({ length: 6 }, (_, i) => `<g id="${id}${i}" opacity="0">${circ(0, 0, 9 + (i % 3) * 3, "#E6F3F6")}</g>`).join("");

  /* ---------------------------------------------------------------- HOME ---------------------------------------------------------------- */
  const MX = -106, HDX = 112, PCARD = { x: -455, y: 150, Z: 1250 };
  const HW = { wall: "#F5C9A6", st: "rgba(255,255,255,.2)", low: "#E39A7B", lowL: "#EAA98C", trim: "#FBF3DF" };
  function homeWall() {
    let s = rect(-4000, -3000, 8000, 4400, HW.wall);
    for (let x = -4000; x < 4000; x += 116) s += rect(x, -3000, 42, 3300, HW.st);
    s += rect(-4000, 300, 8000, 1200, HW.low) + rect(-4000, 286, 8000, 20, HW.trim);
    for (let x = -3990; x < 4000; x += 260) s += rect(x + 20, 336, 220, 400, HW.lowL, 10);
    // the window, in the middle: an evening sky, the roofs, a plant on the sill
    s += rect(-150, -330, 320, 380, HW.trim, 10) + rect(-128, -308, 276, 336, "#8FB4E0") + rect(-128, -120, 276, 148, "#F3B7A0") + path("M-128 28 V-40 L-70 -96 L-12 -40 V28Z", "#6E7FB8") + path("M-12 28 V-70 H70 V28Z", "#5C6CA6") + path("M70 28 V-20 L110 -64 L148 -20 V28Z", "#7B8CC4");
    s += [[-84, -24], [-50, -24], [10, -48], [38, -48], [10, -14]].map(([x, y]) => rect(x, y, 16, 20, "#FBE08F", 2)).join("") + rect(4, -308, 12, 336, HW.trim) + rect(-176, 28, 372, 22, HW.trim, 6);
    s += path("M96 28 l8 -44 h44 l8 44z", "#C8573B") + [[126, -20, -30], [126, -20, 0], [126, -20, 30]].map(([x, y, r]) => ell(x, y - 34, 12, 38, "#3F8A58", `transform="rotate(${r} ${x} ${y})"`)).join("");
    s += rect(270, -260, 130, 160, WOODD, 6) + rect(282, -248, 106, 136, "#BFE0EA") + path("M282 -112 V-160 L320 -200 L350 -165 L388 -190 V-112Z", "#5F9C78") + circ(362, -222, 12, "#F6D36B");
    return s;
  }
  function fridge() {
    let s = rect(-590, 0, 270, 610, "#DCE6E8", 22) + rect(-590, 0, 18, 610, "#C3D0D4", 8) + rect(-590, 320, 270, 8, "#A9BAC0") + rect(-348, 96, 14, 150, CHROME2, 7) + rect(-348, 356, 14, 120, CHROME2, 7);
    s += `<g transform="rotate(-3 ${PCARD.x} ${PCARD.y})">${postcard(PCARD.x, PCARD.y)}</g>` + rect(-560, 40, 44, 34, "#F6D36B", 2, 'transform="rotate(5 -538 62)"') + rect(-420, 254, 60, 46, "#F4F1EA", 2, 'transform="rotate(-4 -390 277)"') + line("M-408 268 h36 M-408 280 h26", "#9AA5AA", 3) + circ(-390, 256, 6, "#2F7FA8");
    return s;
  }
  /* Damir under the Ferris wheel: the proof */
  function postcard(x, y) {
    const w = 190, h = 136; let s = rect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, "#FBF8F0", 5);
    s += `<svg x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" viewBox="0 0 380 272">` + rect(0, 0, 380, 272, "#9FD0E8") + path("M0 232 Q90 206 190 224 Q290 206 380 230 V272 H0Z", "#7DB36A");
    s += `<g transform="translate(104 146) scale(.94)">${circ(0, 0, 86, "none", 'stroke="#C8343B" stroke-width="8"')}${circ(0, 0, 66, "none", 'stroke="#C8343B" stroke-width="4"')}${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return line(`M0 0 L${f1(86 * Math.cos(a))} ${f1(86 * Math.sin(a))}`, "#C8343B", 4); }).join("")}${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + 0.2; return rect(86 * Math.cos(a) - 11, 86 * Math.sin(a) - 8, 22, 20, "#E9573F", 4); }).join("")}${circ(0, 0, 11, "#8E2A30")}${path("M-8 0 L-44 118 H-30 L0 14 L30 118 H44 L8 0Z", "#8E2A30")}</g>`;
    s += `<g transform="translate(206 64) scale(.98)"><g id="dmr">${P2.svg("dmr0", LOOK.damir)}</g></g>`;
    s += rect(0, 0, 380, 50, "#C8343B") + txt(190, 37, 35, "#fff", "POZDRAV IZ BEČA", 'letter-spacing="0.5"') + `</svg>`;
    return s + circ(x, y - h / 2 - 4, 9, "#2F7FA8");
  }
  const homeDoor = () => rect(320, 10, 250, 600, HW.trim, 4) + rect(344, 34, 202, 576, "#B98B6E") + rect(344, 520, 202, 90, "#8A5A3B") + rect(404, 120, 82, 110, "#D8C2A0", 4);
  const homeLeaf = () => `<g id="leafH"><g transform="translate(-546 0)">${rect(344, 34, 202, 576, "#5C8C7C", 4)}${rect(368, 62, 154, 210, "#6FA291", 8)}${rect(368, 306, 154, 250, "#6FA291", 8)}${circ(366, 290, 11, GOLD)}${circ(445, 150, 8, GOLD)}</g></g>`;
  function homeTable() {
    const s = rect(-700, 500, 1400, 300, "#8A5A3B", 0) + rect(-700, 500, 1400, 20, "#A87142") + rect(-700, 520, 1400, 6, "rgba(0,0,0,.18)");
    const cup = (x, col) => path(`M${x + 18} 470 q18 0 16 14 q-2 12 -18 10`, "none", `stroke="${col}" stroke-width="7"`) + ell(x, 502, 32, 6, "#F4F1EA") + rect(x - 20, 462, 40, 39, col, 8) + ell(x, 464, 18, 5, "#5E3E26");
    return s + cup(-96, "#E8637A") + cup(86, "#3F6FB0") + `<g id="vase" opacity="0"><g transform="translate(4 474) scale(.34)">${bouquet()}</g>${path("M-20 466 H28 L22 506 H-14Z", "#7FB4C4")}${rect(-23, 460, 54, 9, "#9CCBD6", 4)}</g>`;
  }
  /* Denis walks to the door and out of it */
  const leaveK = (t) => (t >= c.home2 ? 0 : E(c.leave + 0.04, c.leave + 0.66, t, lin));
  function homeSet() {
    makeSet("home", [
      { Z: 1400, html: svgAt(-4000, -3000, 8000, 4400, homeWall()) },
      { Z: 1130, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: PCARD.Z, html: svgAt(-700, -100, 1400, 800, fridge() + homeDoor()) },
      { Z: 1000, html: P2.el("hm", LOOK.maja, MX, GY) + P2.el("hm2", LOOK.denis2, MX, GY) },
      { Z: 1000, zf: (t) => lerp(1000, 1235, leaveK(t)), html: P2.el("hd", LOOK.denis, HDX, GY) + P2.el("hd2", LOOK.maja2, HDX, GY) },
      { Z: 1250, html: svgAt(300, 0, 300, 640, homeLeaf()) },
      { Z: 1000, html: svgAt(-600, -300, 1200, 1100, armP("hmL", LOOK.maja) + armP("hm2L", LOOK.denis2) + miniPhone("mph", "#2B3F63") + armP("hmR", LOOK.maja) + armP("hm2R", LOOK.denis2) + `<g id="mphF">${fingers("mpf", S.a)}</g>` + armP("hdL", LOOK.denis) + armP("hd2L", LOOK.maja2) + perfume("pbt") + armP("hdR", LOOK.denis) + armP("hd2R", LOOK.maja2) + `<g id="pbF">${fingers("pbf", S.a)}</g>` + puffs("pf")) },
      { Z: 880, html: svgAt(-800, 300, 1600, 600, homeTable()) },
    ]);
  }
