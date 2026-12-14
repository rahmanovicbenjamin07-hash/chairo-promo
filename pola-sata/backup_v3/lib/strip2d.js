/* lib/strip2d.js: "Pola sata", one comic page with eight panels; the camera flies from panel to panel and pushes into them.
   Every panel is a window (clip + ink frame) onto its own layers at depths: local camera = page camera - panel centre.
       screen = (540, 960) + k * (p - (cx, cy)),   k = 1000 / (Z - cz)
   People: lib/people2d.js with an ink line around them (CSS filter #ink). Seek-safe: renderAt(t) is a pure function of t.
   GENERATED from build_parts/ by build_parts/assemble.py. */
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


  const host = () => byId("w2d");

  /* the wall clock face; the hands are posed */
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * 30; s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`; }
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };

  /* ================= the comic look: every shape has an ink line; shade = halftone dots ================= */
  const K = { teal: "#2FA39B", tealD: "#1F7F7A", yel: "#F8C93B", red: "#E0483E", blue: "#2F5FA8", pink: "#F3A6A0", paper: "#FBF3DF", or: "#F08A3C", sky: "#7CC6E0", vio: "#7C6BB5", grn: "#5FA45A" };
  const OL = 5;
  const ir = (x, y, w, h, f, rx = 0, ex = "") => rect(x, y, w, h, f, rx, `stroke="${INK}" stroke-width="${OL}" ${ex}`);
  const ic = (x, y, r, f, ex = "") => circ(x, y, r, f, `stroke="${INK}" stroke-width="${OL}" ${ex}`);
  const ie = (x, y, rx, ry, f, ex = "") => ell(x, y, rx, ry, f, `stroke="${INK}" stroke-width="${OL}" ${ex}`);
  const ip = (d, f, ex = "") => path(d, f, `stroke="${INK}" stroke-width="${OL}" stroke-linejoin="round" ${ex}`);
  const il = (d, w = OL, ex = "") => line(d, INK, w, ex);
  /* dots(x, y, w, h, colour, up): rows of dots that get smaller upwards (up = 1) or downwards */
  const dots = (x, y, w, h, col, up = 1, st = 17, r0 = 6.4) => { let s = ""; const n = Math.ceil(h / st); for (let j = 0; j < n; j++) { const q = up ? (j + 1) / n : 1 - j / n, r = r0 * q; for (let i = 0; i < Math.ceil(w / st); i++) s += `<circle cx="${f1(x + i * st + (j % 2) * st / 2)}" cy="${f1(y + j * st)}" r="${f1(r)}"/>`; } return `<g fill="${col}">${s}</g>`; };
  /* a star burst with a sound word in it */
  const burst = (x, y, r, word, fs, col = K.yel, tc = K.red) => { const P = Array.from({ length: 28 }, (_, i) => { const a = i * Math.PI / 14, q = i % 2 ? r * 0.72 : r * (1 + 0.12 * Math.sin(i * 5)); return `${f1(x + q * 1.25 * Math.cos(a))} ${f1(y + q * 0.8 * Math.sin(a))}`; }); return ip(`M${P.join(" L")}Z`, col) + `<text x="${x}" y="${y + fs * 0.35}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${fs}" text-anchor="middle" fill="${tc}" stroke="${INK}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${word}</text>`; };

  /* an arm with an ink line (the same drawArm poses it: .sk / .sl / .hd / .fg; .ol follows .sk) */
  const iArm = (id, sl, sk = S.a, w = 27) => `<g id="${id}"><path class="ol" fill="none" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><g class="hdo">${circ(0, 0, w / 2 + 3, INK)}</g><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5, `stroke="${INK}" stroke-width="3"`)).join("")}</g></g>`;
  function arm(id, S0, H, side, o = {}) { drawArm(id, S0, H, side, o); const g = byId(id); if (!g || o.off) return; g.querySelector(".ol").setAttribute("d", g.querySelector(".sk").getAttribute("d")); g.querySelector(".hdo").setAttribute("transform", g.querySelector(".hd").getAttribute("transform")); }

  /* ================= the people ================= */
  const DK = "#33241C";
  const LOOK = {
    mz: { shirt: K.blue, top: "sweater", acc2: K.paper, hair: "capt", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    mzS: { shirt: K.blue, top: "sweater", acc2: K.paper, hair: "shagB", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    mzC: { shirt: K.blue, top: "sweater", acc2: K.paper, hair: "clean", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    sa: { shirt: K.red, top: "sweater", acc2: K.paper, hair: "shoulder", hairC: "#3A2118", skin: S.a, pants: "#2B3A55", lashes: 1, lipC: "#B8323B", browC: "#2A1811", browW: 6, earrings: GOLD, belt: false },
    ke: { shirt: "#F4F1EA", top: "tee", hair: "buzz", hairC: "#8A8F93", stache: "#8A8F93", skin: S.b, pants: "#2B2B33", apron: "#2E2E33", browC: "#777E83", browW: 7, belt: false },
    keC: { shirt: K.or, top: "coat", acc2: "#F4F1EA", hair: "buzz", hairC: "#8A8F93", stache: "#8A8F93", skin: S.b, pants: "#2B2B33", browC: "#777E83", browW: 7, belt: false },
    dad: { shirt: K.grn, top: "sweater", acc2: K.paper, hair: "curly", hairC: "#C4602C", stache: "#C4602C", skin: S.a, pants: "#3A3F4A", browC: "#A04A20", belt: false },
    son: { shirt: K.grn, top: "sweater", acc2: K.paper, hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#3A3F4A", browC: "#A04A20", belt: false },
    q1: { shirt: "#8A5A3B", top: "coat", acc2: "#E9E4D8", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", glasses: 1, skin: S.b, pants: "#3A3F4A", browC: "#A9B1B7", belt: false },
    q2: { shirt: K.yel, top: "hoodie", acc2: "#D9A520", hair: "shag", hairC: "#6A3F22", skin: S.a, pants: "#2B3A55", browC: "#5A3218", belt: false },
    q3: { shirt: K.vio, top: "sweater", acc2: "#D9CFF0", hair: "side", hairC: "#1F1A18", beard: 1, beardC: "#1F1A18", skin: S.b, pants: "#2B2B33", browC: "#1F1A18", browW: 7, belt: false },
    q4: { shirt: K.red, top: "puffer", hair: "wild", hairC: "#D8A24A", skin: S.a, pants: "#3A3F4A", browC: "#A97A2A", belt: false },
    q5: { shirt: "#E9E4D8", top: "cardigan", acc2: "#F4EEE2", hair: "bald", hairC: "#8A8F93", beard: 1, beardC: "#8A8F93", skin: S.b, pants: "#3A3F4A", browC: "#777E83", belt: false },
    q6: { shirt: K.or, top: "hoodie", acc2: "#C96A22", hair: "curly", hairC: "#1F1A18", skin: S.b, pants: "#2B3A55", browC: "#1F1A18", browW: 7, belt: false },
  };

  /* ================= the panels on the page (page units; w, h; the corners are a little off, like a pen) ================= */
  const PN = {
    A: { x: 0, y: 0, w: 500, h: 880, oy: -48, j: [2, -3, -2, 3, 3, 2, -3, -2] }, B: { x: 644, y: 0, w: 740, h: 880, j: [-2, 2, 3, -3, -2, 3, 2, -2] },
    D: { x: 60, y: 904, w: 620, h: 880, j: [3, 2, -3, 2, 2, -3, -2, 2] }, C: { x: 704, y: 904, w: 620, h: 880, j: [-2, -2, 2, 2, -3, 2, 3, -3] },
    E: { x: 0, y: 1808, w: 500, h: 880, oy: -48, j: [-3, 2, 2, -2, 3, 3, -2, 2] }, F: { x: 644, y: 1808, w: 740, h: 880, j: [2, 3, -2, -3, 2, 2, -3, -3] },
    H: { x: 120, y: 2712, w: 740, h: 880, oy: -24, j: [-2, 3, 3, 2, -2, -3, 2, 3] }, I: { x: 764, y: 2712, w: 500, h: 880, oy: -48, j: [2, -2, -3, 3, 3, -2, -2, 3] },
  };
  const PAGE = { x0: -290, y0: -480, x1: 1054, y1: 3192 };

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

  /* ================= the kitchen (three times: A the questioning, E the cap, I the next day) ================= */
  const MZ = { x: 98, y: 372 }, SA = { x: -118, y: 318 }, LAMP = { bx: -8, by: 232, hx: -2, hy: 92 };
  function kitWall(day) {
    const w = day ? K.yel : K.teal, d = day ? "#EDB526" : K.tealD;
    let s = rect(-900, -900, 1800, 2000, w) + dots(-460, -20, 920, 470, d, 1) + dots(-460, -640, 920, 150, d, 0);
    // the window (left): the blinds are shut in A and E, open in I
    s += ir(-236, -330, 190, 236, K.paper, 4) + ir(-220, -314, 158, 204, day ? K.sky : "#F2E3B8", 2);
    if (day) s += ip("M-220 -110 V-160 L-180 -190 L-140 -160 V-110Z", K.red) + ip("M-140 -110 V-176 L-100 -206 L-62 -176 V-110Z", K.or) + ic(-92, -276, 17, "#FFF3B0") + Array.from({ length: 2 }, (_, i) => ir(-224, -318 + i * 15, 166, 12, K.paper, 2)).join("");
    else s += Array.from({ length: 13 }, (_, i) => ir(-224, -318 + i * 16, 166, 13, K.paper, 2)).join("");
    return s;
  }
  const kitClock = (p) => clockG(`${p}ck`, 150, -318, 50);
  /* the beam of the lamp: a flat yellow wedge over the wall, behind him */
  const beamG = (p) => `<g id="${p}beam"><path d="M${LAMP.hx + 22} ${LAMP.hy - 34} L330 -250 V330 L${LAMP.hx + 34} ${LAMP.hy + 26}Z" fill="#FFF0A0"/><path d="M${LAMP.hx + 22} ${LAMP.hy - 34} L330 -250 M${LAMP.hx + 34} ${LAMP.hy + 26} L330 330" stroke="${INK}" stroke-width="5" fill="none"/></g>`;
  const lampG = (p) => `<g id="${p}lamp">${il(`M${LAMP.bx} ${LAMP.by} L${LAMP.bx - 34} ${LAMP.by - 66} L${LAMP.hx - 6} ${LAMP.hy + 4}`, 15)}${line(`M${LAMP.bx} ${LAMP.by} L${LAMP.bx - 34} ${LAMP.by - 66} L${LAMP.hx - 6} ${LAMP.hy + 4}`, "#C9CED3", 6)}${ic(LAMP.bx - 34, LAMP.by - 66, 7, K.yel)}${ie(LAMP.bx, LAMP.by + 2, 36, 12, K.red)}<g transform="translate(${LAMP.hx} ${LAMP.hy}) rotate(-12)">${ip("M-24 -13 Q-26 0 -24 13 L26 36 V-36Z", K.red)}<ellipse class="bulb" cx="26" cy="0" rx="9" ry="34" fill="#FFF6C8" stroke="${INK}" stroke-width="5"/></g></g>`;
  function kitTable(day) {
    let s = ir(-420, 236, 840, 320, day ? "#F4F1EA" : "#F4F1EA", 0) + Array.from({ length: 9 }, (_, i) => rect(-417 + i * 94, 272, 46, 290, K.red)).join("") + ir(-420, 222, 840, 48, "#FFFFFF", 4);
    // his lunch: a plate, a cold schnitzel, peas (I: her coffee)
    if (!day) s += `<g transform="translate(0 -7)">` + ie(112, 252, 78, 19, "#FFFFFF") + ie(112, 249, 52, 11, K.sky) + ip("M74 244 Q84 222 112 226 Q138 222 146 240 Q150 250 112 251 Q76 252 74 244Z", "#C9833E") + [[154, 247], [162, 252], [150, 253]].map(([x, y]) => circ(x, y, 4.5, K.grn)).join("") + `</g>`;
    else s += `<g transform="translate(-40 -8)">` + ie(-112, 256, 40, 10, "#FFFFFF") + ir(-134, 212, 44, 42, K.teal, 8) + path("M-90 222 q18 0 14 12 q-2 10 -14 10", "none", `stroke="${INK}" stroke-width="6"`) + ell(-112, 215, 18, 4, "#5E3E26") + `</g>`;
    return s;
  }
  const chairK = () => ir(MZ.x - 74, 118, 148, 220, K.or, 18) + ir(MZ.x - 50, 142, 100, 60, "#D9742A", 10);
  const flyG = () => `<g id="fly"><ellipse cx="-7" cy="-8" rx="8" ry="4.5" fill="#DDEFF5" stroke="${INK}" stroke-width="1.6" transform="rotate(28 -7 -8)"/><ellipse cx="7" cy="-8" rx="8" ry="4.5" fill="#DDEFF5" stroke="${INK}" stroke-width="1.6" transform="rotate(-28 7 -8)"/>${ell(0, 0, 10, 7.5, INK)}${circ(9, -1, 5, INK)}</g>`;
  /* the cap on its own (in his hand) */
  const capBody = () => `<path d="M-64 46 Q-76 -46 0 -54 Q76 -46 64 46Z" fill="${K.yel}" stroke="${INK}" stroke-width="5"/><path d="M-38 4 V40 M-16 -10 V40 M10 -12 V40 M34 0 V40" stroke="#C9971A" stroke-width="5" fill="none"/><rect x="-72" y="34" width="144" height="26" rx="12" fill="#FFE08A" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-58" r="16" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>`;

  function kitchen(p, o = {}) {
    const lay = [
      { Z: 1400, html: svgAt(-900, -900, 1800, 2000, kitWall(o.day)) },
      { Z: 1060, html: svgAt(60, -420, 200, 200, kitClock(p)) },
    ];
    if (o.day) lay.push({ Z: 1260, html: svgAt(90, -240, 300, 800, ir(140, -200, 190, 700, K.paper, 4) + `<g>${ir(158, -182, 160, 700, K.teal, 4)}${ir(178, -150, 120, 170, "#4FB8B0", 6)}${ic(176, 110, 9, GOLD)}</g>`) });
    lay.push({ Z: 1120, html: svgAt(-60, -320, 420, 700, beamG(p)) });
    lay.push({ Z: 1030, html: svgAt(-100, 80, 400, 400, chairK()) });
    if (p === "A") lay.push({ Z: 1000, html: P2.el("Amz", LOOK.mz, MZ.x, MZ.y) });
    if (p === "E") lay.push({ Z: 1000, html: P2.el("Emz", LOOK.mz, MZ.x, MZ.y) + P2.el("EmzS", LOOK.mzS, MZ.x, MZ.y) });
    if (p === "I") lay.push({ Z: 1000, html: P2.el("Imz", LOOK.mzC, MZ.x, MZ.y) });
    lay.push({ Z: 1000, html: P2.el(`${p}sa`, LOOK.sa, SA.x, SA.y) });
    if (p === "E") lay.push({ Z: 1000, html: svgAt(-300, -400, 700, 900, `<g id="Ecap" opacity="0">${capBody()}</g>` + iArm("EmL", K.blue) + iArm("EmR", K.blue)) });
    else lay.push({ Z: 1000, html: svgAt(-300, -400, 700, 900, iArm(`${p}mL`, K.blue) + iArm(`${p}mR`, K.blue)) });
    lay.push({ Z: 985, html: svgAt(-200, 0, 400, 400, lampG(p)) });
    lay.push({ Z: 960, html: svgAt(-420, 180, 840, 420, kitTable(o.day) + "") });
    lay.push({ Z: 950, html: svgAt(-420, -300, 900, 900, iArm(`${p}sL`, K.red) + iArm(`${p}sR`, K.red)) });
    return lay;
  }

  /* ================= B: the waiting room ================= */
  const QX = [-318, -222, -126, -30, 66, 162], QL = ["q1", "q2", "q3", "q4", "q5", "q6"], QS = [0.62, 0.6, 0.64, 0.6, 0.62, 0.61], MB = 272, BY = 214;
  const shopFloor = (c1, c2) => rect(-900, 120, 1800, 900, c1) + Array.from({ length: 17 }, (_, i) => line(`M${-100 + (i - 8) * 60} 120 L${-100 + (i - 8) * 260} 900`, c2, 4)).join("") + line("M-900 120 H900", INK, 6);
  function roomB() {
    let s = rect(-900, -900, 1800, 1500, K.pink) + dots(-460, -120, 920, 230, "#E58A84", 1) + dots(-460, -560, 920, 140, "#E58A84", 0);
    s += ir(60, -330, 120, 160, K.paper, 4) + ip("M78 -190 V-240 Q120 -330 162 -240 V-190Z", K.blue) + ir(200, -300, 90, 120, K.paper, 4) + ic(245, -240, 28, K.red);
    return s;
  }
  const capTag = (i) => `<g id="num${i}" opacity="0">${ic(0, 0, 25, K.yel)}${txt(0, 12, 34, INK, i + 1)}</g>`;

  /* ================= C: the father with three sons ================= */
  const CD = { x: 36, y: 340, s: 0.96 }, CS = [{ x: 136, y: 352, s: 0.66 }, { x: 200, y: 362, s: 0.52 }, { x: 252, y: 370, s: 0.4 }], CM = { x: -166, y: 372, s: 1.0 };
  function roomC() {
    let s = rect(-900, -900, 1800, 1500, K.sky) + dots(-400, -60, 820, 200, "#5FB0CC", 1) + dots(-400, -560, 820, 140, "#5FB0CC", 0);
    s += ir(-40, -300, 260, 560, K.paper, 4) + ir(-18, -278, 216, 540, "#FFF3B0", 2) + ip("M-18 262 V60 L60 -20 L130 60 V262Z", K.or);
    s += `<g>${ir(-62, -278, 44, 552, K.red, 3)}</g>` + il("M90 -340 V-316", 5) + `<g id="bellC">${ip("M66 -286 q4 -34 24 -34 q20 0 24 34z", K.yel)}${ic(90, -284, 5, INK)}</g>`;
    return s;
  }

  /* ================= D: the barber goes to lunch ================= */
  const DB = { x: 130, y: 380, s: 1.0 }, DM = { x: -168, y: 404, s: 1.02 };
  function frontD() {
    let s = rect(-900, -900, 1800, 1300, K.or) + dots(-400, 60, 820, 240, "#D9742A", 1) + dots(-400, -560, 820, 150, "#D9742A", 0);
    for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) if ((i * 3 + j * 5) % 7 === 0) s += ir(-330 + i * 130 + (j % 2) * 40, -380 + j * 78, 60, 24, "#F6A45E", 3);
    s += ir(-132, -262, 250, 560, K.paper, 4) + ir(-112, -242, 210, 540, K.tealD, 3) + ir(-92, -222, 170, 330, "#FFF3B0", 3) + ir(-92, 130, 170, 140, K.teal, 3) + ic(76, 118, 10, K.yel);
    s += clockG("Dck", 210, -300, 50);
    return s + rect(-900, 298, 1800, 900, "#D9C7C2") + line("M-900 298 H900", INK, 6) + dots(-400, 320, 820, 160, "#BFA9A4", 0);
  }
  const signD = () => `<g id="Dsg">${il("M-60 -214 L-10 -262 L40 -214", 4)}${ir(-124, -214, 228, 112, "#FFFFFF", 8)}${txt(-10, -170, 38, K.red, "DOLAZIM")}${txt(-10, -124, 38, K.red, "ODMAH")}</g>`;
  const bagG = () => `<g id="Dbag">${ip("M-38 0 H38 L43 78 H-43Z", "#D8B07A")}${il("M-15 0 q0 -24 15 -24 q15 0 15 24", 5)}${txt(0, 48, 21, INK, "BUREK")}</g>`;

  /* ================= F: closed ================= */
  const FM = { x: 40, y: 378, s: 0.99 };
  function frontF() {
    let s = rect(-900, -900, 1800, 1300, K.vio) + dots(-460, 20, 920, 280, "#5F4F97", 1) + dots(-460, -560, 920, 150, "#5F4F97", 0);
    s += ir(-230, -326, 460, 636, K.paper, 4) + ir(-210, -306, 420, 616, "#4A3D7A", 2);
    return s;
  }
  const shutterF = () => `<clipPath id="shF"><rect x="-210" y="-306" width="420" height="608"/></clipPath><g clip-path="url(#shF)"><g id="Fsh">${Array.from({ length: 20 }, (_, i) => ir(-214, -306 + i * 31, 428, 31, i % 2 ? "#AEB6BC" : "#C9CED3")).join("")}${ir(-172, -292, 344, 84, K.red, 10)}${txt(0, -234, 46, "#FFFFFF", "ZATVORENO")}</g></g>`;
  const paveF = () => rect(-900, 302, 1800, 900, "#8E7FC4") + line("M-900 302 H900", INK, 6) + dots(-460, 326, 920, 160, "#7566AE", 0);
  const snowF = () => Array.from({ length: 26 }, (_, i) => `<circle id="sn${i}" cx="0" cy="0" r="${4 + (i % 3) * 2}" fill="#FFFFFF"/>`).join("");

  /* ================= H: ten o'clock, his turn ================= */
  const DY = 440, SIT = 70, TOP = DY - 432, HX = 74, HY = 252, HS = 1.16;
  function roomH() {
    let s = rect(-900, -900, 1800, 1300, K.pink) + dots(-460, -40, 920, 240, "#E58A84", 1) + dots(-460, -560, 920, 140, "#E58A84", 0);
    s += ir(-330, -330, 250, 130, INK, 14) + txt(-205, -274, 44, K.yel, "KOD") + txt(-205, -224, 44, K.yel, "KEMALA") + clockG("Hck", 262, -408, 54);
    // the empty bench
    s += ir(-352, 92, 170, 22, WOOD, 6) + ir(-340, 114, 14, 66, WOODD) + ir(-212, 114, 14, 66, WOODD);
    return s + shopFloor("#E9C08A", "#CFA066");
  }
  const lapH = () => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return ir(x0, 352, 30, 84, "#2B2B33", 12) + ie(x0 + 15 + sx * 4, 440, 21, 10, "#1c1c1c"); }).join("");
  const shiftH = (s) => `<g transform="translate(0 -200)">${s}</g>`;
  /* the film-1 chair + cape, with an ink line around them (the group filter) */
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${ip("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3", 'style="stroke-width:3"')}${circ(-9, 24, 12, "none", `stroke="${INK}" stroke-width="11"`)}${circ(-9, 24, 12, "none", `stroke="${K.red}" stroke-width="6"`)}</g><g id="${id}B">${ip("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC", 'style="stroke-width:3"')}${circ(9, 24, 12, "none", `stroke="${INK}" stroke-width="11"`)}${circ(9, 24, 12, "none", `stroke="${K.red}" stroke-width="6"`)}</g></g>`;

  function buildPanels() {
    panel("A", kitchen("A"));
    panel("E", kitchen("E"));
    panel("I", kitchen("I", { day: 1 }));
    panel("B", [
      { Z: 1300, html: svgAt(-900, -900, 1800, 1200, roomB()) }, { Z: 1080, html: svgAt(-900, 100, 1800, 900, shopFloor("#E9C08A", "#CFA066")) },
      { Z: 1000, html: QX.map((x, i) => P2.el(`bq${i}`, LOOK[QL[i]], x, BY)).join("") + P2.el("Bmz", LOOK.mz, MB, BY + 6) },
      { Z: 990, html: svgAt(-400, -300, 800, 600, QX.map((_, i) => capTag(i)).join("")) },
    ]);
    panel("C", [
      { Z: 1300, html: svgAt(-900, -900, 1800, 1200, roomC()) }, { Z: 1080, html: svgAt(-900, 100, 1800, 900, `<g transform="translate(0 120)">${shopFloor("#E9C08A", "#CFA066")}</g>`) },
      { Z: 1000, html: P2.el("Cd", LOOK.dad, CD.x, CD.y) + CS.map((q, i) => P2.el(`Cs${i}`, LOOK.son, q.x, q.y)).join("") },
      { Z: 960, html: P2.el("Cm", LOOK.mz, CM.x, CM.y) },
    ]);
    panel("D", [
      { Z: 1200, html: svgAt(-900, -900, 1800, 2100, frontD()) }, { Z: 1190, html: svgAt(-200, -300, 400, 300, signD()) },
      { Z: 1010, html: P2.el("Db", LOOK.keC, DB.x, DB.y) + svgAt(-300, -300, 900, 900, iArm("DbL", K.or, S.b) + bagG() + iArm("DbR", K.or, S.b)) },
      { Z: 970, html: P2.el("Dm", LOOK.mz, DM.x, DM.y) + svgAt(-400, -300, 800, 900, iArm("DmL", K.blue) + iArm("DmR", K.blue)) },
    ]);
    panel("F", [
      { Z: 1200, html: svgAt(-900, -900, 1800, 1300, frontF()) }, { Z: 1195, html: svgAt(-260, -300, 520, 640, shutterF()) }, { Z: 1190, html: svgAt(-900, 290, 1800, 1000, paveF()) },
      { Z: 1000, html: P2.el("Fm", LOOK.mz, FM.x, FM.y) + svgAt(-300, -300, 700, 900, iArm("FmL", K.blue) + iArm("FmR", K.blue)) },
      { Z: 950, html: svgAt(-400, -460, 800, 920, snowF()) },
    ]);
    panel("H", [
      { Z: 1250, html: svgAt(-900, -900, 1800, 2000, roomH()) },
      { Z: 1000, html: P2.el("Hk", LOOK.ke, HX, HY) },
      { Z: 1000, html: svgAt(-400, -100, 800, 600, `<g filter="url(#inkg)">${shiftH(chairBack())}</g>`) },
      { Z: 1000, html: P2.el("HmS", LOOK.mzS, 0, DY) + P2.el("HmC", LOOK.mzC, 0, DY) },
      { Z: 1000, html: svgAt(-400, -100, 800, 700, `<g filter="url(#inkg)">${shiftH(chairFront())}</g>` + lapH() + `<g id="Hcp" filter="url(#inkg)">${cape()}</g>`) },
      { Z: 990, html: svgAt(-500, -500, 1000, 1000, iArm("HkR", "#F4F1EA", S.b, 30) + iArm("HkL", "#F4F1EA", S.b, 30) + scissG("Hsc") + `<g id="Hfs">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5, `stroke="${INK}" stroke-width="3"`)).join("")}</g>` + Array.from({ length: 16 }, (_, i) => `<path id="hh${i}" d="M-13 0 q13 -12 26 0" stroke="${DK}" stroke-width="8" fill="none" stroke-linecap="round" opacity="0"/>`).join("")) },
    ]);
    /* what jumps out of the frames: the sound words */
    over.innerHTML = svgAt(-400, -600, 1600, 3900, `<g id="wK1">${burst(0, 0, 74, "KLIK!", 46)}</g><g id="wK2">${burst(0, 0, 74, "KLIK!", 46)}</g><g id="wS">${burst(0, 0, 128, "ŠIC!", 84)}</g><g id="wB">${burst(0, 0, 96, "BOING!", 54, "#FFFFFF")}</g>`);
  }

  /* ================= the poses: one function per panel, pure functions of t ================= */
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const DM3 = Math.PI * 2;
  const beamAt = (p, on, t) => { setA(`${p}beam`, "opacity", on > 0.02 ? 1 : 0); setA(`${p}beam`, "transform", `translate(${LAMP.hx} ${LAMP.hy}) scale(${Math.max(0.01, on).toFixed(3)}) translate(${-LAMP.hx} ${-LAMP.hy})`); const b = byId(`${p}lamp`).querySelector(".bulb"), v = on > 0.02 ? "#FFF6C8" : "#8E979D"; if (b.getAttribute("fill") !== v) b.setAttribute("fill", v); void t; };
  /* Sanela: one hand on the lamp, the other on the hip or pointing */
  function sanela(p, t, st, o = {}) {
    const s = Object.assign({ noL: 1, noR: 1, mood: "stern", look: 6, faceX: 5, bob: 1.3 * fl(t, 2.2), head: 2 + 1.3 * fl(t, 1.6), blink: blink(t, 0.9) }, st);
    P2.pose(byId(`${p}sa`), s);
    const X = SA.x, Y = SA.y, A = shoulder(X, Y, 1, s, 0), B = shoulder(X, Y, 1, s, 1);
    arm(`${p}sL`, A, o.hl || [X - 56, Y - 128], 0, { need: 132, palm: o.pl });
    arm(`${p}sR`, B, o.hr || [LAMP.hx - 26, LAMP.hy + 2], 1, { need: 132, palm: o.pr, point: o.point });
  }
  function poseA(t) {
    const on = E(c.lamp, c.lamp + 0.07, t, eo), sp1 = t < LE("s1"), clk = t >= c.clk - 0.02;
    beamAt("A", on, t);
    setA("Alamp", "transform", `rotate(${f1(3 * spring(t, c.lamp, 34, 7))} ${LAMP.bx} ${LAMP.by})`);
    poseClock("Ack", 150, -318, 1080 - 300 * (inW(t, c.clk, c.clk + 0.8) ? 1 - E(c.clk + 0.12, c.clk + 0.74, t) : 0));   // five hours run by: 13:00 -> 18:00
    sanela("A", t, { mood: sp1 ? "angry" : clk ? "dead" : "stern", bob: 1.3 * fl(t, 2.2) + 5 * spring(t, 0.1, 24, 5), head: sp1 ? 4 + 2 * fl(t, 13) : 3, lookY: clk ? -4 : 0 });
    const k = E(0, 0.12, t), sq = t < c.him + 0.1;
    const m = { noL: 1, noR: 1, mood: t < LS("m1") ? "fear" : t < c.clk ? "innocent" : "grin", look: t < c.clk ? -6 : 5, lookY: t < c.clk ? 0 : -6, faceX: -4, wide: 1 + 0.2 * k * (sq ? 1 : 0), pupS: sq ? 0.6 : 0.85, head: 0.8 * fl(t, sq ? 24 : 2) + (clk ? 5 * spring(t, c.clk, 16, 5) : 0), bob: 1.1 * fl(t, 1.9) + 6 * spring(t, 0.03, 22, 6), sweat: ((t + 0.25) / 1.15) % 1, blink: 0 };
    P2.pose(byId("Amz"), m);
    const A = shoulder(MZ.x, MZ.y, 1, m, 0), B = shoulder(MZ.x, MZ.y, 1, m, 1), q = E(c.him + 0.2, c.him + 0.4, t) * (1 - E(c.clk, c.clk + 0.2, t));
    /* both hands on the table; on "frizera" one pulls the cap down */
    arm("AmL", A, [MZ.x - 62, 216], 0, { need: 130 }); arm("AmR", B, L2([MZ.x + 62, 216], [MZ.x + 70, MZ.y - 340 + 3 * fl(t, 20)], q), 1, { need: 168, palm: q > 0.5 });
    const u = t * 2.1 + 3.3; setA("fly", "transform", `translate(${f1(106 + 40 * Math.cos(u) + 12 * fl(t, 9))} ${f1(196 + 14 * Math.sin(u * 2) + 5 * fl(t, 13))})`);
  }
  function poseE(t) {
    const off = t >= c.capOff, g = E(c.grab, c.grab + 0.2, t, eo), up = E(c.capOff, c.capOff + 0.26, t, eo), late = t >= c.pE2 - 0.3;
    beamAt("E", 1, t);
    poseClock("Eck", 150, -318, 1083 + t / 60);
    const sh = t >= c.capOff + 0.2 && t < LE("s4");
    sanela("E", t, { mood: t < c.capOff ? "stern" : t < LS("s4") - 0.05 ? "fear" : late ? "flat" : "shock", wide: off && t < c.pF ? 1.25 : 1, pupS: off && t < c.pF ? 0.6 : 1, lookY: off && !late ? -3 : 0, head: sh ? 2 * fl(t, 14) : 3, bob: 1.2 * fl(t, 2.2) + 7 * spring(t, c.capOff + 0.08, 22, 5), blink: 0 },
      t < c.mstop + 0.3 ? { hr: [SA.x + 96, 96], point: 1 } : late ? { hr: L2([SA.x + 60, 190], [SA.x + 108, 176], E(LS("s5") - 0.1, LS("s5") + 0.14, t)), pr: 1 } : {});
    const w = t < c.grab ? 1 : 0, m = { noL: 1, noR: 1, mood: off ? (late ? "sad" : "innocent") : "fear", look: off ? (t < c.capOff + 0.9 ? 0 : -6) : t < c.mstop ? -6 : 6 * Math.sign(fl(t, 7)), lookY: 0, faceX: off ? 0 : -3, wide: off ? 1 : 1.2, pupS: off ? 0.9 : 0.6, head: 0.7 * fl(t, 22) * w, bob: fl(t, 1.9), sweat: off ? 0 : ((t - c.pE) / 1.05) % 1, blink: off && inW(t, c.capOff + 0.5, c.capOff + 0.6) ? 1 : 0, headY: off ? -6 * spring(t, c.capOff, 26, 5) : 0 };
    P2.pose(byId("Emz"), Object.assign({}, m, { on: !off })); P2.pose(byId("EmzS"), Object.assign({}, m, { on: off }));
    const bo = byId("EmzS").querySelector(".boing"); if (bo) { const s = off ? 1 + 0.55 * Math.exp(-(t - c.capOff) * 4.2) * Math.cos((t - c.capOff) * 19) : 1, sx = off ? 1 - 0.26 * Math.exp(-(t - c.capOff) * 4.2) * Math.cos((t - c.capOff) * 19) : 1; bo.setAttribute("transform", `translate(80 96) scale(${sx.toFixed(3)} ${s.toFixed(3)}) translate(-80 -96)`); }
    const A = shoulder(MZ.x, MZ.y, 1, m, 0), B = shoulder(MZ.x, MZ.y, 1, m, 1);
    /* the right hand takes the cap off and lets it hang beside him */
    const H0 = [MZ.x + 62, 216], H1 = [MZ.x + 66, MZ.y - 344], H2 = [MZ.x + 104, MZ.y - 356], H3 = [MZ.x + 84, 150], dn = E(c.capOff + 0.7, c.capOff + 1.05, t);
    let H = t < c.capOff ? L2(H0, H1, g) : L2(L2(H1, H2, up), H3, dn);
    arm("EmL", A, [MZ.x - 62, 216], 0, { need: 130 }); arm("EmR", B, H, 1, { need: lerp(176, 150, dn), elbow: dn > 0.5 ? [MZ.x + 66, 214] : null });
    setA("Ecap", "opacity", off ? 1 : 0); setA("Ecap", "transform", `translate(${f1(H[0] + 8)} ${f1(H[1] - 10 + 40 * dn)}) rotate(${f1(lerp(24, 168, dn) + 8 * fl(t, 2.2))}) scale(0.8)`);
  }
  function poseI(t) {
    const en = E(c.enter, c.enter + 0.42, t, eo), on = E(c.lamp2, c.lamp2 + 0.07, t, eo), sit = E(c.sjedi + 0.12, c.sjedi + 0.36, t), w = en < 1 ? fl(t, 18) : 0;
    beamAt("I", on, t);
    setA("Ilamp", "transform", `rotate(${f1(3 * spring(t, c.lamp2, 34, 7))} ${LAMP.bx} ${LAMP.by})`);
    poseClock("Ick", 150, -318, 634 + t / 60);
    const s7 = LS("s7"), clk = inW(t, c.clk2, s7 - 0.06), sus = t >= s7 - 0.06;
    const hr = t < c.lamp2 - 0.2 ? [SA.x + 58, 196] : L2([SA.x + 58, 196], [LAMP.hx - 26, LAMP.hy + 2], E(c.lamp2 - 0.2, c.lamp2 - 0.02, t)), pt = t >= c.sjedi;
    sanela("I", t, { mood: t < c.clk2 ? "surprised" : clk ? "innocent" : t < c.lamp2 ? "stern" : "menace", look: 6, lookY: clk ? -6 : 0, wide: clk ? 1.2 : 1, head: clk ? 7 : sus ? 3 : 0 }, { hr, hl: pt ? L2([SA.x - 56, SA.y - 128], [SA.x - 64, SA.y - 150], E(c.sjedi, c.sjedi + 0.1, t)) : null });
    const lit = t >= c.lamp2, lu = t >= c.lookUs;
    const m = { noL: 1, noR: 1, x: lerp(250, 0, en), y: lerp(-34, 0, sit), mood: !lit ? (t < LS("m7") - 0.1 ? "cheer" : "smile") : "fear", look: lu ? 0 : -6, faceX: lu ? 0 : -4, wide: lit ? 1.24 : 1, pupS: lit ? 0.58 : 1, bob: 6 * Math.abs(w) + fl(t, 2) + 5 * spring(t, c.lamp2, 24, 6), legL: 14 * w, legR: -14 * w, head: lit ? 0.7 * fl(t, 23) : 2.5 * fl(t, 2.4), sweat: lit ? ((t - c.lamp2) / 1.0) % 1 : 0, blink: lu && inW(t, c.lookUs + 0.22, c.lookUs + 0.3) ? 1 : lit ? 0 : blink(t, 2) };
    P2.pose(byId("Imz"), m);
    const A = shoulder(MZ.x, MZ.y, 1, m, 0), B = shoulder(MZ.x, MZ.y, 1, m, 1), x = MZ.x + m.x, y = m.y, wv = t < c.her2 ? 1 - E(c.clk2 + 0.1, c.clk2 + 0.3, t) : 0, sup = E(c.lamp2 + 0.02, c.lamp2 + 0.16, t) * (1 - E(c.sjedi + 0.2, c.sjedi + 0.4, t));
    arm("ImL", A, L2([x - 62, 220 + y], [x - 92, 52 + y], sup), 0, { need: 140, palm: sup > 0.5 });
    arm("ImR", B, L2(L2([x + 62, 220 + y], [x + 84 + 8 * fl(t, 15), 24 + y], wv), [x + 96, 52 + y], sup), 1, { need: 140, palm: wv > 0.5 || sup > 0.5 });
  }
  function poseB(t) {
    QL.forEach((_, i) => { const mo = ["bored", "flat", "dead", "bored", "closed", "flat"][i], on = c.panB + i * (c.panB2 - c.panB - 0.2) / 6; const hop = spring(t, on, 20, 6);
      P2.pose(byId(`bq${i}`), { s: QS[i], mood: mo, look: [5, 0, -5, 3, 0, -4][i], bob: 1.2 * fl(t, 1.7, i) + 10 * hop, head: 2 * fl(t, 1.3, i * 2) + (i === 4 ? 10 : 0), blink: i === 4 ? 0 : blink(t, i * 0.6), armL: 4, armR: -4 });
      const k = t < on ? 0 : backO(clamp((t - on) / 0.16), 2); setA(`num${i}`, "opacity", k > 0 ? 1 : 0); setA(`num${i}`, "transform", `translate(${QX[i]} ${f1(BY - 432 * QS[i] - 34 + 2 * fl(t, 3, i))}) scale(${Math.max(0.01, k).toFixed(3)})`); });
    const se = E(c.panB2 - 0.3, c.panB2 - 0.1, t);
    P2.pose(byId("Bmz"), { s: 0.66, mood: se > 0.5 ? "sad" : "smile", look: -6, faceX: -4, head: -3 * se + fl(t, 2), bob: 1.2 * fl(t, 2), sweat: clamp((t - c.panB2 + 0.2) / 0.8), armL: 4, armR: -4 });
  }
  function poseC(t) {
    setA("bellC", "transform", `rotate(${f1(26 * Math.exp(-Math.max(0, t - c.dad) * 2.4) * fl(t, 30))} 90 -316)`);
    const kd = E(c.dad - 0.1, c.dad + 0.28, t, eo), wd = kd < 1 ? fl(t, 18) : 0;
    P2.pose(byId("Cd"), { on: t >= c.dad - 0.12, s: CD.s, x: lerp(50, 0, kd), y: lerp(-40, 0, kd), mood: "cheer", legL: 12 * wd, legR: -12 * wd, bob: 5 * Math.abs(wd) + 1.4 * fl(t, 2.1), head: 2 * fl(t, 2), armL: 6, armR: -6 });
    [c.son1, c.son2, c.son3].forEach((a, i) => { const k = t < a ? 0 : clamp((t - a) / 0.22), j = Math.sin(Math.PI * k); P2.pose(byId(`Cs${i}`), { on: t >= a, s: CS[i].s, x: lerp(-60, 0, eo(k)), y: -46 * j, mood: ["grin", "cheer", "smirk"][i], bob: 6 * Math.abs(fl(t, 6 + i, i)) * (k >= 1 ? 1 : 0), head: 5 * fl(t, 4 + i), look: -4, armL: 10 + 8 * fl(t, 7, i), armR: -10 - 8 * fl(t, 7, i) }); });
    const f = E(c.son1, c.son1 + 0.2, t), n = [c.son1, c.son2, c.son3].filter((a) => t >= a).length;
    P2.pose(byId("Cm"), { s: CM.s, mood: f > 0.3 ? "fearD" : t < c.dad ? "flat" : "innocent", look: 6, lookY: n, faceX: 5, wide: 1 + 0.07 * n * f, pupS: lerp(1, 0.6, f), head: 3 + 0.6 * fl(t, 20) * f, bob: 1.2 * fl(t, 2) + 5 * spring(t, c.son1, 20, 5), sweat: clamp((t - c.son2) / 0.8), armL: 4, armR: -4 });
  }
  function poseD(t) {
    const g = E(c.gone - 0.05, c.gone + 0.9, t, lin), w = g > 0 ? fl(t, 11) : 0, b = { noL: 1, noR: 1, s: 1, x: lerp(0, 190, g), mood: "cheer", look: 5, faceX: 5, legL: 15 * w, legR: -15 * w, bob: 5 * Math.abs(w) + 1.3 * fl(t, 2.4), head: 3 * fl(t, 3) };
    P2.pose(byId("Db"), b);
    const A = shoulder(DB.x, DB.y, 1, b, 0), B = shoulder(DB.x, DB.y, 1, b, 1), x = DB.x + b.x, BG = [x + 66, 214 + 3 * fl(t, 3)];
    const lift = 1 - E(c.sign + 0.34, c.sign + 0.6, t);
    arm("DbL", A, L2([x - 62, 236], [x - 70, 6], lift * E(c.sign - 0.1, c.sign + 0.1, t)), 0, { need: 136 }); arm("DbR", B, BG, 1, { need: 136 });
    setA("Dbag", "transform", `translate(${f1(BG[0])} ${f1(BG[1] + 14)}) rotate(${f1(6 * fl(t, 5) * (g > 0 ? 1 : 0.4))})`);
    const k = t < c.sign ? 0 : backO(clamp((t - c.sign) / 0.18), 1.8); setA("Dsg", "opacity", k > 0 ? 1 : 0); setA("Dsg", "transform", `rotate(${f1(10 * spring(t, c.sign + 0.1, 12, 2.4))} -10 -262) translate(-10 -262) scale(${Math.max(0.01, k).toFixed(3)}) translate(10 262)`);
    poseClock("Dck", 210, -300, 900 + 95 * E(c.sign + 0.2, c.pE - 0.1, t, lin));
    const up = E(c.sign + 0.1, c.sign + 0.3, t), m = { noL: 1, noR: 1, s: DM.s, mood: up > 0.4 ? "fearD" : "innocent", look: 6, faceX: 5, wide: 1 + 0.2 * up, pupS: lerp(1, 0.65, up), head: 3 + fl(t, 2), bob: 1.3 * fl(t, 2.1) + 4 * spring(t, c.sign, 20, 5), sweat: up * clamp((t - c.sign - 0.3) / 0.9) };
    P2.pose(byId("Dm"), m);
    const MA = shoulder(DM.x, DM.y, DM.s, m, 0), MB2 = shoulder(DM.x, DM.y, DM.s, m, 1);
    arm("DmL", MA, [DM.x - 60, 262], 0, { need: 134 }); arm("DmR", MB2, L2([DM.x + 62, 262], [DM.x + 106, 64 + 5 * fl(t, 9)], up), 1, { need: 138, palm: up > 0.5 });
  }
  function poseF(t) {
    const dn = E(c.shutF - 0.34, c.shutF, t, ei), y = -620 * (1 - dn) + (t > c.shutF ? -14 * Math.abs(spring(t, c.shutF, 26, 7)) : 0); setA("Fsh", "transform", `translate(0 ${f1(y)})`);
    const m = { noL: 1, noR: 1, s: FM.s, mood: dn < 0.9 ? "innocent" : "sad", look: dn < 0.9 ? -2 : 0, lookY: dn < 0.9 ? -6 : 0, head: dn < 0.9 ? -3 : 4, bob: 1.2 * fl(t, 2) - 3 * spring(t, c.shutF, 22, 6), blink: inW(t, c.shutF + 0.22, c.shutF + 0.3) ? 1 : 0 };
    P2.pose(byId("Fm"), m); const A = shoulder(FM.x, FM.y, FM.s, m, 0), B = shoulder(FM.x, FM.y, FM.s, m, 1), s = E(c.shutF + 0.08, c.shutF + 0.24, t);
    arm("FmL", A, L2([FM.x - 60, 230], [FM.x - 102, 150], s), 0, { need: 136, palm: s > 0.5 }); arm("FmR", B, L2([FM.x + 60, 230], [FM.x + 102, 150], s), 1, { need: 136, palm: s > 0.5 });
    for (let i = 0; i < 26; i++) { const u = ((t * (0.16 + (i % 5) * 0.03) + i * 0.137) % 1); setA(`sn${i}`, "cx", f1(-370 + (i * 197) % 740 + 16 * fl(t, 1.4, i))); setA(`sn${i}`, "cy", f1(-460 + 900 * u)); }
  }
  function poseH(t) {
    const done = E(c.cutH2 - 0.04, c.cutH2, t, lin) >= 1, cut = inW(t, c.cutH - 0.04, c.cutH2);
    poseClock("Hck", 262, -408, 600 + 25 * E(c.cutH + 0.06, c.cutH2, t, lin));
    const r = { s: HS, noL: 1, noR: 1, mood: t < LE("k1") ? "smile" : cut ? "flat" : "cheer", look: t < LE("k1") ? -3 : 0, lookY: 5, bob: 1.3 * fl(t, 2) + (cut ? 4 * Math.abs(fl(t, 22)) : 0), head: cut ? 4 * fl(t, 19) : 2 * fl(t, 2), blink: 0 };
    P2.pose(byId("Hk"), r);
    const SL = shoulder(HX, HY, HS, r, 0), SR = shoulder(HX, HY, HS, r, 1), z = cut ? 1 : 0;
    const H = done ? [-104, 60 + 4 * fl(t, 3)] : [lerp(-84, 20, z * (0.5 + 0.5 * fl(t, 13))), lerp(50, 4, z * Math.abs(fl(t, 13)))], hr = done ? -30 : lerp(50, 120, z * (0.5 + 0.5 * fl(t, 13))), sn = cut ? Math.max(0, fl(t, 30)) : 0.5;
    setA("HscA", "transform", `rotate(${f1(-16 * sn)})`); setA("HscB", "transform", `rotate(${f1(16 * sn)})`); setA("Hsc", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)}) translate(0 -18)`); setA("Hfs", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)})`);
    arm("HkL", SL, H, 0, { need: 190, sleeve: 0.4 }); arm("HkR", SR, done ? [150, 84] : [118, 150], 1, { need: 190, sleeve: 0.4, palm: done });
    const d = { sit: SIT, noL: 1, noR: 1, mood: done ? "cheer" : cut ? "closed" : "smile", look: 0, head: cut ? 2 * fl(t, 17) : 1.4 * fl(t, 2.2), bob: fl(t, 2) + (done ? 6 * spring(t, c.cutH2, 20, 5) : 0), blink: 0 };
    P2.pose(byId("HmS"), Object.assign({}, d, { on: !done })); P2.pose(byId("HmC"), Object.assign({}, d, { on: done }));
    for (let i = 0; i < 16; i++) { const a = c.cutH + (i % 8) * 0.075 + (i > 7 ? 0.04 : 0), u = (t - a) / 0.62, on = u > 0 && u < 1, dir = (i * 2.4) % DM3; setA(`hh${i}`, "opacity", on ? 1 : 0); if (on) setA(`hh${i}`, "transform", `translate(${f1((i % 2 ? 1 : -1) * (40 + 150 * u * (0.5 + 0.5 * Math.abs(Math.sin(dir)))))} ${f1(60 - 150 * u + 420 * u * u)}) rotate(${f1(i * 47 + 420 * u)}) scale(1.2)`); }
    setA("Hcp", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
  }
  const POSE = { A: poseA, B: poseB, C: poseC, D: poseD, E: poseE, F: poseF, H: poseH, I: poseI };
  /* the sound words */
  function poseWords(t) {
    const w = (id, t0, d, x, y, r) => { const k = t < t0 || t > t0 + d ? 0 : backO(clamp((t - t0) / 0.14), 2.2) * (1 - E(t0 + d - 0.1, t0 + d, t, ei)); setA(id, "opacity", k > 0.02 ? 1 : 0); setA(id, "transform", `translate(${x} ${y}) rotate(${f1(r + 2 * fl(t, 30) * Math.exp(-Math.max(0, t - t0) * 6))}) scale(${Math.max(0.01, k).toFixed(3)})`); };
    w("wK1", c.lamp - 0.2, 1.0, PN.A.x - 34, PN.A.y + 196 + PN.A.oy, -8); w("wK2", c.lamp2, 0.75, PN.I.x - 30, PN.I.y + 196 + PN.I.oy, -8); w("wB", c.capOff + 0.02, 0.8, PN.E.x - 62, PN.E.y - 252 + PN.E.oy, -7); w("wS", c.cutH2 - 0.16, 0.42, PN.H.x + 6, PN.H.y + 130 + PN.H.oy, 6);
  }

  /* ================= the page camera: at(panel, local x, local y, zoom) ================= */
  const at = (p, x, y, k, r = 0) => cam(PN[p].x + x, PN[p].y + y + (k > 2.6 ? PN[p].oy || 0 : 0), k, r);   // a push-in aims at the drawing, a wide shot at the frame
  const SH = {
    a0: at("A", 6, 4, 2.2, -0.6), a0b: at("A", 10, 0, 2.34, 0), a1: at("A", 62, 6, 2.85, 0.6), a1b: at("A", 66, 4, 3.0, 0.4), a2: at("A", 150, -300, 4.7, 2.2), a2b: at("A", 150, -304, 5.3, 2.6),
    b0: at("B", -206, 34, 3.05, -0.8), b1: at("B", 196, 34, 3.05, 0.8),
    c0: at("C", 0, 16, 1.78, 0.5), c1: at("C", 14, 44, 1.88, 0), d0: at("D", 0, -6, 1.76, -0.5), d1: at("D", 0, 4, 1.84, 0),
    e0: at("E", 4, 0, 2.2, 0.5), e1: at("E", 92, 30, 3.2, 0), e1b: at("E", 92, 32, 3.7, 0), e2: at("E", 40, -20, 2.24, 0), e2b: at("E", 20, -10, 2.36, 0),
    f0: at("F", 8, 10, 2.02, -0.5), f1: at("F", 10, 20, 2.16, 0), e3: at("E", -6, 6, 2.3, 0.4), e3b: at("E", -10, 10, 2.44, 0.2),
    h0: at("H", 4, 0, 2.02, 0.5), h1: at("H", 8, 10, 2.2, 0),
    i0: at("I", 4, 0, 2.16, -0.5), i0b: at("I", 8, 0, 2.28, 0), i1: at("I", 150, -304, 4.6, 2), i2: at("I", -6, 4, 2.3, 0), i2b: at("I", 0, 2, 2.46, 0), i3: at("I", 8, 2, 2.34, 0), i3b: at("I", 22, -4, 2.5, 0), i4: at("I", 92, 6, 3.4, 0),
    pg: cam((PAGE.x0 + PAGE.x1) / 2, (PAGE.y0 + PAGE.y1) / 2, 0.52, -1.2), pgb: cam((PAGE.x0 + PAGE.x1) / 2, (PAGE.y0 + PAGE.y1) / 2, 0.545, -0.8),
  };
  let camNow = cam(0, 0, 2);
  /* between panels the camera pulls back a little on the way (you see the gutter and both frames), then lands */
  const fly = (A, B, q) => { const M = mixC(A, B, q), kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z), k = lerp(kA, kB, q) * (1 - 0.2 * Math.sin(Math.PI * q)); M.z = 1000 - 1000 / k; return M; };
  const mk = (A, B, q) => { const M = mixC(A, B, q), kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); M.z = 1000 - 1000 / Math.exp(lerp(Math.log(kA), Math.log(kB), q)); return M; };
  const FLY = [];
  function shot(t) {
    const hold = (A, B, a, b) => mixC(A, B, sm(a, b, t));
    /* [start, end, first framing, last framing, how we get in: "fly" / "push" / "cut", how long] */
    const S = [
      [0, c.him, SH.a0, SH.a0b], [c.him, c.clk, SH.a1, SH.a1b, "push", 0.24], [c.clk, c.pB, SH.a2, SH.a2b, "push", 0.22],
      [c.pB, c.pC, SH.b0, SH.b1, "fly", 0.36], [c.pC, c.pD, SH.c0, SH.c1, "fly", 0.36], [c.pD, c.pE, SH.d0, SH.d1, "fly", 0.36],
      [c.pE, c.mstop + 0.1, SH.e0, SH.e0, "fly", 0.4], [c.mstop + 0.1, c.capOff, SH.e1, SH.e1b, "push", 0.5], [c.capOff, c.pF, SH.e2, SH.e2b, "push", 0.12],
      [c.pF, c.pE2, SH.f0, SH.f1, "fly", 0.34], [c.pE2, c.pH, SH.e3, SH.e3b, "fly", 0.34], [c.pH, c.pI, SH.h0, SH.h1, "fly", 0.4],
      [c.pI, c.clk2, SH.i0, SH.i0b, "fly", 0.36], [c.clk2, c.her2, SH.i1, SH.i1, "push", 0.2], [c.her2, c.lamp2, SH.i2, SH.i2b, "push", 0.22], [c.lamp2, c.lookUs, SH.i3, SH.i3b, "push", 0.12],
      [c.lookUs, c.page, SH.i4, SH.i4, "push", 0.26], [c.page, 1e9, SH.pg, SH.pgb, "push", 0.62],
    ];
    let i = 0; while (i < S.length - 1 && t >= S[i + 1][0]) i++;
    const [a, b, A, B, how, d] = S[i]; let C0;
    if (A === SH.b0) C0 = mixC(A, B, E(c.panB, c.panB2, t, (x) => x * x * (3 - 2 * x)));
    else C0 = hold(A, B, a, Math.min(b, DUR));
    if (how) { const q = e3(clamp((t - a) / d)); if (q < 1) { const P = S[i - 1][3]; C0 = how === "fly" ? fly(P, C0, q) : mk(P, C0, q); } }
    C0 = jolt(jolt(jolt(C0, t, c.lamp, 0.8), t, c.shutF, 1.3), t, c.lamp2, 1.2);
    return { C: t >= c.page ? C0 : drift(C0, t, 0.3) };
  }

  /* ================= the page + the frames ================= */
  let over, pageEl, frames; const PANELS = {};
  function panel(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `pn-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z }; });
    stage.insertBefore(el, frames); PANELS[name] = { el, L, P: PN[name], vis: false };
  }
  let stage;
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter>
      <filter id="ink" x="-60%" y="-30%" width="220%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="inkg" x="-5%" y="-5%" width="110%" height="110%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg><div id="stg" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px"></div>`;
    stage = byId("stg");
    pageEl = document.createElement("div"); pageEl.className = "layer";
    pageEl.innerHTML = svgAt(PAGE.x0 - 1500, PAGE.y0 - 1500, PAGE.x1 - PAGE.x0 + 3000, PAGE.y1 - PAGE.y0 + 3000, rect(PAGE.x0 - 1500, PAGE.y0 - 1500, PAGE.x1 - PAGE.x0 + 3000, PAGE.y1 - PAGE.y0 + 3000, "#F6E7C4") + `<defs><pattern id="pdots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.4" fill="#E9D3A0"/><circle cx="19" cy="19" r="3.4" fill="#E9D3A0"/></pattern></defs>` + rect(PAGE.x0 - 1500, PAGE.y0 - 1500, PAGE.x1 - PAGE.x0 + 3000, PAGE.y1 - PAGE.y0 + 3000, "url(#pdots)"));
    stage.appendChild(pageEl);
    frames = document.createElementNS("http://www.w3.org/2000/svg", "svg"); frames.setAttribute("width", 1080); frames.setAttribute("height", 1920); frames.setAttribute("style", "position:absolute;left:0;top:0;overflow:visible");
    frames.innerHTML = Object.keys(PN).map((n) => `<polygon id="fr-${n}" fill="none" stroke="${INK}" stroke-linejoin="round"/>`).join(""); stage.appendChild(frames);
    over = document.createElement("div"); over.className = "layer"; stage.appendChild(over);
    buildPanels();
  }
  let lastBlur = "", lastCam = null;
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C, k0 = 1000 / (1000 - C0.z); camNow = C0;
    const rt = `rotate(${C0.r.toFixed(3)}deg)`; if (stage.__rt !== rt) { stage.style.transform = rt; stage.__rt = rt; }
    const pt = `translate(${(540 - k0 * C0.x).toFixed(2)}px,${(960 - k0 * C0.y).toFixed(2)}px) scale(${k0.toFixed(5)})`;
    for (const e of [pageEl, over]) if (e.__t !== pt) { e.style.transform = pt; e.__t = pt; }
    for (const n in PANELS) {
      const q = PANELS[n], P = q.P, X = 540 + k0 * (P.x - C0.x), Y = 960 + k0 * (P.y - C0.y), hw = k0 * P.w / 2, hh = k0 * P.h / 2, v = X + hw > -60 && X - hw < 1140 && Y + hh > -60 && Y - hh < 1980, fr = byId(`fr-${n}`);
      if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; fr.style.display = v ? "inline" : "none"; q.vis = v; }
      if (!v) continue;
      const j = P.j, pts = [[X - hw + k0 * j[0], Y - hh + k0 * j[1]], [X + hw + k0 * j[2], Y - hh + k0 * j[3]], [X + hw + k0 * j[4], Y + hh + k0 * j[5]], [X - hw + k0 * j[6], Y + hh + k0 * j[7]]];
      q.el.style.clipPath = `polygon(${pts.map(([a, b]) => `${a.toFixed(1)}px ${b.toFixed(1)}px`).join(",")})`;
      fr.setAttribute("points", pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ")); fr.setAttribute("stroke-width", f1(Math.max(3, 7 * k0)));
      /* the depth inside a panel: local camera = page camera − panel centre. Far out (the whole page) the panels are flat prints */
      const lx = C0.x - P.x, ly = C0.y - P.y - (P.oy || 0), Oy = Y + k0 * (P.oy || 0), flat = clamp((1.5 - k0) / 0.5);
      for (const L of q.L) {
        const kd = 1000 / Math.max(160, L.Z - C0.z), kl = lerp(kd, k0, flat), qx = lerp(1, 0.3, flat), cx = X - k0 * 0, tx = X + (540 + kl * (0 - lx) - X) * qx, ty = Oy + (960 - kl * ly - Oy) * qx; void cx;
        const tr = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${kl.toFixed(5)})`; if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      POSE[n](t);
    }
    poseWords(t); bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const vx = Math.abs(C0.x - p.C.x) * k0, vy = Math.abs(C0.y - p.C.y) * k0, jol = [c.lamp, c.shutF, c.lamp2].some((q) => t >= q && t < q + 0.3) || inW(t, c.capOff, c.capOff + 0.14);
    const bx = !jol && vx > 45 ? Math.min(16, (vx - 45) * 0.12) : 0, by = !jol && vy > 45 ? Math.min(16, (vy - 45) * 0.12) : 0, bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); stage.style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES ================= */
  const hd = (p, x, y) => () => ({ Zl: 1000, x: PN[p].x + x, y: PN[p].y + (PN[p].oy || 0) + y });
  const HEAD = {
    As: hd("A", SA.x, SA.y - 408), Am: hd("A", MZ.x, MZ.y - 444), Bm: hd("B", MB, BY - 432 * 0.66 - 14), Cm: hd("C", CM.x, CM.y - 440), Dm: hd("D", DM.x, DM.y - 446),
    Es: hd("E", SA.x, SA.y - 408), Em: hd("E", MZ.x, MZ.y - 444), Fm: hd("F", FM.x, FM.y - 456), Hk: hd("H", HX, HY - 400 * HS), Is: hd("I", SA.x, SA.y - 408), Im: hd("I", MZ.x, MZ.y - 400),
  };
  const g = 0.07;
  const BUBS = [
    { who: "As", a: 0, b: c.him - 0.01, lines: ["Rekao si", "pola sata!"], at: 0.5 },
    { who: "Am", a: LS("m1") - 0.05, b: c.clk - 0.01, lines: ["Bio sam", "kod frizera."], at: LS("m1") + 0.5 },
    { who: "up", a: c.clk + 0.2, b: c.pB + 0.06, lines: ["Pet sati", "kod frizera?!"], Tp: 1330 },
    { who: "up", a: LS("m2") - 0.05, b: c.pC + 0.02, lines: ["Ispred mene", "šest ljudi."], Tp: 214 },
    { who: "up", a: LS("m3") - 0.05, b: wT("m3", "sa") - 0.04, lines: ["Onda uđe čovjek"], Tp: 214 },
    { who: "up", a: wT("m3", "sa") - 0.04, b: c.pD + 0.02, lines: ["sa tri sina."], Tp: 214 },
    { who: "up", a: LS("m4") - 0.05, b: c.pE + 0.06, lines: ["Onda majstor", "ode na ručak."], Tp: 206 },
    { who: "Es", a: LS("s3") - 0.05, b: c.mstop + 0.2, lines: ["Skini kapu."], at: LE("s3") },
    { who: "Es", a: LS("s4") - 0.05, b: c.pF + 0.04, lines: ["Pa ti se nisi", "ni ošišao!"], at: LS("s4") + 0.6 },
    { who: "up", a: LS("m5") - 0.05, b: c.pE2 + 0.02, lines: ["Nisam došao", "na red."], Tp: 206 },
    { who: "Es", a: LS("s5") - 0.05, b: c.phIn + 0.02, lines: ["Daj taj telefon."], at: LE("s5") },
    { who: "Hk", a: LS("k1") - 0.05, b: c.cutH + 0.04, lines: ["Mirza? Izvoli!"], at: LE("k1") },
    { who: "Im", a: LS("m6") - 0.05, b: c.clk2 + 0.02, lines: ["Evo me!"], at: LE("m6") },
    { who: "Is", a: LS("s7") - 0.05, b: LS("m7") - g, lines: ["Već?!"], at: LE("s7") },
    { who: "Im", a: LS("m7") - 0.05, b: c.lamp2 - 0.01, lines: ["Rekao sam", "pola sata."], at: LE("m7") },
    { who: "Is", a: LS("s8") - 0.05, b: LS("s9") - g, lines: ["Ko se ošiša", "za pola sata?!"], at: LE("s8") },
    { who: "Is", a: LS("s9") - 0.05, b: c.page + 0.04, lines: ["Sjedi."], at: LE("s9"), bot: 420 },
  ];

  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      if (B.who === "up") { B.Tp = B.Tp || 290; B.Bm = B.Tp + H; continue; }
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
    if (B.who === "up") { tx = 640; ty = B.Tp - 78; }
    else { const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); tx = bx + dx * m; ty = B.Bm + dy * m; }
    const hs = B.who === "up" ? null : HEAD[B.who](t), off = !hs || Math.abs(proj(hs.Zl, hs.x, hs.y, C0)[0] - 540) > 640;   // the speaker is out of the picture: no tail
    const d = off ? plainPath(L, B.Tp, R, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }


  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.ke, "#F3A6A0"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
