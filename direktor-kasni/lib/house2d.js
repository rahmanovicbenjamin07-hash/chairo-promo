/* lib/house2d.js: "Direktor kasni", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, a multiplane camera, people from
   lib/people2d.js, centred speech bubbles instead of mouths). NEW here: one building cut open like a doll's house (shop, dentist, accountants, firm), one continuous set; the camera rides the lift.
   Seek-safe: renderAt(t) is a pure function of t. GENERATED from build_parts/ by build_parts/assemble.py. */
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
  /* a damped spring kick that starts at t0 */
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

  /* ================= layers + sets ================= */
  const SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on, scr: ly.scr }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }

  /* the wall clock face; the hands are posed */
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * 30; s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`; }
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };
  const LEATHER = "#2F6F73", LEATH2 = "#255B5F";
  function chairBack(a = LEATHER, b = LEATH2) {
    return rect(-56, 330, 112, 60, a, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, a, 44) + rect(-128, 398, 256, 174, b, 32);
  }
  function chairFront(a = LEATHER, b = LEATH2) {
    let s = rect(-160, 564, 320, 50, a, 22) + rect(-160, 596, 320, 18, b, 8);
    s += rect(-194, 492, 46, 106, a, 18) + rect(148, 492, 46, 106, a, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    return s + `<g class="shoes">` + [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, "#2E4468", 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("") + "</g>" + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  }
  /* ================= the people ================= */
  const GIN = "#B4552A", GIND = "#8C3F1C", GREY = "#B7B2AA", GREYD = "#8D8880";
  const LOOK = {
    adi0: { shirt: "#F4F1E8", sleeve: "#DDD8CA", hair: "shagB", hairC: GIN, skin: S.a, pants: "#2F3A56", browC: GIND, browW: 6, belt: false },
    adi: { shirt: "#F4F1E8", sleeve: "#DDD8CA", hair: "fade", hairC: GIN, skin: S.a, pants: "#2F3A56", browC: GIND, browW: 6, belt: false },
    dir: { shirt: "#2E4468", sleeve: "#263956", top: "office", acc2: "#8E3B46", hair: "halfcurl", hairC: GREY, stache: GREYD, glasses: 1, skin: S.b, pants: "#2E4468", browC: GREYD, browW: 8, belt: false },
    selma: { shirt: "#E8735A", sleeve: "#D4624A", top: "tee", hair: "mbun", hairC: "#3A2A22", lashes: 1, lipC: "#B4453F", earrings: "#E7C266", apron: "#2F3A46", skin: S.b, pants: "#33405C", browC: "#3A2A22", browW: 4, belt: false },
    sek: { shirt: "#3F8F7B", sleeve: "#357A69", top: "cardigan", hair: "bun", hairC: "#5A3A28", glasses: 1, lashes: 1, lipC: "#B4453F", skin: S.a, pants: "#33405C", browC: "#5A3A28", browW: 4, belt: false },
    pac: { shirt: "#E7B04A", top: "tee", hair: "short", hairC: "#4A3222", skin: S.a, pants: "#5B6B7A", belt: false },
    zub: { shirt: "#FFFFFF", sleeve: "#E6E9EA", top: "tee", hair: "dome", hairC: "#6B5B50", glasses: 1, skin: S.b, pants: "#FFFFFF", browC: "#6B5B50", belt: false },
    knj1: { shirt: "#8C6BB0", top: "sweater", acc2: "#F2EFE6", hair: "dome", hairC: "#6B5B50", skin: S.a, pants: "#33405C", browC: "#6B5B50", belt: false },
    knj2: { shirt: "#D9A441", sleeve: "#C39035", top: "tee", hair: "lady", hairC: "#3A2A22", lashes: 1, lipC: "#B4453F", skin: S.b, pants: "#33405C", browC: "#3A2A22", browW: 4, belt: false },
  };
  const HF = 680, F = (n) => -n * HF, CX = 40, CHY = -684, SITY = -44, SX = 222, RX0 = -440, RX1 = 430, LX = 543, TOP = 208, SIT = 70;
  const F3 = F(3), SKX = -292, PLX = -92, DRX = 296;
  const armP = (id, L, w = 27) => zArm(id, L.sleeve || L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#2F3A46" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#2F3A46" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const combG = (id) => `<g id="${id}">${rect(-40, -9, 80, 9, "#E7C266", 3)}${Array.from({ length: 10 }, (_, i) => rect(-38 + i * 8, -2, 4, 16, "#E7C266", 1.5)).join("")}</g>`;
  const CREAMW = "#FBF3E3", BRICK = "#C4533B", BRICKD = "#A9432E";

  /* one room's back wall, from the slab below to the slab above */
  function room(n, wall, dado, deco) { const y = F(n); return rect(RX0 - 30, y - HF + 40, RX1 - RX0 + 60, HF + 6, wall) + rect(RX0 - 30, y - 150, RX1 - RX0 + 60, 196, dado) + rect(RX0 - 30, y - 160, RX1 - RX0 + 60, 14, "#FBF3E3") + `<g transform="translate(0 ${y})">${deco}</g>`; }
  const bottles = (x, y, cols) => cols.map((f, i) => rect(x + i * 30, y - [40, 54, 34, 48, 44][i % 5], 21, [40, 54, 34, 48, 44][i % 5], f, 5) + rect(x + 5 + i * 30, y - [40, 54, 34, 48, 44][i % 5] - 9, 11, 10, "#2F3A46", 2)).join("");
  function backWalls() {
    const shop = rect(-76, -470, 232, 290, GOLD, 24) + rect(-62, -456, 204, 262, "#EAF6F6", 14) + path("M-40 -240 L70 -448 H112 L-10 -210Z", "rgba(255,255,255,.65)") + rect(-330, -330, 150, 12, WOOD, 4) + bottles(-320, -330, ["#E5674B", "#F2EFE6", "#2F8F8A", "#E7C266"]) + clockG("hc", 340, -470, 50) + rect(-330, -540, 84, 110, "#F4F1E8", 8) + line("M-314 -510 H-262 M-314 -486 H-262 M-314 -462 H-280", "#D9A441", 7);
    const zub = rect(-330, -460, 150, 190, "#FFFFFF", 12) + path("M-290 -420 Q-255 -440 -220 -420 Q-205 -380 -228 -320 Q-238 -300 -246 -340 Q-255 -366 -264 -340 Q-272 -300 -282 -320 Q-305 -380 -290 -420Z", "#BFE0E6") + rect(230, -440, 150, 14, "#7FA9B8", 4) + bottles(240, -440, ["#FFFFFF", "#7FC4E0", "#FFFFFF", "#E5674B"]) + rect(150, -520, 14, 190, "#AEB6BC", 6) + path("M100 -350 Q157 -400 214 -350Z", "#F2EFE6");
    const knj = [0, 1, 2].map((r) => rect(-400, -300 - r * 90, 340, 10, WOODD, 3) + Array.from({ length: 13 }, (_, i) => rect(-394 + i * 26, -368 - r * 90 + (i * 7 + r * 5) % 12, 21, 68 - (i * 7 + r * 5) % 12, ["#C4533B", "#2F8F8A", "#E7C266", "#4B5F8F"][(i + r) % 4], 2)).join("")).join("") + clockG("kc", 250, -420, 56) + rect(150, -330, 60, 76, "#F4F1E8", 4) + rect(310, -340, 70, 86, "#F4F1E8", 4) + line("M160 -310 H200 M160 -292 H200 M322 -318 H368 M322 -298 H368", "#A79CBD", 5);
    const upr = rect(-390, -500, 210, 200, "#FBF3E3", 8) + rect(-378, -488, 186, 176, "#A9DDE6", 4) + line("M-285 -488 V-312 M-378 -400 H-192", "#FBF3E3", 10) + rect(-60, -500, 150, 110, GOLD, 8) + rect(-50, -490, 130, 90, "#FFFFFF", 4) + path("M-36 -416 L-10 -450 L14 -432 L58 -478", "none", 'stroke="#2F8F8A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"');
    return room(0, "#BFDDEB", "#7FACC6", shop) + room(1, "#F6D3D2", "#E0A0A2", zub) + room(2, "#D5C9E8", "#A998C9", knj) + room(3, "#D6E5B5", "#9CBB73", upr) + rect(440, -HF * 4 + 40, 206, HF * 4 + 60, "#5B6678") + [0, 1, 2, 3].map((n) => rect(452, F(n) - 560, 180, 10, "#4D5768") + rect(452, F(n) - 300, 180, 10, "#4D5768")).join("");
  }
  const slab = (n, label) => rect(-476, F(n), 1142, 90, CREAMW) + rect(-476, F(n), 1142, 12, "#E9D9BD") + rect(-476, F(n) + 78, 1142, 12, "#E3D3B5") + (label ? rect(-5 - label.length * 17 - 34, F(n) + 17, label.length * 34 + 68, 56, "#2F3A46", 12) + txt(-5, F(n) + 60, 42, "#FBF3E3", label, 'letter-spacing="4"') : "");
  function shell() {
    let s = rect(-3000, 0, 6000, 1400, "#D8CFC0") + rect(-3000, 0, 6000, 14, "#C4B9A6") + rect(-3000, 210, 6000, 1200, "#6F7680") + rect(-3000, 196, 6000, 20, "#F4F1E8") + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => rect(i * 260 + 60, 350, 130, 18, "#F4F1E8", 4)).join("") + [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => line(`M${i * 190} 14 L${i * 200} 194`, "#C9BFAE", 4)).join("");
    s += rect(-456, 0, 1102, 90, CREAMW) + rect(-456, 0, 1102, 12, "#E9D9BD");
    s += slab(1, "SALON") + slab(2, "ZUBAR") + slab(3, "KNJIGOVODSTVO") + slab(4, "FIRMA");
    /* outer walls: brick; the street door is open; the lift side has a doorway on every floor */
    const brick = (x, y, w, h) => { let q = rect(x, y, w, h, BRICK); for (let j = 0; j * 34 < h; j++) q += line(`M${x} ${y + j * 34} H${x + w}`, BRICKD, 4) + line(`M${x + (j % 2 ? w * 0.3 : w * 0.7)} ${y + j * 34} v34`, BRICKD, 4); return q; };
    s += brick(-480, F(4) + 90, 40, HF * 3 - 90) + brick(-480, F(1) + 90, 40, 110) + brick(646, F(4) + 90, 40, HF * 4 - 90);
    for (let n = 0; n < 4; n++) s += rect(426, F(n) - HF + 90, 22, 130, CREAMW) + rect(420, F(n) - 466, 34, 16, "#8E979D", 4);
    /* the roof */
    s += rect(-500, F(4) - 46, 1206, 46, BRICKD, 8) + rect(-380, F(4) - 170, 90, 130, BRICK) + rect(-392, F(4) - 184, 114, 22, BRICKD, 4) + rect(440, F(4) - 190, 210, 148, "#8E979D", 6) + rect(462, F(4) - 168, 166, 14, "#7C858B", 4) + line(`M120 ${F(4) - 46} V${F(4) - 210} M80 ${F(4) - 190} H160 M92 ${F(4) - 160} H148`, "#5B6678", 8);
    return s;
  }
  const cabBack = () => `<g id="cabB">${line("M543 -2900 V-540", "#3E4756", 8)}${rect(452, -548, 182, 548, "#E9C46A", 10)}${rect(466, -530, 154, 440, "#F5DE9F", 6)}${rect(466, -84, 154, 70, "#D9B052", 4)}${rect(512, -544, 62, 12, "#FFFDF4", 5)}</g>`;
  const cabFront = () => `<g id="cabF">${rect(446, -10, 194, 24, "#8E979D", 5)}${rect(446, -560, 194, 22, "#8E979D", 5)}</g>`;
  const doorG = (id) => `<g id="${id}">${rect(0, -462, 176, 462, "#8A5A3B", 4)}${rect(18, -300, 140, 130, "#7A4D31", 6)}${rect(18, -150, 140, 120, "#7A4D31", 6)}${circ(22, -232, 9, GOLD)}</g>`;
  function plantG() { const lf = (a, l, w, f) => `<g transform="rotate(${a})">${path(`M0 0 Q${-w} ${-l * 0.55} 0 ${-l} Q${w} ${-l * 0.55} 0 0Z`, f)}${line(`M0 -8 V${-l + 14}`, "rgba(0,0,0,.14)", 4)}</g>`;
    return `<g transform="translate(${PLX} ${F3})">${path("M-52 -110 H52 L40 0 H-40Z", "#E5674B")}${rect(-58, -122, 116, 24, "#D2573C", 6)}<g id="plB" transform="translate(0 -116)">${lf(-52, 190, 34, "#4E8F58")}${lf(-24, 260, 40, "#5BA167")}${lf(8, 280, 40, "#4E8F58")}${lf(30, 210, 34, "#6BB176")}</g></g>`; }
  /* the leaf he shakes hands with: drawn over his hand, like fingers */
  const plantHand = () => `<g transform="translate(${PLX} ${F3})"><g id="plH" transform="translate(0 -126)">${line("M0 0 Q34 -50 58 -84", "#3F7A49", 11)}<g transform="translate(52 -78) rotate(74)">${path("M0 12 Q-34 -16 0 -66 Q34 -16 0 12Z", "#6BB176")}${line("M0 4 V-48", "rgba(0,0,0,.16)", 4)}</g></g></g>`;
  const stack = (x, y, n) => Array.from({ length: n }, (_, i) => rect(x + ((i * 7) % 9) - 4, y - (i + 1) * 11, 92, 10, i % 3 ? "#FFFFFF" : "#E4DCCB", 2)).join("");
  function houseSet() {
    const deskBack = "";
    makeSet("house", [
      { Z: 1700, html: svgAt(-4000, -5200, 8000, 7200, rect(-4000, -5200, 8000, 7200, "#A6DAEC") + [[-900, -2900, 1], [700, -2500, 1.3], [-1100, -1500, 1.2], [1000, -1300, 1], [-700, -3700, 1.1]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${ell(0, 0, 130, 46, "#FFFFFF")}${circ(-50, -30, 52, "#FFFFFF")}${circ(34, -44, 64, "#FFFFFF")}</g>`).join("") + [[-1500, 620, "#E2B98F"], [-1080, 820, "#D9A07F"], [760, 760, "#E2B98F"], [1180, 560, "#C9B79C"]].map(([x, h, f]) => rect(x, 200 - h, 400, h + 400, f) + Array.from({ length: 12 }, (_, i) => rect(x + 50 + (i % 3) * 110, 250 - h + Math.floor(i / 3) * 130, 70, 80, "#F7EBD2", 4)).join("")).join("")) },
      { Z: 1040, html: svgAt(-800, -3400, 1800, 3800, backWalls()) },
      { Z: 1000, html: svgAt(-3200, -3400, 6400, 5000, shell() + `<g transform="translate(206 ${F3})">${rect(-12, -474, 200, 474, "#FBF3E3", 4)}${rect(0, -462, 176, 462, "#3A2A22")}${rect(-4, -546, 184, 54, "#2F3A46", 10)}${txt(88, -508, 30, "#FBF3E3", "DIREKTOR")}</g>` + `<g transform="translate(206 ${F3})">${doorG("dlB")}</g>` + cabBack() + [-640, 860].map((x) => rect(x - 14, -190, 28, 200, WOODD, 6) + circ(x, -270, 96, "#5BA167") + circ(x - 60, -220, 62, "#4E8F58") + circ(x + 58, -226, 66, "#6BB176")).join("")) },
      /* 1st floor: the dentist */
      { Z: 1000, html: svgAt(-600, -1500, 1200, 900, `<g transform="translate(-60 ${F(1) + CHY})">${chairBack("#7FB4C9", "#6AA2B8")}</g>`) + P2.el("pac", LOOK.pac, -60, F(1) + SITY) + svgAt(-600, -1500, 1200, 900, `<g transform="translate(-60 ${F(1) + CHY})">${chairFront("#7FB4C9", "#6AA2B8")}${cape()}</g>`) + P2.el("zub", LOOK.zub, 140, F(1)) + svgAt(-600, -1500, 1200, 900, `<g id="zMask">${path("M-38 -8 Q0 -22 38 -8 L34 30 Q0 48 -34 30Z", "#BFE0E6")}</g><g id="drl">${rect(-60, -9, 64, 18, "#AEB6BC", 8)}${rect(-86, -4, 30, 8, "#7C858B", 3)}</g>` + armP("zbL", LOOK.zub) + armP("zbR", LOOK.zub)) },
      /* 2nd floor: the accountants */
      { Z: 1000, html: P2.el("kn1", LOOK.knj1, -230, F(2)) + svgAt(-600, -2100, 1200, 900, rect(-390, F(2) - 168, 330, 20, WOODD, 5) + rect(-376, F(2) - 150, 302, 150, WOOD, 4) + stack(-372, F(2) - 168, 9) + stack(-160, F(2) - 168, 13)) + P2.el("kn2", LOOK.knj2, 150, F(2)) + svgAt(-600, -2100, 1200, 900, `<g id="pap">${stack(-46, 0, 15)}</g>` + armP("k2L", LOOK.knj2) + armP("k2R", LOOK.knj2)) },
      /* the shop */
      { Z: 1000, html: P2.el("sel", LOOK.selma, SX, 0) + svgAt(-600, -800, 1200, 900, `<g transform="translate(${CX} ${CHY})">${chairBack()}</g>`) + P2.el("drSit", LOOK.dir, CX, SITY) + P2.el("adSit", LOOK.adi0, CX, SITY) + P2.el("adSitN", LOOK.adi, CX, SITY) + svgAt(-600, -800, 1200, 900, `<g id="chS" transform="translate(${CX} ${CHY})">${chairFront()}<g id="capeS">${cape()}</g></g><g id="hairF">${Array.from({ length: 12 }, (_, i) => `<path id="hf${i}" d="M0 0 q10 -12 22 -4" stroke="${GIN}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join("")}</g>` + scissG("sci") + combG("cmb") + armP("slL", LOOK.selma) + armP("slR", LOOK.selma)) },
      /* the 3rd floor */
      { Z: 1000, html: P2.el("sek", LOOK.sek, SKX, F3) + svgAt(-600, F3 - 600, 1200, 700, rect(SKX - 116, F3 - 176, 232, 20, WOODD, 5) + rect(SKX - 104, F3 - 158, 208, 158, "#B07A4C", 4) + rect(SKX - 84, F3 - 130, 168, 96, "#9C6A40", 6) + rect(SKX + 34, F3 - 236, 76, 56, "#2F3A46", 6) + rect(SKX + 64, F3 - 184, 16, 10, "#2F3A46") + `<g id="nail">${rect(-5, -42, 10, 46, "#E5A0A8", 4)}</g>` + plantG() + armP("skL", LOOK.sek) + armP("skR", LOOK.sek)) },
      /* the two who walk */
      { Z: 1000, html: P2.el("drK", Object.assign({}, LOOK.dir, { hair: "curly" }), 0, 0, 1) + P2.el("drB", LOOK.dir, 0, 0) + svgAt(-800, -3000, 1800, 3300, `<g id="phD">${rect(-19, -40, 38, 72, "#16181B", 8)}${rect(-15, -35, 30, 60, "#5B7FA8", 5)}</g>` + armP("drL", LOOK.dir) + armP("drR", LOOK.dir)) },
      { Z: 1000, html: P2.el("ad0", LOOK.adi0, 0, 0) + P2.el("adN", LOOK.adi, 0, 0) + svgAt(-800, -3000, 1800, 3300, `<g id="tieG">${path("M-9 -232 H9 L6 -216 H-6Z", "#D2402F")}${path("M-6 -216 H6 L14 -150 L0 -136 L-14 -150Z", "#D2402F")}</g>` + plantHand() + armP("adL", LOOK.adi) + armP("adR", LOOK.adi)) },
      { Z: 1000, html: svgAt(-800, -3400, 1800, 3800, cabFront() + `<g transform="translate(206 ${F3})">${doorG("dlF")}</g>`) },
    ]);
    void deskBack;
  }
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    s += `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${GOLD}"/>`;
    return s;
  }
  /* Zlatko's arms in the shop (white short sleeves, bare forearms): his clipper on the viewer's left, the comb on the right */
  const zArm = (id, sl, sk = S.b, w = 38) => `<g id="${id}"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5)).join("")}</g></g>`;
  /* ================= arms ================= */
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    if (o.flip) { nx = -nx; ny = -ny; }
    const ex = o.elbow ? o.elbow[0] : (S0[0] + H[0]) / 2 + nx * bend, ey = o.elbow ? o.elbow[1] : (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? 0.86;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    /* short sleeves (p < 0) stop on the upper arm */
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(an + (o.rot || 0))})`);
    [...fg.children].forEach((e, i) => e.setAttribute("opacity", o.point ? (i === 1 ? 1 : 0) : 1));
  }
  /* a shoulder of a P2 figure (box feet at X, Y; scale s; state st) in layer px */
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => { const kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); void kA; void kB; return { x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) }; };
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const said = (t, id) => t >= LS(id) - 0.06 && t < LE(id) + 0.08;
  const sci = (id, H, r, sn) => { setA(`${id}A`, "transform", `rotate(${f1(-16 * sn)})`); setA(`${id}B`, "transform", `rotate(${f1(16 * sn)})`); setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) translate(0 -18)`); };
  /* the lift: up with Adi, down with the dive, up with the director */
  const cabY = (t) => t < c.upA ? 0 : t < c.dive ? lerp(0, F3, E(c.upA, c.atA, t)) : t < c.upD ? lerp(F3, 0, E(c.dive, c.shop2 + 0.2, t)) : lerp(0, F3, sm(c.upD, c.atD, t));
  const vis = (id, on) => { const e = byId(id), v = on ? "visible" : "hidden"; if (e && e.style.visibility !== v) e.style.visibility = v; };
  /* where Adi and the director stand */
  const ADX = 84, DRS = 296;
  function adPos(t) {
    if (t < c.cut) return [lerp(-460, -190, E(-0.3, 0.42, t, eo)), 0, t < 0.42 ? 1 : 0];
    if (t < c.run) return [-62, 0, 0];
    if (t < c.upA + 0.02) return [lerp(-62, LX, E(c.run, c.upA, t, (x) => x)), 0, 1];
    if (t < c.out1) return [LX, cabY(t), 0];
    return [lerp(LX, ADX, E(c.out1, c.out1 + 0.55, t)), F3, t < c.out1 + 0.5 ? 1 : 0];
  }
  function drPos(t) {
    if (t < c.cutEnd) return [-212, 0, 0]; if (t < c.phOut) return [t < c.dive ? -250 : -104, 0, 0];
    if (t < c.out2) return [LX, cabY(t), 0];
    if (t < c.leave) return [lerp(LX, DRS, E(c.out2, c.out2 + 0.55, t)), F3, t < c.out2 + 0.5 ? 1 : 0];
    return [DRS, F3, 0];
  }
  const arms2 = (a, b, X, Y, st, HL, HR, oL = {}, oR = {}, o2 = 138) => { const s = st.s || 1, A = shoulder(0, 0, s, st, 0), B = shoulder(0, 0, s, st, 1); drawArm(a, A, HL || [X - 62, Y - 128], 0, Object.assign({ need: o2 }, oL)); drawArm(b, B, HR || [X + 62, Y - 128], 1, Object.assign({ need: o2 }, oR)); };
  function poseHouse(t) {
    const top = t >= c.out1 && t < c.dive + 0.2 || t >= c.phOut, cy = cabY(t), mov = (t >= c.upA && t < c.atA) || (t >= c.upD && t < c.atD);
    setA("cabB", "transform", `translate(0 ${f1(cy)})`); setA("cabF", "transform", `translate(0 ${f1(cy)})`);
    poseClock("hc", 340, -470, t < c.cut ? 570 + t / 60 : t < c.cutEnd ? lerp(570, 595, E(c.cut, c.cutEnd, t, (x) => x)) : 595); poseClock("kc", 250, -420, t < c.phOut ? 597 : 605);

    /* ---- the dentist and the accountants: they only live in the background ---- */
    const past = Math.abs(cy - F(1)) < 260 && mov, past2 = Math.abs(cy - F(2)) < 260 && mov;
    P2.pose(byId("pac"), { sit: SIT, noL: 1, noR: 1, mood: "shock", wide: 1.2, pupS: 0.7, look: past ? 6 : -2, head: 3 * fl(t, 7), bob: 2 * fl(t, 12) });
    const z = { noL: 1, noR: 1, mood: "innocent", look: past ? 6 : -5, lookY: past ? 0 : 4, head: past ? 6 : -4 + 2 * fl(t, 2), bob: 1.5 * fl(t, 3), blink: blink(t, 0.7) }; P2.pose(byId("zub"), z);
    setA("zMask", "transform", `translate(140 ${f1(F(1) - 432 + 144 - z.bob)}) rotate(${f1(z.head)} 0 26)`);
    { const A = shoulder(140, F(1), 1, z, 0), B = shoulder(140, F(1), 1, z, 1), H = [44, F(1) - 244 + 2 * fl(t, 30)]; setA("drl", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(12)`); drawArm("zbL", A, H, 0, { need: 138 }); drawArm("zbR", B, [206, F(1) - 130], 1, { need: 138 }); }
    P2.pose(byId("kn1"), { noL: 0, noR: 0, mood: "closed", blink: 1, head: 9 + 5 * fl(t, 1.6), headY: 6 + 4 * fl(t, 1.6), bob: 2 * fl(t, 1.6), sit: 26 });
    const k2 = { noL: 1, noR: 1, mood: past2 ? "surprised" : "bored", look: past2 ? 6 : -4, lookY: past2 ? 0 : 5, head: 2 * fl(t, 2.2), bob: 1.4 * fl(t, 2.6), blink: blink(t, 1.4) }; P2.pose(byId("kn2"), k2);
    { const A = shoulder(150, F(2), 1, k2, 0), B = shoulder(150, F(2), 1, k2, 1), y = F(2) - 124 - k2.bob; setA("pap", "transform", `translate(150 ${f1(y)}) rotate(${f1(1.5 * fl(t, 2.2))})`); drawArm("k2L", A, [104, y], 0, { need: 136 }); drawArm("k2R", B, [196, y], 1, { need: 136 }); }

    /* ---- the shop ---- */
    const before = t < c.cut, cutting = t >= c.cut && t < c.cutEnd, neat = t >= c.neat, gz = t >= c.groz && t < c.sj;
    P2.pose(byId("drSit"), { on: before, sit: SIT - 46 * E(c.sj + 0.1, c.cut, t), noL: 1, noR: 1, bob: 1.1 * fl(t, 2), mood: t < c.jaI ? "flat" : t < c.mol ? "smirk" : t < c.gdje ? "flat" : t < c.gore ? "smile" : t < wT("a4", "direktor") ? "smile" : t < c.r3in ? "innocent" : t < c.uz ? "stern" : t < c.sj ? "stern" : "smirk", look: t >= c.r3in && t < c.uz ? 0 : t < c.bar1 ? -6 : t < c.jaI ? (t < c.nem ? 5 : -5) : -6, lookY: 0, faceX: -4, head: t >= c.r3in && t < c.uz ? -6 * E(c.r3in, c.r3in + 0.3, t) : 2 * fl(t, 1.7), wide: t >= c.groz && t < c.uz ? 1.08 : 1, blink: t >= c.r3in && t < c.uz ? 0 : blink(t, 0.4) });
    P2.pose(byId("adSit"), { on: cutting && !neat, sit: SIT, noL: 1, noR: 1, mood: "fear", head: 5 * fl(t, 15), bob: 3 * fl(t, 20), look: 5 * fl(t, 9) });
    P2.pose(byId("adSitN"), { on: cutting && neat, sit: SIT, noL: 1, noR: 1, mood: "grin", head: -4, bob: 8 * spring(t, c.neat, 22, 6) });
    vis("capeS", t < c.cutEnd); { const q = byId("chS").querySelector(".shoes"), v = t < c.cutEnd ? "visible" : "hidden"; if (q.style.visibility !== v) q.style.visibility = v; }
    for (let i = 0; i < 12; i++) { const on = cutting && t < c.neat + 0.35, u = ((t - c.cut) * 2.4 + i / 12) % 1, a = -2.8 + (i * 1.7) / 11, x = CX + Math.cos(a) * (70 + 190 * u), y = -330 + Math.sin(a) * (70 + 170 * u) + 260 * u * u; setA(`hf${i}`, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 47 + 320 * u)})`); setA(`hf${i}`, "opacity", on ? 1 : 0); }
    const sl = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.4), mood: t < c.bar1 ? "surprised" : t < c.gore ? "smile" : gz ? "shock" : t < c.groz ? "smile" : t < c.cut ? "fear" : cutting ? "smirk" : t < c.dive ? "smile" : t < c.shop2 + 0.2 ? "flat" : "innocent", look: t < c.sj && t >= c.r3in ? -6 : t < c.bar1 ? -6 : gz ? -6 : t < c.jaI ? -6 : -4, lookY: t < c.groz && t > c.jaI ? 4 : 0, head: gz ? -4 : 2 * fl(t, 1.8), wide: gz ? 1.25 : 1, pupS: gz ? 0.7 : 1, blink: gz ? 0 : blink(t, 1.1) };
    P2.pose(byId("sel"), sl); const A0 = shoulder(SX, 0, 1, sl, 0), B0 = shoulder(SX, 0, 1, sl, 1), cut0 = t < c.cut;
    const snipping = (cut0 && !gz && t < c.sj) || cutting, HL = cutting ? [120 + 14 * fl(t, 13), -372 + 34 * fl(t, 17)] : cut0 ? [132 + (gz ? 0 : 6 * fl(t, 8)), -318 + (gz ? 0 : 8 * fl(t, 6))] : [SX - 62, -132];
    const armed = cut0 || cutting; vis("sci", armed); vis("cmb", armed); sci("sci", HL, armed ? -42 : -150, snipping ? Math.max(0, fl(t, cutting ? 34 : 20)) : 0.5); drawArm("slL", A0, HL, 0, { need: 136 });
    const HR = cutting ? [SX - 66, -250] : [SX + 66, -140]; setA("cmb", "transform", `translate(${f1(HR[0])} ${f1(HR[1])}) rotate(-76)`); drawArm("slR", B0, HR, 1, { need: 138 });

    /* ---- the third floor ---- */
    const skSay = said(t, "s1") || said(t, "s2"), gone = t >= c.leave;
    const sk = { noL: 1, noR: 1, sit: 18, bob: 1.1 * fl(t, 2.1), mood: t < c.dive ? (skSay ? "flat" : "bored") : t < c.out2 ? "bored" : t < c.leave ? "innocent" : t >= c.pon ? "smirk" : "flat", look: t >= c.pon ? (t < LE("s2") ? 6 : 0) : t >= c.ding ? 6 : skSay ? 5 : t >= c.phOut && t < c.ding ? 6 : 1, lookY: t >= c.ding || skSay ? 0 : 7, head: t >= c.phOut && t < c.near + 0.2 ? 6 + 2 * fl(t, 3) : 2 * fl(t, 1.5), blink: blink(t, 0.9) };
    P2.pose(byId("sek"), sk); const sA = shoulder(SKX, F3, 1, sk, 0), sB = shoulder(SKX, F3, 1, sk, 1), fil = !skSay && t < c.ding, NR = [SKX + 44 + (fil ? 10 * fl(t, 12) : 0), F3 - 200 + (fil ? 4 * fl(t, 12) : 0)];
    drawArm("skL", sA, [SKX - 40, F3 - 192], 0, { need: 128 }); setA("nail", "transform", `translate(${f1(NR[0] - 12)} ${f1(NR[1])}) rotate(-58)`); drawArm("skR", sB, NR, 1, { need: 128 });
    const shake = t >= c.phOut && t < c.turn - 0.1; setA("plB", "transform", `translate(0 -116) rotate(${f1(1.2 * fl(t, 1.7) + (shake ? 3 * fl(t, 13) : 0))})`); setA("plH", "transform", `translate(0 -126) rotate(${f1(shake ? 5 * fl(t, 13) : 1.5 * fl(t, 1.7))})`);
    /* his door */
    const op = E(c.leave, c.leave + 0.22, t), cl = E(c.door, c.door + 0.16, t, ei); setA("dlB", "transform", `scale(${f2(Math.max(0.06, 1 - op))} 1)`); setA("dlF", "transform", `scale(${f2(Math.max(0.06, cl))} 1)`); setA("dlF", "opacity", t >= c.door ? 1 : 0);

    /* ---- the director, standing ---- */
    const [dx, dy, dw] = drPos(t), w2 = dw ? fl(t, 17) : 0, away = t >= c.leave, tDak = t >= c.dak && t < c.gd, b2 = t >= LS("b2") - 0.1 && t < c.phOut;
    const d = { on: t >= c.cut && t < c.door + 0.17, x: dx, y: dy, noL: 1, noR: 1, legL: 11 * w2, legR: -11 * w2, bob: 4 * Math.abs(w2) + 1.3 * fl(t, 2) + (mov && t > c.upD ? 1.5 * fl(t, 22) : 0), s: away ? lerp(1, 0.95, op) : 1,
      mood: cutting ? "innocent" : t < c.dive ? "smile" : b2 ? (t < LS("r5") - 0.1 ? "sad" : "smile") : t < c.out2 ? "smirk" : t < c.froze ? "smile" : t < c.dak ? "innocent" : tDak ? "stern" : t < c.zas ? "flat" : t < c.osi ? "stern" : t < c.think ? "stern" : t < c.prim ? "stern" : "smile",
      look: t < c.dive ? 5 : b2 ? (t < LS("r5") ? 6 : 0) : t < c.out2 ? 0 : -6, lookY: b2 && t > LS("r5") ? 7 : t >= c.think && t < c.prim ? -7 * E(c.think, c.think + 0.1, t) : 0, faceX: t >= c.out2 ? -5 : t < c.dive ? 4 : 0, head: tDak ? -5 : t >= c.think && t < c.prim ? -5 : 2 * fl(t, 1.9), blink: tDak || (t >= c.think && t < c.prim) ? 0 : blink(t, 0.2) };
    const bk = away; P2.pose(byId("drB"), Object.assign({}, d, { on: d.on && !bk })); P2.pose(byId("drK"), Object.assign({}, d, { on: d.on && bk, look: 0, legL: 7 * fl(t, 17), legR: -7 * fl(t, 17) })); vis("drL", d.on); vis("drR", d.on); vis("phD", d.on && b2 && t > LS("r5") - 0.15);
    if (d.on) { const X = dx, Y = dy; let L = null, R = null, oL = {}, oR = {};
      if (b2 && t > LS("r5") - 0.15) { R = [X + 16, Y - 214]; oR = { elbow: [X + 92, Y - 158] }; }
      setA("phD", "transform", `translate(${f1(X + 4)} ${f1(Y - 226)}) rotate(-12)`); if (t >= c.red && t < c.froze) { L = [X - 98, Y - 240 + 6 * fl(t, 7)]; oL = { palm: 1, elbow: [X - 88, Y - 168] }; }
      if (t >= c.zas && t < c.think) { L = [X - 98, Y - 236 + 5 * fl(t, 6)]; oL = { palm: 1, elbow: [X - 88, Y - 166] }; }
      if (t >= c.think && t < c.prim) { R = [X + 8, Y - 262]; oR = { elbow: [X + 94, Y - 182], point: 1 }; }
      if (t >= c.prim && t < c.leave) { L = L2([X - 62, Y - 128], [X - 100, Y - 206 + 6 * fl(t, 18)], E(c.prim, c.prim + 0.16, t)); }
      arms2("drL", "drR", X, Y, d, L, R, oL, oR); }

    /* ---- Adi ---- */
    const [ax, ay, aw] = adPos(t), w1 = aw ? fl(t, 19) : 0, plant = t >= c.phOut && t < c.turn, caught = t >= c.see && t < c.gd, beg = t >= c.mol && t < c.gore, at3 = t >= c.out1, nod = t >= c.uz && t < c.sj, run = t >= c.run && t < c.upA;
    const a = { x: ax, y: ay, noL: 1, noR: 1, legL: 12 * w1, legR: -12 * w1, bob: 5 * Math.abs(w1) + 1.3 * fl(t, 2.2, 1) + (nod ? 5 * Math.abs(fl(t, 9)) : 0) + (beg ? 4 * Math.abs(fl(t, 11)) : 0), lean: run ? 6 : 0,
      mood: t < c.nem ? "shock" : t < c.mol ? "innocent" : beg ? "sad" : t < c.uz ? (t < c.groz ? "bored" : "flat") : t < c.sj ? "innocent" : t < c.cut ? "surprised" : t < c.upA ? "grin" : t < c.out1 + 0.4 ? "happy" : t < LS("a7") - 0.1 ? "surprised" : t < c.dive ? "smirk" : plant ? (t < LS("a8") ? "smile" : "grin") : t < c.see ? "grin" : caught ? (t < c.red ? "shock" : "fear") : t < LS("a9") + 0.35 ? "fear" : t < c.zas ? "grin" : t < c.osi ? "innocent" : t < c.think ? "smirk" : t < c.prim ? "fear" : t < c.pon ? "grin" : t < LE("s2") - 0.1 ? "grin" : "fear",
      look: t < c.jaI && t >= c.bar1 ? 6 : t < c.cut ? 5 : t < c.out1 ? 5 : t < c.dive ? (t < LS("a7") - 0.1 ? -6 : 0) : plant ? -6 : caught ? (t < c.froze ? 6 : 0) : t < c.leave + 0.3 ? 6 : t < c.pon ? -6 : t < LE("s2") ? -6 : 0, lookY: plant ? 2 : 0, faceX: plant ? -6 : at3 && t >= c.turn && t < c.leave ? 5 : t < c.cut ? 5 : at3 && t >= c.psst ? -6 : 0,
      head: caught ? 0 : t >= c.psst && t < c.pon ? -6 : plant ? -3 : 2 * fl(t, 2), wide: caught ? 1.28 : beg ? 1.12 : 1, pupS: caught ? 0.62 : 1, blink: caught || beg || t > LE("s2") ? 0 : blink(t, 0.6), sweat: t >= c.froze && t < c.zas ? ((t - c.froze) / 1.1) % 1 : t >= c.think && t < c.prim ? (t - c.think) / 0.7 : 0 };
    const inChair = cutting; P2.pose(byId("ad0"), Object.assign({}, a, { on: t < c.cut })); P2.pose(byId("adN"), Object.assign({}, a, { on: t >= c.cutEnd }));
    ["adL", "adR", "tieG"].forEach((id) => vis(id, !inChair)); setA("tieG", "transform", `translate(${f1(ax + a.lean * 4)} ${f1(ay - a.bob)}) rotate(${f1(t < c.cut ? 9 + 3 * w1 : w1 * 5)} 0 -232)`);
    if (!inChair) { const X = ax, Y = ay; let L = null, R = null, oL = {}, oR = {};
      if (aw) { L = [X - 70 + 26 * w1, Y - 190]; R = [X + 70 + 26 * w1, Y - 190]; }
      else if (t < c.nem) { R = [X + 94, Y - 246 + 8 * fl(t, 9)]; L = [X - 94, Y - 240 + 8 * fl(t, 9, 1)]; oL = { palm: 1, elbow: [X - 82, Y - 170] }; oR = { palm: 1, elbow: [X + 82, Y - 170] }; }
      else if (beg) { const y = Y - 214 + 5 * fl(t, 11); L = [X - 9, y]; R = [X + 9, y]; oL = { elbow: [X - 82, Y - 168] }; oR = { elbow: [X + 82, Y - 168] }; }
      else if (t >= c.gore && t < wT("a4", "Kažu") - 0.1) { R = [X + 84, Y - 338 + 5 * fl(t, 8)]; oR = { point: 1 }; }
      else if (t >= c.gore && t < c.r3in) { L = [X - 96, Y - 238]; oL = { palm: 1, elbow: [X - 84, Y - 166] }; }
      else if (t >= c.cutEnd && t < c.run) { L = [X - 92, Y - 206 + 8 * fl(t, 16)]; oL = { elbow: [X - 74, Y - 160] }; }
      else if (t >= LS("a7") - 0.1 && t < c.dive) { L = [X - 94, Y - 236]; R = [X + 94, Y - 236]; oL = { palm: 1, elbow: [X - 84, Y - 166] }; oR = { palm: 1, elbow: [X + 84, Y - 166] }; }
      else if (plant) { L = [PLX + 92, F3 - 226 + 9 * fl(t, 13)]; oL = { palm: 1, rot: -70, elbow: [X - 66, Y - 164] }; }
      else if (caught || (t >= c.gd && t < LS("a9") + 0.2)) { L = [PLX + 92, F3 - 222]; oL = { palm: 1, rot: -70, elbow: [X - 66, Y - 164] }; }
      else if (t >= c.gd && t < c.zas) { L = [X - 94, Y - 238]; R = [X + 94, Y - 238]; oL = { palm: 1, elbow: [X - 84, Y - 168] }; oR = { palm: 1, elbow: [X + 84, Y - 168] }; }
      else if (t >= c.osi && t < c.think) { R = [X + 64, Y - 366]; oR = { elbow: [X + 102, Y - 262] }; }
      else if (t >= c.prim + 0.1 && t < c.leave) { R = L2([X + 62, Y - 128], [DRS - 104, Y - 206 + 6 * fl(t, 18)], E(c.prim, c.prim + 0.16, t)); }
      else if (t >= c.psst && t < c.pon) { R = [X + 84, Y - 250]; oR = { point: 1, rot: 20 }; }
      const sw = 3 * fl(t, 2.2); arms2("adL", "adR", X, Y, a, L || [X - 58 + sw, Y - 126], R || [X + 58 + sw, Y - 126], Object.assign({}, oL, L ? { need: 138 } : {}), Object.assign({}, oR, R ? { need: 138 } : {}), 106); }
    void top; void gone;
  }
  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const EY = 290;
  const K3 = F3;
  const SH = {
    s0: cam(-112, -268, 2.0), s0b: cam(-122, -274, 2.16), ba: cam(196, -286, 2.7), bab: cam(192, -288, 2.86), nm: cam(-188, -296, 2.9), nmb: cam(-188, -298, 3.0), ja: cam(34, -266, 3.1), jab: cam(34, -268, 3.3),
    mo: cam(-80, -262, 2.16), mob: cam(-80, -266, 2.3), go: cam(-176, -290, 2.5), gob: cam(-168, -290, 2.7), gz: cam(150, -318, 3.1, 2), gzb: cam(158, -322, 3.4, 2), r3: cam(40, -278, 4.5, -2), r3b: cam(40, -280, 5.0, -2), uz: cam(-188, -300, 3.0), uzb: cam(-188, -302, 3.15),
    sj: cam(-74, -262, 2.1), sjb: cam(-70, -264, 2.2), cu: cam(60, -288, 2.5, -1), cub: cam(60, -294, 2.9, 1), th: cam(-120, -262, 2.1), thb: cam(-112, -264, 2.2),
    t3: cam(-104, K3 - 262, 1.86), t3b: cam(-100, K3 - 268, 2.02), sh: cam(30, -262, 1.94), shb: cam(-40, -276, 2.4),
    wd: cam(96, -1440, 0.56), wdb: cam(100, -1530, 0.62), pl: cam(6, K3 - 276, 2.36), plb: cam(6, K3 - 278, 2.5), nr: cam(222, K3 - 268, 1.42), nrb: cam(230, K3 - 270, 1.5), dl: cam(DRS + 26, K3 - 300, 3.0), dlb: cam(DRS + 22, K3 - 304, 3.25), ou: cam(196, K3 - 266, 1.78), oub: cam(192, K3 - 268, 1.86), rd: cam(ADX, K3 - 306, 3.4), rdm: cam(ADX, K3 - 310, 4.0), rdb: cam(ADX, K3 - 316, 5.6),
    dk: cam(DRS, K3 - 304, 3.5, 2), dkb: cam(DRS, K3 - 308, 3.9, 2), gd: cam(ADX + 6, K3 - 290, 2.7), gdb: cam(ADX + 6, K3 - 292, 2.85), za: cam(190, K3 - 268, 1.9), zab: cam(190, K3 - 272, 2.04), os: cam(ADX + 8, K3 - 300, 2.8), osb: cam(ADX + 8, K3 - 304, 3.0),
    tk: cam(DRS, K3 - 308, 3.6), tkb: cam(DRS, K3 - 314, 4.4), lv: cam(192, K3 - 266, 1.84), lvb: cam(170, K3 - 266, 1.9), ps: cam(-104, K3 - 266, 1.9), psb: cam(-104, K3 - 270, 2.02), po: cam(SKX + 30, K3 - 272, 2.9), pob: cam(SKX + 30, K3 - 276, 3.15), fi: cam(ADX - 6, K3 - 300, 3.1), fib: cam(ADX - 6, K3 - 306, 3.6),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950, BK1 = (x) => backO(x, 0.7);
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t < t0 || t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const punch = (C, q) => Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(1.16, 1, q) });
    const snap = (C, t, t0) => { const q = E(t0, t0 + 0.1, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.84, 1, q) }); };
    const inn = (A, B, a, b) => { const C = M(t, A, B, a, b), q = E(a, a + 0.2, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.55, 1, q) }); };
    const H = (C) => full("house", C), D = (C, a = 0.25) => H(drift(C, t, a));
    if (t < c.bar1) return D(M(t, SH.s0, SH.s0b, 0.2, c.bar1));
    if (t < c.nem) return D(M(t, SH.ba, SH.bab, c.bar1, c.nem));
    if (t < c.jaI) return D(M(t, SH.nm, SH.nmb, c.nem, c.jaI));
    if (t < c.mol) return H(snap(M(t, SH.ja, SH.jab, c.jaI, c.mol), t, c.jaI));
    if (t < c.gore) return D(M(t, SH.mo, SH.mob, c.mol, c.gore));
    if (t < c.groz) return D(W(t, SH.mob, M(t, SH.go, SH.gob, c.gore, c.groz), c.gore, 0.26));
    if (t < c.r3in) return H(snap(M(t, SH.gz, SH.gzb, c.groz, c.r3in), t, c.groz));
    if (t < c.uz) return H(snap(M(t, SH.r3, SH.r3b, c.r3in, c.uz), t, c.r3in));
    if (t < c.sj) return D(M(t, SH.uz, SH.uzb, c.uz, c.sj));
    if (t < c.cut) return D(M(t, SH.sj, SH.sjb, c.sj, c.cut));
    if (t < c.cutEnd) return H(jolt(snap(M(t, SH.cu, SH.cub, c.cut, c.cutEnd), t, c.cut), t, c.neat, 1));
    /* the lift: the camera rides along, past every floor */
    if (t < c.sek1 + 0.1) { const x = M(t, SH.th, SH.thb, c.cutEnd, c.run), q = E(c.run, c.upA + 0.1, t), r = cam(300, cabY(t) - 262, 1.5), C = mixC(x, r, q); const q2 = E(c.atA - 0.1, c.sek1 + 0.1, t); return H(q2 > 0 ? mixC(C, SH.t3, q2) : C); }
    if (t < c.dive) return D(M(t, SH.t3, SH.t3b, c.sek1 + 0.1, c.dive), 0.2);
    if (t < c.shop2) { const q = E(c.dive, c.shop2, t), m = Math.sin(Math.PI * q), C = mixC(SH.t3b, SH.sh, q); return H(Object.assign({}, C, { x: C.x + 150 * m, z: C.z - 220 * m })); }
    if (t < c.phOut) return D(W(t, SH.sh, M(t, SH.shb, SH.shb, c.shop2, c.phOut), LS("r5") - 0.3, 0.4), 0.3);
    /* the whole house: the director rises, upstairs somebody shakes hands with a plant */
    if (t < c.near) return H(M(t, SH.wd, SH.wdb, c.phOut, c.near));
    if (t < LE("a8") + 0.02) return D(M(t, SH.pl, SH.plb, c.near, LE("a8")));
    if (t < c.out2) return H(M(t, SH.nr, SH.nrb, LE("a8"), c.out2));
    if (t < c.see) return D(W(t, SH.nrb, M(t, SH.ou, SH.oub, c.out2, c.see), c.out2, 0.3), 0.2);
    if (t < LS("r6") - 0.1) return H(W(t, SH.oub, M(t, SH.rd, SH.rdm, c.see, LS("r6")), c.see, 0.2));
    if (t < c.froze) return D(M(t, SH.dl, SH.dlb, LS("r6") - 0.1, c.froze), 0.2);
    if (t < c.dak) return H(M(t, SH.rdm, SH.rdb, c.froze, c.dak));
    if (t < c.gd) return H(snap(M(t, SH.dk, SH.dkb, c.dak, c.gd), t, c.dak));
    if (t < c.zas) return D(M(t, SH.gd, SH.gdb, c.gd, c.zas));
    if (t < c.osi) return D(M(t, SH.za, SH.zab, c.zas, c.osi));
    if (t < c.think) return D(M(t, SH.os, SH.osb, c.osi, c.think));
    if (t < c.prim) return H(M(t, SH.tk, SH.tkb, c.think, c.prim));
    if (t < c.psst + 0.1) return D(W(t, SH.tkb, M(t, SH.lv, SH.lvb, c.prim, c.psst + 0.1), c.prim, 0.16, eo));
    if (t < c.pon) return D(W(t, SH.lvb, M(t, SH.ps, SH.psb, c.psst, c.pon), c.psst + 0.1, 0.26));
    if (t < LE("s2") + 0.02) return D(W(t, SH.psb, M(t, SH.po, SH.pob, c.pon, LE("s2")), c.pon, 0.2));
    return H(snap(M(t, SH.fi, SH.fib, LE("s2") + 0.02, c.logoUp), t, LE("s2") + 0.02));
  }

  /* ================= the line between the callers + the notifications ================= */
  function barBuild() {
    const d = document.createElement("div"); d.id = "bars"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${["barA", "barB"].map((id) => `<rect id="${id}" x="-20" y="0" width="1120" height="${BAR}" fill="#FFFFFF"/>`).join("")}</svg>`;
    host().parentNode.appendChild(d);
  }
  function overAt(t, P) {
    const ys = [...new Set(P.map((p) => p.y0).filter((y) => y > 1))].sort((a, b) => a - b);
    ["barA", "barB"].forEach((id, i) => { const on = ys[i] !== undefined; setA(id, "visibility", on ? "visible" : "hidden"); if (on) setA(id, "transform", `translate(0 ${f1(ys[i] - BAR)})`); });
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    houseSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { house: poseHouse };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), P = shot(t); PANELS = P; camNow = P[0].C;
    for (const n in SETS) { const v = P.some((p) => p.s === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const p of P) {
      const set = SETS[p.s], C0 = p.C, one = P.length === 1, dy = p.cy - 960, rt = one ? `rotate(${C0.r.toFixed(3)}deg)` : `translate(${(p.x || 0).toFixed(1)}px,${dy.toFixed(2)}px)`, cl = one ? "none" : `inset(${(p.y0 - dy).toFixed(2)}px 0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`;
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; } if (set.__cl !== cl) { set.el.style.clipPath = cl; set.__cl = cl; }
      for (const L of set.L) {
        const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 130 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
        const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      POSE[p.s](t);
    }
    overAt(t, P); bubbleAt(t);
    const C2 = shot(Math.max(0, t - 1 / 60))[0].C, vy = Math.abs(camNow.y - C2.y) * 1000 / (1000 - camNow.z), bx = vy > 60 && ((t > c.run && t < c.sek1 + 0.1) || (t > c.dive && t < c.shop2)) ? Math.min(16, vy * 0.045) : 0, bl = `0 ${bx.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { ad: (t) => ({ x: adPos(t)[0] }), sit: () => ({ x: CX }), sel: () => ({ x: SX }), sek: () => ({ x: SKX }), dr: (t) => ({ x: drPos(t)[0] }) };
  const BUBS = [
    { who: "ad", dn: 1, bot: 540, a: -1, b: c.bar1, lines: ["U deset imam", "razgovor za posao!"] },
    { who: "sel", dn: 1, bot: 500, a: LS("b1") - 0.05, b: c.nem, lines: ["A termin?"] },
    { who: "ad", dn: 1, bot: 480, a: LS("a2") - 0.05, b: c.jaI, lines: ["Nemam."] },
    { who: "sit", dn: 1, bot: 560, a: LS("r1") - 0.05, b: c.mol, lines: ["Ja imam."] },
    { who: "sit", dn: 1, bot: 540, a: LS("r2") - 0.05, b: c.gore, lines: ["Gdje je razgovor?"] },
    { who: "ad", dn: 1, bot: 440, a: LS("a4") - 0.05, b: wT("a4", "Kažu") - 0.06, lines: ["Gore."] },
    { who: "ad", dn: 1, bot: 440, a: wT("a4", "Kažu") - 0.06, b: c.groz + 0.02, lines: ["Kažu da je", "direktor strašan."] },
    { who: "sit", dn: 1, bot: 440, plain: 1, a: LS("r3") - 0.05, b: c.uz, lines: ["Strašan?"] },
    { who: "ad", dn: 1, bot: 450, a: LS("a5") - 0.05, b: c.sj, lines: ["Užas."] },
    { who: "sit", dn: 1, bot: 520, a: LS("r4") - 0.05, b: c.cut, lines: ["Sjedi."] },
    { who: "ad", dn: 1, bot: 540, a: LS("a6") - 0.05, b: c.run + 0.14, lines: ["Vi ste dobar čovjek!"] },
    { who: "sek", dn: 1, bot: 560, a: LS("s1") - 0.02, b: LS("a7") - 0.07, lines: ["Direktor kasni."] },
    { who: "ad", dn: 1, bot: 540, a: LS("a7") - 0.05, b: c.dive + 0.04, lines: ["Eto. Strašan."] },
    { who: "sel", dn: 1, bot: 560, a: LS("b2") - 0.05, b: LS("r5") - 0.07, lines: ["A vi, direktore?"] },
    { who: "dr", dn: 1, bot: 500, a: LS("r5") - 0.05, b: c.phIn + 0.04, lines: ["Ništa. Ima drugi."] },
    { who: "ad", dn: 1, bot: 500, a: LS("a8") - 0.05, b: LE("a8") + 0.02, lines: ["Drago mi je, direktore!"] },
    { who: "dr", dn: 1, bot: 555, a: LS("r6") - 0.05, b: c.red, lines: ["Izvinite što kasnim."] },
    { who: "dr", dn: 1, bot: 555, a: c.red + 0.04, b: c.froze, lines: ["Pustio sam jednog", "preko reda."] },
    { who: "dr", dn: 1, bot: 510, a: LS("r7") - 0.05, b: c.gd, lines: ["Znači, ja sam", "strašan?"] },
    { who: "ad", dn: 1, bot: 490, a: LS("a9") - 0.05, b: c.zas, lines: ["Strašno... dobar!"] },
    { who: "dr", dn: 1, bot: 440, a: LS("r8") - 0.05, b: c.osi, lines: ["Zašto da te primim?"] },
    { who: "ad", dn: 1, bot: 470, a: LS("a10") - 0.05, b: c.think, lines: ["Dobro sam ošišan."] },
    { who: "dr", dn: 1, bot: 440, a: LS("r9") - 0.05, b: c.leave + 0.2, lines: ["Primljen."] },
    { who: "ad", dn: 1, bot: 540, a: LS("a11") - 0.05, b: c.pon, lines: ["Nije strašan!"] },
    { who: "sek", dn: 1, bot: 470, a: LS("s2") - 0.05, b: LE("s2") + 0.02, lines: ["Čekaj ponedjeljak."] },
  ];
  const BF = 66, BLH = 76, BPX = 40, BPY = 22, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length); if (B.Tp2) { B.Tp = B.Tp2; B.dn = 0; B.Bm = B.Tp + H; } else if (B.dn) { B.Bm = B.bot; B.Tp = B.Bm - H; } else B.Bm = B.Tp + H; }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  let bubLast = "";
  function bubbleAt(t) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W2 = B.w + 2 * BPX, L = 540 - W2 / 2, R = 540 + W2 / 2, h = HEAD[B.who](t), p = PANELS[0], k = 1000 / ((h.Z || 1000) - p.C.z), hx = clamp(540 + k * (h.x - p.C.x), 90, 990);
    const bx = clamp(hx, L + 62, R - 62), tx = bx + clamp(hx - bx, -46, 46), ty = B.dn ? B.Bm + 58 : B.Tp - 58;
    const d = B.plain ? bubPath(L, B.Tp, R, B.Bm, bx, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.selma, "#F3D9A4"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
