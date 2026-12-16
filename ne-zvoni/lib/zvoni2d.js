/* lib/zvoni2d.js: "Ne zvoni" (v1), the drawn 2.5D world in the kod-njenih style. Built from burek/lib/burek2d.js (itself from
   jaran-bez-reda/lib/jaran2d.js ← kod-njenih/lib/njenih2d.js): flat matte layers at depths, one multiplane camera, the people from
   lib/people2d.js, centred speech bubbles instead of mouths.
       screen = (540, 960 + oy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips):
     CAFE   the café: a table for two by the big window (day = first date, evening + candle = second date), two side tables with
            patrons, the waiter with a džezva
     LAP    first date, straight down onto Kenan's lap under the table (the cloth hem on top): the phone (#rigL, a real lib/iphone.js
            iPhone) face down → his palm → flipped face up (the messenger banners)
     SOFA   Senad on his sofa, sitting up (his normal day: the TV with a game, headphones, the controller); the phone is the
            low-held screen rig #rigS (lib/film.js)
     TABLE  second date, straight down onto the table: the phone face up (#rigT) between the lemonades + the candle
   Seek-safe: renderAt(t) is a pure function of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const byId = (id) => document.getElementById(id);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const lin = (x) => x;
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const inW = (t, a, b) => t >= a && t < b;
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
  /* ================= drawing helpers ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const ell = (x, y, rx, ry, f, ex = "") => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const path = (d, f, ex = "") => `<path d="${d}" fill="${f}" ${ex}/>`;
  const line = (d, col, w, ex = "") => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const INK = "#141414", CREAM = "#F2EFE6";
  const place = (id, P, r = 0, sc = 1) => setA(id, "transform", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${sc})`);
  const show = (id, on) => setA(id, "opacity", on ? 1 : 0);
  const buzzL = (id, s = 1) => `<g id="${id}" opacity="0" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round" fill="none"><path d="M${-30 * s} ${-30 * s} q${-10 * s} ${14 * s} 0 ${28 * s} M${-44 * s} ${-38 * s} q${-15 * s} ${22 * s} 0 ${44 * s}"/><path d="M${30 * s} ${-30 * s} q${10 * s} ${14 * s} 0 ${28 * s} M${44 * s} ${-38 * s} q${15 * s} ${22 * s} 0 ${44 * s}"/></g>`;

  /* ================= layers + sets ================= */
  const SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }
  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"], ln = o.ln || "#A87142";
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="${ln}" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="${ln}" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.22)");
  }

  /* ================= arms (burek: forearm + sleeve + hand, from the shoulder) ================= */
  const arm = (id, sl, sk = S.b, w = 28) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 7}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2, sk)}</g><g class="fg" opacity="0">${[-10, -1, 8].map((x) => rect(x - 4, -w * 0.95, 9, w * 0.8, sk, 4.5)).join("")}</g></g>`;
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    if (o.flip) { nx = -nx; ny = -ny; }
    const ex = o.elbow ? o.elbow[0] : (S0[0] + H[0]) / 2 + nx * bend, ey = o.elbow ? o.elbow[1] : (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? -0.6;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(an + (o.rot || 0))})`);
  }
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }

  /* ================= the people ================= */
  const LOOK = {
    /* Kenan: burek's flat Kenan (same head, quiff, skin, brows); date clothes: a sage overshirt over a cream tee */
    kenan: { shirt: "#5E7D5B", top: "coat", acc2: "#F2EFE6", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    /* the app portrait (Kenan the barber, burek's mustard tee) */
    kenanApp: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    lejla: { shirt: "#D9776B", top: "tee", acc2: "#BF5E52", hair: "lana", hairC: "#4A2A1A", skin: S.a, lashes: 1, lipC: "#B04E58", earrings: "#E7C266", pants: "#3A4A5E", browC: "#4A2A1A", browW: 4.5, belt: false },
    senad: { shirt: "#6A4C9C", top: "hoodie", hair: "side", hairC: "#6B3F22", glasses: 1, skin: S.a, pants: "#3A4A5E", browC: "#6B3F22", belt: false },
    adnan: { shirt: "#D8453B", top: "tee", hair: "fade", hairC: "#1b1512", skin: S.d, pants: "#2B3A55", browC: "#1b1512", belt: false },
    amra: { shirt: "#3E8E86", top: "tee", acc2: "#2F6F69", hair: "lady", hairC: "#2A1D15", skin: S.c, lashes: 1, lipC: "#9A4048", pants: "#2B2B33", browC: "#2A1D15", browW: 4.5, belt: false },
    tarik: { shirt: "#E0A93B", top: "tee", hair: "short", hairC: "#4A2E1C", beard: true, beardC: "#4A2E1C", skin: S.b, pants: "#2B2B33", browC: "#4A2E1C", belt: false },
    waiter: { shirt: "#FBF8F0", top: "shirt", hair: "buzz", hairC: "#2A1D15", skin: S.a, pants: "#2B2B33", browC: "#2A1D15", apronL: "#2B2B33", belt: false },
  };

  /* ---------------------------------------------------------------- CAFE ---------------------------------------------------------------- */
  const GY = 600, SIT = 64, LX = -118, KX = 118;
  const HY = GY - 432 + SIT + 106;                   // a seated head's centre (world y)
  const TT = 506, TF = 532, TC = 598;                // the table: back edge, front edge, cloth hem
  const WIN = { x0: -370, x1: 370, y0: -330, y1: 250 };
  const PT = { lx: -330, rx: 380, y: 600 };          // the two side tables (Z 1300)
  function view() {
    const { x0, x1, y0, y1 } = WIN, w = x1 - x0;
    let s = `<clipPath id="winC"><rect x="${x0}" y="${y0}" width="${w}" height="${y1 - y0}"/></clipPath><g clip-path="url(#winC)">`;
    /* DAY: sky, the buildings across the street (cream / terracotta, flat), trees, the pavement */
    s += `<g id="vDay">${rect(x0, y0, w, y1 - y0, "#A9D8EC")}${circ(x1 - 90, y0 + 80, 36, "#FBE7B8")}`;
    const B = [[-400, 70, 150, "#F3E0B2"], [-250, 30, 170, "#E9A27A"], [-80, 90, 160, "#F6E7C8"], [80, 40, 150, "#D9C3A0"], [230, 80, 170, "#F0B27A"]];
    for (const [bx, by, bw, col] of B) { s += rect(bx, y0 + by, bw, 400, col); for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) s += rect(bx + 18 + q * (bw - 36) / 3, y0 + by + 26 + r * 62, 30, 38, "#7F9FB8", 3); }
    s += rect(x0, y1 - 90, w, 90, "#CFC6B4") + rect(x0, y1 - 96, w, 8, "#B9AF9A");
    for (const tx of [-260, 40, 290]) s += rect(tx - 7, y1 - 190, 14, 100, "#7A5235") + circ(tx, y1 - 220, 62, "#6FAE6A") + circ(tx - 30, y1 - 190, 40, "#5E9C5A") + circ(tx + 34, y1 - 196, 42, "#7FBC78");
    s += `</g>`;
    /* EVENING: navy sky, lit windows, a lamp post (flat yellow, no glow) */
    s += `<g id="vEve" opacity="0">${rect(x0, y0, w, y1 - y0, "#26355E")}${circ(x1 - 100, y0 + 76, 26, "#F4F1EA")}`;
    for (const [bx, by, bw] of B) { s += rect(bx, y0 + by, bw, 400, "#3B4870"); for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) s += rect(bx + 18 + q * (bw - 36) / 3, y0 + by + 26 + r * 62, 30, 38, (r * 3 + q + bx) % 3 ? "#FFD77A" : "#56638C", 3); }
    s += rect(x0, y1 - 90, w, 90, "#4A4F66") + rect(-130, y1 - 300, 10, 210, "#2B3046") + rect(-150, y1 - 316, 50, 22, "#FFD77A", 8);
    s += `</g>`;
    s += path(`M${x0 + 70} ${y0} l70 0 l-200 ${y1 - y0} l-70 0Z M${x0 + 360} ${y0} l34 0 l-200 ${y1 - y0} l-34 0Z`, "rgba(255,255,255,.18)");
    s += `</g>`;
    /* the frame: slim black steel (modern), one cross bar, a wide wooden sill */
    s += `<path fill-rule="evenodd" d="M${x0 - 16} ${y0 - 16} H${x1 + 16} V${y1 + 16} H${x0 - 16}Z M${x0} ${y0} V${y1} H${x1} V${y0}Z" fill="#2E2E30"/>` + rect(-6, y0, 12, y1 - y0, "#2E2E30") + rect(x0 - 40, y1 + 12, w + 80, 22, "#B98352", 6);
    return s;
  }
  /* a big plant in a pot (origin = the pot's foot) */
  const plantG = (x, y, s = 1) => { let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
    const lv = [[-70, -300, -30], [60, -320, 25], [-110, -220, -55], [110, -230, 50], [-20, -380, -5], [30, -260, 15], [-60, -160, -60], [80, -170, 60]];
    for (const [lx, ly, r] of lv) g += `<g transform="translate(${lx} ${ly}) rotate(${r})">${ell(0, 0, 46, 82, "#4E9A5C")}${line("M0 -70 V70", "#3E7E4A", 5)}</g>`;
    g += line("M0 -40 L-40 -200 M0 -40 L50 -220 M0 -40 L-10 -330", "#3E7E4A", 7);
    return g + path("M-70 -50 H70 L56 40 H-56Z", "#E9E1D3") + rect(-74, -58, 148, 16, "#D8CFBF", 6) + `</g>`; };
  function cafeWall() {
    let s = rect(-4200, -3000, 8400, 4600, "#F1E4CC");
    /* oak slat panels left + right of the window */
    for (let x = -2600; x < 2600; x += 46) if (x < WIN.x0 - 90 || x > WIN.x1 + 70) s += rect(x, -900, 30, 1700, "#C99862") + rect(x + 30, -900, 16, 1700, "#B9874F");
    s += rect(-4200, 330, 8400, 30, "#B9874F");
    s += view();
    /* a slim shelf with cups + a small plant on the right panel, a round mirror-free menu board on the left (text fits its panel) */
    s += rect(470, -60, 260, 16, "#8A5A34", 6) + [500, 556, 612].map((x) => rect(x, -100, 40, 40, "#FBF8F0", 8) + rect(x + 36, -90, 12, 20, "none", 6, 'stroke="#FBF8F0" stroke-width="6"')).join("") + path("M670 -60 L676 -110 L700 -110 L706 -60Z", "#C8573B") + circ(688, -128, 26, "#5E9C5A");
    s += rect(-1000, -260, 230, 300, INK, 14) + `<text x="-885" y="-200" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="${CREAM}" text-anchor="middle" letter-spacing="1">KAFA</text>`;
    [["Kafa", "2 KM"], ["Čaj", "2 KM"], ["Limunada", "4 KM"], ["Tufahija", "4 KM"]].forEach(([a, b], i) => { s += `<text x="-978" y="${-148 + i * 46}" font-family="Plus Jakarta Sans" font-weight="600" font-size="25" fill="${CREAM}">${a}</text><text x="-792" y="${-148 + i * 46}" font-family="Plus Jakarta Sans" font-weight="700" font-size="25" fill="${CREAM}" text-anchor="end">${b}</text>`; });
    return s;
  }
  /* a small round side table (Z 1300; origin = the top's centre) */
  const sideTable = (x) => `<g transform="translate(${x} ${TT})">${path("M-150 0 L150 0 L168 26 L-168 26Z", "#E9E1D3")}${rect(-168, 26, 336, 12, "#D3C8B4", 4)}${rect(-10, 38, 20, 56, "#2E2E30")}${ell(0, 96, 70, 10, "#2E2E30")}</g>`;
  const cupG = (x, y, id = "") => `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y})">${ell(0, 0, 34, 8, "#F7F3EA")}${ell(0, -1, 26, 5, "#E2DACB")}${path("M-17 -2 L-14 -30 L14 -30 L17 -2Z", "#FBF8F0")}${ell(0, -30, 14, 4, "#5A3A26")}${path("M15 -24 q14 0 12 10 q-2 8 -14 6", "none", 'stroke="#FBF8F0" stroke-width="5"')}</g>`;
  /* the džezva (Bosnian coffee pot) with its long handle (origin = the hand) */
  const dzezvaG = () => `<g id="dz">${rect(-6, -6, 60, 12, "#2E2E30", 6)}${path("M52 -24 L94 -24 L100 26 L46 26Z", "#C9803E")}${path("M46 -24 L36 -34 L52 -24Z", "#C9803E")}${rect(46, -30, 54, 8, "#A9672E", 3)}</g>`;
  function tableG() {
    /* the table for two: the linen top, the front edge, the cloth hanging to near the floor (it jiggles on the buzz) */
    let s = `<g id="tbl">${path(`M-252 ${TT} L252 ${TT} L272 ${TF} L-272 ${TF}Z`, "#F6F1E6")}`;
    s += `<g id="cloth">${path(`M-272 ${TF} L272 ${TF} L276 ${TC} Q230 ${TC + 8} 184 ${TC} Q138 ${TC + 8} 92 ${TC} Q46 ${TC + 8} 0 ${TC} Q-46 ${TC + 8} -92 ${TC} Q-138 ${TC + 8} -184 ${TC} Q-230 ${TC + 8} -276 ${TC}Z`, "#ECE3D0")}${line(`M-180 ${TF + 6} V${TC - 4} M-60 ${TF + 6} V${TC} M60 ${TF + 6} V${TC} M180 ${TF + 6} V${TC - 4}`, "rgba(0,0,0,.06)", 6)}${rect(-272, TF, 544, 8, "rgba(0,0,0,.07)")}</g></g>`;
    return s + buzzL("bzT", 0.9);
  }
  /* the things on the table: day (two coffees + tufahija) / evening (two lemonades, a candle, his phone lying face up) */
  function tableTopG() {
    let s = `<g id="tDay">${cupG(LX + 62, TT + 16, "cupL")}${cupG(KX - 62, TT + 16, "cupK")}`;
    s += `<g id="tuf" transform="translate(0 ${TT + 14})">${ell(0, 0, 50, 10, "#FBF8F0")}${ell(0, -2, 40, 7, "#E9E1D3")}${path("M-26 -4 Q-28 -40 0 -42 Q28 -40 26 -4Z", "#E8D7A6")}${ell(0, -38, 20, 8, "#FFFFFF")}${circ(-6, -44, 4, "#9A6A3A")}${circ(6, -45, 4, "#9A6A3A")}</g></g>`;
    const lem = (x, id) => `<g id="${id}" transform="translate(${x} ${TT + 16})">${path("M-18 0 L-22 -78 L22 -78 L18 0Z", "rgba(255,255,255,.55)")}${path("M-18 -2 L-21 -62 L21 -62 L18 -2Z", "#F4DB6E")}${circ(14, -70, 13, "#E8C93A")}${circ(14, -70, 9, "#F6E7A0")}${line("M-6 -60 L6 -110", "#E8473F", 5)}${ell(0, 0, 20, 4, "rgba(0,0,0,.08)")}</g>`;
    s += `<g id="tEve" opacity="0">${lem(LX + 64, "lemL")}${lem(KX - 64, "lemK")}`;
    s += `<g transform="translate(-8 ${TT + 18})">${rect(-16, -46, 32, 46, "rgba(255,255,255,.5)", 8)}${rect(-11, -40, 22, 40, "#FBF6EA", 4)}${rect(-1.5, -50, 3, 10, INK, 1)}<path id="flame" d="M0 -78 Q9 -62 0 -50 Q-9 -62 0 -78Z" fill="#F6C04A"/></g>`;
    s += `<g id="tPh" transform="translate(52 ${TT + 20})">${rect(-34, -7, 68, 8, "#1C1C1E", 4)}<rect id="tPhL" x="-30" y="-8" width="60" height="3" rx="1.5" fill="#6E7FA8" opacity="0"/></g></g>`;
    return s;
  }
  /* the chair backs (a bentwood bistro chair, behind each person) */
  const chairB = (x) => `<g transform="translate(${x} 0)">${path(`M-74 ${GY - 250} Q0 ${GY - 290} 74 ${GY - 250} L66 ${GY - 120} L-66 ${GY - 120}Z`, "none", `stroke="#6E4328" stroke-width="16" stroke-linejoin="round"`)}${line(`M-40 ${GY - 262} V${GY - 120} M0 ${GY - 270} V${GY - 120} M40 ${GY - 262} V${GY - 120}`, "#6E4328", 8)}</g>`;
  function cafeSet() {
    const armsFront = arm("lL", LOOK.lejla.shirt, S.a, 26) + arm("lR", LOOK.lejla.shirt, S.a, 26) + arm("kL", LOOK.kenan.shirt, S.b, 28) + arm("kR", LOOK.kenan.shirt, S.b, 28);
    const pat = P2.el("pA", LOOK.adnan, PT.lx - 80, PT.y) + P2.el("pB", LOOK.amra, PT.lx + 80, PT.y) + P2.el("pC", LOOK.tarik, PT.rx + 70, PT.y);
    makeSet("cafe", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4600, cafeWall()) },
      { Z: 1420, html: svgAt(-5000, 440, 10000, 1400, planks(440, 1800, 600, { tones: ["#D7A672", "#CB9965", "#DDB07C", "#C89260"], ln: "#B07E4C" })) },
      { Z: 1440, html: svgAt(-1200, -800, 2400, 1600, plantG(-640, 600, 1.3) + plantG(700, 600, 1.2)) },
      { Z: 1300, html: pat + P2.el("wtr", LOOK.waiter, PT.rx - 120, PT.y) },
      { Z: 1300, html: svgAt(-900, -300, 1800, 1100, sideTable(PT.lx) + sideTable(PT.rx) + cupG(PT.lx - 60, TT + 14) + cupG(PT.lx + 60, TT + 14) + `<g transform="translate(${PT.rx + 40} ${TT + 14})">${cupG(0, 0)}<path id="spill" d="M-40 2 Q0 12 40 2 Q0 16 -40 2Z" fill="#6B4429" opacity="0"/></g><path id="pour" d="M0 0" stroke="#6B4429" stroke-width="7" fill="none" stroke-linecap="round"/>` + arm("wL", LOOK.waiter.shirt, S.a, 26) + arm("wR", LOOK.waiter.shirt, S.a, 26) + dzezvaG() + buzzL("pAq", 0.6)) },
      { Z: 1000, html: svgAt(-400, 200, 800, 500, chairB(LX) + chairB(KX)) },
      { Z: 1000, html: P2.el("lej", LOOK.lejla, LX, GY) + P2.el("ken", LOOK.kenan, KX, GY) },
      { Z: 1000, html: svgAt(-600, 200, 1200, 600, arm("kRu", LOOK.kenan.shirt, S.b, 28)) },
      { Z: 1000, html: svgAt(-600, 200, 1200, 600, tableG()) },
      { Z: 1000, html: svgAt(-600, 200, 1200, 600, tableTopG() + armsFront) },
    ]);
  }

  /* ---------------------------------------------------------------- LAP (straight down, under the table) ---------------------------------------------------------------- */
  const LAPPH = [0, 120];   // the phone on his lap (world units = pt at k 1)
  function lapSet() {
    let s = rect(-3000, -3000, 6000, 6000, "#6E4A30");
    for (let x = -3000; x < 3000; x += 130) s += rect(x, -3000, 5, 6000, "rgba(40,20,8,.35)");
    /* the chair seat edges at the sides, the two thighs (legs together, knees at the top), trousers */
    s += rect(-760, -200, 260, 1500, "#9C6A40", 30) + rect(500, -200, 260, 1500, "#9C6A40", 30);
    /* v2: mid-blue jeans (not black), the knee caps tucked just under the cloth hem, a seam + a soft highlight on each thigh */
    const thigh = (sx) => `<g transform="scale(${sx} 1) translate(0 70)">${path("M6 1300 L4 -380 Q6 -470 120 -476 Q300 -480 330 -400 Q352 -330 360 -200 L430 1300Z", "#4D6890")}${path("M40 -440 Q150 -470 270 -446 Q320 -420 330 -360", "none", 'stroke="rgba(255,255,255,.16)" stroke-width="22" stroke-linecap="round"')}${path("M110 -300 Q140 300 170 1300", "none", 'stroke="rgba(255,255,255,.08)" stroke-width="40" stroke-linecap="round"')}${line("M330 -300 Q360 400 410 1300", "#C9A24A", 4, 'stroke-dasharray="14 10" opacity=".55"')}${line("M14 -380 L12 1300", "rgba(0,0,0,.2)", 8)}</g>`;
    s += thigh(-1) + thigh(1) + line("M0 -370 V1370", "rgba(0,0,0,.3)", 6);
    /* the cloth hem of the table over the knees (we look down from his chair: the table edge on top), soft shade under it */
    s += `<linearGradient id="lapSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>`;
    s += rect(-3000, -420, 6000, 520, "url(#lapSh)");
    /* the hanging tablecloth across the top: cream linen, a scalloped hem with soft folds (we look down past the table edge) */
    let hd = "M-3000 -3000 H3000 V-392"; for (let x = 3000; x > -3000; x -= 150) hd += ` Q${x - 75} -372 ${x - 150} -392`;
    s += path(hd + "Z", "#ECE3D0") + [-600, -300, 0, 300, 600].map((x) => line(`M${x} -900 V-396`, "rgba(0,0,0,.07)", 18)).join("");
    s += rect(-3000, -404, 6000, 14, "rgba(0,0,0,.07)");
    s += `<g id="lapBz">${buzzL("bzL1", 2.2)}</g>`;
    makeSet("lap", [{ Z: 1000, html: svgAt(-3000, -3000, 6000, 6000, s) }]);
  }

  /* ---------------------------------------------------------------- SOFA (Senad's room, sitting up) ---------------------------------------------------------------- */
  const SX = 0;
  function sofaSet() {
    let w = rect(-4200, -3000, 8400, 4600, "#E7DCCB");
    /* window (daylight), a poster, a shelf with plants + a speaker, a floor lamp; the TV on a low cabinet showing a football game */
    w += `<path fill-rule="evenodd" d="M246 -330 H636 V230 H246Z M266 -310 V210 H616 V-310Z" fill="#FBF3DF"/>` + rect(266, -310, 350, 520, "#A9D8EC") + circ(560, -240, 30, "#FBE7B8") + path("M266 120 Q380 60 470 110 Q540 70 616 100 V210 H266Z", "#7FB07A") + rect(436, -310, 10, 520, "#FBF3DF");
    w += rect(-560, -290, 190, 250, "#2F6F8F", 8) + circ(-465, -190, 54, "#E8C93A") + path("M-540 -70 L-465 -150 L-390 -70Z", "#E8473F");
    w += rect(-300, -150, 220, 14, "#8A5A34", 5) + rect(-280, -196, 40, 46, "#2B2B33", 8) + circ(-260, -176, 10, "#555") + path("M-200 -150 L-194 -196 L-166 -196 L-160 -150Z", "#C8573B") + circ(-180, -214, 24, "#5E9C5A");
    let fl = planks(440, 1800, 600, { tones: ["#B98352", "#AE784A", "#C08A58", "#A87244"], ln: "#94633A" });
    fl += ell(0, 690, 560, 70, "#C9725A") + ell(0, 690, 500, 58, "#D88A70");
    /* the TV on its cabinet, left (Z 1200): the game picture: a pitch with a ball moving on a smooth path (never resets) */
    const tv = `${rect(-760, 330, 420, 150, "#6E4328", 10)}${rect(-750, 344, 190, 120, "#5E3A22", 6)}${rect(-550, 344, 190, 120, "#5E3A22", 6)}${rect(-700, 300, 90, 26, "#2B2B33", 6)}${rect(-776, 40, 452, 270, "#1C1C1E", 12)}<g><clipPath id="tvC"><rect x="-762" y="54" width="424" height="242"/></clipPath><g clip-path="url(#tvC)">${rect(-762, 54, 424, 242, "#3E9B4F")}${[0, 1, 2, 3, 4, 5].map((i) => rect(-762 + i * 72, 54, 36, 242, "rgba(255,255,255,.07)")).join("")}${line("M-550 54 V296", "#FFFFFF", 4)}${circ(-550, 175, 44, "none", 'stroke="#FFFFFF" stroke-width="4"')}${rect(-762, 120, 40, 110, "none", 0, 'stroke="#FFFFFF" stroke-width="4"')}${rect(-378, 120, 40, 110, "none", 0, 'stroke="#FFFFFF" stroke-width="4"')}<g id="tvP">${[[-640, 140, "#E8473F"], [-600, 220, "#E8473F"], [-480, 150, "#2F6F8F"], [-450, 240, "#2F6F8F"]].map(([x, y, col], i) => `<g id="tvP${i}">${circ(x, y, 11, col)}</g>`).join("")}</g><g id="tvB">${circ(-550, 175, 7, "#FFFFFF")}</g>${rect(-762, 54, 120, 24, "rgba(0,0,0,.45)")}<text x="-752" y="72" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#fff">1 : 1  67'</text></g></g>`;
    /* v2 (orchestrator): OVER HIS RIGHT SHOULDER (ne-dodje-b's #mpov): the room in front of him (the TV with the game, the shelf,
       the window), the back of his head + the hood + his shoulder in front; the phone in the proven rig (#rigS, lib/film.js).
       Drawn in screen units at the sofa camera (cam(0, 0, 1)); each layer is scaled back to its depth so the push + the whips
       still give parallax. */
    const scr = (Zl, body) => { const k = 1000 / Zl; return svgAt(-8000, -8000, 16000, 16000, `<g transform="translate(${f1(-540 / k)} ${f1(-960 / k)}) scale(${(1 / k).toFixed(4)})">${body}</g>`); };
    let room = rect(-1600, -1200, 4300, 2000, "#E7DCCB") + rect(-1600, 790, 4300, 2600, "#B98352");
    for (let i = -12; i < 26; i++) room += line(`M${i * 120} 790 L${540 + (i * 120 - 540) * 2.4} 3400`, "#94633A", 3);
    room += rect(-1600, 790, 4300, 14, "rgba(80,45,20,.22)") + ell(560, 1180, 560, 120, "#C9725A") + ell(560, 1180, 500, 100, "#D88A70");
    room += `<path fill-rule="evenodd" d="M-40 120 H360 V700 H-40Z M-20 140 V680 H340 V140Z" fill="#FBF3DF"/>` + rect(-20, 140, 360, 540, "#A9D8EC") + circ(280, 210, 30, "#FBE7B8") + path("M-20 560 Q100 500 190 550 Q260 510 340 540 V680 H-20Z", "#7FB07A") + rect(150, 140, 10, 540, "#FBF3DF");
    room += rect(620, 80, 300, 14, "#8A5A34", 5) + rect(650, 34, 40, 46, "#2B2B33", 8) + circ(670, 54, 10, "#555") + path("M740 80 L746 34 L774 34 L780 80Z", "#C8573B") + circ(760, 16, 24, "#5E9C5A") + rect(830, 40, 60, 40, "#2F6F8F", 4);
    room += rect(960, 120, 220, 300, "#2F6F8F", 8) + circ(1060, 230, 54, "#E8C93A") + path("M980 400 L1060 320 L1140 400Z", "#E8473F");
    const tvS = `<g transform="translate(${f1(560 + 776 * 1.02)} ${f1(240 - 40 * 1.02)}) scale(1.02)">${tv}</g>`;
    /* his back: the head (hair, the right ear, the glasses' arm), the bunched hood at the nape, the left shoulder sloping off the
       left edge, the right shoulder big in the bottom-right corner (nearest the camera) */
    const se = LOOK.senad, hc = se.hairC, sk = se.skin, hd = se.shirt, hdD = "#55397E";
    const man = `${path("M-260 760 Q-120 560 120 540 L260 540 Q330 600 300 760 L240 2100 L-260 2100Z", hd)}${path("M60 520 Q190 470 320 530 Q330 600 280 640 Q190 600 90 630 Q40 590 60 520Z", hdD)}
      <g id="snHead">${rect(140, 420, 110, 130, sk, 40)}${ell(190, 320, 140, 156, hc)}${ell(332, 352, 22, 32, sk)}${ell(334, 352, 11, 18, "#E2B08A")}${path("M80 230 Q190 150 300 230", "none", `stroke="rgba(255,255,255,.12)" stroke-width="16" stroke-linecap="round"`)}${line("M318 326 L356 316", "#2B2B33", 7)}</g>
      ${path("M760 2100 Q760 1700 920 1620 Q1040 1570 1180 1600 L1180 2100Z", hdD)}`;
    makeSet("sofa", [
      { Z: 1500, html: scr(1500, room) },
      { Z: 1350, html: scr(1350, tvS) },
      { Z: 700, html: scr(700, man) },
    ]);
  }

  /* ---------------------------------------------------------------- TABLE (second date, straight down) ---------------------------------------------------------------- */
  const TABPH = [0, 60];
  function tableSet() {
    let s = rect(-3000, -3000, 6000, 6000, "#6B4429");
    for (let y = -3000; y < 3000; y += 190) s += rect(-3000, y, 6000, 5, "rgba(40,20,8,.3)") + line(`M-3000 ${y + 60} Q0 ${y + 90} 3000 ${y + 50} M-3000 ${y + 130} Q0 ${y + 110} 3000 ${y + 140}`, "rgba(40,20,8,.12)", 4);
    /* from above: two lemonades (yellow discs, lemon wheel, straw), the candle in its glass, a plate with tufahija, two napkins */
    const lem = (x, y) => `${circ(x, y, 86, "rgba(255,255,255,.35)")}${circ(x, y, 74, "#F4DB6E")}${circ(x + 26, y - 20, 30, "#E8C93A")}${circ(x + 26, y - 20, 22, "#F6E7A0")}${line(`M${x + 26} ${y - 40} V${y} M${x + 6} ${y - 20} H${x + 46}`, "#E8C93A", 3)}${circ(x - 22, y + 18, 9, "#E8473F")}`;
    s += lem(-390, -470) + lem(400, -330);
    s += `<g transform="translate(360 520)">${circ(0, 0, 66, "rgba(255,255,255,.4)")}${circ(0, 0, 52, "#FBF6EA")}${circ(0, 0, 6, INK)}<g id="flameT">${path("M0 -30 Q16 -6 0 10 Q-16 -6 0 -30Z", "#F6C04A")}${path("M0 -16 Q7 -4 0 4 Q-7 -4 0 -16Z", "#FBE7B8")}</g></g>`;
    s += `<g transform="translate(-400 480)">${circ(0, 0, 120, "#FBF8F0")}${circ(0, 0, 96, "#ECE5D8")}${circ(0, 0, 58, "#E8D7A6")}${circ(0, 0, 30, "#FFFFFF")}${circ(-8, -6, 7, "#9A6A3A")}${circ(10, 4, 7, "#9A6A3A")}</g>`;
    s += rect(-560, -60, 130, 150, "#E9E1D3", 8) + rect(440, 120, 120, 150, "#E9E1D3", 8);
    makeSet("table", [{ Z: 1000, html: svgAt(-3000, -3000, 6000, 6000, s) }]);
  }

  /* ================= who is where (pure functions of t) ================= */
  const EVE = (t) => t >= c.cafe2;
  const RIGK = (t) => inW(t, c.lift - 0.02, c.decl + 0.2);       // the screen rig holds his phone (lib/film.js)
  /* the lap phone: vibrating on each buzz (0.42 s), weaker under his palm */
  const BUZZ = () => [[c.b1, 1], [c.bz2a, 1], [c.bz2b, 0.85], [c.bz3, 1], [c.m2, 0.6]];
  const buzzAmp = (t) => { let a = 0; for (const [t0, g] of BUZZ()) if (inW(t, t0, t0 + 0.42)) a = Math.max(a, g); return a; };
  const ringAmp = (t) => (inW(t, c.ring, c.lift) ? (Math.floor((t - c.ring) / 0.755) % 2 === 0 || ((t - c.ring) % 0.755) < 0.5 ? 1 : 0) : 0);

  function poseCafe(t) {
    const eve = EVE(t);
    show("vDay", !eve); show("vEve", eve); show("tDay", !eve); show("tEve", eve);
    /* the buzz under the table: the cloth + the cups jiggle, the buzz lines at his knees; the ring: bigger + longer */
    const bz = Math.max(buzzAmp(t) * (t < c.lap1 + 0.1 ? 1 : 0), ringAmp(t) * 1.4);
    const jig = bz ? Math.sin(t * 95) * bz : 0;
    setA("cloth", "transform", `translate(${f1(2.5 * jig)} 0)`);
    setA("cupL", "transform", `translate(${f1(LX + 62 + 1.2 * jig)} ${TT + 16})`); setA("cupK", "transform", `translate(${f1(KX - 62 - 1.5 * jig)} ${TT + 16})`);
    show("bzT", bz > 0 && Math.floor(t / 0.07) % 2 === 0); place("bzT", [KX + 30, TC - 34], 0, f1(0.9 + 0.25 * bz));
    /* the candle flame: a gentle sway (the room light never changes) */
    setA("flame", "transform", `rotate(${f1(4 * Math.sin(t * 7))} 0 -50)`);
    /* evening: the phone face up on the table lights up (a soft screen line) each time a card lands */
    if (eve) { let lit = 0; for (const tc of c.cards) if (inW(t, tc, tc + 0.6)) lit = Math.max(lit, 1 - (t - tc) / 0.6); setA("tPhL", "opacity", f1(0.25 + 0.75 * lit)); }

    /* ---- Lejla ---- */
    const ln = E(c.lean - 0.05, c.lean + 0.25, t) * (1 - E(c.ring, c.ring + 0.2, t));
    const nodK = inW(t, c.nod, c.turn) ? Math.sin((t - c.nod) * 9) * Math.exp(-(t - c.nod) * 1.2) : 0;
    const Lst = { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "smile", look: 5, lookY: 0, head: 2 + 1.5 * Math.sin(t * 2.3), bob: 1.2 * Math.sin(t * 1.9), blink: blink(t, 0.5), lean: 0, x: 0 };
    if (!eve) {
      if (t < c.b1 - 0.6) Object.assign(Lst, { mood: "grin", head: 3 + 3 * Math.sin(t * 4) });
      else if (t < c.lean) Object.assign(Lst, { mood: "bored", look: 4, lookY: -2, head: -4 + 2 * Math.sin(t * 3) });
      else if (t < c.ring) Object.assign(Lst, { mood: "smile", head: 7 * ln, lean: 6 * ln, x: 14 * ln, look: 6 });
      else if (t < c.lift) Object.assign(Lst, { mood: "surprised", look: 5, lookY: 5, head: 2, blink: 0 });
      else if (t < c.nod) Object.assign(Lst, { mood: "surprised", look: 6, lookY: 2, head: 1 });
      else Object.assign(Lst, { mood: "surprised", look: 6, lookY: 0, headY: 7 * nodK, head: 2 });
    } else Object.assign(Lst, { mood: inW(t, c.two3, c.k2) ? "happy" : "smile", look: 6, head: 4 + 2 * Math.sin(t * 2), lean: 3, x: 6 });
    P2.pose(byId("lej"), Lst);
    const LA = shoulder(LX, GY, 1, Lst, 0), LB = shoulder(LX, GY, 1, Lst, 1);
    const cupLift = !eve && inW(t, 0.4, c.b1 - 0.7) ? Math.sin(Math.PI * E(0.4, c.b1 - 0.7, t, lin)) : 0;
    drawArm("lL", LA, [LX - 84, TT + 20], 0, { need: 112, sleeve: -0.55 });
    drawArm("lR", LB, eve ? [LX + 70, TT + 16] : [LX + 62 + 4 * cupLift, TT + 10 - 50 * cupLift], 1, { need: 112, sleeve: -0.55 });
    if (!eve) setA("cupL", "transform", `translate(${f1(LX + 62 + 1.2 * jig + 6 * cupLift)} ${f1(TT + 16 - 46 * cupLift)})`);

    /* ---- Kenan: the face mapped to each beat ---- */
    const K = { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "smile", look: -5, lookY: 0, head: -2 + 1.2 * Math.sin(t * 1.7), bob: 1.2 * Math.sin(t * 2.1 + 1), blink: blink(t, 2.4), wide: 1 };
    let under = false, sw = 0;
    if (!eve) {
      if (t < c.b1) {}                                                                                    // listening, warm
      else if (t < c.lap1) Object.assign(K, { mood: "smile", wide: 1.1, head: -2, bob: 0, blink: 0 });   // match 1: frozen, a tiny smile
      else if (t < c.lap2) { const dn = t < c.p2 + 0.42; Object.assign(K, { mood: dn ? "flat" : "smile", look: dn ? -1 : -5, lookY: dn ? 6 : 0, head: dn ? 3 : -2, blink: 0 }); under = true; }   // match 2: eyes down to the lap and back
      else if (t < c.two2) { const us = E(c.us, c.us + 0.18, t); sw = E(c.sweat, c.sweat + 0.9, t, lin);   // match 3: the sweat drop, then he looks to us
        Object.assign(K, { mood: "fear", look: lerp(-5, 0, us), lookY: 0, head: lerp(-2, 3, us), blink: 0, sweat: sw }); under = true; }
      else if (t < c.ring) Object.assign(K, { mood: "flat", look: -5, head: -1, blink: 0 });
      else if (t < c.lift) { Object.assign(K, { mood: "fear", wide: 1.15, look: 1, lookY: 6, head: 4, blink: 0 }); under = true; }
      else if (t < c.k1) Object.assign(K, { mood: "dead", look: 0, lookY: 6, head: 3 });
      else if (t < c.nod) Object.assign(K, { mood: "flat", look: -5, lookY: 0, head: 0, blink: 0, bob: 0 });   // "...IT." dead straight
      else Object.assign(K, { mood: "flat", look: -5, lookY: 0, head: 0 });
    } else {
      if (t < c.k2) Object.assign(K, { mood: "smile", look: -5 });
      else { const gl = E(c.glance, c.glance + 0.16, t); Object.assign(K, { mood: "smirk", look: lerp(-2, 0, gl), lookY: lerp(0, 6, gl), head: -3 + 3 * gl }); }   // ★ the cool look; a glance down at the phone
    }
    P2.pose(byId("ken"), K);
    const KA = shoulder(KX, GY, 1, K, 0), KB = shoulder(KX, GY, 1, K, 1), rig = RIGK(t);
    drawArm("kL", KA, eve ? [KX - 86, TT + 20] : [KX - 80, TT + 18], 0, { need: 112, sleeve: 0.82, off: rig });
    drawArm("kR", KB, [KX + 88, TT + 22], 1, { need: 112, sleeve: 0.82, off: rig || under });
    drawArm("kRu", KB, [KX + 70, TC + 20], 1, { need: 112, sleeve: 0.82, off: rig || !under, down: true });

    /* ---- the patrons + the waiter: chatting; at the ring they all turn to our table; the waiter freezes mid-pour ---- */
    const rg = !eve && t >= c.turnH, tq = E(c.turnH, c.turnH + 0.2, t);
    const pp = (id, x, ph, lookAt, base) => P2.pose(byId(id), { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: rg ? "surprised" : base, look: rg ? lerp(base === "grin" ? 4 : -4, lookAt, tq) : (Math.sin(t * 0.8 + ph) > 0 ? 4 : -4), lookY: 0, head: rg ? lookAt * 0.8 * tq : 2 * Math.sin(t * 1.3 + ph), bob: 1 * Math.sin(t * 2 + ph), blink: rg ? 0 : blink(t, ph) });
    pp("pA", 0, 0.3, 6, "smile"); pp("pB", 0, 1.1, 5, "grin"); pp("pC", 0, 2.2, -6, "smile");
    show("pAq", 0);
    const wOn = !eve, W0 = PT.rx - 120;
    P2.pose(byId("wtr"), { on: wOn, noL: 1, noR: 1, mood: rg ? "fear" : "smile", look: rg ? -6 : 5, lookY: rg ? 0 : 5, head: rg ? -6 * tq : 2, bob: rg ? 0 : 1 * Math.sin(t * 2), blink: rg ? 0 : blink(t, 1.9) });
    const WA = shoulder(W0, GY, 1, {}, 0), WB = shoulder(W0, GY, 1, {}, 1), HAND = [W0 + 70, TT - 110];
    drawArm("wL", WA, [W0 - 30, GY - 210], 0, { need: 120, sleeve: -0.6, off: !wOn });
    drawArm("wR", WB, HAND, 1, { need: 120, sleeve: -0.6, off: !wOn });
    show("dz", wOn); setA("dz", "transform", `translate(${HAND[0]} ${HAND[1]}) rotate(${wOn ? 28 : 0})`);
    /* the stream: from the spout into Tarik's cup; after the freeze it keeps running and the saucer floods (a small spill) */
    const spout = [HAND[0] + 46 * Math.cos(0.49) - (-30) * Math.sin(0.49) - 8, HAND[1] + 46 * Math.sin(0.49) + (-30) * Math.cos(0.49) + 22], cupT = [PT.rx + 40, TT - 16];
    setA("pour", "d", wOn ? `M${f1(spout[0])} ${f1(spout[1])} Q${f1(spout[0] + 6)} ${f1((spout[1] + cupT[1]) / 2)} ${f1(cupT[0])} ${f1(cupT[1])}` : "M0 0");
    setA("spill", "opacity", wOn && rg ? f1(E(c.turnH + 0.2, c.turnH + 1.0, t, lin)) : 0);
    setA("spill", "transform", `scale(${f1(0.5 + 0.8 * E(c.turnH + 0.2, c.turnH + 1.2, t, lin))} 1)`);
  }

  /* the LAP: the palm (in the rig, lib/film.js draws the hand SVG), the phone flip and the vibration are posed here */
  function poseLap(t) {
    const a = buzzAmp(t);
    show("bzL1", a > 0.5 && Math.floor(t / 0.07) % 2 === 0); place("bzL1", [LAPPH[0], LAPPH[1]], 0, 1);
  }
  function poseSofa(t) {
    const nod = inW(t, c.done, c.done + 0.5) ? Math.sin(Math.PI * (t - c.done) / 0.5) : 0;
    setA("snHead", "transform", `translate(${f1(2 * Math.sin(t * 1.4))} ${f1(1.5 * Math.sin(t * 2) + 10 * nod)}) rotate(${f1(-1 + 1.2 * Math.sin(t * 1.1) - 3 * nod)} 190 480)`);
    /* the game on the TV: the ball + the players on smooth continuous paths (no loop reset) */
    setA("tvB", "transform", `translate(${f1(150 * Math.sin(t * 1.3))} ${f1(60 * Math.sin(t * 2.1 + 0.5))})`);
    for (let i = 0; i < 4; i++) setA(`tvP${i}`, "transform", `translate(${f1(30 * Math.sin(t * 1.1 + i))} ${f1(18 * Math.sin(t * 1.7 + 2 * i))})`);
  }
  function poseTable(t) { setA("flameT", "transform", `rotate(${f1(5 * Math.sin(t * 7))} 0 10)`); }

  /* ================= the camera ================= */
  const SH = {
    two: cam(0, 400, 2.6), two2: cam(4, 396, 2.75),
    lf: cam(LX + 20, 372, 3.3), kf: cam(KX + 6, 352, 4.3), kf2: cam(KX + 4, 348, 4.5),
    wide: cam(0, 392, 1.85),
    lift: cam(KX - 10, 470, 2.9), kfU: cam(KX, 424, 3.8),
    lap0: cam(LAPPH[0], LAPPH[1] - 136, 1.4), lap1: cam(LAPPH[0], LAPPH[1] - 132, 1.45), lap2: cam(LAPPH[0], LAPPH[1] - 130, 1.42), lap3: cam(LAPPH[0], LAPPH[1] - 128, 1.48),
    sofa0: cam(0, 0, 1), sofa1: cam(-4, -4, 1.03),
    tab0: cam(TABPH[0], TABPH[1] - 50, 1.36), tab1: cam(TABPH[0], TABPH[1] - 56, 1.46), tab2: cam(TABPH[0], TABPH[1] - 50, 1.45), tab3: cam(TABPH[0], TABPH[1] - 58, 1.56),
  };
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.26, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    let C0, s = "cafe";
    if (t < c.lap1) { C0 = W(W(mixC(SH.two, SH.two2, E(0, c.lp, t, lin)), SH.lf, c.lp, 0.3), SH.kf, c.p1, 0.22, eo); C0 = jolt(C0, t, c.b1, 0.8, 0.3); }
    else if (t < c.p2) { s = "lap"; C0 = mixC(SH.lap0, SH.lap1, sm(c.lap1, c.p2, t)); }
    else if (t < c.lap2) C0 = mixC(SH.kf, SH.kf2, sm(c.p2, c.lap2, t));
    else if (t < c.p3) { s = "lap"; C0 = mixC(SH.lap2, SH.lap3, sm(c.lap2, c.p3, t)); }
    else if (t < c.ring) C0 = W(mixC(SH.kf, SH.kf2, sm(c.p3, c.two2, t)), SH.two, c.two2, 0.3);
    else if (t < c.lift) { C0 = W(SH.two, SH.wide, c.ring + 0.04, 0.34, eo); C0 = jolt(C0, t, c.ring, 1.2, 0.35); }
    else if (t < c.k1) C0 = W(SH.wide, SH.lift, c.lift, 0.3);
    else if (t < c.nod) C0 = W(SH.lift, SH.kfU, c.k1, 0.24, eo);
    else if (t < c.turn) C0 = W(SH.kfU, SH.two, c.nod, 0.3);
    else if (t < c.cafe2) { s = "sofa"; C0 = mixC(SH.sofa0, SH.sofa1, sm(c.turn, c.cafe2, t)); }
    else if (t < c.two3) { s = "table"; C0 = mixC(SH.tab0, SH.tab1, sm(c.cafe2, c.two3, t)); }
    else if (t < c.top2) C0 = W(mixC(SH.two, SH.two2, sm(c.two3, c.k2, t)), SH.kf, c.k2, 0.24, eo);
    else { s = "table"; C0 = mixC(SH.tab2, SH.tab3, sm(c.top2, DUR, t)); }
    /* the whips: out fast one way, in from the other (x, or y for the drops to the lap / the table); the set changes inside them */
    const WHIPS = [[c.lap1, 0, 1], [c.p2, 0, -1], [c.lap2, 0, 1], [c.p3, 0, -1], [c.turn, 1, 0], [c.cafe2, -1, 0], [c.two3, 1, 0], [c.top2, 0, 1]];
    for (const [w, dx, dy] of WHIPS) {
      const o = clamp((t - (w - WH)) / WH), i = 1 - clamp((t - w) / WH), sc = 1000 / Math.max(300, 1000 - C0.z) / 2.2;
      if (t < w && o > 0) C0 = Object.assign({}, C0, { x: C0.x + dx * 300 * o * o * o * sc, y: C0.y + dy * 420 * o * o * o * sc });
      if (t >= w && i > 0) C0 = Object.assign({}, C0, { x: C0.x - dx * 300 * i * i * i * sc, y: C0.y - dy * 420 * i * i * i * sc });
    }
    return { s, C: drift(C0, t, s === "lap" || s === "table" ? 0.2 : 0.35) };
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    cafeSet(); lapSet(); sofaSet(); tableSet();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = () => [[c.cta - 0.3, DUR]];
  const POSE = { cafe: poseCafe, lap: poseLap, sofa: poseSofa, table: poseTable };
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + (C0.oy || 0) + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function placeRig(id, on, P, Zl, C0, pk) {
    const rig = byId(id); if (!rig) return;
    if (rig.__on !== on) { rig.style.visibility = on ? "visible" : "hidden"; rig.style.display = on ? "block" : "none"; rig.__on = on; }
    if (!on) return;
    const [x, y] = proj(Zl, P[0], P[1], C0), sc = (1000 / (Zl - C0.z)) * pk;
    const tr = `translate(${(x - 540).toFixed(2)}px,${(y - 960).toFixed(2)}px) rotate(${C0.r.toFixed(3)}deg) scale(${sc.toFixed(5)})`;
    if (rig.__tr !== tr) { rig.style.transform = tr; rig.__tr = tr; }
  }
  /* the LAP rig (v2: no hand): the phone buzzes and creeps on his thigh by itself (a small slide + turn per buzz); on l3 the
     strong buzz hops it over face up (the flip: face down → face up, a little lift) */
  const SLIDE = () => [[c.bz2a, 14, 10, 3], [c.bz2b, 10, 8, 2.5], [c.bz3, 8, -12, -2]];
  function lapSlide(t) { let x = 0, y = 0, r = 0; for (const [t0, dx, dy, dr] of SLIDE()) { const q = E(t0, t0 + 0.42, t, lin); x += dx * q; y += dy * q; r += dr * q; } return [x, y, r]; }
  function poseLapRig(t) {
    const fu = E(c.flip, c.flip + 0.24, t, lin), face = fu >= 0.5, sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * fu))), lift = Math.sin(Math.PI * fu);
    const r = lapSlide(t)[2];
    const tr = `rotate(${r.toFixed(2)}deg) scale(${(sx * (1 + 0.08 * lift)).toFixed(3)}, ${(1 + 0.08 * lift).toFixed(3)})`, w = byId("phLw");
    if (w && w.__tr !== tr) { w.style.transform = tr; w.__tr = tr; }
    const b = byId("phLb"), f = byId("phLf"); if (b) b.style.visibility = face ? "hidden" : "visible"; if (f) f.style.visibility = face ? "visible" : "hidden";
  }
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const Zl = L.zf ? L.zf(t) : L.Z; const vis = Zl - C0.z >= 110 && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t);
    /* the lap phone vibrates on its buzzes (less under the palm) */
    const a = buzzAmp(t), jx = a ? 5 * a * Math.sin(t * 110) : 0, jy = a ? 2 * a * Math.cos(t * 83) : 0;
    const sl = lapSlide(t); placeRig("rigL", sh.s === "lap", [LAPPH[0] + jx + sl[0], LAPPH[1] + jy + sl[1]], 1000, C0, 1);
    if (sh.s === "lap") poseLapRig(t);
    placeRig("rigT", sh.s === "table", TABPH, 1000, C0, 1);
    bubbleAt(t, C0, sh.s);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP().some(([a0, b0]) => t >= a0 && t < b0), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; dialogue only ================= */
  const HEAD = {
    lejla: (t, s) => (s === "cafe" ? { Zl: 1000, x: LX + (t >= c.lean && t < c.ring ? 14 : 0), y: GY - 432 + SIT + 40 } : { screen: [150, -60] }),
    kenan: (t, s) => (s === "cafe" ? { Zl: 1000, x: KX, y: GY - 432 + SIT + 40 } : { screen: [760, 1400] }),
  };
  const headScreen = (who, t, C0, s) => { const h = HEAD[who](t, s); return h.screen || proj(h.Zl, h.x, h.y, C0); };
  const g = 0.06;
  const BUBS = [
    { who: "lejla", a: 0, b: c.lap1 - g, lines: ["Moj bivši je bio frizer.", "Nikad nije imao vremena."], at: 1.0 },
    { who: "lejla", a: LS("l2") - 0.05, b: LE("l2") + 0.12, lines: ["Telefon mu", "non stop zvoni."], at: LS("l2") + 0.4 },
    { who: "lejla", a: LS("l3") - 0.05, b: LE("l3") + 0.12, lines: ["Sve poruke:", "„jesi slobodan?“"], at: c.lap2 + 0.3 },
    { who: "lejla", a: LS("l4") - 0.05, b: c.ring + 0.1, lines: ["A čime se", "ti baviš?"], at: c.two2 + 0.3 },
    { who: "kenan", a: LS("k1") - 0.05, b: c.nod + 0.25, lines: ["…IT."], at: LS("k1") + 0.2 },
    { who: "lejla", a: LS("l5") - 0.05, b: c.k2 - g, lines: ["Ti si jedini kojem", "telefon ne zvoni."], at: LS("l5") + 0.4 },
    { who: "kenan", a: LS("k2") - 0.05, b: c.cta - 0.02, lines: ["Ne zvoni.", "Samo zarađuje."], at: LS("k2") + 0.3 },
  ];
  const BF = 58, BLH = 68, BPX = 40, BPY = 22, TMIN = 206, GAP = 40, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1, 2].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => Fit.w(ln, "Plus Jakarta Sans|800", BF, -0.5))) * 1.03; const H = H_OF(B.lines.length);
      const sh = shot(B.at); B.Bm = headScreen(B.who, B.at, sh.C, sh.s)[1] - GAP;
      if (sh.s !== "cafe") B.Bm = TMIN + H;
      B.Bm = clamp(B.Bm, TMIN + H, 760); B.Tp = B.Bm - H; B.H = H; B.Bc = B.Bm; }
  }
  let bubLast = "";
  function bubbleAt(t, C0, s) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B || t >= c.cta) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    /* off the café (the lap / the table) the bubble sits at the top of the safe zone, clear of the phone */
    B.Bm = s === "cafe" ? B.Bc : TMIN + B.H; B.Tp = B.Bm - B.H;
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2;
    const [hx, hy] = headScreen(B.who, t, C0, s), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = hy < B.Tp ? -46 : Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len), tx = bx + dx * m, ty = (dy < 0 ? B.Tp : B.Bm) + dy * m;
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1, 2].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 235" width="360" height="470"><rect x="-10" y="10" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.kenanApp, "#F4E2BE"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, proj, dbg: () => ({ BUBS }) };
  build();
})();
