/* episodes/plata-picture.js: the picture of "Kolika je plata?" (Z.picture), a pure function of t. All times are cues (episodes/plata-cues.js).
   SET "shop", left to right: glass door (x -860 … -660) | shop window (x -600 … 205), the bench under its left part | chair (x 0) in front of its right part | Kenan (x ~180) | wall with mirror, sign, shelf.
   World: floor FY 640, a person is 440 high (head r 60), a sitting head's centre is at y 374. People are placed by their HEAD: headTo(state, [x, y, lean, tilt]).
   THE STREET is one drawing in car units (ground y 0, sedan's nose x 0) laid behind the window in SCREEN px: every shot says where the cars stand: car: [nose x, ground y, scale]. So they are never hidden by accident.
   Paint order: street | wall | door | Senad | bench | chair | Faruk, Tarik, Dino | Kenan | jacket's back | Edin in the chair | jacket's front, twenty | front arms | Edin standing (door, walk, jump)
   SET "out" (c.out … c.flop): the same window seen from the street, in screen px. The wreck is the SAME drawing (#crAll), moved over and mirrored (carTo). */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, INK, CHROME, CHROME2, planks, zArm, S, cam, mixC, txt } = W;
  const L = CAST.LOOK, FY = 640, PI = Math.PI, sin = Math.sin, cos = Math.cos, D2R = PI / 180, ES = L.edC.skin, KS = S.b, CR = CAST.CREAM;
  const { g, pulse, ease, pick, mv, onHead, hrot, sm3, trimmer, flatHand, backPhone, openHand, fist, pointH, legsG, base, say, lk, tip, put } = KIT(W, FY);
  const DX0 = -860, DX1 = -660, WN = { x0: -600, y0: -520, x1: 205, y1: 440 }, SEAT = { dino: -235, faruk: -341, tarik: -447 }, KX = 178, wd = (id, n) => W.LINES[id].words[n];
  /* motion: ov = eases in with a soft overshoot (5 %) · osc = a decaying swing from a on · easeL = the same keys 2 frames later (the head follows the eyes; hard cuts, d <= 0.02, stay hard) */
  const ov = (x) => { const s = 1.15, u = x - 1; return 1 + (s + 1) * u * u * u + s * u * u; }, sq = (x) => x * x, osc = (t, a, m, fr, d) => (t > a ? m * Math.exp(-(t - a) * d) * sin((t - a) * fr) : 0), bell = (t, a, b) => (t > a && t < b ? sin((t - a) / (b - a) * PI) : 0);
  const easeL = (t, ks, L = 0.067) => ease(t, ks.map((q) => [q[2] != null && q[2] <= 0.02 ? q[0] : q[0] + L, q[1], q[2]]));
  /* moments of the picture's own (all from c.*) */
  const M = { land: c.jump + 0.3, chair: c.sit + 0.08, capeOff: c.sit + 0.02, capeOn: c.cape + 0.17, catch: c.one + 0.12, run1: c.cr1 - 0.42, bum: c.cr2 + 0.5, step: c.go, swap: c.go + 0.27, noteEnd: c.jk2 + 0.2, jkUp: c.jk2 - 0.08 };

  /* ================= the street (winter, grey and bright), in car units ================= */
  const FRAME = "#33343A", WOOD = "#8E6A45", WOOD2 = "#6E5134", LEATHER = "#2B2C30", LEATH2 = "#1E1F22", SNOW = "#F6F9FB";
  function street() {
    let s = rect(-3000, -2600, 6000, 2700, "#DCE5EA");
    [[-2100, 330, "#C9B79E", -760], [-1760, 300, "#B9A6A0", -900], [-1450, 340, "#D3C4A6", -700], [-1100, 290, "#AEB6B4", -860], [-800, 330, "#C7AD98", -740], [-460, 300, "#D6CBB4", -930], [-150, 330, "#B4AFA8", -780], [190, 310, "#CDB59D", -880], [510, 340, "#AFB8B8", -720], [860, 330, "#D3C4A6", -900]].forEach(([x, w, col, y], i) => {
      s += rect(x, y, w, -y, col) + rect(x - 9, y - 18, w + 18, 20, "#8E857E", 3) + `<path d="M${x - 12} ${y - 16} Q${x + w * 0.2} ${y - 34} ${x + w * 0.5} ${y - 27} T${x + w + 12} ${y - 16}Z" fill="${SNOW}"/>`;
      for (let r = 0; r < 8; r++) for (let q = 0; q < Math.floor(w / 92); q++) { const X = x + 26 + q * 92, Y = y + 48 + r * 128; if (Y > -170) continue; s += rect(X, Y, 48, 74, (i * 3 + r + q * 2) % 5 ? "#8C9FA9" : "#F1DFAE", 3) + rect(X - 4, Y + 72, 56, 8, SNOW, 3); }
      s += rect(x, -96, w, 96, "rgba(60,60,70,.12)"); });
    s += rect(-3000, -44, 6000, 60, "#C4C9CC") + rect(-3000, -26, 6000, 8, "#A9AFB3") + rect(-3000, -18, 6000, 46, "#7F868D") + rect(-3000, 26, 6000, 11, "#D4D8DA") + rect(-3000, 37, 6000, 900, "#BFC5C9");
    [[-1500, 240], [-980, 170], [-300, 210], [230, 260], [700, 220]].forEach(([x, w]) => { s += `<path d="M${x} 38 Q${x + w * 0.2} 12 ${x + w * 0.45} 18 Q${x + w * 0.75} 8 ${x + w} 38Z" fill="${SNOW}"/>`; });
    for (let i = 0; i < 9; i++) s += ell(-1700 + i * 330, 92 + (i * 37) % 60, 90 + (i * 23) % 50, 9, "#DDE3E6");
    return s;
  }
  const BITS = [];
  [[0, -590, -100, 9, "#D8362E"], [1, 6, -84, 8, "#EAF4F8"]].forEach(([h, X, Y, n, col]) => { for (let i = 0; i < n; i++) BITS.push({ h, X, Y: Y + (i * 13) % 26, vx: (h ? 1 : -1) * (((i * 0.618 + 0.21) % 1) - (h ? 0.55 : 0.34)) * 250, up: 34 + ((i * 0.414 + 0.3) % 1) * 96, y1: -6 + ((i * 0.732 + 0.1) % 1) * 32, r: 140 + (i * 97) % 300, s: 0.7 + ((i * 53) % 60) / 100, col: i % 4 === 3 ? (h ? "#8FA7B5" : "#F3E3C0") : col }); });
  const bitsG = BITS.map((b, i) => `<g id="bit${i}" opacity="0"><path d="M-7 -4 L6 -6 L8 5 L-4 6Z" fill="${b.col}" stroke="rgba(20,20,30,.35)" stroke-width="1"/></g>`).join("");
  const poseBits = (t) => BITS.forEach((b, i) => { const t0 = b.h ? c.cr2 : c.cr1, u = clamp((t - t0) / (0.34 + b.up / 400)), on = t >= t0 ? 1 : 0; setO("bit" + i, on); if (on) setT("bit" + i, `translate(${f1(b.X + (b.h ? X2 : 0) + b.vx * u)} ${f1(lerp(b.Y, b.y1, u * u) - b.up * sin(u * PI))}) rotate(${f1(b.r * u)}) scale(${b.s})`); });
  const BOLLARD = rect(-1262, -70, 44, 78, "#A3A8AB", 10) + rect(-1266, -84, 52, 22, "#B8BDC0", 9) + `<path d="M-1266 -80 Q-1240 -98 -1214 -80Z" fill="${SNOW}"/>` + rect(-1262, -46, 44, 12, "#C8343B");
  /* a pigeon on the lamp post (looks about now and then); the second crunch scares it away. Origin = its feet, beak to the left */
  const BIRD = `<g id="bird"><g id="birdL"><path d="M-4 -12 V0 M5 -12 V0" stroke="#C4574B" stroke-width="2.6" stroke-linecap="round"/></g><path d="M-19 -24 Q-14 -41 4 -38 Q22 -34 44 -13 L27 -14 Q14 -7 -2 -8 Q-19 -10 -19 -24Z" fill="#76818E"/><path d="M27 -20 L47 -13 L43 -8 L25 -13Z" fill="#46505C"/><path id="birdF" d="M-6 -34 Q12 -36 33 -17 Q12 -10 -2 -18Z" fill="#5B6673"/><path id="birdW" d="M-8 -32 Q2 -74 34 -88 Q30 -52 18 -26Z" fill="#525C69"/><g id="birdH"><path d="M-22 -26 Q-25 -46 -13 -48 Q-2 -46 -4 -30Z" fill="#4E6B6A"/>${circ(-14, -44, 8.6, "#66717E")}<path d="M-21 -46 L-32 -41.5 L-21 -40Z" fill="#D9A441"/>${circ(-16.5, -45.5, 2.5, "#F2C14B")}${circ(-16.8, -45.5, 1.3, "#141414")}</g></g>`;
  const poseBird = (t) => { const v = t - c.cr2 - 0.02, on = v < 1.05 ? 1 : 0; setO("bird", on); if (!on) return; const fly = v > 0 ? 1 : 0, hop = fly ? 0 : 1, a = t * 0.61, peck = 9 * bell(a % 1, 0.1, 0.24) - 7 * bell((a + 0.5) % 1, 0.05, 0.2);
    setT("bird", `translate(${f1(PX - 42 - (fly ? 250 * v + 210 * v * v : 0))} ${f1(-514 - (fly ? 200 * v + 640 * v * v : 0))}) rotate(${fly ? f1(16 * clamp(v * 6)) : 0}) scale(1.12)`); setO("birdW", fly); setO("birdF", hop); setO("birdL", hop); setT("birdH", `translate(${hop ? f1(peck * 0.3) : 0} ${hop ? f1(Math.abs(peck) * 0.2) : 0}) rotate(${f1(hop ? peck : -10)} -8 -32)`); if (fly) setT("birdW", `translate(4 -30) scale(1 ${(0.12 + 0.88 * cos(v * 38)).toFixed(3)}) translate(-4 30)`); };
  /* ================= the shop ================= */
  const stripes = (() => { let s = ""; for (let x = -1300; x < 1000; x += 34) s += rect(x, -900, 20, 1510, x % 68 ? "#C9D4C6" : "#BFCCBC"); return s; })();
  const wall = `<clipPath id="wc"><path clip-rule="evenodd" d="M-1500 -1200 H1300 V640 H-1500Z M${DX0} -60 H${DX1} V640 H${DX0}Z M${WN.x0} ${WN.y0} H${WN.x1} V${WN.y1} H${WN.x0}Z"/></clipPath><g clip-path="url(#wc)">${rect(-1500, -1200, 2800, 1840, "#E4E9DD")}${stripes}${rect(-1500, 604, 2800, 36, "#C9C7B8")}${rect(-1500, 600, 2800, 6, "#ABA996")}</g>`
    + path("M-470 -520 h60 L-690 300 v-116Z M-360 -520 h26 L-600 262 v-56Z M190 -520 h15 v90 L-60 440 h-60Z M205 -330 v60 L-6 440 h-22Z", "rgba(255,255,255,.1)", 'clip-path="url(#wcG)"') + `<clipPath id="wcG"><rect x="${WN.x0}" y="${WN.y0}" width="${WN.x1 - WN.x0}" height="${WN.y1 - WN.y0}"/></clipPath>`
    + `<g fill="none" stroke="${FRAME}"><rect x="${WN.x0}" y="${WN.y0}" width="${WN.x1 - WN.x0}" height="${WN.y1 - WN.y0}" stroke-width="13" rx="4"/><path d="M${DX0 - 7} 646 V-67 H${DX1 + 7} V646 M${DX0} 104 H${DX1}" stroke-width="15"/></g>` + rect(WN.x0 - 14, WN.y1, WN.x1 - WN.x0 + 28, 15, WOOD, 4);
  const mirror = rect(262, 96, 178, 380, FRAME, 24) + rect(273, 107, 156, 358, "#C9DDE3", 16) + path("M300 107 h34 l-60 150 v-70Z", "rgba(255,255,255,.4)") + rect(262, -36, 178, 104, INK, 15) + txt(351, 10, 41, "#E7C266", "BRKO", 'letter-spacing="3"') + txt(351, 50, 32, "#F2EFE6", "BARBER", 'letter-spacing="2"') + rect(236, 510, 250, 14, WOOD, 5) + rect(250, 450, 28, 60, "#2E7A78", 8) + rect(292, 462, 32, 48, "#C8343B", 8) + rect(340, 444, 24, 66, "#E0A93A", 7);
  /* the coat hook between door and window; his navy jacket hangs there while he is in the chair */
  const hook = `<g transform="translate(-352 0)">` + rect(-648, 196, 34, 10, WOOD, 4) + `<g id="coatH"><path d="M-660 226 Q-631 200 -602 226 L-592 380 Q-631 392 -670 380Z" fill="${CAST.NAVY}"/><path d="M-650 212 Q-631 232 -612 212 L-618 240 H-644Z" fill="#3A5286"/><path d="M-631 238 V384" stroke="#1C2A49" stroke-width="4"/></g>` + circ(-631, 208, 6, CHROME) + "</g>";
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58", vx: -200 };
  const doorAt = (a, C) => { const q = a * D2R, Wd = DX1 - DX0, P = (u, y) => { const x = DX0 + Wd * u * cos(q), z = Wd * u * sin(q), k = 1000 / (1000 - 0.62 * z); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; }, quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => P(u, y).map(f1).join(" ")).join(" L") + "Z";
    setA("dF", "d", quad(-0.01, 1.01, 108, 640) + quad(0.1, 0.9, 138, 612)); setA("dG", "d", quad(0.1, 0.9, 138, 612)); setA("dH", "d", `M${P(0.94, 392).map(f1).join(" ")} L${P(0.94, 468).map(f1).join(" ")}`); };
  const doorG = `<path id="dF" fill-rule="evenodd" fill="${FRAME}"/><path id="dG" fill="#CFE6EE" opacity=".24"/><path id="dH" stroke="#D9DCDF" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const bench = `<g id="benchG">` + rect(-512, 478, 344, 20, WOOD, 7) + [-500, -346, -190].map((x) => rect(x, 478, 12, 92, WOOD2, 3)).join("") + rect(-500, 580, 16, 64, WOOD2, 4) + rect(-196, 580, 16, 64, WOOD2, 4) + rect(-520, 560, 360, 24, "#A27B52", 7) + rect(-520, 576, 360, 8, WOOD2, 3) + `</g>`;
  const chairF = ell(0, 668, 130, 22, CHROME2) + ell(0, 660, 130, 18, CHROME), chairB = rect(-28, 606, 56, 48, CHROME, 8) + rect(-128, 380, 256, 214, LEATHER, 40) + rect(-104, 398, 208, 174, LEATH2, 30) + `<path d="M-92 391 Q0 383 92 391" stroke="rgba(255,255,255,.16)" stroke-width="5" fill="none" stroke-linecap="round"/>` + rect(-134, 566, 268, 48, LEATHER, 22) + rect(-134, 596, 268, 18, LEATH2, 8) + [-1, 1].map((q) => rect(q * 145 - 21, 494, 42, 104, LEATHER, 18) + rect(q * 145 - 27, 484, 54, 18, CHROME, 9)).join("");
  const shins = [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, 566, 30, 78, L.edC.pants, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, L.edC.boot); }).join("");
  const lap = (id, col) => g(id, [-1, 1].map((q) => rect(q * 26 - 15, 590, 30, 52, col, 10) + ell(q * 28, 644, 22, 10, "#1c1c1c") + rect(q * 25 - 23, 546, 46, 62, col, 21) + `<path d="M${q * 25 - 13} 560 Q${q * 25} 551 ${q * 25 + 13} 560" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("") + path("M-3 558 h6 v44 h-6Z", "rgba(0,0,0,.22)"));
  /* ================= props ================= */
  /* the cape on its way from Kenan's hands round Edin: the points of CAST's capeC, folded (u 0) → spread and on his shoulders (u 1), the hem trails behind */
  const CAPED = "M-38 180 Q-92 188 -112 228 Q-140 254 -144 302 L-138 342 Q-100 330 -72 348 Q-36 334 0 350 Q36 334 72 348 Q100 330 138 342 L144 302 Q140 254 112 228 Q92 188 38 180 Q0 192 -38 180Z", CAPEF = "M-74 264 Q-88 292 -82 332 M74 264 Q88 292 82 332 M-20 214 Q-30 270 -22 330 M28 214 Q36 270 30 330";
  const capeAt = (u, X, Y) => { const sx = lerp(0.2, 1, E(0.12, 0.86, u, sm3)) + 0.1 * bell(u, 0.6, 1), sy = lerp(0.62, 1, E(0, 0.8, u, sm3)), sh = 92 * bell(u, 0.02, 0.98), cx = lerp(KX - 52, X, sm3(u)), cy = lerp(404, Y, u) - 34 * sin(u * PI);
    return (d) => d.replace(/(-?\d+) (-?\d+)/g, (m, a, b) => { const h = (b - 180) / 170, x = +a; return f1(cx + x * sx + sh * h) + " " + f1(cy + (b - 180) * sy - 46 * bell(u, 0, 1) * h * h + 7 * bell(u, 0, 1) * sin(x * 0.05 + u * 7) * h); }); };
  const pinch = (id, sk) => g(id, rect(-16, -13, 31, 34, sk, 12) + [0, 1, 2].map((i) => rect(3 + i * 0.6, -11 + i * 9.4, 17, 10.2, sk, 5.1)).join("") + `<path d="M6 -1.4 H17 M6 8 H17" stroke="rgba(0,0,0,.18)" stroke-width="1.8" stroke-linecap="round"/>` + rect(-6, -44, 11.5, 40, sk, 5.7, 'transform="rotate(12 0 0)"') + rect(-17, -36, 11.5, 34, sk, 5.7, 'transform="rotate(26 -11 0)"') + `<path d="M-6 -30 L-9 -8" stroke="rgba(0,0,0,.18)" stroke-width="2" stroke-linecap="round"/>`, 'opacity="0"');
  const restHand = (id, sk) => g(id, `<path d="M-23 -12 Q-25 26 -4 30 Q20 30 24 -12Z" fill="${sk}"/>` + [[-17, -56, -1], [-5.8, -65, 0], [5.8, -64, 1], [17, -54, 2]].map(([x, y, r]) => `<rect x="${x - 6.6}" y="${y}" width="13.2" height="${-y + 2}" rx="6.6" fill="${sk}" transform="rotate(${r} ${x} 0)"/>`).join("") + `<path d="M-11.4 -10 L-11.8 -48 M0 -10 V-56 M11.4 -10 L12.2 -46" stroke="rgba(0,0,0,.17)" stroke-width="2.4" stroke-linecap="round"/><rect x="-6" y="-30" width="12" height="36" rx="6" fill="${sk}" transform="translate(-21 8) rotate(-22)"/><path d="M-17 12 Q-18 -2 -25 -14" stroke="rgba(0,0,0,.15)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* the car key in a fist, seen from the front: a dark fob over the fingers, the thumb on it; the little lamp + two arcs = pressed */
  const keyH = (id, sk) => g(id, rect(-15, -60, 30, 54, "#1D1F25", 9) + rect(-11, -56, 22, 20, "#3A3E48", 5) + circ(0, -26, 4.5, "#8A919C") + `<path d="M-6 -60 V-82 H6 V-60" fill="${CHROME}"/><path d="M6 -78 h5 M6 -70 h7" stroke="${CHROME}" stroke-width="4"/>` + rect(-19, -13, 37, 34, sk, 12) + [0, 1, 2, 3].map((i) => rect(-21 + [1, 0, 1, 3][i], -14 + i * 9, 34 - [1, 0, 1, 4][i], 10.2, sk, 5.1) + (i < 3 ? rect(-15, -5 + i * 9, 25, 1.6, "rgba(0,0,0,.18)") : "")).join("") + rect(4, -44, 12.5, 48, sk, 6.2, 'transform="rotate(-24 12 0)"') + `<path d="M-4 -40 Q0 -43 3 -40" stroke="rgba(0,0,0,.2)" stroke-width="2" fill="none"/>` + `<g id="${id}w" opacity="0" fill="none" stroke="#FFB52E" stroke-width="6" stroke-linecap="round"><path d="M20 -92 Q32 -80 32 -64"/><path d="M34 -106 Q51 -88 51 -64"/></g><circle id="${id}l" cx="0" cy="-48" r="4.5" fill="#FF9A1F" opacity="0"/>`, 'opacity="0"');
  /* the van keys: a ring with two keys hanging from a fist */
  const vanK = (id, sk) => g(id, `<circle cx="0" cy="26" r="13" fill="none" stroke="${CHROME2}" stroke-width="4"/><path d="M-6 36 L-14 66 h10 L0 38Z M4 38 L10 70 h9 L10 36Z" fill="${CHROME}" stroke="${CHROME2}" stroke-width="2"/>` + rect(-14, -17, 27, 36, sk, 11) + [0, 1, 2, 3].map((i) => rect(-17 + [2, 0, 1, 4][i], -19 + i * 9.6, 30 - [2, 0, 1, 4][i], 10.6, sk, 5.3) + (i < 3 ? rect(-13, -9.6 + i * 9.6, 22, 1.6, "rgba(0,0,0,.18)") : "")).join(""), 'opacity="0"');
  const helmet = `<path d="M-62 20 Q-66 -46 0 -50 Q66 -46 62 20Z" fill="#F2B91E"/><path d="M-14 -50 Q0 -58 14 -50 V18 H-14Z" fill="#FFD04A"/><path d="M-76 18 Q0 4 76 18 Q80 32 66 32 H-66 Q-80 32 -76 18Z" fill="#D99F10"/><path d="M-46 -8 Q-40 -32 -24 -38" stroke="rgba(255,255,255,.55)" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const jackTf = (st, up = 60) => `translate(${f1(st.x - 80)} ${f1(FY + (st.y || 0) - 432 + (up === 0 ? 0 : 0))}) rotate(${f1((st.lean || 0))} 80 300)`;

  const Zt = 1000, lay = (on, html) => ({ Z: Zt, on, html }), sv = (b) => svgAt(-1300, -1000, 2600, 2200, b);
  /* when each drawing is on */
  const door0 = (t) => t < c.de, walk = (t) => inW(t, c.shop, M.capeOn), up = (t) => inW(t, c.up18, c.out), chairE = (t) => t >= M.capeOn && !up(t);
  const senOn = (t) => inW(t, c.door - 0.02, c.k14) || inW(t, c.k15, M.swap), senXOn = (t) => inW(t, M.swap, c.one), farS = (t) => inW(t, c.k11, c.jk2 + 0.36), benchOn = (t) => !inW(t, c.one, c.up18) && t < c.k20;
  const kenOn = (t) => t >= c.shop && !inW(t, c.one, c.up18), jkOn = (t) => inW(t, c.jackL - 0.05, c.jk2 + 0.1);
  const manL = (n, look, on, o = {}) => [lay(on, P2.el(n, look, 0, FY)), lay(on, sv(lap(n + "L", look.pants) + ["0", "1"].map((i) => (o.ck ? zArm(n + i, look.shirt, look.skin).replace(`<g class="hd">`, `<path class="c1" fill="none" stroke="#B4683C" stroke-width="30" stroke-dasharray="6 14" opacity=".6"/><path class="c2" fill="none" stroke="#B4683C" stroke-width="5.5" opacity=".6"/><g class="hd">`) : zArm(n + i, look.shirt, look.skin))).join("") + ["0", "1"].map((i) => restHand(n + "h" + i, look.skin) + openHand(n + "o" + i, look.skin) + fist(n + "f" + i, look.skin)).join("") + (o.add || "")))];
  W.SET.shop = () => [
    { Z: Zt, scr: true, html: `<svg width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="stG">${street()}${BOLLARD}${CARS.html()}${BIRD}${bitsG}</g></svg>` },
    lay(senXOn, P2.el("senX", L.senad, 0, FY)), lay(senXOn, sv(zArm("sx0", L.senad.shirt, L.senad.skin) + zArm("sx1", L.senad.shirt, L.senad.skin) + fist("sxf", L.senad.skin) + vanK("sxK", L.senad.skin))),
    lay(null, sv(wall + planks(640, 1500, 640, FLOOR) + rect(DX0, 640, DX1 - DX0, 10, "#6B5138") + mirror + hook)), lay(null, sv(doorG)),
    lay(senOn, P2.el("sen", L.senad, 0, FY)), lay(senOn, sv(zArm("sen0", L.senad.shirt, L.senad.skin) + zArm("sen1", L.senad.shirt, L.senad.skin) + fist("senf0", L.senad.skin) + pointH("senP", L.senad.skin) + openHand("seno1", L.senad.skin) + vanK("senK", L.senad.skin))),
    lay(null, sv(bench + chairF + g("chairG", chairB))),
    ...manL("far", { ...L.faruk }, (t) => benchOn(t) && !farS(t)), ...manL("farS", { ...L.farukS }, (t) => benchOn(t) && farS(t), { ck: 1 }), ...manL("tar", L.tarik, benchOn, { add: backPhone("tarP", S.a, "#D8D4CA") }), lay(null, sv(g("jkA", CAST.JH, 'opacity="0"') + fist("jaf0", L.faruk.skin) + fist("jaf1", L.faruk.skin))), ...manL("din", L.dino, benchOn),
    lay(kenOn, P2.el("ken", L.kenan, 0, FY)),
    lay(kenOn, sv(zArm("k0b", L.kenan.shirt, KS))), lay(jkOn, sv(g("jkB", CAST.JB))), lay(chairE, sv(g("shE", shins))), lay(chairE, P2.el("edC", L.edC, 0, FY)), lay((t) => jkOn(t) && !up(t), sv(g("jkF", CAST.JF))),
    lay(null, sv(g("n20", CAST.NOTE, 'opacity="0"'))),
    lay(null, sv(zArm("eK", CR, ES) + keyH("key2", ES) + zArm("eL", CAST.CAPE, ES) + flatHand("eLh", ES) + g("tK", trimmer) + zArm("k1", L.kenan.shirt, KS) + zArm("k0", L.kenan.shirt, KS) + fist("fk0", KS) + fist("fk1", KS) + restHand("hk1", KS) + zArm("dA", L.dino.shirt, S.a) + g("n20b", CAST.NOTE, 'opacity="0"') + restHand("dAh", S.a) + fist("dAf", S.a) + pinch("dAp", S.a))),
    lay(up, P2.el("edU", L.edU, 0, FY)), lay(up, sv(g("jkU", CAST.JF) + zArm("eu0", CR, ES) + zArm("eu1", CR, ES) + restHand("euo0", ES) + restHand("euo1", ES))),
    lay(walk, P2.el("edR", L.edR, 0, FY)), lay(walk, sv(g("lapR", shins) + zArm("er0", CR, ES) + zArm("er1", CR, ES) + g("capeF", `<path id="cpA" fill="${CAST.CAPE}"/><path id="cpB" stroke="rgba(10,60,30,.2)" stroke-width="5" fill="none" stroke-linecap="round"/>`) + zArm("kc", L.kenan.shirt, KS) + fist("kcf", KS))),
    lay(door0, P2.el("edJ", L.edJ, 0, FY)), lay(door0, sv(zArm("ej1", CAST.NAVY, ES) + zArm("ej0", CAST.NAVY, ES) + keyH("key", ES) + fist("ejf", ES))),
  ];
  /* ================= Germany: a break on the building site ================= */
  W.SET.bau = () => {
    const site = rect(-900, -500, 1800, 1200, "#C9D1D6") + rect(-900, 250, 1800, 160, "#D7DDE0") + [[-420, 170, 300], [-250, 210, 240], [30, 150, 210], [190, 230, 280]].map(([x, w, h]) => rect(x, 470 - h, w, h, "#B4BDC3") + [0, 1, 2, 3].map((r) => [0, 1, 2, 3].slice(0, Math.floor(w / 46)).map((q) => rect(x + 14 + q * 46, 470 - h + 18 + r * 52, 22, 30, "#9FAAB1")).join("")).join("")).join("");
    const crane = `<g fill="none" stroke="#D8A21B" stroke-width="7"><path d="M-262 470 V-190 M-232 470 V-190 M-340 -112 H120 M-340 -136 H120"/></g><g stroke="#D8A21B" stroke-width="3.6" fill="none">${Array.from({ length: 14 }, (_, i) => `<path d="M-262 ${-180 + i * 46} L-232 ${-134 + i * 46} M-232 ${-180 + i * 46} L-262 ${-134 + i * 46}"/>`).join("")}${Array.from({ length: 15 }, (_, i) => `<path d="M${-330 + i * 30} -112 L${-315 + i * 30} -136 L${-300 + i * 30} -112"/>`).join("")}</g><path d="M60 -112 V-6" stroke="#4A4F55" stroke-width="3"/>` + rect(40, -8, 40, 22, "#8E4A36", 3) + rect(-364, -134, 44, 44, "#6F757B", 3);
    const sign = rect(-292, 52, 10, 640, "#7E858B") + rect(46, 52, 10, 640, "#7E858B") + rect(-303, 40, 372, 78, "#1C1D21", 8) + rect(-298, 45, 362, 68, "#FFC91F", 5) + txt(-117, 97, 53, "#16171A", "BAUSTELLE", 'letter-spacing="1.5"');
    const fence = rect(-900, 470, 1800, 400, "#A89C8A") + rect(-900, 466, 1800, 10, "#8F8474") + [-420, -330, -240, -150, -60, 30, 120, 210].map((x, i) => rect(x, 392, 84, 26, i % 2 ? "#F4F1E8" : "#D23B34")).join("") + [-424, -154, 116].map((x) => rect(x, 380, 9, 110, "#7E858B")).join("");
    let bricks = ""; for (let r = 0; r < 7; r++) for (let q = 0; q < 6; q++) bricks += rect(-330 + q * 40 - (r % 2) * 18, 600 - r * 21, 37, 18, (r * 3 + q) % 4 ? "#B65C42" : "#A24D36", 2);
    return [{ Z: 1000, html: svgAt(-900, -500, 1800, 1400, site + crane + sign + fence + bricks) }, { Z: 1000, html: P2.el("edW", L.edW, 0, FY) }, { Z: 1000, html: svgAt(-900, -500, 1800, 1400, g("helm", helmet) + zArm("ew1", L.edW.shirt, ES) + restHand("ewh", ES) + zArm("ew0", L.edW.shirt, ES)) }, { Z: 1000, html: `<div id="phB" style="position:absolute;left:0;top:0"></div>` }];
  };

  /* ================= the same window from the street (screen px): the shop behind the glass, him ON the glass, his car in front ================= */
  const OW = { x0: 60, y0: 404, x1: 1020, y1: 1262 }, OUTM = [["far", "farukO", L.farukS, 282, 566, 1.2, 8], ["tar", "tarikO", L.tarik, 146, 684, 1.24, 9], ["din", "dinoO", L.dino, 812, 566, 1.2, -8], ["ken", "kenO", L.kenan, 944, 688, 1.26, -9]];
  W.SET.out = () => {
    let ins = rect(40, 380, 1000, 900, "#D3DBCD"); for (let x = 40; x < 1040; x += 52) ins += rect(x, 380, 30, 900, (x / 52) % 2 < 1 ? "#BECABB" : "#B4C2B1");
    ins += rect(40, 1010, 1000, 280, "#A9835F") + rect(40, 1000, 1000, 12, "#8C8B7A") + rect(420, 470, 250, 330, FRAME, 26) + rect(434, 484, 222, 302, "#C3D6DC", 18) + [136, 952].map((x) => rect(x - 3, 380, 6, 60, "#3A3A3E") + `<path d="M${x - 46} 478 Q${x - 40} 432 ${x} 432 Q${x + 40} 432 ${x + 46} 478Z" fill="#2E2F34"/>` + ell(x, 479, 40, 9, "#FFE9B0")).join("") + rect(40, 380, 1000, 900, "rgba(30,36,40,.13)");
    const hole = `M-60 -60 H1140 V1980 H-60Z M${OW.x0} ${OW.y0} V${OW.y1} H${OW.x1} V${OW.y0}Z`, glass = `<clipPath id="ouG"><rect x="${OW.x0}" y="${OW.y0}" width="${OW.x1 - OW.x0}" height="${OW.y1 - OW.y0}"/></clipPath>`;
    let brick = ""; for (let r = 0; r < 34; r++) for (let q = -1; q < 11; q++) if ((r * 5 + q * 3) % 7 < 2) brick += rect(q * 112 + (r % 2) * 56, r * 48 - 40, 104, 40, (r + q) % 2 ? "#B7A88F" : "#C9BBA2", 4);
    const wallO = `<clipPath id="ouW"><path clip-rule="evenodd" d="${hole}"/></clipPath><g clip-path="url(#ouW)">${rect(-60, -60, 1200, 2040, "#C2B49B")}${brick}${rect(-60, 1300, 1200, 210, "#8C8071")}${rect(-60, 1296, 1200, 10, "#776C5F")}</g>` + rect(70, 226, 940, 132, INK, 16) + rect(70, 226, 940, 132, "none", 16, 'stroke="#E7C266" stroke-width="5"') + txt(330, 318, 82, "#E7C266", "BRKO", 'letter-spacing="5"') + txt(690, 318, 82, "#F2EFE6", "BARBER", 'letter-spacing="4"')
      + `<rect x="${OW.x0}" y="${OW.y0}" width="${OW.x1 - OW.x0}" height="${OW.y1 - OW.y0}" fill="none" stroke="${FRAME}" stroke-width="26" rx="6"/>` + rect(OW.x0 - 30, OW.y1 + 6, OW.x1 - OW.x0 + 60, 30, "#6E655A", 6) + `<path d="M${OW.x0 - 34} ${OW.y1 + 12} Q200 ${OW.y1 - 16} 420 ${OW.y1 - 2} T780 ${OW.y1 - 4} T${OW.x1 + 34} ${OW.y1 + 12}Z" fill="${SNOW}"/>`;
    const ground = rect(-60, 1500, 1200, 480, "#8A9097") + rect(-60, 1488, 1200, 22, "#C9CED1") + [[-40, 260], [330, 200], [760, 330]].map(([x, w]) => `<path d="M${x} 1504 Q${x + w * 0.2} 1470 ${x + w * 0.5} 1478 T${x + w} 1504Z" fill="${SNOW}"/>`).join("") + [[120, 1700, 180], [620, 1790, 240], [900, 1650, 120]].map(([x, y, r]) => ell(x, y, r, 16, "rgba(226,232,235,.75)")).join("");
    const el = (b) => svgAt(0, 0, 1080, 1920, b);
    return [lay(null, el(ins)), ...OUTM.flatMap(([, id, look]) => [lay(null, P2.el(id, look, 0, FY)), lay(null, el(zArm(id + "0", look.shirt, look.skin || KS) + zArm(id + "1", look.shirt, look.skin || KS)))]),
      lay(null, el(g("jkOB", CAST.JB))), lay(null, P2.el("edO", L.edO, 0, FY)), lay(null, el(g("jkOF", CAST.JF) + zArm("eo0", CR, ES) + zArm("eo1", CR, ES) + restHand("eoh0", ES) + restHand("eoh1", ES))),
      lay(null, el(`${glass}<g clip-path="url(#ouG)">${g("ouS", path("", "rgba(255,255,255,.2)", 'id="ouS0"') + path("", "rgba(255,255,255,.2)", 'id="ouS1"'))}${ell(0, 0, 100, 60, "#FFFFFF", 'id="ouF" opacity="0"')}${path("M120 404 h120 L-60 1262 h-130Z M300 404 h44 L42 1262 h-46Z M900 404 h120 v60 L640 1262 h-130Z", "rgba(255,255,255,.13)")}</g>` + wallO + ground + `<g id="ouC"></g>`))];
  };
  /* the one drawing of the cars goes to the set that is on */
  const carTo = (id) => { const h = byId(id), a = byId("crAll"); if (a && h && a.parentNode !== h) h.insertBefore(a, id === "stG" ? byId("bird") : null); };

  /* ================= the camera: straight cuts, slow pushes. SH(t0, x, y at sy, k, car [nose x, ground y, scale], { x2, k2, sy2, car2, d }) ================= */
  const SH = (t0, x, y, sy, k, car, o = {}) => ({ t0, A: cam(x, y + (960 - sy) / k, k), B: cam(o.x2 ?? x, (o.y2 ?? y) + (960 - (o.sy2 ?? sy)) / (o.k2 || k), o.k2 || k), car, car2: o.car2 || car, d: o.d, a: o.a || 0, f: o.f || sm3, s: o.s });
  const HS = 374;
  const SHOTS = [
    SH(0, -504, HS, 1246, 1.62, [1058, 966, 0.9], { k2: 1.68, x2: -508, car2: [1062, 962, 0.92] }),
    SH(c.de, -116, 314, 936, 2.75, null, { s: "bau" }),
    SH(c.shop, -170, HS, 1100, 1.9, [1010, 800, 0.8], { x2: 22, k2: 2.42, sy2: 1130, car2: [900, 800, 0.9], d: 0.95 }),
    SH(c.eyes - 0.35, 22, HS, 1130, 2.42, [900, 800, 0.9], { x2: -4, sy2: 1112, k2: 2.3, car2: [920, 676, 0.88], d: 0.9 }),
    SH(c.k5, -26, HS, 1200, 2.6, [940, 630, 0.9], { k2: 2.68 }), SH(c.k6, -22, HS, 1270, 2.72, [940, 760, 0.9], { k2: 2.8 }), SH(c.k7, 24, HS, 1290, 2.86, [900, 760, 0.95], { k2: 3.1, x2: 0, sy2: 1190, d: 1.7 }),
    SH(c.back9, -8, HS, 1230, 2.62, [930, 752, 0.9], { k2: 2.74 }),
    SH(c.jump, -346, 340, 1090, 2.46, [968, 590, 0.86], { k2: 2.52 }),
    SH(c.k11, -84, HS, 1130, 2.3, [960, 800, 0.88], { k2: 2.36 }), SH(c.k12, 62, HS, 1130, 2.5, [760, 800, 0.9], { k2: 2.56 }),
    SH(c.door - 0.02, -748, 300, 900, 3.05, [2150, 900, 1.25], { k2: 3.15 }), SH(c.win13, -392, HS, 1290, 1.7, [1040, 850, 0.8], { k2: 1.73 }),
    SH(c.k14, 0, HS, 1190, 3.3, [968, 694, 1.02], { k2: 3.42 }), SH(c.k15, -748, 300, 900, 3.05, [2150, 900, 1.25], { k2: 3.15 }),
    SH(c.one, 2, HS, 1296, 4.2, [985, 784, 0.82], {}),
    /* v7: starts closer (was 2.36), so that the cut from his big face does not read as a jump */
    SH(c.up18, 5, 300, 1218, 2.78, [928, 804, 0.792], { k2: 3.02, x2: 8, sy2: 1262, car2: [930, 806, 0.8], a: c.yell - c.up18 - 0.1, d: 0.17, f: eo }),
    /* v6: AU = one more step in (no cut, the same picture) */
    SH(c.yell2 - 0.02, 8, 300, 1262, 3.02, [930, 806, 0.8], { k2: 3.3, sy2: 1304, d: 0.12, f: eo }), SH(c.out, 540, 960, 960, 1, null, { s: "out", k2: 1.03 }), SH(c.flop, -66, HS, 1150, 2.3, [960, 790, 0.86], {}),
    SH(c.k20, 30, HS, 1210, 3.0, [800, 780, 0.94], { k2: 3.06 }),
  ];
  const shotI = (t) => { let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1].t0) i++; return i; };
  const shotQ = (t) => { const i = shotI(t), q = SHOTS[i], end = i < SHOTS.length - 1 ? SHOTS[i + 1].t0 : c.filmEnd; return [q, q.d ? E(q.t0 + q.a, q.t0 + q.a + q.d, t, q.f) : clamp((t - q.t0) / (end - q.t0))]; };
  const shake = (t) => { for (const [a, m] of [[c.cr1, 13], [c.slam, 14], [M.land, 6]]) { const v = t - a; if (v >= 0 && v < 0.3) return m * (1 - v / 0.3) * cos(v * 58); } return 0; };
  /* v6 the scream: 0..1 while his mouth is open; the picture jumps on MOOOJ, AU, TOOO and trembles as long as it lasts [px, px, degrees] */
  const T3 = [c.yell, c.yell2 + 0.03, wd("l16", 2)], yellK = (t) => (inW(t, c.yell - 0.12, c.slam) ? E(c.yell - 0.12, c.yell, t, sm3) * (1 - 0.6 * pulse(t, c.yell2 - 0.13, 0.17)) * (1 - 0.75 * pulse(t, T3[2] - 0.12, 0.15)) : 0);
  const quake = (t) => { if (!inW(t, c.yell - 0.02, c.slam)) return [0, 0, 0]; const u = t - c.yell + 0.02, a = 6 * yellK(t) + T3.reduce((v, q) => v + (t >= q ? 17 * Math.exp(-7.5 * (t - q)) : 0), 0); return [a * sin(u * 71), a * 0.8 * sin(u * 58 + 1), a * 0.04 * sin(u * 47 + 2)]; };
  function shot(t) {
    const [q, u] = shotQ(t); let C = mixC(q.A, q.B, u); const s = q.s || "shop";
    /* a hit shakes the picture once (the room here, the street in pose) */
    { const v = shake(t); if (v) C = { ...C, y: C.y - v * (1000 - C.z) / 1000 }; }
    { const [a, b, r] = quake(t); if (a || b) C = { ...C, x: C.x + a * (1000 - C.z) / 1000, y: C.y + b * (1000 - C.z) / 1000, r: C.r + r }; }
    return { s, C, noBlur: true };
  }
  const carPos = (t) => { const [q, u] = shotQ(t); return q.car ? q.car.map((v, i) => lerp(v, q.car2[i], u)) : null; };

  /* ================= the street action, in car units ================= */
  const T0 = CARS.touch(0, 0), V0 = T0 - 26, BACK = 150, PX = 62, X2 = PX + CARS.AT_POST;
  const DARK = [[0, 0.07], [0.13, 0.2], [0.27, 0.42], [0.47, 0.5]];
  /* ONE crash: he has already rolled back (hidden by the cut to c.one), charges, hits the tail (cr1) and shoves the car into the lamp post (cr2) in one go */
  function streetAt(t) {
    const h1 = E(c.cr1, c.cr1 + 0.07, t, eo), h2 = E(c.cr2 - 0.01, c.cr2 + 0.07, t, eo), x = X2 * E(c.cr1, c.cr2, t, (q) => q * (1.35 - 0.35 * q)) - 5 * bell(t, c.cr2 + 0.05, c.cr2 + 0.4);
    let vx; if (t < c.one) vx = V0; else if (t < c.cr1) vx = V0 - BACK + (T0 - V0 + BACK) * E(M.run1, c.cr1, t, (q) => Math.pow(q, 2.2)); else vx = CARS.touch(x, h1) - 11 * E(c.cr2 + 0.06, c.cr2 + 0.36, t, sm3);
    /* + = nose down: driving off lifts it, the hit throws it down */
    const vr = 0.6 * bell(t, M.catch - 0.06, M.catch + 0.05) - 2.6 * E(M.run1, M.run1 + 0.14, t, sm3) * (1 - E(c.cr1, c.cr1 + 0.05, t, lin)) + osc(t, c.cr1, 5, 19, 4.6);
    const u = clamp((t - c.light) / 0.2), u2 = clamp((t - c.light - 0.2) / 0.16), u3 = E(c.light + 0.36, c.light + 0.72, t, eo), run = t >= c.eng, pv = t - c.lamp, ps = pv < 0 ? 0 : -9 * (1 - Math.exp(-pv * 4) * cos(pv * 19));
    const bl = (a, d) => (inW(t, a, a + d) ? 1 : 0);
    return { x, rock: osc(t, c.cr1, 3.4, 18, 4.6), blink: Math.max(1 - E(0.07, 0.13, t, lin), bl(c.bip, 0.16), bl(c.bip2, 0.2), bl(c.bip3, 0.16), bl(c.bip4, 0.22)), hit1: h1, hit2: h2,
      lightX: lerp(-586, -612, u) - 16 * u2 - 13 * u3, lightY: lerp(-100, 9, u * u) - 12 * sin(u * PI) - 22 * sin(u2 * PI) - 4 * sin(u3 * PI), lightR: -120 * u - 130 * u2 - 110 * u3,
      vx, vrock: vr, t, vshake: !run ? 0 : t < M.catch ? 0.45 : t < M.catch + 0.12 ? 1.9 : 1, bum: h2 * (0.35 + 0.65 * E(M.bum - 0.09, M.bum, t, sq) - 0.2 * bell(t, M.bum, M.bum + 0.13)), vlamp: run ? 1 : 0, post: { x: PX, tilt: ps, dark: DARK.some(([a, b]) => pv >= a && pv < b) || pv >= 0.74 ? 1 : 0 }, senad: { mood: t >= c.cr1 + 0.04 ? "oops" : t >= c.one ? "push" : "calm", look: 5 } };
  }

  /* ================= the people ================= */
  const headTo = (o, [hx, hy, ln, tl]) => { const s = o.s || 1, a = ln * D2R, h = tl * D2R; o.lean = ln; o.head = tl - ln; o.x = hx - s * (130 * sin(a) + 64 * sin(h)); o.y = hy + s * (130 * cos(a) + 64 * cos(h)) - FY + s * 132; o.bob = 0; o.sitting = o.y > 44 && Math.abs(ln) < 13; o.noLegs = o.sitting ? 1 : 0; return o; };
  const br = (t, ph) => 1.1 * sin(t * 2.1 + ph);
  /* the picture of l4 and l19: three heads stacked on the left, Kenan on the right */
  const L4 = { dino: [-134, 400, 26, 8], tarik: [-196, 312, 29, 8], faruk: [-88, 194, 34, 12], kenan: [130, 296, -22, -9] };
  const seat = (n) => [SEAT[n], HS, 0, 0], LS4 = [-150, 386, 24, 8], J3 = { tarik: -480, faruk: -346, dino: -214 };
  /* one lean-in (l4 at c.lean): one after the other, a soft overshoot */
  const leanIn = (n, a) => ({ dino: [[a, L4.dino, 0.3, ov]], tarik: [[a + 0.1, L4.tarik, 0.32, ov]], faruk: [[a + 0.2, L4.faruk, 0.34, ov]], kenan: [[a + 0.06, L4.kenan, 0.34, ov]] })[n];
  /* jump back: up and away in 0.3 s, down on the bench, one bounce (osc in manAt) */
  const jumpB = (n, y) => [[c.jump, [J3[n], y, -10, -7], 0.17], [c.jump + 0.17, [J3[n], HS + 2, 0, 0], 0.14, sq]];
  const PATH = {
    dino: [[-1, seat("dino")], [c.eyes, LS4, 0.26, ov], ...leanIn("dino", c.lean), [c.k5, [-152, 424, 24, 4], 0.01], [c.k6, [-146, 420, 24, 5], 0.24, ov], [c.k8, [-160, 424, 24, 4], 0.2], [c.back9, [-150, 398, 24, 7], 0.01], ...jumpB("dino", 326), [c.k11, [-150, 366, 14, 5], 0.01], [c.jack + 0.03, [-250, HS, -3, -2], 0.28, ov], [c.door, seat("dino"), 0.01], [c.up18 - 0.02, [-150, 372, 4, 2], 0.01], [c.up18, [-196, 402, -9, -7], 0.2, ov], [c.flop, [-186, 372, 6, 3], 0.01], [c.tw2 + 0.22, [-236, HS, -3, -2], 0.5, sm3]],
    tarik: [[-1, seat("tarik")], ...leanIn("tarik", c.lean), [c.k5, [-124, 292, 34, 13], 0.24, ov], [c.k6, [-198, 318, 28, 8], 0.24, ov], [c.back9, [-240, 316, 24, 6], 0.01], ...jumpB("tarik", 304), [c.k11, seat("tarik"), 0.01], [c.up18, [-430, 366, -9, -7], 0.2, ov], [c.flop, [-350, 372, 6, 3], 0.01]],
    faruk: [[-1, seat("faruk")], ...leanIn("faruk", c.lean), [c.k5 + 0.05, [-214, 236, 26, 6], 0.24, ov], [c.k6, [-104, 212, 36, 14], 0.26, ov], [c.back9, [-162, 232, 28, 8], 0.01], ...jumpB("faruk", 298), [c.k11, [-272, 262, 4, 2], 0.01], [c.jack - 0.02, [-280, 268, 2, 0], 0.1], [c.jack + 0.09, [-172, 246, 19, 8], 0.3, sm3], [c.jackL + 0.06, [-254, 258, 3, 2], 0.42, sm3], [c.door, seat("faruk"), 0.01], [c.up18, [-320, 366, -9, -7], 0.2, ov], [c.flop, [-268, 262, 4, 2], 0.01], [M.jkUp - 0.16, [-176, 244, 18, 8], 0.24, sm3], [M.jkUp + 0.2, [-250, 256, 6, 3], 0.32, sm3]],
    kenan: [[-1, [KX + 8, 306, 0, 0]], [c.sit - 0.06, [174, 300, -9, -6], 0.22], [c.on3 - 0.12, [180, 302, -7, -5], 0.25], ...leanIn("kenan", c.lean), [c.k5, [136, 300, -20, -8], 0.01], [c.k7, [104, 220, -28, -12], 0.26, ov], [c.back9, [138, 292, -20, -8], 0.01], [c.jump, [186, 294, 8, 6], 0.18], [c.k11, [184, 300, -4, -3], 0.01], [c.k12, [146, 296, -10, -6], 0.01], [c.win13, [168, 304, -2, -1], 0.01], [c.up18, [206, 398, 7, 4], 0.2, ov], [c.flop, [182, 304, 0, 0], 0.01], [c.k20, [140, 338, -9, -6], 0.01]],
  };
  const faceE = (o, x, y = 0, tn) => { lk(o, x, y); if (tn != null) o.turn = tn; return o; };
  /* the look from keys: the eyes first, the head 2 frames later */
  const faceK = (o, t, ks, y) => { faceE(o, ease(t, ks), y); o.turn = clamp(easeL(t, ks) / 26, -0.6, 0.6); return o; };
  /* back in the chair, until the twenty: nobody moves (fz = 1), nobody blinks */
  const fz = (t) => (inW(t, c.flop, c.tw2 - 0.04) ? 1 : 0);
  function manAt(n, t) {
    const o = base(t, { dino: 0.4, tarik: 2.2, faruk: 3.6 }[n], {}), lines = { dino: ["l4", "l11"], tarik: ["l5", "l10"], faruk: ["l6"] }[n]; o.talk = say(t, ...lines); o.s = 1;
    const p = mv(t, PATH[n]); const j = c.jump; headTo(o, [p[0], p[1] + (inW(t, c.jump, c.k11) || fz(t) ? 0 : 0.8 * br(t, p[0])) + (t < c.k11 ? osc(t, M.land + { tarik: 0.02, faruk: 0, dino: 0.03 }[n], 15, 17, 8) : 0), p[2], p[3]]); if (inW(t, c.up18, c.tw2) || inW(t, j, c.k11)) o.blink = 0;
    if (n === "dino") { o.mood = pick(t, [[-1, "bored2"], [c.shop, "calm"], [c.eyes, "curious"], [c.back9, "curious"], [wd("l9", 1), "pity"], [j, "horror3"], [c.k11, "pity"], [c.door, "calm"], [c.up18, "shockO"], [c.flop, "stunned"], [c.tw2, "hold"]]); faceK(o, t, [[-1, 5], [c.shop + 0.02, -8, 0.01], [c.shop + 0.3, 8, 0.3], [c.door, -8, 0.01], [c.up18 - 0.02, 8, 0.01], [c.tw2 + 0.06, -8, 0.16]], ease(t, [[-1, 1], [c.shop + 0.02, -3, 0.01], [c.sit, 0], [c.k11, 5, 0.01], [c.k12, 0, 0.1], [c.tw2 + 0.06, -6, 0.16]])); if (inW(t, j, c.k11)) { o.wide = 1.14; o.by = -5; o.mouth = 1.3; } if (inW(t, c.tw2, c.k20)) o.blink = 0; }
    if (n === "tarik") { o.mood = pick(t, [[-1, "bored2"], [c.nem, "hold"], [c.shop, "calm"], [c.lean, "curious"], [j, "outrage"], [LE("l10") + 0.1, "terrified"], [c.door, "calm"], [c.up18, "shockO"], [c.flop, "stunned"]]); faceK(o, t, [[-1, 2], [c.nem, -9, 0.12], [c.shop + 0.02, -3, 0.01], [c.shop + 0.14, 9, 0.3], [c.door, -8, 0.01], [c.up18 - 0.02, 9, 0.01]], ease(t, [[-1, 8], [c.nem, -3, 0.12], [c.shop + 0.02, -2, 0.01], [c.sit, 0]])); if (t >= j && t < c.k11) { o.wide = 1.2; o.by = -7; o.mood = "horror2"; o.mouth = t < LE("l10") ? 1.95 : lerp(1.95, 1.4, E(LE("l10"), LE("l10") + 0.12, t)); if (o.talk > 0.02) o.talk = 0.62 + 0.75 * (o.talk - 0.17); } }
    if (n === "faruk") { o.mood = pick(t, [[-1, "bored2"], [c.shop, "calm"], [c.lean, "curious"], [j, "horror2"], [c.k11, "pity"], [c.door, "calm"], [c.up18, "shockO"], [c.flop, "stunned"], [c.jk2, "hold"]]); faceK(o, t, [[-1, -4], [c.shop + 0.02, -6, 0.01], [c.shop + 0.22, 9, 0.3], [c.door, -8, 0.01], [c.up18 - 0.02, 9, 0.01]], ease(t, [[-1, 3], [c.shop + 0.02, -3, 0.01], [c.sit, 0], [c.lean + 0.1, 5], [c.jump, 1]])); if (inW(t, j, c.k11)) { o.wide = 1.18; o.by = -6; o.mouth = 1.2; } }
    if (inW(t, c.lean, c.back9)) { o.look = Math.min(o.look, 7); o.turn = n === "faruk" ? 0.2 : 0.26; o.lookY = n === "dino" ? -1 : n === "tarik" ? 3 : 6; }
    if (inW(t, c.k8, c.back9)) o.blink = 0; return o;
  }
  function kenAt(t) {
    const o = base(t, 5.1, {}); o.talk = say(t, "l7", "l12"); o.s = 1.04; const p = mv(t, PATH.kenan); headTo(o, [p[0], p[1] + (fz(t) ? 0 : 0.6 * br(t, 1)), p[2], p[3]]); o.noLegs = 0; if (inW(t, c.up18, c.tw2) || inW(t, c.jump, c.k11)) o.blink = 0;
    o.mood = pick(t, [[-1, "dryS"], [c.eyes, "dry"], [c.lean, "sly"], [c.k7, "warm"], [c.k8, "curious"], [c.jump, "shockO"], [c.jump + 0.4, "pity"], [c.k12, "warm"], [c.door, "calm"], [c.up18, "shockO"], [c.flop, "stunned"], [c.k20, "pity"]]);
    faceK(o, t, [[-1, -8], [c.k20, -9, 0.01]], ease(t, [[-1, 4], [c.lean, 5], [c.k7, 7], [c.jump, 1, 0.1], [c.up18, -3], [c.flop, 3, 0.01], [c.k20, -1, 0.01]])); if (inW(t, c.k8, c.back9)) o.blink = 0; return o;
  }
  /* Edin in the chair: [head x, head y, lean, tilt] */
  const dip = (t) => (t < c.eyes ? osc(t, M.chair, 13, 16, 6.5) : t > c.flop && t < c.k20 ? osc(t, c.flop + 0.16, 11, 17, 7) : 0);
  function edAt(t) {
    const o = base(t, 1.3, {}); o.s = 1; o.talk = say(t, "l3", "l8", "l9", "l14", "l18", "cta");
    const p = mv(t, [[-1, [0, HS, 0, 0]], [c.shut, [2, HS + 4, 0, 5], 0.4], [c.eyes, [6, HS - 6, 0, 0], 0.08], [c.lean + 0.04, [4, HS + 5, 0, 0], 0.3], [c.k5, [10, HS + 5, 2, 3], 0.26, ov], [c.k6, [12, HS + 9, 2, 4], 0.26, ov], [c.k7 + 0.04, [4, HS + 10, -1, -2], 0.24, ov], [c.cam7, [2, HS + 5, 0, 0], 0.22], [c.back9, [4, HS + 4, 0, 4], 0.01], [LE("l9") - 0.34, [4, HS + 10, 0, 7], 0.16], [c.jump, [6, HS, 0, 0], 0.12], [c.jackL + 0.02, [2, HS + 15, 0, 0], 0.08], [c.jackL + 0.1, [2, HS + 8, 0, 0], 0.3, ov], [c.k14, [-4, HS + 6, 0, 0], 0.01], [c.k14 + 0.03, [-4, HS - 5, 0, 0], 0.08], [c.key - 0.02, [8, HS + 7, 0, 5], 0.26, ov], [wd("l14", 7) - 0.05, [2, HS + 9, 0, -3], 0.24, ov], [c.one, [0, HS, 0, 0], 0.01], [c.cr1, [0, HS - 13, 0, 0], 0.07], [c.flop, [6, HS - 58, 0, 0], 0.01], [c.flop + 0.012, [2, HS + 10, 0, 2], 0.16, sq], [c.tw2 + 0.1, [2, HS + 16, 0, 6], 0.5, sm3], [c.k20, [-30, HS + 10, 0, 6], 0.01], [wd("l18", 2) + 0.42, [-30, HS + 17, 0, 9], 0.4, sm3], [wd("l18", 3) - 0.08, [-30, HS + 9, 0, 4], 0.4, sm3], [LS("cta") - 0.1, [-30, HS + 6, 0, 2], 0.4, sm3]]);
    /* in the one picture he trembles more and more until it hits */
    const one = inW(t, c.one, c.up18), tr = one && t < c.cr1 ? E(M.run1 - 0.1, c.cr1, t, lin) : 0; headTo(o, [p[0] + 1.7 * tr * sin(t * 95), p[1] + (one || fz(t) ? 0 : 0.6 * br(t, 0)) + dip(t) + osc(t, c.cr1 + 0.03, one ? 8 : 0, 32, 9), p[2], p[3] + (one ? osc(t, c.cr1, 2.4, 26, 8) : 0)]);
    o.mood = pick(t, [[-1, "warm"], [c.shut, "bliss"], [c.eyes, "terrified"], [c.cam4, "really"], [c.k5, "nervous"], [c.k7, "hold"], [c.cam7, "really"], [c.k8, "sly"], [c.back9, "beg"], [LE("l9") - 0.1, "small"], [c.jump, "nervous"], [c.k11, "hold"], [c.twenty + 0.1, "terrified"], [c.jackL, "nervous"], [c.k12, "small"], [c.k14, "terrified"], [wd("l14", 7) - 0.05, "beg"], [c.k15, "small"], [c.one, "panic"], [c.cr1, "horror3"], [c.flop, "small"], [c.tw2 + 0.1, "pity"], [LS("cta") - 0.03, "calm"]]);
    faceK(o, t, [[-1, 0], [c.eyes, -9, 0.06], [c.cam4, 0, 0.16], [c.k5, -8, 0.12], [c.k7, 8, 0.12], [c.cam7, 0, 0.16], [wd("l8", 5) - 0.02, -8, 0.12], [wd("l8", 7) + 0.02, 0, 0.14], [c.back9, -7, 0.01], [c.jump, -8, 0.1], [c.twenty, -3], [c.jack, -8], [c.jackL + 0.1, 0], [c.k12, 8, 0.12], [c.k14, -9, 0.01], [c.key - 0.08, 0, 0.12], [c.one, 0, 0.01], [c.one + 0.16, 8, 0.1], [M.run1 + 0.06, 0, 0.1], [c.flop, 0, 0.01], [c.tw2 + 0.06, -5, 0.16], [c.jk2, -7], [c.k20, 0, 0.01]], ease(t, [[-1, 0], [c.eyes, 0], [c.k6, -6], [c.k7, -8, 0.12], [c.cam7, 0], [LE("l9") - 0.3, 6], [c.jump, 0], [c.twenty, 7], [c.jack, -3], [c.jackL + 0.1, 5], [c.k12, -4], [c.k14, 0, 0.01], [c.one, 0, 0.01], [c.one + 0.16, -6, 0.1], [M.run1 + 0.06, 0, 0.1], [c.flop, 2, 0.01], [c.tw2, 8], [c.jk2, 7], [c.k20, 7, 0.01], [LS("l18") - 0.05, 1, 0.24], [wd("l18", 2) + 0.4, 8, 0.24], [wd("l18", 3) - 0.08, 1, 0.24]]));
    if (one) { o.wide = t < c.cr1 ? 1.12 : 1.3; o.by = t < c.cr1 ? -2 : -9; o.mouth = 1.25 + 0.75 * E(c.cr1, c.cr1 + 0.08, t); o.blink = 0; } if (inW(t, c.eyes, c.eyes + 0.5) || inW(t, c.k14, c.key + 0.1)) { o.wide = 1.16; o.blink = 0; } if (inW(t, c.cam4, c.k5) || inW(t, c.cam7, c.k8) || inW(t, c.k14, c.k15) || inW(t, c.flop, c.k20)) o.blink = 0; return o;
  }
  const edJAt = (t) => { const o = base(t, 1.3, {}); o.s = 1.85; o.talk = say(t, "l1"); const n = E(c.nem, c.nem + 0.18, t, eo); o.x = -694; o.y = 87; o.mood = pick(t, [[-1, "warm"], [wd("l1", 7), "really"], [c.nem, "tired"]]); faceE(o, 0, 0, 0); o.head = 1.5 * sin(t * 2.6) + 9 * n; o.lean = 2 * n; o.look = 5 * pulse(t, c.nem, 0.34) + 0; return o; };
  /* he walks, a small hop, drops into the chair; from there to M.capeOn he is exactly where edAt has him */
  const stepPh = (t) => PI / 2 + ((t - c.shop) / (c.sit - c.shop) - 0.14) * 6.83;   /* the feet land at c.shop + 0.07 and + 0.3 */
  const edRAt = (t) => { const o = base(t, 1.3, {}), ph = stepPh(t), q = E(c.shop, c.sit, t, (x) => (x < 0.7 ? x * 1.12 : 0.784 + 0.216 * (1 - sq((1 - x) / 0.3)))), d = E(c.sit - 0.02, M.chair + 0.02, t, sq), k = 1 - E(c.sit - 0.12, c.sit, t); o.s = lerp(1.14, 1, E(c.shop, M.chair, t, lin)); o.x = lerp(-330, 0, q); o.y = lerp(34, 14, q) - 12 * bell(t, c.sit - 0.1, c.sit + 0.02); o.mood = "warm"; o.legL = 22 * sin(ph) * k; o.legR = -o.legL; o.bob = 7 * Math.abs(cos(ph)) * k; o.lean = 4 * k; o.head = 0; if (d > 0) { const e = edAt(t); o.x = lerp(o.x, e.x, d); o.y = lerp(o.y, e.y, d); o.head = lerp(o.head, e.head, d); o.lean = lerp(o.lean, e.lean, d); if (d > 0.45) o.noLegs = 1; } faceK(o, t, [[-1, 6], [c.sit - 0.05, 0, 0.14]], 0); return o; };
  const edUAt = (t) => { const o = base(t, 1.3, {}), W16 = W.LINES.l16.words, q = E(c.up18 - 0.04, c.up18 + 0.2, t, ov); o.s = 1.2; headTo(o, [lerp(6, 14, q) + 5 * sin((t - c.up18) * 11) * E(c.up18 + 0.1, c.up18 + 0.4, t), lerp(HS - 20, 296, q) + 12 * bell(t, W16[1] - 0.16, W16[1] - 0.02) - 16 * bell(t, W16[1] - 0.02, W16[1] + 0.24) - 5 * yellK(t), lerp(3, -5, q), lerp(0, 3, q) + 5 * sin((t - c.up18) * 11)]); o.noLegs = 0;
    const op = t > LS("l16") - 0.05; o.sh = op; o.mlk = op ? 0.62 + 0.74 * yellK(t) + 0.05 * sin((t - LS("l16")) * 52) : 1; o.mood = op ? "yellA" : "horror3"; if (!op) o.mouth = 1.9; faceK(o, t, [[-1, 0]], -2); o.wide = 1.24 + 0.16 * yellK(t); o.by = -6 - 4 * yellK(t); o.blink = 0; return o; };
  /* Senad: comes in with the door (from the street, a step, then he leans in); leaves: a step back into the doorway (M.step → M.swap), from M.swap on he is drawn BEHIND the wall (senX) and walks off outside to the right, to his van, past the post and the window; the door falls shut */
  const walkOut = (t) => E(M.swap - 0.05, c.one + 0.02, t, (x) => x * x * (1.7 - 0.7 * x)), senPh = (t) => ((t - M.swap) / 0.27) * PI;
  const senAt = (t) => { const o = base(t, 4.4, {}); o.talk = say(t, "l13", "l15"); o.s = 1.12; let p = mv(t, [[-1, [-774, 330, -3, -4]], [c.door - 0.1, [-760, 296, 2, 0], 0.26], [c.door + 0.12, [-742, 302, 13, 5], 0.32, ov]]); if (t < c.win13) { o.s = lerp(0.9, 1.12, E(c.door - 0.1, c.door + 0.24, t, sm3)); }
    if (inW(t, c.win13, c.k14)) { p = [-632, 268, 4, 2]; o.s = 1.45; } if (t >= c.k15) { const q = E(M.step, M.swap, t, sm3), d = walkOut(t); o.s = lerp(1.12, 0.93, q) - 0.04 * d; p = [lerp(-752, -757, q) + 215 * d, lerp(300, 329, q) + 6 * d, lerp(8, 2, q), lerp(3, 0, q)]; }
    headTo(o, p); o.noLegs = 0; if (t < c.k15) o.mood = o.talk > 0 ? "angry" : "stern2"; else o.mood = pick(t, [[-1, "really"], [wd("l15", 1) - 0.1, "dry"], [M.step, "stern2"]]); faceK(o, t, [[-1, 8], [c.win13, 9, 0.01], [c.k15, 8, 0.01], [M.step - 0.05, 11, 0.12]], 1); o.turn = lerp(0.22, 0.62, E(M.step, M.step + 0.2, t, sm3)); if (t > M.swap - 0.05) { const k = E(M.swap - 0.05, M.swap + 0.1, t); o.legL = 19 * sin(senPh(t)) * k; o.legR = -o.legL; o.bob = 6 * Math.abs(sin(senPh(t))) * k; } return o; };

  /* ================= arms ================= */
  const mix = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)], senHands = (o, t) => [0, 1].map((i) => { const s0 = shl(o, i), w = 20 * sin(senPh(t) + i * PI) * E(M.swap - 0.05, M.swap + 0.1, t); return [s0[0] + (i ? 12 : -12) + w, s0[1] + 122]; });
  const shl = (st, side) => W.shoulder(0, FY, st.s || 1, st, side);
  const wide = (id, a, b, h) => { const e = byId(id); if (e.__w === a) return; e.__w = a; e.querySelector(".sk").setAttribute("stroke-width", a); e.querySelector(".sl").setAttribute("stroke-width", b); e.querySelector(".hd circle").setAttribute("r", h); };
  /* limb: shoulder S0 → hand H, both halves l long, the elbow outward and down, or to o.e (+1 / -1) or at o.El; sl = sleeve (1 = to the elbow, 2 = to the wrist) */
  function limb(id, S0, H, side, o = {}) {
    const l = o.l || 76, m = side ? 1 : -1; let dx = H[0] - S0[0], dy = H[1] - S0[1], d = Math.hypot(dx, dy) || 1; if (d > l * 1.97) { const q = l * 1.97 / d; H = [S0[0] + dx * q, S0[1] + dy * q]; dx *= q; dy *= q; d = l * 1.97; }
    const h = Math.sqrt(Math.max(0, l * l - d * d / 4)), P = (e) => [(S0[0] + H[0]) / 2 - e * dy / d * h, (S0[1] + H[1]) / 2 + e * dx / d * h], sc = (q) => (o.dn ? q[1] : m * q[0] + 0.5 * q[1]), El = o.El || (o.e ? P(o.e) : sc(P(1)) > sc(P(-1)) ? P(1) : P(-1)), sl = o.sl ?? 1.74, e = byId(id), j = (a) => a.map(f1).join(" "), mx = (a, b, q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
    e.setAttribute("opacity", 1); e.querySelector(".sk").setAttribute("d", `M${j(S0)} L${j(El)} L${j(H)}`); const dS = sl <= 1 ? `M${j(S0)} L${j(mx(S0, El, sl))}` : `M${j(S0)} L${j(El)} L${j(mx(El, H, sl - 1))}`; e.querySelector(".sl").setAttribute("d", dS); const c1 = e.querySelector(".c1"); if (c1) { c1.setAttribute("d", dS); e.querySelector(".c2").setAttribute("d", dS); } e.querySelector(".hd").setAttribute("transform", `translate(${j(H)})`); return H;
  }
  const hide = (...ids) => ids.forEach((id) => setO(id, 0));
  const hang = (S0, side, s, out = 18, dn = 142) => [S0[0] + (side ? 1 : -1) * out * s, S0[1] + dn * s];
  const armP = (id, st, side, H, o = {}) => { const s = st.s || 1, w = o.w || 1; wide(id, 23 * s * w, 31 * s * w, 15 * s * w); return limb(id, shl(st, side), H || hang(shl(st, side), side, s), side, { l: 76 * s, ...o }); };
  const holdK = (P, r, s = 1.04) => { const q = tip(P, r, s); put("tK", q.o, r, s); put("fk0", q.h, r, 1.1); return q.h; };

  function poseMan(id, n, t) {
    const st = manAt(n, t); P2.pose(byId(id), st); setO(id + "L", st.sitting ? 1 : 0); if (st.sitting) setT(id + "L", `translate(${f1(st.x)} 0)`);
    ["h0", "h1", "o0", "o1", "f0", "f1"].forEach((k) => hide(id + k)); if (n === "tarik") hide("tarP");
    const lapH = (i) => [st.x + (i ? 27 : -27), 562], dflt = (i) => (st.sitting ? armP(id + i, st, i, lapH(i), { El: [st.x + (i ? 1 : -1) * 60, 508] }) : armP(id + i, st, i, [shl(st, i)[0] + (i ? 14 : -4), shl(st, i)[1] + 138]));
    const hc = onHead(st, [80, 106]);
    if (n === "tarik") {
      if (inW(t, c.jump + 0.02, c.k11)) { const u = E(c.jump + 0.02, c.jump + 0.24, t, ov); [0, 1].forEach((i) => { const m = i ? 1 : -1, A = lapH(i), B = onHead(st, [80 + m * 55, 46]), P = [lerp(A[0], B[0], u) + (i ? 36 : -74) * sin(clamp(u) * PI), lerp(A[1], B[1], u)], s0 = shl(st, i); armP(id + i, st, i, P, { El: [s0[0] + m * 40, lerp(s0[1] + 60, s0[1] - 46, u)] }); put(id + "h" + i, P, -m * 34, i ? -0.62 : 0.62, 0.62); }); return; }
      if (t < c.de) { const pull = E(c.nem + 0.1, c.nem + 0.3, t, eo), P = [st.x + 12, 528]; armP("tar1", st, 1, [P[0] + 4, P[1] + 4], { El: [st.x + 56, 512] }); put("tarP", P, -8, 0.8); armP("tar0", st, 0, [st.x - lerp(34, 18, pull), 560], { El: [st.x - lerp(74, 52, pull), 506] }); return; }
    }
    if (n === "faruk") {
      if (inW(t, c.jump + 0.02, c.k11)) { dflt(0); const u = E(c.jump + 0.12, c.jump + 0.4, t, ov), P = [lerp(st.x + 27, st.x + 2, u), lerp(562, FY + st.y - 432 + 238, u)]; armP(id + 1, st, 1, P, { El: [st.x + 74, lerp(508, FY + st.y - 432 + 262, u)] }); put(id + "h1", P, -72, 0.66); return; }
      if (inW(t, c.k11, c.jackL + 0.4) || inW(t, M.jkUp - 0.2, c.k20)) { const J = jackAt(t), a = J.r * D2R || 0, rest = (i) => [shl(st, i)[0] + (i ? 14 : -4), shl(st, i)[1] + 138], lx = Math.max(-46 * (J.sx || 1), -62), rx = Math.min(46 * (J.sx || 1), -24 - (J.x || 0) + 0), hold = (i) => { const dx = i ? Math.max(rx, lx + 26) : lx; return [J.x + dx * cos(a), J.y + 6 + dx * sin(a)]; };
        /* w = how much the hands are at the jacket: they reach for it / let go of it */
        const w = t < c.jackL + 0.5 ? 1 - E(c.jackL, c.jackL + 0.34, t, sm3) : E(M.jkUp - 0.2, M.jkUp - 0.01, t, sm3); [0, 1].forEach((i) => { const A = hold(i), B = rest(i), P = armP(id + i, st, i, [lerp(B[0], A[0], w), lerp(B[1], A[1], w)], { dn: 1 }); if (w > 0.6 && J.h) put("jaf" + i, P, i ? -20 : 20, i ? 0.86 : -0.86, 0.86); }); return; }
    }
    if (n === "dino") {
      if (inW(t, c.k11, c.k12)) { dflt(0); hide(id + "1"); return; }      /* the arm with the twenty is drawn in front (dA) */
      if (inW(t, c.flop, c.k20)) { dflt(0); hide(id + "1"); return; }
    }
    if (up(t)) { [0, 1].forEach((i) => { const m = i ? 1 : -1, s0 = shl(st, i), w = E(c.up18, c.up18 + 0.24, t, ov), P = [s0[0] + m * 26, s0[1] + lerp(96, 28, w)]; armP(id + i, st, i, P, { El: [s0[0] + m * 26, s0[1] + lerp(100, 74, w)] }); put(id + "o" + i, P, m * 14, m * 0.96, 0.96); }); return; }
    dflt(0); if ((n === "dino" && inW(t, c.eyes, c.jump)) || (n === "faruk" && inW(t, c.lean, c.jump))) { hide(id + "1"); return; } dflt(1);
  }
  /* the twenty and the jacket: where they are. h = in somebody's hands */
  const LAPN = [-26, 548, -7];
  const pat = (t) => bell(t, c.twenty + 0.03, c.twenty + 0.2) + 0.85 * bell(t, c.twenty + 0.2, c.twenty + 0.36);   /* the hand lifts between the pats */
  function noteAt(t) { if (t < c.k11 || t >= c.k20) return null; if (t < c.twenty) { const q = E(c.k11 + 0.08, c.twenty, t, sm3); return { p: [lerp(-158, LAPN[0], q), lerp(556, LAPN[1], q) - 62 * sin(q * PI), lerp(34, LAPN[2], q) - 14 * sin(q * PI)], h: 1 }; } if (t < c.twenty + 0.42) return { p: LAPN, h: 1, pat: 1 };
    if (t < c.tw2 - 0.14) return { p: LAPN, off: c.twenty + 0.42 }; const q = E(c.tw2 + 0.03, M.noteEnd, t, sm3); return { p: [lerp(LAPN[0], -172, q), lerp(LAPN[1], 546, q) - 10 * sin(q * PI), lerp(LAPN[2], 5, q)], h: 1, back: 1, near: E(c.tw2 - 0.14, c.tw2 + 0.03, t, sm3) }; }
  /* the jacket in Faruk's hands, always BEHIND Edin (nothing crosses his face): a small swing back, over in one arc while it opens (sx), there the drawing changes to the worn one (JB behind, JF in front) which comes down round him (wrap) */
  function jackAt(t) { const L0 = [-300, 396, 1, 0];
    if (inW(t, c.k11, c.jackL - 0.05)) { const a = E(c.jack - 0.04, c.jack + 0.1, t, sm3), q = E(c.jack + 0.08, c.jackL - 0.03, t, (x) => x * x * (2 - x)); return { x: lerp(lerp(L0[0], -316, a), 0, q), y: lerp(lerp(396, 410, a), 384, q) - 78 * sin(q * PI), sx: lerp(1, 1.55, E(0.35, 1, q, sm3)), sy: lerp(1, 1.16, q), r: lerp(lerp(0, -10, a), 0, q) + 22 * sin(q * PI), h: 1 }; }
    if (inW(t, c.jk2 + 0.1, c.k20)) { const q = E(c.jk2 + 0.08, c.jk2 + 0.52, t, sm3); return { x: lerp(0, -262, q), y: lerp(360, 392, q) - 40 * sin(q * PI), sx: lerp(1.5, 1, E(0, 0.6, q, sm3)), sy: 1.14, r: -9 * sin(q * PI), h: 1 }; } return { x: 0, y: 384, sx: 1, sy: 1, r: 0 }; }
  function wrap(t) { const a = c.jackL - 0.05, q = E(a, a + 0.24, t, ov), b = E(M.jkUp, c.jk2 + 0.1, t, sm3); return t < M.jkUp ? [lerp(1.24, 1, q), 1 + osc(t, c.jackL + 0.05, -0.07, 21, 8), lerp(-40, 0, q)] : [1 + 0.14 * b, 1 + 0.02 * b, -26 * b]; }

  let rig = null; const PS = 0.505;
  function init() {
    const st = document.createElement("style"); st.textContent = AppS.css; document.head.appendChild(st);
    rig = HandPhone.grip({ skin: [ES, "#DBA67C"] }); const ph = IPhone.create(rig.screenHost, { id: "ped", time: "12:10", battery: 71, glare: false }); ph.content.innerHTML = AppS.html("ap"); rig.el.style.zIndex = 0; byId("phB").appendChild(rig.el);
  }
  const edWAt = (t) => { const o = base(t, 1.3, {}); o.s = 1; o.x = 2; o.talk = say(t, "l2"); o.mood = pick(t, [[-1, "warm"], [c.ok + 0.2, "cool"]]); faceE(o, 0, 0, 0); o.head = 3 + 1.2 * sin(t * 2); return o; };
  function poseBau(t) {
    const o = edWAt(t); P2.pose(byId("edW"), o); CAST.cut("edW", 230);
    armP("ew1", o, 1, [o.x + 60, 560], { El: [o.x + 88, 500] }); setT("helm", `translate(${f1(o.x + 8)} 540) rotate(-5) scale(.86)`); put("ewh", [o.x + 58, 562], -72, 0.62);
    /* the phone: from the hip up beside his head, one move */
    const q = E(c.de + 0.42, c.de + 0.8, t, e3), Wr = [lerp(-62, -128, q), lerp(640, 604, q)], r = lerp(-34, 0, q), a = r * D2R, ps = lerp(0.2, PS, q), x = HandPhone.WR[0] * ps, y = HandPhone.WR[1] * ps;
    rig.el.style.visibility = "visible"; rig.el.style.transform = `translate(${f1(Wr[0] - (x * cos(a) - y * sin(a)))}px,${f1(Wr[1] - (x * sin(a) + y * cos(a)))}px) rotate(${r.toFixed(2)}deg) scale(${ps.toFixed(4)})`;
    armP("ew0", o, 0, Wr, { l: 104, sl: 1.8 }); AppS.pose("ap", t, { sw: c.de + 0.8, tap: c.tap, ok: c.ok });
  }

  function pose(t, C) {
    /* the street */
    carTo("stG"); const cp = carPos(t); { const qk = quake(t); cp[0] -= qk[0]; cp[1] -= qk[1]; } setT("stG", `translate(${f1(cp[0])} ${f1(cp[1] + shake(t))}) scale(${cp[2].toFixed(4)})`); const sa = streetAt(t); CARS.pose(sa); poseBits(t); poseBird(t); ["crSh", "crDb", "crDh"].forEach((k) => setO(k, t >= c.one ? 1 : 0));
    doorAt(t < c.de ? 124 : t < c.door - 0.1 ? 0 : t < c.k14 ? 124 * E(c.door - 0.16, c.door + 0.26, t, ov) : inW(t, c.k15, c.one) ? 124 - 92 * E(M.swap + 0.36, c.one + 0.06, t, sq) : 0, C); setO("coatH", t >= c.shop ? 1 : 0);
    /* the bench tips under the three and falls back; the chair gives under Edin */
    { const v = osc(t, c.jump + 0.02, 3.4, 11, 4.5) - osc(t, M.land, 2.2, 24, 7); setT("benchG", `translate(0 ${f1(t < c.k11 ? osc(t, M.land, 9, 22, 8) : 0)}) rotate(${f1(t < c.k11 ? v : 0)} ${v > 0 ? -500 : -196} 640)`); } setT("chairG", `translate(0 ${f1(dip(t))})`);
    if (benchOn(t)) { poseMan(farS(t) ? "farS" : "far", "faruk", t); poseMan("tar", "tarik", t); poseMan("din", "dino", t); }
    /* Edin */
    if (door0(t)) { const o = edJAt(t); P2.pose(byId("edJ"), o); CAST.cut("edJ", 230); const s0 = shl(o, 1), n = E(c.nem + 0.05, c.nem + 0.3, t, eo), P = [lerp(o.x + 146, o.x + 152, n), lerp(158, 262, n)]; armP("ej1", o, 1, P, { El: [s0[0] + 30, s0[1] + 138] }); put("key", P, lerp(6, 14, n), 1.62); const on = Math.max(sa.blink, 0); setO("keyw", on); setO("keyl", on); const h0 = hang(shl(o, 0), 0, o.s, 6); armP("ej0", o, 0, h0); put("ejf", h0, 180, -1.85, 1.85); }
    if (walk(t)) { const o = edRAt(t); P2.pose(byId("edR"), o); CAST.cut("edR", 230); const q = E(c.shop, c.sit, t, lin); [0, 1].forEach((i) => { const s0 = shl(o, i), m = i ? 1 : -1; const k = 1 - E(c.sit - 0.1, c.sit + 0.02, t), r = E(c.sit, M.chair + 0.04, t, sm3); armP("er" + i, o, i, [lerp(s0[0] + m * 22 + 26 * k * sin(stepPh(t) + i * PI), o.x + m * 92, r), lerp(s0[1] + 136, 520, r)]); }); setO("lapR", o.noLegs ? 1 : 0); setT("lapR", `translate(${f1(o.x)} 0)`);
      { const K = kenAt(t), u = E(M.capeOff, M.capeOn - 0.01, t, (x) => x * (1.35 - 0.35 * x) > 1 ? 1 : x * (1.35 - 0.35 * x)), e = edAt(t), wrapd = capeAt(u, e.x, FY + e.y - 252); setA("cpA", "d", wrapd(CAPED)); setA("cpB", "d", wrapd(CAPEF)); const h = u < 0.55 ? wrapd("38 186").split(" ").map(Number) : null, hq = E(c.cape, c.cape + 0.2, t, sm3), rest = hang(shl(K, 1), 1, 1.04, 10), P0 = wrapd("38 186").split(" ").map(Number), P = armP("kc", K, 1, [lerp(Math.max(P0[0], 92), rest[0], hq), lerp(P0[1], rest[1], hq)], { sl: 0.76 }); put("kcf", P, lerp(-60, 180, hq), 1.04); } }
    const ed = edAt(t); hide("eL", "eLh", "eK", "key2", "dA", "dAh", "dAf", "dAp");
    if (chairE(t)) { P2.pose(byId("edC"), ed); const k = E(c.on7, c.on7 + 0.42, t, sm3); CAST.cut("edC", t >= c.k20 ? -70 : t < c.on7 ? 230 : lerp(168, 80, k) + 20 * ed.turn * k); setT("shE", `translate(${f1(ed.x)} 0)`); CAST.sway("edC", clamp((hrot(ed) - hrot(edAt(Math.max(0, t - 0.08)))) * -0.55, -5, 5));
      /* the cape comes round him: it is hoisted over the last bit of the sitting down */
      if (inW(t, c.k8 - 0.04, c.back9)) { const u = E(c.k8 - 0.04, c.k8 + 0.24, t, ov), P = [ed.x + lerp(-106, -74, u), lerp(640, 424, u)]; armP("eL", ed, 0, P, { El: [ed.x - 116, 528], sl: 1.62 }); put("eLh", P, 5, 0.8); if (u < 0.05) hide("eL", "eLh"); }
      /* the car key: his hand comes out from under the cape on the left, its lamp blinks with the car behind him; when he turns to Senad it goes down again */
      if (inW(t, c.k14, c.k15)) { const u = E(c.key - 0.1, c.key + 0.16, t, ov), pr = pulse(t, c.bip3 - 0.07, 0.16) + pulse(t, c.bip4 - 0.07, 0.16), P = [ed.x + lerp(-112, -106, u), lerp(700, 446, u) + 3 * pr]; if (u > 0.02) { armP("eK", ed, 0, P, { El: [ed.x - 122, P[1] + 92], sl: 1.9 }); byId("eK").querySelectorAll(".sk,.sl").forEach((e) => e.setAttribute("d", `M${f1(ed.x - 104)} ${f1(P[1] + 230)} L${f1(P[0])} ${f1(P[1] + (e.classList.contains("sl") ? 34 : 0))}`)); put("key2", P, -7, 1.12); const on = streetAt(t).blink; setO("key2w", on); setO("key2l", on); } }
      /* the finished haircut: his own hand goes once over it */ }
    /* the jacket and the twenty */
    hide("jaf0", "jaf1", "jkA"); { const J = jackAt(t); if (J.h) { setO("jkA", 1); setT("jkA", `translate(${f1(J.x)} ${f1(J.y)}) rotate(${f1(J.r)}) scale(${J.sx.toFixed(3)} ${J.sy.toFixed(3)})`); } }
    /* worn: when he jumps up it follows him 2-3 frames later */
    if (jkOn(t)) { const st = up(t) ? edUAt(t) : ed, sc = st.s || 1, w = up(t) ? [1, 1, 0] : wrap(t), lg = up(t) ? clamp(edUAt(Math.max(c.up18, t - 0.08)).y - st.y, -14, 34) : 0, tf = `translate(${f1(st.x)} ${f1(FY + st.y + 0.6 * lg)}) scale(${sc}) translate(-80 -432) rotate(${f1(st.lean || 0)} 80 300) translate(80 ${f1(130 + w[2])}) scale(${w[0].toFixed(3)} ${(w[1] + lg * 0.0016).toFixed(3)}) translate(-80 -130)`; setT("jkB", tf); if (up(t)) setT("jkU", tf); else setT("jkF", tf); }
    const N = noteAt(t); if (N && !up(t)) { const lapY = t >= c.flop && t < c.tw2 + 0.5 ? (ed.y - 66) * (1 - E(c.tw2 + 0.03, c.tw2 + 0.4, t)) : 0, Q = [N.p[0], N.p[1] + clamp(lapY, -40, 8)]; const nid = N.back ? "n20b" : "n20"; hide("n20", "n20b"); setO(nid, 1); setT(nid, `translate(${f1(Q[0])} ${f1(Q[1] + 1.5 * pat(t))}) rotate(${f1(N.p[2])}) scale(.92)`);
      const D = manAt("dino", t), S0 = shl(D, 1), arm = (H, El) => armP("dA", D, 1, H, { El, l: clamp(Math.hypot(H[0] - S0[0], H[1] - S0[1]) * 0.56, 56, 84) }), rest = [D.x + 27, 562];
      if (N.back) { const H = [lerp(rest[0], Q[0] - 58, N.near), lerp(rest[1], Q[1] + 6, N.near)]; const w = E(c.tw2 + 0.3, M.noteEnd, t, sm3), P = arm(H, [lerp(S0[0] + 34, S0[0] + 6, w), S0[1] + 62]); put("dAp", P, 82, 0.74); }
      else if (N.pat) { const P = arm([Q[0] - 52, Q[1] + 12 - 10 * pat(t)]); put("dAh", [P[0] + 8, P[1] - 2], 74, 0.66); }
      else if (N.h) { const P = arm([Q[0] - 58, Q[1] + 8]); put("dAp", P, 82, 0.74); }
      else if (t < c.k12) { const w = E(N.off, N.off + 0.24, t, sm3), P = arm([lerp(Q[0] - 52, rest[0], w), lerp(Q[1] + 12, rest[1], w)]); if (w < 0.7) put("dAh", [P[0] + 8, P[1] - 2], 74, 0.66); } } else hide("n20", "n20b");
    if (up(t)) { const o = edUAt(t); P2.pose(byId("edU"), o); CAST.cut("edU", 80 + 20 * o.turn); const u = E(c.up18 + 0.02, c.up18 + 0.24, t, ov); [0, 1].forEach((i) => { const m = i ? 1 : -1, s0 = shl(o, i), A = [s0[0] + m * 24, s0[1] + 110], B = onHead(o, [80 + m * 50, 40]), P = [lerp(A[0], B[0], u) + m * 44 * sin(clamp(u) * PI), lerp(A[1], B[1], u)]; const Hu = armP("eu" + i, o, i, P, { El: [s0[0] + m * lerp(40, 62, u), s0[1] + lerp(40, -46, u)] }); put("euo" + i, Hu, -m * 30, i ? -0.76 : 0.76, 0.76); }); }
    /* Senad in the door */
    if (senOn(t)) { const o = senAt(t); P2.pose(byId("sen"), o); hide("senf0", "senP", "seno1", "senK"); const s0 = shl(o, 0), s1 = shl(o, 1); if (inW(t, c.win13, c.k14)) { armP("sen0", o, 0); const dn = 0, ju = E(c.win13 - 0.02, c.win13 + 0.24, t, ov), P = [s1[0] + 40 + 34 * ju - 46 * dn, s1[1] - 60 - 112 * ju + 340 * dn]; armP("sen1", o, 1, P, { El: [s1[0] + 86 - 42 * dn, s1[1] - 26 + 120 * dn] }); put("senP", P, 58 + 112 * dn, 1.5); }
      else { const P = t < c.k15 ? [s1[0] + 40, s1[1] - 30] : [s1[0] + 34, s1[1] + 26], q = E(M.step, M.swap, t, sm3), H = senHands(o, t); armP("sen1", o, 1, mix(P, H[1], q), { El: mix([s1[0] + 50, s1[1] + 70], [s1[0] + 20, s1[1] + 66], q) }); put("senK", mix(P, H[1], q), 6 * (1 - q), 1.1 - 0.1 * q); armP("sen0", o, 0, mix([s0[0] - 44, s0[1] + 118], H[0], q)); } }
    if (senXOn(t)) { const o = senAt(t), H = senHands(o, t), s1 = shl(o, 1); P2.pose(byId("senX"), o); armP("sx0", o, 0, H[0]); put("sxf", H[0], 180, 1); armP("sx1", o, 1, H[1], { El: [s1[0] + 20, s1[1] + 66] }); put("sxK", H[1], 0, 1); }
    /* Kenan */
    hide("tK", "fk0", "fk1", "hk1", "k0", "k1", "k0b"); if (kenOn(t)) { const K = kenAt(t); P2.pose(byId("ken"), K); poseKen(t, K, ed); }
  }
  /* from the street: he comes out of the depth of the shop, hits the glass (c.slam), slides down it, and at c.real remembers who is behind him */
  const edOAt = (t) => { const o = base(t, 1.3, {}), a = E(c.out - 0.04, c.slam, t, (x) => x * (0.45 + 0.55 * x)), rn = 1 - E(c.slam - 0.12, c.slam, t), rp = (t - c.out) * 22, hit = t >= c.slam, sl = 74 * E(c.slide, c.real - 0.05, t, (x) => x * (0.4 + 0.6 * x)); o.s = lerp(1.85, 3.05, a); headTo(o, [540 + lerp(18, 0, a) + 10 * rn * sin(rp), lerp(672, 756, a) - 20 * rn * Math.abs(sin(rp)) + sl + osc(t, c.slam, 10, 30, 11), 3.5 * rn * sin(rp), lerp(-6, 5, a) + 3 * E(c.slide, c.real, t, sm3)]); o.noLegs = 0; o.legL = hit ? 0 : 24 * rn * sin(rp); o.legR = -o.legL;
    o.squash = hit ? E(c.slam, c.slam + 0.05, t, eo) * (0.82 + 0.18 * Math.exp(-(t - c.slam) * 6)) : 0; o.mood = pick(t, [[-1, "yellA"], [c.slam, "horror"], [c.real, "nervous"]]); o.mlk = t < c.slam ? 0.62 + 0.74 * yellK(t) + 0.05 * sin(t * 52) : 0.72; o.wide = t < c.slam ? 1.36 : t < c.real ? 1.22 : 1.12; o.by = -4; o.blink = 0; faceK(o, t, [[-1, 0], [c.real, 9, 0.12], [c.real + 0.42, 0, 0.14]], ease(t, [[-1, 5], [c.slam, 9, 0.08], [c.real, 0, 0.12]])); return o; };
  function poseOut(t) {
    carTo("ouC"); setT("ouC", "translate(150 1590) scale(-1.16 1.16)"); CARS.pose(streetAt(t)); ["crSh", "crDb", "crDh"].forEach((k) => setO(k, 1));
    OUTM.forEach(([n, id, , x, y, s, lk0], i) => { const st = base(t, i * 1.7, {}), b = E(c.slam - 0.02 + i * 0.02, c.slam + 0.16 + i * 0.02, t, ov); st.s = s; headTo(st, [x + (lk0 > 0 ? 8 : -8) * b, y - 10 * bell(t, c.slam, c.slam + 0.2), 0, (lk0 > 0 ? 3 : -3) * b]); st.noLegs = 0; st.mood = t < c.slam ? "shockO" : "stunned"; faceE(st, lk0, 2); st.blink = i === 2 && inW(t, c.real + 0.24, c.real + 0.34) ? 1 : 0; P2.pose(byId(id), st); [0, 1].forEach((k) => armP(id + k, st, k)); });
    const o = edOAt(t); P2.pose(byId("edO"), o); CAST.cut("edO", 80); const tf = `translate(${f1(o.x)} ${f1(FY + o.y)}) scale(${o.s.toFixed(3)}) translate(-80 -432) rotate(${f1(o.lean || 0)} 80 300)`; setT("jkOB", tf); setT("jkOF", tf);
    /* palms: flat on the glass, they slide with him and leave a smear */
    [0, 1].forEach((i) => { const m = i ? 1 : -1, a = E(c.out - 0.04, c.slam, t, (x) => x * (0.45 + 0.55 * x)), hs = 2.5 * o.s / 3.05, s0 = shl(o, i), y0 = 905, P = [540 + m * lerp(196, 318, a), lerp(742, y0, a) + (t < c.slam ? 14 * (1 - a) * sin((t - c.out) * 22 + i * PI) : 0) + (o.y - edOAt(c.slam + 0.3).y > 0 && t > c.slide ? 74 * E(c.slide, c.real - 0.05, t, (x) => x * (0.4 + 0.6 * x)) : 0)]; armP("eo" + i, o, i, P, { El: [s0[0] + m * 128 * o.s / 3.05, s0[1] + 96 * o.s / 3.05], w: 0.86 }); put("eoh" + i, P, m * 7, -m * hs, hs * (1 + 0.05 * bell(t, c.slam, c.slam + 0.14))); const d = P[1] - y0; setA("ouS" + i, "d", d > 1 ? `M${f1(P[0] - 58)} ${y0 - 120} Q${f1(P[0])} ${y0 - 170} ${f1(P[0] + 58)} ${y0 - 120} L${f1(P[0] + 52)} ${f1(P[1] - 40)} H${f1(P[0] - 52)}Z` : "M0 0"); });
    { const q = E(c.slam, c.slam + 0.5, t, eo) * (1 - 0.35 * E(c.real, c.flop, t, lin)), h = onHead(o, [80, 150]); setA("ouF", "cx", f1(h[0])); setA("ouF", "cy", f1(h[1] + 10)); setA("ouF", "rx", f1(150 * q)); setA("ouF", "ry", f1(74 * q)); setO("ouF", 0.34 * q); }
  }
  function poseKen(t, K, ed) {
    const s1 = shl(K, 1), H = (a) => onHead(ed, a), stop = E(c.off4, c.off4 + 0.08, t, eo);
    /* the clipper: never leaves his screen-left hand */
    let P, r; const HR = 150, LOW = [K.x - 24, 470], lr = -22, mxP = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
    /* off = he lowers it in front of his own chest: no elbow in Edin's hair, no hand on his own mouth */
    if (t < c.on3) { const q = E(c.on3 - 0.35, c.on3, t, sm3); P = mxP(LOW, H([HR, 70]), q); r = lerp(lr, -76, q); }
    else if (t < c.k5) { const q = E(c.off4, c.off4 + 0.24, t, sm3), a = H([HR, 70 + (t < c.off4 ? 9 * sin((t - c.on3) * 5) : 0)]); P = mxP(a, LOW, q); r = lerp(-76, lr, q); }
    else if (t < c.on7) { const q = E(c.on7 - 0.22, c.on7, t, sm3); P = mxP(LOW, H([152, 88]), q); r = lerp(lr, -80, q); }
    else if (t < c.back9) { const q = E(c.on7, c.on7 + 0.42, t, sm3), d = E(c.off8, c.off8 + 0.3, t, sm3); P = mxP(H([lerp(152, 108, q), lerp(88, 6, q)]), LOW, d); r = lerp(lerp(-80, -38, q), lr, d); }
    else if (up(t)) { P = [K.x - 46, 500]; r = -16; } else { P = LOW; r = lr; }
    if (inW(t, c.k12, c.on12 + 0.1) || t >= c.k20) { armP("k0b", K, 0, [shl(K, 0)[0] - 14, shl(K, 0)[1] + 146], { sl: 0.76 }); } else { hide("k0b"); const h = holdK(P, r), S0 = shl(K, 0), dd = Math.hypot(h[0] - S0[0], h[1] - S0[1]); armP("k0", K, 0, h, { sl: 0.76, l: clamp(dd * 0.56, 46, 79), e: -1 }); }
    if (inW(t, c.k12, c.door)) { const Q = [88, 494 + 3 * Math.abs(sin((t - LS("l12")) * 9)) * (inW(t, LS("l12"), LE("l12")) ? 1 : 0)]; armP("k1", K, 1, Q, { sl: 0.76, El: [s1[0] + 10, s1[1] + 78] }); put("hk1", Q, -78, -0.72, 0.72); }
    else if (t >= c.k20) { const w = t < c.k20 + 1.3 ? 9 * sin((t - c.k20) * 9) : 0, Q = [32 + 0.6 * w, 482]; armP("k1", K, 1, Q, { sl: 0.76, El: [s1[0] - 4, s1[1] + 84] }); put("hk1", Q, -82, -0.66, 0.66); }
    else if (t >= M.capeOn || t < c.shop) { const Q = armP("k1", K, 1, null, { sl: 0.76 }); put("fk1", Q, 180, 1.04); }
  }

  /* ================= bubbles: beside the speaker's head ================= */
  const hd = (fn, up = 92, ax = 80, ay = 106) => (t) => { const p = fn(t), q = onHead(p, [ax, ay]); return { Zl: 1000, x: q[0], y: q[1] - up * (p.s || 1) }; };
  const heads = { dino: hd((t) => manAt("dino", t), 72), dinoLow: hd((t) => manAt("dino", t), -68, 80), tarik: hd((t) => manAt("tarik", t), 100), faruk: hd((t) => manAt("faruk", t), 68), kenan: hd(kenAt, 94), kenanL: hd(kenAt, 58), edin: hd((t) => (up(t) ? edUAt(t) : edAt(t)), 104), senad: hd(senAt, 82) };
  const B = (who, id, lines, cx, top, o = {}) => ({ who, lines, a: LS(id) - 0.02, b: LE(id) + 0.2, cx, top, ...o });
  const bubbles = [
    B("dinoLow", "l4", ["I? Kolika je", "plata gore?"], 310, 1440, { b: c.k5 }), B("tarik", "l5", ["Kad se vraćaš?"], 420, 672, { b: c.k6 }), B("faruk", "l6", ["Ima l' tamo šta", "za mog malog?"], 420, 430, { b: c.k7 }), B("kenanL", "l7", ["Kad ćeš se ženit?"], 520, 430, { b: LE("l7") + 0.08 }),
    B("edin", "l9", ["Hiljadu", "i dvjesta."], 575, 780, { b: c.jump }), B("tarik", "l10", ["U NJEMAČKOJ?!"], 420, 640, { b: c.k11, kk: 1.25 }), B("dino", "l11", ["Drži, brate."], 600, 836, { b: c.jack + 0.03 }), B("kenan", "l12", ["Tebi džabe."], 660, 520, { b: c.door - 0.02 }),
    B("senad", "l13", ["Čiji je onaj", "novi Mercedes?"], 640, 420, { b: c.win13 }), B("senad", "l13", ["Zatvorio me."], 330, 846, { a: c.win13, b: c.k14 - 0.02 }), B("senad", "l15", ["Ničiji?"], 640, 480, { b: wd("l15", 1) - 0.03 }), B("senad", "l15", ["Onda ću ga", "malo gurnuti."], 640, 420, { a: wd("l15", 1) - 0.02, b: c.go + 0.16 }),
    B("edin", "l16", ["MOJ AUTO!"], 560, 262, { a: c.yell - 0.06, b: c.out, kk: 1.84, burst: 1, bw: 0.9, rot: -4 }),   /* v6: the jagged burst of nesto-sam-zaboravio; v7: narrower, a little to the right (it tilts around its tail): every spike stays 24 px inside the frame */
  ];
  return { sets: [["shop", {}], ["bau", {}], ["out", {}]], shot, pose: { shop: pose, bau: poseBau, out: poseOut }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
