/* lib/shop2d.js: "Ne javljaj se" v1, the drawn 2.5D world (from var-provjera/lib/var2d.js: flat matte layers at depths, one
   multiplane camera, the people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   One set, Kenan's barbershop, back to front:
     1500 wall (mirror, sign, clock 17:00, price list, pole) · 1080 checker floor · 1079–1072 the waiting bench: MIRZA behind a newspaper
     1012–988 the barber chair: SENAD, half a haircut, under the cape · 986 the drawer cabinet · 982 KENAN (in front of the furniture)
   Over the world, still drawn (svg #fx, projected with the same camera): Kenan's arms (sleeves + hands), his clippers, the top drawer's front.
   Between the two: THE BANNER (#bn0 … #bnP, sharp DOM): posed here every frame, on the viewer's screen or in Kenan's hands.
   Seek-safe: renderAt(t) is a pure function of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const $ = (s) => document.querySelector(s);
  const byId = (id) => document.getElementById(id);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const ei = (x) => x * x * x;
  const backO = (x, o = 1.1) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const wT = (id, w) => LINES[id].times[LINES[id].text.indexOf(w)];

  /* ================= drawing helpers (ref px) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };

  /* ================= the places ================= */
  const GY = 600, TOP = GY - 432, SIT = 70;
  const KX = 168, KZ = 982, FXZ = 980;                 // Kenan stands right of the chair, in front of its armrest
  const MX = -272, MY = 532, MS = 0.82, MZ = 1076;     // Mirza on the bench by the back wall (smaller = deeper)
  const CLX = -190, CLY = -520, CLR = 112;             // the wall clock, over the chair
  const CAB = { x: 322, y: 338, w: 200, h: 274 };      // the drawer cabinet
  const DRW = { x: 336, y: 362, w: 172, h: 72 };       // its top drawer
  const LOOK = {
    kenan: { shirt: "#1E2226", top: "tee", acc2: "#3a3f45", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", apron: "#3A3F45", skin: S.b, pants: "#2B2B33", browC: "#1b1512" },
    mirza: { shirt: "#3F6FB0", top: "puffer", hair: "curly", hairC: "#2a1d15", skin: S.b, pants: "#2B3A55" },
    senad: { shirt: "#7A2E35", top: "coat", acc2: "#E9E4D8", hair: "half", hairC: "#4a3020", beard: true, beardC: "#4a3020", skin: S.a, pants: "#3a3f4a", browC: "#4a3020" },
  };

  /* ================= layers ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z }); el.appendChild(d); }
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: null });
  }
  const SC = { wall: "#E9D8B4", wain: "#2E5B52", wainL: "#3A6E63", trim: "#C99A44", gold: "#E7C266", cream: "#F2EFE6", red: "#C8343B", ink: "#141414", wood: "#7A5234", woodD: "#5E3E26" };
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31", CHROME = "#C9CED3", CHROME2 = "#8E979D";

  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, SC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3200, "rgba(255,255,255,.18)");
    s += rect(-4200, 60, 8400, 1400, SC.wain) + rect(-4200, 46, 8400, 22, SC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 110, 252, 420, SC.wainL, 10);
    // the sign, high over the mirror
    s += rect(-420, -1010, 840, 150, SC.ink, 22) + `<text x="0" y="-905" font-family="Plus Jakarta Sans" font-weight="800" font-size="88" fill="${SC.gold}" text-anchor="middle" textLength="720" lengthAdjust="spacingAndGlyphs">${esc(Z.shop.sign)}</text>`;
    // the mirror (right of the clock, behind Kenan) + the shelf with bottles
    const mx = 290;
    s += rect(mx - 290, -700, 580, 640, SC.trim, 40) + rect(mx - 266, -676, 532, 592, "#BFD6DA", 28);
    s += `<path d="M${mx - 150} -676 L${mx - 40} -676 L${mx - 240} -84 L${mx - 266} -84 L${mx - 266} -340Z" fill="rgba(255,255,255,.35)"/><path d="M${mx + 50} -676 L${mx + 96} -676 L${mx - 90} -84 L${mx - 136} -84Z" fill="rgba(255,255,255,.25)"/>`;
    s += rect(mx - 340, -40, 680, 26, SC.woodD, 8);
    [[-290, "#2E7A78", 90], [-226, "#C8343B", 70], [-166, "#E7C266", 110], [130, "#5B7BC0", 80], [190, "#2E7A78", 100], [250, "#C99A44", 76]].forEach(([x, col, h]) => { s += rect(mx + x, -40 - h, 44, h, col, 10) + rect(mx + x + 12, -52 - h, 20, 14, SC.ink, 4); });
    // the barber pole (far left)
    s += rect(-900, -640, 90, 520, "#F4F1EA", 44) + rect(-912, -660, 114, 40, SC.trim, 18) + rect(-912, -140, 114, 40, SC.trim, 18);
    for (let i = 0; i < 5; i++) s += `<path d="M-900 ${-530 + i * 90} l90 -60 v34 l-90 60z" fill="${SC.red}"/>`;
    // the price list (over the bench)
    s += rect(-640, -470, 300, 420, SC.ink, 16) + rect(-618, -448, 256, 376, "#F4F1EA", 10) + txt(-490, -390, 40, SC.ink, "CIJENE", 'letter-spacing="-1"');
    [["Šišanje", "10 €"], ["Fade", "12 €"], ["Brada", "5 €"]].forEach(([a, b], i) => { s += `<text x="-600" y="${-320 + i * 70}" font-family="Plus Jakarta Sans" font-weight="700" font-size="34" fill="${SC.ink}">${esc(a)}</text><text x="-380" y="${-320 + i * 70}" font-family="Plus Jakarta Sans" font-weight="800" font-size="34" fill="${SC.ink}" text-anchor="end">${esc(b)}</text>`; });
    // the wall clock: 17:00 (the second hand runs)
    s += circ(CLX, CLY, CLR + 16, SC.ink) + circ(CLX, CLY, CLR, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += rect(CLX + 92 * Math.sin(a) - 5, CLY - 92 * Math.cos(a) - 12, 10, 24, SC.ink, 4, `transform="rotate(${i * 30} ${f1(CLX + 92 * Math.sin(a))} ${f1(CLY - 92 * Math.cos(a))})"`); }
    s += `<rect x="${CLX - 8}" y="${CLY - 58}" width="16" height="68" rx="8" fill="${SC.ink}" transform="rotate(150 ${CLX} ${CLY})"/><rect x="${CLX - 6}" y="${CLY - 84}" width="12" height="94" rx="6" fill="${SC.ink}"/>`;
    s += `<g id="clkS"><rect x="${CLX - 2.5}" y="${CLY - 92}" width="5" height="112" rx="2.5" fill="${SC.red}"/></g>` + circ(CLX, CLY, 11, SC.red);
    return s;
  }
  function checker() {
    const y0 = GY - 110, y1 = GY + 1100, vx = 0, vy = -400;
    let s = rect(-4000, y0, 8000, y1 - y0, "#2B2B33");
    const rows = []; for (let r = 0, y = y0, h = 26; y < y1; r++) { rows.push([y, y + h]); y += h; h *= 1.22; }
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GY + 400 - vy);
    rows.forEach(([ya, yb], r) => { for (let i = -30; i < 30; i++) { if ((i + r) % 2) continue; const xa = i * 130, xb = (i + 1) * 130;
      s += `<path d="M${f1(X(xa, ya))} ${f1(ya)} L${f1(X(xb, ya))} ${f1(ya)} L${f1(X(xb, yb))} ${f1(yb)} L${f1(X(xa, yb))} ${f1(yb)}Z" fill="#EFE7D6"/>`; } });
    s += rect(-4000, y0, 8000, 18, "rgba(0,0,0,.25)");
    return s;
  }
  /* the barber chair */
  function chairBack() {
    let s = rect(-80, 250, 160, 64, LEATHER, 28) + rect(-20, 310, 40, 40, CHROME2, 6);
    s += rect(-150, 340, 300, 210, LEATHER, 44) + rect(-122, 362, 244, 166, LEATH2, 32);
    return s;
  }
  function chairFront() {
    let s = rect(-160, 524, 320, 50, LEATHER, 22) + rect(-160, 556, 320, 18, LEATH2, 8);
    s += rect(-190, 452, 44, 104, LEATHER, 18) + rect(146, 452, 44, 104, LEATHER, 18) + rect(-196, 442, 56, 20, CHROME, 10) + rect(140, 442, 56, 20, CHROME, 10);
    s += rect(-30, 574, 60, 40, CHROME, 8) + `<ellipse cx="0" cy="626" rx="150" ry="24" fill="${CHROME2}"/><ellipse cx="0" cy="618" rx="150" ry="20" fill="${CHROME}"/>`;
    return s;
  }
  /* the cape over Senad (neck → over the armrests → the hem), cut hair on Kenan's side of it */
  function cape() {
    const y = TOP + SIT;   // 238
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -116 ${y + 226} Q-168 ${y + 252} -172 ${y + 300} L-150 ${y + 338} Q-104 ${y + 326} -76 ${y + 342} Q-38 ${y + 328} 0 ${y + 344} Q38 ${y + 328} 76 ${y + 342} Q104 ${y + 326} 128 ${y + 334} Q164 ${y + 328} 202 ${y + 340} L206 ${y + 296} Q196 ${y + 246} 116 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F4F1EA"/>`;
    s += `<path d="M-70 ${y + 214} Q-84 ${y + 280} -76 ${y + 336} M70 ${y + 214} Q84 ${y + 280} 76 ${y + 336} M-24 ${y + 206} Q-32 ${y + 280} -26 ${y + 328} M24 ${y + 206} Q32 ${y + 280} 26 ${y + 328}" stroke="#DDD5C4" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M-40 ${y + 172} Q0 ${y + 192} 40 ${y + 172} L42 ${y + 186} Q0 ${y + 207} -42 ${y + 186}Z" fill="#C8343B"/>`;
    [[44, 208, 20], [62, 226, -30], [88, 236, 50], [52, 246, 10], [100, 262, -20], [74, 268, 70], [30, 226, -50], [112, 286, 30], [58, 296, -10]].forEach(([hx, hy, r]) => { s += `<path d="M${hx - 7} ${y + hy} q7 -6 14 0" stroke="#4a3020" stroke-width="4" fill="none" stroke-linecap="round" transform="rotate(${r} ${hx} ${y + hy})"/>`; });
    return s;
  }
  const lap = (L) => { const pc = L.pants, b = "#1c1c1c"; let g = "";
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6;
      g += rect(x0, 512, 30, 84, pc, 12) + `<ellipse cx="${x0 + 15}" cy="520" rx="17" ry="12" fill="${pc}"/><ellipse cx="${x0 + 13}" cy="516" rx="9" ry="5" fill="rgba(255,255,255,.14)"/><ellipse cx="${x0 + 15 + sx * 4}" cy="598" rx="21" ry="10" fill="${b}"/>`; }
    return g; };
  /* the bench + Mirza's laps in HIS scale: local coordinates as if his feet were at (0, 600) */
  const mg = (body) => `<g transform="translate(${MX} ${f1(MY - 600 * MS)}) scale(${MS})">${body}</g>`;
  const benchBack = () => rect(-210, 424, 420, 112, SC.wood, 18) + rect(-192, 442, 384, 18, "rgba(255,255,255,.12)", 9) + rect(-192, 486, 384, 12, "rgba(0,0,0,.14)", 6);
  const benchFront = () => rect(-226, 528, 452, 44, SC.wood, 16) + rect(-226, 558, 452, 14, SC.woodD, 6) + rect(-206, 572, 28, 36, SC.woodD, 6) + rect(178, 572, 28, 36, SC.woodD, 6);
  /* the drawer cabinet: the body, a dark inside behind the top drawer, the three fronts */
  const front = (x, y, w, h) => rect(x, y, w, h, SC.wood, 10) + rect(x + 8, y + 8, w - 16, h - 16, "#8A5F3E", 8) + rect(x + w / 2 - 26, y + h / 2 - 7, 52, 14, SC.gold, 7);
  function cabinet() {
    const { x, y, w, h } = CAB;
    let s = rect(x + 12, y + h - 6, 24, 18, SC.woodD, 4) + rect(x + w - 36, y + h - 6, 24, 18, SC.woodD, 4) + rect(x, y, w, h, SC.woodD, 12) + rect(DRW.x, DRW.y, DRW.w, DRW.h, "#2A1B10", 8);
    s += front(DRW.x, DRW.y + 80, DRW.w, 72) + front(DRW.x, DRW.y + 160, DRW.w, 72);
    s += `<g id="drW">${front(DRW.x, DRW.y, DRW.w, DRW.h)}</g>` + rect(x - 12, y - 14, w + 24, 22, SC.wood, 8);
    // on top: the comb jar + folded towels
    s += `<g id="jar">${rect(x + 142, y - 116, 6, 60, SC.ink, 3)}${rect(x + 156, y - 124, 8, 70, SC.red, 3)}${rect(x + 132, y - 82, 44, 68, "#5FA9B8", 8)}${rect(x + 128, y - 90, 52, 14, CHROME, 5)}</g>`;
    s += rect(x + 12, y - 32, 88, 18, "#F4F1EA", 8) + rect(x + 16, y - 50, 80, 18, "#C8343B", 8) + rect(x + 12, y - 68, 86, 18, "#F4F1EA", 8);
    return s;
  }
  /* the newspaper (in Mirza's own figure, so it scales with him): sleeves behind it, the hands over its edges */
  function paper() {
    const sh = LOOK.mirza.shirt, sk = LOOK.mirza.skin;
    let p = `<path d="M-26 64 L80 72 L186 64 L188 204 L80 213 L-28 204Z" fill="#F4F0E4"/><path d="M80 72 L186 64 L188 204 L80 213Z" fill="#E6E0D0"/><path d="M80 72 V213" stroke="#CFC7B4" stroke-width="3"/>`;
    p += `<text x="28" y="98" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="#141414" text-anchor="middle" textLength="86" lengthAdjust="spacingAndGlyphs">NOVINE</text>` + rect(-14, 106, 84, 4, "#141414", 2) + rect(-14, 116, 46, 40, "#8E979D", 3) + `<path d="M-14 156 L4 132 L16 146 L24 138 L32 156Z" fill="#5E676D"/>`;
    for (let i = 0; i < 5; i++) p += rect(38, 118 + i * 9, 32, 4, "#A59D8C", 2);
    for (let i = 0; i < 4; i++) p += rect(-14, 164 + i * 9, 84, 4, "#A59D8C", 2);
    p += rect(92, 84, 82, 10, "#141414", 3) + rect(92, 100, 60, 8, "#141414", 3);
    for (let i = 0; i < 9; i++) p += rect(92, 116 + i * 9, 38, 4, "#B5AD9B", 2) + (i > 4 ? rect(136, 116 + i * 9, 38, 4, "#B5AD9B", 2) : "");
    p += rect(136, 114, 38, 40, "#C9A94F", 3);
    const hand = (x, y, d) => circ(x, y, 13, sk) + [0, 1, 2].map((i) => rect(x + (d > 0 ? -2 : -20), y - 12 + i * 8.5, 22, 7.5, sk, 3.7)).join("");
    return `<path id="pslL" stroke="${sh}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path id="pslR" stroke="${sh}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <g id="pap">${p}</g><g id="phdL">${hand(0, 0, 1)}</g><g id="phdR">${hand(0, 0, -1)}</g>`;
  }
  /* the floor under the chair: cut hair */
  const hairFloor = () => [[-60, 636], [-20, 648], [40, 640], [84, 652], [120, 636], [10, 664], [-96, 650], [66, 668]].map(([x, y], i) => `<path d="M${x - 9} ${y} q9 -8 18 0" stroke="#4a3020" stroke-width="4.5" fill="none" stroke-linecap="round" transform="rotate(${(i * 47) % 90 - 40} ${x} ${y})"/>`).join("");

  function counter() {
    const y = 648; let s = "";
    // the spray bottle, the comb, the brush in its bowl
    s += rect(-176, y - 74, 44, 76, "#5B7BC0", 9) + rect(-176, y - 46, 44, 26, "#F4F1EA") + rect(-164, y - 88, 20, 16, SC.ink, 3) + `<path d="M-184 ${y - 104} h40 v16 h-26 l-6 12 h-6 z" fill="${SC.ink}"/>`;
    s += `<path d="M112 ${y - 22} h56 l-7 24 h-42z" fill="#F4F1EA"/><path d="M128 ${y - 46} q12 -10 24 0 l-3 26 h-18z" fill="#E7C266"/>` + rect(134, y - 78, 12, 34, SC.ink, 5);
    s += rect(-900, y, 1900, 600, SC.woodD) + rect(-900, y, 1900, 16, SC.wood) + rect(-900, y + 16, 1900, 5, "rgba(0,0,0,.2)");
    s += `<g transform="translate(-70 ${y + 9}) rotate(-3)">${rect(0, -5, 96, 9, SC.ink, 3)}${Array.from({ length: 18 }, (_, i) => rect(4 + i * 5, 2, 2.6, 11, SC.ink, 1)).join("")}</g>`;
    return s;
  }

  function shopSet() {
    return makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1080, html: svgAt(-4000, GY - 110, 8000, 1300, checker()) },
      { Z: 1079, html: svgAt(-800, 100, 1000, 600, mg(benchBack())) },
      { Z: MZ, html: P2.el("mirza", LOOK.mirza, MX, MY) },
      { Z: 1074, html: svgAt(-800, 100, 1000, 600, mg(benchFront() + lap(LOOK.mirza))) },
      { Z: 1072, html: P2.el("mirzaP", LOOK.mirza, MX, MY) },        // only his newspaper + the arms that hold it (in front of his knees)
      { Z: 1012, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("senad", LOOK.senad, 0, GY) },
      { Z: 992, html: svgAt(-400, 100, 800, 700, chairFront() + hairFloor()) },
      { Z: 988, html: svgAt(-400, 100, 800, 700, lap(LOOK.senad) + `<g id="cape">${cape()}</g>`) },
      { Z: 986, html: svgAt(200, 100, 500, 600, `<g id="cab">${cabinet()}</g>`) },
      { Z: KZ, html: P2.el("kenan", LOOK.kenan, KX, GY) },
      { Z: 800, html: svgAt(-600, 400, 1300, 800, counter()) },
    ]);
  }

  /* ================= the fx layer (over the banner): Kenan's arms, the clippers, the open drawer's front ================= */
  const armG = (id) => `<g id="${id}"><path class="sk" fill="none" stroke="${LOOK.kenan.skin}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${LOOK.kenan.shirt}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, 13.5, LOOK.kenan.skin)}</g><g class="fg" opacity="0">${[-9, -1, 7].map((x) => rect(x - 4, -27, 8, 24, LOOK.kenan.skin, 4)).join("")}${rect(-20, -8, 16, 8, LOOK.kenan.skin, 4)}</g></g>`;
  const clipG = () => `<g id="clp" opacity="0">${rect(-12, -14, 24, 56, "#3d4146", 9)}${rect(-3, 18, 6, 16, SC.red, 3)}<path d="M-13 -14 H13 L11 -26 H-11Z" fill="${CHROME}"/><path d="M-9 -26 v-5 M-3 -26 v-5 M3 -26 v-5 M9 -26 v-5" stroke="${CHROME2}" stroke-width="3"/></g>`;
  function fxBuild() {
    let hairs = ""; for (let i = 0; i < 7; i++) hairs += `<path id="hr${i}" d="M-7 0 q7 -6 14 0" stroke="#4a3020" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"/>`;
    $("#fx").innerHTML = `<g id="fxW"><g id="drF" opacity="0">${front(DRW.x, DRW.y, DRW.w, DRW.h)}</g>${hairs}<g id="buzzL" opacity="0" stroke="#141414" stroke-width="7" stroke-linecap="round" fill="none"><path d="M310 376 q-14 22 0 44 M294 366 q-22 32 0 64"/><path d="M534 376 q14 22 0 44 M550 366 q22 32 0 64"/></g>${clipG()}${armG("aL")}${armG("aR")}</g>`;
  }

  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);

  /* ================= build ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet();
    // the paper rig keeps only the paper: everything else of that figure is dropped
    byId("mirzaP").querySelector("svg").innerHTML = `<g id="papRig">${paper()}</g>`;
    byId("mirzaP").style.transform = `scale(${MS})`;
    fxBuild();
  }

  /* ================= the staging (pure functions of t) ================= */
  const inW = (t, a, b) => t >= a && t < b;
  /* Kenan's x: at the chair; by the drawers for the gag; back */
  function kenX(t) {
    if (t < c.grabIn || t >= c.tu) return KX;
    const a = lerp(236, 272, E(c.yank + 0.1, c.slam, t)) - 44 * Math.sin(Math.PI * clamp((t - c.yank) / (c.stuff - c.yank)));   // he leans away from it while he pulls
    return lerp(lerp(a, 214, E(c.out + 0.14, c.out + 0.36, t)), KX, E(c.ear, c.halo + 0.1, t));   // a step back with the banner, clear of the drawer
  }
  const jumpY = (t) => { if (!inW(t, c.grabIn, c.stuff)) return 0; const up = E(c.grab - 0.2, c.grab, t, eo), dn = E(c.yank + 0.02, c.yank + 0.18, t, (x) => x * x); return -44 * up * (1 - dn); };
  const duckK = (t) => (t < c.duck ? 0 : E(c.duck, c.duck + 0.12, t, eo) * (1 - E(c.up, c.up + 0.22, t)));
  const duckS = (t) => (t < c.duck ? 0 : E(c.duck, c.duck + 0.12, t, eo) * (1 - 0.55 * E(c.peek, c.peek + 0.2, t) - 0.45 * E(c.up, c.up + 0.2, t)));
  function kenState(t) {
    const st = { x: kenX(t) - KX, mood: "flat", blink: blink(t, 3.3), look: -3, lookY: 0, faceX: 0, faceY: 0, headY: 0, head: Math.sin(t * 1.1), bob: 1.2 * Math.sin(t * 1.9), lean: 0, sit: 0, y: jumpY(t), noL: 1, noR: 1 };
    const up = (k = 1) => { st.look = 0; st.lookY = -5.5 * k; st.faceY = -9 * k; st.headY = -3 * k; };
    if (t < c.relief) {                                    // the hook: frozen, eyes on the banner, begging
      const k = E(0.0, 0.13, t, eo); up(Math.max(0.55, k)); st.blink = 0;
      st.mood = t < c.push1 ? "shock" : "sad"; st.head = t < c.push1 ? 0 : 3 * Math.sin((t - c.push1) * 8);
      if (t >= c.tapNo) st.mood = "surprised";
    } else if (t < c.call2 + 0.05) {                       // relief, to the viewer
      const k = E(c.relief, c.relief + 0.2, t); st.look = 0; st.lookY = lerp(-5, 0, k); st.faceY = lerp(-8, 2, k); st.mood = "happy"; st.bob = -5 * Math.sin(Math.PI * clamp((t - c.relief) / 0.6)); st.head = -3 * k;
    } else if (t < c.grabIn) {                             // it rings again
      up(1); st.blink = 0; st.mood = t < c.call3 ? "surprised" : "shock"; st.head = t >= c.panic ? 2.5 * Math.sin(t * 26) * (1 - sm(c.panic, c.panic + 0.7, t)) : 0;
    } else if (t < c.slam) {                               // the grab
      st.blink = 0; st.mood = "angry"; if (t < c.yank + 0.12) up(1); else { st.look = 6; st.lookY = 4; st.faceX = 4; st.faceY = 3; }
      st.lean = lerp(0, 11, E(c.stuff, c.slam, t));
    } else if (t < c.out) {                                // leans on the drawer; it buzzes
      const r = t >= c.rattle; st.lean = 11; st.mood = r ? "shock" : "grin"; st.blink = 0; st.look = r ? 6 : 0; st.lookY = r ? 5 : 0; st.faceX = r ? 4 : 0; st.faceY = r ? 4 : 0;
      if (r) { st.x += 2.2 * Math.sin(t * 95); st.y += 1.2 * Math.sin(t * 83); }
    } else if (t < c.hear) {                               // gives in
      const k = E(c.green, c.ear + 0.2, t); st.lean = 11 * (1 - E(c.out, c.out + 0.3, t)); st.mood = "dead"; st.look = lerp(3, 0, k); st.lookY = lerp(5, 0, k); st.faceY = lerp(4, 0, k); st.head = 5 * k;
    } else if (t < c.tu) {                                 // the voice is in the room: the eyes slide
      const k = E(c.eyes, c.eyes + 0.22, t); st.mood = "flat"; st.blink = 0; st.look = -6.5 * k; st.faceX = -4 * k; st.head = lerp(5, -3, E(c.pan, c.pan + 0.2, t));
    } else if (t < c.smet) {
      st.mood = "shock"; st.blink = 0; st.look = -6.5; st.faceX = -5; st.lean = -4; st.bob = 3 * Math.abs(Math.sin((t - c.tu) * 9)) * (1 - sm(c.tu + 0.3, c.tu + 0.8, t));
    } else if (t < c.calm) {
      st.mood = "dead"; st.look = t < LS("k06") + 0.25 ? -6 : 0; st.faceX = st.look / 2; st.head = -2;
    } else {                                               // calm → the duck → the clippers
      const d = duckK(t); st.mood = d > 0.4 ? "shock" : t >= c.up ? "smirk" : "smile"; st.sit = 74 * d; st.look = t >= c.up && t < c.clip2 ? 0 : -4;
      st.blink = d > 0.4 && t < c.peek ? 1 : d > 0.1 ? 0 : blink(t, 3.3); st.head = d > 0.1 ? -4 * d : st.head;
      if (inW(t, c.peek, c.up + 0.4) || inW(t, c.push, c.duck)) { st.lookY = -5; st.faceY = -5; }
    }
    return st;
  }
  /* Kenan's shoulder in the world, for a state */
  function shoulder(side, st, kx) {
    const dx = (side ? 130 : 30) - 80, dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [kx + (st.x - (kx - KX)) + dx * Math.cos(a) - dy * Math.sin(a), TOP + 300 + dx * Math.sin(a) + dy * Math.cos(a) - (st.bob || 0) + (st.sit || 0) + (st.y || 0)];
  }
  /* ---- the banner's poses: { x, y (centre, screen px), s, sx, sy, r, on } ---- */
  const REST = { x: 540, y: 288 };
  const dropK = (t, t0) => backO(clamp((t - t0) / 0.32), 1.2);
  const ringSh = (t, t0) => { const q = (t - t0) % 1; return q < 0.42 ? Math.sin(t * 92) * (0.55 + 0.45 * Math.cos(q * 5)) : 0; };   // = the ring file's vibration
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180;
    return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r), k]; };
  const inv = (Zl, X, Y, C0) => { const k = 1000 / (Zl - C0.z), r = -C0.r * Math.PI / 180, dx = X - 540, dy = Y - 960; return [C0.x + (dx * Math.cos(r) - dy * Math.sin(r)) / k, C0.y + (dx * Math.sin(r) + dy * Math.cos(r)) / k]; };
  function banOf(i, t, C0) {
    const O = { on: false, x: REST.x, y: REST.y, s: 1, sx: 1, sy: 1, r: 0 };
    const fly = (t1) => { const k = clamp((t - t1) / 0.2); O.y -= 420 * k * k; O.on = k < 1; };
    if (i === 0) {
      if (t >= c.gone1 + 0.2) return O; O.on = true;
      O.y = REST.y - 330 * (1 - dropK(t, -0.17));          // frame 0 = already dropping in
      const sh = t < c.tapNo ? ringSh(t, c.call1) : 0; O.x += 3.4 * sh; O.r = 0.35 * sh;
      if (t >= c.gone1) fly(c.gone1);
      return O;
    }
    if (i === 1) {
      if (t < c.call2 || t >= c.sen + 0.14) return O; O.on = true;
      O.y = REST.y - 330 * (1 - dropK(t, c.call2)) + 192 * E(c.call3, c.call3 + 0.2, t, (x) => backO(x, 1.4));
      const sh = t < c.call3 ? ringSh(t, c.call2) : 0; O.x += 3.4 * sh; O.r = 0.35 * sh;
      const k = clamp((t - (c.sen - 0.1)) / 0.2); if (k > 0) { O.y -= 192 * k * k; O.s = 1 - 0.1 * k; O.on = k < 1; }
      return O;
    }
    if (i === 3) {
      if (t < c.push || t >= c.pushOut + 0.2) return O; O.on = true;
      O.y = REST.y - 330 * (1 - dropK(t, c.push));          // the very same motion as the call
      if (t >= c.pushOut) fly(c.pushOut);
      return O;
    }
    /* i === 2: "Mirzina mama": the one Kenan gets his hands on */
    if (t < c.call3 || t >= c.smet + 0.1) return O; O.on = true;
    if (t < c.grab) { O.y = REST.y - 330 * (1 - dropK(t, c.call3)); const sh = ringSh(t, c.call3); O.x += 3.4 * sh; O.r = 0.35 * sh; return O; }
    const kx = kenX(t), W = (wx, wy, w, r, sy = 1) => { const [X, Y, k] = proj(FXZ, wx, wy, C0); return { x: X, y: Y, s: k * w / 864, r: r + C0.r, sy }; };
    const mix = (A, B, p) => ({ x: lerp(A.x, B.x, p), y: lerp(A.y, B.y, p), s: lerp(A.s, B.s, p), r: lerp(A.r, B.r, p), sy: lerp(A.sy ?? 1, B.sy ?? 1, p) });
    let P;
    if (t < c.yank) { const q = (t - c.grab) / (c.yank - c.grab); P = { x: REST.x, y: REST.y + 10 * q, s: 1, r: 1.2 * Math.sin(t * 70), sy: 1 + 0.1 * q }; }   // it sticks to the screen …
    else if (t < c.stuff) { const q = clamp((t - c.yank) / (c.stuff - c.yank - 0.04)), p = e3(q);                                                        // … and snaps off
      P = mix({ x: REST.x, y: REST.y + 10, s: 1, r: 0, sy: 1.1 }, W(kx + 104, 384, 220, 12), p); P.x += 120 * Math.sin(Math.PI * q); P.r += 10 * Math.sin(Math.PI * q); }
    else if (t < c.out) { const q = clamp((t - c.stuff) / (c.slam - c.stuff)), A = W(kx + 104, 384, 220, 12), B = W(DRW.x + DRW.w / 2, 378, 150, 3), D = W(DRW.x + DRW.w / 2, 424, 150, 0, 0.8);
      if (t >= c.slam) return Object.assign(O, D, { on: false });
      P = q < 0.5 ? mix(A, B, e3(q / 0.5)) : mix(B, D, eo((q - 0.5) / 0.5)); }
    else {
      const D = W(DRW.x + DRW.w / 2, 424, 150, 0, 0.8), U = W(DRW.x + DRW.w / 2 - 6, 344, 180, -6), H = W(kx + 6, 408, 232, -3), EAR = W(kx + 84, TOP + 122, 178, -82);
      const a = E(c.out + 0.06, c.out + 0.2, t, eo), b = E(c.out + 0.2, c.out + 0.38, t), e = E(c.ear, c.ear + 0.26, t);
      P = mix(mix(mix(D, U, a), H, b), EAR, e);
      if (t < c.green) P.x += 3 * ringSh(t, c.out);
      if (inW(t, c.green - 0.04, c.green + 0.1)) P.s *= 1 - 0.03 * Math.sin(Math.PI * (t - c.green + 0.04) / 0.14);
      if (inW(t, LS("m01"), c.room)) P.r += 1.1 * Math.sin(t * 60);                     // the voice rattles in it
      if (t >= c.tu) P = mix(EAR, W(kx + 92, TOP + 214, 178, -64), E(c.tu, c.tu + 0.25, t));   // he forgets it in his hand
    }
    return Object.assign(O, P);
  }
  /* a point given in the banner's own px (0,0 = centre) → the world at FXZ */
  const onBan = (P, lx, ly, C0) => { const a = P.r * Math.PI / 180, X = lx * P.s * (P.sx || 1), Y = ly * P.s * (P.sy || 1); return inv(FXZ, P.x + X * Math.cos(a) - Y * Math.sin(a), P.y + X * Math.sin(a) + Y * Math.cos(a), C0); };
  const L2 = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];

  /* Kenan's hands (world): { L, R, clip: degrees | null, palm / point } */
  function hands(t, st, kx, B, C0) {
    const dy = (st.sit || 0) + (st.y || 0) - (st.bob || 0);
    const rL = [kx - 58, TOP + 300 + dy], rR = [kx + 60, TOP + 300 + dy];
    if (t < c.grabIn) {
      const k = E(c.freeze, c.freeze + 0.14, t, eo), L = L2([78, 306], [90, 304], k); L[1] += 1.4 * Math.sin(t * 3);
      const stop = [kx + 92 + 7 * Math.sin(t * 13) * sm(c.push1 - 0.2, c.push1, t), TOP + 70 + 4 * Math.sin(t * 17)], heart = [kx + 18, TOP + 236], head = [kx + 62, TOP + 50 + 2 * Math.sin(t * 30)];
      let R = L2(rR, stop, E(-0.06, 0.16, t, eo));
      if (t >= c.relief) R = L2(stop, heart, E(c.relief, c.relief + 0.24, t));
      if (t >= c.call2 + 0.04) R = L2(heart, head, E(c.call2 + 0.04, c.call2 + 0.22, t, eo));
      return { L, R, clip: lerp(-82, -24, k), palm: t < c.relief ? 1 : 0, rotR: 6 };
    }
    if (t < c.out) {
      const G1 = onBan(B, lerp(-404, -250, E(c.yank + 0.16, c.stuff, t)), 60, C0), G2 = onBan(B, 170, 70, C0);
      if (t < c.grab) { const k = E(c.grabIn + 0.1, c.grab - 0.02, t, eo); return { L: L2(rL, G1, k), R: L2(rR, G2, k), clip: null, palm: 1, palmL: 1 }; }
      const sh = t >= c.rattle ? 2.5 * Math.sin(t * 95) : 0, fy = DRW.y + 36;
      if (t < c.slam) {
        /* v2: the RIGHT hand alone carries it into the drawer; the left lets go at once, drops down his own side (never across the face),
           then goes to the drawer front for the slam */
        const OUT = [kx - 78, TOP + 190], HIP = [kx - 34, TOP + 292], a = E(c.yank + 0.02, c.yank + 0.16, t), b = E(c.yank + 0.12, c.yank + 0.3, t), d = E(c.stuff + 0.02, c.slam - 0.02, t);
        return { L: L2(L2(L2(G1, OUT, a), HIP, b), [DRW.x + 24, fy + 24], d), R: L2(G2, [DRW.x + 128, fy - 20], E(c.slam - 0.1, c.slam, t)), clip: null, palm: 1, palmL: t < c.yank + 0.1 ? 1 : 0 };
      }
      return { L: [DRW.x + 24 + sh, fy + 24], R: [DRW.x + 128 + sh, fy - 20], clip: null };
    }
    if (t < c.tu) {
      const N1 = onBan(B, -408, 56, C0), YB = onBan(B, 322, 112, C0), GRN = onBan(B, 350, 14, C0), HOLD = onBan(B, -110, 40, C0), N2 = onBan(B, 330, 190, C0), press = t >= c.out + 0.2 && t < c.ear + 0.06;
      const a = E(c.out, c.out + 0.06, t), pr = E(c.green - 0.14, c.green - 0.02, t) * (1 - E(c.green + 0.06, c.green + 0.16, t)), e = E(c.ear, c.ear + 0.2, t);
      // the left hand holds it, the right presses green; at the ear the right hand holds it
      let L = L2([DRW.x + 24, DRW.y + 60], N1, a), R = L2([DRW.x + 128, DRW.y + 16], N2, a); R = L2(R, YB, pr); R = L2(R, HOLD, e); L = L2(L, rL, e);
      return { L, R, clip: null, pointR: press, downR: press, aimR: press ? GRN : null };
    }
    if (t < c.smet) { const k = E(c.tu, c.tu + 0.16, t, (x) => backO(x, 1.6)); return { L: L2(rL, [kx - 204, TOP + 252 + 3 * Math.sin(t * 20) * (1 - sm(c.tu + 0.2, c.tu + 0.6, t))], k), R: onBan(B, -110, 40, C0), clip: null, point: 1 }; }
    if (t < c.calm) { const k = E(c.evo + 0.1, c.evo + 0.3, t, eo); return { L: L2(rL, [kx - 98, TOP + 238 + 4 * Math.sin(t * 5)], k), R: L2(rR, [kx + 40, TOP + 262], k), clip: null }; }
    /* calm: cutting → the duck (both arms over his head) → cutting */
    const d = duckK(t), cu = t >= c.clip2 ? E(c.clip2, c.clip2 + 0.16, t) : 0, off = t < c.duck ? 0 : 1 - cu;
    const cutP = [78 + 5 * Math.sin(t * 7), 306 + 16 * Math.sin(t * 3.1)];
    const L = L2(L2(cutP, [90, 304], off), [kx - 46, TOP + 40 + dy], d), R = L2([rR[0] - 6, rR[1] - 30], [kx + 40, TOP + 34 + dy], d);
    return { L, R, clip: lerp(lerp(-82, -24, off), -30, d) };
  }
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id), dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = 118;
    /* the elbow: when the hand is nearer than the arm is long, it bends outwards; a far hand stretches the arm straight */
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    const ex = (S0[0] + H[0]) / 2 + nx * bend, ey = (S0[1] + H[1]) / 2 + ny * bend, p = 0.86;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, p))} ${f1(lerp(S0[1], ey, p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(o.aim ? Math.atan2(o.aim[1] - H[1], o.aim[0] - H[0]) * 180 / Math.PI + 90 : an + (o.rot || 0))})`);
    [...fg.children].forEach((e, i) => e.setAttribute("opacity", o.point ? (i === 1 ? 1 : 0) : 1));
  }

  function pose(t, C0) {
    setA("clkS", "transform", `rotate(${f1(Math.floor(t * 2) * 6 + 24)} ${CLX} ${CLY})`);   // the second hand
    /* Kenan */
    const kx = kenX(t), ks = kenState(t); P2.pose(byId("kenan"), ks);
    const B = banOf(2, t, C0), H = hands(t, ks, kx, B, C0);
    setA("fxW", "opacity", PHONE_UP(t) ? 0 : 1);
    drawArm("aL", shoulder(0, ks, kx), H.L, 0, { point: H.point, palm: H.palmL }); drawArm("aR", shoulder(1, ks, kx), H.R, 1, { palm: H.palm, rot: H.rotR, point: H.pointR, down: H.downR, aim: H.aimR });
    setA("clp", "opacity", H.clip == null ? 0 : 1);
    if (H.clip != null) { const buzz = t < c.freeze || (t >= c.calm && t < c.duck) || t >= c.clip2 ? 0.9 * Math.sin(t * 170) : 0; setA("clp", "transform", `translate(${f1(H.L[0] + buzz)} ${f1(H.L[1])}) rotate(${f1(H.clip)})`); }
    /* hair falling while the clippers run */
    const run = t < c.freeze ? -0.5 : t >= c.clip2 ? c.clip2 + 0.12 : inW(t, c.calm, c.duck) ? c.calm - 0.3 : null;
    for (let i = 0; i < 7; i++) { const on = run != null && t > run, u = on ? ((t - run) * 1.9 + i * 0.37) % 1 : 0; setA(`hr${i}`, "opacity", on ? 1 : 0);
      if (on) setA(`hr${i}`, "transform", `translate(${f1(64 + 10 * Math.sin(i * 2.1) + 20 * u)} ${f1(300 + 130 * u * u)}) rotate(${f1(i * 60 + 200 * u)})`); }
    /* the drawer: open on the yank, slammed, rattling, open again, pushed shut */
    const op = t < c.slam ? E(c.yank + 0.04, c.yank + 0.22, t, eo) * (1 - E(c.slam - 0.08, c.slam, t, ei)) : t >= c.out ? E(c.out, c.out + 0.1, t, eo) * (1 - E(c.green + 0.1, c.green + 0.26, t)) : 0;
    const rat = inW(t, c.rattle, c.out) ? 1 : 0, rs = rat * 3 * Math.sin(t * 95), jl = inW(t, c.slam, c.slam + 0.2) ? (1 - (t - c.slam) / 0.2) * 5 * Math.sin(t * 60) : 0;
    const fxDr = inW(t, c.grabIn, c.tu);
    setA("cab", "transform", `translate(${f1(rs * 0.5 + jl)} 0)`);
    setA("drF", "opacity", fxDr ? 1 : 0); setA("drW", "opacity", fxDr ? 0 : 1);
    if (fxDr) { const cx = DRW.x + DRW.w / 2, cy = DRW.y + DRW.h / 2, s = 1 + 0.08 * op; setA("drF", "transform", `translate(${f1(cx + rs + jl)} ${f1(cy + 46 * op + rat * 1.5 * Math.sin(t * 120))}) scale(${s.toFixed(3)}) translate(${-cx} ${-cy})`); }
    setA("buzzL", "opacity", rat && Math.floor((t - c.rattle) / 0.07) % 2 === 0 ? 1 : 0);
    setA("jar", "transform", `translate(0 ${f1(-16 * Math.sin(Math.PI * clamp((t - c.slam) / 0.24)) - rat * 2 * Math.abs(Math.sin(t * 60)))})`);
    /* Senad: deadpan; he looks up with Kenan; his eyes slide with Kenan's; the duck (his head goes down into the cape) */
    {
      const d = duckS(t), hook = t < c.relief, again = inW(t, c.call2, c.sen), say = inW(t, c.sen, c.grabIn), slide = t >= c.eyes + 0.08 && t < c.smet, sl = slide ? E(c.eyes + 0.08, c.eyes + 0.3, t) : 0;
      const lookUp = hook ? E(0.05, 0.2, t, eo) : again ? E(c.call2, c.call2 + 0.14, t, eo) : t >= c.peek && t < c.clip2 ? 1 : 0;
      P2.pose(byId("senad"), { sit: SIT, mood: d > 0.6 ? "shock" : t >= c.calm && t < c.duck ? "smile" : t >= c.peek && t < c.clip2 ? "flat" : t >= c.clip2 ? "smile" : "dead",
        blink: d > 0.6 ? 1 : say ? (inW(t, LE("s01") - 0.1, LE("s01") + 0.02) ? 1 : 0) : blink(t, 1.3), look: -6.5 * sl, lookY: -3.5 * lookUp, faceX: -4 * sl, faceY: -4 * lookUp, headY: 44 * d, head: say ? -2 : 0.8 * Math.sin(t * 0.9) });
      setA("cape", "transform", `translate(0 ${f1(-7 * d + 0.8 * Math.sin(t * 1.6))})`);
    }
    /* Mirza: the newspaper: up (hiding) → down on the reveal → up again on the duck → the eyes over it */
    {
      const dn = E(c.paper, c.paper + 0.26, t), dk = t >= c.duck ? E(c.duck, c.duck + 0.12, t, eo) * (1 - 0.72 * E(c.up, c.up + 0.25, t)) : 0;
      const q = t < c.calm ? dn : 1 - dk, ear = t < c.evo, phone = t >= c.evo && t < c.duck;
      const jig = t < c.paper ? (inW(t, c.call2 - 0.1, c.call2 + 0.15) || inW(t, c.call3 - 0.1, c.call3 + 0.15) ? 2.5 * Math.sin(t * 50) : 0) + Math.sin(t * 1.7) : 0;
      P2.pose(byId("mirza"), { s: MS, sit: SIT, ear: ear ? 1 : 0, phone: phone ? 1 : 0, noL: 1, noR: 1, mood: t < c.smet ? (t < c.tu ? "smile" : "surprised") : t < c.evo ? "innocent" : t < c.calm ? "smile" : dk > 0.5 ? "shock" : "happy",
        blink: t >= c.smet && t < c.evo ? (inW(t, LE("m02") + 0.06, LE("m02") + 0.16) ? 1 : 0) : blink(t, 0.4), look: t < c.smet ? 6 : t < c.evo ? (t < LS("m02") + 0.7 ? 6 : 0) : t < c.calm ? 0 : 4, lookY: phone ? 4 : t >= c.up ? -5 : 0, faceX: t < c.smet ? 4 : 0, head: t >= c.smet && t < c.evo ? -4 : 1.2 * Math.sin(t * 1.3), headY: 8 * dk });
      const py = 154 * q;
      setA("pap", "transform", `translate(${f1(jig)} ${f1(SIT + py + jig * 0.4)}) rotate(${f1(5 * q)} 80 138) translate(80 138) scale(${lerp(1, 0.94, q).toFixed(3)} ${lerp(1, 0.6, q).toFixed(3)}) translate(-80 -138)`);
      // the hands: both on the paper; on the call the left one is at his ear (people2d .armEar); with the app both hold the phone
      const yy = SIT + 168 + py * 0.92, hl = [-20 + jig, yy], hr = [180 + jig, yy + 6 * q], Lon = t < c.paper - 0.02 || t >= c.duck, Ron = !phone;
      setA("pslL", "opacity", Lon ? 1 : 0); setA("phdL", "opacity", Lon ? 1 : 0); setA("pslR", "opacity", Ron ? 1 : 0); setA("phdR", "opacity", Ron ? 1 : 0);
      setA("pslL", "d", `M28 ${SIT + 208} Q${f1(-16 - 10 * (1 - q))} ${SIT + 262} ${f1(hl[0])} ${f1(hl[1] + 12)}`); setA("pslR", "d", `M132 ${SIT + 208} Q${f1(176 + 10 * (1 - q))} ${SIT + 262} ${f1(hr[0])} ${f1(hr[1] + 12)}`);
      setA("phdL", "transform", `translate(${f1(hl[0])} ${f1(hl[1])})`); setA("phdR", "transform", `translate(${f1(hr[0])} ${f1(hr[1])})`);
    }
  }
  /* ================= the banners (DOM) ================= */
  const BN = ["bn0", "bn1", "bn2", "bnP"], bnLast = {};
  function banners(t, C0) {
    BN.forEach((id, i) => { const P = banOf(i, t, C0), e = byId(id); if (!e) return;
      const key = P.on ? `translate(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px) rotate(${P.r.toFixed(2)}deg) scale(${(P.s * (P.sx || 1)).toFixed(4)},${(P.s * (P.sy || 1)).toFixed(4)})` : "off";
      if (bnLast[id] === key) return; bnLast[id] = key;
      e.style.visibility = P.on ? "visible" : "hidden"; if (P.on) e.style.transform = key; });
  }

  /* ================= the camera ================= */
  const cam = (x, y, z, r = 0) => ({ x, y, z, r });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), r: lerp(A.r, B.r, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.3) return C0; const j = 1 - (t - t0) / 0.3; return Object.assign({}, C0, { y: C0.y + 8 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.45 * a * j * Math.sin((t - t0) * 50) }); };
  const whip = (A, B, t, t0, d = 0.2) => mixC(A, B, E(t0, t0 + d, t, e3));
  const SH = {
    hook: cam(-6, 368, 392), hookB: cam(0, 366, 404), hook2: cam(104, 330, 522), relief: cam(120, 330, 548), panic: cam(KX - 4, 282, 618, -2), panic2: cam(KX - 2, 276, 660, -3),
    sen: cam(4, 350, 600), sen2: cam(4, 346, 640), clock: cam(CLX, CLY + 14, 1070), clock2: cam(CLX, CLY + 14, 1100),
    grab: cam(318, 420, 545), drawer: cam(352, 352, 578), drawer2: cam(362, 350, 606, 1), press: cam(266, 356, 640), halo: cam(106, 356, 540), halo2: cam(98, 354, 566),
    mir: cam(MX + 6, 372, 722), mir2: cam(MX + 4, 366, 756), mir3: cam(MX + 2, 356, 806), tu: cam(-6, 362, 396), tu2: cam(-2, 360, 420), evo: cam(KX - 40, 344, 600), app: cam(MX, 352, 560), end: cam(44, 350, 450),
  };
  function shot(t) {
    let C0;
    if (t < c.relief) C0 = mixC(mixC(SH.hook, SH.hookB, sm(0, c.push1, t)), SH.hook2, E(c.push1, c.push1 + 0.7, t));
    else if (t < c.call2) C0 = mixC(SH.hook2, SH.relief, sm(c.relief, c.call2, t));
    else if (t < c.sen) C0 = mixC(mixC(SH.relief, SH.panic, E(c.call2 + 0.06, c.call3 + 0.22, t)), SH.panic2, sm(c.call3 + 0.1, c.sen, t));
    else if (t < c.clock) C0 = whip(SH.panic2, mixC(SH.sen, SH.sen2, sm(c.sen, c.clock, t)), t, c.sen);
    else if (t < c.grabIn) C0 = mixC(SH.sen2, mixC(SH.clock, SH.clock2, sm(c.clock, c.grabIn, t)), E(c.clock, c.clock + 0.28, t));
    else if (t < c.yank) C0 = whip(SH.clock2, SH.grab, t, c.grabIn, 0.22);
    else if (t < c.out) C0 = mixC(mixC(SH.grab, SH.drawer, E(c.yank, c.stuff, t)), SH.drawer2, E(c.slam, c.slam + 0.12, t, eo));
    else if (t < c.pan) C0 = mixC(mixC(SH.drawer2, SH.press, E(c.out + 0.12, c.out + 0.4, t)), mixC(SH.halo, SH.halo2, sm(c.halo, c.pan, t)), E(c.ear, c.halo, t));
    else if (t < c.tu) C0 = mixC(SH.halo2, mixC(SH.mir, SH.mir2, sm(c.paper, c.tu, t)), E(c.pan, c.paper + 0.06, t));
    else if (t < c.smet) C0 = whip(SH.mir2, mixC(SH.tu, SH.tu2, sm(c.tu, c.smet, t)), t, c.tu, 0.22);
    else if (t < c.evo) C0 = whip(SH.tu2, mixC(SH.mir, SH.mir3, sm(c.smet + 0.1, c.evo, t)), t, c.smet, 0.22);
    else if (t < c.phIn) C0 = whip(SH.mir3, SH.evo, t, c.evo, 0.24);
    else if (t < c.calm) C0 = mixC(SH.app, cam(MX, 350, 590), sm(c.phIn, c.calm, t));
    else C0 = mixC(mixC(SH.hook, cam(-2, 364, 406), sm(c.calm, c.up, t)), SH.end, sm(c.up, c.endCard, t));
    C0 = jolt(C0, t, c.yank + 0.16, 1.2);
    C0 = jolt(C0, t, c.slam, 2.2);
    C0 = jolt(C0, t, c.duck, 0.7);
    return drift(C0, t, 0.35);
  }
  const PHONE_UP = (t) => t >= c.phIn && t < c.calm;

  /* ================= one frame ================= */
  let lastBlur = "", lastCam = null;
  /* no motion blur on the hits: the grab, the yank, the slam, the duck */
  const SHARP = [[c.grab - 0.04, c.out + 0.3], [c.pan - 0.05, c.tu], [c.duck - 0.1, DUR]];   // … and the slow pan to the bench
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), C0 = shot(t), set = SETS.shop;
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }
    const rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    const trOf = (Zl) => { const k = 1000 / (Zl - C0.z); return [540 - k * C0.x, 960 - k * C0.y, k]; };
    for (const L of set.L) {
      if (L.Z - C0.z < 60) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      if (L.on !== true) { L.el.style.display = "block"; L.on = true; }
      const [tx, ty, k] = trOf(L.Z), tr = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    const near = FXZ - C0.z <= 60;
    if (!near) { const [tx, ty, k] = trOf(FXZ); setA("fxW", "transform", `rotate(${C0.r.toFixed(3)} 540 960) translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(5)})`); }
    pose(t, C0);
    if (near) setA("fxW", "opacity", 0);
    banners(t, C0);
    bubbleAt(t, C0);
    const cut = [c.phIn, c.calm].some((q) => t >= q && t - 1 / 30 < q);   // hard changes behind the phone: no smear
    const p = cut ? C0 : lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(Math.max(0, t - 1 / 30));
    const k = 1000 / Math.max(120, 1000 - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y) * k, ok = !SHARP.some(([a, b]) => t >= a && t < b);
    const bx = ok && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = ok && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0, bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); const f = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.filter = f; byId("fx").style.filter = f; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= the SPEECH BUBBLES (the kviz v8/v9 rules: centred at x 540, fixed per line, capped at the line's end, the tail turns to the speaker).
     New: they never touch a banner (TMIN = the lowest banner's bottom + a gap); "tel" = Mirza's first words, out of the banner at Kenan's ear. ================= */
  const WHO = {}; for (const v of Z.vo) WHO[v.id] = v.who.replace(/[PQ]$/, "");
  const DISP = (w) => w.replace(/Čeir/g, "Chair");
  const TMIN = { k01: 400, k02: 400, k03: 588, s01: 400, s02: 400, k07: 400 };
  const OVR = { m01: [{ t: LS("m01"), lines: ["E brate…"], who: "tel" }, { t: Math.max(wT("m01", "imaš"), c.pan + 0.2), lines: ["imaš li šta", "slobodno?"] }], k06: [{ t: LS("k06"), lines: ["Evo ti Chairo."] }, { t: wT("k06", "Zakaži"), lines: ["Zakaži sam."] }] };
  const LN_MAX = 17;
  function wrap2(ws) {
    const s = ws.join(" "); if (s.length <= LN_MAX || ws.length < 2) return [s];
    let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(" "), b = ws.slice(i).join(" "), sc = Math.max(a.length, b.length) - (/,$/.test(ws[i - 1]) ? 4 : 0); if (!best || sc < best.sc) best = { sc, l: [a, b] }; }
    return best.l;
  }
  function chunksOf(id) {
    if (OVR[id]) return OVR[id];
    const L = LINES[id], words = []; let a = -1;
    for (let i = 0; i <= L.text.length; i++) { const ch = L.text[i] || " "; if (ch === " ") { if (a >= 0) { words.push({ w: DISP(L.text.slice(a, i)), t: L.times[a] }); a = -1; } } else if (a < 0) a = i; }
    const sents = []; let cur = [];
    words.forEach((w, i) => { cur.push(w); if (/[.!?:…]$/.test(w.w) && i < words.length - 1) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    return sents.map((ws) => ({ t: ws[0].t, lines: wrap2(ws.map((w) => w.w)) }));
  }
  const BEND = { k07: c.logoUp - 0.04 };
  const BUBS = [];
  { const ids = Z.vo.map((v) => v.id);
    ids.forEach((id, j) => { const ch = chunksOf(id), nextS = j + 1 < ids.length ? LS(ids[j + 1]) - 0.07 : DUR, end = Math.min(BEND[id] ?? 99, LE(id) + 0.3, nextS);
      ch.forEach((q, i) => { const A = (i ? q.t : Math.min(q.t, LS(id))) - 0.05, Bx = Math.min(end, i + 1 < ch.length ? ch[i + 1].t - 0.05 : end);
        if (Bx > A) BUBS.push({ id, who: q.who || WHO[id], a: A, b: Bx, a0: i && ch[i - 1].who ? A : LS(id) - 0.05, lines: q.lines }); }); }); }
  const BF = 54, BLH = 64, BPX = 36, BPY = 20;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">`
      + [0, 1].map((n) => `<g id="bubG${n}" opacity="0"><path id="bubP${n}" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${n}${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g>`).join("") + `</svg>`;
    const wOf = (ls) => Math.max(...ls.map((ln) => { const e = byId("bubT00"); e.textContent = ln; return e.getComputedTextLength(); }));
    for (const B of BUBS) { B.w = wOf(B.lines); B.w1 = wOf([B.lines.join(" ")]); }
    byId("bubT00").textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 30, hw = 22, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6);
    return `M${P(L + r, Tp)} H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  function headAt(who, t) {
    if (who === "kenan") { const s = kenState(t); return { Zl: KZ, x: kenX(t), y: TOP + 18 + s.sit + s.y - s.bob }; }
    if (who === "senad") return { Zl: 1000, x: 0, y: TOP + 2 + SIT + 44 * duckS(t) };
    return { Zl: MZ, x: MX, y: MY + (-432 + 22 + SIT) * MS };
  }
  const headOf = (who, t, C0) => {
    if (who === "tel") { const P = banOf(2, t, C0); return P.on ? { hx: P.x, hy: P.y - 432 * P.s * Math.abs(Math.sin(P.r * Math.PI / 180)) } : null; }
    if (PHONE_UP(t)) return who === "kenan" ? { hx: 700, hy: 380, phone: 1 } : null;
    const at = headAt(who, t), [hx, hy] = proj(at.Zl, at.x, at.y, C0), [, hc] = proj(at.Zl, at.x, at.y + 100, C0);
    return hx < 60 || hx > 1020 || hc < 120 || hc > 1750 ? null : { hx, hy };
  };
  const LAY = {}, H_OF = (n) => n * BLH + 2 * BPY - 6, GAP = 50;
  function layoutBuild() {
    for (const B of BUBS) { const Lq = (LAY[B.id + B.who] ||= { bot: 1e9, two: false, tmin: TMIN[B.id] || 214 });
      for (let t = B.a; t < B.b; t += 1 / 30) { const h = headOf(B.who, t, shot(t)); if (!h) continue; Lq.bot = Math.min(Lq.bot, h.phone ? 340 : h.hy - GAP); if (B.lines.length > 1) Lq.two = true; } }
    for (const L of Object.values(LAY)) { L.one = L.two && L.bot - H_OF(2) < L.tmin; L.bot = Math.max(L.bot, L.tmin + H_OF(L.one || !L.two ? 1 : 2)); }
  }
  const bubLast = ["", ""];
  function bubbleAt(t, C0) {
    const on = BUBS.filter((q) => t >= q.a && t < q.b).map((q) => { const h = headOf(q.who, t, C0); return h && LAY[q.id + q.who] ? { q, ...h, lay: LAY[q.id + q.who] } : null; }).filter(Boolean).slice(0, 2);
    for (let n = 0; n < 2; n++) {
      const g = byId(`bubG${n}`); if (!g) return; const o = on[n];
      if (!o) { if (bubLast[n] !== "off") { g.setAttribute("opacity", 0); bubLast[n] = "off"; } continue; }
      const B = o.q, { hx, hy, lay } = o, lines = lay.one ? [B.lines.join(" ")] : B.lines, w = lay.one ? B.w1 : B.w, W = w + 2 * BPX, H = H_OF(lines.length), Bm = lay.bot, Tp = Bm - H, L = 540 - W / 2, R = 540 + W / 2;
      const bx = clamp(hx, L + 58, R - 58), dx = hx - bx, dy = Math.max(44, hy - 6 - Bm), len = Math.hypot(dx, dy), m = Math.min(1, 70 / len), tx = bx + dx * m, ty = Bm + dy * m, d = bubPath(L, Tp, R, Bm, tx, ty);
      const sc = backOut(clamp((t - B.a0) / 0.12)), key = d + sc.toFixed(3) + lines.join("|");
      if (key === bubLast[n]) continue; bubLast[n] = key;
      byId(`bubP${n}`).setAttribute("d", d);
      lines.concat(["", ""]).slice(0, 2).forEach((ln, i) => { const e = byId(`bubT${n}${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(Tp + BPY + BF * 0.86 + i * BLH)); });
      g.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); g.setAttribute("opacity", 1);
    }
  }

  /* ================= the portrait for the app (the drawn Kenan) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 225" width="360" height="450"><rect x="-10" y="10" width="180" height="225" fill="${bg}"/><circle cx="80" cy="100" r="140" fill="#DCE8E0"/>${P2.svg("pt" + look.hair, look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.kenan, "#E9E2D2"); });
    bubbleBuild(); layoutBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, dbg: () => ({ LAY, BUBS }) };
  build();
})();
