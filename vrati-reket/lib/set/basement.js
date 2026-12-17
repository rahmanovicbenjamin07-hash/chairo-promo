/* lib/set/basement.js: mom's BASEMENT = Tarik's "shop" (the series' home set). Layers back → front:
     wall (Z 1130)  painted block wall, pipes, the SMALL HIGH WINDOW (the outside at ground level: grass, sky; #bwOut holds whatever
                    presses against it, e.g. the bad guys' faces), the photo above the sofa (#photoG), the doorway with the stairs going up
     floor (Z 1120) warm planks + an old rug
     bulb (Z 1050)  the bare bulb on its cord (#bulbG sways)
     tv (Z 1000)    the low cabinet, the TV (#tvScr: a football match, posed), the console
     doorway figures (Z 1062): whoever stands in the doorway (the episode adds them via opts.door = html)
     sofa (Z 1000)  #sofaB back · opts.sofaWho (the figure on the sofa) · #sofaF the seat front, the arms, his shins (#sofaShins)
     SHOP SLOT (Z 990): the upgrades the shop gets per episode. opts.shop = ["chair"] (ep1: a kitchen chair + mom's flowered bedsheet
                    as the cape) — later: "mirror", "realChair", "sign", … Each piece has an id; the episode poses visibility.
   opts: { door, sofaWho, chairWho, standWho, front (extra html in front of everything), shop: [...], sofa: "ok" | "broken" | "breaks" (r5) }
   Positions (world units, Z 1000 plane): W2.SETX.basement */
(function () {
  const W = window.W2, { svgAt, rect, circ, ell, path, line, txt, planks, INK, GOLD, WOODD } = W;
  const X = W.SETX.basement = {
    FLOOR: 640,
    WIN: { x0: -300, x1: 40, y0: -470, y1: -350 },          // the high window (wall coords)
    PHOTO: { x: -310, y: -70, w: 230, h: 280 },               // centre of the framed photo (wall coords)
    DOOR: { x0: 150, x1: 790, y0: -250 },                    // the doorway opening (wall coords), down to the floor
    SOFA: { x: -330, seat: 566 }, TAR: { x: -300 },          // Tarik on the sofa
    TV: { x: -800, y: 340 },
    CHAIR: { x: 40 }, STAND: { x: 300 },                     // the shop slot: the client chair · the barber beside it (never behind it)
    TOOLS: { x: -190, top: 512 }, BIN: { x: 500 },           // ep2 shop slot "tools": the side table left of the chair (top at y 512) · the bin right of the barber
    BULB: { x: 120, y: -330 },
  };
  const WALL = "#EAD7AE", WLINE = "#D7BF8E";
  /* ---- r14 (ep1 owner note): the photo's GLASS CRACKS as the frame tilts. Drawn over the picture inside #phClip, in three stages
     (#phCk1 the impact star · #phCk2 the long radial cracks · #phCk3 the web + branches), each one frame apart. A reusable photo STATE:
     W.SETX.posePhoto(t, { tilt, crack }) poses the tilt AND the crack as a pure function of t, so wherever the photo is visible after
     the crack (the wide basement shots, the background at the end) it stays cracked and crooked. Points are offsets from the impact. */
  const CK = { x: 58, y: -78 };                                   // the impact point, relative to the photo centre (upper right, off the face)
  const CK_RAD = [
    [[-38, -12], [-78, -4], [-120, -30], [-173, -38]],                                   // to the upper left
    [[-28, 30], [-50, 68], [-88, 96], [-108, 138], [-146, 178], [-173, 200]],             // the long one, down to the lower left
    [[6, 38], [-6, 88], [8, 138], [-10, 188], [-3, 218]],                                // straight down
    [[26, 8], [40, 20], [57, 15]],                                                       // to the right edge
    [[6, -32], [-10, -48], [-4, -62]],                                                   // up to the top edge
    [[24, 36], [38, 78], [57, 100]],                                                     // down to the right edge
  ];
  const CK_WEB = [
    [[-30, -9], [-26, 22], [-6, 30], [20, 26], [28, 5], [16, -22], [-8, -28], [-30, -9]],   // the ring round the impact
    [[-73, -5], [-54, 66], [-7, 86], [36, 74]],                                          // the outer web
    [[-50, 68], [-78, 48], [-108, 52]], [[-6, 88], [20, 108], [37, 143]], [[-120, -30], [-132, -62]],   // branches
  ];
  const ckD = (pts) => { const { x, y } = X.PHOTO, ox = x + CK.x, oy = y + CK.y; return pts.map(([a, b], i) => `${i ? "L" : "M"}${ox + a} ${oy + b}`).join(" "); };
  const ckRad = (pts) => ckD([[0, 0], ...pts]);
  const ckLines = (ds, w) => ds.map((d) => line(d, "rgba(30,45,60,.38)", w + 2.6) + line(d, "#FFFFFF", w, 'opacity=".92"')).join("");
  function photoCrack() {
    const { x, y } = X.PHOTO, ox = x + CK.x, oy = y + CK.y;
    const star = Array.from({ length: 9 }, (_, i) => { const a = i * 2 * Math.PI / 9 + 0.3, r = 10 + ((i * 7) % 4) * 4; return ckD([[0, 0], [Math.cos(a) * r, Math.sin(a) * r]]); });
    return `<g id="phCrack">` +
      `<g id="phCk1" opacity="0">${circ(ox, oy, 15, "rgba(255,255,255,.35)")}${ckLines(star, 2.2)}${circ(ox, oy, 4, "#FFFFFF")}</g>` +
      `<g id="phCk2" opacity="0">${ckLines(CK_RAD.map(ckRad), 1.9)}</g>` +
      `<g id="phCk3" opacity="0">${ckLines(CK_WEB.map(ckD), 1.4)}${path(`M${ox - 8} ${oy - 14} L${ox + 10} ${oy - 20} L${ox + 4} ${oy - 4}Z`, "rgba(255,255,255,.45)")}</g></g>`;
  }
  /* tilt = the time the frame swings crooked (−11°, 0.35 s, a small overshoot); crack = the time the glass cracks (stage 1, then a stage
     per frame) + a tiny jolt of the frame (0.15 s). Before `crack` the output is exactly the pre-r14 tilt transform. */
  W.SETX.posePhoto = (t, o) => {
    const { x, y, h } = X.PHOTO, crook = W.E(o.tilt, o.tilt + 0.35, t, W.eb), rot = `rotate(${W.f1(-11 * crook)} ${x} ${y - h / 2 - 60})`;
    const dt = o.crack == null ? -1 : t - o.crack, j = dt >= 0 && dt < 0.15 ? 1 - dt / 0.15 : 0;
    W.setT("photoG", j > 0 ? `translate(${W.f1(3 * j * Math.sin(dt * 90))} ${W.f1(2 * j * Math.cos(dt * 70))}) ${rot}` : rot);
    /* the crack markup exists in the DOM only from the crack on (inserted after #photoIn, removed again on a seek back): even hidden,
       extra paths in the wall SVG changed Chrome's raster of the whole frame by a few levels, so every frame before it stays bit-identical */
    const on = dt >= 0, ck = W.byId("phCrack");
    if (on && !ck) { const pin = W.byId("photoIn"); if (pin) pin.insertAdjacentHTML("afterend", photoCrack()); }
    if (!on && ck) ck.remove();
    if (on) [0, 1, 2].forEach((i) => W.setO(`phCk${i + 1}`, dt >= i / 30 - 1e-4 ? 1 : 0));
  };
  function wall(o) {
    let s = rect(-3000, -2600, 6000, 3400, WALL);
    for (let y = -2600, r = 0; y < 800; y += 76, r++) { s += rect(-3000, y, 6000, 5, WLINE); for (let x = -3000 + (r % 2) * 80; x < 3000; x += 160) s += rect(x, y, 5, 76, WLINE); }
    s += rect(-3000, -720, 6000, 30, "#B7A27C") + rect(-3000, -660, 6000, 22, "#9EA4A8", 11) + rect(-3000, -616, 6000, 14, "#C8723C", 7);   // the ceiling beam + two pipes
    /* the high window: frame, glass, the outside at ground level (grass + sky), #bwOut = what presses against it */
    const { x0, x1, y0, y1 } = X.WIN;
    s += rect(x0 - 22, y0 - 22, x1 - x0 + 44, y1 - y0 + 44, "#F6EFE0", 10);
    s += `<clipPath id="bwClip"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="4"/></clipPath><g clip-path="url(#bwClip)">`;
    s += rect(x0, y0, x1 - x0, y1 - y0, "#A9D8EE") + path(`M${x0} ${y1 - 34} Q${x0 + 80} ${y1 - 56} ${x0 + 170} ${y1 - 44} Q${x0 + 260} ${y1 - 60} ${x1} ${y1 - 40} V${y1} H${x0}Z`, "#6FAE5E");
    for (let x = x0 + 10; x < x1; x += 22) s += path(`M${x} ${y1} L${x + 6} ${y1 - 30 - (x % 3) * 6} L${x + 12} ${y1}Z`, "#5E9C50");
    s += `<g id="bwOut">${o.window || ""}</g>`;
    s += path(`M${x0 + 30} ${y0} L${x0 + 90} ${y0} L${x0 + 30} ${y1}Z`, "rgba(255,255,255,.28)") + `</g>`;
    s += rect((x0 + x1) / 2 - 6, y0, 12, y1 - y0, "#F6EFE0") + rect(x0 - 30, y1 + 22, x1 - x0 + 60, 16, "#E2D7C0", 5);
    /* the photo above the sofa (posed: #photoG tilts; #photoIn = the 8th-grade picture, built by the episode via opts.photo) */
    const { x, y, w, h } = X.PHOTO;
    s += `<g id="photoG">` + rect(x - w / 2 - 18, y - h / 2 - 18, w + 36, h + 36, "#6B4426", 8) + rect(x - w / 2, y - h / 2, w, h, "#8FB4D8") +
      `<clipPath id="phClip"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#phClip)"><g id="photoIn">${o.photo || ""}</g></g>` +
      rect(x - 70, y + h / 2 - 2, 140, 34, GOLD, 4) + txt(x, y + h / 2 + 24, 22, INK, "8. RAZRED", 'letter-spacing="2"') + `</g>`;
    s += line(`M${x} ${y - h / 2 - 18} L${x} ${y - h / 2 - 60}`, "#6B4426", 4) + circ(x, y - h / 2 - 62, 6, "#9EA4A8");
    /* the doorway: the stairs go up to the left inside, a warm light at the top */
    const D = X.DOOR;
    s += rect(D.x0 - 26, D.y0 - 26, D.x1 - D.x0 + 52, 900, "#8A5A3B", 8) + rect(D.x0, D.y0, D.x1 - D.x0, 900, "#5E4430");
    for (let i = 0; i < 9; i++) { const sy = 600 - i * 92, sx0 = D.x0 + 40 + i * 52; s += rect(sx0, sy - 22, D.x1 - sx0, 22, "#A27650") + rect(sx0, sy, D.x1 - sx0, 70, "#7A5638"); }
    s += rect(D.x0, D.y0, D.x1 - D.x0, 70, "#4A3424") + rect(D.x1 - 50, D.y0 + 120, 22, 480, "#8A5A3B", 6);   // the lintel shadow, the handrail post
    return s + (o.wallExtra || "");   // ep3: opts.wallExtra (the wall clock)
  }
  function tv() {
    const { x, y } = X.TV;
    let s = rect(x - 170, 470, 340, 170, "#8A5A3B", 10) + rect(x - 160, 520, 320, 8, "rgba(0,0,0,.18)") + rect(x - 150, 640 - 14, 30, 14, "#5E3E26") + rect(x + 120, 640 - 14, 30, 14, "#5E3E26");
    s += rect(x - 100, 540, 200, 44, "#2B2E36", 8) + circ(x + 76, 562, 5, "#4C9BE8");                           // the console
    s += rect(x - 150, y - 110, 300, 200, "#1F2125", 12) + rect(x - 20, y + 90, 40, 26, "#1F2125") + rect(x - 60, y + 112, 120, 10, "#1F2125", 4);
    s += `<clipPath id="tvClip"><rect x="${x - 138}" y="${y - 98}" width="276" height="176" rx="4"/></clipPath><g clip-path="url(#tvClip)">` +
      rect(x - 138, y - 98, 276, 176, "#3E9E52") + rect(x - 138, y - 98, 276, 30, "#2F7FA8") + line(`M${x} ${y - 68} V${y + 78}`, "rgba(255,255,255,.6)", 3) + `<circle cx="${x}" cy="${y + 5}" r="26" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="3"/>` +
      `<g id="tvP1">${circ(0, 0, 9, "#E8473F")}</g><g id="tvP2">${circ(0, 0, 9, "#F2EFE6")}</g><g id="tvBall">${circ(0, 0, 5, "#fff")}</g></g>`;
    return s;
  }
  const SOF = "#7D8C4E", SOF2 = "#6A7840", SOFL = "#93A35F";
  /* ---- the SOFA + its STATE (r5, ep1 owner note: bad guy 1 throws Tarik on it so hard it BREAKS) ----
     opts.sofa = "ok" (default) | "broken" (ep2+: it stays broken) | "breaks" (ep1: intact until the episode calls
     W.SETX.poseSofa(t, t0) every frame; at t0 the middle caves in (a V), the left front leg snaps (the sofa drops + tilts left),
     a spring pops up, the cushion flies off, a dust + splinter puff). Every part is posed by sofaK(k, u): k = 0 intact … 1 broken.
     SOFA.SX = the split (= Tarik's seat), SOFA.sagAt(k) = how far whoever sits at SX sinks (world units; 1 → ~40). */
  const S0 = X.SOFA, SX = S0.SX = X.TAR.x, VD = 55, TILT = 3.5;           // the V bottom sits under Tarik; the V depth; the tilt (deg) after the leg snaps
  const PIV = [S0.x + 258, 642];                                            // the right front leg = the tilt pivot
  const deg = (v) => v * 180 / Math.PI;
  const AF = [deg(Math.asin(VD / (SX - (S0.x - 250)))), deg(Math.asin(VD / (S0.x + 250 - SX)))];   // the seat-front halves
  const AB = [deg(Math.asin(VD / (SX - (S0.x - 270)))), deg(Math.asin(VD / (S0.x + 270 - SX)))];   // the back halves
  S0.sagAt = (k) => VD * k + (PIV[0] - SX) * Math.sin(TILT * k * Math.PI / 180);
  const fx = (v) => (+v).toFixed(2);
  /* the transforms of every part for k (0 … 1) and u = seconds since the break (the one-off effects; u < 0 or ≥ 1 = none) */
  function sofaK(k, u) {
    const T = {
      sofaTB: `rotate(${fx(-TILT * k)} ${PIV[0]} ${PIV[1]})`, sofaTF: `rotate(${fx(-TILT * k)} ${PIV[0]} ${PIV[1]})`,
      sbL: `rotate(${fx(AB[0] * k)} ${S0.x - 270} 580)`, sbR: `rotate(${fx(-AB[1] * k)} ${S0.x + 270} 580)`,
      sfL: `rotate(${fx(AF[0] * k)} ${S0.x - 250} 580)`, sfR: `rotate(${fx(-AF[1] * k)} ${S0.x + 250} 580)`,
      sCrk: `translate(0 ${fx(VD * k)})`, sCrkB: `translate(0 ${fx(VD * k)})`,
    };
    const O = { sCrk: k > 0.05 ? 1 : 0, sCrkB: k > 0.05 ? 1 : 0, sTear: k > 0.05 ? 1 : 0, sLegL: k < 0.4 ? 1 : 0, sLegP: k >= 0.4 ? 1 : 0, sSpr: k > 0.05 ? 1 : 0 };
    /* the spring shoots up out of the seat (overshoot, wobble) and stays; the cushion flies up and lands askew on the floor-side edge */
    const us = u === undefined || u >= 1 ? 1 : u;
    const sp = us < 0.03 ? 0 : us < 0.13 ? 1.35 * ((us - 0.03) / 0.1) : 1 + 0.35 * Math.cos((us - 0.13) * 26) * Math.exp(-(us - 0.13) * 9);
    T.sSpr = `translate(${S0.x + 175} ${fx(552 + 0)}) rotate(${fx(14 * k + (us < 1 ? 8 * Math.sin(us * 30) * Math.exp(-us * 6) : 0))}) scale(1 ${fx(Math.max(0.01, sp * k))})`;
    const cu = us >= 1 ? 1 : Math.min(1, us / 0.42), ca = Math.sin(cu * Math.PI);
    T.sCush = `translate(${fx(-34 * cu * k)} ${fx((-150 * ca + 34 * cu) * k)}) rotate(${fx(-40 * cu * k)} ${S0.x - 110} 555)`;
    /* the dust puff + the splinters (only right after the break) */
    const fxOn = u !== undefined && u >= 0 && u < 1;
    O.sDust = fxOn ? 1 : 0; O.sSpl = fxOn && u < 0.6 ? 1 : 0;
    if (fxOn) {
      for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 8), r = 40 + 150 * (1 - Math.exp(-u * 4)) * (0.7 + 0.3 * ((i * 7) % 3));
        T[`sd${i}`] = `translate(${fx(SX + Math.cos(a) * r * 1.4)} ${fx(612 + Math.sin(a) * r * 0.45 - 30 * u)}) scale(${fx(0.6 + 1.6 * u)})`; O[`sd${i}`] = +(0.85 * (1 - u) * (1 - u)).toFixed(3); }
      for (let i = 0; i < 7; i++) { const dir = i % 2 ? 1 : -1, vx = dir * (420 + 90 * (i % 3)), vy = -(520 + 90 * (i % 4)), o = [SX + dir * (150 + 30 * (i % 3)), 556 + VD];
        T[`ss${i}`] = `translate(${fx(o[0] + vx * u)} ${fx(o[1] + vy * u + 900 * u * u)}) rotate(${fx(dir * 720 * u + i * 40)})`; }
    }
    return { T, O };
  }
  const sofaT0 = (o) => sofaK(o.sofa === "broken" ? 1 : 0, undefined);
  const tf = (T, id) => (T[id] ? ` transform="${T[id]}"` : "");
  const op = (O, id) => (O[id] !== undefined ? ` opacity="${O[id]}"` : "");
  function sofaBack(o) {
    const { x } = X.SOFA, { T, O } = sofaT0(o);
    const L = rect(x - 270, 380, 300 + 40, 200, SOF2, 40) + rect(x - 250, 396, 245, 160, SOF, 34);
    const R = rect(SX - 40, 380, x + 270 - SX + 40, 200, SOF2, 40) + rect(x + 5, 396, 245, 160, SOF, 34) +
      path(`M${x + 120} 420 Q${x + 160} 410 ${x + 190} 440 Q${x + 170} 470 ${x + 130} 460Z`, "#C9B27A", 'opacity=".55"');   // a worn patch
    /* the back cracks at the split: a dark jagged tear + stuffing */
    const crk = path(`M${SX - 8} 384 L${SX + 6} 410 L${SX - 6} 434 L${SX + 4} 460 L${SX - 12} 460 L${SX - 22} 434 L${SX - 12} 410 L${SX - 28} 384Z`, "#2E2A1E") +
      circ(SX - 12, 420, 9, "#F4EFE2");   // the back splits at the top (hidden behind his head while he sits; seen in the wide shots)
    const tear = path(`M${SX + 176} 446 L${SX + 166} 470 L${SX + 180} 492 L${SX + 168} 516 L${SX + 178} 538 L${SX + 186} 538 L${SX + 178} 516 L${SX + 190} 492 L${SX + 176} 470 L${SX + 186} 446Z`, "#3A3524") + circ(SX + 180, 494, 8, "#F4EFE2") + circ(SX + 174, 470, 5, "#E8E1CF");
    return `<g id="sofaTB"${tf(T, "sofaTB")}><g id="sbL"${tf(T, "sbL")}>${L}</g><g id="sbR"${tf(T, "sbR")}>${R}<g id="sTear"${op(O, "sCrkB")}>${tear}</g></g><g id="sCrkB"${tf(T, "sCrkB")}${op(O, "sCrkB")}>${crk}</g></g>`;
  }
  function sofaFront(o) {
    const { x } = X.SOFA, { T, O } = sofaT0(o);
    const half = (x0, x1) => rect(x0, 550, x1 - x0, 62, SOFL, 22) + rect(x0, 592, x1 - x0, 22, SOF2, 10);
    const cush = rect(x - 170, 520, 120, 70, "#C8553D", 20) + path(`M${x - 160} 532 L${x - 60} 578`, "none", 'stroke="rgba(255,255,255,.25)" stroke-width="6"');
    /* the spring: a grey coil, drawn from its base (0 0) upwards (scaled 0 → 1 when it pops) */
    let coil = "M0 0"; for (let i = 0; i < 6; i++) coil += ` L${i % 2 ? -16 : 16} ${-10 - i * 12}`; coil += " L0 -84";
    const spring = line(coil, "#8E959C", 6) + line(coil, "rgba(255,255,255,.45)", 2) + circ(0, -86, 7, "#8E959C");
    const crk = circ(SX - 30, 552, 12, "#F4EFE2") + circ(SX + 32, 554, 10, "#E8E1CF") + circ(SX - 14, 546, 8, "#F4EFE2");
    let s = `<g id="sofaTF"${tf(T, "sofaTF")}>`;
    /* the arms fold in with their halves (the V reads in the silhouette) */
    s += `<g id="sfL"${tf(T, "sfL")}>${half(x - 250, SX + 20)}<g id="sCush"${tf(T, "sCush")}>${cush}</g>${rect(x - 300, 470, 70, 150, SOF2, 28) + rect(x - 296, 470, 62, 30, SOFL, 14)}</g>`;
    s += `<g id="sfR"${tf(T, "sfR")}><g id="sSpr"${tf(T, "sSpr")}${op(O, "sSpr")}>${spring}</g>${half(SX - 20, x + 250)}${rect(x + 230, 470, 70, 150, SOF2, 28) + rect(x + 234, 470, 62, 30, SOFL, 14)}</g>`;
    s += `<g id="sCrk"${tf(T, "sCrk")}${op(O, "sCrk")}>${crk}</g>`;   // small stuffing tufts at the V (behind his knees)
    s += `<g id="sLegL"${op(O, "sLegL")}>${rect(x - 270, 612, 24, 30, "#4A3424", 5)}</g>` + rect(x + 246, 612, 24, 30, "#4A3424", 5);
    s += `</g>`;
    /* outside the tilt: the snapped leg lying on the floor, his shins (feet stay on the floor; his seat sinks, his knees stay up), the puff */
    s += `<g id="sLegP"${op(O, "sLegP")}>${`<g transform="translate(${x - 236} 650) rotate(-78)">${rect(-12, -15, 24, 30, "#4A3424", 5)}${path("M-12 -15 L-6 -22 L0 -14 L6 -23 L12 -15Z", "#C9A070")}</g>`}</g>`;
    s += `<g id="sofaShins">${o.shins || ""}</g>`;
    s += `<g id="sDust" opacity="0">${[...Array(9)].map((_, i) => `<g id="sd${i}">${circ(0, 0, 34 - (i % 3) * 6, i % 2 ? "#D9CBAE" : "#C8B898")}</g>`).join("")}</g>`;
    s += `<g id="sSpl" opacity="0">${[...Array(7)].map((_, i) => `<g id="ss${i}">${rect(-20, -4, 40 - (i % 3) * 6, 8, i % 2 ? "#E6C28A" : "#B98A55", 2)}</g>`).join("")}</g>`;
    return s;
  }
  /* one frame of the break (ep1): t0 = the impact; before it the sofa is whole, after it broken (seek-safe, a pure function of t) */
  W.SETX.poseSofa = (t, t0) => {
    const u = t - t0;
    let k = u <= 0 ? 0 : u < 0.1 ? 1.1 * (u / 0.1) * (u / 0.1) : 1 + 0.1 * Math.cos((u - 0.1) * 28) * Math.exp(-(u - 0.1) * 10);
    const { T, O } = sofaK(k, u);
    for (const id in T) W.setT(id, T[id]);
    for (const id in O) W.setO(id, O[id]);
    return k;
  };
  W.SETX.sofaK = (t, t0) => { const u = t - t0; return u <= 0 ? 0 : u < 0.1 ? 1.1 * (u / 0.1) * (u / 0.1) : 1 + 0.1 * Math.cos((u - 0.1) * 28) * Math.exp(-(u - 0.1) * 10); };
  /* ---- the SHOP SLOT: ep1 = a kitchen chair + mom's flowered bedsheet ---- */
  const CH = "#B8834E", CH2 = "#94663A";
  const chairBack = () => { const x = X.CHAIR.x; return `<g id="chairB">${rect(x - 92, 300, 22, 290, CH2, 8) + rect(x + 70, 300, 22, 290, CH2, 8) + rect(x - 96, 300, 192, 40, CH, 12) + rect(x - 70, 360, 140, 18, CH, 6) + rect(x - 70, 410, 140, 18, CH, 6)}</g>`; };
  const chairFront = (o) => { const x = X.CHAIR.x;
    return `<g id="chairF">${rect(x - 116, 566, 232, 30, CH, 10) + rect(x - 116, 590, 232, 10, CH2, 5) + rect(x - 106, 600, 20, 44, CH2, 6) + rect(x + 86, 600, 20, 44, CH2, 6)}</g>` + `<g id="chairShins">${o.chairShins || ""}</g>` + `<g id="sheet">${o.sheet || ""}</g>`; };
  /* mom's bedsheet as the cape: one clean drape from the neck, flowers, no outlines (owner: capes have no black lines) */
  W.SETX.sheetSvg = (x, y) => {
    let s = `<defs><pattern id="flw" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#BFE0EA"/>` +
      `<g fill="#F7F3EA">${[[18, 18], [53, 50]].map(([a, b]) => [0, 72, 144, 216, 288].map((r) => `<ellipse cx="${a}" cy="${b - 8}" rx="5" ry="8" transform="rotate(${r} ${a} ${b})"/>`).join("") + `<circle cx="${a}" cy="${b}" r="4.5" fill="#F2C230"/>`).join("")}</g>` +
      `<g fill="#E58FA6">${[[50, 14], [16, 52]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6"/><circle cx="${a}" cy="${b}" r="2.5" fill="#F7F3EA"/>`).join("")}</g></pattern></defs>`;
    s += `<path d="M${x - 40} ${y} Q${x - 120} ${y + 14} ${x - 150} ${y + 70} Q${x - 196} ${y + 120} ${x - 190} ${y + 230} L${x - 182} ${y + 300} Q${x - 120} ${y + 286} ${x - 70} ${y + 306} Q${x - 24} ${y + 290} ${x} ${y + 308} Q${x + 30} ${y + 290} ${x + 74} ${y + 306} Q${x + 124} ${y + 286} ${x + 182} ${y + 300} L${x + 190} ${y + 230} Q${x + 196} ${y + 120} ${x + 150} ${y + 70} Q${x + 120} ${y + 14} ${x + 40} ${y} Q${x} ${y + 20} ${x - 40} ${y}Z" fill="url(#flw)"/>`;
    s += line(`M${x - 92} ${y + 60} Q${x - 110} ${y + 180} ${x - 100} ${y + 290} M${x + 92} ${y + 60} Q${x + 110} ${y + 180} ${x + 100} ${y + 290} M${x - 30} ${y + 40} Q${x - 40} ${y + 170} ${x - 32} ${y + 296}`, "rgba(40,80,100,.12)", 6);
    s += path(`M${x - 184} ${y + 290} Q${x - 120} ${y + 278} ${x - 70} ${y + 298} Q${x - 24} ${y + 282} ${x} ${y + 300} Q${x + 30} ${y + 282} ${x + 74} ${y + 298} Q${x + 124} ${y + 278} ${x + 184} ${y + 290} L${x + 182} ${y + 302} Q${x + 124} ${y + 288} ${x + 74} ${y + 308} Q${x + 30} ${y + 292} ${x} ${y + 310} Q${x - 24} ${y + 292} ${x - 70} ${y + 308} Q${x - 120} ${y + 288} ${x - 182} ${y + 302}Z`, "#F7F3EA");   // the hem
    return s + path(`M${x - 44} ${y + 2} Q${x} ${y + 22} ${x + 44} ${y + 2} L${x + 46} ${y + 14} Q${x} ${y + 34} ${x - 46} ${y + 14}Z`, "#F7F3EA");   // the tucked edge at the neck
  };
  W.SET.basement = (o) => {
    const L = [
      { Z: 1130, html: svgAt(-3000, -2600, 6000, 3400, wall(o)) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1400, planks(520, 1900, 640, { tones: ["#C99A66", "#BE8E5A", "#D2A672", "#B8875A"] }) + ell(-60, 760, 620, 120, "#B5524A") + ell(-60, 760, 560, 100, "#C9645A") + ell(-60, 760, 440, 70, "#B5524A", 'opacity=".5"')) },
      /* ep2: opts.doorClip = whoever is in the doorway is clipped to the opening (people coming down the stairs never show over the wall) */
      /* ep2 r3 (owner: "they come out of the WALL, top and right side"): the clip is the doorway AS SEEN from the camera. The figures live on
         Z 1062, the wall (and its door opening) on Z 1130, so a fixed clip box only matched for one camera; the episode now calls
         W.SETX.poseDoorClip(C0) every frame and the clip is the opening projected onto the figures' plane (no parallax gap, dutch angle safe). */
      { Z: 1062, html: o.doorClip ? `<div id="doorClip" style="position:absolute;left:${X.DOOR.x0}px;top:${X.DOOR.y0}px;width:${X.DOOR.x1 - X.DOOR.x0}px;height:3000px;overflow:hidden"><div id="doorClipIn" style="position:absolute;left:${-X.DOOR.x0}px;top:${-X.DOOR.y0}px">${o.door || ""}</div></div>` : (o.door || "") },
      ...(o.roomWho ? [{ Z: 1062, html: o.roomWho }] : []),   // ep3 v4: people standing in the room by the back wall (not in the doorway, not clipped)
      { Z: 1050, html: svgAt(-200, -1600, 600, 1400, `<g id="bulbG">${line(`M${X.BULB.x} -1600 V${X.BULB.y - 40}`, "#3B3F45", 4) + rect(X.BULB.x - 12, X.BULB.y - 50, 24, 30, "#7A7F86", 4) + `<g id="bulbOk">${ell(X.BULB.x, X.BULB.y, 24, 30, "#FFE7A0") + ell(X.BULB.x - 7, X.BULB.y - 8, 6, 10, "rgba(255,255,255,.6)")}</g>` + bulbBroken()}</g>${bulbFx()}`) },
      { Z: 1000, html: svgAt(-1100, 100, 700, 600, tv()) },
      { Z: 1000, html: svgAt(-700, 300, 800, 400, sofaBack(o)) },
      { Z: 1000, html: o.sofaWho || "" },
      { Z: 1000, html: svgAt(-700, 300, 800, 400, sofaFront(o)) + (o.sofaArms || "") },
    ];
    if ((o.shop || []).includes("chair")) L.push(
      { Z: 990, html: svgAt(-300, 200, 600, 500, chairBack()) , on: o.shopOn },
      { Z: 990, html: o.chairWho || "", on: o.shopOn },
      { Z: 990, html: svgAt(-400, 200, 800, 600, chairFront(o)), on: o.shopOn },
      { Z: 985, html: o.standWho || "", on: o.shopOn },
    );
    /* ep2: "tools" = the shop's first real gear on a small side table left of the chair: the new clippers on a towel (#tlClip), the
       bathroom mirror propped up (#tlMir), the BAKŠIŠ jar (#tlJar, its coins #jarc<i>), + the bin right of the barber (#tlBin).
       Each piece has an id; the episode poses visibility. opts.toolsOn = (t) => bool; opts.toolsFront = extra html on the table layer. */
    if ((o.shop || []).includes("tools")) { const T = X.TOOLS, P = W.PROP, y0 = T.top;
      L.push({ Z: 990, on: o.toolsOn || o.shopOn, html: svgAt(-600, 200, 1400, 600,
        rect(T.x - 130, y0, 260, 22, "#8A5A3B", 8) + rect(T.x - 116, y0 + 22, 20, 640 - y0 - 22, "#6B4426", 5) + rect(T.x + 96, y0 + 22, 20, 640 - y0 - 22, "#6B4426", 5) + rect(T.x - 106, y0 + 70, 212, 12, "#6B4426", 4) +
        `<g id="tlTowel" transform="translate(${T.x - 66} ${y0})">${P.towel()}</g><g id="tlClip" transform="translate(${T.x - 66} ${y0 - 18}) rotate(-90)">${P.clippers()}</g>` +
        `<g id="tlMir" transform="translate(${T.x + 18} ${y0})">${P.mirror()}</g><g id="tlJar" transform="translate(${T.x + 86} ${y0}) scale(0.62)">${P.jar("jar", o.jarCap || 26)}</g>` +
        `<g id="tlBin" transform="translate(${X.BIN.x} 640)">${P.bin()}</g>` + (o.toolsFront || "")) }); }
    /* the low coffee table in front (chips, cans, the second controller): it fills the floor in the wide shots; away once the chair comes */
    L.push({ Z: 880, on: o.tableOn, html: svgAt(-700, 500, 1000, 400, rect(-520, 660, 560, 40, "#8A5A3B", 12) + rect(-500, 696, 26, 90, "#6B4426", 6) + rect(-6, 696, 26, 90, "#6B4426", 6) + (o.tableItems != null ? o.tableItems :   // ep2: opts.tableItems replaces ep1's chips / cans / controller
      path("M-420 668 L-400 600 Q-360 580 -320 600 L-300 668Z", "#E8C46A") + txt(-360, 640, 22, "#C8343B", "ČIPS") + rect(-250, 612, 34, 56, "#4C7FC9", 8) + rect(-204, 620, 34, 48, "#7BC47F", 8) + rect(-252, 606, 30, 8, "#C9CED3", 3) +
      `<g transform="translate(-90 644) rotate(-14) scale(0.8)">${W.PROP.pad()}</g>`)) });
    if (o.front) L.push({ Z: 980, html: o.front });
    return L;
  };
  /* ep2 r3: the doorway clip for camera C0 (wall point p → the Z 1062 point on the same sight line: c + (p − c) · (1062 − cz) / (1130 − cz)) */
  W.SETX.poseDoorClip = (C0, inRoom) => {   // inRoom (ep3 v4): the figure has stepped through: in front of the frame, no clip
    const D = X.DOOR, r = (1062 - C0.z) / (1130 - C0.z), px = (x) => C0.x + (x - C0.x) * r, py = (y) => C0.y + (y - C0.y) * r;
    const l = px(D.x0), tp = py(D.y0), w = px(D.x1) - l, o = W.byId("doorClip"), i = W.byId("doorClipIn"); if (!o) return;
    const ov = inRoom ? "visible" : "hidden"; if ((o.__ov || "hidden") !== ov) { o.style.overflow = ov; o.__ov = ov; }
    const k = `${l.toFixed(1)}|${tp.toFixed(1)}|${w.toFixed(1)}`; if (o.__k === k) return; o.__k = k;
    Object.assign(o.style, { left: `${l.toFixed(1)}px`, top: `${tp.toFixed(1)}px`, width: `${w.toFixed(1)}px` });
    Object.assign(i.style, { left: `${(-l).toFixed(1)}px`, top: `${(-tp).toFixed(1)}px` });
  };
  /* ---- ep2 r4 (owner: "make the lightbulb break/explode from the tension in the room"): the BULB STATE, like the cracked photo.
     W.SETX.poseBulb(t, { state, at }) state = "ok" (default, ep1: whole, the gentle sway) | "breaks" (whole until `at`, then ONE pop:
     a small burst at the glass, 7 shards + 6 sparks fly out and fall, the bulb swings hard and settles) | "broken" (ep3+: the jagged
     glass stump on the socket, the dead filament, the gentle sway). Pure function of t (seek-safe). The pop never dims the room by
     itself: an episode that wants the one light dip draws it (never a strobe). */
  const SHARDS = [[-260, -520, 30], [180, -600, -40], [-120, -760, 80], [320, -380, 60], [-380, -240, -70], [60, -820, 20], [250, -700, -90]];
  const SPARKS = [[-520, -300], [460, -420], [-300, -640], [620, -180], [120, -720], [-640, -80]];
  function bulbBroken() { const { x, y } = X.BULB;
    return `<g id="bulbBr" opacity="0">${path(`M${x - 18} ${y - 22} L${x - 22} ${y - 6} L${x - 12} ${y - 12} L${x - 8} ${y + 4} L${x - 2} ${y - 10} L${x + 6} ${y + 2} L${x + 10} ${y - 12} L${x + 20} ${y - 4} L${x + 18} ${y - 22}Z`, "rgba(240,236,220,.55)", 'stroke="rgba(255,255,255,.8)" stroke-width="1.5"')}` +
      line(`M${x - 4} ${y - 22} L${x - 3} ${y - 10} M${x + 4} ${y - 22} L${x + 5} ${y - 12} M${x - 3} ${y - 10} Q${x + 1} ${y - 4} ${x + 5} ${y - 12}`, "#4A4038", 2) + `</g>`; }
  function bulbFx() { const { x, y } = X.BULB;
    return `<g id="bulbFx" opacity="0"><g id="bulbBurst">${circ(x, y, 50, "#FFD866", 'opacity=".8"')}${circ(x, y, 26, "#FFFFFF")}</g>` +
      SHARDS.map((_, i) => `<g id="bsh${i}">${path(i % 2 ? "M-9 -6 L10 -2 L-2 9Z" : "M-6 -10 L8 -4 L3 10 L-7 4Z", "rgba(235,240,245,.9)", 'stroke="#FFFFFF" stroke-width="1.5"')}</g>`).join("") +
      SPARKS.map((_, i) => `<g id="bsp${i}">${circ(0, 0, 6, "#FFD54A")}${circ(0, 0, 3, "#FFFFFF")}</g>`).join("") + `</g>`; }
  W.SETX.poseBulb = (t, o = {}) => {
    const { x, y } = X.BULB, st = o.state || "ok", dt = st === "breaks" ? t - o.at : st === "broken" ? 99 : -1, broke = dt >= 0;
    const kick = broke && dt < 6 ? 11 * Math.exp(-dt * 1.4) * Math.sin(dt * 5.2) : 0;
    W.setT("bulbG", `rotate(${W.f1(1.2 * Math.sin(t * 1.4) + kick)} ${x} -1600)`);
    W.setO("bulbOk", broke ? 0 : 1); W.setO("bulbBr", broke ? 1 : 0);
    const fx = broke && dt < 1.0; W.setO("bulbFx", fx ? 1 : 0); if (!fx) return;
    W.setO("bulbBurst", dt < 0.16 ? (dt < 0.04 ? 1 : 1 - (dt - 0.04) / 0.12) : 0);
    W.setT("bulbBurst", `translate(${x} ${y}) scale(${W.f1(0.5 + 3 * Math.min(dt, 0.16))}) translate(${-x} ${-y})`);
    SHARDS.forEach(([vx, vy, vr], i) => { const d = dt * (0.9 + 0.05 * i);
      W.setT(`bsh${i}`, `translate(${W.f1(x + vx * d)} ${W.f1(y + vy * d + 1300 * d * d)}) rotate(${W.f1(vr * d * 8)}) scale(1.8)`); W.setO(`bsh${i}`, d < 0.7 ? 1 : Math.max(0, 1 - (d - 0.7) / 0.25)); });
    SPARKS.forEach(([vx, vy], i) => { const d = dt;
      W.setT(`bsp${i}`, `translate(${W.f1(x + vx * d)} ${W.f1(y + vy * d + 900 * d * d)}) scale(${W.f1(1.6 * Math.max(0, 1 - d / 0.45))})`); W.setO(`bsp${i}`, d < 0.45 ? 1 : 0); });
  };
  /* the TV game: a seamless loop (a pure function of t, no visible reset) */
  W.SETX.poseTV = (t) => { const { x, y } = X.TV, a = t * 1.3;
    W.setT("tvP1", `translate(${(x - 50 + 40 * Math.sin(a)).toFixed(1)} ${(y + 10 + 30 * Math.sin(a * 1.7)).toFixed(1)})`);
    W.setT("tvP2", `translate(${(x + 50 + 36 * Math.sin(a * 1.2 + 2)).toFixed(1)} ${(y - 20 + 28 * Math.sin(a * 0.9 + 1)).toFixed(1)})`);
    W.setT("tvBall", `translate(${(x + 70 * Math.sin(a * 1.5)).toFixed(1)} ${(y + 40 * Math.sin(a * 2.1 + 0.5)).toFixed(1)})`); };
})();
