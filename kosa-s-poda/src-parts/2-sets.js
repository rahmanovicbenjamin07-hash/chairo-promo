  /* ---------------------------------------------------------------- the props of this story ---------------------------------------------------------------- */
  const HAIR1 = HAIRO, HAIR2 = "#86714F";
  /* one cut lock: three curved strands; (0,0) = its middle */
  const lockG = (col = HAIR1, col2 = HAIR2, s = 1) => `<g transform="scale(${s})">${line("M-20 8 Q-14 -18 10 -16 Q24 -14 20 2", col2, 11)}${line("M-22 14 Q-4 -10 16 -4", col, 10)}${line("M-14 18 Q4 2 22 10", col, 9)}</g>`;
  /* a tied lock for a frame: long strands held by a ribbon */
  const tressG = (a, b, rib) => line("M-18 -52 Q-34 -8 -14 56", a, 15) + line("M18 -52 Q34 -4 10 58", a, 15) + line("M-6 -56 Q-12 0 -2 62", b, 15) + line("M8 -56 Q12 0 4 54", a, 11) + rect(-26, -40, 52, 16, rib, 6) + circ(0, -32, 9, rib);
  /* the bag: (0,0) = the middle of its top edge */
  const BAGL = [[-34, 118, 20], [2, 124, -30], [36, 116, 60], [-18, 92, -50], [20, 94, 15], [-38, 80, 80], [42, 82, -20], [0, 68, 30]];
  const bagG = () => `<g id="bag">${path("M-66 0 H66 L72 142 Q72 152 60 152 H-60 Q-72 152 -72 142Z", "#E4EFF2", 'stroke="#7E98A1" stroke-width="4" stroke-linejoin="round"')}${BAGL.map(([x, y, r], i) => `<g id="bl${i}" transform="translate(${x} ${y}) rotate(${r})">${lockG()}</g>`).join("")}${rect(-66, 0, 132, 18, "#5E95B5", 4)}${line("M-54 34 L-60 120", "rgba(255,255,255,.8)", 7)}</g>`;
  const NFL = 8, FLOORL = [[-150, 716, 10], [-92, 742, -40], [-30, 756, 30], [40, 750, 70], [104, 738, -10], [160, 712, 40], [-196, 690, 60], [204, 688, -30]];
  const floorG = () => FLOORL.map((_, i) => `<g id="fl${i}">${lockG(HAIR1, HAIR2, 1.05)}</g>`).join("");
  /* the lawyer's envelope + his letter */
  const envG = (id) => `<g id="${id}" opacity="0">${rect(-196, -128, 392, 256, "#FBF8F0", 10, 'stroke="#C9BFA8" stroke-width="4"')}${line("M-192 -120 L0 26 L192 -120", "#C9BFA8", 5)}${circ(0, 22, 42, "#B5423C")}${txt(0, 39, 48, "#F7E6D8", "§")}${txt(0, 108, 40, INK, "ADVOKAT", 'letter-spacing="3"')}</g>`;
  const heartG = (x, y, s, col = "#C8343B") => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 16 C-34 -6 -24 -34 -8 -32 Q0 -31 0 -22 Q0 -31 8 -32 C24 -34 34 -6 0 16Z" fill="${col}"/>`;
  const letG = () => `<g id="let" opacity="0">${rect(-134, -26, 268, 372, "#FBF8F0", 6, 'stroke="#D6CDB8" stroke-width="3"')}${txt(0, 22, 30, INK, "ADVOKAT", 'letter-spacing="3"')}${line("M-104 40 H104", "#B5423C", 5)}
    <g id="optA">${rect(-112, 58, 224, 112, "#F0E6CF", 14)}<g transform="translate(0 114)">${lockG(HAIR1, HAIR2, 2)}</g></g><g id="orT">${txt(0, 208, 34, "#B5423C", "ILI")}</g><g id="optB">${rect(-112, 224, 224, 104, "#F0E6CF", 14)}${txt(-28, 290, 38, INK, "3.000 $")}${heartG(82, 284, 0.95)}</g></g>`;
  /* his wallet (open, empty) + the moth */
  const walG = () => `<g id="wal" opacity="0">${rect(-112, -22, 224, 112, "#8A5A3B", 14, 'stroke="#5E3E26" stroke-width="4"')}${path("M-96 -8 Q0 10 96 -8 V6 Q0 26 -96 6Z", "#3A2414")}${rect(-104, 10, 100, 74, "#B9804F", 10, 'stroke="#5E3E26" stroke-width="3"')}${rect(4, 10, 100, 74, "#B9804F", 10, 'stroke="#5E3E26" stroke-width="3"')}${rect(-92, 22, 76, 26, "#5E95B5", 5)}${rect(-92, 36, 76, 26, "#F2EFE6", 5)}${rect(-96, 48, 84, 28, "#A97343", 6)}${rect(16, 22, 76, 50, "none", 6, 'stroke="#7A4D31" stroke-width="3" stroke-dasharray="7 6"')}</g>`;
  const mothG = () => `<g id="moth" opacity="0"><g id="mwL">${path("M0 0 Q-34 -34 -44 -8 Q-40 16 0 8Z", "#CDBFA4", 'stroke="#8E7F63" stroke-width="3"')}</g><g id="mwR">${path("M0 0 Q34 -34 44 -8 Q40 16 0 8Z", "#CDBFA4", 'stroke="#8E7F63" stroke-width="3"')}</g>${ell(0, 4, 6, 15, "#6E6048")}${line("M-2 -10 Q-8 -22 -14 -22 M2 -10 Q8 -22 14 -22", "#6E6048", 2.5)}</g>`;
  const NBL = 6, billG = (i) => `<g id="rb${i}" opacity="0">${rect(-52, -66, 104, 132, "#FBF8F0", 4, 'stroke="#C9BFA8" stroke-width="3"')}${rect(-52, -66, 104, 32, "#5E95B5", 4)}${txt(0, -43, 21, "#FBF8F0", "RAČUN")}${line("M-36 -16 H36 M-36 4 H36 M-36 24 H10", "#B9AF98", 6)}${line("M16 46 H38", "#C8343B", 8)}</g>`;
  /* the cheque he offers */
  const chqG = () => `<g id="chq" opacity="0">${rect(-92, -52, 184, 104, "#DCE8D4", 8, 'stroke="#7F9A72" stroke-width="4"')}${txt(-24, 4, 33, INK, "3.000 $")}${heartG(66, 0, 0.75)}${line("M-74 32 H30", "#7F9A72", 5)}</g>`;
  /* a calendar page on the wall: a month + the year */
  const monG = (id) => `<g id="${id}">${rect(-94, -96, 188, 208, "#FBF8F0", 8, 'stroke="#D6CDB8" stroke-width="2.5"')}${rect(-94, -96, 188, 56, "#C8343B", 8)}<text class="y" x="0" y="-55" font-family="Plus Jakarta Sans" font-weight="800" font-size="38" fill="#FBF8F0" text-anchor="middle"></text><text class="n" x="0" y="58" font-family="Plus Jakarta Sans" font-weight="800" font-size="76" fill="${INK}" text-anchor="middle"></text></g>`;
  const calW = (id, n) => `${rect(-104, -110, 208, 234, WOODD, 10)}${monG(`${id}b`)}${[-40, 40].map((x) => rect(x - 6, -122, 12, 34, CHROME2, 5)).join("")}${Array.from({ length: n }, (_, i) => monG(`${id}${i}`)).join("")}`;
  function setMon(id, m, y) { const g = byId(id), a = g.querySelector(".n"), b = g.querySelector(".y"); if (a.textContent !== m) a.textContent = m; if (b.textContent !== y) b.textContent = y; }
  /* pages [month, year]; page i leaves at T[i] */
  function poseCal(id, t, pages, T) {
    let k = 0; T.forEach((q) => { if (t >= q) k++; }); setMon(`${id}b`, ...pages[k]);
    T.forEach((q, i) => { const u = (t - q) / 0.46, on = u >= 0 && u < 1; setA(`${id}${i}`, "opacity", on ? 1 : 0); if (!on) return; setMon(`${id}${i}`, ...pages[i]);
      setA(`${id}${i}`, "transform", `translate(${f1((i % 2 ? 60 : 110) * u)} ${f1(-70 * u + 620 * u * u)}) rotate(${f1((i % 2 ? -46 : 38) * u)}) scale(1 ${Math.max(0.2, Math.abs(Math.cos(u * 4))).toFixed(3)})`); });
  }
  /* reporters: a sleeve, a fist, a microphone; (0,0) = the fist, pointing up */
  const micG = (id, sl, col) => `<g id="${id}" opacity="0">${line("M0 60 V460", sl, 58)}${line("M0 10 V70", S.b, 36)}${rect(-13, -70, 26, 120, "#2B3036", 11)}${rect(-25, -84, 50, 40, col, 6)}${circ(0, -112, 33, "#3B4248")}${line("M-26 -124 H26 M-32 -108 H32 M-24 -94 H24 M-12 -140 V-84 M12 -140 V-84", "#565F66", 3)}${rect(-25, -14, 50, 46, S.b, 20)}${line("M-20 -2 H18 M-20 10 H18 M-18 22 H16", HO, 2.6)}</g>`;
  const tvG = () => `<g id="tvc" opacity="0">${line("M60 60 V460", "#3B4248", 64)}${rect(-60, -76, 220, 136, "#2B3036", 16)}${rect(-112, -46, 62, 78, "#3B4248", 8)}${circ(-104, -8, 36, "#141414")}${circ(-104, -8, 24, "#33485A")}${circ(-112, -16, 7, "#8FB3C6")}${rect(20, -104, 90, 32, "#3B4248", 8)}<circle id="rec" cx="130" cy="-48" r="11" fill="#C8343B"/></g>`;

  /* ================= THE SHOP: a small town in America, 2004 ================= */
  const SC = { wall: "#EBCF95", st: "rgba(255,255,255,.26)", wain: "#2F6E6A", wainL: "#397B76", trim: "#F7F0DC" };
  const WIN = { x: -330, y: -110, w: 330, h: 500 }, WCAL = { x: 338, y: -156, s: 1.22 }, WPH = { x: 338, y: 128, s: 1.5 };
  const moonD = (r) => circ(0, 0, r, "#EFEBDD") + [[-0.35, -0.3, 0.2], [0.3, -0.42, 0.13], [0.36, 0.16, 0.22], [-0.2, 0.36, 0.15], [-0.56, 0.16, 0.1], [0.04, -0.04, 0.09]].map(([a, b, q]) => circ(a * r, b * r, q * r, "#D3CDB9")).join("");
  function townG(w, h, night) {
    const p = night ? { sky: "#1C2740", a: "#33415F", b: "#2A3650", win: "#E7C266", r: "#222C44" } : { sky: "#A9D0E2", a: "#C9705A", b: "#E8DFC8", win: "#5F7F90", r: "#8C5A46" };
    let s = rect(0, 0, w, h, p.sky);
    if (night) s += [[40, 60], [96, 150], [290, 60], [300, 210], [60, 250], [200, 250], [150, 40]].map(([x, y]) => circ(x, y, 3.5, "#CFD6E6")).join("") + `<g transform="translate(176 132)">${moonD(70)}</g>`;
    else s += ell(70, 80, 54, 18, "#E9F3F7") + ell(104, 68, 38, 17, "#E9F3F7") + ell(270, 150, 50, 16, "#E9F3F7");
    /* a water tower, two brick houses, the road */
    s += line("M238 290 L226 420 M290 290 L302 420 M232 350 H296", p.r, 8) + path("M222 240 Q222 210 264 204 Q306 210 306 240 V286 Q264 304 222 286Z", night ? "#3B4A69" : "#DCE4E6");
    s += rect(-10, 320, 130, 200, p.a) + rect(-14, 308, 138, 16, p.r) + rect(120, 350, 96, 170, p.b) + path("M112 354 L168 316 L224 354Z", p.r);
    s += [[12, 344], [66, 344], [12, 396], [66, 396], [138, 376], [178, 376]].map(([x, y], i) => rect(x, y, 30, 36, night && i % 2 ? "#33415F" : p.win, 3)).join("");
    return s + rect(0, 440, w, 80, night ? "#1B2438" : "#8D9499") + rect(0, 432, w, 10, night ? "#33415F" : "#C9CED0");
  }
  function shopWall() {
    const { x, y, w, h } = WIN, L = x - w / 2, Tp = y - h / 2;
    let s = rect(-4200, -3000, 8400, 4400, SC.wall);
    for (let q = -4200; q < 4200; q += 130) s += rect(q, -3000, 50, 3300, SC.st);
    s += rect(-4200, 240, 8400, 1400, SC.wain) + rect(-4200, 222, 8400, 26, SC.trim);
    for (let q = -4180; q < 4200; q += 260) s += rect(q + 22, 284, 216, 400, SC.wainL, 10);
    s += `<rect id="dimW" x="-4200" y="-3000" width="8400" height="4400" fill="#1C2A58" opacity="0"/>`;
    s += rect(L - 26, Tp - 26, w + 52, h + 52, SC.trim, 10) + `<svg x="${L}" y="${Tp}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><g id="wDay">${townG(w, h, false)}</g><g id="wNig">${townG(w, h, true)}</g></svg>`;
    s += rect(x - 5, Tp, 10, h, SC.trim) + rect(L, y + 60, w, 10, SC.trim) + rect(L - 40, Tp + h + 20, w + 80, 22, SC.trim, 5);
    s += `<g transform="translate(${WCAL.x} ${WCAL.y}) scale(${WCAL.s})">${calW("cs", 3)}</g>`;
    /* the wall phone */
    s += `<g transform="translate(${WPH.x} ${WPH.y}) scale(${WPH.s})"><g id="wph">${rect(-44, -66, 88, 140, "#B5423C", 14, 'stroke="#74261F" stroke-width="4"')}${[0, 1, 2].map((r) => [0, 1, 2].map((q) => circ(-18 + q * 18, 8 + r * 18, 6, "#F7E6D8")).join("")).join("")}<g id="wphh">${path("M-62 -50 Q-62 -66 -46 -66 H46 Q62 -66 62 -50 V-34 Q62 -26 54 -26 H36 Q28 -26 28 -34 V-40 H-28 V-34 Q-28 -26 -36 -26 H-54 Q-62 -26 -62 -34Z", "#9C3631", 'stroke="#74261F" stroke-width="4"')}</g></g>
      <g id="wrl" opacity="0">${line("M-78 -50 q-14 20 0 44 M-96 -64 q-24 34 0 72 M78 -50 q14 20 0 44 M96 -64 q24 34 0 72", INK, 7)}</g></g>`;
    return s;
  }
  const SEAT = (t) => inW(t, c.town, c.ring) || inW(t, c.who, c.moon);
  const NIGHT = (t) => inW(t, c.night, c.phIn + 0.2);

  /* ================= THE MOON, 1969 ================= */
  const MG = { sky: "#10141C", far: "#8F9196", gr: "#B4B5B8", gr2: "#9C9DA2" };
  function moonSky() {
    let s = rect(-4200, -4000, 8400, 6000, MG.sky); for (let i = 0; i < 120; i++) { const h = (q) => { const v = Math.sin(i * q + 4.7) * 43758.5453; return v - Math.floor(v); }, x = h(12.9898) * 3000 - 1500, y = h(78.233) * 1500 - 1250; s += circ(x, y, 2.6 + (i % 3) * 1.6, i % 4 ? "#8E97A8" : "#E6EAF0"); }
    return s + `<g transform="translate(470 -120)"><circle r="112" fill="#3E7CA6"/>${path("M-84 -44 Q-50 -92 -8 -80 Q10 -50 -20 -36 Q-40 -10 -70 -10Z", "#5E9466")}${path("M22 -20 Q62 -40 92 -10 Q86 46 48 62 Q20 30 22 -20Z", "#5E9466")}${line("M-90 24 Q-40 6 6 24 M-60 66 Q-10 46 44 84 M-10 -96 Q30 -84 60 -84", "#E9F0F3", 14)}${path("M0 -112 A112 112 0 0 1 0 112 A150 150 0 0 0 0 -112Z", "rgba(8,12,20,.34)")}</g>`;
  }
  const crater = (x, y, r) => ell(x, y, r, r * 0.3, MG.gr2) + ell(x, y + r * 0.06, r * 0.8, r * 0.2, "#86888E");
  const moonHill = () => path("M-4200 560 Q-2600 470 -1400 540 Q-600 470 -60 530 Q500 480 1200 544 Q2400 480 4200 560 V2000 H-4200Z", MG.far);
  const moonGr = () => path("M-4200 620 Q-1200 580 0 612 Q1200 584 4200 620 V2600 H-4200Z", MG.gr) + crater(-330, 700, 92) + crater(360, 690, 70) + crater(-120, 660, 40) + crater(250, 860, 130) + crater(-420, 930, 150) + crater(560, 780, 60)
    + [[-250, 1040], [-196, 980], [-160, 914], [-112, 862], [-76, 812]].map(([x, y], i) => ell(x + (i % 2) * 34, y, 22 + i * -2, 11, "#8C8E94") + line(`M${x + (i % 2) * 34 - 14} ${y} h28`, "#74767C", 3)).join("");
  function landG() {
    /* (0,0) = the ground between its feet */
    let s = line("M-96 -120 L-176 -6 M96 -120 L176 -6 M-40 -110 L-60 -2 M40 -110 L60 -2", "#AEB5BA", 11) + [-176, -60, 60, 176].map((x) => ell(x, 0, 28, 9, "#868F95")).join("");
    s += path("M-118 -196 H118 L132 -164 V-110 L112 -84 H-112 L-132 -110 V-164Z", "#D9B25A", 'stroke="#9C7C34" stroke-width="4" stroke-linejoin="round"') + line("M-66 -192 L-84 -90 M0 -192 V-88 M66 -192 L84 -90 M-128 -138 H128", "#B9924A", 4);
    s += path("M-84 -196 L-96 -262 L-58 -330 H58 L96 -262 L84 -196Z", "#C9CED3", 'stroke="#868F95" stroke-width="4" stroke-linejoin="round"') + path("M-60 -282 L-22 -300 V-258Z M60 -282 L22 -300 V-258Z", "#2B3442") + rect(-24, -244, 48, 44, "#868F95", 4);
    return s + line("M0 -330 V-368", "#868F95", 6) + path("M-30 -384 Q0 -352 30 -384Z", "#C9CED3") + line("M-64 -84 L-64 -8 M-40 -84 V-8 M-64 -66 H-40 M-64 -48 H-40 M-64 -30 H-40", "#868F95", 4);
  }
  /* the suit over his body, in the client's own scale (gG). His head centre = (0, 384) */
  const SUIT = "#EDEFF0", SUIT2 = "#C9CFD3", SED = 'stroke="#A9B1B6" stroke-width="3.5" stroke-linejoin="round"';
  const suitB = () => rect(-74, 410, 148, 176, SUIT2, 22, SED) + circ(0, 384, 74, "#27313F");
  const suitL = () => [-1, 1].map((q) => line(`M${q * 28} 576 L${q * 34} 712`, "#A9B1B6", 55) + line(`M${q * 28} 576 L${q * 34} 712`, SUIT, 49) + line(`M${q * 34 - 23} 650 h46 M${q * 34 - 23} 662 h46`, SUIT2, 4) + rect(q * 36 - 31, 704, 62, 38, "#AEB5BA", 14, 'stroke="#868F95" stroke-width="3.5"') + rect(q * 36 - 33, 732, 66, 12, "#6E777D", 5)).join("");
  const suitF = () => path("M-50 456 Q-64 458 -64 486 L-60 596 Q0 612 60 596 L64 486 Q64 458 50 456Z", SUIT, SED) + rect(-34, 506, 68, 46, SUIT2, 8, SED) + circ(-16, 522, 6, "#C8343B") + circ(4, 522, 6, "#3E7CA6") + rect(14, 516, 12, 12, "#E7C266", 2) + line("M-24 540 H24", "#868F95", 4) + line("M-34 520 Q-58 530 -52 566 M34 520 Q58 530 52 566", "#868F95", 7)
    + rect(-48, 446, 96, 18, "#AEB5BA", 9, 'stroke="#868F95" stroke-width="3"') + `<circle cx="0" cy="384" r="74" fill="none" stroke="#868F95" stroke-width="13"/><circle cx="0" cy="384" r="74" fill="none" stroke="${SUIT}" stroke-width="8"/>` + line("M-56 356 Q-48 332 -28 322", "rgba(255,255,255,.75)", 7);

  /* ================= THE COLLECTOR'S ROOM ================= */
  const RC = { wall: "#6B3238", st: "rgba(255,255,255,.05)", wood: "#5A3A26", woodL: "#6E4830", brass: "#D9B25A" };
  function roomWall() { let s = rect(-4200, -3000, 8400, 4400, RC.wall); for (let q = -4200; q < 4200; q += 120) s += rect(q, -3000, 46, 4400, RC.st); return s + rect(-4200, 330, 8400, 1400, RC.wood) + rect(-4200, 312, 8400, 24, RC.brass); }
  const FRX = [-178, 62, 302], FRY = -236;
  const frameG = (id, x, y, tress, name, s = 1) => `<g id="${id}" transform="translate(${x} ${y})"><g transform="scale(${s})">${rect(-104, -128, 208, 256, RC.brass, 8, 'stroke="#9C7C34" stroke-width="4"')}${rect(-84, -108, 168, 160, "#F4EEDC", 4)}<g transform="translate(0 -28)">${tress}</g>${rect(-92, 66, 184, 48, "#2B2320", 6)}${txt(0, 99, name.length > 8 ? 25 : 29, "#F2E4BE", name, name.length > 8 ? "" : 'letter-spacing="1"')}</g></g>`;
  const deskG = () => rect(-700, 268, 1520, 34, "#94633F", 8) + rect(-680, 298, 1480, 900, "#7A4F33") + line("M-680 304 H800", "#4F301C", 6) + [-420, -88, 244].map((x) => rect(x, 330, 300, 150, "#85583A", 10, 'stroke="#4F301C" stroke-width="5"') + circ(x + 150, 404, 13, RC.brass) + rect(x, 500, 300, 150, "#85583A", 10, 'stroke="#4F301C" stroke-width="5"') + circ(x + 150, 574, 13, RC.brass)).join("");

  /* ================= ARMSTRONG'S HOME, 2005 ================= */
  const HC = { wall: "#B5CBD6", st: "rgba(255,255,255,.22)" };
  const HW = { x: 336, y: -176 };
  function homeWall() {
    let s = rect(-3200, -2600, 6400, 5200, HC.wall); for (let x = -3200; x < 3200; x += 150) s += rect(x, -2600, 64, 5200, HC.st);
    s += rect(-3200, 440, 6400, 30, "#F4F0E2");
    /* the most famous footprint, framed */
    s += rect(HW.x - 130, HW.y - 130, 260, 260, "#5E3E26", 8) + rect(HW.x - 112, HW.y - 112, 224, 224, "#A3A5AA") + `<g transform="translate(${HW.x} ${HW.y}) rotate(14)">${path("M-34 -84 Q0 -104 34 -84 Q44 -30 34 16 Q38 60 26 84 Q0 98 -26 84 Q-38 60 -34 16 Q-44 -30 -34 -84Z", "#6F7278")}${[-72, -54, -36, -18, 0, 18, 36, 54, 72].map((y) => line(`M-24 ${y} H24`, "#93959B", 8)).join("")}</g>`;
    return s + `<g transform="translate(-330 -170) scale(1.3)">${calW("ch", 4)}</g>`;
  }
  const COUCH = (h) => recol(h, { "#4C7A69": "#8C5F43", "#446E5F": "#7F553B", "#557F6F": "#986A4C", "#5C8776": "#A37454", "#34584B": "#593A27", "52,88,75": "89,58,39" });
  /* what he wants: a thought with the lock in it */
  const thG = () => `<g id="tho" opacity="0">${circ(-74, 104, 11, "#FBF8F0", `stroke="${INK}" stroke-width="4"`)}${circ(-50, 76, 17, "#FBF8F0", `stroke="${INK}" stroke-width="4"`)}${path("M-72 30 Q-104 22 -92 -14 Q-96 -56 -52 -56 Q-30 -88 10 -72 Q52 -88 70 -48 Q104 -36 92 2 Q98 40 58 42 Q36 66 0 50 Q-40 66 -72 30Z", "#FBF8F0", `stroke="${INK}" stroke-width="5"`)}<g transform="translate(0 -10)">${lockG(HAIR1, HAIR2, 1.9)}</g></g>`;

  /* his own frame, twice: behind the arms (the hug) and in front of them (held by its sides) */
  const myfG = (id) => `<g id="${id}" opacity="0">${frameG(`${id}i`, 0, 0, `<g transform="scale(1.15)">${tressG(HAIR1, HAIR2, "#E9A23B")}</g>`, "ARMSTRONG", 0.86)}</g>`;
  function buildSets() {
    makeSet("shop", [
      { Z: WZ, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: HZl, html: svgAt(-5000, 500, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1000, html: svgAt(-400, -300, 800, 1000, gM(rect(ZX - 63, 226, 126, 400, LOOK.fr.pants, 8))) },
      { Z: 1000, html: dM(P2.el("fr", LOOK.fr, ZX, ZY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, gC(chairBack())) },
      { Z: 1000, html: dG(P2.el("neil", LOOK.neil, 0, DY)), on: SEAT },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gC(chairFront())) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gG(lap(LOOK.neil.pants, 0, 548, 660, 39))), on: SEAT },
      { Z: 1000, html: svgAt(-600, -800, 1500, 1500, gG(`<g id="cape">${cape()}</g>`)), on: SEAT },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, floorG()) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, tagG("tag")) },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, gM(zArm("kR", LOOK.fr.shirt, S.b, 36) + zArm("kL", LOOK.fr.shirt, S.b, 36) + clothG("cloth") + bagG() + letG() + walG() + combG("comb") + kHand("hR") + scissG("sciss") + kHand("hL") + mothG())) },
      { Z: 1000, html: svgAt(-600, -400, 1200, 1400, Array.from({ length: NBL }, (_, i) => billG(i)).join("")), on: (t) => inW(t, c.bills, c.end1) },
      { Z: 1000, html: svgAt(-600, -300, 1400, 1200, micG("m0", "#5B7FA0", "#E9A23B") + micG("m1", "#8C5A46", "#3F8F7B") + micG("m2", "#4B4F57", "#C0563F") + tvG()), on: (t) => inW(t, c.press, c.ring) },
      { Z: 1000, html: svgAt(-600, -300, 1200, 1200, envG("env")) },
      { Z: 1000, html: svgAt(-2000, -2000, 4000, 4000, rect(-2000, -2000, 4000, 4000, "#1A2440", 0, 'opacity=".26"')), on: NIGHT },
    ]);
    makeSet("moon", [
      { Z: 2400, html: svgAt(-4200, -4000, 8400, 6000, moonSky()) },
      { Z: 1500, html: svgAt(-4200, 300, 8400, 1700, moonHill()) },
      { Z: 1300, html: svgAt(-900, -300, 900, 1100, `<g transform="translate(-400 640)">${landG()}</g>`) },
      { Z: 1000, html: svgAt(-600, -400, 1200, 400, `<g id="mname">${txt(0, -50, 78, "#F2EFE6", "NEIL", 'letter-spacing="6"')}${txt(0, 46, 96, "#F2EFE6", "ARMSTRONG", 'letter-spacing="2"')}</g>`) },
      { Z: 1000, html: svgAt(-4200, 500, 8400, 2100, moonGr()) },
      { Z: 1000, html: `<div id="mfl">${svgAt(-400, 0, 800, 900, gG(suitB() + suitL()))}${dG(P2.el("neilM", LOOK.neilM, 0, DY))}${svgAt(-400, 0, 800, 900, gG(zArm("aL", SUIT, "#AEB5BA", 42) + zArm("aR", SUIT, "#AEB5BA", 42) + suitF()))}</div>` },
    ]);
    makeSet("room", [
      { Z: WZ, html: svgAt(-4200, -3000, 8400, 4400, roomWall()) },
      { Z: 1000, html: svgAt(-600, -600, 1400, 900, frameG("fr0", FRX[0], FRY, tressG("#33261D", "#4A382B", "#B5423C"), "LINCOLN") + frameG("fr1", FRX[1], FRY, tressG("#6B4226", "#845636", "#3E7CA6"), "NAPOLEON") + frameG("fr2", FRX[2], FRY, tressG("#E8CF8C", "#D9B968", "#C86A7A"), "M. MONROE")) },
      { Z: 1000, html: dM(P2.el("co", LOOK.co, ZX, ZY)) },
      { Z: 1000, html: svgAt(-900, 300, 1900, 900, deskG()) },
      { Z: 1000, html: svgAt(-600, -300, 1400, 1100, gM(myfG("myfB") + zArm("cR", LOOK.co.shirt, S.b, 36) + zArm("cL", LOOK.co.shirt, S.b, 36) + myfG("myfF") + chqG() + kHand("chR") + kHand("chL"))) },
    ]);
    makeSet("home", [
      { Z: 1400, html: svgAt(-3200, -2600, 6400, 5200, homeWall()) },
      { Z: HZl, html: svgAt(-5000, 500, 10000, 1300, planks(560, 1800, 640, { tones: ["#B98A5E", "#AE7F54", "#C29468", "#A67850"] })) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, gF(COUCH(couchB()))) },
      { Z: 1000, html: dF(P2.el("neilH", LOOK.neil, 0, DY)) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, gF(COUCH(couchF()) + lap(LOOK.neil.pants, 0, 572, 692, 38))) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, gF(zArm("nR", LOOK.neil.shirt, S.a, 32))) },
      { Z: 1000, html: svgAt(-600, -400, 1400, 1200, `<g transform="translate(176 150)">${thG()}</g>`) },
    ]);
  }
