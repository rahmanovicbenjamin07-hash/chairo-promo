/* episodes/zvuk-room.js: the shop of "Na zvučniku" and everybody in it. One room, no cut. Numbers = px of the base picture (cam 540, 960, k 1); every layer is drawn for that view and stands at its own depth (far): wall 1500, speaker 1440, bench 1300, Haris + Kenan 1000.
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
    ...BN.flatMap((n) => [{ Z: ZB, html: far(box("b" + n, LOOKB[n]), ZB) }, { Z: ZB, html: far(sv(lap(`b${n}L`, LOOKB[n].pants, LOOKB[n].boot || "#1c1c1c") + flo(`b${n}F`, LOOKB[n].pants, "#EDE6D6") + g(`b${n}P`, PROP[n])), ZB) }, { Z: ZB, html: far(armSet(`b${n}a`, LOOKB[n], ...BHN[n]) + sv(tear(`b${n}T`)), ZB) }]),
    { Z: ZS - 20, html: far(sv([0, 1, 2, 3, 4].map(note).join("")), ZS - 20) },
    lay(sv(ell(KX, KY + 326 * KS + 2, 150, 18, "rgba(60,35,12,.2)") + ell(HX, HY + 313 * HS, 190, 20, "rgba(60,35,12,.2)"))),
    lay(box("rK", KEN)), lay(armSet("rKb", KEN, ["rest"], ["rest", "fist", "open"])),
    lay(sv(at(chairBack()))), lay(box("rH", HARB)), lay(sv(tear("rHT"))), lay(sv(at(legsSit(HAR.pants, HAR.boot)) + at(chairArms()))),
    lay(sv(palm("rPa", HAR.skin) + phoneG("rPl"))), lay(armSet("rHx", HARB, ["pinch"], ["pinch", "point", "rest", "fist"])), lay(sv(palm("rPb", HAR.skin) + phoneG("rPh") + grip("rPg", HAR.skin) + bud("rB0") + bud("rB1"))),
    lay(armSet("rKc", KEN, [], [])), lay(sv(clipG("rC", KEN.skin) + bzG)),
  ];

  /* an arm that is as long as it has to be (up to 1.5) */
  const arm = (id, L, st, side, H, o = {}) => { if (!H) return limb(id + side, st, side, [0, 0], { off: 1 }); const a = (st.lean || 0) * D2R, q = side ? 48 : -48, sh = [st.x + st.s * (q * cos(a) + 94 * sin(a)), M.FY + st.y + st.s * (300 + q * sin(a) - 94 * cos(a) - 432 - (st.bob || 0) + (st.sit || 0))], d = Math.hypot(H[0] - sh[0], H[1] - sh[1]) / (118 * st.s); return limb(id + side, st, side, H, { L, len: clamp(Math.max(o.min || 1, d), 0.4, 1.6), ...o }); };
  const mvp = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)], hf = (o, x, y) => hp(o, x + 20 * (o.turn || 0), y);
  /* where a hand has to be so that its finger tips (pinch / point) are at P */
  const tipH = (P, r, s, L = 38) => { const a = r * D2R, k = 0.92 * s; return [P[0] - L * k * sin(a), P[1] + L * k * cos(a)]; };
  const put = (id, P, r, k, o = 1) => { setO(id, o); if (o) setT(id, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${k.toFixed(3)})`); };
  const playing = (t) => t < c.pause, spoken = (t) => (["m1", "g1", "d1", "m2", "m3"].some((i) => inW(t, LS(i), LE(i))) ? 1 : 0);
  /* how hard the cone pushes: his music (a beat), a voice (syllables), one big hit */
  const pump = (t) => (playing(t) ? 0.35 + 0.65 * Math.pow(Math.abs(cos((t * PI) / 0.51)), 6) : spoken(t) ? 0.3 + 0.35 * Math.abs(sin(t * 15.3)) + 0.2 * Math.abs(sin(t * 23.1 + 1)) : 0) + 1.5 * pulse(t, c.hit - 0.02, 0.2) + 1.2 * pulse(t, c.got - 0.02, 0.2) - 0.7 * E(c.hit - 0.22, c.hit - 0.03, t, sm3) * (t < c.hit ? 1 : 0);

  /* ================= THE PEOPLE as functions of t ================= */
  const AFTER = (t) => t > c.cta;
  const scream = (o, t, ms) => { if (t >= c.all - 0.04 && t < LE("s1") + 0.04) { o.mood = "scream"; o.talk = 0; o.mouth = ms * (1 + 0.05 * sin((t - c.all) * 55)); o.wide = 1.06; o.blink = 0; } else if (t >= LE("s1") + 0.04) { o.talk = 0; o.mood = "caught"; } return o; };
  /* laughing that must not be heard: the shoulders shake */
  const shake = (o, t, a, ph) => { o.bob += a * (3 + 4 * Math.abs(sin(t * 17 + ph))); o.head += a * 2.5 * sin(t * 17 + ph); return o; };
  const bite = (t, d = 0) => E(c.bite + d, c.bite + d + 0.16, t, eo) * (1 - E(c.g + 0.45 + d, c.g + 0.75 + d, t, sm3));
  function bench(n, t) {
    const o0 = BZ.Y, i = BN.indexOf(n), fh = [c.f1, c.f2, c.f3][i], X = BZ.xs[n], ears = t < c.pause, toD = n === "S" ? 1 : -1;
    const o = body(t, 0.6 + i * 1.7, { X, Y: BZ.Y, s: BZ.s, mood: ["grit", "grit", "grit"][i], look: [3, -2, -4][i], lookY: 7, head: [-5, 3, 5][i], headY: 4 }, [
      [c.pause + 0.06 + 0.05 * i, 0.16, { mood: ["calm", "calm", "calm"][i], head: 0, headY: 0, look: [2, -2, -5][i], lookY: 7 }],
      /* the wave */
      [fh - 0.02, 0.07, { mood: "shockO", headY: -12, head: -7, look: -7, lookY: -5, lean: 5 }, eo], [fh + 0.1, 0.22, { headY: -4, head: -2, lean: 1 }, sm3],
      [c.bk0 + 0.2 + 0.07 * i, 0.2, { look: [3, -4, -9][i], lookY: 8, mood: "held", head: [2, -2, -4][i], lean: 0 }],
      /* pants: they bite into whatever they have */
      [c.nod + 0.1, 0.16, { look: [7, 8, -8][i], lookY: 0, mood: "held" }], [c.mic + 0.05, 0.16, { look: [3, -4, -9][i], lookY: 8 }], [c.bite + 0.04 * i, 0.14, { mood: ["heldW", "puff", "grit"][i], headY: 8, lean: [-3, 3, 4][i], look: [1, 0, -2][i], lookY: 4 }],
      /* the cartoon: nobody laughs any more */
      [c.g + 0.5 + 0.06 * i, 0.2, { mood: ["pity", "pity", "pity"][i], headY: 0, lean: 0, head: [3, 3, -3][i], look: [-4, -6, -8][i], lookY: [-6, -5, -4][i] }, sm3],
    ]);
    if (n === "S") flow(t, o, [[c.cry + 0.1, 0.25, { mood: "hurt", look: 1, lookY: 7, head: 6, headY: 5 }, sm3], [c.d + 0.06, 0.14, { mood: "shockO", head: 5, headY: -5, look: 10, lookY: 0, turn: 0.6 }], [c.ken, 0.2, { mood: "held" }], [c.cow, 0.12, { mood: "shockO", headY: -8 }], [c.slide + 0.2, 0.25, { X: X - 22, lean: -9, lookY: 6, mood: "really" }, sm3], [c.mic2, 0.25, { lean: -4, look: 3, lookY: 8, turn: 0.1, head: 2, mood: "caught" }, sm3]]);
    if (n === "M") flow(t, o, [[c.cry + 0.15, 0.2, { look: -9, lookY: 1, turn: -0.3, mood: "really", head: -3 }], [c.d + 0.1, 0.14, { mood: "shockO", head: -5, headY: -5, look: -10, lookY: 0, turn: -0.6 }], [c.ken, 0.2, { mood: "held" }], [c.cow + 0.04, 0.12, { mood: "shockO", headY: -8 }], [c.slide + 0.24, 0.25, { X: X + 18, lean: 9, lookY: 6, mood: "really" }, sm3], [c.mic2, 0.25, { lean: 4, look: -9, lookY: 8, turn: -0.15, head: -3, mood: "caught" }, sm3]]);
    /* Dino hears himself */
    const sl = n === "D" ? E(c.slide, c.thump, t, (x) => x * x) : 0;
    if (n === "D") flow(t, o, [[c.d + 0.04, 0.1, { mood: "gasp", headY: -12, head: 0, look: -8, lookY: -7, turn: -0.3 }, eo], [c.ken - 0.1, 0.2, { mood: "grit", look: 8, lookY: 6, turn: 0.3, headY: 2, head: 4 }, sm3], [c.cow - 0.45, 0.2, { headY: 9, mood: "hurt" }], [c.cow + 0.04, 0.12, { mood: "hurtT", look: 8, lookY: 3 }], [c.slide, 0.3, { mood: "held", lookY: -2, X: X - 24 }], [LS("l7") - 0.06, 0.14, { mood: "innoc", look: 9, lookY: -3, turn: 0.35, head: -4, headY: -4 }], [LE("l7"), 0.2, { mood: "held" }], [c.mic2, 0.25, { look: -7, lookY: 6, turn: -0.25, head: 2, mood: "caught" }, sm3], [w("l8", 1), 0.14, { mood: "hurt", headY: 3 }]]);
    /* mum goes on: with every earbud they come closer */
    flow(t, o, [[c.m + 0.1 + 0.05 * i, 0.16, { mood: "held", look: -8 + 2 * i, lookY: -5, head: -3, lean: 0, turn: -0.15 }], [c.b1 - 0.1 + 0.05 * i, 0.2, { look: [3, -5, -9][i], lookY: 8, headY: 4, mood: "peek", head: [3, -2, -4][i] }, sm3], [c.b2 + 0.1 * i, 0.3, { headY: 9, mood: "heldW", lean: [3, 0, -3][i] }, sm3], [c.got - 0.1, 0.1, { mood: "held" }], [c.all - 0.16, 0.14, { headY: 6, lean: [-5, 0, 5][i], Y: o0 + 8 }, sm3], [c.all - 0.03, 0.09, { headY: -12, head: [5, 0, -5][i], lean: [6, 0, -6][i], look: [3, -4, -8][i], lookY: 8, Y: o0 - 34 }, eo], [LE("s1"), 0.3, { headY: 0, head: 0, lean: 0, Y: o0 }]]);
    talk(o, t, "l1", "l7"); if (n !== "D") o.talk = 0; if (ears) o.head += 3 * cos((t * 2 * PI) / 0.51);
    const am = bite(t, 0.04 * i); if (am > 0.05 && t > c.bite) shake(o, t, am * 0.8, i * 2); if (inW(t, fh, c.mic)) { o.blink = 0; o.bob *= 0.15; } if (inW(t, c.d, c.mic2)) o.blink = 0; if (inW(t, c.b1, c.all)) { o.blink = 0; o.bob *= 0.3; }
    if (sl > 0) { o.Y += 62 * BZ.s * sl + spring(t, c.thump, -8 * BZ.s, 24, 9); o.lean += -6 * sin(PI * sl); }
    o.sl = sl; return seat(scream(o, t, [2.1, 2.1, 2.1][i]));
  }
  function haris(t) {
    const beat = playing(t) ? 1 : 0, vib = inW(t, c.hit + 0.5, c.mic) ? 1 : 0;
    const o = body(t, 0.7, { X: HX, Y: HY, s: HS, mood: "bliss", head: 0 }, [
      [c.pause - 0.14, 0.14, { mood: "glad", look: -7, lookY: 9, head: -4, turn: -0.2 }], [c.shw - 0.05, 0.16, { look: 6, lookY: 6, head: 3, turn: 0.2, mood: "glad" }], [c.budIn - 0.16, 0.18, { look: 2, lookY: 0, head: 5, turn: 0.1 }], [c.zoom, 0.2, { look: -7, lookY: 9, head: -5, turn: -0.25, mood: "glad" }], [c.go + 0.1, 0.3, { mood: "bliss", look: 0, lookY: 0, head: 3, turn: 0 }, sm3],
      [c.nod - 0.06, 0.14, { mood: "joy", head: -4, headY: -6, look: 5, lookY: -2 }, eo], [LE("l3") - 0.1, 0.2, { mood: "warm", headY: 0 }],
      [c.mic, 0.2, { mood: "warm", look: -7, lookY: 8, turn: -0.4, head: -9, lean: -3 }, sm3], [c.bear, 0.16, { head: -13, mood: "glad" }, sm3], [c.micE, 0.25, { head: 0, turn: 0, lean: 0, look: 0, lookY: 0, mood: "bliss" }, sm3],
      [c.tap + 0.06, 0.1, { head: 4, mood: "glad", look: 9, lookY: -5, turn: 0.4 }, eo], [LS("l6") - 0.04, 0.12, { mood: "joy", head: 7, lookY: -6 }], [c.ptE, 0.25, { mood: "warm", look: -6, lookY: 9, turn: -0.2, head: -3 }, sm3],
      /* the cartoon comes back to him */
      [c.g + 0.1, 0.2, { mood: "warm", look: 0, lookY: 5, head: 2, turn: 0 }], [c.cry - 0.1, 0.25, { mood: "heldW", look: 2, lookY: -7, head: 5 }, sm3], [c.cry + 0.55, 0.3, { headY: 4, head: -4, lookY: 6 }, sm3],
      [c.d + 0.05, 0.16, { mood: "glad", look: -5, lookY: 7, head: 0, headY: 0 }], [c.ken + 0.1, 0.2, { mood: "bliss", head: -4 }, sm3], [c.cow - 0.1, 0.16, { mood: "blissG", head: 5, headY: -5 }], [c.cow + 0.55, 0.3, { mood: "warm", head: 0, headY: 0, look: -6, lookY: 8 }, sm3],
      [c.mic2, 0.2, { mood: "smug", look: -7, lookY: 7, turn: -0.4, head: -9, lean: -4 }, sm3], [w("l8", 1), 0.16, { mood: "peek", look: 8, lookY: 2, head: -5 }], [c.mic2E, 0.25, { head: 0, turn: 0, lean: 0, look: -4, lookY: 8, mood: "calm" }, sm3],
      /* one out, the other one out; she goes on */
      [c.m + 0.5, 0.2, { mood: "warm", head: 3, look: -5 }, sm3], [c.b1 - 0.2, 0.18, { head: -4, look: 6, lookY: 2, turn: 0.1 }], [c.b1 + 0.16, 0.2, { mood: "calm", look: 8, lookY: 6, head: 3 }], [c.b1 + 0.45, 0.14, { mood: "really" }], [c.b2 - 0.16, 0.18, { look: -6, lookY: 1, head: 5, turn: -0.1 }], [c.b2 + 0.18, 0.16, { mood: "held", look: 0, lookY: 0, head: 0, turn: 0 }],
      /* his eyes go the way of the sound: phone (in his lap), earbud, wall, speaker */
      [c.e1, 0.22, { look: 0, lookY: 10, head: 0, headY: 5, mood: "held" }, sm3], [c.e2, 0.22, { look: -10, lookY: 4, head: -3, headY: 2, turn: -0.25 }, sm3], [c.e3, 0.24, { look: -9, lookY: -5, head: -5, headY: -2, turn: -0.35 }, sm3], [c.e4, 0.28, { look: -7, lookY: -10, head: -7, headY: -6, turn: -0.4 }, sm3], [c.got + 0.02, 0.1, { mood: "shockO", headY: 2 }, eo], [c.got + 0.3, 0.2, { mood: "gasp", flush: 0.3 }],
      [c.all - 0.02, 0.1, { Y: HY + 26, headY: 12, head: 0, turn: 0, look: 0, lookY: -2, mood: "grit", flush: 0.55 }, eo], [LE("s1"), 0.3, { mood: "caught", Y: HY + 34 }]]);
    if (beat) o.head += 7 * sin((t * 2 * PI) / 1.02), (o.headY = -7 * Math.abs(cos((t * PI) / 0.51))); if (vib) { o.head += 5 * sin((t - c.hit) * 3.4); } if (inW(t, c.m + 0.3, c.b1 - 0.2)) o.head += 3 * sin((t - c.m) * 4);
    talk(o, t, "l2", "l3", "l4", "l6", "l8"); if (inW(t, c.b2, c.all + 0.4)) { o.blink = 0; o.bob *= 0.1; } return seat(o);
  }
  function kenan(t) {
    const o = body(t, 1.3, { X: KX, Y: KY, s: KS, mood: "grit", look: -8, lookY: -5, turn: -0.3, head: 5 }, [
      [c.pause + 0.1, 0.18, { mood: "calm", look: -7, lookY: 5, head: -2 }], [c.shw + 0.3, 0.2, { mood: "really" }], [c.hit + 0.5, 0.08, { mood: "shockO", look: -9, lookY: -6, head: -6, headY: -8 }, eo], [c.bk0 + 0.3, 0.2, { look: -8, lookY: 5, mood: "held", headY: 0, head: -2 }],
      [c.nod + 0.15, 0.16, { mood: "really" }], [c.bite + 0.06, 0.14, { mood: "grit", head: 5, look: -3, lookY: 8 }],
      [c.tap - 0.1, 0.2, { mood: "pity", head: -8, lean: -5, look: -9, lookY: 6, turn: -0.45, X: KX - 10 }, sm3], [c.pt - 0.05, 0.16, { look: -9, lookY: -6, head: -3 }], [LE("l6") - 0.1, 0.16, { mood: "dry", look: 0, lookY: 0, turn: 0, head: 3, lean: 0, X: KX }, sm3], [c.g + 0.3, 0.2, { mood: "pity", look: -8, lookY: -5, turn: -0.3 }, sm3], [c.cry + 0.5, 0.2, { look: -8, lookY: 6, head: -5 }, sm3],
      /* "od Kenana…": he grows */
      [c.d + 0.1, 0.14, { mood: "asks", look: -9, lookY: -2, turn: -0.4, head: -2 }], [c.ken + 0.06, 0.2, { mood: "proud", head: 5, headY: -9, turn: 0, look: 0, lookY: 0, Y: KY - 16, lean: 2 }, eo], [c.cow + 0.02, 0.08, { mood: "shockO", headY: 0, head: 0, look: -6, lookY: -3 }, eo], [c.cow + 0.3, 0.2, { Y: KY, lean: 0, look: -10, lookY: 1, turn: -0.5, head: -3, mood: "stare" }, sm3],
      [LE("l7") - 0.1, 0.2, { mood: "dry" }], [c.mic2 + 0.1, 0.3, { look: -9, lookY: 8, turn: -0.5, head: -6, lean: -6, X: KX - 16, mood: "stare" }, sm3], [w("l8", 2), 0.14, { mood: "stare", headY: 4 }],
      [c.off2, 0.1, { mood: "shockO", look: -9, lookY: -6, head: 0, headY: -6, lean: 0, X: KX }, eo], [c.b1 - 0.1, 0.2, { look: -8, lookY: 6, mood: "peek", headY: 0 }, sm3], [c.b2, 0.25, { mood: "heldW", lean: -5, head: -5 }, sm3], [c.all - 0.1, 0.1, { head: 3, headY: -8, lean: -7, look: -8, lookY: 6 }, eo], [LE("s1"), 0.3, { lean: 0, headY: 0, head: 0 }]]);
    talk(o, t, "l5"); if (playing(t)) o.head += 2 * cos((t * 2 * PI) / 0.51); if (inW(t, c.bite, c.tap)) shake(o, t, 0.5, 1); if (inW(t, c.cow, c.b1)) o.blink = 0; return stand(scream(o, t, 2.2));
  }

  /* ================= the hands ================= */
  function armsB(n, t, o) {
    const A = (s, H, x) => arm(`b${n}aa`, LOOKB[n], o, s, H, x), B = (x, y) => bp(o, x, y), T = (e, y = 0) => setT(e, `translate(${f1(o.X)} ${f1(BZ.Y + (266 - 640) * BZ.s + y)}) scale(${BZ.s})`), sl = o.sl, i = BN.indexOf(n);
    T(`b${n}L`, 62 * BZ.s * sl); T(`b${n}F`); setO(`b${n}L`, sl > 0.5 ? 0 : 1); setO(`b${n}F`, sl > 0.5 ? 1 : 0);
    const er = 1 - E(c.pause + 0.05 * i, c.pause + 0.24 + 0.05 * i, t, sm3), am = bite(t, 0.04 * i), eL = hp(o, 6, 112), eR = hp(o, 154, 112), cry = n === "S" ? E(c.wipe - 0.2, c.wipe, t, eo) * (1 - E(c.d + 0.02, c.d + 0.2, t)) : 0, al = E(c.all - 0.1, c.all + 0.04, t, eo) * (1 - E(LE("s1"), LE("s1") + 0.3, t, sm3));
    if (n === "S") { const kn = B(50, 272), tea = B(112, 244), cup = mvp(tea, B(104, 206), E(c.pause + 0.5, c.pause + 1.4, t, sm3) * (1 - E(c.g, c.g + 0.3, t, sm3))), m = hf(o, 80, 150), ey = hf(o, 52, 118), H0 = mvp(mvp(mvp(kn, eL, er), m, am), [ey[0] - 10, ey[1] + 6 * sin(t * 13)], cry), up = Math.max(er, am, cry) > 0.4;
      const H0b = mvp(H0, B(-34, 196), al); A(0, H0b, al > 0.4 ? { h: "flat", abs: -34, m: 0, el: [-1, 0.8] } : { h: er > 0.4 ? "flat" : up ? "fist" : "rest", abs: er > 0.4 ? 12 : up ? 20 : 168, m: er > 0.4 ? 0 : 1, el: [-1, 0.6] }); const H1 = mvp(cup, eR, er); A(1, H1, { h: er > 0.4 ? "flat" : "fist", abs: er > 0.4 ? -12 : 0, m: er > 0.4 ? 1 : 0, el: [0.8, 1] }); setO("bSP", er > 0.4 ? 0 : 1); setT("bSP", `translate(${f1(H1[0])} ${f1(H1[1] - 8 * BZ.s)}) scale(${f1(BZ.s * 0.95)})`); }
    if (n === "M") { const hide = Math.max(am, 0), P = mvp(B(82, 250), hf(o, 82, 160), hide), dn = er > 0.4; A(0, mvp(mvp(B(48, 262), [P[0] - 46 * BZ.s, P[1] + 14 * BZ.s], hide), eL, er), { h: dn ? "flat" : "fist", abs: dn ? 12 : 40, m: dn ? 0 : 1, el: [-1, 0.6] }); A(1, mvp(mvp(mvp(B(116, 256), [P[0] + 47 * BZ.s, P[1] + 10 * BZ.s], hide), eR, er), B(184, 190), al), al > 0.4 ? { h: "flat", abs: 30, m: 1, el: [1, 0.8] } : { h: dn ? "flat" : "fist", abs: dn ? -12 : 12, m: dn ? 1 : 0, el: [1, 0.6] }); const lp = mvp(P, B(82, 282), er); setO("bMP", 1); setT("bMP", `translate(${f1(lp[0])} ${f1(lp[1])}) rotate(-4) scale(${f1(BZ.s * 100) / 100})`); }
    if (n === "D") { const k0 = B(50, 272), k1 = B(110, 272), m0 = hf(o, 62, 146), m1 = hf(o, 98, 148), dn = E(c.slide + 0.05, c.thump, t), wh = E(LS("l7") - 0.1, LS("l7") + 0.1, t, eo) * (1 - E(LE("l7") + 0.05, LE("l7") + 0.3, t, sm3)), hd = E(w("l8", 1) - 0.05, w("l8", 1) + 0.2, t, eo) * (1 - E(c.m, c.m + 0.3, t, sm3)), er1 = Math.max(er, 0), ca = E(LS("l1") - 0.05, LS("l1") + 0.1, t, eo) * er, up = am > 0.4;
      const fl0 = B(18, 290), fl1 = B(142, 290), h0 = mvp(mvp(mvp(mvp(mvp(k0, eL, er), m0, am), fl0, dn), B(-2, 214), wh), hp(o, 34, 58), hd), h1 = mvp(mvp(mvp(mvp(mvp(k1, eR, er), m1, am), fl1, dn), B(162, 214), wh), hp(o, 126, 58), hd), hs = er > 0.4 ? "flat" : up ? "flat" : wh > 0.3 ? "open" : hd > 0.3 ? "flat" : "rest";
      A(0, mvp(h0, B(-26, 190), al), al > 0.4 ? { h: "open", abs: -30, el: [-1, 0.8] } : { h: hs, abs: er > 0.4 ? 12 : up ? 62 : wh > 0.3 ? -38 : hd > 0.3 ? 20 : 168, m: er > 0.4 || up || hd > 0.3 ? 0 : 1, el: [-1, 0.5] }); A(1, mvp(h1, B(186, 190), al), al > 0.4 ? { h: "open", abs: 30, m: 1, el: [1, 0.8] } : { h: hs, abs: er > 0.4 ? -12 : up ? -62 : wh > 0.3 ? 38 : hd > 0.3 ? -20 : 192, m: er > 0.4 || up || hd > 0.3 ? 1 : 0, el: [1, 0.5] }); }
    const tq = (t - c.cry - 0.35) / 0.5; if (n === "S") { const p = hf(o, 52, 124); setO("bST", tq > 0 && tq < 1.1 ? 1 : 0); setT("bST", `translate(${f1(p[0])} ${f1(p[1] + 26 * clamp(tq))}) scale(1.500)`); }
  }
  const P0 = [212, 1500], PR = -4;
  /* the phone: where it is, how it lies */
  function phoneP(t, H) {
    const mi = Math.max(E(c.mic, c.mic + 0.22, t, sm3) * (1 - E(c.micE, c.micE + 0.25, t, sm3)), E(c.mic2, c.mic2 + 0.22, t, sm3) * (1 - E(c.mic2E, c.mic2E + 0.25, t, sm3))), up = hf(H, 24, 184), lp = E(c.lay - 0.22, c.lay + 0.06, t, sm3), bt = playing(t) ? 5 * sin((t * 2 * PI) / 0.51) : 0;
    const P = mvp(mvp([P0[0], P0[1] + bt + 2 * sin(t * 1.9)], [up[0] - 20, up[1] + 40], mi), [HX + 4, HY + 372], lp); return { P, r: lerp(lerp(PR, 24, mi), 84, lp), k: PK * HS * lerp(1, 0.94, lp), lp };
  }
  const press = (t) => Math.max(pulse(t, c.pause - 0.1, 0.24), pulse(t, c.play - 0.12, 0.3));
  function armsH(t, H) {
    const A = (s, P, o) => arm("rHxa", HARB, H, s, P, o), p = phoneP(t, H), free = t > c.lay + 0.1, kb = HS;
    /* the phone hand: palm behind the glass, fingers round the edge, the thumb taps */
    const inLap = free; setO("rPl", inLap ? 1 : 0); setO("rPh", inLap ? 0 : 1); setO("rPb", inLap ? 0 : 1); setO("rPg", inLap ? 0 : 1); const tr = `translate(${f1(p.P[0])} ${f1(p.P[1])}) rotate(${f1(p.r)}) scale(${p.k.toFixed(3)})`; ["rPl", "rPh", "rPb", "rPg"].forEach((q) => setT(q, tr)); { const q = press(t), d = `M27 42 Q${f1(lerp(36, 37, q))} ${f1(lerp(24, 4, q))} ${f1(lerp(19, 11, q))} ${f1(lerp(13, -28, q))}`; setA("rPgT", "d", d); setA("rPgT0", "d", d); } setO("rPhR", clamp(pulse(t, c.play - 0.02, 0.5) * 1.5) * 0.9);
    const a = p.r * D2R, wr = [p.P[0] - 40 * p.k * sin(a), p.P[1] + 40 * p.k * cos(a)];
    /* earbud 0 = on the viewer's left (the camera passes it), 1 = on the viewer's right */
    const e0 = hp(H, 15, 113), e1 = hp(H, 145, 113), hr = H.head + H.lean, out0 = E(c.b2, c.b2 + 0.26, t, sm3), up = E(c.all - 0.02, c.all + 0.1, t, eo), h0 = [HX - 128 - 62 * up, HY + 168 - 26 * up], o0 = mvp(e0, h0, out0);
    if (!free) A(0, wr, { h: "none", el: [0.5, 1] }); else { const u = E(c.lay + 0.1, c.b2 - 0.06, t, sm3), tp = mvp([p.P[0] - 40, p.P[1] - 20], t < c.b2 ? [e0[0], e0[1] + 24] : [o0[0], o0[1] + 22 * lerp(1, 0.9, out0)], u); A(0, tipH(tp, lerp(40, 18, u), HS), { h: "pinch", abs: lerp(40, 18, u), el: [-1, 0.8] }); }
    const wob = 12 * spring(t, c.go + 0.34, 1, 34, 7); put("rB0", o0, lerp(hr + 8 + wob, 8, out0), HS * 0.84);
    const sh = [596, 1440], inn = E(c.budIn - 0.34, c.budIn, t, sm3), out1 = E(c.b1, c.b1 + 0.24, t, sm3), h1 = [HX + 132 + 42 * up, HY + 172 - 26 * up], disp = E(c.shw - 0.12, c.shw + 0.08, t, eo) * (1 - inn), bt = playing(t) ? 12 * sin((t * 2 * PI) / 0.51 + 1) : 0, hold = [564 + 4 * sin(t * 9) * disp, lerp(1462 + bt, 1408, disp)], o1 = mvp(mvp(hold, e1, inn), h1, out1);
    put("rB1", o1, lerp(lerp(-10, hr - 8, inn), -8, out1), HS * 0.84);
    /* the free hand: shows the earbud, puts it in; on the chair; points at the earbud; takes it out */
    const rest = [HX + 190, HY + 274], ins = t < c.budIn + 0.04, po = Math.max(E(c.nod - 0.1, c.nod + 0.08, t, eo) * (1 - E(LE("l3"), LE("l3") + 0.25, t, sm3)), E(LS("l6") - 0.1, LS("l6") + 0.08, t, eo) * (1 - E(c.ptE, c.ptE + 0.25, t, sm3))), tk = E(c.b1 - 0.34, c.b1 - 0.06, t, sm3);
    if (ins) A(1, tipH([o1[0], o1[1] + 22], lerp(-16, -20, inn), HS), { h: "pinch", abs: lerp(-16, -20, inn), m: 1, el: [1, 0.8] });
    else if (t < c.b1 - 0.34) { const bk = E(c.budIn + 0.06, c.budIn + 0.34, t, sm3), jb = 8 * pulse(t, c.nod + 0.16, 0.2) + 8 * pulse(t, LS("l6") + 0.14, 0.18) + 8 * pulse(t, LS("l6") + 0.38, 0.18), tip = [e1[0] + 20 + jb, e1[1] + 12], H1 = tipH(tip, -42, HS, 52), fr = mvp(tipH([e1[0], e1[1] + 22], -20, HS), rest, bk); A(1, mvp(fr, H1, po), { h: po > 0.25 ? "point" : bk > 0.35 ? "rest" : "pinch", abs: po > 0.25 ? -42 : bk > 0.35 ? 182 : -20, m: po > 0.25 || bk <= 0.35 ? 1 : 0, el: [1, po > 0.25 ? 0.9 : 0.4] }); }
    else A(1, mvp(rest, tipH([o1[0], o1[1] + 22], -18, HS), tk), { h: tk > 0.35 ? "pinch" : "rest", abs: tk > 0.35 ? -18 : 182, m: tk > 0.35 ? 1 : 0, el: [1, 0.8] });
    const tq = (t - c.cry - 0.2) / 0.8, tp = hf(H, 56, 124); setO("rHT", tq > 0 && tq < 1 ? 1 : 0); setT("rHT", `translate(${f1(tp[0])} ${f1(tp[1] + 44 * clamp(tq))}) scale(2.100)`);
  }
  const runs = (t) => inW(t, c.ken - 0.1, c.cow) || inW(t, c.on2, c.off2);
  function armsK(t, K) {
    const wait = [618, 1400], head = [604, 1262], ear = [604, 1318], point = [566, 1040], low = [640, 1452];
    /* the hand with the clipper: waits; taps his shoulder with the back of the hand; points at the wall; cuts with pride; sinks; comes back beside his ear */
    const ks = [[0, [...wait, -24]], [c.bk1, [...head, -34], 0.3], [c.bite, [...wait, -20], 0.25], [c.tap - 0.12, [532, 1420, 24], 0.16], [c.tap + 0.1, [524, 1436, 24], 0.08], [c.tap + 0.2, [536, 1414, 24], 0.08], [c.tap + 0.3, [524, 1436, 24], 0.08], [c.pt - 0.04, [...point, -36], 0.18], [c.ptE, [...wait, -24], 0.3], [c.ken - 0.14, [...head, -38], 0.22], [c.cow + 0.14, [...low, -8], 0.5], [c.mic2 + 0.05, [...ear, -40], 0.5], [c.off2 + 0.1, [...wait, -24], 0.25], [c.all - 0.12, [622, 1306, -30], 0.14]], q = mv(t, ks, sm3), cut = inW(t, c.ken, c.cow) ? 1 : 0, jab = 10 * pulse(t, c.pt + 0.2, 0.2) + 10 * pulse(t, c.pt + 0.46, 0.2), a = q[2] * D2R;
    const on = runs(t), j = on ? [1.5 * sin(t * 188), 1.2 * cos(t * 251)] : [0, 0], H = [q[0] + jab * sin(a) + j[0] + cut * 9 * sin((t - c.ken) * 9), q[1] - jab * cos(a) + j[1] + cut * 20 * sin((t - c.ken) * 7)]; arm("rKca", KEN, K, 0, H, { h: "none", el: [-0.2, 1] }); arm("rKca", KEN, K, 1, null); arm("rKba", KEN, K, 0, null);
    put("rC", H, q[2], 1.36); setT("rCS", `translate(0 ${on ? -9 : 0})`);
    setO("rBz", on ? 1 : 0); if (on) { const n = Math.floor(t * 30), bx = inW(t, c.on2, c.off2) ? [770, 1352] : [628, 1150]; setT("rBz", `translate(${bx[0]} ${bx[1]}) rotate(-8) scale(.56)`); for (let i = 0; i < 4; i++) { const u = sin(n * 2.1 + i * 1.9), v = cos(n * 2.7 + i * 2.3); setT("rBz" + i, `translate(${f1(-100 + i * 67 + 2.5 * v)} ${f1(5 * u + (i % 2 ? -4 : 4))}) rotate(${f1(3 * u)})`); } }
    const lo = [K.X + 112, K.Y + 328], er = 1 - E(c.pause + 0.1, c.pause + 0.3, t, sm3), pr = E(c.ken, c.ken + 0.2, t, eo) * (1 - E(c.cow + 0.2, c.cow + 0.5, t, sm3)), al = E(c.all - 0.1, c.all + 0.05, t, eo); arm("rKba", KEN, K, 1, mvp(mvp(lo, hp(K, 152, 112), er), bp(K, 140, 290), pr), { h: er > 0.4 ? "fist" : pr > 0.5 ? "fist" : "rest", abs: er > 0.4 ? -10 : pr > 0.5 ? 60 : 182, el: [1, 0.3], m: 0 });
  }
  function pose(t) {
    const s = pump(t), cs = (x) => `translate(236 458) scale(${x.toFixed(4)}) translate(-236 -458)`; setT("rSc", cs(1 + 0.085 * s)); setT("rSb", `translate(${f1(1.6 * s * sin(t * 61))} ${f1(1.8 * s * cos(t * 53))})`); setO("rLd0", 0.25 + 0.5 * clamp(s)); poseClock("rCl", 592, 236, 14 * 60 + 20);
    for (let i = 0; i < 5; i++) { const per = 1.3, u = ((t + 0.35) / per + i / 5) % 1, st = Math.min(t, c.pause), us = ((st + 0.35) / per + i / 5) % 1, dead = t >= c.pause, v = dead ? us : u, f = (t - c.pause) / 0.3, x = 300 + 330 * v + 20 * sin(v * 9 + i), y = 440 - 120 * v * (1 - 0.2 * i) + (i % 2 ? 46 : 0); setO("rNt" + i, dead ? clamp(1 - f) * (v > 0.06 ? 1 : 0) : clamp(v * 10) * clamp((1 - v) * 6)); if (t < c.pause + 0.4) setT("rNt" + i, `translate(${f1(x)} ${f1(y + (dead ? 190 * f * f : 0))}) rotate(${f1(14 * sin(v * 11 + i * 2) + (dead ? 50 * f : 0))}) scale(${(1.35 + 0.5 * v).toFixed(3)})`); }
    BN.forEach((n) => { const o = bench(n, t); show("b" + n, o); armsB(n, t, o); });
    const K = kenan(t), H = haris(t); show("rK", K); show("rH", H); armsH(t, H); armsK(t, K);
  }
  return { pose, st: (t) => ({ H: haris(t), K: kenan(t), S: bench("S", t), D: bench("D", t), M: bench("M", t) }), SPK, BZ, world, ZS, ZB, ZW, phoneP, P0, pump, spoken, playing };
};
