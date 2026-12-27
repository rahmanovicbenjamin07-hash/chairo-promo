/* lib/cast/cast.js: the cast of "Nešto sam zaboravio".
   TATA = one man in three states, all in ONE figure (no drawing swap): CAST.hair(id, { w, u, sx, sy, dx, dy }): w = 0 the bush … 1 wild (after both hands were in it),
     u = the one curl that springs up after he pulled his hand free (0 … 1.2), sx / sy = squash, dx / dy = the mass follows a pulling hand. The finished cut is his own look "tataC" (only in the shop).
   FEET: CAST.foot(id) → a leg end with three states (shoe | sock | slip), CAST.footOn(id, "slip"). Origin = the floor under the ankle, toes to +x.
   Kenan = identical to na-nulu / sjedi / kolika-je-plata. */
(function () {
  const S = P2.SKIN, f1 = (v) => Math.round(v * 10) / 10, lerp = (a, b, p) => a + (b - a) * p;
  const at = (id, k, v) => { const e = document.getElementById(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  Object.assign(P2.MOOD, {
    calm: ["eyesO", "browN", "mF"], talkU: ["eyesO", "browU", "mS"], hopeful: ["eyesO", "browU", "mS"], disappointed: ["eyesO", "lidK", "browS", "mD"], dry: ["eyesO", "lidK", "browN", "mF"], soft: ["eyesO", "browN", "mS"],
    think: ["eyesO", "browK", "mF"], wince: ["eyesC", "browA", "mE"], panic: ["eyesO", "browU", "mE"], shout: ["eyesO", "browU", "mL"], shoutS: ["eyesO", "browS", "mL"], worried: ["eyesO", "browS", "mW"], nervous: ["eyesO", "browS", "mZ"],
    joy: ["eyesO", "browU", "mG"], laugh: ["eyesH", "browU", "mG"], roar: ["eyesH", "browU", "mL"], bliss: ["eyesC", "browU", "mS"], bite: ["eyesO", "browU", "mP"], biteH: ["eyesH", "browU", "mP"], brow1: ["eyesO", "browK", "mF"], brow1S: ["eyesO", "browK", "mK"], oneEye: ["eyesO", "browK", "mW"], huh: ["eyesO", "browU", "mP"], sure: ["eyesO", "browK", "mK"],
  });
  const HC = "#33201A", HC2 = "#2A1914", HI = "rgba(255,214,176,.20)", LO = "rgba(0,0,0,.26)", LIP = "#E39A83";
  const curl = (x, y, r, a, c, w = 4.5) => { const q = a * Math.PI / 180, p = (u) => `${f1(x + r * Math.cos(q + u))} ${f1(y + r * Math.sin(q + u))}`; return `<path d="M${p(-1.25)} A${r} ${r} 0 0 1 ${p(1.15)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
  const lumps = (a) => a.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  /* a curly lock that ends in a hook: a tapered body + the hook */
  const lock = (d, w, c = HC) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* ---------- the overgrown bush: three drawings, B[0] is the one in the film ---------- */
  const B = [
    { /* wide, heavy at the sides, uneven: the left hangs lower, the right sticks out */
      back: [[80, 56, 62], [22, 62, 44], [138, 58, 44], [-10, 78, 32], [172, 70, 31], [-20, 112, 25], [178, 104, 24], [-8, 140, 21], [166, 134, 18], [6, 36, 32], [40, 6, 33], [80, -8, 35], [120, 2, 33], [154, 30, 32], [18, 160, 14], [186, 82, 17], [-32, 92, 16], [60, -26, 18], [104, -26, 16], [-4, 14, 17], [172, 44, 16]],
      front: [[26, 78, 17], [40, 62, 19], [58, 53, 19], [80, 50, 20], [101, 53, 18], [119, 62, 18], [134, 77, 16], [21, 96, 12], [139, 95, 12]],
      hi: [[-6, 76, 18, 190], [8, 34, 18, 225], [38, 4, 18, 248], [80, -12, 19, 268], [122, 0, 18, 292], [156, 28, 17, 322], [172, 70, 16, 350], [60, 26, 14, 250], [102, 24, 14, 285]],
      lo: [[24, 52, 15, 215], [54, 22, 15, 240], [96, 14, 15, 275], [134, 40, 15, 320], [-14, 112, 13, 170], [170, 104, 13, 10], [4, 98, 12, 150], [156, 88, 12, 30]],
      fh: [[42, 62, 11, 235], [80, 48, 12, 268], [118, 62, 11, 305]],
      locks: [["M72 54 Q57 66 60 80 Q65 92 75 86 Q80 79 73 75", 9], ["M108 56 Q119 64 117 75 Q113 83 106 79", 8]] },
    { back: [[80, 40, 62], [30, 40, 46], [130, 40, 46], [-4, 70, 34], [164, 70, 34], [8, 10, 30], [44, -18, 32], [84, -30, 34], [122, -18, 32], [154, 8, 30], [-10, 104, 22], [170, 104, 22]],
      front: [[26, 78, 16], [42, 64, 18], [62, 56, 18], [84, 54, 19], [106, 58, 18], [124, 68, 16], [136, 84, 13]],
      hi: [[0, 60, 18, 200], [12, 10, 17, 230], [46, -20, 18, 250], [84, -32, 18, 268], [122, -20, 17, 290], [156, 8, 16, 320]], lo: [[40, 30, 15, 230], [80, 10, 15, 268], [122, 30, 15, 310]], fh: [[44, 62, 11, 240], [84, 52, 12, 268], [122, 66, 10, 305]],
      locks: [["M66 62 Q54 76 60 88 Q66 98 74 91", 9]] },
    { back: [[84, 52, 60], [26, 74, 40], [142, 46, 48], [-6, 96, 28], [178, 64, 34], [190, 98, 24], [14, 40, 30], [48, 8, 32], [92, -14, 36], [136, -14, 34], [174, 18, 32], [-8, 126, 18], [182, 126, 17]],
      front: [[26, 80, 16], [42, 64, 18], [62, 54, 19], [86, 50, 20], [108, 52, 19], [128, 62, 18], [140, 80, 14]],
      hi: [[4, 60, 17, 205], [46, 6, 18, 245], [92, -16, 19, 268], [138, -16, 18, 290], [176, 18, 17, 320], [190, 66, 15, 350]], lo: [[40, 40, 15, 225], [90, 14, 15, 268], [140, 32, 15, 310]], fh: [[44, 62, 11, 240], [86, 48, 12, 268], [126, 60, 10, 305]],
      locks: [["M92 58 Q74 70 78 84 Q84 96 94 88", 10], ["M52 64 Q42 76 48 86", 8]] },
  ];
  /* charming, not a clown: the drawings above are taken in a little (k), the fringe a little higher */
  [[0.89, 0.83], [0.84, 0.74], [0.8, 0.74]].forEach(([kx, ky], v) => { const V = B[v], q = (kx + ky) / 2 + 0.03, X = (x) => f1(80 + (x - 80) * kx), Y = (y) => f1(72 + (y - 72) * ky); V.back = V.back.map(([x, y, r]) => [X(x), Y(y), f1(r * q)]); ["hi", "lo"].forEach((k) => { V[k] = V[k].map(([x, y, r, a]) => [X(x), Y(y), f1(r * 0.86), a]); }); V.front = V.front.map(([x, y, r]) => [x, y - 5, f1(r * 0.92)]); V.fh = V.fh.map(([x, y, r, a]) => [x, y - 5, r * 0.9, a]); });
  /* the wild tufts: they grow out of the mass with w */
  const TUFT = [[[20, 24, 21], [0, 10, 17], [-14, -4, 14], [-22, -18, 11], [-19, -29, 8], [-11, -33, 6]], [[62, 0, 20], [52, -18, 16], [44, -32, 13], [34, -42, 10], [24, -43, 7], [19, -37, 5]], [[116, 0, 20], [130, -14, 16], [140, -27, 13], [148, -38, 10], [157, -42, 7], [163, -37, 5]], [[148, 40, 20], [167, 28, 16], [182, 20, 13], [194, 10, 10], [198, 0, 7], [193, -7, 5]], [[6, 88, 17], [-13, 88, 14], [-26, 95, 11], [-35, 104, 8], [-34, 113, 6]], [[156, 90, 16], [174, 90, 13], [187, 96, 10], [195, 105, 8], [193, 113, 5]]];
  const bushBack = (id, V) => `<g id="hb_${id}"><g id="hw_${id}">${TUFT.map((a, i) => `<g id="hw${i}_${id}" fill="${HC}">${lumps(a)}${a.slice(1, 4).map(([x, y, r], q) => curl(x, y, r * 0.55, [225, 250, 300, 330, 200, 340][i], HI, 3.6)).join("")}</g>`).join("")}</g><g id="hu_${id}">${lock("M88 8 Q84 -24 94 -42 Q105 -58 118 -47 Q126 -36 114 -30", 14)}${lock("M91 -14 Q92 -32 101 -42", 3.6, HI)}</g><g fill="${HC}">${lumps(V.back)}</g>${V.hi.map((q) => curl(...q, HI, 5)).join("")}${V.lo.map((q) => curl(...q, LO, 4.6)).join("")}</g>`;
  const bushFront = (id, V) => `<g id="hf_${id}"><g fill="${HC}">${lumps(V.front)}<path d="M24 80 Q28 40 80 36 Q132 40 136 80 Q120 66 80 62 Q40 66 24 80Z"/></g>${V.fh.map((q) => curl(...q, HI, 4.4)).join("")}</g>`;
  const locksG = (id, V) => `<g id="hl_${id}">${V.locks.map(([d, w]) => lock(d, w) + lock(d.replace(/ Q[^Q]*$/, ""), 2.8, HI)).join("")}</g>`;
  const hair = (id, { w = 0, u = 0, sx = 1, sy = 1, dx = 0, dy = 0, r = 0 } = {}) => {
    const kx = sx * (1 + 0.05 * w), ky = sy * (1 + 0.07 * w), m = (p) => `translate(${f1(80 + dx * p)} ${f1(100 + dy * p)}) rotate(${f1(r * p)}) scale(${(1 + (kx - 1) * p).toFixed(3)} ${(1 + (ky - 1) * p).toFixed(3)}) translate(-80 -100)`;
    at(`hb_${id}`, "transform", m(1)); at(`hf_${id}`, "transform", m(0.35)); at(`hl_${id}`, "transform", m(0.5));
    TUFT.forEach(([[x, y]], i) => { const v = Math.max(0.01, Math.min(0.86, w * 1.2 - i * 0.05)); at(`hw${i}_${id}`, "transform", `translate(${x} ${y}) scale(${v.toFixed(3)}) translate(${-x} ${-y})`); at(`hw${i}_${id}`, "opacity", v > 0.05 ? 1 : 0); });
    at(`hu_${id}`, "opacity", u > 0.03 ? 1 : 0); at(`hu_${id}`, "transform", `translate(88 8) scale(${(0.8 + 0.2 * u).toFixed(3)} ${Math.max(0.01, u).toFixed(3)}) translate(-88 -8)`);
  };
  /* the beard of a man who hasn't been to the barber for months: full, a bit too long, uneven at the bottom */
  const beardLong = `<g class="brd"><g fill="${HC}"><path d="M20 98 Q15 150 42 170 Q80 188 118 170 Q145 150 140 98 L134 100 Q135 124 121 135 Q102 120 80 126 Q58 120 39 135 Q25 124 26 100Z"/>${lumps([[27, 138, 9], [33, 154, 11], [46, 167, 12], [63, 175, 11], [81, 179, 12], [99, 175, 11], [115, 166, 12], [128, 153, 10], [133, 137, 9]])}</g>${curl(48, 163, 9, 120, HI, 3.8)}${curl(80, 171, 9, 92, HI, 3.8)}${curl(112, 162, 9, 60, HI, 3.8)}${curl(35, 144, 7, 150, HI, 3.4)}${curl(125, 143, 7, 30, HI, 3.4)}<path d="M79 129 Q66 122 52 132 M81 129 Q94 122 108 132" stroke="${HI}" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;

  /* ---------- the finished cut: three drawings, CUT[1] is the one in the film ---------- */
  const fade = (id, y0, y1, w) => `<linearGradient id="fg_${id}" x1="0" y1="${y0}" x2="0" y2="${y1}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${HC}"/><stop offset=".45" stop-color="${HC}" stop-opacity=".62"/><stop offset="1" stop-color="${HC}" stop-opacity=".06"/></linearGradient><path fill="url(#fg_${id})" d="${[-1, 1].map((q) => `M${80 + q * 36} ${y0 - 14} Q${80 + q * 59} ${y0 + 6} ${80 + q * 61} ${y1} L${80 + q * (61 - w)} ${y1} L${80 + q * (57 - w)} ${y0 + 16} L${80 + q * 36} ${y0 + 8}Z`).join(" ")}"/>`;
  const beardCut = `<g class="brd"><path d="M20.5 110 Q22 150 52 162 Q80 171 108 162 Q138 150 139.5 110 L133 112 Q132 129 119 136 Q100 122 80 127 Q60 122 41 136 Q28 129 27 112Z" fill="${HC}"/><path d="M20.5 110 L21.5 96 L28.5 98 L27 113Z M139.5 110 L138.5 96 L131.5 98 L133 113Z" fill="${HC}" opacity=".6"/><path d="M44 152 Q80 166 116 152" stroke="${HI}" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>`;
  const CUT = [
    () => fade("a", 58, 104, 7) + `<g fill="${HC}"><path d="M35 72 Q30 40 52 28 Q80 14 110 28 Q130 40 125 72 Q118 65 106 66 L54 66 Q42 65 35 72Z"/>${lumps([[43, 47, 14], [54, 33, 14], [70, 24, 14], [88, 22, 14], [105, 29, 14], [117, 43, 14], [120, 57, 10], [40, 60, 10]])}</g>${[[52, 42, 9, 235], [70, 31, 9, 258], [89, 29, 9, 278], [107, 38, 9, 305]].map((q) => curl(...q, HI, 4.4)).join("")}${[[60, 54, 8, 250], [80, 48, 8, 268], [100, 54, 8, 295]].map((q) => curl(...q, LO, 4)).join("")}`,
    () => fade("b", 58, 104, 7) + `<g fill="${HC}"><path d="M33 75 Q26 42 48 28 Q82 8 118 26 Q134 42 127 75 Q104 61 78 63 Q50 63 33 75Z"/>${lumps([[43, 47, 12], [54, 33, 13], [70, 23, 14], [89, 19, 14], [107, 25, 13], [119, 39, 12], [123, 55, 8], [37, 60, 8]])}</g>${[[52, 40, 8, 235], [69, 30, 9, 255], [89, 26, 9, 275], [107, 33, 8, 300]].map((q) => curl(...q, HI, 4.2)).join("")}${[[58, 54, 8, 248], [79, 46, 8, 268], [101, 50, 8, 292]].map((q) => curl(...q, LO, 3.8)).join("")}`,
    () => fade("c", 58, 104, 7) + `<g fill="${HC}"><path d="M30 76 Q26 48 48 38 Q80 26 112 38 Q134 48 130 76 Q116 66 80 65 Q44 66 30 76Z"/>${lumps([[42, 50, 11], [56, 41, 11], [72, 36, 11], [88, 36, 11], [104, 41, 11], [118, 50, 11]])}</g>${[[56, 46, 7, 245], [80, 41, 7, 268], [104, 46, 7, 295]].map((q) => curl(...q, HI, 4)).join("")}`,
  ];

  /* ---------- clothes ---------- */
  const RED = "#B5442F", RED2 = "#8F3322", GREY = "#C7CBD1", GREY2 = "#A9AEB6", JEANS = "#3C5A8C";
  P2.TOP.openJ = () => `<path d="M58 186 Q80 196 102 186 L108 306 H52Z" fill="${GREY}"/><path d="M52 262 H108 V306 H52Z" fill="rgba(0,0,0,.05)"/><path d="M58 262 Q80 256 102 262 L106 296 H54Z" fill="rgba(0,0,0,.09)"/><path d="M52 300 H108" stroke="${GREY2}" stroke-width="8"/>`
    + `<path d="M46 197 Q46 171 80 171 Q114 171 114 197 Q108 212 80 214 Q52 212 46 197Z" fill="${GREY2}"/><path d="M56 194 Q62 182 80 182 Q98 182 104 194 Q96 202 80 203 Q64 202 56 194Z" fill="rgba(0,0,0,.20)"/><path d="M70 208 V240 M90 208 V236" stroke="#F4F2EC" stroke-width="3.6" stroke-linecap="round"/>`
    + `<path d="M46 190 Q40 188 34 200 L31 306 H56 L58 214 Q52 204 46 190Z M114 190 Q120 188 126 200 L129 306 H104 L102 214 Q108 204 114 190Z" fill="${RED}"/><path d="M102 214 L104 306 H129 L127 220Z" fill="rgba(0,0,0,.10)"/><path d="M57.5 214 L55.5 306 M102.5 214 L104.5 306" stroke="#E9DFD0" stroke-width="3" stroke-dasharray="3 3"/><path d="M42 184 Q32 190 36 208 L56 226 Q60 212 48 186Z M118 184 Q128 190 124 208 L104 226 Q100 212 112 186Z" fill="${RED2}"/><path d="M33 250 H55 L54 290 Q43 294 33 290Z M127 250 H105 L106 290 Q117 294 127 290Z" fill="rgba(0,0,0,.10)"/><path d="M32 250 H55.5 M128 250 H104.5" stroke="${RED2}" stroke-width="6" stroke-linecap="round"/>`;
  P2.TOP.wifeC = () => `<path d="M60 186 Q80 206 100 186 L104 306 H56Z" fill="#F3E9D8"/><path d="M60 186 Q80 208 100 186" fill="none" stroke="#D9CBB2" stroke-width="4"/><path d="M59 187 L55 306 M101 187 L105 306" stroke="rgba(0,0,0,.20)" stroke-width="5"/><path d="M31 296 H54 M106 296 H129" stroke="rgba(0,0,0,.16)" stroke-width="9"/>${[222, 248, 274].map((y) => `<circle cx="50" cy="${y}" r="3.4" fill="#F3E9D8"/>`).join("")}`
    + `<g><path d="M104 184 Q120 180 133 196 L137 262 Q124 268 110 262 L106 206Z" fill="#FBF8F0"/><path d="M107.5 222 L134.5 219 M108.5 236 L136 233 M109.5 250 L136.5 247" stroke="#D2694F" stroke-width="5"/><path d="M118 186 L122 262" stroke="rgba(0,0,0,.08)" stroke-width="4"/></g>`;
  const STR = "#3E79B8";
  P2.TOP.stripes = () => `<clipPath id="stpC"><path d="M30 218 Q30 188 60 186 L100 186 Q130 188 130 218 L128 306 L32 306Z"/></clipPath><g clip-path="url(#stpC)">${[206, 232, 258, 284].map((y) => `<path d="M28 ${y} Q80 ${y + 6} 132 ${y}" stroke="${STR}" stroke-width="12" fill="none"/>`).join("")}<path d="M112 186 V308 H132 V186Z" fill="rgba(0,0,0,.08)"/></g><path d="M60 187 Q80 202 100 187" stroke="${STR}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const CAPE = "#3F8F63", CAPE2 = "rgba(10,60,30,.2)";
  P2.TOP.capeC = () => `<g transform="translate(80 0)"><path d="M-38 180 Q-92 188 -112 228 Q-140 254 -144 302 L-138 342 Q-100 330 -72 348 Q-36 334 0 350 Q36 334 72 348 Q100 330 138 342 L144 302 Q140 254 112 228 Q92 188 38 180 Q0 192 -38 180Z" fill="${CAPE}"/><path d="M-74 264 Q-88 292 -82 332 M74 264 Q88 292 82 332" stroke="${CAPE2}" stroke-width="5" fill="none" stroke-linecap="round"/></g><path d="M50 188 Q52 170 80 170 Q108 170 110 188 Q96 198 80 198 Q64 198 50 188Z" fill="${GREY2}"/><path d="M48 192 Q80 208 112 192" stroke="#FBF8F0" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  P2.LONG.openJ = P2.LONG.wifeC = P2.LONG.stripes = 1;
  /* the wedding: the bow tie, the dress */
  const bow = (c, y = 193) => `<path d="M80 ${y} L58 ${y - 13} Q55 ${y} 58 ${y + 13}Z M80 ${y} L102 ${y - 13} Q105 ${y} 102 ${y + 13}Z" fill="${c}"/><circle cx="80" cy="${y}" r="5.4" fill="${c}"/>`;
  P2.TOP.groomZ = () => `<path d="M58 186 L80 256 L102 186 Q80 194 58 186Z" fill="#FBF8F0"/><path d="M58 186 L46 214 L58 222 L52 232 L80 272 L80 250Z M102 186 L114 214 L102 222 L108 232 L80 272 L80 250Z" fill="#46507A"/>${bow("#14161F")}<g fill="#FBF8F0"><circle cx="112" cy="236" r="6"/><circle cx="106" cy="231" r="5"/><circle cx="117" cy="230" r="5"/></g>`;
  P2.TOP.gownZ = () => `<path d="M58 186 Q80 214 102 186" fill="none" stroke="#DAD7E4" stroke-width="4"/><path d="M36 224 Q58 240 80 232 Q102 240 124 224" fill="none" stroke="#DAD7E4" stroke-width="4"/>`;

  /* ---------- heads of the others ---------- */
  /* the wife: chestnut, a loose knot on top, a soft side fringe, two strands at the ears */
  const CH = "#8A4B2A", CHI = "rgba(255,220,180,.30)";
  P2.HAIRBK.wife = () => `<g fill="${CH}"><path d="M14 112 Q8 36 80 34 Q152 36 146 112 L142 142 Q134 152 126 140 L34 140 Q26 152 18 142Z"/></g>`;
  P2.HAIR.wife = () => `<g id="wfK"><g fill="${CH}">${lumps([[78, 24, 21], [97, 18, 17], [63, 14, 14], [84, 4, 15]])}<path d="M104 8 Q117 0 121 9" stroke="${CH}" stroke-width="6" fill="none" stroke-linecap="round"/></g><path d="M66 22 Q75 8 95 12 M74 33 Q92 33 101 19" stroke="${CHI}" stroke-width="4.4" fill="none" stroke-linecap="round"/></g>`
    + `<path d="M18 116 Q12 40 80 36 Q148 40 142 116 Q138 92 126 82 Q104 78 96 58 Q80 86 44 88 Q28 94 18 116Z" fill="${CH}"/><path d="M96 58 Q99 48 95 40 M36 74 Q56 70 72 52 M112 56 Q126 62 132 78" stroke="${CHI}" stroke-width="4" fill="none" stroke-linecap="round"/>${lock("M20 108 Q12 128 20 144 Q26 154 20 160", 6.5, CH)}${lock("M140 108 Q148 126 141 142", 6.5, CH)}`;
  P2.HAIR.brideZ = (c) => `<path d="M16 118 Q10 40 80 36 Q150 40 144 118 Q138 92 124 84 Q104 78 94 60 Q78 86 44 88 Q26 96 16 118Z" fill="${CH}"/><g>${[[36, 58], [54, 46], [76, 40], [98, 41], [118, 51]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8" fill="${i % 2 ? "#FBF8F0" : "#F3C9CF"}"/><circle cx="${x}" cy="${y}" r="3" fill="#E7C266"/>`).join("")}</g>`;
  const VEIL = `<path d="M80 22 Q138 20 149 74 Q157 150 174 256 L152 262 L118 120 L42 120 L8 262 L-14 256 Q3 150 11 74 Q22 20 80 22Z" fill="#FBFBFD" stroke="#D3D8E4" stroke-width="3" stroke-linejoin="round"/>`;
  P2.HAIRBK.brideZ = () => VEIL;
  /* the boy: the same dark curls, short and neat */
  P2.HAIR.boy = () => `<g fill="${HC}"><path d="M22 104 Q14 50 48 36 Q80 24 112 36 Q146 50 138 104 Q134 86 126 78 L34 78 Q26 86 22 104Z"/>${lumps([[28, 74, 13], [34, 56, 15], [48, 41, 15], [66, 32, 15], [86, 30, 15], [106, 37, 15], [122, 50, 15], [132, 70, 13], [44, 70, 13], [62, 66, 13], [81, 65, 13], [100, 67, 13], [117, 71, 12]])}</g>${[[40, 52, 10, 230], [62, 38, 10, 255], [86, 34, 10, 275], [110, 44, 10, 305]].map((q) => curl(...q, HI, 4.4)).join("")}${[[58, 60, 9, 250], [82, 54, 9, 270], [106, 62, 9, 300]].map((q) => curl(...q, LO, 4)).join("")}`;
  /* his own wedding hair: short, combed (the photo shows him with a barber's work on his head) */
  P2.HAIR.groomH = () => `<path d="M21 106 Q16 46 80 41 Q144 46 139 106 L132 90 Q128 74 112 70 Q92 78 62 66 Q46 70 32 84Z" fill="${HC}"/><path d="M58 56 Q84 44 112 54" stroke="${HI}" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  /* ---------- feet: origin = the floor under the ankle, toes to +x ---------- */
  document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="chk" width="15" height="15" patternUnits="userSpaceOnUse"><rect width="15" height="15" fill="#F6EDDA"/><rect width="7.5" height="15" fill="#2C5FAE" opacity=".62"/><rect width="15" height="7.5" fill="#2C5FAE" opacity=".62"/></pattern><pattern id="chkB" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#F6EDDA"/><rect width="15" height="30" fill="#2C5FAE" opacity=".62"/><rect width="30" height="15" fill="#2C5FAE" opacity=".62"/></pattern></defs></svg>`);
  const FELT = "#F6EBD3", FELT2 = "#D8C7A3";
  const fluff = (pts, r) => `<g fill="${FELT}">${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${r + (i % 2) * 1.2}"/>`).join("")}</g>`;
  const slip = `<path d="M-23 -9 Q-27 -33 -10 -34 H8 Q24 -33 35 -22 Q43 -14 41 -8Z" fill="url(#chk)" stroke="#234E92" stroke-width="2"/><path d="M-24 -10 H40 Q47 -9 46 -4 Q45 1 38 1 H-22 Q-29 1 -29 -5 Q-29 -10 -24 -10Z" fill="${FELT}"/><path d="M-28 -3 Q-27 1 -22 1 H38 Q45 1 46 -4 L44 -3 H-28Z" fill="${FELT2}"/>${fluff([[-20, -33], [-12, -37], [-3, -37], [6, -36], [14, -31]], 6.6)}`;
  const shoe = `<path d="M-19 -8 L-19 -36 Q-18 -41 -11 -41 H9 Q15 -41 15 -34 L17 -26 Q36 -24 39 -8Z" fill="#7A4A2B"/><path d="M-21 -9 H40 Q43 -8 42 -3 Q42 1 38 1 H-19 Q-23 1 -23 -4 Q-23 -8 -21 -9Z" fill="#3A2417"/><path d="M4 -33 L15 -31 M5 -25 L18 -23" stroke="#E7D3A8" stroke-width="3.2" stroke-linecap="round"/><path d="M-19 -37 H14" stroke="#C9A77A" stroke-width="6" stroke-linecap="round"/>`;
  const sock = `<path d="M-15 -40 H11 L13 -22 Q34 -17 35 -7 Q35 0 27 0 H-12 Q-19 0 -18 -9Z" fill="#E9E4D8"/><path d="M22 -14 Q35 -10 35 -5 Q34 0 27 0 H20 Q17 -8 22 -14Z" fill="#C9C1B0"/>`;
  const foot = (id) => `<g id="${id}"><g id="${id}_shoe">${shoe}</g><g id="${id}_sock" opacity="0">${sock}</g><g id="${id}_slip" opacity="0">${slip}</g></g>`;
  const footOn = (id, k) => ["shoe", "sock", "slip"].forEach((q) => at(`${id}_${q}`, "opacity", q === k ? 1 : 0));
  /* a slipper from the front, toes to us (the chair shot). Origin = the middle of the sole's lower edge; about 120 wide */
  const slipFr = `<path d="M-50 -14 Q-60 -74 -38 -98 H38 Q60 -74 50 -14Z" fill="url(#chkB)" stroke="#234E92" stroke-width="3"/>${fluff([[-44, -92], [-33, -103], [-18, -109], [0, -111], [18, -109], [33, -103], [44, -92]], 14)}<path d="M-52 -26 Q0 -10 52 -26 Q62 -22 60 -8 Q56 6 40 8 Q0 14 -40 8 Q-56 6 -60 -8 Q-62 -22 -52 -26Z" fill="${FELT}"/><path d="M-59 -4 Q-54 7 -40 8 Q0 14 40 8 Q54 7 59 -4 Q30 4 0 4 Q-30 4 -59 -4Z" fill="${FELT2}"/>`;

  /* ================= THE RIG: a person = hips + feet + hands (world units, FY = the floor) =================
     CAST.man(id, look, o) → { back, fig, front }: three pieces of markup, painted in this order (legs + arms behind the body | the figure | arms in front).
     CAST.poseMan(id, look, st): st = { hx, hy (the hips; standing: hy = floor − 132 s), s, lean, head, mood, …everything P2.pose knows …, feet: [[x, y, rot, dir], …] (dir ±1 = where the toes point), shoe: "slip" | "shoe" | "sock" or a pair,
       knee: [±1, ±1], arms: [spec, spec] (0 = viewer's left) } · spec = { to: [x, y], hand, rot (added), sc, m (mirror), el (±1 forces the elbow's side), back (behind the body), off, free (the hand's angle is absolute) }
     returns { sh: [[x, y], …], h: [[x, y], …], w: [deg, …] }: shoulders, hands as drawn, the direction of each forearm */
  const D = Math.PI / 180, FYL = 640, byId = (i) => document.getElementById(i), LN = "rgba(110,55,25,.30)";
  const fing = (sk, a) => a.map(([x, y, h, w, r]) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${sk}" transform="rotate(${r} ${x} ${y + h})"/>`).join("");
  /* all hands: origin = the middle of the palm, fingers to −y, the wrist at y ≈ +26, the thumb on the right (+x) */
  const HAND = {
    open: (sk) => fing(sk, [[-16, -56, 50, 12.4, -5], [-5.4, -64, 58, 12.6, -1], [5.6, -62, 56, 12.4, 3], [16, -52, 46, 11.6, 8]]) + `<rect x="13" y="-28" width="13" height="42" rx="6.5" fill="${sk}" transform="rotate(38 20 14)"/><path d="M-22.5 -14 Q-25 18 -13 28 H13 Q25 18 22.5 -14Z" fill="${sk}"/><path d="M-10.8 -14 L-11.6 -46 M0 -14 V-50 M11 -14 L12.4 -44" stroke="${LN}" stroke-width="2.2" stroke-linecap="round"/><path d="M14 16 Q6 6 10 -4" stroke="${LN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    spread: (sk) => fing(sk, [[-15, -52, 48, 12, -24], [-6, -62, 56, 12.4, -8], [6, -61, 55, 12.2, 8], [15, -51, 46, 11.4, 23]]) + `<rect x="12" y="-30" width="13" height="44" rx="6.5" fill="${sk}" transform="rotate(56 18 14)"/><path d="M-22 -12 Q-24 18 -13 28 H13 Q24 18 22 -12 Q0 -22 -22 -12Z" fill="${sk}"/><path d="M13 14 Q5 5 8 -5" stroke="${LN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    rest: (sk) => `<path d="M-21 -12 Q-23 18 -13 28 H13 Q23 16 21 -12Z" fill="${sk}"/>` + fing(sk, [[-15.6, -46, 44, 11.8, 3], [-5.2, -53, 50, 12, 1], [5.4, -52, 49, 12, -1], [15.6, -43, 41, 11.2, -4]]) + `<path d="M-10.4 -10 L-9.8 -40 M0 -10 V-44 M10.4 -10 L9.6 -38" stroke="${LN}" stroke-width="2.2" stroke-linecap="round"/><rect x="13" y="-24" width="12" height="38" rx="6" fill="${sk}" transform="rotate(16 19 12)"/><path d="M14.5 10 Q14 -2 20 -14" stroke="${LN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    fist: (sk) => `<rect x="-19" y="-19" width="38" height="46" rx="14" fill="${sk}"/>` + [0, 1, 2, 3].map((i) => `<rect x="${-20 + i * 10}" y="${[-21, -24, -23, -19][i]}" width="10.8" height="27" rx="5.4" fill="${sk}"/>`).join("") + `<path d="M-9.6 -16 V3 M0.4 -18 V3 M10.4 -16 V2" stroke="${LN}" stroke-width="2.2" stroke-linecap="round"/><rect x="-10" y="2" width="33" height="12.6" rx="6.3" fill="${sk}" transform="rotate(-14 8 8)"/><path d="M-8 6 Q-12 12 -6 15 L14 11" stroke="${LN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    point: (sk) => `<rect x="-19" y="-16" width="38" height="43" rx="14" fill="${sk}"/><rect x="-19" y="-62" width="13.6" height="60" rx="6.8" fill="${sk}"/><path d="M-5.4 -14 Q-4.4 -4 -5.6 3" stroke="${LN}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` + [0, 1, 2].map((i) => `<rect x="${-6 + i * 9.2}" y="${[-20, -19, -15][i]}" width="9.8" height="25" rx="4.9" fill="${sk}"/>`).join("") + `<path d="M3.2 -14 V2 M12.4 -12 V1" stroke="${LN}" stroke-width="2.2" stroke-linecap="round"/><rect x="-14" y="3" width="32" height="12.6" rx="6.3" fill="${sk}" transform="rotate(10 2 9)"/><path d="M-11 5 Q-16 11 -9 15 L10 18" stroke="${LN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  };
  /* nesto-sam-zaboravio: thumb and first finger hold something small between their tips (at 8, -47), the other three fingers are curled in */
  HAND.pinch = (sk) => `<rect x="-19" y="-17" width="37" height="44" rx="14" fill="${sk}"/>` + [0, 1, 2].map((i) => `<rect x="${-20 + i * 9.4}" y="${[-20, -24, -26][i]}" width="10.4" height="27" rx="5.2" fill="${sk}"/>`).join("") + `<path d="M-10.4 -15 V2 M-1 -18 V2" stroke="${LN}" stroke-width="2.2" stroke-linecap="round"/><path d="M5 -8 Q-1 -34 6 -46" stroke="${sk}" stroke-width="11.4" fill="none" stroke-linecap="round"/><path d="M13 10 Q24 -14 11 -43" stroke="${sk}" stroke-width="11.4" fill="none" stroke-linecap="round"/><path d="M8.6 -8 Q8 -26 9 -38" stroke="${LN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const HK = Object.keys(HAND);
  const armG = (id, sl, cf, sk) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-linecap="round" stroke-linejoin="round"/><g class="hs">${HK.map((h) => `<g class="h-${h}" opacity="0">${HAND[h](sk)}</g>`).join("")}<g class="dg" opacity="0"><g fill="${HC}">${lumps([[-24, -46, 13], [-9, -56, 15], [9, -56, 15], [25, -45, 13], [-16, -36, 11], [2, -40, 12], [18, -34, 11]])}</g>${curl(-10, -54, 8, 250, HI, 4.4)}${curl(12, -54, 8, 285, HI, 4.4)}${curl(-18, -36, 6, 110, LO, 3.6)}${curl(4, -39, 6, 90, LO, 3.6)}${curl(19, -34, 6, 60, LO, 3.6)}</g></g><path class="sl" fill="none" stroke="${sl}" stroke-linecap="round" stroke-linejoin="round"/><path class="sd" fill="none" stroke="rgba(0,0,0,.09)" stroke-linecap="round" stroke-linejoin="round"/><path class="cf" fill="none" stroke="${cf}" stroke-linecap="butt"/></g>`;
  const legG = (id, col) => `<g id="${id}"><path class="lp" fill="none" stroke="${col}" stroke-linecap="round" stroke-linejoin="round"/><path class="ls" fill="none" stroke="rgba(255,255,255,.14)" stroke-linecap="round" stroke-linejoin="round"/><g id="${id}_k">${foot(id + "f")}</g></g>`;
  const man = (id, L, o = {}) => { const a = (n) => armG(`${id}${n}`, L.sleeve || L.shirt, L.cuff || "rgba(0,0,0,.18)", L.skin); return { back: `<ellipse id="${id}sh" rx="1" ry="1" fill="rgba(40,25,10,.17)"/>` + a("b0") + a("b1") + legG(`${id}l1`, o.legC || L.pants) + legG(`${id}l0`, L.pants), fig: P2.el(id, L, 0, FYL), front: a("a0") + a("a1") }; };
  const ik = (A, B, l, sg) => { const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.min(Math.hypot(dx, dy) || 1, 2 * l * 0.998), h = Math.sqrt(Math.max(0, l * l - d * d / 4)), ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1); return { E: [A[0] + ux * d / 2 - uy * h * sg, A[1] + uy * d / 2 + ux * h * sg], H: [A[0] + ux * d, A[1] + uy * d] }; };
  const P1 = (p) => `${f1(p[0])} ${f1(p[1])}`, q2 = (e, k, v) => { if (e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  /* which side the elbow goes (outwards, down); ikS: sig −1 … 1 in between = the elbow swings past us, so an arm can change from hanging to raised without a snap */
  const elbow = (S0, a, l, m) => { if (a.el) return a.el > 0 ? 1 : -1; const sc = (e) => (e.E[0] - S0[0]) * m + 0.75 * (e.E[1] - S0[1]); return sc(ik(S0, a.to, l, 1)) >= sc(ik(S0, a.to, l, -1)) ? 1 : -1; };
  const ikS = (A, B, l, k) => { const p = ik(A, B, l, 1), n = ik(A, B, l, -1); return { E: [lerp(n.E[0], p.E[0], (k + 1) / 2), lerp(n.E[1], p.E[1], (k + 1) / 2)], H: p.H }; };
  /* the limb as numbers: { S0, H, E, dir, off (the hand's angle against the forearm), sig } */
  const limbOf = (st, i, a) => { const s = st.s || 1, m = i ? 1 : -1, q = (st.lean || 0) * D, x = m * 47, y = -90 - (st.shr || 0), S0 = [st.hx + s * (x * Math.cos(q) - y * Math.sin(q)), st.hy - (st.bob || 0) * s + s * (x * Math.sin(q) + y * Math.cos(q))], l = (a.len || 76) * s, sig = a.sig ?? elbow(S0, a, l, m), r = ikS(S0, a.to, l, sig), dir = Math.atan2(r.H[0] - r.E[0], -(r.H[1] - r.E[1])) / D, w = (v) => ((v + 540) % 360 + 360) % 360 - 180; return { S0, H: r.H, E: r.E, dir, off: a.free ? w((a.rot || 0) - dir) : a.rot || 0, sig }; };
  function drawLimb(id, side, S0, a, s, L) {
    const g = byId(id); if (!g) return null; q2(g, "opacity", 1);
    const l = (a.len || 76) * s, m = side ? 1 : -1, r = a.sig != null ? ikS(S0, a.to, l, a.sig) : ik(S0, a.to, l, elbow(S0, a, l, m));
    const { E, H } = r, w = 27 * s * (a.w || 1), k = a.sl ?? L.sl ?? 0.8, q = [lerp(E[0], H[0], k), lerp(E[1], H[1], k)], dir = Math.atan2(H[0] - E[0], -(H[1] - E[1])) / D;
    const sk = g.querySelector(".sk"), sl = g.querySelector(".sl"), sd = g.querySelector(".sd"), cf = g.querySelector(".cf"); q2(sk, "d", `M${P1(E)} L${P1(H)}`); q2(sk, "stroke-width", f1(w * 0.72));
    if (k < 0) { const z = [lerp(S0[0], E[0], -k), lerp(S0[1], E[1], -k)]; q2(sk, "d", `M${P1(S0)} L${P1(E)} L${P1(H)}`); q2(sl, "d", `M${P1(S0)} L${P1(z)}`); q2(cf, "d", ""); q2(sd, "d", ""); }
    else { q2(sl, "d", `M${P1(S0)} L${P1(E)} L${P1(q)}`); const z = [lerp(E[0], H[0], k - 0.02), lerp(E[1], H[1], k - 0.02)], z2 = [lerp(E[0], H[0], k + 0.16), lerp(E[1], H[1], k + 0.16)]; q2(cf, "d", `M${P1(z)} L${P1(z2)}`); q2(cf, "stroke", L.cuff || "rgba(0,0,0,.2)"); const o = 0.26 * w * m, nx = -(E[1] - S0[1]) / l, ny = (E[0] - S0[0]) / l; q2(sd, "d", ""); }
    q2(sl, "stroke-width", f1(w)); q2(cf, "stroke-width", f1(w * 1.02));
    const h = a.hand || "rest", mir = (a.m ?? (side ? -1 : 1)), rt = a.free ? a.rot || 0 : dir + (a.rot || 0), hs = g.querySelector(".hs"); HK.forEach((n) => q2(g.querySelector(".h-" + n), "opacity", n === h ? 1 : 0));
    q2(g.querySelector(".dg"), "opacity", a.dig ? 1 : 0); const z = 0.6 * s * (a.sc || 1); q2(hs, "transform", `translate(${P1(H)}) rotate(${f1(rt)}) scale(${(z * mir).toFixed(3)} ${z.toFixed(3)})`); return { H, E, dir, rt };
  }
  function poseMan(id, L, st) {
    const s = st.s || 1, bob = st.bob || 0, box = byId(id), R = { sh: [], h: [], w: [] };
    P2.pose(box, { ...st, x: st.hx, y: st.hy - FYL + 132 * s, noLegs: 1, noL: 1, noR: 1 });
    const a = (st.lean || 0) * D, rt = (x, y) => [st.hx + s * (x * Math.cos(a) - y * Math.sin(a)), st.hy - bob * s + s * (x * Math.sin(a) + y * Math.cos(a))];
    [0, 1].forEach((i) => { const m = i ? 1 : -1, sp = (st.arms || [])[i] || {}, S0 = rt(m * 47, -90 - (st.shr || 0)), b = !!sp.back, on = byId(`${id}${b ? "b" : "a"}${i}`), of = byId(`${id}${b ? "a" : "b"}${i}`); R.sh[i] = S0; if (of) q2(of, "opacity", 0);
      if (!on || st.on === false || sp.off) { if (on) q2(on, "opacity", 0); R.h[i] = S0; return; }
      const to = sp.to || rt(m * 60, 44), r = drawLimb(on.id, i, S0, { ...sp, to }, s, L); R.h[i] = r.H; R.w[i] = r.dir; });
    const legs = st.feet && st.on !== false; [0, 1].forEach((i) => { const g = byId(`${id}l${i}`); q2(g, "opacity", legs ? 1 : 0); if (!legs) return; const m = i ? 1 : -1, [fx, fy, fr = 0, fd = m] = st.feet[i], fs = s * (st.footS || 1), A = [st.hx + m * 17 * s, st.hy + 2 * s], q = fr * D, an = [fx + 26 * fs * Math.sin(q), fy - 26 * fs * Math.cos(q)];
      const kn = (st.knee || [-1, 1])[i], r = ikS(A, an, 53 * s, -kn), d = `M${P1(A)} L${P1(r.E)} L${P1(an)}`; const lp = g.querySelector(".lp"); q2(lp, "d", d); q2(lp, "stroke-width", f1(28 * s)); q2(g.querySelector(".ls"), "d", ""); const sh = st.shoe || "slip"; footOn(`${id}l${i}f`, Array.isArray(sh) ? sh[i] : sh);
      q2(byId(`${id}l${i}_k`), "transform", `translate(${f1(fx)} ${f1(fy)}) rotate(${f1(fr)}) scale(${(fd * fs).toFixed(3)} ${fs.toFixed(3)})`); });
    const e = byId(`${id}sh`); if (e) { q2(e, "opacity", legs && !st.noShad ? 1 : 0); if (legs) { const mx = (st.feet[0][0] + st.feet[1][0]) / 2, w = Math.abs(st.feet[1][0] - st.feet[0][0]) / 2 + 40 * s; q2(e, "transform", `translate(${f1(mx)} ${f1(st.shadY ?? Math.max(st.feet[0][1], st.feet[1][1]) + 2)}) scale(${f1(w)} ${f1(9 * s)})`); } }
    if (byId(`hb_${id}`)) hair(id, st.hair || {});
    return R;
  }
  /* a point of the head (figure units: the head's middle is 80, 106) in world units */
  const headPt = (st, [px, py] = [80, 106]) => { const s = st.s || 1, rot = (x, y, cx, cy, d) => { const a = d * D, u = x - cx, v = y - cy; return [cx + u * Math.cos(a) - v * Math.sin(a), cy + u * Math.sin(a) + v * Math.cos(a)]; }, k = st.headS || 1; let [x, y] = rot(80 + (px - 80) * k, 172 + (py - 172) * k, 80, 170, st.head || 0); x += st.headX || 0; y += st.headY || 0; [x, y] = rot(x, y, 80, 300, st.lean || 0); return [st.hx + s * (x - 80), st.hy + s * (y - 300 - (st.bob || 0))]; };

  const M = { belt: false, browW: 6 };
  const bushOf = (id, v = 0) => { P2.HAIRBK[`b_${id}`] = () => bushBack(id, B[v]); P2.HAIR[`b_${id}`] = () => bushFront(id, B[v]); return { hair: `b_${id}`, hairC: HC, headTop: locksG(id, B[v]), beardG: beardLong }; };
  const TA = { bigBeard: 1, skin: S.a, browC: HC2, browW: 8.5, belt: false, lipC: LIP, talkM: 1.42, ringC: "#D9A27E" };
  const ONE = (id) => `<g id="one_${id}" opacity="0"><circle cx="100" cy="106" r="15.5" fill="${S.a}"/><path d="M87 104 L111 110 M88 113 L110 105" stroke="#1b1b1b" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>`;
  const tata = (id, v = 0) => ({ ...TA, faceAdd: ONE(id), ...bushOf(id, v), shirt: RED, cuff: RED2, top: "openJ", pants: JEANS });
  const tataC = (id, v = 1) => { P2.HAIR[`c_${id}`] = CUT[v]; return { ...TA, hair: `c_${id}`, hairC: HC, beardG: beardCut, browW: 7.5, shirt: CAPE, top: "capeC", pants: JEANS }; };
  const LOOK = {
    sin: { ...M, talkM: 1.05, skin: S.a, hair: "boy", hairC: HC, browC: HC2, browW: 5.5, shirt: "#FBF8F0", cuff: STR, top: "stripes", pants: "#3A4666" },
    /* she bites back a laugh: lips pressed into a smile, both cheeks full, the lower lids pushed up: CAST.bite(on) */
    zena: { ...M, talkM: 1.12, faceAdd: `<g id="wfB" opacity="0"><ellipse cx="41" cy="134" rx="16" ry="13" fill="#F28C7C" opacity=".55"/><ellipse cx="119" cy="134" rx="16" ry="13" fill="#F28C7C" opacity=".55"/><path d="M46 117 Q60 108 74 117 L74 122 H46Z M86 117 Q100 108 114 117 L114 122 H86Z" fill="${S.a}"/><path d="M47 117 Q60 109 73 117 M87 117 Q100 109 113 117" stroke="rgba(110,55,25,.55)" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M61 140 Q70 147 80 146 Q90 147 99 140" stroke="#C4584F" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M57 134 Q54 140 58 145 M103 134 Q106 140 102 145" stroke="rgba(110,55,25,.5)" stroke-width="3" fill="none" stroke-linecap="round"/></g>`, skin: S.a, hair: "wife", hairC: CH, browC: "#6B3519", browW: 5.5, lashes: 1, lipC: "#C4584F", shirt: "#2F8C8A", cuff: "#226A69", top: "wifeC", pants: "#4A4E66", boot: "#E9D9C0" },
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", sl: -0.62, hair: "quiff", pants: "#2B2B33" },
    groom: { ...TA, hair: "groomH", hairC: HC, beardG: beardCut, shirt: "#2B3350", top: "groomZ", pants: "#2B3350" },
    bride: { ...M, skin: S.a, hair: "brideZ", hairC: CH, browC: "#6B3519", browW: 5.5, lashes: 1, lipC: "#C4584F", shirt: "#FAF8F4", top: "gownZ", pants: "#FAF8F4" },
    /* the street */
    p1: { ...M, skin: S.b, hair: "side", hairC: "#6A5142", browC: "#4F3A2E", shirt: "#4E6B5C", top: "coat", acc2: "#E7D9B8", pants: "#33363F", scarf: "#D9A53A" },
    p2: { ...M, skin: S.a, hair: "lana", hairC: "#C08A42", browC: "#8F6228", browW: 5, lashes: 1, lipC: "#C4584F", shirt: "#6D5A8E", top: "coat", acc2: "#F2EFE6", pants: "#3A3D45", beanie: "#E0A23C" },
    p3: { ...M, skin: S.c, hair: "fade", hairC: "#1b1512", browC: "#1b1512", shirt: "#3D6E8F", top: "puffer", pants: "#2B2B33" },
    cvj: { ...M, skin: S.a, hair: "shoulder", hairC: "#A3522B", browC: "#7A3A1C", browW: 5, lashes: 1, lipC: "#C4584F", shirt: "#E9DFC9", top: "sweater", acc2: "#C9B78E", apron: "#4C8A5B", pants: "#3A3D45", beanie: "#4C8A5B" },
  };
  /* a point of the body (figure units, the hips = 80, 300) in world units */
  const bodyPt = (st, [px, py]) => { const s = st.s || 1, a = (st.lean || 0) * D, x = px - 80, y = py - 300; return [st.hx + s * (x * Math.cos(a) - y * Math.sin(a)), st.hy - (st.bob || 0) * s + s * (x * Math.sin(a) + y * Math.cos(a))]; };
  window.CAST = { limbOf, bodyPt, LOOK, man, poseMan, headPt, HAND, drawLimb, armG, ik, lumps, curl, HI, LO, tata, tataC, hair, foot, footOn, slipF: slipFr, RED, RED2, GREY, JEANS, CAPE, TEAL: "#2F8C8A", STR, HC, LIP, B, CUT, slip, shoe };
})();
