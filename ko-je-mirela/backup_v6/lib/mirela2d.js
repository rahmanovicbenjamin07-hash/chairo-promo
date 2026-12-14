/* lib/mirela2d.js: "Ko je Mirela?", the drawn 2.5D world (engine: kod-njenih/lib/njenih2d.js: flat matte layers at depths, one
   multiplane camera, people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540, 960) + k * (p - (cx, cy)),   k = 1000 / (Z - cz)
   Sets: HOME (twice; the roles swap), STREET (tree, flower stall, the door KOD MIRELE), SHOP.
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
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    s += `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${GOLD}"/>`;
    return s;
  }
  /* Zlatko's arms in the shop (white short sleeves, bare forearms): his clipper on the viewer's left, the comb on the right */
  const zArm = (id, sl, sk = S.b, w = 38) => `<g id="${id}"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5)).join("")}</g></g>`;
  /* ================= the people ================= */
  const AUB = "#A9502B", DK = "#33241C";
  const LOOK = {
    maja: { shirt: "#E8637A", top: "hoodie", acc2: "#C94C63", hair: "mbun", hairC: AUB, skin: S.a, pants: "#F2C6CF", boot: "#F7F3E8", browC: "#7E3A1F", lashes: 1, lipC: "#B5483F", browW: 5, belt: false },
    majaC: { shirt: "#D8B07A", top: "coat", acc2: "#E8637A", hair: "mbun", hairC: AUB, skin: S.a, pants: "#F2C6CF", slip: 1, browC: "#7E3A1F", lashes: 1, lipC: "#B5483F", browW: 5, shades: 1, belt: false },
    maja2: { shirt: "#2E7A78", top: "coat", acc2: "#E8637A", hair: "mbun", hairC: AUB, skin: S.a, pants: "#2B3A55", browC: "#7E3A1F", lashes: 1, lipC: "#B5483F", browW: 5, belt: false },
    denis: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA", hair: "shag", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    denisS: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA", scarf: "#E7B23C", hair: "shag", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    denisH: { shirt: "#F4F1EA", top: "shirt", hair: "half", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },
    denis2: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA", hair: "clean", hairC: DK, skin: S.a, pants: "#3F5C8A", browC: "#241812", browW: 7, belt: false },
    mirela: { shirt: "#2E7A78", top: "cardigan", acc2: "#F4EEE2", hair: "mperm", hairC: "#8E6AAE", glasses: 1, earrings: GOLD, lipC: "#C8343B", lashes: 1, skin: S.b, pants: "#3A3F4A", apron: "#E8A0B4", browC: "#6E4F8C", browW: 5, belt: false },
    vendor: { shirt: "#5B8C5A", top: "sweater", acc2: "#E8D9B8", hair: "fade", hairC: "#8A8F93", stache: "#8A8F93", skin: S.b, pants: "#3A3F4A", apron: "#C8573B", browC: "#777E83", belt: false },
    damir: { shirt: "#C8343B", top: "puffer", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#2B2B33", browC: "#A04A20", belt: false },
  };
  const GY = 600;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  /* a small phone in a hand: the screen towards us, the push on it */
  const miniPhone = (id, wp) => `<g id="${id}">${rect(-27, -50, 54, 100, "#16181B", 11)}${`<rect id="${id}w" x="-23" y="-46" width="46" height="92" rx="8" fill="${wp}"/>`}${rect(-9, -42, 18, 6, "#000", 3)}${rect(-20, -22, 40, 19, "#1C1C1E", 5)}${rect(-17, -18, 10, 10, "#F2EFE6", 3)}${rect(-4, -18, 20, 4, "#F2EFE6", 2)}${rect(-4, -11, 15, 4, "#9A9AA0", 2)}</g>`;
  const fingers = (id, sk) => `<g id="${id}">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g>`;
  const perfume = (id) => `<g id="${id}">${rect(-15, -26, 30, 42, "#9CCBD6", 7)}${rect(-15, -8, 30, 24, "#7FB4C4", 7)}${rect(-7, -38, 14, 13, GOLD, 3)}${rect(-9, -46, 18, 9, INK, 3)}</g>`;
  const puffs = (id) => Array.from({ length: 6 }, (_, i) => `<g id="${id}${i}" opacity="0">${circ(0, 0, 9 + (i % 3) * 3, "#E6F3F6")}</g>`).join("");

  /* ---------------------------------------------------------------- HOME ---------------------------------------------------------------- */
  const MX = -106, HDX = 112, PCARD = { x: -455, y: 150, Z: 1250 };
  const HW = { wall: "#F5C9A6", st: "rgba(255,255,255,.2)", low: "#E39A7B", lowL: "#EAA98C", trim: "#FBF3DF" };
  function homeWall() {
    let s = rect(-4000, -3000, 8000, 4400, HW.wall);
    for (let x = -4000; x < 4000; x += 116) s += rect(x, -3000, 42, 3300, HW.st);
    s += rect(-4000, 300, 8000, 1200, HW.low) + rect(-4000, 286, 8000, 20, HW.trim);
    for (let x = -3990; x < 4000; x += 260) s += rect(x + 20, 336, 220, 400, HW.lowL, 10);
    // the window, in the middle: an evening sky, the roofs, a plant on the sill
    s += rect(-150, -330, 320, 380, HW.trim, 10) + rect(-128, -308, 276, 336, "#8FB4E0") + rect(-128, -120, 276, 148, "#F3B7A0") + path("M-128 28 V-40 L-70 -96 L-12 -40 V28Z", "#6E7FB8") + path("M-12 28 V-70 H70 V28Z", "#5C6CA6") + path("M70 28 V-20 L110 -64 L148 -20 V28Z", "#7B8CC4");
    s += [[-84, -24], [-50, -24], [10, -48], [38, -48], [10, -14]].map(([x, y]) => rect(x, y, 16, 20, "#FBE08F", 2)).join("") + rect(4, -308, 12, 336, HW.trim) + rect(-176, 28, 372, 22, HW.trim, 6);
    s += path("M96 28 l8 -44 h44 l8 44z", "#C8573B") + [[126, -20, -30], [126, -20, 0], [126, -20, 30]].map(([x, y, r]) => ell(x, y - 34, 12, 38, "#3F8A58", `transform="rotate(${r} ${x} ${y})"`)).join("");
    s += rect(270, -260, 130, 160, WOODD, 6) + rect(282, -248, 106, 136, "#BFE0EA") + path("M282 -112 V-160 L320 -200 L350 -165 L388 -190 V-112Z", "#5F9C78") + circ(362, -222, 12, "#F6D36B");
    return s;
  }
  function fridge() {
    let s = rect(-590, 0, 270, 610, "#DCE6E8", 22) + rect(-590, 0, 18, 610, "#C3D0D4", 8) + rect(-590, 320, 270, 8, "#A9BAC0") + rect(-348, 96, 14, 150, CHROME2, 7) + rect(-348, 356, 14, 120, CHROME2, 7);
    s += `<g transform="rotate(-3 ${PCARD.x} ${PCARD.y})">${postcard(PCARD.x, PCARD.y)}</g>` + rect(-560, 40, 44, 34, "#F6D36B", 2, 'transform="rotate(5 -538 62)"') + rect(-420, 254, 60, 46, "#F4F1EA", 2, 'transform="rotate(-4 -390 277)"') + line("M-408 268 h36 M-408 280 h26", "#9AA5AA", 3) + circ(-390, 256, 6, "#2F7FA8");
    return s;
  }
  /* Damir under the Ferris wheel: the proof */
  function postcard(x, y) {
    const w = 190, h = 136; let s = rect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, "#FBF8F0", 5);
    s += `<svg x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" viewBox="0 0 380 272">` + rect(0, 0, 380, 272, "#9FD0E8") + path("M0 232 Q90 206 190 224 Q290 206 380 230 V272 H0Z", "#7DB36A");
    s += `<g transform="translate(104 146) scale(.94)">${circ(0, 0, 86, "none", 'stroke="#C8343B" stroke-width="8"')}${circ(0, 0, 66, "none", 'stroke="#C8343B" stroke-width="4"')}${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return line(`M0 0 L${f1(86 * Math.cos(a))} ${f1(86 * Math.sin(a))}`, "#C8343B", 4); }).join("")}${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + 0.2; return rect(86 * Math.cos(a) - 11, 86 * Math.sin(a) - 8, 22, 20, "#E9573F", 4); }).join("")}${circ(0, 0, 11, "#8E2A30")}${path("M-8 0 L-44 118 H-30 L0 14 L30 118 H44 L8 0Z", "#8E2A30")}</g>`;
    s += `<g transform="translate(206 64) scale(.98)"><g id="dmr">${P2.svg("dmr0", LOOK.damir)}</g></g>`;
    s += rect(0, 0, 380, 50, "#C8343B") + txt(190, 37, 35, "#fff", "POZDRAV IZ BEČA", 'letter-spacing="0.5"') + `</svg>`;
    return s + circ(x, y - h / 2 - 4, 9, "#2F7FA8");
  }
  const homeDoor = () => rect(320, 10, 250, 600, HW.trim, 4) + rect(344, 34, 202, 576, "#B98B6E") + rect(344, 520, 202, 90, "#8A5A3B") + rect(404, 120, 82, 110, "#D8C2A0", 4);
  const homeLeaf = () => `<g id="leafH"><g transform="translate(-546 0)">${rect(344, 34, 202, 576, "#5C8C7C", 4)}${rect(368, 62, 154, 210, "#6FA291", 8)}${rect(368, 306, 154, 250, "#6FA291", 8)}${circ(366, 290, 11, GOLD)}${circ(445, 150, 8, GOLD)}</g></g>`;
  function homeTable() {
    const s = rect(-700, 500, 1400, 300, "#8A5A3B", 0) + rect(-700, 500, 1400, 20, "#A87142") + rect(-700, 520, 1400, 6, "rgba(0,0,0,.18)");
    const cup = (x, col) => path(`M${x + 18} 470 q18 0 16 14 q-2 12 -18 10`, "none", `stroke="${col}" stroke-width="7"`) + ell(x, 502, 32, 6, "#F4F1EA") + rect(x - 20, 462, 40, 39, col, 8) + ell(x, 464, 18, 5, "#5E3E26");
    return s + cup(-96, "#E8637A") + cup(86, "#3F6FB0") + `<g id="vase" opacity="0"><g transform="translate(4 474) scale(.34)">${bouquet()}</g>${path("M-20 466 H28 L22 506 H-14Z", "#7FB4C4")}${rect(-23, 460, 54, 9, "#9CCBD6", 4)}</g>`;
  }
  /* Denis walks to the door and out of it */
  const leaveK = (t) => (t >= c.home2 ? 0 : E(c.leave + 0.04, c.leave + 0.66, t, lin));
  function homeSet() {
    makeSet("home", [
      { Z: 1400, html: svgAt(-4000, -3000, 8000, 4400, homeWall()) },
      { Z: 1130, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: PCARD.Z, html: svgAt(-700, -100, 1400, 800, fridge() + homeDoor()) },
      { Z: 1000, html: P2.el("hm", LOOK.maja, MX, GY) + P2.el("hm2", LOOK.denis2, MX, GY) },
      { Z: 1000, zf: (t) => lerp(1000, 1235, leaveK(t)), html: P2.el("hd", LOOK.denis, HDX, GY) + P2.el("hd2", LOOK.maja2, HDX, GY) },
      { Z: 1250, html: svgAt(300, 0, 300, 640, homeLeaf()) },
      { Z: 1000, html: svgAt(-600, -300, 1200, 1100, armP("hmL", LOOK.maja) + armP("hm2L", LOOK.denis2) + miniPhone("mph", "#2B3F63") + armP("hmR", LOOK.maja) + armP("hm2R", LOOK.denis2) + `<g id="mphF">${fingers("mpf", S.a)}</g>` + armP("hdL", LOOK.denis) + armP("hd2L", LOOK.maja2) + perfume("pbt") + armP("hdR", LOOK.denis) + armP("hd2R", LOOK.maja2) + `<g id="pbF">${fingers("pbf", S.a)}</g>` + puffs("pf")) },
      { Z: 880, html: svgAt(-800, 300, 1600, 600, homeTable()) },
    ]);
  }
  /* ---------------------------------------------------------------- STREET ----------------------------------------------------------------
     one street, three stops: A (the tree), B (the flower stall), C (the door KOD MIRELE). Early evening, flat colours. */
  const XB = 1500, XC = 3000, TREE = 60, DRS = { x: XC + 92, w: 190, y: 96 }, WIN = { x: XC - 330, w: 350, y: 110, h: 270 }, FCL = { x: XC - 155, y: 14 };
  function skyS() {
    return rect(-7000, -4000, 16000, 5200, "#8FA3DC") + rect(-7000, -900, 16000, 2000, "#B9A9DC") + rect(-7000, -420, 16000, 1500, "#F2B5A8") + rect(-7000, -60, 16000, 1200, "#F8CFA6") + [[-500, -1000], [900, -860], [2300, -1040], [3700, -900]].map(([x, y]) => path(`M${x} ${y} q60 -60 150 -26 q60 -60 150 0 q90 -10 90 44 h-420 q-30 -8 30 -18Z`, "#DCCBEA")).join("");
  }
  function housesS() {
    let s = ""; const C = [["#D9826E", "#A9584A"], ["#E9C77E", "#B98B42"], ["#7FA99C", "#54796C"], ["#E3A06C", "#B06E40"], ["#8FA8CC", "#5F7BA3"], ["#CF8F9E", "#9C5F70"]];
    for (let k = 0; k < 15; k++) { const x = -2200 + k * 480, w = 452, h = [900, 700, 1020, 760, 940, 820][k % 6], [col, rf] = C[k % 6];
      s += rect(x, 560 - h, w, h + 400, col) + path(`M${x - 14} ${562 - h} L${x + w / 2} ${562 - h - 120} L${x + w + 14} ${562 - h}Z`, rf) + path(`M${x + w / 2 - 110} ${562 - h - 64} L${x + w / 2} ${562 - h - 128} L${x + w / 2 + 110} ${562 - h - 64} q-18 22 -36 4 q-18 24 -38 2 q-18 26 -36 0 q-20 24 -38 0 q-16 20 -36 -2 q-20 16 -36 -4Z`, "#FFFFFF");
      for (let r = 0; r < Math.floor(h / 170); r++) for (let i = 0; i < 3; i++) { const wx = x + 48 + i * 146, wy = 600 - h + r * 170; s += rect(wx - 6, wy - 6, 76, 102, "#FBF3DF", 5) + rect(wx, wy, 64, 90, (r * 2 + i + k) % 3 ? "#FBE08F" : "#6F86A8", 3) + rect(wx + 29, wy, 6, 90, "#FBF3DF"); } }
    return s;
  }
  const pave = () => rect(-7000, 560, 16000, 1400, "#8E8AA0") + rect(-7000, 596, 16000, 1400, "#D9C7C2") + rect(-7000, 596, 16000, 14, "#B9A5A4") + Array.from({ length: 90 }, (_, i) => line(`M${-5000 + i * 150} 610 L${-8200 + i * 250} 1500`, "#C8B4B0", 4)).join("") + [700, 830, 1040].map((y) => line(`M-7000 ${y} H9000`, "#C8B4B0", 4)).join("");
  const treeG = () => path(`M${TREE - 40} 612 Q${TREE - 30} 300 ${TREE - 34} -300 H${TREE + 34} Q${TREE + 30} 300 ${TREE + 42} 612 Q${TREE} 600 ${TREE - 40} 612Z`, "#7A5238") + path(`M${TREE + 8} 606 Q${TREE + 10} 300 ${TREE + 10} -300 H${TREE + 34} Q${TREE + 30} 300 ${TREE + 42} 612Z`, "#6A452E") + line(`M${TREE - 18} 120 q6 60 0 120 M${TREE + 4} 260 q6 50 -2 110 M${TREE - 22} 400 q8 50 0 100`, "#5E3E26", 5)
    + [["M-10 120 Q-60 20 -150 -40", 26], ["M0 60 Q60 -40 150 -70", 26], ["M-90 0 Q-120 -60 -110 -130", 15], ["M80 -40 Q110 -110 90 -170", 15], ["M-4 -60 Q-30 -160 -70 -220", 22], ["M6 -80 Q40 -190 30 -260", 20], ["M110 -60 Q150 -110 200 -120", 12], ["M-120 -26 Q-170 -30 -200 -80", 12]].map(([d, w]) => `<g transform="translate(${TREE} -60)">${line(d, "#7A5238", w)}</g>`).join("")
    + [[-126, -36, 54, -24], [118, -70, 50, -14], [-96, -100, 26, 60], [92, -126, 26, -60], [166, -116, 34, -10]].map(([x, y, w, r]) => ell(TREE + x, y - 72, w / 2, 8, "#FFFFFF", `transform="rotate(${r} ${TREE + x} ${y - 72})"`)).join("") + ell(TREE, 606, 74, 13, "#FFFFFF");
  const flower = (x, y, col, r) => { let s = ""; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + x; s += circ(x + r * 0.58 * Math.cos(a), y + r * 0.58 * Math.sin(a), r * 0.46, col); } return s + circ(x, y, r * 0.36, col === "#F6D36B" ? "#C77F2A" : "#E7B23C"); };
  const FC = ["#E8637A", "#F6D36B", "#F2EFE6", "#F0A04B", "#C88BD0"];
  function bucket(x, y, k, w = 92) {
    const P = Array.from({ length: 9 }, (_, i) => [x - 40 + (i % 3) * 40 + ((i * 7) % 5 - 2) * 3, y - 96 + Math.floor(i / 3) * 24 - (i % 2) * 8]);
    return P.map(([fx, fy]) => line(`M${f1(x + (fx - x) * 0.4)} ${y} L${f1(fx)} ${f1(fy)}`, "#3F8A58", 5)).join("") + P.map(([fx, fy]) => flower(fx, fy, FC[k % 5], 20)).join("")
      + path(`M${x - w / 2} ${y - 26} H${x + w / 2} L${x + w / 2 - 10} ${y + 56} H${x - w / 2 + 10}Z`, ["#7FB4C4", "#C9CED3", "#E9CFA3"][k % 3]) + rect(x - w / 2 - 4, y - 32, w + 8, 12, ["#6A9DAE", "#A9B1B7", "#CFB080"][k % 3], 5);
  }
  const stallBack = () => rect(XB - 236, -200, 16, 830, "#8A5A3B", 4) + rect(XB + 186, -200, 16, 830, "#8A5A3B", 4);
  const stallFront = () => rect(XB - 250, 470, 466, 150, "#A87142", 6) + [0, 1, 2, 3, 4].map((i) => rect(XB - 244 + i * 92, 478, 84, 136, i % 2 ? "#B98050" : "#C08A58", 4)).join("") + [0, 1, 2, 3].map((i) => bucket(XB - 190 + i * 112, 430, i)).join("");
  function canopy() { let s = ""; const n = 9, x0 = XB - 290, w = 550 / n; for (let i = 0; i < n; i++) { const x = x0 + i * w, col = i % 2 ? "#FBF3DF" : "#E0506A"; s += rect(x, -180, w + 0.5, 150, col) + path(`M${f1(x)} -31 h${f1(w)} q0 34 -${f1(w / 2)} 34 q-${f1(w / 2)} 0 -${f1(w / 2)} -34Z`, col); } return s + rect(x0, -180, 550, 12, "rgba(0,0,0,.10)") + rect(XB - 135, -150, 240, 72, INK, 12) + txt(XB - 15, -98, 46, "#FBF8F0", "CVIJEĆE", 'letter-spacing="1"'); }
  /* the house of KOD MIRELE: a hole for the door */
  function facade() {
    const { x, w, y } = DRS; let s = `<path fill-rule="evenodd" d="M${XC - 900} -3000 H${XC + 900} V600 H${XC - 900}Z M${x} ${y} V600 H${x + w} V${y}Z" fill="#B7739A"/>`;
    for (let r = 0; r < 26; r++) for (let i = 0; i < 12; i++) if ((r * 5 + i * 3) % 7 === 0) { const bx = XC - 880 + i * 150 + (r % 2) * 60, by = -640 + r * 48; if (by > 540 || (by > 60 && bx > WIN.x - 110 && bx < x + w + 60) || (by > -200 && bx > XC - 290 && bx < XC + 340)) continue; s += rect(bx, by, 58, 20, "#C585AA", 4); }
    s += `<path fill-rule="evenodd" d="M${x - 24} ${y - 24} H${x + w + 24} V600 H${x - 24}Z M${x} ${y} V600 H${x + w} V${y}Z" fill="#FBF3DF"/>` + rect(x - 40, 594, w + 80, 20, "#A58E9A", 4);
    // the window: the lit curtain, the frame, the sill
    s += rect(WIN.x - 20, WIN.y - 20, WIN.w + 40, WIN.h + 40, "#FBF3DF", 6) + rect(WIN.x, WIN.y, WIN.w, WIN.h, "#FBE3A6");
    s += `<clipPath id="winC"><rect x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}"/></clipPath><g clip-path="url(#winC)">${shadowsG()}</g>`;
    for (let i = 0; i < 8; i++) s += rect(WIN.x + 6 + i * 45, WIN.y, 15, WIN.h, "rgba(199,127,72,.16)");
    s += rect(WIN.x - 6, WIN.y - 6, WIN.w + 12, 24, "#E0506A", 6) + Array.from({ length: 10 }, (_, i) => circ(WIN.x + 14 + i * 36, WIN.y + 20, 14, "#E0506A")).join("") + rect(WIN.x - 34, WIN.y + WIN.h + 14, WIN.w + 68, 20, "#E9D9C0", 6);
    s += rect(XC + 54, -128, 266, 176, INK, 18) + rect(XC + 64, -118, 246, 156, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(XC + 187, -52, 56, GOLD, "KOD") + txt(XC + 187, 14, 56, GOLD, "MIRELE", 'letter-spacing="1"') + clockG("fc", FCL.x, FCL.y, 50);
    return s;
  }
  /* the shadows: he sits, she bends over his head. It looks like an embrace; it is a haircut */
  function shadowsG() {
    const D = "#8B5A4A", mx = WIN.x + 130, by = WIN.y + WIN.h;
    return `<g opacity=".82"><g id="shHe"><path d="M${mx - 86} ${by + 10} Q${mx - 84} ${by - 62} ${mx - 30} ${by - 74} H${mx + 30} Q${mx + 84} ${by - 62} ${mx + 86} ${by + 10}Z" fill="${D}"/>${circ(mx, by - 118, 44, D)}${[[-34, -140, 20], [0, -160, 26], [32, -142, 22], [-44, -112, 14], [42, -110, 14]].map(([a, b, r]) => circ(mx + a, by + b, r, D)).join("")}${rect(mx - 16, by - 86, 32, 24, D)}</g>
      <g id="shShe"><path d="M${mx + 72} ${by + 10} L${mx + 84} ${by - 106} Q${mx + 88} ${by - 136} ${mx + 122} ${by - 138} Q${mx + 160} ${by - 136} ${mx + 166} ${by - 100} L${mx + 178} ${by + 10}Z" fill="${D}"/>${circ(mx + 112, by - 180, 38, D)}${circ(mx + 120, by - 214, 26, D)}${circ(mx + 92, by - 204, 18, D)}${circ(mx + 142, by - 196, 20, D)}<g id="shArm">${line(`M${mx + 104} ${by - 118} Q${mx + 66} ${by - 112} ${mx + 34} ${by - 150}`, D, 21)}${line(`M${mx + 104} ${by - 108} Q${mx + 60} ${by - 70} ${mx + 30} ${by - 104}`, D, 21)}</g></g></g>`;
  }
  const doorS = () => `<g>${rect(0, 0, DRS.w, 504, "#2E7A78", 4)}${rect(26, 30, DRS.w - 52, 230, "#F8DFA0", 8)}${rect(DRS.w / 2 - 4, 30, 8, 230, "#2E7A78")}${rect(26, 300, DRS.w - 52, 170, "#38908D", 8)}${circ(DRS.w - 20, 284, 10, GOLD)}</g>`;
  /* the people change place in the middle of the whip, never while we look at them */
  const ST = c.stall + 0.16, DO = c.door + 0.15;
  const majZ = (t) => (t < ST ? 1160 : t < DO ? 1040 : 1000);
  const inStreet = (t) => t >= c.street && t < c.burst;
  function streetSet() {
    makeSet("street", [
      { Z: 4000, html: svgAt(-7000, -4000, 16000, 6000, skyS()) },
      { Z: 1900, html: svgAt(-3000, -1200, 9000, 2400, housesS()) },
      { Z: 1320, html: svgAt(-7000, 560, 16000, 1400, pave()) },
      { Z: 1200, html: svgAt(DRS.x - 30, 60, 260, 560, rect(DRS.x - 20, 70, 240, 540, "#F8DFA0") + rect(DRS.x - 20, 440, 240, 170, "#E3A877")), on: (t) => t >= c.door },
      { Z: 1200, html: P2.el("dBin", LOOK.denisS, DRS.x + DRS.w / 2, 606, 1) + svgAt(DRS.x - 100, 0, 500, 700, `<g id="bqB">${bouquet()}</g>`), on: (t) => t >= c.in + 0.3 && t < c.shut + 0.1 },
      { Z: 1200, html: svgAt(DRS.x - 300, 0, 800, 700, `<g id="leafSW">${doorS()}</g>`), on: (t) => t >= c.door },
      { Z: 1200, html: svgAt(XC - 900, -3000, 1800, 3700, facade()), on: (t) => t >= c.door - 0.3 },
      { Z: 1080, html: svgAt(XB - 400, -400, 800, 1100, stallBack()) },
      { Z: 1060, html: P2.el("vend", LOOK.vendor, XB + 58, 600) + svgAt(XB - 300, -100, 700, 800, armP("vL", LOOK.vendor) + armP("vR", LOOK.vendor)), on: (t) => t >= c.stall && t < c.door + 0.3 },
      { Z: 1300, zf: majZ, html: P2.el("mj", LOOK.majaC, 0, GY), on: inStreet },
      { Z: 1040, html: svgAt(XB - 260, 100, 300, 300, `<g id="mjF" opacity="0">${flower(-34, 4, "#F6D36B", 24)}${flower(2, -14, "#E8637A", 27)}${flower(38, 4, "#F2EFE6", 24)}${ell(-58, 14, 22, 9, "#3F8A58", 'transform="rotate(20 -58 14)"')}${ell(62, 14, 22, 9, "#3F8A58", 'transform="rotate(-20 62 14)"')}</g>`) },
      { Z: 1150, html: svgAt(-500, -800, 1200, 1500, treeG()) },
      { Z: 1000, html: svgAt(XB - 400, 200, 800, 500, stallFront()) },
      { Z: 990, html: svgAt(XB - 400, -300, 800, 500, canopy()) },
      { Z: 960, html: P2.el("dn", LOOK.denisS, 0, GY) + svgAt(-300, -300, 2600, 1100, armP("dnL", LOOK.denis) + `<g id="bq" opacity="0">${bouquet()}</g>` + armP("dnR", LOOK.denis)), on: (t) => t >= c.street && t < DO },
      { Z: 1120, html: P2.el("dB", LOOK.denisS, DRS.x + DRS.w / 2, 606, 1) + svgAt(DRS.x - 100, 0, 500, 700, `<g id="bqA">${bouquet()}</g>`), on: (t) => t >= c.door && t < c.in + 0.3 },
    ]);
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
  /* ---------------------------------------------------------------- MIRELA'S SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, RX = 66, RY = 452, RS = 1.16;
  const DOOR = { x: -520, w: 210, y: -20 }, TAG = { x: 252, y: 448 };
  const WC = { wall: "#CDBCE8", st: "rgba(255,255,255,.22)", wain: "#8C74B8", wainL: "#9A84C4", trim: "#FBF3DF" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 220, 8400, 1400, WC.wain) + rect(-4200, 204, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 262, 252, 400, WC.wainL, 10);
    return s;
  }
  function shopThings() {
    // on the wall behind the chair: the price list, the clock, the window with the SAME curtain
    let s = `<g id="prc"><g transform="translate(-200 -262)">${rect(-92, 0, 184, 222, INK, 12)}${rect(-80, 12, 160, 198, "#FBF8F0", 7)}${txt(0, 52, 28, INK, "CIJENE")}${[["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].map(([a, b], i) => `<text x="-68" y="${100 + i * 44}" font-family="Plus Jakarta Sans" font-weight="700" font-size="21" fill="${INK}">${a}</text><text x="68" y="${100 + i * 44}" font-family="Plus Jakarta Sans" font-weight="800" font-size="21" fill="${INK}" text-anchor="end">${b}</text>`).join("")}</g></g>`;
    s += clockG("sc", 262, -300, 56);
    const wx = 190, wy = -190, ww = 300, wh = 290;
    s += rect(wx - 18, wy - 18, ww + 36, wh + 36, WC.trim, 6) + rect(wx, wy, ww, wh, "#8FA3DC") + rect(wx, wy + 170, ww, 120, "#F2B5A8") + `<g id="curt">${[0, 1, 2, 3, 4, 5, 6].map((i) => rect(wx + i * 43, wy, 44, wh, i % 2 ? "#FBE3A6" : "#F7D88C")).join("")}</g>` + rect(wx - 6, wy - 6, ww + 12, 24, "#E0506A", 6) + Array.from({ length: 9 }, (_, i) => circ(wx + 10 + i * 35, wy + 20, 14, "#E0506A")).join("");
    // far left: the door (its leaf opens), the street outside
    const { x, w, y } = DOOR; s += rect(x - 24, y - 24, w + 48, 660, WC.trim, 4) + rect(x, y, w, 636, "#8FA3DC") + rect(x, y + 330, w, 306, "#F2B5A8") + rect(x, 560, w, 56, "#D9C7C2") + rect(x + 120, y + 200, 90, 400, "#7FA99C") + rect(x + 140, y + 230, 40, 50, "#FBE08F", 3) + rect(x + 140, y + 310, 40, 50, "#FBE08F", 3);
    s += `<g id="leafM"><g>${rect(0, 0, w, 636, "#2E7A78", 4)}${rect(26, 30, w - 52, 280, "#B9C6E6", 8)}${rect(26, 350, w - 52, 240, "#38908D", 8)}${circ(w - 24, 336, 11, GOLD)}</g></g>`;
    s += rect(x + w / 2 - 3, y - 60, 6, 40, INK) + `<g id="bellM">${path(`M${x + w / 2 - 24} ${y - 6} q4 -36 24 -36 q20 0 24 36z`, GOLD)}${circ(x + w / 2, y - 4, 6, INK)}</g>`;
    return s;
  }
  function lapS() { let g = ""; const pc = LOOK.denis.pants;
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  const sideTable = () => rect(TAG.x - 8, 520, 16, 130, WOODD, 4) + ell(TAG.x, 654, 44, 9, WOODD) + rect(TAG.x - 70, 506, 140, 18, WOOD, 8) + `<g id="sbq"><g transform="translate(${TAG.x} 470) scale(.82)">${bouquet()}</g></g>` + path(`M${TAG.x - 40} 440 H${TAG.x + 40} L${TAG.x + 32} 508 H${TAG.x - 32}Z`, "#7FB4C4") + rect(TAG.x - 44, 434, 88, 12, "#9CCBD6", 5)
    + `<g id="tag">${line(`M${TAG.x + 4} 420 Q${TAG.x - 10} 434 ${TAG.x - 6} 446`, "#C8343B", 3)}<g transform="translate(${TAG.x - 2} 472) rotate(-4)"><g id="tagT">${rect(-48, -28, 96, 56, "#FFFDF6", 6, 'stroke="#C8343B" stroke-width="2.5"')}<g id="tagW">${txt(0, -4, 19, INK, "ZA MAJU")}${txt(0, 17, 17, "#C8343B", "5 godina")}</g></g></g></g>`;
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#C8343B" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#C8343B" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const combG = (id) => `<g id="${id}">${rect(-12, -70, 18, 120, "#D8573F", 6)}${Array.from({ length: 10 }, (_, i) => rect(-30, -64 + i * 8.5, 20, 4.5, "#D8573F", 2)).join("")}</g>`;
  const leaves = () => Array.from({ length: 9 }, (_, i) => `<g id="lf${i}" opacity="0">${[0, 60, 120].map((r) => `<path d="M-12 0 H12" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" transform="rotate(${r})"/>`).join("") + circ(0, 0, 4.5, "#FFFFFF")}</g>`).join("") + [0, 1, 2, 3].map((i) => `<g id="wd${i}" opacity="0">${line("M0 0 H150 q26 0 26 -18 q0 -16 -16 -14", "#FFFFFF", 7)}</g>`).join("");
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1250, html: svgAt(-900, -500, 1800, 1300, shopThings()) },
      { Z: 1080, html: P2.el("sj0", LOOK.majaC, -404, 620), on: (t) => t < c.close + 0.2 },
      { Z: 1080, html: svgAt(-800, -200, 800, 1000, armP("sj0L", LOOK.majaC) + armP("sj0R", LOOK.majaC)), on: (t) => t < c.close + 0.2 },
      { Z: 1000, html: P2.el("mir", LOOK.mirela, RX, RY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("sd", LOOK.denisH, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lapS() + `<g id="cape">${cape()}</g>`) },
      { Z: 1000, html: svgAt(-500, -300, 1000, 1000, armP("miR", LOOK.mirela, 31) + combG("comb") + `<g id="combH">${[0, 1, 2].map((i) => rect(-24, -15 + i * 11, 26, 10, S.b, 5)).join("")}</g>` + scissG("sci") + armP("miL", LOOK.mirela, 31) + `<g id="sciH">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5)).join("")}</g>` + Array.from({ length: 8 }, (_, i) => `<path id="fh${i}" d="M-10 0 q10 -9 20 0" stroke="${DK}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>`).join("")) },
      { Z: 985, html: svgAt(100, 100, 500, 700, sideTable()) },
      { Z: 985, html: P2.el("sj", LOOK.majaC, 0, 640) + svgAt(-900, -300, 1200, 1100, armP("sjL", LOOK.majaC) + armP("sjR", LOOK.majaC)), on: (t) => t >= c.close + 0.2 },
      { Z: 950, html: svgAt(-900, -400, 1800, 1200, leaves()) },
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

  /* ================= HOME: one frame ================= */
  const spray = (t, t0, i) => { const u = (t - t0 - i * 0.03) / 0.5; return u > 0 && u < 1 ? u : -1; };
  function poseHome(t) {
    const two = t >= c.home2, L = two ? "hm2" : "hm", R = two ? "hd2" : "hd";
    ["hm", "hd"].forEach((id) => { if (two) P2.pose(byId(id), { on: false }); }); ["hm2", "hd2"].forEach((id) => { if (!two) P2.pose(byId(id), { on: false }); });
    ["hmL", "hmR", "hdL", "hdR"].forEach((id) => setA(id, "visibility", two ? "hidden" : "visible")); ["hm2L", "hm2R", "hd2L", "hd2R"].forEach((id) => setA(id, "visibility", two ? "visible" : "hidden"));
    setA("vase", "opacity", two ? 1 : 0);
    const up = two ? c.home2 + 0.02 : c.phUp, dn = two ? c.ph2Down : c.phDown, speakR = two ? c.who2 : c.den, held = inW(t, up, dn);
    /* the one who found the push (left) */
    const a = { noL: 1, noR: 1, mood: "stern", look: 6, lookY: 0, faceX: 5, bob: 1.3 * Math.sin(t * 2.3), head: 2 + 1.4 * Math.sin(t * 1.6), blink: blink(t, 1.1), bn: 2 * Math.sin(t * 2.3) };
    if (held) { const k = E(up, up + 0.16, t); a.look = lerp(6, 0, k); a.faceX = lerp(5, 0, k); a.lookY = 4; a.head = -3 * k; }
    if (!two && t >= c.phDown && t < c.slam) { a.look = 7; a.mood = t < c.leave ? "stern" : "dead"; a.head = 4; }
    if (!two && t >= c.slam) { const k = E(c.eyes1, c.eyes1 + 0.1, t); a.look = t < c.card ? 5 : t < c.eyes1 ? -6 : 0; a.faceX = t < c.card ? 5 : t < c.eyes1 ? -5 : 0; a.mood = t < c.card ? "flat" : "menace"; a.head = -2 * k; a.blink = 0; a.bob = 0.6 * Math.sin(t * 2); a.headY = inW(t, c.slam, c.slam + 0.3) ? 4 * Math.sin((t - c.slam) * 40) * Math.exp(-(t - c.slam) * 10) : 0; }
    if (two && t >= c.who2) { a.look = 7; a.mood = t >= c.lookUs ? "dead" : "stern"; }
    P2.pose(byId(L), a);
    /* the phone hand: out between them; in the close shot both hands hold the big phone (lib/film.js) */
    const SA = shoulder(MX, GY, 1, a, 0), SB = shoulder(MX, GY, 1, a, 1), wob = 1.2 * Math.sin(t * 3);
    const PHX = MX + 84, PHY = 372, kH = E(up, up + 0.18, t) * (1 - E(dn, dn + 0.14, t));
    /* he snatches his phone back on the way out */
    const sn = two ? 0 : E(c.leave - 0.34, c.leave - 0.14, t), pull = two ? 0 : E(c.leave - 0.1, c.leave + 0.05, t), tk = !two && t >= c.leave - 0.14;
    const Hr = L2(L2([PHX, PHY + wob], [MX + 112, 626], kH), [MX + 52, 500], tk ? E(c.leave, c.leave + 0.25, t) : 0), PHh = L2([PHX, PHY + wob], [HDX - 34, 400], pull), off = kH > 0.4 || pull >= 1 ? 0 : 1, HP = tk ? PHh : Hr;
    drawArm(`${L}R`, SB, Hr, 1, { need: 130 });
    drawArm(`${L}L`, SA, L2([MX - 46, 438], [MX - 112, 626], kH), 0, { need: 130 });
    setA("mph", "opacity", off); setA("mphF", "opacity", off);
    setA("mph", "transform", `translate(${f1(HP[0] + 2)} ${f1(HP[1] - 24)}) rotate(6)`); setA("mphF", "transform", `translate(${f1(HP[0] + 20)} ${f1(HP[1] - 8)})`); setA("mphw", "fill", two ? "#C8573B" : "#2B3F63");
    /* the one who is asked (right): caught with the perfume in hand */
    const caught = t >= speakR - 0.1, kc = E(speakR - 0.1, speakR + 0.04, t, eo);
    const b = { noL: 1, noR: 1, mood: caught ? "innocent" : "surprised", look: -6, faceX: -5, bob: 1.2 * Math.sin(t * 2.1 + 1), head: -2 + 1.2 * Math.sin(t * 1.4), blink: 0, wide: 1.1, pupS: 0.85 };
    if (caught) Object.assign(b, { mood: "fear", wide: 1 + 0.24 * kc, pupS: lerp(0.85, 0.55, kc), bob: 5 * spring(t, speakR - 0.1, 24, 6), head: -4 + 0.5 * Math.sin(t * 26), sweat: clamp((t - speakR) / 1.1) });
    const bx = 0;
    if (!two && t >= c.phDown) { Object.assign(b, { mood: "grin", wide: 1, pupS: 0.8, look: 5 * Math.sin(t * 5), head: 5 * Math.sin(t * 5), sweat: ((t - c.phDown) / 1.0) % 1, bob: 3 * Math.abs(Math.sin(t * 8)) });
      const k = leaveK(t), w = k > 0 && k < 1 ? Math.sin((t - c.leave) * 22) : 0; b.x = 333 * k; b.legL = 20 * w; b.legR = -20 * w; if (k > 0) { b.bob = 8 * Math.abs(w); b.look = k < 0.8 ? 7 : -7; b.faceX = k < 0.8 ? 6 : -5; b.mood = "grin"; b.noL = b.noR = 0; b.armL = 22 * w; b.armR = 22 * w; } }
    if (two && t >= c.lookUs) { const k = E(c.lookUs, c.lookUs + 0.1, t); Object.assign(b, { look: 0, faceX: 0, lookY: 0, mood: "fear", sweat: 0, head: 3 * k, blink: inW(t, c.lookUs + 0.3, c.lookUs + 0.38) ? 1 : 0 }); }
    const out = !two && t >= c.slam, gone = !two && leaveK(t) > 0; if (out) b.on = false;
    { const op = two ? 0 : E(c.leave + 0.14, c.leave + 0.32, t) * (1 - E(c.slam - 0.16, c.slam, t, ei)); setA("leafH", "transform", `translate(546 0) scale(${lerp(1, 0.12, op).toFixed(3)} 1)`); }
    P2.pose(byId(R), b);
    const C1 = shoulder(HDX, GY, 1, b, 0), C2 = shoulder(HDX, GY, 1, b, 1);
    const pr = (t0) => inW(t, t0 - 0.05, t0 + 0.14) ? 4 : 0, PB = [HDX + bx + 80, 352 + 1.2 * Math.sin(t * 2.6) - (b.bob || 0) + pr(c.spray1) + pr(c.spray2)];
    drawArm(`${R}R`, C2, PB, 1, { need: 130, off: gone }); drawArm(`${R}L`, C1, two || t < c.leave - 0.4 ? [HDX - 56, 474] : L2(L2([HDX - 56, 474], [PHX + 10, PHY + 2], sn), [HDX - 34, 400], pull), 0, { need: 130, off: gone });
    setA("pbt", "opacity", gone ? 0 : 1); setA("pbF", "opacity", gone ? 0 : 1);
    setA("pbt", "transform", `translate(${f1(PB[0] - 2)} ${f1(PB[1] - 12)}) rotate(-10)`); setA("pbF", "transform", `translate(${f1(PB[0] - 12)} ${f1(PB[1] - 6)})`);
    for (let i = 0; i < 6; i++) { const u = Math.max(spray(t, c.spray1, i), spray(t, c.spray2, i)); setA(`pf${i}`, "opacity", u < 0 || two ? 0 : f1(1 - u * u)); if (u >= 0) setA(`pf${i}`, "transform", `translate(${f1(PB[0] - 14 - 34 * eo(u) - (i % 3) * 8 * u)} ${f1(PB[1] - 46 + (i - 2.5) * 12 * u + 14 * u)}) scale(${f1(5 + 10 * u) / 10})`); }
    P2.pose(byId("dmr"), { mood: "grin", head: -4, armR: -8 });
  }

  /* ================= STREET: one frame ================= */
  const walkX = (t) => 64 + 112 * (t - c.street);
  function poseStreet(t) {
    const st = t < ST ? "A" : t < DO ? "B" : "C";
    /* Denis */
    if (st === "A") {
      const w = Math.sin((t - c.street) * 10.5), back = E(c.hide - 0.46, c.hide - 0.34, t) * (1 - E(c.hide - 0.02, c.hide + 0.1, t));
      const d = { noL: 1, noR: 1, x: walkX(t), legL: 17 * w, legR: -17 * w, bob: 6 * Math.abs(w), head: 3 * w - 4 * back, look: lerp(6, -7, back), faceX: lerp(9, -9, back), mood: back > 0.4 ? "flat" : "smile", blink: 0 };
      P2.pose(byId("dn"), d); const A = shoulder(0, GY, 1, d, 0), B = shoulder(0, GY, 1, d, 1);
      drawArm("dnL", A, [d.x - 66 + 14 * w, 452], 0, { need: 130 }); drawArm("dnR", B, [d.x + 66 + 14 * w, 452], 1, { need: 130 }); setA("bq", "opacity", 0);
    } else if (st === "B") {
      const X = XB + 196, g0 = E(c.flow - 0.1, c.flow + 0.12, t);
      const d = { noL: 1, noR: 1, x: X, bob: 2 * Math.sin(t * 3) + 8 * spring(t, c.flow, 18, 6), head: -3 + 3 * Math.sin(t * 2.6), mood: t < c.flow ? "smile" : "cheer", look: -4, faceX: -4, lookY: 2, blink: blink(t, 0.4) };
      P2.pose(byId("dn"), d); const A = shoulder(0, GY, 1, d, 0), B = shoulder(0, GY, 1, d, 1), G = L2([XB + 96, 372], [X - 30, 470], g0);
      setA("bq", "opacity", 1); setA("bq", "transform", `translate(${f1(G[0])} ${f1(G[1])}) rotate(${f1(lerp(-14, -6, g0) + 1.5 * Math.sin(t * 3))}) scale(0.62)`);
      drawArm("dnL", A, [G[0] - 4, G[1] + 2], 0, { need: 130 }); drawArm("dnR", B, [X + 34, 482], 1, { need: 130 });
      /* the seller */
      const puz = t >= c.pop + 0.25, v = { noL: 1, noR: 1, mood: puz ? "surprised" : "smile", look: puz ? -7 : 5, faceX: puz ? -6 : 5, head: puz ? -5 : 2 * Math.sin(t * 2), bob: 1.5 * Math.sin(t * 2.2), blink: blink(t, 2) };
      P2.pose(byId("vend"), v); const VA = shoulder(XB + 58, 600, 1, v, 0), VB = shoulder(XB + 58, 600, 1, v, 1), gv = E(c.flow + 0.02, c.flow + 0.22, t);
      drawArm("vL", VA, [XB + 2, 452], 0, { need: 128 }); drawArm("vR", VB, L2([XB + 106, 392], [XB + 116, 452], gv), 1, { need: 128 });
    }
    /* Maja: coat over the pyjamas, sunglasses, bunny slippers */
    const m = { mood: "stern", blink: 0, armL: 4, armR: -4, shY: 0, bn: 3 * Math.sin(t * 3) };
    if (st === "A") {
      const k1 = E(c.street, c.peek, t, lin), k2 = E(c.hide - 0.42, c.hide - 0.22, t, eo), run = k1 < 1 || (k2 > 0 && k2 < 1), w = Math.sin(t * 19);
      Object.assign(m, { x: lerp(lerp(-330, -128, k1) + 60 * sm(c.peek, c.hide - 0.42, t), TREE - 4, k2), legL: run ? 20 * w : 4 * w, legR: run ? -20 * w : -4 * w, bob: run ? 8 * Math.abs(w) : 2 * Math.abs(w), look: 6, faceX: 6, head: run ? 4 * w : 6, armL: run ? 20 * w : 10, armR: run ? 20 * w : -10 });
    } else if (st === "B") {
      const k = backO(E(c.pop, c.pop + 0.24, t, lin), 1.6), tw = t >= c.prom ? 1 : 0;
      Object.assign(m, { x: XB - 122, y: lerp(250, 34, k), look: 7, faceX: 5, shY: -44 * E(c.pop + 0.3, c.pop + 0.46, t), mood: t < c.pop + 0.3 ? "flat" : "menace", head: 3 * Math.sin(t * 2) + 2.5 * tw * Math.sin(t * 40) * Math.exp(-(t - c.prom) * 3), boil: 0.5 * E(c.prom, c.prom + 0.3, t), tt: t, noL: 1, noR: 1 });
      setA("mjF", "transform", `translate(${XB - 122} ${f1(170 + m.y)}) rotate(${f1(m.head)})`);
    } else {
      const k = backO(E(c.shadow - 0.1, c.shadow + 0.16, t, lin), 1.2), b = E(c.boil, c.boil + 0.5, t), early = t < c.boil;
      Object.assign(m, { on: t >= c.shadow - 0.12, x: XC - 150, y: lerp(620, 330, k), look: early ? -1 : 0, lookY: early ? -7 : 0, faceY: lerp(-9, 2, b), shY: -44, wide: early ? 1.22 : 1, pupS: early ? 0.6 : 1, mood: early ? "fear" : "angry", head: b * 2.2 * Math.sin(t * 46), boil: b, tt: t, noL: 1, noR: 1, bn: 8 * b * Math.sin(t * 40) });
    }
    P2.pose(byId("mj"), m);
    setA("mjF", "opacity", st === "B" && t >= c.pop ? 1 : 0);
    if (st === "C") {
      /* Denis from behind: fixes his hair, the door opens, he goes in, it shuts */
      const op = E(c.in - 0.18, c.in + 0.1, t, eo) * (1 - E(c.shut - 0.16, c.shut, t, ei)), k = E(c.in, c.in + 0.5, t, lin), w = Math.sin((t - c.in) * 17) * (k > 0 && k < 1 ? 1 : 0);
      const q = { s: lerp(1.04, 0.86, k), y: -10 * k, bob: 5 * Math.abs(w) + (t < c.in ? 1.5 * Math.sin(t * 3) : 0), legL: 12 * w, legR: -12 * w, head: t < c.in ? 3 * Math.sin(t * 5) : 0, armL: t < c.in ? 6 : 12 * w, armR: t < c.in ? -6 : 12 * w };
      P2.pose(byId("dB"), q); P2.pose(byId("dBin"), q);
      for (const id of ["bqA", "bqB"]) setA(id, "transform", `translate(${f1(DRS.x + DRS.w / 2 + 64 * q.s)} ${f1(606 + (-150 - 10 * k) * q.s - q.bob)}) rotate(${f1(10 + 3 * w)}) scale(${(0.5 * q.s).toFixed(3)})`);
      /* she waits twenty minutes: the clock over the window runs */
      poseClock("fc", FCL.x, FCL.y, 1080 + 20 * E(c.shut, c.boil - 0.12, t, e3));
      setA("leafSW", "transform", `translate(${DRS.x} ${DRS.y}) scale(${lerp(1, 0.12, op).toFixed(3)} 1) skewY(${f1(-4 * Math.sin(Math.PI * op))})`);
      const ls = E(c.shadow, c.shadow + 0.5, t), bb = WIN.y + WIN.h;
      setA("shShe", "transform", `translate(${f1(lerp(120, 0, ls))} 0) rotate(${f1(-13 * E(c.shadow + 0.34, c.shadow + 0.62, t) + 2 * Math.sin(t * 5))} ${WIN.x + 250} ${bb})`);
      setA("shArm", "transform", `translate(${f1(5 * Math.sin(t * 9))} ${f1(4 * Math.cos(t * 9))})`); setA("shHe", "transform", `rotate(${f1(2 * Math.sin(t * 2.2))} ${WIN.x + 130} ${bb})`);
      setA("shShe", "opacity", t >= c.shut ? 1 : 0); setA("shHe", "opacity", t >= c.shut ? 1 : 0);
    }
  }

  /* ================= MIRELA'S SHOP: one frame ================= */
  const windA = (t) => (t < c.burst ? 0 : E(c.wind, c.wind + 0.25, t) * (1 - E(c.close + 0.1, c.close + 0.5, t)) + (inW(t, c.burst, c.wind) ? 0.25 : 0));
  function poseShop(t) {
    const W = windA(t), fl = (f, p = 0) => Math.sin(t * f + p), late = t >= c.back;
    /* the door */
    { const op = E(c.burst - 0.06, c.burst + 0.06, t, eo) * (1 - E(c.close - 0.06, c.close + 0.14, t, ei)), boun = t < c.close ? 0.06 * spring(t, c.burst + 0.06, 30, 6) : 0; setA("leafM", "transform", `translate(${DOOR.x} ${DOOR.y}) scale(${(lerp(1, 0.13, op) + boun).toFixed(3)} 1)`);
      setA("bellM", "transform", `rotate(${f1(26 * Math.exp(-Math.max(0, t - c.burst) * 2.2) * fl(30) + 8 * W * fl(16))} ${DOOR.x + DOOR.w / 2} ${DOOR.y - 60})`); }
    /* Maja: in the doorway, then beside the chair */
    if (t < c.close + 0.2) {
      const k = E(c.reveal - 0.02, c.reveal + 0.1, t), sp = t < LE("m8"), m = { noL: 1, noR: 1, shY: -44, mood: sp ? "angry" : t < c.ja ? "innocent" : "fear", look: sp ? 4 : 7, faceX: 4, bob: 10 * Math.exp(-(t - c.burst) * 5) * Math.abs(fl(22)), head: t < c.reveal ? 3 * fl(38) * Math.exp(-(t - c.burst) * 3) : 4, boil: 1 - E(LE("m8"), c.reveal + 0.2, t), tt: t, wide: 1 + 0.2 * k, pupS: lerp(1, 0.65, k), bn: 10 * W * fl(17), blink: 0 };
      P2.pose(byId("sj0"), m); const A = shoulder(-404, 620, 1, m, 0), B = shoulder(-404, 620, 1, m, 1), dr = E(c.reveal, c.ja + 0.2, t);
      drawArm("sj0L", A, L2([DOOR.x + 2, 330], [-462, 470], dr), 0, { need: 132, palm: dr < 0.5 }); drawArm("sj0R", B, L2([DOOR.x + DOOR.w - 4, 320], [-346, 470], dr), 1, { need: 132, palm: dr < 0.5 });
    } else {
      const k = E(c.close + 0.2, c.close + 0.62, t, eo), w = k < 1 ? fl(20) : 0, kf = E(c.forgot - 0.3, c.forgot - 0.12, t, eo);
      const m = { noL: 1, noR: 1, shY: -44, x: lerp(-380, -206, k), legL: 14 * w, legR: -14 * w, bob: 6 * Math.abs(w) + 1.2 * fl(2.1), look: 6, faceX: 5, mood: "innocent", head: 2 * fl(1.7), blink: blink(t, 1.4), bn: 2 * fl(2.4) };
      if (t < c.phIn + 0.3) { m.lookY = -3; m.wide = 1.1; }
      else if (t < c.ann) { m.mood = t < LE("m10") ? "stern" : "flat"; m.lookY = 2; }
      else if (t < c.wise) { const pre = t < c.forgot; Object.assign(m, { mood: pre ? "innocent" : "fear", look: pre ? 7 : 0, lookY: pre ? 4 : 0, wide: 1 + 0.28 * kf, pupS: lerp(1, 0.5, kf), head: 0.6 * fl(24), faceX: pre ? 5 : 0, sweat: clamp((t - c.forgot - 0.1) / 0.9), blink: inW(t, c.forgot + 0.1, c.forgot + 0.17) ? 1 : 0, bob: 0 }); }
      else { const ok = t >= c.mres3 + 0.5, gz = t < c.cuvaj - 0.2; Object.assign(m, { mood: t < c.mres3 ? "fearD" : ok ? (t >= c.cuvaj ? "cheer" : "smile") : "innocent", look: t < c.mres3 ? 7 : gz ? 6 : 5, lookY: gz ? -4 : 3, head: t >= c.cuvaj - 0.1 ? 7 : 2 }); }
      P2.pose(byId("sj"), m); const A = shoulder(0, 640, 1, m, 0), B = shoulder(0, 640, 1, m, 1), x = m.x, hh = E(c.forgot - 0.2, c.forgot - 0.02, t) * (1 - E(c.mres3 - 0.04, c.mres3 + 0.14, t)), hp = late && t < c.ann;
      drawArm("sjL", A, L2(hp ? [x - 48, 486] : [x - 52, 510], [x - 67, 316], hh), 0, { need: 150, palm: hh > 0.5 }); drawArm("sjR", B, L2(hp ? [x + 48, 486] : [x + 52, 510], [x + 67, 316], hh), 1, { need: 150, palm: hh > 0.5 });
    }
    /* Mirela: scissors at his hair, calm as a Sunday */
    const cut = t < Math.min(c.ja - 0.06, c.reveal + 0.75) || (t >= c.close + 0.5 && t < c.ann - 0.3) || t >= c.cuvaj + 0.3;
    const r = { s: RS, noL: 1, noR: 1, mood: "flat", look: 0, lookY: 5, faceY: 4, bob: 1.3 * fl(2), head: 1.2 * fl(1.3), blink: blink(t, 0.6) };
    if (t < c.close + 0.5) { const k = E(c.reveal + 0.5, c.reveal + 0.68, t); Object.assign(r, { look: -7 * k, lookY: lerp(5, 1, k), faceX: -6 * k, faceY: lerp(4, 0, k), head: -3 * k + 3 * W * fl(5), mood: t < c.ja ? "flat" : t < c.wind ? "smile" : "stern", blink: inW(t, c.ja - 0.2, c.ja - 0.1) ? 1 : 0 }); }
    else if (t >= c.wise - 0.1) { const k = E(c.wise - 0.1, c.wise + 0.1, t); Object.assign(r, { look: -6 * k, faceX: -5 * k, lookY: 2, faceY: 0, mood: t < c.mres3 ? "smile" : t < c.cuvaj ? "smirk" : "cheer", head: -2 - 3 * Math.abs(fl(3.2)) }); if (t < wT("r3", "dođe")) { r.look = 3; r.lookY = 6; r.faceX = 2; } }
    else if (late && t >= c.ann) { r.mood = "surprised"; r.look = -5; r.lookY = 2; }
    P2.pose(byId("mir"), r);
    const SL = shoulder(RX, RY, RS, r, 0), SR = shoulder(RX, RY, RS, r, 1);
    let H = [-72 + 7 * fl(3.1), 306 + 7 * fl(2.7)], hr = 62 + 5 * fl(2.1); const snip = cut ? Math.max(0, Math.sin(t * 17)) : 0.5, C = [112, 338 + 3 * fl(2.4)], cr = -58;
    if (inW(t, c.ja - 0.1, c.wind)) { const k = E(c.ja - 0.1, c.ja + 0.14, t); H = L2(H, [-64, 236], k); hr = lerp(hr, -34, k); }
    if (inW(t, c.wind, c.close + 0.5)) { const k = E(c.wind, c.wind + 0.18, t); H = L2([-64, 236], [-96, 222], k); hr = lerp(-34, -62, k) + 5 * k * fl(13); if (t > c.close + 0.2) { const q = E(c.close + 0.2, c.close + 0.5, t); H = L2([-96, 222], [-72, 306], q); hr = lerp(-62, 62, q); } }
    if (t >= c.wise - 0.1) { const k = E(c.wise + 0.1, c.wise + 0.36, t) * (1 - E(c.cuvaj + 0.1, c.cuvaj + 0.36, t)); H = L2(H, [-84, 244 + 10 * fl(6.4)], k); hr = lerp(hr, -20, k); }
    setA("sciA", "transform", `rotate(${f1(-15 * snip)})`); setA("sciB", "transform", `rotate(${f1(15 * snip)})`);
    setA("sci", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)}) translate(0 -18)`); setA("sciH", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)})`);
    drawArm("miL", SL, H, 0, { need: 190, sleeve: 0.72 }); drawArm("miR", SR, C, 1, { need: 190, sleeve: 0.72 });
    setA("comb", "transform", `translate(${f1(C[0])} ${f1(C[1])}) rotate(${f1(cr)}) translate(0 -24)`); setA("combH", "transform", `translate(${f1(C[0])} ${f1(C[1])}) rotate(${f1(cr)})`);
    for (let i = 0; i < 8; i++) { const u = cut ? ((t + i * 0.093) % 0.74) : 1, on = cut && u < 0.6; setA(`fh${i}`, "opacity", on ? 1 : 0); if (on) setA(`fh${i}`, "transform", `translate(${f1(-54 - 30 * Math.sin(i * 2.1) * u)} ${f1(330 + 60 * u + 560 * u * u)}) rotate(${f1(i * 47 + 300 * u)})`); }
    /* Denis under the cape */
    const d = { sit: SIT, noL: 1, noR: 1, mood: "smile", look: -5, lookY: 0, faceX: -4, bob: fl(1.9), head: 1.1 * fl(1.3), blink: blink(t, 2.2) };
    if (t < c.close + 0.4) { const k = E(c.reveal + 0.1, c.reveal + 0.2, t); Object.assign(d, { mood: "fear", wide: 1 + 0.26 * k, pupS: lerp(1, 0.55, k), look: -7, faceX: -5, blink: 0, head: 0.6 * fl(23) - 3 * W, sweat: clamp((t - c.ja) / 1.2) }); }
    else if (t < c.phIn + 0.4) Object.assign(d, { mood: "innocent", look: -5, lookY: -2 });
    else if (t < c.ann - 0.4) Object.assign(d, { mood: "bored", look: -5, lookY: -2 });
    else if (t < c.wise) { const pre = t < c.forgot; Object.assign(d, { mood: pre ? "sad" : "smirk", look: pre ? 5 : -6, faceX: pre ? 4 : -4, lookY: pre ? 3 : 0 }); }
    else Object.assign(d, { mood: t >= c.mres3 + 0.4 ? "cheer" : "smile", lookY: -1, head: t >= c.cuvaj - 0.1 ? -6 : 1 });
    P2.pose(byId("sd"), d);
    setA("cape", "transform", `translate(0 ${f1(0.8 * fl(2))}) skewX(${f1(3.4 * W * fl(11))})`);
    /* the draught */
    setA("prc", "transform", `rotate(${f1(6 * W * fl(12) + 2 * W)} -200 -262)`);
    for (let i = 0; i < 7; i++) byId("curt").children[i].setAttribute("transform", `translate(${f1(W * (14 * Math.sin(t * 10 + i * 0.7) + 14))} 0)`);
    for (let i = 0; i < 9; i++) { const u = (t - c.wind - i * 0.14) / 0.95, on = W > 0.02 && u > 0 && u < 1; setA(`lf${i}`, "opacity", on ? 1 : 0); if (on) setA(`lf${i}`, "transform", `translate(${f1(-420 + 860 * u)} ${f1(110 + (i * 83) % 330 + 46 * Math.sin(u * 9 + i))}) rotate(${f1(520 * u + i * 40)})`); }
    for (let i = 0; i < 4; i++) { const u = ((t - c.wind) * 1.5 + i * 0.27) % 1, on = t >= c.wind && W > 0.3; setA(`wd${i}`, "opacity", on ? f1(0.85 * Math.sin(Math.PI * u)) : 0); setA(`wd${i}`, "transform", `translate(${f1(-380 + 560 * u)} ${f1(150 + i * 96)})`); }
    /* the flowers + the tag */
    const tk = t >= c.ann - 0.05 ? Math.exp(-(t - c.ann) * 4) * fl(20) : 0; setA("tag", "transform", `rotate(${f1(6 * W * fl(14) + 7 * tk + 1.5 * fl(1.8))} ${TAG.x + 4} 420)`); setA("sbq", "transform", `rotate(${f1(3 * W * fl(13) + 0.8 * fl(1.6))} ${TAG.x} 480)`);
    poseClock("sc", 262, -300, 1100 + (t - c.burst) / 60);
    { const q = E(c.ann + 0.12, c.ann + 0.46, t, e3), ct = -Math.cos(Math.PI * q); setA("tagT", "transform", `scale(${Math.max(0.04, Math.abs(ct)).toFixed(3)} 1)`); setA("tagW", "opacity", ct > 0 ? 1 : 0); }
  }
  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => { const kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); void kA; void kB; return { x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) }; };
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const SH = {
    k0: cam(4, 300, 2.46), k0b: cam(10, 296, 2.62), kd: cam(60, 290, 2.66), kdb: cam(66, 290, 2.78), kp: cam(MX, 452, 2.3), kpb: cam(MX, 448, 2.4),
    ks: cam(22, 290, 2.36), ksb: cam(30, 288, 2.46), kl: cam(96, 236, 1.84), klb: cam(106, 238, 1.86), km: cam(-60, 296, 2.3), kmb: cam(-66, 296, 2.42), card: cam(PCARD.x, PCARD.y + 6, 4.5, 0, PCARD.Z), cardb: cam(PCARD.x, PCARD.y + 6, 4.9, 0, PCARD.Z), ke: cam(MX, 272, 3.9), keb: cam(MX, 274, 4.5),
    sB: cam(XB + 14, 250, 1.66), sBb: cam(XB + 22, 252, 1.74), sBm: cam(XB - 96, 262, 2.7), sBn: cam(XB - 112, 268, 3.2),
    sC: cam(XC + 130, 250, 1.95, 0, 1200), sCb: cam(XC + 136, 254, 2.05, 0, 1200), sW: cam(XC - 40, 440, 2.15), sWb: cam(XC - 154, 490, 2.7),
    m: cam(-404, 290, 2.2, 0, 1080), mb: cam(-404, 280, 2.7, 0, 1080), two: cam(24, 232, 2.16), twob: cam(26, 234, 2.28), tw: cam(-70, 236, 1.72), twb: cam(-66, 240, 1.8), fr: cam(-130, 296, 2.2), frb: cam(-126, 296, 2.3),
    tag: cam(TAG.x - 4, 424, 3.5, 0, 985), tagb: cam(TAG.x - 4, 432, 4.0, 0, 985), ef: cam(-206, 310, 3.9, 0, 985), efb: cam(-206, 312, 4.3, 0, 985), r3: cam(52, 150, 2.7), r3b: cam(52, 146, 2.9), r4: cam(-64, 242, 1.84), r4b: cam(-66, 250, 2.02),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.street) {
      let C0;
      if (t < c.den) C0 = mixC(SH.k0, SH.k0b, sm(0, c.den, t));
      else if (t < c.phUp) C0 = W(SH.k0b, mixC(SH.kd, SH.kdb, sm(c.den, c.phUp, t)), c.den, 0.24);
      else if (t < c.phDown) C0 = W(SH.kdb, mixC(SH.kp, SH.kpb, sm(c.phUp, c.phDown, t)), c.phUp, 0.24);
      else if (t < c.leave - 0.1) C0 = W(SH.kpb, mixC(SH.ks, SH.ksb, sm(c.phDown, c.leave, t)), c.phDown, 0.24);
      else if (t < c.slam + 0.06) C0 = W(SH.ksb, mixC(SH.kl, SH.klb, sm(c.leave, c.slam, t)), c.leave - 0.1, 0.34);
      else if (t < c.card) C0 = W(SH.klb, mixC(SH.km, SH.kmb, sm(c.slam, c.card, t)), c.slam + 0.06, 0.24);
      else if (t < c.eyes1) C0 = W(SH.kmb, mixC(SH.card, SH.cardb, sm(c.card, c.eyes1, t)), c.card, 0.26);
      else C0 = W(SH.cardb, mixC(SH.ke, SH.keb, sm(c.eyes1, c.street, t)), c.eyes1, 0.22);
      C0 = jolt(C0, t, c.slam, 1.4);
      const o = clamp((t - (c.street - 0.12)) / 0.12); return { s: "home", C: Object.assign(drift(C0, t, 0.3), { x: C0.x + 300 * o * o * o }) };
    }
    if (t < c.burst) {
      let C0; const i = 1 - clamp((t - c.street) / WH);
      if (t < c.stall) { C0 = cam(walkX(t) - 64, 296, lerp(1.86, 2.0, sm(c.street, c.stall, t))); C0.x -= 420 * i * i * i; }
      else if (t < c.door) { C0 = W(cam(walkX(c.stall) - 64, 296, 2.0), mixC(SH.sB, SH.sBb, sm(c.stall, c.pop, t)), c.stall, 0.36); C0 = mixC(C0, mixC(SH.sBm, SH.sBn, sm(c.pop + 0.3, c.door, t)), E(c.pop - 0.02, c.pop + 0.3, t)); }
      else { C0 = W(SH.sBn, mixC(SH.sC, SH.sCb, sm(c.door, c.shut, t)), c.door, 0.36); C0 = mixC(C0, mixC(SH.sW, SH.sWb, sm(c.boil, c.burst, t)), E(c.shut - 0.02, c.shut + 0.3, t)); if (t > c.boil) C0 = Object.assign({}, C0, { x: C0.x + Math.sin(t * 120) * E(c.boil, c.burst, t) }); }
      return { s: "street", C: drift(C0, t, 0.25) };
    }
    if (t < c.home2) {
      let C0;
      if (t < c.reveal) C0 = jolt(mixC(SH.m, SH.mb, E(c.burst, c.reveal, t, eo)), t, c.burst, 2, 0.4);
      else if (t < c.close) C0 = W(SH.mb, mixC(SH.two, SH.twob, sm(c.reveal, c.close, t)), c.reveal, 0.26);
      else if (t < c.back) C0 = W(SH.twob, mixC(SH.tw, SH.twb, sm(c.close, c.phIn, t)), c.close, 0.4);
      else if (t < c.ann) C0 = mixC(SH.fr, SH.frb, sm(c.back, c.ann, t));
      else if (t < c.forgot) C0 = W(SH.frb, mixC(SH.tag, SH.tagb, sm(c.ann, c.forgot, t)), c.ann, 0.3);
      else if (t < c.wise) C0 = W(SH.tagb, mixC(SH.ef, SH.efb, sm(c.forgot, c.wise, t)), c.forgot, 0.26);
      else if (t < c.mres3) C0 = W(SH.efb, mixC(SH.r3, SH.r3b, sm(c.wise, c.mres3, t)), c.wise, 0.28);
      else C0 = W(SH.r3b, mixC(SH.r4, SH.r4b, sm(c.mres3, c.home2, t)), c.mres3, 0.34);
      const o = clamp((t - (c.home2 - 0.12)) / 0.12);
      return { s: "shop", C: Object.assign(drift(C0, t, 0.3), { x: C0.x + 300 * o * o * o }) };
    }
    {
      let C0; const i = 1 - clamp((t - c.home2) / WH);
      if (t < c.who2) C0 = mixC(SH.kp, SH.kpb, sm(c.home2, c.who2, t));
      else if (t < c.lookUs) C0 = W(SH.kpb, mixC(SH.kd, SH.kdb, sm(c.who2, c.lookUs, t)), c.who2, 0.24);
      else C0 = mixC(SH.kdb, cam(HDX - 6, 280, 3.4), E(c.lookUs, c.lookUs + 0.3, t));
      C0 = Object.assign({}, C0, { x: C0.x - 420 * i * i * i });
      return { s: "home", C: drift(C0, t, 0.3) };
    }
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    homeSet(); streetSet(); shopSet();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.slam, c.slam + 0.3], [c.burst, c.reveal - 0.02], [c.eyes1 + 0.24, c.street - 0.13]];
  const POSE = { home: poseHome, street: poseStreet, shop: poseShop };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C; camNow = C0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    if (sh.s === "street") { const q = byId("mj").parentNode, v = t >= ST && t < DO ? "polygon(-9000px -9000px, 9000px -9000px, 9000px 612px, -9000px 612px)" : "none"; if (q.__cp !== v) { q.style.clipPath = v; q.__cp = v; } }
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
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0; const by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s && [c.street, c.home2].some((q) => Math.abs(t - q) < 0.04)) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES ================= */
  const HEAD = {
    hl: () => ({ Zl: 1000, x: MX, y: GY - 452 }), hr: () => ({ Zl: 1000, x: HDX, y: GY - 420 }),
    md: () => ({ Zl: 1080, x: -404, y: 620 - 440 }), mj: () => ({ Zl: 985, x: -206, y: 640 - 448 }), mi: () => ({ Zl: 1000, x: RX, y: RY - 428 * RS }), sd: () => ({ Zl: 1000, x: 0, y: TOP + SIT + 14 }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "hl", a: 0, b: c.den - 0.02, lines: ["Ko je Mirela?"] },
    { who: "hr", a: LS("d1") - 0.05, b: c.phUp + 0.04, lines: ["Koja Mirela?"], at: LS("d1") + 0.4 },
    { who: "hl", a: LS("m2") - 0.02, b: c.phDown + 0.02, lines: ["Ova što te čeka", "danas u šest."], at: c.phDown - 0.2, bot: 386 },
    { who: "hr", a: LS("d2") - 0.05, b: wT("d2", "na utakmicu") - 0.04, lines: ["Ma idem ja", "kod Damira,"], at: LS("d2") + 0.5 },
    { who: "hr", a: wT("d2", "na utakmicu") - 0.04, b: c.leave + 0.5, lines: ["na utakmicu!"], at: wT("d2", "na utakmicu") },
    { who: "hl", a: LS("m3") - 0.05, b: c.card + 0.06, lines: ["Damir je"], at: LS("m3") + 0.2 },
    { who: "up", a: c.card + 0.06, b: c.eyes1 - 0.02, lines: ["u Beču."] },
    { who: "md", a: LS("m8") - 0.04, b: c.reveal + 0.04, lines: ["Ko je Mirela?!"], at: LE("m8") },
    { who: "mi", a: LS("r1") - 0.05, b: LS("r2") - g, lines: ["Ja, dušo."], at: LS("r1") + 0.4 },
    { who: "mi", a: LS("r2") - 0.05, b: c.close + 0.06, lines: ["Zatvori vrata,", "promaja!"], at: LS("r2") + 0.7 },
    { who: "mj", a: LS("m9") - 0.05, b: LS("d4") - g, lines: ["Frizerka?!"], at: LS("m9") + 0.4 },
    { who: "sd", a: LS("d4") - 0.05, b: c.phIn + 0.02, lines: ["Zakazao sam", "preko Chaira."], at: LS("d4") + 0.3 },
    { who: "mj", a: LS("m10") - 0.05, b: LS("d5") - g, lines: ["A što si slagao?"], at: LS("m10") + 0.4 },
    { who: "sd", a: LS("d5") - 0.05, b: c.forgot - 0.12, lines: ["Godišnjica nam je."], at: LS("d5"), bot: 480 },
    { who: "mj", a: LS("m12") - 0.05, b: c.wise - 0.02, lines: ["Danas?!"], at: LS("m12") + 0.3, bot: 330 },
    { who: "mi", a: LS("r3") - 0.05, b: wT("r3", "došao") - 0.04, lines: ["Zakazao,"], at: LS("r3") + 0.5 },
    { who: "mi", a: wT("r3", "došao") - 0.04, b: c.mres3 - 0.02, lines: ["došao na vrijeme."], at: LE("r3") },
    { who: "mi", a: LS("r4") - 0.05, b: wT("r4", "takvog") - 0.05, lines: ["Takvog ne prati,"], at: LS("r4") + 0.5 },
    { who: "mi", a: wT("r4", "takvog") - 0.05, b: c.home2 - 0.1, lines: ["takvog čuvaj."], at: c.cuvaj },
    { who: "hl", a: LS("d6") - 0.05, b: c.who2 + 0.04, lines: ["Ko je Marko?"], bot: 366 },
    { who: "hr", a: LS("m11") - 0.05, b: c.logoUp - 0.06, lines: ["Koji Marko?"], at: LS("m11") + 0.3 },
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
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.mirela, "#CDBCE8"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
