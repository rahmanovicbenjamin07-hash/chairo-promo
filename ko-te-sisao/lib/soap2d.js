/* lib/soap2d.js: "Ko te šišao?", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, a multiplane camera, people from
   lib/people2d.js, centred speech bubbles instead of mouths). NEW here: a TV soap: the triple zoom, the wind that only blows for one man, curtains, a chair that turns.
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
  /* ================= the people ================= */
  const BLK = "#1F1A1D", BLO = "#C68A36", BLOD = "#9A6420";
  const LOOK = {
    emir: { shirt: "#FFFFFF", sleeve: "#E3DDD0", top: "don", hair: "don", hairC: BLK, stache: BLK, skin: S.b, pants: "#2A2430", browC: BLK, browW: 8, belt: false },
    dino: { shirt: "#2F8F8A", top: "puffer", hair: "clean", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dinoG1: { shirt: "#2F8F8A", top: "puffer", hair: "short", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dinoG2: { shirt: "#2F8F8A", top: "puffer", hair: "curly", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dino0: { shirt: "#D9694A", top: "tee", hair: "wild", hairC: BLO, beard: "wild", beardC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dino1: { shirt: "#5B8C5A", top: "sweater", acc2: "#F2EFE6", hair: "bowl", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dinoW: { shirt: "#2B3348", top: "suit", acc2: "#FFFFFF", hair: "clean", hairC: BLO, skin: S.a, pants: "#2B3348", browC: BLOD, browW: 6, belt: false },
    emirW: { shirt: "#7A2E45", top: "suit", acc2: "#FFFFFF", hair: "don", hairC: BLK, stache: BLK, skin: S.b, pants: "#2A2430", browC: BLK, browW: 8, belt: false },
    bar: { shirt: "#F2B84B", top: "tee", hair: "buzz", hairC: "#3A2A22", beard: 1, beardC: "#3A2A22", glasses: 1, skin: S.a, pants: "#33405C", apron: "#2F3A46", browC: "#3A2A22", browW: 6, belt: false },
    oldc: { shirt: "#6B86B8", top: "tee", hair: "dome", hairC: "#C9C4BC", skin: S.a, pants: "#33405C", browC: "#A9A3A0", browW: 6, belt: false },
  };
  const GY = 620, XH = -130, XE = 130;
  const armP = (id, L, w = 27) => zArm(id, L.sleeve || L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const portrait = (id, look, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${f1(w * 235 / 180)}" viewBox="-10 -2 180 235">${P2.svg(id, look)}</svg>`;
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const combG = (id) => `<g id="${id}">${rect(-40, -9, 80, 9, "#E7C266", 3)}${Array.from({ length: 10 }, (_, i) => rect(-38 + i * 8, -2, 4, 16, "#E7C266", 1.5)).join("")}</g>`;

  /* ---------------------------------------------------------------- EMIR'S SHOP: wine-red and gold, like a soap villa ---------------------------------------------------------------- */
  const WINE = "#A23A4E", WINE2 = "#AE475B", WINED = "#6F2636", GILT = "#E0AE4A";
  function wineWall(x0, w, yb = 420) {
    let s = rect(x0, -2400, w, 3400, WINE);
    for (let r = 0; r < 26; r++) for (let i = 0; i < Math.ceil(w / 90); i++) { const x = x0 + i * 90 + (r % 2 ? 45 : 0), y = -900 + r * 56; if (y < yb - 30) s += path(`M${x} ${y - 18} Q${x + 13} ${y} ${x} ${y + 18} Q${x - 13} ${y} ${x} ${y - 18}Z`, WINE2); }
    return s + rect(x0, yb, w, 1700, WINED) + rect(x0, yb - 12, w, 16, GILT) + Array.from({ length: Math.ceil(w / 150) }, (_, i) => rect(x0 + i * 150 + 20, yb + 34, 110, 130, "#83303F", 6)).join("");
  }
  /* the photos: eight years together */
  const PW = 138, PH = 176, PY = 190, PXS = [-196, 0, 196];
  function photo(i, bg, inner) { const x = PXS[i] - PW / 2, y = PY - PH / 2; return rect(x - 13, y - 13, PW + 26, PH + 26, GILT, 12) + rect(x - 5, y - 5, PW + 10, PH + 10, "#B98628", 6) + `<svg x="${x}" y="${y}" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${rect(0, 0, PW, PH, bg)}${inner}</svg>`; }
  const photos = () => photo(0, "#BFDCE0", portrait("f1a", LOOK.emir, 54, 54, 96) + portrait("f1b", LOOK.dino0, -10, 46, 100)) + photo(1, "#CFE3B4", portrait("f2a", LOOK.emir, 52, 46, 98) + portrait("f2b", LOOK.dino1, -8, 60, 92)) + photo(2, "#F6DCE2", portrait("f3a", LOOK.emirW, 50, 46, 98) + portrait("f3b", LOOK.dinoW, -8, 58, 94) + [[20, 20], [60, 34], [104, 18], [84, 44], [34, 46]].map(([x, y], k) => circ(x, y, 4, ["#E5674B", "#FFFFFF", "#E7C266"][k % 3])).join(""));
  const ppl = (t) => t < c.pics || t >= c.cel;
  function oldSet() {
    makeSet("old", [
      { Z: 1300, html: svgAt(-2600, -2400, 5200, 3600, wineWall(-2600, 5200) + photos() + rect(-420, 330, 110, 12, GILT, 4) + rect(300, 330, 140, 12, GILT, 4) + [[-404, "#E5674B", 40], [-374, "#F2EFE6", 52], [-344, "#2F8F8A", 36], [318, "#F2EFE6", 44], [350, "#E7C266", 56], [384, "#E5674B", 38], [414, "#2F8F8A", 48]].map(([x, f, h]) => rect(x - 11, 330 - h, 22, h, f, 5) + rect(x - 5, 330 - h - 9, 10, 10, "#2A2430", 2)).join("")) },
      { Z: 1200, html: svgAt(-3000, 560, 6000, 1500, planks(600, 1900, 660, { tones: ["#C98B54", "#BF7F49", "#D3985F", "#B87843"] })) },
      { Z: 1150, html: svgAt(-400, 100, 800, 700, `<g transform="translate(0 196) scale(.68)">${chairBack()}${chairFront()}</g>`), on: ppl },
      { Z: 1000, html: P2.el("dn", LOOK.dino, XH, GY), on: ppl },
      { Z: 1000, html: P2.el("em", LOOK.emir, XE, GY), on: ppl },
      { Z: 994, html: svgAt(-600, -100, 1200, 900, armP("dnL", LOOK.dino) + armP("dnR", LOOK.dino) + scissG("sce") + armP("emL", LOOK.emir, 30) + armP("emR", LOOK.emir, 30) + `<g id="sceF">${fingers("scef", S.b)}</g>`), on: ppl },
    ]);
  }

  /* ---------------------------------------------------------------- AT THE WINDOW: he looks out, the other one stands behind him ---------------------------------------------------------------- */
  const WXE = 62, WXD = -150;
  function winSet() {
    makeSet("win", [
      { Z: 1500, html: svgAt(-2600, -2400, 5200, 3600, wineWall(-2600, 5200, 470)) + svgAt(-400, 0, 800, 400, `<g transform="translate(40 -20) scale(1.05)">${photo(1, "#CFE3B4", portrait("f4a", LOOK.emir, 52, 46, 98) + portrait("f4b", LOOK.dino1, -8, 60, 92))}</g>`) },
      { Z: 1300, html: svgAt(-3000, 560, 6000, 1500, planks(610, 1900, 660, { tones: ["#C98B54", "#BF7F49", "#D3985F", "#B87843"] })) },
      { Z: 1180, html: P2.el("dn2", LOOK.dino, WXD, GY) + svgAt(-600, 0, 1000, 800, armP("d2L", LOOK.dino) + armP("d2R", LOOK.dino)) },
      { Z: 860, html: P2.el("em2", LOOK.emir, WXE, GY) + svgAt(-400, 0, 1000, 900, armP("e2L", LOOK.emir, 30) + armP("e2R", LOOK.emir, 30)) },
      { Z: 720, html: svgAt(-500, -400, 1000, 1400, `<path id="cuL" fill="#F3E3C3"/><path id="cuL2" fill="none" stroke="#DCC79C" stroke-width="5" stroke-linecap="round"/><path id="cuR" fill="#F3E3C3"/><path id="cuR2" fill="none" stroke="#DCC79C" stroke-width="5" stroke-linecap="round"/>`) },
    ]);
  }

  /* ---------------------------------------------------------------- THE PHONE NOBODY HEARS ---------------------------------------------------------------- */
  const CX3 = 128;
  function callSet() {
    makeSet("p14", [
      { Z: 1400, html: svgAt(-2600, -2400, 5200, 3600, wineWall(-2600, 5200)) },
      { Z: 1120, html: P2.el("em3", LOOK.emir, 66 + CX3, 452 + 40) + svgAt(-400 + CX3, 100, 800, 700, `<g transform="translate(${CX3} 0)">${chairBack()}</g>`) + P2.el("oc", LOOK.oldc, CX3, 640) + svgAt(-400, 100, 900, 700, `<g id="cape3" transform="translate(${CX3} 0)">${chairFront()}${cape()}</g>`) + svgAt(-500, -100, 1000, 900, `<g transform="translate(${CX3} 0)">` + armP("e3L", LOOK.emir, 31) + `<g id="clp">${rect(-13, -64, 26, 74, "#2A2430", 9)}${rect(-11, -78, 22, 15, "#C9CED3", 3)}${rect(-4, -40, 8, 22, GILT, 3)}</g>` + `<g id="clpF">${fingers("clpf", S.b)}</g>` + armP("e3R", LOOK.emir, 31) + "</g>") },
      { Z: 800, html: svgAt(-900, 100, 1800, 1200, rect(-900, 446, 1800, 900, "#8A5A3B") + rect(-900, 446, 1800, 18, "#A8734C") + [0, 1, 2].map((i) => rect(-246 + i * 5, 404 - i * 34, 130 - i * 10, 38, ["#F2EFE6", "#E5A0A8", "#F2EFE6"][i], 14)).join("") + rect(150, 350, 40, 98, "#2F8F8A", 8) + rect(160, 336, 20, 16, "#2A2430", 4) + rect(204, 374, 34, 74, "#E7C266", 8) + `<g id="p14G">${rect(-74, -304, 148, 304, "#16181B", 26)}${rect(-65, -295, 130, 286, "#2B4A6B", 19)}${rect(-20, -287, 40, 11, "#0b0b0b", 5)}${circ(0, -214, 30, "#E5474B")}<path transform="translate(0 -214) rotate(135) scale(.9)" d="M-18 -6 Q-18 -14 -10 -14 L-6 -14 Q-3 -14 -3 -10 L-3 -4 Q0 -2 3 -4 L3 -10 Q3 -14 6 -14 L10 -14 Q18 -14 18 -6 Q14 6 0 8 Q-14 6 -18 -6Z" fill="#FFFFFF"/><text id="p14N" x="0" y="-106" font-family="Plus Jakarta Sans" font-weight="800" font-size="84" fill="#FFFFFF" text-anchor="middle">14</text>${txt(0, -72, 18.5, "#FFFFFF", "propuštenih")}${txt(0, -50, 18.5, "#FFFFFF", "poziva")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- OUTSIDE, WITH A BOX ---------------------------------------------------------------- */
  const rainG = (id, n, w, h, sw) => `<g id="${id}">${Array.from({ length: n }, (_, i) => { const x = (i * 137.5) % w - w / 2, y = (i * 211.3) % h; return line(`M${f1(x)} ${f1(y)} l-9 46`, "#E4F0F4", sw); }).join("")}</g>`;
  function outSet() {
    makeSet("out", [
      { Z: 1600, html: svgAt(-3000, -2600, 6000, 4000, `<rect id="skyA" x="-3000" y="-2600" width="6000" height="4000" fill="#8FA6B2"/><rect id="skyB" x="-3000" y="-2600" width="6000" height="4000" fill="#A9DDE6"/>`) },
      { Z: 1200, html: svgAt(-2600, -2400, 5200, 3600, rect(-2600, -420, 5200, 1500, "#F0C27B") + Array.from({ length: 30 }, (_, i) => rect(-900 + (i * 173) % 1800, -380 + (i * 97) % 900, 46, 14, "#E3B066", 3)).join("") + rect(-2600, -440, 5200, 30, "#C98B54") + rect(-190, -120, 380, 92, WINED, 12) + txt(0, -56, 54, "#F2EFE6", "KOD EMIRA") + rect(-110, 20, 220, 620, GILT, 8) + rect(-94, 36, 188, 604, WINE, 4) + rect(-70, 66, 140, 220, "#C9E2E6", 6) + `<g id="crR">${rect(-70, 66, 140, 220, "#F3E3C3", 6)}${line("M-44 70 Q-50 180 -42 282 M-14 70 Q-20 180 -12 282 M18 70 Q12 180 20 282 M48 70 Q42 180 50 282", "#DCC79C", 5)}</g>` + circ(72, 380, 11, GILT) + [-330, 330].map((x) => rect(x - 90, 30, 180, 300, "#FBF3DF", 8) + rect(x - 76, 44, 152, 272, "#B9D6DC", 4) + line(`M${x} 44 V316`, "#FBF3DF", 10)).join("")) },
      { Z: 1150, html: svgAt(-3000, 600, 6000, 1500, rect(-3000, 622, 6000, 1500, "#B8B0A2") + [0, 1, 2, 3].map((i) => line(`M-3000 ${680 + i * i * 34 + i * 40} H3000`, "#A49C8E", 5)).join("") + [-420, -280, -140, 0, 140, 280, 420].map((x) => line(`M${x} 622 L${x * 2.4} 1200`, "#A49C8E", 5)).join("")) },
      { Z: 1080, html: svgAt(-900, -700, 1800, 2400, rainG("rnB", 150, 1500, 1500, 4)) },
      { Z: 1000, html: P2.el("ds0", LOOK.dino, 0, GY), on: (t) => t < c.grow1 },
      { Z: 1000, html: P2.el("ds1", LOOK.dinoG1, 0, GY), on: (t) => t >= c.grow1 && t < c.grow2 },
      { Z: 1000, html: P2.el("ds2", LOOK.dinoG2, 0, GY), on: (t) => t >= c.grow2 },
      { Z: 990, html: svgAt(-400, 0, 800, 800, `<g id="box">${`<g transform="translate(-44 -46) rotate(-12)">${rect(-26, -70, 52, 66, GILT, 5)}${rect(-19, -63, 38, 52, "#CFE3B4")}${portrait("bxp", LOOK.emir, -17, -60, 34)}</g>`}${rect(2, -84, 34, 46, "#F2EFE6", 7)}${line("M36 -74 Q50 -66 36 -54", "#F2EFE6", 7)}${path("M-96 -50 L96 -50 L88 54 H-88Z", "#C99A63")}${path("M-96 -50 L96 -50 L94 -32 H-94Z", "#B5834C")}${rect(-30, -6, 60, 30, "#F2EFE6", 4)}${line("M-18 6 H18 M-18 14 H8", "#B5834C", 3)}</g>` + armP("dsL", LOOK.dino) + armP("dsR", LOOK.dino) + `<g id="dsF1">${fingers("dsf1", S.a)}</g><g id="dsF2">${fingers("dsf2", S.a)}</g>`) },
      { Z: 900, html: svgAt(-900, -700, 1800, 2400, rainG("rnF", 70, 1200, 1400, 6)) },
      { Z: 890, html: svgAt(-1200, -1200, 2400, 3000, `<g id="nght" opacity="0">${rect(-1200, -1200, 2400, 3000, "#18234A")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- TARIK'S SHOP: mint and yellow, and a chair that turns ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, TX = 88, TY = 452, TS = 1.12, NX = -214;
  function mintWall() {
    let s = rect(-3600, -3000, 7200, 4400, "#BFE3D2"); for (let x = -3600; x < 3600; x += 120) s += rect(x, -3000, 44, 3240, "#CBEADB");
    s += rect(-3600, 236, 7200, 1400, "#F2B84B") + rect(-3600, 222, 7200, 22, "#FBF3DF");
    s += rect(-120, -240, 260, 300, "#FBF3DF", 130) + rect(-104, -224, 228, 268, "#DDF0F2", 114) + path("M-70 -60 L40 -206 H84 L-70 0Z", "rgba(255,255,255,.7)");
    s += clockG("nc", -355, -480, 56) + rect(-420, -140, 130, 14, "#8A5A3B", 4) + [[-400, "#E5674B", 46], [-366, "#FBF3DF", 58], [-330, "#2F8F8A", 40]].map(([x, f, h]) => rect(x - 12, -140 - h, 24, h, f, 5)).join("");
    return s + rect(330, 120, 60, 80, "#E5674B", 10) + path("M360 124 Q300 40 330 -10 Q360 30 360 100 Q366 10 410 0 Q420 60 364 124Z", "#5B9A5E");
  }
  function newSet() {
    makeSet("new", [
      { Z: 1500, html: svgAt(-3600, -3000, 7200, 4400, mintWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1004, html: P2.el("tarB", LOOK.bar, TX, TY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, `<g id="chB">${chairBack()}</g>`) },
      { Z: 1000, html: P2.el("emS", LOOK.emir, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, `<g id="chF">${chairFront()}${[-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, "#2A2430", 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("")}<g id="cape">${cape()}</g></g>`) },
      /* the same chair from behind, before it turns */
      { Z: 999, html: P2.el("emK", LOOK.emir, 0, DY, 1), on: (t) => t < c.spin + 0.2 },
      { Z: 998, html: svgAt(-400, 100, 800, 700, `<g id="chK">${rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-156, 392, 312, 214, LEATHER, 44) + rect(-40, 420, 80, 150, LEATH2, 20) + rect(-30, 604, 60, 50, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME)}</g>`), on: (t) => t < c.spin + 0.2 },
      { Z: 990, html: svgAt(-600, -300, 1200, 1100, combG("cmb") + armP("taR", LOOK.bar, 31) + scissG("sci") + armP("taL", LOOK.bar, 31)) },
      { Z: 960, html: P2.el("dk", LOOK.dinoG2, NX, DY) + svgAt(-600, 0, 900, 900, armP("dkL", LOOK.dinoG2) + armP("dkR", LOOK.dinoG2) + `<g id="emHand">${zArm("emH", "#E3DDD0", S.b, 36)}</g>`) },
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

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => { const kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); void kA; void kB; return { x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) }; };
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const said = (t, id) => t >= LS(id) - 0.06 && t < LE(id) + 0.08;
  /* the wind: it only blows for him */
  const wnd = {};
  function wind(id, t, a = 1) {
    const q = wnd[id] || (wnd[id] = ["wndA", "wndB", "wndC"].map((k) => byId(id).querySelector("." + k)));
    const g = a * (0.7 + 0.3 * fl(t, 1.3)), r = [7 * g * fl(t, 4.1) + 7 * g, 7 * g * fl(t, 4.1, 0.6) - 9 * g, 6 * g * fl(t, 5.2, 1)], o = ["30 124", "130 124", "62 58"];
    q.forEach((e, i) => { if (e) e.setAttribute("transform", `rotate(${f1(r[i])} ${o[i]})`); });
  }
  const sci = (id, H, r, sn) => { setA(`${id}A`, "transform", `rotate(${f1(-16 * sn)})`); setA(`${id}B`, "transform", `rotate(${f1(16 * sn)})`); setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) translate(0 -18)`); };
  function poseOld(t) {
    if (!ppl(t)) return;
    const hid = t >= c.niko && t < c.tz1, nije = t >= c.nije && t < c.pics, cel = t >= c.cel && t < c.zvao, zv = t >= c.zvao && t < c.p14, vid = t >= c.vidi && t < c.gasp, izl = t >= c.izl, gas = t >= c.gasp && t < c.izl, opn = t < c.niko, tz = t >= c.tz1 && t < c.nije;
    /* him, with the fresh haircut */
    const d = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1) + (zv ? 3 * Math.abs(fl(t, 9)) : 0), mood: opn ? "smile" : hid ? "innocent" : nije ? "fear" : cel ? "shock" : zv ? "angry" : vid ? (t > LS("d5") - 0.1 ? "smirk" : "innocent") : izl ? "fear" : "fear", look: opn ? 5 : hid ? (t < LS("d1") + 0.2 ? -6 : 6) : nije ? 0 : cel ? 5 : vid ? (t < LS("d5") - 0.1 ? -6 : 0) : 5, lookY: vid && t < LS("d5") - 0.1 ? -5 : 0, faceX: opn || cel || izl ? 5 : vid ? -4 + 9 * E(LS("d5") - 0.3, LS("d5"), t) : 0, head: vid ? 4 * fl(t, 3.2) : hid ? -4 : 2 * fl(t, 1.8), wide: cel ? 1.25 : nije ? 1.15 : 1, pupS: cel ? 0.7 : 1, sweat: nije ? ((t - c.nije) / 1.1) % 1 : 0, blink: cel || nije ? 0 : blink(t, 0.3), lean: izl ? -4 * E(c.izl, c.izl + 0.15, t) : 0 };
    P2.pose(byId("dn"), d); const A = shoulder(XH, GY, 1, d, 0), B = shoulder(XH, GY, 1, d, 1), hx = XH + (d.faceX || 0) * 0.2;
    const rl = [XH - 60, 494 + 2 * fl(t, 2)], rr = [XH + 60, 494 + 2 * fl(t, 2, 1)];
    let HL = rl, HR = rr, pl = 0, pr = 0;
    if (hid) { const k = E(c.niko, c.niko + 0.16, t); HR = L2(rr, [hx + 46, 236], k); }
    if (cel) { const k = E(LS("e4") + 0.1, LS("e4") + 0.26, t); HL = L2(rl, [hx - 24, 226], k); HR = L2(rr, [hx + 26, 224], k); }
    if (zv) { HR = [XH + 88, 350 + 7 * fl(t, 9)]; HL = [XH - 84, 352 + 7 * fl(t, 9)]; pl = pr = 1; }
    if (vid) { const k = E(c.vidi, c.vidi + 0.2, t); HR = L2(rr, [hx + 60, 262 - 16 * (0.5 + 0.5 * fl(t, 5))], k); }
    if (nije) { HR = [XH + 78, 372 + 5 * fl(t, 6)]; HL = [XH - 78, 372 + 5 * fl(t, 6, 1)]; pl = pr = 1; }
    const kc = cel ? E(LS("e4") + 0.1, LS("e4") + 0.26, t) : 0, ku = hid ? E(c.niko, c.niko + 0.16, t) : vid ? E(c.vidi, c.vidi + 0.2, t) : kc;
    drawArm("dnL", A, HL, 0, { need: 138, palm: pl, elbow: kc > 0.4 ? [XH - 98, 306] : null }); drawArm("dnR", B, HR, 1, { need: 138, palm: pr, elbow: ku > 0.4 ? [XH + 100, 312] : null });
    /* Emir */
    const e = { s: 1.04, noL: 1, noR: 1, bob: 1.4 * fl(t, 2.4) + (izl ? 5 * spring(t, c.izl + 0.1, 24, 6) : 0), mood: opn ? "angry" : tz ? "menace" : cel ? "angry" : gas ? "shock" : izl ? "angry" : "stern", look: tz || gas ? 0 : -6, faceX: tz || gas ? 0 : -6, head: gas ? -5 : opn ? -3 + 2 * fl(t, 3) : cel ? 3 * fl(t, 8) : 1.5 * fl(t, 2), wide: gas ? 1.25 : tz ? 1.06 : 1, pupS: gas ? 0.7 : 1, blink: tz || gas ? 0 : blink(t, 1.2) };
    P2.pose(byId("em"), e); wind("em", t, tz || gas ? 1.5 : 1); const C = shoulder(XE, GY, 1.04, e, 0), D = shoulder(XE, GY, 1.04, e, 1);
    let PL = [XE - 66, 490]; let point = 0;
    if (opn) { PL = L2([XE - 78, 380], [XH + 98, 268], E(-0.25, 0.06, t)); point = 1; }
    if (cel) { PL = [XH + 112, 240 + 4 * fl(t, 10)]; point = 1; }
    if (gas) PL = [XE - 16, 376];
    if (izl) { PL = L2([XE - 60, 400], [XE - 142, 350], E(c.izl, c.izl + 0.14, t, eo)); point = 1; }
    drawArm("emL", C, PL, 0, { need: 150, point, elbow: gas ? [XE - 104, 420] : null });
    const SR = gas ? [XE + 62, 468] : izl ? [XE + 66, 470] : [XE + 74, 420 + 4 * fl(t, 3)]; sci("sce", SR, 24 + 3 * fl(t, 2), opn ? Math.max(0, fl(t, 14)) : 0.15); drawArm("emR", D, SR, 1, { need: 146 }); setA("sceF", "transform", `translate(${f1(SR[0])} ${f1(SR[1])}) rotate(24)`);
  }
  /* a curtain: fixed at the top and at the outer edge, the inner edge breathes */
  function curtain(s, t) {
    const xo = s * 330, b = (y) => 0.5 + 0.5 * Math.sin(t * 2.2 + y * 0.006 + (s > 0 ? 1 : 0)), xi = (y) => s * (122 - 14 * b(y) - Math.max(0, y - 60) * 0.045 * b(y + 80));
    const P = [-200, 60, 220, 400, 560, 900].map((y) => [xi(y), y]); let d = `M${f1(xo)} -300 L${f1(P[0][0])} -300 `;
    for (let i = 0; i < P.length; i++) { const p = P[i], q = P[Math.max(0, i - 1)]; d += i ? `C${f1(q[0])} ${f1((q[1] + p[1]) / 2)} ${f1(p[0])} ${f1((q[1] + p[1]) / 2)} ${f1(p[0])} ${f1(p[1])} ` : `L${f1(p[0])} ${f1(p[1])} `; }
    const k = s < 0 ? "cuL" : "cuR"; setA(k, "d", d + `L${f1(xo)} 900Z`);
    setA(k + "2", "d", [0.3, 0.62].map((u) => { const X = (y) => lerp(xi(y), xo, u); return `M${f1(X(-200))} -200 C${f1(X(0))} 0 ${f1(X(160))} 160 ${f1(X(320))} 320 S${f1(X(620))} 620 ${f1(X(900))} 900`; }).join(" "));
  }
  function poseWin(t) {
    curtain(-1, t); curtain(1, t);
    const b2 = t >= c.bolji, say = said(t, "d4");
    const e = { noL: 1, noR: 1, bob: 1.2 * fl(t, 1.8), mood: b2 ? (t > LE("e7") - 0.1 ? "sad" : "sad") : "stern", look: b2 ? 0 : 4, lookY: b2 ? -3 : -5, faceX: b2 ? 0 : 5, faceY: -2, head: b2 ? -3 + 1.5 * fl(t, 1.6) : 5 + 1.5 * fl(t, 1.5), blink: b2 ? 0 : blink(t, 0.4), wide: b2 ? 1.12 : 1 };
    P2.pose(byId("em2"), e); wind("em2", t, 1.7); const C = shoulder(WXE, GY, 1, e, 0), D = shoulder(WXE, GY, 1, e, 1);
    drawArm("e2L", C, b2 ? [WXE - 10, 398 + 2 * fl(t, 2)] : [WXE - 64, 486], 0, { need: 144, elbow: b2 ? [WXE - 102, 424] : null }); drawArm("e2R", D, [WXE + 72, 480], 1, { need: 138 });
    const d = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.2, 1) + (say ? 2 * Math.abs(fl(t, 9)) : 0), mood: b2 ? "fear" : say ? "innocent" : "fear", look: say ? 0 : 6, lookY: say ? 4 : 0, faceX: 4, head: say ? 5 : 2 * fl(t, 2), blink: blink(t, 0.8), sweat: b2 ? ((t - c.bolji) / 1.3) % 1 : 0 };
    P2.pose(byId("dn2"), d); const A = shoulder(WXD, GY, 1, d, 0), B = shoulder(WXD, GY, 1, d, 1); drawArm("d2L", A, [WXD - 60, 494], 0, { need: 136 }); drawArm("d2R", B, say ? [WXD + 66, 400 + 4 * fl(t, 7)] : [WXD + 58, 494], 1, { need: 136, palm: say });
  }
  function poseCall(t) {
    const sh = t >= LS("e5") - 0.1, e = { s: 1.12, noL: 1, noR: 1, mood: sh ? "innocent" : "smile", look: sh ? 0 : -3, lookY: sh ? 0 : 5, head: sh ? 4 : 2 * fl(t, 2), bob: 1.4 * fl(t, 4) + (sh ? 6 * spring(t, LS("e5"), 20, 5) : 0), blink: blink(t, 0.2) };
    const X = 66, Y = 492; P2.pose(byId("em3"), e); wind("em3", t, 0.8); const C = shoulder(X, Y, 1.12, e, 0), D = shoulder(X, Y, 1.12, e, 1);
    const H = [-58 + 12 * fl(t, 4), 244 + 6 * fl(t, 8)]; setA("clp", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(38) translate(0 -8)`); setA("clpF", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(38)`); drawArm("e3L", C, H, 0, { need: 190, sleeve: 0.4 }); drawArm("e3R", D, sh ? [176, 350] : [124, 372], 1, { need: 180, sleeve: 0.4, palm: sh });
    P2.pose(byId("oc"), { sit: SIT, noL: 1, noR: 1, mood: "closed", head: 2 * fl(t, 1.6), bob: fl(t, 2) });
    const on = ((t - c.p14) % 0.72) < 0.5 ? 1 : 0; setA("p14G", "transform", `translate(${f1(-82 + on * 4 * fl(t, 80))} 446) rotate(${f1(-3 + on * 1.4 * fl(t, 74))})`);
    const n = Math.min(14, 9 + Math.floor(clamp((t - c.p14 - 0.1) / 0.5) * 5.01)), N = byId("p14N"); if (N.textContent !== String(n)) N.textContent = n;
  }
  function poseOut(t) {
    const nb = (q) => { const u = Math.max(0, 1 - Math.abs(t - q) / 0.24); return u * u * (3 - 2 * u); }; setA("nght", "opacity", f2(0.82 * Math.max(nb(c.grow1), nb(c.grow2))));   // two nights go by; the hair changes in the dark
    const sun = E(c.sun, c.sun + 0.2, t); setA("skyB", "opacity", f2(sun)); ["rnB", "rnF"].forEach((id, i) => { setA(id, "opacity", f2((1 - sun) * [0.75, 0.9][i])); setA(id, "transform", `translate(${f1(-((t * 180) % 60))} ${f1(((t * [1500, 1900][i]) % 211) - 400)})`); });
    const g = t >= c.grow1, b = { noL: 1, noR: 1, bob: g ? 8 * spring(t, c.grow1, 22, 6) + 8 * spring(t, c.grow2, 22, 6) : 1.2 * fl(t, 2), mood: !g ? "sad" : t < c.grow2 ? "flat" : "surprised", look: g ? 0 : 0, lookY: g ? -6 : t < c.rain + 0.5 ? 0 : 4, head: g ? 0 : 3 * fl(t, 1.7), blink: g ? 0 : blink(t, 0.1), sweat: 0 };
    ["ds0", "ds1", "ds2"].forEach((id) => P2.pose(byId(id), b));
    const y = 440 + 1.5 * fl(t, 2) - b.bob * 0.6, A = shoulder(0, GY, 1, b, 0), B = shoulder(0, GY, 1, b, 1); setA("box", "transform", `translate(0 ${f1(y)})`); drawArm("dsL", A, [-92, y + 26], 0, { need: 128 }); drawArm("dsR", B, [92, y + 26], 1, { need: 128 });
    setA("dsF1", "transform", `translate(-88 ${f1(y + 26)})`); setA("dsF2", "transform", `translate(88 ${f1(y + 26)}) scale(-1 1)`);
  }
  function poseNew(t) {
    poseClock("nc", -355, -480, 1020 + t / 60);
    const q = clamp((t - c.spin) / 0.4), cs = Math.cos(Math.PI * e3(q)), bk = cs > 0, w = Math.max(0.04, Math.abs(cs)), fr = t >= c.spin + 0.2;
    ["chB", "chF"].forEach((id) => { setA(id, "transform", `scale(${f2(fr ? w : 0.04)} 1)`); setA(id, "opacity", fr ? 1 : 0); }); setA("chK", "transform", `scale(${f2(w)} 1)`);
    P2.pose(byId("emK"), { on: !fr, sit: SIT, sx: w, noL: 1, noR: 1, head: 2 * fl(t, 2) });
    const n2 = t >= c.niko2, vr = t >= c.vrati, aj = t >= c.aja, caught = t >= c.mstop3 && !n2;
    const e = { on: fr, sit: SIT, sx: w, noL: 1, noR: 1, bob: 1.2 * fl(t, 2), mood: t < c.mstop3 ? "happy" : caught ? "shock" : aj ? "innocent" : vr ? "sad" : t < LS("e10") - 0.1 ? "innocent" : t < c.slob ? "fear" : t < LS("e11") + 0.7 ? "innocent" : "innocent", look: aj ? (t >= c.look3 ? 5 : -6) : vr ? -6 : n2 ? (t < LE("e9") + 0.1 ? 6 : t < c.slob ? 0 : -5) : -6, lookY: aj && t >= c.look3 ? -6 : t >= c.slob && !vr ? 4 : 0, faceX: vr || t >= c.slob ? -5 : 0, head: vr ? -4 : 2 * fl(t, 1.9), wide: caught ? 1.28 : vr ? 1.12 : 1, pupS: caught ? 0.65 : 1, blink: caught || vr ? 0 : blink(t, 0.5), sweat: n2 && !vr ? ((t - c.niko2) / 1.2) % 1 : 0 };
    P2.pose(byId("emS"), e); if (fr) wind("emS", t, vr ? 1.5 : 0.25); setA("cape", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
    /* Tarik */
    const a = { s: TS, noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1) + (aj ? 6 * spring(t, c.aja, 20, 6) : 0), mood: aj ? (t >= c.look3 ? "sad" : "innocent") : vr ? "flat" : caught ? "innocent" : t >= c.slob ? (t > LS("e11") + 0.35 ? "grin" : "innocent") : n2 ? "flat" : "smile", look: aj || (t >= c.slob && !vr) ? 0 : caught ? -6 : vr ? -5 : -3, lookY: aj || (t >= c.slob && !vr) ? 0 : caught ? 3 : 5, head: aj ? 4 : 2 * fl(t, 1.8), wide: caught || aj ? 1.12 : 1, blink: caught || aj ? 0 : blink(t, 0.9) };
    P2.pose(byId("tarB"), a); const L = shoulder(TX, TY, TS, a, 0), R = shoulder(TX, TY, TS, a, 1), stop = t >= c.mstop3;
    const HL = aj ? [-66, 286] : [-70 + (stop ? 0 : 10 * fl(t, 9)), 246 + (stop ? 0 : 6 * fl(t, 9))]; sci("sci", HL, aj ? -8 : 52, stop ? 0.5 : Math.max(0, fl(t, 22))); drawArm("taL", L, HL, 0, { need: 180, sleeve: 0.4 });
    const HR = aj ? [166, 300] : [98, 270 + (stop ? 0 : 8 * fl(t, 7))]; setA("cmb", "transform", `translate(${f1(HR[0] - (aj ? 0 : 10))} ${f1(HR[1] - 12)}) rotate(${aj ? -60 : -70})`); drawArm("taR", R, HR, 1, { need: 176, sleeve: 0.4 });
    /* him, coming in */
    const en = E(c.nova, c.nova + 0.42, t, eo), wk = en < 1 ? fl(t, 15) : 0, ty = t >= c.mstop3 && t < c.niko2, hurt = t >= c.slob && !vr;
    const d = { x: lerp(-150, 0, en), noL: 1, noR: 1, legL: 12 * wk, legR: -12 * wk, bob: 5 * Math.abs(wk) + 1.2 * fl(t, 2.2), mood: t < c.spin + 0.2 ? "grin" : ty ? (t < c.ty1 ? "surprised" : "shock") : aj ? (t >= c.look3 ? "innocent" : "smile") : vr ? (t > LS("e12") + 1 ? "smile" : "sad") : "sad", look: ty && t >= c.ty1 ? 0 : aj && t >= c.look3 ? 6 : 6, lookY: aj && t >= c.look3 ? -5 : 2, faceX: ty && t >= c.ty1 ? 0 : 6, head: vr ? 4 : 2 * fl(t, 2), wide: ty ? 1.22 : 1, pupS: ty ? 0.75 : 1, blink: ty || aj ? 0 : blink(t, 0.6) };
    P2.pose(byId("dk"), d); const A = shoulder(NX, DY, 1, d, 0), B = shoulder(NX, DY, 1, d, 1), hi = t < c.spin + 0.1, kv = vr ? E(c.vrati + 0.1, c.vrati + 0.4, t) : 0, JX = NX + 82, JY = 478;
    drawArm("dkL", A, [NX + d.x - 60, 514], 0, { need: 136 }); drawArm("dkR", B, hi ? [NX + d.x + 84, 356 + 9 * fl(t, 10)] : ty ? L2([NX + 60, 512], [NX + 92, 330], E(c.ty1 - 0.1, c.ty1 + 0.1, t)) : L2([NX + 60, 512], [JX, JY], kv), 1, { need: 138, palm: hi, point: ty && t >= c.ty1 });
    /* a hand comes out from under the cape */
    setA("emHand", "opacity", kv > 0.02 ? 1 : 0); if (kv > 0.02) drawArm("emH", [-84, 494], L2([-88, 494], [JX + 2, JY - 10 + 2 * fl(t, 4)], kv), 1, { need: 40, sleeve: 0.45 });
  }
  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const EY = 290;
  const SH = {
    o0: cam(-34, 306, 2.1), o0b: cam(-38, 304, 2.18), pt: cam(XH + 12, 258, 3.7, -3), ptb: cam(XH + 12, 256, 3.9, -3), nk: cam(XH + 2, 284, 3.0), nkb: cam(XH + 2, 280, 3.16),
    z1: cam(XE, 296, 2.7, -4), z2: cam(XE - 4, 288, 4.4, 4), z3: cam(XE, 280, 6.7, -2), z3b: cam(XE, 280, 7.2, -2), nj: cam(XH, 292, 3.1), njb: cam(XH, 288, 3.4),
    p0: cam(PXS[0] - 6, PY + 4, 4.5, -2, 1300), p1: cam(PXS[1], PY + 4, 4.6, 1, 1300), p2: cam(PXS[2] + 4, PY + 4, 4.9, -1, 1300), ce: cam(-6, 298, 2.2), ceb: cam(-20, 290, 2.5), zv: cam(XH + 4, 296, 2.75), zvb: cam(XH + 4, 292, 2.95),
    c0: cam(14, 262, 2.0, 0, 800), c0b: cam(10, 256, 2.16, 0, 800), w0: cam(0, 296, 2.2, 0, 900), w0b: cam(10, 290, 2.42, 0, 900), w1: cam(WXE - 10, 286, 2.8, 0, 860), w1b: cam(WXE - 6, 284, 3.3, 0, 860),
    vi: cam(XH + 4, 280, 3.1), vib: cam(XH + 4, 276, 3.35), gs: cam(XE - 2, 288, 3.6, 3), gsb: cam(XE - 2, 286, 4.0, 3), iz: cam(-4, 304, 2.06), izb: cam(-8, 302, 2.12),
    r0: cam(0, 330, 1.96), r0b: cam(0, 318, 2.16), n0: cam(-84, 342, 1.78), n0b: cam(-70, 336, 1.9), y1: cam(NX, 312, 2.7, 4, 960), y2: cam(NX + 4, 306, 4.0, -4, 960), y3: cam(NX, 302, 5.6, 2, 960), y3b: cam(NX, 302, 5.9, 2, 960),
    e2: cam(2, 330, 2.75), e2b: cam(2, 326, 2.95), s2: cam(34, 250, 2.02), s2b: cam(36, 244, 2.16), v0: cam(-104, 352, 2.04), v0b: cam(-104, 346, 2.3), j0: cam(-30, 262, 1.98), j0b: cam(-14, 246, 2.2),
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
    if (t < c.point) return full("old", drift(M(t, SH.o0, SH.o0b, 0, c.point), t, 0.3));
    if (t < c.niko) return full("old", W(t, SH.o0b, M(t, SH.pt, SH.ptb, c.point, c.niko), c.point, 0.16, eo));
    if (t < c.tz1) return full("old", drift(W(t, SH.ptb, M(t, SH.nk, SH.nkb, c.niko, c.tz1), c.niko, 0.18), t, 0.2));
    /* the soap zoom: one, two, three */
    if (t < c.tz2) return full("old", snap(SH.z1, t, c.tz1)); if (t < c.tz3) return full("old", snap(SH.z2, t, c.tz2)); if (t < c.nije) return full("old", snap(M(t, SH.z3, SH.z3b, c.tz3, c.nije), t, c.tz3));
    if (t < c.pics) return full("old", drift(M(t, SH.nj, SH.njb, c.nije, c.pics), t, 0.2));
    if (t < c.cel) { const d = (c.cel - c.pics) / 3, a1 = c.pics + d, a2 = a1 + d; return full("old", t < a1 ? slide(SH.p0, c.pics) : t < a2 ? W(t, SH.p0, SH.p1, a1, 0.2) : W(t, SH.p1, SH.p2, a2, 0.2)); }
    if (t < c.zvao) return full("old", drift(M(t, SH.ce, SH.ceb, c.cel, c.zvao), t, 0.3));
    if (t < c.p14) return full("old", drift(W(t, SH.ceb, M(t, SH.zv, SH.zvb, c.zvao, c.p14), c.zvao, 0.18), t, 0.3));
    if (t < c.win) return full("p14", drift(M(t, SH.c0, SH.c0b, c.p14, c.win), t, 0.2));
    if (t < c.bolji) return full("win", slide(drift(M(t, SH.w0, SH.w0b, c.win, c.phOut), t, 0.3), c.win));
    if (t < c.vidi) return full("win", drift(M(t, SH.w1, SH.w1b, c.bolji, c.vidi), t, 0.2));
    if (t < c.gasp) return full("old", drift(M(t, SH.vi, SH.vib, c.vidi, c.gasp), t, 0.2));
    if (t < c.izl) return full("old", snap(M(t, SH.gs, SH.gsb, c.gasp, c.izl), t, c.gasp));
    if (t < c.rain) return full("old", jolt(W(t, SH.gsb, M(t, SH.iz, SH.izb, c.izl, c.rain), c.izl, 0.16, eo), t, c.izl + 0.1, 1.2));
    if (t < c.nova) return full("out", jolt(drift(M(t, SH.r0, SH.r0b, c.rain, c.nova), t, 0.3), t, c.rain, 1.2));
    if (t < c.ty1) return full("new", slide(drift(M(t, SH.n0, SH.n0b, c.nova, c.ty1), t, 0.3), c.nova));
    if (t < c.ty2) return full("new", snap(SH.y1, t, c.ty1)); if (t < c.ty3) return full("new", snap(SH.y2, t, c.ty2)); if (t < c.niko2) return full("new", snap(M(t, SH.y3, SH.y3b, c.ty3, c.niko2), t, c.ty3));
    if (t < c.slob) return full("new", drift(M(t, SH.e2, SH.e2b, c.niko2, c.slob), t, 0.2));
    if (t < c.vrati) return full("new", drift(W(t, SH.e2b, M(t, SH.s2, SH.s2b, c.slob, c.vrati), c.slob, 0.22), t, 0.2));
    if (t < c.aja) return full("new", drift(W(t, SH.s2b, M(t, SH.v0, SH.v0b, c.vrati, c.aja), c.vrati, 0.3), t, 0.3));
    return full("new", drift(W(t, SH.v0b, M(t, SH.j0, SH.j0b, c.aja, c.logoUp), c.aja, 0.2), t, 0.3));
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
    oldSet(); winSet(); callSet(); outSet(); newSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { old: poseOld, win: poseWin, p14: poseCall, out: poseOut, new: poseNew };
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
    const w = [c.pics, c.win, c.nova].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { dn: () => ({ x: XH }), em: () => ({ x: XE }), em2: () => ({ x: WXE, Z: 860 }), dn2: () => ({ x: WXD, Z: 1180 }), em3: () => ({ x: 194, Z: 1120 }), dk: () => ({ x: NX, Z: 960 }), es: () => ({ x: 0 }), ta: () => ({ x: TX }) };
  const BUBS = [
    { who: "em", dn: 1, bot: 560, a: -1, b: LS("d1") - 0.06, lines: ["Ko te šišao?!"] },
    { who: "dn", dn: 1, bot: 560, a: LS("d1") - 0.05, b: c.tz1, lines: ["Niko."] },
    { who: "em", dn: 1, bot: 420, plain: 1, a: LS("e2") - 0.05, b: c.nije, lines: ["Pogledaj me u oči."] },
    { who: "dn", dn: 1, bot: 560, a: LS("d2") - 0.05, b: c.pics, lines: ["Nije to", "što misliš."] },
    { who: "em", plain: 1, dn: 1, bot: 420, a: LS("e3") - 0.05, b: c.cel, lines: ["Osam godina", "te šišam!"] },
    { who: "em", dn: 1, bot: 560, a: LS("e4") - 0.05, b: c.zvao, lines: ["Ćelu sam ti krio!"] },
    { who: "dn", dn: 1, bot: 560, a: LS("d3") - 0.05, b: c.p14, lines: ["Zvao sam te..."] },
    { who: "em3", plain: 1, dn: 1, bot: 420, a: c.p14, b: LS("e5") - 0.07, lines: ["Četrnaest puta!"] },
    { who: "em3", dn: 1, bot: 420, a: LS("e5") - 0.05, b: c.win, lines: ["Radio sam!"] },
    { who: "em2", dn: 1, bot: 560, a: LS("e6") - 0.05, b: LS("d4") - 0.06, lines: ["Gdje si ga našao?"] },
    { who: "dn2", dn: 1, bot: 560, a: LS("d4") - 0.05, b: c.phIn + 0.04, lines: ["Na Chairu."] },
    { who: "em2", dn: 1, bot: 500, a: LS("e7") - 0.05, b: c.vidi, lines: ["Je l' bolji od mene?"] },
    { who: "dn", dn: 1, bot: 520, a: LS("d5") - 0.05, b: c.gasp + 0.02, lines: ["Pa... vidi."] },
    { who: "em", dn: 1, bot: 560, a: LS("e8") - 0.05, b: c.rain, lines: ["Izlazi!"] },
    { who: "dk", dn: 1, bot: 350, a: LS("d6") - 0.05, b: c.spin + 0.16, lines: ["Dobar dan, imam u pet!"] },
    { who: "dk", dn: 1, bot: 420, plain: 1, a: LS("d7") - 0.05, b: c.niko2, lines: ["Ko te to šiša?!"] },
    { who: "es", Tp: 1400, a: LS("e9") - 0.05, b: LS("e10") - 0.07, lines: ["Niko."] },
    { who: "es", Tp: 1400, a: LS("e10") - 0.05, b: c.slob, lines: ["Nije to", "što misliš."] },
    { who: "es", Tp: 1400, a: LS("e11") - 0.05, b: c.vrati, lines: ["Bio je slobodan", "u pola pet."] },
    { who: "es", Tp: 1400, a: LS("e12") - 0.05, b: wT("e12", "Više") - 0.06, lines: ["Vrati mi se."] },
    { who: "es", Tp: 1400, a: wT("e12", "Više") - 0.06, b: c.aja, lines: ["Više ne moraš zvati,", "samo zakažeš."] },
    { who: "ta", dn: 1, bot: 420, a: LS("t1") - 0.05, b: c.logoUp - 0.05, lines: ["A ja?"] },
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
