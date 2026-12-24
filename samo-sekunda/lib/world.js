/* lib/world.js: the ONE set of the film, the tall column (register: W2.SET.column). Everything the story passes stands on the same vertical line, x = 0:
     shop (floor y 640, ceiling 0) → slab 1 → Haris's flat (floor −180, ceiling −880) → slab 2 → roof (−1060) → evening city (far layers) → clouds.
   A slab = the ceiling seen from below (80) + the cut face (50) + the floor above seen from above (100). Its two holes are ellipses round x = 0; whatever goes
   through is hidden by the FRONT part of the slab (slabFront: from the ceiling hole's near rim up to the floor hole's near rim), so the chair, Tarik and the pole
   really pass through. Holes are off until W2.COL.hole(n, 1).
   The chair: base, pump (viewer-right, Kenan's foot) and release lever (viewer-left) stay on the shop floor; the seat group rides at −H;
   the telescopic pole is redrawn between them (W2.COL.pole). */
(function () {
  const W = window.W2, { rect, circ, ell, path, line, txt, svgAt, planks, clockG, f1, lerp, setA, setT, setO, INK, GOLD, CHROME, CHROME2, byId } = W;
  const G = { FY: 640, C1: 0, F2: -180, C2: -880, F3: -1060, HR: 188, HX: 0 };
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`;
  const jit = (i, s) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
  /* a broken round hole: 30 jagged points on an ellipse */
  const ring = (y, rx, ry, seed, k = 1) => Array.from({ length: 30 }, (_, i) => { const a = i / 30 * Math.PI * 2, q = k * (0.93 + 0.13 * jit(i, seed)); return [rx * q * Math.cos(a), y + ry * q * Math.sin(a)]; });
  const P = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ");

  /* ================= slabs ================= */
  const X0 = -2600, XW = 5200;
  function slabArt(y0, o) {
    let s = rect(X0, y0 - 80, XW, 80, o.ceil) + rect(X0, y0 - 8, XW, 8, "rgba(0,0,0,.10)");
    for (let x = X0; x < X0 + XW; x += 200) s += path(`M${x} ${y0} L${x * 1.12} ${y0 - 80}`, "none", `stroke="rgba(0,0,0,.05)" stroke-width="4"`);
    s += rect(X0, y0 - 130, XW, 50, "#A9573E"); for (let r = 0; r < 2; r++) for (let x = X0 + r * 30; x < X0 + XW; x += 60) s += rect(x, y0 - 129 + r * 25, 57, 22, (Math.round(x / 30) + r) % 3 ? "#B9634A" : "#C27053", 2);
    s += rect(X0, y0 - 84, XW, 7, "#E9E1D2");
    return s + `<svg x="${X0}" y="${y0 - 230}" width="${XW}" height="100" viewBox="${X0} ${y0 - 230} ${XW} 100" overflow="hidden">${o.floor(y0)}</svg>` + rect(X0, y0 - 134, XW, 8, o.lip);
  }
  const cracks = (y, rx, ry, seed, col) => [0.12, 0.3, 0.42, 0.62, 0.83, 0.95].map((q, i) => { const a = q * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), r1 = 1.16 + 0.1 * jit(i, seed), r2 = 1.34 + 0.16 * jit(i + 9, seed); return `M${f1(rx * 0.98 * c)} ${f1(y + ry * 0.98 * s)} L${f1(rx * r1 * c + 6)} ${f1(y + ry * r1 * s)} L${f1(rx * r2 * c - 4)} ${f1(y + ry * r2 * s)}`; }).map((d) => path(d, "none", `stroke="${col}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"`)).join("");
  /* a hole = the whole slab broken open: the ceiling's broken rim, the brick sides, the floor's broken rim, one dark gap between them. Everything that goes through
     is drawn in FRONT of it, so a head is never cut off by a slab. COL.hole(n, k): 0 = whole, 0 → 1 = it breaks open. */
  function holes(n, y0) {
    const yc = y0 - 40, yf = y0 - 180, R = G.HR, bt = y0 - 130, bb = y0 - 80, up = ring(yf, R, 26, n + 5), lo = ring(yc, R, 13, n);
    /* the sides: rows of bricks broken at different lengths, stepped, so it reads as a wall smashed open and not as a round thing */
    const st = (q) => { const rows = [[yf + 4, 6], [yf + 26, -10], [bt, 16], [bt + 25, -14], [bb, 8], [bb + 18, -6]]; let d = []; rows.forEach(([y, o], i) => { const y2 = i < 5 ? rows[i + 1][0] : yc; d.push([q * (R * 0.95 + o), y], [q * (R * 0.95 + o + 5 * (i % 2 ? 1 : -1)), y2]); }); return d; };
    const gap = P([...up.slice(15), ...st(1), ...lo.slice(0, 16), ...st(-1).reverse()]) + "Z";
    const beam = (q) => path(`M${q * (R + 8)} ${bt - 32} L${q * (R * 0.64)} ${bt - 32} L${q * (R * 0.7)} ${bt - 20} L${q * (R * 0.6)} ${bt - 8} H${q * (R + 8)}Z`, "#A9764A") + line(`M${q * (R + 4)} ${bt - 24} H${q * R * 0.72} M${q * (R + 4)} ${bt - 15} H${q * R * 0.72}`, "#855734", 2.5);
    return g(`ho${n}`, path(P(ring(yf, R + 9, 32, n + 7)) + "Z", "#E3D5BD") + path(P(ring(yc, R + 10, 20, n + 2)) + "Z", "#D9CDB8") + `<linearGradient id="hg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E5446"/><stop offset=".45" stop-color="#453028"/><stop offset="1" stop-color="#2F211C"/></linearGradient>`
      + path(gap, `url(#hg${n})`) + beam(1) + beam(-1) + cracks(yc, R, 22, n, "#8F8474") + cracks(yf, R, 28, n + 3, "rgba(70,40,25,.55)"), 'opacity="0"');
  }
  const S1 = { ceil: "#F6F1E6", lip: "#7D4F2E", floor: (y0) => planks(y0 - 230, y0 - 130, y0 - 180, { vy: y0 - 900, w: 104, tones: ["#A9764A", "#A06E43", "#B48052", "#996740"], ln: "#855734" }) };
  const S2 = { ceil: "#FBE9D8", lip: "#77757F", floor: (y0) => { let s = rect(X0, y0 - 230, XW, 100, "#A7A2AB"); for (let i = 0; i < 260; i++) s += ell(X0 + 20 * i + 14 * jit(i, 1), y0 - 222 + 86 * jit(i, 2), 5, 2.2, i % 2 ? "#938E99" : "#BBB6BE"); return s + rect(X0, y0 - 230, XW, 12, "rgba(40,30,60,.22)"); } };

  /* ================= the shop ================= */
  const DR = { x0: -440, x1: -224, y0: 128 };
  const street = (x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${rect(0, 0, w, h, "#F0A98A")}${rect(0, 0, w, h * 0.3, "#C98FA8")}${rect(0, h * 0.24, w, h * 0.14, "#E09C99")}${[[0, 0.5, "#7C6A92", 0.2], [0.44, 0.34, "#93759A", 0.3], [0.7, 0.4, "#6E6088", 0.14]].map(([a, b, col, d], k) => rect(a * w, d * h, b * w, h, col) + [0, 1, 2, 3, 4].map((r) => [0, 1].map((q) => rect(a * w + 8 + q * b * w / 2, d * h + 26 + r * 62, Math.max(8, b * w / 2 - 18), 34, (r * 3 + q + k) % 3 ? "#FFD98C" : "#5A4E74", 4)).join("")).join("")).join("")}${rect(0, h * 0.86, w, h * 0.14, "#6B6278")}${rect(0, h * 0.86, w, 8, "#8D8399")}</svg>`;
  function shopWall() {
    let s = rect(X0, 0, XW, 640, "#ECE5D8"); for (let x = 128; x < 470; x += 34) s += rect(x, 0, 20, 604, "#DCC8A8");
    s += rect(X0, 0, XW, 14, "#D8CDB8") + rect(X0, 600, XW, 40, "#CFC6B6");
    s += g("signG", rect(150, 20, 176, 86, INK, 16) + txt(238, 58, 33, GOLD, "BRKO", 'letter-spacing="4"') + txt(238, 92, 30, "#F2EFE6", "BARBER", 'letter-spacing="2"'));
    s += rect(-124, 172, 248, 356, "#2B2C30", 28) + rect(-112, 184, 224, 332, "#C9DDE3", 20) + path("M-70 184 L-24 184 L-112 340 V256Z M20 184 L52 184 L-76 420 L-104 420Z", "rgba(255,255,255,.45)");
    s += rect(286, 262, 128, 14, "#8E6A45", 5) + g("btl1", rect(352, 212, 26, 50, "#C8343B", 8)) + g("btl2", rect(384, 194, 22, 68, "#2E7A78", 7) + rect(389, 182, 12, 14, INK, 3)) + g("shPh", rect(290, 252, 48, 10, "#1B1D20", 4) + rect(292, 250, 44, 3, "#CFE6F2", 1.5), 'opacity="0"');
    /* the door (left), evening street outside */
    s += rect(DR.x0 - 16, DR.y0 - 16, DR.x1 - DR.x0 + 32, 640 - DR.y0 + 16, "#3A3B40", 8) + street(DR.x0, DR.y0, DR.x1 - DR.x0, 640 - DR.y0) + ell(-332, 652, 118, 12, "#5A4E74");
    /* the leaf stands open toward us, on its right hinge */
    s += path("M-226 126 L-190 108 V672 L-226 642Z", "#3A3B40") + path("M-219 150 L-197 140 V430 L-219 424Z", "#BFD6E0") + rect(-203, 442, 7, 54, CHROME, 3);
    /* the bench (right) under a big poster */
    s += rect(690, 150, 200, 250, "#5E3E26", 6) + rect(702, 162, 176, 226, "#2E7A78", 3) + circ(790, 262, 52, GOLD) + rect(750, 340, 80, 12, "#F2EFE6", 6);
    return s;
  }
  const bench = () => rect(340, 562, 300, 26, "#9A6B43", 8) + rect(340, 582, 300, 12, "#7A5234", 4) + [352, 482, 610].map((x) => rect(x, 592, 16, 50, "#5E3E26", 3)).join("");
  /* the pendant lamp he rises past: its shade hangs at the height of his ear on the second pump */
  const lamp = () => g("lampG", line("M-122 0 V66", "#3C3F46", 4) + path("M-134 64 h24 l18 34 h-60Z", "#2E7A78") + ell(-122, 98, 30, 5, "#FFE9A8") + circ(-122, 100, 11, "#FFF3C4"));

  /* ================= Haris's flat ================= */
  function flatWall() {
    const T = G.C2, B = -410 + 0; let s = rect(X0, T, XW, 660, "#EDBF9E"); void B;
    for (let x = X0; x < X0 + XW; x += 84) s += rect(x, T, 12, 660, "#E7B591");
    s += rect(X0, T, XW, 16, "#F7E3CC") + rect(X0, -254, XW, 26, "#F7EAD8");
    /* window on the evening, curtains */
    s += rect(-560, -800, 176, 260, "#F7F3E8", 8) + street(-548, -788, 152, 236) + rect(-476, -788, 8, 236, "#F7F3E8") + path("M-580 -816 H-520 Q-530 -640 -556 -470 H-580Z", "#4E7F78") + path("M-364 -816 H-424 Q-414 -640 -388 -470 H-364Z", "#4E7F78") + rect(-596, -824, 250, 14, "#8E5F38", 6);
    /* a framed picture between him and the hole, a shelf over the right side */
    s += rect(-214, -790, 118, 150, "#8E5F38", 6) + rect(-203, -779, 96, 128, "#F7F3E8", 3) + path("M-203 -690 L-172 -734 L-150 -706 L-130 -740 L-107 -700 V-651 H-203Z", "#4E7F78") + circ(-130, -756, 10, "#E7C266");
    s += rect(86, -640, 240, 14, "#8E5F38", 5) + rect(104, -700, 22, 60, "#C8343B", 3) + rect(128, -712, 20, 72, "#2E6F8E", 3) + rect(150, -692, 24, 52, "#E0A93A", 3) + rect(176, -706, 18, 66, "#F2EFE6", 3) + path("M224 -640 h36 l-5 -34 h-26Z", "#B86B3E") + path("M242 -672 Q212 -712 196 -706 Q214 -678 238 -670 Q236 -724 250 -734 Q256 -700 246 -672 Q276 -706 288 -698 Q270 -674 242 -672Z", "#5E8F4A");
    return s;
  }
  const flatLamp = () => rect(-540, -430, 8, 240, "#6B4A2E", 3) + ell(-536, -188, 34, 8, "#6B4A2E") + path("M-574 -430 H-498 L-514 -496 H-558Z", "#FFE3A0") + rect(-574, -434, 76, 6, "#E7C266", 3);
  const rug = () => ell(-330, -166, 230, 26, "#C8553D") + ell(-330, -168, 196, 20, "#E9D8B8") + ell(-330, -170, 160, 15, "#C8553D");
  const SOFA = { x: -330 };
  const sofaBack = () => rect(-484, -412, 308, 190, "#34507A", 34) + rect(-474, -400, 142, 150, "#3E5E8E", 24) + rect(-328, -400, 142, 150, "#3E5E8E", 24);
  const sofaFront = () => rect(-478, -272, 296, 38, "#4A6CA0", 16) + rect(-478, -240, 296, 44, "#34507A", 10) + rect(-500, -330, 46, 134, "#3E5E8E", 20) + rect(-206, -330, 46, 134, "#3E5E8E", 20) + rect(-486, -200, 18, 16, "#6B4A2E", 3) + rect(-192, -200, 18, 16, "#6B4A2E", 3);
  const lap = (x, y, col) => rect(x - 50, y - 86, 100, 38, col, 16) + [-1, 1].map((q) => rect(x + q * 26 - 16, y - 74, 32, 66, col, 12) + ell(x + q * 28, y - 6, 22, 10, "#F2EFE6")).join("");

  /* ================= the roof ================= */
  function roofArt() {
    const y = -1110; let s = rect(X0, y - 44, XW, 46, "#8E6A78") + rect(X0, y - 54, XW, 14, "#B58A8E", 3);
    s += rect(-420, y - 170, 96, 140, "#A9573E", 3) + [0, 1, 2, 3, 4].map((r) => rect(-420, y - 168 + r * 27, 96, 3, "#8C4632")).join("") + rect(-430, y - 182, 116, 16, "#7D3E2C", 4);
    s += line(`M330 ${y - 20} V${y - 250} M296 ${y - 240} H364 M304 ${y - 214} H356 M312 ${y - 188} H348`, "#4B4660", 7);
    s += line(`M-250 ${y - 20} V${y - 90}`, "#4B4660", 7) + ell(-246, y - 108, 40, 40, "#D9D3DE") + ell(-240, y - 104, 30, 32, "#BDB5C6") + line(`M-246 ${y - 108} L-214 ${y - 130}`, "#4B4660", 5);
    return s;
  }

  /* ================= the evening: sky, hills, city (drawn in screen-like px, scaled up for the far depths) ================= */
  const sky = () => `<svg class="lsvg" style="left:-16000px;top:-24000px" width="32000" height="44000" viewBox="0 0 32000 44000"><defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F6DB3"/><stop offset=".3" stop-color="#7D83C4"/><stop offset=".5" stop-color="#D59AB4"/><stop offset=".62" stop-color="#F6B08C"/><stop offset=".72" stop-color="#FFD69A"/><stop offset="1" stop-color="#FFE2AE"/></linearGradient></defs><rect width="32000" height="44000" fill="url(#skyG)"/></svg>`;
  const block = (x, w, h, col, s, y = 0) => { let q = rect(x, y - h, w, h + 900, col) + rect(x - 3, y - h - 6, w + 6, 10, "rgba(255,255,255,.18)"); const nx = Math.max(1, Math.floor((w - 12) / 30)), px = (w - nx * 30 + 12) / 2; for (let r = 0; r < Math.floor((h + 420) / 40); r++) for (let i = 0; i < nx; i++) q += rect(x + px + i * 30, y - h + 18 + r * 40, 18, 23, jit(r * 7 + i, s) > 0.42 ? "#FFDF96" : "rgba(40,30,70,.30)", 2); return q; };
  const minaret = (x, y, h, col = "#F3E4DA") => rect(x - 9, y - h, 18, h + 300, col) + rect(x - 16, y - h * 0.72, 32, 9, "#D9BFC0", 3) + rect(x - 12, y - h * 0.72 + 9, 24, 10, col) + path(`M${x - 13} ${y - h} H${x + 13} L${x} ${y - h - 62}Z`, "#5C6E8C") + line(`M${x} ${y - h - 62} v-14`, GOLD, 4) + path(`M${x - 1} ${y - h - 90} a8 8 0 1 0 8 10 a6.5 6.5 0 1 1 -8 -10Z`, GOLD);
  const dome = (x, y, r) => rect(x - r, y - 40, 2 * r, 400, "#E7D2CC") + path(`M${x - r} ${y - 40} A${r} ${r * 0.92} 0 0 1 ${x + r} ${y - 40}Z`, "#6F8E93") + line(`M${x} ${y - 40 - r * 0.92} v-14`, GOLD, 4) + [-0.5, 0, 0.5].map((q) => rect(x + q * r - 7, y - 24, 14, 26, "#FFDF96", 7)).join("");
  const church = (x, y, h) => [-34, 34].map((d) => rect(x + d - 17, y - h, 34, h + 300, "#D9B9A6") + rect(x + d - 21, y - h - 4, 42, 8, "#C2998A") + rect(x + d - 6, y - h + 20, 12, 28, "#5A4668", 6) + path(`M${x + d - 19} ${y - h - 4} H${x + d + 19} L${x + d} ${y - h - 72}Z`, "#6D4F78") + line(`M${x + d} ${y - h - 72} v-24 M${x + d - 7} ${y - h - 88} h14`, GOLD, 3.5)).join("") + path(`M${x - 18} ${y - h * 0.62} L${x} ${y - h * 0.62 - 26} L${x + 18} ${y - h * 0.62} V${y + 300} H${x - 18}Z`, "#E4C8B4") + circ(x, y - h * 0.45, 10, "#FFDF96");
  function cityFar() {
    let s = path("M-1600 40 Q-1200 -150 -900 -60 Q-620 -230 -300 -110 Q-60 -40 160 -150 Q420 -270 700 -120 Q1000 -30 1600 -170 V1400 H-1600Z", "#B58CA8") + path("M-1600 90 Q-1100 -30 -760 40 Q-420 -80 -80 30 Q300 -60 620 30 Q1000 -70 1600 40 V1400 H-1600Z", "#9A7BA3");
    for (let i = 0; i < 46; i++) s += rect(-1500 + i * 66 + 20 * jit(i, 4), 34 + 34 * jit(i, 5), 26, 18, "#F1D3C0", 2) + path(`M${f1(-1504 + i * 66 + 20 * jit(i, 4))} ${f1(35 + 34 * jit(i, 5))} l17 -13 l17 13Z`, "#B5594C") + rect(-1492 + i * 66 + 20 * jit(i, 4), 41 + 34 * jit(i, 5), 6, 7, "#FFDF96");
    return s;
  }
  function cityMid() {
    let s = rect(-1600, 40, 3200, 1300, "#75618F"); [[-1300, 150, 150], [-1130, 120, 210], [-985, 170, 130], [-250, 120, 200], [-110, 130, 150], [60, 110, 225], [190, 130, 160], [800, 140, 180], [960, 160, 230], [1150, 150, 140]].forEach(([x, w, h], i) => { s += block(x, w, h, ["#8A6F9C", "#7C6595", "#97799F"][i % 3], i + 1, 60); });
    return s + church(-432, 70, 190) + block(-380, 100, 90, "#8A6F9C", 31, 60) + dome(392, 70, 58) + minaret(478, 70, 270) + minaret(-700, 60, 250) + dome(-775, 60, 56);
  }
  const house = (x, y, w, h, c, r) => rect(x, y - h, w, h + 700, c) + path(`M${x - 12} ${y - h} L${x + w * 0.2} ${y - h - w * 0.34} H${x + w * 0.8} L${x + w + 12} ${y - h}Z`, r) + rect(x + w * 0.66, y - h - w * 0.42, 14, 26, "#7D3E2C") + [0, 1, 2].map((q) => rect(x + 16 + q * (w - 50) / 2, y - h + 24, 20, 26, jit(q, x) > 0.35 ? "#FFDF96" : "#463A63", 2)).join("");
  const tree = (x, y, r) => circ(x, y - r, r, "#3F5A6B") + circ(x + r * 0.8, y - r * 0.6, r * 0.7, "#385062") + circ(x - r * 0.8, y - r * 0.6, r * 0.7, "#466375");
  function cityNear() {
    let s = rect(-1300, 120, 2600, 1300, "#43375F"); [[-1150, 220, 150], [-900, 190, 90], [-690, 170, 110], [-500, 210, 10], [-270, 170, 100], [-80, 150, 50], [90, 180, 110], [290, 190, -20], [500, 190, 40], [712, 200, 160], [930, 230, 100]].forEach(([x, w, h], i) => { s += block(x, w, h, ["#5E4F7D", "#6A5888", "#544672"][i % 3], i + 20); });
    s += line("M-190 -100 V-164 M-214 -156 H-166 M-208 -140 H-172 M170 -110 V-176 M146 -168 H194 M152 -152 H188", "#43375F", 6);
    /* the old quarter in front: red roofs, lit windows, trees */
    [[-1180, 330], [-980, 300], [-770, 340], [-560, 300], [-352, 336], [-130, 300], [70, 340], [270, 306], [470, 336], [690, 300], [900, 340]].forEach(([x, y], i) => { s += house(x, y, 170, 70, ["#CFA9A6", "#B98F9E", "#D9B9A6"][i % 3], ["#B5594C", "#A04C46", "#C2684F"][i % 3]); });
    for (let i = 0; i < 12; i++) s += tree(-1190 + i * 206, 352 + 14 * jit(i, 3), 34 + 10 * jit(i, 8));
    s += rect(-1300, 440, 2600, 900, "#4F4470"); for (let r = 0; r < 3; r++) for (let i = 0; i < 13; i++) s += house(-1240 + i * 196 + (r % 2) * 90, 480 + r * 110, 150, 44, ["#B98F9E", "#A98599", "#C7A3A0"][(i + r) % 3], ["#8F4644", "#A5524A", "#94493F"][(i * 2 + r) % 3]);
    return s;
  }
  const lay = (cy, dy, kk, body) => `<svg class="lsvg" style="left:0;top:0" width="10" height="10" viewBox="0 0 10 10" overflow="visible"><g transform="translate(0 ${f1(cy)}) scale(${f1(kk * 100) / 100})"><g transform="translate(0 ${dy})">${body}</g></g></svg>`;
  const birds = () => [[0, 0, 1], [46, 22, 0.8], [88, 2, 0.9], [-40, 30, 0.75]].map(([x, y, k]) => line(`M${x - 15 * k} ${y - 7 * k} Q${x - 6 * k} ${y - 11 * k} ${x} ${y} Q${x + 6 * k} ${y - 11 * k} ${x + 15 * k} ${y - 7 * k}`, "#3E4A7E", 4)).join("");
  /* a bank of cloud as big as the frame: it passes once and the others are there */
  const bank = () => { let s = rect(-420, -760, 840, 1500, "#FFF4EA", 120); for (let i = 0; i < 9; i++) for (const q of [-1, 1]) s += circ(q * (400 + 50 * jit(i, 6)), -720 + i * 180, 130 + 50 * jit(i, q + 9), "#FFF4EA"); for (let i = 0; i < 14; i++) s += circ(-380 + 760 * jit(i, 12), -640 + 1300 * jit(i, 13), 90 + 60 * jit(i, 14), i % 2 ? "#FFF0E6" : "#FFF9F2"); return s; };
  /* a cloud, w wide, its flat foot at 0 */
  const cloud = (id, w, col = "#FFF4EA", sh = "#F0C9C2") => { const k = w / 400, B = [[-140, -44, 52], [-78, -84, 66], [0, -108, 82], [82, -80, 66], [146, -42, 50]]; return g(id, `<g transform="scale(${k.toFixed(3)})">` + `<rect x="-196" y="-66" width="392" height="66" rx="33" fill="${sh}"/>` + B.map(([x, y, r]) => circ(x, y, r, col)).join("") + rect(-188, -76, 376, 62, col, 31) + "</g>"); };

  /* ================= the chair ================= */
  const chairBack = (L1, L2) => rect(-96, 318, 192, 82, L1, 30) + rect(-80, 330, 160, 58, L2, 22) + rect(-134, 384, 268, 206, L1, 42) + rect(-110, 404, 220, 166, L2, 30);
  const chairFront = (L1, L2) => rect(-138, 564, 276, 46, L1, 20) + rect(-138, 594, 276, 18, L2, 8) + rect(-168, 494, 42, 104, L1, 16) + rect(126, 494, 42, 104, L1, 16) + rect(-172, 484, 50, 18, CHROME, 9) + rect(122, 484, 50, 18, CHROME, 9) + rect(-30, 610, 60, 16, CHROME2, 5);
  /* the footrest with the client's shins + shoes (they ride with the seat) */
  const shins = (col) => rect(-62, 652, 124, 12, CHROME2, 6) + rect(-8, 616, 16, 40, CHROME2) + [-1, 1].map((q) => rect(q * 27 - 16, 556, 32, 84, col, 12) + ell(q * 29, 644, 23, 10, "#1c1c1c")).join("");
  const YS = 640 - 432 + 60;
  const cape = (col, col2, sx = 0.88) => { const y = YS, X = (v) => f1(v * sx); return `<path d="M-38 ${y + 172} Q${X(-96)} ${y + 186} ${X(-118)} ${y + 226} Q${X(-170)} ${y + 252} ${X(-176)} ${y + 300} L${X(-166)} ${y + 344} Q${X(-110)} ${y + 330} ${X(-78)} ${y + 350} Q${X(-38)} ${y + 334} 0 ${y + 352} Q${X(38)} ${y + 334} ${X(78)} ${y + 350} Q${X(110)} ${y + 330} ${X(166)} ${y + 344} L${X(176)} ${y + 300} Q${X(170)} ${y + 252} ${X(118)} ${y + 226} Q${X(96)} ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M${X(-120)} ${y + 262} Q${X(-104)} ${y + 296} ${X(-110)} ${y + 328} M${X(120)} ${y + 262} Q${X(104)} ${y + 296} ${X(110)} ${y + 328} M-24 ${y + 256} Q-14 ${y + 296} -26 ${y + 336} M34 ${y + 252} Q24 ${y + 290} 36 ${y + 334}" stroke="rgba(0,0,0,.10)" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${col2}"/>`; };
  /* base + pump + release lever: they never leave the shop floor */
  const base = () => ell(0, 672, 146, 23, CHROME2) + ell(0, 663, 146, 20, CHROME) + ell(-40, 657, 60, 6, "rgba(255,255,255,.5)") + path("M-42 660 L-34 604 H34 L42 660Z", CHROME2) + rect(-38, 598, 76, 14, CHROME, 6)
    + g("pump", line("M30 640 L116 634", CHROME2, 13) + rect(100, 620, 66, 18, "#2B2C30", 8) + [110, 124, 138, 152].map((x) => rect(x, 622, 5, 9, "#5A5D64", 2)).join("")) + g("lever", line("M20 652 L78 640", "#A9B1B7", 9) + circ(84, 638, 13, "#C8343B") + circ(80, 634, 4, "rgba(255,255,255,.6)"));
  const SEG = 300;
  /* the pole from yb (its foot) up to yt: one steel tube, a step thinner at every collar */
  function poleArt(yb, yt) {
    let s = ""; const n = Math.ceil((yb - yt) / SEG); if (yb - yt < 2) return s;
    /* the tubes hang on the seat: their collars travel up with every pump, so the pump is seen on the pole too */
    for (let i = n - 1; i >= 0; i--) { const b = yt + i * SEG, a = Math.min(yb, b + SEG), w = 28 + 20 * Math.pow(1 - Math.min(1, (yb - b) / 3900), 2); s += rect(-w / 2, b, w, a - b + 1, "#B9C0C6") + rect(-w / 2, b, w * 0.26, a - b + 1, "#8E979D") + rect(-w / 2 + w * 0.5, b, w * 0.2, a - b + 1, "#EDF1F3"); if (i) s += rect(-w / 2 - 6, b - 9, w + 12, 18, "#8E979D", 5) + rect(-w / 2 - 6, b - 9, w + 12, 6, "#DDE2E5", 3); }
    return s;
  }
  /* what fell from the ceiling, on the shop floor */
  const rubble = () => [[-150, 664, 26, 1], [-112, 690, 18, 2], [92, 700, 22, 3], [176, 676, 15, 4], [-206, 684, 13, 5], [34, 712, 16, 6]].map(([x, y, r, s]) => ell(x + 3, y + r * 0.42, r * 1.15, r * 0.3, "rgba(60,35,15,.18)") + path(P(Array.from({ length: 7 }, (_, i) => { const a = i / 7 * 6.283, q = r * (0.75 + 0.35 * jit(i, s)); return [x + q * Math.cos(a), y + q * 0.62 * Math.sin(a)]; })) + "Z", s % 3 ? "#F4F0E6" : "#C2705A") + path(P(Array.from({ length: 4 }, (_, i) => [x - r * 0.5 + i * r * 0.32, y - r * 0.34 + (i % 2) * 3])), "none", `stroke="rgba(0,0,0,.12)" stroke-width="3"`)).join("") + ell(-60, 684, 60, 8, "rgba(255,255,255,.55)") + ell(120, 690, 46, 6, "rgba(255,255,255,.55)");

  /* his cut hair on the floor, once Kenan is done */
  const tufts = () => [[-150, 704, 20], [58, 726, -12], [150, 718, 30], [-70, 730, 4], [200, 694, -24], [104, 742, 60]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${line("M-20 5 Q-8 -9 12 -5 M-15 9 Q-2 -3 17 3 M-9 -5 Q5 -13 19 -8 M-4 10 Q8 4 14 10", "#6A4022", 3.2)}</g>`).join("");

  /* the chair seen from behind, for the one turn at the end (hair above the backrest) */
  const seatBack = (L1, L2, hair, col) => circ(0, 336, 64, hair) + rect(-20, 380, 40, 40, "#F2C6A0") + path(`M-40 420 Q-104 452 -150 560 L-146 612 H146 L150 560 Q104 452 40 420Z`, col) + rect(-96, 392, 192, 40, L1, 18) + rect(-134, 404, 268, 206, L1, 42) + rect(-104, 428, 208, 156, L2, 26) + rect(-30, 606, 60, 20, CHROME2, 5);

  const COL = {
    G, S1, S2, DR, SOFA, slabArt, holes, shopWall, bench, lamp, flatWall, flatLamp, rug, sofaBack, sofaFront, lap, roofArt, sky, cityFar, cityMid, cityNear, lay, bank, cloud, birds,
    chairBack, chairFront, shins, cape, base, seatBack, rubble, tufts, YS, g, poleArt,
    hole: (n, k) => { const y = (n === 1 ? G.C1 : G.C2) - 110; setO(`ho${n}`, k > 0 ? 1 : 0); if (k > 0) setT(`ho${n}`, `translate(0 ${y}) scale(${(0.25 + 0.75 * k).toFixed(3)}) translate(0 ${-y})`); },
    pole: (id, yb, yt) => { const e = byId(id), k = `${f1(yb)}|${f1(yt)}`; if (e && e.__k !== k) { e.innerHTML = poleArt(yb, yt); e.__k = k; } },
  };
  W.COL = COL;
})();
