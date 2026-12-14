/* lib/njenih2d.js: "Kod njenih" v1, the drawn 2.5D world (from ne-javljaj-se/lib/shop2d.js: flat matte layers at depths, one multiplane
   camera, the people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips / match cuts):
     SHOP     Zlatko's barbershop: the chair, the photo of Lana, the TV, the clock; also the counter shot with his phone
     STREET   the coach from Vienna at 17:00 (starts as a match cut on the clock); behind the app phone too
     BARB     three barbers in three rooms side by side
     LANDING  the flat door at 20:00, the living room + the TV behind it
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

  /* ================= the people ================= */
  const HAIRC = "#6B3F22";
  const LOOK = {
    dino: { shirt: "#2F7A55", top: "puffer", hair: "slept", hairC: HAIRC, skin: S.a, pants: "#2B3A55", browC: "#54301A", browW: 6, belt: false },
    dinoC: { shirt: "#2F7A55", top: "puffer", hair: "clean", hairC: HAIRC, skin: S.a, pants: "#2B3A55", browC: "#54301A", browW: 6, belt: false },
    zlatko: { shirt: "#C3D8E4", top: "tee", acc2: "#9DB9C9", hair: "dome", hairC: "#A3A9AC", walrus: "#A9AFB2", noseC: "#D99C72", apronL: "#1F6460", skin: S.b, pants: "#2B2B33", browC: "#868D91", browW: 11, belt: false },
    zHome: { shirt: "#8E3B3F", top: "cardiganM", acc2: "#F4EEE2", hair: "dome", hairC: "#A3A9AC", walrus: "#A9AFB2", noseC: "#D99C72", skin: S.b, pants: "#3A3F4A", browC: "#868D91", browW: 11, belt: false },
    lana: { shirt: "#E29A3B", top: "sweater", acc2: "#F6E3BE", hair: "lana", hairC: "#33211A", skin: S.a, pants: "#3F5C8A", browC: "#33211A", lashes: 1, lipC: "#B5483F", browW: 4.5, belt: false },
    b1: { shirt: "#E7C266", top: "tee", acc2: "#C99A44", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#2B2B33", apron: "#5A3F78", browC: "#A04A20", belt: false },
    b2: { shirt: "#2B3A55", top: "tee", acc2: "#1c2a44", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#2B2B33", apron: "#C8573B", browC: "#1b1512", belt: false },
    b3: { shirt: "#F2EFE6", top: "tee", acc2: "#CFC7B4", hair: "side", hairC: "#8A8F93", glasses: 1, skin: S.b, pants: "#5A4632", apron: "#2E5B8A", browC: "#777E83", belt: false },
    kid: { shirt: "#D8573F", top: "hoodie", hair: "bowl", hairC: "#3a2418", skin: S.a },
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

  /* the football on every TV: a pitch, six men, a ball, the foul */
  function tvG(id, x, y, w, h) {
    const px = 18, W = w - 2 * px, H = h - 2 * px;
    let s = rect(x, y, w, h, INK, 18) + rect(x + w / 2 - 50, y + h, 100, 16, "#2A2D30", 4);
    s += `<svg x="${x + px}" y="${y + px}" width="${W}" height="${H}" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">` + rect(0, 0, 400, 240, "#4E9E54");
    for (let i = 0; i < 4; i++) s += rect(i * 100, 0, 50, 240, "#459149");
    s += rect(0, 0, 400, 34, "#6A7FA8") + Array.from({ length: 26 }, (_, i) => circ(8 + i * 16, 14 + (i % 3) * 6, 7, ["#D8573F", "#E7C266", "#F2EFE6", "#3F6FB0"][i % 4])).join("") + rect(0, 32, 400, 6, "#F2EFE6");
    s += `<g stroke="#F2EFE6" stroke-width="4" fill="none" opacity=".85"><path d="M200 38 V240"/><circle cx="200" cy="146" r="42"/><path d="M0 84 H62 V206 H0 M400 84 H338 V206 H400"/></g>`;
    const man = (i, col) => `<g id="${id}m${i}"><ellipse cx="0" cy="22" rx="13" ry="4" fill="rgba(0,0,0,.2)"/><path d="M-5 8 L-8 22 M5 8 L9 21" stroke="#F2C6A0" stroke-width="5" stroke-linecap="round"/><rect x="-10" y="-14" width="20" height="24" rx="7" fill="${col}"/><circle cx="0" cy="-22" r="8.5" fill="#F2C6A0"/><path d="M-8 -24 Q0 -36 8 -24Z" fill="#3a2418"/></g>`;
    for (let i = 0; i < 6; i++) s += man(i, i % 2 ? "#D8433A" : "#F2EFE6");
    s += `<g id="${id}b">${circ(0, 0, 7, "#fff", 'stroke="#141414" stroke-width="2"')}</g>`;
    s += rect(14, 46, 108, 30, INK, 6) + txt(68, 69, 22, "#fff", "1 : 1") + `</svg>`;
    return s;
  }
  function poseTv(id, t, foul) {
    const P = [[70, 120], [130, 170], [190, 110], [235, 180], [290, 130], [330, 190]];
    const bx = 200 + 110 * Math.sin(t * 1.7), by = 150 + 34 * Math.sin(t * 2.9 + 1);
    P.forEach(([x, y], i) => { const fx = x + 0.45 * (bx - 200) + 12 * Math.sin(t * 2.3 + i * 2), fy = y + 12 * Math.sin(t * 2 + i * 1.4), fall = foul != null && i === 3 ? E(foul - 0.15, foul + 0.1, t) : 0;
      setA(`${id}m${i}`, "transform", `translate(${f1(fx)} ${f1(fy - 3 * Math.abs(Math.sin(t * 9 + i)) + 12 * fall)}) rotate(${f1(6 * Math.sin(t * 9 + i) * (1 - fall) - 88 * fall)})`); });
    setA(`${id}b`, "transform", `translate(${f1(bx)} ${f1(by)})`);
  }
  /* the wall clock face; the hands are posed */
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * 30; s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`; }
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const GY = 600, DY = 640, SIT = 70, TOP = DY - 432;      // Dino in the chair (the chair sits 40 lower than in ne-javljaj-se)
  const ZX = 58, ZY = 410, ZS = 1.35;                      // Zlatko stands behind the chair: the chair + the cape hide where his legs end
  const CLK = { x: -330, y: -560, r: 100 }, PH = { x: -700, y: -178, w: 236, h: 280 }, TV = { x: 290, y: -420, w: 520, h: 324 };
  const WC = { wall: "#F4E2BE", st: "rgba(255,255,255,.22)", wain: "#4E86A6", wainL: "#5D95B4", trim: "#C99A44" };

  function photoLana(x, y, w, h) {
    /* Zlatko hugging Lana: the gold frame, the plate under it */
    let s = rect(x - w / 2 - 18, y - h / 2 - 18, w + 36, h + 36, "#B8863A", 12) + rect(x - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, GOLD, 6);
    s += `<svg x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" viewBox="0 0 236 280">` + rect(0, 0, 236, 280, "#BFE0EA") + circ(196, 46, 24, "#F6D36B") + path("M0 190 Q70 140 130 180 Q190 150 236 186 V280 H0Z", "#7DB36A");
    s += `<g transform="translate(-28 18) scale(1.02)"><g id="phZ">${P2.svg("phz", Object.assign({}, LOOK.zlatko, { apronL: null, shirt: "#3F6FB0" }))}</g></g>`;
    s += `<g transform="translate(92 74) scale(.84)"><g id="phL">${P2.svg("phl", LOOK.lana)}</g></g>`;
    s += line("M14 236 Q60 262 120 246", "#3F6FB0", 0) + `<g>${line("M96 232 Q130 262 192 244", "#3F6FB0", 30)}${circ(206, 240, 15, S.b)}${[0, 1, 2].map((i) => rect(204, 228 + i * 9, 22, 8, S.b, 4)).join("")}</g>`;
    s += `</svg>` + rect(x - 92, y + h / 2 + 26, 184, 46, "#B8863A", 8) + rect(x - 87, y + h / 2 + 31, 174, 36, GOLD, 6) + txt(x, y + h / 2 + 58, 24, INK, "LANA I TATA", 'letter-spacing="0.5"');
    return s;
  }
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    // the mirror, left of the photo, with its shelf
    s += `<g transform="translate(-420 0)">`; s += rect(-860, -420, 330, 520, WC.trim, 26) + rect(-840, -400, 290, 480, "#C6DDE2", 18) + path("M-760 -400 L-690 -400 L-840 -60 L-840 -220Z M-640 -400 L-610 -400 L-780 80 L-812 80Z", "rgba(255,255,255,.38)");
    s += rect(-900, 112, 410, 22, WOODD, 8) + [[-870, "#2E7A78", 74], [-818, "#C8343B", 56], [-770, GOLD, 86], [-620, "#5B7BC0", 66], [-566, "#2E7A78", 80]].map(([x, col, h]) => rect(x, 112 - h, 36, h, col, 9) + rect(x + 9, 102 - h, 18, 12, INK, 4)).join("") + `</g>`;
    // the price list (where the eye rests in the chair shots: the photo stays out of frame until "Lana")
    s += rect(-424, -318, 212, 280, INK, 14) + rect(-410, -304, 184, 252, "#FBF8F0", 8) + txt(-318, -262, 30, INK, "CIJENE");
    [["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].forEach(([a, b], i) => { s += `<text x="-396" y="${-208 + i * 54}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="${INK}">${a}</text><text x="-240" y="${-208 + i * 54}" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${INK}" text-anchor="end">${b}</text>`; });
    s += clockG("sc", CLK.x, CLK.y, CLK.r) + photoLana(PH.x, PH.y, PH.w, PH.h);
    // the TV on its bracket + a scarf shelf of two small cups
    s += rect(TV.x + TV.w / 2 - 16, TV.y - 46, 32, 60, "#3A3F44", 6) + tvG("st", TV.x, TV.y, TV.w, TV.h);
    s += rect(TV.x + 40, 40, 440, 20, WOODD, 6) + [[TV.x + 110, 1], [TV.x + 250, 1.25], [TV.x + 390, 0.9]].map(([x, k]) => path(`M${x - 24 * k} ${40 - 70 * k} h${48 * k} q0 ${38 * k} -${18 * k} ${44 * k} v${12 * k} h${12 * k} v${14 * k} h-${36 * k} v-${14 * k} h${12 * k} v-${12 * k} q-${18 * k} -${6 * k} -${18 * k} -${44 * k}Z`, "#D9A93F")).join("");
    // the sign, high (only seen in passing)
    s += rect(TV.x + 10, -770, 500, 130, INK, 20) + txt(TV.x + 262, -677, 82, GOLD, "ZLATKO", 'letter-spacing="4"');
    return s;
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
  function lapS() { let g = ""; const pc = LOOK.dino.pants;
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    s += `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${GOLD}"/>`;
    return s;
  }
  /* Zlatko's arms in the shop (white short sleeves, bare forearms): his clipper on the viewer's left, the comb on the right */
  const zArm = (id, sl, sk = S.b, w = 38) => `<g id="${id}"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5)).join("")}</g></g>`;
  const clipG = (id) => `<g id="${id}"><path id="cord" d="M0 62 Q4 120 -30 150" stroke="#22262A" stroke-width="7" fill="none" stroke-linecap="round"/>${rect(-19, -22, 38, 86, "#2B3036", 14)}${rect(-19, -22, 38, 20, "#3d4146", 8)}${rect(-5, 22, 10, 24, "#C8343B", 5)}<path d="M-21 -20 H21 L18 -40 H-18Z" fill="${CHROME}"/><path d="M-15 -40 v-9 M-7.5 -40 v-9 M0 -40 v-9 M7.5 -40 v-9 M15 -40 v-9" stroke="${CHROME2}" stroke-width="4.5" stroke-linecap="round"/></g>`;
  const combG = (id) => `<g id="${id}">${rect(-12, -70, 18, 150, "#D8573F", 6)}${Array.from({ length: 13 }, (_, i) => rect(-30, -64 + i * 8.5, 20, 4.5, "#D8573F", 2)).join("")}</g>`;
  const buzzLines = (id) => `<g id="${id}" opacity="0" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-36 -40 q-12 16 0 34 M-52 -50 q-18 26 0 54"/><path d="M36 -40 q12 16 0 34 M52 -50 q18 26 0 54"/></g>`;
  let hairs = ""; for (let i = 0; i < 12; i++) hairs += `<path id="fh${i}" d="M-11 0 q11 -10 22 0" stroke="${HAIRC}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`;

  /* the counter under the mirror (we look from the mirror): screen-anchored, so it always closes the frame at the bottom */
  function counter() {
    let s = rect(-900, 0, 2900, 900, WOODD) + rect(-900, 0, 2900, 34, "#9A6B43") + rect(-900, 34, 2900, 8, "rgba(0,0,0,.2)");
    s += `<g id="ctI">` + rect(60, -148, 84, 150, "#4E86A6", 18) + rect(60, -100, 84, 52, "#F4F1EA") + rect(84, -176, 36, 32, INK, 6) + path("M44 -206 h80 v32 h-52 l-12 24 h-12z", INK);
    s += rect(196, -96, 96, 98, "#9CCBD6", 14) + rect(188, -110, 112, 24, CHROME, 8) + rect(214, -196, 13, 110, INK, 5) + rect(240, -214, 15, 128, "#C8343B", 5) + rect(268, -184, 12, 96, GOLD, 5);
    s += path("M852 -44 h104 l-12 46 h-80z", "#F4F1EA") + path("M876 -92 q28 -22 56 0 l-6 52 h-44z", GOLD) + rect(892, -150, 24, 62, INK, 8) + `</g>`;
    return s;
  }
  const ctTop = (t) => (inW(t, c.shelf, c.shelfOut) ? 1600 : t < c.rise ? lerp(1610, 1590, sm(0, c.rise, t)) : 2100);
  const DINO_ON = (t) => !inW(t, c.phIn, c.shelfOut);

  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: P2.el("zlatko", LOOK.zlatko, ZX, ZY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()), on: DINO_ON },
      { Z: 1000, html: P2.el("dino", LOOK.dino, 0, DY), on: DINO_ON },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lapS() + `<g id="cape">${cape()}</g>`), on: DINO_ON },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, zArm("zaR", LOOK.zlatko.shirt) + combG("comb") + `<g id="combH">${circ(0, 0, 18, S.b)}${[0, 1, 2].map((i) => rect(-26, -15 + i * 11, 26, 10, S.b, 5)).join("")}</g>` + `<path id="zaS" fill="none" stroke="${LOOK.zlatko.shirt}" stroke-width="38" stroke-linecap="round" opacity="0"/>` + buzzLines("buzL") + clipG("clip") + zArm("zaL", LOOK.zlatko.shirt) + `<g id="clipH">${[0, 1, 2].map((i) => rect(-20, -16 + i * 12, 32, 11, S.b, 5)).join("")}</g>` + `<g id="towel" opacity="0">${path("M-52 -14 Q-30 -30 0 -24 Q34 -32 54 -12 Q62 14 40 22 Q0 32 -42 20 Q-60 10 -52 -14Z", "#F7F3E8")}${line("M-34 -8 Q0 -16 36 -6 M-30 8 Q0 2 34 10", "#D8D0BE", 4)}</g>` + hairs) },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ---------------------------------------------------------------- STREET ---------------------------------------------------------------- */
  const SCK = { x: 330, y: -60, r: 78, Z: 1040 };
  const CO = { x0: -900, x1: 760, y0: -60, y1: 560, dx: -86, dw: 190, dy: 74 };   // the coach, its door
  function streetBack() {
    let s = rect(-6000, -4000, 12000, 5200, "#F7C98B") + rect(-6000, -700, 12000, 1900, "#F9D9A4") + circ(520, -160, 190, "#FBE7B8");
    s += path("M-1500 -1000 q60 -70 150 -30 q60 -70 150 0 q90 -10 90 50 h-420 q-30 -10 30 -20Z M500 -1180 q60 -70 150 -30 q60 -70 150 0 q90 -10 90 50 h-420 q-30 -10 30 -20Z", "#FDF0D4");
    return s;
  }
  function houses() {
    let s = ""; const H = [[-2100, 460, 900, "#E0785A", "#B65440"], [-1640, 420, 700, "#F1D38A", "#C99A44"], [-1220, 480, 1020, "#8DB7A8", "#5C8C7C"], [-740, 430, 760, "#F0B27A", "#C77F48"], [-310, 500, 960, "#D98C7A", "#A85A4C"], [190, 440, 700, "#F3E0B2", "#C99A44"], [630, 480, 1000, "#9CB9D6", "#6686A8"], [1110, 440, 780, "#E7A46B", "#B9713F"], [1550, 500, 940, "#8DB7A8", "#5C8C7C"]];
    H.forEach(([x, w, h, col, rf], k) => { s += rect(x, 560 - h, w, h + 400, col) + path(`M${x - 16} ${562 - h} L${x + w / 2} ${562 - h - 130} L${x + w + 16} ${562 - h}Z`, rf);
      for (let r = 0; r < Math.floor(h / 170); r++) for (let i = 0; i < 3; i++) { const wx = x + 46 + i * (w - 92) / 2 - (i ? 30 * i : 0), wy = 600 - h + r * 170; s += rect(wx - 6, wy - 6, 76, 102, "#FBF3DF", 5) + rect(wx, wy, 64, 90, (r * 2 + i + k) % 3 ? "#7F9FB8" : "#FBE08F", 3) + rect(wx + 29, wy, 6, 90, "#FBF3DF"); } });
    return s;
  }
  function coach() {
    const { x0, x1, y0, y1, dx, dw, dy } = CO, B = "#F4F1EA", BL = "#2F7FA8", W = "#35536B"; let s = ell((x0 + x1) / 2, 626, 840, 22, "rgba(0,0,0,.22)");
    s += path(`M${x0 + 50} ${y0} H${x1 - 70} Q${x1} ${y0} ${x1 + 6} ${y0 + 90} L${x1 + 16} ${y1 - 20} Q${x1 + 16} ${y1 + 16} ${x1 - 20} ${y1 + 16} H${x0} V${y0 + 50} Q${x0} ${y0} ${x0 + 50} ${y0}Z`, B);
    s += rect(x0, 330, x1 - x0 + 10, 130, BL) + rect(x0, 312, x1 - x0 + 8, 14, GOLD) + rect(x0, y1 - 6, x1 - x0 + 14, 22, "#4A5560", 8);
    // the window band, with passengers
    s += rect(x0 + 20, 92, dx - x0 - 50, 190, W, 20) + rect(dx + dw + 26, 92, x1 - dx - dw - 60, 190, W, 20);
    [[-800, "#C9885E", "#3a2418"], [-560, "#E4AE84", "#8A5A3B"], [-300, "#F2C6A0", "#1b1512"]].forEach(([x, sk, h]) => { s += rect(x - 66, 216, 132, 66, "#8A5FA0", 26) + circ(x, 176, 42, sk) + path(`M${x - 44} 176 Q${x - 44} 124 ${x} 124 Q${x + 44} 124 ${x + 44} 176 Q${x + 20} 148 ${x} 150 Q${x - 20} 148 ${x - 44} 176Z`, h) + line(`M${x - 22} 182 h14 M${x + 8} 182 h14`, INK, 4); });
    [-690, -430, -170].forEach((x) => (s += rect(x - 6, 92, 12, 190, B)));
    s += path(`M${x0 + 60} 92 l60 0 l-70 190 l-30 0 v-70Z M${dx + dw + 250} 92 l50 0 l-80 190 l-50 0Z`, "rgba(255,255,255,.10)");
    // wheels
    [[-640], [540]].forEach(([x]) => (s += path(`M${x - 104} ${y1 + 16} Q${x - 100} 450 ${x} 450 Q${x + 100} 450 ${x + 104} ${y1 + 16}Z`, "#2A3138") + circ(x, 548, 78, "#1E2226") + circ(x, 548, 40, CHROME) + circ(x, 548, 14, CHROME2)));
    // the open doorway: steps, the rail
    s += rect(dx - 12, dy - 12, dw + 24, y1 - dy + 22, "#4A5560", 14) + rect(dx, dy, dw, y1 - dy + 4, "#26343F", 8) + rect(dx, 400, dw, 60, "#35485A") + rect(dx, 460, dw, 52, "#43586C") + rect(dx, 512, dw, 50, "#526A80") + line(`M${dx + 24} 150 V430`, GOLD, 9);
    // the destination panel over the door
    s += rect(dx - 64, -42, dw + 128, 100, INK, 14) + txt(dx + dw / 2, 41, 74, "#FFC34D", "BEČ", 'letter-spacing="10"');
    return s;
  }
  /* the kid at the window (right of the door): flat palms on the glass, staring at the hair */
  const kidWin = () => `<svg x="140" y="92" width="200" height="190" viewBox="0 0 200 190"><g transform="translate(16 -24) scale(1.05)"><g id="kidG">${P2.svg("kid", LOOK.kid)}</g></g>${[[26, 122, 44], [178, 122, 160]].map(([x, y, e]) => `<path d="M${e} 214 L${x} ${y + 22}" stroke="#D8573F" stroke-width="27" stroke-linecap="round"/>` + circ(x, y, 16, S.a) + [-11, -2, 7].map((q) => rect(x + q - 3, y - 32, 9, 24, S.a, 4)).join("")).join("")}</svg>` + rect(344, 92, 12, 190, "#F4F1EA");
  function pole() {
    const { x, y, r } = SCK; let s = rect(x - 12, y + r, 24, 640 - y - r, "#4A5560", 6) + rect(x - 50, 628, 100, 18, "#3A444E", 6);
    s += clockG("kc", x, y, r, "#2F7FA8") + rect(x - 112, y + r + 34, 224, 74, "#2F7FA8", 12) + txt(x, y + r + 86, 44, CREAM, "DOLASCI");
    return s;
  }
  const suitcaseG = () => `<g transform="translate(176 300)">${rect(-6, -62, 8, 70, "#5E676D", 3)}${rect(20, -62, 8, 70, "#5E676D", 3)}${rect(-10, -70, 42, 12, "#3A444E", 6)}${rect(-28, 4, 78, 112, "#D8573F", 14)}${[-12, 8, 28].map((x) => rect(x, 12, 5, 96, "rgba(0,0,0,.14)", 2)).join("")}${circ(-14, 120, 8, "#1F2326")}${circ(36, 120, 8, "#1F2326")}</g>`;
  const pigeonG = () => `<g id="pigeon"><g id="pgW2">${path("M2 -18 Q34 -66 66 -70 Q52 -36 26 -8Z", "#7E8B96")}</g>${path("M-52 -8 Q-74 -4 -86 8 L-50 10Z", "#6E7B86")}${path("M-58 -2 Q-30 -34 8 -30 Q30 -52 44 -44 Q62 -38 56 -20 Q48 18 4 24 Q-40 24 -58 -2Z", "#93A0AB")}${path("M26 -34 Q34 -14 52 -14 Q60 -30 50 -40 Q36 -50 26 -34Z", "#5F8F86")}${path("M57 -33 L74 -27 L57 -23Z", "#E29A3B")}${circ(48, -33, 4.6, "#D8573F")}${circ(48.5, -33, 2.2, INK)}${line("M-6 22 v10 M8 22 v10", "#D8573F", 5)}<g id="pgW1">${path("M-6 -14 Q-40 -62 -76 -60 Q-58 -20 -22 0Z", "#B4BFC8")}</g><g id="pgF">${path("M-44 -6 Q-12 -26 14 -14 Q4 12 -34 10Z", "#B4BFC8")}${line("M-34 2 Q-16 -4 -2 -2", "#7E8B96", 4)}</g></g>`;
  const dinoStreetOn = (t) => t < c.phIn;
  const dinoZ = (t) => lerp(1128, 1000, E(c.step, c.step + 0.6, t));
  function streetSet() {
    makeSet("street", [
      { Z: 4000, html: svgAt(-6000, -4000, 12000, 6000, streetBack()) },
      { Z: 1900, html: svgAt(-3000, -1200, 6000, 2400, houses()) },
      { Z: 1140, html: svgAt(-5000, 560, 10000, 1400, rect(-5000, 560, 10000, 1400, "#8E979D") + rect(-5000, 600, 10000, 1400, "#E4D6BC") + rect(-5000, 600, 10000, 16, "#C9B997") + Array.from({ length: 40 }, (_, i) => line(`M${-3000 + i * 150} 616 L${-5400 + i * 270} 1500`, "#D3C3A4", 4)).join("") + [700, 830, 1040].map((y) => line(`M-5000 ${y} H5000`, "#D3C3A4", 4)).join("")) },
      { Z: 1130, html: svgAt(-1200, -200, 2200, 900, coach() + kidWin()) },
      { Z: 1000, zf: dinoZ, html: P2.el("dinoS", LOOK.dino, 0, GY).replace(/<\/div>$/, `<svg width="160" height="440" viewBox="0 0 160 440" style="overflow:visible" id="caseS">${suitcaseG()}</svg></div>`), on: dinoStreetOn },
      { Z: 1000, html: svgAt(-600, -600, 1200, 1300, pigeonG()), on: dinoStreetOn },
      { Z: SCK.Z, html: svgAt(0, -400, 700, 1100, pole()) },
    ]);
  }

  /* ---------------------------------------------------------------- THREE BARBERS ---------------------------------------------------------------- */
  const RW = 1000, BX = [0, RW, 2 * RW];
  const ROOM = [{ w: "#B99AD0", d: "#A383BD", tr: "#7A5A96" }, { w: "#8CC49A", d: "#76B086", tr: "#4C8A60" }, { w: "#F0A860", d: "#E29448", tr: "#B8682A" }];
  const pageG = (x, y, w, h, r, id, txtS = 1) => `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y}) rotate(${r})">${rect(-w / 2, -h / 2, w, h, "#FBF8F0", 10)}<path d="M${-w / 2} ${-h / 2 + 10} q0 -10 10 -10 h${w - 20} q10 0 10 10 v${h * 0.24 - 10} h${-w}z" fill="#C8343B"/>${[-0.28, 0.28].map((q) => rect(w * q - 5, -h / 2 - 12, 10, 26, "#8E979D", 5)).join("")}${txt(0, h * 0.2, w * 0.235 * txtS, INK, "PETAK", 'letter-spacing="-1"')}</g>`;
  function barbWall() {
    let s = "";
    ROOM.forEach((R, i) => { const x0 = BX[i] - RW / 2, ex = i === 0 ? -2500 : 0, ew = i === 2 ? 2500 : 0; s += rect(x0 + ex, -3000, RW - ex + ew, 3700, R.w); for (let x = x0 + ex; x < x0 + RW + ew; x += 100) s += rect(x, -3000, 40, 3300, R.d, 0, 'opacity=".45"'); s += rect(x0 + ex, 300, RW - ex + ew, 400, R.d) + rect(x0 + ex, 288, RW - ex + ew, 20, R.tr); });
    // room 1: two loudspeakers + a record on the wall
    s += [-300, 300].map((x) => rect(x - 92, -330, 184, 330, "#2A2D30", 16) + `<g class="spk">${circ(x, -110, 66, "#50565C") + circ(x, -110, 30, "#1F2326") + circ(x, -250, 38, "#50565C") + circ(x, -250, 15, "#1F2326")}</g>`).join("");
    s += `<g id="rec" transform="translate(0 -330)">${circ(0, 0, 120, "#1F2326")}${circ(0, 0, 92, "none", 'stroke="#3A3F44" stroke-width="5"')}${circ(0, 0, 70, "none", 'stroke="#3A3F44" stroke-width="5"')}${circ(0, 0, 40, "#E7C266")}${rect(-4, -36, 8, 18, INK, 4)}</g>`;
    // room 2: one huge tear-off calendar
    s += pageG(BX[1] - 118, -205, 400, 400, 0, "cal2");
    // room 3: nothing but Fridays
    s += [[-268, -330, -5], [0, -372, 3], [268, -318, 6], [-296, -40, 4], [292, -36, -5]].map(([x, y, r], k) => pageG(BX[2] + x, y, 236, 236, r, `fr${k}`)).join("");
    return s;
  }
  const armB = (id, L) => zArm(id, L.shirt, L.skin, 30);
  function phoneCall() {
    // a realistic call screen on an iPhone standing on the counter (the numbers of a real one: bezel, island, round buttons)
    let s = rect(-112, -470, 224, 466, "#2A2C30", 44) + rect(-107, -465, 214, 456, "#0A0A0B", 40) + `<clipPath id="pcC"><rect x="-99" y="-457" width="198" height="440" rx="33"/></clipPath><g clip-path="url(#pcC)">${rect(-99, -457, 198, 440, "#33475A")}${rect(-99, -240, 198, 230, "#2A3B4C")}</g>` + rect(-32, -444, 64, 19, "#000", 10);
    s += circ(0, -348, 42, "#2F7A55") + txt(0, -332, 46, "#fff", "D") + txt(0, -260, 42, "#fff", "Dino") + `<text x="0" y="-230" font-family="Inter" font-weight="500" font-size="20" fill="rgba(255,255,255,.75)" text-anchor="middle">poziv…</text>`;
    const HS = (x, col, rot) => circ(x, -84, 34, col) + `<g transform="translate(${x} -84) rotate(${rot}) scale(1.5) translate(-12 -12)"><path fill="#fff" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></g>`;
    s += HS(-50, "#F0433A", 135) + HS(50, "#2FBF5B", 0) + rect(-34, -28, 68, 5, "rgba(255,255,255,.8)", 3);
    return s;
  }
  function barbSet() {
    const notes = (i, x, y, s) => `<g id="nt${i}"><g transform="scale(${s})">${circ(0, 0, 13, "#3B2A4E") + rect(8, -56, 7, 58, "#3B2A4E", 3) + path("M8 -56 q26 4 24 28 q-8 -14 -24 -14z", "#3B2A4E")}</g></g>`;
    makeSet("barb", [
      { Z: 1300, html: svgAt(-3000, -3000, 8000, 3800, barbWall()) },
      { Z: 1140, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640, { vx: 1000 })) },
      { Z: 1030, html: BX.map((x, i) => (i ? svgAt(x - RW / 2 - 30, -1400, 60, 2100, rect(x - RW / 2 - 24, -1400, 48, 2100, "#FBF3DF") + rect(x - RW / 2 + 10, -1400, 14, 2100, "rgba(0,0,0,.12)")) : "")).join("") },
      { Z: 1000, html: P2.el("b1", LOOK.b1, BX[0], GY) + svgAt(-300, -100, 600, 800, `<g id="hp">${line("M-74 108 Q-80 18 0 14 Q80 18 74 108", "#2A2D30", 17)}${rect(-92, 78, 32, 68, "#D8433A", 14)}${rect(60, 78, 32, 68, "#D8433A", 14)}</g>` + armB("b1L", LOOK.b1) + armB("b1R", LOOK.b1) + notes(0, 0, 0, 1.1) + notes(1, 0, 0, 0.85) + notes(2, 0, 0, 1)) },
      { Z: 1000, html: P2.el("b2", LOOK.b2, BX[1] + 88, GY) + svgAt(BX[1] - 300, -100, 600, 800, armB("b2L", LOOK.b2) + armB("b2R", LOOK.b2)) },
      { Z: 1000, html: P2.el("b3", LOOK.b3, BX[2], GY) + svgAt(BX[2] - 300, -100, 600, 800, armB("b3L", LOOK.b3) + armB("b3R", LOOK.b3)) + svgAt(BX[2] - 300, -400, 600, 800, `<g id="qm" opacity="0">${txt(0, 0, 250, GOLD, "?", `stroke="${INK}" stroke-width="20" stroke-linejoin="round" paint-order="stroke"`)}</g>`) },
      { Z: 930, html: svgAt(-600, 0, 3200, 1400, rect(-560, 676, 1030, 900, "#7A5A96") + rect(-560, 676, 1030, 24, "#E9D9F4") + `<g id="pcG"><g transform="translate(0 680) scale(.7)">${phoneCall()}</g></g><g id="pcB" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"><path d="M-98 476 q-18 34 0 72 M-124 458 q-28 52 0 108"/><path d="M98 476 q18 34 0 72 M124 458 q28 52 0 108"/></g>`) },
      { Z: 900, html: svgAt(BX[2] - 500, -700, 1000, 1400, [0, 1, 2, 3].map((k) => pageG(0, 0, 150, 150, 0, `fl${k}`)).join("")) },
    ]);
  }

  /* ---------------------------------------------------------------- THE LANDING ---------------------------------------------------------------- */
  const DX = -124, DR = { x: -8, w: 312, y: -6 }, LX = 204, HZX = 72, HZY = 606, HZS = 1.36, HZ = 1070;
  const HTV = { x: 120, y: -190, w: 380, h: 236, Z: 1640 };
  function livingRoom() {
    let s = rect(-2500, -2500, 5000, 3400, "#F6D69A"); for (let x = -2500; x < 2500; x += 110) s += rect(x, -2500, 40, 3400, "rgba(255,255,255,.22)");
    s += rect(-2500, 330, 5000, 60, "#FBF3DF") + rect(-2500, 382, 5000, 900, "#C48B54");
    s += rect(HTV.x + HTV.w / 2 - 14, HTV.y - 24, 28, 40, "#3A3F44", 6) + tvG("ht", HTV.x, HTV.y, HTV.w, HTV.h);
    // a tall lamp + a plant on the left, the sofa under the TV
    s += rect(-170, -60, 12, 440, WOODD) + path("M-236 -60 L-208 -180 H-120 L-92 -60Z", "#E0785A") + ell(-164, 384, 52, 12, WOODD);
    s += rect(60, 190, 560, 150, "#2F7FA8", 40) + rect(40, 270, 600, 130, "#3C93BF", 34) + rect(110, 220, 120, 100, GOLD, 18, 'transform="rotate(-8 170 270)"');
    return s;
  }
  function hallWall() {
    const { x, w, y } = DR; let s = `<path fill-rule="evenodd" d="M-3000 -3000 H3000 V1000 H-3000Z M${x} ${y} V600 H${x + w} V${y}Z" fill="#A9D3C6"/>`;
    for (let q = -2960; q < 2900; q += 130) if (q + 46 < x - 30 || q > x + w + 30) s += rect(q, -3000, 46, 3400, "rgba(255,255,255,.18)");
    s += rect(-3000, 380, 3000 + x - 26, 620, "#6FAE9C") + rect(x + w + 26, 380, 3000, 620, "#6FAE9C") + rect(-3000, 368, 3000 + x - 26, 16, "#F4EBD6") + rect(x + w + 26, 368, 3000, 16, "#F4EBD6");
    // the door frame + the number
    s += `<path fill-rule="evenodd" d="M${x - 30} ${y - 30} H${x + w + 30} V604 H${x - 30}Z M${x} ${y} V604 H${x + w} V${y}Z" fill="#FBF3DF"/><path d="M${x} ${y} V604 M${x + w} ${y} V604 M${x} ${y} H${x + w}" stroke="rgba(0,0,0,.18)" stroke-width="6" fill="none"/>`;
    s += rect(x + w / 2 - 46, y - 112, 92, 66, "#2F5E73", 12) + txt(x + w / 2, y - 62, 50, CREAM, "8");
    // the bell between him and the door
    s += rect(x - 76, 296, 36, 62, "#FBF3DF", 9) + `<g id="bell">${circ(x - 58, 327, 11, "#C8343B")}</g>`;
    // a wall lamp + a coat of umbrellas on the left
    s += rect(-420, -60, 16, 60, WOODD, 4) + path("M-462 -60 L-446 -130 H-378 L-362 -60Z", GOLD);
    return s;
  }
  const doorLeaf = () => `<g id="leaf">${rect(0, 0, DR.w, 606, "#8E4A36", 4)}${[[34, 40], [184, 40]].map(([x]) => rect(x, 44, 112, 220, "#A35A43", 10) + rect(x, 300, 112, 250, "#A35A43", 10)).join("")}${circ(DR.w / 2, 150, 8, GOLD)}${rect(20, 300, 44, 14, GOLD, 7)}${circ(26, 307, 13, GOLD)}</g>`;
  function bouquet() {
    /* the grip = (0,0); the flowers stand ~150 above it */
    const FL = [[-78, -128, "#E8637A", 30], [-44, -176, "#F6D36B", 30], [4, -196, "#F2EFE6", 33], [54, -180, "#E8637A", 31], [84, -134, "#F0A04B", 30], [-30, -126, "#F2EFE6", 32], [26, -134, "#F6D36B", 33], [-62, -86, "#F0A04B", 27], [66, -88, "#F2EFE6", 27], [0, -88, "#E8637A", 31], [-92, -164, "#F2EFE6", 22], [96, -172, "#F6D36B", 22]];
    let s = path("M-120 -110 Q-150 -170 -104 -190 Q-60 -236 0 -232 Q66 -238 108 -192 Q150 -160 122 -106 Q60 -50 0 -54 Q-70 -50 -120 -110Z", "#3F8A58");
    [[-126, -150, -60], [124, -150, 60], [-70, -226, -24], [66, -232, 22], [0, -246, 0]].forEach(([x, y, r]) => (s += ell(x, y, 15, 34, "#2F6F45", `transform="rotate(${r} ${x} ${y})"`)));
    s += path("M-86 -86 Q0 -44 86 -86 L20 12 Q0 22 -20 12Z", "#E9CFA3") + path("M0 -62 Q50 -66 86 -86 L20 12 Q10 18 0 18Z", "rgba(0,0,0,.07)");
    FL.forEach(([x, y, col, r], k) => { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + k; s += circ(x + r * 0.58 * Math.cos(a), y + r * 0.58 * Math.sin(a), r * 0.46, col); } s += circ(x, y, r * 0.36, col === "#F6D36B" ? "#C77F2A" : "#E7B23C"); });
    s += path("M-24 -6 Q0 8 24 -6 L22 16 Q0 28 -22 16Z", "#C8343B") + line("M14 14 Q34 34 26 60 M4 18 Q10 44 -6 64", "#C8343B", 9);
    return s;
  }
  const hzZ = (t) => lerp(lerp(1420, HZ, E(c.zin, c.zin + 0.42, t)), 1300, E(c.spin, c.spin + 0.36, t));
  const zHomeOn = (t) => t >= c.zin, zFront = (t) => t < c.spin + 0.1;
  function landSet() {
    makeSet("land", [
      { Z: 1640, html: svgAt(-2500, -2500, 5000, 4000, livingRoom()), on: (t) => t >= c.open },
      { Z: 1200, html: svgAt(-600, 560, 1600, 400, rect(-600, 560, 1600, 400, "#B8683F") + rect(-600, 588, 1600, 8, "#E7C266")), on: (t) => t >= c.open },
      { Z: HZ, zf: hzZ, html: P2.el("zH", LOOK.zHome, HZX, HZY), on: (t) => zHomeOn(t) && zFront(t) },
      { Z: HZ, zf: hzZ, html: P2.el("zB", LOOK.zHome, HZX, HZY, 1), on: (t) => zHomeOn(t) && !zFront(t) },
      { Z: HZ, zf: hzZ, html: svgAt(-400, -300, 1000, 1000, `<g id="crossA">${zArm("cxL", LOOK.zHome.shirt)}${zArm("cxR", LOOK.zHome.shirt)}</g>` + zArm("upL", LOOK.zHome.shirt) + zArm("upR", LOOK.zHome.shirt)), on: zHomeOn },
      { Z: 1060, html: svgAt(-600, -200, 1400, 1000, `<g id="leafW">${doorLeaf()}</g>`) },
      { Z: 1040, html: svgAt(-3000, -3000, 6000, 4000, hallWall()) },
      { Z: 1040, html: svgAt(-5000, 600, 10000, 1300, rect(-5000, 600, 10000, 1300, "#D9C9A8") + rect(-5000, 600, 10000, 14, "rgba(0,0,0,.16)") + [690, 830, 1060].map((y) => line(`M-5000 ${y} H5000`, "#C9B78F", 5)).join("") + Array.from({ length: 50 }, (_, i) => line(`M${-2500 + i * 110} 614 L${-5000 + i * 210} 1500`, "#C9B78F", 4)).join("") + path("M-20 640 H300 L336 716 H-52Z", "#A8503C") + line("M2 654 H280 L306 702 H-26Z", "#E9CFA3", 5)) },
      { Z: 1010, html: P2.el("lana", LOOK.lana, LX, 606) + svgAt(-400, -100, 1000, 800, zArm("laL", LOOK.lana.shirt, S.a, 27) + zArm("laR", LOOK.lana.shirt, S.a, 27)), on: (t) => t >= c.open },
      { Z: 1000, html: P2.el("dinoD", LOOK.dinoC, DX, 606) },
      { Z: 1000, html: svgAt(-600, -300, 1200, 1100, zArm("ddR", LOOK.dino.shirt, S.a, 27) + `<g id="bouq">${bouquet()}</g>` + zArm("ddL", LOOK.dino.shirt, S.a, 27) + zArm("hzA", LOOK.zHome.shirt, S.b, 36)) },
    ]);
  }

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

  /* ================= SHOP: one frame ================= */
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut);
  function poseShop(t) {
    const shelf = SHELF(t), fr = t >= c.photo && t < c.back, z3 = t >= c.chair;
    /* Zlatko */
    const st = { s: ZS, noL: 1, noR: 1, mood: "flat", look: -3, lookY: 4, faceY: 5, faceX: -2, bob: 1.6 * Math.sin(t * 1.7), head: 0.8 * Math.sin(t * 1.1), blink: blink(t, 2.1), stS: 1 };
    if (shelf) {
      const k = E(c.push + 0.06, c.push + 0.24, t); Object.assign(st, { x: 0 - ZX, y: 60, look: 0, lookY: lerp(-2, 6, k), faceY: lerp(0, 9, k), faceX: 0, mood: k > 0.5 ? "surprised" : "smile", head: lerp(4 * Math.sin(t * 5), 0, k), blink: 0, stY: -5 * E(c.push + 0.24, c.push + 0.4, t), stR: 0 });
    } else if (t < c.rise) { /* headless: only the body moves */ st.bob = 2.4 * Math.sin(t * 2.4); }
    else if (t < c.loom) {
      const tw = inW(t, c.brkat - 0.02, c.brkat + 0.42);
      st.head = -3; st.mood = t < c.brkat ? "flat" : "innocent"; st.blink = inW(t, c.celav + 0.16, c.celav + 0.24) ? 1 : 0; st.lookY = t < c.brkat ? 3 : 6;
      st.stR = tw ? 7 * Math.sin((t - c.brkat) * 34) : 0; st.stS = tw ? 1.05 : 1;
      if (t >= c.tvpan) { const k = E(c.tvpan, c.tvpan + 0.2, t); st.look = lerp(-3, 7, k); st.lookY = lerp(4, -4, k); st.faceX = lerp(-2, 9, k); st.faceY = lerp(5, -3, k); st.head = lerp(-3, 4, k); }
    } else if (t < c.back) {
      /* frozen: the eyes come back down to Dino, then nothing moves but the brows */
      const k = E(c.loom, c.loom + 0.3, t); st.look = lerp(7, -4, k); st.lookY = lerp(-4, 6, k); st.faceX = lerp(9, -3, k); st.faceY = lerp(-3, 7, k); st.head = lerp(4, -2, k); st.mood = "menace"; st.blink = inW(t, c.pat - 0.5, c.pat - 0.4) ? 1 : 0;
      st.y = 10 * sm(c.loom, c.lana, t) + 34 * E(c.pat - 0.2, c.pat, t); st.bob = 0.8 * Math.sin(t * 1.5); st.stY = -2 * Math.max(0, Math.sin(t * 2.2));
    } else if (z3) {
      st.mood = "menace"; st.look = -4; st.lookY = 6; st.faceY = 7; st.head = -2 - 2 * E(c.desc, c.desc + 0.4, t); st.y = 10 + 14 * E(c.desc, c.cut, t); st.blink = 0; st.stR = 2 * Math.sin(t * 3); st.stY = -3 * E(LS("z3"), LS("z3") + 0.2, t);
    }
    P2.pose(byId("zlatko"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1);

    /* Dino: hair that fights the comb */
    const press = (a) => E(a - 0.34, a - 0.06, t, eo) * (1 - E(a, a + 0.04, t));
    const p1 = t < c.rise ? Math.max(press(c.spring), press(c.spring2)) : 0;
    const boing = spring(t, c.spring) + spring(t, c.spring2) + 0.5 * spring(t, c.pat, 22, 6);
    const d = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: 3, lookY: -3, faceY: -2, bob: 1.1 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.7), wr: 1.6 * Math.sin(t * 2.1) + 12 * p1 - 16 * boing, wsy: 1 - 0.34 * p1 + 0.2 * boing, wsx: 1 + 0.12 * p1 - 0.08 * boing };
    if (t < c.spring) { d.look = 4; d.lookY = lerp(-5, -3, sm(0, 0.8, t)); } else if (t < LS("z1")) { d.look = 0; d.lookY = 0; d.mood = t > c.spring2 ? "cheer" : "smile"; }
    if (inW(t, c.rise, c.lana)) { d.mood = t < c.celav - 0.1 ? "cheer" : t < c.loom ? "smile" : "cheer"; d.head = -3 + 2 * Math.sin(t * 3); d.look = 0; d.lookY = -1; }
    if (inW(t, c.lana, c.eyes)) { d.mood = "cheer"; d.head = -4; }
    if (inW(t, c.eyes, c.back)) { const k = E(c.eyes, c.eyes + 0.1, t, eo); Object.assign(d, { mood: "fear", blink: inW(t, c.eyes + 0.04, c.eyes + 0.1) ? 1 : 0, wide: 1 + 0.26 * k, pupS: lerp(1, 0.5, k), look: t < c.frozen ? -6 * k : t < c.pat ? -5 : 5, lookY: t < c.frozen ? -4 * k : -4, head: 0.5 * Math.sin(t * 22), headY: t >= c.pat ? 12 * (E(c.pat, c.pat + 0.06, t, eo) - 0.6 * E(c.pat + 0.06, c.pat + 0.3, t)) : 0, bob: 0, sweat: clamp((t - c.frozen - 0.15) / 0.95), wr: 3 * Math.sin(t * 24) * 0.4 - 10 * spring(t, c.pat, 22, 6) }); }
    if (z3) { const k = E(c.desc, c.cut - 0.1, t); Object.assign(d, { mood: t > c.desc + 0.5 ? "fearD" : "fear", blink: 0, wide: 1.26, pupS: 0.5, look: 0, lookY: -6, faceY: 4 * k, headY: 10 * k, head: 0.9 * Math.sin(t * 30), bob: 0, sweat: ((t - c.chair) / 0.9) % 1, wr: 1.4 * Math.sin(t * 34), wsy: 1 - 0.06 * k }); }
    P2.pose(byId("dino"), d);
    setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2) + (inW(t, c.pat, c.pat + 0.4) ? 5 * Math.exp(-(t - c.pat) * 9) : 0))})`);

    /* the hands: clipper (viewer left), comb (viewer right) */
    const jb = (t < c.rise - 0.2 || fr && t >= c.buzz || z3) ? 1 : 0, j = jb * 1.5 * Math.sin(t * 190);
    let CL = [-128 + 4 * Math.sin(t * 2.2), 330 + 10 * Math.sin(t * 2.9)], cr = 24, CB = [134, 196 + 6 * Math.sin(t * 2.6)], cbr = -18, combOn = 1, palmR = 0;
    if (t < c.rise) { const tip = [118, 250]; CB = L2(CB, tip, p1); cbr = lerp(-18, -42, p1); CB[0] -= 16 * boing; CB[1] -= 26 * Math.max(0, boing); }
    if (inW(t, c.rise, c.back)) { const k = E(c.rise, c.rise + 0.5, t); CL = L2(CL, [-146, 250], k); cr = lerp(24, 8, k); CB = L2([134, 196], [150, 236], k); cbr = lerp(-18, -30, k); if (t < c.loom) CL[1] += 5 * Math.sin(t * 3); }
    if (inW(t, c.frozen - 0.02, c.back)) { const k = E(c.pat - 0.16, c.pat, t, ei); CB = L2([150, 236], [146, 398], k); CB[1] += 8 * Math.exp(-Math.max(0, t - c.pat) * 10) * (t >= c.pat ? 1 : 0); combOn = t < c.pat - 0.16 ? 1 : 0; palmR = combOn ? 0 : 1; const kr = E(c.frozen, c.frozen + 0.2, t, eo); CL = L2([-146, 250], [-176, 176 + 3 * Math.sin(t * 2)], kr); cr = -10; }
    let cs = 1, zElb = null;
    if (z3) { const k = E(c.desc - 0.06, c.desc + 0.34, t), k2 = E(c.desc + 0.3, c.cut, t, (x) => x * x); CL = L2(L2([-150, 170], [-4, 124], k), [-4, 208], k2); { const e0 = [(SL[0] - 150) / 2 - 40, (SL[1] + 170) / 2 - 60]; zElb = L2(L2(e0, [-122, 150], k), [-126, 178], k2); } cr = lerp(4, 180, k); CB = [160, 250]; combOn = 0; palmR = 0; cs = 1.12;
      // the comb hand holds the headrest: he is not getting away
      CB = [112, 346]; }
    if (shelf) { const py = -60 + ZY - 432 + 60; CB = [44 + 34 * Math.sin(t * 9), 372 - 432 + 44 + 10 * Math.cos(t * 9)]; CB[1] = ZY + 60 - 388 * ZS + 10 + 8 * Math.cos(t * 9) + (t > c.push + 0.1 ? 4 : 0); if (t > c.push + 0.08) CB = [44 + 34 * Math.sin((c.push + 0.08) * 9), CB[1]]; CL = [-92, 300]; combOn = 0; }
    setA("cord", "opacity", Math.abs(cr) > 30 ? 0 : 1); setA("clip", "opacity", shelf ? 0 : 1); setA("clipH", "opacity", shelf ? 0 : 1);
    /* the hand holds the clipper's body: the clipper is drawn at the hand, its teeth away from it */
    setA("clip", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(${f1(cr)}) scale(${cs}) translate(0 -26)`); setA("clipH", "transform", `translate(${f1(CL[0] + j)} ${f1(CL[1])}) rotate(${f1(cr)})`);
    drawArm("zaL", SL, [CL[0], CL[1] + (Math.abs(cr) > 90 ? -6 : 10)], 0, { need: 250, sleeve: -0.62, elbow: z3 && t > c.desc - 0.06 ? zElb : null });
    /* over his own chest the clipper is in front of the sleeve: the sleeve moves to its own layer behind it */
    { const on = z3 && t > c.desc - 0.06, gA = byId("zaL"), sl = gA.querySelector(".sl"), sk = gA.querySelector(".sk"); setA("zaS", "opacity", on ? 1 : 0); sl.setAttribute("opacity", on ? 0 : 1);
      if (on) { setA("zaS", "d", sl.getAttribute("d")); const Q = L2(SL, zElb, 0.72); sk.setAttribute("d", `M${f1(Q[0])} ${f1(Q[1])} ` + sk.getAttribute("d").replace(/^M[^L]+/, "")); } }
    drawArm("zaR", SR, CB, 1, { need: shelf ? 330 : t >= c.pat - 0.16 ? 318 : 240, sleeve: -0.62, palm: palmR, rot: 0 });
    setA("comb", "opacity", combOn); setA("combH", "opacity", combOn);
    setA("comb", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(cbr)}) translate(0 -34)`); setA("combH", "transform", `translate(${f1(CB[0])} ${f1(CB[1])}) rotate(${f1(cbr)})`);
    setA("towel", "opacity", shelf ? 1 : 0); setA("towel", "transform", `translate(${f1(CB[0])} ${f1(CB[1] + 4)}) rotate(${f1(8 * Math.sin(t * 9))})`);
    const bz = (fr && t >= c.frozen) || z3; setA("buzL", "opacity", bz && Math.floor(t / 0.06) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(CL[0])} ${f1(CL[1])}) rotate(${f1(cr)}) scale(${cs}) translate(0 -16)`);
    /* loose hairs: off the comb at each spring, off the clipper just before the cut */
    for (let i = 0; i < 12; i++) { const t0 = t < c.rise ? (t >= c.spring2 ? c.spring2 : c.spring) : c.cut - 0.16, u = t - t0, on = (t < c.rise && u >= 0 && u < 0.55 && i < 7) ; setA(`fh${i}`, "opacity", on ? 1 : 0);
      if (on) { const a = -2.9 + i * 0.22, v = 300 + (i * 67) % 160, ox = z3 ? 0 : 90, oy = z3 ? 222 : 236; setA(`fh${i}`, "transform", `translate(${f1(ox + Math.cos(a) * v * u * 1.2)} ${f1(oy + Math.sin(a) * v * u + 900 * u * u)}) rotate(${f1(i * 50 + 400 * u)})`); } }

    /* the clock: 18:05 → back to 17:00 in the whip */
    const sp = E(c.back + 0.04, c.street + 0.02, t, (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2));
    poseClock("sc", CLK.x, CLK.y, inW(t, c.phIn, c.shelfOut) ? 1025 : t < c.back ? 1085 + t / 20 : t < c.phIn ? lerp(1085, 1020, sp) : 1081);
    poseTv("st", t, c.tv + 0.1);
  }

  /* ================= STREET: one frame ================= */
  function poseStreet(t) {
    poseClock("kc", SCK.x, SCK.y, 1020);
    if (t >= c.phIn) return;
    const k = E(c.step, c.step + 0.6, t), w = k > 0 && k < 1 ? Math.sin((t - c.step) * 11) : 0;
    const tn = lerp(lerp(0.5, 1, E(c.flat - 0.1, c.flat + 0.14, t)), -0.9, E(c.wild - 0.06, c.wild + 0.16, t)) + 0.9 * E(c.pig - 0.24, c.pig, t);
    const lan = t >= c.pig ? Math.exp(-(t - c.pig) * 8) : 0, wb = spring(t, c.wild + 0.08, 22, 6);
    P2.pose(byId("dinoS"), { x: lerp(14, 0, k), y: lerp(-46, 0, k) - 12 * Math.sin(Math.PI * k), legL: 16 * w, legR: -16 * w, bob: 2 * Math.abs(w) + 1.2 * Math.sin(t * 2.2), turn: tn, mood: t >= c.pig ? "dead" : t < c.flat ? "flat" : "dead", blink: t >= c.pig ? (inW(t, c.pig + 0.06, c.pig + 0.14) ? 1 : 0) : blink(t, 1.9), look: 4 * tn, lookY: inW(t, c.pig - 0.2, c.phIn) ? -5 : 0, head: -3 * tn, headY: 5 * lan, wr: 2 * Math.sin(t * 2.4) - 9 * wb + 5 * lan, wsy: 1 + 0.1 * wb - 0.16 * E(c.pig - 0.02, c.pig + 0.05, t) - 0.12 * lan, armR: 0 });
    setA("caseS", "data-k", 1);
    /* the pigeon: comes in from the top right, flaps, settles in the hair */
    const u = clamp((t - (c.pig - 0.62)) / 0.62), on = t >= c.pig - 0.62, px = lerp(470, 34, 1 - Math.pow(1 - u, 2)), py = lerp(-330, 122, u * u * (3 - 2 * u)) + 5 * lan + (u >= 1 ? 1.2 * Math.sin(t * 2.2) : 0);
    setA("pigeon", "opacity", on ? 1 : 0); setA("pigeon", "transform", `translate(${f1(px)} ${f1(py)}) scale(${u >= 1 ? f1(-9) / 10 : -0.9} 0.9) rotate(${f1(u < 1 ? -12 : 3 * Math.sin(t * 6))})`);
    const fl = u < 1 || t < c.pig + 0.16, wv = Math.sin(t * 46); setA("pgW1", "opacity", fl ? 1 : 0); setA("pgW2", "opacity", fl ? 1 : 0); setA("pgF", "opacity", fl ? 0 : 1);
    setA("pgW1", "transform", `rotate(${f1(28 * wv)} -6 -12)`); setA("pgW2", "transform", `rotate(${f1(-28 * wv)} 4 -16)`);
    const kd = byId("kidG"); P2.pose(kd, { mood: t >= c.wild ? "fear" : t >= c.flat + 0.3 ? "surprised" : "flat", wide: t >= c.wild ? 1.3 : t >= c.flat + 0.3 ? 1.12 : 1, look: -6, lookY: 2, head: 2 * Math.sin(t * 2), headY: 4 + 2 * Math.sin(t * 3), blink: 0, noL: 1, noR: 1 });
  }

  /* ================= THREE BARBERS: one frame ================= */
  function poseBarb(t) {
    /* 1: headphones on, dancing; the phone rings under his nose */
    { const b = t * 9.4, st = { bob: 7 * Math.abs(Math.sin(b)), lean: 5 * Math.sin(b), head: 9 * Math.sin(b + 0.5), mood: "cheer", noL: 1, noR: 1, x: 6 * Math.sin(b) };
      P2.pose(byId("b1"), st); const A = shoulder(BX[0], GY, 1, st, 0), B = shoulder(BX[0], GY, 1, st, 1);
      drawArm("b1L", A, [-118 + 10 * Math.sin(b), 250 - 34 * Math.abs(Math.sin(b))], 0, { need: 128, sleeve: -0.7 }); drawArm("b1R", B, [118 + 10 * Math.sin(b), 250 - 34 * Math.abs(Math.cos(b))], 1, { need: 128, sleeve: -0.7 });
      const le = st.lean * Math.PI / 180; setA("hp", "transform", `translate(${f1(st.x)} ${f1(-st.bob)}) rotate(${f1(st.lean)} 0 468) rotate(${f1(st.head)} 0 338) translate(0 168)`); void le;
      const r = Math.sin(t * 88); setA("pcG", "transform", `translate(${f1(3.4 * r)} 0) rotate(${f1(1.5 * r)} 0 680)`); setA("pcB", "opacity", Math.floor(t / 0.07) % 2 ? 1 : 0.15);
      for (let i = 0; i < 3; i++) { const u = ((t - c.b1) * 1.1 + i / 3) % 1; setA(`nt${i}`, "transform", `translate(${f1([-176, 178, -120][i] + 14 * Math.sin(u * 9))} ${f1(170 - 190 * u)}) rotate(${f1(12 * Math.sin(u * 8 + i))})`); setA(`nt${i}`, "opacity", u < 0.1 || u > 0.86 ? 0 : 1); }
      document.querySelectorAll("#set-barb .spk").forEach((g) => { const s = 1 + 0.07 * Math.abs(Math.sin(b)); g.setAttribute("transform", ""); g.querySelectorAll("circle").forEach((q, i) => { const r0 = [66, 30, 38, 15][i]; q.setAttribute("r", f1(r0 * s)); }); });
      setA("rec", "transform", `translate(0 -330) rotate(${f1(t * 200)})`); }
    /* 2: "petak": he taps the calendar without looking */
    { const tap = inW(t, c.petak - 0.12, c.petak + 0.5) ? Math.abs(Math.sin((t - c.petak + 0.12) * 12)) : 0, st = { mood: "dead", look: -3, head: -3 + 2 * Math.sin(t * 3), bob: 1.6 * Math.sin(t * 2.6), noL: 1, noR: 1, lean: -2, blink: blink(t, 2.2) };
      P2.pose(byId("b2"), st); const X = BX[1] + 88, A = shoulder(X, GY, 1, st, 0), B = shoulder(X, GY, 1, st, 1);
      drawArm("b2L", A, [BX[1] - 70 - 8 * tap, 176 - 6 * tap], 0, { need: 150, sleeve: -0.7, point: 1, rot: 0 }); drawArm("b2R", B, [X + 64, 412], 1, { need: 150, sleeve: -0.7 });
      setA("cal2", "transform", `translate(${BX[1] - 118} -205) rotate(${f1(2.4 * tap * Math.sin(t * 30))})`); }
    /* 3: the shrug: every page says Friday */
    { const sh = E(c.b3 + 0.2, c.b3 + 0.42, t, (x) => backO(x, 2)), w = Math.sin((t - c.koji) * 16) * (t > c.koji ? Math.exp(-(t - c.koji) * 4) : 0), st = { mood: "innocent", look: 5 * Math.sin((t - c.b3) * 5), lookY: -3 * sh, head: 8 * sh * Math.sin((t - c.b3) * 2.4 + 0.6), headY: 9 * sh, bob: 5 * sh + 4 * w, noL: 1, noR: 1 };
      P2.pose(byId("b3"), st); const X = BX[2], A = shoulder(X, GY, 1, st, 0), B = shoulder(X, GY, 1, st, 1);
      drawArm("b3L", A, [lerp(X - 62, X - 146, sh), lerp(420, 356, sh) - 8 * w], 0, { need: 148, sleeve: -0.7, palm: 1, rot: 24, down: 1 }); drawArm("b3R", B, [lerp(X + 62, X + 146, sh), lerp(420, 356, sh) - 8 * w], 1, { need: 148, sleeve: -0.7, palm: 1, rot: -24, down: 1 });
      /* the big question mark over his head: which Friday? It jumps again on "koji" */
      { const pop = backO(E(c.qm, c.qm + 0.2, t, lin), 2.4), hop = t > c.koji ? Math.abs(Math.sin((t - c.koji) * 11)) * Math.exp(-(t - c.koji) * 3.5) : 0; setA("qm", "opacity", t >= c.qm ? 1 : 0);
        setA("qm", "transform", `translate(${BX[2]} ${f1(172 - 9 * sh - 46 * hop)}) rotate(${f1(7 * Math.sin((t - c.qm) * 7))}) scale(${Math.max(0.01, pop * (1 + 0.14 * hop)).toFixed(3)})`); }
      [[-268, -330, -5], [0, -372, 3], [268, -318, 6], [-296, -40, 4], [292, -36, -5]].forEach(([x, y, r], k) => { const pop = backO(E(c.b3 - 0.02 + k * 0.05, c.b3 + 0.18 + k * 0.05, t, lin), 1.6); setA(`fr${k}`, "transform", `translate(${BX[2] + x} ${y}) rotate(${f1(r + 3 * Math.sin(t * 5 + k))}) scale(${Math.max(0.01, pop).toFixed(3)})`); });
      for (let k = 0; k < 4; k++) { const u = t - c.koji - k * 0.09, x = BX[2] + [-190, 130, -60, 220][k]; setA(`fl${k}`, "transform", `translate(${f1(x + 40 * Math.sin(u * 7 + k))} ${f1(-560 + 1500 * Math.max(0, u))}) rotate(${f1(30 * Math.sin(u * 6 + k))})`); setA(`fl${k}`, "opacity", u > 0 ? 1 : 0); } }
  }

  /* ================= THE LANDING: one frame ================= */
  function poseLand(t) {
    const op = E(c.open, c.open + 0.24, t, eo), lo = E(c.lower, c.lower + 0.24, t), zh = t >= c.zin, hand = E(c.hand - 0.14, c.hand, t, ei), hit = t >= c.hand ? Math.exp(-(t - c.hand) * 7) : 0, off = E(c.spin, c.spin + 0.14, t), la = t >= c.lookA, lb = t >= c.lookB;
    /* Dino */
    const press = E(c.ring - 0.22, c.ring - 0.02, t) * (1 - E(c.ring + 0.12, c.ring + 0.34, t)) ;
    const d = { noL: 1, noR: 1, bob: 1.3 * Math.sin(t * 2.4), mood: "flat", look: 0, lookY: 0, head: 1.5 * Math.sin(t * 1.7), blink: blink(t, 0.2) };
    if (t < c.open) { d.look = t < c.ring - 0.25 ? 0 : 6; d.mood = "innocent"; d.blink = inW(t, c.cut + 0.3, c.cut + 0.38) ? 1 : 0; }
    else if (!zh) { d.look = 6; d.faceX = 4 * op; d.mood = lo > 0.3 && t < LE("l1") - 0.2 ? "cheer" : "smile"; d.head = -5 * lo + 3 * Math.sin(t * 3); }
    else if (t < c.spin + 0.2) { const k = E(c.zin + 0.12, c.zin + 0.24, t, eo); Object.assign(d, { mood: t < wT("z5", "taj") ? "fear" : t < c.hand + 0.35 ? "fear" : "smile", wide: t < c.hand + 0.35 ? 1 + 0.2 * k : 1, pupS: t < c.hand + 0.35 ? lerp(1, 0.6, k) : 1, look: 6, lookY: -4, faceX: 4, head: 0.4 * Math.sin(t * 24) + 5 * hit, headY: 0, bob: -6 * hand * (1 - off) - 12 * hit, lean: -3 * hit, sy: 1 - 0.03 * hit, sweat: t < c.hand ? clamp((t - LS("z5") - 0.2) / 1.1) : 0, blink: 0 }); }
    else { Object.assign(d, la ? (lb ? { look: 0, faceX: 0, mood: "smirk", head: -4, blink: inW(t, c.lookB + 0.2, c.lookB + 0.28) ? 1 : 0 } : { look: 7, faceX: 7, mood: "innocent", head: 3 }) : { look: 7, lookY: -2, faceX: 5, mood: "surprised", blink: 0, head: 2, bob: -5 * Math.exp(-(t - c.spin) * 3) }); }
    P2.pose(byId("dinoD"), d);
    const A = shoulder(DX, 606, 1, d, 0), B = shoulder(DX, 606, 1, d, 1);
    /* the bouquet: up in front of the whole hairdo → down between them */
    const up = [DX - 100, 266 + 2 * Math.sin(t * 2.4)], down = [DX + 12, 486 + 1.5 * Math.sin(t * 2.4) - (d.bob || 0) * 0.5], G = L2(up, down, lo), br = lerp(38, 66, lo) + 1.2 * Math.sin(t * 3);
    G[0] -= 40 * Math.sin(Math.PI * lo);
    setA("bouq", "transform", `translate(${f1(G[0])} ${f1(G[1])}) rotate(${f1(br)}) scale(${lerp(1, 0.66, lo).toFixed(3)})`);
    drawArm("ddL", A, G, 0, { need: 126 });
    drawArm("ddR", B, L2(L2([DX + 64, 448], [DR.x - 62, 330], press), [DX + 34, 494], lo), 1, { need: 126, point: press > 0.4, rot: 0 });
    setA("bell", "transform", `translate(0 ${inW(t, c.ring - 0.03, c.ring + 0.12) ? 3 : 0})`);
    /* the door swings inward, hinged on the right */
    { const x0 = DR.x, w = DR.w, sx = lerp(1, 0.12, op); setA("leafW", "transform", `translate(${f1(x0 + w)} 0) scale(${sx.toFixed(3)} 1) skewY(${f1(5 * Math.sin(Math.PI * op) + 4 * op)}) translate(${-w} ${DR.y})`); setA("leafW", "opacity", t < c.spin ? 1 : 1); }
    if (t < c.open) return;
    /* Lana */
    const sd = E(c.zin, c.zin + 0.3, t), lx = lerp(-104, 0, sd);
    const l = { x: lx, s: 0.98, noL: 1, noR: 1, mood: "smile", look: -6, faceX: -4, bob: 1.4 * Math.sin(t * 2.1 + 1), head: 1.4 * Math.sin(t * 1.5), blink: blink(t, 1.2) };
    if (t < c.hair + 0.1) l.mood = "smile"; else if (t < LE("l1") - 0.3) { const k = E(c.hair + 0.1, c.hair + 0.24, t); Object.assign(l, { mood: "surprised", wide: 1 + 0.16 * k, head: -5 * k, bob: 5 * k, lookY: -3, blink: 0 }); } else if (!zh) l.mood = "cheer";
    if (zh) { Object.assign(l, { mood: t < c.zin + 0.5 ? "surprised" : t < c.hand ? "smile" : "cheer", look: t < LS("z5") ? -2 : -6, lookY: t < LS("z5") ? -5 : 0 }); if (t >= c.spin) Object.assign(l, la ? (lb ? { mood: "closed", look: -6 } : { mood: "innocent", look: -8, faceX: -7, head: -3, blink: 0 }) : { mood: "surprised", look: -2, lookY: -6 }); }
    P2.pose(byId("lana"), l);
    const C1 = shoulder(LX, 606, 0.98, l, 0), C2 = shoulder(LX, 606, 0.98, l, 1), gasp = E(c.hair + 0.08, c.hair + 0.28, t) * (1 - E(c.zin - 0.1, c.zin + 0.2, t));
    drawArm("laL", C1, L2([LX + lx - 46, 436], [LX + lx - 26, 392], gasp), 0, { need: 120 }); drawArm("laR", C2, L2([LX + lx + 46, 438], [LX + lx + 22, 396], gasp), 1, { need: 120 });
    /* Zlatko */
    poseTv("ht", t, c.faul - 0.1);
    if (!zh) return;
    const zst = { s: HZS, noL: 1, noR: 1, mood: "menace", look: -5, lookY: 5, faceX: -4, faceY: 5, bob: 1.5 * Math.sin(t * 1.8), head: -1, blink: inW(t, LS("z5") - 0.2, LS("z5") - 0.1) ? 1 : 0, stR: 0, y: 0, x: 0 };
    if (t < c.hand) zst.lean = -4 * sm(LS("z5"), c.hand - 0.1, t);   // he leans over Dino through the threat
    if (t >= c.hand) { zst.mood = t < c.spin ? "cheer" : "stern"; zst.lean = -4 * (1 - off); zst.stY = -4; zst.stS = 1.04; }
    if (inW(t, LS("z4"), LE("z4") + 0.1)) zst.stY = -4;
    const fp = E(c.spin + 0.02, c.spin + 0.18, t, lin), fx = Math.abs(Math.cos(Math.PI * fp)); zst.sx = Math.max(0.4, fx);
    const yell = t >= c.spin + 0.14;
    if (yell) { zst.bob = 7 * Math.abs(Math.sin((t - c.spin) * 13)) * (t < c.lookA + 0.5 ? 1 : 0.6); zst.head = 5 * Math.sin((t - c.spin) * 11); }
    zst.x = lerp(0, -4, E(c.spin, c.spin + 0.36, t));
    P2.pose(byId(zFront(t) ? "zH" : "zB"), zst);
    const q = Object.assign({}, zst), Z0 = shoulder(HZX, HZY, HZS, q, 0), Z1 = shoulder(HZX, HZY, HZS, q, 1), zx = HZX + zst.x, cross = t < c.hand - 0.16;
    const by = 606 - 432 * HZS + 262 * HZS - zst.bob * HZS;
    /* crossed: each forearm lies over the belly, the hand tucked at the other elbow */
    const cL = [zx + 46, by - 8], cR = [zx - 46, by + 12];
    drawArm("cxL", Z0, cross ? cL : [zx - 54, by + 40], 0, { need: 216, off: yell || (!cross && !yell) }); drawArm("cxR", Z1, cross ? cR : [zx + 30, by + 24], 1, { need: 216, off: yell });
    const amp = 24 * Math.sin((t - c.spin) * 14);
    drawArm("upL", Z0, [zx - 104, 606 - 432 * HZS + 10 + amp], 0, { need: 210, off: !yell, palm: 1 }); drawArm("upR", Z1, [zx + 104, 606 - 432 * HZS + 10 - amp], 1, { need: 210, off: !yell, palm: 1 });
    /* the heavy hand on Dino's shoulder: this arm is in front of the door frame, on Dino's plane */
    { const kz = (1000 - camNow.z) / (HZ - camNow.z), P = [camNow.x + (Z0[0] - camNow.x) * kz, camNow.y + (Z0[1] - camNow.y) * kz], T0 = [P[0] - 40, P[1] + 84], Hh = L2(T0, [B[0] - 14, B[1] - 20], hand);
      if (t < c.hand) Hh[1] -= 22 * Math.sin(Math.PI * hand); drawArm("hzA", P, Hh, 0, { need: lerp(150, 104, hand), off: cross || t >= c.spin + 0.06, palm: 1, rot: 10 }); }
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => { const kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); void kA; void kB; return { x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) }; };
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const SH = {
    hook: cam(10, 446, 2.6), hook2: cam(16, 438, 2.74), hook3: cam(18, 440, 2.66),
    cel: cam(44, 124, 2.25), brk: cam(52, 84, 2.9), tv: cam(236, 6, 1.56), tv2: cam(244, -2, 1.62),
    loom: cam(34, 170, 2.06), loom2: cam(38, 152, 2.34),
    photo: cam(PH.x, PH.y + 14, 2.5, 0, 1500), photo2: cam(PH.x, PH.y + 14, 2.75, 0, 1500),
    eyes: cam(0, 372, 4.3), eyes2: cam(0, 370, 4.7), two: cam(22, 186, 2.1), two2: cam(22, 190, 2.24),
    clk: cam(CLK.x, CLK.y + 60, 3, 0, 1500),
    shelf: cam(0, 250, 1.95), shelf2: cam(0, 240, 2.05), z3: cam(34, 166, 2.16), z3b: cam(-14, 254, 2.75), z3c: cam(-10, 268, 3.1),
    sClk: cam(SCK.x, SCK.y + 46.8, 300 / SCK.r, 0, SCK.Z), st1: cam(40, 286, 1.5), st2: cam(26, 210, 2.15), st3: cam(34, 196, 2.3), stP: cam(120, 240, 1.35),
    b1: cam(BX[0], 334, 2.06), b1b: cam(BX[0] + 4, 344, 2.2), b2: cam(BX[1] - 6, 130, 1.98), b2b: cam(BX[1] - 10, 122, 2.08), b3: cam(BX[2], 150, 1.92), b3b: cam(BX[2], 160, 2.02),
    d1: cam(DX + 22, 276, 2.5), d2: cam(6, 318, 2.22), d3: cam(0, 314, 2.36), d4: cam(38, 300, 2.08), d5: cam(26, 296, 2.2), d6: cam(44, 290, 2.08), d7: cam(38, 298, 2.18), d8: cam(-18, 254, 2.75),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    /* → { s: set, C: camera } */
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.street) {
      let C0;
      if (t < c.rise) C0 = mixC(mixC(SH.hook, SH.hook2, sm(0, c.spring2, t)), SH.hook3, sm(c.spring2, c.rise, t));
      else if (t < c.tvpan) C0 = mixC(W(SH.hook3, SH.cel, c.rise, 0.34), SH.brk, E(c.brkat - 0.06, c.brkat + 0.12, t, eo));
      else if (t < c.loom) C0 = W(SH.brk, mixC(SH.tv, SH.tv2, sm(c.tvpan, c.loom, t)), c.tvpan, 0.24);
      else if (t < c.photo) C0 = W(SH.tv2, mixC(SH.loom, SH.loom2, sm(c.loom, c.photo, t)), c.loom, 0.26);
      else if (t < c.eyes) C0 = W(SH.loom2, mixC(SH.photo, SH.photo2, sm(c.photo, c.eyes, t)), c.photo, 0.2);
      else if (t < c.frozen) C0 = mixC(SH.eyes, SH.eyes2, sm(c.eyes, c.frozen, t));
      else if (t < c.back) C0 = W(SH.eyes2, mixC(SH.two, SH.two2, sm(c.frozen, c.back, t)), c.frozen, 0.22);
      else C0 = mixC(SH.two2, SH.clk, E(c.back, c.back + 0.26, t));
      C0 = jolt(C0, t, c.pat, 1.1);
      if (inW(t, c.buzz, c.eyes)) C0 = Object.assign({}, C0, { x: C0.x + 0.8 * Math.sin(t * 150) });
      return { s: "shop", C: drift(C0, t, t < c.back ? 0.35 : 0) };
    }
    if (t < c.b1) {
      const C0 = mixC(mixC(SH.sClk, SH.st1, E(c.street + 0.04, c.street + 0.5, t)), mixC(SH.st2, SH.st3, sm(c.flat, c.b1, t)), E(c.flat - 0.34, c.flat + 0.1, t));
      const o = clamp((t - (c.b1 - WH)) / WH); return { s: "street", C: Object.assign(drift(C0, t, 0.3 * E(c.street + 0.4, c.street + 1, t)), { x: C0.x + 520 * o * o * o }) };
    }
    if (t < c.phIn) {
      const i = 1 - clamp((t - c.b1) / WH);
      let C0 = t < c.b2 ? mixC(SH.b1, SH.b1b, sm(c.b1, c.b2, t)) : t < c.b3 ? W(SH.b1b, mixC(SH.b2, SH.b2b, sm(c.b2, c.b3, t)), c.b2, 0.24) : W(SH.b2b, mixC(SH.b3, SH.b3b, sm(c.b3, c.phIn, t)), c.b3, 0.24);
      C0 = jolt(C0, t, c.petak, 0.6);
      const o = clamp((t - (c.phIn - WH)) / WH);
      return { s: "barb", C: Object.assign(drift(C0, t, 0.25), { x: C0.x - 420 * i * i * i, y: C0.y + 460 * o * o * o }) };
    }
    if (t < c.shelf) return { s: "street", C: drift(mixC(Object.assign({}, SH.stP, { y: SH.stP.y - 260 }), Object.assign({}, SH.stP, { x: 60, z: SH.stP.z + 60 }), E(c.phIn, c.phIn + 0.3, t, eo) * 0.8 + 0.2 * sm(c.phIn, c.shelf, t)), t, 0.5) };
    if (t < c.cut) {
      let C0;
      if (t < c.shelfOut) { const i = 1 - clamp((t - c.shelf) / WH); C0 = mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)); C0.x += 420 * i * i * i; }
      else { C0 = W(SH.shelf2, mixC(SH.z3, Object.assign({}, SH.z3, { z: SH.z3.z + 20 }), sm(c.chair, c.desc, t)), c.chair, 0.2); C0 = mixC(C0, SH.z3b, E(c.desc, c.desc + 0.4, t)); C0 = mixC(C0, SH.z3c, sm(c.desc + 0.4, c.cut, t)); }
      if (t > c.desc + 0.3) C0 = Object.assign({}, C0, { x: C0.x + 0.9 * Math.sin(t * 150), y: C0.y + 0.7 * Math.sin(t * 131) });
      return { s: "shop", C: drift(C0, t, 0.3) };
    }
    {
      let C0 = mixC(SH.d1, Object.assign({}, SH.d1, { z: SH.d1.z + 24 }), sm(c.cut, c.open, t));
      if (t >= c.open - 0.1) C0 = mixC(C0, mixC(SH.d2, SH.d3, sm(c.open, c.zin, t)), E(c.open - 0.1, c.open + 0.24, t));
      if (t >= c.zin) C0 = mixC(SH.d3, mixC(SH.d4, SH.d5, sm(c.zin + 0.3, c.hand + 0.2, t)), E(c.zin, c.zin + 0.34, t));
      /* the threat: close in on the two faces, then out again as the hand lands */
      if (t >= c.zin) C0 = mixC(C0, SH.d8, sm(LS("z5") - 0.1, c.hand - 0.2, t) * (1 - E(c.hand - 0.12, c.hand + 0.12, t)));
      if (t >= c.spin) C0 = mixC(SH.d5, mixC(SH.d6, SH.d7, sm(c.spin, c.logoUp, t)), E(c.spin, c.spin + 0.3, t));
      C0 = jolt(C0, t, c.hand, 1.5); C0 = jolt(C0, t, c.faul, 0.8);
      return { s: "land", C: drift(C0, t, 0.35) };
    }
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet(); streetSet(); barbSet(); landSet();
    P2.pose(byId("phZ"), { mood: "cheer", head: 4, stS: 1.02 }); P2.pose(byId("phL"), { mood: "cheer", head: -5 });
    ["cxL", "cxR", "upL", "upR", "hzA", "laL", "laR"].forEach((id) => setA(id, "opacity", 0));
  }
  let lastBlur = "", lastCam = null;
  /* no motion blur on the hits */
  const SHARP = [[c.eyes - 0.02, c.frozen], [c.pat - 0.04, c.pat + 0.3], [c.desc, c.cut], [c.cut, c.open - 0.1], [c.hand - 0.1, c.hand + 0.4]];
  const POSE = { shop: poseShop, street: poseStreet, barb: poseBarb, land: poseLand };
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
    POSE[sh.s](t);
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s && [c.b1, c.shelf].some((q) => Math.abs(t - q) < 0.04)) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker. Each one is a chunk with its own fixed place,
     computed from the camera at its "at" time (the camera travels inside these lines). ================= */
  const HEAD = {
    dino: () => ({ Zl: 1000, x: -14, y: TOP + SIT + 22 }), zlatko: () => ({ Zl: 1000, x: ZX, y: ZY - 390 * ZS }),
    lana: (t) => ({ Zl: 1010, x: LX + lerp(-104, 0, E(c.zin, c.zin + 0.3, t)), y: 606 - 400 }), zh: (t) => ({ Zl: hzZ(t), x: HZX + lerp(0, -4, E(c.spin, c.spin + 0.36, t)), y: HZY - 392 * HZS }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "dino", a: LS("d1") - 0.1, b: wT("d1", "večeras") - 0.04, lines: ["Majstore, sredite me,"], bot: 366 },
    { who: "dino", a: wT("d1", "večeras") - 0.04, b: LS("z1") - g, lines: ["večeras upoznajem", "njenog oca."], bot: 388 },
    { who: "up", a: LS("z1") - 0.05, b: LS("d2") - g, lines: ["Kakav je?"] },
    { who: "dino", a: c.rise + 0.16, b: c.brkat - 0.04, lines: ["Kažu ćelav,"], at: c.celav + 0.12, bot: 1010 },
    { who: "dino", a: c.brkat - 0.04, b: c.tvpan + 0.04, lines: ["brkat,"], at: c.brkat + 0.2, bot: 1150 },
    { who: "dino", a: c.tvpan + 0.04, b: c.loom + 0.02, lines: ["i stalno viče", "na televizor."], at: c.tv, bot: 1500 },
    { who: "zlatko", a: LS("z2") - 0.06, b: LE("z2") + 0.16, lines: ["A kako se", "zove cura?"], at: LE("z2") },
    { who: "dino", a: LS("d3") - 0.05, b: c.photo + 0.1, lines: ["Lana."], at: LS("d3"), bot: 1120 },
    { who: "zlatko", a: LS("z3") - 0.05, b: c.desc + 0.04, lines: ["Ćelav, kažeš?"], at: LS("z3") + 0.1 },
    { who: "lana", a: LS("l1") - 0.05, b: c.zin, lines: ["Ko te ovako", "sredio?"], at: LS("l1") + 0.2 },
    { who: "zh", a: LS("z4") - 0.05, b: LS("z5") - g - 0.1, lines: ["Ja."], at: LS("z4") + 0.15 },
    { who: "zh", a: LS("z5") - 0.05, b: wT("z5", "taj") - 0.05, lines: ["Ko zakaže i dođe", "na vrijeme,"], at: wT("z5", "taj") },
    { who: "zh", a: wT("z5", "taj") - 0.05, b: c.spin + 0.02, lines: ["taj mi može", "biti zet."], at: c.hand },
    { who: "zh", a: LS("z6") - 0.05, b: c.lookA + 0.34, lines: ["Ma kakav faul!"], at: c.faul, bot: 452 },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      if (B.who === "up") { B.Tp = 290; B.Bm = B.Tp + H; continue; }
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
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2; let tx, ty;
    if (B.who === "up") { tx = 640; ty = B.Tp - 78; }
    else { const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); tx = bx + dx * m; ty = B.Bm + dy * m; }
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  /* ================= the portrait for the app (Zlatko) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 235" width="360" height="470"><rect x="-10" y="10" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.zlatko, "#F4E2BE"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
