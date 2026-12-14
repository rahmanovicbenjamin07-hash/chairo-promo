  /* ================= the people ================= */
  const DK = "#2B1D18", AUB = "#7A3420", NEWC = "#E0A046";
  const LOOK = {
    him: { shirt: "#3E7CB1", top: "puffer", hair: "clean", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false },
    himB: { shirt: "#3E7CB1", top: "puffer", hair: "wild", hairC: DK, beard: "wild", beardC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false },
    himH: { shirt: "#5B8C5A", top: "sweater", acc2: "#D6EDB8", hair: "clean", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false },
    her: { shirt: "#E7B23C", top: "sweater", acc2: "#FBF3DF", hair: "long", hairC: AUB, lashes: 1, lipC: "#B5483F", skin: S.a, pants: "#5A4A78", browC: "#5A2414", browW: 5, belt: false },
    her2: { shirt: "#E7B23C", top: "sweater", acc2: "#FBF3DF", hair: "shoulder", hairC: NEWC, lashes: 1, lipC: "#C8343B", earrings: "#E7C266", skin: S.a, pants: "#5A4A78", browC: "#9A6420", browW: 5, belt: false },
    kid: { shirt: "#E5674B", top: "hoodie", acc2: "#C44E36", hair: "bowl", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 6, belt: false },
    bar: { shirt: "#FBF8F0", top: "tee", hair: "side", hairC: "#B5692E", skin: S.a, pants: "#2B3A55", apron: "#2E7A78", browC: "#8A4A1E", browW: 5, belt: false },
  };
  const GY = 620, XO = -142, XI = 146, XK = 240, KS = 0.64;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const portrait = (id, look, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${f1(w * 235 / 180)}" viewBox="-10 -2 180 235">${P2.svg(id, look)}</svg>`;
  /* the shopping bag: bread and leeks */
  const bagG = (id) => `<g id="${id}">${path("M-26 -70 Q-34 -128 -20 -136 Q-6 -128 -10 -70Z", "#D9964A")}${line("M-26 -120 L-14 -112 M-27 -104 L-14 -96", "#B5742E", 4)}${line("M10 -66 L22 -140", "#8FBF6A", 9)}${line("M18 -66 L34 -128", "#6FA04E", 9)}${path("M-44 -78 L44 -78 L38 34 H-38Z", "#E3C08A")}${path("M-44 -78 L44 -78 L42 -60 H-42Z", "#CFA568")}</g>`;
  /* the dog: origin at the paws */
  const dog = (id) => `<g id="${id}"><g id="${id}T">${path("M44 -46 Q78 -62 74 -92 Q62 -74 36 -64Z", "#D9CBB4")}</g>${rect(-34, -70, 80, 46, "#F6EEDF", 22)}${rect(-30, -34, 15, 36, "#F6EEDF", 6)}${rect(-8, -34, 15, 36, "#D9CBB4", 6)}${rect(26, -34, 15, 36, "#F6EEDF", 6)}<g id="${id}H">${circ(-34, -88, 33, "#F6EEDF")}${ell(-56, -78, 21, 15, "#FFFFFF")}${ell(-72, -84, 8, 6, INK)}${path("M-22 -116 Q2 -112 0 -74 Q-14 -70 -22 -88Z", "#8A5A3B")}<g id="${id}O">${circ(-44, -96, 8, "#FFFFFF")}${circ(-46, -95, 4.5, INK)}</g>${line("M-66 -70 Q-56 -64 -48 -70", INK, 3.5)}</g></g>`;

  /* ---------------------------------------------------------------- THE DOOR, CUT IN HALF ---------------------------------------------------------------- */
  function wallSection() {
    /* left: the stairwell; right: home */
    let s = rect(-3000, -2400, 3000, 3400, "#E9E4D3") + rect(-3000, 330, 3000, 670, "#7FB8A8") + rect(-3000, 322, 3000, 10, "#5E9A8A");
    s += rect(-250, -90, 120, 160, "#8A9AA0", 6) + rect(-240, -80, 100, 140, "#BFE0EA") + line("M-190 -80 V60 M-240 -12 H-140", "#8A9AA0", 6);
    s += rect(-70, 236, 34, 46, "#5E6A70", 6) + circ(-53, 254, 8, "#E7C266") + rect(-62, 268, 18, 6, "#FBF8F0", 2);
    s += rect(0, -2400, 3000, 3400, "#F2B8A0"); for (let i = 0; i < 24; i++) s += rect(14 + i * 62, -2400, 26, 3400, "#EEAB90");
    s += rect(0, 586, 3000, 60, "#FBF3DF");
    /* the photo: mum, the boy and a very hairy dad */
    s += rect(104, -82, 164, 134, "#8A5A3B", 7) + rect(113, -73, 146, 116, "#CFE6EA") + `<svg x="113" y="-73" width="146" height="116.8" viewBox="0 0 180 144">${rect(0, 104, 180, 40, "#7FB07A")}<g id="wpA">${portrait("ph1", LOOK.himB, 2, 10, 104)}</g><g id="wpB">${portrait("ph4", LOOK.him, 4, 18, 96)}</g>${portrait("ph2", LOOK.her, 84, 30, 88)}${portrait("ph3", LOOK.kid, 64, 84, 56)}</svg>`;
    return s;
  }
  const slab = () => `${rect(-17, -2400, 34, 2556, "#C9BFA8")}${rect(-21, 150, 42, 16, "#8A5A3B", 3)}`;
  function doorSet() {
    makeSet("hall", [
      { Z: 1060, html: svgAt(-3000, -2400, 6000, 3400, `<g transform="translate(0 0)">${wallSection()}</g>`) },
      { Z: 1040, html: svgAt(-3000, 590, 6000, 1500, planks(612, 2000, 640, { tones: ["#D9A066", "#CF945A", "#E0AB74", "#C98D52"] }) + rect(-3000, 612, 3000, 1500, "#C4BFB1") + line("M-3000 676 H0 M-3000 770 H0 M-3000 900 H0", "#AEA99B", 5) + [60, 150, 240, 330, 420].map((x) => line(`M${-x} 612 L${-x * 2.6} 1200`, "#AEA99B", 5)).join("")) + svgAt(-300, 600, 320, 80, ell(-120, 636, 112, 15, "#6A5A4A") + ell(-120, 632, 112, 14, "#8A7460")) },
      { Z: 1030, html: svgAt(-60, 100, 300, 560, `<g id="dPan">${rect(0, 146, 168, 476, "#A8693A", 4)}${rect(20, 196, 128, 170, "#95592E", 6)}${rect(20, 396, 128, 190, "#95592E", 6)}${circ(146, 404, 11, "#E7C266")}</g>`) },
      { Z: 1000, html: P2.el("hm", LOOK.him, 0, GY), on: (t) => t < c.day2 + 0.14 },
      { Z: 1000, html: P2.el("wf", LOOK.her, XI, GY), on: (t) => t < c.day2 + 0.14 },
      { Z: 1000, html: P2.el("h2", LOOK.himH, XI, GY), on: (t) => t >= c.day2 + 0.14 },
      { Z: 1000, html: P2.el("w2", LOOK.her2, XO, GY), on: (t) => t >= c.day2 + 0.14 },
      { Z: 996, html: svgAt(-200, 300, 500, 420, dog("dg")) },
      { Z: 990, html: svgAt(-500, 0, 1000, 800, `<g id="day1">${armP("hmL", LOOK.him) + bagG("bg") + `<g id="bgF">${fingers("bgf", S.a)}</g>` + armP("hmR", LOOK.him) + armP("wfL", LOOK.her) + armP("wfR", LOOK.her)}</g><g id="dayB">${armP("h2L", LOOK.himH) + armP("h2R", LOOK.himH) + armP("w2L", LOOK.her2) + armP("w2R", LOOK.her2)}</g>`) },
      { Z: 988, html: P2.el("kd", LOOK.kid, XK, GY) + svgAt(100, 100, 400, 600, armP("kdL", LOOK.kid, 19) + armP("kdR", LOOK.kid, 19) + `<g id="snp">${line("M0 0 L-8 -36", S.a, 12)}<g id="snpB">${line("M0 0 L8 -36", S.a, 12)}</g></g>`) },
      { Z: 985, html: svgAt(-60, -2500, 120, 3400, slab() + `<g id="dEdge">${rect(-12, 164, 24, 458, "#A8693A", 3)}${rect(-12, 164, 8, 458, "#8A5130", 3)}${rect(-34, 396, 24, 13, "#E7C266", 6)}${rect(10, 396, 24, 13, "#E7C266", 6)}${rect(-18, 258, 36, 14, "#E7C266", 4)}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- THROUGH THE PEEPHOLE ---------------------------------------------------------------- */
  const PR = 226;
  function peepSet() {
    const bend = (y, d) => `M-900 ${y} Q0 ${y + d} 900 ${y}`;
    makeSet("peep", [
      { Z: 1400, html: svgAt(-1400, -1200, 2800, 2600, rect(-1400, -1200, 2800, 2600, "#E9E4D3") + path("M-900 210 Q0 120 900 210 V1400 H-900Z", "#7FB8A8") + line(bend(210, -90), "#5E9A8A", 10) + path("M-900 430 Q0 300 900 430 V1400 H-900Z", "#B9B4A6") + path("M-330 -170 Q-240 -200 -150 -206 V90 Q-240 98 -330 120Z", "#8A9AA0") + path("M-316 -154 Q-240 -180 -164 -188 V74 Q-240 82 -316 102Z", "#BFE0EA") + line("M210 -210 Q290 -190 360 -150 V360", "#8A5A3B", 16)) },
      { Z: 1000, html: P2.el("pm", LOOK.him, 0, 520) + svgAt(-600, -300, 1200, 1300, armP("pmL", LOOK.him, 42) + bagG("pbg") + `<g id="pbF">${fingers("pbf", S.a, 1.5)}</g>` + armP("pmR", LOOK.him, 42)), on: (t) => t < c.day2 },
      { Z: 1000, html: P2.el("pw", LOOK.her2, 0, 520) + svgAt(-600, -300, 1200, 1300, armP("pwL", LOOK.her2, 42) + armP("pwR", LOOK.her2, 42)), on: (t) => t >= c.day2 },
      { Z: 990, html: svgAt(-400, -400, 800, 1100, `<g id="pph">${rect(-104, -206, 208, 412, "#16181B", 34)}${rect(-92, -194, 184, 388, "#24466A", 25)}${rect(-30, -184, 60, 16, "#0b0b0b", 8)}<g id="lck">${rect(-30, -22, 60, 48, "#FFFFFF", 10)}<path d="M-18 -22 V-42 Q-18 -62 0 -62 Q18 -62 18 -42 V-22" stroke="#FFFFFF" stroke-width="10" fill="none"/></g>${txt(0, 74, 25, "#FFFFFF", "Lice nije")}${txt(0, 104, 25, "#FFFFFF", "prepoznato")}${rect(-34, 176, 68, 6, "#FFFFFF", 3)}</g><g id="pphF">${fingers("pphf", S.a, 2)}</g>`) },
      { Z: 985, html: svgAt(-3000, -3000, 6000, 6000, `<path fill-rule="evenodd" d="M-3000 -3000 H3000 V3000 H-3000Z M${-PR} 0 a${PR} ${PR} 0 1 0 ${2 * PR} 0 a${PR} ${PR} 0 1 0 ${-2 * PR} 0Z" fill="#A8693A"/>${[-330, -110, 110, 330].map((x) => rect(x - 3, -3000, 6, 3000 - PR - 60, "#95592E") + rect(x - 3, PR + 60, 6, 3000, "#95592E")).join("")}<circle cx="0" cy="0" r="${PR + 13}" fill="none" stroke="#E7C266" stroke-width="30"/><circle cx="0" cy="0" r="${PR + 1}" fill="none" stroke="#B8923C" stroke-width="7"/>`) },
    ]);
  }
