/* lib/car2d.js: "Sutra", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, a multiplane camera, people from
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
  const DK = "#2B1D18", AUB = "#7A3420";
  const HIM = { hair: "wild", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false }, HER = { hair: "lana", hairC: AUB, lashes: 1, lipC: "#C8343B", skin: S.a, pants: "#5A4A78", browC: "#5A2414", browW: 5, belt: false };
  const LOOK = {
    himS: Object.assign({}, HIM, { shirt: "#2F4A7C", top: "tie" }), himN: Object.assign({}, HIM, { shirt: "#2F4A7C", top: "tie", hair: "clean" }), himC: Object.assign({}, HIM, { shirt: "#4E8D6E", top: "puffer" }),
    herS: Object.assign({}, HER, { shirt: "#C2426F", top: "coat", acc2: "#FBF3DF", earrings: "#E7C266" }), herC: Object.assign({}, HER, { shirt: "#5F7FB8", top: "puffer" }),
    pun: { shirt: "#7A5AA0", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#B9B4B4", glasses: 1, lipC: "#B5483F", lashes: 1, skin: S.a, pants: "#3A3F4A", browC: "#8E8886", browW: 5, belt: false },
    man: { shirt: "#FBF8F0", top: "shirt", hair: "dome", hairC: "#8E8886", stache: "#8E8886", skin: S.b, pants: "#2B3A55", apronL: "#2E7A78", browC: "#6E6866", browW: 6, belt: false },
    bar: { shirt: "#FBF8F0", top: "tee", hair: "side", hairC: "#B5692E", skin: S.a, pants: "#2B3A55", apron: "#2E7A78", browC: "#8A4A1E", browW: 5, belt: false },
  };
  const XW = -106, XH = 108, PS = 0.9, PY = 612, XP = -24, PPS = 0.72, PPY = 478, XM = -380, MS = 1.35, MY = 812;
  const CAR = "#F2B632", CARD = "#DB9A20", CARL = "#F8CB63", ROAD = "#8E949E";
  const armP = (id, L, w = 25) => zArm(id, L.shirt, L.skin, w);

  /* ================= which day it is: 0 = today (Friday), 1 = Monday (rain), 2 = Wednesday (snow), 3 = Thursday (night) ================= */
  const dayOf = (t) => (t >= c.mon && t < c.wed ? 1 : t >= c.wed && t < c.thu ? 2 : t >= c.thu && t < c.now ? 3 : 0);
  /* how far the car has driven (layer px): it slows down into each stop; the weekdays have their own drive */
  const V = 1700, SLOW = 1.1;
  const run = (t, t0, t1) => { const a = t1 - SLOW; if (t <= t0) return 0; if (t <= a) return V * (t - t0); const u = Math.min(t, t1) - a; return V * (a - t0) + V * u - V * u * u / (2 * SLOW); };
  const dist = (t) => (dayOf(t) ? V * t + 900 * dayOf(t) : run(t, -2, c.park1) + run(t, c.go, c.park2));
  const moving = (t) => dayOf(t) > 0 || t < c.park1 || (t >= c.go && t < c.park2);

  /* ================= the landscape: sky, hills, snow, the road to the vanishing point (0, 300) ================= */
  const VP = 300;
  const DAYS = [
    { sky: "#A6DCEC", hill: "#CFE6EC", hill2: "#B4D6DF", gr: "#EDF3F4", road: ROAD }, { sky: "#9DB4C2", hill: "#86A58F", hill2: "#74957F", gr: "#9DBF86", road: "#7E858F" },
    { sky: "#C6D9E4", hill: "#E4EEF2", hill2: "#D3E2E9", gr: "#F4F8F9", road: "#A2A8B1" }, { sky: "#2E3F70", hill: "#465A8C", hill2: "#3B4D7D", gr: "#8FA3CC", road: "#59617A" },
  ];
  function land(i) {
    const D = DAYS[i]; let s = rect(-9000, -9000, 18000, 9300, D.sky);
    if (i === 0) s += circ(-1150, -1900, 330, "#FFE08A") + [[900, -2300, 1], [-300, -2900, 1.2], [1700, -1500, 0.8]].map(([x, y, k]) => `<g fill="#FFFFFF">${circ(x - 260 * k, y, 170 * k, "#FFFFFF")}${circ(x, y - 80 * k, 250 * k, "#FFFFFF")}${circ(x + 280 * k, y, 180 * k, "#FFFFFF")}${rect(x - 380 * k, y, 780 * k, 170 * k, "#FFFFFF", 85 * k)}</g>`).join("");
    if (i === 3) s += circ(1200, -2100, 300, "#F6EBC2") + circ(1320, -2180, 260, D.sky) + [[-1500, -2600], [-700, -1700], [200, -2900], [-1900, -1300], [1900, -900], [600, -1500]].map(([x, y]) => circ(x, y, 34, "#F6EBC2")).join("");
    s += path("M-9000 300 V-200 Q-3400 -900 -1900 -260 Q-900 -1150 300 -240 Q1500 -1250 2600 -300 Q5000 -1000 9000 -200 V300Z", D.hill) + path("M-9000 300 V60 Q-2400 -420 -900 40 Q700 -520 2100 20 Q4000 -300 9000 60 V300Z", D.hill2);
    s += rect(-9000, VP, 18000, 12000, D.gr) + path(`M-14 ${VP} L14 ${VP} L8200 ${VP + 9000} L-8200 ${VP + 9000}Z`, D.road);
    return s;
  }
  const pine = (sn) => path("M-34 0 H34 V-70 H-34Z", "#7A5336") + path("M-190 -50 L0 -330 L190 -50Z", "#3E8A72") + path("M-155 -210 L0 -450 L155 -210Z", "#4B9B81") + path("M-115 -360 L0 -560 L115 -360Z", "#3E8A72") + (sn ? path("M-115 -360 L0 -560 L115 -360 Q70 -330 40 -372 Q0 -330 -42 -372 Q-72 -332 -115 -360Z", "#FFFFFF") : "");
  const houseG = (col, rf) => rect(-260, -420, 520, 420, col) + path("M-310 -410 L0 -680 L310 -410Z", rf) + path("M-310 -410 L0 -680 L310 -410 L262 -410 L0 -628 L-262 -410Z", "#FFFFFF") + rect(-60, -210, 120, 210, "#7A5336", 6) + rect(-200, -330, 110, 110, "#FFE9A8", 6) + rect(90, -330, 110, 110, "#FFE9A8", 6) + line("M-145 -330 V-220 M145 -330 V-220 M-200 -275 H-90 M90 -275 H200", "#FFFFFF", 8);
  const lamp = () => rect(-9, -620, 18, 620, "#5B6470", 6) + path("M-9 -610 Q-10 -660 60 -660 H110 V-636 H60 Q10 -636 9 -600Z", "#5B6470") + rect(70, -640, 60, 22, "#FFE9A8", 8);
  const SIDE = [["pine", -620], ["house", 900, "#E5674B", "#A9432F"], ["pine", 640], ["lamp", -520], ["house", -980, "#5FA9B8", "#3E7480"], ["pine", 780], ["pine", -860], ["lamp", 500], ["house", 1020, "#8E6BB0", "#6A4D8A"], ["pine", -600], ["house", -900, "#F0C05A", "#B9842B"], ["pine", 600]];
  const GAP = 460, SPAN = SIDE.length * GAP;
  const sideLayers = (dir) => SIDE.map(([k, x, a, b], i) => ({ zf: (t) => { const u = (((i * GAP + dir * dist(t)) % SPAN) + SPAN) % SPAN; return 700 + u; }, side: 1,
    html: svgAt(x - 400, 90, 800, 720, `<g transform="translate(${x} 792)">${k === "pine" ? pine(1) : k === "house" ? houseG(a, b) : lamp()}</g>`) }));

  /* ================= the car from the front ================= */
  const GLASS = "M-208 452 L-176 142 Q0 118 176 142 L208 452 Q0 466 -208 452Z";
  function shell() {
    let s = ell(0, 800, 330, 26, "rgba(40,50,70,.28)") + rect(-238, 700, 88, 102, "#2A2D33", 16) + rect(150, 700, 88, 102, "#2A2D33", 16);
    s += `<path fill-rule="evenodd" d="M-240 474 L-198 130 Q-192 108 -160 104 Q0 88 160 104 Q192 108 198 130 L240 474 Q268 486 268 546 V716 Q268 738 244 738 H-244 Q-268 738 -268 716 V546 Q-268 486 -240 474Z ${GLASS}" fill="${CAR}"/>`;
    s += path("M-240 474 Q0 498 240 474 Q262 484 266 520 Q0 552 -266 520 Q-262 484 -240 474Z", CARL) + line("M-150 506 Q-120 560 -122 600 M150 506 Q120 560 122 600", CARD, 6);
    s += circ(-196, 604, 46, CARD) + circ(196, 604, 46, CARD) + circ(-196, 604, 37, "#FFF6DC") + circ(196, 604, 37, "#FFF6DC") + circ(-196, 604, 18, "#F3E2B0") + circ(196, 604, 18, "#F3E2B0");
    s += rect(-118, 582, 236, 46, "#3A3F49", 20) + line("M-96 597 H96 M-96 613 H96", "#6A717E", 5) + rect(-268, 668, 536, 46, "#C9CED3", 20) + rect(-268, 694, 536, 20, "#AEB5BC", 10) + rect(-76, 662, 152, 44, "#FFFFFF", 6) + rect(-76, 662, 20, 44, "#2F5FB0", 5) + txt(10, 694, 28, INK, "M19 · 121");
    s += path("M-236 420 Q-292 408 -296 446 Q-294 474 -238 466Z", CARD) + path("M236 420 Q292 408 296 446 Q294 474 238 466Z", CARD);
    s += `<path d="${GLASS}" fill="none" stroke="#3A3F49" stroke-width="7"/>` + line("M-150 462 L-40 448 M40 462 L150 448", "#3A3F49", 6);
    /* the guests' white ribbons: only today */
    s += `<g id="bow">${[[-266, 440], [266, 440], [0, 536]].map(([x, y]) => `<g transform="translate(${x} ${y})">${path("M0 0 Q-44 -34 -48 -2 Q-46 28 0 0Z M0 0 Q44 -34 48 -2 Q46 28 0 0Z", "#FFFFFF")}${line("M-4 4 L-18 40 M4 4 L18 40", "#FFFFFF", 9)}${circ(0, 0, 9, "#E6E2D8")}</g>`).join("")}</g>`;
    return s;
  }
  const inside = () => `<path fill-rule="evenodd" d="M-216 470 L-190 126 Q0 102 190 126 L216 470Z M-128 176 Q0 166 128 176 L136 276 Q0 284 -136 276Z" fill="#E8D4B2"/>` + `<path d="M-128 176 Q0 166 128 176 L136 276 Q0 284 -136 276Z" fill="none" stroke="#C9AE84" stroke-width="7"/>` + path("M-204 330 Q0 306 204 330 L214 470 H-214Z", "#B8734A") + line("M-70 322 V470 M70 322 V470", "#9C5D39", 5);
  const headrest = (x) => rect(x - 70, 372, 140, 110, "#9C5D39", 26) + rect(x - 40, 300, 80, 70, "#9C5D39", 20);
  const chair = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${line("M-40 0 L-34 -110 M40 0 L34 -110 M-36 -100 V-230 M36 -100 V-230", "#8A5A3B", 13)}${rect(-46, -122, 92, 20, "#C98B5E", 8)}${rect(-40, -232, 80, 24, "#C98B5E", 8)}${rect(-38, -186, 76, 16, "#C98B5E", 6)}</g>`;
  const drops = (n, w, f) => { let s = ""; for (let i = 0; i < n; i++) { const x = ((i * 197) % w) - w / 2, y = (i * 331) % 900; s += f(x, y, i) + f(x, y - 900, i); } return s; };
  function frontSet() {
    const L = [0, 1, 2, 3].map((i) => ({ Z: 6600, html: svgAt(-9000, -9000, 18000, 21000, land(i)), on: (t) => dayOf(t) === i }));
    const body = [
      { Z: 1150, html: svgAt(40, -140, 260, 960, rect(183, 10, 14, 800, "#5B6470", 5) + clockG("pk", 190, -36, 50, "#5B6470")), on: (t) => t >= c.now && t < c.go },
      { Z: 1060, html: svgAt(-720, 400, 400, 440, chair(-486, 806, 1.1) + chair(-478, 758, 1.1)), on: (t) => t >= c.empty },
      { Z: 1040, html: P2.el("mn", LOOK.man, XM, MY) + svgAt(-620, 200, 560, 640, armP("mnL", LOOK.man, 36) + armP("mnR", LOOK.man, 36)), on: (t) => t >= c.cika - 0.1 },
      { Z: 1018, html: svgAt(-230, 90, 460, 400, inside()) },
      { Z: 1010, html: P2.el("pn", LOOK.pun, XP, PPY) + svgAt(-120, 140, 300, 330, `<g id="zz" opacity="0">${txt(0, 0, 34, "#2F4A7C", "Z")}</g><g id="zz2" opacity="0">${txt(0, 0, 26, "#2F4A7C", "Z")}</g>`), on: (t) => dayOf(t) === 0 },
      { Z: 1008, html: svgAt(-120, 340, 200, 130, `<g id="gift">${rect(-66, 392, 86, 76, "#C8343B", 6) + rect(-31, 392, 16, 76, "#F8E3A8") + rect(-70, 380, 94, 20, "#DB4A4F", 6) + rect(-31, 380, 16, 20, "#F8E3A8")}${path("M-23 380 Q-62 350 -58 374 Q-54 388 -23 380Z M-23 380 Q16 350 12 374 Q8 388 -23 380Z", "#F8E3A8")}</g>`), on: (t) => dayOf(t) === 0 },
      { Z: 1005, html: svgAt(-230, 280, 460, 200, headrest(XW) + headrest(XH)) },
      { Z: 1000, html: P2.el("wS", LOOK.herS, XW, PY), on: (t) => dayOf(t) === 0 }, { Z: 1000, html: P2.el("wC", LOOK.herC, XW, PY), on: (t) => dayOf(t) > 0 },
      { Z: 1000, html: P2.el("hS", LOOK.himS, XH, PY), on: (t) => dayOf(t) === 0 && t < c.wait }, { Z: 1000, html: P2.el("hN", LOOK.himN, XH, PY), on: (t) => t >= c.in }, { Z: 1000, html: P2.el("hC", LOOK.himC, XH, PY), on: (t) => dayOf(t) > 0 },
      { Z: 998, html: svgAt(-260, 100, 520, 420, `<g id="aT2">${armP("wSL", LOOK.herS) + armP("wSR", LOOK.herS)}</g><g id="aW2">${armP("wCL", LOOK.herC) + armP("wCR", LOOK.herC)}</g>`) },
      { Z: 996, html: svgAt(-230, 400, 460, 90, path("M-212 440 Q0 424 212 440 L216 476 H-216Z", "#5B463B")) },
      { Z: 994, html: svgAt(0, 360, 240, 160, `<g id="whl"><ellipse cx="${XH}" cy="462" rx="66" ry="42" fill="none" stroke="#2A2D33" stroke-width="15"/></g>`) },
      { Z: 992, html: svgAt(-260, 100, 520, 420, `<g id="aToday">${armP("hSL", LOOK.himS) + armP("hSR", LOOK.himS)}</g><g id="aWeek">${armP("hCL", LOOK.himC) + armP("hCR", LOOK.himC)}</g>`) },
      { Z: 985, html: svgAt(-340, 60, 680, 780, shell()) },
      { Z: 940, html: svgAt(-700, -900, 1400, 1800, `<g id="rain">${drops(70, 1300, (x, y) => line(`M${x} ${y} l-9 44`, "#DDEBF2", 4))}</g>`), on: (t) => dayOf(t) === 1 },
      { Z: 940, html: svgAt(-700, -900, 1400, 1800, `<g id="snow">${drops(64, 1300, (x, y, i) => circ(x, y, 5 + (i % 3) * 2, "#FFFFFF"))}</g>`), on: (t) => dayOf(t) === 2 },
    ];
    const sides = sideLayers(1); makeSet("front", L.concat(sides, body)); stack("front", L.length, sides.length);
  }
  /* moving roadside things are sorted by depth every frame; everything after them stays on top */
  function stack(name, a, n) { SETS[name].L.forEach((q, i) => { if (i < a) q.el.style.zIndex = 0; else if (i < a + n) q.side = 1; else q.el.style.zIndex = 3000 + i; }); }

  /* ================= the road from inside: the phone on the dashboard, the invitation, the place ahead ================= */
  const pole = (x, y) => rect(x - 22, y, 44, 190, "#FFFFFF", 12) + [0, 1, 2, 3].map((i) => path(`M${x - 22} ${y + 34 + i * 44} L${x + 22} ${y + 10 + i * 44} V${y + 28 + i * 44} L${x - 22} ${y + 52 + i * 44}Z`, i % 2 ? "#2F5FB0" : "#C8343B")).join("") + rect(x - 28, y - 14, 56, 22, "#C9CED3", 8) + rect(x - 28, y + 182, 56, 22, "#C9CED3", 8);
  const shopG = () => rect(-520, -260, 1040, 1060, "#3F9C94") + rect(-560, -300, 1120, 60, "#FFFFFF", 14) + rect(-250, -110, 500, 150, "#1B1F27", 18) + rect(-238, -98, 476, 126, "none", 12, 'stroke="#E7C266" stroke-width="6"') + txt(0, 0, 104, "#F4EEDF", "FRIZER") + rect(-420, 120, 420, 420, "#FFE9B5", 10) + rect(60, 120, 260, 680, "#E8553D", 10) + rect(96, 160, 188, 280, "#FFE9B5", 8) + pole(400, 150) + pole(-470, 150);
  const hallG = () => rect(-620, -260, 1240, 1060, "#F3B7B0") + rect(-660, -300, 1320, 60, "#FFFFFF", 14) + rect(-400, -130, 800, 140, "#FFFFFF", 18) + txt(0, -34, 80, "#B23A5E", "SALON ZA SVADBE") + rect(-150, 150, 300, 650, "#8A5A3B", 10) + rect(-130, 170, 260, 630, "#5E3E26", 8) + [-470, 350].map((x) => rect(x, 160, 130, 300, "#CFE6EA", 8) + line(`M${x + 65} 160 V460 M${x} 310 H${x + 130}`, "#FFFFFF", 8)).join("") + line("M-600 70 Q-400 150 -200 70 Q0 150 200 70 Q400 150 600 70", "#FFFFFF", 7) + [-500, -400, -300, -100, 0, 100, 300, 400, 500].map((x, i) => path(`M${x - 22} 108 H${x + 22} L${x} 150Z`, ["#E7C266", "#C8475E", "#5FA9B8"][i % 3])).join("");
  const ahead = (stopT) => (t) => 1440 + Math.max(0, dist(stopT) - dist(t));
  function navPhone() {
    let s = rect(-12, 120, 24, 70, "#2A2D33", 6) + rect(-72, -132, 144, 268, "#16181B", 24) + `<g clip-path="url(#scrC)">` + rect(-64, -124, 128, 252, "#EDE6D3");
    s += `<g id="nvMap">${line("M-80 60 H80 M-30 -140 V140 M40 -140 V140 M-80 -30 H80", "#FFFFFF", 14)}${rect(-60, 70, 26, 40, "#CFE0B8", 4)}${rect(50, -18, 30, 66, "#CFE0B8", 4)}${line("M40 140 V20 Q40 -30 0 -30 H-30 V-60", "#2F7BE0", 12)}${path("M-30 -92 L-14 -52 L-30 -62 L-46 -52Z", "#2F5FB0")}</g>`;
    s += rect(-64, -124, 128, 78, "#2E8B57") + txt(0, -92, 21, "#FFFFFF", "Stigli ste") + `<g id="nvA">${txt(0, -64, 21, "#FFFFFF", "Frizer")}</g><g id="nvB">${txt(0, -64, 21, "#FFFFFF", "Svadba")}</g>`;
    s += `<g id="nvD">${rect(-64, -124, 128, 252, "#24466A")}${txt(0, -54, 25, "#FFFFFF", "danas")}${txt(0, -16, 31, "#FFE08A", "petak")}${txt(0, 18, 18, "#FFFFFF", "18. decembar")}</g></g>` + rect(-18, -118, 36, 9, "#0b0b0b", 5);
    return s;
  }
  const invite = () => rect(-68, -96, 136, 192, "#FFFFFF", 8) + rect(-60, -88, 120, 176, "none", 6, 'stroke="#E7C266" stroke-width="3"') + path("M0 -42 Q-22 -70 -32 -52 Q-36 -36 0 -14 Q36 -36 32 -52 Q22 -70 0 -42Z", "#C8343B") + txt(0, 16, 22, "#B23A5E", "SVADBA") + txt(0, 46, 24, INK, "subota") + txt(0, 72, 17, INK, "19. decembar");
  function roadSet() {
    const L = [{ Z: 6600, html: svgAt(-9000, -9000, 18000, 21000, land(0)) }], sides = sideLayers(-1);
    makeSet("road", L.concat(sides, [
      { zf: ahead(c.park1), html: svgAt(-680, -320, 1360, 1140, shopG()), on: (t) => t < c.go },
      { zf: ahead(c.park2), html: svgAt(-680, -320, 1360, 1140, hallG()), on: (t) => t >= c.go },
      { zf: (t) => ahead(c.park2)(t) - 30, html: P2.el("mr", LOOK.man, 385, 700) + svgAt(-500, 200, 1000, 560, armP("mrL", LOOK.man, 27) + armP("mrR", LOOK.man, 27) + chair(-420, 700, 1) + chair(-414, 652, 1) + chair(-408, 604, 1)), on: (t) => t >= c.go },
      { Z: 1010, html: svgAt(-900, -900, 1800, 2200, path("M-900 -900 H900 V-70 Q0 -110 -900 -70Z", "#E8D4B2") + path("M-900 478 Q0 440 900 478 V1300 H-900Z", "#5B463B") + path("M-900 478 Q0 440 900 478 V506 Q0 468 -900 506Z", "#73594B") + rect(20, -110, 12, 60, "#3A3F49") + rect(-70, -62, 190, 56, "#3A3F49", 20) + rect(-62, -54, 174, 40, "#CFE6EC", 14) + `<g id="frs">${line("M26 -8 V14", "#3A3F49", 3)}${path("M26 10 L42 38 H34 L46 62 H6 L18 38 H10Z", "#E7B23C")}${rect(21, 60, 10, 11, "#7A5336")}</g>`) },
      { Z: 1000, html: svgAt(-260, 150, 520, 420, `<defs><clipPath id="scrC"><rect x="-64" y="-124" width="128" height="252" rx="18"/></clipPath></defs><g id="inv" transform="translate(-100 372) rotate(-4)">${invite()}</g><g id="nvP" transform="translate(66 344)">${navPhone()}</g>`) },
      { Z: 990, html: svgAt(-500, 480, 1000, 900, rect(150, 560, 130, 70, "#3F302A", 16) + line("M166 582 H264 M166 596 H264 M166 610 H264", "#73594B", 6) + rect(-40, 600, 170, 90, "#3F302A", 14) + rect(-24, 616, 138, 34, "#2E8B57", 6) + circ(-8, 672, 9, "#73594B") + circ(98, 672, 9, "#73594B") + `<g id="whR"><circle cx="-190" cy="790" r="180" fill="none" stroke="#2A2D33" stroke-width="30"/>${line("M-190 790 V960 M-360 780 H-20", "#2A2D33", 26)}${circ(-190, 790, 52, "#3A3F49")}</g><g id="whH">${line("M-64 900 L-58 700", "#2F4A7C", 44)}${circ(-60, 668, 25, S.a)}</g>`) },
    ])); stack("road", L.length, sides.length);
    SETS.road.L.slice(L.length + sides.length).forEach((q, i) => { q.el.style.zIndex = 3000 + i; });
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
  const talkBob = (t, ids) => (ids.some((id) => said(t, id)) ? 2.6 * Math.abs(fl(t, 9)) : 0);
  function poseFront(t) {
    const d = dayOf(t), mv = moving(t), rock = mv ? 1.5 * fl(t, 11) : 0;
    setA("bow", "opacity", d ? 0 : 1); setA("aToday", "opacity", d ? 0 : 1); setA("aWeek", "opacity", d ? 1 : 0); setA("aT2", "opacity", d ? 0 : 1); setA("aW2", "opacity", d ? 1 : 0); setA("gift", "transform", `translate(0 ${f1(-rock)})`);
    const hs = d ? "hC" : t < c.wait ? "hS" : "hN", hOn = d || t < c.wait || t >= c.in;
    setA("whl", "transform", `rotate(${f2(mv ? 7 * fl(t, 3.1) : 0)} ${XH} 462)`);
    /* a nod when the car stops, everybody forward and back */
    const nod = d ? 0 : spring(t, c.park1 - 0.15, 12, 5) + spring(t, c.park2 - 0.15, 12, 5);
    /* him */
    const inX = t >= c.in && t < c.go ? 150 * (1 - E(c.in, c.in + 0.26, t, eo)) : 0, gaze = t >= c.turn;
    const h = { s: PS, x: inX, noL: 1, noR: 1, bob: rock + talkBob(t, ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8", "h9"]), lean: 2.2 * nod,
      mood: d === 1 ? "innocent" : d === 2 ? "smile" : d === 3 ? (t >= c.pre - 0.06 ? "grin" : "innocent") : t < c.him0 ? "innocent" : t < c.nav1 ? "smile" : t < c.him1 ? "fear" : t < c.wife2 ? "innocent" : t < c.mon ? "fear" : t < c.him2 ? "innocent" : t < c.wait ? "smirk" : t < c.go ? "grin" : t < c.empty ? "smile" : t < c.cika ? "surprised" : t < c.turn ? "innocent" : t < c.him3 ? "flat" : "smirk",
      look: d ? (said(t, "h3") || said(t, "h4") || said(t, "h5") ? -5 : 0) : t < c.him0 ? 0 : t < c.nav1 ? 7 : t < c.him1 ? (t > c.stare + 0.3 ? -6 * Math.sign(fl(t, 5)) : 0) : t < c.wait ? -6 : t < c.go ? (t < c.wow ? 0 : -5) : t < c.empty ? 0 : t < c.cika ? 6 * Math.sign(fl(t, 4)) : -6, lookY: t >= c.him0 && t < c.nav1 && !d ? -4 : 0,
      faceX: gaze || (t >= c.him1 && t < c.mon) || (t >= c.cika) ? -5 : 0, head: 2.5 * fl(t, 1.9) + (t >= c.him3 ? 4 * fl(t, 5) : 0), wide: !d && t >= c.stare && t < c.him1 ? 1.16 : 1.03, blink: t >= c.stare && t < c.him1 && !d ? 0 : blink(t, 0.2), sweat: !d && t >= c.stare && t < c.mon ? ((t - c.stare) / 1.2) % 1 : 0 };
    if (hOn) P2.pose(byId(hs), h);
    const k = d ? "hC" : "hS", A = shoulder(XH, PY, PS, h, 0), B = shoulder(XH, PY, PS, h, 1), w1 = 4 * (mv ? fl(t, 3.1) : 0), free = false, show = t >= c.wow && t < c.go;
    const hl = free ? [XH - 92, 366 + 5 * fl(t, 7)] : [XH - 52, 432 - w1], hr = show ? [XH + 66, 300 + 3 * fl(t, 5)] : t >= c.him1 && t < c.wife2 && !d ? [XH + 80, 350 + 4 * fl(t, 8)] : [XH + 52, 432 + w1];
    drawArm(`${k}L`, A, hl, 0, { need: 104, off: !hOn, palm: free }); drawArm(`${k}R`, B, hr, 1, { need: show ? 112 : 104, off: !hOn });
    /* her */
    const open = d === 3 && t < c.pre, ws = d ? "wC" : "wS", asks = d === 1 || (d === 2);
    const w = { s: PS, noL: 1, noR: 1, bob: rock + talkBob(t, ["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]), lean: 2.2 * nod,
      mood: d === 1 ? "stern" : d === 2 ? "angry" : d === 3 ? (open ? "shock" : "bored") : t < c.nav1 ? "stern" : t < c.wife1 ? "shock" : t < c.mon ? "angry" : t < c.wait ? "stern" : t < c.in ? "bored" : t < c.wow ? "surprised" : t < c.go ? (t < c.wow + 0.7 ? "shock" : "happy") : t < c.empty ? "smile" : t < c.cika ? "innocent" : t < c.turn ? "shock" : t < c.fin ? "fear" : "fearD",
      look: d ? 6 : t < c.wait ? 6 : t < c.in ? 0 : t < c.go ? 6 : t < c.empty ? 0 : t < c.cika ? 6 * Math.sign(fl(t, 5)) : t < c.turn ? -6 : t < c.him3 ? 0 : t < c.fin ? -5 : 5 * Math.sign(fl(t, 3)), lookY: t >= c.wait && t < c.in ? 5 : 0,
      faceX: d || t < c.wait || (t >= c.in && t < c.go) ? 6 : t >= c.cika && t < c.turn ? -6 : 0, head: 2 * fl(t, 1.7, 1) + (t >= c.wait && t < c.in ? 5 : 0), wide: !d && t >= c.turn ? 1.18 : 1, blink: !d && (t >= c.turn || (t >= c.stare && t < c.wife1)) ? 0 : blink(t, 1.1), sweat: !d && t >= c.turn + 0.1 && t < c.endCard ? ((t - c.turn) / 1.3) % 1 : 0 };
    P2.pose(byId(ws), w);
    const C = shoulder(XW, PY, PS, w, 0), D = shoulder(XW, PY, PS, w, 1), pt = (asks && (said(t, "z4") || said(t, "z5"))) || (!d && (said(t, "z2") || said(t, "z3"))) || (open && t > c.thu + 0.2), wt = !d && t >= c.wait && t < c.in;
    drawArm(`${ws}L`, C, wt ? [XW - 6, 418 + 2 * fl(t, 9)] : pt ? [XW - 66, 326 + 5 * fl(t, 13)] : !d && t >= c.wow && t < c.go ? [XW - 66, 334 + 4 * fl(t, 6)] : [XW - 62, 470], 0, { need: 108, point: pt }); drawArm(`${ws}R`, D, wt ? [XW + 18, 424 - 5 * Math.abs(fl(t, 9))] : [XW + 62, 470], 1, { need: 108, point: wt });
    /* her mum on the back seat */
    if (!d) {
      const zz = t >= c.wait + 0.2 && t < c.in, p = { s: PPS, noL: 0, noR: 0, bob: rock * 0.8 + talkBob(t, ["p1"]) + (zz ? 3 * fl(t, 3) : 0), lean: 2 * nod, mood: t < c.nav1 ? "smile" : t < c.mon ? "shock" : t < c.wait ? "stern" : zz ? "flat" : t < c.wow ? "surprised" : t < c.go ? "grin" : t < c.empty ? "smile" : t < c.cika ? "innocent" : t < c.turn ? "shock" : "stern",
        look: t < c.nav1 ? 0 : t < c.wait ? 6 : t < c.go ? 6 : t < c.cika ? 0 : -6, faceX: t >= c.turn ? -5 : t >= c.stare && t < c.go && !zz ? 5 : 0, head: zz ? -14 + 3 * fl(t, 3) : 2 * fl(t, 1.5, 2), blink: zz ? 1 : blink(t, 0.6), wide: t >= c.stare && t < c.mon ? 1.14 : 1 };
      P2.pose(byId("pn"), p);
      ["zz", "zz2"].forEach((id, i) => { const u = ((t - c.wait) / 1.1 + i * 0.5) % 1; setA(id, "opacity", zz ? f2(u < 0.15 ? u / 0.15 : 1 - Math.max(0, u - 0.6) / 0.4) : 0); setA(id, "transform", `translate(${f1(34 + 16 * u + 4 * fl(u, 9))} ${f1(236 - 50 * u)})`); });
      poseClock("pk", 190, -36, 14 * 60 + lerp(-1, 20, E(c.wait + 0.1, c.in, t, (x) => x)));
    }
    /* the man at the window */
    if (t >= c.cika - 0.1) { const m = { s: MS, x: -60 * (1 - E(c.cika - 0.1, c.cika + 0.16, t, eo)), noL: 1, noR: 1, bob: 2 * fl(t, 2) + talkBob(t, ["m1"]), mood: t < c.turn ? "innocent" : "flat", look: 6, faceX: 6, head: 4 + 2 * fl(t, 1.8), blink: blink(t, 0.4) };
      P2.pose(byId("mn"), m); const P = shoulder(XM, MY, MS, m, 0), Q = shoulder(XM, MY, MS, m, 1); drawArm("mnL", P, [XM - 86, 640], 0, { need: 150 }); drawArm("mnR", Q, t < c.turn ? [XM + 96, 420 + 6 * fl(t, 8)] : [XM + 84, 636], 1, { need: 158, palm: t < c.turn }); }
    if (d === 1) setA("rain", "transform", `translate(${f1(-((t * 360) % 184))} ${f1((t * 1900) % 900)})`);
    if (d === 2) setA("snow", "transform", `translate(${f1(26 * fl(t, 2))} ${f1((t * 420) % 900)})`);
  }
  function poseRoad(t) {
    const two = t >= c.go, date = t >= c.turn; setA("nvA", "opacity", two ? 0 : 1); setA("nvB", "opacity", two ? 1 : 0); setA("nvD", "opacity", date ? 1 : 0);
    setA("nvMap", "transform", `translate(0 ${f1(date ? 0 : Math.min(0, -0.02 * (dist(two ? c.park2 : c.park1) - dist(t))))})`);
    const wr = moving(t) ? 5 * fl(t, 3.1) : 0; setA("whR", "transform", `rotate(${f2(wr)} -190 790)`); setA("whH", "transform", `rotate(${f2(wr)} -190 790)`);
    setA("frs", "transform", `rotate(${f2((moving(t) ? 8 : 2) * fl(t, 5) + 14 * spring(t, two ? c.park2 - 0.1 : c.park1 - 0.1, 9, 2.2))} 26 -8)`);
    const pop = 1 + 0.1 * spring(t, c.card, 22, 7); setA("inv", "transform", `translate(-100 372) rotate(${f2(-4 + 1.2 * fl(t, 2))}) scale(${f2(pop)})`);
    if (two) { const m = { s: 1, noL: 1, noR: 1, bob: 3 * Math.abs(fl(t, 4)), mood: "innocent", look: -5, head: 3 * fl(t, 3), blink: blink(t, 0.4) }; P2.pose(byId("mr"), m); drawArm("mrL", shoulder(385, 700, 1, m, 0), [322, 560], 0, { need: 130 }); drawArm("mrR", shoulder(385, 700, 1, m, 1), [448, 560], 1, { need: 130 }); }
  }

  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    a0: cam(0, 322, 1.95), a0b: cam(0, 312, 2.2), h1: cam(XH - 4, 286, 3.1), h1b: cam(XH - 4, 282, 3.35), w1: cam(XW + 6, 292, 3.1), w1b: cam(XW + 6, 288, 3.35),
    b0: cam(0, 296, 2.42), b0b: cam(0, 290, 2.6), st: cam(34, 290, 2.6), stb: cam(60, 286, 2.95), n0: cam(8, 318, 2.3), n0b: cam(16, 330, 2.62), q0: cam(16, 262, 1.74), q0b: cam(12, 272, 1.86),
    p1: cam(XP + 4, 262, 3.5), p1b: cam(XP + 4, 258, 3.75), m0: cam(-206, 320, 2.0), m0b: cam(-208, 316, 2.1), tu: cam(-10, 292, 2.46), tub: cam(-34, 288, 2.72), cd: cam(-18, 352, 3.1), cdb: cam(-20, 354, 3.3), e0: cam(0, 296, 2.36), e0b: cam(0, 292, 2.5),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950, BK1 = (x) => backO(x, 0.7);
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t < t0 || t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const inn = (A, B, a, b) => { const C = M(t, A, B, a, b), q = E(a, a + 0.2, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.55, 1, q) }); };
    const road = (C) => full("road", C), car = (C) => full("front", Object.assign({}, C, { y: C.y + (moving(t) ? 1.1 * Math.sin(t * 23) + 0.8 * Math.sin(t * 37) : 0) }));
    if (t < c.him0) return car(drift(M(t, SH.a0, SH.a0b, 0, c.him0), t, 0.3));
    if (t < c.nav1) return car(drift(W(t, SH.a0b, M(t, SH.h1, SH.h1b, c.him0, c.nav1), c.him0, 0.22), t, 0.3));
    if (t < c.stare) return road(slide(drift(M(t, SH.n0, SH.n0b, c.nav1, c.stare), t, 0.2), c.nav1));
    if (t < c.wife1) return car(drift(M(t, SH.st, SH.stb, c.stare, c.wife1), t, 0.2));
    if (t < c.him1) return car(drift(W(t, SH.stb, M(t, SH.w1, SH.w1b, c.wife1, c.him1), c.wife1, 0.2), t, 0.2));
    if (t < c.wife2) return car(drift(W(t, SH.w1b, M(t, SH.h1, SH.h1b, c.him1, c.wife2), c.him1, 0.2), t, 0.2));
    if (t < c.mon) return car(drift(W(t, SH.h1b, M(t, SH.w1, SH.w1b, c.wife2, c.mon), c.wife2, 0.2), t, 0.2));
    for (const [a, b] of [[c.mon, c.wed], [c.wed, c.thu], [c.thu, c.now]]) if (t < b) return car(slide(drift(M(t, SH.b0, SH.b0b, a, b), t, 0.2), a));
    if (t < c.him2) return car(slide(drift(M(t, SH.b0, SH.b0b, c.now, c.him2), t, 0.2), c.now));
    if (t < c.wait) return car(drift(W(t, SH.b0b, M(t, SH.h1, SH.h1b, c.him2, c.wait), c.him2, 0.2), t, 0.2));
    if (t < c.in) return car(jolt(drift(M(t, SH.q0, SH.q0b, c.wait, c.in), t, 0.3), t, c.wait, 0.8));
    if (t < c.mil) return car(jolt(drift(W(t, SH.q0b, M(t, SH.b0, SH.b0b, c.in, c.mil), c.in, 0.24), t, 0.2), t, c.in + 0.04, 1));
    if (t < c.go) return car(drift(W(t, SH.b0b, M(t, SH.p1, SH.p1b, c.mil, c.go), c.mil, 0.2), t, 0.2));
    if (t < c.nav2) return car(drift(W(t, SH.p1b, M(t, SH.a0, SH.a0b, c.go, c.nav2), c.go, 0.24), t, 0.3));
    if (t < c.empty) return road(slide(drift(M(t, SH.n0, SH.n0b, c.nav2, c.empty), t, 0.2), c.nav2));
    if (t < c.cika) return car(drift(M(t, SH.b0, SH.b0b, c.empty, c.cika), t, 0.2));
    if (t < c.turn) return car(drift(W(t, SH.b0b, M(t, SH.m0, SH.m0b, c.cika, c.turn), c.cika, 0.22), t, 0.2));
    if (t < c.card) return car(drift(W(t, SH.m0b, M(t, SH.tu, SH.tub, c.turn, c.card), c.turn, 0.2), t, 0.2));
    if (t < c.him3) return road(drift(M(t, SH.cd, SH.cdb, c.card, c.him3), t, 0.2));
    if (t < c.fin) return car(drift(M(t, SH.h1, SH.h1b, c.him3, c.fin), t, 0.2));
    return car(drift(W(t, SH.h1b, M(t, SH.e0, SH.e0b, c.fin, c.endCard), c.fin, 0.24), t, 0.2));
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
    frontSet(); roadSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { front: poseFront, road: poseRoad };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), P = shot(t); PANELS = P; camNow = P[0].C;
    for (const n in SETS) { const v = P.some((p) => p.s === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const p of P) {
      const set = SETS[p.s], C0 = p.C, one = P.length === 1, dy = p.cy - 960, rt = one ? `rotate(${C0.r.toFixed(3)}deg)` : `translate(${(p.x || 0).toFixed(1)}px,${dy.toFixed(2)}px)`, cl = one ? "none" : `inset(${(p.y0 - dy).toFixed(2)}px 0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`;
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; } if (set.__cl !== cl) { set.el.style.clipPath = cl; set.__cl = cl; }
      for (const L of set.L) {
        const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 130 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
        const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; } if (L.zf) { const zi = Math.round(2900 - Zl / 4); if (L.zi !== zi) { L.el.style.zIndex = zi; L.zi = zi; } }
      }
      POSE[p.s](t);
    }
    overAt(t, P); bubbleAt(t);
    const w = [c.nav1, c.mon, c.wed, c.thu, c.now, c.nav2].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { h: () => ({ s: "front", x: XH }), w: () => ({ s: "front", x: XW }), p: () => ({ s: "front", x: XP }), m: () => ({ s: "front", x: XM }), nav: () => ({ s: "road", x: 66 }) };
  const BUBS = [
    { who: "w", dn: 1, bot: 596, a: -1, b: c.him0 + 0.02, lines: ["Svadba je za sat,", "gdje si skrenuo?"] },
    { who: "h", dn: 1, bot: 530, a: LS("h1") - 0.05, b: c.nav1, lines: ["Prečica."] },
    { who: "nav", Tp2: 1440, a: LS("n1") - 0.05, b: c.stare, lines: ["Stigli ste", "kod frizera."] },
    { who: "w", dn: 1, bot: 660, a: LS("z2") - 0.05, b: LS("h2") - 0.06, lines: ["Sad ćeš", "na šišanje?!"] },
    { who: "h", dn: 1, bot: 530, a: LS("h2") - 0.05, b: LS("z3") - 0.06, lines: ["Rekla si da", "se ošišam."] },
    { who: "w", dn: 1, bot: 660, a: LS("z3") - 0.05, b: c.mon, lines: ["U ponedjeljak!"] },
    { who: "w", dn: 1, bot: 600, a: LS("z4") - 0.05, b: LS("h3") - 0.05, lines: ["Ošišaj se."] },
    { who: "h", dn: 1, bot: 600, a: LS("h3") - 0.05, b: c.wed, lines: ["Sutra."] },
    { who: "w", dn: 1, bot: 600, a: LS("z5") - 0.05, b: LS("h4") - 0.04, lines: ["Ošišaj se!"] },
    { who: "h", dn: 1, bot: 600, a: LS("h4") - 0.04, b: c.thu, lines: ["Sutra."] },
    { who: "h", dn: 1, bot: 600, a: LS("h5") - 0.05, b: c.now, lines: ["Sutra."] },
    { who: "w", dn: 1, bot: 600, a: LS("z6") - 0.05, b: LS("h6") - 0.06, lines: ["I sad ćemo još", "red čekati?"] },
    { who: "h", dn: 1, bot: 530, a: LS("h6") - 0.05, b: c.phIn + 0.04, lines: ["Nećemo."] },
    { who: "h", dn: 1, bot: 600, a: LS("h7") - 0.05, b: LS("z7") - 0.05, lines: ["Evo me!"] },
    { who: "w", dn: 1, bot: 600, a: LS("z7") - 0.05, b: c.mil, lines: ["Već?"] },
    { who: "p", dn: 1, bot: 560, a: LS("p1") - 0.05, b: c.go, lines: ["E zete, sad", "možeš na slike!"] },
    { who: "nav", Tp2: 1440, a: LS("n2") - 0.05, b: c.empty, lines: ["Stigli ste", "na svadbu."] },
    { who: "w", dn: 1, bot: 600, a: LS("z8") - 0.05, b: c.cika, lines: ["A gdje su svi?"] },
    { who: "m", dn: 1, bot: 780, a: LS("m1") - 0.05, b: c.turn, lines: ["Svadba je sutra."] },
    { who: "h", dn: 1, bot: 530, a: LS("h8") - 0.05, b: c.fin, lines: ["Pa šta ja govorim", "cijelu sedmicu?"] },
    { who: "h", dn: 1, bot: 600, a: LS("h9") - 0.06, b: c.logoUp - 0.04, lines: ["Sutra."] },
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
