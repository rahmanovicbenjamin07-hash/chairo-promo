/* lib/burek2d.js: "Burek od 9" (v1), the drawn 2.5D world in the kod-njenih style. Built from jaran-bez-reda/lib/jaran2d.js (itself
   from kod-njenih/lib/njenih2d.js): flat matte layers at depths, one multiplane camera, the people from lib/people2d.js, centred
   speech bubbles instead of mouths, the kod-njenih pigeon.
       screen = (540, 960 + oy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips):
     SHOP   Brko Barber: the window (river + bridge), the clock + the burek shelf, the chair, the bench, the door
     TOP    Tuesday 9:00: looking straight down onto the shelf: the phone (a real lib/iphone.js iPhone, #rigT) + the fresh burek
   The CALL (ma1 / k08 / ma2) = poziv's split frame: mama's kitchen panel (#callTop, drawn here) on top, the shop camera shifted
   down (C.oy = 480) below. Kenan's held phone (#rigK) and the shelf phone (#rigT) are placed here every frame.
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
  const sm01 = (x) => x * x * (3 - 2 * x);
  const backO = (x, o = 1.1) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const inW = (t, a, b) => t >= a && t < b;
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const L2 = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
  const spring = (t, t0, f = 26, d = 7) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
  const FAN = (t) => t >= c.fan0 && t < c.snap;          // the fantasy
  /* ================= drawing helpers ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const ell = (x, y, rx, ry, f, ex = "") => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const path = (d, f, ex = "") => `<path d="${d}" fill="${f}" ${ex}/>`;
  const line = (d, col, w, ex = "") => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const INK = "#141414", CREAM = "#F2EFE6", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOODD = "#5E3E26", RED = "#E8473F";
  const star5 = (r1, r2) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; d += `${i ? "L" : "M"}${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))} `; } return d + "Z"; };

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
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${i * 30} ${x} ${y})"/>`;
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };

  function view() {
    /* through the window: sky, the hills, houses with red roofs, the Miljacka, a stone bridge (no landmarks, no flags) */
    const { x0, x1, y0, y1 } = WIN, w = x1 - x0;
    let s = `<clipPath id="winC"><rect x="${x0}" y="${y0}" width="${w}" height="${y1 - y0}"/></clipPath><g clip-path="url(#winC)">`;
    s += rect(x0, y0, w, y1 - y0, "#9FD3EA", 0, 'id="wSky"') + circ(x1 - 90, y0 + 90, 40, "#FBE7B8", 'id="wSun"');
    s += path(`M${x0} ${y0 + 250} Q${x0 + 120} ${y0 + 160} ${x0 + 260} ${y0 + 220} Q${x0 + 380} ${y0 + 150} ${x1} ${y0 + 210} V${y1} H${x0}Z`, "#7FB07A");
    for (let i = 0; i < 9; i++) { const hx = x0 + 10 + i * 62, hh = 50 + (i * 37) % 40, hy = y0 + 330 - hh; s += rect(hx, hy, 52, hh + 40, ["#F3E0B2", "#F0B27A", "#E0D2B6", "#F6E7C8"][i % 4]) + path(`M${hx - 6} ${hy + 2} L${hx + 26} ${hy - 22} L${hx + 58} ${hy + 2}Z`, "#C8573B") + rect(hx + 14, hy + 16, 10, 14, "#7F9FB8") + rect(hx + 32, hy + 16, 10, 14, "#7F9FB8"); }
    s += rect(x0, y0 + 360, w, 26, "#D9CBAE") + rect(x0, y0 + 386, w, 140, "#3E9DB0") + [y0 + 420, y0 + 460, y0 + 498].map((y, i) => line(`M${x0 + 30 + i * 40} ${y} h70 M${x0 + 220 + i * 30} ${y + 12} h90 M${x0 + 400 - i * 20} ${y - 6} h60`, "#7CC4D2", 5)).join("");
    /* the stone bridge: one arch over the river */
    const bx = x0 + 300, by = y0 + 348;
    s += path(`M${bx - 200} ${by} Q${bx} ${by - 70} ${bx + 200} ${by} L${bx + 200} ${by + 180} L${bx + 150} ${by + 180} Q${bx} ${by - 6} ${bx - 150} ${by + 180} L${bx - 200} ${by + 180}Z`, "#E9DCC2") + path(`M${bx - 150} ${by + 180} Q${bx} ${by - 6} ${bx + 150} ${by + 180}`, "none", 'stroke="#CDBB98" stroke-width="8"') + line(`M${bx - 200} ${by} Q${bx} ${by - 70} ${bx + 200} ${by}`, "#CDBB98", 6);
    s += rect(x0, y0, w, y1 - y0, "#1E2A4A", 0, 'id="wNight" opacity="0"') + `<g id="wLights" opacity="0">${Array.from({ length: 14 }, (_, i) => rect(x0 + 24 + i * 37, y0 + 290 - (i * 29) % 50, 9, 11, "#FFD77A")).join("")}${circ(x1 - 110, y0 + 80, 26, "#F4F1EA")}</g>`;
    /* the glass: two reflections; the hole the jaran left (fantasy) */
    s += path(`M${x0 + 60} ${y0} l70 0 l-180 ${y1 - y0} l-70 0Z M${x0 + 330} ${y0} l34 0 l-180 ${y1 - y0} l-34 0Z`, "rgba(255,255,255,.22)", 'id="wRefl"');
    s += `<g id="wHole" opacity="0">${path(`M${WCX - 150} ${WCY - 40} L${WCX - 90} ${WCY - 150} L${WCX - 40} ${WCY - 90} L${WCX + 20} ${WCY - 190} L${WCX + 70} ${WCY - 80} L${WCX + 160} ${WCY - 120} L${WCX + 120} ${WCY + 10} L${WCX + 180} ${WCY + 110} L${WCX + 60} ${WCY + 90} L${WCX + 10} ${WCY + 200} L${WCX - 50} ${WCY + 90} L${WCX - 170} ${WCY + 130} L${WCX - 110} ${WCY + 20}Z`, "none", 'stroke="#FFFFFF" stroke-width="9" stroke-linejoin="round"')}${line(`M${WCX - 150} ${WCY - 40} L${x0} ${WCY - 120} M${WCX + 20} ${WCY - 190} L${WCX + 60} ${y0} M${WCX + 180} ${WCY + 110} L${x1} ${WCY + 170} M${WCX + 10} ${WCY + 200} L${WCX - 30} ${y1} M${WCX + 160} ${WCY - 120} L${x1} ${WCY - 200}`, "#FFFFFF", 6)}</g>`;
    s += `<g id="wKO" opacity="0">${txt(WCX, WCY + 70, 210, RED, "K.O.", `stroke="${INK}" stroke-width="16" stroke-linejoin="round" paint-order="stroke" letter-spacing="-8"`)}</g></g>`;
    /* the frame + the cross bar + the sill */
    s += `<path fill-rule="evenodd" d="M${x0 - 28} ${y0 - 28} H${x1 + 28} V${y1 + 28} H${x0 - 28}Z M${x0} ${y0} V${y1} H${x1} V${y0}Z" fill="#FBF3DF"/>` + rect(WCX - 9, y0, 18, y1 - y0, "#FBF3DF") + rect(x0, y0 + 150, w, 16, "#FBF3DF") + rect(x0 - 46, y1 + 18, w + 92, 26, WC.trim, 6);
    return s;
  }
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31";
  const chairBack = () => rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = () => rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  function lapS() { let g = ""; for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += `<rect class="lapP" x="${x0}" y="552" width="30" height="84" rx="12" fill="#2B3A55"/>` + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  function capeG() {
    const y = TOP + SIT;
    let s = `<path id="capeF" d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${CAPE.m}"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "rgba(0,0,0,.12)", 5);
    return s + `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${GOLD}"/>`;
  }
  /* the bench: back rail behind the three, the seat + their shins in front */
  const arm = (id, sl, sk = S.b, w = 28) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 7}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2, sk)}</g><g class="fg" opacity="0">${[-10, -1, 8].map((x) => rect(x - 4, -w * 0.95, 9, w * 0.8, sk, 4.5)).join("")}</g></g>`;
  const clipG = (id) => `<g id="${id}" opacity="0">${rect(-14, -16, 28, 64, "#2B3036", 10)}${rect(-4, 14, 8, 18, "#C8343B", 4)}<path d="M-16 -14 H16 L13 -30 H-13Z" fill="${CHROME}"/><path d="M-11 -30 v-7 M-5.5 -30 v-7 M0 -30 v-7 M5.5 -30 v-7 M11 -30 v-7" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/></g>`;
  const buzzL = (id) => `<g id="${id}" opacity="0" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-30 -30 q-10 14 0 28 M-44 -38 q-15 22 0 44"/><path d="M30 -30 q10 14 0 28 M44 -38 q15 22 0 44"/></g>`;
  /* ================= arms ================= */
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    if (o.flip) { nx = -nx; ny = -ny; }
    const ex = o.elbow ? o.elbow[0] : (S0[0] + H[0]) / 2 + nx * bend, ey = o.elbow ? o.elbow[1] : (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? -0.6;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(an + (o.rot || 0))})`);
    [...fg.children].forEach((e, i) => e.setAttribute("opacity", o.point ? (i === 1 ? 1 : 0) : 1));
  }
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };
  const headAt = (X, Y, st, s = 1) => [X + (st.x || 0), Y + (st.y || 0) + s * (106 - 432 - (st.bob || 0) + (st.sit || 0))];   // the head's centre
  const place = (id, P, r = 0, sc = 1) => setA(id, "transform", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${sc})`);
  const show = (id, on) => setA(id, "opacity", on ? 1 : 0);
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }

  /* ================= the people ================= */
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    mirza: { shirt: "#2A2A2E", top: "tee", acc2: "#111", hair: "buzz", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#3A4A5E", browC: "#1b1512", belt: false },
    senad: { shirt: "#6A4C9C", top: "coat", acc2: "#F2EFE6", hair: "side", hairC: "#6B3F22", glasses: 1, skin: S.a, pants: "#2B2B33", browC: "#6B3F22", belt: false },
    adnan: { shirt: "#D8453B", top: "tee", hair: "fade", hairC: "#1b1512", skin: S.d, pants: "#2B3A55", browC: "#1b1512", belt: false },
    dino: { shirt: "#3C6E9E", top: "tee", hair: "curly", hairC: "#3A2418", skin: S.a, pants: "#2B2B33", browC: "#3A2418", belt: false },
    tarik: { shirt: "#2E7A55", top: "tee", hair: "short", hairC: "#4A2E1C", beard: true, beardC: "#4A2E1C", skin: S.b, pants: "#2B2B33", browC: "#4A2E1C", belt: false },
    haris: { shirt: "#8A5A3C", top: "tee", hair: "side", hairC: "#1b1512", skin: S.c, pants: "#2B2B33", browC: "#1b1512", belt: false },
    emir: { shirt: "#F2EFE6", top: "tee", hair: "buzz", hairC: "#2A1D15", skin: S.a, pants: "#2B3A55", browC: "#2A1D15", belt: false },
    jasmin: { shirt: "#E07B39", top: "tee", hair: "bald", hairC: "#2A1D15", beard: true, beardC: "#2A1D15", skin: S.b, pants: "#3A4A5E", browC: "#2A1D15", belt: false },
    mama: { shirt: "#B85C6E", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#6B5A4E", skin: S.a, pants: "#4A4A55", browC: "#5A4A40", belt: false },
  };
  /* one cape colour per client (navy Mirza · red 11:00 · teal 13:00 · purple 15:00 · green 17:00 · mustard Tuesday) */
  const CAPE = { m: "#2B3A66", a: "#C8343B", d: "#1F8A8A", t: "#6A3FA0", h: "#3E9B4F", e: "#E0A93B" };
  const CLIENTS = [["cM", "mirza", "m"], ["cA", "adnan", "a"], ["cD", "dino", "d"], ["cT", "tarik", "t"], ["cH", "haris", "h"], ["cE", "emir", "e"]];

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const GY = 600, KX = 60, KW = -230;                    // Kenan: by the shelf / at the chair (cutting, right of it)
  const CX = -420, DY = 640, SIT = 70, TOP = DY - 432;   // the chair, in front of the window
  const SX = 170, SY = 620, SITB = 58;                    // Senad on the bench (Z 1100)
  /* v2: the queue on the bench (Z 1100, two seats left of Senad's spot): who waits there, per time-lapse shot. Each is one figure
     (P2.el at x 0) moved to his seat; the seated figures have no legs, their shins are drawn in front of the bench (benchFront) */
  const SEAT = [-10, 125], SEN0 = 330;                    // SEN0 = where Senad comes in (in front of the door, bench shot)
  const QUEUE = () => [["bD", "dino", [[c.lap1, c.next, 0]]], ["bT", "tarik", [[c.lap1, c.lap2, 1], [c.lap2, c.lap3, 0]]],
    ["bH", "haris", [[c.lap2, c.lap3, 1], [c.lap3, c.lap4, 0]]], ["bJ", "jasmin", [[c.lap3, c.lap4, 1], [c.lap4, c.ring, 0]]]];
  const seatOf = (t, spans) => { for (const [a, b, k] of spans) if (t >= a && t < b) return k; return -1; };
  const WIN = { x0: -690, x1: -150, y0: -290, y1: 300 }, WCX = (WIN.x0 + WIN.x1) / 2, WCY = (WIN.y0 + WIN.y1) / 2;
  const CLK = { x: 75, y: -70, r: 62 }, DOOR = { x0: 300, x1: 520, y0: -380 };
  const SH0 = { x0: -40, x1: 210, y: 230 }, BU = [80, 230];        // the shelf (wall, Z 1500) + where the burek sits on it
  const WC = { wall: "#F6DDB0", st: "rgba(255,255,255,.2)", wain: "#2F7F78", wainL: "#3A8E86", trim: "#C99A44" };

  /* the burek in its paper (origin = bottom centre): the open white bag, the golden coil, the grey "cold" film, the bite */
  const burekG = (id, o = {}) => `<g id="${id}" opacity="0">
    ${path("M-62 0 L-56 -58 L-40 -50 L-26 -62 L-8 -50 L10 -63 L28 -50 L44 -61 L56 -52 L62 0Z", "#F7F2E6")}
    <g id="${id}d">${ell(0, -54, 50, 30, "#E3A857")}${line("M-36 -58 Q0 -86 36 -58 M-22 -54 Q0 -72 22 -54 M-8 -52 Q2 -60 10 -52", "#C07A35", 5)}${ell(-14, -68, 16, 6, "rgba(255,255,255,.35)")}</g>
    <g id="${id}k" opacity="0">${circ(-26, -70, 16, "#F3E1B5")}${circ(-10, -78, 14, "#F3E1B5")}${circ(-24, -66, 7, "#B86B3A")}</g>
    ${path("M-62 0 L-58 -40 Q-30 -30 0 -36 Q30 -30 58 -40 L62 0Z", "#FBF8F0")}${line("M-20 -30 L-24 0 M22 -30 L26 0", "rgba(0,0,0,.08)", 4)}
    <g id="${id}g" opacity="0">${ell(0, -54, 50, 30, "#9AA0A0")}${path("M-58 -40 Q-30 -30 0 -36 Q30 -30 58 -40 L62 0 L-62 0Z", "#D9D6CE")}</g>
    <g id="${id}s">${[-22, 0, 22].map((x, i) => `<path id="${id}s${i}" d="M${x} -92 q-10 -16 0 -32 q10 -16 0 -32" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>`).join("")}</g></g>`;
  const flyG = (id) => `<g id="${id}" opacity="0"><g class="wg">${ell(-6, -12, 11, 6, "rgba(190,225,240,.85)", 'transform="rotate(-30 -6 -12)"')}${ell(6, -12, 11, 6, "rgba(190,225,240,.85)", 'transform="rotate(30 6 -12)"')}</g>${ell(0, 0, 11, 9, "#2B2B33")}${circ(0, -9, 7, "#2B2B33")}${circ(-4, -11, 3, "#C8343B")}${circ(4, -11, 3, "#C8343B")}<g class="hn">${line("M-4 -2 L-10 4 M4 -2 L10 4", "#2B2B33", 2.5)}</g>${line("M-6 7 L-9 13 M6 7 L9 13", "#2B2B33", 2.5)}</g>`;
  /* kod-njenih's pigeon (njenih2d.js pigeonG), faces right; + the burek in its beak (pgB) */
  const pigeonG = () => `<g id="pigeon" opacity="0"><g id="pgW2">${path("M2 -18 Q34 -66 66 -70 Q52 -36 26 -8Z", "#7E8B96")}</g>${path("M-52 -8 Q-74 -4 -86 8 L-50 10Z", "#6E7B86")}${path("M-58 -2 Q-30 -34 8 -30 Q30 -52 44 -44 Q62 -38 56 -20 Q48 18 4 24 Q-40 24 -58 -2Z", "#93A0AB")}<g id="pgH">${path("M26 -34 Q34 -14 52 -14 Q60 -30 50 -40 Q36 -50 26 -34Z", "#5F8F86")}${path("M57 -33 L74 -27 L57 -23Z", "#E29A3B")}${circ(48, -33, 4.6, "#D8573F")}${circ(48.5, -33, 2.2, INK)}<g id="pgBw" transform="translate(96 -2) scale(0.62)">${burekG("pgB")}</g></g>${line("M-6 22 v10 M8 22 v10", "#D8573F", 5)}<g id="pgW1">${path("M-6 -14 Q-40 -62 -76 -60 Q-58 -20 -22 0Z", "#B4BFC8")}</g><g id="pgF">${path("M-44 -6 Q-12 -26 14 -14 Q4 12 -34 10Z", "#B4BFC8")}${line("M-34 2 Q-16 -4 -2 -2", "#7E8B96", 4)}</g></g>`;
  const featherG = () => `<g id="feather" opacity="0" transform="translate(${BU[0] + 10} ${BU[1] - 6}) rotate(-12)">${path("M-34 0 Q-6 -16 30 -4 Q-4 10 -34 0Z", "#B4BFC8")}${line("M-38 1 L30 -4", "#7E8B96", 3)}</g>`;

  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4600, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3330, WC.st);
    s += rect(-4200, 330, 8400, 1400, WC.wain) + rect(-4200, 316, 8400, 22, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 370, 252, 420, WC.wainL, 10);
    s += view() + clockG("sc", CLK.x, CLK.y, CLK.r);
    /* the shelf (brackets + plank) with two bottles; the burek, the feather and the phone on it are posed */
    s += rect(SH0.x0 + 20, SH0.y, 14, 40, WOODD, 4) + rect(SH0.x1 - 34, SH0.y, 14, 40, WOODD, 4) + rect(SH0.x0, SH0.y, SH0.x1 - SH0.x0, 20, "#8A5A34", 6);
    s += rect(176, SH0.y - 64, 24, 64, "#2E7A78", 8) + rect(182, SH0.y - 76, 12, 14, INK, 3);
    s += `<g id="shPh" opacity="0">${rect(110, SH0.y - 9, 56, 9, "#1C1C1E", 4)}</g>`;
    s += burekG("bShelf") + featherG();
    /* the price board, right of the door (prices in KM) */
    s += rect(600, -350, 300, 268, INK, 16) + rect(614, -336, 272, 240, "#FBF8F0", 8) + txt(750, -282, 50, INK, "BRKO", 'letter-spacing="2"');
    [["Šišanje", "10 KM"], ["Fade", "15 KM"], ["Brada", "7 KM"]].forEach(([a, b], i) => { s += `<text x="632" y="${-232 + i * 48}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="${INK}">${a}</text><text x="868" y="${-232 + i * 48}" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="${INK}" text-anchor="end">${b}</text>`; });
    /* the door: the frame here, the leaf is posed */
    const { x0, x1, y0 } = DOOR;
    s += `<path fill-rule="evenodd" d="M${x0 - 26} ${y0 - 26} H${x1 + 26} V700 H${x0 - 26}Z M${x0} ${y0} V700 H${x1} V${y0}Z" fill="#FBF3DF"/>` + rect(x0, y0, x1 - x0, 1100, "#9FC9A0") + rect(x0, 300, x1 - x0, 800, "#C9C2B4");
    s += `<g id="door">${rect(x0, y0, x1 - x0, 1100, "#2F6F8F", 4)}${rect(x0 + 24, y0 + 24, x1 - x0 - 48, 360, "#BFE0EA", 8)}${path(`M${x0 + 60} ${y0 + 24} l40 0 l-90 360 l-0 0Z`, "rgba(255,255,255,.3)")}${rect(x0 + 40, y0 + 120, x1 - x0 - 80, 64, "#2F7A55", 10)}${txt((x0 + x1) / 2, y0 + 161, 23, CREAM, "OTVORENO", 'letter-spacing="0.5"')}${rect(x0 + 20, y0 + 470, 40, 14, GOLD, 7)}</g>`;
    return s;
  }
  /* the fantasy: the walls go warm (sun rays, gold) */
  function glow() {
    let s = rect(-4200, -3000, 8400, 4600, "#F7B24A");
    for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; s += path(`M60 0 L${f1(60 + 5000 * Math.cos(a))} ${f1(5000 * Math.sin(a))} L${f1(60 + 5000 * Math.cos(a + 0.13))} ${f1(5000 * Math.sin(a + 0.13))}Z`, "#FBD27A"); }
    s += circ(60, 0, 380, "#FFE7A8") + circ(60, 0, 250, "#FFF3CF");
    /* v3: the scene transforms in place: the glow opens as a circle out of Kenan (glowCc), a bright rim on its edge (glowR) */
    return `<clipPath id="glowC"><circle id="glowCc" cx="0" cy="0" r="0"/></clipPath><g clip-path="url(#glowC)">${s}</g><circle id="glowR" cx="0" cy="0" r="0" fill="none" stroke="#FFF3CF" stroke-width="36" opacity="0"/>`;
  }
  const benchBack = () => rect(-90, 400, 440, 90, "#A0643A", 16) + rect(-80, 410, 420, 14, "rgba(255,255,255,.14)", 7);
  function benchFront() {
    let s = rect(-100, 520, 460, 40, "#B8743F", 12) + rect(-100, 548, 460, 14, "#8A5530", 6) + rect(-80, 560, 26, 70, "#6E4328", 6) + rect(306, 560, 26, 70, "#6E4328", 6);
    const shins = (id, X, pc) => `<g id="${id}" opacity="0">${[-1, 1].map((sx) => { const x0 = X + (sx < 0 ? -36 : 6); return `<g class="pn" fill="${pc}">${rect(x0, 534, 30, 82, "inherit", 12)}${ell(x0 + 15, 540, 17, 12, "inherit")}</g>` + ell(x0 + 15 + sx * 4, 618, 21, 10, "#1c1c1c"); }).join("")}</g>`;
    return s + shins("senLegs", SX, LOOK.senad.pants) + SEAT.map((X, i) => shins(`bl${i}`, X, "#2B2B33")).join("");
  }
  /* Senad's sandwich (origin = its centre): a long roll, the filling, the white paper wrap (pw = how far it is folded back) */
  const sandG = () => `<g id="sand" opacity="0">${rect(-78, -20, 156, 40, "#E2A45A", 18)}${rect(-72, -4, 144, 10, "#7BB662", 5)}${rect(-70, 4, 140, 7, "#E8473F", 3)}${rect(-68, -14, 136, 8, "#F2D06B", 4)}${line("M-50 -16 l10 -2 M-10 -17 l10 -2 M30 -16 l10 -2", "#C8843E", 3)}<g id="sandP">${rect(-86, -26, 120, 52, "#FBF8F0", 8)}${line("M-60 -26 L-50 26 M-20 -26 L-14 26", "rgba(0,0,0,.08)", 3)}</g></g>`;
  /* the fantasy cheeks: two huge round cheeks + the paper corner hanging out of the mouth */
  const cheeksG = () => `<g id="cheeks" opacity="0">${circ(-44, 0, 42, S.b)}${circ(44, 0, 42, S.b)}${circ(-44, 6, 16, "rgba(232,120,110,.35)")}${circ(44, 6, 16, "rgba(232,120,110,.35)")}${ell(0, 0, 26, 34, S.b)}<g id="cheekO">${ell(0, 18, 20, 9, "#7A3B2A")}</g><g id="chewM" opacity="0">${line("M-24 14 Q0 26 24 14", "#4a1f1a", 11)}</g><g id="paperC">${path("M-6 18 L24 30 L10 58 L-10 40Z", "#FBF8F0", `stroke="rgba(0,0,0,.12)" stroke-width="2"`)}${line("M4 28 L0 46", "rgba(0,0,0,.1)", 2)}</g></g>`;
  const growlG = () => `<g id="growl" opacity="0" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-70 -20 q-12 10 0 20 q12 10 0 20 M-90 -30 q-14 15 0 30 q14 15 0 30"/><path d="M70 -20 q12 10 0 20 q-12 10 0 20 M90 -30 q14 15 0 30 q-14 15 0 30"/></g>`;

  function shopSet() {
    const front = arm("kL", LOOK.kenan.shirt) + arm("kR", LOOK.kenan.shirt) + clipG("clip") + buzzL("buzz") + burekG("bHand") + cheeksG() + growlG();
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4600, shopWall()) },
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4600, glow()), on: FAN },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      /* v3: the pigeon (+ flies) layer sits AFTER the floor, so it walks ON the floor, not under it */
      /* v4: the flies and the pigeon are two layers (same depth, same order), so the pigeon's layer can be clipped to the doorway */
      { Z: 1480, html: svgAt(-2000, -1200, 4000, 2600, flyG("fly1") + flyG("fly2")) },
      { Z: 1480, zf: (t) => (t >= c.pigBack - 0.01 ? 1150 : 1480), html: svgAt(-2000, -1200, 4000, 2600, pigeonG()) },
      { Z: 1100, html: svgAt(-200, 300, 700, 400, benchBack()) },
      { Z: 1100, html: QUEUE().map(([id, lk]) => P2.el(id, LOOK[lk], 0, SY)).join(""), on: (t) => t >= c.lap1 && t < c.ring },
      /* v2: Senad is nowhere before he walks in through the door (k09): seated from c.senSit, walking (front layer) before that */
      { Z: 1100, html: P2.el("sen", LOOK.senad, SX, SY), on: (t) => t >= c.senSit && t < c.morn },
      { Z: 1100, html: svgAt(-200, 300, 700, 400, benchFront()) },
      { Z: 1100, html: P2.el("dW", LOOK.dino, 0, SY) + P2.el("senW", LOOK.senad, SX, SY), on: (t) => inW(t, c.next, c.lap2) || inW(t, c.senIn, c.senSit) },
      { Z: 1100, html: svgAt(-400, -200, 1000, 900, arm("sL", LOOK.senad.shirt, S.a, 27) + arm("sR", LOOK.senad.shirt, S.a, 27) + sandG()), on: (t) => t >= c.senIn && t < c.morn },
      /* v3: Mirza comes in THROUGH the door: his layer starts in the doorway (Z 1495, clipped to the open part of the door) and
         walks forward to Z 1000 (mirZ); nothing of him exists before the door opens */
      { Z: 1000, zf: (t) => mirZ(t), html: P2.el("mir", LOOK.mirza, 400, GY), on: (t) => t >= c.door && t < c.k02 },
      { Z: 1000, html: svgAt(CX - 400, 100, 800, 700, `<g transform="translate(${CX} 0)">${chairBack()}</g>`) },
      { Z: 1000, html: CLIENTS.map(([id, lk]) => P2.el(id, LOOK[lk], CX, DY)).join("") },
      { Z: 1000, html: svgAt(CX - 400, 100, 800, 700, `<g transform="translate(${CX} 0)">${chairFront()}<g id="chairCl">${lapS()}<g id="capeW">${capeG()}</g></g></g>`) },
      /* v2: the red-cape client gets up and walks out (behind Kenan) */
      { Z: 1000, html: P2.el("aW", LOOK.adnan, CX, DY), on: (t) => inW(t, c.up, c.up + 0.95) },
      { Z: 1000, html: P2.el("ken", LOOK.kenan, KX, GY) },
      { Z: 1000, html: svgAt(-900, -300, 1800, 1100, front) },
    ]);
  }

  /* ---------------------------------------------------------------- TOP (straight down onto the shelf) ---------------------------------------------------------------- */
  function topSet() {
    let s = rect(-3000, -3000, 6000, 6000, "#B98352");
    for (let x = -3000; x < 3000; x += 210) s += rect(x, -3000, 6, 6000, "rgba(90,50,20,.25)") + line(`M${x + 60} -3000 Q${x + 90} 0 ${x + 50} 3000 M${x + 140} -3000 Q${x + 120} 0 ${x + 150} 3000`, "rgba(90,50,20,.12)", 4);
    /* the fresh burek in its paper (from above: the coil) */
    s += `<g transform="translate(-330 -500) rotate(-8)">${rect(-170, -170, 340, 340, "#FBF8F0", 10)}${circ(0, 0, 130, "#E3A857")}${path("M0 0 m-10 0 a10 10 0 1 1 20 0 a30 30 0 1 1 -60 0 a50 50 0 1 1 100 0 a70 70 0 1 1 -140 0 a90 90 0 1 1 180 0 a110 110 0 1 1 -220 0", "none", 'stroke="#C07A35" stroke-width="9"')}</g>`;
    s += rect(330, -620, 70, 220, "#2E7A78", 30) + circ(365, -510, 30, INK);
    makeSet("top", [{ Z: 1000, html: svgAt(-3000, -3000, 6000, 6000, s) }]);
  }

  /* ================= the phones (world units; the iPhone is 390 × 844 pt) ================= */
  const PHW = 140, PK = PHW / 390;
  /* v2: 18:00, the phone rings in his hands (mama calling) until the split frame opens; then it is at his ear (people2d armEar) */
  const phUp = (t) => (inW(t, c.ring - 0.05, c.split + 0.04) ? E(c.ring - 0.05, c.ring + 0.16, t, eo) * (1 - E(c.split - 0.1, c.split + 0.04, t, ei)) : 0);
  const phPos = (t) => { const u = phUp(t), rng = t < c.split ? 2.5 * Math.sin(t * 70) * (Math.floor((t - c.ring) / 0.5) % 2 ? 0 : 1) : 0; return [KC + 4 * Math.sin(t * 1.3) + rng, 492 + 420 * (1 - u) + 2.5 * Math.sin(t * 1.9)]; };
  const ptW = (P, px, py) => [P[0] + (px - 195) * PK, P[1] + (py - 422) * PK];
  const TOPPH = [40, 40];   // the phone on the shelf (TOP set, 1 world unit = 1 pt)

  /* ================= who is where (pure functions of t) ================= */
  /* v3: Mirza's entrance: the door opens once (no bounce), he steps out of the doorway (Z 1495) to his spot (Z 1000), the door
     closes behind him. mirU = 0 in the doorway → 1 at his spot; the feet stay on the floor (world y 650 at the door → GY) */
  const mirU = (t) => E(c.door + 0.12, c.door + 0.95, t, sm01);
  const mirZ = (t) => lerp(1495, 1000, mirU(t));
  const mirYf = (t) => lerp(650, GY, mirU(t));
  const doorSw0 = (t) => (inW(t, c.door, c.k02) ? 0.85 * E(c.door, c.door + 0.3, t, eo) * (1 - E(c.door + 1.0, c.door + 1.35, t, e3)) : 0);
  const KC = -60;   // Kenan on the call: left of the shelf, so the empty shelf (one feather) reads next to his head
  const kenX = (t) => (inW(t, c.lap1, c.ring) || inW(t, c.bench, c.k11) ? KW : inW(t, c.ring, c.bench) ? KC : KX);
  const clientAt = (t) => (inW(t, c.k02, c.lap1) ? 0 : inW(t, c.lap1, c.up) ? 1 : inW(t, c.lap2, c.lap3) ? 2 : inW(t, c.lap3, c.lap4) ? 3 : inW(t, c.lap4, c.ring) ? 4 : inW(t, c.morn, c.k11) ? 5 : -1);
  /* v2: the next guy (b01): up from seat 0 on c.next, the hand up on his line, a step towards the chair at the end of it */
  const dinoX = (t) => SEAT[0] - 70 * E(c.dWalk, c.lap2 + 0.1, t, lin);
  /* the clock: it spins forward with every time jump (9:00 → 11 → 13 → 15 → 17 → 18 → Tuesday 9:00) */
  const JUMPS = () => [[c.lap1, 660], [c.lap2, 780], [c.lap3, 900], [c.lap4, 1020], [c.ring, 1080], [c.morn, 1980]];
  function clockAt(t) {
    let m = 540 + t / 6, prev = 540 + t / 6;
    for (const [a, v] of JUMPS()) { if (t < a) break; const from = prev; m = lerp(from, v, E(a, a + 0.45, t)) + Math.max(0, t - a - 0.45) / 6; prev = v + Math.max(0, t - a) / 6; }
    return m;
  }
  /* the burek on the shelf: on from the shelf put until the pigeon takes it; the fresh one on Tuesday until Kenan picks it up */
  const shelfBurek = (t) => inW(t, c.shelfPut, c.grab) || inW(t, c.morn, c.k11);
  /* the pigeon: in by the door (k06) → onto the shelf → the burek in its beak → out by the door; back in the doorway (k12) */
  /* v4: it comes in THROUGH the door: from c.pigIn − 0.3 it stands in the doorway (feet on the threshold, its layer clipped to the
     open part of the door, so the opening leaf reveals it), walks out of it from c.pigIn − 0.1 onto the floor to PG.walk; the rest as v3 */
  const PG = { door: [432, 550], walk: [340, 600], shelf: [168, SH0.y], back: [440, 522] };
  const pigT0 = () => c.pigIn - 0.3, pigW0 = () => c.pigIn - 0.1, pigTf = () => c.pigIn + 0.5;
  const pigU = (t) => E(pigW0(), pigTf(), t, lin);
  const doorSwP = (t) => (inW(t, pigT0(), c.lap4 + 1.6) ? 0.95 * E(pigT0(), c.pigIn, t, eo) * (1 - E(pigTf(), pigTf() + 0.35, t, e3)) : 0);
  function pigeonAt(t) {
    const tf = pigTf();                                               // takes off
    if (t < pigT0()) return null;
    if (t < tf) { const u = pigU(t); return { p: L2(PG.door, PG.walk, u), dir: -1, fly: 0, hop: Math.abs(Math.sin(u * Math.PI * 3)) * 10 }; }
    if (t < c.pigLand) { const u = E(tf, c.pigLand, t, e3); const P = L2(PG.walk, PG.shelf, u); return { p: [P[0], P[1] - 220 * Math.sin(Math.PI * u)], dir: -1, fly: 1 }; }
    if (t < c.pigOut) return { p: PG.shelf, dir: -1, fly: 0, look: t >= c.pigEye, grab: t >= c.grab, peck: E(c.grab - 0.12, c.grab, t) * (1 - E(c.grab, c.grab + 0.12, t)) };
    const tx = c.pigOut + 0.62;
    if (t < tx) { const u = E(c.pigOut, tx, t, lin); const P = L2(PG.shelf, [DOOR.x1 + 140, 560], u); return { p: [P[0], P[1] - 160 * Math.sin(Math.PI * u)], dir: 1, fly: 1, grab: 1 }; }
    if (t < c.pigBack) return null;
    const u = E(c.pigBack, c.pigBack + 0.35, t, eo);
    return { p: L2([700, 522], PG.back, u), dir: -1, fly: u < 1 ? 1 : 0, hop: 0, back: 1 };
  }

  /* ================= SHOP: one frame ================= */
  function poseShop(t) {
    const fan = FAN(t), kx = kenX(t);
    /* ---- clock, window (day → dusk at 17 → dark at 18 → Tuesday morning), door ---- */
    poseClock("sc", CLK.x, CLK.y, clockAt(t));
    setA("senLegs", "opacity", inW(t, c.senSit, c.morn) ? 1 : 0);
    const night = inW(t, c.ring, c.morn) ? 1 : inW(t, c.lap4, c.ring) ? 0.4 : 0;
    setA("wSky", "fill", night >= 0.4 && night < 1 ? "#F0B27A" : "#9FD3EA"); setA("wNight", "opacity", night >= 1 ? 0.8 : 0);
    setA("wLights", "opacity", night >= 1 ? 1 : 0); setA("wSun", "opacity", night > 0.2 ? 0 : 1); setA("wHole", "opacity", 0); setA("wKO", "opacity", 0);
    { const sw = doorSw0(t) + doorSwP(t)
        + (inW(t, c.pigOut + 0.3, c.ring) ? 0.45 * E(c.pigOut + 0.3, c.pigOut + 0.5, t) : 0) + (inW(t, c.senIn - 0.2, c.senIn + 1.8) ? 0.55 * Math.abs(Math.sin((t - c.senIn + 0.2) * 5)) * Math.exp(-(t - c.senIn + 0.2) * 1.6) : 0) + (t >= c.pigBack - 0.25 ? 0.5 * Math.abs(Math.sin((t - c.pigBack + 0.25) * 5)) * Math.exp(-(t - c.pigBack + 0.25) * 1.4) : 0);
      setA("door", "transform", `translate(${DOOR.x1} 0) scale(${f1(1 - sw)} 1) translate(${-DOOR.x1} 0)`); }

    /* v3: the fantasy wash opens out of Kenan's head (camera held, so this is the only change of picture) */
    if (fan) {
      const C = shot(t).C, kr = (1500 - C.z) / (1000 - C.z), gx = f1(C.x + kr * (KW - C.x)), gy = f1(C.y + kr * (GY - 432 + 106 - C.y));
      const g = E(c.fan0, c.fan0 + 0.34, t, eo), r = f1(1800 * g);
      setA("glowCc", "cx", gx); setA("glowCc", "cy", gy); setA("glowCc", "r", r);
      setA("glowR", "cx", gx); setA("glowR", "cy", gy); setA("glowR", "r", r); setA("glowR", "opacity", f1(0.9 * (1 - E(c.fan0 + 0.2, c.fan0 + 0.36, t, lin))));
    }
    /* ---- the shelf: the burek (steam → cold → grey), the flies, the feather, the phone (Tuesday) ---- */
    const sb = shelfBurek(t), fresh = t >= c.morn;
    show("bShelf", sb); place("bShelf", BU, 0, 1);
    const cold = fresh ? 0 : E(c.cold - 0.2, c.cold + 0.4, t, lin), grey = fresh ? 0 : E(c.lap2, c.lap4 + 0.5, t, lin);
    setA("bShelfs", "opacity", f1(1 - cold)); setA("bShelfg", "opacity", f1(0.15 + 0.5 * grey) * (cold > 0.5 ? 1 : 0));
    [0, 1, 2].forEach((i) => { const u = ((t * 0.9 + i / 3) % 1); setA(`bShelfs${i}`, "transform", `translate(0 ${f1(-30 * u)})`); setA(`bShelfs${i}`, "opacity", f1(0.85 * Math.sin(Math.PI * u))); });
    show("feather", inW(t, c.pigOut, c.morn)); show("shPh", t >= c.morn);
    const flyOn = (t0, end) => t >= t0 - 0.4 && t < end;
    [[c.fly1, [BU[0] - 14, BU[1] - 82], -1], [c.fly2, [BU[0] + 18, BU[1] - 80], 1]].forEach(([t0, P, sd], i) => {
      const id = `fly${i + 1}`, on = flyOn(t0, c.grab); show(id, on); if (!on) return;
      const u = E(t0 - 0.4, t0, t, eo), from = [P[0] + 260 * sd * -1, P[1] - 200];
      let p = L2(from, P, u); p = [p[0] + (u < 1 ? 14 * Math.sin(t * 40) : 0), p[1] + (u < 1 ? 10 * Math.cos(t * 33) : 0)];
      const bump = i === 0 ? 1 : -1, bk = inW(t, c.bump, c.bump + 0.35) ? Math.sin(Math.PI * E(c.bump, c.bump + 0.35, t, lin)) : 0;
      p[0] += bump * 7 * bk;
      place(id, p, (u < 1 ? 20 * Math.sin(t * 30) : 0) + bump * 12 * bk, 1.9);
      const g = byId(id); g.querySelector(".wg").setAttribute("transform", u < 1 ? `scale(1 ${f1(0.4 + 0.6 * Math.abs(Math.sin(t * 60)))})` : "");
      g.querySelector(".hn").setAttribute("transform", u >= 1 ? `translate(${f1(2 * Math.sin(t * 30))} 0)` : "");
    });

    /* ---- the pigeon ---- */
    const pg = pigeonAt(t); setA("pigeon", "opacity", pg ? 1 : 0);
    if (pg) {
      const up = pg.back && t >= c.offend ? E(c.offend, c.offend + 0.15, t) : 0;
      setA("pigeon", "transform", `translate(${f1(pg.p[0])} ${f1(pg.p[1] - 32 * 0.95 - (pg.hop || 0))}) scale(${f1(pg.dir * 0.95)} ${f1(0.95 * (1 + 0.1 * up))}) rotate(${f1(pg.fly ? -10 : 2 * Math.sin(t * 5) - 8 * (pg.peck || 0) - 10 * up)})`);
      const wv = Math.sin(t * 46); setA("pgW1", "opacity", pg.fly ? 1 : 0); setA("pgW2", "opacity", pg.fly ? 1 : 0); setA("pgF", "opacity", pg.fly ? 0 : 1);
      setA("pgW1", "transform", `rotate(${f1(28 * wv)} -6 -12)`); setA("pgW2", "transform", `rotate(${f1(-28 * wv)} 4 -16)`);
      setA("pgH", "transform", `rotate(${f1(pg.look ? -6 + 3 * Math.sin(t * 3) : pg.peck ? 26 * pg.peck : -14 * up)} 40 -30)`);
      setA("pgB", "opacity", pg.grab ? 1 : 0); setA("pgBs", "opacity", 0); setA("pgBg", "opacity", 0.6);
    }
    /* v4: while the pigeon is in the doorway its layer is clipped to the open part of the door (frame + leaf hide the rest);
       the clip opens up as it walks out in front of the door plane */
    { const ly = byId("pigeon").closest(".layer"), q = E(0.2, 0.6, pigU(t), lin);
      let cp = "none";
      if (inW(t, pigT0(), pigTf()) && q < 1) {
        const C = shot(t).C, kr = (1480 - C.z) / (1500 - C.z), mx = (x) => C.x + kr * (x - C.x), my = (y) => C.y + kr * (y - C.y);
        const sw = doorSwP(t), xl = DOOR.x0 - 900 * q, xr = DOOR.x1 - f1(1 - sw) * (DOOR.x1 - DOOR.x0) + 900 * q, yt = DOOR.y0 - 900 * q;
        cp = `polygon(${f1(mx(xl))}px ${f1(my(yt))}px, ${f1(mx(xr))}px ${f1(my(yt))}px, ${f1(mx(xr))}px 3000px, ${f1(mx(xl))}px 3000px)`;
      }
      if (ly.__cp !== cp) { ly.style.clipPath = cp; ly.__cp = cp; } }

    /* ---- the chair: who sits in it (a cape colour per client); the navy cape snaps on Mirza on "Pet" ---- */
    const ci = clientAt(t);
    CLIENTS.forEach(([id], i) => { if (i !== ci) P2.pose(byId(id), { on: false }); });
    setA("chairCl", "opacity", ci >= 0 ? 1 : 0);
    if (ci >= 0) {
      const [id, , cp] = CLIENTS[ci]; setA("capeF", "fill", CAPE[cp]);
      const sn = ci === 0 ? E(c.capeOn, c.capeOn + 0.14, t, eo) : 1, y = TOP + SIT + 170;
      setA("capeW", "opacity", sn > 0.02 ? 1 : 0); setA("capeW", "transform", `translate(0 ${y}) scale(${f1(0.9 + 0.1 * sn)} ${f1(Math.max(0.05, sn))}) translate(0 ${-y})`);
      const frz = inW(t, c.pigIn, c.ring);
      P2.pose(byId(id), { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: frz && t >= c.kfrz ? "surprised" : ci === 0 && t < c.capeOn ? "flat" : "smile", look: frz ? 6 : 2, lookY: frz ? -4 : -2, head: 1.2 * Math.sin(t * 1.4), bob: 1 * Math.sin(t * 2), blink: blink(t, 1.7 + ci) });
    }

    /* ---- v2: the queue on the bench (waiting, looking over at the chair); the shins in front of the bench ---- */
    if (inW(t, c.lap1, c.ring)) {
      const occ = [null, null];
      QUEUE().forEach(([id, lk, spans], i) => { const k = seatOf(t, spans); if (k < 0) { P2.pose(byId(id), { on: false }); return; } occ[k] = lk;
        P2.pose(byId(id), { x: SEAT[k], sit: SITB, noLegs: 1, mood: inW(t, c.next, c.lap2) ? "surprised" : i % 2 ? "bored" : "flat", look: inW(t, c.next, c.lap2) && k === 1 ? -6 : -5, lookY: 1, head: 1.4 * Math.sin(t * 1.2 + i), bob: 1 * Math.sin(t * 2 + i), blink: blink(t, 0.4 + i) }); });
      occ.forEach((lk, k) => { setA(`bl${k}`, "opacity", lk ? 1 : 0); if (lk) byId(`bl${k}`).querySelectorAll(".pn").forEach((g) => g.getAttribute("fill") !== LOOK[lk].pants && g.setAttribute("fill", LOOK[lk].pants)); });
    } else { setA("bl0", "opacity", 0); setA("bl1", "opacity", 0); }
    /* the red-cape client: up from the chair, out to the right (behind Kenan), the feet back on Kenan's floor line */
    if (inW(t, c.up, c.up + 0.95)) {
      const st = E(c.up, c.up + 0.1, t, eo), w = E(c.up + 0.08, c.up + 0.9, t, lin), sw = w > 0 && w < 1 ? Math.sin(t * 24) : 0;
      P2.pose(byId("aW"), { x: 1000 * w, y: -40 * st, sit: SIT * (1 - st), noLegs: 0, mood: "smile", look: 6, lookY: 0, legL: 22 * sw, legR: -22 * sw, bob: 4 * Math.abs(sw), head: 2 * sw });
    }
    /* the next guy: up the moment the chair is free, his hand up on "Eh, ja sam sljedeći", a step to the chair */
    if (inW(t, c.next, c.lap2)) {
      const st = E(c.next, c.next + 0.14, t), hand = E(c.next + 0.08, c.next + 0.26, t, eo) * (1 - E(c.dWalk, c.dWalk + 0.18, t)), w = E(c.dWalk, c.lap2 + 0.1, t, lin), sw = w > 0 && w < 1 ? Math.sin(t * 22) : 0;
      P2.pose(byId("dW"), { x: dinoX(t), sit: SITB * (1 - st), noLegs: 0, mood: "grin", look: -5, lookY: 0, armL: 150 * hand, legL: 20 * sw, legR: -20 * sw, bob: 3 * Math.abs(sw), head: -4 * hand + 1.5 * Math.sin(t * 2), blink: blink(t, 1.1) });
    } else P2.pose(byId("dW"), { on: false });

    /* ---- Mirza in the door (m01) ---- */
    if (t < c.k02) {
      /* v3: he walks out of the doorway (legs swing while he walks); while he is still in the door plane, his layer is clipped to
         the open part of the doorway (the leaf, hinged at x1, and the frame hide the rest) */
      const u = mirU(t), wk = u > 0 && u < 1 ? Math.sin((t - c.door) * 20) : 0;
      P2.pose(byId("mir"), { y: mirYf(t) - GY, mood: "flat", look: -5, lookY: 0, legL: 22 * wk, legR: -22 * wk, head: -2 + 1.5 * Math.sin(t * 2), bob: 1.4 * Math.sin(t * 2.2) + 3 * Math.abs(wk), blink: blink(t, 0.7) });
      const ly = byId("mir").closest(".layer"), Zm = mirZ(t), q = E(1470, 1400, Zm, lin);
      let cp = "none";
      if (t >= c.door && q < 1) {
        const C = shot(t).C, kr = (Zm - C.z) / (1500 - C.z), mx = (x) => C.x + kr * (x - C.x), my = (y) => C.y + kr * (y - C.y);
        const sw = doorSw0(t), xl = DOOR.x0 - 900 * q, xr = DOOR.x1 - (1 - sw) * (DOOR.x1 - DOOR.x0) + 900 * q, yt = DOOR.y0 - 900 * q;
        cp = `polygon(${f1(mx(xl))}px ${f1(my(yt))}px, ${f1(mx(xr))}px ${f1(my(yt))}px, ${f1(mx(xr))}px 3000px, ${f1(mx(xl))}px 3000px)`;
      }
      if (ly.__cp !== cp) { ly.style.clipPath = cp; ly.__cp = cp; }
    }

    /* ---- Senad on the bench: unwraps the sandwich; hugs it at the snap; robbed in the fantasy ---- */
    /* v2: he walks in through the door (the walking figure, in front of the bench), sits, unwraps, takes a big bite, chews */
    P2.pose(byId("senW"), { on: false });
    if (inW(t, c.senIn, c.morn)) {
      const hugK = t >= c.snap ? E(c.snap, c.snap + 0.12, t, eo) : 0, robbed = fan && t >= c.chomp, walking = t < c.senSit;
      const wk = E(c.senIn, c.senSit - 0.12, t, lin), sitK = walking ? E(c.senSit - 0.14, c.senSit, t) : 1, sw = walking && wk < 1 ? Math.sin(t * 20) : 0;
      const bite = inW(t, c.eat, c.eat + 0.5) ? Math.sin(Math.PI * E(c.eat, c.eat + 0.5, t, lin)) : 0, chew = inW(t, c.eat + 0.3, c.fan0) ? Math.sin(t * 26) : 0;
      const st = { sit: SITB * sitK, noLegs: walking ? 0 : 1, noL: 1, noR: 1, legL: 20 * sw, legR: -20 * sw, mood: robbed ? "shock" : hugK ? "fear" : fan ? "surprised" : bite > 0.4 ? "grin" : "happy", wide: robbed ? 1.25 : 1,
        look: hugK || fan || walking ? -6 : 0, lookY: hugK || fan || walking ? 0 : 6, bob: 1.2 * Math.sin(t * 2) + 3 * Math.abs(sw) + 2 * chew, head: hugK ? 6 : -5 * bite + 1.5 * Math.sin(t * 1.3), lean: 9 * hugK, x: (walking ? lerp(SEN0, SX, wk) - SX : 0) + 16 * hugK, blink: robbed || hugK ? 0 : blink(t, 0.9) };
      P2.pose(byId(walking ? "senW" : "sen"), st);
      const A = shoulder(SX, SY, 1, st, 0), B = shoulder(SX, SY, 1, st, 1), chest = [SX + st.x + 6 * hugK, SY - 432 + st.sit + 250 - 30 * hugK - 118 * bite];
      const hL = hugK ? [chest[0] - 30, chest[1] + 4] : [chest[0] - 62, chest[1]], hR = hugK ? [chest[0] + 34, chest[1] - 4] : [chest[0] + 62, chest[1]];
      drawArm("sL", A, robbed ? [A[0] - 20, A[1] + 60] : hL, 0, { need: 128, sleeve: -0.6 }); drawArm("sR", B, robbed ? [B[0] + 20, B[1] + 60] : hR, 1, { need: 128, sleeve: -0.6 });
      show("sand", !robbed); place("sand", chest, hugK ? -20 : 0, hugK ? 0.85 : 1);
      setA("sandP", "transform", `translate(${f1(-70 * E(c.unwrap - 0.1, c.unwrap + 0.25, t))} 0) scale(${f1(1 - 0.5 * E(c.unwrap - 0.1, c.unwrap + 0.25, t))} 1)`);
    }

    /* ---- Kenan ---- */
    const K = { x: kx - KX, noL: 1, noR: 1, mood: "flat", look: 0, lookY: 0, bob: 1.3 * Math.sin(t * 1.9), head: 1.2 * Math.sin(t * 1.2), blink: blink(t, 2.4) };
    let kL = null, kR = null, kLo = {}, kRo = {}, bH = null, ear = false;
    const KH = (x, y) => [kx + x, y];
    if (t < c.k02) {                                   // frame 0: the burek at his mouth; the bell; he looks at the door
      const dn = E(c.door, c.door + 0.25, t);
      Object.assign(K, { mood: t < c.door ? "happy" : "surprised", look: t < c.door ? 0 : 6, head: t < c.door ? -3 : 4 * dn, blink: t < c.door ? 0 : K.blink });
      kL = L2(KH(-34, 404), KH(-40, 450), dn); kLo = { need: 128 }; bH = [kL[0] + 6, kL[1] - 4, 0.95];
    } else if (t < c.lap1) {                           // k02: the burek onto the shelf (the hand meets the shelf on screen)
      const C0 = shot(c.shelfPut).C, S0 = unproj(1000, ...proj(1500, BU[0], BU[1] - 10, C0), C0);
      const r = E(c.k02 + 0.1, c.shelfPut, t), back = E(c.shelfPut + 0.05, c.shelfPut + 0.4, t);
      Object.assign(K, { mood: "flat", look: 5, lookY: -4 * (1 - back) });
      kR = L2(L2(KH(40, 420), S0, r), KH(46, 470), back); kRo = { need: 140 }; if (t < c.shelfPut) bH = [kR[0], kR[1] + 2, 0.95];
    }
    const cutting = clientAt(t) >= 0 && kx === KW;
    if (cutting) {
      const frz = inW(t, c.pigIn, c.ring);
      Object.assign(K, { mood: frz ? (t >= c.kfrz ? "fear" : "surprised") : t >= c.morn ? "smile" : "flat", wide: frz && t >= c.kfrz ? 1.2 : 1, look: frz ? 6 : -6, lookY: frz ? -5 : 4, head: frz ? 4 : -3, lean: -3 });
      kL = frz ? [CX + 58, TOP + SIT + 150] : [CX + 70 + 6 * Math.sin(t * 5), TOP + SIT + 70 + 8 * Math.sin(t * 3.1)]; kLo = { need: 150 };
    }
    /* v2 k03/b01: the chair is free, he reaches for the burek → the next guy is already up: the hand sinks */
    if (inW(t, c.reach, c.lap2)) { const r = E(c.reach, c.reach + 0.2, t, eo) * (1 - 0.7 * E(LS("b01") + 0.2, LS("b01") + 0.45, t)), dn = t >= LS("b01") + 0.2;
      Object.assign(K, { mood: dn ? "dead" : "happy", look: dn ? -6 : 6, lookY: dn ? 2 : -5 }); kR = L2(KH(46, 470), KH(110, 320), r); kRo = { need: 140 }; }
    /* v2 k7b: 18:00, the phone rings in his hands: a look down at it, then to camera, annoyed */
    const pu = phUp(t), PP = phPos(t);
    if (pu > 0) { const cam2 = t >= LS("k7b") - 0.06; Object.assign(K, { look: 0, lookY: cam2 ? 0 : 6, mood: cam2 ? "stern" : "flat", head: cam2 ? -3 : 2 }); kL = ptW(PP, -2, 470); kR = ptW(PP, 392, 470); kLo = kRo = { need: 170, sleeve: -0.6 }; }
    /* the call: the phone at his ear (people2d armEar), looking up at the empty shelf; the growl */
    if (inW(t, c.split, c.bench)) {
      ear = true; const gr = inW(t, c.growl, c.growl + 0.9);
      Object.assign(K, { ear: 1, mood: t >= c.growl ? (t >= c.lean ? "dead" : "surprised") : "flat", wide: gr ? 1.15 : 1, look: t >= c.growl && t < c.lean ? 0 : 5, lookY: gr ? 6 : -6, head: t < c.growl ? 4 : 0, x: K.x + (gr ? 3 * Math.sin(t * 50) : 0) });
    }
    /* k09: his eyes narrow at the sandwich; the fantasy: the dive + ONE bite; the snap: still at the chair, staring */
    if (inW(t, c.bench, c.morn)) Object.assign(K, { mood: t >= c.narrow ? "menace" : "flat", look: 6, lookY: 2 });
    if (fan) {
      const d = E(c.fan0 + 0.04, c.chomp - 0.06, t, e3), land = t >= c.chomp - 0.06;
      Object.assign(K, { x: lerp(KW, SX - 150, d) - KX, y: -150 * Math.sin(Math.PI * d), rot: land ? 0 : -28 * Math.sin(Math.PI * d), mood: land ? "happy" : "menace", lean: land ? 0 : 10, legL: land ? 0 : 30, legR: land ? 0 : -24, blink: 0, look: 6 });
      kL = null; kR = null;
      if (!land) Object.assign(K, { noL: 0, noR: 0, armL: 150, armR: -150 });
    }
    /* k11: the fresh burek (left hand), up to his mouth, the bite on "burek"; k12: he points at the phone on the shelf, not looking */
    if (t >= c.k11) {
      const up = E(c.k11 + 0.25, c.biteB, t), bit = t >= c.biteB, pt = E(c.point - 0.15, c.point + 0.1, t, eo);
      Object.assign(K, { mood: bit ? "happy" : "smile", look: 2, lookY: 0, head: bit ? -4 + 2 * Math.sin(t * 9) * (t < c.biteB + 0.8 ? 1 : 0.3) : 0 });
      kL = L2(L2(KH(-40, 466), KH(-30, 406), up), KH(-44, 452), E(c.biteB + 0.12, c.biteB + 0.4, t)); kLo = { need: 128 }; bH = [kL[0] + 8, kL[1] - 4, 0.95];
      if (pt > 0) { kR = L2(KH(46, 470), KH(150, 250), pt); kRo = { need: 140, point: pt > 0.6, rot: -60 }; }
    }
    P2.pose(byId("ken"), K);
    const KA = shoulder(KX, GY, 1, K, 0), KB = shoulder(KX, GY, 1, K, 1), dive = K.rot ? 1 : 0;
    const kd = (S0, side) => [S0[0] + (side ? 10 : -10), S0[1] + 104 + 2 * Math.sin(t * 2)];
    drawArm("kL", KA, kL || kd(KA, 0), 0, Object.assign({ need: 118, off: ear || dive }, kLo));
    drawArm("kR", KB, kR || kd(KB, 1), 1, Object.assign({ need: 118, off: dive }, kRo));
    /* props on his hands */
    show("clip", cutting); show("buzz", cutting && !inW(t, c.pigIn, c.ring) ? Math.floor(t / 0.06) % 2 : 0);
    if (cutting) { place("clip", kL, -150); place("buzz", kL, -150); }
    show("bHand", !!bH); if (bH) { place("bHand", [bH[0], bH[1]], 0, bH[2]); setA("bHandk", "opacity", t >= c.biteB ? 1 : 0); setA("bHands", "opacity", 1); setA("bHandg", "opacity", 0);
      [0, 1, 2].forEach((i) => { const u = ((t * 0.9 + i / 3) % 1); setA(`bHands${i}`, "transform", `translate(0 ${f1(-30 * u)})`); setA(`bHands${i}`, "opacity", f1(0.85 * Math.sin(Math.PI * u))); }); }
    /* the cheeks: huge in the fantasy (chewing), small on the real bite */
    const HK = headAt(KX, GY, K), chewF = fan && t >= c.chomp - 0.04, chewR = inW(t, c.biteB + 0.05, c.biteB + 1.3);
    show("cheeks", chewF || chewR);
    if (chewF || chewR) { place("cheeks", [HK[0], HK[1] + 34], 0, f1(chewF ? 1.0 + 0.08 * Math.sin(t * 22) : 0.45 + 0.05 * Math.sin(t * 22))); setA("paperC", "opacity", chewF ? 1 : 0);
      /* v4: the real bite chews with a closed mouth (a plain lip line that shifts with the chew); the fantasy keeps its stuffed open mouth */
      setA("cheekO", "opacity", chewF ? 1 : 0); setA("chewM", "opacity", chewF ? 0 : 1);
      if (!chewF) setA("chewM", "transform", `translate(${f1(3 * Math.sin(t * 22))} 0) scale(1 ${f1(1 + 0.25 * Math.sin(t * 22 + 1))})`); }
    const gr = inW(t, c.growl, c.growl + 0.9); show("growl", gr); if (gr) place("growl", [KX + K.x, 470], 0, f1(1 + 0.1 * Math.sin(t * 30)));
  }

  /* ================= the camera ================= */
  const SH = {
    two: cam(150, 330, 2.25), two2: cam(160, 318, 2.5),
    door: cam(400, 300, 2.5), door2: cam(404, 296, 2.7),
    put: cam(-160, 280, 1.4), put2: cam(-150, 278, 1.5),
    lap: cam(-190, 270, 1.5), lap2: cam(-182, 268, 1.58),
    shelf: cam(BU[0] + 2, BU[1] - 70, 3.6, 0, 1500), shelf2: cam(BU[0] + 2, BU[1] - 70, 3.9, 0, 1500),
    ph: cam(KW, 380, 2.8), doorP: cam(390, 420, 1.9),
    kface: cam(KW, 290, 3.2), kface2: cam(KW, 286, 3.6),
    pig: cam(PG.shelf[0] - 30, PG.shelf[1] - 80, 3.2, 0, 1480), pigO: cam(380, 380, 2.0, 0, 1480),
    call: Object.assign(cam(50, 250, 2.0), { oy: 480 }), call2: Object.assign(cam(52, 240, 2.15), { oy: 480 }), belly: Object.assign(cam(KC, 440, 3.0), { oy: 480 }),
    bench: cam(SX, 330, 2.3, 0, 1100), bench2: cam(SX, 334, 2.5, 0, 1100), narrow: cam(KW, 290, 3.3),
    wide: cam(-40, 300, 1.75), wide2: cam(-40, 300, 1.85),
    top: cam(TOPPH[0] - 60, TOPPH[1] - 40, 1.15), top2: cam(TOPPH[0] - 50, TOPPH[1] - 30, 1.28),
    benchIn: cam(250, 330, 2.2, 0, 1100), ring: cam(-30, 210, 2.0), ring2: cam(-34, 214, 2.12),
    face: cam(KX, 290, 3.4), end: cam(230, 330, 1.85), end2: cam(236, 330, 1.95),
  };
  SH.ph.y = ptW([KW, 492], 195, 360)[1];
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.26, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    let C0, s = "shop";
    if (t < c.mirza) C0 = mixC(SH.two, SH.two2, E(0, c.door, t, lin));
    else if (t < c.k02) C0 = mixC(SH.door, SH.door2, sm(c.mirza, c.k02, t));
    else if (t < c.lap1) C0 = mixC(SH.put, SH.put2, sm(c.k02, c.lap1, t));
    else if (t < c.lap2) C0 = W(mixC(SH.lap, SH.lap2, sm(c.lap1, c.dPunch, t)), cam(dinoX(t), 330, 2.3, 0, 1100), c.dPunch, 0.28);
    else if (t < c.lap3) C0 = W(SH.lap, mixC(SH.shelf, SH.shelf2, sm(c.fly1, c.lap3, t)), c.fly1 - 0.42, 0.34);
    else if (t < c.lap4) C0 = W(SH.lap, mixC(SH.shelf, SH.shelf2, sm(c.fly2, c.lap4, t)), c.fly2 - 0.42, 0.34);
    else if (t < c.kfrz) C0 = W(SH.doorP, SH.lap, c.pigIn + 0.45, 0.5);
    else if (t < c.pigEye) C0 = mixC(SH.kface, SH.kface2, sm(c.kfrz, c.pigEye, t));
    else if (t < c.ring) C0 = W(W(SH.kface2, SH.pig, c.pigEye, 0.24), SH.pigO, c.pigOut, 0.5);
    else if (t < c.split) C0 = mixC(SH.ring, SH.ring2, sm(c.ring, c.split, t));
    else if (t < c.bench) C0 = W(W(W(SH.ring2, mixC(SH.call, SH.call2, sm(c.split, c.belly, t)), c.split - 0.02, 0.28), SH.belly, c.belly, 0.24), SH.call2, c.lean, 0.3);
    else if (t < c.narrow) C0 = mixC(mixC(SH.benchIn, SH.bench, sm(c.bench + 0.1, c.senSit + 0.1, t)), SH.bench2, sm(c.senSit, c.narrow, t));
    /* v3: the shot lands on Kenan (with Senad + the sandwich in frame) and HOLDS: no whip, no push through the fantasy. The held
       framing = v2's fantasy camera at the snap, so from the snap on everything is exactly v2 */
    else if (t < c.snap) { C0 = W(SH.bench2, mixC(SH.wide, SH.wide2, sm(c.fan0, c.morn, c.snap)), c.narrow, 0.28); C0 = jolt(C0, t, c.chomp, 1.5, 0.3); }
    else if (t < c.morn) { C0 = mixC(SH.wide, SH.wide2, sm(c.fan0, c.morn, t)); C0 = jolt(C0, t, c.chomp, 1.5, 0.3); C0 = jolt(C0, t, c.snap, 1.0, 0.2); }
    else if (t < c.top) C0 = mixC(SH.lap, SH.lap2, sm(c.morn, c.top, t));
    else if (t < c.k11) { s = "top"; C0 = jolt(mixC(SH.top, SH.top2, sm(c.top, c.k11, t)), t, c.push + 0.1, 0.6, 0.35); }
    else if (t < c.pigBack) C0 = W(mixC(SH.two, SH.two2, sm(c.k11, c.biteB, t)), SH.face, c.biteB - 0.05, 0.3);
    else C0 = W(SH.face, mixC(SH.end, SH.end2, sm(c.pigBack + 0.3, c.filmEnd, t)), c.pigBack, 0.32);
    /* the whips: out fast one way, in from the other; the set changes inside them */
    const WHIPS = [[c.mirza, 1], [c.k02, -1], [c.lap1, -1], [c.lap2, 1], [c.lap3, 1], [c.lap4, 1], [c.ring, -1], [c.bench, 1], [c.morn, 1], [c.top, 1], [c.k11, -1]];
    for (const [w, dir] of WHIPS) {
      const o = clamp((t - (w - WH)) / WH), i = 1 - clamp((t - w) / WH);
      if (t < w && o > 0) C0 = Object.assign({}, C0, { x: C0.x + dir * 300 * o * o * o * 1000 / Math.max(300, 1000 - C0.z) / 2.2 });
      if (t >= w && i > 0) C0 = Object.assign({}, C0, { x: C0.x - dir * 300 * i * i * i * 1000 / Math.max(300, 1000 - C0.z) / 2.2 });
    }
    /* the split frame: the shop slides down under mama's panel (and back up at the bench) */
    const oy = 480 * E(c.split - 0.02, c.split + 0.26, t) * (1 - E(c.bench - 0.16, c.bench, t));
    return { s, C: Object.assign(drift(C0, t, s === "top" ? 0.2 : 0.35), { oy }) };
  }

  /* ================= MAMA's panel (the call, top half): her kitchen, a full tepsija, the phone at her ear ================= */
  function callBuild() {
    const el = byId("callTop"); if (!el) return;
    let s = rect(0, 0, 1080, 930, "#F3D9A8");
    for (let x = 0; x < 1080; x += 90) for (let y = 470; y < 930; y += 90) s += rect(x + 4, y + 4, 82, 82, (x / 90 + y / 90) % 2 ? "#FBF3DF" : "#EAF1EE", 6);
    s += rect(0, 0, 1080, 210, "#7C5A3A") + rect(0, 200, 1080, 14, "#5E3E26") + [60, 330, 600, 870].map((x) => rect(x, 30, 240, 150, "#8E6A46", 10) + circ(x + 210, 110, 9, GOLD)).join("");
    s += rect(720, 260, 280, 220, "#FBF3DF", 10) + rect(736, 276, 248, 188, "#2B3A5E") + circ(940, 320, 20, "#F4F1EA") + rect(700, 250, 60, 260, "#C8573B", 10) + rect(960, 250, 60, 260, "#C8573B", 10);
    el.innerHTML = `<div id="callIn" style="position:absolute;left:0;top:0;width:1080px;height:930px;transform-origin:540px 600px">
      <svg width="1080" height="930" viewBox="0 0 1080 930" style="position:absolute;left:0;top:0">${s}</svg>
      <div style="position:absolute;left:0;top:0;width:0;height:0">${P2.el("mama", LOOK.mama, 0, 0)}</div>
      <svg width="1080" height="930" viewBox="0 0 1080 930" style="position:absolute;left:0;top:0;overflow:visible">${rect(0, 760, 1080, 170, "#A0643A")}${rect(0, 760, 1080, 18, "#B8743F")}
        <g transform="translate(560 772)">${ell(0, 0, 250, 46, "#8E979D")}${ell(0, -6, 232, 38, "#C9CED3")}${ell(0, -10, 214, 32, "#E3A857")}${line("M-180 -12 Q-90 -40 0 -12 Q90 -40 180 -12 M-120 -6 Q0 -26 120 -6", "#C07A35", 6)}
          ${[-120, 0, 120].map((x, i) => `<path id="tpS${i}" d="M${x} -50 q-12 -18 0 -36 q12 -18 0 -36" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"/>`).join("")}</g></svg>
      <svg id="mamaArm" width="1080" height="930" viewBox="0 0 1080 930" style="position:absolute;left:0;top:0;overflow:visible"></svg>
    </div><div style="position:absolute;left:0;right:0;top:926px;height:8px;background:#141414"></div>`;
  }
  const MAMA = { x: 470, y: 1150, s: 2.1 };   // her feet (under the table) at (x, y), scaled
  function poseCall(t) {
    const el = byId("callTop"); if (!el) return;
    const k = E(c.split - 0.02, c.split + 0.26, t) * (1 - E(c.bench - 0.16, c.bench, t)), on = k > 0.001;
    if (el.__on !== on) { el.style.visibility = on ? "visible" : "hidden"; el.style.display = on ? "block" : "none"; el.__on = on; }
    if (!on) return;
    const tr = `translateY(${f1(-934 * (1 - k))}px)`; if (el.__tr !== tr) { el.style.transform = tr; el.__tr = tr; }
    const ln = E(c.lean - 0.05, c.lean + 0.2, t, eo), push = 1 + 0.05 * sm(c.split, c.bench, t) + 0.1 * ln;
    byId("callIn").style.transform = `scale(${push.toFixed(4)})`;
    const box = byId("mama");
    P2.pose(box, { x: MAMA.x, y: MAMA.y, s: MAMA.s, ear: 1, noR: 0, mood: t >= c.lean ? "stern" : "smile", look: t >= c.lean ? 0 : 3, lookY: 0, head: t >= c.lean ? -6 : 2 * Math.sin(t * 1.5), lean: -4 * ln, bob: 1.5 * Math.sin(t * 2), blink: t >= c.lean ? 0 : blink(t, 0.6) });
    [0, 1, 2].forEach((i) => { const u = ((t * 0.8 + i / 3) % 1); setA(`tpS${i}`, "transform", `translate(0 ${f1(-26 * u)})`); setA(`tpS${i}`, "opacity", f1(0.8 * Math.sin(Math.PI * u))); });
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet(); topSet(); callBuild();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = () => [[c.biteB - 0.1, c.pigBack], [c.pigEye + 0.2, c.pigOut], [c.ring + 0.1, c.split - 0.05], [c.split - 0.05, c.bench - 0.2], [c.push - 0.1, c.k11 - 0.2], [c.snap - 0.02, c.snap + 0.3], [c.cta - 0.3, DUR]];
  const POSE = { shop: poseShop, top: () => {} };
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + (C0.oy || 0) + dx * Math.sin(r) + dy * Math.cos(r)]; };
  const unproj = (Zl, sx, sy, C0) => { const k = 1000 / (Zl - C0.z); return [C0.x + (sx - 540) / k, C0.y + (sy - 960 - (C0.oy || 0)) / k]; };
  function placeRig(id, on, P, Zl, C0, pk) {
    const rig = byId(id); if (!rig) return;
    if (rig.__on !== on) { rig.style.visibility = on ? "visible" : "hidden"; rig.__on = on; }
    if (!on) return;
    const [x, y] = proj(Zl, P[0], P[1], C0), sc = (1000 / (Zl - C0.z)) * pk;
    const tr = `translate(${(x - 540).toFixed(2)}px,${(y - 960).toFixed(2)}px) rotate(${C0.r.toFixed(3)}deg) scale(${sc.toFixed(5)})`;
    if (rig.__tr !== tr) { rig.style.transform = tr; rig.__tr = tr; }
  }
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C, oy = C0.oy || 0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const Zl = L.zf ? L.zf(t) : L.Z; const vis = Zl - C0.z >= 110 && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 + oy - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t);
    placeRig("rigK", sh.s === "shop" && phUp(t) > 0.001, phPos(t), 1000, C0, PK);
    placeRig("rigT", sh.s === "top", TOPPH, 1000, C0, 1);
    poseCall(t);
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP().some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; dialogue only ================= */
  const HEAD = {
    mirza: (t) => ({ Zl: mirZ(t), x: 400, y: mirYf(t) - 432 + 24 }),   // v3: follows him out of the doorway
    kenan: (t) => ({ Zl: 1000, x: kenX(t), y: GY - 432 + 10 }),
    senad: () => ({ Zl: 1100, x: SX + 16, y: SY - 432 + SITB + 30 }),
    dino: (t) => ({ Zl: 1100, x: dinoX(t), y: SY - 432 + 30 }),
    mama: () => ({ screen: [MAMA.x, MAMA.y - MAMA.s * 372] }),
  };
  const headScreen = (who, t, C0) => { const h = HEAD[who](t); return h.screen || proj(h.Zl, h.x, h.y, C0); };
  const g = 0.06;
  const BUBS = [
    { who: "mirza", a: LS("m01") - 0.05, b: c.k02 - g, lines: ["Brate,", "jesi slobodan?"], at: LS("m01") + 0.3, hT: c.k02 - 0.05 },   // v3: placed from his final spot (as v2)
    { who: "dino", a: LS("b01") - 0.05, b: c.lap2 - g, lines: ["Eh, ja sam sljedeći."], at: LS("b01") + 0.3 },
    { who: "kenan", a: LS("k07") - 0.05, b: c.pigEye - g, lines: ["Nemoj, brate."], at: LS("k07") + 0.3 },
    { who: "mama", a: LS("ma1") - 0.05, b: LS("k08") - g, lines: ["Sine, jesi jeo?"], bot: 300 },
    { who: "kenan", a: LS("k08") - 0.05, b: c.belly, lines: ["Jesam, mama."], bot: 1250, b0: 1 },
    { who: "mama", a: LS("ma2") - 0.05, b: c.bench - g, lines: ["Šta to reži?"], bot: 300 },
    { who: "senad", a: LS("s01") - 0.05, b: c.morn - g, lines: ["Brate, što me", "tako gledaš?"], at: LS("s01") + 0.3 },
    { who: "kenan", a: LS("k12") - 0.05, b: c.cta - 0.02, lines: ["Zakaži se."], at: LS("k12") + 0.3 },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1, 2].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => Fit.w(ln, "Plus Jakarta Sans|800", BF, -0.5))) * 1.03; const H = H_OF(B.lines.length);
      if (!B.bot) { const at = B.at ?? (B.a + B.b) / 2; B.Bm = headScreen(B.who, B.hT ?? at, shot(at).C)[1] - GAP; } else B.Bm = B.bot;
      B.Bm = Math.max(B.Bm, TMIN + H); B.Tp = B.Bm - H; }
  }
  let bubLast = "";
  function bubbleAt(t, C0) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2;
    const [hx, hy] = headScreen(B.who, t, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len), tx = bx + dx * m, ty = B.Bm + dy * m;
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1, 2].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  function finish() {
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, proj, dbg: () => ({ BUBS }) };
  build();
})();
