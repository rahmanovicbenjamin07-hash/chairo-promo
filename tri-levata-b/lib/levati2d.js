/* lib/levati2d.js: "Tri levata u 19:55" in the kod-njenih style: the drawn 2.5D world, built on kod-njenih/lib/njenih2d.js (flat matte
   layers at depths, one multiplane camera, people2d figures, arms drawn shoulder → hand, centred speech bubbles instead of mouths).
       screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time):
     SHOP     Leo's shop: window (the cura's car at the kerb) + bench · clock · mirror + chair · price list · glass door (sticker) · switch.
              Night 19:55, the fantasy (same room; tint + HUD in lib/film.js), lights off, and the next morning 09:00.
     STREET   20:00 outside: the shop front, ZATVORENO, the clock through the glass, the car with the cura.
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
  const backO = (x, o = 1.7) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const inW = (t, a, b) => t >= a && t < b;
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const wT = (id, w) => { const L = LINES[id], m = new RegExp(`(^|[^a-zčćšžđ])${w}($|[^a-zčćšžđ])`).exec(L.text.toLowerCase()); return L.times[m ? m.index + m[1].length : 0]; };
  const L2 = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
  const spring = (t, t0, f = 26, d = 7) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
  const FANT = (t) => t >= c.fight && t < c.snap;
  const MORN = (t) => t >= c.morning;

  /* ================= drawing helpers (from njenih2d) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const ell = (x, y, rx, ry, f, ex = "") => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const path = (d, f, ex = "") => `<path d="${d}" fill="${f}" ${ex}/>`;
  const line = (d, col, w, ex = "") => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const INK = "#141414", CREAM = "#F2EFE6", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOODD = "#5E3E26";

  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"];
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="#A87142" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="#A87142" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.28)");
  }
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${i * 30} ${x} ${y})"/>`;
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };

  /* ================= the people ================= */
  const LOOK = {
    leo: { shirt: "#2B2F36", top: "tee", acc2: "#1E2126", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.b, pants: "#3A3F4A", browC: "#1b1512", browW: 7, belt: false },
    leoJ: { shirt: "#3F6FB0", top: "puffer", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.b, pants: "#3A3F4A", browC: "#1b1512", browW: 7, belt: false },
    l1: { shirt: "#24308A", top: "track", hair: "capB", hairC: "#3a2418", skin: S.b, pants: "#24308A", browC: "#3a2418", browW: 7, belt: false },
    l1s: { shirt: "#24308A", top: "track", hair: "capS", hairC: "#3a2418", skin: S.b, pants: "#24308A", browC: "#3a2418", browW: 7, belt: false },
    l2: { shirt: "#2F7A55", top: "pufferC", hair: "shag", hairC: "#1b1512", skin: S.c, pants: "#3F5C8A", browC: "#1b1512", browW: 7, belt: false },
    l3: { shirt: "#6F7F8C", top: "hoodie", acc2: "#5B6B78", hair: "hood", hairC: "#6B3F22", skin: S.a, pants: "#55606B", browC: "#54301A", belt: false },
    l3f: { shirt: "#6F7F8C", top: "hoodie", acc2: "#5B6B78", hair: "fade", hairC: "#6B3F22", skin: S.a, pants: "#55606B", browC: "#54301A", belt: false },
    client: { shirt: "#D8573F", top: "tee", hair: "fade", hairC: "#33211A", skin: S.a, pants: "#2B3A55", browC: "#33211A", belt: false },
    cura: { shirt: "#E29A3B", top: "sweater", acc2: "#F6E3BE", hair: "lana", hairC: "#33211A", skin: S.a, pants: "#3F5C8A", browC: "#33211A", lashes: 1, lipC: "#B5483F", browW: 4.5, belt: false },
  };
  const GY = 600, CX = -380, CDY = 640, SIT = 70, LEO0 = -180, L1X = 290, L2X = 120, L3X = 450, DOORX = 590, SWX = 880, LS_ = 1.06;
  const BX = [-990, -860, -730], BSIT = 58;
  const WIN = { x0: -1110, x1: -610, y0: -360, y1: 330 };
  const CLK = { x: -40, y: -440, r: 90 };
  const DR = { x0: 420, x1: 760, y0: -400 };

  /* the car (side view, nose to the left): the cura in the driver window, lit by the dashboard; id = her figure */
  function carG(id, x, y, k, night = 1) {
    let s = `<g transform="translate(${x} ${y}) scale(${k})">`;
    if (night) s += path("M-250 -40 L-720 -110 L-720 90 L-250 20Z", "rgba(255,236,170,.22)");
    s += ell(0, 96, 260, 16, "rgba(0,0,0,.3)") + path("M-250 -40 Q-246 -86 -170 -92 L-110 -96 Q-70 -170 10 -172 L110 -172 Q170 -170 200 -96 L240 -90 Q262 -84 262 -40 L262 50 Q262 66 246 66 L-236 66 Q-252 66 -252 50Z", "#C8343B");
    s += path("M-96 -96 Q-62 -158 6 -158 L60 -158 L60 -96Z", "#2A3B4C") + path("M76 -158 L106 -158 Q160 -156 186 -96 L76 -96Z", "#2A3B4C");
    s += `<clipPath id="${id}cp"><path d="M-96 -96 Q-62 -158 6 -158 L60 -158 L60 -96Z"/></clipPath><g clip-path="url(#${id}cp)">${rect(-100, -170, 170, 80, night ? "#3D5468" : "#5A7A94")}<g transform="translate(-56 -176) scale(.5)"><g id="${id}">${P2.svg(id + "f", LOOK.cura)}</g></g></g>`;
    s += line("M-30 -40 H10 M110 -40 H150", "#8E2027", 5) + rect(-252, -30, 30, 26, night ? "#FFF2B8" : "#F4E6B0", 8) + rect(236, -30, 26, 22, "#7A1F25", 6);
    [[-150, 0], [150, 0]].forEach(([wx]) => (s += circ(wx, 66, 52, "#1E2226") + circ(wx, 66, 26, CHROME) + circ(wx, 66, 9, CHROME2)));
    return s + `</g>`;
  }

  /* ================= layers + sets ================= */
  const SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const WC = { wall: "#F4E2BE", st: "rgba(255,255,255,.22)", wain: "#4E86A6", wainL: "#5D95B4", trim: "#C99A44" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 3600, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 180, 8400, 420, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 300, WC.wainL, 10);
    /* the window: night (the car at the kerb, the street lamp) / morning (sky, the sun, the car gone) */
    const { x0, x1, y0, y1 } = WIN, w = x1 - x0, h = y1 - y0;
    s += rect(x0 - 30, y0 - 30, w + 60, h + 60, CREAM, 18) + `<clipPath id="winC"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#winC)">`;
    s += `<g id="winN">${rect(x0, y0, w, h, "#1E2A4A")}${circ(x0 + 380, y0 + 90, 34, "#F6E7B0")}${rect(x0, y1 - 150, w, 150, "#2C3550")}${rect(x0 + 90, y0 + 40, 12, h, "#3A4566")}${circ(x0 + 96, y0 + 52, 22, "#FFE79A")}${carG("curaW", x0 + 250, y1 - 92, 0.82)}</g>`;
    s += `<g id="winD" opacity="0">${rect(x0, y0, w, h, "#BFE0EA")}${circ(x0 + 390, y0 + 100, 48, "#F6D36B")}${rect(x0, y1 - 150, w, 150, "#C9B997")}${path(`M${x0} ${y1 - 150} h${w} v20 h-${w}z`, "#B5A584")}${path(`M${x0 + 40} ${y0 + 200} q40 -50 90 -20 q40 -40 90 0 h-180z`, "#FDF0D4")}</g>`;
    s += `</g>` + rect(x0 + w / 2 - 7, y0, 14, h, CREAM) + rect(x0 - 40, y1 + 24, w + 80, 22, WOODD, 6);
    /* the clock + the mirror + LEO sign over it + the price list */
    s += clockG("sc", CLK.x, CLK.y, CLK.r);
    s += rect(-560, -480, 360, 560, WC.trim, 26) + rect(-540, -460, 320, 520, "#C6DDE2", 18) + path("M-470 -460 L-400 -460 L-540 -120 L-540 -280Z M-360 -460 L-330 -460 L-500 60 L-532 60Z", "rgba(255,255,255,.38)");
    s += rect(-600, 82, 440, 22, WOODD, 8) + [[-570, "#2E7A78", 74], [-520, "#C8343B", 56], [-470, GOLD, 86], [-260, "#5B7BC0", 66], [-210, "#2E7A78", 80]].map(([x, col, hh]) => rect(x, 82 - hh, 34, hh, col, 9) + rect(x + 8, 72 - hh, 18, 12, INK, 4)).join("");
    s += rect(-560, -660, 360, 130, INK, 20) + txt(-380, -568, 86, GOLD, Z.shop.sign, 'letter-spacing="8"');
    s += rect(70, -340, 230, 300, INK, 14) + rect(84, -326, 202, 272, "#FBF8F0", 8) + txt(185, -282, 30, INK, "CIJENE");
    [["Šišanje", "15 KM"], ["Brada", "8 KM"], ["Paket", "20 KM"]].forEach(([a, b], i) => { s += `<text x="98" y="${-226 + i * 56}" font-family="Plus Jakarta Sans" font-weight="700" font-size="23" fill="${INK}">${a}</text><text x="272" y="${-226 + i * 56}" font-family="Plus Jakarta Sans" font-weight="800" font-size="23" fill="${INK}" text-anchor="end">${b}</text>`; });
    /* the glass door: the frame, the glass (night street / morning), the sticker, OTVORENO / ZATVORENO, the bell */
    const dw = DR.x1 - DR.x0;
    s += rect(DR.x0 - 30, DR.y0 - 30, dw + 60, 600 - DR.y0 + 30, "#FBF3DF", 10);
    s += `<g id="doorG">${rect(DR.x0, DR.y0, dw, 600 - DR.y0, "#2C3550")}<g id="doorD" opacity="0">${rect(DR.x0, DR.y0, dw, 600 - DR.y0, "#BFE0EA")}</g>${rect(DR.x0, DR.y0, dw, 600 - DR.y0, "none", 0, 'stroke="#3A3F44" stroke-width="18"')}${rect(DR.x0 + 24, 300, 18, 120, CHROME, 8)}</g>`;
    const sx = (DR.x0 + DR.x1) / 2, sy = -250;
    s += `<g id="stk">${rect(sx - 124, sy, 248, 330, CREAM, 18)}${rect(sx - 124, sy, 248, 70, INK, 18)}${rect(sx - 124, sy + 50, 248, 20, INK)}${txt(sx, sy + 48, 30, GOLD, Z.sticker.top, 'letter-spacing="1"')}`;
    { let q = ""; const qs = 15, q0x = sx - 84, q0y = sy + 88; for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) { const fin = (a, b) => a < 3 && b < 3 || a > 7 && b < 3 || a < 3 && b > 7; const on = fin(i, j) ? (i % 3 === 1 && j % 3 === 1) || i === 0 || j === 0 || i === 2 || j === 2 || (i > 7 && (i === 8 || i === 10)) || (j > 7 && (j === 8 || j === 10)) : ((i * 7 + j * 11 + i * j) % 3 === 0); if (on) q += rect(q0x + i * qs, q0y + j * qs, qs, qs, INK); }
      s += rect(sx - 92, sy + 80, 184, 184, "#fff", 6) + q; }
    s += txt(sx, sy + 300, 21.5, INK, Z.sticker.url) + `</g>`;
    s += rect(sx - 110, 150, 220, 70, "#2F7A55", 12) + `<g id="opn">${txt(sx, 198, 36, CREAM, "OTVORENO")}</g>`;
    s += rect(DR.x0 + dw / 2 - 20, DR.y0 - 80, 40, 40, GOLD, 20);
    /* the light switch */
    s += rect(SWX - 34, -20, 68, 104, "#FBF8F0", 10, `stroke="${INK}" stroke-width="5"`) + `<g id="swK">${rect(SWX - 14, 6, 28, 26, INK, 6)}</g>`;
    return s;
  }
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31";
  const chairBack = () => rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = () => rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  const lapS = (pc, id) => `<g id="${id}">${[-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("")}</g>`;
  /* a sitter's lap on the bench: the thighs come toward us over the seat, the shins hang to the floor */
  const lapB = (x, pc, id) => `<g id="${id}">${[-1, 1].map((sx) => { const xx = x + sx * 22 - 15; return rect(xx, 520, 30, 40, pc, 12) + rect(xx + 2, 548, 26, 46, pc, 10) + ell(xx + 15 + sx * 4, 598, 21, 10, "#1c1c1c"); }).join("")}</g>`;
  const capeG = (id) => { const y = 0; return `<g id="${id}"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>${line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340}`, "#E0D8C6", 5)}<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${GOLD}"/></g>`; };
  const bench = () => { const xa = BX[0] - 130, xb = BX[2] + 130; return rect(xa, 380, xb - xa, 26, WOODD, 10) + rect(xa + 6, 406, xb - xa - 12, 40, "#7A5032", 8) + rect(xa - 6, 500, xb - xa + 12, 26, "#9A6B43", 8) + rect(xa, 524, xb - xa, 16, WOODD, 6) + [xa + 20, xb - 46].map((x) => rect(x, 540, 26, 60, WOODD, 6)).join("") + rect(xa + 14, 440, 14, 64, WOODD, 5) + rect(xb - 28, 440, 14, 64, WOODD, 5); };
  /* arms: a sleeve + a hand (+ fingers when pointing / palm) — from njenih2d zArm */
  const zArm = (id, sl, sk = S.b, w = 34) => `<g id="${id}"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5)).join("")}</g></g>`;
  const clipG = (id) => `<g id="${id}">${rect(-19, -22, 38, 86, "#2B3036", 14)}${rect(-19, -22, 38, 20, "#3d4146", 8)}${rect(-5, 22, 10, 24, "#C8343B", 5)}<path d="M-21 -20 H21 L18 -40 H-18Z" fill="${CHROME}"/><path d="M-15 -40 v-9 M-7.5 -40 v-9 M0 -40 v-9 M7.5 -40 v-9 M15 -40 v-9" stroke="${CHROME2}" stroke-width="4.5" stroke-linecap="round"/></g>`;
  const sprayG = (id) => `<g id="${id}" opacity="0">${rect(-24, -30, 48, 96, "#4E9EC9", 12)}${rect(-12, -58, 24, 30, "#F2EFE6", 6)}${path("M-12 -58 h40 v14 h-28z", "#F2EFE6")}${rect(-24, 6, 48, 26, "rgba(255,255,255,.35)")}</g>`;
  const keysG = (id) => `<g id="${id}" opacity="0">${circ(0, 0, 13, "none", `stroke="${GOLD}" stroke-width="6"`)}${rect(-6, 10, 12, 44, CHROME, 4)}${rect(6, 36, 14, 8, CHROME, 3)}${rect(8, 8, 10, 36, "#C8343B", 4, 'transform="rotate(-20 8 8)"')}</g>`;
  const phoneS = (id) => `<g id="${id}">${rect(-20, -38, 40, 76, INK, 8)}${rect(-16, -33, 32, 64, "#3E5B7A", 5)}</g>`;
  const starsG = (id) => `<g id="${id}" opacity="0">${[0, 1, 2].map((i) => `<g class="s${i}">${path("M0 -16 L5 -5 L17 -5 L7 2 L11 14 L0 7 L-11 14 L-7 2 L-17 -5 L-5 -5Z", GOLD, `stroke="${INK}" stroke-width="3"`)}</g>`).join("")}</g>`;
  const birdsG = (id) => `<g id="${id}" opacity="0">${[0, 1, 2].map((i) => `<g class="s${i}">${path("M-14 0 Q-6 -12 0 -2 Q6 -12 14 0 Q6 -6 0 4 Q-6 -6 -14 0Z", "#5B7BC0")}${circ(2, -2, 2.5, INK)}</g>`).join("")}</g>`;
  const ringG = (id) => `<g id="${id}" opacity="0">${[0, 1, 2].map((i) => `<path class="r${i}" d="M-120 0 A120 70 0 0 1 120 0" stroke="#FBF8F0" stroke-width="${14 - i * 3}" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
  let clips = ""; for (let i = 0; i < 12; i++) clips += `<path id="ch${i}" d="M-11 0 q11 -10 22 0" stroke="#6B3F22" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`;
  const burritoG = () => `<g id="burr" opacity="0"><g transform="translate(-80 -300)">${P2.svg("l2b", LOOK.l2)}</g>${path("M-90 -80 Q-100 -130 -60 -142 L60 -142 Q100 -130 90 -80 L96 110 Q0 140 -96 110Z", "#F7F3E8", `stroke="${INK}" stroke-width="5"`)}${line("M-60 -110 Q-70 -10 -60 100 M0 -116 V120 M60 -110 Q70 -10 60 100", "#E0D8C6", 6)}${path("M-90 -128 Q0 -100 90 -128 L92 -110 Q0 -82 -92 -110Z", GOLD)}</g>`;
  const noseArmB = (id) => zArm(id, LOOK.l3.shirt, S.a, 30);

const gloveG = (id) => `<g id="${id}" opacity="0">${path("M-30 -6 Q-34 -46 0 -48 Q34 -46 30 -6 Q30 24 0 26 Q-30 24 -30 -6Z", "#C8343B", `stroke="${INK}" stroke-width="5"`)}${ell(-25, 4, 12, 17, "#C8343B", `stroke="${INK}" stroke-width="5"`)}${path("M-20 -30 Q-8 -40 10 -38", "none", `stroke="rgba(255,255,255,.45)" stroke-width="6" stroke-linecap="round"`)}${rect(-22, 18, 44, 22, CREAM, 6, `stroke="${INK}" stroke-width="5"`)}</g>`;
  const powG = (id) => { let d = ""; for (let i = 0; i < 24; i++) { const r = i % 2 ? 34 : 78 - (i % 4) * 9, a = i * Math.PI / 12; d += `${i ? "L" : "M"}${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))} `; } let e = ""; for (let i = 0; i < 16; i++) { const r = i % 2 ? 16 : 38, a = i * Math.PI / 8 + 0.2; e += `${i ? "L" : "M"}${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))} `; }
    return `<g id="${id}" opacity="0">${path(d + "Z", GOLD, `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`)}${path(e + "Z", "#FBF8F0")}</g>`; };
  const spdUG = (id) => `<g id="${id}" opacity="0">${[-60, -20, 20, 60].map((x, i) => line(`M${x} ${40 + (i % 2) * 30} v150`, "#FBF8F0", 9)).join("")}</g>`;
  function shopSet() {
    makeSet("shop", [
      { Z: 1100, html: svgAt(-4200, -3000, 8400, 3600, shopWall()) },
      { Z: 1100, html: svgAt(-5000, 560, 10000, 1400, planks(560, 1900, 660)) },
      { Z: 1000, html: svgAt(-1300, 300, 900, 400, bench()) },
      { Z: 1000, html: svgAt(-600, 100, 500, 700, `<g transform="translate(${CX} 0)">${chairBack()}</g>`) },
      { Z: 1000, html: P2.el("client", LOOK.client, CX, CDY), on: (t) => t < c.toWin + 0.3 },
      { Z: 1000, html: P2.el("l2", LOOK.l2, CX, CDY) },
      { Z: 1000, html: svgAt(-600, 100, 500, 700, `<g transform="translate(${CX} 0)">${chairFront()}${lapS(LOOK.client.pants, "lapC")}${lapS(LOOK.l2.pants, "lapL2")}${capeG("capeC")}</g>`) },
      { Z: 1000, html: P2.el("l1", LOOK.l1, L1X, GY) + P2.el("l1s", LOOK.l1s, L1X, GY) + P2.el("l3", LOOK.l3, L3X, GY) + P2.el("l3f", LOOK.l3f, L3X, GY) },
      { Z: 1000, html: svgAt(-1300, -1400, 2600, 2100, lapB(BX[0], LOOK.l1.pants, "lpB0") + lapB(BX[1], LOOK.l2.pants, "lpB1") + lapB(BX[2], LOOK.l3.pants, "lpB2") + zArm("bA0", LOOK.l1.shirt, S.b, 30) + zArm("bA1", LOOK.l1.shirt, S.b, 30) + zArm("bA2", LOOK.l2.shirt, S.c, 30) + zArm("bA3", LOOK.l2.shirt, S.c, 30) + zArm("bA4", LOOK.l3.shirt, S.a, 30) + zArm("bA5", LOOK.l3.shirt, S.a, 30) + zArm("l1P", LOOK.l1.shirt, S.b, 30) + zArm("l1Q", LOOK.l1.shirt, S.b, 30) + phoneS("l1ph") + noseArmB("l3N") + burritoG() + starsG("stars") + birdsG("birds")) },
      { Z: 1000, html: P2.el("leo", LOOK.leo, LEO0, GY) + P2.el("leoJ", LOOK.leoJ, LEO0, GY) },
      { Z: 1000, html: svgAt(-1300, -1400, 2600, 2100, zArm("lA", LOOK.leo.shirt) + zArm("lB", LOOK.leo.shirt) + clipG("clip") + sprayG("spr") + keysG("keys") + `<g id="capeH" opacity="0">${path("M-10 0 Q-120 40 -170 220 Q-60 250 40 230 Q60 120 30 0Z", "#F7F3E8", `stroke="#E0D8C6" stroke-width="5"`)}${path("M-10 0 Q10 -8 30 0 L28 14 Q10 8 -8 14Z", GOLD)}</g>` + ringG("ring") + clips + zArm("l3W", LOOK.l3.shirt, S.a, 30) + zArm("l2H", LOOK.l2.shirt, S.c, 30) + gloveG("gA") + gloveG("gB") + spdUG("spdU") + powG("pow") + `<g id="spd" opacity="0">${[0, 1, 2, 3, 4, 5].map((i) => line(`M${-260 + i * 20} ${-120 + i * 46} h-200`, "#FBF8F0", 10)).join("")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- STREET (20:00) ---------------------------------------------------------------- */
  function streetSet() {
    let back = rect(-6000, -4000, 12000, 5200, "#1B2440") + circ(700, -700, 60, "#F6E7B0");
    let fac = rect(-500, -900, 1700, 1500, "#D9C9A8") + rect(-500, -900, 1700, 30, "#B5A584") + rect(-540, -760, 820, 120, INK, 16) + txt(-130, -676, 76, GOLD, Z.shop.sign, 'letter-spacing="8"');
    fac += rect(-540, -560, 440, 720, "#FBF3DF", 12) + rect(-520, -540, 400, 680, "#151C30", 8) + clockG("kc", -320, -300, 80) + rect(-520, -540, 400, 680, "rgba(0,0,0,.25)");
    fac += rect(-40, -560, 320, 1160, "#FBF3DF", 10) + rect(-20, -540, 280, 1140, "#151C30") + rect(10, -20, 220, 70, "#C8343B", 12) + txt(120, 28, 32, CREAM, "ZATVORENO") + rect(0, 200, 18, 120, CHROME, 8);
    makeSet("street", [
      { Z: 4000, html: svgAt(-6000, -4000, 12000, 6000, back) },
      { Z: 1150, html: svgAt(-3000, -1200, 6000, 1900, rect(-3000, -600, 6000, 1200, "#2C3550") + fac) },
      { Z: 1100, html: svgAt(-5000, 600, 10000, 1400, rect(-5000, 600, 10000, 1400, "#4A5268") + rect(-5000, 600, 10000, 18, "#6A7288")) },
      { Z: 1000, html: P2.el("leoS", LOOK.leoJ, 60, GY) + svgAt(-1000, -200, 2000, 900, zArm("sA", LOOK.leoJ.shirt) + keysG("keysS")) },
      { Z: 960, html: svgAt(-1400, -400, 1600, 1100, carG("curaS", -600, 520, 1.0)) },
    ]);
  }

  /* ================= arms (from njenih2d) ================= */
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    const ex = (S0[0] + H[0]) / 2 + nx * bend, ey = (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? 0.86;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(an + (o.rot || 0))})`);
    [...fg.children].forEach((e, i) => e.setAttribute("opacity", o.point ? (i === 1 ? 1 : 0) : 1));
    return an;
  }
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };
  const headAt = (X, Y, s, st) => [X + (st.x || 0), Y + (st.y || 0) + s * (106 - 432 - (st.bob || 0) + (st.sit || 0))];
  const place = (id, P, r = 0, sc = 1, op = 1) => { setA(id, "transform", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${sc})`); setA(id, "opacity", op); };

  /* ================= where everybody is (shared by the pose + the bubbles) ================= */
  /* Leo's x on the floor */
  function leoX(t) {
    if (t < c.doorBang) return lerp(LEO0, -560, E(c.capeOff + 0.2, c.toWin + 0.25, t));
    if (FANT(t)) return fLeo(hsT(t)).x;
    if (t >= c.jacket - 0.4 && t < c.ext) return SWX - 110;
    return LEO0;
  }
  /* Levat 3 in REALITY (round 2): he wanders up next to Leo during v04 (so he is the one who waves at Leo after the daydream),
     stays there through the snap-back, then steps aside out of Leo's pointing arm */
  const L3W = -30, L3B = 130;
  function l3X(t) {
    if (t < c.l3in) return lerp(DOORX + 100, L3X, E(c.doorBang + 0.34, c.doorBang + 0.86, t, eo));
    if (t < c.l3back) return lerp(L3X, L3W, E(c.l3in, c.l3in + 0.6, t, e3));
    return lerp(L3W, L3B, E(c.l3back, c.l3back + 0.3, t, e3));
  }
  const l3Walk = (t) => (inW(t, c.l3in, c.l3in + 0.6) || inW(t, c.l3back, c.l3back + 0.3) ? Math.sin(t * 20) : 0);

  /* ================= the FANTASY (round 2): ACTUAL boxing =================
     tp = hit-stop time: every impact freezes the fighters for 2 frames (the camera shake runs on). Every fighter is a pure function of tp. */
  const F0 = c.fight, HITS = c.hits;
  const hsT = (t) => { for (const h of HITS) if (t >= h && t < h + 0.067) return h; return t; };
  const ext = (tp, h, pre = 0.08, hold = 0.05, back = 0.16) => (tp < h - pre || tp > h + hold + back ? 0 : tp < h ? eo((tp - h + pre) / pre) : tp < h + hold ? 1 : 1 - e3((tp - h - hold) / back));
  const bump = (tp, h, d = 9) => (tp >= h ? Math.exp(-(tp - h) * d) : 0);
  const hop = (tp, f = 12, a = 5) => a * Math.abs(Math.sin(tp * f));
  /* the head centre of a figure, its box at (X, Y), with st (lean / rot / sit / bob / s), in world units */
  function headP(X, Y, st) {
    const s = st.s || 1; let px = 0, py = -326 + (st.sit || 0) - (st.bob || 0);
    const la = (st.lean || 0) * Math.PI / 180, qx = px, qy = py + 132; px = qx * Math.cos(la) - qy * Math.sin(la); py = qx * Math.sin(la) + qy * Math.cos(la) - 132;
    const ra = (st.rot || 0) * Math.PI / 180, rx = px, ry = py + 216; px = rx * Math.cos(ra) - ry * Math.sin(ra); py = rx * Math.sin(ra) + ry * Math.cos(ra) - 216;
    return [X + (st.x || 0) + s * px, Y + (st.y || 0) + s * py];
  }
  /* Levat 1 (right of Leo): charges in → jab, jab (head snaps) → the cross sends him staggering back (stars) → charges again → BONK → flat on his back */
  function fL1(tp) {
    const ch = E(F0 + 0.05, c.j1 - 0.14, tp, eo), q = E(c.bonk - 0.3, c.bonk, tp, ei), f = E(c.bonk + 0.07, c.bonk + 0.42, tp, ei);
    let x = lerp(L1X, 245, ch) + 18 * E(c.j1, c.j1 + 0.1, tp, eo) + 18 * E(c.j2, c.j2 + 0.1, tp, eo) + 130 * E(c.cross, c.cross + 0.32, tp, eo);
    x = lerp(x, 175, q) + 55 * f;
    const mv = (inW(tp, F0 + 0.05, c.j1 - 0.14) || inW(tp, c.bonk - 0.3, c.bonk)) ? Math.sin(tp * 24) : 0;
    const st = { x: x - L1X, sit: 104 * f, lean: -12 * q * (1 - f) + 8 * f + 16 * E(c.cross, c.cross + 0.16, tp) * (1 - E(c.cross + 0.3, c.cross + 0.55, tp)),
      head: 18 * bump(tp, c.j1) + 18 * bump(tp, c.j2) + 26 * bump(tp, c.cross, 6) + (tp > c.cross + 0.2 && tp < c.bonk - 0.3 ? 5 * Math.sin(tp * 9) : 0),
      mood: tp < c.j1 ? "angry" : tp < c.cross ? "shock" : tp < c.bonk - 0.3 ? "dead" : tp < c.bonk ? "angry" : "dead",
      bob: f > 0 ? 0 : hop(tp, 12, 4) * (1 - q), legL: 22 * mv + 62 * f, legR: -22 * mv - 62 * f, look: -6, blink: 0, noL: f > 0 ? 0 : 1, noR: f > 0 ? 0 : 1,
      armL: 28 * f, armR: -28 * f };
    return st;
  }
  /* Levat 2 (left of Leo): up out of the chair, the haymaker Leo slips under → body shot (doubles) → hook (spins away, birds) → charges → BONK → crumples */
  function fL2(tp) {
    const lq = E(c.slip - 0.14, c.slip, tp, eo) * (1 - E(c.slip + 0.08, c.body - 0.06, tp)), r = E(c.hook, c.hook + 0.34, tp, eo);
    const q = E(c.bonk - 0.3, c.bonk, tp, ei), f = E(c.bonk + 0.07, c.bonk + 0.4, tp, ei);
    let x = -160 + 50 * lq - 45 * r; x = lerp(x, -80, q) - 30 * f;
    const dbl = ext(tp, c.body, 0.04, 0.08, 0.2), mv = inW(tp, c.bonk - 0.3, c.bonk) ? Math.sin(tp * 24) : 0;
    return { x: x - CX, y: GY - CDY, sit: 26 * dbl + 104 * f, rot: -360 * r, lean: 10 * lq + 12 * q * (1 - f) - 8 * f, head: 14 * dbl - 18 * bump(tp, c.hook, 6) + (tp > c.hook + 0.3 && tp < c.bonk - 0.3 ? 6 * Math.sin(tp * 8) : 0),
      mood: tp < c.body ? "angry" : tp < c.hook + 0.3 ? "shock" : tp < c.bonk - 0.3 ? "dead" : tp < c.bonk ? "angry" : "dead",
      bob: f > 0 ? 0 : hop(tp + 0.2, 12, 4), legL: 22 * mv + 62 * f, legR: -22 * mv - 62 * f, look: 5, blink: 0, noL: (r > 0 && r < 1) || f > 0 ? 0 : 1, noR: (r > 0 && r < 1) || f > 0 ? 0 : 1, armL: f > 0 ? 28 : 140, armR: f > 0 ? -28 : -140 };
  }
  /* Levat 3: walks in → the big uppercut (up, a full flip, down) → staggers back in → the KO straight: out through the door */
  function fL3(tp) {
    const w = E(c.cross + 0.05, c.upper - 0.12, tp, eo), u = clamp((tp - c.upper) / 0.52), s2 = E(c.upper + 0.6, c.ko - 0.06, tp, eo), k = clamp((tp - c.ko) / 0.42);
    let x = lerp(L3X, 215, w) + 165 * u; x = lerp(x, 280, s2);
    const fly = u > 0 && u < 1, out = k > 0;
    if (out) x = lerp(280, DOORX + 40, eo(k));
    const mv = (inW(tp, c.cross + 0.05, c.upper - 0.12) || inW(tp, c.upper + 0.6, c.ko - 0.06)) ? Math.sin(tp * 22) : 0;
    const land = u >= 1 ? bump(tp, c.upper + 0.52, 14) : 0;
    return { x: x - L3X, y: out ? -240 * Math.sin(Math.PI * Math.min(1, k * 0.75)) : -360 * Math.sin(Math.PI * u), rot: out ? 540 * k : 360 * eo(u), s: out ? 1 - 0.6 * k : 1, sy: 1 - 0.2 * land, sx: 1 + 0.12 * land,
      mood: tp < c.upper ? "angry" : tp < c.ko ? (fly ? "shock" : "dead") : "shock", head: tp > c.upper + 0.55 && tp < c.ko ? 7 * Math.sin(tp * 9) : 0,
      bob: fly || out ? 0 : hop(tp + 0.4, 12, 4), legL: fly || out ? 40 : 20 * mv, legR: fly || out ? -40 : -20 * mv, look: -5, blink: 0,
      noL: fly || out ? 0 : 1, noR: fly || out ? 0 : 1, armL: 150, armR: -150, on: k < 1 };
  }
  /* Leo: guard up, bouncing; jab-jab-cross right, slips left, body + hook left, the uppercut right, ducks the charge, the KO cross, arms up */
  function fLeo(tp) {
    let x = 40 + 14 * ext(tp, c.j1) + 14 * ext(tp, c.j2) + 24 * ext(tp, c.cross) - 20 * E(c.cross + 0.15, c.slip - 0.1, tp) + 50 * E(c.hook + 0.15, c.upper - 0.1, tp) - 30 * E(c.upper + 0.15, c.bonk - 0.22, tp) + 40 * E(c.ko - 0.16, c.ko, tp, eo);
    const slip = ext(tp, c.slip, 0.1, 0.06, 0.2), duck = ext(tp, c.bonk, 0.18, 0.16, 0.3), win = E(c.ko + 0.3, c.ko + 0.5, tp, eo);
    return { x, y: 50 * duck, sit: 50 * slip + 30 * duck, lean: 10 * slip, bob: (tp < c.gloves ? 0 : hop(tp, 13, 6)) * (1 - duck) * (1 - win), legL: 10 + 34 * duck, legR: -10 - 34 * duck,
      mood: tp < c.gloves ? "menace" : win > 0.5 ? "grin" : "angry", look: tp < c.cross + 0.15 ? 5 : tp < c.hook + 0.15 ? -5 : tp < c.bonk - 0.2 ? 5 : 0,
      head: -6 * bump(tp, c.slip - 0.04, 8), blink: 0 };
  }
  /* shop layers: 5 = Levat 2, 7 = Levat 1 + 3, 8 = their arms, 9 = Leo, 10 = Leo's arms + props (always on top) */
  let raised = null;
  function raise(on) { if (raised === on) return; raised = on; const L = SETS.shop.L; [5, 7, 8].forEach((i) => (L[i].el.style.zIndex = on ? "1" : "")); L[10].el.style.zIndex = "2"; }
  const POW_AT = {};   // the impact points, filled per frame (world units)
  function poseFight(t) {
    const tp = hsT(t), F = (n) => byId(n);
    /* the reality props off */
    ["lapL2", "lapC", "capeC", "lpB0", "lpB1", "lpB2", "burr", "ring", "spr", "keys", "capeH", "l1ph"].forEach((n) => setA(n, "opacity", 0));
    for (let i = 0; i < 12; i++) setA(`ch${i}`, "opacity", 0);
    ["l3N", "bA0", "bA1", "l3W"].forEach((n) => drawArm(n, [0, 0], [0, 0], 0, { off: 1 }));
    P2.pose(F("client"), { on: false }); P2.pose(F("l1s"), { on: false }); P2.pose(F("l3f"), { on: false }); P2.pose(F("leoJ"), { on: false });
    raise(inW(tp, c.bonk - 0.32, c.bonk + 0.45));
    const s1 = fL1(tp), s2 = fL2(tp), s3 = fL3(tp), sl = fLeo(tp);
    P2.pose(F("l1"), s1); P2.pose(F("l2"), s2); P2.pose(F("l3"), s3);
    /* the levati's fists (guard up, at the chin) while they stand */
    const guard = (idA, idB, X, Y, st, o = {}) => {
      if (st.noL === 0 || st.on === false) { drawArm(idA, [0, 0], [0, 0], 0, { off: 1 }); drawArm(idB, [0, 0], [0, 0], 1, { off: 1 }); return; }
      const A = shoulder(X, Y, 1, st, 0), B = shoulder(X, Y, 1, st, 1), j = 4 * Math.sin(tp * 12);
      drawArm(idA, A, o.HA || [A[0] + 12, A[1] - 24 + j], 0, { need: 132 }); drawArm(idB, B, o.HB || [B[0] - 12, B[1] - 24 - j], 1, { need: 132 });
    };
    const q1 = E(c.bonk - 0.3, c.bonk, tp), q2 = q1;
    { const A = shoulder(L1X, GY, 1, s1, 0); guard("l1P", "l1Q", L1X, GY, s1, q1 > 0 ? { HA: [A[0] - 20, A[1] - 120 * q1 - 20], HB: [shoulder(L1X, GY, 1, s1, 1)[0] + 30, A[1] - 120 * q1 - 20] } : tp > c.cross && tp < c.bonk - 0.3 ? { HA: [A[0] - 40, A[1] + 90], HB: [shoulder(L1X, GY, 1, s1, 1)[0] + 40, A[1] + 90] } : {}); }
    { const B = shoulder(CX, CDY, 1, s2, 1);
      /* his haymaker: the right arm (in front of Leo) winds up and swings over Leo's head */
      const hk = E(c.slip - 0.16, c.slip + 0.06, tp, e3), onH = s2.noR !== 0 && inW(tp, c.slip - 0.2, c.slip + 0.2);
      if (onH) { const H = L2([B[0] - 40, B[1] - 150], [sl.x + 150, 200], hk); drawArm("l2H", B, H, 1, { need: 150 }); drawArm("bA3", B, B, 1, { off: 1 }); const A = shoulder(CX, CDY, 1, s2, 0); drawArm("bA2", A, [A[0] + 12, A[1] - 24], 0, { need: 132 }); }
      else { drawArm("l2H", B, B, 1, { off: 1 }); guard("bA2", "bA3", CX, CDY, s2, q2 > 0 ? { HA: [shoulder(CX, CDY, 1, s2, 0)[0] - 30, B[1] - 120 * q2 - 20], HB: [B[0] + 20, B[1] - 120 * q2 - 20] } : tp > c.hook + 0.3 && tp < c.bonk - 0.3 ? { HA: [shoulder(CX, CDY, 1, s2, 0)[0] - 40, B[1] + 90], HB: [B[0] + 40, B[1] + 90] } : {}); } }
    guard("bA4", "bA5", L3X, GY, s3);
    /* Leo */
    const stL = { x: sl.x - LEO0, y: sl.y, s: LS_, sit: sl.sit, lean: sl.lean, bob: sl.bob, legL: sl.legL, legR: sl.legR, mood: sl.mood, look: sl.look, head: sl.head, blink: 0, noL: 1, noR: 1, boil: tp < c.gloves ? 0.8 * (1 - E(F0, c.gloves, tp)) : 0 };
    P2.pose(F("leo"), stL);
    const A = shoulder(LEO0, GY, LS_, stL, 0), B = shoulder(LEO0, GY, LS_, stL, 1);
    const X1 = LEO0 + stL.x, H1 = headP(L1X, GY, s1), H2 = headP(CX, CDY, s2), H3 = headP(L3X, GY, s3);
    let HA = [A[0] + 8, A[1] - 22], HB = [B[0] - 8, B[1] - 22];
    const gk = E(c.gloves, c.gloves + 0.16, tp, eo);
    if (tp < c.gloves) { HA = [A[0] - 18, A[1] + 128]; HB = L2([B[0] + 18, B[1] + 128], [B[0] + 120, B[1] + 10], E(c.toss - 0.08, c.toss + 0.04, tp, eo)); }
    else { HA = L2([A[0] - 18, A[1] + 128], HA, gk); HB = L2([B[0] + 120, B[1] + 10], HB, gk); }
    const hit = (H, P, h, pre, hold, back) => L2(H, P, ext(tp, h, pre, hold, back));
    const P = { j1: [H1[0] - 58, H1[1] + 6], j2: [H1[0] - 58, H1[1] + 10], cross: [H1[0] - 56, H1[1] + 8], body: [H2[0] + 52, H2[1] + 150], hook: [H2[0] + 54, H2[1] + 4], upper: [H3[0] - 20, H3[1] + 52], ko: [H3[0] - 56, H3[1] + 6] };
    /* the targets are taken at the moment of each impact (so a glove lands where the head IS, then the head flies off) */
    const at = (h, fn) => fn(Math.min(tp, h));
    const T1 = (h) => { const s = fL1(h), Hh = headP(L1X, GY, s); return [Hh[0] - 58, Hh[1] + 8]; };
    const T2b = (h) => { const s = fL2(h), Hh = headP(CX, CDY, s); return [Hh[0] + 52, Hh[1] + 150]; };
    const T2h = (h) => { const s = fL2(h), Hh = headP(CX, CDY, s); return [Hh[0] + 54, Hh[1] + 4]; };
    const T3u = (h) => { const s = fL3(h), Hh = headP(L3X, GY, s); return [Hh[0] - 22, Hh[1] + 52]; };
    const T3k = (h) => { const s = fL3(h), Hh = headP(L3X, GY, s); return [Hh[0] - 56, Hh[1] + 6]; };
    POW_AT.j1 = at(c.j1, () => T1(c.j1)); POW_AT.j2 = T1(c.j2); POW_AT.cross = T1(c.cross); POW_AT.body = T2b(c.body); POW_AT.hook = T2h(c.hook); POW_AT.upper = T3u(c.upper); POW_AT.ko = T3k(c.ko);
    { const a = headP(L1X, GY, fL1(c.bonk)), b = headP(CX, CDY, fL2(c.bonk)); POW_AT.bonk = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 20]; }
    HB = hit(HB, POW_AT.j1, c.j1); HB = hit(HB, POW_AT.j2, c.j2); HA = hit(HA, POW_AT.cross, c.cross);
    HA = hit(HA, POW_AT.body, c.body); HB = hit(HB, POW_AT.hook, c.hook, 0.08, 0.05, 0.18);
    if (inW(tp, c.upper - 0.22, c.upper)) HB = L2(HB, [B[0] + 30, B[1] + 70], E(c.upper - 0.22, c.upper - 0.1, tp, eo));
    HB = hit(HB, POW_AT.upper, c.upper, 0.1, 0.06, 0.22);
    HA = hit(HA, POW_AT.ko, c.ko, 0.1, 0.1, 0.3);
    { const wk = E(c.ko + 0.3, c.ko + 0.5, tp, eo); HA = L2(HA, [A[0] - 40, A[1] - 190], wk); HB = L2(HB, [B[0] + 40, B[1] - 190], wk); }
    const aA = drawArm("lA", A, HA, 0, { need: 150, sleeve: -0.6 }), aB = drawArm("lB", B, HB, 1, { need: 150, sleeve: -0.6 });
    ["lA", "lB"].forEach((id) => byId(id).querySelectorAll(".sl").forEach((e) => e.setAttribute("stroke", LOOK.leo.shirt)));
    /* the gloves pop on */
    const gs = tp < c.gloves ? 0 : backO(clamp((tp - c.gloves) / 0.16), 2.2);
    setA("gA", "opacity", gs > 0.01 ? 1 : 0); setA("gB", "opacity", gs > 0.01 ? 1 : 0);
    if (gs > 0.01) { setA("gA", "transform", `translate(${f1(HA[0])} ${f1(HA[1])}) rotate(${f1(aA || 0)}) scale(${gs.toFixed(3)})`); setA("gB", "transform", `translate(${f1(HB[0])} ${f1(HB[1])}) rotate(${f1(aB || 0)}) scale(${(-gs).toFixed(3)} ${gs.toFixed(3)})`); }
    /* the trimmer: in his hand, then tossed aside (spinning off the frame) */
    { const p = clamp((tp - c.toss) / 0.45), H0 = [B[0] + 120, B[1] + 10];
      if (tp < c.toss) place("clip", [HB[0], HB[1] - 26], 0, 1, 1);
      else place("clip", [H0[0] + 620 * p, H0[1] - 26 - 260 * Math.sin(Math.PI * p * 0.7) + 300 * p * p], 900 * p, 1, p < 1 ? 1 : 0); }
    /* impact bursts (3–4 frames each) + speed lines on the straight punches */
    let pw = null; for (const [n, h] of Object.entries({ j1: c.j1, j2: c.j2, cross: c.cross, body: c.body, hook: c.hook, upper: c.upper, bonk: c.bonk, ko: c.ko })) if (inW(t, h, h + 0.13)) pw = [n, h];
    setA("pow", "opacity", pw ? 1 : 0);
    if (pw) { const [n, h] = pw, u = (t - h) / 0.13, big = ["cross", "upper", "bonk", "ko"].includes(n) ? 1.35 : 1; setA("pow", "transform", `translate(${f1(POW_AT[n][0])} ${f1(POW_AT[n][1])}) rotate(${f1(n.length * 17)}) scale(${(big * (0.7 + 0.6 * eo(u))).toFixed(3)})`); setA("pow", "opacity", (1 - 0.6 * u * u).toFixed(2)); }
    let sp = null; for (const [h, dir, H] of [[c.j1, 1, HB], [c.j2, 1, HB], [c.cross, 1, HA], [c.body, -1, HA], [c.hook, -1, HB], [c.ko, 1, HA]]) if (inW(tp, h - 0.09, h + 0.02)) sp = [dir, H];
    setA("spd", "opacity", sp ? 1 : 0);
    if (sp) setA("spd", "transform", `translate(${f1(sp[1][0])} ${f1(sp[1][1])}) scale(${0.5 * sp[0]} 0.5)`);
    /* the uppercut: a vertical whoosh under Levat 3 */
    setA("spdU", "opacity", inW(tp, c.upper - 0.04, c.upper + 0.2) ? 1 : 0);
    if (inW(tp, c.upper - 0.04, c.upper + 0.2)) setA("spdU", "transform", `translate(${f1(H3[0])} ${f1(H3[1] + 160)})`);
    /* dizzy: stars over Levat 1 after the cross, birds over Levat 2 after the hook; both after the bonk */
    const stOn = tp > c.cross + 0.15 && tp < c.bonk - 0.3 || tp > c.bonk + 0.1, biOn = tp > c.hook + 0.25 && tp < c.bonk - 0.3 || tp > c.bonk + 0.1;
    setA("stars", "opacity", stOn ? 1 : 0); setA("birds", "opacity", biOn ? 1 : 0);
    if (stOn) { const H = headP(L1X, GY, s1), lie = s1.rot > 40; setA("stars", "transform", `translate(${f1(H[0] + (lie ? 0 : 0))} ${f1(H[1] - (lie ? 60 : 90))})`); for (let i = 0; i < 3; i++) { const a = t * 7 + i * 2.1; byId("stars").children[i].setAttribute("transform", `translate(${f1(72 * Math.cos(a))} ${f1(20 * Math.sin(a))}) scale(1.5)`); } }
    if (biOn) { const H = headP(CX, CDY, s2); setA("birds", "transform", `translate(${f1(H[0])} ${f1(H[1] - 96)})`); for (let i = 0; i < 3; i++) { const a = t * 6 + i * 2.1; byId("birds").children[i].setAttribute("transform", `translate(${f1(76 * Math.cos(a))} ${f1(18 * Math.sin(a))}) scale(${Math.cos(a) > 0 ? 2.2 : -2.2} 2.2)`); } }
  }

  /* ================= SHOP: one frame ================= */
  const FIGHT_ONLY = ["gA", "gB", "pow", "spdU", "l2H"];
  function poseShop(t) {
    const fan = FANT(t), morn = MORN(t), night = !morn;
    setA("winN", "opacity", morn ? 0 : 1); setA("winD", "opacity", morn ? 1 : 0); setA("doorD", "opacity", morn ? 1 : 0);
    setA("opn", "opacity", 1);
    poseClock("sc", CLK.x, CLK.y, morn ? 540 : 1195 + 5 * sm(c.pointDoor, c.ext, t));
    /* the cura in the window: looks at the shop, flashes the lights on the honks */
    P2.pose(byId("curaW"), { mood: t >= c.honk1 - 0.1 && t < c.fight ? "stern" : "smile", look: 5, blink: blink(t, 0.4), head: 2 * Math.sin(t * 1.4), noL: 1, noR: 1 });
    const swOff = t >= c.dark && t < c.ext; setA("swK", "transform", `translate(0 ${swOff ? 40 : 0})`);
    if (fan) { poseFight(t); return; }
    raise(false);
    FIGHT_ONLY.forEach((n) => setA(n, "opacity", 0)); drawArm("l2H", [0, 0], [0, 0], 1, { off: 1 });
    setA("burr", "opacity", 0); setA("ring", "opacity", 0); setA("spr", "opacity", 0); setA("spd", "opacity", 0); setA("stars", "opacity", 0);
    for (let i = 0; i < 12; i++) setA(`ch${i}`, "opacity", 0);

    /* --- the client in the chair (frame 0 → the cape comes off → he is gone) --- */
    const capeK = E(c.capeOff - 0.04, c.capeOff + 0.3, t, eo);
    P2.pose(byId("client"), { sit: SIT, noL: 1, noR: 1, mood: t > c.capeOff ? "cheer" : "smile", look: 3, head: 2 * Math.sin(t * 1.6), bob: 1.2 * Math.sin(t * 2), blink: blink(t, 0.9), on: t < c.toWin + 0.3 });
    setA("lapC", "opacity", t < c.toWin + 0.3 ? 1 : 0);
    setA("capeC", "opacity", t < c.capeOff + 0.3 ? 1 : 0);
    setA("capeC", "transform", `translate(${f1(TOPC()[0] + 150 * capeK)} ${f1(TOPC()[1] - 260 * capeK)}) rotate(${f1(30 * capeK)})`);

    /* --- Levat 2: walks in, drops into the chair (v04); in the chair after the snap; on the bench in the morning --- */
    const inK = (d) => E(c.doorBang + 0.1 + d, c.doorBang + 0.62 + d, t, eo), walk = (d) => (inW(t, c.doorBang + 0.1 + d, c.doorBang + 0.62 + d) ? Math.sin((t - c.doorBang) * 20) : 0);
    const enter = t >= c.doorBang - 0.05;
    {
      const inChair = t >= c.chairDrop && !morn, drop = E(c.chairDrop - 0.3, c.chairDrop, t, eo), wl = inW(t, c.chairDrop - 0.3, c.chairDrop) ? Math.sin(t * 24) : 0;
      let x, y, sit = 0;
      if (morn) { x = BX[1] - CX; y = GY - CDY; sit = BSIT; }
      else if (inChair) { x = 0; y = 0; sit = SIT; }
      else if (t >= c.chairDrop - 0.32) { x = lerp(L2X, CX, drop) - CX; y = (GY - CDY) * (1 - drop) - 30 * Math.sin(Math.PI * drop); sit = SIT * drop; }
      else { x = lerp(DOORX, L2X, inK(0.12)) - CX; y = GY - CDY; }
      const st = { x, y, sit, noL: morn ? 1 : 0, noR: morn ? 1 : 0, mood: morn ? "cheer" : t >= c.chairDrop ? "smirk" : "bored", look: morn ? 0 : -4, head: (t >= LS("v04") && t < LE("v04") ? 4 * Math.sin(t * 7) : 1.5 * Math.sin(t * 1.4)), bob: 1.4 * Math.sin(t * 2.2 + 1) + 5 * Math.abs(walk(0.12)) + 4 * Math.abs(wl), lean: inChair && !morn ? -3 : 0, blink: blink(t, 1.7), legL: 14 * walk(0.12), legR: -14 * walk(0.12), on: enter };
      if (morn) Object.assign(st, { mood: t >= LS("v10") && t < LE("v10") ? "cheer" : "smile", head: 0, bob: 0 });
      P2.pose(byId("l2"), st);
      setA("lapL2", "opacity", inChair ? 1 : 0);
      setA("lpB1", "opacity", morn ? 1 : 0);
      if (morn) { const st2 = Object.assign({}, st, { x: 0, y: 0 }); const A = shoulder(BX[1], GY, 1, st2, 0), B = shoulder(BX[1], GY, 1, st2, 1); drawArm("bA2", A, [BX[1] - 34, 528], 0, { need: 150, sleeve: 0.86 }); drawArm("bA3", B, [BX[1] + 34, 528], 1, { need: 150 }); }
      else { drawArm("bA2", [0, 0], [0, 0], 0, { off: 1 }); drawArm("bA3", [0, 0], [0, 0], 0, { off: 1 }); }
    }
    /* --- Levat 1: in first, points at the chair; the phone; outraged; the bench --- */
    {
      let st = { x: lerp(DOORX + 40, L1X, inK(0)) - L1X, mood: "grin", look: -6, head: 1.6 * Math.sin(t * 1.9), bob: 1.5 * Math.sin(t * 2.4) + 5 * Math.abs(walk(0)), blink: blink(t, 0.3), legL: 14 * walk(0), legR: -14 * walk(0), noL: 0, noR: 1, on: enter };
      if (t >= LS("v02") && t < LE("v02")) Object.assign(st, { mood: "grin", head: 5 * Math.sin(t * 8) });
      if (t >= c.snap) st.mood = "bored";
      if (inW(t, c.outrage - 0.05, c.jacket)) Object.assign(st, { mood: "shock", look: 0, lookY: -2, head: 4 * Math.sin(t * 20), bob: 6 * E(c.outrage - 0.05, c.outrage + 0.08, t) });
      if (morn) Object.assign(st, { x: BX[0] - L1X, y: 0, sit: BSIT, noL: 1, noR: 1, mood: t >= LS("v10") && t < LE("v10") ? "cheer" : "smile", look: 2, head: 0, bob: 0, legL: 0, legR: 0, lean: 0 });
      P2.pose(byId("l1"), st); P2.pose(byId("l1s"), { on: false });
      setA("lpB0", "opacity", morn ? 1 : 0);
      const A = shoulder(L1X, GY, 1, st, 0), B = shoulder(L1X, GY, 1, st, 1), pnt = E(c.point - 0.12, c.point + 0.04, t, eo) * (1 - E(c.leoFace - 0.1, c.leoFace + 0.1, t));
      if (morn) { const st2 = Object.assign({}, st, { x: 0 }); const a = shoulder(BX[0], GY, 1, st2, 0), b = shoulder(BX[0], GY, 1, st2, 1); drawArm("bA0", a, [BX[0] - 34, 528], 0, { need: 150 }); drawArm("bA1", b, [BX[0] + 34, 528], 1, { need: 150 }); drawArm("l1P", A, A, 0, { off: 1 }); drawArm("l1Q", A, A, 0, { off: 1 }); setA("l1ph", "opacity", 0); }
      else if (!enter) { drawArm("l1P", A, A, 0, { off: 1 }); drawArm("l1Q", A, A, 0, { off: 1 }); setA("l1ph", "opacity", 0); drawArm("bA0", A, A, 0, { off: 1 }); drawArm("bA1", A, A, 0, { off: 1 }); }
      else {
        drawArm("bA0", A, A, 0, { off: 1 }); drawArm("bA1", A, A, 0, { off: 1 });
        const phoneUp = E(c.scan - 0.25, c.scan, t) * (1 - E(c.outrage - 0.1, c.outrage + 0.15, t)), Hp = L2([B[0] + 26, B[1] + 118], [A[0] + 50, A[1] + 10], phoneUp);
        const out = inW(t, c.outrage - 0.05, c.jacket) ? 1 : 0;
        drawArm("l1Q", B, out ? [B[0] + 70, B[1] + 60] : Hp, 1, { need: 132, sleeve: 0.86 });
        place("l1ph", out ? [B[0] + 70, B[1] + 30] : [Hp[0], Hp[1] - 30], out ? 20 : 0, 1, 1);
        drawArm("l1P", A, pnt > 0.01 ? L2([A[0] - 12, A[1] + 118], [A[0] - 150, A[1] - 26], pnt) : out ? [A[0] - 70, A[1] + 60] : [A[0] - 12, A[1] + 118], 0, { need: 132, point: pnt > 0.5, rot: 0, palm: out });
      }
    }
    /* --- Levat 3: the quiet one in the hood; up next to Leo; after the snap he waves at Leo's eyes ("jesi ti tu?") + picks his nose; the bench --- */
    const leoFace = headAt(LEO0, GY, LS_, {});
    {
      const X3 = l3X(t), w3 = l3Walk(t);
      let st = { x: X3 - L3X, mood: "flat", look: X3 < 100 ? -8 : -5, head: 1.2 * Math.sin(t * 1.3), bob: 1.2 * Math.sin(t * 2) + 5 * Math.abs(walk(0.24)) + 5 * Math.abs(w3), blink: blink(t, 2.4), legL: 14 * walk(0.24) + 14 * w3, legR: -14 * walk(0.24) - 14 * w3, on: enter, noR: 0 };
      const nose = t >= c.snap && t < c.pointDoor + 0.2, wave = t >= c.wave && t < LE("v06") - 0.05;
      if (nose) Object.assign(st, { mood: "dead", noR: 1, look: -8, head: -2 });
      if (wave) st.noL = 1;
      if (t >= c.snap && t < c.morning) st.mood = "dead";
      if (morn) Object.assign(st, { x: BX[2] - L3X, y: 0, sit: BSIT, noL: 1, noR: 1, mood: t >= LS("v10") && t < LE("v10") ? "cheer" : "smile", look: -2, head: 0, bob: 0, legL: 0, legR: 0, lean: 0, cross: 0 });
      P2.pose(byId(morn ? "l3f" : "l3"), st); P2.pose(byId(morn ? "l3" : "l3f"), { on: false });
      setA("lpB2", "opacity", morn ? 1 : 0); setA("lpB2", "transform", ""); setA("birds", "opacity", 0);
      if (nose) { const B = shoulder(L3X, GY, 1, st, 1), H = headAt(L3X, GY, 1, st); drawArm("l3N", B, [H[0] + 8, H[1] + 22 + 3 * Math.sin(t * 9)], 1, { need: 150, point: 1, rot: -20 }); } else drawArm("l3N", [0, 0], [0, 0], 1, { off: 1 });
      /* the wave: his left hand, palm open, side to side in front of Leo's eyes (drawn over Leo: layer "l3W") */
      if (wave) { const A = shoulder(L3X, GY, 1, st, 0), u = E(c.wave, c.wave + 0.14, t, eo), sw = 26 * Math.sin((t - c.wave) * 17);
        drawArm("l3W", A, L2([A[0] - 10, A[1] + 110], [leoFace[0] + 6 + sw, leoFace[1] + 4], u), 0, { need: 170, palm: 1, sleeve: 0.86 }); }
      else drawArm("l3W", [0, 0], [0, 0], 0, { off: 1 });
      if (morn) { const st2 = Object.assign({}, st, { x: 0 }); const a = shoulder(BX[2], GY, 1, st2, 0), b = shoulder(BX[2], GY, 1, st2, 1); drawArm("bA4", a, [BX[2] - 34, 528], 0, { need: 150 }); drawArm("bA5", b, [BX[2] + 34, 528], 1, { need: 150 }); }
      else { drawArm("bA4", [0, 0], [0, 0], 0, { off: 1 }); drawArm("bA5", [0, 0], [0, 0], 0, { off: 1 }); }
    }
    /* --- Leo --- */
    {
      /* the snap-back: for its first 0.25 s Leo is EXACTLY the frame before the fantasy (same face, same pose, trimmer in hand) */
      const frozen = t >= c.snap && t < c.snap + 0.25, tL = frozen ? c.fight - 1 / 30 : t;
      const X = leoX(tL), jk = tL >= c.jacket - 0.4 && tL < c.ext, wl = Math.abs(X - leoX(tL - 0.05)) > 3 ? Math.sin(tL * 26) : 0;
      let st = { x: X - LEO0, s: LS_, noL: 1, noR: 1, mood: "flat", look: 0, head: 1.2 * Math.sin(tL * 1.5), bob: 1.4 * Math.sin(tL * 2.1) + 4 * Math.abs(wl), blink: blink(tL, 1.1), legL: 18 * wl, legR: -18 * wl };
      if (tL < c.toWin) st.mood = tL < c.capeOff ? "smile" : "smirk";
      else if (tL < c.doorBang) Object.assign(st, { mood: "cheer", look: -6 });
      else if (tL < c.twitch) Object.assign(st, { mood: "stern", look: tL < LS("v04") ? 4 : -4 });
      else if (tL < c.fight) { const tw = Math.floor((tL - c.twitch) / 0.09) % 3 === 0; Object.assign(st, { mood: "menace", blink: tw ? 1 : 0, head: 1.5 * Math.sin(tL * 30) * E(c.twitch, c.flick, tL), boil: E(c.twitch, c.fight, tL) * 0.8 }); }
      else if (tL < c.pointDoor) {
        /* the blank stare while Levat 3 waves (no blink, pupils dead ahead), the steam dies; on "tu?" he blinks and snaps out of it */
        Object.assign(st, { mood: "flat", look: 0, blink: 0, head: 0, bob: 0, boil: 0.8 * (1 - E(c.snap + 0.25, c.snap + 0.6, t)) });
        if (t >= c.wake) { st.blink = t < c.wake + 0.09 ? 1 : 0; st.mood = "surprised"; st.head = 7 * Math.sin((t - c.wake) * 38) * Math.exp(-(t - c.wake) * 6); }
      }
      else if (tL < c.jacket) Object.assign(st, { mood: tL < c.pointDoor + 0.25 ? "surprised" : "dead", look: 6 });
      else if (tL < c.ext) Object.assign(st, { mood: "smirk", look: -4, head: 3 * Math.sin(tL * 4) });
      else Object.assign(st, { mood: tL >= LS("v11") ? "smirk" : "smile", look: tL >= LS("v11") ? 0 : -6 });
      P2.pose(byId(jk ? "leoJ" : "leo"), st); P2.pose(byId(jk ? "leo" : "leoJ"), { on: false });
      const A = shoulder(LEO0, GY, LS_, st, 0), B = shoulder(LEO0, GY, LS_, st, 1), sl = jk ? LOOK.leoJ.shirt : LOOK.leo.shirt;
      ["lA", "lB"].forEach((id) => byId(id).querySelectorAll(".sl").forEach((e) => e.setAttribute("stroke", sl)));
      const relax = (P, side) => [P[0] + (side ? 18 : -18), P[1] + 128];
      let HA = relax(A, 0), HB = relax(B, 1), clip = 1, keys = 0, capeH = 0, ptB = 0, slv = jk ? 0.86 : -0.6;
      /* frame 0 → the cape: his left hand (viewer-left) pulls it off the client */
      if (tL < c.toWin) { const k = E(c.capeOff - 0.3, c.capeOff, tL); HA = L2([A[0] - 70, A[1] + 60], [A[0] - 40, A[1] - 120], E(c.capeOff, c.capeOff + 0.2, tL, eo)); if (tL < c.capeOff) HA = L2([A[0] - 60, A[1] + 90], [A[0] - 92, A[1] + 50], k); HB = [B[0] + 30, B[1] + 100]; }
      if (tL >= c.snap && tL < c.morning) {
        if (tL >= c.pointDoor && tL < c.jacket - 0.4) { const p = E(c.pointDoor - 0.06, c.pointDoor + 0.12, tL, eo); HB = L2(HB, [B[0] + 150, B[1] - 130], p); ptB = p > 0.5; clip = 0; }
        if (jk) { clip = 0; keys = 1; HB = [B[0] + 26 + 10 * Math.sin(tL * 9), B[1] + 100]; if (tL >= c.dark - 0.2) { HB = L2([B[0] + 26, B[1] + 110], [SWX - 10, 24], E(c.dark - 0.2, c.dark - 0.02, tL, eo)); } HA = [A[0] - 20, A[1] + 120]; }
      } else if (morn && tL >= c.cape - 0.1) { clip = 0; capeH = 2; const k = E(c.cape - 0.1, c.cape + 0.15, tL, eo); HA = L2([A[0] - 20, A[1] + 110], [A[0] - 120, A[1] - 40], k); HB = L2([B[0] + 20, B[1] + 110], [B[0] + 60, B[1] - 60], k); }
      drawArm("lA", A, HA, 0, { need: 150, sleeve: slv }); drawArm("lB", B, HB, 1, { need: 150, sleeve: slv, point: ptB, rot: 0 });
      place("clip", [HB[0], HB[1] - 26], 0, 1, clip);
      place("keys", [HA[0], HA[1] + 24 + 6 * Math.sin(tL * 11)], 10 * Math.sin(tL * 11), 1, keys);
      if (capeH === 2) { setA("capeH", "opacity", 1); setA("capeH", "transform", `translate(${f1(HA[0])} ${f1(HA[1])}) rotate(${f1(lerp(60, -10, E(c.cape - 0.1, c.cape + 0.15, tL, eo)))}) scale(${f1(lerp(0.4, 1.05, E(c.cape - 0.1, c.cape + 0.15, tL, eo)))} 1)`); }
      else setA("capeH", "opacity", 0);
    }
  }
  function TOPC() { return [0, CDY - 432 + SIT]; }

  /* ================= STREET: one frame ================= */
  function poseStreet(t) {
    poseClock("kc", -320, -300, 1200);
    const k = E(c.lock + 0.12, c.car - 0.06, t, (q) => q), X = lerp(60, -380, k), w = k > 0 && k < 1 ? Math.sin(t * 28) : 0, inCar = t >= c.car;
    const st = { x: X - 60, mood: "cheer", look: k > 0 ? -8 : 6, bob: 5 * Math.abs(w), legL: 26 * w, legR: -26 * w, head: 3 * Math.sin(t * 6), noL: 1, noR: 1, on: !inCar, lean: -8 * (k > 0 && k < 1 ? 1 : 0) };
    P2.pose(byId("leoS"), st);
    const B = shoulder(60, GY, 1, st, 1), A = shoulder(60, GY, 1, st, 0);
    const H = t < c.lock + 0.12 ? [B[0] - 40, B[1] + 40] : [B[0] + 30, B[1] + 110 + 10 * w];
    drawArm("sA", B, H, 1, { need: 150, off: inCar });
    place("keysS", [H[0] + 6, H[1] + 14], t < c.lock + 0.12 ? -90 * E(c.lock - 0.05, c.lock + 0.05, t) : 20 * Math.sin(t * 12), 1, inCar ? 0 : 1);
    P2.pose(byId("curaS"), { mood: t >= c.smile ? "cheer" : "flat", look: t >= c.car ? -2 : 6, blink: blink(t, 0.6), head: t >= c.smile ? -4 : 0, noL: 1, noR: 1 });
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const shake = (C0, t, t0, a = 1, d = 0.25) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { x: C0.x + 16 * a * j * Math.sin((t - t0) * 90), y: C0.y + 12 * a * j * Math.sin((t - t0) * 77), r: C0.r + 1.2 * a * j * Math.sin((t - t0) * 60) }); };
  /* a punch-in: the lens jumps in by a (×k) on the impact and settles back over 0.25 s */
  const punchIn = (C0, t, t0, a = 0.08, d = 0.25) => { if (t < t0 || t > t0 + d) return C0; const j = Math.pow(1 - (t - t0) / d, 2), k = 1000 / (1000 - C0.z) * (1 + a * j); return Object.assign({}, C0, { z: 1000 - 1000 / k }); };
  const SH = {
    hook: cam(-262, 250, 2.1), hook2: cam(-270, 240, 2.26),
    win: cam(-720, 244, 1.6), win2: cam(-724, 236, 1.7),
    door: cam(400, 262, 1.62), door2: cam(390, 252, 1.76),
    leoC: cam(LEO0, 210, 2.6), leoC2: cam(LEO0, 200, 2.78),
    chair: cam(-270, 262, 1.85), chair2: cam(-262, 256, 1.96),
    twitch: cam(LEO0, 236, 2.5), twitch2: cam(LEO0, 226, 2.75),
    fw: cam(40, 262, 1.2), f1: cam(220, 170, 1.6), f2: cam(-140, 250, 1.45), f3: cam(380, 220, 1.7),
    air: cam(L3X - 70, -290, 1.9), air2: cam(L3X - 70, -300, 2.1), bench: cam(BX[1], 236, 1.9), bench2: cam(BX[1], 232, 2.05),
    eyes: cam(LEO0, 250, 3.4),
    m1: cam(120, 330, 1.68), m1b: cam(150, 325, 1.76), m2: cam(-40, 330, 1.72), m2b: cam(-55, 326, 1.8),
    m3: cam(130, 190, 1.22), m3b: cam(150, 200, 1.27), m4: cam(150, 290, 1.42), m4b: cam(240, 282, 1.36),
    wave: cam(-40, 262, 1.3), wave2: cam(-30, 258, 1.36),
    snap: cam(40, 262, 1.15), l3: cam(L3X, 210, 2.5), l3b: cam(L3X, 206, 2.66),
    point: cam(170, 236, 1.2), stk: cam(DOORX, -86, 3.0, 0, 1100), stk2: cam(DOORX, -86, 3.25, 0, 1100),
    l1: cam(L1X, 210, 2.5), l1b: cam(L1X, 206, 2.7),
    sw: cam(SWX - 140, 230, 2.0), sw2: cam(SWX - 140, 220, 2.2),
    ext: cam(-250, 290, 1.25), ext2: cam(-262, 286, 1.32),
    morn: cam(BX[1], 290, 1.9), morn2: cam(BX[1], 282, 2.04), cape: cam(-280, 236, 2.15), cape2: cam(-280, 228, 2.3),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    let C0, s = "shop";
    if (t < c.toWin) C0 = mixC(SH.hook, SH.hook2, sm(0, c.toWin, t));
    else if (t < c.doorBang) C0 = W(SH.hook2, mixC(SH.win, SH.win2, sm(c.toWin, c.doorBang, t)), c.toWin, 0.26);
    else if (t < c.leoFace) C0 = W(SH.win2, mixC(SH.door, SH.door2, sm(c.doorBang, c.leoFace, t)), c.doorBang, 0.24);
    else if (t < c.chairDrop - 0.2) C0 = W(SH.door2, mixC(SH.leoC, SH.leoC2, sm(c.leoFace, c.chairDrop, t)), c.leoFace, 0.22);
    else if (t < c.twitch) C0 = W(SH.leoC2, mixC(SH.chair, SH.chair2, sm(c.chairDrop, c.twitch, t)), c.chairDrop - 0.2, 0.26);
    /* round 2: the push goes on into Leo's eyes (from the flicker), then the HARD switch to the fight */
    else if (t < c.fight) C0 = mixC(W(SH.chair2, mixC(SH.twitch, SH.twitch2, sm(c.twitch, c.flick, t)), c.twitch, 0.2), SH.eyes, E(c.flick - 0.1, c.fight, t, (q) => q * q));
    else if (t < c.snap) {
      /* the fight: four continuous moves that follow the action (no cuts): Leo vs Levat 1 → whip left to Levat 2 → out wide for the
         uppercut + the double KO → follow the KO out to the door. A punch-in on every impact, a shake on every hit. */
      const w1 = c.cross + 0.2, w2 = c.hook + 0.16, w3 = c.bonk + 0.26;
      if (t < w1) C0 = mixC(SH.m1, SH.m1b, sm(c.fight, w1, t));
      else if (t < w2) C0 = W(SH.m1b, mixC(SH.m2, SH.m2b, sm(w1, w2, t)), w1, 0.15);
      else if (t < w3) C0 = W(SH.m2b, mixC(SH.m3, SH.m3b, sm(w2, w3, t)), w2, 0.16);
      else C0 = W(SH.m3b, mixC(SH.m4, SH.m4b, E(c.ko, c.ko + 0.55, t, e3)), w3, 0.2);
      for (const h of c.hits) { const big = h === c.cross || h === c.upper || h === c.bonk || h === c.ko; C0 = punchIn(C0, t, h, big ? 0.1 : 0.06); C0 = shake(C0, t, h, big ? 1.2 : 0.75, big ? 0.28 : 0.2); }
      C0 = shake(C0, t, c.honkF, 0.5);
    }
    /* the snap-back: Leo's SAME eye shot as right before the fantasy (hard cut), then the camera pulls back: the three, untouched */
    else if (t < c.pointDoor - 0.06) C0 = t < c.pull ? SH.eyes : W(SH.eyes, mixC(SH.wave, SH.wave2, sm(c.pull + 0.55, c.pointDoor, t)), c.pull, 0.55, e3);
    else if (t < c.sticker) C0 = W(SH.wave2, SH.point, c.pointDoor - 0.06, 0.24);
    else if (t < c.webIn + 0.1) C0 = W(SH.point, mixC(SH.stk, SH.stk2, sm(c.sticker, c.webIn, t)), c.sticker, 0.24);
    else if (t < c.jacket - 0.06) C0 = W(SH.l1, SH.l1b, c.webIn + 0.1, c.jacket - c.webIn, (q) => q);
    else if (t < c.ext) C0 = W(SH.l1b, mixC(SH.sw, SH.sw2, sm(c.jacket, c.ext, t)), c.jacket - 0.06, 0.22);
    else if (t < c.morning) { s = "street"; C0 = mixC(SH.ext, SH.ext2, sm(c.ext, c.morning, t)); const o = clamp((t - (c.morning - WH)) / WH); C0 = Object.assign({}, C0, { x: C0.x - 600 * o * o * o }); }
    else if (t < c.cape - 0.1) { const i = 1 - clamp((t - c.morning) / WH); C0 = mixC(SH.morn, SH.morn2, sm(c.morning, c.cape, t)); C0 = Object.assign({}, C0, { x: C0.x + 600 * i * i * i }); }
    else C0 = W(SH.morn2, mixC(SH.cape, SH.cape2, sm(c.cape, c.filmEnd, t)), c.cape - 0.1, 0.24);
    if (s === "shop") { C0 = jolt(C0, t, c.chairDrop, 1); C0 = jolt(C0, t, c.doorBang, 1.3); C0 = jolt(C0, t, c.honk1, 0.6); }
    return { s, C: drift(C0, t, FANT(t) ? 0.2 : 0.35) };
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet(); streetSet();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.snap - 0.05, c.pull], [c.sticker + 0.1, c.webIn + 0.2]];
  const POSE = { shop: poseShop, street: poseStreet };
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
    POSE[sh.s](t);
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    const bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; v10 = one bubble, three tails ================= */
  const HEAD = {
    leo: (t) => [1000, leoX(t) + 4, GY - 372 * LS_],
    l1: () => [1000, L1X - 4, GY - 366], l3: (t) => [1000, l3X(t) - 4, GY - 366],
    l2: (t) => (t >= c.chairDrop - 0.05 ? [1000, CX - 4, CDY - 366 + SIT] : [1000, L2X, GY - 366]),
    b0: () => [1000, BX[0], GY - 366 + BSIT], b1: () => [1000, BX[1], GY - 366 + BSIT], b2: () => [1000, BX[2], GY - 366 + BSIT],
  };
  const g = 0.07;
  const BUBS = [
    { who: "leo", a: -0.3, b: wT("v01", "a") - 0.04, lines: ["Pet do osam, zadnja", "mušterija gotova,"], bot: 700 },
    { who: "leo", a: wT("v01", "a") - 0.04, b: LS("v02") - g, lines: ["a cura me čeka", "u autu."], at: wT("v01", "autu") },
    { who: "l1", a: LS("v02") - 0.05, b: wT("v02", "dvije") - 0.04, lines: ["Brate, nas trojicu", "na nulu,"], at: wT("v02", "nulu") },
    { who: "l1", a: wT("v02", "dvije") - 0.04, b: LS("v03") - g, lines: ["dvije minute", "svaki."], at: wT("v02", "svaki") },
    { who: "leo", a: LS("v03") - 0.05, b: wT("v03", "samo") - 0.04, lines: ["Ni „selam“,", "ni „radiš li“."], at: wT("v03", "radiš") },
    { who: "leo", a: wT("v03", "samo") - 0.04, b: LS("v04") - 0.02, lines: ["Samo „na nulu“."], at: wT("v03", "nulu") },
    { who: "l2", a: LS("v04") - 0.02, b: wT("v04", "nula") - 0.04, lines: ["Ajde ba,", "šta se mrštiš,"], at: wT("v04", "mrštiš") },
    { who: "l2", a: wT("v04", "nula") - 0.04, b: LS("v05") - g, lines: ["nula je to."], at: wT("v04", "to") },
    { who: "leo", a: LS("v05") - 0.05, b: wT("v05", "ja") - 0.04, lines: ["Nula je", "dvije minute."], at: wT("v05", "minute") },
    { who: "leo", a: wT("v05", "ja") - 0.04, b: c.fight - 0.02, lines: ["Ja sam s curom", "od osam."], at: wT("v05", "osam") },
    { who: "l3", a: LS("v06") - 0.05, b: LS("v07") - g, lines: ["Brate,", "jesi ti tu?"], at: wT("v06", "tu") },
    { who: "leo", a: LS("v07") - 0.05, b: c.sticker + 0.02, lines: ["Link je na vratima."], at: c.pointDoor + 0.2 },
    { who: "leo", a: c.sticker + 0.02, b: c.webIn - 0.02, lines: ["Zakažite se."], bot: 330 },
    { who: "l1", a: LS("v08") - 0.05, b: LS("v09") - g, lines: ["A što ne danas?!"], bot: 330 /* round 4: above the held phone (rim top ≈ 404), never over the booking */, at: c.outrage + 0.1 },
    { who: "leo", a: LS("v09") - 0.05, b: c.ext - 0.04, lines: ["Jer je danas cura."], at: wT("v09", "cura") },
    { who: "b1", tails: ["b0", "b1", "b2"], a: LS("v10") - 0.05, b: LS("v11") - g, lines: ["Dobro jutro,", "majstore!"], at: LS("v10") + 0.3 },
    { who: "leo", a: LS("v11") - 0.05, b: c.cta, lines: ["Vidi kako ste fini", "kad imate termin."], at: wT("v11", "termin") },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 200, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><path id="bubX" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => Fit.w(ln, "Plus Jakarta Sans|800", BF, -0.5))) * 1.02; const H = H_OF(B.lines.length);
      if (!B.bot) { const at = B.at ?? (B.a + B.b) / 2, h = HEAD[B.who](at); B.Bm = proj(h[0], h[1], h[2], shot(at).C)[1] - GAP; } else B.Bm = B.bot;
      B.Bm = Math.max(B.Bm, TMIN + H); B.Tp = B.Bm - H; }
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  /* the bubble outline with one or more tails on the bottom edge (or one on the top edge when the speaker is above) */
  function bubPath(L, Tp, R, Bm, tails) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`;
    const ups = tails.filter(([, ty]) => ty < Tp).map(([tx, ty]) => [clamp(tx, L + r + hw + 6, R - r - hw - 6), tx, ty]).sort((a, b) => a[0] - b[0]);
    const dns = tails.filter(([, ty]) => ty >= Tp).map(([tx, ty]) => [clamp(tx, L + r + hw + 6, R - r - hw - 6), tx, ty]).sort((a, b) => b[0] - a[0]);
    let d = `M${P(L + r, Tp)} `; for (const [bx, tx, ty] of ups) d += `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} `;
    d += `H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} `;
    for (const [bx, tx, ty] of dns) d += `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `;
    return d + `H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  let bubLast = "";
  function bubbleAt(t, C0) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2;
    const tails = (B.tails || [B.who]).map((who) => {
      const h = B.toward && !B.tails ? B.toward : HEAD[who](t), [hx, hy] = proj(h[0], h[1], h[2], C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62);
      if (hy < B.Tp) { const dx = X - bx, dy = Math.min(-46, hy + 6 - B.Tp), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); return [bx + dx * m, B.Tp + dy * m]; }
      const dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); return [bx + dx * m, B.Bm + dy * m]; });
    const d = bubPath(L, B.Tp, R, B.Bm, tails), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    const ox = 540, oy = (B.Tp + B.Bm) / 2;
    G.setAttribute("transform", `translate(${f1(ox)} ${f1(oy)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-ox)} ${f1(-oy)})`); G.setAttribute("opacity", 1);
  }

  function finish() {
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
