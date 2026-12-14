/* lib/wild2d.js: "Mužjak", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, one
   multiplane camera, people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540, 960) + k * (p - (cx, cy)),   k = 1000 / (Z - cz)
   Sets: FRONT (the barber's, three times of day), BUSH (the friend with the phone), SHOP, FIC; over them the leaves + the recording frame.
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
  const DK = "#33241C", TN = "#9A6534";
  const LOOK = {
    sam: { shirt: "#D8453C", top: "puffer", hair: "shagB", hairC: DK, skin: S.a, pants: "#2B3A55", browC: "#241812", browW: 7, belt: false },
    samC: { shirt: "#D8453C", top: "puffer", hair: "clean", hairC: DK, skin: S.a, pants: "#2B3A55", browC: "#241812", browW: 7, belt: false },
    tar: { shirt: "#6FA3CF", top: "hoodie", acc2: "#4F83B0", hair: "wild", hairC: TN, beard: "wild", beardC: TN, skin: S.a, pants: "#3A3F4A", browC: "#7A4A22", browW: 8, belt: false },
    tarC: { shirt: "#6FA3CF", top: "hoodie", acc2: "#4F83B0", hair: "clean", hairC: TN, skin: S.a, pants: "#3A3F4A", browC: "#7A4A22", browW: 8, belt: false },
    edo: { shirt: "#F4F1EA", top: "tee", hair: "buzz", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", apron: "#2E2E33", browC: "#1F1A18", browW: 8, belt: false },
    maj: { shirt: "#F4F1EA", top: "tee", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", skin: S.a, pants: "#2B2B33", apron: "#7A4A5A", browC: "#A9B1B7", browW: 7, belt: false },
    lej: { shirt: "#8E6AAE", top: "sweater", acc2: "#F4EEE2", hair: "mbun", hairC: "#5A2E1E", skin: S.a, pants: "#2B3A55", browC: "#4A2416", lashes: 1, lipC: "#B5483F", earrings: "#E7C266", browW: 5, belt: false },
    teen: { shirt: "#7C6BB5", top: "hoodie", acc2: "#6455A0", hair: "bowl", hairC: "#C98A3A", skin: S.a, pants: "#2B2B33", boot: "#F7F3E8", browC: "#8A5A20", belt: false },
    w1: { shirt: "#8A5A3B", top: "coat", acc2: "#E9E4D8", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", glasses: 1, skin: S.b, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    w2: { shirt: "#E7B23C", top: "hoodie", acc2: "#C99A2A", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#2B3A55", browC: "#A04A20", belt: false },
    w3: { shirt: "#2F5FA8", top: "sweater", acc2: "#D9CFF0", hair: "side", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", browC: "#1F1A18", browW: 7, belt: false },
    w4: { shirt: "#5B8C5A", top: "cardigan", acc2: "#F4EEE2", hair: "bald", hairC: "#8A8F93", beard: 1, beardC: "#8A8F93", skin: S.b, pants: "#3A3F4A", browC: "#777E83", belt: false },
  };
  const GY = 600;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk) => `<g id="${id}">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g>`;
  /* the red rose for tonight: the head hangs lower with every attempt */
  const rose = (id) => `<g id="${id}">${line("M0 34 Q2 4 0 -26", "#3F8A58", 6)}${ell(12, 6, 13, 6, "#3F8A58", 'transform="rotate(-28 12 6)"')}<g id="${id}T">${line("M0 -26 Q0 -44 0 -52", "#3F8A58", 6)}${circ(0, -66, 19, "#F08BA6")}${path("M-19 -68 Q-10 -92 0 -80 Q10 -92 19 -68 Q10 -52 0 -50 Q-10 -52 -19 -68Z", "#F9C4D1")}${line("M-7 -70 Q0 -80 8 -70 Q6 -60 -2 -62", "#D8607F", 4)}${path("M-12 -50 Q0 -42 12 -50 L0 -40Z", "#3F8A58")}</g></g>`;
  const petals = (id) => [0, 1, 2].map((i) => ell(0, 0, 8, 5, "#F9C4D1", `id="${id}${i}" opacity="0"`)).join("");
  const comb = (id) => `<g id="${id}">${rect(-34, -8, 68, 13, "#2F7FA8", 5)}${Array.from({ length: 9 }, (_, i) => rect(-31 + i * 7.2, 3, 4, 17, "#2F7FA8", 2)).join("")}</g>`;
  const miniPhone = (id) => `<g id="${id}">${rect(-21, -40, 42, 80, "#16181B", 9)}${circ(-9, -28, 5, "#3A4048")}${circ(3, -28, 5, "#3A4048")}</g>`;
  const pigeon = (id) => `<g id="${id}">${path("M-38 -8 Q-60 -14 -72 -4 Q-56 2 -40 6Z", "#7C8794")}${ell(-8, -8, 36, 22, "#98A4B0")}${path("M-34 -12 Q-10 -34 14 -12 Q-8 4 -34 -2Z", "#7C8794")}<g id="${id}H">${path("M12 -14 Q14 -42 30 -44 Q44 -42 40 -26 Q34 -8 20 2Z", "#6E8F8A")}${circ(31, -36, 13, "#8793A0")}${path("M42 -38 L56 -33 L42 -30Z", "#E7B23C")}${circ(34, -39, 4, "#E8703A")}${circ(34, -39, 2, INK)}</g>${line("M-6 12 V22 M6 12 V22", "#D8573F", 4)}</g>`;
  const clipperG = (id) => `<g id="${id}">${rect(-15, -34, 30, 92, "#1E1E24", 11)}${rect(-15, 4, 30, 9, GOLD)}${path("M-17 -34 H17 L13 -52 H-13Z", "#C9CED3")}${Array.from({ length: 6 }, (_, i) => rect(-12 + i * 4.4, -60, 2.6, 9, "#8E979D")).join("")}</g>`;
  /* a big evergreen leaf: the base at 0,0, the tip at L */
  const leaf = (L, W, f, d) => `${path(`M0 0 Q${f1(L * 0.42)} ${-W} ${L} 0 Q${f1(L * 0.42)} ${W} 0 0Z`, f)}${path(`M0 0 Q${f1(L * 0.42)} ${W} ${L} 0Z`, d)}${line(`M6 0 H${f1(L * 0.86)}`, "rgba(255,255,255,.18)", 4)}`;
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
  /* ---------------------------------------------------------------- IN FRONT OF THE BARBER'S ----------------------------------------------------------------
     what the hidden phone sees: the facade FRIZER, the window with the queue, the door. Three times of day. */
  const WIN = { x: -270, y: 84, w: 330, h: 270 }, DRS = { x: 108, y: 84, w: 176 }, FCL = { x: 196, y: -96 };
  const SKY = ["#A9D8EC", "#8CCBEA", "#F6C48E"];
  const WCOL = "#F1C583";
  function skyF() { return SKY.map((f, i) => `<g id="sky${i}">${rect(-4000, -3000, 8000, 4000, f)}</g>`).join(""); }
  function facadeF() {
    const { x, w, y } = DRS; let s = `<path fill-rule="evenodd" d="M-1300 -520 H1300 V600 H-1300Z M${x} ${y} V600 H${x + w} V${y}Z M${WIN.x} ${WIN.y} V${WIN.y + WIN.h} H${WIN.x + WIN.w} V${WIN.y}Z" fill="${WCOL}"/>`;
    for (let r = 0; r < 24; r++) for (let i = 0; i < 19; i++) if ((r * 5 + i * 3) % 7 === 0) { const bx = -1280 + i * 140 + (r % 2) * 60, by = -500 + r * 46; if ((by > 30 && by < 380 && bx > WIN.x - 100 && bx < x + w + 60) || (by > 370 && bx > x - 100 && bx < x + w + 60) || (by > -230 && by < 60 && bx > -330 && bx < 300)) continue; s += rect(bx, by, 60, 20, "#E5B26A", 4); }
    s += rect(-1300, -542, 2600, 30, "#FBF3DF", 4) + rect(-1300, 548, 2600, 52, "#D9A25C");
    s += `<path fill-rule="evenodd" d="M${x - 22} ${y - 22} H${x + w + 22} V600 H${x - 22}Z M${x} ${y} V600 H${x + w} V${y}Z" fill="#FBF3DF"/>` + `<path fill-rule="evenodd" d="M${WIN.x - 20} ${WIN.y - 20} H${WIN.x + WIN.w + 20} V${WIN.y + WIN.h + 20} H${WIN.x - 20}Z M${WIN.x} ${WIN.y} V${WIN.y + WIN.h} H${WIN.x + WIN.w} V${WIN.y}Z" fill="#FBF3DF"/>` + rect(WIN.x - 32, WIN.y + WIN.h + 14, WIN.w + 64, 20, "#E9D9C0", 6);
    s += rect(-250, -198, 330, 118, INK, 18) + rect(-240, -188, 310, 98, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(-85, -114, 72, "#FBF8F0", "FRIZER", 'letter-spacing="2"') + clockG("fc", FCL.x, FCL.y, 52);
    // the barber pole by the door
    s += rect(300, 150, 34, 190, "#FBF8F0", 10) + `<clipPath id="poleC"><rect x="304" y="160" width="26" height="170"/></clipPath><g clip-path="url(#poleC)"><g id="pole">${Array.from({ length: 10 }, (_, i) => path(`M300 ${110 + i * 40} l34 -20 v14 l-34 20z`, i % 2 ? "#2F5FA8" : "#D8453C")).join("")}</g></g>` + rect(296, 140, 42, 16, "#C9CED3", 6) + rect(296, 336, 42, 16, "#C9CED3", 6);
    return s;
  }
  const inside = () => rect(-420, 40, 800, 620, "#BFDDE6") + rect(-420, 300, 800, 320, "#8FC0C9") + rect(WIN.x + 30, 112, 70, 54, "#FBF3DF", 4) + rect(WIN.x + 38, 120, 54, 38, "#F3A6A0", 2) + rect(84, 560, 240, 60, "#C48B54");
  const leafDoor = () => `<g id="fdoor">${rect(0, 0, DRS.w, 516, "#2E7A78", 4)}${rect(24, 28, DRS.w - 48, 240, "#CFE6EA", 8)}${rect(24, 306, DRS.w - 48, 180, "#38908D", 8)}${circ(DRS.w - 18, 290, 10, GOLD)}</g>`;
  const paveF = () => rect(-5000, 596, 10000, 1400, "#DCCFC6") + rect(-5000, 596, 10000, 14, "#B9A79E") + Array.from({ length: 60 }, (_, i) => line(`M${-4400 + i * 150} 610 L${-7300 + i * 250} 1500`, "#CBBAB0", 4)).join("") + [690, 820, 1030].map((y) => line(`M-5000 ${y} H5000`, "#CBBAB0", 4)).join("");
  const QX = [-228, -146, -64, 18], QK = ["w1", "w2", "w3", "w4"], QS = 0.66, QY = 446;
  const scooter = () => `<g id="scoo">${line("M-58 0 H52", "#3A3F4A", 13)}${circ(-64, 8, 17, INK)}${circ(-64, 8, 7, CHROME)}${circ(64, 8, 17, INK)}${circ(64, 8, 7, CHROME)}${line("M62 4 L48 -150", "#3A3F4A", 11)}${line("M22 -150 H74", INK, 11)}</g>`;
  const att = (t) => (t < c.noon ? 0 : t < c.three ? 1 : 2);
  const teenX = (t) => lerp(-560, DRS.x + DRS.w / 2 - 6, E(c.teen, c.teenIn, t, (x) => 1 - Math.pow(1 - x, 1.8)));
  const teenIn = (t) => E(c.teenIn, c.teenIn + 0.26, t);
  function frontSet() {
    makeSet("front", [
      { Z: 4000, html: svgAt(-4000, -3000, 8000, 4000, skyF()) },
      { Z: 1300, html: svgAt(-420, 40, 800, 620, inside()) },
      { Z: 1240, html: QK.map((k, i) => P2.el(`q${i}`, LOOK[k], QX[i], QY)).join(""), on: (t) => t < c.three },
      { Z: 1250, html: P2.el("fe", LOOK.maj, -104, 424) + P2.el("fcl", LOOK.w2, -196, 492), on: (t) => t >= c.three },
      { Z: 1240, html: svgAt(-400, 0, 800, 700, armP("feL", LOOK.maj, 24) + armP("feR", LOOK.maj, 24) + `<g transform="translate(0 0)">${clipperG("fcp")}</g>` + `<g id="capeF">${path("M-256 560 L-240 356 Q-196 326 -152 356 L-136 560Z", "#F7F3E8")}</g>` + `${rect(-420, 340, 800, 40, "#C48B54")}${rect(-420, 340, 800, 8, "#DDA76C")}<g id="fph">${rect(-13, -24, 26, 48, "#16181B", 6)}${rect(-10, -20, 20, 40, "#5FC27E", 4)}</g>${[0, 1, 2].map((i) => `<path id="fw${i}" d="M0 0 q8 -12 0 -24" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>`).join("")}`), on: (t) => t >= c.three },
      { Z: 1210, html: P2.el("teen", LOOK.teen, 0, 596) + svgAt(-300, 300, 600, 400, armP("teL", LOOK.teen, 24) + armP("teR", LOOK.teen, 24) + scooter()), on: (t) => t >= c.teenIn && t < c.shutD + 0.1 },
      { Z: 1202, html: svgAt(DRS.x - 100, 60, 400, 600, leafDoor()) },
      { Z: 1200, html: svgAt(-1300, -600, 2600, 1260, facadeF()) },
      { Z: 1190, html: svgAt(-5000, 590, 10000, 1410, paveF()) },
      { Z: 1150, html: P2.el("smB", Object.assign({}, LOOK.sam, { hair: "wild" }), 0, GY, 1), on: (t) => t >= c.app1 && t < c.pass },
      { Z: 1000, zf: (t) => lerp(1000, 800, runK(t)), html: P2.el("sm", LOOK.sam, 0, GY) + svgAt(-400, -300, 800, 1000, `<g id="cmbG">${comb("cmb")}</g>` + armP("smL", LOOK.sam) + miniPhone("smp") + `<g id="smF">${fingers("smf", S.a)}</g>` + `<g id="roseG">${rose("rs")}</g>` + petals("pt") + armP("smR", LOOK.sam) + `<g id="nts">${[0, 1, 2].map((i) => `<g id="nt${i}" opacity="0">${ell(0, 0, 9, 7, INK)}${line("M8 -2 V-34 q12 4 14 14", INK, 5)}</g>`).join("")}</g>`), on: (t) => t < c.app1 || t >= c.pass },
      { Z: 950, html: P2.el("teen2", LOOK.teen, 0, 640) + svgAt(-300, 300, 600, 400, armP("te2L", LOOK.teen, 24) + armP("te2R", LOOK.teen, 24) + scooter().replace('id="scoo"', 'id="scoo2"')), on: (t) => t >= c.teen && t < c.teenIn },
    ]);
  }
  /* ---------------------------------------------------------------- THE OTHER SIDE: the bush, and who is in it ---------------------------------------------------------------- */
  const TX = 60, TY = 548, SX = -150, SY = 640, HB = 426;
  function housesB(k1 = "#F6C48E", k2 = "#F9D7A4") {
    let s = rect(-4000, -3000, 8000, 4600, k1) + rect(-4000, -300, 8000, 1900, k2); const C = [["#E39A7B", "#B8664A"], ["#8FB8C9", "#5C8CA0"], ["#E9D08A", "#BD9A4A"], ["#B9A0CC", "#8A6FA4"]];
    for (let k = 0; k < 9; k++) { const x = -1500 + k * 340, w = 318, h = [760, 600, 860, 680][k % 4], [col, rf] = C[k % 4]; s += rect(x, 560 - h, w, h + 400, col) + path(`M${x - 12} ${562 - h} L${x + w / 2} ${562 - h - 100} L${x + w + 12} ${562 - h}Z`, rf);
      for (let r = 0; r < Math.floor(h / 150); r++) for (let i = 0; i < 2; i++) s += rect(x + 46 + i * 140, 600 - h + r * 150, 74, 92, "#FBF3DF", 5) + rect(x + 52 + i * 140, 606 - h + r * 150, 62, 80, (r + i + k) % 3 ? "#FBE08F" : "#7F95B4", 3); }
    return s;
  }
  function bush(y0, seed, f, d, hl) {
    let s = ""; const blobs = Array.from({ length: 13 }, (_, i) => [-780 + i * 130 + ((i * 37 + seed) % 40), y0 + 60 + ((i * 53 + seed) % 46), 104 + ((i * 29 + seed) % 28)]);
    s += blobs.map(([x, y, r]) => circ(x, y, r, f)).join("") + rect(-1000, y0 + 70, 2000, 1000, f);
    for (let i = 0; i < 190; i++) { const x = -560 + (i * 137 + seed * 11) % 1120, y = y0 + 6 + (i * 89 + seed * 7) % 440, a = -90 + ((i * 67) % 130) - 65; s += `<g transform="translate(${x} ${y}) rotate(${a})">${path("M0 0 Q26 -20 62 0 Q26 20 0 0Z", i % 3 ? d : hl)}${line("M8 0 H50", "rgba(255,255,255,.12)", 3)}</g>`; }
    return s;
  }
  function backSet() {
    makeSet("bush", [
      { Z: 1700, html: svgAt(-4000, -3000, 8000, 4600, housesB()) },
      { Z: 1090, html: svgAt(-1100, 200, 2200, 1200, bush(HB - 70, 5, "#3B7A54", "#2F6746", "#4E9468")) },
      { Z: 1000, html: P2.el("tr", LOOK.tar, TX, TY) + svgAt(-400, -300, 900, 1000, `<g id="twg">${[[-50, -58, -120], [-18, -84, -80], [40, -70, -50], [66, -30, -20], [-70, -16, 170]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})">${path("M0 0 Q18 -15 44 0 Q18 15 0 0Z", i % 2 ? "#5FA45A" : "#4E9468")}</g>`).join("")}${line("M22 -70 L34 -112 M30 -96 L46 -108", "#6A452E", 7)}</g>${pigeon("pg")}`) },
      { Z: 985, html: svgAt(-400, -300, 900, 1100, armP("trL", LOOK.tar) + miniPhone("trp") + armP("trR", LOOK.tar) + `<g id="trF">${fingers("trf", S.a)}</g>`) },
      { Z: 960, html: svgAt(-1100, 300, 2200, 1300, bush(HB, 31, "#4A8F63", "#3B7A54", "#63AB7C")) },
      { Z: 900, html: P2.el("sb", LOOK.sam, SX, SY) + svgAt(-500, -200, 900, 1000, `<g id="cmb2G">${comb("cmb2")}</g>` + armP("sbL", LOOK.sam) + armP("sbR", LOOK.sam) + miniPhone("sbp") + `<g id="sbF">${fingers("sbf", S.a)}</g>`), on: (t) => t >= c.duo - 0.12 },
    ]);
  }
  /* ---------------------------------------------------------------- THE SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 66, RY = 452, RS = 1.16;
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, "#BFDDE6");
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, "rgba(255,255,255,.25)");
    s += rect(-4200, 230, 8400, 1400, "#2F8F87") + rect(-4200, 214, 8400, 24, "#FBF3DF");
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 272, 252, 400, "#3A9C93", 10);
    return s;
  }
  function shopThings() {
    let s = rect(-330, -240, 230, 280, "#8A5A3B", 14) + rect(-314, -224, 198, 248, "#E6F3F6", 8) + path("M-314 -60 L-190 -224 H-140 L-314 10Z", "rgba(255,255,255,.6)") + rect(-346, 60, 262, 20, "#8A5A3B", 6) + rect(-322, 22, 24, 38, "#D8453C", 5) + rect(-288, 14, 22, 46, "#2F5FA8", 5) + rect(-254, 28, 26, 32, "#E7B23C", 5) + rect(-170, 20, 20, 40, "#5B8C5A", 5);
    return s + clockG("sc", 236, -216, 56);
  }
  const lapS = (pc) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const ficus = () => path("M246 566 H346 L334 664 H258Z", "#C8573B") + rect(238, 556, 116, 20, "#D96A4C", 6) + line("M296 560 Q290 470 300 380", "#7A5238", 12) + [[300, 384, -90], [300, 400, -130], [298, 404, -46], [296, 440, -160], [298, 446, -16], [294, 486, 160], [296, 490, 20], [300, 372, -70], [298, 420, -110], [296, 470, -30], [294, 462, -150]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})">${path("M0 0 Q30 -28 78 0 Q30 28 0 0Z", i % 2 ? "#4A8F63" : "#5FA45A")}${line("M6 0 H60", "rgba(0,0,0,.14)", 3)}</g>`).join("");
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const knuck = (id) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5)).join("")}</g>`;
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1250, html: svgAt(-900, -500, 1800, 1300, shopThings()) },
      { Z: 1060, html: svgAt(150, 300, 400, 400, ficus()), on: (t) => t < c.vf2 },
      { Z: 1000, html: P2.el("ed", LOOK.edo, RX, RY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("cs", LOOK.samC, 0, DY), on: (t) => t < c.vf2 },
      { Z: 1000, html: P2.el("ct", LOOK.tar, 0, DY), on: (t) => t >= c.vf2 },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + `<g id="lapA">${lapS("#2B3A55")}</g><g id="lapB">${lapS("#3A3F4A")}</g>` + `<g id="cape">${cape()}</g>`) },
      { Z: 990, html: svgAt(-500, -300, 1000, 1000, armP("edR", LOOK.edo, 31) + scissG("sci") + clipperG("cpr") + armP("edL", LOOK.edo, 31) + knuck("edK")) },
      { Z: 985, html: P2.el("wt", LOOK.tar, -212, 660) + svgAt(-500, 100, 700, 700, armP("wtL", LOOK.tar) + armP("wtR", LOOK.tar)), on: (t) => t < c.vf2 },
    ]);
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

  /* ================= the poses (pure functions of t) ================= */
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const runK = (t) => E(c.run, c.face + 0.06, t, (x) => x * x);
  const heroX = (t) => (t < c.app1 ? -24 : t < c.noon ? lerp(-60, 372, E(c.pass + 0.34, c.noon + 0.05, t, lin)) : t < c.three ? lerp(-330, -40, E(c.tip - 0.1, c.teen + 0.3, t, lin)) : lerp(118, 96, runK(t)));
  const boing = (id, t, t0, a = 1) => { const bo = byId(id).querySelector(".boing"); if (!bo) return; const q = t >= t0 ? Math.exp(-(t - t0) * 4.2) * Math.cos((t - t0) * 19) : 0; bo.setAttribute("transform", `translate(80 96) scale(${(1 - 0.2 * a * q).toFixed(3)} ${(1 + 0.4 * a * q).toFixed(3)}) translate(-80 -96)`); };
  const clockMin = (t) => (t < c.noon ? 600 + t / 8 : t < c.three ? lerp(602, 720, E(c.noon - 0.04, c.noon + 0.42, t)) : lerp(722, 900, E(c.three - 0.04, c.three + 0.46, t)));
  function poseFront(t) {
    const a = att(t), X = heroX(t);
    [0, 1, 2].forEach((i) => setA(`sky${i}`, "visibility", i === a ? "visible" : "hidden"));
    poseClock("fc", FCL.x, FCL.y, clockMin(t)); setA("pole", "transform", `translate(0 ${f1((t * 34) % 80 - 40)})`);
    /* the queue behind the glass */
    if (t < c.three) QK.forEach((_, i) => {
      const hit = t >= c.stare && t < c.noon, tn = E(c.stare + i * 0.02, c.stare + 0.12 + i * 0.02, t), fol = t >= c.pass && t < c.noon, seeTeen = t >= c.teen && a === 1;
      P2.pose(byId(`q${i}`), { s: QS, mood: hit ? (fol ? "dead" : "flat") : seeTeen ? "innocent" : ["bored", "flat", "bored", "closed"][i], wide: hit && !fol ? 1 + 0.22 * tn : 1, pupS: hit && !fol ? 0.8 : 1, look: hit ? (fol ? 6 : 0) : seeTeen ? 6 : [4, -4, 5, 0][i], lookY: hit && !fol ? 4 : 0, head: hit ? (fol ? 5 : 0) : 3 * fl(t, 1.3, i * 2), bob: 1.1 * fl(t, 1.8, i) + 5 * spring(t, c.stare + i * 0.02, 22, 6), blink: hit || i === 3 ? 0 : blink(t, i * 0.7), armL: 4, armR: -4 }); });
    else {
      /* he is busy: the clipper on a head, the phone buzzing on the sill */
      const sh = E(c.shrug, c.shrug + 0.16, t), bz = t >= c.ring && t < c.mstop, s = 0.74, e = { s, noL: 1, noR: 1, mood: sh > 0.5 ? "sad" : "flat", look: sh > 0.5 ? 6 : bz ? 5 : -5, lookY: sh > 0.5 ? 0 : 5, faceX: sh > 0.5 ? 4 : 0, head: 2 * fl(t, 2) + 5 * sh, bob: 1.2 * fl(t, 2) + 4 * sh, blink: blink(t, 0.4) };
      P2.pose(byId("fe"), e); P2.pose(byId("fcl"), { s: 0.66, noL: 1, noR: 1, mood: sh > 0.5 ? "bored" : "closed", look: 5, head: -4 + 1.2 * fl(t, 9), bob: fl(t, 2) });
      const A = shoulder(-104, 424, s, e, 0), B = shoulder(-104, 424, s, e, 1), H = L2([-160 + 6 * fl(t, 8), 214], [-168, 196], sh);
      drawArm("feL", A, H, 0, { need: 100, sleeve: 0.4 }); drawArm("feR", B, L2([-40, 318], [-24, 214], sh), 1, { need: 108, sleeve: 0.4, palm: sh > 0.4 });
      setA("fcp", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(-150 + 4 * fl(t, 30))}) scale(.62)`);
      const bzz = bz ? 3 * fl(t, 70) : 0; setA("fph", "transform", `translate(${f1(14 + bzz)} 318) rotate(${f1(6 + bzz * 1.4)})`);
      [0, 1, 2].forEach((i) => { const u = ((t - c.ring) * 2.2 + i / 3) % 1; setA(`fw${i}`, "opacity", bz ? f1(1 - u) : 0); setA(`fw${i}`, "transform", `translate(${f1(34 + 12 * i)} 330) scale(${f1(0.7 + 0.25 * i)})`); });
    }
    /* the door */
    const op = a === 1 ? E(c.teen + 0.3, c.teen + 0.5, t, eo) * (1 - E(c.shutD - 0.12, c.shutD, t, ei)) : 0; setA("fdoor", "transform", `translate(${DRS.x} ${DRS.y}) scale(${(1 - 0.82 * op).toFixed(3)} 1)`);
    /* the faster one */
    if (a === 1 && t >= c.teen - 0.05) {
      const p1 = t < c.teenIn, x = teenX(t), id = p1 ? "teen2" : "teen", s = p1 ? 0.84 : lerp(0.78, 0.7, teenIn(t)), y = p1 ? 640 : 596, m = { s, noL: 1, noR: 1, x, mood: "cheer", look: 5, faceX: 5, lean: p1 ? 8 : 2, bob: 2 * fl(t, 12), legL: p1 ? -10 : 0, legR: p1 ? 12 : 0 };
      P2.pose(byId(id), m); const sx = x + 20 * s, sy = y - 12; setA(p1 ? "scoo2" : "scoo", "transform", `translate(${f1(sx)} ${f1(sy)}) scale(${f1(s * 10) / 10})`);
      const A = shoulder(0, y, s, m, 0), B = shoulder(0, y, s, m, 1), hb = [sx + 48 * s, sy - 150 * s];
      drawArm(p1 ? "te2L" : "teL", A, [hb[0] - 18 * s, hb[1]], 0, { need: 90, down: 1 }); drawArm(p1 ? "te2R" : "teR", B, [hb[0] + 18 * s, hb[1]], 1, { need: 84, down: 1 });
    }
    /* the friend from behind: he comes up under the window */
    if (t >= c.app1 && t < c.pass) { const up = E(c.app1 + 0.05, c.app1 + 0.6, t), sc = E(c.stare + 0.2, c.stare + 0.34, t); P2.pose(byId("smB"), { s: 0.94, x: -100 + 4 * fl(t, 3), y: lerp(250, 118, up) + 26 * sc, head: 4 * fl(t, 2.6) * (1 - sc), bob: 1.2 * fl(t, 2.4) }); return; }
    /* the friend */
    const walk = (a === 0 && t >= c.pass + 0.34) || (a === 1 && t < c.teen + 0.3), w = walk ? fl(t, a === 1 ? 8.5 : 11) : 0, s = { noL: 1, noR: 1, x: X, bob: 4 * Math.abs(w) + 1.2 * fl(t, 2.1), legL: (a === 1 ? 9 : 15) * w, legR: -(a === 1 ? 9 : 15) * w, look: 5 * fl(t, 2.6), head: 2 * fl(t, 1.9), mood: "innocent", blink: blink(t, 0.5) };
    let EL = null, L = [X - 62, 470], R = [X + 92, 410], pL = 0, rr = 6 + 3 * fl(t, 2); const dr = [0, 46, 112][a];
    if (a === 0 && t < c.app1) {
      if (t >= c.dt) { s.look = t < c.rose ? -4 : 0; s.lookY = t < c.rose ? -6 : 0; s.mood = t < c.stuck ? "smile" : t < c.rose ? "fear" : "smile"; s.blink = 0; s.head = t < c.stuck ? 3 * fl(t, 20) * E(c.comb, c.comb + 0.1, t) : 2 * fl(t, 2); }
      const k = E(c.dt - 0.3, c.comb, t) * (1 - E(c.stuck + 0.12, c.stuck + 0.4, t)); L = L2(L, [X - 46 + 14 * fl(t, 20) * (t >= c.comb && t < c.stuck ? 1 : 0), 206], k); if (k > 0.02) EL = L2([X - 62, 420], [X - 122, 290], k);
      R = L2(R, [X + 92, 330 + 4 * fl(t, 6)], E(c.rose - 0.1, c.rose + 0.14, t, (x) => backO(x, 1.6)));
    }
    if (a === 0 && t >= c.pass) { const wh = t >= c.whis; s.mood = wh ? "smile" : "innocent"; s.look = 6; s.lookY = -7; s.faceX = 4; s.head = -5 + 3 * fl(t, 5); s.blink = 0; R = [X + 70, 452 + 6 * w]; L = [X - 58, 452 - 6 * w]; rr = 20 + 8 * w; }
    if (a === 1) { s.mood = t < c.teen + 0.1 ? "smirk" : t < c.teenIn ? "fearD" : "sad"; s.look = t < c.teen + 0.1 ? 6 : t < c.teenIn ? lerp(-6, 6, E(c.teen + 0.2, c.teenIn - 0.1, t)) : 5; s.faceX = 4; s.lean = walk ? 4 : 0; L = [X - 70, 396 + 8 * w]; R = [X + 76, 396 - 8 * w]; s.wide = t >= c.teen + 0.1 ? 1.2 : 1; s.blink = 0; }
    if (a === 2) {
      const sp = t >= c.spot, rn = runK(t), run = rn > 0 && rn < 1; s.mood = sp ? (t < c.run ? "flat" : "stern") : t >= c.shrug ? "sad" : "innocent"; s.look = sp ? 0 : -6; s.lookY = sp ? 0 : -2; s.faceX = sp ? 0 : -5; s.wide = sp ? 1.15 : 1; s.blink = sp && inW(t, c.spot + 0.14, c.spot + 0.22) ? 1 : sp ? 0 : s.blink; s.head = sp ? 2 * fl(t, 2) : -4 + 2 * fl(t, 2);
      if (run) { const r = fl(t, 20); s.legL = 18 * r; s.legR = -18 * r; s.bob = 7 * Math.abs(r); }
      pL = sp ? 1 - E(c.spot + 0.06, c.spot + 0.22, t) : E(c.call - 0.1, c.call + 0.12, t); L = L2([X - 64, 452], [X - 70, 296], pL); R = L2([X + 78, 430], [X + 98, 322], E(c.run + 0.1, c.face, t)); if (t >= c.run + 0.1) L = L2(L, [X - 98, 322], E(c.run + 0.1, c.face, t));
    }
    P2.pose(byId("sm"), s); boing("sm", t, a === 0 ? c.stuck : a === 1 ? c.teen + 0.34 : c.face, a === 1 ? 1.1 : 0.6);
    const A = shoulder(0, GY, 1, s, 0), B = shoulder(0, GY, 1, s, 1);
    drawArm("smL", A, L, 0, { need: 136, elbow: EL }); drawArm("smR", B, R, 1, { need: 132 });
    setA("smp", "opacity", a === 2 ? 1 : 0); setA("smp", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1] - 16)}) rotate(${f1(12 - 60 * (1 - pL))})`); setA("smF", "opacity", a === 2 ? 1 : 0); setA("smF", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1] - 4)}) rotate(${f1(12 - 60 * (1 - pL))})`);
    const ck = t >= c.comb ? 1 : 0, hy = GY - 432 - s.bob; setA("cmbG", "opacity", ck); setA("cmbG", "transform", t < c.stuck ? `translate(${f1(L[0] + 12)} ${f1(L[1] - 22)}) rotate(-18)` : `translate(${f1(X - 36 + (s.head || 0) * 1.4)} ${f1(hy + 14 - 4 * spring(t, c.stuck, 26, 6))}) rotate(${f1(-22 + 2 * (s.head || 0))})`);
    setA("roseG", "transform", `translate(${f1(R[0])} ${f1(R[1])}) rotate(${f1(rr)})`); setA("rsT", "transform", `rotate(${f1(dr + 4 * fl(t, 3))} 0 -26)`);
    [0, 1, 2].forEach((i) => { const t0 = (a === 1 ? c.teen + 0.35 : c.call + 0.3) + i * 0.24, u = (t - t0) / 1.0, on = a > 0 && u > 0 && u < 1; setA(`pt${i}`, "opacity", on ? 1 : 0); if (on) setA(`pt${i}`, "transform", `translate(${f1(R[0] + 22 + 16 * fl(t, 6, i))} ${f1(R[1] - 20 + 190 * u)}) rotate(${f1(200 * u + i * 60)})`); });
    [0, 1, 2].forEach((i) => { const u = (t - c.whis - i * 0.2) / 0.8, on = a === 0 && u > 0 && u < 1; setA(`nt${i}`, "opacity", on ? 1 : 0); if (on) setA(`nt${i}`, "transform", `translate(${f1(X + 104 + 40 * u + 10 * fl(t, 8, i))} ${f1(216 - 130 * u)}) scale(${f1(0.9 + 0.2 * i)})`); });
  }
  /* ---------- the bush ---------- */
  function poseBush(t) {
    const self = t >= c.self && t < c.duo, two = t >= c.duo - 0.12, flp = t >= c.flip, hid = E(c.rev + 0.02, c.rev + 0.3, t, (x) => backO(x, 1.3));
    const s = { noL: 1, noR: 1, y: lerp(120, 0, hid), bob: 1.2 * fl(t, 2), mood: self ? (t < c.self + 0.3 ? "shock" : "innocent") : two ? "smile" : flp ? "fear" : t < LE("t1") + 0.1 ? "innocent" : "bored", look: self ? 0 : two ? -6 : flp ? 6 : 0, lookY: flp && !self && !two ? 2 : 0, faceX: two ? -5 : flp && !self ? 4 : 0, wide: self ? 1.22 : 1.05, pupS: self ? 0.72 : 1, head: self ? 1.5 * fl(t, 3) : 2 * fl(t, 1.8), blink: self ? (inW(t, LS("t2") + 0.34, LS("t2") + 0.44) ? 1 : 0) : blink(t, 0.2) };
    P2.pose(byId("tr"), s);
    const A = shoulder(TX, TY, 1, s, 0), B = shoulder(TX, TY, 1, s, 1), H = two ? [TX + 74, TY - 150] : self ? [TX + 150, TY - 130] : [TX + 104, TY - 246 + s.y + 2 * fl(t, 3)];
    drawArm("trL", A, [TX - 70, TY - 84 + s.y], 0, { need: 128 }); drawArm("trR", B, H, 1, { need: 132 });
    const q = flp ? Math.cos(Math.PI * E(c.flip, c.flip + 0.26, t)) : 1, qx = (q < 0 ? -1 : 1) * Math.max(0.12, Math.abs(q)); setA("trp", "opacity", self ? 0 : 1); setA("trp", "transform", `translate(${f1(H[0])} ${f1(H[1] - 18)}) scale(${qx.toFixed(3)} 1) rotate(6)`);
    setA("trF", "transform", `translate(${f1(H[0] + 12)} ${f1(H[1] - 16)})`); setA("trF", "opacity", self ? 0 : 1);
    const hx = TX + (s.head || 0) * 2.4, hy = TY - 432 + 60 + s.y - s.bob; setA("twg", "transform", `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(s.head)})`);
    const ph = Math.floor(t * 2.6) % 3 === 0 ? 9 : 0, hop = spring(t, c.self, 22, 6) * 10; setA("pg", "transform", `translate(${f1(hx - 14)} ${f1(hy - 92 - Math.max(0, hop))})`); setA("pgH", "transform", `translate(${ph} ${ph ? 3 : 0})`);
    if (two) { const k = E(c.duo - 0.12, c.duo + 0.14, t), m = { s: 0.9, noL: 1, noR: 1, x: lerp(-160, 0, k), mood: "smirk", look: 6, faceX: 5, head: 3 + 2 * fl(t, 2), bob: 1.3 * fl(t, 2.2), blink: blink(t, 0.7) }; P2.pose(byId("sb"), m); boing("sb", t, 0, 0);
      const C = shoulder(SX, SY, 0.9, m, 0), D = shoulder(SX, SY, 0.9, m, 1), hh = [SX + m.x + 92, SY - 236 + 3 * fl(t, 3)]; drawArm("sbL", C, [SX + m.x - 58, SY - 130], 0, { need: 120 }); drawArm("sbR", D, hh, 1, { need: 122 });
      setA("sbp", "transform", `translate(${f1(hh[0])} ${f1(hh[1] - 18)}) rotate(6)`); setA("sbF", "transform", `translate(${f1(hh[0] + 10)} ${f1(hh[1] - 14)})`);
      setA("cmb2G", "transform", `translate(${f1(SX + m.x - 32)} ${f1(SY - 376 - m.bob)}) rotate(-20) scale(.9)`); }
  }
  /* ---------- the shop ---------- */
  function poseShop(t) {
    const two = t >= c.vf2, rare = t >= c.vrsta, lk = t >= c.look, on = t >= c.clipOn && !lk;
    poseClock("sc", 236, -216, two ? 1056 + t / 60 : 1048 + t / 60);
    setA("lapA", "visibility", two ? "hidden" : "visible"); setA("lapB", "visibility", two ? "visible" : "hidden");
    const nr = E(c.look, c.look + 0.2, t), e = { s: RS, noL: 1, noR: 1, mood: two ? (lk ? "menace" : "smirk") : rare ? "cheer" : "smile", look: two ? (lk ? 0 : -5) : rare ? 0 : -3, lookY: two ? (lk ? 0 : 6) : rare ? 0 : 5, faceX: two && lk ? 0 : -2, wide: 1, head: two ? lerp(5, -2, nr) : rare ? 3 : 2 * fl(t, 2), bob: 1.2 * fl(t, 2) * (lk ? 0.3 : 1), blink: two ? (inW(t, c.look + 0.28, c.look + 0.36) ? 1 : 0) : blink(t, 0.9) };
    P2.pose(byId("ed"), e);
    const SL = shoulder(RX, RY, RS, e, 0), SR = shoulder(RX, RY, RS, e, 1);
    setA("sci", "opacity", two ? 0 : 1); setA("cpr", "opacity", two ? 1 : 0);
    if (!two) {
      const cut = t < c.rare + 0.1, H = cut ? [lerp(-58, -40, 0.5 + 0.5 * fl(t, 12)), 268 + 8 * fl(t, 12)] : [-96, 250 + 3 * fl(t, 3)], sn = cut ? Math.max(0, fl(t, 26)) : 0.5, hr = cut ? 70 : -20;
      setA("sciA", "transform", `rotate(${f1(-16 * sn)})`); setA("sciB", "transform", `rotate(${f1(16 * sn)})`); setA("sci", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr}) translate(0 -18)`); setA("edK", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr})`);
      drawArm("edL", SL, H, 0, { need: 190, sleeve: 0.4 }); drawArm("edR", SR, rare ? [176, 170 + 4 * fl(t, 4)] : [130, 350], 1, { need: 190, sleeve: 0.4, palm: rare });
      P2.pose(byId("cs"), { sit: SIT, noL: 1, noR: 1, mood: rare ? "grin" : "cheer", look: 0, head: 2 * fl(t, 2.2), bob: 1.2 * fl(t, 2) + 5 * spring(t, c.vrsta, 20, 5) });
      const m = { s: 0.98, mood: rare ? "grin" : "smile", look: 6, faceX: 5, head: 3 + 2 * fl(t, 1.8), bob: 1.2 * fl(t, 2.1) + 5 * spring(t, c.vrsta + 0.06, 20, 5), noL: 1, noR: 1, blink: blink(t, 0.3) }; P2.pose(byId("wt"), m);
      const A = shoulder(-212, 660, 0.98, m, 0), B = shoulder(-212, 660, 0.98, m, 1); drawArm("wtL", A, [-274, 532], 0, { need: 130 }); drawArm("wtR", B, [-150, 532], 1, { need: 130 });
    } else {
      const app = E(c.vf2 + 0.1, c.mstop3, t, lin), H = lk ? [104, 214] : [lerp(196, 104, app), lerp(120, 214, app) + 3 * fl(t, 5)];
      setA("cpr", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(-128 + (on ? 2 * fl(t, 60) : 0))})`); setA("edK", "transform", `translate(${f1(H[0] + 2)} ${f1(H[1])}) rotate(56)`);
      drawArm("edR", SR, H, 1, { need: 190, sleeve: 0.4 }); drawArm("edL", SL, [-52, 282], 0, { need: 130, sleeve: 0.4 });
      P2.pose(byId("ct"), { sit: SIT, noL: 1, noR: 1, mood: "fear", look: 6, lookY: -6, wide: 1.25, pupS: 0.6, head: 0.8 * fl(t, 24) - 2, bob: fl(t, 2), sweat: ((t - c.vf2) / 1.0) % 1, blink: 0 });
    }
    setA("cape", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
  }
  /* ---------------------------------------------------------------- THE DATE (seen from the bush again) ---------------------------------------------------------------- */
  const DX = 108, DGY = 600, DTY = 456;
  function dateTable() {
    let s = `<g>${rect(-262, DTY, 524, 250, "#FBF8F0", 10)}`;
    for (let i = 0; i < 11; i++) if (i % 2 === 0) s += rect(-262 + i * 47.6, DTY, 47.6, 250, "#E7A39A");
    s += rect(-262, DTY + 112, 524, 8, "rgba(120,60,50,.16)") + rect(-274, DTY - 12, 548, 24, "#FBF8F0", 12) + rect(-274, DTY + 6, 548, 6, "#E3D8C6", 3) + "</g>";
    return s;
  }
  const cupG = (x) => ell(x, DTY - 4, 34, 8, "#E3D8C6") + path(`M${x - 22} ${DTY - 40} H${x + 22} L${x + 15} ${DTY - 6} H${x - 15}Z`, "#2F7FA8") + ell(x, DTY - 40, 22, 5, "#6A452E");
  const glassG = () => `<g transform="translate(0 ${DTY - 58})">${rose("rsd")}</g>` + path(`M-19 ${DTY - 56} H19 L14 ${DTY - 2} H-14Z`, "#CFE6EA", 'opacity=".9"');
  const garland = () => line("M-900 -60 Q-600 70 -300 -40 Q0 80 300 -40 Q600 70 900 -60", "#3A3F4A", 5) + [-760, -640, -520, -400, -200, -100, 0, 100, 200, 400, 520, 640, 760].map((x, i) => { const u = ((x + 900) % 600) / 600, y = -50 + 4 * 60 * u * (1 - u); return rect(x - 5, y - 2, 10, 12, "#3A3F4A", 2) + circ(x, y + 22, 15, ["#F6D77A", "#F2A68C", "#8FC7BD"][i % 3]); }).join("");
  function dateSet() {
    makeSet("date", [
      { Z: 1700, html: svgAt(-4000, -3000, 8000, 4600, housesB("#9CB4DE", "#C4C6E6")) },
      { Z: 1300, html: svgAt(-1100, 200, 2200, 1200, bush(400, 9, "#4A8F63", "#3B7A54", "#5FA477")) },
      { Z: 1250, html: svgAt(-1000, -200, 2000, 500, garland()) },
      { Z: 1190, html: svgAt(-5000, 590, 10000, 1410, paveF()) },
      { Z: 1040, html: svgAt(-400, 200, 800, 460, [-DX, DX].map((x) => rect(x - 84, 300, 168, 170, "#8A5A3B", 22) + rect(x - 66, 318, 132, 120, "#A87142", 14)).join("")) },
      { Z: 1000, html: P2.el("ds", LOOK.samC, -DX, DGY) + P2.el("dl", LOOK.lej, DX, DGY) },
      { Z: 985, html: svgAt(-500, 100, 1000, 700, dateTable() + cupG(-176) + cupG(176) + armP("dsL", LOOK.samC) + armP("dlR", LOOK.lej) + glassG() + armP("dsR", LOOK.samC) + armP("dlL", LOOK.lej)) },
    ]);
  }
  /* ---------- the bush at the date: he is shaved, the pigeon is still there ---------- */
  function bush2Set() {
    makeSet("bush2", [
      { Z: 1700, html: svgAt(-4000, -3000, 8000, 4600, housesB("#9CB4DE", "#C4C6E6")) },
      { Z: 1250, html: svgAt(-1000, -200, 2000, 500, garland()) },
      { Z: 1090, html: svgAt(-1100, 200, 2200, 1200, bush(HB - 70, 5, "#3B7A54", "#2F6746", "#4E9468")) },
      { Z: 1000, html: P2.el("tn", LOOK.tarC, TX, TY) + svgAt(-400, -300, 900, 1000, pigeon("pgn")) },
      { Z: 985, html: svgAt(-400, -300, 900, 1100, armP("tnL", LOOK.tarC) + armP("tnR", LOOK.tarC)) },
      { Z: 960, html: svgAt(-1100, 300, 2200, 1300, bush(HB, 31, "#4A8F63", "#3B7A54", "#63AB7C")) },
    ]);
  }
  function poseBush2(t) {
    const u = E(c.bush2, c.bush2 + 0.26, t, (x) => backO(x, 1.4)), lz = t >= cut("t5", "Mužjak");
    const s = { noL: 1, noR: 1, y: lerp(110, 0, u), bob: 1.2 * fl(t, 2), mood: lz ? "smirk" : "innocent", look: lz ? (inW(t, cut("t5", "Mužjak"), cut("t5", "Mužjak") + 0.42) ? -6 : 0) : 0, wide: lz ? 1 : 1.15, head: 1.6 * fl(t, 2), blink: 0 };
    P2.pose(byId("tn"), s); const A = shoulder(TX, TY, 1, s, 0), B = shoulder(TX, TY, 1, s, 1);
    drawArm("tnL", A, [TX - 70, TY - 84 + s.y], 0, { need: 128 }); drawArm("tnR", B, [TX + 150, TY - 130 + s.y], 1, { need: 132 });
    const ph = Math.floor(t * 2.6) % 3 === 0 ? 9 : 0; setA("pgn", "transform", `translate(${f1(TX + 2 + s.head * 2.4)} ${f1(TY - 432 + 2 + s.y - s.bob)})`); setA("pgnH", "transform", `translate(${ph} ${ph ? 3 : 0})`);
  }
  function poseDate(t) {
    const ca = t >= c.caught, de = t >= c.deny, away = t >= c.deny + 0.62;
    const l = { noL: 1, noR: 1, mood: ca ? (de ? "innocent" : "flat") : t > c.caught - 0.35 ? "flat" : "smile", look: ca ? (de ? -6 : 0) : t > c.caught - 0.35 ? -3 : -6, lookY: ca && !de ? 1 : 0, faceX: ca ? (de ? -4 : 0) : -5, wide: ca ? 1.22 : 1, pupS: ca ? 0.8 : 1, head: ca ? 2 : -3 + 2.4 * fl(t, 3), bob: 1.2 * fl(t, 2.3) + 5 * spring(t, c.caught, 22, 6), blink: ca ? 0 : blink(t, 0.4) };
    const s = { noL: 1, noR: 1, mood: de ? (away ? "innocent" : "flat") : ca ? "fear" : "grin", look: de ? (away ? 6 : 0) : ca ? 6 : 6, faceX: de && !away ? 0 : 5, wide: ca && !de ? 1.15 : 1, head: de ? (away ? 3 : 0) : 3 + 2 * fl(t, 2.6, 1), bob: 1.2 * fl(t, 2), blink: de ? (inW(t, c.deny + 0.16, c.deny + 0.24) ? 1 : 0) : blink(t, 0.1) };
    P2.pose(byId("dl"), l); P2.pose(byId("ds"), s);
    const A = shoulder(-DX, DGY, 1, s, 0), B = shoulder(-DX, DGY, 1, s, 1), C = shoulder(DX, DGY, 1, l, 0), D = shoulder(DX, DGY, 1, l, 1);
    drawArm("dsL", A, [-206, DTY - 26], 0, { need: 130 }); drawArm("dsR", B, [-50, DTY - 14], 1, { need: 120, down: 1 });
    drawArm("dlR", D, [206, DTY - 26], 1, { need: 130 }); drawArm("dlL", C, [50, DTY - 14], 0, { need: 120, down: 1 });
    setA("rsdT", "transform", `rotate(${f1(8 + 3 * fl(t, 2))} 0 -26)`);
  }
  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => { const kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); void kA; void kB; return { x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) }; };
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const SH = {
    h0: cam(-24, 270, 1.94), h0b: cam(-20, 264, 2.06), hd: cam(4, 304, 3.5), hdb: cam(8, 306, 3.72), w0: cam(-104, 250, 2.3, 0, 1200), w0b: cam(-104, 236, 2.46, 0, 1200), w1: cam(-104, 226, 2.9, 0, 1200), w1b: cam(-104, 222, 3.06, 0, 1200),
    ck: cam(FCL.x, FCL.y, 3.6, 0, 1200), ckb: cam(FCL.x, FCL.y, 3.9, 0, 1200), p0: cam(-10, 268, 1.9), p0b: cam(150, 268, 1.96), n0: cam(-40, 268, 1.9), n0b: cam(40, 266, 2.0), n1: cam(40, 262, 2.2),
    c0: cam(30, 256, 1.9), c0b: cam(32, 252, 1.98), c1: cam(34, 240, 2.1), c1b: cam(36, 238, 2.18), sp: cam(116, 258, 2.6), spb: cam(116, 256, 2.75), fc: cam(96, 270, 3.9, 0, 800), fcb: cam(96, 272, 4.15, 0, 800),
    b0: cam(56, 228, 2.4), b0b: cam(58, 226, 2.54), b1: cam(70, 226, 2.7), b1b: cam(72, 224, 2.86), se: cam(TX, 196, 3.0), seb: cam(TX, 194, 3.2), du: cam(-44, 244, 1.94), dub: cam(-40, 242, 2.02),
    s0: cam(-40, 262, 1.82), s0b: cam(-34, 254, 1.92), s1: cam(-26, 214, 2.02), s1b: cam(-24, 208, 2.14), v0: cam(22, 280, 2.2), v0b: cam(30, 274, 2.4), v1: cam(60, 108, 3.5), v1b: cam(60, 106, 3.8), d0: cam(-6, 318, 2.1), d0b: cam(6, 310, 2.22), d1: cam(26, 296, 2.62), d1b: cam(22, 294, 2.72), d2: cam(-22, 294, 2.72), d2b: cam(-24, 292, 2.8),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f)), M = (A, B, a, b) => mixC(A, B, sm(a, b, t));
    /* a hand-held phone: a little sway, never a shake */
    const hand = (C0, a = 1) => Object.assign({}, C0, { x: C0.x + a * (3.4 * Math.sin(t * 1.7) + 1.6 * Math.sin(t * 3.1 + 1)), y: C0.y + a * (2.8 * Math.sin(t * 1.3 + 2) + 1.3 * Math.sin(t * 2.7)), r: C0.r + a * 0.5 * Math.sin(t * 1.1) });
    if (t < c.rev) {
      let C0;
      if (t < c.dt) C0 = M(SH.h0, SH.h0b, 0, c.dt);
      else if (t < c.app1) C0 = W(SH.h0b, M(SH.hd, SH.hdb, c.dt, c.app1), c.dt, 0.2, (x) => backO(x, 0.7));
      else if (t < c.stare) C0 = W(SH.hdb, M(SH.w0, SH.w0b, c.app1, c.stare), c.app1, 0.3);
      else if (t < c.pass) C0 = W(SH.w0b, M(SH.w1, SH.w1b, c.stare, c.pass), c.stare, 0.16, (x) => backO(x, 0.7));
      else if (t < c.noon) C0 = W(SH.w1b, M(SH.p0, SH.p0b, c.pass + 0.3, c.noon), c.pass, 0.3);
      else if (t < c.tip) C0 = W(SH.p0b, M(SH.ck, SH.ckb, c.noon, c.tip), c.noon, 0.2);
      else if (t < c.shutD) C0 = W(SH.ckb, M(SH.n0, SH.n0b, c.tip, c.teenIn), c.tip, 0.3);
      else if (t < c.three) C0 = W(SH.n0b, SH.n1, c.shutD, 0.5);
      else if (t < c.ring) C0 = M(SH.c0, SH.c0b, c.three, c.ring);
      else if (t < c.spot) C0 = W(SH.c0b, M(SH.c1, SH.c1b, c.ring, c.spot), c.ring, 0.4);
      else if (t < c.run) C0 = W(SH.c1b, M(SH.sp, SH.spb, c.spot, c.run), c.spot, 0.16);
      else C0 = W(SH.spb, M(SH.fc, SH.fcb, c.face, c.rev), c.run, c.face + 0.1 - c.run, (x) => x * x);
      C0 = jolt(jolt(C0, t, c.shutD, 1), t, c.face + 0.04, 1.4);
      return { s: "front", C: hand(C0, t >= c.face ? 0.5 : 1) };
    }
    if (t < c.shop) {
      let C0;
      if (t < c.flip - 0.3) C0 = M(SH.b0, SH.b0b, c.rev, c.flip);
      else if (t < c.self) C0 = W(SH.b0b, M(SH.b1, SH.b1b, c.flip, c.self), c.flip - 0.3, 0.4);
      else if (t < c.duo) C0 = hand(M(SH.se, SH.seb, c.self, c.duo), 0.8);
      else C0 = W(SH.seb, M(SH.du, SH.dub, c.duo, c.shop), c.duo, 0.26);
      const i = 1 - clamp((t - c.rev) / WH); if (t < c.self) C0 = Object.assign({}, C0, { x: C0.x - 380 * i * i * i });
      return { s: "bush", C: drift(C0, t, 0.3) };
    }
    if (t < c.date) {
      let C0; const i = 1 - clamp((t - c.shop) / WH);
      if (t < c.vrsta) C0 = M(SH.s0, SH.s0b, c.shop, c.vrsta);
      else if (t < c.vf2) C0 = W(SH.s0b, M(SH.s1, SH.s1b, c.vrsta, c.vf2), c.vrsta, 0.26);
      else if (t < c.near) C0 = M(SH.v0, SH.v0b, c.vf2, c.near);
      else C0 = W(SH.v0b, M(SH.v1, SH.v1b, c.near, c.date), c.near, 0.18, (x) => backO(x, 0.6));
      if (t < c.shop + WH) C0 = Object.assign({}, C0, { x: C0.x - 380 * i * i * i });
      return { s: "shop", C: t >= c.vf2 ? hand(C0, 0.8) : drift(C0, t, 0.3) };
    }
    const D0 = t < c.caught ? M(SH.d0, SH.d0b, c.date, c.caught) : t < c.deny ? W(SH.d0b, M(SH.d1, SH.d1b, c.caught, c.deny), c.caught, 0.18, (x) => backO(x, 0.7)) : W(SH.d1b, M(SH.d2, SH.d2b, c.deny, c.bush2), c.deny, 0.24);
    if (t >= c.bush2) return { s: "bush2", C: hand(M(SH.se, SH.seb, c.bush2, c.logoUp), 0.8) };
    return { s: "date", C: hand(D0, 0.8) };
  }

  /* ================= the hidden camera: the leaves at the edges + the recording frame (screen px) ================= */
  const LEAVES = [];
  {
    const G1 = ["#2F6746", "#3B7A54", "#4A8F63", "#5BA474"], D1 = ["#27583B", "#326B48", "#3F7E56", "#4E9365"];
    const add = (x, y, a, L, W, k, ox, oy) => LEAVES.push({ x, y, a, L, W, k, ox, oy });
    for (let i = 0; i < 9; i++) { add(-70, 60 + i * 220 + (i * 37) % 60, -34 + (i * 53) % 70, 250 + (i * 31) % 70, 54, i % 4, -1, 0); add(1150, 120 + i * 215 + (i * 41) % 60, 180 + 34 - (i * 47) % 70, 240 + (i * 29) % 70, 54, (i + 2) % 4, 1, 0); }
    for (let i = 0; i < 9; i++) add(-20 + i * 140, 2010, -90 + ((i * 41) % 70 - 35), 330 + (i * 37) % 90, 66, (i + 1) % 4, 0, 1);
    for (let i = 0; i < 6; i++) add(30 + i * 210, -90, 90 + ((i * 53) % 60 - 30), 210 + (i * 23) % 50, 50, (i + 3) % 4, 0, -1);
    LEAVES.html = LEAVES.map((l, i) => `<g id="lv${i}">${leaf(l.L, l.W, G1[l.k], D1[l.k])}</g>`).join("");
  }
  const vfOn = (t) => t < c.rev || inW(t, c.self, c.duo) || inW(t, c.vf2, c.logoUp);
  /* how open the leaves are: 1 = only the edges, < 1 = closing over the picture, > 1 = pushed away */
  const openK = (t) => (t < c.face - 0.16 ? Math.min(lerp(0.3, 1, E(0, 0.42, t, eo)), t < c.three ? lerp(1, 0.12, E(c.three - 0.2, c.three, t, ei)) : lerp(0.12, 1, E(c.three, c.three + 0.34, t, eo))) : t < c.rev ? lerp(1, 2.6, E(c.face - 0.16, c.face + 0.14, t, eo)) : t < c.self ? 9 : t < c.duo ? 1.15 : t < c.vf2 ? 9 : t < c.date ? lerp(0.35, 1, E(c.vf2, c.vf2 + 0.34, t, eo)) : t < c.hide ? lerp(0.2, 1, E(c.date, c.date + 0.36, t, eo)) + 0.42 * E(c.caught, c.caught + 0.2, t) : lerp(1.42, 0.62, E(c.hide, c.hide + 0.3, t, e3)));
  const pad = (v) => String(Math.floor(v)).padStart(2, "0");
  const code = (t) => { const b = t < c.noon ? 3 + t : t < c.three ? 7204 + t : t < c.vf2 ? 18006 + t : t < c.date ? 2 + t - c.vf2 : 1440 + t - c.date; return `${pad(b / 3600)}:${pad((b / 60) % 60)}:${pad(b % 60)}`; };
  function vfBuild() {
    const d = document.createElement("div"); d.id = "vf"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    const br = (x, y, sx, sy) => `<path d="M${x + 74 * sx} ${y} H${x} V${y + 74 * sy}" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    d.innerHTML = `<div id="tint" style="position:absolute;inset:0;background:#FF8A3C;opacity:0"></div><svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="lvs">${LEAVES.html}</g><g id="vfU">${br(74, 200, 1, 1)}${br(1006, 200, -1, 1)}${br(74, 1590, 1, -1)}${br(1006, 1590, -1, -1)}${rect(415, 196, 250, 62, "#D8322B", 14)}${circ(449, 227, 10, "#FFFFFF", 'id="recD"')}<text id="vfT" x="556" y="241" font-family="Inter" font-weight="700" font-size="40" fill="#FFFFFF" text-anchor="middle" style="font-feature-settings:'tnum'">00:00:00</text></g></svg>`;
    host().parentNode.appendChild(d);
  }
  function vfAt(t) {
    const o = openK(t); setA("lvs", "visibility", o < 5 ? "visible" : "hidden");
    if (o < 5) LEAVES.forEach((l, i) => { const q = (o - 1) * 420, sw = 2.6 * Math.sin(t * 1.6 + i * 0.9) + (t >= c.face ? 5 * Math.sin(t * 9 + i) * Math.exp(-(t - c.face) * 3) : 0); setA(`lv${i}`, "transform", `translate(${f1(l.x + l.ox * q)} ${f1(l.y + l.oy * q)}) rotate(${f1(l.a + sw)})`); });
    const u = vfOn(t); setA("vfU", "visibility", u ? "visible" : "hidden"); if (u) { const e = byId("vfT"), v = code(t); if (e.textContent !== v) e.textContent = v; setA("recD", "opacity", t % 1 < 0.6 ? 1 : 0.15); }
    const tn = t >= c.three && t < c.shop ? 0.1 : 0, T2 = byId("tint"); if (T2.style.opacity !== String(tn)) T2.style.opacity = tn;
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    frontSet(); backSet(); shopSet(); dateSet(); bush2Set(); vfBuild();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.shutD, c.shutD + 0.3], [c.face - 0.05, c.face + 0.36], [c.self - 0.02, c.self + 0.1]];
  const POSE = { front: poseFront, bush: poseBush, shop: poseShop, date: poseDate, bush2: poseBush2 };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C; camNow = C0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 190 && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t); vfAt(t); bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0; const by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s && [c.rev, c.shop].some((q) => Math.abs(t - q) < 0.04)) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES: the whisper (who: "cam") has a dashed line and points at us ================= */
  const HEAD = {
    sm: () => ({ Zl: 800, x: 96, y: GY - 452 }), tr: () => ({ Zl: 1000, x: TX, y: TY - 500 }), sb: () => ({ Zl: 900, x: SX, y: SY - 410 }), ed: () => ({ Zl: 1000, x: RX, y: RY - 400 * RS }),
    dl: () => ({ Zl: 1000, x: DX, y: DGY - 440 }), ds: () => ({ Zl: 1000, x: -DX, y: DGY - 440 }),
  };
  const g = 0.07, cut = (id, w) => wT(id, w) - 0.05;
  const BUBS = [
    { who: "cam", a: 0.06, b: cut("n1", "Mužjak"), lines: ["Tiho."] },
    { who: "cam", a: cut("n1", "Mužjak"), b: LS("n2") - g, lines: ["Mužjak traži", "frizera."] },
    { who: "cam", a: LS("n2") - 0.05, b: c.app1, lines: ["Večeras ima", "prvi dejt."] },
    { who: "cam", a: LS("n4") - 0.05, b: c.pass, lines: ["Broji suparnike."] },
    { who: "cam", a: LS("n5") - 0.05, b: c.noon, lines: ["I pravi se da je", "samo prolazio."] },
    { who: "cam", a: LS("n6") - 0.05, b: cut("n6", "Drugi"), lines: ["Podne."] },
    { who: "cam", a: cut("n6", "Drugi"), b: c.teen, lines: ["Drugi pokušaj."] },
    { who: "cam", a: LS("n7") - 0.05, b: c.three - 0.02, lines: ["Mlađi mužjak", "je brži."] },
    { who: "cam", a: LS("n8") - 0.05, b: LS("n9") - g, lines: ["Mužjak zove."] },
    { who: "cam", a: LS("n9") - 0.05, b: c.spot + 0.1, lines: ["Majstor se", "ne javlja."] },
    { who: "up", a: LS("s1") - 0.05, b: c.rev, lines: ["Brate, šta radiš", "u žbunju?"], Tp: 1300, tx: 560 },
    { who: "tr", a: LS("t1") - 0.05, b: LS("s2") - g, lines: ["Snimam", "dokumentarac."], at: LS("t1") + 0.5 },
    { who: "cam", say: 1, a: LS("s2") - 0.05, b: c.self - 0.02, lines: ["A jesi li", "vidio sebe?"] },
    { who: "cam", a: LS("t2") - 0.05, b: cut("t2", "Još"), lines: ["Tiho."] },
    { who: "cam", a: cut("t2", "Još"), b: c.duo, lines: ["Još jedan."] },
    { who: "sb", a: LS("s3") - 0.05, b: c.phIn + 0.02, lines: ["U Chairu ima", "mjesta za obojicu."], at: LS("s3") + 0.2, bot: 440 },
    { who: "cam", a: LS("t3") - 0.05, b: Math.min(c.tapZ - 0.12, LE("t3") + 0.1), lines: ["Mužjak zakazuje."], bot: 720 },
    { who: "ed", a: LS("b1") - 0.05, b: c.vrsta, lines: ["Obojica", "na vrijeme."], at: LS("b1") + 0.4 },
    { who: "ed", a: c.vrsta, b: c.vf2, lines: ["Rijetka vrsta."], at: c.vrsta + 0.5 },
    { who: "cam", a: LS("s4") - 0.05, b: cut("s4", "Frizer"), lines: ["Tiho."] },
    { who: "cam", a: cut("s4", "Frizer"), b: c.look + 0.14, lines: ["Frizer prilazi."] },
    { who: "ed", a: LS("b2") - 0.05, b: c.date, lines: ["Čujem te."], at: LE("b2") },
    { who: "cam", a: LS("t4") - 0.05, b: cut("t4", "Zasad"), lines: ["Prvi dejt."] },
    { who: "cam", a: cut("t4", "Zasad"), b: c.caught, lines: ["Zasad ide dobro."] },
    { who: "dl", a: LS("l1") - 0.05, b: LS("s5") - g, lines: ["Ko je ono", "u žbunju?"], at: LE("l1") - 0.2 },
    { who: "ds", a: LS("s5") - 0.05, b: c.bush2, lines: ["Ne znam ga."], at: LE("s5") },
    { who: "cam", a: LS("t5") - 0.05, b: cut("t5", "Mužjak"), lines: ["Tiho."] },
    { who: "cam", a: cut("t5", "Mužjak"), b: c.logoUp, lines: ["Mužjak laže."] },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      if (B.who === "up") { B.Tp = B.Tp || 290; B.Bm = B.Tp + H; continue; }
      if (B.who === "cam") { B.Bm = B.bot || 1446; B.Tp = B.Bm - H; continue; }
      if (!B.bot) { const at = B.at ?? (B.a + B.b) / 2, h = HEAD[B.who](at); B.Bm = proj(h.Zl, h.x, h.y, shot(at).C)[1] - GAP; } else B.Bm = B.bot;
      B.Bm = Math.max(B.Bm, TMIN + H); B.Tp = B.Bm - H; }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  const plainPath = (L, T0, R, B0) => `M${f1(L + 32)} ${f1(T0)} H${f1(R - 32)} Q${f1(R)} ${f1(T0)} ${f1(R)} ${f1(T0 + 32)} V${f1(B0 - 32)} Q${f1(R)} ${f1(B0)} ${f1(R - 32)} ${f1(B0)} H${f1(L + 32)} Q${f1(L)} ${f1(B0)} ${f1(L)} ${f1(B0 - 32)} V${f1(T0 + 32)} Q${f1(L)} ${f1(T0)} ${f1(L + 32)} ${f1(T0)}Z`;
  let bubLast = "";
  function bubbleAt(t, C0) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2; let tx, ty;
    if (B.who === "up") { tx = B.tx || 640; ty = B.Tp - 78; } else if (B.who === "cam") { tx = 540; ty = B.Bm + 64; }
    else { const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); tx = bx + dx * m; ty = B.Bm + dy * m; }
    const me = B.who === "cam", hs = B.who === "up" || me ? null : HEAD[B.who](t), off = me || B.who === "up" ? false : !hs || Math.abs(proj(hs.Zl, hs.x, hs.y, C0)[0] - 540) > 640;   // the speaker is out of the picture: no tail
    const d = off ? plainPath(L, B.Tp, R, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d); byId("bubP").setAttribute("stroke-dasharray", me && !B.say ? "20 13" : "none");
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }


  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.edo, "#BFDDE6"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
