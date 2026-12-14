/* lib/split2d.js: "Na tvojoj", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, a multiplane camera, people from
   lib/people2d.js, centred speech bubbles instead of mouths). NEW here: a phone call splits the picture: shot(t) returns a LIST of panels,
   each with its own set, camera and cut.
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
  /* ================= the people ================= */
  const DK = "#33241C";
  const LOOK = {
    dam: { shirt: "#2F3B57", top: "suit", acc2: "#FFFFFF", hair: "shagB", hairC: DK, skin: S.a, pants: "#2F3B57", browC: "#241812", browW: 7, belt: false },
    damC: { shirt: "#2F3B57", top: "suit", acc2: "#FFFFFF", hair: "clean", hairC: DK, skin: S.a, pants: "#2F3B57", browC: "#241812", browW: 7, belt: false },
    sanja: { shirt: "#FFFFFF", top: "dress", hair: "mbun", hairC: "#6A3A22", skin: S.a, lashes: 1, lipC: "#C8443B", earrings: "#E7C266", browC: "#4A2416", browW: 5, belt: false },
    maj: { shirt: "#7A4A5A", top: "suit", acc2: "#FFFFFF", hair: "dome", hairC: "#B9BEC3", stache: "#B9BEC3", glasses: 1, skin: S.b, pants: "#7A4A5A", browC: "#9AA0A6", browW: 7, belt: false },
    kum: { shirt: "#2E7A78", top: "suit", acc2: "#FFFFFF", hair: "side", hairC: "#C4762C", skin: S.a, pants: "#2E7A78", browC: "#9A5A20", browW: 6, belt: false },
    den: { shirt: "#F4F1EA", top: "tee", hair: "fade", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", apron: "#2E2E33", browC: "#1F1A18", browW: 8, belt: false },
    denS: { shirt: "#4A4F8A", top: "suit", acc2: "#FFFFFF", hair: "fade", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#4A4F8A", browC: "#1F1A18", browW: 8, belt: false },
    f2: { shirt: "#3F6FA8", top: "suit", acc2: "#FFFFFF", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#3F6FA8", browC: "#A04A20", belt: false },
    f3: { shirt: "#4C7A4A", top: "suit", acc2: "#FFFFFF", hair: "bald", hairC: "#8A8F93", beard: 1, beardC: "#8A8F93", skin: S.b, pants: "#3A3F4A", browC: "#777E83", belt: false },
    tetka: { shirt: "#D86A8A", top: "cardigan", acc2: "#F4EEE2", hair: "lady", hairC: "#8A4A2C", lashes: 1, lipC: "#C8343B", earrings: "#E7C266", skin: S.a, pants: "#3A3F4A", browC: "#5A2E1E", browW: 5, belt: false },
    amidza: { shirt: "#8A5A3B", top: "suit", acc2: "#FFFFFF", hair: "side", hairC: "#6E6E72", skin: S.b, pants: "#3A3F4A", browC: "#55555A", belt: false },
    nana: { shirt: "#5B7FA8", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#D5D8DB", glasses: 1, skin: S.a, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    novi: { shirt: "#3E3E46", top: "suit", acc2: "#FFFFFF", hair: "wild", hairC: "#C4602C", skin: S.a, pants: "#3E3E46", browC: "#A04A20", browW: 7, belt: false },
  };
  const GY = 600, FY = 660, BX = -112, NX = 112;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk) => `<g id="${id}">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g>`;
  const miniPhone = (id) => `<g id="${id}">${rect(-21, -40, 42, 80, "#16181B", 9)}${circ(-9, -28, 5, "#3A4048")}${circ(3, -28, 5, "#3A4048")}</g>`;
  const heart = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 30 C-44 0 -34 -34 -12 -34 C-2 -34 0 -24 0 -20 C0 -24 2 -34 12 -34 C34 -34 44 0 0 30Z" fill="${f}"/>`;
  /* a portrait: the head of a person in a round frame (nested svg) */
  let nPor = 0;
  const portrait = (L, x, y, r, bg) => { const id = `por${nPor++}`; return circ(x, y, r + 9, GOLD) + `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${rect(x - r, y - r, 2 * r, 2 * r, bg)}<svg x="${x - r * 1.04}" y="${y - r * 1.12}" width="${r * 2.08}" height="${r * 2.4}" viewBox="-10 -4 180 208" overflow="visible">${P2.svg("pp" + id, L)}</svg></g>`; };
  const bulbs = (x0, x1, y0, sag, n, cols) => { const mx = (x0 + x1) / 2; let s = line(`M${x0} ${y0} Q${mx} ${y0 + 2 * sag} ${x1} ${y0}`, "#8A7A6A", 4); for (let i = 1; i < n; i++) { const u = i / n, x = lerp(x0, x1, u), y = y0 + 4 * sag * u * (1 - u); s += path(`M${f1(x - 17)} ${f1(y)} H${f1(x + 17)} L${f1(x)} ${f1(y + 34)}Z`, cols[i % cols.length]); } return s; };

  /* ---------------------------------------------------------------- THE STREET in front of the closed shop ---------------------------------------------------------------- */
  const CK = { x: -192, y: -86 };
  function facade(wall, brick, trim, door, no) {
    let s = rect(-3000, -2400, 6000, 3000, wall);
    for (let r = 0; r < 30; r++) for (let i = 0; i < 24; i++) if ((r * 5 + i * 3) % 7 === 0) s += rect(-1500 + i * 130 + (r % 2) * 60, -800 + r * 46, 56, 18, brick, 4);
    s += rect(-3000, 548, 6000, 52, trim);
    if (no) return s;
    s += `<g id="sgn">` + rect(-112, -150, 350, 128, INK, 18) + rect(-102, -140, 330, 108, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(63, -60, 76, "#FBF8F0", "FRIZER", 'letter-spacing="2"') + "</g>" + `<g id="ckG">${clockG("ck", CK.x, CK.y, 46)}</g>`;
    // the shutter is down, a note hangs on it
    s += rect(-4, 66, 336, 534, "#FBF3DF", 6) + rect(18, 88, 292, 512, "#B9C2C9");
    for (let i = 0; i < 18; i++) s += rect(18, 88 + i * 28.4, 292, 5, "#98A3AC");
    s += rect(48, 150, 196, 80, "#D8453C", 10) + txt(146, 200, 27, "#FFFFFF", "ZATVORENO");
    s += rect(-560, 110, 300, 250, "#FBF3DF", 6) + rect(-540, 130, 260, 210, "#7FB3C4") + path("M-540 280 L-400 130 H-340 L-540 340Z", "rgba(255,255,255,.35)");
    return s;
  }
  const pave = (a = "#E4D8CC", b = "#CDBDB0") => rect(-5000, 596, 10000, 1400, a) + rect(-5000, 596, 10000, 14, b) + Array.from({ length: 60 }, (_, i) => line(`M${-4400 + i * 150} 610 L${-7300 + i * 250} 1500`, b, 4)).join("") + [690, 820, 1030].map((y) => line(`M-5000 ${y} H5000`, b, 4)).join("");
  /* the best man's car, decorated; origin = under the middle of the window */
  function carBody() {
    let s = path("M-300 470 Q-300 396 -226 388 L-176 384 L-128 292 Q-118 270 -92 270 H108 Q132 270 146 290 L204 384 L286 398 Q320 406 320 452 V540 H-300Z", "#D8453C");
    s += path("M-132 382 L-96 304 Q-92 296 -82 296 H-14 V382Z", "#CFE6EA") + `<path d="M14 296 H96 Q108 296 114 306 L158 382 H14Z" fill="#8FB3BF"/>`;
    s += rect(-300, 452, 620, 12, "#B8333B") + rect(-290, 520, 600, 26, "#8E2C33", 10) + rect(-70, 412, 46, 10, "#B8333B", 5) + rect(60, 412, 46, 10, "#B8333B", 5) + ell(-284, 428, 14, 20, "#FBE08F") + rect(300, 410, 18, 34, "#8E2C33", 5);
    s += rect(-76, 262, 170, 14, "#8E2C33", 6) + [-176, 198].map((x) => circ(x, 552, 56, "#26262B") + circ(x, 552, 28, CHROME) + circ(x, 552, 9, "#8E979D")).join("");
    // the ribbon over the bonnet, the flowers
    s += path("M-296 420 L-150 372 L-146 384 L-292 434Z", "#FBF8F0") + path("M-236 388 q-26 -30 -40 -6 q6 22 40 6 q26 -32 42 -8 q-6 24 -42 8Z", "#FBF8F0") + circ(-236, 387, 10, "#F08BA6");
    return s;
  }
  const carX = (t) => lerp(1250, 196, E(c.car, c.car + 0.5, t, eo)) + 900 * E(c.phOut, c.phOut + 0.2, t);
  function streetSet() {
    makeSet("str", [
      { Z: 1200, html: svgAt(-3000, -2400, 6000, 3060, facade("#9FD3C7", "#8CC4B7", "#5FA394", "#F4A65E")) },
      { Z: 1190, html: svgAt(-5000, 590, 10000, 1410, pave()) },
      { Z: 1000, html: P2.el("dm", LOOK.dam, 0, GY) + svgAt(-600, -200, 1200, 1000, armP("dmR", LOOK.dam)) },
      { Z: 941, html: P2.el("km", LOOK.kum, 0, 0), on: (t) => t >= c.car },
      { Z: 940, html: svgAt(-700, 0, 1600, 800, `<g id="carA">${carBody()}</g>`), on: (t) => t >= c.car },
      { Z: 934, html: svgAt(-700, 0, 1600, 800, armP("kmL", LOOK.kum) + armP("kmR", LOOK.kum) + miniPhone("kmp") + `<g id="kmF">${fingers("kmf", S.a)}</g>`), on: (t) => t >= c.car },
    ]);
  }

  /* ---------------------------------------------------------------- THE WEDDING HALL ---------------------------------------------------------------- */
  const PCOL = ["#F08BA6", "#F6C65B", "#8FC7BD", "#FFFFFF", "#E8805A"];
  function hallWall() {
    let s = rect(-3000, -2400, 6000, 3400, "#F7D9C4");
    for (let x = -3000; x < 3000; x += 130) s += rect(x, -2400, 50, 2900, "rgba(255,255,255,.28)");
    s += rect(-3000, 470, 6000, 800, "#E7A88E") + rect(-3000, 456, 6000, 20, "#FBF3DF");
    return s;
  }
  function banner() {
    let s = rect(-392, -196, 784, 292, "#FFFFFF", 26) + rect(-378, -182, 756, 264, "none", 18, `stroke="#F08BA6" stroke-width="6"`);
    s += portrait(LOOK.dam, -238, -62, 92, "#BFE0EA") + portrait(LOOK.sanja, 238, -62, 92, "#F9D3DC") + heart(0, -82, 2.0, "#E5475B");
    s += txt(0, 62, 44, "#7A4A5A", "DAMIR I SANJA", 'letter-spacing="1"');
    return s;
  }
  const podium = () => rect(-300, 374, 600, 30, "#FBF3DF", 8) + rect(-284, 402, 568, 240, "#D98F78");
  const bottle = (x, f) => path(`M${x - 13} 498 V440 Q${x - 13} 426 ${x - 6} 420 V396 H${x + 6} V420 Q${x + 13} 426 ${x + 13} 440 V498Z`, f) + rect(x - 13, 450, 26, 24, "#FBF8F0") + rect(x - 7, 390, 14, 9, "#D8453C", 2);
  const glassJ = (x, f) => path(`M${x - 14} 456 H${x + 14} L${x + 10} 498 H${x - 10}Z`, "rgba(255,255,255,.75)") + path(`M${x - 12.6} 468 H${x + 12.6} L${x + 9.6} 496 H${x - 9.6}Z`, f);
  const roast = (x) => ell(x, 496, 66, 14, "#FFFFFF") + ell(x, 493, 52, 9, "#E9E4D8") + path(`M${x - 40} 490 Q${x - 36} 458 ${x - 6} 456 Q${x + 34} 454 ${x + 40} 488 Q${x} 498 ${x - 40} 490Z`, "#A8602F") + path(`M${x - 30} 478 Q${x - 10} 462 ${x + 20} 464`, "none", 'stroke="#C98148" stroke-width="5" stroke-linecap="round"') + line(`M${x + 34} 470 L${x + 54} 456`, "#F4EEE2", 9) + circ(x + 56, 452, 6, "#F4EEE2") + circ(x - 48, 488, 7, "#5FA45A") + circ(x - 56, 492, 6, "#78B86C");
  function tableH() {
    let s = rect(-640, 500, 1280, 420, "#FFFFFF", 8) + rect(-650, 490, 1300, 22, "#FFFFFF", 11) + rect(-650, 506, 1300, 7, "#E4DACC", 3);
    for (let i = 0; i < 16; i++) s += rect(-624 + i * 80, 514, 34, 406, "#FBEDE8");
    for (let i = 0; i < 8; i++) { const x = -640 + i * 160; s += path(`M${x} 512 Q${x + 80} 622 ${x + 160} 512Z`, "#F9D3DC") + circ(x, 522, 14, "#F08BA6"); }
    return s + `<g id="plat"><g transform="translate(0 -172) scale(1.35)">${roast(0)}</g></g>` + bottle(10, "#E8805A") + glassJ(-34, "#F2A65A") + glassJ(48, "#F2A65A") + bottle(-240, "#5FA45A") + bottle(246, "#E8805A") + roast(-132) + roast(134) + `<g id="cellB">${rect(-212, 484, 62, 12, "#16181B", 5)}${rect(-208, 482, 54, 4, "#5FC27E", 2)}</g>`;
  }
  const forkG = () => `<g id="fork">${line("M0 34 L0 -30", CHROME, 7)}${rect(-9, -52, 4, 22, CHROME, 2)}${rect(-2, -52, 4, 22, CHROME, 2)}${rect(5, -52, 4, 22, CHROME, 2)}${rect(-10, -34, 20, 8, CHROME, 3)}<g id="bite">${path("M-20 -50 Q-16 -76 4 -74 Q24 -70 20 -50 Q0 -42 -20 -50Z", "#A8602F")}</g></g>`;
  function hallSet() {
    makeSet("hall", [
      { Z: 1600, html: svgAt(-3000, -2400, 6000, 3400, hallWall()) },
      { Z: 1400, html: svgAt(-1400, -700, 2800, 900, bulbs(-1200, 0, -330, 90, 13, PCOL) + bulbs(0, 1200, -330, 90, 13, PCOL) + bulbs(-700, 700, -430, 110, 15, PCOL)) },
      { Z: 1250, html: svgAt(-500, -300, 1000, 500, `<g id="bann">${banner()}</g>`) },
      { Z: 1240, html: svgAt(-500, 300, 1000, 500, podium()) + P2.el("cd", LOOK.damC, -62, 386) + P2.el("cs2", LOOK.sanja, 62, 386), on: (t) => t >= c.hall },
      { Z: 1060, html: P2.el("u1", LOOK.amidza, -345, FY) + P2.el("u2", LOOK.nana, 340, FY) },
      { Z: 1000, html: P2.el("mb", LOOK.maj, BX, FY) },
      { Z: 1000, html: P2.el("te", LOOK.tetka, NX, FY), on: (t) => t < c.hall },
      { Z: 1000, html: P2.el("dn", LOOK.denS, NX, FY), on: (t) => t >= c.hall },
      { Z: 980, html: svgAt(-660, 360, 1320, 600, tableH()) },
      { Z: 976, html: svgAt(-660, 0, 1320, 800, armP("mbL", LOOK.maj) + `<g id="mbp">${rect(-11, -38, 22, 76, "#16181B", 8)}</g><g id="mbF">${fingers("mbf", S.b)}</g>` + forkG() + armP("mbR", LOOK.maj) + `<g id="dnA">${armP("dnL", LOOK.denS) + armP("dnR", LOOK.denS)}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- TWO MORE WEDDINGS, and the next groom ---------------------------------------------------------------- */
  const plainWall = (f, st, cols, y = 20) => rect(-3000, -2400, 6000, 4600, f) + Array.from({ length: 46 }, (_, i) => rect(-3000 + i * 130, -2400, 46, 4600, st)).join("") + bulbs(-900, 0, y, 60, 11, cols) + bulbs(0, 900, y, 60, 11, cols);
  const balloons = (x, y, cols) => cols.map((f, i) => { const bx = x + [-46, 40, 0][i], by = y + [10, 0, -60][i]; return line(`M${bx} ${by + 44} Q${bx + 8} ${by + 120} ${x} ${y + 210}`, "#8A7A6A", 3) + ell(bx, by, 40, 50, f) + path(`M${bx - 6} ${by + 56} L${bx} ${by + 48} L${bx + 6} ${by + 56}Z`, f); }).join("");
  function smallSets() {
    makeSet("w2", [
      { Z: 1300, html: svgAt(-3000, -2400, 6000, 4600, plainWall("#B9A6DA", "rgba(255,255,255,.16)", ["#F6C65B", "#FFFFFF", "#F08BA6"])) },
      { Z: 1200, html: svgAt(-800, -200, 1600, 800, balloons(-290, 230, ["#F08BA6", "#F6C65B", "#8FC7BD"]) + balloons(290, 230, ["#8FC7BD", "#F08BA6", "#FFFFFF"])) },
      { Z: 1000, html: P2.el("a2", LOOK.f2, 0, GY) + svgAt(-400, -100, 800, 800, scissG("sc2") + armP("a2R", LOOK.f2)) },
    ]);
    makeSet("w3", [
      { Z: 1300, html: svgAt(-3000, -2400, 6000, 4600, plainWall("#F6CE6B", "rgba(255,255,255,.22)", ["#E5475B", "#FFFFFF", "#3F8FA8"])) },
      { Z: 1200, html: svgAt(-800, -200, 1600, 800, balloons(-290, 230, ["#E5475B", "#FFFFFF", "#3F8FA8"]) + balloons(290, 230, ["#3F8FA8", "#E5475B", "#FFFFFF"])) },
      { Z: 1000, html: P2.el("a3", LOOK.f3, 0, GY) + svgAt(-400, -100, 800, 800, scissG("sc3") + armP("a3R", LOOK.f3)) },
    ]);
    makeSet("nx", [
      { Z: 1200, html: svgAt(-3000, -2400, 6000, 3060, facade("#F0A7A0", "#E39389", "#C97268", "", 1) + rect(60, 60, 260, 540, "#FBF3DF", 6) + rect(82, 82, 216, 518, "#3F8FA8") + rect(104, 110, 172, 220, "#CFE6EA", 6)) },
      { Z: 1000, html: P2.el("nv", LOOK.novi, 0, GY) },
    ]);
  }

  /* ---------------------------------------------------------------- DENIS'S SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 66, RY = 452, RS = 1.16;
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, "#FBE3B0");
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, "rgba(255,255,255,.3)");
    return s + rect(-4200, 230, 8400, 1400, "#4F9DB0") + rect(-4200, 214, 8400, 24, "#FBF3DF");
  }
  function shopThings() {
    let s = rect(-350, -250, 250, 300, "#8A5A3B", 14) + rect(-334, -234, 218, 268, "#E6F3F6", 8) + path("M-334 -60 L-200 -234 H-146 L-334 20Z", "rgba(255,255,255,.6)") + rect(-366, 70, 282, 20, "#8A5A3B", 6) + rect(-340, 32, 24, 38, "#D8453C", 5) + rect(-304, 24, 22, 46, "#2F5FA8", 5) + rect(-268, 38, 26, 32, "#E7B23C", 5) + rect(-176, 30, 20, 40, "#5B8C5A", 5);
    return s + clockG("sc", 286, -60, 56);
  }
  const lapS = (pc) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const knuck = (id) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5)).join("")}</g>`;
  /* the invitation: the same two portraits as on the banner */
  const invite = () => `<g id="inv">${rect(-86, -112, 172, 224, "#FFFFFF", 12)}${rect(-77, -103, 154, 206, "none", 8, 'stroke="#F08BA6" stroke-width="4"')}${portrait(LOOK.dam, 0, -36, 50, "#BFE0EA")}${heart(0, 34, 0.5, "#E5475B")}${txt(0, 72, 25, "#7A4A5A", "DAMIR")}${txt(0, 96, 19, "#7A4A5A", "I SANJA")}</g>`;
  function shopSet() {
    makeSet("sal", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1250, html: svgAt(-900, -500, 1800, 1300, shopThings()) },
      { Z: 1000, html: P2.el("ed", LOOK.den, RX, RY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("ct", LOOK.dam, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lapS("#2F3B57") + `<g id="cape">${cape()}</g>`) },
      { Z: 990, html: svgAt(-500, -300, 1000, 1000, armP("edL", LOOK.den, 31) + scissG("sci") + knuck("edK") + armP("edR", LOOK.den, 31) + invite() + `<g id="edF">${fingers("edf", S.b)}</g>`) },
    ]);
  }
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31";
  function chairBack() {
    let s = rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6);
    s += rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
    return s;
  }
  function chairFront() {
    let s = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8);
    s += rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    s += rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
    return s;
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
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const DMX = (t) => lerp(-78, -140, E(c.car + 0.05, c.car + 0.5, t));
  function poseStr(t) {
    const X = DMX(t); poseClock("ck", CK.x, CK.y, t < c.tri ? 720 + t / 8 : 727 + (t - c.tri) / 4);
    setA("sgn", "opacity", t < c.car ? 1 : 0); setA("ckG", "opacity", t >= c.tri && t < c.kum + 0.1 ? 0 : 1); const car = t >= c.car, tri = t >= c.tri && t < c.kum, k2 = t >= c.kum, s = { x: X, ear: k2 ? 0 : 1, noR: 1, bob: 1.6 * fl(t, 3.2), head: 2 * fl(t, 2.2), mood: "fear", look: 0, blink: blink(t, 0.3) };
    if (t < c.split) { s.mood = t < c.sign ? "fear" : "smile"; s.look = t < c.sign ? -5 + 10 * E(0.5, 0.8, t) : 0; s.bob = 3 * Math.abs(fl(t, 6)); }
    else if (t < c.ask) { s.mood = "flat"; s.lookY = -5; }
    else if (t < c.big) { s.mood = t < c.mstop ? "innocent" : "flat"; s.lookY = -5; s.wide = t < c.mstop ? 1 : 1.08; }
    else if (t < c.back) { s.mood = "shock"; s.wide = 1.3; s.pupS = 0.65; s.blink = 0; s.lookY = -2; s.bob = 8 * spring(t, c.big, 22, 6); s.head = 0; }
    else if (t < c.hang) { s.mood = t < LE("g3") + 0.1 ? "sad" : "fearD"; s.lookY = -5; s.head = 3 * fl(t, 5); }
    else if (t < c.tri) { s.mood = t < c.car + 0.3 ? "flat" : "fear"; s.look = car ? 6 : 0; s.faceX = car ? 5 : 0; s.wide = car ? 1.15 : 1; s.head = car ? 3 : 0; }
    else if (tri) { const dn = t >= c.tri3; s.mood = dn ? "sad" : "fear"; s.lookY = dn ? 5 : -6; s.head = dn ? 4 : -2; }
    else { s.mood = t > c.kum + 0.5 ? "surprised" : "flat"; s.look = 6; s.faceX = 5; }
    P2.pose(byId("dm"), s);
    const B = shoulder(0, GY, 1, s, 1), up = t < c.split ? E(c.sign - 0.06, c.sign + 0.12, t) * (1 - E(c.split - 0.3, c.split, t)) : t >= c.back && t < c.hang ? E(c.back, c.back + 0.2, t) : t >= c.big && t < c.back ? 0 : 0;
    /* his free hand: at the flower (he is the groom), then at the wild hair */
    const rest = [X + 70, 470 + 2 * fl(t, 2)], R = t < c.split ? L2(rest, [X + 34, 404], up) : t >= c.back && t < c.hang ? L2(rest, [X + 98, 226 + 6 * fl(t, 7)], up) : rest;
    drawArm("dmR", B, R, 1, { need: 130, down: t < c.split, elbow: t < c.split && up > 0.02 ? L2([X + 84, 430], [X + 88, 448], up) : null });
    if (!car) return;
    const CX = carX(t), jx = t < c.car + 0.9 ? 5 * spring(t, c.car + 0.42, 22, 5) : 0, bo = 2 * fl(t, 16);
    setA("carA", "transform", `translate(${f1(CX)} ${f1(60 + bo * 0.5 + jx)})`);
    const m = { noL: 1, noR: 1, x: CX + 8, y: 520 + jx, s: 0.94, mood: k2 ? "smile" : tri ? "flat" : "cheer", look: -6, faceX: -5, head: -4 + 2.4 * fl(t, 3), bob: 1.5 * fl(t, 2.6), blink: blink(t, 0.8) }; P2.pose(byId("km"), m);
    const KL = shoulder(0, 0, 0.94, m, 0), KR = shoulder(0, 0, 0.94, m, 1), H = k2 ? [CX - 118 + 2 * fl(t, 3), 246 - 12 * E(c.kum, c.kum + 0.2, t)] : [CX - 92, tri ? 320 : 196 + 10 * fl(t, 9)];
    drawArm("kmL", KL, H, 0, { need: 122, down: k2 || tri }); drawArm("kmR", KR, [CX + 92, 322], 1, { need: 120 }); setA("kmp", "opacity", k2 ? 1 : 0); setA("kmF", "opacity", k2 ? 1 : 0); setA("kmp", "transform", `translate(${f1(H[0])} ${f1(H[1] - 26)}) rotate(-6)`); setA("kmF", "transform", `translate(${f1(H[0])} ${f1(H[1] - 14)})`);
  }
  /* ---------- the hall: first the call, then the real wedding ---------- */
  function poseHall(t) {
    const w = t >= c.hall, wv = t >= c.wave && t < c.back + 0.2, eat = (p) => 0.5 + 0.5 * fl(t, 3.4, p);
    const guest = (id, mood, p, o = {}) => P2.pose(byId(id), Object.assign({ mood: wv ? "cheer" : mood, look: wv ? 0 : 4 * fl(t, 0.8, p), head: wv ? 4 * fl(t, 7, p) : 2 * fl(t, 1.7, p), bob: wv ? 5 * Math.abs(fl(t, 7, p)) : 1.5 * fl(t, 2, p), blink: wv ? 0 : blink(t, p), armR: wv ? -146 + 16 * fl(t, 13, p) : -4, armL: 4 }, o));
    guest("u1", "smile", 0.4, { armR: 4, armL: wv ? 146 + 16 * fl(t, 13) : 4 }); guest("u2", "smile", 1.2); if (!w) guest("te", "smile", 2.1);
    setA("plat", "transform", `translate(${f1(lerp(620, -24, E(c.roast, c.roast + 0.4, t, eo)))} 0)`); setA("bann", "transform", `translate(0 ${w ? -146 : 0}) rotate(${f1(0.5 * fl(t, 1.4))} 0 -200)`);
    /* the barber */
    const st = t >= c.stare, call = !w || (t >= c.hall && t < c.down) || t >= c.next + 0.02, s = { noL: 1, noR: 1, mood: "smile", look: 0, head: 1.6 * fl(t, 2), bob: 1.4 * fl(t, 2.2), blink: blink(t, 0.6) };
    if (!w) {
      if (t < c.mstop) s.mood = "smile"; else if (t < c.big) { s.mood = "flat"; s.look = lerp(0, 6, E(c.turn, c.turn + 0.16, t)); s.lookY = -6 * E(c.turn, c.turn + 0.16, t); s.head = -5 * E(c.turn, c.turn + 0.16, t); s.blink = 0; }
      else if (t < c.back) { s.mood = t < c.wave ? "innocent" : "grin"; s.head = -2 * (t < c.wave); }
      else if (t < c.roast) { s.mood = "innocent"; s.head = 4 * fl(t, 5); } else { s.mood = "happy"; s.look = -5; s.lookY = 6; s.blink = 0; }
    } else if (t < c.down) { s.mood = "angry"; s.head = 4 * fl(t, 9); s.bob = 3 * Math.abs(fl(t, 8)); }
    else if (t < c.push) { s.mood = "stern"; s.look = 6; s.faceX = 5; s.head = 3; } else if (t < c.ring2) { s.mood = "surprised"; s.look = 6; s.lookY = 5; s.faceX = 5; s.head = 4; s.wide = 1.12; }
    else if (t < c.next) { s.mood = "flat"; s.look = -4; s.lookY = 6; s.head = -2; } else { s.mood = st ? "dead" : "fear"; s.look = 0; s.head = st ? 0 : 2 * fl(t, 3); s.blink = st ? (inW(t, c.stare + 0.34, c.stare + 0.44) ? 1 : 0) : 0; s.wide = st ? 1 : 1.15; }
    P2.pose(byId("mb"), s);
    const A = shoulder(BX, FY, 1, s, 0), B = shoulder(BX, FY, 1, s, 1), hd = (s.head || 0) * 1.2;
    const kEar = !w ? 1 : t < c.down ? 1 : t < c.next ? 1 - E(c.down, c.down + 0.2, t) : E(c.next, c.next + 0.2, t), L = L2([-180, 474], [BX - 70 + hd * 0.6, FY - 312 - s.bob], kEar); void call;
    drawArm("mbL", A, L, 0, { need: 150 }); const pv = kEar > 0.04 ? 1 : 0;
    setA("mbp", "opacity", pv); setA("mbF", "opacity", pv); setA("mbp", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1] - 10)}) rotate(${f1(lerp(70, 8, kEar))})`); setA("mbF", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1])})`);
    setA("cellB", "opacity", w && !pv ? 1 : 0); const bz = t >= c.ring2 && t < c.next ? 3 * fl(t, 70) : 0; setA("cellB", "transform", `translate(${f1(bz)} 0)`);
    const m0 = !w ? (t >= c.roast ? E(c.roast, c.roast + 0.28, t) : t < c.mstop ? eat(0) * 0.35 : 0) : t >= c.push - 0.3 ? 0 : 0.2, fk = [lerp(BX + 60, BX + 18, m0), lerp(458, 440, m0)];
    drawArm("mbR", B, fk, 1, { need: 128, down: 1 }); setA("fork", "transform", `translate(${f1(fk[0])} ${f1(fk[1] - 8)}) rotate(${f1(lerp(8, -14, m0))})`); setA("bite", "opacity", 1);
    setA("dnA", "opacity", w ? 1 : 0);
    if (!w) return;
    /* Denis eats in peace; the couple dances */
    const d = { noL: 1, noR: 1, mood: st ? "innocent" : t >= c.push ? (t >= c.next ? "flat" : "smirk") : "smile", look: t >= c.push && t < c.next ? -5 : st ? -6 : 0, faceX: t >= c.push && t < c.next ? -4 : 0, lookY: t < c.down ? 5 : 0, head: 2 * fl(t, 1.8, 1), bob: 1.6 * fl(t, 2.4, 1), blink: blink(t, 1.4) }; P2.pose(byId("dn"), d);
    const C = shoulder(NX, FY, 1, d, 0), D = shoulder(NX, FY, 1, d, 1); drawArm("dnL", C, [NX - 76, 488], 0, { need: 128 }); drawArm("dnR", D, [NX + 74, 470 - 8 * eat(1)], 1, { need: 124, down: 1 });
    const sw = fl(t, 5.2), g = { mood: "happy", lean: 4 * sw, x: 10 * sw, bob: 5 * Math.abs(fl(t, 5.2)), armL: 60 + 10 * sw, armR: -50 + 10 * sw, s: 0.94, look: 5 }; P2.pose(byId("cd"), g); P2.pose(byId("cs2"), Object.assign({}, g, { look: -5, lean: 4 * sw, armL: 50, armR: -60 + 10 * sw }));
  }
  function poseSmall(n, t) {
    const snip = (id, arm, H, rot) => { const st = { bob: 0 }, k = Math.max(0, fl(t, 18)); drawArm(arm, shoulder(0, GY, 1, st, 1), H, 1, { need: 130 }); setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(rot)}) translate(0 -18)`); setA(`${id}A`, "transform", `rotate(${f1(-14 * k)})`); setA(`${id}B`, "transform", `rotate(${f1(14 * k)})`); };
    if (n === "w2") snip("sc2", "a2R", [104 + 8 * fl(t, 7), 262], 10); if (n === "w3") snip("sc3", "a3R", [100, 290 + 4 * fl(t, 5)], 8);
    if (n === "w2") P2.pose(byId("a2"), { ear: 1, noR: 1, mood: t < LS("a2") + 0.2 ? "smile" : "grin", head: 3 * fl(t, 4), blink: blink(t, 0.2) });
    else if (n === "w3") P2.pose(byId("a3"), { ear: 1, noR: 1, mood: "smirk", head: 2.5 * fl(t, 3), blink: blink(t, 0.5) });
    else P2.pose(byId("nv"), { ear: 1, mood: t < c.stare ? (t < wT("x1", "Ženim") ? "fear" : "smile") : "innocent", head: 2 * fl(t, 2.2), bob: t < c.stare ? 3 * Math.abs(fl(t, 6)) : 1.4 * fl(t, 2), lookY: t < c.stare ? 0 : -6, blink: blink(t, 0.9), armR: -6 });
  }
  /* ---------- Denis's shop ---------- */
  function poseSal(t) {
    const inv = t >= c.inv, sm2 = t >= c.same, out = E(c.inv, c.inv + 0.3, t, (x) => backO(x, 1.2));
    poseClock("sc", 286, -60, 780 + t / 60);
    const e = { s: RS, noL: 1, noR: 1, mood: inv ? (sm2 ? (t > LE("d2") ? "grin" : "innocent") : "flat") : "smile", look: inv ? (sm2 && t > LS("d2") ? -3 : 5) : -3, lookY: inv ? 5 : 5, faceX: inv ? 3 : -2, wide: sm2 ? 1.2 : 1, head: inv ? 4 : 2 * fl(t, 2), bob: 1.2 * fl(t, 2) + 6 * spring(t, c.same, 20, 6), blink: inv ? 0 : blink(t, 0.9) };
    P2.pose(byId("ed"), e); const SL = shoulder(RX, RY, RS, e, 0), SR = shoulder(RX, RY, RS, e, 1);
    const H = inv ? [-70, 214] : [lerp(-64, -44, 0.5 + 0.5 * fl(t, 9)), 222 + 8 * fl(t, 9)], sn = inv ? 0.4 : Math.max(0, fl(t, 24)), hr = 62;
    setA("sciA", "transform", `rotate(${f1(-16 * sn)})`); setA("sciB", "transform", `rotate(${f1(16 * sn)})`); setA("sci", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr}) translate(0 -18)`); setA("edK", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr})`);
    drawArm("edL", SL, H, 0, { need: 190, sleeve: 0.4 });
    const V = [172, 292], W = L2([128, 372], V, out); drawArm("edR", SR, inv ? W : [128, 372], 1, { need: 200, sleeve: 0.4 });
    setA("inv", "opacity", inv ? 1 : 0); setA("edF", "opacity", inv ? 1 : 0); setA("inv", "transform", `translate(${f1(W[0] + 4)} ${f1(W[1] + 102 * (0.5 + 0.5 * out))}) rotate(${f1(5 - 2 * out + 1.5 * fl(t, 3))}) scale(${f1(0.5 + 0.5 * out)})`); setA("edF", "transform", `translate(${f1(W[0])} ${f1(W[1] + 8)}) rotate(90)`);
    P2.pose(byId("ct"), { sit: SIT, noL: 1, noR: 1, mood: inv ? (sm2 ? "shock" : "flat") : t >= c.svadba ? "smile" : "smile", look: inv ? 6 : 0, lookY: inv ? 0 : t >= LS("g4") - 0.1 ? -6 : 0, faceX: inv ? 5 : 0, wide: sm2 ? 1.28 : 1, pupS: sm2 ? 0.7 : 1, head: inv ? 2 : 1.6 * fl(t, 2), bob: 1.2 * fl(t, 2), blink: inv ? 0 : blink(t, 0.3) });
    setA("cape", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
  }
  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    o0: cam(36, 268, 1.94), o0b: cam(34, 272, 2.04), o1: cam(22, 318, 2.5), o1b: cam(20, 316, 2.6), sp: cam(16, 336, 2.36),
    h0: cam(BX + 14, 384, 2.4), h0b: cam(BX + 14, 378, 2.55), hb: cam(0, 182, 1.24), hbb: cam(0, 186, 1.3),
    car0: cam(46, 322, 1.92), car0b: cam(50, 316, 2.0), tr: cam(-140, 306, 2.3), km: cam(74, 284, 2.16), kmb: cam(78, 278, 2.26),
    s0: cam(10, 262, 2.0), s0b: cam(14, 252, 2.1), s1: cam(34, 262, 2.3), s1b: cam(40, 270, 2.36), s2: cam(78, 336, 2.62), s2b: cam(82, 338, 2.74),
    a0: cam(0, 96, 2.75, 0, 1240), a0b: cam(0, 104, 2.95, 0, 1240), a1: cam(0, 266, 2.06), a1b: cam(0, 270, 2.16), a2: cam(4, 268, 2.56), a2b: cam(6, 268, 2.68), a3: cam(-6, 352, 2.12), a3b: cam(-6, 354, 2.22),
    n0: cam(0, 336, 2.42), n0b: cam(0, 332, 2.5),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }];
    if (t < c.phOut + 0.04 && t < c.sal) {
      /* where the line between the two callers is */
      let sp = 0; if (t >= c.split) sp = lerp(0, 950, E(c.split, c.split + 0.24, t, eo));
      if (t >= c.big) sp = lerp(950, 1270, E(c.big, c.big + 0.22, t, (x) => backO(x, 0.6)));
      if (t >= c.back) sp = lerp(1270, 950, E(c.back, c.back + 0.26, t)); if (t >= c.hang) sp = lerp(950, 0, E(c.hang, c.hang + 0.2, t, e3));
      const b3 = lerp(0, 630, E(c.tri, c.tri + 0.24, t, eo) * (1 - E(c.kum, c.kum + 0.22, t))), e3y = lerp(1920, 1290, E(c.tri3, c.tri3 + 0.24, t, eo) * (1 - E(c.kum, c.kum + 0.22, t)));
      const top = t >= c.tri ? b3 : sp, y0 = top > 1 ? top + BAR : 0, y1 = e3y < 1919 ? e3y - BAR : 1920, cy = (y0 + y1) / 2, out = [];
      let C;
      if (t < c.sign) C = M(t, SH.o0, SH.o0b, 0, c.sign); else if (t < c.split) C = W(t, SH.o0b, M(t, SH.o1, SH.o1b, c.sign, c.split), c.sign, 0.26);
      else if (t < c.car) C = drift(W(t, SH.o1b, SH.sp, c.split, 0.26), t, 0.3);
      else if (t < c.tri) C = W(t, SH.sp, M(t, SH.car0, SH.car0b, c.car, c.tri), c.car + 0.04, 0.4);
      else if (t < c.kum) C = drift(W(t, SH.car0b, SH.tr, c.tri, 0.26), t, 0.3);
      else C = W(t, SH.tr, M(t, SH.km, SH.kmb, c.kum, c.phOut), c.kum, 0.26);
      C = jolt(C, t, c.car + 0.42, 1);
      if (t >= c.split && t < c.hang + 0.2) {
        const H = t < c.big ? M(t, SH.h0, SH.h0b, c.split, c.big) : t < c.back ? W(t, SH.h0b, M(t, SH.hb, SH.hbb, c.big, c.back), c.big, 0.22, (x) => backO(x, 0.5)) : W(t, SH.hbb, M(t, SH.h0, SH.h0b, c.back, c.hang), c.back, 0.26);
        out.push({ s: "hall", C: H, cy: sp <= 950 ? sp - 475 : sp / 2, y0: 0, y1: sp });
      }
      if (t >= c.tri && b3 > 1) out.push({ s: "w2", C: drift(cam(0, 300, 1.9), t, 0.4), cy: b3 - 315, y0: 0, y1: b3 });
      if (t >= c.tri3 && e3y < 1919) out.push({ s: "w3", C: drift(cam(0, 300, 1.9), t, 0.4), cy: e3y + 345, y0: e3y, y1: 1920 });
      out.push({ s: "str", C, cy, y0, y1 });
      return out;
    }
    if (t < c.hall) {
      const i = 1 - clamp((t - c.sal) / WH);
      let C = t < c.inv ? (t < c.svadba ? M(t, SH.s0, SH.s0b, c.sal, c.svadba) : W(t, SH.s0b, M(t, SH.s1, SH.s1b, c.svadba, c.inv), c.svadba, 0.4)) : t < c.same ? SH.s1b : W(t, SH.s1b, M(t, SH.s2, SH.s2b, c.same, c.hall), c.same, 0.18, (x) => backO(x, 0.7));
      if (t < c.sal + WH) C = Object.assign({}, C, { x: C.x - 380 * i * i * i });
      return full("sal", drift(C, t, 0.3));
    }
    const i = 1 - clamp((t - c.hall) / WH), nq = E(c.next, c.next + 0.24, t, eo), cut = lerp(1920, 950, nq);
    let C = t < c.table ? M(t, SH.a0, SH.a0b, c.hall, c.table) : t < c.down ? W(t, SH.a0b, M(t, SH.a1, SH.a1b, c.table, c.down), c.table, 0.36) : t < c.next ? W(t, SH.a1b, M(t, SH.a2, SH.a2b, c.down, c.next), c.down, 0.3) : W(t, SH.a2b, M(t, SH.a3, SH.a3b, c.next, c.logoUp + 0.4), c.next, 0.24);
    if (t < c.hall + WH) C = Object.assign({}, C, { x: C.x - 380 * i * i * i });
    const out = [{ s: "hall", C: drift(C, t, 0.3), cy: lerp(960, 475, nq), y0: 0, y1: cut }];
    if (t >= c.next) out.push({ s: "nx", C: drift(M(t, SH.n0, SH.n0b, c.next, c.logoUp), t, 0.3), cy: cut + BAR + 475, y0: cut + BAR, y1: 1920 });
    return out;
  }

  /* ================= the line between the callers + the notifications ================= */
  function barBuild() {
    const d = document.createElement("div"); d.id = "bars"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    const ph = (id) => `<g id="${id}"><rect x="-20" y="0" width="1120" height="${BAR}" fill="#FFFFFF"/></g>`;
    d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${ph("barA")}${ph("barB")}<g id="callI">${circ(0, 0, 52, "#FFFFFF")}${circ(0, 0, 42, "#2FBF5B")}<path transform="translate(-23 -23) scale(1.92)" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" fill="#FFFFFF"/></g></svg>`;
    host().parentNode.appendChild(d);
    ["bnP", "bnQ"].forEach((id, i) => { const e = byId(id), [m, s] = Z.push[i];
      e.innerHTML = `<div class="ai"><svg width="92" height="84" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="48" stroke-linecap="round" stroke-linejoin="round">${byId("logo-src").innerHTML}</svg></div><div class="tx"><div class="h"><span>Chairo</span><span>sada</span></div><div class="m">${m}</div><div class="s">${s}</div></div>`;
      e.style.visibility = "hidden"; });
  }
  function overAt(t, P) {
    const bar = (id, y, on) => { setA(id, "visibility", on ? "visible" : "hidden"); if (on) setA(id, "transform", `translate(0 ${f1(y)})`); };
    const st = P.find((p) => p.s === "str"), nx = P.find((p) => p.s === "nx"); let a = null, b = null;
    if (st) { if (st.y0 > 1) a = st.y0 - BAR; if (st.y1 < 1919) b = st.y1; } if (nx) a = nx.y0 - BAR;
    bar("barA", a || 0, a !== null); bar("barB", b || 0, b !== null);
    const call = (t >= c.split && t < c.hang + 0.2) || t >= c.next; setA("callI", "visibility", call && a !== null ? "visible" : "hidden"); if (call && a !== null) setA("callI", "transform", `translate(540 ${f1(a + BAR / 2)}) scale(${f1(10 * (1 + 0.06 * fl(t, 8))) / 10})`);
    ["bnP", "bnQ"].forEach((id, i) => { const e = byId(id), t0 = c.push + i * 0.5, on = t >= t0 && t < c.next; if (e.__v !== on) { e.style.visibility = on ? "visible" : "hidden"; e.__v = on; } if (!on) return;
      const q = backO(clamp((t - t0) / 0.2), 1.3), shove = i === 0 ? 214 * E(c.push + 0.5, c.push + 0.66, t, eo) : 0; e.style.transform = `translate(540px,${f1(1432 + shove)}px) scale(${(0.4 + 0.6 * q).toFixed(3)})`; });
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    streetSet(); hallSet(); smallSets(); shopSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { str: poseStr, hall: poseHall, sal: poseSal, w2: (t) => poseSmall("w2", t), w3: (t) => poseSmall("w3", t), nx: (t) => poseSmall("nx", t) };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), P = shot(t); PANELS = P; camNow = P[0].C;
    for (const n in SETS) { const v = P.some((p) => p.s === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const p of P) {
      const set = SETS[p.s], C0 = p.C, one = P.length === 1, dy = p.cy - 960, rt = one ? `rotate(${C0.r.toFixed(3)}deg)` : `translateY(${dy.toFixed(2)}px)`, cl = one ? "none" : `inset(${(p.y0 - dy).toFixed(2)}px 0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`;
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; } if (set.__cl !== cl) { set.el.style.clipPath = cl; set.__cl = cl; }
      for (const L of set.L) {
        const vis = L.Z - C0.z >= 190 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
        const k = 1000 / (L.Z - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      POSE[p.s](t);
    }
    overAt(t, P); bubbleAt(t);
    const w = [c.sal, c.hall].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = {
    dm: (t) => ({ s: "str", x: DMX(t) }), mb: () => ({ s: "hall", x: BX, y: 0 }), a2: () => ({ s: "w2", x: 0 }), a3: () => ({ s: "w3", x: 0 }), km: (t) => ({ s: "str", x: carX(t) + 8 }), ed: () => ({ s: "sal", x: RX }), ct: () => ({ s: "sal", x: 0 }), dn: () => ({ s: "hall", x: NX }), nv: () => ({ s: "nx", x: 0 }),
  };
  const BUBS = [
    { who: "dm", dn: 1, bot: 650, a: LS("g1") - 0.04, b: c.sign, lines: ["Majstore, gdje si?"] },
    { who: "dm", dn: 1, bot: 500, a: c.sign, b: c.split, lines: ["Ženim se danas!"] },
    { who: "mb", Tp: 690, a: LS("b1") - 0.05, b: LS("g2") - 0.07, lines: ["Na svadbi sam."] },
    { who: "dm", dn: 1, bot: 1140, a: LS("g2") - 0.05, b: c.mstop + 0.22, lines: ["Na čijoj?"] },
    { who: "mb", Tp: 1010, a: LS("b2") - 0.05, b: c.back - 0.1, lines: ["Na tvojoj."] },
    { who: "dm", dn: 1, bot: 1140, a: LS("g3") - 0.05, b: LS("b3") - 0.07, lines: ["A ko će mene ošišati?"] },
    { who: "mb", Tp: 690, a: LS("b3") - 0.05, b: LS("b4") - 0.07, lines: ["Mislio sam", "da si se ošišao."] },
    { who: "mb", Tp: 690, a: LS("b4") - 0.05, b: c.hang, lines: ["Moram ići,", "stiglo pečenje!"] },
    { who: "km", dn: 1, bot: 480, a: LS("k1") - 0.05, b: c.tri, lines: ["Kume, vjenčanje", "je u dva!"] },
    { who: "a2", Tp: 470, a: LS("a2") - 0.05, b: LS("a3") - 0.07, lines: ["I ja sam na svadbi."] },
    { who: "a3", dn: 1, bot: 1420, a: LS("a3") - 0.05, b: c.kum, lines: ["Subota je, brate."] },
    { who: "km", dn: 1, bot: 500, a: LS("k2") - 0.05, b: c.phIn + 0.04, lines: ["U Chairu", "ima termin."] },
    { who: "ed", dn: 1, bot: 330, a: LS("d1") - 0.05, b: wT("d1", "žena") - 0.05, lines: ["Samo brzo."] },
    { who: "ed", dn: 1, bot: 360, a: wT("d1", "žena") - 0.05, b: LS("g4") - 0.07, lines: ["Žena me vodi", "na neku svadbu."] },
    { who: "ct", Tp: 1560, a: LS("g4") - 0.05, b: c.inv + 0.1, lines: ["Na čiju?"] },
    { who: "ed", Tp: 590, a: LS("d2") - 0.05, b: c.hall, lines: ["Na tvoju."] },
    { who: "mb", dn: 1, bot: 946, a: LS("h1") - 0.05, b: LS("h2") - 0.07, lines: ["Nisam u salonu,", "na svadbi sam!"] },
    { who: "mb", dn: 1, bot: 946, a: LS("h2") - 0.05, b: LS("d3") - 0.07, lines: ["Što tebe", "niko ne zove?"] },
    { who: "dn", dn: 1, bot: 946, a: LS("d3") - 0.05, b: c.next, lines: ["Sami zakažu."] },
    { who: "nv", dn: 1, bot: 1140, a: LS("x1") - 0.05, b: wT("x1", "Ženim") - 0.05, lines: ["Majstore, gdje si?"] },
    { who: "nv", dn: 1, bot: 1140, a: wT("x1", "Ženim") - 0.05, b: LS("b5") - 0.07, lines: ["Ženim se danas!"] },
    { who: "mb", Tp: 700, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Na svadbi sam."] },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length); if (B.dn) { B.Bm = B.bot; B.Tp = B.Bm - H; } else B.Bm = B.Tp + H; }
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
    const W2 = B.w + 2 * BPX, L = 540 - W2 / 2, R = 540 + W2 / 2, h = HEAD[B.who](t), p = PANELS.find((q) => q.s === h.s) || PANELS[0], k = 1000 / (1000 - p.C.z), hx = clamp(540 + k * (h.x - p.C.x), 90, 990);
    const bx = clamp(hx, L + 62, R - 62), tx = bx + clamp(hx - bx, -46, 46), ty = B.dn ? B.Bm + 58 : B.Tp - 58;
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.den, "#FBE3B0"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
