/* lib/jaran2d.js: "Jaran si, al' termin nisi" round 2, the drawn 2.5D world in the kod-njenih style (from kod-njenih/lib/njenih2d.js:
   flat matte layers at depths, one multiplane camera, the people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips):
     SHOP   Kenan's shop on the Miljacka: the window (river + stone bridge), the bench, the chair, the door; also the fantasy arena
     SKY    outside over the Miljacka and the bridge: the jaran flies off to a twinkle star
   Kenan's phone is a real iPhone (lib/iphone.js, #rigK): it is placed here every frame as an object of the world (held in his hands).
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
  const L2 = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
  const spring = (t, t0, f = 26, d = 7) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
  const FAN = (t) => t >= c.fight0 && t < c.snap;          // the fantasy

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

  /* ================= the people ================= */
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    jaran: { shirt: "#1F8A8A", top: "tee", acc2: "#176B6B", hair: "curly", hairC: "#3A2418", skin: S.a, pants: "#6C8EBF", boot: "#F4F1EA", browC: "#3A2418", chain: GOLD, belt: false },
    mirza: { shirt: "#2A2A2E", top: "tee", acc2: "#111", hair: "buzz", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#3A4A5E", browC: "#1b1512", belt: false },
    senad: { shirt: "#6A4C9C", top: "coat", acc2: "#F2EFE6", hair: "side", hairC: "#6B3F22", glasses: 1, skin: S.a, pants: "#2B2B33", browC: "#6B3F22", belt: false },
    adnan: { shirt: "#D8453B", top: "puffer", hair: "fade", hairC: "#1b1512", skin: S.d, pants: "#2B3A55", browC: "#1b1512", belt: false },
  };
  const CAPE = { m: "#2B3A66", s: "#C8343B", a: "#1F8A8A", j: "#F7F3E8" };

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

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const GY = 600, KX = 60, JX = 230;                      // Kenan + the jaran (two-shot); the jaran's door is behind him
  const BX = [-1080, -940, -800], BY = 620, SITB = 58;     // the bench (Z 1100): Mirza, Senad, Adnan
  const CX = -420, DY = 640, SIT = 70, TOP = DY - 432;     // the chair, in front of the window
  const KW = -170;                                         // where Kenan stands to cut (right of the chair)
  const WIN = { x0: -690, x1: -150, y0: -290, y1: 300 }, WCX = (WIN.x0 + WIN.x1) / 2, WCY = (WIN.y0 + WIN.y1) / 2;
  const CLK = { x: -790, y: -400, r: 74 }, DOOR = { x0: 300, x1: 520, y0: -380 };
  const WC = { wall: "#F6DDB0", st: "rgba(255,255,255,.2)", wain: "#2F7F78", wainL: "#3A8E86", trim: "#C99A44" };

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
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4600, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3330, WC.st);
    s += rect(-4200, 330, 8400, 1400, WC.wain) + rect(-4200, 316, 8400, 22, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 370, 252, 420, WC.wainL, 10);
    s += view() + clockG("sc", CLK.x, CLK.y, CLK.r);
    /* the price board "KENAN" between the window and the door (prices in €) */
    s += rect(-70, -350, 300, 268, INK, 16) + rect(-56, -336, 272, 240, "#FBF8F0", 8) + txt(80, -282, 50, INK, "KENAN", 'letter-spacing="2"');
    [["Šišanje", "10 €"], ["Fade", "12 €"], ["Brada", "5 €"]].forEach(([a, b], i) => { s += `<text x="-38" y="${-232 + i * 48}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="${INK}">${a}</text><text x="198" y="${-232 + i * 48}" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="${INK}" text-anchor="end">${b}</text>`; });
    /* the door (the jaran came in by it): the frame here, the leaf is posed */
    const { x0, x1, y0 } = DOOR;
    s += `<path fill-rule="evenodd" d="M${x0 - 26} ${y0 - 26} H${x1 + 26} V700 H${x0 - 26}Z M${x0} ${y0} V700 H${x1} V${y0}Z" fill="#FBF3DF"/>` + rect(x0, y0, x1 - x0, 1100, "#3A2A20");
    s += `<g id="door">${rect(x0, y0, x1 - x0, 1100, "#2F6F8F", 4)}${rect(x0 + 24, y0 + 24, x1 - x0 - 48, 360, "#BFE0EA", 8)}${path(`M${x0 + 60} ${y0 + 24} l40 0 l-90 360 l-0 0Z`, "rgba(255,255,255,.3)")}${rect(x0 + 40, y0 + 120, x1 - x0 - 80, 64, "#2F7A55", 10)}${txt((x0 + x1) / 2, y0 + 161, 23, CREAM, "OTVORENO", 'letter-spacing="0.5"')}${rect(x0 + 20, y0 + 470, 40, 14, GOLD, 7)}</g>`;
    /* a plant + a shelf over the bench */
    s += rect(-1240, -120, 400, 20, WOODD, 6) + [[-1210, "#2E7A78", 70], [-1150, "#C8343B", 52], [-1090, GOLD, 84], [-960, "#5B7BC0", 62], [-900, "#2E7A78", 76]].map(([x, col, h]) => rect(x, -120 - h, 34, h, col, 9) + rect(x + 8, -130 - h, 18, 12, INK, 4)).join("");
    return s;
  }
  /* the fantasy: the walls go arena (flat purple + pink bands + stars); the window stays where it is (it is the exit) */
  function arena() {
    const { x0, x1, y0, y1 } = WIN;
    let s = `<path fill-rule="evenodd" d="M-4200 -3000 H4200 V1600 H-4200Z M${x0 - 28} ${y0 - 28} V${y1 + 28} H${x1 + 28} V${y0 - 28}Z" fill="#5B2A86"/>`;
    s += `<clipPath id="arC"><path clip-rule="evenodd" d="M-4200 -3000 H4200 V1600 H-4200Z M${x0 - 28} ${y0 - 28} V${y1 + 28} H${x1 + 28} V${y0 - 28}Z"/></clipPath><g clip-path="url(#arC)">`;
    for (let i = -14; i < 14; i++) s += path(`M${i * 300} -3000 l160 0 l-900 4600 l-160 0Z`, "#7A35A8");
    s += rect(-4200, 330, 8400, 1400, "#3B1A5C") + rect(-4200, 316, 8400, 22, "#F2C230");
    [[-1100, 40], [-560, -60], [560, -40], [960, 90], [-1500, -100]].forEach(([x, y], i) => { s += `<g transform="translate(${x} ${y}) rotate(${i * 13})">${path(star5(70, 30), "#F2C230", `stroke="${INK}" stroke-width="8" stroke-linejoin="round"`)}</g>`; });
    return s + `</g>`;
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
  const benchBack = () => rect(-1200, 400, 520, 90, "#A0643A", 16) + rect(-1190, 410, 500, 14, "rgba(255,255,255,.14)", 7);
  function benchFront() {
    let s = rect(-1210, 520, 540, 40, "#B8743F", 12) + rect(-1210, 548, 540, 14, "#8A5530", 6) + rect(-1190, 560, 26, 70, "#6E4328", 6) + rect(-716, 560, 26, 70, "#6E4328", 6);
    [LOOK.mirza, LOOK.senad, LOOK.adnan].forEach((L, i) => { const x = BX[i]; for (const sx of [-1, 1]) { const x0 = x + (sx < 0 ? -36 : 6); s += rect(x0, 534, 30, 82, L.pants, 12) + ell(x0 + 15, 540, 17, 12, L.pants) + ell(x0 + 15 + sx * 4, 618, 21, 10, "#1c1c1c"); } });
    return s;
  }
  /* an arm: skin under a sleeve, a round hand (+ optional fingers) — the kod-njenih arm */
  const arm = (id, sl, sk = S.b, w = 28) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 7}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2, sk)}</g><g class="fg" opacity="0">${[-10, -1, 8].map((x) => rect(x - 4, -w * 0.95, 9, w * 0.8, sk, 4.5)).join("")}</g></g>`;
  const clipG = (id) => `<g id="${id}" opacity="0">${rect(-14, -16, 28, 64, "#2B3036", 10)}${rect(-4, 14, 8, 18, "#C8343B", 4)}<path d="M-16 -14 H16 L13 -30 H-13Z" fill="${CHROME}"/><path d="M-11 -30 v-7 M-5.5 -30 v-7 M0 -30 v-7 M5.5 -30 v-7 M11 -30 v-7" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/></g>`;
  const sprayG = (id) => `<g id="${id}" opacity="0">${rect(-16, -6, 32, 72, "#3F8FD0", 10)}${rect(-10, -26, 20, 22, "#F2EFE6", 4)}${path("M10 -24 h30 v12 h-30z", "#F2EFE6")}${path("M-4 -4 q-18 6 -14 26", "none", 'stroke="#F2EFE6" stroke-width="7" stroke-linecap="round"')}</g>`;
  const capeP = (id) => `<g id="${id}" opacity="0">${path("M0 0 Q90 -70 230 -40 Q250 30 210 110 Q120 70 0 0Z", "#C8343B")}${line("M20 6 Q110 -30 210 -20 M14 12 Q100 40 200 80", "rgba(0,0,0,.14)", 6)}</g>`;
  const powG = (id) => `<g id="${id}" opacity="0">${path(star5(64, 30), "#F2C230", `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`)}${path(star5(30, 14), "#FBF8F0")}</g>`;
  const sparkG = (id) => `<g id="${id}" opacity="0">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + 0.2, r0 = 34, r1 = i % 2 ? 78 : 104; return `<path d="M${f1(r0 * Math.cos(a))} ${f1(r0 * Math.sin(a))} L${f1(r1 * Math.cos(a))} ${f1(r1 * Math.sin(a))}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${f1(r0 * Math.cos(a))} ${f1(r0 * Math.sin(a))} L${f1(r1 * Math.cos(a))} ${f1(r1 * Math.sin(a))}" stroke="#FFE27A" stroke-width="7" stroke-linecap="round"/>`; }).join("")}</g>`;
  const dizzyG = (id) => `<g id="${id}" opacity="0">${[0, 1, 2].map((i) => `<g class="dz">${path(star5(22, 10), "#FFE27A", `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)}</g>`).join("")}</g>`;
  const mistG = (id) => `<g id="${id}" opacity="0">${Array.from({ length: 16 }, (_, i) => circ(14 + (i * 23) % 120, -18 + ((i * 37) % 36), 5 + (i % 3) * 2, "#9FD3EA")).join("")}${path("M0 -4 L130 -34 L130 26Z", "rgba(159,211,234,.55)")}</g>`;
  const buzzL = (id) => `<g id="${id}" opacity="0" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-30 -30 q-10 14 0 28 M-44 -38 q-15 22 0 44"/><path d="M30 -30 q10 14 0 28 M44 -38 q15 22 0 44"/></g>`;
  const handG = (id, sk) => `<g id="${id}" opacity="0">${circ(0, 0, 15, sk)}${[-10, 0, 10].map((x) => rect(x - 4.5, 2, 10, 24, sk, 5)).join("")}</g>`;
  const cardG = (i) => `<g id="card${i}" opacity="0">${rect(-44, -58, 88, 104, "#FBF8F0", 8, `stroke="${INK}" stroke-width="6"`)}${txt(0, 18, 58, INK, "10")}</g>`;
  const watchG = () => `<g id="watch" opacity="0">${rect(-14, -6, 28, 12, "#2B2B33", 5)}${circ(0, 0, 11, "#F2EFE6", `stroke="${INK}" stroke-width="3"`)}</g>`;
  const shards = () => Array.from({ length: 16 }, (_, i) => `<g id="sh${i}" opacity="0">${path(["M0 -22 L16 10 L-12 14Z", "M-14 -16 L18 -8 L2 20Z", "M0 -28 L10 0 L0 26 L-8 2Z"][i % 3], "#D9F0F7", 'stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"')}</g>`).join("");

  /* round 3: the punches. ext = the fist's way out (0 guard … 1 on target): out in 0.07 s, held 0.06 s, back in 0.14 s */
  const PUNCH = () => [[c.hJab1, "jab"], [c.hJab2, "jab"], [c.hHook, "hook"], [c.hUp, "up"]];
  const ext = (t, h) => (t < h - 0.07 || t > h + 0.2 ? 0 : t < h ? eo((t - h + 0.07) / 0.07) : t < h + 0.06 ? 1 : 1 - (t - h - 0.06) / 0.14);
  const rec = (t, h, d = 0.34) => (t >= h && t < h + d ? 1 - (t - h) / d : 0);      // the hit's after-shock, 1 → 0
  const jarKB = (t) => 22 * (rec(t, c.hJab1) + rec(t, c.hJab2)) + 30 * rec(t, c.hHook);   // knocked back, then he sways in again
  const kStep = (t) => 64 * E(c.act0 - 0.12, c.act0 + 0.02, t, eo) * (1 - E(c.hGrab - 0.14, c.hGrab - 0.02, t));
  /* who is where (pure functions of t, shared by the pose and the bubbles) */
  const throwK = (t) => E(c.hThrow, c.hGlass, t, (x) => x);
  const jarZ = (t) => (inW(t, c.hThrow, c.sky) ? lerp(1000, 1480, throwK(t)) : inW(t, c.backOut, c.chat) ? lerp(1000, 1260, E(c.backOut, c.doorOut + 0.1, t, lin)) : 1000);
  const jarOn = (t) => (t < c.hGlass + 0.04 || inW(t, c.snap, c.doorOut + 0.14)) && !inW(t, c.bench, c.jaran4) && !inW(t, c.ken5, c.fight0);
  const kenX = (t) => (inW(t, c.lapse, c.eve) || t >= c.wed ? KW : t < c.fight0 || t >= c.snap ? KX : 40);
  const benchOn = (t) => t < c.chat;

  function shopSet() {
    const front = arm("kL", LOOK.kenan.shirt) + arm("kR", LOOK.kenan.shirt) + clipG("clip") + buzzL("buzz") + sprayG("spray") + mistG("mist") + capeP("capeP") + handG("jHand", S.a) + arm("jfL", LOOK.jaran.shirt, S.a) + arm("jfR", LOOK.jaran.shirt, S.a) + powG("pow") + sparkG("spark") + dizzyG("dizzy");
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4600, shopWall()) },
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4600, arena()), on: FAN },
      { Z: 1490, html: svgAt(-1000, -600, 1200, 1200, shards()), on: (t) => inW(t, c.hGlass - 0.02, c.sky) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1100, html: svgAt(-1300, 300, 700, 400, benchBack()), on: benchOn },
      { Z: 1100, html: BX.map((x, i) => P2.el(["bM", "bS", "bA"][i], [LOOK.mirza, LOOK.senad, LOOK.adnan][i], x, BY)).join(""), on: benchOn },
      { Z: 1100, html: svgAt(-1300, 300, 700, 400, benchFront()), on: benchOn },
      { Z: 1100, html: svgAt(-1400, -200, 900, 900, [0, 1, 2].map((i) => arm(`b${i}L`, [LOOK.mirza, LOOK.senad, LOOK.adnan][i].shirt, [S.c, S.a, S.d][i], 27) + arm(`b${i}R`, [LOOK.mirza, LOOK.senad, LOOK.adnan][i].shirt, [S.c, S.a, S.d][i], 27)).join("") + watchG() + [0, 1, 2].map(cardG).join("")), on: benchOn },
      { Z: 1000, zf: jarZ, html: P2.el("jar", LOOK.jaran, JX, GY), on: jarOn },
      { Z: 1000, zf: jarZ, html: svgAt(-600, -200, 1400, 1000, arm("jaL", LOOK.jaran.shirt, S.a) + arm("jaR", LOOK.jaran.shirt, S.a)), on: jarOn },
      { Z: 1000, html: svgAt(CX - 400, 100, 800, 700, `<g transform="translate(${CX} 0)">${chairBack()}</g>`) },
      { Z: 1000, html: [["cM", LOOK.mirza], ["cS", LOOK.senad], ["cA", LOOK.adnan], ["cJ", LOOK.jaran]].map(([id, L]) => P2.el(id, L, CX, DY)).join("") },
      { Z: 1000, html: svgAt(CX - 400, 100, 800, 700, `<g transform="translate(${CX} 0)">${chairFront()}<g id="chairCl">${lapS()}${capeG()}</g></g>`) },
      { Z: 1000, html: P2.el("ken", LOOK.kenan, KX, GY) },
      { Z: 1000, html: svgAt(-800, -300, 1600, 1100, front + arm("pL", LOOK.kenan.shirt) + arm("pR", LOOK.kenan.shirt)) },
    ]);
  }

  /* ---------------------------------------------------------------- SKY ---------------------------------------------------------------- */
  function skyBack() { let s = rect(-9000, -9000, 18000, 12000, "#8FD0EA") + circ(-1500, -900, 260, "#FBE7B8");
    s += path("M-2600 -1700 q90 -100 220 -40 q90 -100 220 0 q130 -10 130 70 h-620 q-40 -14 50 -30Z M900 -2200 q90 -100 220 -40 q90 -100 220 0 q130 -10 130 70 h-620 q-40 -14 50 -30Z", "#F4FBFD");
    return s + `<g id="skyStar" opacity="0">${path(star5(230, 90), "#FFE27A", `stroke="${INK}" stroke-width="10" stroke-linejoin="round"`)}${path(star5(90, 38), "#FFFFFF")}</g>`; }
  function skyHills() {
    let s = path("M-3000 260 Q-2200 -260 -1400 120 Q-700 -300 0 80 Q800 -360 1600 60 Q2400 -260 3200 200 V900 H-3000Z", "#6FA86A") + path("M-3000 330 Q-1800 60 -600 260 Q600 40 1800 240 Q2600 120 3200 300 V900 H-3000Z", "#8DBF7E");
    for (let i = 0; i < 30; i++) { const hx = -2400 + i * 170, hh = 90 + (i * 41) % 80, hy = 420 - hh - (i % 5) * 18; s += rect(hx, hy, 140, hh + 200, ["#F3E0B2", "#F0B27A", "#E0D2B6", "#F6E7C8", "#E7A46B"][i % 5]) + path(`M${hx - 12} ${hy + 4} L${hx + 70} ${hy - 50} L${hx + 152} ${hy + 4}Z`, "#C8573B") + rect(hx + 26, hy + 30, 26, 32, "#7F9FB8") + rect(hx + 86, hy + 30, 26, 32, "#7F9FB8"); }
    return s;
  }
  function skyRiver() {
    let s = rect(-4000, 240, 8000, 60, "#D9CBAE") + rect(-4000, 300, 8000, 420, "#3E9DB0") + rect(-4000, 720, 8000, 1400, "#D9CBAE") + rect(-4000, 700, 8000, 30, "#BFAE8C");
    for (let i = 0; i < 12; i++) s += line(`M${-2200 + i * 380} ${360 + (i * 53) % 300} h${120 + (i * 31) % 90}`, "#7CC4D2", 10);
    const bx = -250, by = 140;
    s += path(`M${bx - 700} ${by} Q${bx} ${by - 200} ${bx + 700} ${by} L${bx + 700} ${by + 600} L${bx + 520} ${by + 600} Q${bx} ${by - 20} ${bx - 520} ${by + 600} L${bx - 700} ${by + 600}Z`, "#E9DCC2");
    s += path(`M${bx - 520} ${by + 600} Q${bx} ${by - 20} ${bx + 520} ${by + 600}`, "none", 'stroke="#CDBB98" stroke-width="20"') + line(`M${bx - 700} ${by} Q${bx} ${by - 200} ${bx + 700} ${by}`, "#CDBB98", 16) + line(`M${bx - 720} ${by - 30} Q${bx} ${by - 236} ${bx + 720} ${by - 30}`, "#D6C6A6", 26);
    for (let i = -5; i <= 5; i++) { const x = bx + i * 120, y = by - 200 * (1 - Math.pow(i * 120 / 700, 2)) * 0.5 - 30; s += rect(x - 8, y - 40, 16, 40, "#D6C6A6", 4); }
    return s;
  }
  const skyU = (t) => E(c.sky, c.star, t, lin), skyFlyZ = (t) => lerp(1100, 9000, Math.pow(skyU(t), 2)), skyXY = (t) => [lerp(-380, 1400, skyU(t)), lerp(250, -2600, Math.pow(skyU(t), 0.8))];
  function skySet() {
    makeSet("sky", [
      { Z: 6000, html: svgAt(-9000, -9000, 18000, 12000, skyBack()) },
      { Z: 3000, html: svgAt(-3000, -600, 6200, 1500, skyHills()) },
      { Z: 1800, html: svgAt(-4000, -200, 8000, 2400, skyRiver()) },
      { Z: 1100, zf: skyFlyZ, html: P2.el("jarS", LOOK.jaran, 0, GY), on: (t) => t < c.star - 0.06 },
      { Z: 1050, html: svgAt(-1200, -600, 2400, 2400, shards().replace(/id="sh/g, 'id="ss')) },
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

  /* ================= the phone in Kenan's hands (world units; the iPhone is 390 × 844 pt) ================= */
  const PHW = 140, PHC = [KX, 492], PK = PHW / 390;
  const phUp = (t) => (inW(t, c.chat, c.lapse) ? E(c.chat - 0.02, c.chat + 0.28, t, eo) * (1 - E(c.lapse - 0.2, c.lapse + 0.02, t, ei)) : inW(t, c.eve, c.wed) ? E(c.eve - 0.02, c.eve + 0.28, t, eo) * (1 - E(c.pocket, c.pocket + 0.32, t, ei)) : 0);
  const phPos = (t) => { const u = phUp(t); return [PHC[0] + 4 * Math.sin(t * 1.3), PHC[1] + 420 * (1 - u) + 2.5 * Math.sin(t * 1.9)]; };
  const ptW = (P, px, py) => [P[0] + (px - 195) * PK, P[1] + (py - 422) * PK];

  /* ================= SHOP: one frame ================= */
  function poseShop(t) {
    const fan = FAN(t), fight = inW(t, c.fight0, c.sky), hug = t < c.bench || inW(t, c.snap, c.jaran8), kx = kenX(t);
    /* ---- the clock + the window (day → dusk in the lapse → night in the evening → Wednesday morning) ---- */
    const lap = E(c.lapse, c.lapseEnd, t, lin), night = t >= c.eve && t < c.wed ? 1 : inW(t, c.lapse, c.eve) ? lap : 0;
    poseClock("sc", CLK.x, CLK.y, inW(t, c.lapse, c.eve) ? lerp(1020, 1115, lap) : inW(t, c.eve, c.wed) ? 1241 : t >= c.wed ? 600 + (t - c.wed) / 6 : 1018 + t / 30);
    setA("wSky", "fill", night < 0.5 ? (night < 0.25 ? "#9FD3EA" : "#F0B27A") : "#9FD3EA"); setA("wNight", "opacity", f1(0.8 * clamp((night - 0.35) / 0.65)));
    setA("wLights", "opacity", night > 0.7 ? 1 : 0); setA("wSun", "opacity", night > 0.25 ? 0 : 1);
    setA("wHole", "opacity", inW(t, c.hGlass, c.snap) ? 1 : 0); setA("wRefl", "opacity", inW(t, c.hGlass, c.snap) ? 0 : 1);
    const kof = t >= c.koFlash ? (t < c.koFlash + 0.06 ? 1 : 1) : 0; setA("wKO", "opacity", kof * (t < c.endCard ? 1 : 0));
    setA("wKO", "transform", `translate(${WCX} ${WCY}) scale(${f1(t >= c.koFlash ? backO(E(c.koFlash, c.koFlash + 0.16, t, lin), 2) * 10 / 10 : 1)}) translate(${-WCX} ${-WCY})`);
    /* the door: still swinging at frame 0; again when the jaran backs out */
    { const sw = 0.55 * Math.abs(Math.sin(t * 7)) * Math.exp(-t * 2.2) + (t >= c.doorOut - 0.1 && t < c.chat ? 0.55 * Math.abs(Math.sin((t - c.doorOut + 0.1) * 6)) * Math.exp(-(t - c.doorOut) * 1.6) : 0);
      setA("door", "transform", `translate(${DOOR.x1} 0) scale(${f1(1 - sw)} 1) translate(${-DOOR.x1} 0)`); }

    /* ---- the bench (Z 1100): arms crossed, a watch check, staring at Kenan; cheering in the fantasy; 10 / 10 / 10 ---- */
    if (benchOn(t)) ["bM", "bS", "bA"].forEach((id, i) => {
      const X = BX[i], st = { sit: SITB, noLegs: 1, noL: 1, noR: 1, mood: ["stern", "bored", "flat"][i], look: 5, lookY: 1, bob: 1.2 * Math.sin(t * 2 + i), head: 1.5 * Math.sin(t * 1.3 + i * 2), blink: blink(t, i * 0.9 + 0.3) };
      const wch = i === 2 && inW(t, c.watch, c.watch + 1.1) && !fan;
      if (wch) Object.assign(st, { look: -2, lookY: 7, head: -4, mood: "bored" });
      if (inW(t, c.mirza, c.jaran4) && i === 0) Object.assign(st, { look: 0, lookY: 0, mood: "stern", head: 0 });
      const cheer = fan && t < c.ko, ko = fan && t >= c.ko;
      if (cheer || ko) Object.assign(st, { mood: "cheer", look: 0, bob: 6 * Math.abs(Math.sin(t * 9 + i)), head: 4 * Math.sin(t * 7 + i) });
      if (ko) st.mood = "cheer";
      P2.pose(byId(id), st);
      const A = shoulder(X, BY, 1, st, 0), B = shoulder(X, BY, 1, st, 1), by = BY - 432 + 262 + SITB - (st.bob || 0);
      if (cheer || ko) {
        const up = ko ? [[X - 70, BY - 432 + SITB - 10], [X + 70, BY - 432 + SITB - 10]] : [[X - 76, BY - 432 + SITB + 20 - 20 * Math.abs(Math.sin(t * 9 + i))], [X + 76, BY - 432 + SITB + 20 - 20 * Math.abs(Math.cos(t * 9 + i))]];
        drawArm(`b${i}L`, A, up[0], 0, { need: 120, sleeve: -0.6, palm: !ko }); drawArm(`b${i}R`, B, up[1], 1, { need: 120, sleeve: -0.6, palm: !ko });
        const cp = E(c.cards - 0.04, c.cards + 0.14 + i * 0.06, t, lin); show(`card${i}`, ko && t >= c.cards - 0.04 + i * 0.06);
        place(`card${i}`, [X, BY - 432 + SITB - 64 - 6 * Math.sin(t * 6 + i)], 4 * Math.sin(t * 5 + i), backO(cp, 2).toFixed(3));
      } else {
        show(`card${i}`, 0);
        if (wch) { const k = E(c.watch, c.watch + 0.2, t) * (1 - E(c.watch + 0.9, c.watch + 1.1, t)); drawArm(`b${i}L`, A, L2([X + 46, by - 8], [X + 6, by - 52], k), 0, { need: 140, sleeve: -0.6 }); drawArm(`b${i}R`, B, [X - 46, by + 12], 1, { need: 140, sleeve: -0.6 }); show("watch", k > 0.05); place("watch", L2([X + 46, by - 8], [X + 6, by - 52], k).map((v, q) => v + (q ? 0 : -14)), 0, 1); }
        else { drawArm(`b${i}L`, A, [X + 46, by - 8], 0, { need: 140, sleeve: -0.6 }); drawArm(`b${i}R`, B, [X - 46, by + 12], 1, { need: 140, sleeve: -0.6 }); if (i === 2) show("watch", 0); }
      }
    });

    /* ---- the chair: who sits in it ---- */
    const lapI = inW(t, c.lapse, c.eve) ? (t < c.swap1 ? 0 : t < c.swap2 ? 1 : 2) : -1, cl = t >= c.wed ? "cJ" : lapI >= 0 ? ["cM", "cS", "cA"][lapI] : null;
    ["cM", "cS", "cA", "cJ"].forEach((id) => { if (id !== cl) P2.pose(byId(id), { on: false }); });
    setA("chairCl", "opacity", cl ? 1 : 0);
    if (cl) {
      setA("capeF", "fill", CAPE[cl[1].toLowerCase()]);
      const gl = t >= c.wed ? E(c.glance, c.glance + 0.16, t) : 0;
      const st = { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: cl === "cJ" ? (t < c.ken14 ? "sad" : "bored") : "smile", look: cl === "cJ" ? lerp(3, -7, gl) : 2, lookY: cl === "cJ" ? lerp(-2, -7, gl) : -2, head: cl === "cJ" ? lerp(1.5 * Math.sin(t * 1.4), -9, gl) : 1.2 * Math.sin(t * 1.4), bob: 1 * Math.sin(t * 2), blink: gl > 0.5 ? 0 : blink(t, 1.7) };
      if (cl === "cJ" && t >= c.koFlash) Object.assign(st, { mood: "fear", wide: 1.2, pupS: 0.6, look: -7, lookY: -7 });
      if (cl === "cA" || cl === "cS") st.mood = "cheer";
      P2.pose(byId(cl), st);
    }

    /* ---- the jaran ---- */
    const J = { noL: 1, noR: 1, mood: "cheer", look: -5, lookY: 1, bob: 1.6 * Math.sin(t * 2.3), head: 2 * Math.sin(t * 1.6), blink: blink(t, 0.4), lean: 0, x: 0, y: 0 };
    let jL = null, jR = null, jLo = {}, jRo = {}, jHand = null;
    if (hug) { Object.assign(J, { lean: -7, x: -26, mood: t < c.bench ? "cheer" : t < c.calm + 0.4 ? "cheer" : "innocent", look: t < c.bench ? 0 : -6, head: -5 + 2 * Math.sin(t * 2) }); }
    if (inW(t, c.jaran4, c.ken5)) { const k = E(c.point - 0.2, c.point + 0.05, t, eo); Object.assign(J, { mood: "angry", look: -5, lookY: 2, head: -4, lean: -2, x: 0 }); jL = L2([JX - 62, 500], [JX - 56, 250], k); jLo = { need: 128, point: k > 0.5, rot: 0 }; }
    if (inW(t, c.jaran8, c.chat)) { const k = E(c.jaran8, c.jaran8 + 0.3, t), bo = E(c.backOut, c.doorOut + 0.1, t, lin); Object.assign(J, { mood: "sad", look: -6, lookY: -2, head: 6 * k, x: 180 * bo, y: -40 * bo, legL: bo > 0 && bo < 1 ? 14 * Math.sin(t * 12) : 0, legR: bo > 0 && bo < 1 ? -14 * Math.sin(t * 12) : 0 }); jR = [JX + 180 * bo + 8, 600 - 40 * bo - 432 + 240]; jRo = { need: 128, palm: 1, rot: -70 }; }
    /* the fantasy (round 3): stance → jab, jab, hook, uppercut (lifts him) → grab + spin → thrown */
    if (fight) {
      const pre = t < c.act0, P = PUNCH(), r = P.map(([h]) => rec(t, h)), hitAny = Math.max(...r);
      const upK = E(c.hUp, c.hUp + 0.16, t, eo), fall = E(c.hUp + 0.16, c.hGrab, t, ei);
      const lift = t >= c.hUp ? -150 * upK + 80 * fall : 0;
      const kb = jarKB(t);
      Object.assign(J, { x: 70 + kb - 30 * E(c.hUp + 0.1, c.hGrab, t), y: lift, mood: pre ? "angry" : t < c.hHook ? "fear" : "shock", wide: t >= c.hHook ? 1.2 : 1, look: -6,
        bob: pre ? 6 * Math.abs(Math.sin(t * 8.3)) : 2 * Math.sin(t * 9), lean: pre ? -3 : 9 * (r[0] + r[1] + 1.4 * r[2]) - 4 * r[3],
        head: pre ? 0 : 14 * (r[0] + r[1]) + 20 * r[2] - 18 * r[3] + (t >= c.hHook ? 4 * Math.sin(t * 26) * (1 - E(c.hHook, c.hGrab, t)) : 0),
        faceX: -14 * hitAny * Math.sin((t * 70) % (Math.PI * 2)), faceY: 6 * r[3] * Math.sin(t * 64),            // the cheeks ripple
        blink: (t >= c.hUp && t < c.hGrab) || (r[0] > 0.7 || r[1] > 0.7) ? 1 : 0, rot: t >= c.hUp && t < c.hGrab ? -14 * upK + 8 * Math.sin(t * 18) * fall : 0 });
      const fl = (q) => 26 * Math.sin(t * 14 + q), A0 = shoulder(JX, GY, 1, J, 0), B0 = shoulder(JX, GY, 1, J, 1);
      jL = [A0[0] - 46, A0[1] - 70 + fl(0)]; jR = [B0[0] + 50, B0[1] - 70 - fl(1)]; jLo = { need: 128, palm: 1 }; jRo = { need: 128, palm: 1 };
      if (pre) { jL = [A0[0] + 4, A0[1] - 40 + 6 * Math.sin(t * 8)]; jR = [B0[0] - 8, B0[1] - 30]; jLo = jRo = { need: 128 }; }
      if (t >= c.hGrab) {
        const a = E(c.hGrab, c.hThrow, t, (x) => x * x) * Math.PI * 2.2, r = 230;
        Object.assign(J, { x: 40 - JX + 20 + r * Math.cos(a) + JX - 20 - 230 + 230 - 0, y: -70 - 30 * Math.abs(Math.sin(a)), legL: 30 * Math.sin(t * 20), legR: -30 * Math.sin(t * 20), mood: "shock", wide: 1.25, rot: -80 * Math.sin(a) });
        J.x = 40 + r * Math.cos(a) - JX;
      }
      if (t >= c.hThrow) { const k = throwK(t); Object.assign(J, { x: lerp(40 + 230 * Math.cos(Math.PI * 2.2) - JX, CX + 90 - JX, k), y: lerp(-90, -360, k) - 120 * Math.sin(Math.PI * k), rot: -80 * Math.sin(Math.PI * 2.2) + 540 * k }); }
    }
    if (inW(t, c.snap, c.calm)) J.mood = "cheer";
    J.on = true;
    if (jarOn(t)) {
      P2.pose(byId("jar"), J);
      const A = shoulder(JX, GY, 1, J, 0), B = shoulder(JX, GY, 1, J, 1);
      if (hug) { const KS = shoulder(KX, GY, 1, { lean: 3 }, 0); jL = [KS[0] + 2, KS[1] - 4]; jLo = { need: 150, sleeve: -0.6 }; jHand = jL; }
      const drop = (S0, side) => [S0[0] + (side ? 8 : -8), S0[1] + 104];
      drawArm("jaL", A, jL || drop(A, 0), 0, Object.assign({ need: 118 }, jLo, { off: J.rot ? 0 : 0 }));
      drawArm("jaR", B, jR || drop(B, 1), 1, Object.assign({ need: 118 }, jRo));
      if (J.rot) { setA("jaL", "opacity", 0); setA("jaR", "opacity", 0); P2.pose(byId("jar"), Object.assign({}, J, { noL: 0, noR: 0, armL: 120 + 30 * Math.sin(t * 17), armR: -120 - 30 * Math.cos(t * 17) })); }
    }
    show("jHand", !!jHand); if (jHand) place("jHand", jHand, -10);
    show("jfL", 0); show("jfR", 0);

    /* ---- Kenan ---- */
    const K = { x: kx - KX, noL: 1, noR: 1, mood: "flat", look: 0, lookY: 0, bob: 1.3 * Math.sin(t * 1.9), head: 1.2 * Math.sin(t * 1.2), blink: blink(t, 2.4) };
    let kL = null, kR = null, kLo = {}, kRo = {};
    const clipOn = inW(t, c.lapse, c.eve) || t >= c.wed;
    if (t < c.bench) Object.assign(K, { mood: "flat", look: 6, lean: 3, head: 3 });
    else if (t < c.fight0) Object.assign(K, { mood: t < c.mirza ? "bored" : t < c.narrow ? "flat" : "menace", look: t >= c.ken5 ? 0 : 5 });
    if (inW(t, c.kenFace, c.mirza) || inW(t, c.ken5, c.fight0)) { K.look = 0; K.lookY = 0; }
    if (fight) {
      const pre = t < c.act0;
      const st0 = kStep(t), kx0 = 40 + st0;
      Object.assign(K, { x: kx0 - KX, mood: "menace", look: 6, bob: pre ? 6 * Math.abs(Math.sin(t * 8.3 + 1)) : 2 * Math.sin(t * 6), lean: pre ? 4 : 0 });
      kL = [kx0 + 6, 330 + 6 * Math.sin(t * 8)]; kR = [kx0 + 64, 316 + 6 * Math.cos(t * 8)];
      /* the punches: the right fist (towards the jaran) from the guard onto his face; the target is where his face is at the hit */
      if (!pre && t < c.hGrab - 0.1) for (const [h, kind] of PUNCH()) {
        const e = ext(t, h); if (e <= 0) continue;
        const Jh = { x: 70 + jarKB(h - 0.001), y: 0, bob: 0 }, HC = headAt(JX, GY, Jh);
        const tgt = kind === "up" ? [HC[0] - 34, HC[1] + 64] : kind === "hook" ? [HC[0] - 18, HC[1] - 4] : [HC[0] - 62, HC[1] + 14];
        const from = kind === "up" ? [kx0 + 80, 470] : kind === "hook" ? [kx0 + 10, 190] : [kx0 + 64, 316];
        const q = kind === "hook" ? E(h - 0.07, h, t, eo) : e, P0 = L2(from, tgt, q);
        kR = kind === "hook" && t < h ? [P0[0], P0[1] - 40 * Math.sin(Math.PI * q)] : kind === "hook" ? L2(from, tgt, e) : P0;
        kRo = kind === "up" ? { need: 118, down: 1 } : {};
        K.lean = kind === "up" ? -6 * e : 7 * e; K.x = kx0 - KX + 16 * e; K.mood = "menace";
      }
      if (inW(t, c.hGrab - 0.1, c.hThrow + 0.1)) { const a = E(c.hGrab, c.hThrow, t, (x) => x * x) * Math.PI * 2.2; kR = [40 + 150 * Math.cos(a), 370]; K.sx = Math.cos(a) < 0 ? -1 : 1; K.lean = 0; }
      if (t >= c.hThrow + 0.1) { kR = [40 + 80, 260]; K.mood = "smirk"; }
    }
    if (inW(t, c.ko, c.snap)) Object.assign(K, { mood: "smirk" });
    if (inW(t, c.snap, c.jaran8)) Object.assign(K, { mood: "flat", look: 6, lookY: 0, lean: 2 });
    if (inW(t, c.jaran8, c.chat)) Object.assign(K, { mood: "bored", look: 6, lookY: 0 });
    /* the phone up: he shows it to us */
    const pu = phUp(t), PP = phPos(t);
    if (pu > 0 || inW(t, c.chat, c.lapse) || inW(t, c.eve, c.wed)) {
      Object.assign(K, { look: 0, lookY: 0, mood: inW(t, c.chat, c.lapse) ? (t >= c.msg + 0.2 ? "dead" : "bored") : t >= c.push + 0.1 ? "smirk" : "flat" });
      if (inW(t, c.msg + 0.25, c.msg + 0.9)) K.lookY = -7;
      kL = ptW(PP, -2, 470); kR = ptW(PP, 392, 470); kLo = kRo = { need: 170, sleeve: -0.6 };
    }
    if (t >= c.ken12 && t < c.wed) { K.mood = "smirk"; K.look = 0; }
    if (clipOn) { Object.assign(K, { mood: t >= c.wed ? "dead" : "smile", look: -6, lookY: 4, head: -3, lean: -3 }); kL = [CX + 70 + 6 * Math.sin(t * 5), TOP + SIT + 70 + 8 * Math.sin(t * 3.1)]; kLo = { need: 150 }; }
    P2.pose(byId("ken"), K);
    const KA = shoulder(KX, GY, 1, K, 0), KB = shoulder(KX, GY, 1, K, 1);
    const kd = (S0, side) => [S0[0] + (side ? 10 : -10), S0[1] + 104 + 2 * Math.sin(t * 2)];
    const mir = K.sx === -1;
    drawArm("kL", mir ? KB : KA, kL || kd(KA, 0), mir ? 1 : 0, Object.assign({ need: 118 }, kLo));
    drawArm("kR", mir ? KA : KB, kR || kd(KB, 1), mir ? 0 : 1, Object.assign({ need: 118 }, kRo));
    show("pL", 0); show("pR", 0);
    /* props on Kenan's hands */
    show("clip", clipOn); show("buzz", clipOn && (t >= c.clipOn || t < c.eve) ? Math.floor(t / 0.06) % 2 : 0);
    if (clipOn) { place("clip", kL, -150); place("buzz", kL, -150); } else if (kR) { place("clip", kR, -60); place("buzz", kR, -60); }
    show("spray", 0); show("mist", 0); show("capeP", 0);
    /* the hit stars */
    const HCh = (h) => headAt(JX, GY, { x: 70 + jarKB(h - 0.001), y: 0, bob: 0 });
    const HIT = [[c.hJab1, [HCh(c.hJab1)[0] - 62, HCh(c.hJab1)[1] + 14]], [c.hJab2, [HCh(c.hJab2)[0] - 62, HCh(c.hJab2)[1] + 14]], [c.hHook, [HCh(c.hHook)[0] - 18, HCh(c.hHook)[1] - 4]], [c.hUp, [HCh(c.hUp)[0] - 34, HCh(c.hUp)[1] + 64]], [c.hGrab, [180, 380]], [c.hThrow, [200, 280]]];
    const h = HIT.find(([a]) => inW(t, a, a + 0.26)); show("pow", !!h); if (h) place("pow", HIT.indexOf(h) < 4 ? [h[1][0] + 46, h[1][1] - 30] : h[1], 20 * (t - h[0]) * 10, f1((HIT.indexOf(h) < 4 ? 0.6 : 1) * backO(E(h[0], h[0] + 0.1, t, lin), 2.2) * (1 - E(h[0] + 0.18, h[0] + 0.26, t))));
    const sp = HIT.slice(0, 4).find(([a]) => inW(t, a, a + 0.16)); show("spark", !!sp); if (sp) place("spark", [sp[1][0] + 40, sp[1][1] - 10], 22 * HIT.indexOf(sp), f1(0.45 + 0.55 * E(sp[0], sp[0] + 0.16, t, eo)));
    const dz = fight && inW(t, c.hHook + 0.1, c.hGrab); show("dizzy", dz);
    if (dz) { const HJ = headAt(JX, GY, { x: J.x, y: J.y, bob: J.bob }); place("dizzy", [HJ[0], HJ[1] - 96], 0); [...byId("dizzy").children].forEach((g, i) => { const a = t * 9 + i * 2.09; g.setAttribute("transform", `translate(${f1(62 * Math.cos(a))} ${f1(16 * Math.sin(a))}) scale(${f1(0.8 + 0.2 * Math.sin(a))})`); }); }
    /* the glass shards */
    for (let i = 0; i < 16; i++) { const u = t - c.hGlass, a = -Math.PI + i * (Math.PI * 2 / 16) + 0.2, v = 260 + (i * 71) % 220; show(`sh${i}`, u >= 0 && u < 1.2);
      if (u >= 0) place(`sh${i}`, [WCX + Math.cos(a) * v * u, WCY + Math.sin(a) * v * u + 500 * u * u], i * 40 + 300 * u, f1(1 + 0.8 * u)); }
  }

  /* ================= SKY: one frame ================= */
  function poseSky(t) {
    const k = skyU(t), [sx0, sy0] = skyXY(t), st = { x: sx0, y: sy0, rot: 200 + 720 * k, mood: "shock", wide: 1.2, armL: 140 + 30 * Math.sin(t * 15), armR: -140 - 30 * Math.cos(t * 15), legL: 30 * Math.sin(t * 13), legR: -30 * Math.sin(t * 13), stripe: 1, drops: 1 };
    if (t < c.star - 0.06) P2.pose(byId("jarS"), st);
    const sk = E(c.star - 0.08, c.star + 0.1, t, lin); setA("skyStar", "opacity", t >= c.star - 0.08 ? 1 : 0);
    setA("skyStar", "transform", `translate(${f1(SKYSTAR[0])} ${f1(SKYSTAR[1])}) rotate(${f1(40 * t)}) scale(${f1(Math.max(0.01, backO(sk, 2.5)) * (1 + 0.12 * Math.sin(t * 22)))})`);
    for (let i = 0; i < 16; i++) { const u = t - c.sky + 0.1, a = -Math.PI * 0.9 + i * 0.12, v = 500 + (i * 71) % 300; show(`ss${i}`, u < 1.4);
      place(`ss${i}`, [-700 + Math.cos(a) * v * u * 0.6, 500 + Math.sin(a) * v * u + 900 * u * u], i * 40 + 300 * u, 2.2); }
  }
  const SKYSTAR = [942, -1592];   // in the sky layer's own units (Z 6000)

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  /* the phone shots: the camera is centred on the phone (x 540) */
  const phCam = (k, py) => cam(PHC[0], PHC[1] + (py - 422) * PK + (960 - 960) / k, k);
  const SH = {
    two: cam(150, 330, 2.25), two2: cam(196, 312, 2.6),
    bench: cam(-940, 300, 2.0, 0, 1100), bench2: cam(-944, 306, 2.1, 0, 1100),
    kface: cam(KX, 300, 3.3), kface2: cam(KX, 300, 3.55),
    mirza: cam(BX[0] + 10, 360, 2.85, 0, 1100), mirza2: cam(BX[0] + 10, 364, 3.0, 0, 1100),
    jar4: cam(JX + 10, 310, 2.6), jar4b: cam(JX + 10, 300, 2.8),
    ken5: cam(KX, 300, 3.3), ken5b: cam(KX, 290, 4.0),
    fight: cam(170, 290, 2.15), punch: cam(225, 290, 2.05), fight2: cam(170, 290, 2.28), thr: cam(-120, 220, 1.7),
    sky: cam(0, -300, 1.2), sky2: cam(60, -420, 1.25),
    ko: cam(-900, 170, 1.8, 0, 1100), ko2: cam(-900, 170, 1.9, 0, 1100),
    jar8: cam(JX + 20, 310, 2.6), jar8b: cam(JX + 150, 330, 2.3),
    ph: cam(KX, 380, 2.8), phIn: cam(KX, 0, 6.0),
    lap: cam(-330, 330, 2.05), lap2: cam(-330, 330, 2.15),
    k12: cam(KX, 300, 3.4), k12b: cam(KX, 296, 3.7),
    wed: cam(-330, 320, 2.25), wedC: cam(-420, 250, 2.75),
  };
  SH.phIn.y = ptW(PHC, 195, 330)[1];
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    let C0, s = "shop";
    if (t < c.bench) C0 = mixC(SH.two, SH.two2, E(c.punch1 - 0.1, c.punch1 + 0.5, t));
    else if (t < c.kenFace) C0 = W(SH.two2, mixC(SH.bench, SH.bench2, sm(c.bench, c.kenFace, t)), c.bench, 0.26);
    else if (t < c.mirza) C0 = W(SH.bench2, mixC(SH.kface, SH.kface2, sm(c.kenFace, c.mirza, t)), c.kenFace, 0.26);
    else if (t < c.jaran4) C0 = W(SH.kface2, mixC(SH.mirza, SH.mirza2, sm(c.mirza, c.jaran4, t)), c.mirza, 0.26);
    else if (t < c.ken5) C0 = W(SH.mirza2, mixC(SH.jar4, SH.jar4b, sm(c.jaran4, c.ken5, t)), c.jaran4, 0.26);
    else if (t < c.fight0) C0 = W(SH.jar4b, mixC(SH.ken5, SH.ken5b, sm(c.ken5 + 0.2, c.fight0, t)), c.ken5, 0.22);
    else if (t < c.sky) { C0 = mixC(mixC(mixC(SH.fight, SH.fight2, sm(c.fight0, c.hThrow, t)), SH.punch, E(c.act0 - 0.15, c.act0 + 0.05, t) * (1 - E(c.hGrab - 0.1, c.hGrab + 0.2, t))), SH.thr, E(c.hThrow, c.hGlass + 0.1, t)); for (const [h, a] of [[c.hJab1, 0.7], [c.hJab2, 0.8], [c.hHook, 1.1], [c.hUp, 1.4], [c.hGrab, 0.8], [c.hThrow, 1.4], [c.hGlass, 1.6]]) C0 = jolt(C0, t, h, a, 0.22); }
    else if (t < c.ko) { s = "sky"; C0 = mixC(SH.sky, SH.sky2, sm(c.sky, c.ko, t)); }
    else if (t < c.snap) C0 = jolt(mixC(SH.ko, SH.ko2, sm(c.ko, c.snap, t)), t, c.ko + 0.06, 1.5);
    else if (t < c.jaran8) C0 = SH.two;
    else if (t < c.chat) C0 = mixC(W(SH.two, SH.jar8, c.jaran8, 0.24), SH.jar8b, E(c.backOut, c.doorOut + 0.1, t));
    else if (t < c.lapse) { C0 = mixC(SH.ph, SH.phIn, E(c.msg - 0.12, c.msg + 0.22, t)); }
    else if (t < c.eve) C0 = mixC(SH.lap, SH.lap2, sm(c.lapse, c.eve, t));
    else if (t < c.ken12) C0 = SH.ph;
    else if (t < c.wed) C0 = W(SH.ph, mixC(SH.k12, SH.k12b, sm(c.ken12, c.wed, t)), c.ken12, 0.3);
    else C0 = mixC(SH.wed, SH.wedC, E(c.glance - 0.1, c.glance + 0.3, t));
    /* the whips: the outgoing picture slides out fast, the next slides in (sideways); between sets the set changes inside it */
    const WHIPS = [[c.sky, 1], [c.ko, -1], [c.lapse, 1], [c.eve, -1], [c.wed, 1], [c.chat, -1]];
    for (const [w, dir] of WHIPS) {
      const o = clamp((t - (w - WH)) / WH), i = 1 - clamp((t - w) / WH);
      if (t < w && o > 0) C0 = Object.assign({}, C0, { x: C0.x + dir * 300 * o * o * o * 1000 / Math.max(300, 1000 - C0.z) / 2.2 });
      if (t >= w && i > 0) C0 = Object.assign({}, C0, { x: C0.x - dir * 300 * i * i * i * 1000 / Math.max(300, 1000 - C0.z) / 2.2 });
    }
    const still = inW(t, c.chat, c.lapse) || inW(t, c.eve, c.ken12);
    return { s, C: drift(C0, t, still ? 0.15 : s === "sky" ? 0.5 : 0.35) };
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet(); skySet();
  }
  let lastBlur = "", lastCam = null, camNow = cam(0, 300, 2);
  const SHARP = [[c.act0 - 0.05, c.hGrab + 0.05], [c.snap - 0.02, c.snap + 0.3], [c.msg, c.react2 + 0.6], [c.push - 0.1, c.push + 0.8], [c.koFlash - 0.05, DUR]];
  const POSE = { shop: poseShop, sky: poseSky };
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function placePhone(t, C0, s) {
    const rig = byId("rigK"); if (!rig) return;
    const on = s === "shop" && phUp(t) > 0.001;
    if (rig.__on !== on) { rig.style.visibility = on ? "visible" : "hidden"; rig.__on = on; }
    if (!on) return;
    const P = phPos(t), [x, y] = proj(1000, P[0], P[1], C0), k = 1000 / (1000 - C0.z), sc = k * PK;
    const tr = `translate(${(x - 540).toFixed(2)}px,${(y - 960).toFixed(2)}px) rotate(${C0.r.toFixed(3)}deg) scale(${sc.toFixed(5)})`;
    if (rig.__tr !== tr) { rig.style.transform = tr; rig.__tr = tr; }
  }
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C; camNow = C0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const Zl = L.zf ? L.zf(t) : L.Z; const vis = Zl - C0.z >= 110 && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t);
    placePhone(t, C0, sh.s);
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; dialogue only ================= */
  const jarHead = (t) => { const z = jarZ(t); return { Zl: z, x: JX + (inW(t, c.jaran8, c.chat) ? 180 * E(c.backOut, c.doorOut + 0.1, t, lin) : hugX(t)), y: GY - 432 + 24 }; };
  const hugX = (t) => (t < c.bench || inW(t, c.snap, c.jaran8) ? -26 : 0);
  const HEAD = {
    jaran: jarHead,
    mirza: () => ({ Zl: 1100, x: BX[0], y: BY - 432 + SITB + 40 }),
    kenan: (t) => ({ Zl: 1000, x: kenX(t), y: GY - 432 + 10 }),
    jarC: () => ({ Zl: 1000, x: CX, y: TOP + SIT + 40 }),
    jarS: (t) => { const [x, y] = skyXY(t); return { Zl: skyFlyZ(t), x, y: GY - 300 + y }; },
  };
  const g = 0.06;
  const BUBS = [
    { who: "jaran", a: -0.12, b: c.bench - g, lines: ["Brate, ubaci me,", "jarani smo!"], at: 0.6 },
    { who: "mirza", a: LS("v03") - 0.05, b: c.jaran4 - g, lines: ["Ja sam u pet, brate."], at: LS("v03") + 0.3 },
    { who: "jaran", a: LS("v04") - 0.05, b: c.ken5 - g, lines: ["Ja sam ti prvi", "dao glavu kad si", "šišo u kupatilu!"], at: c.point },
    { who: "jarS", a: LS("v06") - 0.05, b: c.ko - g, lines: ["Jarani smooooo!"], bot: 520 },
    { who: "kenan", a: LS("v07") - 0.05, b: c.jaran8 - g, lines: ["Brate, zakaži se", "ko čovjek."], at: LS("v07") + 0.3 },
    { who: "jaran", a: LS("v08") - 0.05, b: c.chat - g, lines: ["Promijenio si se", "otkad imaš salon."], at: LS("v08") + 0.3 },
    { who: "jarC", a: LS("v13") - 0.05, b: c.ken14 - g, lines: ["A popust", "za jarana?"], at: LS("v13") + 0.3 },
    { who: "kenan", a: LS("v14") - 0.05, b: c.endCard, lines: ["Popust ti je", "što nisi izletio", "kroz prozor."], bot: 470 },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1, 2].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => Fit.w(ln, "Plus Jakarta Sans|800", BF, -0.5))) * 1.03; const H = H_OF(B.lines.length);
      if (!B.bot) { const at = B.at ?? (B.a + B.b) / 2, h = HEAD[B.who](at); B.Bm = proj(h.Zl, h.x, h.y, shot(at).C)[1] - GAP; } else B.Bm = B.bot;
      B.Bm = Math.max(B.Bm, TMIN + H); B.Tp = B.Bm - H; }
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
    const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len), tx = bx + dx * m, ty = B.Bm + dy * m;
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
