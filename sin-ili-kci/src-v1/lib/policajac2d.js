/* lib/policajac2d.js: "Sin ili kći" v1, the drawn 2.5D world (machine from kod-njenih/lib/njenih2d.js: flat matte layers at depths, one
   multiplane camera, the people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips / match cuts):
     SHOP   Boris's barbershop: Filip's chair, the recliner with the man under the towel, the coat stand (cap, jacket + badge), the flip
            clock, the door; also the counter shot with Boris's phone
     BATH   Filip's bathroom that morning (starts as a match cut on the flip clock)
     BARB   three barbers in three rooms side by side
     ROAD   stopped at dusk in December  ·  SEPT the same road, the same policeman, September
     HOSP   the escort from the side, PORODILIŠTE, the side door
   Seek-safe: renderAt(t) is a pure function of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const byId = (id) => document.getElementById(id);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const ei = (x) => x * x * x;
  const lin = (x) => x;
  const backO = (x, o = 1.1) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const inW = (t, a, b) => t >= a && t < b;
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const wT = (id, w) => LINES[id].times[LINES[id].text.indexOf(w)];
  const L2 = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
  const spring = (t, t0, f = 26, d = 7) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));

  /* ================= drawing helpers (ref px) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const ell = (x, y, rx, ry, f, ex = "") => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const path = (d, f, ex = "") => `<path d="${d}" fill="${f}" ${ex}/>`;
  const line = (d, col, w, ex = "") => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const INK = "#141414", CREAM = "#F2EFE6", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOOD = "#8A5A3B", WOODD = "#5E3E26";

  /* a plank floor in perspective (warm wood, never a checker) */
  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"];
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="#A87142" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="#A87142" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.28)");
  }

  /* ================= the police things (the SAME cap, jacket, cuffs everywhere) ================= */
  const NAVY = "#27406B", NAVYD = "#1B2E50", UNI = "#5B8CC4";
  /* the cap: the origin = the middle of the band's lower edge; as wide as his head */
  const capS = () => path("M-62 -16 Q-100 -46 -76 -62 Q-40 -86 0 -86 Q40 -86 76 -62 Q100 -46 62 -16Z", NAVY) + path("M-62 -16 Q-100 -46 -76 -62 Q-62 -70 -46 -76 Q-70 -48 -44 -16Z", "rgba(255,255,255,.08)") + rect(-65, -24, 130, 26, NAVYD, 8) + rect(-65, -24, 130, 6, GOLD, 3) + path("M-58 -2 Q0 -12 58 -2 Q52 18 0 20 Q-52 18 -58 -2Z", "#10131A") + circ(0, -44, 15, GOLD) + circ(0, -44, 8, "#B8863A");
  const badgeS = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${path("M0 -34 Q18 -24 32 -26 Q36 12 0 36 Q-36 12 -32 -26 Q-18 -24 0 -34Z", "#B8863A")}${path("M0 -26 Q14 -18 25 -20 Q28 9 0 28 Q-28 9 -25 -20 Q-14 -18 0 -26Z", GOLD)}${path("M0 -15 L4.4 -5 L15 -4 L7 3 L9.4 13.5 L0 8 L-9.4 13.5 L-7 3 L-15 -4 L-4.4 -5Z", "#8A5F1E")}</g>`;
  const cuffsS = (k = 1) => `<g transform="scale(${k})"><g fill="none" stroke="#5E676D" stroke-width="11"><circle cx="-17" cy="20" r="16"/><circle cx="19" cy="24" r="16"/></g><g fill="none" stroke="#D5DADF" stroke-width="6.5"><circle cx="-17" cy="20" r="16"/><circle cx="19" cy="24" r="16"/></g>${rect(-26, 0, 18, 13, "#D5DADF", 3, 'stroke="#5E676D" stroke-width="2"')}${rect(10, 4, 18, 13, "#D5DADF", 3, 'stroke="#5E676D" stroke-width="2"')}${line("M-8 6 L10 10", "#5E676D", 6)}</g>`;
  const BELT = rect(31, 290, 98, 18, "#1B1B1F", 4) + rect(62, 287, 22, 24, GOLD, 4) + rect(67, 292, 12, 14, "#1B1B1F", 2);

  /* ================= the people ================= */
  const HAIRC = "#6E331A", MUST = "#E9B438";
  const POLB = { skin: S.b, hair: "cop", hairC: "#1F1A1B", browC: "#17110F", browW: 14, jaw: 1, belt: false, cap: capS() };
  const FILB = { shirt: MUST, hairC: HAIRC, skin: S.a, pants: "#39486B", browC: "#4A2212", browW: 6, belt: false };
  const LOOK = {
    filip: Object.assign({ hair: "stripe" }, FILB), filipK: Object.assign({ hair: "stripe", noLegs: 1 }, FILB), filipCarS: Object.assign({ hair: "crop", noLegs: 1 }, FILB),
    /* in the shop: the light-blue uniform shirt, the belt + handcuffs; on duty: the navy jacket with the badge (the one on the coat stand) */
    polR: Object.assign({}, POLB, { shirt: UNI, pants: NAVYD, noLegs: 1, upX: BELT + `<g transform="translate(106 298)">${cuffsS(0.86)}</g>` }),
    polU: Object.assign({}, POLB, { shirt: UNI, pants: NAVYD, upX: BELT + `<g transform="translate(106 298)">${cuffsS(0.86)}</g>` }),
    polJ: Object.assign({}, POLB, { shirt: NAVY, top: "tee", acc2: UNI, pants: NAVYD, upX: `${line("M80 200 V290", "rgba(0,0,0,.28)", 4)}${badgeS(104, 236, 0.5)}${rect(36, 226, 34, 12, CREAM, 3)}` + BELT + `<g transform="translate(104 300)">${cuffsS(0.7)}</g>` }),
    boris: { shirt: "#E2654A", top: "tee", acc2: "#B84A34", hair: "bun", hairC: "#26201E", beard: true, beardC: "#26201E", skin: S.c, apronL: "#F4E3C0", pants: "#3A3F4A", browC: "#26201E", browW: 7, belt: false },
    ema: { shirt: "#8A3F78", top: "coat", acc2: "#F6E3BE", hair: "shoulder", hairC: "#DDA63F", skin: S.a, pants: "#4A3450", browC: "#A3742A", lashes: 1, lipC: "#C0453F", earrings: GOLD, browW: 4.5, belt: false },
    emaP: { shirt: "#F9BCC8", top: "tee", acc2: "#F9BCC8", hair: "shoulder", hairC: "#DDA63F", skin: S.a, noLegs: 1, browC: "#A3742A", lashes: 1, lipC: "#C0453F", earrings: GOLD, browW: 4.5, belt: false },
    b1: { shirt: "#7A5AA0", top: "tee", acc2: "#5E4382", hair: "side", hairC: "#B9BEC2", stache: "#B9BEC2", skin: S.a, pants: "#2B2B33", apron: "#2F4A6B", browC: "#8E9498", browW: 7, belt: false },
    b2: { shirt: "#F2EFE6", top: "tee", acc2: "#CFC7B4", hair: "fade", hairC: "#3A2418", beard: true, beardC: "#3A2418", skin: S.b, pants: "#2B2B33", apron: "#C8573B", browC: "#3A2418", browW: 7, belt: false },
    b3: { shirt: "#2E6F5E", top: "tee", acc2: "#22574A", hair: "curly", hairC: "#D98A35", skin: S.a, pants: "#5A4632", apron: "#F4E3C0", browC: "#A8651F", belt: false },
    q1: { shirt: "#F7F3E8", hair: "long", hairC: "#5E3A22", skin: S.b, belt: false, noLegs: 1 }, q2: { shirt: "#F7F3E8", hair: "shag", hairC: "#1F1A1B", skin: S.c, belt: false, noLegs: 1 }, q3: { shirt: "#F7F3E8", hair: "wild", hairC: "#B8763A", beard: "wild", beardC: "#B8763A", skin: S.a, belt: false, noLegs: 1 },
    nurse: { shirt: "#6FBFB2", top: "tee", acc2: "#4E9C90", hair: "bun", hairC: "#5E3A22", skin: S.b, pants: "#6FBFB2", lashes: 1, belt: false },
  };

  /* ================= layers + sets ================= */
  const SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on, scr: ly.scr }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }
  /* the FLIP CLOCK (shop + bathroom, the same one): four big digits on split flaps. The film's only clock: 17:05 → 08:10 → 16:55 → 17:05 */
  const flipG = (id, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-168, -84, 336, 168, "#2A2320", 30)}${rect(-152, -68, 142, 136, "#FBF8F0", 16)}${rect(10, -68, 142, 136, "#FBF8F0", 16)}<g id="${id}H">${txt(-81, 41, 112, INK, "17", 'letter-spacing="-3"')}</g><g id="${id}M">${txt(81, 41, 112, INK, "05", 'letter-spacing="-3"')}</g>${circ(0, -24, 8, GOLD)}${circ(0, 24, 8, GOLD)}<g id="${id}f" opacity="0">${rect(-152, -68, 142, 66, "#E4DCCB", 14)}${rect(10, -68, 142, 66, "#E4DCCB", 14)}</g>${rect(-152, -3, 142, 6, "#2A2320")}${rect(10, -3, 142, 6, "#2A2320")}</g>`;
  function poseFlip(id, h, m, flap) { const a = byId(`${id}H`); if (!a) return; const A = a.firstChild, B = byId(`${id}M`).firstChild, p = (v) => String(v).padStart(2, "0"); if (A.textContent !== p(h)) A.textContent = p(h); if (B.textContent !== p(m)) B.textContent = p(m); setA(`${id}f`, "opacity", flap ? 1 : 0); }

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const GY = 600, DY = 640, SIT = 70, TOP = DY - 432;      // Filip in the chair
  const BXX = -150, BYY = 515, BSS = 1.35;                 // Boris stands behind the chair, to the left
  const HIP0 = [478, 520], HIP1 = [432, 520], PS = 1.4;    // the policeman's hip lying / sitting; his scale
  const PXU = 232, PYU = 694, PSU = 1.46;                  // … and standing (the finale)
  const EX = -244, EY = 690, ES = 1.16;                    // Ema
  const FCK = { x: 112, y: 5, Z: 1200 };
  const WC = { wall: "#BFE5D8", st: "rgba(255,255,255,.26)", wain: "#D9744F", wainL: "#E38A66", trim: "#FBF3DF" };
  const SEAT = "#2F4A6B", SEAT2 = "#263D59";

  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 200, 8400, 1400, WC.wain) + rect(-4200, 184, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 246, 252, 420, WC.wainL, 10);
    // the mirror + its shelf of bottles, behind Filip's chair
    s += rect(-190, -400, 360, 470, "#F4E3C0", 30) + rect(-168, -378, 316, 426, "#D6ECEA", 20) + path("M-80 -378 L0 -378 L-168 -60 L-168 -220Z M60 -378 L96 -378 L-96 48 L-134 48Z", "rgba(255,255,255,.45)");
    s += rect(-230, 88, 440, 24, WOODD, 8) + [[-206, "#2E7A78", 76], [-154, "#C8343B", 58], [60, "#5B7BC0", 84], [112, GOLD, 62], [160, "#2E7A78", 78]].map(([x, col, h]) => rect(x, 88 - h, 36, h, col, 9) + rect(x + 9, 78 - h, 18, 12, INK, 4)).join("");
    // the price list
    s += rect(-560, -320, 236, 300, INK, 14) + rect(-546, -306, 208, 272, "#FBF8F0", 8) + txt(-442, -258, 34, INK, "CIJENE");
    [["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].forEach(([a, b], i) => { s += `<text x="-530" y="${-198 + i * 58}" font-family="Plus Jakarta Sans" font-weight="700" font-size="27" fill="${INK}">${a}</text><text x="-354" y="${-198 + i * 58}" font-family="Plus Jakarta Sans" font-weight="800" font-size="27" fill="${INK}" text-anchor="end">${b}</text>`; });
    // the sign + the second mirror over the recliner
    s += rect(-230, -640, 440, 130, INK, 22) + txt(-10, -547, 86, GOLD, "BORIS", 'letter-spacing="6"');
    s += rect(430, -400, 360, 470, "#F4E3C0", 30) + rect(452, -378, 316, 426, "#D6ECEA", 20) + path("M540 -378 L620 -378 L452 -60 L452 -220Z", "rgba(255,255,255,.45)") + rect(400, 88, 440, 24, WOODD, 8) + [[430, "#C8343B", 70], [700, GOLD, 84], [752, "#2E7A78", 60]].map(([x, col, h]) => rect(x, 88 - h, 36, h, col, 9) + rect(x + 9, 78 - h, 18, 12, INK, 4)).join("");
    return s;
  }
  /* the turning barber pole (something alive on the wall) */
  const poleG = () => `<clipPath id="plC"><rect x="-322" y="-70" width="60" height="230" rx="10"/></clipPath>${rect(-334, -98, 84, 34, CHROME2, 12)}${rect(-334, 154, 84, 34, CHROME2, 12)}${rect(-322, -70, 60, 230, "#FBF8F0", 10)}<g clip-path="url(#plC)"><g id="plS">${Array.from({ length: 8 }, (_, i) => path(`M-330 ${-160 + i * 60} l80 -44 v20 l-80 44Z`, i % 2 ? "#3F6FB0" : "#D8433A")).join("")}</g></g>`;
  /* the glass door, left: the leaf swings; the street behind it */
  const DOOR = { x: -560, w: 250, y: -70, b: 520 };
  function doorFrame() { const { x, w, y, b } = DOOR; let s = rect(x - 26, y - 26, w + 52, b - y + 26, "#7A3E2A", 8) + rect(x, y, w, b - y, "#F2B98A") + rect(x, 300, w, b - 300, "#8E97A6");
    return s + rect(x + 20, 70, 90, 232, "#C98A6A") + rect(x + 130, 10, 110, 292, "#A98BB5") + [[34, 100], [78, 100], [34, 170], [78, 170], [146, 50], [196, 50], [146, 130], [196, 130], [146, 210], [196, 210]].map(([a, q]) => rect(x + a, q, 26, 40, "#FBE08F", 3)).join(""); }
  const doorLeaf = () => { const { x, w, y, b } = DOOR; return `<g id="leaf"><path fill-rule="evenodd" d="M${x} ${y} h${w} v${b - y} h${-w}Z M${x + 34} ${y + 36} v${b - y - 190} h${w - 68} v${-(b - y - 190)}Z" fill="#A8553A"/>${path(`M${x + 34} ${y + 36} h${w - 68} v${b - y - 190} h${-(w - 68)}Z`, "rgba(214,236,234,.35)")}${rect(x + w - 26, 270, 14, 70, GOLD, 7)}${rect(x + 40, 60, 170, 64, INK, 10)}${txt(x + 125, 104, 34, GOLD, "OTVORENO", 'textLength="148" lengthAdjust="spacingAndGlyphs"')}</g><g id="dbell">${path(`M${x + 103} ${y + 12} q2 -32 22 -34 q20 2 22 34Z`, GOLD)}${circ(x + 125, y + 16, 6, "#B8863A")}</g>`; };

  const chairBack = () => rect(-156, 376, 312, 218, SEAT, 44) + rect(-128, 398, 256, 174, SEAT2, 32);
  function chairFront() {
    let s = rect(-160, 564, 320, 50, SEAT, 22) + rect(-160, 596, 320, 18, SEAT2, 8);
    s += rect(-194, 492, 46, 106, SEAT, 18) + rect(148, 492, 46, 106, SEAT, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    return s + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  }
  function lapS() { let g = ""; const pc = FILB.pants;
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  function cape(col = "#E2654A") {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#FBF6E9"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E3D9C4", 5);
    return s + `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${col}"/>`;
  }
  const zArm = (id, sl, sk = S.b, w = 38) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5)).join("")}</g></g>`;
  const clipG = (id) => `<g id="${id}" opacity="0">${rect(-19, -22, 38, 86, "#2B3036", 14)}${rect(-19, -22, 38, 20, "#3d4146", 8)}${rect(-5, 22, 10, 24, "#C8343B", 5)}<path d="M-21 -20 H21 L18 -40 H-18Z" fill="${CHROME}"/><path d="M-15 -40 v-9 M-7.5 -40 v-9 M0 -40 v-9 M7.5 -40 v-9 M15 -40 v-9" stroke="${CHROME2}" stroke-width="4.5" stroke-linecap="round"/></g>`;
  const combG = (id) => `<g id="${id}" opacity="0">${rect(-12, -70, 18, 150, "#2E7A78", 6)}${Array.from({ length: 13 }, (_, i) => rect(-30, -64 + i * 8.5, 20, 4.5, "#2E7A78", 2)).join("")}</g>`;
  const gripG = (id, sk) => `<g id="${id}" opacity="0">${[0, 1, 2].map((i) => rect(-20, -16 + i * 12, 32, 11, sk, 5)).join("")}</g>`;
  const buzzLines = (id) => `<g id="${id}" opacity="0" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-36 -40 q-12 16 0 34 M-52 -50 q-18 26 0 54"/><path d="M36 -40 q12 16 0 34 M52 -50 q18 26 0 54"/></g>`;
  /* the RING BOX: origin = the middle of the base; pose open 0…1 */
  const ringS = (id) => `<g id="${id}" opacity="0"><g id="${id}L"><path d="M-40 -34 L-36 -92 Q-36 -100 -28 -100 H28 Q36 -100 36 -92 L40 -34Z" fill="#8E1F2E"/><path d="M-31 -38 L-28 -90 H28 L31 -38Z" fill="#F7E9E2"/></g><g id="${id}R">${rect(-31, -40, 62, 12, "#F7E9E2", 4)}<circle cx="0" cy="-52" r="20" fill="none" stroke="#B8863A" stroke-width="10"/><circle cx="0" cy="-52" r="20" fill="none" stroke="#F0C859" stroke-width="6.5"/>${path("M-17 -84 L-9 -94 H9 L17 -84 L0 -66Z", "#9FE0EE", 'stroke="#4E9CBD" stroke-width="3" stroke-linejoin="round"')}${line("M-17 -84 H17", "#4E9CBD", 2.5)}</g>${rect(-42, -36, 84, 38, "#B8283B", 9)}${rect(-42, -36, 84, 9, "#CF4355", 4)}<g id="${id}C">${rect(-42, -66, 84, 34, "#B8283B", 10)}${rect(-42, -40, 84, 8, "#8E1F2E", 3)}${rect(-7, -44, 14, 14, GOLD, 4)}</g></g>`;
  function poseRing(id, on, x, y, k, rot, open) { setA(id, "opacity", on ? 1 : 0); if (!on) return; setA(id, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${k.toFixed(3)})`);
    setA(`${id}L`, "opacity", open > 0.02 ? 1 : 0); setA(`${id}R`, "opacity", open > 0.3 ? 1 : 0); setA(`${id}C`, "opacity", open > 0.02 ? 0 : 1); setA(`${id}L`, "transform", `translate(0 -34) scale(1 ${Math.max(0.05, open).toFixed(3)}) translate(0 34)`); }
  const sparkG = (id) => `<g id="${id}" opacity="0" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"><path d="M-44 -104 l-16 -12 M0 -116 v-20 M44 -104 l16 -12"/></g>`;

  /* the coat stand: the cap's hook straight above the man, the jacket with the badge next to it */
  const CS = { x: 338, cap: [292, -14], jk: [396, 66] };
  function standS() { const { x } = CS; return rect(x - 9, -90, 18, 660, WOOD, 8) + circ(x, -96, 17, WOODD) + line(`M${x} 560 L${x - 60} 606 M${x} 560 L${x + 60} 606 M${x} 560 V600`, WOODD, 16) + line(`M${x - 4} -40 Q${x - 44} -32 ${x - 46} -68 M${x + 4} 4 Q${x + 56} 12 ${x + 58} -24`, WOODD, 11); }
  function jacketS() { const [x, y] = CS.jk; let s = `<g transform="translate(${x} ${y})">`; s += path("M-22 -44 Q0 -34 22 -44 Q60 -34 74 -8 L92 148 L60 156 L52 60 L54 196 L-54 196 L-52 60 L-60 156 L-92 148 L-74 -8 Q-60 -34 -22 -44Z", NAVY) + path("M-22 -44 L0 -6 L22 -44 Q0 -32 -22 -44Z", UNI) + line("M0 -4 V194", NAVYD, 5) + path("M-22 -44 L-40 -18 L-8 22 L0 -6Z M22 -44 L40 -18 L8 22 L0 -6Z", NAVYD) + [44, 88, 132].map((q) => circ(10, q, 5.5, GOLD)).join("") + rect(-47, 118, 34, 8, NAVYD, 3) + rect(-92, 128, 30, 10, GOLD, 3, 'transform="rotate(5 -77 133)"') + rect(62, 128, 30, 10, GOLD, 3, 'transform="rotate(-5 77 133)"'); return s + `<g id="jbad">${badgeS(-28, 62, 0.82)}</g></g>`; }
  /* the recliner: the back turns round the hip with him */
  const RB = () => `<g id="rcB">${rect(-104, -330, 208, 350, SEAT, 44)}${rect(-78, -300, 156, 290, SEAT2, 34)}</g>`;
  const RF = () => { const [x] = HIP0; return rect(x - 40, 600, 80, 60, CHROME2, 8) + ell(x, 676, 150, 22, CHROME2) + ell(x, 668, 150, 18, CHROME) + rect(x - 128, 548, 262, 58, SEAT, 26) + rect(x - 128, 588, 262, 18, SEAT2, 8); };
  const legG = (id) => `<g id="${id}"><path class="lg" fill="none" stroke="${NAVYD}" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><g class="sh">${path("M-24 -14 Q0 -24 24 -14 L34 10 Q36 24 18 24 H-18 Q-36 24 -34 10Z", "#16161A")}</g></g>`;
  const RST = () => rect(606, 560, 150, 40, SEAT, 18, 'transform="rotate(24 606 560)"');
  const steamG = () => [0, 1, 2].map((i) => `<path id="stm${i}" d="M0 0 q-12 -13 0 -26 q12 -13 0 -26" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`).join("");

  /* the counter under the mirror (Boris's phone): screen-anchored */
  function counter() {
    let s = rect(-900, 0, 2900, 900, WOODD) + rect(-900, 0, 2900, 34, "#9A6B43") + rect(-900, 34, 2900, 8, "rgba(0,0,0,.2)");
    return s + `<g id="ctI">` + rect(60, -148, 84, 150, "#D9744F", 18) + rect(60, -100, 84, 52, "#F4F1EA") + rect(84, -176, 36, 32, INK, 6) + path("M44 -206 h80 v32 h-52 l-12 24 h-12z", INK) + path("M852 -44 h104 l-12 46 h-80z", "#F4F1EA") + path("M876 -92 q28 -22 56 0 l-6 52 h-44z", "#2E7A78") + rect(892, -150, 24, 62, INK, 8) + `</g>`;
  }
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut);
  const ctTop = (t) => (SHELF(t) ? 1600 : 2100);
  const inFin = (t) => t >= c.door + 0.12 - 0.02;                  // the finale: the policeman is on his feet
  const kneelOn = (t) => t >= c.kneel;
  const polSit = (t) => !SHELF(t) && !inFin(t);
  const filOn = (t) => !SHELF(t) && !inW(t, c.capUp, c.ret + 0.1);

  /* kneeling: one knee on the floor (viewer right), the other up in front (towards Ema) */
  const KS = 138, KD = KS - SIT;
  const kneelLegs = () => { const p = FILB.pants; return ell(0, 762, 170, 10, "rgba(0,0,0,.16)") + line("M34 640 L58 728 L128 738", p, 36) + path("M112 720 h34 q16 18 0 38 h-34z", "#1c1c1c"); };
  /* local origin = the bottom middle of the box; the cape flap at the right hides where the sleeve starts */
  const holdArm = () => `<g id="hdA" opacity="0">${line("M50 8 L14 8", "#C9895F", 30)}${line("M50 8 L14 8", S.a, 24)}<path d="M120 -28 L44 -12 Q40 8 48 28 L126 12Z" fill="${MUST}" stroke="#C9962A" stroke-width="3.5" stroke-linejoin="round"/>${line("M46 -13 Q41 8 49 29", "#C9962A", 9)}${ell(0, 8, 31, 15, S.a, 'stroke="#C9895F" stroke-width="3"')}${line("M34 8 L16 8", S.a, 22)}${path("M152 -38 Q132 -46 116 -40 Q100 -8 112 30 Q132 36 152 32Z", "#FBF6E9")}${line("M116 -40 Q100 -8 112 30", "#D3C4A4", 6)}</g>`;
  const holdFingers = () => `<g id="hdF" opacity="0">${[-23, -10.5, 2, 14.5].map((x, i) => `<rect x="${x - 1}" y="${[-13, -17, -17, -14][i]}" width="12.5" height="${[25, 30, 30, 26][i]}" rx="6.2" fill="${S.a}" stroke="#C9895F" stroke-width="2.5"/>`).join("")}</g>`;
  const kneeUp = () => { const p = FILB.pants; return line("M-44 676 L-98 654 L-102 734", p, 38) + path("M-150 758 q-2 -26 30 -28 h38 v28z", "#1c1c1c"); };

  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1200, html: svgAt(-600, -600, 1400, 900, poleG() + flipG("ck", FCK.x, FCK.y, 0.86)), on: (t) => !SHELF(t) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) + svgAt(-1000, -200, 800, 800, doorFrame() + doorLeaf()) },
      { Z: 1000, html: svgAt(100, -200, 700, 1000, `<g id="stand">${standS() + jacketS()}<g id="capH">${capS()}</g></g>`), on: (t) => !SHELF(t) },
      { Z: 1000, html: P2.el("boris", LOOK.boris, BXX, BYY) },
      { Z: 1000, html: svgAt(100, 100, 900, 700, RST() + RB() + RF() + legG("plA") + legG("plB")), on: (t) => !SHELF(t) },
      { Z: 1000, html: P2.el("polR", LOOK.polR, 0, 0), on: polSit },
      { Z: 1000, html: svgAt(100, 100, 900, 700, zArm("prL", UNI, S.b, 46) + `<g id="twl"><path id="twP" fill="#FBF8F0"/><path id="twF" fill="none" stroke="#DDD5C4" stroke-width="6" stroke-linecap="round"/><path id="twS" fill="none" stroke="#E2654A" stroke-width="10"/><path id="twK" fill="#E9E1D0"/></g>` + steamG() + zArm("prR", UNI, S.b, 46)), on: polSit },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()), on: (t) => !SHELF(t) },
      { Z: 1000, html: P2.el("fil", LOOK.filip, 0, DY), on: (t) => filOn(t) && !kneelOn(t) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront()), on: (t) => !SHELF(t) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, lapS() + `<g id="cape">${cape()}<g id="bmp"><path d="M-4 598 Q22 500 62 496 Q106 500 128 598Z" fill="#FBF6E9"/><path d="M-4 598 Q22 500 62 496 Q106 500 128 598" fill="none" stroke="#D3C4A4" stroke-width="6" stroke-linecap="round"/><path d="M40 528 Q62 510 88 530" fill="none" stroke="#E5DAC0" stroke-width="5" stroke-linecap="round"/></g><g id="bmt" opacity="0" stroke="#141414" stroke-width="6" stroke-linecap="round"><path d="M14 530 l-16 -14 M62 508 v-22 M110 530 l16 -14"/></g></g>`), on: (t) => filOn(t) && !kneelOn(t) },
      { Z: 1000, html: svgAt(-500, -300, 900, 900, zArm("baR", LOOK.boris.shirt, S.c) + combG("comb") + gripG("combH", S.c) + combG("comb2") + clipG("clip") + buzzLines("buzL") + zArm("baL", LOOK.boris.shirt, S.c) + gripG("combH2", S.c) + gripG("clipH", S.c)) },
      { Z: 1000, html: P2.el("ema", LOOK.ema, EX, EY), on: (t) => t >= c.door },
      { Z: 1000, html: P2.el("filK", LOOK.filipK, 0, DY) + svgAt(-400, 100, 800, 900, kneelLegs() + `<g id="capeK">${cape()}</g>` + kneeUp()), on: kneelOn },
      { Z: 1000, html: P2.el("polU", LOOK.polU, PXU, PYU), on: inFin },
      { Z: 1000, html: svgAt(-600, -300, 1300, 1200, zArm("emL", LOOK.ema.shirt, S.a, 30) + zArm("emR", LOOK.ema.shirt, S.a, 30) + zArm("puR", UNI, S.b, 50) + holdArm() + ringS("rb") + sparkG("rbs") + holdFingers() + zArm("puL", UNI, S.b, 50)), on: (t) => t >= c.door },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ---------------------------------------------------------------- BATH ---------------------------------------------------------------- */
  const BCK = { x: -118, y: -60, Z: 1080 }, SHF = { x: 196, y: 214 };
  function bathWall() {
    let s = rect(-2500, -2500, 5000, 3600, "#CFC3EA");
    for (let x = -1200; x < 1200; x += 92) for (let y = -900; y < 700; y += 92) s += rect(x + 4, y + 4, 84, 84, ((((x + 1200) / 92) * 3 + ((y + 900) / 92) * 5) % 11 === 0) ? "#BFB0E2" : "#DAD0F0", 8);
    return s + rect(-2500, 636, 5000, 900, "#8F7FBE") + rect(-2500, 620, 5000, 20, "#FBF3DF");
  }
  function bathProps() {
    let s = rect(SHF.x - 92, SHF.y, 230, 18, WOOD, 6) + rect(SHF.x - 70, SHF.y + 18, 12, 26, WOODD, 4) + rect(SHF.x + 100, SHF.y + 18, 12, 26, WOODD, 4);
    // Ema's photo, so we know who "cura" is before she walks in
    s += `<g transform="translate(${SHF.x + 74} ${SHF.y - 62})">${rect(-50, -62, 100, 124, GOLD, 8)}${rect(-41, -53, 82, 106, "#9AD0E0", 4)}<svg x="-41" y="-53" width="82" height="106" viewBox="0 0 160 206"><g transform="translate(0 8)" id="phE">${P2.svg("phE", LOOK.ema)}</g></svg></g>`;
    s += circ(236, 330, 30, "none", 'stroke="#B8863A" stroke-width="8"') + path("M206 344 H266 L270 478 H202Z", "#F0A04B") + rect(202, 448, 68, 12, "#FBF3DF");
    return s;
  }
  /* the washing machine + the cat that can't watch */
  const WM = { x: -186, y: 452 };
  const washer = () => `<g id="wsh">${rect(WM.x - 92, WM.y, 184, 210, "#F4F1EA", 14)}${rect(WM.x - 92, WM.y, 184, 40, "#DCD6C8", 14)}${circ(WM.x + 58, WM.y + 20, 10, "#D8573F")}${circ(WM.x + 30, WM.y + 20, 7, CHROME2)}${circ(WM.x, WM.y + 122, 62, CHROME)}${circ(WM.x, WM.y + 122, 48, "#3F6FB0")}<g id="wshD">${path(`M${WM.x - 46} ${WM.y + 126} q23 -18 46 0 t46 0 a46 46 0 0 1 -92 0Z`, "#7FC4E0")}${circ(WM.x - 12, WM.y + 138, 13, MUST)}${circ(WM.x + 18, WM.y + 146, 10, "#D8573F")}</g></g>`;
  function catG() { const o = "#E8913A", d = "#C26F1F"; let s = `<g id="cat" transform="translate(${WM.x} ${WM.y})">`;
    s += `<g id="catT">${line("M44 -14 Q92 -10 84 -58", o, 17)}</g>` + path("M-46 0 Q-52 -62 -20 -78 H20 Q52 -62 46 0Z", o) + path("M-22 0 Q-24 -40 0 -46 Q24 -40 22 0Z", "#FBE7CF");
    s += `<g id="catH">${path("M-46 -108 L-50 -158 L-16 -140Z M46 -108 L50 -158 L16 -140Z", o)}${path("M-40 -120 L-42 -144 L-24 -134Z M40 -120 L42 -144 L24 -134Z", "#F7B4A0")}${ell(0, -102, 54, 45, o)}${line("M-10 -144 V-128 M0 -146 V-126 M10 -144 V-128", d, 5)}${ell(0, -84, 22, 15, "#FBE7CF")}${path("M-6 -92 H6 L0 -85Z", "#D8675A")}<g id="catE">${[-21, 21].map((x) => circ(x, -108, 12, "#fff") + circ(x + 2, -107, 7, INK)).join("")}</g>${line("M-60 -92 L-34 -88 M-58 -78 L-34 -82 M60 -92 L34 -88 M58 -78 L34 -82", "#FBF3DF", 3)}</g>`;
    return s + `<g id="catP">${[-1, 1].map((q) => `<g>${line(`M${q * 40} -34 L${q * 44} -74 L${q * 23} -104`, d, 34)}${line(`M${q * 40} -34 L${q * 44} -74 L${q * 23} -104`, o, 26)}${ell(q * 23, -106, 23, 20, "#FBE7CF", `stroke="${d}" stroke-width="4"`)}${line(`M${q * 21 - 6} -116 v8 M${q * 21 + 6} -116 v8`, d, 3)}</g>`).join("")}</g><g id="catD">${[-20, 20].map((x) => ell(x, -4, 17, 11, "#FBE7CF")).join("")}</g></g>`; }
  const sink = () => rect(-700, 0, 1400, 700, "#8F7FBE") + rect(-700, 0, 1400, 40, "#FBF8F0", 12) + rect(-230, -16, 460, 40, "#FBF8F0", 20) + rect(-40, -86, 80, 20, CHROME, 10) + rect(-12, -86, 24, 80, CHROME, 8);
  const tufts = () => { let h = ""; for (let i = 0; i < 14; i++) h += `<path id="tf${i}" d="M-18 4 Q-10 -16 4 -10 Q20 -8 16 8 Q0 16 -18 4Z" fill="${i % 3 ? HAIRC : "#4A2212"}" opacity="0"/>`; return h; };
  function bathSet() {
    makeSet("bath", [
      { Z: 1200, html: svgAt(-2500, -2500, 5000, 4000, bathWall()) },
      { Z: BCK.Z, html: svgAt(-600, -600, 1200, 1400, flipG("bk", BCK.x, BCK.y, 0.72)) },
      { Z: 1040, html: svgAt(-600, -200, 1200, 1000, bathProps() + washer() + catG()) + svgAt(0, 0, 600, 500, ringS("rs") + sparkG("rss")) },
      { Z: 1000, html: P2.el("filB", LOOK.filip, 0, 640) },
      { Z: 1000, html: svgAt(-400, -200, 900, 1000, tufts() + zArm("fbL", MUST, S.a, 30) + clipG("clipB") + buzzLines("buzB") + zArm("fbR", MUST, S.a, 30) + gripG("clipBH", S.a)) },
      { Z: 960, html: svgAt(-700, 480, 1400, 800, `<g transform="translate(0 566)">${sink()}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- THREE BARBERS ---------------------------------------------------------------- */
  const RW = 1000, BX = [0, RW, 2 * RW];
  const ROOM = [{ w: "#F2C85B", d: "#E5B744", tr: "#B8802A" }, { w: "#7FB9E0", d: "#6BA8D2", tr: "#3F7BA8" }, { w: "#F08C7E", d: "#E27A6C", tr: "#B5503F" }];
  function barbWall() {
    let s = "";
    ROOM.forEach((R, i) => { const x0 = BX[i] - RW / 2, ex = i === 0 ? -2500 : 0, ew = i === 2 ? 2500 : 0; s += rect(x0 + ex, -3000, RW - ex + ew, 3700, R.w); for (let x = x0 + ex; x < x0 + RW + ew; x += 100) s += rect(x, -3000, 40, 3300, R.d, 0, 'opacity=".45"'); s += rect(x0 + ex, 300, RW - ex + ew, 400, R.d) + rect(x0 + ex, 288, RW - ex + ew, 20, R.tr); });
    const mir = (x, y, w, h) => rect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28, WOOD, 24) + rect(x - w / 2, y - h / 2, w, h, "#D6ECEA", 16) + path(`M${x - w * 0.2} ${y - h / 2} h${w * 0.2} L${x - w / 2} ${y + h * 0.2} v${-h * 0.3}Z`, "rgba(255,255,255,.5)");
    s += mir(-150, -120, 260, 300) + mir(170, -120, 260, 300);
    s += [-300, 0, 300].map((q) => mir(BX[1] + q, -200, 220, 300)).join("");
    s += mir(BX[2] - 170, -190, 300, 300) + rect(BX[2] + 60, -60, 230, 18, WOODD, 6) + [[80, "#2E7A78", 70], [136, GOLD, 54], [190, "#5B7BC0", 76], [246, "#FBF3DF", 60]].map(([x, col, h]) => rect(BX[2] + x, -60 - h, 34, h, col, 9)).join("");
    return s;
  }
  const armB = (id, L) => zArm(id, L.shirt, L.skin, 30);
  const iph = (id, screen) => rect(-112, -470, 224, 466, "#2A2C30", 44) + rect(-107, -465, 214, 456, "#0A0A0B", 40) + `<clipPath id="${id}C"><rect x="-99" y="-457" width="198" height="440" rx="33"/></clipPath><g clip-path="url(#${id}C)">${screen}</g>` + rect(-32, -444, 64, 19, "#000", 10);
  function phoneCall() {
    const s = iph("pc", rect(-99, -457, 198, 440, "#33475A") + rect(-99, -240, 198, 230, "#2A3B4C")) + circ(0, -348, 42, MUST) + txt(0, -332, 46, INK, "F") + txt(0, -260, 42, "#fff", "Filip") + `<text x="0" y="-230" font-family="Inter" font-weight="500" font-size="20" fill="rgba(255,255,255,.75)" text-anchor="middle">poziv…</text>`;
    const HS = (x, col, rot) => circ(x, -84, 34, col) + `<g transform="translate(${x} -84) rotate(${rot}) scale(1.5) translate(-12 -12)"><path fill="#fff" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></g>`;
    return s + HS(-50, "#F0433A", 135) + HS(50, "#2FBF5B", 0) + rect(-34, -28, 68, 5, "rgba(255,255,255,.8)", 3);
  }
  /* the photo Filip sent: the stripe, sad eyes */
  const photoMsg = () => iph("pm", rect(-99, -457, 198, 440, "#DAD0F0") + `<svg x="-99" y="-420" width="198" height="330" viewBox="0 6 160 266" preserveAspectRatio="xMidYMid slice"><g id="pmF">${P2.svg("pmf", LOOK.filip)}</g></svg>` + rect(-99, -104, 198, 90, "#1C1C1E") + rect(-84, -86, 124, 40, "#2FBF5B", 20) + txt(-22, -57, 26, "#fff", "Filip") + circ(68, -66, 18, "#3A3A3D"));
  function barbSet() {
    const seat = (x) => rect(x - 112, 462, 224, 300, "#2F4A6B", 40) + rect(x - 88, 486, 176, 240, "#263D59", 30);
    makeSet("barb", [
      { Z: 1300, html: svgAt(-3000, -3000, 8000, 3800, barbWall()) },
      { Z: 1140, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640, { vx: 1000 })) },
      { Z: 1030, html: BX.map((x, i) => (i ? svgAt(x - RW / 2 - 30, -1400, 60, 2100, rect(x - RW / 2 - 24, -1400, 48, 2100, "#FBF3DF") + rect(x - RW / 2 + 10, -1400, 14, 2100, "rgba(0,0,0,.12)")) : "")).join("") },
      { Z: 1000, html: P2.el("b1", LOOK.b1, BX[0] - 96, GY) },
      { Z: 1000, html: P2.el("b2", LOOK.b2, BX[1], GY - 130) + svgAt(BX[1] - 400, -200, 800, 900, armB("b2L", LOOK.b2) + armB("b2R", LOOK.b2)) },
      { Z: 1000, html: P2.el("b3", LOOK.b3, BX[2] - 92, GY) },
      { Z: 960, html: [[-228, "q1"], [0, "q2"], [228, "q3"]].map(([x, id]) => svgAt(BX[1] + x - 200, 200, 400, 700, seat(BX[1] + x)) + P2.el(id, LOOK[id], BX[1] + x, 822) + svgAt(BX[1] + x - 200, 200, 400, 900, `<g transform="translate(${BX[1] + x} 112)">${cape("#2F7FA8")}</g>`)).join("") },
      { Z: 960, html: svgAt(-600, 0, 3200, 1600, rect(-560, 560, 1040, 900, "#A86A3A") + [-460, -200, 60, 320].map((x) => rect(x - 10, 626, 240, 250, "#96592D", 14)).join("") + rect(-560, 560, 1040, 26, "#D89A5E") + `<g id="slA">${line("M-214 566 Q-170 532 -96 548", LOOK.b1.shirt, 44)}${line("M22 566 Q-22 532 -96 548", LOOK.b1.shirt, 44)}${ell(-72, 548, 24, 15, S.a)}${ell(-122, 552, 24, 15, S.a)}</g><g id="pcG"><g transform="translate(122 562) scale(.66)">${phoneCall()}</g></g><g id="pcB" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"><path d="M30 330 q-18 34 0 72"/><path d="M214 330 q18 34 0 72 M236 312 q26 52 0 108"/></g><g id="bub0">${circ(0, 0, 26, "#BEE2EE", 'stroke="#7FB6C8" stroke-width="4"')}${circ(-8, -9, 6, "#fff")}</g>` + [0, 1, 2].map((i) => `<g id="zz${i}" opacity="0">${txt(0, 0, 74, "#7A5AA0", "Z")}</g>`).join("") + rect(BX[2] - 520, 560, 1600, 900, "#8E4A36") + [-330, -70, 190].map((x) => rect(BX[2] + x, 626, 240, 250, "#7C3D30", 14)).join("") + rect(BX[2] - 520, 560, 1600, 26, "#C77F5E")) },
      { Z: 960, html: svgAt(BX[2] - 500, -200, 1000, 1000, zArm("b3R", LOOK.b3.shirt, LOOK.b3.skin, 30) + `<g id="pmG"><g transform="scale(.64) translate(0 236)">${photoMsg()}</g>${[0, 1, 2].map((i) => rect(-92, 34 + i * 22, 34, 19, LOOK.b3.skin, 9)).join("")}</g>` + zArm("b3L", LOOK.b3.shirt, LOOK.b3.skin, 30) + `<g id="slp" opacity="0" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"><path d="M-70 -10 l-26 -14 M-60 -40 l-18 -24 M60 -40 l18 -24 M70 -10 l26 -14"/></g>` + [0, 1, 2, 3, 4, 5].map((i) => `<path id="tr${i}" d="M0 -16 Q13 4 0 12 Q-13 4 0 -16Z" fill="#7FC4E0" stroke="#4E9CBD" stroke-width="2.5"/>`).join("")) },
    ]);
  }

  /* ---------------------------------------------------------------- THE ROAD (twice) ---------------------------------------------------------------- */
  const PAL = {
    road: { sky: ["#B7A3D6", "#E8B4B8", "#F8CFA0"], hill: "#8C86B8", hill2: "#7A78A6", ground: "#C9C2D2", road: "#6D6C80", roadL: "#F4EAD2", tree: 0, house: ["#D98C7A", "#8FA6C8", "#E2B56A"], win: "#FBE08F" },
    sept: { sky: ["#8FD0EC", "#AEDFF0", "#D3EFF2"], hill: "#8CC071", hill2: "#6FAE63", ground: "#B9D27C", road: "#84868C", roadL: "#FBF8F0", tree: 1, house: ["#E88F6C", "#F2D58A", "#9CCBC0"], win: "#7F9FB8" },
  };
  function roadBack(p) {
    const s = rect(-9000, -12000, 18000, 14000, p.sky[0]) + rect(-4000, -900, 8000, 3000, p.sky[1]) + rect(-4000, -420, 8000, 2600, p.sky[2]);
    return s + (p.tree ? circ(620, -820, 130, "#FBE08F") + path("M-900 -900 q60 -90 170 -40 q80 -90 180 0 q100 -10 100 60 h-480 q-40 -10 30 -20Z", "#FDFBF2") : circ(640, -420, 150, "#F9DDA8"));
  }
  function roadMid(p) {
    let s = path("M-3000 420 Q-1800 -220 -700 160 Q100 -160 900 120 Q1800 -240 3000 300 V900 H-3000Z", p.hill) + path("M-3000 520 Q-1500 60 -300 330 Q900 60 3000 460 V900 H-3000Z", p.hill2);
    [[-880, 320, 330, 0], [560, 300, 300, 1], [940, 330, 380, 2], [-1300, 340, 360, 1]].forEach(([x, w, h, k]) => { s += rect(x, 470 - h, w, h + 60, p.house[k]) + path(`M${x - 24} ${472 - h} L${x + w / 2} ${350 - h} L${x + w + 24} ${472 - h}Z`, "#8E4A36"); for (const q of [40, w - 116]) s += rect(x + q - 6, 530 - h, 88, 100, "#FBF3DF", 6) + rect(x + q, 536 - h, 76, 88, p.win, 4) + rect(x + q + 34, 536 - h, 8, 88, "#FBF3DF"); });
    return s;
  }
  function treeS(x, y, k, p, i) { let s = `<g transform="translate(${x} ${y}) scale(${k})">` + rect(-13, -170, 26, 190, "#6B4630", 8);
    if (p.tree) s += circ(0, -240, 92, i % 2 ? "#5FA35A" : "#E0A93F") + circ(-62, -196, 62, i % 2 ? "#4F9350" : "#CF9430") + circ(62, -200, 66, i % 2 ? "#6DB064" : "#E9BA58");
    else s += line("M0 -160 L0 -300 M0 -190 L-64 -268 M0 -210 L62 -282 M-34 -232 L-70 -236 M32 -246 L70 -240 M0 -250 L-26 -300 M0 -262 L28 -312", "#6B4630", 13) + path("M-18 20 q18 -22 50 -8 q20 6 8 14 h-66z", "#FBFBFB");
    return s + `</g>`; }
  function roadFront(p) {
    let s = rect(-4000, 452, 8000, 2000, p.ground) + path("M-420 452 H420 L2300 2400 H-2300Z", p.road) + path("M-420 452 L-396 452 L-2100 2400 H-2300Z M420 452 L396 452 L2100 2400 H2300Z", p.roadL);
    s += [[490, 60, 9], [640, 110, 14], [860, 190, 24]].map(([y, h, w]) => path(`M${-w} ${y} H${w} L${w * 1.4} ${y + h} H${-w * 1.4}Z`, p.roadL)).join("");
    if (!p.tree) s += path("M-4000 452 H-440 L-620 520 Q-900 500 -4000 560Z M4000 452 H460 L650 520 Q900 500 4000 560Z", "#FBFBFB");
    return s + treeS(-560, 500, 1.1, p, 0) + treeS(620, 520, 1.25, p, 1);
  }
  /* the police VAN from the front: tall, so its roof lights stand over Filip's little car; POLICIJA across the header */
  const VC = { body: "#F4F1EA", st: "#3F6FB0", a: "#3E8FE0", b: "#1E3F70", off: "#6C8FB8" };
  const vanFront = (id) => `<g id="${id}V">${ell(0, 530, 300, 20, "rgba(0,0,0,.2)")}${rect(-250, 440, 70, 96, "#1E2226", 16)}${rect(180, 440, 70, 96, "#1E2226", 16)}${path("M-232 -150 Q-228 -196 -180 -200 H180 Q228 -196 232 -150 L270 120 V470 Q268 490 246 490 H-246 Q-268 490 -270 470 V120Z", VC.body)}${rect(-196, -182, 392, 84, VC.st, 14)}${txt(0, -117, 64, "#fff", "POLICIJA", 'textLength="344" lengthAdjust="spacingAndGlyphs"')}${path("M-214 -84 H214 L240 96 H-240Z", "#34495E")}${path("M-150 -84 h70 L-160 96 h-70z", "rgba(255,255,255,.12)")}${rect(-270, 210, 540, 60, VC.st)}${rect(-150, 300, 300, 80, "#3A444E", 14)}${circ(-206, 336, 36, "#FBF3DF")}${circ(206, 336, 36, "#FBF3DF")}${rect(-282, 410, 564, 50, "#5E676D", 16)}${rect(-160, -226, 320, 30, "#2A2D30", 10)}<rect id="${id}A" x="-152" y="-256" width="146" height="48" rx="16" fill="${VC.a}"/><rect id="${id}B" x="6" y="-256" width="146" height="48" rx="16" fill="${VC.b}"/></g>`;
  const poseLights = (id, on, t) => { const k = Math.floor(t / 0.5) % 2; setA(`${id}A`, "fill", !on ? VC.off : k ? VC.a : VC.b); setA(`${id}B`, "fill", !on ? VC.off : k ? VC.b : VC.a); };
  /* Filip's little car from the front: [back: cabin, seats] · people · [front: wheel, dash, roof frame, bonnet] */
  const CAR = { c: "#E2503F", d: "#B93B2D", l: "#EE7061" }, FXC = 96, PXC = -96;
  const carBack = (up = 0) => ell(0, 532, 290, 18, "rgba(0,0,0,.25)") + rect(-236, 430, 74, 104, "#1E2226", 18) + rect(162, 430, 74, 104, "#1E2226", 18) + path(`M-196 ${-14 - up} H196 L226 250 H-226Z`, "#3B3A4A") + rect(-150, 14, 300, 92, "#59586B", 20) + [PXC, FXC].map((x) => rect(x - 44, 44, 88, 70, "#7A4F3A", 24) + rect(x - 74, 96, 148, 170, "#8E5E45", 30)).join("");
  const carFront = (up = 0) => { const U = (y) => y - up;
    let s = rect(-236, 226, 472, 44, "#2A2A36", 10);
    s += `<path fill-rule="evenodd" d="M-178 ${U(-46)} Q0 ${U(-62)} 178 ${U(-46)} Q200 ${U(-42)} 206 ${U(-18)} L252 250 H-252 L-206 ${U(-18)} Q-200 ${U(-42)} -178 ${U(-46)}Z M-168 ${U(-8)} Q0 ${U(-20)} 168 ${U(-8)} L214 236 H-214Z" fill="${CAR.c}"/>` + path(`M-168 ${U(-8)} L-176 ${U(-8)} L-224 236 H-214Z M168 ${U(-8)} L176 ${U(-8)} L224 236 H214Z`, CAR.d);
    s += path("M-252 248 Q0 222 252 248 Q276 262 276 300 V430 Q276 462 246 462 H-246 Q-276 462 -276 430 V300 Q-276 262 -252 248Z", CAR.c) + path("M-236 262 Q0 238 236 262 L222 318 Q0 300 -222 318Z", CAR.l);
    s += [-204, 204].map((x) => circ(x, 356, 46, "#FBF3DF") + circ(x, 356, 46, "none", `stroke="${CHROME2}" stroke-width="9"`)).join("") + rect(-130, 338, 260, 40, "#3A2320", 14) + rect(-130, 354, 260, 7, CHROME);
    s += rect(-288, 416, 576, 40, CHROME, 18) + rect(-100, 404, 200, 52, "#FBF8F0", 8) + txt(0, 443, 36, INK, "K17-E-05");
    return s + rect(-292, 186, 46, 60, CAR.d, 16) + line("M-176 238 L-60 218 M40 238 L150 216", "#22262A", 7);
  };
  const wheelG = (id) => `<g id="${id}"><ellipse cx="${FXC}" cy="246" rx="66" ry="54" fill="none" stroke="#1E1E26" stroke-width="15"/></g>`;
  /* Ema's jumper: chest and belly are ONE striped shape; the stripes bow up above the middle of the belly and down below it */
  const bellyG = (id) => { const P = "M-22 104 Q0 122 22 104 Q43 106 45 126 L43 142 Q76 156 76 196 Q76 240 40 252 H-40 Q-76 240 -76 196 Q-76 156 -43 142 L-45 126 Q-43 106 -22 104Z";
    const CY = 190, RX = 80, RY = 62, st = (y, w) => { const v = (y - CY) / RY, b = 30 * v; return line(`M-90 ${f1(y - b * 0.9)} Q0 ${f1(y + b)} 90 ${f1(y - b * 0.9)}`, "#FFF6EE", w); };
    return `<g transform="translate(${PXC} 0)"><defs><clipPath id="${id}c"><path d="${P}"/></clipPath><clipPath id="${id}d"><ellipse cx="0" cy="${CY}" rx="${RX}" ry="${RY}"/></clipPath></defs><path d="${P}" fill="#F4A9B8"/><g clip-path="url(#${id}c)">${[121, 138].map((y) => line(`M-60 ${y} Q0 ${y + 4} 60 ${y}`, "#FFF6EE", 8)).join("")}</g><g id="${id}"><ellipse cx="0" cy="${CY}" rx="${RX}" ry="${RY}" fill="#FBC4CF"/><g clip-path="url(#${id}d)">${[147, 167, 187, 207, 227, 245].map((y) => st(y, 8)).join("")}${path("M52 120 Q84 200 -30 254 H100 V120Z", "rgba(150,50,80,.14)")}</g><ellipse cx="0" cy="${CY}" rx="${RX}" ry="${RY}" fill="none" stroke="#CF6E85" stroke-width="5"/>${line("M-5 200 Q1 208 7 200", "#B9516A", 5)}</g></g>`; };
  const PXR = 372, PYR = 566, PSR = 1.42;
  function roadSet(name, sept) {
    const p = PAL[name], q = (s) => name + s;
    makeSet(name, [
      { Z: 4000, html: svgAt(-4000, -3000, 8000, 6000, roadBack(p)) },
      { Z: 1900, html: svgAt(-3000, -900, 6000, 2000, roadMid(p)) },
      { Z: 1260, html: svgAt(-4000, -300, 8000, 3000, roadFront(p)) },
      { Z: 1160, html: svgAt(-700, -400, 1400, 1100, `<g transform="translate(-56 ${sept ? -32 : 0})">${vanFront(q("v"))}</g>`) },
      { Z: 1000, html: svgAt(-500, -200, 1000, 900, `<g id="${q("cb")}">${carBack(sept ? 26 : 0)}</g>`) },
      { Z: 1000, html: (sept ? P2.el(q("E"), LOOK.emaP, PXC, 0) : "") + P2.el(q("F"), sept ? LOOK.filipCarS : LOOK.filipK, FXC, 0) },
      { Z: 1000, html: svgAt(-500, -200, 1000, 900, (sept ? bellyG("bel") + zArm("epL", "#EE9DAF", S.a, 27) + zArm("epR", "#EE9DAF", S.a, 27) : "") + wheelG(q("W")) + zArm(q("fL"), MUST, S.a, 28) + zArm(q("fR"), MUST, S.a, 28)) },
      { Z: 1000, html: svgAt(-500, -200, 1000, 900, `<g id="${q("cf")}">${carFront(sept ? 26 : 0)}</g>`) },
      { Z: 1000, html: P2.el(q("P"), LOOK.polJ, PXR, PYR) + svgAt(-200, -300, 1200, 1100, zArm(q("pR"), "#36548F", S.b, 48) + zArm(q("pL"), "#36548F", S.b, 48)), on: (t) => sept || t >= c.shelf },
    ]);
  }

  /* ---------------------------------------------------------------- THE ESCORT + THE HOSPITAL ---------------------------------------------------------------- */
  function hospRow() {                                        // the houses that fly past
    let s = rect(-9000, -3000, 16000, 5000, "#E8B4B8") + rect(-9000, -300, 16000, 2000, "#F8CFA0");
    for (let i = 0; i < 26; i++) { const x = -7600 + i * 420, w = 330, h = 420 + (i * 137) % 260, k = i % 3; if (x > -900) continue; s += rect(x, 560 - h, w, h, PAL.road.house[k]) + path(`M${x - 20} ${562 - h} L${x + w / 2} ${450 - h} L${x + w + 20} ${562 - h}Z`, "#8E4A36"); for (let r = 0; r < 3; r++) for (const q of [44, 190]) s += rect(x + q, 600 - h + r * 120, 90, 84, (i + r) % 2 ? "#FBE08F" : "#7F8FB8", 5); }
    return s;
  }
  const hospGround = () => rect(-9000, 520, 18000, 2000, "#6D6C80") + rect(-9000, 500, 18000, 44, "#D9D2DC") + Array.from({ length: 60 }, (_, i) => rect(-9000 + i * 260, 640, 140, 14, "#F4EAD2", 4)).join("");
  const HB = { x: -470, w: 1010, y: -470 };
  function hospital() {
    const { x, w, y } = HB; let s = rect(x, y, w, 1000, "#F9DFE2") + rect(x - 20, y - 26, w + 40, 40, "#E58FA0", 8) + rect(x, 380, w, 140, "#EDB6C0");
    for (let i = 0; i < 4; i++) s += rect(x + 62 + i * 246, -110, 130, 150, "#FBF8F0", 8) + rect(x + 72 + i * 246, -100, 110, 130, i % 2 ? "#FBE08F" : "#9AC7DC", 4) + rect(x + 123 + i * 246, -100, 8, 130, "#FBF8F0");
    // the sign
    s += rect(-325, y + 110, 650, 160, "#C8435F", 24) + rect(-314, y + 121, 628, 138, "#FBF8F0", 16) + txt(0, y + 219, 84, "#C8435F", "PORODILIŠTE", 'textLength="570" lengthAdjust="spacingAndGlyphs"');
    // the stork on the roof
    s += `<g transform="translate(${x + 800} ${y - 26})">${line("M-10 0 V-70 M14 0 V-64", "#E2654A", 9)}${path("M-70 -96 Q-40 -150 30 -130 Q64 -120 60 -84 Q20 -52 -40 -66Z", "#FBFBFB")}${path("M-70 -96 Q-30 -96 -10 -64 Q-50 -60 -88 -74Z", INK)}${line("M44 -110 Q72 -150 60 -190", "#FBFBFB", 22)}${circ(58, -200, 21, "#FBFBFB")}${path("M72 -208 L138 -192 L72 -188Z", "#E2654A")}${circ(62, -204, 4, INK)}${line("M122 -192 L122 -168", "#8A5A3B", 4)}${path("M96 -168 Q122 -186 148 -168 Q152 -120 122 -116 Q92 -120 96 -168Z", "#7FB9E0")}${circ(122, -150, 15, S.a)}</g>`;
    // the glass entrance
    return s + rect(x + 350, 200, 300, 320, "#C8435F", 10) + rect(x + 366, 216, 130, 304, "#CFE7EC", 4) + rect(x + 504, 216, 130, 304, "#CFE7EC", 4);
  }
  /* round the corner: the back wall with the side door */
  const SD = { x: 1210 };
  const sideWall = () => rect(HB.x + HB.w, HB.y + 120, 2600, 900, "#E9BFC8") + rect(HB.x + HB.w, 380, 2600, 140, "#D79CAA") + rect(HB.x + HB.w, HB.y + 100, 2620, 30, "#E58FA0", 6) + [700, 1500].map((x) => rect(x, 40, 130, 150, "#FBF8F0", 8) + rect(x + 10, 50, 110, 130, "#9AC7DC", 4)).join("")
    + rect(SD.x - 104, 60, 208, 460, "#7A5A66", 8) + rect(SD.x - 90, 74, 180, 446, "#3B3344") + `<g id="sdL">${rect(SD.x - 90, 74, 180, 446, "#5FA392", 4)}${rect(SD.x - 66, 110, 132, 150, "#4E8F7F", 8)}${rect(SD.x + 52, 300, 24, 12, GOLD, 5)}</g>` + rect(SD.x - 84, 2, 168, 50, "#2F8F5B", 8) + txt(SD.x, 40, 36, "#fff", "IZLAZ", 'letter-spacing="2"');
  /* side views, driving right */
  const wheelS = (id, x, y, r) => `<g transform="translate(${x} ${y})">${circ(0, 0, r, "#1E2226")}${circ(0, 0, r * 0.5, CHROME)}<g id="${id}">${rect(-r * 0.44, -4, r * 0.88, 8, CHROME2, 3)}${rect(-4, -r * 0.44, 8, r * 0.88, CHROME2, 3)}</g></g>`;
  const vanSide = () => `<path fill-rule="evenodd" d="M-230 330 V120 Q-230 96 -206 96 H96 Q132 96 152 128 L206 232 Q246 240 250 276 V446 Q250 464 232 464 H-212 Q-230 464 -230 446Z M36 130 V238 H172 L120 142 Q112 130 100 130Z" fill="${VC.body}"/>${rect(-230, 340, 480, 62, VC.st)}${txt(-104, 236, 66, VC.st, "POLICIJA", 'textLength="232" lengthAdjust="spacingAndGlyphs"')}${circ(236, 300, 16, "#FBE08F")}${rect(-236, 436, 494, 30, "#5E676D", 10)}${rect(-70, 80, 180, 18, "#2A2D30", 6)}<rect id="esA" x="-64" y="50" width="82" height="36" rx="12" fill="${VC.a}"/><rect id="esB" x="22" y="50" width="82" height="36" rx="12" fill="${VC.b}"/>${wheelS("wh1", -140, 466, 52)}${wheelS("wh2", 160, 466, 52)}`;
  const vanIn = () => path("M32 126 H100 Q114 126 124 140 L178 242 H32Z", "#34495E");
  const carSideIn = () => path("M-150 300 Q-132 124 -36 114 H40 Q112 126 140 300Z", "#3B3A4A");
  const carSide = () => `<path fill-rule="evenodd" d="M-196 320 Q-190 284 -150 276 Q-124 130 -44 104 H44 Q112 112 140 262 Q200 268 208 320 V420 Q206 436 190 436 H-178 Q-196 436 -196 420Z M-82 148 V290 H76 V176 Q60 136 32 136 H-50 Q-74 136 -82 148Z" fill="${CAR.c}"/>${path("M-94 290 V176 Q-104 206 -114 290Z", "#34495E")}${path("M90 290 L90 170 Q112 200 124 290Z", "#34495E")}${rect(-196, 350, 404, 12, CAR.l)}${rect(-40, 312, 40, 10, CAR.d, 5)}${circ(192, 318, 18, "#FBF3DF")}${rect(-206, 410, 424, 26, CHROME, 12)}${wheelS("wh3", -116, 438, 46)}${wheelS("wh4", 122, 438, 46)}`;
  const chairW = () => line("M-34 -86 H26 M-34 -150 V-86 M26 -86 V-40 H52", "#5E676D", 9) + rect(-32, -98, 60, 14, "#3F6FB0", 6) + rect(-42, -152, 14, 66, "#3F6FB0", 6) + circ(-12, -40, 40, "none", 'stroke="#2A2D30" stroke-width="8"') + circ(44, -14, 14, "none", 'stroke="#2A2D30" stroke-width="7"');
  const speedG = () => `<g id="spd" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round">${[[-560, 180, 130], [-520, 260, 90], [-600, 380, 150], [-20, 150, 60], [-30, 420, 44]].map(([x, y, l], i) => `<path id="sp${i}" d="M${x} ${y} h${l}"/>`).join("")}</g>`;
  const spdRow = () => { let s = rect(-4000, -6000, 8000, 8000, "#E8B4B8") + rect(-4000, -300, 8000, 2000, "#F8CFA0"); for (let i = 0; i < 10; i++) { const x = -1900 + i * 420, h = 420 + (i * 137) % 260; s += rect(x, 560 - h, 330, h, PAL.road.house[i % 3]) + path(`M${x - 20} ${562 - h} L${x + 165} ${450 - h} L${x + 350} ${562 - h}Z`, "#8E4A36"); for (let r = 0; r < 3; r++) for (const q of [44, 190]) s += rect(x + q, 600 - h + r * 120, 90, 84, (i + r) % 2 ? "#FBE08F" : "#7F8FB8", 5); } return s; };
  const ren = (h) => h.replace(/"wh(\d)"/g, '"sw$1"').replace('"esA"', '"ssA"').replace('"esB"', '"ssB"');
  function spdSet() {
    makeSet("spd", [
      { Z: 1500, html: svgAt(-4000, -3000, 8000, 5000, spdRow()) },
      { Z: 1120, html: svgAt(-4000, 400, 8000, 2000, hospGround()) },
      { Z: 1060, html: svgAt(-900, -300, 1800, 900, `<g transform="translate(-196 -8)">${vanIn()}<g transform="translate(110 431) scale(.66) translate(-80 -432)"><g id="ssP">${P2.svg("ssP", LOOK.polJ)}</g></g>${ren(vanSide())}</g>`) },
      { Z: 1010, html: svgAt(-200, -300, 900, 1000, rect(158, -60, 18, 580, "#8D979E", 4) + ell(167, 520, 40, 9, "rgba(0,0,0,.2)") + circ(167, -96, 104, "#8D979E") + circ(167, -96, 100, "#D8352C") + circ(167, -96, 76, "#FFFFFF") + txt(167, -58, 108, INK, "50", 'letter-spacing="-4"')) },
      { Z: 1000, html: svgAt(-900, -200, 1800, 900, `<g class="kr">${carSideIn()}</g>`) },
      { Z: 1000, html: P2.el("ssF", LOOK.filipK, 0, 0) },
      { Z: 1000, html: svgAt(-900, -200, 1800, 900, `<g class="kr">${ren(carSide())}</g>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle id="du${i}" r="30" fill="#E9DCC8"/>`).join("") + `<g id="sl5" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round">${line("M-330 190 h-150 M-310 270 h-210 M-340 360 h-130", "#FFFFFF", 9)}</g>`) },
    ]);
  }
  const spdX = (t) => { const u = clamp((t - c.speed) / (c.road - c.speed)); return u < 0.4 ? lerp(-640, 10, 1 - Math.pow(1 - u / 0.4, 1.6)) : u < 0.74 ? lerp(10, 92, (u - 0.4) / 0.34) : lerp(92, 900, Math.pow((u - 0.74) / 0.26, 1.7)); };
  function poseSpd(t) {
    const x = spdX(t), by = 5 * Math.sin(t * 46), r = -7, tr = `translate(${f1(x)} ${f1(14 + by)}) rotate(${r} -116 438)`;
    [...SETS.spd.el.getElementsByClassName("kr")].forEach((e) => e.setAttribute("transform", tr));
    P2.pose(byId("ssF"), { x: x + 14, y: 516 + by, s: 0.86, mood: "fear", wide: 1.2, look: 7, faceX: 6, head: -7, noL: 1, noR: 1, sweat: 0.4 });
    ["sw3", "sw4"].forEach((id) => setA(id, "transform", `rotate(${f1(x * 1.6 + t * 900)})`));
    const on = t >= c.lightsOn, k = Math.floor((t - c.lightsOn) / 0.5) % 2; setA("ssA", "fill", !on ? VC.off : k ? VC.b : VC.a); setA("ssB", "fill", !on ? VC.off : k ? VC.a : VC.b);
    for (let i = 0; i < 6; i++) { const u = (t * 3.2 + i / 6) % 1; setA(`du${i}`, "transform", `translate(${f1(x - 170 - 190 * u)} ${f1(478 - 50 * u * (i % 2 ? 1 : 0.4) + 12 * (i % 3))}) scale(${(0.45 + 0.9 * u).toFixed(2)})`); setA(`du${i}`, "opacity", u < 0.85 ? 1 : 0); }
    setA("sl5", "transform", `translate(${f1(x + 50 * Math.sin(t * 60))} 0)`);
  }
  function hospSet() {
    makeSet("hosp", [
      { Z: 1500, html: svgAt(-9000, -3000, 16000, 6000, hospRow()) },
      { Z: 1150, html: svgAt(-2000, -900, 5000, 2000, hospital() + sideWall()) },
      { Z: 1120, html: svgAt(-9000, 400, 18000, 2000, hospGround()) },
      { Z: 1000, html: svgAt(-900, -200, 1800, 900, `<g class="vg">${vanIn()}</g><g class="kg">${carSideIn()}</g>`), on: (t) => t < c.sneak },
      { Z: 1000, html: P2.el("esP", LOOK.polJ, 0, 0) + P2.el("esF", LOOK.filipK, 0, 0), on: (t) => t < c.sneak },
      { Z: 1000, html: svgAt(-900, -200, 1800, 900, `<g class="vg">${vanSide()}</g><g class="kg">${carSide()}</g>` + speedG()), on: (t) => t < c.sneak },
      { Z: 1000, html: P2.el("nur", LOOK.nurse, 0, 600) + svgAt(-400, 200, 1400, 600, zArm("nuL", LOOK.nurse.shirt, S.b, 26) + `<g id="whc">${chairW()}</g>` + zArm("nuR", LOOK.nurse.shirt, S.b, 26)), on: (t) => t > c.brake - 0.1 && t < c.sneak },
      { Z: 1000, html: P2.el("filT", LOOK.filip, SD.x, 560) + svgAt(800, 0, 900, 700, zArm("ftL", MUST, S.a, 27) + zArm("ftR", MUST, S.a, 27)), on: (t) => t >= c.sneak - 0.02 },
    ]);
  }

  /* ---------------------------------------------------------------- THE CALENDAR (over everything) ---------------------------------------------------------------- */
  const pageM = (id, name, on) => `<g id="${id}">${rect(-40, -60, 1160, 2040, "#FBF8F0")}${rect(-40, -60, 1160, 560, "#D8433A")}${rect(-40, 488, 1160, 14, "#A8302A")}${[200, 540, 880].map((x) => circ(x, 150, 34, "#8E2A24") + rect(x - 14, -60, 28, 210, CHROME2, 14)).join("")}${txt(540, 790, 142, INK, name, 'textLength="716" lengthAdjust="spacingAndGlyphs"')}${Array.from({ length: 28 }, (_, i) => rect(182 + (i % 7) * 104, 900 + Math.floor(i / 7) * 130, 84, 102, i === on ? "#E7C266" : "#ECE5D6", 16)).join("")}</g>`;
  function calBuild() { const d = document.createElement("div"); d.id = "cal"; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;display:none;overflow:hidden"; d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" overflow="visible" xmlns="http://www.w3.org/2000/svg">${pageM("cp2", "SEPTEMBAR", 10)}${pageM("cp1", "DECEMBAR", 17)}</svg>`; host().appendChild(d); }
  let calV = null;
  function poseCal(t) {
    const on = inW(t, c.cal, c.sept + 0.18); if (on !== calV) { byId("cal").style.display = on ? "block" : "none"; calV = on; } if (!on) return;
    const a = E(c.cal, c.cal + 0.13, t, eo), b = E(c.tear, c.tear + 0.16, t, ei), d = E(c.sept, c.sept + 0.17, t, ei);
    setA("cp1", "transform", `translate(${f1(260 * b)} ${f1(-2060 * (1 - a) - 2200 * b)}) rotate(${f1(-13 * b)} 540 0)`);
    setA("cp2", "transform", `translate(${f1(-120 * d)} ${f1(-2060 * (1 - a) - 2200 * d)}) rotate(${f1(8 * d)} 540 0)`);
  }

  /* ================= arms ================= */
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    const ex = o.elbow ? o.elbow[0] : (S0[0] + H[0]) / 2 + nx * bend, ey = o.elbow ? o.elbow[1] : (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? 0.82;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(o.abs ?? an + (o.rot || 0))})`);
    [...fg.children].forEach((e, i) => e.setAttribute("opacity", o.point ? (i === 1 ? 1 : 0) : 1));
  }
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };
  const clipAt = (id, grip, H, cr, cs, on, j = 0) => { setA(id, "opacity", on ? 1 : 0); setA(grip, "opacity", on ? 1 : 0); if (!on) return; setA(id, "transform", `translate(${f1(H[0] + j)} ${f1(H[1])}) rotate(${f1(cr)}) scale(${cs}) translate(0 -26)`); setA(grip, "transform", `translate(${f1(H[0] + j)} ${f1(H[1])}) rotate(${f1(cr)})`); };

  /* ================= SHOP: the policeman in the recliner ================= */
  function polState(t) {
    const br = inW(t, c.capUp, c.ret + 0.12);
    const up = t < c.capUp ? E(c.slide + 0.05, c.slide + 0.5, t, (x) => backO(x, 0.7)) : br ? 0 : 1;             // 0 lying … 1 sitting up
    const stand = br ? 1 - E(c.lie, c.lie + 0.26, t, (x) => x * x * (3 - 2 * x)) : 0;                              // the bridge: standing → lying
    const ear = t < c.rise ? 5 * Math.sin(Math.PI * clamp((t - wT("f1", "porađa")) / 0.34)) : 0, hip = br ? L2(HIP0, [412, 452], stand) : L2(HIP0, HIP1, up), lean = ear + (br ? lerp(-58, -3, stand) : lerp(-58, -12, up));
    return { up, stand, hip, lean, br };
  }
  const headP = (hip, lean, s) => { const a = lean * Math.PI / 180; return [hip[0] + 194 * s * Math.sin(a), hip[1] - 194 * s * Math.cos(a)]; };
  /* where the towel is: [x, y, sx, sy, rot, opacity, lift] */
  function towelAt(t, H, q) {
    if (t < c.slide) return [H[0], H[1], 1, 1, 0, 1, E(c.lift, c.lift + 0.16, t, eo)];
    if (t < c.capUp) { const e = E(c.slide, c.slide + 0.36, t, (x) => x * x), L = [HIP1[0] - 8, 528]; return [lerp(HIP0[0] - 230, L[0], e), lerp(HIP0[1] - 144, L[1], e) - 40 * Math.sin(Math.PI * e), lerp(1, 0.86, e), lerp(1, 0.5, e), -24 * Math.sin(Math.PI * e), 1, 1 - E(c.slide, c.slide + 0.1, t)]; }
    if (q.br) { const e = E(c.lie + 0.04, c.twl, t, ei); return [H[0], lerp(H[1] - 250, H[1], e), lerp(0.7, 1, e), 1 - 0.16 * Math.exp(-Math.max(0, t - c.twl) * 14) * (t >= c.twl ? 1 : 0), lerp(26, 0, e), t < c.lie + 0.04 ? 0 : 1, 0]; }
    return [HIP1[0] - 8, 528, 0.86, 0.5, 0, 1, 0];
  }
  function drawTowel(T, t) {
    const [x, y, sx, sy, r, o, q] = T, A = [lerp(-12, 86, q), lerp(-97, -20, q)], B = [lerp(-88, -74, q), lerp(28, 30, q)], w = 3 * Math.sin(t * 2.4);
    setA("twl", "opacity", o); setA("twl", "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`);
    setA("twP", "d", `M${f1(A[0])} ${f1(A[1])} Q${f1(lerp(52, 98, q))} ${f1(lerp(-110, -12, q))} ${f1(lerp(84, 106, q))} ${f1(lerp(-66, 0, q))} Q108 ${f1(lerp(-30, 12, q))} 110 22 L${f1(120 + w)} 92 Q96 108 70 96 Q40 112 8 100 Q-24 108 -50 92 L-62 70 Q-90 50 ${f1(B[0])} ${f1(B[1])} Q${f1(lerp(-72, 8, q))} ${f1(lerp(-50, 12, q))} ${f1(A[0])} ${f1(A[1])}Z`);
    setA("twF", "d", q > 0.3 ? "M86 22 Q92 50 88 74 M30 44 Q38 64 34 80 M-30 50 Q-26 66 -32 78" : "M26 -72 Q44 0 36 78 M72 -50 Q90 10 86 74 M-26 -58 Q-14 10 -26 76");
    setA("twS", "d", `M${f1(117 + w)} 68 Q94 84 70 72 Q40 88 8 76 Q-24 84 -56 68`);
    const M = [(A[0] + B[0]) / 2 + 30 * q, (A[1] + B[1]) / 2 + 40 * q];
    setA("twK", "opacity", q > 0.04 ? 1 : 0); setA("twK", "d", `M${f1(A[0])} ${f1(A[1])} Q${f1(M[0] + 34 * q)} ${f1(M[1] - 4)} ${f1(M[0])} ${f1(M[1])} Q${f1(M[0] - 50 * q)} ${f1(M[1])} ${f1(B[0])} ${f1(B[1])} Q${f1(lerp(-72, 8, q))} ${f1(lerp(-50, 12, q))} ${f1(A[0])} ${f1(A[1])}Z`);
  }
  function polLegs(hip, k, stand, t) {
    ["plA", "plB"].forEach((id, i) => { const s = i ? 1 : -1, g = byId(id);
      const lie = [[hip[0] + 8, hip[1] + 6 + 13 * s], [hip[0] + 156, hip[1] + 12 + 14 * s], [hip[0] + 262, hip[1] + 92 + 16 * s]], sit = [[hip[0] + 26 * s, hip[1] + 8], [hip[0] + 46 * s, hip[1] + 52], [hip[0] + 48 * s, 682]], std = [[hip[0] + 24 * s, hip[1]], [hip[0] + 30 * s, hip[1] + 116], [hip[0] + 30 * s, 682]];
      const P = [0, 1, 2].map((j) => L2(L2(lie[j], sit[j], k), std[j], stand)), up = Math.max(k, stand);
      g.querySelector(".lg").setAttribute("d", `M${P.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")}`); g.querySelector(".sh").setAttribute("transform", `translate(${f1(P[2][0] + lerp(16, 3 * s, up))} ${f1(P[2][1] + lerp(-6, 8, up))}) rotate(${f1(lerp(-62, 0, up))})`); });
    void t;
  }
  function posePolR(t) {
    const q = polState(t), H = headP(q.hip, q.lean, PS), br = q.br, sitting = !br && q.up > 0.5;
    const st = { x: q.hip[0], y: q.hip[1] + 132 * PS, s: PS, lean: q.lean, noL: 1, noR: 1, mood: "stern", look: 0, lookY: 0, bob: 1.1 * Math.sin(t * 1.9), blink: 0, cap: 0, head: 0 };
    if (t < c.slide) { st.look = -4; st.lookY = -5; st.blink = t < c.lift + 0.08 ? 1 : inW(t, c.slide - 0.5, c.slide - 0.42) ? 1 : 0; st.mood = "smile"; if (t > c.lift) st.mood = "surprised"; }
    else if (!br) { const k = E(c.slide + 0.1, c.slide + 0.4, t); Object.assign(st, { look: lerp(-4, -7, k), lookY: lerp(-5, 3, k), faceX: -7 * k, faceY: 4 * k, head: -5 * k, mood: "stern", blink: inW(t, c.frozen + 0.7, c.frozen + 0.8) ? 1 : 0 });
      if (t > c.frozen + 0.9 && t < c.capUp) { const n = E(wT("f3", "on") - 0.1, wT("f3", "on") + 0.1, t); st.mood = n > 0.5 ? "smirk" : "stern"; st.lean -= 3 * n; st.head -= 3 * n; } }
    else { st.mood = q.stand > 0.5 ? "cheer" : "closed"; st.look = -4; st.lookY = -5; st.head = q.stand > 0.5 ? -6 : 0; }
    P2.pose(byId("polR"), st);
    const A = shoulder(0, 0, PS, st, 0), B = shoulder(0, 0, PS, st, 1);
    polLegs(q.hip, q.up, q.stand, t);
    setA("rcB", "transform", `translate(${HIP0[0]} 548) rotate(${f1(br ? -58 : lerp(-58, -5, clamp(q.up)))})`);
    drawTowel(towelAt(t, H, q), t);
    /* the hands */
    const bellyL = [q.hip[0] - 54, q.hip[1] - 30], bellyR = [q.hip[0] - 46, q.hip[1] - 84];
    let HL = bellyL, HR = bellyR, oL = { need: 176 }, oR = { need: 182, elbow: null }; const SS = -0.86;
    if (br) { const on = [CS.cap[0] - 2, CS.cap[1] + 20], k = E(c.capUp, c.capOn, t, eo), dn = E(c.capOn + 0.04, c.lie + 0.2, t);
      HL = L2(L2([300, 250], on, k), bellyL, dn); oL = { need: lerp(250, 176, dn) }; HR = L2([q.hip[0] + 92, q.hip[1] + 60], bellyR, 1 - q.stand); oR = { need: 182 };
      setA("capH", "transform", t < c.capOn ? `translate(${f1(HL[0] + 2)} ${f1(HL[1] - 20)}) rotate(${f1(lerp(-16, 0, k))})` : `translate(${CS.cap[0]} ${CS.cap[1]}) rotate(${f1(7 * spring(t, c.capOn, 24, 6))})`); }
    else setA("capH", "transform", `translate(${CS.cap[0]} ${CS.cap[1]}) rotate(${f1(5 * spring(t, c.kapa, 20, 5))}) scale(${f1(10 * (1 + 0.16 * Math.sin(Math.PI * clamp((t - c.kapa + 0.02) / 0.22)))) / 10})`);
    if (t < c.slide) { const k = E(c.lift - 0.3, c.lift + 0.02, t), k2 = E(c.lift, c.lift + 0.16, t, eo); HR = L2(L2(bellyR, [H[0] + 16, H[1] - 96], k), [H[0] + 74, H[1] - 36], k2); oR = { need: 182, elbow: k > 0.02 ? L2([B[0] + 40, B[1] + 6], [B[0] + 8, B[1] - 122], k) : null, point: k > 0.5, abs: -128 }; }
    else if (sitting) { HL = L2(bellyL, [q.hip[0] - 62, 566], E(c.slide + 0.2, c.slide + 0.5, t)); HR = L2([300, 350], [q.hip[0] + 66, 566], E(c.slide, c.slide + 0.45, t)); if (t > c.ret) { HL = [q.hip[0] - 62, 566]; HR = [q.hip[0] + 66, 566]; } }
    drawArm("prL", A, HL, 0, { sleeve: SS, ...oL }); drawArm("prR", B, HR, 1, { sleeve: SS, ...oR });
    /* steam off the hot towel */
    const stm = t < c.peek || (br && t > c.twl);
    for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; setA(`stm${i}`, "opacity", stm && u > 0.08 && u < 0.86 ? 1 : 0); setA(`stm${i}`, "transform", `translate(${f1(H[0] - 20 + 46 * i + 8 * Math.sin(u * 7 + i))} ${f1(H[1] - 112 - 66 * u)}) scale(${f1(10 * (0.7 + 0.3 * Math.sin(Math.PI * u))) / 10})`); }
    /* the badge glints (grows) on its word */
    setA("jbad", "transform", `translate(-28 62) scale(${(1 + 0.3 * Math.sin(Math.PI * clamp((t - c.znacka + 0.02) / 0.24))).toFixed(3)}) translate(28 -62)`);
  }

  /* ================= SHOP: one frame ================= */
  function poseShop(t) {
    const shelf = SHELF(t), fin = inFin(t), kn = kneelOn(t);
    /* the clock */
    { let h = 17, m = 5, fl = 0; if (inW(t, c.phIn, c.shelfOut)) { h = 16; m = 40; } else if (inW(t, c.clk, c.bath)) { const k = Math.floor((t - c.clk - 0.06) / 0.1), S2 = [[17, 5], [14, 32], [11, 48], [9, 21], [8, 10]]; [h, m] = S2[clamp(k, 0, 4)]; fl = k >= 0 && k < 4 && ((t - c.clk - 0.06) % 0.1) < 0.034; }
      else if (inW(t, c.capUp, c.ret + 0.24)) { const k = Math.floor((t - c.ret) / 0.08), S2 = [[16, 55], [16, 59], [17, 2], [17, 5]]; [h, m] = S2[clamp(k, 0, 3)]; fl = k >= 0 && k < 3 && ((t - c.ret) % 0.08) < 0.034; }
      poseFlip("ck", h, m, fl); }
    setA("plS", "transform", `translate(0 ${f1((t * 70) % 120)})`);
    /* Boris */
    const lk = E(c.lean - 0.1, c.lean + 0.26, t, (x) => backO(x, 1));
    const st = { s: BSS, noL: 1, noR: 1, mood: "smile", look: 5, lookY: 6, faceX: 5, faceY: 5, bob: 1.8 * Math.sin(t * 2.1), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 2.1), y: 50 * lk, lean: 8 * lk };
    if (shelf) { const k = E(c.push + 0.06, c.push + 0.22, t); Object.assign(st, { x: -BXX, y: 0, lean: 0, look: 0, lookY: 6, faceX: 0, faceY: lerp(2, 8, k), mood: k > 0.5 ? "surprised" : "bored", head: lerp(6 * Math.sin(t * 8), 0, k), blink: 0 }); }
    else if (t < c.eyes) { if (t > c.lean) { st.mood = "grin"; st.head = 4 * Math.sin((t - c.lean) * 9) * Math.exp(-(t - c.lean) * 1.4); } if (t > c.hook) st.mood = "cheer"; }
    else if (!fin) Object.assign(st, { mood: "fear", look: 8, lookY: 3, faceX: 8, head: 3, wide: 1.2, pupS: 0.6, blink: 0 });
    else Object.assign(st, { look: t < c.kneel ? (t < c.drop ? -5 : 0) : 0, lookY: t < c.drop ? 2 : 8, faceX: 0, mood: t < c.drop ? "surprised" : t < c.kneel ? "fear" : "cheer", wide: t > c.drop && t < c.kneel ? 1.2 : 1, head: t > c.clipUp ? 4 * Math.sin(t * 9) : 1.4 * Math.sin(t * 1.6) });
    if (t >= c.door && !shelf) { const k = E(c.door, c.door + 0.24, t); st.x = 128 * k; st.y = lerp(50, 20, k); st.lean = lerp(8, 0, k); }
    P2.pose(byId("boris"), st);
    const SL = shoulder(BXX, BYY, BSS, st, 0), SR = shoulder(BXX, BYY, BSS, st, 1), cu = fin ? E(c.clipUp - 0.16, c.clipUp + 0.1, t, (x) => backO(x, 1.6)) : 0, bz = fin && t > c.clipUp, j = bz ? 1.5 * Math.sin(t * 190) : 0;
    let CL = [SL[0] - 20, SL[1] + 170 + 6 * Math.sin(t * 2.2)], CB = [-164, 404 + 8 * Math.sin(t * 3.1)], cr = 14, cbr = -20, combOn = !fin, elb = fin || shelf ? null : [-108, 366];
    if (t >= c.eyes && !fin) { CB = [-164, 402]; cbr = -8; }
    if (fin) { CL = L2([SL[0] - 16, SL[1] + 150], [SL[0] - 62, SL[1] - 70 + 5 * Math.sin(t * 14)], cu); cr = lerp(16, -8, cu); CB = [st.x + BXX + 96, 366]; }
    if (shelf) { const d = t < c.push + 0.08 ? t : c.push + 0.08, y0 = BYY - 226, b = (f) => Math.abs(Math.sin(d * 15 + f)); CL = [-116, y0 + 92 - 46 * b(0)]; CB = [116, y0 + 92 - 46 * b(1.57)]; cr = 0; cbr = 62; }
    clipAt("clip", "clipH", CL, cr, 1, !shelf, j);
    drawArm("baL", SL, CL, 0, { need: 236, sleeve: -0.62 }); drawArm("baR", SR, CB, 1, { need: 220, sleeve: -0.62, elbow: elb });
    const cb = (id, on, H, r) => { setA(id, "opacity", on ? 1 : 0); if (on) setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) translate(0 -34)`); };
    cb("comb", combOn, CB, cbr); cb("comb2", shelf, CL, -62); setA("combH", "opacity", combOn ? 1 : 0); setA("combH", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(cbr)})`); setA("combH2", "opacity", shelf ? 1 : 0); setA("combH2", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(-62)`);
    setA("buzL", "opacity", bz && Math.floor(t / 0.07) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(${f1(cr)}) translate(0 -16)`);
    if (shelf) return;

    if (!fin) posePolR(t); else { setA("rcB", "transform", `translate(${HIP0[0]} 548) rotate(-5)`); polLegs(HIP0, 0, 0, t); ["plA", "plB"].forEach((id) => setA(id, "opacity", 0)); setA("capH", "opacity", 0); }
    if (!fin) { ["plA", "plB"].forEach((id) => setA(id, "opacity", 1)); setA("capH", "opacity", 1); }

    /* Filip in the chair */
    if (!kn) {
      const d = { sit: SIT, noL: 1, noR: 1, mood: "happy", look: 3, lookY: -3, bob: 3 * Math.abs(Math.sin(t * 11)), head: 3 * Math.sin(t * 5.5), blink: 0 };
      if (t >= c.rise && t < c.eyes) { d.mood = t < c.hook ? "grin" : "cheer"; d.look = -6; d.lookY = -5; d.faceX = -3; d.bob = 1.4 * Math.sin(t * 3); d.head = -4 + 2 * Math.sin(t * 4); }
      if (t >= c.eyes && !fin) { const k = t > c.ret ? 1 : E(c.eyes, c.eyes + 0.1, t, eo), lo = t < c.frozen ? 1 : 1; Object.assign(d, { mood: "fear", blink: inW(t, c.eyes + 0.04, c.eyes + 0.1) || inW(t, c.frozen + 1.2, c.frozen + 1.28) ? 1 : 0, wide: 1 + 0.26 * k, pupS: lerp(1, 0.5, k), look: 6 * k * lo, lookY: -2 * k, faceX: t < c.frozen ? 0 : 3, head: 0.6 * Math.sin(t * 22), bob: 0, sit: SIT + 16 * E(c.eyes, c.frozen + 0.3, t), sweat: ((t - c.eyes) / 1.0) % 1 }); if (t > c.ret) d.sit = SIT + 16; }
      if (fin) { const dn = t >= c.drop, lu = t >= c.look; Object.assign(d, { mood: "fear", wide: 1.24, pupS: 0.55, look: dn ? (lu ? 6 : -2) : t < c.emaIn + 0.3 ? -7 : t < LS("p3") + 0.5 ? 3 : -4, lookY: dn ? (lu ? -6 : 6) : 0, faceY: dn && !lu ? 8 : 0, faceX: dn ? (lu ? 5 : 0) : -4, headY: dn && !lu ? 7 : 0, head: 0.5 * Math.sin(t * 23), bob: 0, sit: SIT + 10, sweat: ((t - c.door) / 0.9) % 1 }); }
      const kb = t < c.rise ? Math.max(Math.sin(Math.PI * clamp((t - c.knee + 0.2) / 0.22)), 0.42 * Math.sin(Math.PI * clamp((t - c.knee - 0.03) / 0.2))) : 0, kh = t >= c.knee && t < c.rise ? Math.exp(-(t - c.knee) * 8) : 0;
      setA("bmp", "opacity", kb > 0.02 ? 1 : 0); setA("bmp", "transform", `translate(0 598) scale(1 ${(0.1 + 1.05 * kb).toFixed(3)}) translate(0 -598)`); setA("bmt", "opacity", t >= c.knee - 0.02 && t < c.knee + 0.14 ? 1 : 0); d.sit += 11 * kh; d.head = (d.head || 0) + 9 * kh;
      P2.pose(byId("fil"), d);
      setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2) + (d.sit - SIT))})`);
    }
    if (!fin) return;

    /* ---- the finale ---- */
    /* the door + the bell over it */
    { const o = E(c.door, c.door + 0.2, t, eo) * (1 - 0.75 * E(c.door + 0.6, c.door + 1, t)), { x } = DOOR; setA("leaf", "transform", `translate(${x} 0) scale(${lerp(1, 0.22, o).toFixed(3)} 1) skewY(${f1(-5 * o)}) translate(${-x} 0)`); setA("dbell", "transform", `rotate(${f1(22 * Math.exp(-(t - c.door) * 2.6) * Math.sin((t - c.door) * 26))} ${x + 125} ${DOOR.y - 22})`); }
    /* the kneel */
    const kk = E(c.kneel, c.kneel + 0.2, t, eo), hit = t >= c.hand ? Math.exp(-(t - c.hand) * 7) : 0;
    let kd = null;
    if (kn) { const imp = spring(t, c.kneel + 0.12, 24, 8);
      kd = { sit: KS - 46 * (1 - kk) + 6 * imp + 16 * hit, noL: 1, noR: 1, mood: "smile", look: -6, lookY: -5, faceX: -5, bob: 1 * Math.sin(t * 2.4), head: -5 + 1.2 * Math.sin(t * 2), blink: blink(t, 0.4), sweat: 0 };
      if (t < c.da) Object.assign(kd, { mood: "fear", wide: 1.12 }); else if (t < c.point) kd.mood = "happy"; else if (t < c.stern) Object.assign(kd, { mood: "innocent", look: -4, lookY: -8, blink: inW(t, c.clipUp, c.clipUp + 0.09) ? 1 : 0 });
      else if (t < c.hand) Object.assign(kd, { mood: "innocent", look: 6, lookY: -7, faceX: 5, head: 4 }); else Object.assign(kd, { mood: t > c.hand + 0.4 ? "cheer" : "surprised", look: 5, lookY: -6, faceX: 4, head: 4 + 6 * hit, blink: 0 });
      P2.pose(byId("filK"), kd); setA("capeK", "transform", `translate(0 ${f1(kd.sit - SIT)})`); }
    /* the ring box: under the cape → the floor (the lid springs open) → his hand */
    { const u = E(c.drop, c.land, t, ei), b = t >= c.land ? Math.abs(Math.sin((t - c.land) * 15)) * 26 * Math.exp(-(t - c.land) * 9) : 0, F = [lerp(-58, -84, u), lerp(652, 752, u) - b], open = E(c.land + 0.12, c.land + 0.24, t, (x) => backO(x, 2)), up = E(c.kneel, c.kneel + 0.24, t);
      const Hd = [-196, 570 + 1.5 * Math.sin(t * 2.6) + 4 * hit], P = L2(F, [Hd[0], Hd[1]], up); poseRing("rb", t >= c.drop, P[0], P[1], lerp(1, 0.92, up), t < c.land ? -26 * (1 - u) : 0, t < c.land + 0.12 ? 0 : open);
      setA("rbs", "opacity", (inW(t, c.land + 0.2, c.look + 0.1) || t > c.kneel + 0.2) && Math.floor(t / 0.16) % 2 === 0 ? 1 : 0); setA("rbs", "transform", `translate(${f1(P[0])} ${f1(P[1])})`);
      ["hdA", "hdF"].forEach((id, i) => { setA(id, "opacity", kn && up > 0.01 ? 1 : 0); setA(id, "transform", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${i ? 0 : f1(-58 * (1 - up))})`); }); }
    /* Ema */
    const wk = E(c.emaIn, LS("p3") + 0.16, t, (x) => 1 - (1 - x) * (1 - x)), walk = wk < 1 ? Math.sin((t - c.emaIn) * 17) : 0;
    const l = { x: -226 * (1 - wk) - 36 * E(c.kneel, c.kneel + 0.26, t), s: ES, noL: 1, noR: 1, mood: "cheer", look: 5, faceX: 5, bob: 3 * Math.abs(walk) + 1.3 * Math.sin(t * 2.1 + 1), legL: 18 * walk, legR: -18 * walk, head: 1.6 * Math.sin(t * 1.5), blink: blink(t, 1.2) };
    if (t >= LS("p3") + 0.3) Object.assign(l, { mood: t < LS("a1") - 0.1 ? "smile" : "innocent", look: 7, lookY: -4, faceX: 6, head: 4 });
    if (inW(t, c.drop, c.look)) Object.assign(l, { mood: "surprised", look: 5, lookY: 9, faceY: 8, faceX: 3, head: 5, blink: 0 });
    if (inW(t, c.look, LS("p4") + 0.1)) Object.assign(l, { mood: "innocent", look: t < c.look + 0.24 ? 6 : 7, lookY: t < c.look + 0.24 ? 3 : -4, faceX: 5, head: t < c.look + 0.24 ? 2 : 5, blink: inW(t, c.look + 0.18, c.look + 0.26) ? 1 : 0 });
    if (inW(t, LS("p4") + 0.1, c.da)) Object.assign(l, { mood: "surprised", wide: 1.2, look: 5, lookY: 6, faceY: 5, faceX: 4, blink: 0, bob: 4 * E(c.mouth, c.mouth + 0.1, t) });
    if (t >= c.da) Object.assign(l, { mood: t < c.point ? "happy" : "smirk", look: 5, lookY: 6, faceY: 4, faceX: 4, head: t < c.point ? 5 * Math.sin((t - c.da) * 12) : 5 });
    if (t >= c.stern) Object.assign(l, { mood: t > c.hand ? "cheer" : "smile", look: 7, lookY: -3, faceY: 0, head: 2 });
    P2.pose(byId("ema"), l);
    const A1 = shoulder(EX, EY, ES, l, 0), A2 = shoulder(EX, EY, ES, l, 1), off = E(LS("p3") + 0.1, LS("p3") + 0.36, t) * (1 - E(c.drop, c.drop + 0.2, t)), mo = E(c.mouth - 0.04, c.mouth + 0.12, t, eo) * (1 - E(c.da - 0.08, c.da + 0.1, t)), pt = E(c.point - 0.08, c.point + 0.1, t, eo) * (1 - E(c.stern + 0.1, c.stern + 0.35, t));
    const my = EY - (432 - 146) * ES - l.bob * ES + (l.faceY || 0);
    drawArm("emL", A1, L2([A1[0] - 12 - 10 * walk, A1[1] + 132], [EX + l.x + (l.faceX || 0) + 2, my - 1], mo), 0, { need: 148, palm: mo > 0.6, abs: 78, down: mo > 0.3 });
    drawArm("emR", A2, L2(L2(L2([A2[0] - 8 + 10 * walk, A2[1] + 132], [EX + l.x + 26, A2[1] + 44], E(c.kneel, c.kneel + 0.2, t)), [-112, 520], off), [-112, 398 - 4 * Math.sin(t * 16) * pt], pt), 1, { need: 148, palm: off > 0.6, point: pt > 0.5, down: off > 0.3 || pt > 0.3, abs: pt > 0.5 ? 96 : undefined, rot: 0 });
    /* the policeman on his feet, the cap on: the same cap, shirt, belt */
    const sn = E(c.stern, c.stern + 0.22, t), ha = E(c.hand - 0.16, c.hand, t, ei), dr = t >= c.drop;
    const p = { s: PSU, noL: 1, noR: 1, cap: 1, mood: "cheer", look: -6, lookY: 1, faceX: -6, bob: 1.2 * Math.sin(t * 1.8), head: -2 + 1.2 * Math.sin(t * 1.4), blink: 0, lean: -3 };
    if (t >= LS("a1") + 0.1) Object.assign(p, { mood: "flat", head: -3 });
    if (dr) Object.assign(p, t < c.look ? { mood: "innocent", look: -6, lookY: 9, faceY: 7, head: -5 } : { mood: "stern", look: t < c.look + 0.22 ? -7 : -5, lookY: t < c.look + 0.22 ? 5 : 1, faceY: 3, head: -3, blink: inW(t, c.look + 0.2, c.look + 0.28) ? 1 : 0 });
    if (t >= LS("p4") - 0.04) Object.assign(p, { mood: t < c.kneel + 0.1 ? "flat" : "cheer", look: -6, lookY: t < c.kneel ? 1 : 5, faceY: t < c.kneel ? 0 : 4, head: -4 + (t < c.kneel ? 4 * Math.sin(Math.PI * clamp((t - LS("p4")) / 0.4)) : 0), capY: 0 });
    if (t >= c.stern) Object.assign(p, { mood: t < c.hand + 0.16 ? "stern" : "cheer", look: -6, lookY: 7, faceX: -7, faceY: 6, lean: -3 - 5 * sn, head: -5 });
    P2.pose(byId("polU"), p);
    const B1 = shoulder(PXU, PYU, PSU, p, 0), B2 = shoulder(PXU, PYU, PSU, p, 1), give = E(c.door + 0.34, LS("p3") + 0.3, t, (x) => backO(x, 1)) * (1 - E(c.land, c.look, t)), shk = give > 0.9 ? 4 * Math.sin(t * 7) : 0;
    const rest = [B1[0] - 26, B1[1] + 190], tgt = kd ? [50, 640 + kd.sit - 226 - 8] : [50, 552];
    let HL = L2(rest, [-14, 508 + shk], give), el = null; if (ha > 0) { HL = L2(rest, tgt, ha); HL[1] += 8 * hit; }
    if (give > 0.3) el = [B1[0] - 34, B1[1] + 112]; if (ha > 0.4) el = L2([B1[0] - 40, B1[1] + 110], [B1[0] - 22, B1[1] + 74], ha);
    drawArm("puL", B1, HL, 0, { need: 206, sleeve: -0.86, palm: give > 0.6 || ha > 0.5, elbow: el && (give > 0.3 || ha > 0.4) ? el : null, rot: ha > 0.5 ? 6 : 0 });
    drawArm("puR", B2, [B2[0] - 24, B2[1] + 160], 1, { need: 220, sleeve: -0.86 });
  }

  /* ================= BATH: one frame ================= */
  function poseBath(t) {
    poseFlip("bk", 8, 10, 0);
    const bz = inW(t, c.buzz, c.cat), k = clamp((t - c.cut0) / (c.cut1 - c.cut0)), pr = E(c.cutIn + 0.02, c.cut0, t), out = E(c.cat, c.cat + 0.26, t), aft = t >= c.cat;
    const cutY = t < c.cut0 ? 80 : lerp(80, -14, k);
    const f = { noL: 1, noR: 1, cut: t < c.cut0 ? 80 : k < 1 ? cutY : 999, mood: "smirk", look: 2, lookY: -4, head: -3, bob: 1.4 * Math.sin(t * 2.2), blink: 0 };
    if (t < c.cut0) f.head = -4 + 3 * Math.sin(t * 6); else if (!aft) Object.assign(f, { head: 1.2 * Math.sin(t * 40), lookY: -7, mood: "cheer" }); if (t > c.cat - 0.16) Object.assign(f, { mood: "surprised", look: 0, lookY: -7, wide: 1.15 });
    if (aft) { const g = E(c.cat + 0.1, c.cat + 0.2, t); Object.assign(f, { mood: "fear", wide: 1.26, pupS: lerp(1, 0.5, g), look: 0, lookY: 0, head: 0, blink: inW(t, c.cat + 0.2, c.cat + 0.27) ? 1 : 0 }); }
    P2.pose(byId("filB"), f);
    const A = shoulder(0, 640, 1, f, 0), B = shoulder(0, 640, 1, f, 1);
    /* the clipper: the teeth run from the forehead up over the top, the hand stays to the side (never over the face) */
    const tip = [2, 208 + cutY + 4], H0 = [150, 300], H1 = [tip[0] + 70, tip[1] - 34], H = L2(L2(H0, H1, pr), [134, 424], out), cr = lerp(lerp(-40, -116, pr), 10, out);
    clipAt("clipB", "clipBH", H, cr, 1, 1, bz ? 1.3 * Math.sin(t * 190) : 0);
    drawArm("fbR", B, H, 1, { need: 190 }); drawArm("fbL", A, [-74, 500], 0, { need: 138 });
    setA("buzB", "opacity", bz && Math.floor(t / 0.07) % 2 === 0 ? 1 : 0); setA("buzB", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(cr)}) translate(0 -16)`);
    for (let i = 0; i < 14; i++) { const t0 = c.cut0 + (c.cut1 - c.cut0) * (i / 14), u = t - t0, on = u > 0 && u < 0.8, a = -1.57 + ((i * 37) % 20 - 10) * 0.13, v = 190 + (i * 53) % 130; setA(`tf${i}`, "opacity", on ? 1 : 0); if (on) setA(`tf${i}`, "transform", `translate(${f1((i % 2 ? -1 : 1) * (44 + (i % 2 ? 40 + (i * 31) % 50 : 150 + (i * 31) % 90) * Math.sqrt(u)) + Math.cos(a) * 20 * u)} ${f1(208 + lerp(60, 0, i / 14) + Math.sin(a) * v * u + 1000 * u * u)}) rotate(${f1(i * 40 + 500 * u)})`); }
    /* the ring, the photo */
    poseRing("rs", 1, SHF.x - 30, SHF.y, 0.94, 0, 1); setA("rss", "opacity", Math.floor(t / 0.2) % 2 === 0 ? 1 : 0); setA("rss", "transform", `translate(${SHF.x - 30} ${SHF.y}) scale(.94)`);
    /* the machine shakes; the cat stares, then covers its eyes */
    const w = 1.5 * Math.sin(t * 36); setA("wsh", "transform", `translate(${f1(w)} 0)`); setA("wshD", "transform", `rotate(${f1(t * 260)} ${WM.x} ${WM.y + 122})`); setA("cat", "transform", `translate(${f1(WM.x + w)} ${WM.y})`);
    const cv = t >= c.cat + 0.02; setA("catP", "opacity", cv ? 1 : 0); setA("catD", "opacity", cv ? 0 : 1); setA("catE", "transform", `translate(${t > c.cutIn ? 3 : 0} 0)`); setA("catH", "transform", `translate(0 ${f1(cv ? 5 * E(c.cat + 0.02, c.cat + 0.14, t, eo) : 0)}) rotate(${f1(cv ? 6 * Math.sin(t * 8) : 2 * Math.sin(t * 2))} 0 -70)`); setA("catP", "transform", `translate(0 ${f1(cv ? 5 + 3 * Math.sin(t * 8) : 0)})`); setA("catT", "transform", `rotate(${f1(10 * Math.sin(t * 5))} 44 -14)`);
  }

  /* ================= THREE BARBERS: one frame ================= */
  function poseBarb(t) {
    /* 1: asleep on the counter, the phone jumps next to him */
    { const br = Math.sin((t - c.b1) * 5), st = { sit: 196 + 3 * br, lean: 4, head: 13 + 1.5 * br, mood: "sleep", noL: 1, noR: 1, x: 0 };
      P2.pose(byId("b1"), st); const r = Math.sin(t * 88); setA("pcG", "transform", `translate(${f1(3.2 * r)} ${f1(-2 * Math.abs(r))}) rotate(${f1(1.6 * r)} 122 560)`); setA("pcB", "opacity", Math.floor(t / 0.07) % 2 ? 1 : 0.2);
      setA("bub0", "transform", `translate(-80 488) scale(${(0.42 + 0.42 * (0.5 + 0.5 * br)).toFixed(3)})`);
      for (let i = 0; i < 3; i++) { const u = ((t - c.b1) * 0.8 + 0.2 + i / 3) % 1; setA(`zz${i}`, "opacity", u > 0.06 && u < 0.9 ? 1 : 0); setA(`zz${i}`, "transform", `translate(${f1(-124 - 34 * u + 10 * Math.sin(u * 9))} ${f1(372 - 190 * u)}) rotate(${f1(-10 + 16 * u)}) scale(${(0.6 + 0.8 * u).toFixed(3)})`); } }
    /* 2: every chair taken: he shakes his head, both palms up in front */
    { const sh = Math.sin((t - c.b2) * 13), st = { mood: "sad", look: 5 * sh, faceX: 7 * sh, head: 5 * sh, headX: 3 * sh, bob: 1.4 * Math.sin(t * 2.6), noL: 1, noR: 1 };
      P2.pose(byId("b2"), st); const X = BX[1], Y = GY - 130, A = shoulder(X, Y, 1, st, 0), B = shoulder(X, Y, 1, st, 1), w = 12 * Math.sin((t - c.b2) * 15);
      drawArm("b2L", A, [X - 122 + w, 176], 0, { need: 152, sleeve: -0.7, palm: 1, abs: -6, down: 1 }); drawArm("b2R", B, [X + 122 - w, 176], 1, { need: 152, sleeve: -0.7, palm: 1, abs: 6, down: 1 });
      ["q1", "q2", "q3"].forEach((id, i) => P2.pose(byId(id), { mood: ["bored", "dead", "stern"][i], noL: 1, noR: 1, look: [4, 0, -4][i], lookY: -5, faceY: -4, bob: 1.5 * Math.sin(t * 2 + i * 2), head: 2.5 * Math.sin(t * 1.8 + i * 2), blink: blink(t, i + 0.4) })); }
    /* 3: crying with laughter at the photo; the palm comes down on the counter */
    { const u = t - c.b3, lg = Math.abs(Math.sin(u * 15)), sl = inW(t, c.slap - 0.2, c.slap + 2) ? E(c.slap - 0.12, c.slap, t, ei) : 0, hit = t >= c.slap ? Math.exp(-(t - c.slap) * 9) : 0, st = { mood: "happy", bob: 8 * lg, lean: -3, head: -8 + 5 * Math.sin(u * 15), noL: 1, noR: 1, x: 0 };
      P2.pose(byId("b3"), st); const X = BX[2] - 92, A = shoulder(X, GY, 1, st, 0), B = shoulder(X, GY, 1, st, 1), Ph = [BX[2] + 116 + 3 * Math.sin(u * 15), 356 + 4 * lg];
      setA("pmG", "transform", `translate(${f1(Ph[0])} ${f1(Ph[1])}) rotate(${f1(4 + 1.5 * Math.sin(u * 15))})`);
      drawArm("b3R", B, [Ph[0] - 70, Ph[1] + 62], 1, { need: 190, sleeve: -0.6, down: 1 });
      drawArm("b3L", A, [X - 86, lerp(330, 552, sl) - 10 * hit * Math.sin(t * 40)], 0, { need: 178, sleeve: -0.6, palm: 1, abs: sl > 0.8 ? -84 : -20 });
      setA("slp", "opacity", inW(t, c.slap, c.slap + 0.18) ? 1 : 0); setA("slp", "transform", `translate(${X - 86} 572) scale(.62)`);
      for (let i = 0; i < 6; i++) { const q = ((u * 1.9) + i / 6) % 1, s = i % 2 ? 1 : -1; setA(`tr${i}`, "transform", `translate(${f1(X + s * (44 + 120 * q))} ${f1(266 - 110 * q + 250 * q * q)}) rotate(${f1(-s * 50)}) scale(${(1.25 - 0.5 * q).toFixed(3)})`); setA(`tr${i}`, "opacity", u > 0.1 && q < 0.9 ? 1 : 0); }
    }
  }


  /* ================= THE ROAD: one frame (both times) ================= */
  const CY0 = 395, ECY = 308, ESC = 0.82;
  function poseRoad(name, t) {
    const sept = name === "sept", q = (s) => name + s, t0 = sept ? c.sept : c.road, u = t - t0, L = sept ? "f8" : "f7", pan = t >= LS(L) - 0.06;
    const idle = 1.1 * Math.sin(t * 34), sh = pan && t < LE(L) ? 2 * Math.sin(t * 61) : 0, cy = idle * 0.6;
    [q("cb"), q("cf")].forEach((id) => setA(id, "transform", `translate(${f1(sh * 0.5)} ${f1(cy)})`)); setA(q("vV"), "transform", `translate(0 ${f1(0.8 * Math.sin(t * 31))})`);
    poseLights(q("v"), sept ? t >= c.lights : true, t);
    if (!sept) { const al = t < c.shelf ? 0 : 1; [q("vV"), q("P"), q("pL"), q("pR")].forEach((id) => setA(id, "visibility", al ? "visible" : "hidden")); }
    /* Filip: hands on the wheel */
    const f = { s: 0.92, x: sh, y: CY0 + cy, noL: 1, noR: 1, mood: sept ? "fear" : "innocent", wide: 1.1, look: 6, lookY: -2, faceX: 5, head: 1.5 * Math.sin(t * 3), bob: 0, blink: inW(u, 0.12, 0.2) ? 1 : 0, sweat: (u / 0.8) % 1 };
    if (pan) Object.assign(f, { mood: "shock", wide: 1.3, pupS: 0.6, head: 5 * Math.sin(t * 17), bob: 4 * Math.abs(Math.sin(t * 13)), blink: 0 });
    if (t > LE(L) + 0.02) Object.assign(f, { mood: "fear", wide: 1.22, pupS: 0.6, head: 0, bob: 0 });
    if (sept && t >= c.show) Object.assign(f, { look: t < LS("p6") ? 6 : t > c.see ? -6 : 6 });
    P2.pose(byId(q("F")), f);
    const A = shoulder(FXC, 0, 0.92, f, 0), B = shoulder(FXC, 0, 0.92, f, 1), pt = sept ? E(c.show - 0.08, c.show + 0.1, t, eo) : 0;
    drawArm(q("fL"), A, L2([FXC - 52, 214], [FXC - 60, 176 + 4 * Math.sin(t * 15)], pt), 0, { need: 84, point: pt > 0.5, abs: -90, down: 1 }); drawArm(q("fR"), B, [FXC + 52, 214], 1, { need: 84 });
    /* Ema, hugely pregnant */
    if (sept) { const b = Math.sin(t * 9), e = { s: ESC, x: 0, y: ECY + cy, noL: 1, noR: 1, mood: "labour", look: 3, lookY: -6, head: -7 + 3 * b, headY: -3 * b, bob: 2 * b, wide: 1.1, blink: 0, sweat: (t / 0.7) % 1 }; if (t > c.see) e.look = 7;
      P2.pose(byId(q("E")), e); const C = shoulder(PXC, 0, ESC, e, 0), D = shoulder(PXC, 0, ESC, e, 1), k = 1 + 0.03 * b; setA("bel", "transform", `translate(0 ${f1(110 + cy)}) scale(${k.toFixed(3)} ${(1 + 0.02 * b).toFixed(3)}) translate(0 -110)`);
      drawArm("epL", C, [PXC - 48 - 2 * b, 209 + cy], 0, { elbow: [PXC - 90, 166], sleeve: 0.62, palm: 1, abs: 78 }); drawArm("epR", D, [PXC + 32 + 2 * b, 146 + cy - 2 * b], 1, { elbow: [PXC + 80, 166], sleeve: 0.62, palm: 1, abs: -78 }); }
    /* the policeman bends to the window: the same cap, the same brows */
    const bend = E(t0 - 0.1, t0 + 0.26, t, (x) => backO(x, 0.6)), p = { s: PSR, x: 0, noL: 1, noR: 1, cap: 1, lean: lerp(-6, -22, bend), head: 12, mood: "stern", look: -6, lookY: 3, faceX: -7, faceY: 3, bob: 1.2 * Math.sin(t * 2), blink: 0 };
    if (!sept && t > wT("f7", "porađa")) { const h = E(wT("f7", "porađa"), wT("f7", "porađa") + 0.1, t, eo); Object.assign(p, { mood: "shock", wide: 1.25, capY: 22 * Math.sin(Math.PI * clamp((t - wT("f7", "porađa")) / 0.3)), lean: -22 + 6 * h, lookY: 0 }); }
    if (sept) { if (pan) p.mood = "dead"; if (t >= c.opet) { p.mood = "dead"; p.head = 12 - 6 * Math.sin(Math.PI * clamp((t - c.opet) / 0.4)); p.blink = inW(t, c.opet - 0.1, c.opet) ? 1 : 0; }
      if (t >= c.see) { const h = E(c.see, c.see + 0.12, t, eo), jp = clamp((t - c.see - 0.02) / (c.capOn2 - c.see)); Object.assign(p, { mood: "shock", blink: 0, wide: 1 + 0.34 * h, pupS: lerp(1, 0.6, h), look: -8, lookY: 3, capY: jp < 1 ? 74 * Math.sin(Math.PI * jp) : 0, capR: jp < 1 ? 14 * Math.sin(Math.PI * jp) : 0, lean: -22 + 8 * h, headY: t >= c.capOn2 ? 9 * Math.exp(-(t - c.capOn2) * 10) : 0 }); } }
    P2.pose(byId(q("P")), p);
    const B1 = shoulder(PXR, PYR, PSR, p, 0), B2 = shoulder(PXR, PYR, PSR, p, 1);
    drawArm(q("pL"), B1, [142, 290], 0, { need: 150, down: 1 }); drawArm(q("pR"), B2, [B2[0] + 10, B2[1] + 152], 1, { need: 200 });
  }

  /* ================= THE ESCORT: one frame ================= */
  const VX1 = 226, KX1 = -226, HG = {};
  const runX = (t) => { const u = clamp((t - c.esc + 0.06) / (c.brake - c.esc + 0.06)); return -2300 * Math.pow(1 - u, 1.7); };
  function poseHosp(t) {
    if (t < c.sneak) {
      const x = runX(t), mv = t < c.brake, dip = t >= c.brake - 0.1 ? spring(t, c.brake - 0.1, 18, 6) : 0, by = mv ? 5 * Math.sin(t * 42) : 0, by2 = mv ? 6 * Math.sin(t * 39 + 1) : 0, g = (cls, X, Y, r) => (HG[cls] = HG[cls] || [...SETS.hosp.el.getElementsByClassName(cls)]).forEach((e) => e.setAttribute("transform", `translate(${f1(X)} ${f1(Y)}) rotate(${f1(r)} 0 440)`));
      g("vg", VX1 + x, by, 2.2 * dip); g("kg", KX1 + x, by2, 2.8 * dip);
      ["wh1", "wh2", "wh3", "wh4"].forEach((id) => setA(id, "transform", `rotate(${f1(x * 1.1)})`));
      { const k = Math.floor((t - c.esc) / 0.5) % 2; setA("esA", "fill", k ? VC.b : VC.a); setA("esB", "fill", k ? VC.a : VC.b); }
      P2.pose(byId("esP"), { x: VX1 + x + 84, y: 420 + by, s: 0.66, cap: 1, mood: "stern", look: 5, faceX: 5, head: 3, noL: 1, noR: 1 });
      P2.pose(byId("esF"), { x: KX1 + x - 2, y: 506 + by2, s: 0.86, mood: mv ? "shock" : "fear", wide: 1.3, pupS: 0.55, look: mv ? 5 : 0, head: mv ? 7 * Math.sin(t * 26) : 0, noL: 1, noR: 1, sweat: ((t - c.esc) / 0.6) % 1, blink: inW(t, c.brake + 0.2, c.brake + 0.27) ? 1 : 0 });
      for (let i = 0; i < 5; i++) { setA(`sp${i}`, "transform", `translate(${f1(x + ((i * 97 - t * 900) % 260))} 0)`); } setA("spd", "opacity", mv && t < c.brake - 0.14 ? 1 : 0);
      { const u = E(c.brake - 0.08, c.sneak - 0.1, t, (x) => 1 - (1 - x) * (1 - x)), s = (t - c.brake) * 24, nx = lerp(560, 150, u), n = { x: nx, s: 0.92, noL: 1, noR: 1, mood: "cheer", look: -6, faceX: -6, lean: -8, bob: 5 * Math.abs(Math.sin(s)), legL: 26 * Math.sin(s), legR: -26 * Math.sin(s), head: -3 };
        P2.pose(byId("nur"), n); const A = shoulder(0, 600, 0.92, n, 0), B = shoulder(0, 600, 0.92, n, 1), hx = nx - 84; setA("whc", "transform", `translate(${f1(hx - 44)} 602) scale(-1.14 1.14)`);
        drawArm("nuL", A, [hx + 2, 442], 0, { need: 108, down: 1 }); drawArm("nuR", B, [hx + 8, 448], 1, { need: 130, down: 1 }); }
      return;
    }
    /* out through the side door on tiptoe */
    const u = clamp((t - c.sneak) / (c.capUp - c.sneak)), s = (t - c.sneak) * 15, st = { x: lerp(24, 196, u), y: -10 * Math.abs(Math.sin(s)) + 6, legL: 20 * Math.sin(s), legR: -20 * Math.sin(s), lean: 7, head: -4, mood: "innocent", look: u < 0.45 ? -8 : 7, faceX: u < 0.45 ? -8 : 7, wide: 1.15, blink: 0, noL: 1, noR: 1, sweat: ((t - c.sneak) / 0.6) % 1 };
    P2.pose(byId("filT"), st); const A = shoulder(SD.x, 560, 1, st, 0), B = shoulder(SD.x, 560, 1, st, 1), h = 8 * Math.sin(s);
    drawArm("ftL", A, [A[0] - 34, A[1] + 46 + h], 0, { need: 118, palm: 1, abs: 150, down: 1 }); drawArm("ftR", B, [B[0] + 44, B[1] + 46 - h], 1, { need: 118, palm: 1, abs: 200, down: 1 });
    { const o = 1 - 0.0 * u; setA("sdL", "transform", `translate(${SD.x - 90} 0) scale(${lerp(0.2, 0.34, u).toFixed(3)} 1) skewY(${f1(-6 * o)}) translate(${-(SD.x - 90)} 0)`); }
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const SH = {
    hook: cam(34, 408, 2.96), hook2: cam(36, 404, 3.1), b1: cam(-58, 226, 1.9), b1b: cam(-58, 236, 2.04),
    kapa: cam(318, 136, 2.1), kapa2: cam(312, 130, 2.22), znk: cam(392, 168, 3.3), lis: cam(470, 486, 3.1), lis2: cam(476, 486, 3.3),
    peek: cam(268, 356, 2.9), peek2: cam(264, 352, 3.14), up: cam(330, 290, 2.3), eyes: cam(0, 392, 4.0), eyes2: cam(0, 390, 4.4), two: cam(178, 246, 1.66), two2: cam(182, 254, 1.78),
    clk: cam(FCK.x, FCK.y, 2.8, 0, FCK.Z), shelf: cam(0, 236, 1.95), shelf2: cam(0, 226, 2.05),
    bClk: cam(BCK.x, BCK.y, 3.344, 0, BCK.Z), ring: cam(214, 168, 3.0, 0, 1040), ring2: cam(212, 164, 3.3, 0, 1040), cut: cam(-6, 268, 1.96), cut2: cam(-10, 268, 2.12), cat: cam(-52, 300, 2.3),
    b1: null, q1: cam(BX[0] + 12, 384, 2.4), q1b: cam(BX[0] + 14, 396, 2.56), q2: cam(BX[1], 304, 1.72), q2b: cam(BX[1], 300, 1.8), q3: cam(BX[2] - 16, 288, 2.1), q3b: cam(BX[2] - 12, 300, 2.22),
    r1: cam(104, 72, 1.56), r1b: cam(112, 78, 1.66), r2: cam(166, 104, 2.08), r2b: cam(168, 106, 2.2), s1: cam(150, 96, 1.96), s2: cam(86, 92, 1.72), s2b: cam(88, 94, 1.76), s3: cam(116, 92, 1.72), sp: cam(28, 84, 2.02), sp2: cam(24, 86, 2.12),
    e1: cam(0, 40, 1.14), e2: cam(-22, 24, 1.54), sn: cam(SD.x + 92, 276, 1.95), sn2: cam(SD.x + 108, 276, 2.02),
    cap: cam(326, 250, 1.74), cap2: cam(318, 262, 1.84), door: cam(-330, 228, 1.76), tri: cam(2, 322, 1.6), tri2: cam(0, 330, 1.68), box: cam(-84, 668, 2.9), box2: cam(-84, 672, 3.1), look: cam(2, 344, 1.7), look2: cam(0, 352, 1.8),
    kn: cam(-34, 380, 1.64), da: cam(-96, 308, 1.96), da2: cam(-96, 308, 2.02), qt: cam(86, 300, 1.8), qt2: cam(82, 300, 2.24), qt3: cam(6, 350, 1.56), qt4: cam(6, 352, 1.6),
  };
  SH.b1 = cam(-58, 226, 1.9);
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    /* → { s: set, C: camera } */
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.bath) {
      let C0;
      if (t < c.rise) C0 = mixC(SH.hook, SH.hook2, sm(0, c.rise, t));
      else if (t < c.hook) C0 = W(SH.hook2, mixC(SH.b1, SH.b1b, sm(c.rise, c.hook, t)), c.rise, 0.26);
      else if (t < c.znacka - 0.1) C0 = W(SH.b1b, mixC(SH.kapa, SH.kapa2, sm(c.hook, c.znacka, t)), c.hook, 0.26);
      else if (t < c.lisice - 0.1) C0 = W(SH.kapa2, SH.znk, c.znacka - 0.1, 0.16, eo);
      else if (t < c.peek) C0 = W(SH.znk, mixC(SH.lis, SH.lis2, sm(c.lisice, c.peek, t)), c.lisice - 0.1, 0.18, eo);
      else if (t < c.slide) C0 = W(SH.lis2, mixC(SH.peek, SH.peek2, sm(c.peek, c.slide, t)), c.peek, 0.22);
      else if (t < c.eyes) C0 = W(SH.peek2, SH.up, c.slide, 0.4);
      else if (t < c.frozen) C0 = W(SH.up, mixC(SH.eyes, SH.eyes2, sm(c.eyes, c.frozen, t)), c.eyes, 0.14);
      else if (t < c.clk) C0 = W(SH.eyes2, mixC(SH.two, SH.two2, sm(c.frozen, c.clk, t)), c.frozen, 0.24);
      else C0 = mixC(SH.two2, SH.clk, E(c.clk, c.clk + 0.22, t));
      return { s: "shop", C: drift(C0, t, t < c.clk ? 0.35 : 0) };
    }
    if (t < c.b1) {
      let C0 = W(SH.bClk, mixC(SH.ring, SH.ring2, sm(c.ring, c.cutIn, t)), c.bath + 0.02, 0.28);
      if (t >= c.cutIn) C0 = W(SH.ring2, mixC(SH.cut, SH.cut2, sm(c.cutIn, c.cat, t)), c.cutIn, 0.24);
      if (t >= c.cat - 0.02) C0 = W(SH.cut2, SH.cat, c.cat - 0.02, 0.2);
      const o = clamp((t - (c.b1 - WH)) / WH); return { s: "bath", C: Object.assign(drift(C0, t, 0.3 * E(c.ring, c.ring + 0.4, t)), { x: C0.x + 520 * o * o * o }) };
    }
    if (t < c.phIn) {
      const i = 1 - clamp((t - c.b1) / WH);
      let C0 = t < c.b2 ? mixC(SH.q1, SH.q1b, sm(c.b1, c.b2, t)) : t < c.b3 ? W(SH.q1b, mixC(SH.q2, SH.q2b, sm(c.b2, c.b3, t)), c.b2, 0.24) : W(SH.q2b, mixC(SH.q3, SH.q3b, sm(c.b3, c.phIn, t)), c.b3, 0.24);
      C0 = jolt(C0, t, c.slap, 1);
      const o = clamp((t - (c.phIn - WH)) / WH);
      return { s: "barb", C: Object.assign(drift(C0, t, 0.25), { x: C0.x - 420 * i * i * i, y: C0.y + 460 * o * o * o }) };
    }
    if (t < c.shelf) return { s: "road", C: drift(mixC(cam(60, -80, 1.3), cam(20, 60, 1.4), E(c.phIn, c.phIn + 0.3, t, eo) * 0.8 + 0.2 * sm(c.phIn, c.shelf, t)), t, 0.5) };
    if (t >= c.speed && t < c.road) { const i = 1 - clamp((t - c.speed) / 0.1), o = clamp((t - (c.road - 0.1)) / 0.1); return { s: "spd", C: cam(lerp(-30, 44, sm(c.speed, c.road, t)) - 420 * i * i * i + 460 * o * o * o, 150 + 4 * Math.sin(t * 50), 1.52) }; }
    if (t < c.road) { const i = 1 - clamp((t - c.shelf) / WH), o = clamp((t - (c.speed - 0.1)) / 0.1); const C0 = mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.speed, t)); C0.x += 420 * i * i * i + 420 * o * o * o; return { s: "shop", C: drift(C0, t, 0.3) }; }
    if (t < c.esc) {
      const i = 1 - clamp((t - c.road) / WH); let C0 = mixC(SH.r1, SH.r1b, sm(c.road, c.panic, t));
      if (t >= c.panic) C0 = W(SH.r1b, mixC(SH.r2, SH.r2b, sm(c.panic, c.esc, t)), c.panic, 0.2);
      C0 = jolt(C0, t, wT("f7", "porađa"), 0.7);
      const o = clamp((t - (c.esc - 0.1)) / 0.1); return { s: "road", C: Object.assign(drift(C0, t, 0.3), { y: C0.y - 300 * i * i * i, x: C0.x - 420 * o * o * o }) };
    }
    if (t < c.capUp) {
      if (t < c.sneak) { let C0 = Object.assign({}, SH.e1, { x: SH.e1.x + runX(t) }); C0 = W(C0, SH.e2, c.brake + 0.06, 0.26); if (t < c.brake) C0.y += 3 * Math.sin(t * 50); C0 = jolt(C0, t, c.brake, 0.8); const o = clamp((t - (c.sneak - 0.12)) / 0.12); C0.x += 560 * o * o * o; return { s: "hosp", C: C0 }; }
      const i = 1 - clamp((t - c.sneak) / 0.14), o = clamp((t - (c.capUp - 0.12)) / 0.12), C0 = mixC(SH.sn, SH.sn2, sm(c.sneak, c.capUp, t)); return { s: "hosp", C: Object.assign({}, C0, { x: C0.x - 460 * i * i * i + 460 * o * o * o }) };
    }
    if (t < c.cal + 0.16) {
      let C0;
      if (t < c.ret) { const i = 1 - clamp((t - c.capUp) / 0.14); C0 = mixC(SH.cap, SH.cap2, sm(c.capUp, c.ret, t)); C0.x -= 420 * i * i * i; C0 = jolt(C0, t, c.twl, 0.6); }
      else if (t < c.back) C0 = W(SH.cap2, SH.clk, c.ret - 0.02, 0.13);
      else if (t < c.door) C0 = W(SH.clk, SH.two, c.back, 0.16);
      else if (t < LS("p3") - 0.02) C0 = W(SH.two, SH.door, c.door, 0.2);
      else if (t < c.drop) C0 = W(SH.door, mixC(SH.tri, SH.tri2, sm(LS("p3"), c.drop, t)), LS("p3") - 0.02, 0.3);
      else if (t < c.look) C0 = W(SH.tri2, mixC(SH.box, SH.box2, sm(c.land, c.look, t)), c.drop + 0.04, 0.2);
      else if (t < c.kneel) C0 = W(SH.box2, mixC(SH.look, SH.look2, sm(c.look, c.kneel, t)), c.look, 0.2);
      else if (t < c.da - 0.06) C0 = W(SH.look2, SH.kn, c.kneel, 0.2);
      else if (t < c.stern) C0 = W(SH.kn, mixC(SH.da, SH.da2, sm(c.da, c.stern, t)), c.da - 0.06, 0.26);
      else if (t < c.hand - 0.1) C0 = W(SH.da2, mixC(SH.qt, SH.qt2, sm(c.stern + 0.1, c.hand - 0.1, t)), c.stern, 0.26);
      else C0 = W(SH.qt2, mixC(SH.qt3, SH.qt4, sm(c.hand, c.cal, t)), c.hand - 0.1, 0.24, eo);
      C0 = jolt(C0, t, c.land, 0.5); C0 = jolt(C0, t, c.kneel + 0.1, 0.9); C0 = jolt(C0, t, c.hand, 1.5);
      return { s: "shop", C: drift(C0, t, t < c.door ? 0 : 0.35) };
    }
    { let C0 = mixC(SH.r1b, SH.s1, sm(c.sept, c.show, t)); C0 = W(C0, mixC(SH.sp, SH.sp2, sm(c.show, c.opet, t)), c.show - 0.1, 0.24); if (t > c.opet - 0.14) C0 = W(SH.sp2, mixC(SH.s2, SH.s2b, sm(c.opet, c.logoUp, t)), c.opet - 0.14, 0.22); C0 = W(C0, SH.s3, c.see, 0.2); C0 = jolt(C0, t, c.capOn2, 0.8); return { s: "sept", C: drift(C0, t, 0.3) }; }
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet(); bathSet(); barbSet(); roadSet("road", 0); roadSet("sept", 1); hospSet(); spdSet(); calBuild();
    P2.pose(byId("ssP"), { mood: "stern", look: 6, faceX: 6, noL: 1, noR: 1 });
    ["emL", "emR", "epL", "epR"].forEach((id) => byId(id).querySelectorAll(".hd, .fg").forEach((e) => { e.setAttribute("stroke", "#C9895F"); e.setAttribute("stroke-width", "3"); }));
    P2.pose(byId("phE"), { mood: "cheer", head: 5 }); P2.pose(byId("pmF"), { mood: "sad", head: -5, lookY: 2 });
  }
  let lastBlur = "", lastCam = null;
  /* no motion blur on the hits and reveals */
  const SHARP = [[c.lift - 0.02, c.slide + 0.12], [c.eyes + 0.06, c.frozen], [c.speed + 0.08, c.road - 0.08], [c.esc, c.sneak - 0.1], [c.capOn - 0.04, c.ret], [c.land - 0.06, c.look], [c.kneel + 0.06, c.da - 0.06], [c.hand - 0.1, c.hand + 0.4], [c.cal, c.sept + 0.2], [c.see, DUR]];
  const POSE = { shop: poseShop, bath: poseBath, barb: poseBarb, road: (t) => poseRoad("road", t), sept: (t) => poseRoad("sept", t), hosp: poseHosp, spd: poseSpd };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C; camNow = C0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      let Zl = L.zf ? L.zf(t) : L.Z; const vis = (L.scr || Zl - C0.z >= 190) && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      let tr;
      if (L.scr) tr = `translate(${(-C0.x * 0.9).toFixed(2)}px,${(ctTop(t) - C0.y * 0.05).toFixed(2)}px)`;
      else { const k = 1000 / (Zl - C0.z); tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`; }
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t); poseCal(t);
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s && [c.b1, c.shelf, c.sneak, c.capUp].some((q) => Math.abs(t - q) < 0.04)) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker. Each one is a chunk with its own fixed place,
     computed from the camera at its "at" time (the camera travels inside these lines). ================= */
  const HEAD = {                                            // the top of each head (hair / cap), layer px
    filip: () => ({ Zl: 1000, x: 0, y: TOP + SIT - 8 }), boris: () => ({ Zl: 1000, x: BXX + 40, y: BYY + 50 - 424 * BSS }), towel: () => ({ Zl: 1000, x: 262, y: 276 }),
    ema: () => ({ Zl: 1000, x: EX, y: EY - 404 * ES }), polU: () => ({ Zl: 1000, x: PXU - 14, y: PYU - 456 * PSU }),
    filCar: () => ({ Zl: 1000, x: FXC, y: CY0 - 436 * 0.92 }), polCar: () => ({ Zl: 1000, x: 262, y: -22 }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "filip", a: -1, b: LS("b1") - g, lines: ["Slagao sam policajcu", "da mi se žena porađa."], bot: 512 },
    { who: "boris", a: LS("b1") - 0.04, b: LS("f2") - g, lines: ["Pravom policajcu?"], at: LS("b1") + 0.4 },
    { who: "filip", a: LS("f2") - 0.04, b: c.kapa - 0.06, lines: ["Pravom."], bot: 420 },
    { who: "filip", a: c.kapa - 0.06, b: c.znacka - 0.06, lines: ["Kapa,"], bot: 390 },
    { who: "filip", a: c.znacka - 0.06, b: c.lisice - 0.06, lines: ["značka,"], bot: 420 },
    { who: "filip", a: c.lisice - 0.06, b: c.peek + 0.02, lines: ["lisice."], bot: 420 },
    { who: "towel", a: LS("p1") - 0.05, b: c.slide + 0.03, lines: ["A je l' sin,", "ili kći?"], at: LE("p1") },
    { who: "polCar", a: LS("p2") - 0.05, b: LS("f7") - g, lines: ["Gdje gorimo?"], bot: 470 },
    { who: "filCar", a: LS("f7") - 0.05, b: c.esc, lines: ["Žena mi se porađa!"], bot: 372 },
    { who: "polU", a: LS("p3") + 0.17, b: LS("a1") - g, lines: ["Gospođo,", "čestitam!"], bot: 400, len: 150 },
    { who: "ema", a: LS("a1") - 0.05, b: c.drop + 0.08, lines: ["Na čemu?"], bot: 400, len: 330 },
    { who: "polU", a: LS("p4") - 0.05, b: LE("p4") + 0.2, lines: ["Na prosidbi."], bot: 400, len: 150 },
    { who: "ema", a: LS("a2") - 0.05, b: c.point - 0.06, lines: ["Da!"], bot: 340, len: 360 },
    { who: "ema", a: c.point - 0.06, b: c.stern, lines: ["Ali prvo se ošišaj."], bot: 340, len: 360 },
    { who: "polU", a: LS("p5") - 0.05, b: wT("p5", "pa") - 0.05, lines: ["Drugi put", "zakaži ranije,"], bot: 384, len: 110 },
    { who: "polU", a: wT("p5", "pa") - 0.05, b: c.cal - 0.01, lines: ["pa ne moraš", "juriti."], bot: 392, len: 110 },
    { who: "filCar", a: c.sept + 0.17, b: LS("p6") - g, lines: ["Žena mi se porađa!"], bot: 400 },
    { who: "polCar", a: LS("p6") - 0.05, b: c.see + 0.1, lines: ["Opet?"], bot: 420 },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 40, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      if (!B.bot) { const at = B.at ?? (B.a + B.b) / 2, h = HEAD[B.who](at); B.Bm = proj(h.Zl, h.x, h.y, shot(at).C)[1] - GAP; } else B.Bm = B.bot;
      B.Bm = Math.max(B.Bm, TMIN + H); B.Tp = B.Bm - H; }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  let bubLast = "";
  function bubbleAt(t, C0) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2, h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dy = Math.max(60, hy - 8 - B.Bm), dx = clamp(X - bx, -1.5 * dy, 1.5 * dy), len = Math.hypot(dx, dy), m = Math.min(1, (B.len || 96) / len), tx = bx + dx * m, ty = B.Bm + dy * m;
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    const ox = (B.len || 0) > 200 ? 540 : tx, oy = (B.len || 0) > 200 ? B.Bm : ty; G.setAttribute("transform", `translate(${f1(ox)} ${f1(oy)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-ox)} ${f1(-oy)})`); G.setAttribute("opacity", 1);
  }

  /* ================= the portrait for the app (Boris) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 0 180 235" width="360" height="470"><rect x="-10" y="0" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.boris, "#BFE5D8"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
