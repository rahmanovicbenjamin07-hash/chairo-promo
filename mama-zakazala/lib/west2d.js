/* lib/west2d.js: "Mama zakazala", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, a multiplane camera, people from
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
  const BK = "#241B18";
  const LOOK = {
    medo: { shirt: "#3B3B42", top: "puffer", hair: "shag", hairC: BK, beard: "wild", beardC: BK, skin: S.b, pants: "#2B2B33", browC: BK, browW: 11, belt: false },
    medoC: { shirt: "#3B3B42", top: "puffer", hair: "fade", hairC: BK, beard: 1, beardC: BK, skin: S.b, pants: "#2B2B33", browC: BK, browW: 11, belt: false },
    bar: { shirt: "#FBF8F0", top: "tee", hair: "side", hairC: "#B5692E", skin: S.a, pants: "#2B3A55", apron: "#2E7A78", browC: "#8A4A1E", browW: 5, belt: false },
    red: { shirt: "#D8453C", top: "hoodie", acc2: "#B8333B", hair: "curly", hairC: "#4A2E20", skin: S.a, pants: "#2B3A55", browC: "#3A2218", belt: false },
    old: { shirt: "#6E8F5A", top: "cardigan", acc2: "#F4EEE2", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", glasses: 1, skin: S.b, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    mama: { shirt: "#D86A8A", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#8A5A4A", lashes: 1, lipC: "#C8343B", earrings: "#E7C266", skin: S.b, pants: "#3A3F4A", browC: "#6A3A2A", browW: 6, belt: false },
  };
  const GY = 640;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const miniPhone = (id, k = 1) => `<g id="${id}"><g transform="scale(${k})">${rect(-21, -40, 42, 80, "#16181B", 9)}${circ(-9, -28, 5, "#3A4048")}${circ(3, -28, 5, "#3A4048")}</g></g>`;
  const clipperG = (id) => `<g id="${id}">${rect(-15, -34, 30, 92, "#1E1E24", 11)}${rect(-15, 4, 30, 9, GOLD)}${path("M-17 -34 H17 L13 -52 H-13Z", "#C9CED3")}${Array.from({ length: 6 }, (_, i) => rect(-12 + i * 4.4, -60, 2.6, 9, "#8E979D")).join("")}</g>`;
  const lolly = (id, a = "#E5475B", b = "#F9C4CC") => `<g id="${id}">${line("M0 34 V-20", "#FBF8F0", 7)}${circ(0, -44, 30, a)}${line("M0 -44 m-15 0 a15 15 0 1 1 15 15 a9 9 0 1 1 -2 -18", b, 6)}</g>`;
  /* warm wood boards + a strip of plaster: a saloon, but a clean, bright one */
  function boards(x0, x1, y0, y1, a = "#E0A560", b = "#D49651", l = "#B97B3C") {
    let s = rect(x0, y0, x1 - x0, y1 - y0, a); for (let x = x0, i = 0; x < x1; x += 92, i++) { if (i % 3 === 1) s += rect(x, y0, 92, y1 - y0, b); s += rect(x, y0, 4, y1 - y0, l); }
    for (let i = 0; i < 26; i++) { const x = x0 + ((i * 377) % (x1 - x0)), y = y0 + 40 + ((i * 211) % Math.max(60, y1 - y0 - 80)); s += ell(x, y, 5, 8, l); }
    return s;
  }

  /* ---------------------------------------------------------------- THE DOOR: he stands in it ---------------------------------------------------------------- */
  const MS = 1.46, DW = 178, DT = -70;
  function streetOut() {
    let s = rect(-2000, -1600, 4000, 2240, "#F9E0A6") + circ(120, -60, 190, "#FBF0C8");
    [[-420, 330, 260, "#E8B98A"], [-150, 250, 300, "#DDA477"], [170, 300, 260, "#E8B98A"], [430, 360, 220, "#DDA477"]].forEach(([x, y, w, f]) => { s += rect(x - w / 2, y, w, 500, f) + path(`M${x - w / 2 - 14} ${y} L${x} ${y - 74} L${x + w / 2 + 14} ${y}Z`, "#B8664A") + rect(x - 50, y + 50, 36, 50, "#FBF3DF") + rect(x + 20, y + 50, 36, 50, "#FBF3DF"); });
    return s + rect(-2000, 600, 4000, 1200, "#E9D2A8");
  }
  function doorWall() {
    const hole = `M${-DW} ${DT} V640 H${DW} V${DT}Z`;
    let s = `<path fill-rule="evenodd" d="M-2400 -1800 H2400 V640 H-2400Z ${hole}" fill="#E0A560"/>`;
    for (let x = -2400, i = 0; x < 2400; x += 92, i++) { const inH = x > -DW - 8 && x < DW; s += rect(x, -1800, 4, inH ? 1800 + DT : 2440, "#B97B3C"); if (i % 3 === 1) { const a = Math.max(x + 4, -2400), w = 88; if (a + w < -DW || a > DW) s += rect(a, -1800, w, 2440, "#D49651"); else s += rect(a, -1800, w, 1800 + DT, "#D49651"); } }
    s += `<path fill-rule="evenodd" d="M${-DW - 34} ${DT - 34} H${DW + 34} V640 H${-DW - 34}Z ${hole}" fill="#8A5A3B"/>`;
    s += rect(-128, DT - 132, 256, 84, INK, 13) + rect(-120, DT - 124, 240, 68, "none", 9, `stroke="${GOLD}" stroke-width="4"`) + txt(0, DT - 73, 50, "#FBF8F0", "FRIZER", 'letter-spacing="2"');
    return s;
  }
  /* one little swing door; origin = the hinge at x 0 */
  const wing = (id, d) => `<g id="${id}">${path(`M0 300 Q${d * 92} 262 ${d * (DW - 4)} 306 V520 H0Z`, "#A8693A")}${[0, 1, 2, 3, 4].map((i) => rect(Math.min(d * 18, d * (DW - 22)), 336 + i * 34, DW - 40, 14, "#8A5130", 6)).join("")}${circ(d * (DW - 22), 414, 9, GOLD)}</g>`;
  const wings = (k) => `<g transform="translate(${-DW} 0)">${wing("wL" + k, 1)}</g><g transform="translate(${DW} 0)">${wing("wR" + k, -1)}</g>`;
  const stepZ = (t) => lerp(1200, 985, E(c.push + 0.16, c.push + 0.72, t, (x) => x));
  function doorSet() {
    makeSet("door", [
      { Z: 1900, html: svgAt(-2000, -1600, 4000, 3400, streetOut()) },
      { Z: 1030, html: svgAt(-2400, -1800, 4800, 2440, doorWall()) },
      { Z: 1030, html: svgAt(-5000, 638, 10000, 1300, planks(638, 1900, 760, { tones: ["#C98A4E", "#BE7F44", "#D2955A", "#B8773C"] })) },
      { Z: 1034, html: svgAt(-400, 200, 800, 400, wings("b")), on: (t) => t >= c.push + 0.42 },
      { Z: 1200, zf: stepZ, html: P2.el("md", LOOK.medo, 0, GY) + svgAt(-700, -200, 1400, 1100, armP("mdL", LOOK.medo, 46) + miniPhone("mdp", 1.5) + armP("mdR", LOOK.medo, 46) + `<g id="lapel"></g><g id="mdF">${fingers("mdf", S.b, 1.6)}</g>`) },
      { Z: 1026, html: svgAt(-400, 200, 800, 400, wings("a")), on: (t) => t < c.push + 0.42 },
    ]);
  }

  /* ---------------------------------------------------------------- THE WAITING BENCH ---------------------------------------------------------------- */
  const R1 = -92, R2 = 104, BY = 660;
  const knees = (x, pc) => [-1, 1].map((d) => { const kx = x + d * 34; return rect(kx - 14, 566, 28, 92, pc, 10) + ell(kx + d * 5, 664, 24, 11, "#1c1c1c") + `<rect x="${kx - 25}" y="524" width="50" height="56" rx="22" fill="${pc}"/>` + line(`M${kx - 16} 575 Q${kx} 583 ${kx + 16} 575`, "rgba(0,0,0,.28)", 3); }).join("");
  function benchWall() {
    let s = rect(-2600, -2000, 5200, 2600, "#F3D9A4") + boards(-2600, 2600, 330, 760) + planks(760, 1500, 760, { tones: ["#C98A4E", "#BE7F44", "#D2955A", "#B8773C"] });
    s += rect(-2600, 316, 5200, 22, "#8A5A3B");
    s += rect(-300, 10, 150, 190, "#8A5A3B", 6) + rect(-286, 24, 122, 162, "#FBF3DF") + path("M-270 170 Q-225 60 -180 170Z", "#D8453C") + circ(-225, 78, 22, "#E0B08A") + rect(170, 30, 150, 150, "#8A5A3B", 6) + rect(184, 44, 122, 122, "#BFE0EA") + path("M184 166 L230 96 L262 136 L282 112 L306 166Z", "#5B8C5A");
    return s;
  }
  function benchSet() {
    makeSet("bench", [
      { Z: 1300, html: svgAt(-2600, -2000, 5200, 3400, benchWall()) },
      { Z: 1040, html: svgAt(-500, 400, 1000, 800, rect(-330, 400, 660, 34, "#8A5A3B", 12) + rect(-330, 455, 660, 34, "#8A5A3B", 12) + rect(-340, 566, 680, 34, "#A8693A", 10) + [-300, 0, 276].map((x) => rect(x, 596, 26, 84, "#8A5A3B", 4)).join("") + ell(0, 684, 340, 14, "#B97B3C")) },
      { Z: 1000, html: P2.el("rd", LOOK.red, R1, BY) + P2.el("ol", LOOK.old, R2, BY) + svgAt(-400, 480, 800, 260, knees(R1, LOOK.red.pants) + knees(R2, LOOK.old.pants)) },
      { Z: 990, html: svgAt(-600, 100, 1200, 1000, armP("rdL", LOOK.red) + miniPhone("rdp") + `<g id="rdF">${fingers("rdf", S.a)}</g>` + armP("rdR", LOOK.red) + `<g id="paper">${rect(-92, -62, 184, 124, "#FBF8F0", 4)}${rect(-2, -62, 4, 124, "#D9D2C2")}${rect(-80, -48, 66, 12, "#8A8F93")}${rect(14, -48, 64, 46, "#C9CED3")}${[-24, -10, 4, 18, 32, 46].map((y) => rect(-80, y, 66, 5, "#C9C2B2")).join("")}${[10, 24, 38].map((y) => rect(14, y, 64, 5, "#C9C2B2")).join("")}</g>` + armP("olL", LOOK.old) + armP("olR", LOOK.old)) },
    ]);
  }

  /* ---------------------------------------------------------------- THE CHAIR ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 124, RY = 500, RS = 0.94, CK = { x: -206, y: -188 };
  const CS = 1.28;                                     // he is bigger than the chair
  function shopWall() {
    let s = rect(-3200, -2400, 6400, 2700, "#F3D9A4") + boards(-3200, 3200, 250, 1200) + rect(-3200, 234, 6400, 22, "#8A5A3B");
    s += rect(10, -190, 300, 300, "#8A5A3B", 16) + rect(28, -172, 264, 264, "#DCEEF2", 8) + path("M28 10 L180 -172 H240 L28 80Z", "rgba(255,255,255,.6)") + rect(-20, 128, 360, 22, "#8A5A3B", 6) + rect(20, 84, 24, 44, "#D8453C", 5) + rect(56, 74, 22, 54, "#2F7FA8", 5) + rect(92, 90, 28, 38, "#E7B23C", 5) + rect(252, 80, 22, 48, "#5B8C5A", 5);
    /* ceiling beam + a wagon-wheel lamp */
    s += rect(-3200, -2400, 6400, 1990, "#8A5A3B") + rect(-3200, -424, 6400, 18, "#6E4529");
    s += `<g id="wheel">${line("M0 -410 V-330", "#5E3E26", 7)}${line("M0 -340 L-112 -262 M0 -340 L112 -262", "#5E3E26", 5)}${[-96, -50, 0, 50, 96].map((x, i) => rect(x - 5, -262 + (i % 2 ? 8 : i === 2 ? 12 : 0), 10, 18, "#FBF3DF", 2) + circ(x, -234 + (i % 2 ? 8 : i === 2 ? 12 : 0), 17, "#FFE9A8")).join("")}<ellipse cx="0" cy="-262" rx="120" ry="20" fill="none" stroke="#6E4529" stroke-width="15"/>${line("M-112 -262 H112 M-54 -279 L54 -245 M54 -279 L-54 -245", "#6E4529", 7)}</g>`;
    return s + `<g id="ckAll">${clockG("ck", CK.x, CK.y, 62, "#5E3E26")}</g>`;
  }
  const lapS = (pc) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 24, 11, "#1c1c1c"); }).join("");
  const big = (s) => `<g transform="translate(0 ${f1(DY * (1 - CS))}) scale(${CS})">${s}</g>`;
  function chairSet() {
    makeSet("sal", [
      { Z: 1350, html: svgAt(-3200, -2400, 6400, 3600, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 560, 10000, 1300, planks(560, 1800, 680, { tones: ["#C98A4E", "#BE7F44", "#D2955A", "#B8773C"] })) },
      { Z: 1030, html: P2.el("os", LOOK.old, 0, 0), on: (t) => t >= c.last },
      { Z: 1016, html: P2.el("rs", LOOK.red, 0, 0), on: (t) => t >= c.lean },
      { Z: 1010, html: P2.el("ba", LOOK.bar, RX, RY) },
      { Z: 1000, html: svgAt(-500, 100, 1000, 700, chairBack()), on: (t) => t < c.chair },
      { Z: 1000, html: svgAt(-500, 100, 1000, 700, chairFront()), on: (t) => t < c.chair },
      { Z: 1000, html: svgAt(-600, -100, 1200, 900, `<g id="cbBig">${big(chairBack())}</g>`), on: (t) => t >= c.chair },
      { Z: 1000, html: P2.el("mh", LOOK.medo, 0, DY), on: (t) => t >= c.chair && t < c.cut + 0.55 },
      { Z: 1000, html: P2.el("mc", LOOK.medoC, 0, DY), on: (t) => t >= c.cut + 0.55 },
      { Z: 1000, html: svgAt(-600, -100, 1200, 900, `<g id="mArmS">${armP("mhR", LOOK.medo, 38)}</g>`), on: (t) => t >= c.chair },
      { Z: 1000, html: svgAt(-600, -100, 1200, 900, big(chairFront() + `<g id="lapM">${lapS("#2B2B33") + cape()}</g>`)), on: (t) => t >= c.chair },
      { Z: 985, html: svgAt(-700, -400, 1400, 1300, armP("baL", LOOK.bar) + clipperG("clp") + `<g id="baK">${[0, 1, 2].map((i) => rect(-14, -12 + i * 10, 25, 9, S.a, 5)).join("")}</g>` + armP("baR", LOOK.bar) + miniPhone("bap") + `<g id="baF">${fingers("baf", S.a)}</g>` + lolly("log", "#7DB84A", "#D6EDB8") + lolly("lol") + `<g id="mArm">${miniPhone("mhp", 1.25)}<g id="mhF">${fingers("mhf", S.b, 1.35)}</g></g><g id="hairs">${[0, 1, 2, 3, 4, 5].map((i) => `<path id="hr${i}" d="M0 0 q12 -10 8 -26" stroke="${BK}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>`).join("")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- MAMA on the phone: we look at the screen ---------------------------------------------------------------- */
  function kitchen() {
    let s = rect(-600, -600, 1200, 1400, "#BFE0D4"); for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) s += rect(-590 + x * 132, -80 + y * 74, 126, 68, (x + y) % 2 ? "#D8EEE5" : "#CBE7DC", 4);
    s += rect(-600, -420, 420, 250, "#E9A86A", 8) + rect(-586, -406, 190, 222, "#F2BC82", 6) + rect(-384, -406, 190, 222, "#F2BC82", 6) + circ(-410, -290, 8, "#8A5A3B") + circ(-370, -290, 8, "#8A5A3B");
    s += rect(150, -380, 260, 280, "#FBF3DF", 6) + rect(166, -364, 228, 248, "#F9E0A6") + path("M150 -380 H410 V-330 Q340 -300 280 -330 Q210 -300 150 -330Z", "#E5475B");
    s += rect(-600, 290, 1200, 600, "#C98A4E") + rect(-600, 276, 1200, 22, "#FBF3DF");
    return s + `<g id="pot">${rect(-300, 168, 150, 110, "#D8453C", 14)}${rect(-316, 160, 182, 18, "#B8333B", 8)}${rect(-238, 144, 26, 18, "#26262B", 6)}</g>` + [0, 1].map((i) => `<path id="stm${i}" d="M0 0 q14 -18 0 -36 q-14 -18 0 -36" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round" opacity="0"/>`).join("");
  }
  const PW = 238, PH = 206;                            // half width of the screen; the phone lies across the picture
  function momFrame() {
    const hole = `M${-PW + 30} ${-PH} H${PW - 30} Q${PW} ${-PH} ${PW} ${-PH + 30} V${PH - 30} Q${PW} ${PH} ${PW - 30} ${PH} H${-PW + 30} Q${-PW} ${PH} ${-PW} ${PH - 30} V${-PH + 30} Q${-PW} ${-PH} ${-PW + 30} ${-PH}Z`;
    let s = `<path fill-rule="evenodd" d="M-1600 -1400 H1600 V1400 H-1600Z ${hole}" fill="#F3D9A4"/><path fill-rule="evenodd" d="M${-PW + 24} ${-PH - 20} H${PW - 24} Q${PW + 20} ${-PH - 20} ${PW + 20} ${-PH + 24} V${PH - 24} Q${PW + 20} ${PH + 20} ${PW - 24} ${PH + 20} H${-PW + 24} Q${-PW - 20} ${PH + 20} ${-PW - 20} ${PH - 24} V${-PH + 24} Q${-PW - 20} ${-PH - 20} ${-PW + 24} ${-PH - 20}Z ${hole}" fill="#16181B"/>`;
    s += rect(-PW + 26, -PH + 66, 128, 44, "#16181B", 22) + txt(-PW + 90, -PH + 98, 28, "#FFFFFF", "MAMA") + circ(PW - 46, PH - 44, 25, "#F0433A") + `<path transform="translate(${PW - 60} ${PH - 58}) scale(1.16) rotate(135 12 12)" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" fill="#FFFFFF"/>`;
    return s;
  }
  function momSet() {
    makeSet("mom", [
      { Z: 1200, html: svgAt(-600, -600, 1200, 1500, kitchen()) },
      { Z: 1000, html: P2.el("mm", LOOK.mama, 0, 386) + svgAt(-400, -300, 800, 900, armP("mmR", LOOK.mama, 33)) },
      { Z: 990, html: svgAt(-1600, -1400, 3200, 2800, momFrame()) },
    ]);
  }
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31";
  function chairBack() {
    let s = `<g class="hrest">${rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6)}</g>`;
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
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  function poseDoor(t) {
    /* the swing doors: pushed open, then they swing on and on */
    const u = t - c.push, sw = u < 0 ? 0 : u < 0.16 ? u / 0.16 : Math.exp(-(u - 0.16) * 1.5) * Math.cos((u - 0.16) * 7.4), a = 0.16 + 0.84 * (1 - Math.abs(sw));
    ["a", "b"].forEach((k) => { setA(`wL${k}`, "transform", `scale(${f2(a)} 1)`); setA(`wR${k}`, "transform", `scale(${f2(a)} 1)`); });
    const walk = t > c.push + 0.16 && t < c.push + 0.72, w = walk ? fl(t, 11) : 0, rch = E(c.reach, c.draw - 0.1, t, (x) => x), dr = E(c.draw, c.draw + 0.14, t, (x) => backO(x, 1.6)), rel = t >= c.relief;
    const s = { s: MS, noL: 1, noR: 1, legL: 10 * w, legR: -10 * w, bob: 3 * Math.abs(w) + 1.2 * fl(t, 1.6), head: t < c.who ? -2 : 1.2 * fl(t, 1.2), mood: t >= c.draw ? (rel ? "smile" : "flat") : "menace", look: t >= c.imam && t < c.draw ? 0 : 0, lookY: t >= c.draw && t < c.draw + 0.3 ? 3 : 0, blink: inW(t, c.m1 + 0.1, c.m1 + 0.22) || inW(t, c.relief + 0.3, c.relief + 0.4) ? 1 : 0 };
    P2.pose(byId("md"), s);
    const A = shoulder(0, GY, MS, s, 0), B = shoulder(0, GY, MS, s, 1), jit = t >= c.reach && t < c.draw ? 1.5 * fl(t, 24) : 0;
    drawArm("mdL", A, [-146 + 3 * fl(t, 1.4), 486], 0, { need: 196 });
    const rest = [146, 486], ins = [20 + jit, 372], out = [128, 236], k = E(c.imam + 0.02, c.imam + 0.5, t), H = t < c.imam ? rest : t < c.draw ? L2(L2(rest, [62, 404], k), ins, rch) : L2(ins, out, dr);
    drawArm("mdR", B, H, 1, { need: 206, down: t < c.draw });
    const ph = t >= c.draw ? 1 : 0; setA("mdp", "opacity", ph); setA("mdF", "opacity", ph); setA("mdp", "transform", `translate(${f1(H[0])} ${f1(H[1] - 28)}) rotate(6)`); setA("mdF", "transform", `translate(${f1(H[0] + 12)} ${f1(H[1] - 14)})`);
  }
  
  /* ---------- the bench: the red one whispers, the old one hides behind the newspaper ---------- */
  let legsOff = 0;
  function poseBench(t) {
    if (!legsOff) { legsOff = 1; ["rd", "ol"].forEach((id) => byId(id).querySelectorAll(".legL,.legR").forEach((g) => { g.style.display = "none"; })); }
    const eyes = t >= c.eyes && t < c.imam, red = t >= c.red && t < c.cut, st = E(c.straight, c.straight + 0.1, t, (x) => backO(x, 2)), bye = t >= c.bye, talk = t >= LS("c1") - 0.05 && t < c.who;
    const r = { noL: 1, noR: 1, lean: bye ? 0 : red ? lerp(7, 0, st) : 5, x: bye ? 0 : red ? lerp(8, 0, st) : 6, y: red ? lerp(26, -8, st) : bye ? 0 : 14, mood: eyes ? "fear" : red ? (st > 0.5 ? "shock" : "fear") : bye ? "innocent" : "fear", look: eyes ? 6 * Math.sign(fl(t, 5)) : talk ? (t < LS("c2") ? 6 : -2) : bye ? 4 : 0, lookY: red ? -6 : talk ? -2 : 0, wide: eyes || (red && st > 0.5) ? 1.25 : bye ? 1 : 1.1, pupS: eyes ? 0.75 : 1, head: talk ? 6 + 1.5 * fl(t, 4) : bye ? 3 * fl(t, 2) : 2, bob: 1.4 * fl(t, 2) + (eyes ? 1.2 * fl(t, 26) : 0), blink: eyes || red ? 0 : blink(t, 0.4), sweat: eyes ? ((t - c.eyes) / 1.3) % 1 : 0 };
    P2.pose(byId("rd"), r);
    const A = shoulder(R1, BY, 1, r, 0), B = shoulder(R1, BY, 1, r, 1), ear = bye ? 1 : 0, HL = ear ? [R1 - 66, BY - 310] : [R1 - 50, 530 + r.y], HR = talk ? [R1 + 78, BY - 270 + r.y] : red && st > 0.5 ? [R1 + 48, 534] : [R1 + 52, 534 + r.y];
    drawArm("rdL", A, HL, 0, { need: ear ? 150 : 118 }); drawArm("rdR", B, HR, 1, { need: 128 });
    setA("rdp", "opacity", ear); setA("rdF", "opacity", ear); setA("rdp", "transform", `translate(${f1(HL[0] + 2)} ${f1(HL[1] - 10)}) rotate(8)`); setA("rdF", "transform", `translate(${f1(HL[0] + 2)} ${f1(HL[1])})`);
    const hide = t < c.who ? E(LE("c1") + 0.05, LE("c1") + 0.2, t) * 0 + (t < LS("o1") - 0.1 ? 1 : 0.35) : red ? 0.95 : bye ? 0.2 : 0.35, o = { noL: 1, noR: 1, mood: bye ? "surprised" : "innocent", look: t < c.who ? (t < LS("c2") ? 2 : -5) : bye || red ? -6 : 0, lookY: t < LS("o1") ? 5 : 0, head: 2 * fl(t, 1.5, 1), bob: 1.3 * fl(t, 1.9, 1), wide: 1.1, blink: blink(t, 1.3) }; P2.pose(byId("ol"), o);
    const py = lerp(530, 408, hide), C = shoulder(R2, BY, 1, o, 0), D = shoulder(R2, BY, 1, o, 1), sh = (eyes || red ? 1.6 * fl(t, 28) : 0);
    setA("paper", "transform", `translate(${f1(R2 + sh)} ${f1(py)}) rotate(${f1(fl(t, 1.7))})`); drawArm("olL", C, [R2 - 92 + sh, py + 22], 0, { need: 124 }); drawArm("olR", D, [R2 + 92 + sh, py + 22], 1, { need: 124 });
  }
  /* ---------- the chair ---------- */
  function poseSal(t) {
    setA("wheel", "transform", `rotate(${f2(1.6 * fl(t, 1.3))} 0 -410)`);
    poseClock("ck", CK.x, CK.y, t < c.chair ? 720 : t < c.cut ? 722 : t < c.ready ? lerp(722, 744, E(c.cut, c.ready, t)) : 745);
    setA("ckAll", "opacity", inW(t, c.mom, c.cut) || t >= c.bye ? 0 : 1);
    byId("cbBig").querySelector(".hrest").style.opacity = t >= c.cut + 0.55 ? 0 : 1;
    const sit = t >= c.chair, cut = t >= c.cut && t < c.ready, rdy = t >= c.ready && t < c.bye, last = t >= c.bye, scared = t < c.chair, tk = t >= c.take, sal = t >= c.salute && t < c.red;
    const e = { s: RS, noL: 1, noR: 1, mood: inW(t, LS("a1") + 0.5, c.glare + 0.2) ? "grin" : scared ? (t >= c.relief ? "smile" : "fear") : cut ? "smile" : rdy ? (tk ? "surprised" : t >= c.stare ? "fear" : "smile") : last ? (t >= LS("b5") - 0.08 ? "grin" : "smile") : sal ? "stern" : t >= c.mom ? "innocent" : "fear", look: scared ? -6 : cut ? -6 : last ? -2 : sal ? 0 : t >= c.mom ? -6 : -6, lookY: scared ? -3 : cut ? 2 : last ? -3 : sal ? -4 : t < c.mom ? -1 : 0, wide: scared || (t >= c.stare && rdy && !tk) ? 1.22 : 1, head: scared ? 1.2 * fl(t, 22) : sal ? -2 : 2 * fl(t, 2), bob: scared ? 1.2 * fl(t, 24) : 1.3 * fl(t, 2) + 7 * spring(t, c.salute, 20, 6), blink: scared || sal ? 0 : blink(t, 0.9), sweat: scared && t >= c.ask ? ((t - c.ask) / 1.2) % 1 : t >= c.stare && rdy && !tk ? ((t - c.stare) / 1.1) % 1 : 0 };
    P2.pose(byId("ba"), e);
    const A = shoulder(RX, RY, RS, e, 0), B = shoulder(RX, RY, RS, e, 1);
    /* the left hand: the clippers; the right: hangs, salutes, gives the lollipop, holds the phone */
    const cl = cut ? [lerp(82, 52, (t - c.cut) / (c.ready - c.cut)), 142 + 12 * fl(t, 14)] : scared ? [RX - 96 + 1.5 * fl(t, 25), 330 + 1.5 * fl(t, 23)] : last ? [RX - 66, 314] : [RX - 4, 306 + 2 * fl(t, 2)];
    const lk = E(c.lolly, c.lolly + 0.2, t, (x) => backO(x, 1.3)), tkK = E(c.take, c.take + 0.3, t);
    const talk = sit && !cut && !rdy; const R = last ? [RX + 88 + 9 * fl(t, 9), 208] : talk && !sal ? [RX + 84, 268 + 2 * fl(t, 2)] : sal ? L2([RX + 86, 330], [RX + 62, RY - 352 * RS], E(c.salute, c.salute + 0.12, t, (x) => backO(x, 1.4))) : rdy && t >= c.lolly ? L2([RX + 84, 340], [RX + 92, 250 + (tk ? 0 : 1.6 * fl(t, 26))], lk) : [RX + 84, 340 + (scared ? 1.5 * fl(t, 24) : 0)];
    drawArm("baL", A, cl, 0, { need: 134, sleeve: 0.4 }); drawArm("baR", B, R, 1, { need: 134, sleeve: 0.4 });
    if (talk) { cl[0] = R[0]; cl[1] = R[1]; } const ca = cut ? -52 + 10 * fl(t, 14) : scared ? -24 : sal ? 38 : 12, clOn = !last && !rdy; setA("baL", "opacity", cut || scared ? 1 : 0); setA("clp", "opacity", clOn ? 1 : 0); setA("baK", "opacity", clOn ? 1 : 0); setA("clp", "transform", `translate(${f1(cl[0])} ${f1(cl[1])}) rotate(${f1(ca)})`); setA("baK", "transform", `translate(${f1(cl[0])} ${f1(cl[1])}) rotate(${f1(ca)})`);
    setA("bap", "opacity", 0); setA("bap", "transform", `translate(${f1(R[0] - 2)} ${f1(R[1] - 26)}) rotate(5)`); setA("baF", "opacity", (t >= c.lolly && rdy && !tk) ? 1 : 0); setA("baF", "transform", `translate(${f1(R[0])} ${f1(R[1])})`);
    /* everybody squeezes into the picture */
    if (t >= c.lean) { const k = E(c.lean, c.lean + 0.2, t, (x) => backO(x, 1.2)), ans = t >= LS("b5") - 0.08; P2.pose(byId("rs"), { s: 0.95, x: lerp(-460, -176, k), y: 566, lean: 5, mood: ans ? "grin" : "smile", look: 5, head: 4 + 2 * fl(t, 3), bob: (ans ? 5 : 1.5) * Math.abs(fl(t, 7)), blink: blink(t, 0.5) }); }
    if (t >= c.last) { const k = E(c.last, c.last + 0.2, t, (x) => backO(x, 1.2)), ans = t >= LS("b5") - 0.08; P2.pose(byId("os"), { s: 0.95, x: lerp(-520, -284, k), y: 530, lean: 5, mood: ans ? "grin" : "smile", look: 5, head: 3 + 2 * fl(t, 2.6, 1), bob: (ans ? 5 : 1.5) * Math.abs(fl(t, 7, 1)), blink: blink(t, 1.1) }); }
    /* the giant in the chair */
    const ms = CS, hold = last || (sit && t >= LS("m5") - 0.1 && t < c.cut), K = last ? 1 : sit ? E(LS("m5") - 0.1, LS("m5") + 0.2, t) : 0;
    const m = { s: ms, sit: SIT / ms, noL: 1, noR: 1, mood: "flat", look: 0, head: 1.2 * fl(t, 1.6), bob: 1.2 * fl(t, 1.8), blink: blink(t, 0.2) };
    m.sit = SIT;
    if (t < c.dial) { m.mood = t < LS("m5") ? "menace" : "flat"; m.look = t < LS("b2") ? 0 : 6; m.lookY = t < LS("b2") ? 0 : -5; }
    else if (last) { m.mood = "smile"; m.look = t < c.lean + 0.1 ? 5 : t < LE("c3") ? -6 : 5; m.wide = 1.05; m.bob = 2 * Math.abs(fl(t, 5)); }
    else if (t < c.cut) { m.mood = t < c.mom + 0.1 ? "innocent" : t < LS("m6") ? "innocent" : t < c.ears - 0.2 ? "smile" : "innocent"; m.look = 5; m.lookY = 1; m.wide = 1.08; if (inW(t, c.glare, c.glare + 0.62)) { m.mood = "menace"; m.look = 8; m.lookY = -6; m.faceX = 5; m.wide = 1; } m.head = t >= LS("m6") && t < LE("m6") ? 4 * fl(t, 9) : 1.4 * fl(t, 2); }
    else if (t < c.ready) { m.mood = "closed"; m.blink = 1; m.bob = 2 * fl(t, 20); }
    else if (t < c.lolly + 0.1) { m.mood = "flat"; m.look = 0; }
    else if (!tk) { const ask = t >= LS("m7") - 0.08; m.mood = ask ? "innocent" : "menace"; m.look = 6; m.lookY = -5; m.faceX = 4; m.wide = ask ? 1.12 : 1; m.blink = inW(t, c.stare + 0.3, c.stare + 0.4) ? 1 : 0; m.head = 0; }
    else { m.mood = "grin"; m.look = t < c.take + 0.3 ? 5 : 0; m.wide = 1.12; m.blink = 0; m.bob = 3 * Math.abs(fl(t, 9)); }
    if (sit) P2.pose(byId(t < c.cut + 0.55 ? "mh" : "mc"), m);
    /* his hand comes out from under the cape: the phone, later the lollipop */
    const hh = [184 + 2 * fl(t, 2), lerp(520, 352, K)], th = [172, lerp(520, 372, E(c.take - 0.05, c.take + 0.2, t))], got = tk ? tkK : 0, showP = hold && K > 0.05, showL = tk && !last;
    setA("mArm", "opacity", showP || showL ? 1 : 0); const HM = showL ? th : hh; setA("mArmS", "opacity", showP || showL ? 1 : 0); drawArm("mhR", shoulder(0, DY, CS, m, 1), HM, 1, { need: 206, down: 1 });
    setA("mhp", "opacity", showP ? 1 : 0); setA("mhF", "opacity", showP || showL ? 1 : 0); setA("mhp", "transform", `translate(${f1(HM[0])} ${f1(HM[1] - 34)}) rotate(-8)`); setA("mhF", "transform", `translate(${f1(HM[0] + 8)} ${f1(HM[1] - (showL ? 0 : 18))})`);
    const onL = t >= c.lolly, redL = t >= c.swap; setA("lol", "opacity", onL && redL ? 1 : 0); setA("log", "opacity", onL && !redL ? 1 : 0); const LP = last ? [48, 364] : tk ? L2([R[0], R[1] - 20], [th[0], th[1] - 22], got) : [R[0], R[1] - 20]; ["lol", "log"].forEach((id) => setA(id, "transform", `translate(${f1(LP[0])} ${f1(LP[1])}) rotate(${f1(last ? -100 + 4 * fl(t, 6) : tk ? lerp(-10, -14, got) : -10)}) scale(${f2((last ? 0.75 : 0.4 + 0.6 * lk) * (1 + 0.35 * spring(t, c.swap, 16, 7)))})`));
    for (let i = 0; i < 6; i++) { const t0 = c.cut + 0.05 + i * 0.13, u = (t - t0) / 0.8, on = u > 0 && u < 1; setA(`hr${i}`, "opacity", on ? 1 : 0); if (on) setA(`hr${i}`, "transform", `translate(${f1((i % 2 ? 1 : -1) * (118 + 10 * i + 46 * u))} ${f1(120 - 130 * u + 420 * u * u)}) rotate(${f1(220 * u + i * 50)})`); }
    setA("lapM", "opacity", sit ? 1 : 0);
  }
  function poseMom(t) {
    const last = t >= c.bye, tell = !last && t >= LS("a2") - 0.05, red = !last && t >= c.red, s = { s: 1.3, noL: 1, noR: 1, mood: red ? "angry" : tell ? "stern" : t < LE("a1") + 0.1 || (last && t < LS("b5") + 0.1) ? (last && t < LE("c3") ? "surprised" : "smile") : "happy", look: red ? 6 : tell ? 4 : last ? (t < LE("c3") ? -5 : 2) : 0, lookY: red ? 3 : 0, faceX: red ? 4 : 0, head: 2.5 * fl(t, red ? 8 : 3), bob: 2 * Math.abs(fl(t, red ? 8 : 4)), blink: tell ? 0 : blink(t, 0.3), headY: 0 };
    P2.pose(byId("mm"), s); const B = shoulder(0, 386, 1.3, s, 1), up = last ? 0 : E(LS("a2") - 0.1, LS("a2") + 0.12, t, (x) => backO(x, 1.3)), wag = red ? 10 * fl(t, 15) : 6 * fl(t, 9);
    drawArm("mmR", B, L2([104, 330], [156 + wag, 30], up), 1, { need: 190, point: up > 0.5, rot: red ? -8 : 0 });
    [0, 1].forEach((i) => { const u = (t * 0.7 + i * 0.5) % 1; setA(`stm${i}`, "opacity", f1(0.8 * Math.sin(Math.PI * u))); setA(`stm${i}`, "transform", `translate(${-250 + i * 46} ${f1(140 - 60 * u)})`); });
  }
  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    d0: cam(0, 330, 1.72), d0b: cam(0, 318, 1.86), d1: cam(0, 190, 2.5), d1b: cam(0, 182, 2.75), d2: cam(0, 256, 2.02), d2b: cam(0, 250, 2.14), d3: cam(30, 232, 2.95), d3b: cam(32, 230, 3.12), de: cam(0, 152, 5.2), deb: cam(0, 152, 5.7),
    b0: cam(4, 372, 2.5), b0b: cam(6, 370, 2.6), be: cam(R1 + 16, 338, 5.4), beb: cam(R1 + 16, 338, 5.9), br: cam(R1 + 34, 396, 2.9), brb: cam(R1 + 30, 392, 3.05), by: cam(-4, 396, 2.6), byb: cam(-8, 388, 2.78),
    s0: cam(46, 262, 2.05), s0b: cam(54, 256, 2.18), se: cam(RX, 190, 5.6), seb: cam(RX, 190, 6.1), c0: cam(36, 258, 1.9), c0b: cam(36, 252, 2.0), c1: cam(60, 236, 2.15), c1b: cam(62, 234, 2.25), sal: cam(84, 226, 2.35),
    k0: cam(16, 224, 2.0), k0b: cam(12, 220, 2.1), k1: cam(30, 226, 2.2), k1b: cam(40, 222, 2.36), k2: cam(76, 236, 2.3), k2b: cam(80, 236, 2.42), k3: cam(52, 250, 2.15), l0: cam(RX - 4, 250, 2.5), l0b: cam(RX, 240, 2.75),
    m0: cam(0, 0, 2.06),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950;
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const two = (a, A, b, B, q = 1) => { const cut = lerp(1920, HALF, q); return [{ s: a, C: A, cy: lerp(960, HALF / 2, q), y0: 0, y1: cut }, { s: b, C: B, cy: cut + BAR + HALF / 2, y0: cut + BAR, y1: 1920 }]; };
    /* 1. the door above, the two on the bench below */
    if (t < c.m1 + 0.2) { const q = 1 - E(c.m1, c.m1 + 0.2, t), D = t < c.who ? jolt(jolt(M(t, SH.d0, SH.d0b, 0, c.who), t, c.push + 0.12, 1), t, c.push + 0.64, 1.2) : t < c.m1 ? W(t, SH.d0b, M(t, SH.d1, SH.d1b, c.who + 0.1, c.m1), c.who, 0.16, (x) => backO(x, 0.8)) : W(t, SH.d1b, SH.d2, c.m1, 0.26); return two("door", D, "bench", drift(M(t, SH.b0, SH.b0b, 0, c.m1), t, 0.3), q); }
    if (t < c.ask) return full("door", jolt(W(t, SH.d1b, M(t, SH.d2, SH.d2b, c.m1, c.ask), c.m1, 0.26), t, c.m1 + 0.02, 1));
    if (t < c.eyes) return full("sal", slide(drift(M(t, SH.s0, SH.s0b, c.ask, c.eyes), t, 0.3), c.ask));
    /* 2. three pairs of eyes */
    if (t < c.imam) { const p = (s, A, B, i) => { const q = E(c.eyes, c.eyes + 0.16 + i * 0.1, t, (x) => backO(x, 0.9)), y0 = i * 647, y1 = y0 + 627, C = M(t, A, B, c.eyes, c.imam); return { s, C: Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.72, 1, q) }), cy: (y0 + y1) / 2, y0, y1 }; }; return [p("door", SH.de, SH.deb, 0), p("sal", SH.se, SH.seb, 1), p("bench", SH.be, SH.beb, 2)]; }
    if (t < c.phOut + 0.04 && t < c.chair) return full("door", t < c.draw ? M(t, SH.d2, SH.d2b, c.imam, c.draw) : W(t, SH.d2b, M(t, SH.d3, SH.d3b, c.draw, c.phIn), c.draw, 0.16, (x) => backO(x, 0.8)));
    /* 3. the chair */
    if (t < c.mom) return full("sal", slide(drift(t < LS("m5") - 0.1 ? M(t, SH.c0, SH.c0b, c.chair, LS("m5")) : W(t, SH.c0b, M(t, SH.c1, SH.c1b, LS("m5"), c.mom), LS("m5") - 0.1, 0.3), t, 0.3), c.chair));
    if (t < c.cut) {
      const q = E(c.mom, c.mom + 0.22, t, eo), low = t < c.red, C = t < c.salute ? W(t, SH.c1b, cam(44, 262, 1.95), c.mom, 0.24) : W(t, cam(44, 262, 1.95), SH.sal, c.salute, 0.2), rq = E(c.red, c.red + 0.18, t, eo);
      const top = { s: "mom", C: drift(SH.m0, t, 0.2), cy: -480 + q * 955, y0: 0, y1: q * HALF }, y0 = q * HALF + BAR * q;
      const out = [top, { s: "sal", C: drift(C, t, 0.3), cy: lerp(960, 1445, q), y0, y1: 1920 }]; if (!low) { out[1] = { s: "bench", C: drift(M(t, SH.br, SH.brb, c.red, c.cut), t, 0.3), cy: 1445, x: (1 - rq) * 1100, y0: HALF + BAR, y1: 1920 }; if (rq < 1) out.splice(1, 0, { s: "sal", C: SH.sal, cy: 1445, x: -rq * 1100, y0: HALF + BAR, y1: 1920 }); }
      return out;
    }
    if (t < c.bye) { const C = t < c.ready ? M(t, SH.k0, SH.k0b, c.cut, c.ready) : t < c.stare ? W(t, SH.k0b, M(t, SH.k1, SH.k1b, c.ready, c.stare), c.ready, 0.3) : t < c.take ? W(t, SH.k1b, M(t, SH.k2, SH.k2b, c.stare, c.take), c.stare, 0.16, (x) => backO(x, 0.7)) : W(t, SH.k2b, SH.k3, c.take, 0.3); return full("sal", slide(drift(C, t, 0.25), c.cut)); }
    const q = E(c.bye, c.bye + 0.22, t, eo), y0 = q * HALF + BAR * q, G0 = cam(-34, 270, 1.78), G1 = cam(-40, 266, 1.86);
    return [{ s: "mom", C: drift(SH.m0, t, 0.2), cy: -480 + q * 955, y0: 0, y1: q * HALF }, { s: "sal", C: drift(W(t, SH.k3, M(t, G0, G1, c.bye + 0.2, c.logoUp), c.bye, 0.24), t, 0.3), cy: lerp(960, 1445, q), y0, y1: 1920 }];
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
    doorSet(); benchSet(); chairSet(); momSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { door: poseDoor, bench: poseBench, sal: poseSal, mom: poseMom };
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
    const w = [c.ask, c.chair, c.cut].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { md: () => ({ s: "door", x: 0 }), rd: () => ({ s: "bench", x: R1 }), ol: () => ({ s: "bench", x: R2 }), ba: () => ({ s: "sal", x: RX }), mh: () => ({ s: "sal", x: 0 }), mm: () => ({ s: "mom", x: 0 }), rs: () => ({ s: "sal", x: -170 }) };
  const BUBS = [
    { who: "rd", dn: 1, bot: 1150, a: -1, b: LS("o1") - 0.07, lines: ["Ne gledaj ga."] },
    { who: "ol", dn: 1, bot: 1150, a: LS("o1") - 0.05, b: LS("c2") - 0.07, lines: ["Ko je to?"] },
    { who: "rd", dn: 1, bot: 1150, a: LS("c2") - 0.05, b: c.who - 0.04, lines: ["Izbacivač."] },
    { who: "rd", dn: 1, bot: 1150, a: c.who + 0.02, b: c.m1, lines: ["Izbacio je", "pola grada."] },
    { who: "md", Tp: 1130, a: LS("m1") - 0.05, b: c.ask, lines: ["Šišanje."] },
    { who: "ba", dn: 1, bot: 610, a: LS("b1") - 0.05, b: c.eyes, lines: ["Imate li termin?"] },
    { who: "md", Tp: 1390, a: LS("m2") - 0.05, b: c.draw - 0.1, lines: ["Imam."] },
    { who: "md", Tp: 1290, a: LS("m3") - 0.05, b: LS("m4") - 0.07, lines: ["Mama zakazala."] },
    { who: "md", Tp: 1290, a: LS("m4") - 0.05, b: c.phIn + 0.02, lines: ["Sinoć..."] },
    { who: "ba", dn: 1, bot: 650, a: LS("b2") - 0.05, b: LS("m5") - 0.07, lines: ["A kako ćemo?"] },
    { who: "mh", Tp: 1330, a: LS("m5") - 0.05, b: c.mom, lines: ["Čekaj."] },
    { who: "mm", dn: 1, bot: 0, Tp2: 770, a: LS("a1") - 0.05, b: LS("m6") - 0.07, lines: ["Sine, jesi li jeo?"] },
    { who: "mh", Tp: 1700, a: LS("m6") - 0.05, b: LE("m6") + 0.12, lines: ["Jesam, mama."] },
    { who: "mm", Tp2: 740, a: LS("a2") - 0.05, b: LS("b3") - 0.07, lines: ["Majstore, uši", "da mu se vide!"] },
    { who: "ba", dn: 1, bot: 1190, a: LS("b3") - 0.05, b: c.red, lines: ["Razumijem!"] },
    { who: "mm", Tp2: 740, a: LS("a3") - 0.05, b: c.cut, lines: ["A ti u crvenom,", "sjedi pravo!"] },
    { who: "ba", dn: 1, bot: 720, a: LS("b4") - 0.05, b: wT("b4", "lizalica") - 0.16, lines: ["Gotovo!"] },
    { who: "ba", dn: 1, bot: 720, a: wT("b4", "lizalica") - 0.16, b: LE("b4") + 0.35, lines: ["I lizalica,", "mama rekla."] },
    { who: "mh", Tp: 1400, a: LS("m7") - 0.05, b: c.take + 0.1, lines: ["Ima li od jagode?"] },
    { who: "rs", dn: 1, bot: 1140, a: LS("c3") - 0.05, b: LS("a4") - 0.07, lines: ["Teta, zakažite i meni."] },
    { who: "mm", Tp2: 770, a: LS("a4") - 0.05, b: wT("a4", "Jeste") - 0.05, lines: ["Hoću, sine."] },
    { who: "mm", Tp2: 770, a: wT("a4", "Jeste") - 0.05, b: LS("b5") - 0.07, lines: ["Jeste li svi jeli?"] },
    { who: "mh", plain: 1, dn: 1, bot: 1130, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Jesmo, mama!"] },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, H_OF = (n) => n * BLH + 2 * BPY - 6;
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
    const W2 = B.w + 2 * BPX, L = 540 - W2 / 2, R = 540 + W2 / 2, h = HEAD[B.who](t), p = PANELS.find((q) => q.s === h.s) || PANELS[0], k = 1000 / (1000 - p.C.z), hx = clamp(540 + k * (h.x - p.C.x), 90, 990);
    const bx = clamp(hx, L + 62, R - 62), tx = bx + clamp(hx - bx, -46, 46), ty = B.dn ? B.Bm + 58 : B.Tp - 58;
    const d = B.plain ? bubPath(L, B.Tp, R, B.Bm, tx, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.bar, "#F3D9A4"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
