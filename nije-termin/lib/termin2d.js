/* lib/termin2d.js: "Nije bio termin", the drawn 2.5D world on the kod-njenih engine (jesi-budan lib/budan2d.js: flat matte layers at
   depths, one multiplane camera, people2d figures, centred speech bubbles instead of mouths, whips with a motion blur).
        screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips):
     SHOP   Kenan's shop (jesi-budan's shop): the chair, Kenan beside it (never behind it), the analog wall clock (now with a second
            hand), and on the left a wall piece with the entrance door (glass: day / night). Phases: Tue 14:32 cutting Tarik (hook) ·
            Fri 20:00 Amra walks in dressed up, the cape · that night Kenan alone in his own chair (the bio) · Mon 11:20 cutting Edin.
     AROOM  Amra at home (the dramatic irony): his reply on her phone, hearts, the date dress on a hanger.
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
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const heart = (x, y, s, f) => `<path transform="translate(${f1(x)} ${f1(y)}) scale(${s})" d="M0 6 C-2 2 -10 -2 -10 -8 C-10 -13 -5 -15 0 -10 C5 -15 10 -13 10 -8 C10 -2 2 2 0 6Z" fill="${f}"/>`;
  const INK = "#141414", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOODD = "#5E3E26";
  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"], ln = o.ln || "#A87142";
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="${ln}" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="${ln}" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.28)");
  }
  /* the analog clock (+ a thin red second hand for the "10 seconds") */
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${i * 30} ${x} ${y})"/>`;
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` +
      `<g id="${id}s"><rect x="${f1(x - 1.6 * k)}" y="${f1(y - 86 * k)}" width="${f1(3.2 * k)}" height="${f1(104 * k)}" rx="${f1(1.6 * k)}" fill="#C8343B"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins, secs) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); setA(`${id}s`, "transform", `rotate(${f1((secs || 0) * 6)} ${x} ${y})`); };

  /* ================= the people (Kenan = jesi-budan's 2D Kenan, unchanged; the apron in the shop) ================= */
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    amra: { shirt: "#D9708C", top: "tee", acc2: "#B9566F", hair: "lady", hairC: "#3A2216", skin: S.a, pants: "#5A3F78", browC: "#3A2216", lashes: 1, lipC: "#A8434F", browW: 4.5, belt: false },
    /* Friday: dressed for a date: an emerald dress, done hair (a side part, a lock over the shoulder), gold earrings, red lips, red heels */
    amraD: { shirt: "#1F7A63", top: "dressS", acc2: "#17614F", hair: "lana", hairC: "#3A2216", skin: S.a, pants: S.a, boot: "#C8343B", heels: 1, browC: "#3A2216", lashes: 1, lipC: "#B8323F", earrings: GOLD, browW: 4.5, belt: false },
    tarik: { shirt: "#F4F4F0", top: "shirt", hair: "half", hairC: "#2a1d15", skin: S.c, pants: "#2B2B33", browC: "#2a1d15", belt: false },
    edin: { shirt: "#F4F4F0", top: "shirt", hair: "curly", hairC: "#4A2A18", skin: S.a, pants: "#3A4A5E", browC: "#4A2A18", beard: 1, beardC: "#4A2A18", belt: false },
  };
  LOOK.kenanA = Object.assign({}, LOOK.kenan, { apron: "#2B3036" });
  const CAPE = { tarik: "#2B3A66", amra: "#3A3F47", edin: "#1F6B6B" };   // a different cape for every client

  /* ================= layers + sets ================= */
  const SETS = {};
  let curC = null;
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, on: ly.on }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }
  /* kod-njenih's arm: skin under a sleeve, a round hand */
  const zArm = (id, sl, sk = S.b, w = 30) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 7}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2, sk)}</g></g>`;
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    const ex = (S0[0] + H[0]) / 2 + nx * bend, ey = (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? -0.6;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
  }
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;                     // the client in the chair (kod-njenih geometry)
  const LX = 236, LY = 640;                                      // Kenan beside the chair (never behind it)
  const SCLK = { x: -420, y: -250, r: 76 };                       // the wall clock (on the back wall, Z 1500)
  const DR = { x0: -800, x1: -560, top: 150 };                    // the entrance door in the left wall piece (Z 1000)
  const AW0 = (DR.x0 + DR.x1) / 2;                                // where she stands in the doorway
  const WC = { wall: "#F4E2BE", st: "rgba(255,255,255,.22)", wain: "#2E7A62", wainL: "#3A8A70", trim: "#C99A44" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    s += rect(-150, -440, 300, 520, WC.trim, 30) + rect(-132, -422, 264, 484, "#C6DDE2", 20) + path("M-60 -422 L0 -422 L-132 -100 L-132 -260Z", "rgba(255,255,255,.38)");
    s += rect(-200, 100, 400, 22, WOODD, 8) + [[-180, "#2E7A78", 70], [-130, "#C8343B", 54], [110, GOLD, 80], [150, "#5B7BC0", 62]].map(([x, col, h]) => rect(x, 100 - h, 34, h, col, 9) + rect(x + 8, 90 - h, 18, 12, INK, 4)).join("");
    s += rect(330, -330, 240, 290, INK, 14) + rect(344, -316, 212, 262, "#FBF8F0", 8) + txt(450, -274, 32, INK, "CIJENE");
    [["Šišanje", "12 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].forEach(([a, b], i) => { s += `<text x="360" y="${-218 + i * 54}" font-family="Plus Jakarta Sans" font-weight="700" font-size="25" fill="${INK}">${a}</text><text x="540" y="${-218 + i * 54}" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="${INK}" text-anchor="end">${b}</text>`; });
    s += clockG("sc", SCLK.x, SCLK.y, SCLK.r);
    s += rect(-160, -760, 320, 140, INK, 20) + txt(0, -660, 80, GOLD, Z.shop.sign, 'letter-spacing="8"');
    s += rect(700, -60, 120, 160, "#D8573F", 12) + path("M760 -60 Q720 -180 680 -210 Q760 -190 760 -100 Q780 -220 850 -230 Q800 -150 772 -60Z", "#4E9E54");
    return s;
  }
  /* the left wall piece with the entrance: the street behind the glass (day / night, posed), the frame; the leaf is its own layer
     (in front of her while it is shut) */
  function doorWall() {
    const { x0, x1, top } = DR;
    let s = rect(x0 - 10, top - 10, x1 - x0 + 20, DY - top + 10, "#1F2E50", 0, 'id="street"');
    s += `<g id="streetDay" opacity="0">${rect(x0, top, x1 - x0, DY - top, "#9FD3EA")}${rect(x0, DY - 120, x1 - x0, 120, "#B9B3A6")}</g>`;
    s += `<g id="streetNight">${circ(x0 + 60, top + 90, 10, "#F6E3A8")}${rect(x0 + 56, top + 96, 8, 250, "#141A2E")}${rect(x0, DY - 120, x1 - x0, 120, "#2B3346")}</g>`;
    s += path(`M-1700 -1400 H-500 V${DY} H${x1 + 18} V${top - 18} H${x0 - 18} V${DY} H-1700Z`, WC.wall);
    for (let x = -1690; x < -520; x += 120) if (x + 44 < x0 - 18 || x > x1 + 18) s += rect(x, -1400, 44, 1400 + top - 20, WC.st); else s += rect(x, -1400, 44, 1400 + top - 40, WC.st);
    s += rect(-1700, 180, x0 - 18 + 1700, 460, WC.wain) + rect(x1 + 18, 180, -500 - x1 - 18, 460, WC.wain) + rect(-1700, 164, x0 - 18 + 1700, 24, WC.trim) + rect(x1 + 18, 164, -500 - x1 - 18, 24, WC.trim);
    s += rect(x0 - 22, top - 22, x1 - x0 + 44, 22, WOODD, 4) + rect(x0 - 22, top - 22, 22, DY - top + 22, WOODD) + rect(x1, top - 22, 22, DY - top + 22, WOODD);
    s += rect(-520, -1400, 20, 2040, "rgba(0,0,0,.10)");                                   // the wall piece's edge
    return s;
  }
  const doorLeaf = () => `<g id="leaf">${rect(0, 0, DR.x1 - DR.x0, DY - DR.top, "#7A4A2E", 4)}${rect(26, 30, DR.x1 - DR.x0 - 52, 250, "rgba(198,221,226,.55)", 8)}${rect(26, 310, DR.x1 - DR.x0 - 52, 150, "#8E5A3A", 8)}${rect(DR.x1 - DR.x0 - 40, 270, 14, 60, GOLD, 7)}${txt((DR.x1 - DR.x0) / 2, 170, 26, "#FBF8F0", "OTVORENO", 'id="openTx" letter-spacing="2"')}</g>`;
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31";
  const chairBack = () => rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = () => rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  /* the seated legs (shins in front of the seat): trousers + shoes, or Amra's bare shins + red heels */
  const lap = (id, pants, shoe, heel) => { let g = ""; for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0 + (heel ? 4 : 0), 552, heel ? 22 : 30, 84, pants, 12) + ell(x0 + 15 + sx * 4, 638, heel ? 17 : 21, heel ? 8 : 10, shoe) + (heel ? rect(x0 + 15 + sx * 4 + (sx < 0 ? 8 : -14), 636, 6, 12, shoe, 2) : ""); } return `<g id="${id}" opacity="0">${g}</g>`; };
  /* the cape: one clean drape from the neck, no outlines (Tarik/Edin: the white collar shows; Amra: her neckline + her hair tips over it) */
  function capeG(id, col, collar, tips) {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "rgba(0,0,0,.12)", 5);
    if (collar) s += path(`M-30 ${y + 166} L-4 ${y + 184} L-12 ${y + 196}Z M30 ${y + 166} L4 ${y + 184} L12 ${y + 196}Z`, "#FBFBF8");
    s += `<path d="M-40 ${y + 196} Q0 ${y + 214} 40 ${y + 196} L43 ${y + 206} Q0 ${y + 224} -43 ${y + 206}Z" fill="${GOLD}"/>`;
    if (tips) s += `<g id="tips">${path(`M-72 ${y + 166} L-38 ${y + 166} L-40 ${y + 212} Q-52 ${y + 226} -66 ${y + 214} Q-76 ${y + 196} -72 ${y + 166}Z`, LOOK.amraD.hairC)}${path(`M42 ${y + 166} L72 ${y + 166} Q78 ${y + 200} 68 ${y + 216} Q54 ${y + 226} 44 ${y + 212}Z`, LOOK.amraD.hairC)}</g>`;
    return `<g id="${id}" opacity="0">${s}</g>`;
  }
  const clipG = (id) => `<g id="${id}">${rect(-14, -16, 28, 64, "#2B3036", 10)}${rect(-4, 14, 8, 18, "#C8343B", 4)}<path d="M-16 -14 H16 L13 -30 H-13Z" fill="${CHROME}"/><path d="M-11 -30 v-7 M-5.5 -30 v-7 M0 -30 v-7 M5.5 -30 v-7 M11 -30 v-7" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/></g>`;
  /* the folded cape in his hand before the throw */
  const bundleG = () => `<g id="bund" opacity="0">${rect(-34, -22, 68, 44, CAPE.amra, 12)}${rect(-34, -4, 68, 8, "rgba(0,0,0,.14)", 4)}${rect(-30, -22, 60, 8, GOLD, 4)}</g>`;
  /* the perfume: a soft pink mist + four sparkles around her neck (flat, no glow) */
  const puffG = () => `<g id="puff" opacity="0">${circ(-22, 0, 30, "#F7C9D6", 'opacity=".55"')}${circ(14, -12, 24, "#F7C9D6", 'opacity=".5"')}${circ(28, 14, 20, "#FBE0E8", 'opacity=".6"')}` +
    [[-40, -34], [40, -30], [-8, -48], [50, 20]].map(([x, y]) => `<path d="M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5}Z" fill="#FBF8F0"/>`).join("") + `</g>`;
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: svgAt(-1700, -1400, 1300, 2100, doorWall()) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("tarik", LOOK.tarik, 0, DY) + P2.el("edin", LOOK.edin, 0, DY) + P2.el("amraC", LOOK.amraD, 0, DY) + P2.el("kenC", LOOK.kenanA, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lap("lapT", LOOK.tarik.pants, "#1c1c1c") + lap("lapE", LOOK.edin.pants, "#1c1c1c") + lap("lapA", S.a, "#C8343B", 1) + lap("lapK", LOOK.kenan.pants, "#1c1c1c") +
          capeG("capeT", CAPE.tarik, 1) + capeG("capeE", CAPE.edin, 1) + capeG("capeA", CAPE.amra, 0, 1)) },
      { Z: 1000, html: P2.el("amraW", LOOK.amraD, 0, DY) + svgAt(-1000, 0, 1400, 700, puffG()) },
      { Z: 1000, html: svgAt(DR.x0, DR.top, DR.x1 - DR.x0, DY - DR.top, doorLeaf()) },
      { Z: 1000, html: P2.el("kenS", LOOK.kenanA, LX, LY) + svgAt(-300, -200, 900, 1000, zArm("kcA", LOOK.kenan.shirt, S.b, 30) + clipG("clip") + bundleG()) },
      { Z: 990, html: svgAt(-4000, -3000, 8000, 7000, rect(-4000, -3000, 8000, 7000, "#0E1A3E", 0, 'id="shopNight" opacity="0"')) },
    ]);
  }

  /* ---------------------------------------------------------------- AROOM ---------------------------------------------------------------- */
  const RX = 0, RY = 640;
  function aroomSet() {
    let wall = rect(-3000, -2000, 6000, 2700, "#EBC9D3");
    for (let x = -2980; x < 3000; x += 140) wall += rect(x, -2000, 60, 2700, "rgba(255,255,255,.14)");
    wall += rect(-3000, 600, 6000, 40, "#D9AEBB");
    wall += rect(-420, -140, 200, 300, "#C99A44", 100) + rect(-404, -124, 168, 268, "#D7E6EA", 86) + path("M-360 -110 L-300 -120 L-400 40 L-404 -20Z", "rgba(255,255,255,.4)");   // the mirror
    /* the rail with the date dress on a hanger (the same emerald dress she wears on Friday) */
    wall += `<g transform="translate(0 210)">` + rect(60, -150, 280, 12, "#8E979D", 6) + line("M200 -144 V-120 Q200 -108 188 -108", "#8E979D", 5) + line("M150 -86 L200 -112 L250 -86", "#8E979D", 6);
    wall += path("M166 -88 Q200 -78 234 -88 L242 -20 L276 150 Q200 168 124 150 L158 -20Z", LOOK.amraD.shirt) + path("M162 -26 Q200 -18 238 -26", "none", `stroke="${GOLD}" stroke-width="5"`) + path("M220 -20 L276 150 Q264 154 250 156 L212 -18Z", "rgba(0,0,0,.08)"); wall += `</g>`;
    wall += rect(-200, -300, 160, 110, "#FBF8F0", 6) + rect(-190, -290, 140, 90, "#9FD3EA", 4) + circ(-90, -260, 14, "#FBE7B8");   // a small picture
    makeSet("aroom", [
      { Z: 1200, html: svgAt(-3000, -2000, 6000, 2700, wall) },
      { Z: 1100, html: svgAt(-4000, 600, 8000, 1200, planks(600, 1800, 640, { tones: ["#D9B48A", "#CFAA80", "#E0BC92", "#C9A276"], ln: "#B48C62" })) },
      { Z: 1000, html: P2.el("amraH", LOOK.amra, RX, RY) + svgAt(-600, -400, 1200, 1100, `<g id="hearts">${[0, 1, 2, 3, 4].map((k) => `<g id="ht${k}" opacity="0">${heart(0, 0, 2.2, k % 2 ? "#E0505F" : "#F07A8C")}</g>`).join("")}</g>`) },
    ]);
  }

  /* ================= SHOP: one frame ================= */
  const PH = (t) => (t < c.aroom ? "hook" : t < c.turn ? "fri" : t < c.day ? "night" : "day");
  function poseShop(t) {
    const ph = PH(t);
    /* the clock: 14:32 · Fri 20:00 (the second hand ticks in the "10 seconds") · 22:40 · 11:20 */
    const base = { hook: 14 * 60 + 32, fri: 20 * 60, night: 22 * 60 + 40, day: 11 * 60 + 20 }[ph], t0 = { hook: 0, fri: c.fri, night: c.turn, day: c.day }[ph];
    /* the second hand: real seconds; in the "10 seconds" it jumps 2 s on each of the five ticks (c.ticks) */
    const nT = ph === "fri" ? (c.ticks || []).filter((x) => t >= x).length : 0;
    const secs = Math.floor(Math.max(0, t - t0)) + 2 * nT + (ph === "hook" ? 17 : 0);
    poseClock("sc", SCLK.x, SCLK.y, base + (t - t0) / 60, secs);
    const night = ph === "fri" || ph === "night";
    setA("street", "fill", night ? "#1F2E50" : "#9FD3EA"); setA("streetDay", "opacity", night ? 0 : 1); setA("streetNight", "opacity", night ? 1 : 0);
    setA("shopNight", "opacity", ph === "night" ? 0.32 : 0);
    /* the door: shut, it swings open on c.door (hinged left, 0.3 s), closes behind her */
    const op = ph === "fri" ? E(c.door, c.door + 0.3, t, eo) * (1 - E(c.walk + 0.75, c.walk + 1.1, t)) : 0;
    setA("leaf", "transform", `translate(${DR.x0} ${DR.top}) scale(${(1 - 0.86 * op).toFixed(3)} 1)`);
    setA("openTx", "opacity", ph === "night" ? 0 : 1);

    /* ---- who sits in the chair ---- */
    const who = ph === "hook" ? "tarik" : ph === "day" ? "edin" : ph === "night" ? "kenC" : t >= c.sitA ? "amraC" : null;
    ["tarik", "edin", "amraC", "kenC"].forEach((id) => { if (id !== who) P2.pose(byId(id), { on: false }); });
    setA("lapT", "opacity", who === "tarik" ? 1 : 0); setA("lapE", "opacity", who === "edin" ? 1 : 0); setA("lapA", "opacity", who === "amraC" ? 1 : 0); setA("lapK", "opacity", who === "kenC" ? 1 : 0);
    setA("capeT", "opacity", who === "tarik" ? 1 : 0); setA("capeE", "opacity", who === "edin" ? 1 : 0);
    const capeY = 0.8 * Math.sin(t * 2);
    ["capeT", "capeE"].forEach((id) => setA(id, "transform", `translate(0 ${f1(capeY)})`));

    /* ---- Kenan (standing, cutting) ---- */
    const kOn = ph !== "night";
    const k = { noL: 1, mood: "flat", look: -6, faceX: -4, lookY: 3, bob: 1.3 * Math.sin(t * 1.9 + 1), head: -2 + 1.4 * Math.sin(t * 1.4), blink: blink(t, 2.1), lean: -3, on: kOn };
    let H = null, clipOn = 1, clipR = -4, bundle = null;
    const stroke = Math.abs(Math.sin(t * 3.2));
    const cut = () => [50 + 4 * stroke, DY - 432 + SIT + 142 - 62 * stroke];   // the blades run up the side of the head, on the hair
    if (ph === "hook") {
      /* eyes on the fade the whole time, he never looks at the phone; a polite smile while he answers */
      if (inW(t, LS("k1") - 0.1, LE("k1") + 0.15)) k.mood = "smile";
      H = cut();
    } else if (ph === "day") {
      H = cut();
      if (inW(t, c.push + 0.25, c.nod + 0.6)) { const g = sm(c.push + 0.25, c.push + 0.45, t) * (1 - sm(c.nod + 0.4, c.nod + 0.6, t)); Object.assign(k, { lookY: lerp(3, 10, g), look: lerp(-6, 2, g), mood: t >= c.nod ? "smirk" : "flat", headY: 3 * Math.sin(Math.PI * clamp((t - c.nod) / 0.35)) }); }   // a glance: the booking came in by itself; a small cool nod
      if (inW(t, c.b2, c.real)) { k.mood = t >= LS("k3") - 0.1 ? "smirk" : "smile"; }   // he answers without looking: cool
      if (t >= c.real) {   // he finally looks: caught (stunned → disappointed with himself), the trimmer stops, then slowly goes on
        const q = E(c.real, c.real + 0.25, t, eo);
        Object.assign(k, { lookY: lerp(3, 10, q), look: lerp(-6, 1, q), mood: t < c.real + 0.4 ? "stunned" : "dead", headY: 4 * q, head: -2 - 2 * q, blink: 0 });
        if (t >= c.cta + 0.6) Object.assign(k, { lookY: 3, look: -6, head: -3 + 1.4 * Math.sin(t * 1.4), blink: blink(t, 2.1) });
        const still = t < c.cta + 0.6;
        H = still ? [lerp(cut()[0], LX - 80, q), lerp(cut()[1], LY - 190, q)] : [82 + 6 * Math.abs(Math.sin(t * 1.6)), DY - 432 + SIT + 140 - 70 * Math.abs(Math.sin(t * 1.6))];
      }
    } else if (ph === "fri") {
      const Fh = [0, DY - 432 + SIT + 170];                       // her neck (the cape's target)
      if (t < c.cape) { H = [LX - 70, LY - 230]; clipOn = 0; bundle = { x: H[0] - 14, y: H[1] + 4, r: -10 }; Object.assign(k, { mood: "smile", look: t >= c.walk ? -7 : -4, lookY: 1 }); }
      else if (t < c.capeOn) { const q = E(c.cape, c.capeOn, t, eo); H = [lerp(LX - 70, Fh[0] + 70, q), lerp(LY - 230, Fh[1] - 30, q)]; clipOn = 0; Object.assign(k, { mood: "smile", look: -7, lookY: 2, lean: -3 - 5 * Math.sin(Math.PI * q) }); }
      else if (t < c.trim) {   // the trimmer up, waiting; brows up (small), a tiny tilt in the "10 seconds"
        const q = E(c.capeOn, c.capeOn + 0.3, t, eo); H = [lerp(Fh[0] + 70, LX - 120, q), lerp(Fh[1] - 30, LY - 236, q)]; clipR = -18;
        Object.assign(k, { mood: t >= c.two ? "innocent" : "smile", look: -6, lookY: 1, head: -2 + (t >= c.two ? 3 * sm(c.two, c.two + 0.4, t) : 0) });
      } else {   // "…samo vrhove": a small nod, then the tips (the trimmer ON her hair ends, viewer-right side)
        const tip = [60 + 3 * stroke, TOP + SIT + 236 + 8 * stroke];   // the blades on her hair ends over the cape
        const q = E(c.trim, c.trim + 0.3, t, eo); H = [lerp(LX - 120, tip[0], q), lerp(LY - 236, tip[1], q)]; clipR = -40;
        Object.assign(k, { mood: inW(t, c.g2, c.turn) ? "happy" : "smile", look: -7, lookY: 5, headY: 3 * Math.sin(Math.PI * clamp((t - c.trim) / 0.35)) });
      }
    }
    if (kOn) {
      P2.pose(byId("kenS"), k);
      const SL = shoulder(LX, LY, 1, k, 0);
      drawArm("kcA", SL, H, 0, { need: 170, down: 1 });
      setA("clip", "opacity", clipOn); setA("clip", "transform", `translate(${f1(H[0] + 6)} ${f1(H[1] - 8)}) rotate(${clipR})`);
      setA("bund", "opacity", bundle ? 1 : 0); if (bundle) setA("bund", "transform", `translate(${f1(bundle.x)} ${f1(bundle.y)}) rotate(${bundle.r})`);
    } else { P2.pose(byId("kenS"), { on: false }); setA("kcA", "opacity", 0); setA("clip", "opacity", 0); setA("bund", "opacity", 0); }

    /* ---- the client ---- */
    if (who === "tarik") {
      const peek = inW(t, c.hearts, c.send + 0.1);   // Tarik sees the hearts on the phone; Kenan doesn't
      P2.pose(byId("tarik"), { sit: SIT, noL: 1, noR: 1, mood: peek ? "surprised" : "flat", look: peek ? 6 : 2, lookY: peek ? 8 : -1, faceX: 2, bob: 1.1 * Math.sin(t * 2), head: 2 + 1.2 * Math.sin(t * 1.3), blink: peek ? 0 : blink(t, 0.4) });
    } else if (who === "edin") {
      const up = t >= c.real + 0.3;
      P2.pose(byId("edin"), { sit: SIT, noL: 1, noR: 1, mood: up ? "innocent" : "bored", look: up ? 6 : 1, lookY: up ? -3 : 0, faceX: 2, bob: 1.1 * Math.sin(t * 2), head: 2 + 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.9) });
    } else if (who === "kenC") {
      const cool = t >= c.save + 0.05;
      P2.pose(byId("kenC"), { sit: SIT, phone: 1, mood: cool ? "smirk" : "flat", look: cool ? 0 : -2, lookY: cool ? 0 : 7, faceY: cool ? 0 : 4, bob: 1.1 * Math.sin(t * 2), head: cool ? 1.5 * Math.sin(Math.PI * clamp((t - c.save) / 0.4)) * 3 : 1 + Math.sin(t * 1.2), blink: blink(t, 1.3) });
    }
    /* ---- Amra: the walk in (dressed up), the sit, the cape, the "10 seconds", the group chat ---- */
    const aw = byId("amraW");
    if (ph === "fri" && t >= c.door && t < c.sitA + 0.2) {
      const u = E(c.walk, c.sitA - 0.05, t, (x) => x), wx = lerp(AW0, -20, u), r = Math.sin((t - c.walk) * 13), walking = t > c.walk && t < c.sitA - 0.05;
      const sitq = E(c.sitA - 0.05, c.sitA + 0.2, t, eo);
      P2.pose(aw, { x: wx - 0, mood: "smile", look: 5, lookY: -1, faceX: 3, bob: walking ? 5 * Math.abs(r) : 1.2 * Math.sin(t * 2), legL: walking ? 18 * r : 0, legR: walking ? -18 * r : 0, armL: walking ? -12 * r : 0, armR: walking ? 12 * r : 0, lean: walking ? -2 : 0, head: 3 + (walking ? 2 * r : 0), sit: SIT * sitq, blink: blink(t, 0.5) });
      const pu = clamp((t - c.puff) / 0.9);
      setA("puff", "opacity", t >= c.puff && pu < 1 ? (Math.sin(Math.PI * pu) * 0.95).toFixed(3) : 0);
      setA("puff", "transform", `translate(${f1(wx + 10 - 40 * pu)} ${f1(DY - 432 + 196 - 30 * pu)}) scale(${(0.6 + 0.7 * pu).toFixed(3)})`);
    } else { P2.pose(aw, { on: false }); setA("puff", "opacity", 0); }
    if (who === "amraC") {
      const a = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: 6, lookY: -2, faceX: 3, bob: 1.0 * Math.sin(t * 2), head: 2, blink: blink(t, 0.7) };
      if (t >= c.capeOn) Object.assign(a, { mood: "stunned", look: 0, lookY: 0, faceX: 0, blink: 0, head: 0 });
      if (t >= c.tick) Object.assign(a, { mood: "flat", look: 6, lookY: -3, faceX: 3, blink: blink(t, 0.7) });
      if (t >= c.two) {   // her face goes through the options: the door → him → … she stays
        if (t < c.two + 0.35) Object.assign(a, { mood: "flat", look: -8, lookY: 0, faceX: -4, head: -3 });
        else if (t < c.two + 0.7) Object.assign(a, { mood: "bored", look: 7, lookY: -4, faceX: 4, head: 2 });
        else Object.assign(a, { mood: "smile", look: 7, lookY: -4, faceX: 4, head: 3 });
      }
      if (t >= c.gc) Object.assign(a, { mood: "flat", look: 1, lookY: 8, faceX: 0, faceY: 3, head: -2, blink: blink(t, 0.7) });
      if (t >= c.g1) Object.assign(a, { mood: "fear", look: 2, lookY: 7, faceY: 3, blink: 0 });
      if (t >= c.g2 + 0.25) Object.assign(a, { mood: "fear", look: 7, lookY: -3, faceX: 4, faceY: 0 });   // she peeks up at him: he's happily cutting
      P2.pose(byId("amraC"), a);
      /* the cape flies from his hand onto her: one move (0.28 s), then it settles */
      const q = E(c.cape, c.capeOn, t, eo), land = t >= c.capeOn ? Math.sin(Math.PI * clamp((t - c.capeOn) / 0.2)) : 0;
      setA("capeA", "opacity", t >= c.cape ? 1 : 0);
      const hx = LX - 70, hy = LY - 230, cx0 = 0, cy0 = TOP + SIT + 240;
      setA("capeA", "transform", t >= c.capeOn ? `translate(0 ${f1(capeY - 4 * land)}) translate(0 ${cy0}) scale(1 ${(1 + 0.04 * land).toFixed(3)}) translate(0 ${-cy0})` : `translate(${f1(lerp(hx - cx0, 0, q))} ${f1(lerp(hy - cy0, 0, q))}) translate(${cx0} ${cy0}) rotate(${f1(-25 * (1 - q))}) scale(${(0.22 + 0.78 * q).toFixed(3)}) translate(${-cx0} ${-cy0})`);
      setA("tips", "opacity", t >= c.capeOn ? 1 : 0);
    } else setA("capeA", "opacity", 0);
  }

  /* ================= AROOM: one frame ================= */
  function poseRoom(t) {
    const u = t - c.aroom;
    P2.pose(byId("amraH"), { x: RX, phone: 1, pscr: 1, mood: u < 0.25 ? "surprised" : "happy", look: 0, lookY: u < 0.25 ? 8 : 4, faceY: 3, bob: 2 + 3 * Math.abs(Math.sin(u * 9)) * sm(0.2, 0.4, u), head: 4 * Math.sin(u * 7) * sm(0.2, 0.4, u), blink: 0 });
    [0, 1, 2, 3, 4].forEach((k) => {
      const a = 0.2 + k * 0.16, q = clamp((u - a) / 0.8), on = u >= a && q < 1;
      setA(`ht${k}`, "opacity", on ? (Math.min(1, q * 5) * (1 - sm(0.7, 1, q))).toFixed(3) : 0);
      if (on) setA(`ht${k}`, "transform", `translate(${f1(RX + [-1, 1, -1, 1, -1][k] * (40 + 150 * eo(q)) + [0, 0, -20, 20, 10][k])} ${f1(RY - 432 + 250 - 260 * q)}) scale(${(0.6 + 0.6 * eo(q)).toFixed(3)})`);
    });
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const face = (wx, wy, k, sy = 470) => cam(wx, wy + (960 - sy) / k, k);
  const KH = LY - 432 + 106, CH = TOP + SIT + 106;                // Kenan's / the client's head centre
  const SH = {
    hook: face(95, 352, 2.0, 470), hook2: face(95, 352, 2.15, 470), kp: face(LX - 20, KH, 2.9, 500), kp2: face(LX - 20, KH, 3.1, 500),
    room: face(RX + 70, RY - 326, 2.5, 600), room2: face(RX + 70, RY - 326, 2.75, 600),
    clk: cam(SCLK.x, SCLK.y, 3.2, 0, 1500), clk2: cam(SCLK.x, SCLK.y, 3.5, 0, 1500),
    door: cam(AW0, 420, 2.6), two: face(110, KH, 2.2, 560), two2: face(110, KH, 2.35, 560), her: face(0, CH, 3.2, 780), her2: face(0, CH, 3.45, 780),   // v4: her entrance and the cape throw framed big
    tk: cam(SCLK.x, SCLK.y, 3.6, 0, 1500), tk2: cam(SCLK.x, SCLK.y, 3.9, 0, 1500),
    dec: face(110, 350, 2.4, 520), dec2: face(110, 350, 2.6, 520), gc: face(80, 352, 2.2, 470), gHer: face(0, CH, 3.0, 470), gKen: face(170, 335, 2.6, 470),
    nt: face(0, CH, 2.2, 470), nt2: face(0, CH, 2.4, 470), ntP: face(0, CH, 3.0, 480),
    dy: face(95, 352, 2.0, 470), dy2: face(95, 352, 2.15, 470), dk: face(LX - 20, KH, 2.8, 500), real: face(LX - 10, KH, 3.3, 500), end: cam(110, 330, 1.5),
  };
  const WH = 0.16;
  const whipIn = (C0, t, t0, dir = 1, amp = 480) => { const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C0, { x: C0.x - dir * amp * i * i * i }); };
  const whipOut = (C0, t, t1, dir = 1, amp = 480) => { const o = clamp((t - (t1 - WH)) / WH); return Object.assign({}, C0, { x: C0.x + dir * amp * o * o * o }); };
  function shot(t) {
    const W = (A, B, t0, d = 0.24, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.aroom) {
      let C0 = mixC(SH.hook, SH.hook2, sm(0, c.kp, t));
      if (t >= c.kp) C0 = W(SH.hook2, mixC(SH.kp, SH.kp2, sm(c.kp, c.aroom, t)), c.kp, 0.16, eo);
      return { s: "shop", C: whipOut(drift(C0, t, 0.35), t, c.aroom, 1, 520) };
    }
    if (t < c.fri) return { s: "aroom", C: whipOut(whipIn(drift(mixC(SH.room, SH.room2, sm(c.aroom, c.fri, t)), t, 0.35), t, c.aroom, 1, 420), t, c.fri, 1, 120) };   // v4: short whip, she stays in frame
    if (t < c.turn) {
      let C0, out = c.turn, od = 1;
      if (t < c.door) { C0 = whipIn(mixC(SH.clk, SH.clk2, sm(c.fri, c.door, t)), t, c.fri, 1, 90); out = c.door; od = -1; }   // v4: lands straight on the clock
      else if (t < c.tick) {
        const fx = 70 + lerp(AW0, -20, E(c.walk - 0.05, c.sitA + 0.05, t, (x) => x * x * (3 - 2 * x)));   // v4: the camera walks with her, she stays centred and big
        C0 = whipIn(Object.assign({}, SH.door, { x: fx }), t, c.door, -1, 110);
        if (t >= c.sitA - 0.1) C0 = W(Object.assign({}, SH.door, { x: fx }), mixC(SH.two, SH.two2, sm(c.sitA, c.hf, t)), c.sitA - 0.1, 0.35);
        if (t >= c.hf) C0 = W(SH.two2, mixC(SH.her, SH.her2, sm(c.hf, c.tick, t)), c.hf, 0.16, eo);
        C0 = jolt(C0, t, c.capeOn, 1.2);
        out = c.tick; od = -1;
      } else if (t < c.two) { C0 = whipIn(mixC(SH.tk, SH.tk2, sm(c.tick, c.two, t)), t, c.tick, -1, 300); out = c.two; od = 1; }
      else {
        C0 = whipIn(mixC(SH.dec, SH.dec2, sm(c.two, c.gc, t)), t, c.two, 1, 300);
        if (t >= c.gc - 0.05) C0 = W(SH.dec2, SH.gc, c.gc - 0.05, 0.3);
        if (t >= c.g1) C0 = W(SH.gc, SH.gHer, c.g1, 0.16, eo);
        if (t >= c.g2) C0 = W(SH.gHer, SH.gKen, c.g2, 0.24);
      }
      return { s: "shop", C: whipOut(drift(C0, t, 0.3), t, out, od, out === c.door ? 90 : 520) };   // v4: clock → door without crossing bare wall
    }
    if (t < c.day) {
      let C0 = whipIn(mixC(SH.nt, SH.nt2, sm(c.turn, c.save, t)), t, c.turn, 1, 420);
      if (t >= c.save) C0 = W(SH.nt2, SH.ntP, c.save, 0.16, eo);
      return { s: "shop", C: whipOut(drift(C0, t, 0.3), t, c.day, 1, 520) };
    }
    let C0 = whipIn(mixC(SH.dy, SH.dy2, sm(c.day, c.b2, t)), t, c.day, 1, 420);
    if (t >= LS("k3") - 0.1) C0 = W(SH.dy2, SH.dk, LS("k3") - 0.1, 0.2, eo);
    if (t >= c.rep) C0 = W(SH.dk, SH.dy2, c.rep, 0.24);
    if (t >= c.real) C0 = W(SH.dy2, SH.real, c.real, 0.16, eo);
    if (t >= c.cta) C0 = mixC(SH.real, SH.end, E(c.cta, DUR, t, (x) => x * (2 - x)));   // the shop keeps moving under the glass CTA
    return { s: "shop", C: drift(C0, t, 0.35) };
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet(); aroomSet();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.kp - 0.02, c.kp + 0.2], [c.hf - 0.02, c.hf + 0.2], [c.g1 - 0.02, c.g1 + 0.2], [c.save - 0.02, c.save + 0.2], [LS("k3") - 0.12, LS("k3") + 0.12], [c.real - 0.02, c.real + 0.2], [c.capeOn - 0.02, c.capeOn + 0.3], [c.walk - 0.05, c.sitA + 0.5]];   // v4: the camera walks with her: no blur on her
  const POSE = { shop: poseShop, aroom: poseRoom };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const vis = (L.Z - C0.z >= 190) && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      const k = 1000 / (L.Z - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    curC = C0; POSE[sh.s](t);
    (window.__frameHooks || []).forEach((f) => f(t));
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s || Math.abs(p.C.z - C0.z) > 200) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; dialogue only ================= */
  const HEAD = {
    kenS: () => ({ Zl: 1000, x: LX, y: LY - 392 }), amraC: () => ({ Zl: 1000, x: 0, y: DY - 392 + SIT }),
  };
  const BE = (id, x = 0.15) => LE(id) + x;
  const BUBS = [
    { who: "kenS", a: LS("k1") - 0.05, b: Math.min(BE("k1", 0.12), c.aroom - 0.05), lines: ["Jesam, dođi u 8."], at: LS("k1") + 0.5 },
    { who: "kenS", a: LS("k2") - 0.05, b: Math.min(BE("k2", 0.12), c.tick - 0.04), lines: ["Šta radimo,", "malo sa strane?"], at: LS("k2") + 0.3 },
    { who: "amraC", a: LS("a2") - 0.05, b: BE("a2", 0.15), lines: ["…samo vrhove."], at: LS("a2") + 0.3 },
    { who: "kenS", a: LS("k3") - 0.05, b: BE("k3", 0.12), lines: ["Zakaži se", "u Chairu."], at: LS("k3") + 0.3 },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      const at = B.at ?? (B.a + B.b) / 2, h = HEAD[B.who](at); B.Bm = proj(h.Zl, h.x, h.y, shot(at).C)[1] - GAP;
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
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2;
    const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len);
    const tx = bx + dx * m, ty = B.Bm + dy * m;
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  /* ================= portraits for the phones: her dressed-up selfie (with a heart) · Kenan ================= */
  const portraitURL = (look, bg, extra = "") => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 235" width="360" height="470"><rect x="-10" y="10" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}${extra}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => {
      const p = img.dataset.p;
      img.src = p === "amra" ? portraitURL(LOOK.amraD, "#F4C6D2", heart(140, 40, 2.2, "#E0505F") + heart(18, 70, 1.4, "#F07A8C")) : portraitURL(LOOK.kenanA, "#F4E2BE");
    });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot };
  build();
})();
