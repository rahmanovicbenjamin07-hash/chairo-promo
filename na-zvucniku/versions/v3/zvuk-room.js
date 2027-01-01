/* episodes/zvuk-room.js: the shop of "Na zvučniku" and everybody in it. v3: the picture is cut (zvuk-picture.js), the acting is here. Numbers = px of the base picture (cam 540, 960, k 1); every layer is drawn for that view and stands at its own depth (far): wall 1500, speaker 1440, bench 1300, Haris + Kenan 1000.
   ROOM(W, M) → { pose(t), st(t), SPK, BZ, world(Z, x, y) }. All times are cues. */
window.ROOM = function (W, M) {
  const { c, LINES, LS, LE, E, eo, e3, eb, lerp, clamp, inW, f1, rect, circ, ell, path, line, txt, svgAt, setT, setO, setA, byId, poseClock, clockG, SET, GOLD } = W, { fig, box, show, sv, lay, hp, bp, Q, g, sm3, KEN, HAR, DIN, chairBack, chairArms, legsSit, atChair, flow, body, stand, seat, talk, mv, pulse, spring, HANDS, limb, D2R } = M, LK = CAST.LOOK, sin = Math.sin, cos = Math.cos, PI = Math.PI, w = (i, n) => LINES[i].words[n];
  const ZW = 1500, ZS = 1440, ZB = 1300, SPK = [236, 430], BZ = { s: 1.3, Y: 745, xs: { S: 330, D: 580, M: 826 } }, HS = 1.9, HX = 392, HY = 1290, KS = 1.85, KX = 764, KY = 1120, WOOD = Q.WOOD, WOOD2 = Q.WOOD2;
  const world = (Z, x, y) => [540 + (Z / 1000) * (x - 540), 960 + (Z / 1000) * (y - 960)], far = (html, Z) => { const q = Z / 1000; return `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;transform:translate(${540 * (1 - q)}px,${960 * (1 - q)}px) scale(${q})">${html}</div>`; };
  const armSet = (id, L, h0, h1) => fig(id, L, h0, h1, null, { back: 1 }).html.replace(/<div[\s\S]*$/, "");

  /* ================= the room ================= */
  const FL = 1018;
  const wall = () => { let s = rect(-3000, -2400, 7000, 2400 + FL, "#EBD9B4"); for (let x = -3000; x < 4000; x += 44) s += rect(x, -2400, 22, 2400 + FL, "#E4D0A6"); s += rect(-3000, FL - 46, 7000, 46, "#7C5637") + rect(-3000, FL - 52, 7000, 9, "#A87A52"); return s; };
  const shelf = `<g transform="translate(812 262)">${rect(-98, 0, 196, 13, WOOD2, 3)}${[[-74, "#2F7F79", 52], [-40, "#C8343B", 42], [-6, "#E0A63A", 58], [30, "#5B4A8C", 46], [66, "#3E6EA8", 50]].map(([x, col, h]) => rect(x - 11, -h, 22, h, col, 5) + rect(x - 5, -h - 11, 10, 12, "#22242A", 3) + rect(x - 11, -h * 0.62, 22, h * 0.3, "rgba(255,255,255,.72)")).join("")}</g>`;
  const back = () => svgAt(-3000, -2400, 7000, 5600, wall() + W.planks(FL, 3200, 1100, { tones: ["#C99A6B", "#BE8E60", "#D1A477", "#B78557"], ln: "#9F7248", vx: 540, vy: 250, w: 118 }) + clockG("rCl", 592, 236, 46) + shelf);
  /* THE SPEAKER: a black box on a bracket, a tweeter, a big cone, a blue light, the shop's name. rSb = the box jumps, rSc = the cone pumps */
  const speaker = () => svgAt(-800, -800, 2600, 2600, `<path d="M236 -700 V300" stroke="#2A2C31" stroke-width="7" fill="none"/>` + ell(262, 588, 96, 10, "rgba(70,45,15,.16)") + `<g id="rSb">` + rect(150, 302, 190, 274, "rgba(70,45,15,.16)", 20, 'transform="translate(14 12)"') + rect(136, 295, 200, 272, "#1B1C20", 20) + rect(143, 302, 186, 258, "#2D2F36", 15) + rect(143, 302, 186, 130, "rgba(255,255,255,.035)", 15)
    + circ(236, 352, 35, "#15161A") + circ(236, 352, 27, "#3B3E47") + circ(236, 352, 15, "#16171B") + `<path d="M222 343 Q229 335 240 335" stroke="rgba(255,255,255,.35)" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
    + circ(236, 458, 69, "#131418") + `<g id="rSc">` + circ(236, 458, 60, "#40434D") + circ(236, 458, 47, "#2B2D34") + [53.5, 41].map((r) => `<circle cx="236" cy="458" r="${r}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3"/>`).join("") + circ(236, 458, 23, "#16171B") + `<path d="M222 448 Q228 440 239 439" stroke="rgba(255,255,255,.34)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M190 428 Q203 406 226 401" stroke="rgba(255,255,255,.16)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`
    + [[156, 315], [316, 315], [156, 547], [316, 547]].map(([x, y]) => circ(x, y, 4, "#5A5E68")).join("") + `<circle id="rLd0" cx="300" cy="322" r="11" fill="#4FB3FF" opacity=".25"/><circle cx="300" cy="322" r="5" fill="#6CC4FF"/>` + txt(236, 551, 17, GOLD, "BRKO BARBER", 'letter-spacing="1"') + `</g>`);
  /* the notes of his music, only while the wall plays it */
  const note = (i) => `<g id="rNt${i}" opacity="0"><g stroke="#FBF8F0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">${i % 2 ? `<path d="M-15 20 V-26 L19 -34 V12" fill="none" stroke-width="14"/>` : `<path d="M8 18 V-32 Q12 -20 24 -14" fill="none" stroke-width="14"/>`}</g>${i % 2 ? `<ellipse cx="-23" cy="21" rx="11.500" ry="9" fill="#141414" transform="rotate(-18 -23 21)"/><ellipse cx="11" cy="13" rx="11.500" ry="9" fill="#141414" transform="rotate(-18 11 13)"/><path d="M-14 20 V-26 L20 -34 V12" stroke="#141414" stroke-width="5.500" fill="none"/><path d="M-14 -23 L20 -31" stroke="#141414" stroke-width="11"/>` : `<ellipse cx="0" cy="20" rx="12" ry="9.500" fill="#141414" transform="rotate(-18 0 20)"/><path d="M9.500 18 V-32 Q12 -20 25 -14" stroke="#141414" stroke-width="5.500" fill="none"/>`}</g>`;

  /* ================= the bench ================= */
  const SEN = { ...LK.senad }, MIR = { ...LK.mirza }, LOOKB = { S: SEN, D: DIN, M: MIR };
  const benchG = (hw) => ell(0, 648, hw + 24, 16, "rgba(60,35,15,.22)") + rect(-hw, 462, hw * 2, 22, WOOD, 8) + rect(-hw, 500, hw * 2, 18, WOOD, 7) + [-hw + 12, -hw * 0.34, hw * 0.34 - 13, hw - 25].map((x) => rect(x, 462, 13, 108, WOOD2, 3)).join("") + [-hw + 16, hw - 34].map((x) => rect(x, 578, 18, 68, WOOD2, 4)).join("") + rect(-hw - 8, 560, hw * 2 + 16, 25, "#A97F53", 8) + rect(-hw - 8, 577, hw * 2 + 16, 8, WOOD2, 3);
  const lap = (id, col, shoe) => g(id, [-1, 1].map((q) => rect(q * 27 - 15, 590, 30, 52, col, 10) + `<path d="M${q * 28 - 23} 652 Q${q * 28 - 24} 632 ${q * 28} 632 Q${q * 28 + 24} 632 ${q * 28 + 23} 652Z" fill="${shoe}"/>` + rect(q * 26 - 24, 546, 48, 62, col, 22) + `<path d="M${q * 26 - 13} 560 Q${q * 26} 551 ${q * 26 + 13} 560" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("") + path("M-3 558 h6 v44 h-6Z", "rgba(0,0,0,.22)"));
  /* down on the floor: the legs stretched out towards us, the soles in front (samo-upalim-masinicu) */
  const flo = (id, col, shoe) => g(id, ell(0, 654, 92, 15, "rgba(60,35,15,.25)") + [-1, 1].map((q) => rect(q * 32 - 23, 566, 46, 66, col, 22) + `<g transform="rotate(${q * 14} ${q * 37} 632)">${rect(q * 37 - 21, 596, 42, 58, shoe, 19)}${rect(q * 37 - 16, 602, 32, 46, "#5B5F66", 14)}${path(`M${q * 37 - 9} 612 h18 M${q * 37 - 9} 622 h18 M${q * 37 - 9} 632 h18`, "none", 'stroke="rgba(255,255,255,.28)" stroke-width="3.500"')}</g>`).join(""), 'opacity="0"');
  const PROP = { M: `<path d="M-40 -34 L36 -40 L40 30 L-36 36Z" fill="#F4F1E6"/><path d="M36 -40 L44 -34 L47 34 L40 30Z" fill="#CFCABB"/><g>${[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((q) => ((r * 3 + q * 5) % 4 ? "" : rect(-28 + q * 9.6, -24 + r * 9.6, 9, 9, "#2A2A2E"))).join("")).join("")}</g>`,
    S: `<path d="M-15 -34 H15 Q9 -12 14 14 Q14 22 0 22 Q-14 22 -14 14 Q-9 -12 -15 -34Z" fill="rgba(255,255,255,.55)" stroke="rgba(255,255,255,.9)" stroke-width="2"/><path d="M-12 -22 H12 Q8 -8 12 12 Q12 18 0 18 Q-12 18 -12 12 Q-8 -8 -12 -22Z" fill="#B5482A"/>`, D: "" };
  const BHN = { S: [["rest", "flat", "fist"], ["fist", "rest", "flat"]], D: [["rest", "flat", "fist", "open"], ["rest", "flat", "fist", "open"]], M: [["fist", "rest", "flat"], ["fist", "rest", "flat"]] }, BN = ["S", "D", "M"];
  const cheeks = (id, sk) => g(id, [-1, 1].map((d) => `<g transform="scale(${d} 1)"><ellipse cx="45" cy="1" rx="23" ry="21" fill="${sk}"/><ellipse cx="45" cy="1" rx="23" ry="21" fill="#E0503F" opacity=".22"/><path d="M55 -17 Q71 -3 59 18" stroke="rgba(60,20,10,.4)" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M25 -6 Q22 1 26 9" stroke="rgba(60,20,10,.28)" stroke-width="3" fill="none" stroke-linecap="round"/></g>`).join(""), 'opacity="0"');
  const puffed = (id, o, t, ph) => { const on = o.mood === "puff"; setO(id, on ? 1 : 0); if (on) { const p = hp(o, 80, 139), k = o.s * (1 + 0.07 * sin(t * 31 + ph)); setT(id, `translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(o.head + o.lean)}) scale(${k.toFixed(3)})`); } };
  const tear = (id) => `<path id="${id}" d="M0 -9 Q8 2 0 8 Q-8 2 0 -9Z" fill="#7CC7EE" stroke="#fff" stroke-width="2" opacity="0"/>`;

  /* ================= Haris: no cape, a towel round the neck, white earbuds, the phone ================= */
  const CREW = P2.TOP.crew, TOWEL = `<path d="M49 176 Q36 188 38 210 L40 264 Q50 269 60 264 L63 212 Q63 200 68 194Z" fill="#F7F2E4"/><path d="M111 176 Q124 188 122 210 L120 264 Q110 269 100 264 L97 212 Q97 200 92 194Z" fill="#F7F2E4"/><path d="M40 246 L60.500 246 M120 246 L99.500 246" stroke="#2F8F86" stroke-width="7"/><path d="M48 186 Q52 168 66 170 Q80 182 94 170 Q108 168 112 186 Q106 206 80 207 Q54 206 48 186Z" fill="#FFFBEF"/><path d="M56 190 Q80 205 104 190" stroke="rgba(110,80,40,.24)" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M61 212 L58 262 M99 212 L102 262" stroke="rgba(110,80,40,.18)" stroke-width="2.500" fill="none"/>`;
  P2.TOP.crewT = (id, L) => CREW(id, L) + TOWEL; P2.LONG.crewT = 1;
  const HARB = { ...HAR, slit: 0, top: "crewT" };
  const bud = (id) => g(id, `<g stroke="#2A2C31" stroke-width="5" stroke-linejoin="round"><ellipse rx="9.500" ry="10.500"/><rect x="-4.500" y="3" width="9" height="27" rx="4.500"/></g><rect x="-4.500" y="3" width="9" height="27" rx="4.500" fill="#fff"/><ellipse rx="9.500" ry="10.500" fill="#fff"/><ellipse cx="1.500" cy="-1" rx="4.200" ry="5" fill="#CBD2D8"/><rect x="-4.500" y="24" width="9" height="6" rx="3" fill="#AEB7BE"/>`, 'opacity="0"');
  /* his phone, upright, the screen to us: on top the wall's own name, under it three voice messages (units of the hand drawing, 42 x 88) */
  const wave = (x, y, n, col, seed) => Array.from({ length: n }, (_, i) => { const h = 1.5 + 4.6 * Math.abs(sin(i * 1.7 + seed) * cos(i * 0.63 + seed)); return rect(x + i * 1.62, y - h / 2, 0.95, h, col, 0.45); }).join("");
  const spkI = (x, y, k, col) => `<g transform="translate(${x} ${y}) scale(${k})" ><path d="M-5 -2.600 H-2 L2.400 -6 V6 L-2 2.600 H-5Z" fill="${col}"/><path d="M4.600 -3 Q6.600 0 4.600 3 M7 -5.200 Q10.400 0 7 5.200" stroke="${col}" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`;
  const PT = (x, y, s, f, str, a = "start") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="${a}">${str}</text>`;
  const row = (i, n, id) => { const y = -38.5 + i * 19.5; return rect(-17.600, y, 35.200, 17, "#2A2D33", 4) + (i ? "" : `<rect id="${id}R" x="-17.600" y="${y}" width="35.200" height="17" rx="4" fill="#E7C266" opacity="0"/>`) + circ(-10.800, y + 8.500, 5.100, "#F2EFE6") + `<path d="M-12.300 ${y + 5.700} L-7.900 ${y + 8.500} L-12.300 ${y + 11.300}Z" fill="#141414"/>` + PT(-4, y + 7.200, 5.600, "#F2EFE6", n) + wave(-4, y + 12, 12, "rgba(242,239,230,.62)", i * 2.1); };
  const phoneG = (id) => g(id, rect(-21, -62, 42, 88, "#6B7078", 8.5) + rect(-19.600, -60.600, 39.200, 85.200, "#141517", 7.400) + rect(-17.600, -57, 35.200, 13.500, "#0B0B0B", 4.5) + `<rect id="${id}C" x="-17.600" y="-57" width="35.200" height="13.500" rx="4.500" fill="none" stroke="#6CC4FF" stroke-width="1"/>` + spkI(-13.200, -50.200, 0.52, "#6CC4FF") + PT(-7.600, -48.850, 3.700, "#F2EFE6", "BRKO BARBER").replace("<text ", `<text textLength="23.400" lengthAdjust="spacingAndGlyphs" `) + row(0, "Mama", id) + row(1, "Ljubav", id) + row(2, "Dino", id), 'opacity="0"');
  const PK = 0.92 * 1.16;   /* the phone in the hand */
  const palm = (id, sk) => g(id, `<path d="M-15 50 Q-24 38 -25 22 L-20 2 H22 Q33 14 32 30 Q30 44 17 52Z" fill="${sk}"/>`, 'opacity="0"'), grip = (id, sk) => g(id, [0, 1, 2, 3].map((i) => rect(-28, -20 + i * 10.4, 13, 11.4, sk, 5.600)).join("") + [0, 1, 2].map((i) => rect(-27, -9.4 + i * 10.4, 8, 1.600, "rgba(0,0,0,.2)")).join("") + `<path d="M15 50 Q21 36 24 24 L37 26 Q37 44 20 53Z" fill="${sk}"/><path id="${id}T0" fill="none" stroke="${M.dark(sk, 0.34)}" stroke-width="16.500" stroke-linecap="round" stroke-linejoin="round"/><path id="${id}T" fill="none" stroke="${sk}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`, 'opacity="0"');
  /* the clipper in the hand (samo-upalim-masinicu): origin = the fist, blade up */
  const TIP = 86, clipG = (id, sk) => g(id, rect(-20, -20, 36, 44, sk, 13) + `<path d="M-14 -56 H14 Q17 -20 15 24 Q14 40 0 40 Q-14 40 -15 24 Q-17 -20 -14 -56Z" fill="#2B3036"/><path d="M-9 -50 Q-11 -12 -10 28" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-17 -54 H17 L14 -74 H-14Z" fill="#C9CED3"/><path d="M-12 -74 v-9 M-6 -74 v-9 M0 -74 v-9 M6 -74 v-9 M12 -74 v-9" stroke="#8E979D" stroke-width="3.500" stroke-linecap="round"/><rect x="-6" y="-38" width="12" height="25" rx="6" fill="#15181C"/><g id="${id}S"><rect x="-5" y="-26" width="10" height="12" rx="4" fill="#E0453B"/></g>`
    + [0, 1, 2, 3].map((i) => rect(4 - [0, 2, 1, -2][i], -20 + i * 10.6, 17, 11.4, sk, 5.600)).join("") + [0, 1, 2].map((i) => rect(7, -9.8 + i * 10.6, 12, 1.700, "rgba(0,0,0,.2)")).join("") + `<path d="M-16 14 Q-20 -6 0 -18" stroke="rgba(0,0,0,.26)" stroke-width="15.500" fill="none" stroke-linecap="round"/><path d="M-16 14 Q-20 -6 0 -18" stroke="${sk}" stroke-width="12.500" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  const bzG = g("rBz", [0, 1, 2, 3].map((i) => `<text id="rBz${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="104" fill="#141414" stroke="#FBF8F0" stroke-width="20" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">${i ? "Z" : "B"}</text>`).join(""), 'opacity="0"');
  const at = (b) => atChair(HX, HY, HS, b);

  SET.room = () => [
    { Z: ZW, html: far(back(), ZW) }, { Z: ZS, html: far(speaker(), ZS) },
    { Z: ZS - 5, scr: true, html: `<svg id="scrR" width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"></svg>` },   /* the rings: on the screen, but behind the people */
    { Z: ZB, html: far(sv(`<g transform="translate(578 ${f1(BZ.Y + (266 - 640) * BZ.s)}) scale(${BZ.s})">${benchG(318)}</g>`), ZB) },
    ...BN.flatMap((n) => [{ Z: ZB, html: far(box("b" + n, LOOKB[n]), ZB) }, { Z: ZB, html: far(sv(lap(`b${n}L`, LOOKB[n].pants, LOOKB[n].boot || "#1c1c1c") + flo(`b${n}F`, LOOKB[n].pants, "#EDE6D6") + g(`b${n}P`, PROP[n])), ZB) }, { Z: ZB, html: far(sv(cheeks(`b${n}C`, LOOKB[n].skin)) + armSet(`b${n}a`, LOOKB[n], ...BHN[n]) + sv(tear(`b${n}T`)), ZB) }]),
    { Z: ZS - 20, html: far(sv([0, 1, 2, 3, 4].map(note).join("")), ZS - 20) },
    lay(sv(ell(KX, KY + 326 * KS + 2, 150, 18, "rgba(60,35,12,.2)") + ell(HX, HY + 313 * HS, 190, 20, "rgba(60,35,12,.2)"))),
    lay(box("rK", KEN)), lay(sv(cheeks("rKC", KEN.skin))), lay(armSet("rKb", KEN, ["rest"], ["rest", "fist", "flat", "point"])),
    lay(sv(at(chairBack()))), lay(box("rH", HARB)), lay(sv(tear("rHT") + g("rTw", `<path d="M-66 -58 Q-40 -74 0 -70 Q40 -74 66 -58 Q72 10 62 84 Q30 100 0 92 Q-30 100 -62 84 Q-72 10 -66 -58Z" fill="#FFFBEF" stroke="rgba(110,80,40,.28)" stroke-width="2.5"/><path d="M-62 62 Q0 78 62 62" stroke="#2F8F86" stroke-width="8" fill="none"/><path d="M-38 -58 Q-28 0 -40 54 M-4 -62 Q6 -6 -2 60 M34 -58 Q26 -4 38 54" stroke="rgba(110,80,40,.2)" stroke-width="4" fill="none" stroke-linecap="round"/>`, 'opacity="0"'))), lay(sv(at(legsSit(HAR.pants, HAR.boot)) + at(chairArms()))),
    lay(sv(palm("rPa", HAR.skin) + phoneG("rPl"))), lay(armSet("rHx", HARB, ["pinch", "point", "fist"], ["pinch", "point", "rest", "fist"])), lay(sv(palm("rPb", HAR.skin) + phoneG("rPh") + grip("rPg", HAR.skin) + bud("rB0") + bud("rB1"))),
    lay(armSet("rKc", KEN, ["fist"], [])), lay(sv(clipG("rC", KEN.skin) + bzG)),
  ];

  /* an arm that is as long as it has to be (up to 1.5) */
  const arm = (id, L, st, side, H, o = {}) => { if (!H) return limb(id + side, st, side, [0, 0], { off: 1 }); const a = (st.lean || 0) * D2R, q = side ? 48 : -48, sh = [st.x + st.s * (q * cos(a) + 94 * sin(a)), M.FY + st.y + st.s * (300 + q * sin(a) - 94 * cos(a) - 432 - (st.bob || 0) + (st.sit || 0))], d = Math.hypot(H[0] - sh[0], H[1] - sh[1]) / (118 * st.s); return limb(id + side, st, side, H, { L, len: clamp(Math.max(o.min || 1, d), 0.4, 1.8), ...o }); };
  const mvp = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)], hf = (o, x, y) => hp(o, x + 20 * (o.turn || 0), y);
  /* where a hand has to be so that its finger tips (pinch / point) are at P */
  const tipH = (P, r, s, L = 38) => { const a = r * D2R, k = 0.92 * s; return [P[0] - L * k * sin(a), P[1] + L * k * cos(a)]; };
  const put = (id, P, r, k, o = 1) => { setO(id, o); if (o) setT(id, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${k.toFixed(3)})`); };
  const BT = 0.488 * 1.2, playing = (t) => t < c.pause || inW(t, c.again, c.play), bt = (t) => (t < c.again ? t : t - c.again), VOX = ["m1", "g1", "d1", "g2"], spoken = (t) => (VOX.some((i) => inW(t, LS(i), LE(i))) ? 1 : 0);
  /* how hard the cone pushes: his music (a beat), a voice (syllables), one big hit */
  const pump = (t) => (playing(t) ? 0.35 + 0.65 * Math.pow(Math.abs(cos((bt(t) * PI) / BT)), 6) : spoken(t) ? 0.45 + 0.5 * Math.abs(sin(t * 15.3)) + 0.25 * Math.abs(sin(t * 23.1 + 1)) : 0) + 1.6 * pulse(t, c.hit - 0.02, 0.22) + 1.3 * pulse(t, c.love - 0.02, 0.22);
  const benchOnly = (t) => inW(t, c.cutB, c.cutC) || inW(t, c.cutG, c.cutD);
  const still = (t) => inW(t, c.turn + 0.14, c.back);   /* he turned round: nobody moves */
  { const R0 = SET.room; SET.room = () => R0().map((l) => (l.Z === 1000 ? { ...l, on: (t) => !benchOnly(t) } : l)); }
  Object.assign(P2.MOOD, { puff: ["eyesO", "browU", "mW"], lol: ["eyesH", "browU", "mL"], lolC: ["eyesC", "browS", "mL"], lolO: ["eyesO", "browU", "mL"], whist: ["eyesO", "browU", "mO"], eek: ["eyesO", "browS", "mE"] });

  /* ================= THE PEOPLE as functions of t ================= */
  const win = (t, a, b, i = 0.14, o = 0.14) => E(a, a + i, t, eo) * (1 - E(b - o, b, t, sm3));
  /* laughing: the whole body shakes */
  const shake = (o, t, a, ph) => { o.bob += a * (4 + 7 * Math.abs(sin(t * 15 + ph))); o.head += a * 5 * sin(t * 7.5 + ph); o.lean += a * 3 * sin(t * 5 + ph); return o; };
  const LAUGH = [[c.lol2, c.turn + 0.03, 1], [c.back, c.cutG, 1], [c.gl, c.cutD, 0.9], [c.boom, c.filmEnd + 1, 1]], lf = (t, d = 0) => Math.max(...LAUGH.map(([a, b, k]) => k * win(t, a + d, b, 0.1, 0.04)));
  function bench(n, t) {
    const i = BN.indexOf(n), X = BZ.xs[n], ears = t < c.pause || inW(t, c.again + 0.4, c.cutTel), D = n === "D", d = 0.06 * i;
    const o = body(still(t) ? c.turn + 0.14 : t, 0.6 + i * 1.7, { X, Y: BZ.Y, s: BZ.s, mood: "grit", look: [3, -2, -4][i], lookY: 7, head: [-5, 3, 5][i], headY: 4 }, [
      [c.pause + 0.06 + d, 0.16, { mood: "calm", head: 0, headY: 0, look: [2, -2, -5][i], lookY: 7 }],
      /* it is still in the wall: they look at the speaker, at him, and hold their ears again */
      [c.cutP, 0, { mood: "calm", look: [6, -3, -7][i], lookY: 8, head: 0 }], [c.again + 0.04 + d, 0.08, { mood: "shockO", look: -8, lookY: -8, headY: -9, head: -7 }, eo], [c.again + 0.4 + d, 0.14, { mood: "grit", headY: 4, head: [-5, 3, 5][i] }], [c.nod + 0.3 + d, 0.16, { look: [6, -4, -8][i], lookY: 9 }, sm3],
      [c.cutB, 0, { mood: "calm", look: [4, -3, -5][i], lookY: 6, head: [3, -2, 4][i], headY: 3, lean: 0 }],
      [c.hit + d * 0.5, 0.07, { mood: "shockO", headY: -14, head: -8, look: -8, lookY: -7, lean: 6 }, eo], [c.hit + 0.35 + d, 0.2, { mood: "held", headY: -4, head: -4, lean: 1 }, sm3],
      [c.lol + d, 0.14, { mood: "puff", look: [8, -8, -9][i], lookY: 0, headY: 6, head: [4, -3, -6][i] }], [c.lol2 + d, 0.1, { mood: ["lol", "lolC", "lol"][i], headY: -8, lean: [-8, 3, 8][i], head: [-8, 5, 9][i] }, eo],
      /* he turns round: dead silence, nobody did anything; he turns back: it bursts again */
      [c.turn + 0.02, 0.06, { mood: ["whist", "calm", "calm"][i], lean: 0, head: [11, -9, 0][i], headY: [-4, 3, 0][i], look: [5, 4, 0][i], lookY: [-10, 9, 8][i] }, eo], [c.back + d * 0.6, 0.07, { mood: ["lolC", "lol", "lol"][i], headY: -9, lean: [-10, 5, 10][i], head: [-10, 5, 11][i] }, eo],
      [c.cutG, 0, { mood: "held", look: -7, lookY: -6, head: -4, headY: -3, lean: 0 }], [c.pick + 0.12 + d, 0.12, { mood: "puff", look: [7, 7, -8][i], lookY: 0, head: [6, 3, -5][i], headY: 4 }], [c.gl + d, 0.1, { mood: ["lolC", "lol", "lol"][i], headY: -8, lean: [-8, 3, 8][i] }, eo],
      [c.cutD, 0, { mood: "held", look: [10, -7, -10][i], lookY: [0, -7, 0][i], head: [4, 0, -4][i], lean: 0, headY: 0 }]]);
    if (!D) flow(t, o, [[c.cow + 0.1 + d, 0.1, { mood: "shockO", headY: -7, look: [9, 0, -10][i], lookY: 2 }, eo], [c.krava + 0.1, 0.16, { mood: "pity", headY: 0 }], [c.cutX, 0, { X: X + [-16, 0, 16][i], lean: [-8, 0, 8][i], mood: "shockO", look: [10, 0, -10][i], lookY: 4, headY: 0 }], [c.thump, 0.1, { lookY: 10, mood: "really" }, eo], [c.cutV, 0, { X, lean: 0, mood: "peek", look: [4, 0, -9][i], lookY: 8, head: 0 }]]);
    const sl = D && t < c.cutV ? E(c.slide, c.thump, t, (x) => x * x) : 0;
    if (D) flow(t, o, [[c.d + 0.06, 0.1, { mood: "gasp", headY: -12, look: -8, lookY: -7, turn: -0.3 }, eo], [c.ken, 0.2, { mood: "grit", look: 9, lookY: 6, turn: 0.3, headY: 2, head: 4 }, sm3], 
      /* his own voice says it, and he is right there: X, no, no; his head; he cannot look */
      [c.x1 - 0.03, 0.09, { mood: "eek", look: 9, lookY: 2, turn: 0.25, head: 0, headY: -5, lean: 0 }, eo], [c.hd - 0.05, 0.1, { mood: "hurtT", look: 0, lookY: -6, turn: 0, headY: 8 }, eo], [c.ey - 0.04, 0.1, { mood: "hurt", headY: 12, lookY: 4, head: 3 }, eo], [c.cutV, 0, { mood: "caught", look: -6, lookY: 7, headY: 4, head: 0 }]]);
    /* the last message: they lean in, nobody breathes; then it bursts */
    flow(t, o, [[c.love + 0.1 + d, 0.14, { mood: "shockO", look: -8, lookY: -6, headY: -8 }, eo], [c.love + 0.7 + d, 0.2, { mood: "puff", look: [4, -5, -9][i], lookY: 8, headY: 6, lean: [4, 0, -4][i] }, sm3], [c.cutF, 0, { mood: "puff", look: [4, -5, -9][i], lookY: 8, headY: 8, lean: [5, 0, -5][i] }], [c.boom + d, 0.1, { mood: ["lol", "lolC", "lol"][i], headY: -9, head: [-9, 5, 9][i], lean: [-9, 4, 9][i] }, eo]]);
    talk(o, t, "l1"); if (!D) o.talk = 0; if (ears) { o.head += 4 * cos((bt(t) * 2 * PI) / BT); o.bob += 4 * Math.abs(cos((bt(t) * PI) / BT)); } if (inW(t, c.turn, c.back)) o.blink = 0;
    const am = lf(t, d); if (am > 0.05) { shake(o, t, am, i * 2); o.blink = 0; } if (inW(t, c.cutF, c.boom)) { o.blink = 0; o.bob += 1.6 * sin(t * 40 + i); }
    if (D && inW(t, c.x1, c.hd)) o.head += 11 * sin((t - c.x1) * 21); if (D && inW(t, c.hd, c.ey)) o.head += 7 * sin((t - c.hd) * 12);
    if (sl > 0) { o.Y += 62 * BZ.s * sl + spring(t, c.thump, -8 * BZ.s, 24, 9); o.lean += -6 * sin(PI * sl); if (t < c.cutV) o.X = X - 24 * sl; }
    o.sl = sl; return seat(o);
  }
  function haris(t) {
    const beat = playing(t) ? 1 : 0, lis = inW(t, c.hit, c.turn - 0.05) || inW(t, c.cutG, c.cutD) || inW(t, c.cutV, LS("l5") + 0.3);
    const o = body(t, 0.7, { X: HX, Y: HY, s: HS, mood: "blissG", head: 0 }, [
      [c.cutA, 0, { mood: "glad", look: -6, lookY: 9, head: -4, turn: -0.2 }], [c.pause + 0.05, 0.16, { head: 3, turn: 0, look: 0, lookY: 10 }], [c.shw - 0.05, 0.16, { mood: "joy", look: 0, lookY: 0, head: 0, headY: -4 }, eo], [c.budIn - 0.25, 0.2, { mood: "glad", headY: 4 }], [c.budIn, 0.1, { mood: "bliss", headY: 0 }], [c.val - 0.06, 0.12, { mood: "smug", head: 7, headY: -7, look: 3 }, eo],
      [c.cutP, 0, { mood: "glad", head: 0, headY: 0, look: -6, lookY: 9, turn: -0.2 }], [c.again + 0.06, 0.14, { mood: "blissG", turn: 0 }, eo],
      [c.nod - 0.06, 0.1, { mood: "joy", head: -6, headY: -8, look: 7, lookY: -3, turn: 0.2 }, eo], [c.pj, 0.14, { mood: "blissG", head: 6, turn: 0 }],
      /* "Šta je?": a slow look round, right, then left over his shoulder */
      [c.cutC, 0, { mood: "bliss", look: 0, lookY: 0, turn: 0, head: 0, headY: 0 }], [c.turn - 0.03, 0.09, { mood: "asks", look: 10, lookY: -4, turn: 0.75, head: 9, headY: -5 }, eo], [c.turn2, 0.16, { look: -10, lookY: -6, turn: -0.75, head: -9 }, sm3], [c.back - 0.14, 0.12, { mood: "calm", look: 0, lookY: 0, turn: 0, head: 0, headY: 0 }, sm3], [c.back + 0.06, 0.16, { mood: "bliss" }],
      [c.cutD, 0, { mood: "warm", look: 0, lookY: 3, head: 0, turn: 0, headY: 0 }], [c.ken + 0.1, 0.2, { mood: "bliss", head: -4 }, sm3], [c.krava - 0.1, 0.14, { mood: "lol", head: 5, headY: -5 }], [c.cutX, 0, { mood: "lol", head: 4 }], 
      [c.cutV, 0, { mood: "bliss", look: 0, lookY: 0, head: -3, turn: 0 }], [LS("l5") + 0.34, 0.14, { mood: "asks", look: 10, lookY: -5, turn: 0.45, head: 6 }, eo], [LS("l5") + 1.15, 0.16, { mood: "glad", headY: 6 }], [LS("l5") + 1.4, 0.16, { headY: -2, look: 0, lookY: 2, turn: 0, head: 0 }],
      /* earbuds in his hands, and she still talks: hand, hand, wall */
      [c.b + 0.1, 0.2, { mood: "warm", look: 0, lookY: 0, head: 3 }], [c.cutL, 0, { mood: "warm", head: 2 }], [c.love + 0.24, 0.08, { mood: "held", head: 0, headY: -6 }, eo], [c.love + 0.56, 0.12, { look: 9, lookY: 7, head: 5, headY: 0 }, sm3], [c.love + 0.94, 0.12, { look: -9, lookY: 7, head: -5 }, sm3], [c.love + 1.3, 0.16, { mood: "shockO", look: -8, lookY: -10, head: -8, headY: -5, turn: -0.3 }, sm3],
      /* he understands */
      [c.cutF, 0, { mood: "shockO", look: 0, lookY: 9, head: 0, headY: 4, turn: 0 }], [c.cutF + 0.26, 0.14, { mood: "caught", lookY: 0, look: 0 }], [c.cutF + 0.52, 0.16, { mood: "heldW", look: -9, lookY: -2, head: -2 }], [c.cutF + 0.8, 0.14, { look: 9, mood: "eek", head: 2, headY: 8 }], [c.red, 0.9, { flush: 1.25, Y: HY + 16 }, sm3],
      [c.boom, 0, { mood: "eek", look: 0, lookY: 0, head: 0 }], [c.hide, 0.3, { Y: HY + 52, headY: 12 }, sm3]]);
    if (beat) { const b = bt(t), k = t < c.again ? 1 : 1 - 0.55 * win(t, c.nod - 0.1, c.cutTel); o.head += 13 * k * sin((b * PI) / BT); o.headY = -12 * k * Math.abs(cos((b * PI) / BT)); o.lean = 7 * k * sin((b * PI) / BT + 0.5); } if (lis) o.head += 5 * sin(t * 4.6); if (inW(t, c.cutF, c.boom) || inW(t, c.cutL, c.cutS) || inW(t, c.turn - 0.1, c.back)) o.blink = 0;
    if (t > c.hide) { o.bob += 1.5 * sin(t * 26); o.head += 3 * sin(t * 9); } talk(o, t, "l2", "l3", "l4"); return seat(o);
  }
  function kenan(t) {
    const o = body(still(t) ? c.turn + 0.14 : t, 1.3, { X: KX, Y: KY, s: KS, mood: "grit", look: -8, lookY: -5, turn: -0.3, head: 5 }, [
      [c.cutA, 0, { X: KX + 190 }], [c.pause + 0.1, 0.18, { mood: "calm", look: -7, lookY: 5, head: -2 }], [c.shw + 0.3, 0.2, { mood: "really" }], [c.val, 0.15, { mood: "dry" }],
      /* his clipper points at the speaker: it comes out of THERE */
      [c.cutP, 0, { X: KX, mood: "dry", look: -8, lookY: 6, turn: -0.3, head: -3 }], [c.again + 0.05, 0.08, { mood: "shockO", look: -9, lookY: -9, turn: -0.45, headY: -8 }, eo], [c.nod + 0.05, 0.14, { mood: "asks", look: -9, lookY: 6, headY: 0 }, sm3], [c.pj + 0.1, 0.16, { mood: "really", lookY: -6, head: 5 }, sm3],
      /* the whole shop laughs; he turns round: Kenan works and whistles */
      [c.cutC, 0, { mood: "lol", headY: -6, head: 8, lean: 7, turn: 0, look: -6, lookY: 6 }], [c.turn + 0.02, 0.06, { mood: "whist", look: 7, lookY: -10, head: -10, headY: -3, lean: 2, turn: 0.2 }, eo], [c.back, 0.07, { mood: "lolC", headY: -8, head: 10, lean: 8, turn: 0 }, eo],
      /* "od Kenana…": he grows; then the cow */
      [c.cutD, 0, { mood: "asks", look: -9, lookY: -3, turn: -0.4, head: -2, lean: 0 }], [c.ken + 0.04, 0.2, { mood: "proud", head: 5, headY: -9, turn: 0, look: 0, lookY: 0, Y: KY - 16, lean: 2 }, eo], [c.krava, 0.08, { mood: "shockO", headY: 0, head: 0, look: -2, lookY: 0 }, eo], [c.krava + 0.34, 0.2, { Y: KY, lean: 0, look: -9, lookY: -3, turn: -0.5, head: -3, mood: "stare" }, sm3], [c.thump + 0.06, 0.14, { lookY: 3, mood: "dry" }],
      [c.cutV, 0, { mood: "dry", look: -9, lookY: 7, turn: -0.35, head: -3, lean: -4, X: KX - 12 }], [LS("l5") + 0.5, 0.2, { mood: "really", head: -6 }], [c.off, 0.2, { mood: "dry", lean: 0, X: KX }, sm3],
      [c.love + 0.12, 0.1, { mood: "shockO", look: -9, lookY: -6, head: 0, headY: -7 }, eo], [c.love + 0.75, 0.2, { mood: "puff", look: -8, lookY: 6, headY: 5, head: -4 }, sm3], [c.cutF, 0, { X: KX - 62, mood: "puff", look: -9, lookY: 5, headY: 6, head: -7, lean: -4, turn: -0.35 }], [c.boom, 0, { X: KX, turn: 0 }], [c.boom + 0.04, 0.1, { mood: "lol", headY: -8, head: 9, lean: 6, look: -6, lookY: 6 }, eo], [c.last - 0.04, 0.12, { mood: "lol", head: -7, lean: -6, headY: 2, turn: -0.3 }, sm3]]);
    talk(o, t, "l5", "l6"); if (t < c.pause) o.head += 4 * cos((t * 2 * PI) / BT); const am = Math.max(win(t, c.cutC, c.turn + 0.03, 0.01, 0.04), win(t, c.back, c.cutG, 0.06, 0.01), win(t, c.boom, c.last)); if (am > 0.05) shake(o, t, am, 1); if (inW(t, c.krava, c.cutV) || inW(t, c.turn, c.back)) o.blink = 0; return stand(o);
  }

  /* ================= the hands ================= */
  function armsB(n, t, o) {
    const i = BN.indexOf(n), A = (s, H, x) => arm(`b${n}aa`, LOOKB[n], o, s, H, x), B = (x, y) => bp(o, x, y), T = (e, y = 0) => setT(e, `translate(${f1(o.X)} ${f1(BZ.Y + (266 - 640) * BZ.s + y)}) scale(${BZ.s})`), sl = o.sl, am = lf(t, 0.06 * i);
    T(`b${n}L`, 62 * BZ.s * sl); T(`b${n}F`); setO(`b${n}L`, sl > 0.5 ? 0 : 1); setO(`b${n}F`, sl > 0.5 ? 1 : 0);
    const er = Math.max(1 - E(c.pause + 0.05 * i, c.pause + 0.24 + 0.05 * i, t, sm3), win(t, c.again + 0.36 + 0.05 * i, c.cutTel, 0.16, 0.01)), eL = hp(o, 6, 112), eR = hp(o, 154, 112), dn = er > 0.4;
    if (n === "S") { const sm = am * 64 * Math.max(0, sin(t * 17)), H0 = mvp(mvp(B(50, 272), B(40, 262 - sm), am), eL, er), H1 = mvp(mvp(B(112, 244), B(118, 236), am), eR, er);
      A(0, H0, { h: dn || am > 0.4 ? "flat" : "rest", abs: dn ? 12 : am > 0.4 ? -20 : 168, m: dn || am > 0.4 ? 0 : 1, el: [-1, 0.6] }); A(1, H1, { h: dn ? "flat" : "fist", abs: dn ? -12 : 0, m: dn ? 1 : 0, el: [0.8, 1] }); setO("bSP", dn ? 0 : 1); setT("bSP", `translate(${f1(H1[0])} ${f1(H1[1] - 8 * BZ.s)}) rotate(${f1(am * 14 * sin(t * 15))}) scale(${f1(BZ.s * 0.95)})`); }
    if (n === "M") { const hd = win(t, c.turn, c.back, 0.07, 0.05), P = mvp(mvp(B(82, 250), B(70, 262), am), hf(o, 80, 168), hd); A(0, mvp(mvp(B(48, 262), [P[0] - 46 * BZ.s, P[1] + 14 * BZ.s], Math.max(hd, am)), eL, er), { h: dn ? "flat" : "fist", abs: dn ? 12 : 40, m: dn ? 0 : 1, el: [-1, 0.6] });
      A(1, mvp(mvp(mvp(B(116, 256), [P[0] + 47 * BZ.s, P[1] + 10 * BZ.s], hd), B(150, 250 - 54 * Math.max(0, sin(t * 16 + 1))), am), eR, er), { h: dn || am > 0.4 ? "flat" : "fist", abs: dn ? -12 : am > 0.4 ? 24 : 12, m: dn || am > 0.4 ? 1 : 0, el: [1, 0.6] }); const lp = mvp(P, B(82, 282), er); setO("bMP", 1); setT("bMP", `translate(${f1(lp[0])} ${f1(lp[1])}) rotate(${f1(-4 + 5 * am * sin(t * 15))}) scale(${BZ.s})`); }
    if (n === "D") { const k0 = B(50, 272), k1 = B(110, 272), fl = t < c.cutV ? E(c.slide + 0.05, c.thump, t) : 0, cr = win(t, c.x1 - 0.04, c.hd + 0.04, 0.09, 0.09), hd = win(t, c.hd - 0.02, c.ey + 0.06, 0.1, 0.1), ey = win(t, c.ey - 0.04, c.cutV, 0.12, 0.01);
      /* the X: crossed in front of him, and shaken: no, no, no */
      const wg = (1 - Math.abs(2 * clamp((t - c.x1) / (c.hd - c.x1)) - 1) > 0.25 ? 1 : 0) * sin((t - c.x1) * 21), x0 = B(142 + 7 * wg, 158 - 7 * Math.abs(wg)), x1 = B(18 + 7 * wg, 158 - 7 * Math.abs(wg));
      const g0 = (a) => mvp(mvp(mvp(mvp(mvp(mvp(a[0], a[1], fl), a[2], am), a[3], cr), a[4], hd), a[5], ey), a[6], er), h0 = g0([k0, B(18, 290), B(58, 246), x0, hp(o, 30, 46), hf(o, 57, 112), eL]), h1 = g0([k1, B(142, 290), B(102, 246), x1, hp(o, 130, 46), hf(o, 103, 112), eR]);
      const up = dn || cr > 0.4 || hd > 0.4 || ey > 0.4, ab = dn ? 12 : ey > 0.4 ? 34 : hd > 0.4 ? 24 : cr > 0.4 ? 42 : am > 0.4 ? 80 : 168; const mn = 1 + 0.55 * Math.max(cr, hd * 0.5, ey * 0.4); A(0, h0, { h: up || am > 0.4 ? "flat" : "rest", abs: ab, m: up || am > 0.4 ? 0 : 1, el: cr > 0.05 ? [0, 1] : [-1, 0.5], min: mn }); A(1, h1, { h: up || am > 0.4 ? "flat" : "rest", abs: up || am > 0.4 ? -ab : 192, m: up || am > 0.4 ? 1 : 0, el: cr > 0.05 ? [0, 1] : [1, 0.5], min: mn }); const ed = cr > 0.3 ? "drop-shadow(0 0 2.5px rgba(30,6,14,.75))" : "none"; ["bDaa0", "bDaa1"].forEach((q) => { const e = byId(q); if (e.__f !== ed) { e.style.filter = ed; e.__f = ed; } }); }
    setO("bST", 0);
  }
  const P0 = [212, 1500], PR = -4, LAPP = [HX + 4, HY + 372];
  /* the phone: in his hand, or on his lap while both hands are at the ears */
  const lapQ = (t) => (t < c.cutP ? E(c.lay - 0.1, c.lay + 0.14, t, sm3) : E(c.off - 0.62, c.off - 0.34, t, sm3));
  function phoneP(t, H) { const lp = lapQ(t), by = playing(t) ? 10 * sin((bt(t) * 2 * PI) / BT) : 0; return { P: mvp([P0[0], P0[1] + by + 2 * sin(t * 1.9)], LAPP, lp), r: lerp(PR, 84, lp), k: PK * HS * lerp(1, 0.94, lp), lp }; }
  const press = (t) => pulse(t, c.pause - 0.1, 0.24) + pulse(t, c.again - 0.1, 0.24);
  function armsH(t, H) {
    const A = (s, P, o) => arm("rHxa", HARB, H, s, P, o), p = phoneP(t, H), inLap = p.lp > 0.96, tr = `translate(${f1(p.P[0])} ${f1(p.P[1])}) rotate(${f1(p.r)}) scale(${p.k.toFixed(3)})`; setO("rPl", inLap ? 1 : 0); setO("rPh", inLap ? 0 : 1); setO("rPb", inLap ? 0 : 1); setO("rPg", inLap ? 0 : 1); ["rPl", "rPh", "rPb", "rPg"].forEach((q) => setT(q, tr));
    { const q = press(t), d = `M27 42 Q${f1(lerp(36, 37, q))} ${f1(lerp(24, 4, q))} ${f1(lerp(19, 11, q))} ${f1(lerp(13, -28, q))}`; setA("rPgT", "d", d); setA("rPgT0", "d", d); }
    const a = p.r * D2R, wr = [p.P[0] - 40 * p.k * sin(a), p.P[1] + 40 * p.k * cos(a)], e0 = hp(H, 15, 113), e1 = hp(H, 145, 113), hr = H.head + H.lean, first = t < c.cutP, rest = [HX + 190, HY + 274];
    /* the earbuds: held up, in, … out again, in his hands */
    const s0 = [HX - 172, HY + 108], s1 = [HX + 172, HY + 108], out = E(c.b - 0.02, c.b + 0.26, t, sm3), h0 = [HX - 142, HY + 158], h1 = [HX + 146, HY + 162], inn = E(c.budIn - 0.24, c.budIn, t, sm3), fm = [HX + 4, HY + 340], sw = E(c.shw - 0.1, c.shw + 0.12, t, eo), jg = 5 * sin(t * 10) * (1 - inn) * sw, tre = t > c.cutL ? 2 * sin(t * 37) : 0;
    const o0 = first ? mvp(mvp([fm[0] - 60, fm[1]], [s0[0], s0[1] + jg], sw), e0, inn) : mvp(e0, [h0[0], h0[1] + tre], out), o1 = first ? mvp(mvp([fm[0] + 60, fm[1]], [s1[0], s1[1] - jg], sw), e1, inn) : mvp(e1, [h1[0], h1[1] - tre], out), on = (first ? t > c.shw - 0.06 : true) && t < c.hide + 0.1 ? 1 : 0;
    const q0 = first ? inn : 1 - out; put("rB0", o0, lerp(8, hr + 8, q0), HS * 0.84, on); put("rB1", o1, lerp(-8, hr - 8, q0), HS * 0.84, on);
    const hq = E(c.hide, c.hide + 0.24, t, sm3), T0 = hf(H, 34, 50), T1 = hf(H, 126, 50);
    if (first && t > c.lay) { /* both hands: earbuds up, in, then both point at the ears */
      const go = E(c.lay + 0.08, c.shw + 0.02, t, sm3), po = E(c.val - 0.1, c.val + 0.04, t, eo), jb = 10 * pulse(t, c.val + 0.1, 0.2) + 10 * pulse(t, c.val + 0.34, 0.2), a0 = tipH([o0[0], o0[1] + 22], 16, HS), a1 = tipH([o1[0], o1[1] + 22], -16, HS), b0 = tipH([e0[0] - 22 - jb, e0[1] + 10], 44, HS, 52), b1 = tipH([e1[0] + 22 + jb, e1[1] + 10], -44, HS, 52), st0 = [LAPP[0] - 70, LAPP[1] - 20];
      A(0, mvp(mvp(st0, a0, go), b0, po), { h: po > 0.3 ? "point" : "pinch", abs: po > 0.3 ? 44 : 16, m: 0, el: [-1, 0.8] }); A(1, mvp(mvp(rest, a1, go), b1, po), { h: po > 0.3 ? "point" : "pinch", abs: po > 0.3 ? -44 : -16, m: 1, el: [1, 0.8] });
    } else if (!first && p.lp > 0.02) {
      const u = E(c.off - 0.4, c.b - 0.04, t, sm3), a0 = tipH([o0[0], o0[1] + 22], 16, HS), a1 = tipH([o1[0], o1[1] + 22], -16, HS), st0 = mvp(wr, [LAPP[0] - 70, LAPP[1] - 20], p.lp);
      const f = hq > 0.5; A(0, mvp(mvp(st0, a0, u), T0, hq), { h: f ? "fist" : p.lp < 0.96 ? "none" : "pinch", abs: f ? 10 : 16, el: [-1, 0.8] }); A(1, mvp(mvp(rest, a1, u), T1, hq), { h: f ? "fist" : u > 0.3 ? "pinch" : "rest", abs: f ? -10 : u > 0.3 ? -16 : 182, m: f || u > 0.3 ? 1 : 0, el: [1, 0.8] });
    } else { /* the phone hand; the other one dances, points at the ear, taps the screen, rests */
      A(0, wr, { h: "none", el: [0.5, 1] }); const dance = playing(t) ? 1 : 0, po = win(t, c.nod - 0.05, LE("l3") + 0.1, 0.12, 0.1), jb = 10 * pulse(t, c.nod + 0.3, 0.2) + 10 * pulse(t, c.nod + 0.62, 0.2), b1 = tipH([e1[0] + 22 + jb, e1[1] + 10], -44, HS, 52);
      const b = bt(t), P1 = mvp(dance ? [604 + 26 * sin((b * PI) / BT), 1392 - 66 * Math.abs(cos((b * PI) / BT))] : rest, b1, po), pt = po > 0.25; A(1, P1, { h: pt ? "point" : dance ? "fist" : "rest", abs: pt ? -44 : dance ? 0 : 182, m: pt ? 1 : 0, el: [1, dance && !pt ? 0.9 : 0.5] }); }
    /* the towel over his face: pulled up from the neck */
    setO("rTw", hq > 0.02 ? 1 : 0); if (hq > 0.02) { const m = hp(H, 80, lerp(214, 110, hq)); setT("rTw", `translate(${f1(m[0])} ${f1(m[1])}) rotate(${f1(H.head * 0.6)}) scale(${HS} ${(HS * lerp(0.4, 1, hq)).toFixed(3)})`); } setO("rHT", 0);
  }
  function armsK(t, K) {
    const wait = [618, 1400], head = [604, 1262], low = [640, 1452], up = [596, 1196];
    const ks = [[0, [...wait, -24]], [c.cutA, [800, 1440, -24], 0], [c.cutP, [...wait, -20], 0], [c.again + 0.1, [...up, -40], 0.16], [c.pj + 0.4, [...up, -40], 0.1], [c.cutC, [...low, -10], 0], [c.turn - 0.01, [...head, -36], 0.08], [c.back, [...low, -10], 0.14], [c.cutD, [...head, -38], 0], [c.krava + 0.1, [...low, -8], 0.4], [c.cutV, [...wait, -24], 0], [c.cutF, [614, 1470, -20], 0], [c.boom, [...wait, -24], 0]], q = mv(t, ks.map((k) => (k[2] === 0 ? [k[0], k[1], 0.001] : k)), sm3), cut = inW(t, c.cutD, c.krava) ? 1 : 0, jk = 16 * pulse(t, c.again + 0.34, 0.2) + 16 * pulse(t, c.again + 0.6, 0.2);
    const H = [q[0] + cut * 9 * sin(t * 9) - 0.6 * jk, q[1] + cut * 20 * sin(t * 7) - 0.8 * jk]; arm("rKca", KEN, K, 0, H, { h: "none", el: [-0.6, 1] }); arm("rKca", KEN, K, 1, null); arm("rKba", KEN, K, 0, null); put("rC", H, q[2], 1.36); setT("rCS", "translate(0 0)"); setO("rBz", 0);
    const lo = [K.X + 112, K.Y + 328], er = Math.max(1 - E(c.pause + 0.1, c.pause + 0.3, t, sm3), win(t, c.again + 0.4, c.cutTel, 0.16, 0.01)), pr = win(t, c.ken, c.krava + 0.5, 0.2, 0.3), mo = win(t, c.back, c.cutG, 0.1, 0.01), be1 = Math.max(win(t, c.cutC, c.turn + 0.02, 0.01, 0.06), win(t, c.boom, c.filmEnd + 1)), pt = win(t, LS("l5") + 0.06, c.off + 0.1, 0.16, 0.2), jb = 9 * pulse(t, LS("l5") + 0.4, 0.2) + 9 * pulse(t, w("l5", 4), 0.2);
    const P = mvp(mvp(mvp(mvp(mvp(lo, hp(K, 152, 112), er), bp(K, 140, 290), pr), hf(K, 86, 152), mo), bp(K, 96, 250), be1), tipH([hp(K, 158, 110)[0] + jb, hp(K, 158, 110)[1]], -40, KS, 52), pt), h = er > 0.4 || pr > 0.5 ? "fist" : mo > 0.4 || be1 > 0.4 ? "flat" : pt > 0.3 ? "point" : "rest";
    arm("rKba", KEN, K, 1, P, { h, abs: er > 0.4 ? -10 : pr > 0.5 ? 60 : mo > 0.4 ? -66 : be1 > 0.4 ? -80 : pt > 0.3 ? -40 : 182, el: [1, 0.3], m: mo > 0.4 || be1 > 0.4 || pt > 0.3 ? 1 : 0 });
  }
  function pose(t) {
    const s = pump(t), cs = (x) => `translate(236 458) scale(${x.toFixed(4)}) translate(-236 -458)`; setT("rSc", cs(1 + 0.1 * s)); setT("rSb", `translate(${f1(2.4 * s * sin(t * 61))} ${f1(2.6 * s * cos(t * 53))})`); setO("rLd0", 0.25 + 0.5 * clamp(s)); poseClock("rCl", 592, 236, 14 * 60 + 20);
    { const A = t < c.again - 0.02 ? 0 : c.again, B = A ? c.play : c.pause, tl = t - A, D = B - A, dead = t >= B, f = (tl - D) / 0.3, per = 1.3;
      for (let i = 0; i < 5; i++) { const v = (((Math.min(tl, D) + 0.35) / per + i / 5) % 1 + 1) % 1, x = 300 + 330 * v + 20 * sin(v * 9 + i), y = 440 - 120 * v * (1 - 0.2 * i) + (i % 2 ? 46 : 0); setO("rNt" + i, dead ? (A ? 0 : clamp(1 - f) * (v > 0.06 ? 1 : 0)) : clamp(v * 10) * clamp((1 - v) * 6) * (A ? clamp(tl / 0.16) : 1)); if (tl < D + 0.4) setT("rNt" + i, `translate(${f1(x)} ${f1(y + (dead ? 190 * f * f : 0))}) rotate(${f1(14 * sin(v * 11 + i * 2) + (dead ? 50 * f : 0))}) scale(${(1.35 + 0.5 * v).toFixed(3)})`); } }
    BN.forEach((n) => { const o = bench(n, t); if (o.mood === "puff") { o.flush = Math.max(o.flush || 0, 0.6); o.bob += 1.8 * Math.abs(sin(t * 29 + n.charCodeAt(0))); } show("b" + n, o); puffed(`b${n}C`, o, t, n.charCodeAt(0)); armsB(n, t, o); });
    if (benchOnly(t)) return; const K = kenan(t), H = haris(t); if (K.mood === "puff") K.flush = 0.6; show("rK", K); puffed("rKC", K, t, 2); show("rH", H); armsH(t, H); armsK(t, K);
  }
  return { BT, bt, pose, st: (t) => ({ H: haris(t), K: kenan(t), S: bench("S", t), D: bench("D", t), M: bench("M", t) }), SPK, BZ, world, ZS, ZB, ZW, pump, spoken, playing, arm, mvp, tipH, hf, put, clipG, bzG, bud, spkI, HARB, armSet, win };
};
