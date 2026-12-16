/* lib/budan2d.js: "Senad, jesi budan?", the drawn 2.5D world on the kod-njenih engine (frizer-me-ostavio-b lib/world2d.js:
   flat matte layers at depths, one multiplane camera, people2d figures, centred speech bubbles instead of mouths, whips with a
   motion blur, no slideshow cuts).        screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips):
     ROOM   the bedroom: Amra sits up against the headboard (left), Kenan asleep on his side (right), the analog clock above the
            bed, the lamp + his phone on her nightstand, the wall calendar + the window (right). Night = a dark-blue layer in front
            of everyone with a soft hole where the phone lights her face; the lamp flips it off at once.
     SHOP   Kenan's shop at 07:00: Senad in the chair (shirt + tie under the cape), Kenan beside it with the trimmer, Amra on the bench.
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
  const INK = "#141414", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOODD = "#5E3E26";
  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"], ln = o.ln || "#A87142";
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="${ln}" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="${ln}" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.28)");
  }
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${i * 30} ${x} ${y})"/>`;
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };

  /* ================= the people (Kenan = jaran-bez-reda's 2D Kenan, unchanged; the apron only in the shop) ================= */
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    amra: { shirt: "#D9708C", top: "tee", acc2: "#B9566F", hair: "lady", hairC: "#3A2216", skin: S.a, pants: "#5A3F78", browC: "#3A2216", lashes: 1, lipC: "#A8434F", browW: 4.5, belt: false },
    amraD: { shirt: "#2E6F8E", top: "puffer", hair: "lady", hairC: "#3A2216", skin: S.a, pants: "#2B2B33", browC: "#3A2216", lashes: 1, lipC: "#A8434F", browW: 4.5, belt: false },
    senad: { shirt: "#F4F4F0", top: "shirt", tie: "#2B4C8C", hair: "shag", hairC: "#4A2A18", skin: S.a, pants: "#2B2B33", browC: "#4A2A18", belt: false },
  };
  LOOK.kenanA = Object.assign({}, LOOK.kenan, { apron: "#2B3036" });

  /* ================= layers + sets ================= */
  const SETS = {};
  let curC = null;                                               // v8: the camera of the frame being posed (the lapse window cut-out follows it)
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

  /* ---------------------------------------------------------------- ROOM ---------------------------------------------------------------- */
  const AX = -130, AY = 600, KX = 130, KY = 600;                 // Amra upright (feet; the blanket hides all under the hips) · Kenan's upright spot
  const NECK = [KX, KY - 432 + 180];                             // Kenan's neck (the lying pivot)
  const CLK = { x: 0, y: 40, r: 58 }, CAL = { x: 300, y: -20 }, WIN = { x0: 440, x1: 700, y0: -170, y1: 230 };
  const WSH = -50;                                               // v8: the window's slide on the second night (world units)
  const NS = { x: -470, top: 430 };                              // her nightstand: the lamp + his phone
  const AFACE = [AX, AY - 432 + 106];
  const RUNY = 650;                                              // v5: the chase back across, on the floor in front of the bed
  function roomWall() {
    let s = rect(-4000, -3000, 8000, 3700, "#E7B98A");
    for (let q = -3960; q < 3900; q += 120) s += rect(q, -3000, 44, 3600, "rgba(255,255,255,.12)");
    s += rect(-4000, 560, 8000, 60, "#D19A68");
    /* the window (right): the night sky + moon, or day (posed) */
    const { x0, x1, y0, y1 } = WIN;
    s += `<g id="winG">`;   /* v8: the whole window slides left on the second night (only ever seen in the lapse), so the tight lapse frame holds the bed, the calendar AND the window */
    s += rect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40, "#FBF3DF", 14) + rect(x0, y0, x1 - x0, y1 - y0, "#2E4373", 8, 'id="winSky"');
    s += `<g id="winNight">${circ(x1 - 70, y0 + 70, 32, "#F6E3A8")}${circ(x1 - 56, y0 + 60, 28, "#2E4373")}${[[x0 + 40, y0 + 50], [x0 + 110, y0 + 140], [x0 + 60, y0 + 300], [x0 + 190, y0 + 250]].map(([a, b]) => circ(a, b, 5, "#F6E3A8")).join("")}</g>`;
    s += `<g id="winDay" opacity="0">${circ(x0 + 70, y0 + 80, 36, "#FBE7B8")}${path(`M${x0} ${y1 - 80} Q${x0 + 90} ${y1 - 140} ${x0 + 170} ${y1 - 100} Q${x0 + 220} ${y1 - 130} ${x1} ${y1 - 90} V${y1} H${x0}Z`, "#7FB07A")}</g>`;
    /* v5: the time-lapse sky (only in the lapse): a smooth day/night cycle, the sun and the moon on one arc, clipped to the glass */
    s += `<g id="winLap" opacity="0"><clipPath id="winClip"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="8"/></clipPath><g clip-path="url(#winClip)">${rect(x0, y0, x1 - x0, y1 - y0, "#2E4373", 0, 'id="lapSky"')}` +
      `<g id="lapStars">${[[x0 + 40, y0 + 50], [x0 + 110, y0 + 140], [x0 + 60, y0 + 300], [x0 + 190, y0 + 250]].map(([a, b]) => circ(a, b, 5, "#F6E3A8")).join("")}</g>` +
      `<g id="lapSun">${circ(0, 0, 36, "#FBE7B8")}</g><g id="lapMoon">${circ(0, 0, 32, "#F6E3A8")}${circ(14, -10, 28, "#2E4373", 'id="lapMoonC"')}</g>` +
      path(`M${x0} ${y1 - 80} Q${x0 + 90} ${y1 - 140} ${x0 + 170} ${y1 - 100} Q${x0 + 220} ${y1 - 130} ${x1} ${y1 - 90} V${y1} H${x0}Z`, "#1F2E50", 'id="lapHill"') + `</g></g>`;
    s += rect((x0 + x1) / 2 - 7, y0, 14, y1 - y0, "#FBF3DF") + rect(x0, (y0 + y1) / 2 - 7, x1 - x0, 14, "#FBF3DF") + rect(x0 - 40, y1 + 14, x1 - x0 + 80, 20, "#FBF3DF", 6);
    s += `</g>`;
    /* the wall calendar: DEC + the day (the number is posed: the pages flip in the lapse) */
    s += rect(CAL.x - 64, CAL.y - 80, 128, 150, "#FBF8F0", 10) + rect(CAL.x - 64, CAL.y - 80, 128, 40, "#C8343B", 10) + rect(CAL.x - 64, CAL.y - 52, 128, 12, "#C8343B");
    s += txt(CAL.x, CAL.y - 50, 26, "#FBF8F0", "DEC", 'letter-spacing="3"') + `<text id="calN" x="${CAL.x}" y="${CAL.y + 44}" font-family="Plus Jakarta Sans" font-weight="800" font-size="70" fill="${INK}" text-anchor="middle">14</text>`;
    s += `<g id="calPg" opacity="0">${rect(CAL.x - 64, CAL.y - 40, 128, 110, "#F1ECDF", 6)}</g>`;
    /* a framed print, left */
    s += rect(-760, -150, 190, 240, "#2F7A55", 8) + rect(-742, -132, 154, 204, "#F4E2BE", 4) + circ(-665, -40, 44, "#D8573F") + rect(-730, 30, 130, 16, "#2E6F8E", 4);
    s += clockG("rc", CLK.x, CLK.y, CLK.r, "#2F5E73");
    return s;
  }
  function bedBack() {
    let s = rect(-340, 170, 680, 330, "#8A5A3B", 36) + rect(-314, 196, 628, 280, "#A06A45", 26);   // the headboard
    s += rect(-235, 360, 210, 96, "#F4EEE2", 34);                                                    // her pillow (behind her back)
    s += rect(-30, 388, 210, 84, "#F4EEE2", 34) + rect(-24, 440, 198, 18, "rgba(0,0,0,.06)", 9);    // his pillow
    /* her nightstand + the lamp (the shade is posed: off / on) + his phone lying on it */
    s += rect(NS.x - 90, NS.top, 180, 180, "#A06A45", 10) + rect(NS.x - 80, NS.top + 40, 160, 6, "rgba(0,0,0,.16)") + circ(NS.x, NS.top + 100, 8, GOLD);
    s += rect(NS.x - 40, NS.top - 70, 16, 70, WOODD, 4) + ell(NS.x - 32, NS.top - 2, 40, 8, WOODD);
    s += path(`M${NS.x - 84} ${NS.top - 70} L${NS.x - 64} ${NS.top - 150} H${NS.x} L${NS.x + 20} ${NS.top - 70}Z`, "#C9A35A", 'id="shade"');
    s += `<g id="nsPh">${rect(NS.x + 26, NS.top - 12, 62, 12, "#141414", 4)}${rect(NS.x + 30, NS.top - 11, 54, 6, "#232327", 3, 'id="nsScr"')}</g>`;
    return s;
  }
  /* the blanket: posed every frame (it lies over Kenan up to his chin; it slides down when he sits up) */
  const blanketG = () => `<path id="blk" fill="#6E8FC9"/><path id="blkF" fill="none" stroke="#5E7FB8" stroke-width="6" stroke-linecap="round"/>` + rect(-370, 600, 740, 70, "#58779F", 16) + rect(-370, 600, 740, 14, "rgba(0,0,0,.12)");
  /* the night: a dark-blue matte layer over the room, with one soft hole where the phone light falls (posed) */
  const nightG = () => `<defs><radialGradient id="holeG"><stop offset="0" stop-color="#000" stop-opacity=".82"/><stop offset=".55" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <mask id="nightM" maskUnits="userSpaceOnUse" x="-4000" y="-3000" width="8000" height="7000"><rect x="-4000" y="-3000" width="8000" height="7000" fill="#fff"/><circle id="hole" cx="${AFACE[0]}" cy="${AFACE[1] + 40}" r="170" fill="url(#holeG)"/><circle id="hole2" cx="${NS.x + 57}" cy="${NS.top - 6}" r="0" fill="url(#holeG)"/><rect id="winCut" x="${WIN.x0}" y="${WIN.y0}" width="${WIN.x1 - WIN.x0}" height="${WIN.y1 - WIN.y0}" fill="#000" opacity="0"/></mask></defs>
      <rect id="nightR" x="-4000" y="-3000" width="8000" height="7000" fill="#0E1A3E" opacity=".66" mask="url(#nightM)"/>`;
  /* Amra's arm with his phone (the shove), a small iPhone in her hand */
  const armPh = () => `<g id="amPhG" opacity="0">${zArm("amA", LOOK.amra.shirt, S.a, 30)}<g id="amPh">${rect(-24, -48, 48, 96, "#141414", 9)}${rect(-20, -44, 40, 88, "#E9EEF8", 6)}${rect(-16, -34, 32, 8, "#4C5BD4", 4)}${rect(-16, -20, 24, 8, "#C9CEDB", 4)}${rect(-16, -6, 28, 8, "#C9CEDB", 4)}</g></g>`;
  /* Kenan's shrug arm: sleeve (the tee) over the skin, the hand an open palm turned up (fingers out, thumb up) */
  const palmArm = (id) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${S.b}" stroke-width="23" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${LOOK.kenan.shirt}" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<g class="hd"><g class="pm">${ell(0, 0, 19, 11, S.b)}${ell(0, -3, 13, 5, "#E8B48C")}${rect(10, -9, 22, 9, S.b, 4.5)}${rect(-4, -20, 9, 16, S.b, 4.5)}</g></g></g>`;
  /* the anger mark over her head when her back is turned */
  const veinG = () => `<g id="spd" opacity="0">${[[-10, 0, 150], [30, 60, 120], [70, 20, 170], [110, 50, 110]].map(([y, dx, w]) => line(`M${-dx - w} ${y} H${-dx}`, "#F2EFE6", 9)).join("")}</g>` +
    `<g id="thrP" opacity="0">${rect(-62, -30, 124, 60, "#F4EEE2", 26)}${rect(-56, 6, 112, 12, "rgba(0,0,0,.07)", 6)}</g>`;
  /* v8: Kenan's snatch arm (his own viewer-left arm, hidden on the figure meanwhile) + her phone in his fist + speed lines */
  const snatchG = () => `<g id="kgG" opacity="0"><g id="kgPh" opacity="0">${rect(-24, -40, 48, 80, "#141414", 9)}${rect(-20, -34, 40, 68, "#E9EEF8", 6)}${rect(-16, -26, 32, 8, "#4C5BD4", 4)}</g>${zArm("kgA", LOOK.kenan.shirt, S.b, 30)}</g>` +
    `<g id="kgS" opacity="0">${[[-26, 10, 130], [0, 40, 100], [26, 20, 150]].map(([y, dx, w]) => line(`M${-dx - w} ${y} H${-dx}`, "#F2EFE6", 8)).join("")}</g>`;
  function roomSet() {
    makeSet("room", [
      { Z: 1060, html: svgAt(-4000, -3000, 8000, 3700, roomWall()) },
      { Z: 1040, html: svgAt(-5000, 600, 10000, 1300, planks(600, 1900, 640, { tones: ["#B98A5E", "#AF8054", "#C29466", "#A97A4E"] })) },
      { Z: 1000, html: svgAt(-700, 100, 1400, 600, bedBack()) },
      { Z: 1000, html: `<div id="kenW" style="position:absolute;left:0;top:0;transform-origin:${NECK[0]}px ${NECK[1]}px">${P2.el("kenB", LOOK.kenan, KX, KY)}</div>` },
      { Z: 1000, html: P2.el("amra", LOOK.amra, AX, AY) + P2.el("amraBk", LOOK.amra, AX, AY, true) },
      { Z: 1000, html: svgAt(-400, 300, 800, 400, blanketG()) + svgAt(-800, -200, 1600, 1000, armPh() + `<g id="acG">${zArm("acR", LOOK.amra.shirt, S.a, 28)}${zArm("acL", LOOK.amra.shirt, S.a, 28)}</g>` + veinG() + palmArm("ksL") + palmArm("ksR") + snatchG()) },
      { Z: 1000, html: P2.el("kenR", LOOK.kenan, 0, RUNY) + P2.el("amraR", LOOK.amra, 0, RUNY) + svgAt(-1400, 0, 2800, 1000, `<g id="ruP" opacity="0">${rect(-62, -30, 124, 60, "#F4EEE2", 26)}</g>` + zArm("ruA", LOOK.amra.shirt, S.a, 28)) },
      { Z: 995, html: svgAt(-4000, -3000, 8000, 7000, nightG()) },
    ]);
  }

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;                     // Senad in the chair (kod-njenih geometry)
  const LX = 236, LY = 640;                                      // Kenan beside the chair (never behind it)
  const BX = -390, BY = 620, SITB = 58;                          // Amra on the bench
  const SCLK = { x: -220, y: -250, r: 76 };
  const WC = { wall: "#F4E2BE", st: "rgba(255,255,255,.22)", wain: "#2E7A62", wainL: "#3A8A70", trim: "#C99A44" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    /* the mirror behind the chair (no reflection drawn) */
    s += rect(-150, -440, 300, 520, WC.trim, 30) + rect(-132, -422, 264, 484, "#C6DDE2", 20) + path("M-60 -422 L0 -422 L-132 -100 L-132 -260Z", "rgba(255,255,255,.38)");
    s += rect(-200, 100, 400, 22, WOODD, 8) + [[-180, "#2E7A78", 70], [-130, "#C8343B", 54], [110, GOLD, 80], [150, "#5B7BC0", 62]].map(([x, col, h]) => rect(x, 100 - h, 34, h, col, 9) + rect(x + 8, 90 - h, 18, 12, INK, 4)).join("");
    /* the price list (KM) */
    s += rect(330, -330, 240, 290, INK, 14) + rect(344, -316, 212, 262, "#FBF8F0", 8) + txt(450, -274, 32, INK, "CIJENE");
    [["Šišanje", "12 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].forEach(([a, b], i) => { s += `<text x="360" y="${-218 + i * 54}" font-family="Plus Jakarta Sans" font-weight="700" font-size="25" fill="${INK}">${a}</text><text x="540" y="${-218 + i * 54}" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="${INK}" text-anchor="end">${b}</text>`; });
    s += clockG("sc", SCLK.x - 200, SCLK.y, SCLK.r);
    s += rect(-160, -760, 320, 140, INK, 20) + txt(0, -660, 80, GOLD, Z.shop.sign, 'letter-spacing="8"');
    s += rect(-720, -60, 120, 160, "#D8573F", 12) + path("M-660 -60 Q-700 -180 -740 -210 Q-660 -190 -660 -100 Q-640 -220 -570 -230 Q-620 -150 -648 -60Z", "#4E9E54");
    return s;
  }
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31";
  const chairBack = () => rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = () => rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  function lapS() { let g = ""; for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0, 552, 30, 84, LOOK.senad.pants, 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  /* the cape: one clean drape from the neck, no outlines; the white collar + the tie knot show above it */
  function capeG() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#2B3A66"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "rgba(0,0,0,.12)", 5);
    s += path(`M-30 ${y + 166} L-4 ${y + 184} L-12 ${y + 196}Z M30 ${y + 166} L4 ${y + 184} L12 ${y + 196}Z`, "#FBFBF8");
    s += path(`M-7 ${y + 180} H7 L5 ${y + 194} H-5Z`, LOOK.senad.tie) + path(`M-5 ${y + 194} H5 L8 ${y + 206} H-8Z`, LOOK.senad.tie);
    return s + `<path d="M-40 ${y + 196} Q0 ${y + 214} 40 ${y + 196} L43 ${y + 206} Q0 ${y + 224} -43 ${y + 206}Z" fill="${GOLD}"/>`;
  }
  const benchBack = () => rect(BX - 150, 400, 300, 90, "#A0643A", 16) + rect(BX - 140, 410, 280, 14, "rgba(255,255,255,.14)", 7);
  function benchFront() {
    let s = rect(BX - 160, 520, 320, 40, "#B8743F", 12) + rect(BX - 160, 548, 320, 14, "#8A5530", 6) + rect(BX - 140, 560, 26, 70, "#6E4328", 6) + rect(BX + 114, 560, 26, 70, "#6E4328", 6);
    for (const sx of [-1, 1]) { const x0 = BX + (sx < 0 ? -36 : 6); s += rect(x0, 534, 30, 82, LOOK.amraD.pants, 12) + ell(x0 + 15, 540, 17, 12, LOOK.amraD.pants) + ell(x0 + 15 + sx * 4, 618, 21, 10, "#1c1c1c"); }
    return s;
  }
  const clipG = (id) => `<g id="${id}">${rect(-14, -16, 28, 64, "#2B3036", 10)}${rect(-4, 14, 8, 18, "#C8343B", 4)}<path d="M-16 -14 H16 L13 -30 H-13Z" fill="${CHROME}"/><path d="M-11 -30 v-7 M-5.5 -30 v-7 M0 -30 v-7 M5.5 -30 v-7 M11 -30 v-7" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/></g>`;
  const sweatG = () => `<g id="swt" opacity="0"><path d="M0 -16 Q12 2 0 10 Q-12 2 0 -16Z" fill="#7FC4E0" stroke="#4E9CBD" stroke-width="2"/></g>`;
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: svgAt(BX - 200, 300, 400, 400, benchBack()) },
      { Z: 1000, html: P2.el("amraB", LOOK.amraD, BX, BY) },
      { Z: 1000, html: svgAt(BX - 200, 300, 400, 400, benchFront()) + svgAt(-900, -200, 1400, 1000, zArm("abL", LOOK.amraD.shirt, S.a, 28) + zArm("abR", LOOK.amraD.shirt, S.a, 28)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()) },
      { Z: 1000, html: P2.el("senC", LOOK.senad, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lapS() + `<g id="cape">${capeG()}</g>`) + svgAt(-200, 0, 400, 600, sweatG()) },
      { Z: 1000, html: P2.el("kenS", LOOK.kenanA, LX, LY) + svgAt(-300, -200, 900, 1000, zArm("kcA", LOOK.kenan.shirt, S.b, 30) + clipG("clip")) },
    ]);
  }

  /* ================= ROOM: one frame ================= */
  const NIGHT = 2 * 60 + 47;
  const lying = (t) => 1 - E(c.sit, c.sit + 0.45, t, eo);          // 1 = asleep on his side, 0 = sitting up
  const nightOn = (t) => !inW(t, c.lamp, c.shop);                   // the lamp is on from "Ko je Senad" to the whip
  const phoneLit = (t) => t < c.lamp || inW(t, c.buzz, c.sit + 0.3); // the phone lights her face
  function poseRoom(t) {
    const B2 = t >= c.lapse;                                        // two weeks later
    /* the clock (+ the lapse: nights and days, the calendar flips 14 → 29), then 02:47 again */
    const lp = E(c.lapse, c.lapseEnd, t, lin), days = 15;
    let mins = NIGHT + 0.4 * t;
    if (B2) mins = t < c.lapseEnd ? NIGHT + lp * days * 1440 : NIGHT + 0.4 * (t - c.lapseEnd);
    poseClock("rc", CLK.x, CLK.y, mins);
    const dayNo = B2 ? Math.min(29, 14 + Math.floor(lp * 15.999)) : 14;
    { const e = byId("calN"); if (e && e.textContent !== String(dayNo)) e.textContent = String(dayNo); }
    const flipPh = inW(t, c.lapse, c.lapseEnd) ? (lp * 15.999) % 1 : 1; setA("calPg", "opacity", flipPh < 0.35 ? 1 : 0);
    setA("calPg", "transform", `translate(0 ${f1(-60 * flipPh)})`);
    /* v5: the room light stays put; ONLY the window shows the days passing: two smooth day/night cycles, the sun and the moon on one arc */
    const dayLight = 0;
    setA("winSky", "fill", "#2E4373"); setA("winDay", "opacity", 0); setA("winNight", "opacity", 1);
    const lapOn = inW(t, c.lapse, c.lapseEnd + 0.15);
    setA("winG", "transform", B2 ? `translate(${WSH} 0)` : "");
    if (lapOn && curC) {   /* v8: the night layer (Z 995) sits in front of the wall (Z 1060): project the window's glass onto it so the lit cut-out lines up with the glass at this closer camera */
      const r = (995 - curC.z) / (1060 - curC.z), X = (x) => curC.x + r * (x - curC.x), Y = (y) => curC.y + r * (y - curC.y);
      setA("winCut", "x", f1(X(WIN.x0 + WSH))); setA("winCut", "y", f1(Y(WIN.y0))); setA("winCut", "width", f1(r * (WIN.x1 - WIN.x0))); setA("winCut", "height", f1(r * (WIN.y1 - WIN.y0)));
    }
    setA("winLap", "opacity", lapOn ? 1 : 0);
    setA("winCut", "opacity", lapOn ? (E(c.lapse, c.lapse + 0.1, t) * (1 - E(c.lapseEnd - 0.3, c.lapseEnd + 0.1, t))).toFixed(3) : 0);
    if (lapOn) {
      const th = 0.4115 + 2 * Math.PI * 2 * lp, ts = th + Math.PI, cx = (WIN.x0 + WIN.x1) / 2;   // (inside #winG: the slide is the group's)
      const P = (a) => [cx + 150 * Math.sin(a), 138 - 260 * Math.cos(a)];
      const up = Math.cos(ts), dd = sm(-0.55, 0.55, up), dusk = Math.max(0, 1 - Math.abs(up) / 0.5) * 0.45;
      const mixHex = (a, b, q) => "#" + [0, 2, 4].map((i) => Math.round(lerp(parseInt(a.substr(1 + i, 2), 16), parseInt(b.substr(1 + i, 2), 16), q)).toString(16).padStart(2, "0")).join("");
      const sky = mixHex(mixHex("#2E4373", "#9FD3EA", dd), "#D98A78", dusk);
      setA("lapSky", "fill", sky); setA("lapMoonC", "fill", sky);
      setA("lapStars", "opacity", (1 - dd).toFixed(3)); setA("lapHill", "fill", mixHex("#1F2E50", "#7FB07A", dd));
      const [mx, my] = P(th), [sx, sy] = P(ts);
      setA("lapMoon", "transform", `translate(${f1(mx)} ${f1(my)})`); setA("lapSun", "transform", `translate(${f1(sx)} ${f1(sy)})`);
    }
    /* the light: night with the phone's hole · the lamp flips it off at once (a hard cut) · the lapse flickers with the days */
    const lamp = !nightOn(t);
    setA("shade", "fill", lamp ? "#FFE08A" : "#C9A35A");
    setA("nightR", "opacity", lamp ? 0 : 0.66);
    const lit = phoneLit(t) && !inW(t, c.lapse, c.read);
    setA("hole", "r", lit ? 175 : 0);
    const ns = inW(t, c.buzz, c.read + 0.1); setA("hole2", "r", ns ? 120 : 0); setA("nsScr", "fill", ns ? "#E9EEF8" : "#232327");
    setA("nsPh", "opacity", B2 && t < c.read ? 1 : 0);
    setA("nsPh", "transform", ns ? `translate(${f1(2 * Math.sin(t * 90) * (1 - E(c.buzz, c.buzz + 0.3, t)))} 0)` : "");

    /* ---- Kenan: asleep on his side (rotated on the neck, under the blanket to the chin), then he sits up ---- */
    const ly = lying(t), rot = -72 * ly, dy = 80 * ly;
    const kw = byId("kenW"), tr = `translate(0px,${f1(dy)}px) rotate(${f1(rot)}deg)`; if (kw.__t !== tr) { kw.style.transform = tr; kw.__t = tr; }
    const snore = Math.sin(t * 2.4);
    const ks = { mood: "closed", blink: 1, bob: ly ? 0 : 1.2 * Math.sin(t * 2), head: ly ? 3 * snore : 0, noL: 1, noR: 1, drool: 0, zz: 0 };
    if (t < c.lamp) {                                                 // drooling, snoring, a happy sleep smile
      ks.drool = inW(t, c.kd - 0.3, c.lamp) ? 0.4 + 0.6 * E(c.kd - 0.3, c.kd + 0.6, t) : 0.25;
      ks.zz = inW(t, c.ks - 0.1, c.lamp) ? 0.6 + 0.4 * Math.abs(snore) : 0;
      ks.mood = inW(t, c.ks + 0.6, c.lamp) ? "happy" : "closed";
      ks.head = 3 * snore + (inW(t, c.ks, c.ks + 0.5) ? 4 * Math.sin((t - c.ks) * 12) : 0);
    } else if (t < c.shop) {                                          // lamp on, the phone in his face: he talks in his sleep, eyes shut
      ks.mood = inW(t, LS("k1") - 0.05, LE("k1") + 0.2) ? "closed" : "closed";
      ks.head = 2 * Math.sin(t * 3); ks.drool = 0.5;
    } else if (t < c.sit) {                                           // two weeks later: asleep again
      ks.drool = 0.3; ks.zz = t > c.lapseEnd ? 0.5 + 0.4 * Math.abs(snore) : 0;
      if (t > c.read) { ks.mood = "closed"; ks.zz = 0; }
      if (t >= c.kz - 0.1) { ks.drool = 0.4 + 0.6 * E(c.kz - 0.1, c.kz + 0.5, t); ks.zz = 0.6 + 0.4 * Math.abs(snore); ks.head = 3 * snore; }   // v8: snoring, drooling (hook callback)
    } else {                                                          // sitting up, awake: the phone in his hands, then to us
      const awake = t >= c.sit + 0.12;
      Object.assign(ks, { blink: awake ? blink(t, 0.6) : 1, mood: awake ? (t >= c.face ? "smirk" : "flat") : "closed", look: t >= c.face ? 0 : -3, lookY: t >= c.face ? 0 : 6, faceY: t >= c.face ? 0 : 4, head: t >= c.face ? 0 : 2 + Math.sin(t * 1.4), phone: inW(t, c.got, c.face) ? 1 : 0, noL: inW(t, c.grab - 0.02, c.got) ? 1 : 0, noR: 0 });   // v8: the phone is his from the snatch (c.got); his own left arm is the snatch arm meanwhile
    }
    const shg = t >= c.shrug ? E(c.shrug, c.shrug + 0.3, t, eo) : 0, br = Math.sin((t - c.shrug) * 4.2);
    if (shg > 0) Object.assign(ks, { mood: "innocent", look: 0, lookY: 0, faceY: 0, phone: 0, noL: 1, noR: 1, bob: 7 * shg + 1.5 * br * shg, head: 7 * shg + 1.5 * br * shg, blink: blink(t, 0.6) });
    /* v5: the snap: he flinches (fear) · the slaps: his head jolts, his hands come up to guard · then he scrambles out, off right */
    const fl = t >= c.snap ? E(c.snap, c.snap + 0.16, t, eo) : 0, gd = t >= c.snap ? E(c.snap, c.snap + 0.2, t, eo) : 0;
    const hitK = (q) => (t >= q && t < q + 0.3 ? Math.sin(Math.PI * clamp((t - q - 0.04) / 0.22)) : 0), hk = hitK(c.hit1) + hitK(c.hit2) + hitK(c.hit3);
    const rn = t >= c.run ? E(c.run, c.run + 0.55, t, (x) => x * x) : 0, running = rn > 0;
    if (fl > 0) Object.assign(ks, { mood: "fear", look: -5, lookY: 0, lean: 7 * fl + 5 * hk, x: 14 * fl + 8 * hk, head: 7 + 4 * fl + 8 * hk, bob: 7 + 1.5 * br, blink: 0 });
    if (running) Object.assign(ks, { x: 14 + 640 * rn, bob: 7 + 40 * Math.sin(Math.PI * clamp(rn * 1.6)), lean: 12, head: 6, noL: 0, noR: 0, armL: 50 * Math.sin(t * 28), armR: -50 * Math.sin(t * 28), legL: 30 * Math.sin(t * 28), legR: -30 * Math.sin(t * 28), mood: "fear", look: 6 });
    P2.pose(byId("kenB"), ks);
    ["ksL", "ksR"].forEach((id, side) => {
      setA(id, "opacity", shg > 0 && !running ? 1 : 0); if (!(shg > 0) || running) return;
      const S0 = shoulder(KX, KY, 1, ks, side), sg = side ? 1 : -1;
      const rest = [S0[0] - sg * 6, S0[1] + 118], up = [S0[0] + sg * 96, S0[1] - 6 - 4 * br];
      let H = [lerp(rest[0], up[0], shg), lerp(rest[1], up[1], shg)];
      if (gd > 0) { const G = [KX + (ks.x || 0) - sg * 14 - 34, KY - 432 + 96 - (ks.bob || 0)]; H = [lerp(H[0], G[0] + (side ? 40 : -10), gd), lerp(H[1], G[1] + (side ? 10 : 30), gd)]; }
      drawArm(id, S0, H, side, { need: 150, down: 1, sleeve: -0.42 });
      byId(id).querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) scale(${side ? 1 : -1} 1) rotate(${f1(-8 * shg)})`);
    });
    /* the blanket: up to his chin while he lies; it slides to his waist when he sits up */
    const yR = lerp(476, 404, ly), yL = 476;
    setA("blk", "d", `M-372 ${yL + 8} Q-260 ${yL - 18} -150 ${yL - 4} Q-60 ${yL + 6} 0 ${yL - 2} Q${f1(70)} ${f1(lerp(yL, yR + 30, ly))} 120 ${f1(yR + 14)} Q190 ${f1(yR - 18)} 280 ${f1(yR - 6)} Q352 ${f1(yR)} 372 ${f1(yR + 40)} L380 640 L-380 640Z`);
    setA("blkF", "d", `M-250 ${yL + 30} Q-180 ${yL + 50} -110 ${yL + 34} M180 ${f1(yR + 40)} Q240 ${f1(yR + 62)} 320 ${f1(yR + 44)}`);

    /* ---- Amra: propped up against the headboard; reading (phone pose) → the shove → confusion → asleep → reads → over his shoulder ---- */
    const st = { mood: "flat", look: 2, lookY: 6, faceY: 4, bob: 1.3 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.8), phone: 1, x: 0 };
    if (t < c.lamp) {
      if (t < c.p1) Object.assign(st, { mood: "flat" });
      else if (t < c.p2) Object.assign(st, { mood: "flat", eyebrow: 1 });
      else if (t < c.p3) Object.assign(st, { mood: "stern", blink: inW(t, c.p2 + 0.05, c.p2 + 0.12) || inW(t, c.p2 + 0.22, c.p2 + 0.28) ? 1 : 0, head: 1.5 * Math.sin(t * 9) * (1 - E(c.p2, c.p2 + 0.5, t)) });
      else Object.assign(st, { mood: "angry", boil: 0.5 * E(c.p3, c.p3 + 0.4, t), tt: t, head: 1.2 * Math.sin(t * 14), blink: 0 });
      if (st.eyebrow) Object.assign(st, { mood: "smirk" });
    } else if (t < c.shop) {
      const k = E(c.lamp, c.lamp + 0.16, t, eo);
      Object.assign(st, { phone: 0, noR: 1, mood: t < c.what ? "angry" : "yell", look: 7, lookY: t < c.what ? 2 : -1, faceX: 5, head: t < c.what ? 4 * k : -6, x: 30 * k, boil: t < c.what ? 0.6 : 0, tt: t });
      if (t >= c.what) Object.assign(st, { headX: 0, blink: inW(t, c.what + 0.4, c.what + 0.48) ? 1 : 0 });
    } else if (t < c.buzz) {
      Object.assign(st, { phone: 0, mood: "closed", blink: 1, head: -8 + 1.5 * Math.sin(t * 1.1), lookY: 0, faceY: 0 });
    } else if (t < c.read) {
      Object.assign(st, { phone: 0, mood: "flat", look: 6, lookY: 4, faceX: 3, head: -2, blink: blink(t, 0.3) });
    } else if (t < c.sit) {
      Object.assign(st, { phone: 1, mood: "menace", look: 0, lookY: 6, faceY: 4, head: -3, blink: 0 });   // v8: annoyed, half-open eyes (was "dead")
    } else {
      const lean = E(c.sit + 0.3, c.sit + 0.8, t, eo);
      Object.assign(st, { phone: t < c.grab + 0.1 ? 1 : 0, mood: t >= LS("a7") - 0.1 ? "dead" : t < c.grab + 0.1 ? "menace" : "stern", look: 7 * lean, lookY: lerp(2, 7, lean) * (t < LS("a7") - 0.1 ? 1 : 0.2), faceX: 5 * lean, x: 70 * lean, lean: 8 * lean, head: 6 * lean, blink: blink(t, 1.1) });
      if (t >= c.cross) {   // v5: arms crossed, she tilts away and moves left (no turn-away), an angry glare at him
        const m = E(c.turn, c.turn + 0.4, t);
        Object.assign(st, { mood: "angry", look: lerp(7, 6, m), lookY: 0, noL: 1, noR: 1, x: lerp(70, -15, m), lean: lerp(8, -6, m), head: lerp(4, -8, m) + 1.5 * Math.sin(t * 9) * (1 - m), faceX: 5 });
        if (t >= c.tw) {   // v8: on "Ma i ti priviđaš" her head turns slowly back to him (arms stay crossed) + an eye twitch
          const r = E(c.tw, c.tw + 0.9, t), tw = inW(t, c.twitch, c.twitch + 0.05) || inW(t, c.twitch + 0.13, c.twitch + 0.17), jit = inW(t, c.twitch, c.twitch + 0.3) ? 1.5 * Math.sin((t - c.twitch) * 70) : 0;
          Object.assign(st, { mood: "menace", look: lerp(6, 8, r), faceX: lerp(5, 6, r), lean: lerp(-6, -3, r), head: lerp(-8, 3, r) + jit, blink: tw ? 1 : 0 });
        }
      }
      if (t >= c.snap) {    // v5: the cheetah snap: she whips to him (0.18 s), furious, both arms up
        const q = E(c.snap, c.snap + 0.18, t, eo);
        Object.assign(st, { mood: "furious", look: 8, lookY: 0, faceX: 6, x: lerp(-15, 95, q), lean: lerp(-3, 10, q), head: lerp(3, 7, q) + 2 * Math.sin(t * 15) * q, blink: 0 });   // v8: from her turned-back head
      }
      if (t >= c.chase) { const q = E(c.chase, c.chase + 0.6, t, (x) => x * x); Object.assign(st, { x: 95 + 780 * q, bob: 40 * Math.sin(Math.PI * clamp(q * 1.6)), lean: 12, legL: 30 * Math.sin(t * 28), legR: -30 * Math.sin(t * 28) }); }
    }
    /* ★ she crosses her arms, then TURNS HER BACK to him: the front squashes to 0 (0.2 s), the back view opens from 0 (0.2 s) */
    const chasing = t >= c.chase;
    if (chasing) Object.assign(st, { noL: 0, noR: 0, armL: 150 + 20 * Math.sin(t * 28), armR: -150 - 20 * Math.sin(t * 28) });   // her own arms, up, running
    P2.pose(byId("amra"), st);
    P2.pose(byId("amraBk"), { on: false });
    /* v8: "Daj to vamo": he snatches the phone out of her hand (0.2 s: out 0.1 s, back 0.1 s) with a horizontal smear + speed lines */
    { const on = inW(t, c.grab - 0.02, c.got);
      setA("kgG", "opacity", on ? 1 : 0);
      let v = 0, H = null, dir = 0;
      if (on) {
        const lyN = lying(t), a = -72 * lyN * Math.PI / 180, dyN = 80 * lyN;
        const KP = (q) => { const x = q[0] - NECK[0], y = q[1] - NECK[1]; return [NECK[0] + x * Math.cos(a) - y * Math.sin(a), NECK[1] + x * Math.sin(a) + y * Math.cos(a) + dyN]; };
        const S0 = KP(shoulder(KX, KY, 1, ks, 0));
        const P = [AX + (st.x || 0) + 14, AY - 432 + 254 - (st.bob || 0)];          // her phone (the figure's armsPhone), the grip on its right edge
        const C = KP([KX + (ks.x || 0) - 18, KY - 432 + 262 - (ks.bob || 0)]);      // where his own phone pose holds it
        const R0 = [S0[0] + 16, S0[1] + 64], mid = c.grab + 0.1;
        if (t < mid) { const u = E(c.grab - 0.02, mid, t, eo); H = [lerp(R0[0], P[0], u), lerp(R0[1], P[1], u)]; v = Math.sin(Math.PI * clamp((t - c.grab + 0.02) / 0.14)); dir = -1; }
        else { const u = E(mid, c.got, t, e3); H = [lerp(P[0], C[0], u), lerp(P[1], C[1], u)]; v = Math.sin(Math.PI * u); dir = 1; }
        drawArm("kgA", S0, H, 0, { need: 150 });
        setA("kgPh", "opacity", t >= mid ? 1 : 0); setA("kgPh", "transform", `translate(${f1(H[0] - 16)} ${f1(H[1] - 6)}) rotate(${f1(t >= mid ? -8 : 0)})`);
      }
      setA("ksmearG", "stdDeviation", `${f1(14 * v)} 0`); setA("kgG", "filter", v > 0.05 ? "url(#ksmear)" : "none");
      setA("kgS", "opacity", on ? (0.9 * v).toFixed(3) : 0);
      if (on && v > 0) setA("kgS", "transform", dir < 0 ? `translate(${f1(H[0] + 40)} ${f1(H[1])}) scale(-1 1)` : `translate(${f1(H[0] - 40)} ${f1(H[1])})`); }
    /* the smear on the snap: a horizontal blur on her + speed lines trailing left */
    { const sq = t >= c.snap && t < c.snap + 0.34 ? (t < c.snap + 0.18 ? Math.sin(Math.PI * (t - c.snap) / 0.18) : 0) : 0, sl = t >= c.snap && t < c.snap + 0.34 ? 1 - E(c.snap + 0.12, c.snap + 0.34, t, lin) : 0;
      const fs = sq > 0.05 ? `blur-x:${sq.toFixed(2)}` : "";
      const am = byId("amra"); if (am.__fs !== fs) { am.style.filter = fs ? "url(#asmear)" : "none"; am.__fs = fs; }
      setA("asmearG", "stdDeviation", `${f1(14 * sq)} 0`); setA("acG", "filter", fs ? "url(#asmear)" : "none");
      setA("spd", "opacity", sl.toFixed(3)); if (sl > 0) setA("spd", "transform", `translate(${f1(AX + (st.x || 0) - 55 - 50 * (1 - sl))} ${f1(AY - 432 + 120)})`); }
    const cr = t >= c.cross && !chasing;
    setA("acG", "opacity", cr ? 1 : 0);
    let pil = null;
    if (cr) {
      const k = E(c.cross, c.cross + 0.25, t, eo), X0 = AX + (st.x || 0), by = AY - 432 + 262 - (st.bob || 0);
      const A = shoulder(AX, AY, 1, st, 0), B = shoulder(AX, AY, 1, st, 1);
      let HL = [lerp(A[0] + 4, X0 + 46, k), lerp(A[1] + 120, by - 8, k)], HR = [lerp(B[0] - 4, X0 - 46, k), lerp(B[1] + 120, by + 12, k)];
      if (t >= c.snap) {     // both arms up (fists by her head), then three slaps on him, then the pillow throw
        const q = E(c.snap, c.snap + 0.16, t, eo), w = 3 * Math.sin(t * 17);
        const UL = [A[0] - 46, A[1] - 120 + w], UR = [B[0] + 46, B[1] - 128 - w];
        HL = [lerp(HL[0], UL[0], q), lerp(HL[1], UL[1], q)]; HR = [lerp(HR[0], UR[0], q), lerp(HR[1], UR[1], q)];
        const KH = [KX + (ks.x || 0) - 20, KY - 432 + 110 - (ks.bob || 0)];
        const slap = (q0, side) => { if (t < q0 - 0.08 || t >= q0 + 0.24) return; const u = Math.sin(Math.PI * clamp((t - q0 + 0.08) / 0.32)); if (side) HR = [lerp(HR[0], KH[0], u), lerp(HR[1], KH[1], u)]; else HL = [lerp(HL[0], KH[0] - 30, u), lerp(HL[1], KH[1] + 20, u)]; };
        slap(c.hit1, 1); slap(c.hit2, 0); slap(c.hit3, 1);
        if (t >= c.throw - 0.25) {   // she grabs the pillow up, the arm winds back, then throws it after him (off right)
          const g = E(c.throw - 0.25, c.throw - 0.1, t), f = E(c.throw - 0.1, c.throw + 0.08, t, eo);
          HR = [lerp(lerp(HR[0], B[0] - 10, g), B[0] + 120, f), lerp(lerp(HR[1], B[1] - 150, g), B[1] - 40, f)];
          if (t < c.throw + 0.02) pil = { x: HR[0], y: HR[1] - 20, s: g, r: -20 * g };
        }
      }
      drawArm("acL", A, HL, 0, { need: 140 });
      drawArm("acR", B, HR, 1, { need: 140 });
      setA("acG", "transform", "");
    }
    if (t >= c.throw + 0.02 && t < c.throw + 0.9) { const B = shoulder(AX, AY, 1, st, 1), u = (t - c.throw - 0.02) / 0.6; pil = { x: B[0] + 130 + 900 * u, y: B[1] - 60 - 140 * u + 160 * u * u, s: 1, r: 540 * u }; }
    setA("thrP", "opacity", pil ? Math.min(1, pil.s * 1.4).toFixed(2) : 0);
    if (pil) setA("thrP", "transform", `translate(${f1(pil.x)} ${f1(pil.y)}) rotate(${f1(pil.r)}) scale(${Math.max(0.05, pil.s).toFixed(2)})`);
    /* the chase back across (in front of the bed, on the floor): he runs in from the right, she follows with the pillow up */
    { const run = (id, t0, look, dur) => { const u = (t - t0) / dur; if (u < 0 || u > 1.1) { P2.pose(byId(id), { on: false }); return null; }
        const x = lerp(430, -820, u), r = Math.sin(t * 28);
        P2.pose(byId(id), Object.assign({ x, bob: 10 * Math.abs(r), lean: -12, head: -6, legL: 32 * r, legR: -32 * r, armL: -50 * r, armR: 50 * r, look: -7, flip: false }, look)); return x; };
      const K = c.chaseK || 1;   // v6: the run-back slowed with the longer CTA
      run("kenR", c.back, { mood: "fear", blink: 0 }, 1.5 * K);
      const ax = run("amraR", c.back + (K > 1 ? 0.8 : 0.4), { mood: "furious", noR: 1, armL: 0, blink: 0 }, K > 1 ? 2.3 * K : 1.9);   // she is slower: still in frame at the end
      setA("ruA", "opacity", ax === null ? 0 : 1); setA("ruP", "opacity", ax === null ? 0 : 1);
      if (ax !== null) { const r = Math.sin(t * 9), S1 = [ax + 48, RUNY - 432 + 206 - 10 * Math.abs(Math.sin(t * 28))], H = [S1[0] + 30, S1[1] - 130 + 20 * r];
        drawArm("ruA", S1, H, 1, { need: 140 }); setA("ruP", "transform", `translate(${f1(H[0])} ${f1(H[1] - 40)}) rotate(${f1(-25 + 30 * r)})`); } }
    /* the shove: her viewer-right arm out, his phone into his face */
    const sh = inW(t, c.lamp, c.shop);
    setA("amPhG", "opacity", sh ? 1 : 0);
    if (sh) {
      const SR = shoulder(AX, AY, 1, st, 1), k = E(c.lamp, c.lamp + 0.18, t, eo), back = E(LS("k1") - 0.1, LS("k1") + 0.25, t);
      const H = [lerp(SR[0] + 40, 30, k * (1 - 0.85 * back)) + 6 * Math.sin(t * 20) * (1 - back), lerp(SR[1] + 90, 380, k) + 120 * back];
      drawArm("amA", SR, H, 1, { need: 150 });
      setA("amPh", "transform", `translate(${f1(H[0] + 18)} ${f1(H[1] - 34)}) rotate(${f1(-8 + 4 * Math.sin(t * 20) * (1 - back))})`);
    }
  }

  /* ================= SHOP: one frame ================= */
  function poseShop(t) {
    poseClock("sc", SCLK.x - 200, SCLK.y, 7 * 60 + 0.5 * (t - c.shop));
    /* Senad: innocent, a bit nervous; he glances at her and swallows (sweat); holds his phone in the app part */
    const glance = inW(t, c.gl, c.k2 - 0.1), app = inW(t, c.phIn - 0.1, c.phOut);
    const s = { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: glance ? "fearD" : t >= LS("k2") ? "surprised" : "innocent", look: glance ? -7 : 4, faceX: glance ? -4 : 2, lookY: app ? 6 : -1, bob: 1.1 * Math.sin(t * 2), head: (glance ? -4 : 2) + 1.2 * Math.sin(t * 1.3) - (inW(t, LS("k2"), c.phIn) ? 3 * Math.sin(t * 6) : 0), blink: glance ? 0 : blink(t, 0.4) };
    P2.pose(byId("senC"), s);
    const sw = clamp((t - c.gl - 0.2) / 0.9); setA("swt", "opacity", sw > 0 && sw < 1 ? 1 : 0); setA("swt", "transform", `translate(${f1(-58 + 2 * sw)} ${f1(DY - 432 + SIT + 80 + 50 * sw * sw)})`);
    setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2))})`);
    /* Amra on the bench: arms crossed, staring at Senad, she does NOT blink */
    const a = { sit: SITB, noLegs: 1, noL: 1, noR: 1, mood: "menaceX", look: 7, lookY: 0, faceX: 4, bob: 1.0 * Math.sin(t * 2), head: 2, blink: 0 };   // v5: v3's stare, a bit angrier
    P2.pose(byId("amraB"), a);
    const A = shoulder(BX, BY, 1, a, 0), B = shoulder(BX, BY, 1, a, 1), by = BY - 432 + 262 + SITB - (a.bob || 0);
    drawArm("abL", A, [BX + 46, by - 8], 0, { need: 140 }); drawArm("abR", B, [BX - 46, by + 12], 1, { need: 140 });
    /* Kenan: the trimmer up the side of Senad's head, strokes; he turns to Senad on k2 */
    const talk = inW(t, LS("k0") - 0.1, LE("k0") + 0.1) || inW(t, LS("k2") - 0.1, c.phOut);
    const k = { noL: 1, mood: talk ? "smirk" : "flat", look: talk ? -6 : -4, faceX: -4, lookY: talk ? 1 : 3, bob: 1.3 * Math.sin(t * 1.9 + 1), head: -2 + 1.4 * Math.sin(t * 1.4), blink: blink(t, 2.1), lean: -3 };
    P2.pose(byId("kenS"), k);
    const SL = shoulder(LX, LY, 1, k, 0), stroke = talk ? 0 : Math.abs(Math.sin((t - c.shop) * 3.2));
    const H = talk ? [LX - 90, LY - 280] : [82 + 6 * stroke, DY - 432 + SIT + 140 - 70 * stroke];
    drawArm("kcA", SL, H, 0, { need: 170, down: 1 });
    setA("clip", "transform", `translate(${f1(H[0] + 6)} ${f1(H[1] - 8)}) rotate(${f1(talk ? -10 : -4)})`);
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  /* the top half is the scene while the phone is held low: faces sit at screen y ≈ 420–560 */
  const face = (wx, wy, k, sy = 470) => cam(wx, wy + (960 - sy) / k, k);
  const SH = {
    hook: face(-30, 300, 1.55, 520), hook2: face(-40, 290, 1.75, 500),
    p1: face(AX, AFACE[1], 2.5), p2: face(AX, AFACE[1], 3.2), p3: face(AX, AFACE[1], 4.0),
    ken: face(70, 400, 2.4), ken2: face(70, 400, 2.7),
    wide: cam(-150, 330, 1.3), shove: cam(-40, 320, 1.7), kenC: cam(-20, 330, 2.3), what: face(AX + 30, AFACE[1], 3.0, 700),
    lapse: cam(170, 150, 1.0), sitW: cam(10, 300, 1.75), two: face(40, 280, 1.9, 520), kface: cam(KX, KY - 432 + 106, 3.3), shrug: cam(KX - 20, KY - 432 + 190, 2.6), snapC: cam(45, KY - 432 + 190, 2.45),
    /* v8 (owner notes): the tight lapse on the bed + calendar + window · a8 in three shots (her eye · behind the banner · Kenan drooling) · the push through the taps · the shrug two-shot */
    lapse8: cam(162, 245, 1.33), lapse8b: cam(160, 250, 1.37),
    eye: face(AX + 10, AFACE[1], 2.9, 600), eye2: face(AX + 10, AFACE[1], 3.25, 600), banW: face(AX + 10, AFACE[1], 3.5, 600),
    kz: face(110, 410, 3.0, 900), kz2: face(105, 410, 3.35, 900), grabC: cam(0, 330, 2.3), two2: face(40, 280, 2.15, 520), shrug8: cam(20, 350, 1.72),
    swide: cam(-75, 330, 1.35), s1: cam(-10, 330, 2.0), stare: cam(BX + 10, BY - 432 + SITB + 106, 3.4), k2: cam(110, 320, 2.0), app: face(60, 330, 1.7, 420),
  };
  const WH = 0.16;
  const whipIn = (C0, t, t0, dir = 1, amp = 480) => { const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C0, { x: C0.x - dir * amp * i * i * i }); };
  const whipOut = (C0, t, t1, dir = 1, amp = 480) => { const o = clamp((t - (t1 - WH)) / WH); return Object.assign({}, C0, { x: C0.x + dir * amp * o * o * o }); };
  function shot(t) {
    const W = (A, B, t0, d = 0.24, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.shop) {
      let C0 = mixC(SH.hook, SH.hook2, E(0, c.chat + 0.3, t, eo));
      if (t >= c.p1) C0 = W(SH.hook2, SH.p1, c.p1, 0.14, eo);
      if (t >= c.kd) C0 = W(SH.p1, mixC(SH.ken, SH.ken2, sm(c.kd, c.p2, t)), c.kd, 0.26);
      if (t >= c.p2) C0 = W(SH.ken2, SH.p2, c.p2, 0.16, eo);
      if (t >= c.ks) C0 = W(SH.p2, mixC(SH.ken, SH.ken2, sm(c.ks, c.p3, t)), c.ks, 0.26);
      if (t >= c.p3) C0 = W(SH.ken2, SH.p3, c.p3, 0.14, eo);
      if (t >= c.lamp) C0 = mixC(SH.wide, SH.shove, E(c.lamp, c.lamp + 0.3, t, eo));
      if (t >= LS("k1") - 0.1) C0 = W(SH.shove, SH.kenC, LS("k1") - 0.1, 0.3);
      if (t >= c.what) C0 = W(SH.kenC, SH.what, c.what, 0.18, eo);
      C0 = jolt(C0, t, c.lamp, 1.2);
      return { s: "room", C: whipOut(drift(C0, t, 0.35), t, c.shop, 1, 520) };
    }
    if (t < c.lapse) {
      let C0 = whipIn(mixC(SH.swide, Object.assign({}, SH.swide, { z: SH.swide.z + 20 }), sm(c.shop, LS("s1"), t)), t, c.shop, 1, 420);
      if (t >= LS("s1") - 0.1) C0 = W(C0, SH.s1, LS("s1") - 0.1, 0.3);   // Kenan asks first in the wide (k0)
      if (t >= c.stare) C0 = W(SH.s1, SH.stare, c.stare, 0.16, eo);
      if (t >= c.k2) C0 = W(SH.stare, SH.k2, c.k2, 0.26);
      if (t >= c.phIn - 0.1) C0 = W(SH.k2, SH.app, c.phIn - 0.1, 0.3);
      return { s: "shop", C: whipOut(drift(C0, t, 0.3), t, c.lapse, 1, 520) };
    }
    {
      const LP = mixC(SH.lapse8, SH.lapse8b, sm(c.lapse, c.lapseEnd, t));   // v8: close on the bed, a slow push while the days pass
      let C0 = whipIn(LP, t, c.lapse, 1, 420);
      if (t >= c.lapseEnd - 0.2) C0 = W(LP, SH.hook, c.lapseEnd - 0.2, 0.4);
      if (t >= c.read) C0 = W(SH.hook, mixC(SH.eye, SH.eye2, sm(c.read, c.ban, t)), c.read, 0.16, eo);   // v8: punch on her annoyed eye, lit by the phone
      if (t >= c.ban) C0 = W(SH.eye2, SH.banW, c.ban, 0.5);                                               // … behind the banner phone (soft)
      if (t >= c.kz) C0 = W(SH.banW, mixC(SH.kz, SH.kz2, sm(c.kz, c.sit, t)), c.kz, 0.26);                // … Kenan snoring, drooling
      if (t >= c.sit - 0.05) C0 = W(mixC(SH.kz, SH.kz2, sm(c.kz, c.sit, c.sit - 0.05)), SH.grabC, c.sit - 0.05, 0.3);   // v8: both of them, close, for the snatch
      if (t >= c.stIn - 0.1) C0 = W(SH.grabC, mixC(SH.two, SH.two2, sm(c.stIn, c.stOut, t)), c.stIn - 0.1, 0.35);   // v8: keeps pushing in through the taps
      if (t >= c.stOut) C0 = W(SH.two2, cam(-20, 300, 2.1), c.stOut, 0.25);
      if (t >= c.face - 0.05) C0 = W(cam(-20, 300, 2.1), SH.shrug8, c.face - 0.05, 0.22, eo);           // v8: both of them in the shrug
      if (t >= c.snap) C0 = W(SH.shrug8, SH.snapC, c.snap, 0.2, eo);
      /* v5: under the glass the camera tilts up quickly (inside the glass fade) so the fight and the chase play in the free bottom third under the CTA text, then keeps drifting */
      if (t >= c.cta) C0 = mixC(mixC(SH.snapC, cam(30, 20, 1.75), E(c.cta, c.cta + 0.6, t, eo)), cam(-10, 0, 1.62), E(c.cta + 0.6, DUR, t, (x) => x * (2 - x)));   // the room keeps moving under the glass CTA
      C0 = jolt(C0, t, c.buzz, 0.5);
      return { s: "room", C: drift(C0, t, 0.35) };
    }
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter><filter id="asmear" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur id="asmearG" stdDeviation="0 0"/></filter><filter id="ksmear" x="-40%" y="-20%" width="180%" height="140%"><feGaussianBlur id="ksmearG" stdDeviation="0 0"/></filter></defs></svg>`;
    roomSet(); shopSet();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.lamp - 0.02, c.lamp + 0.32], [c.p1 - 0.02, c.p1 + 0.2], [c.p2 - 0.02, c.p2 + 0.2], [c.p3 - 0.02, c.p3 + 0.2], [c.stare - 0.02, c.stare + 0.2], [c.face - 0.07, c.face + 0.2], [c.what - 0.02, c.what + 0.22], [c.read - 0.02, c.read + 0.2], [c.sit - 0.07, c.got + 0.1]];
  const POSE = { room: poseRoom, shop: poseShop };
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
    if (p.s !== sh.s) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; dialogue only ================= */
  const amraX = (t) => (t >= c.sit ? AX + lerp(70 * E(c.sit + 0.3, c.sit + 0.8, t, eo), -15, t >= c.cross ? E(c.turn, c.turn + 0.4, t) : 0) : t >= c.lamp ? AX + 30 : AX);
  const HEAD = {
    amra: (t) => ({ Zl: 1000, x: amraX(t), y: AY - 392 }), kenB: (t) => (lying(t) > 0.5 ? { Zl: 1000, x: 60, y: 365 } : { Zl: 1000, x: KX, y: KY - 392 }),
    senC: () => ({ Zl: 1000, x: 0, y: DY - 392 + SIT }), kenS: () => ({ Zl: 1000, x: LX, y: LY - 392 }),
  };
  const BE = (id, x = 0.15) => LE(id) + x;
  const BUBS = [
    { who: "amra", a: -0.1, b: BE("a1"), lines: ["ŠTA?", "Ko je Senad?!"], at: LS("a1") + 0.3 },
    { who: "amra", a: LS("a5") - 0.05, b: BE("a5", 0.1), lines: ["KO JE SENAD?"], at: LS("a5") + 0.3 },
    { who: "kenB", a: LS("k1") - 0.05, b: BE("k1", 0.08), lines: ["…fade.", "Kratko sa strane."], at: LS("k1") + 0.4 },
    { who: "amra", a: LS("aw") - 0.05, b: Math.min(BE("aw", 0.2), c.shop - 0.05), lines: ["ŠTA?!"], at: LS("aw") + 0.1 },
    { who: "kenS", a: LS("k0") - 0.05, b: BE("k0", 0.08), lines: ["Brate, šta mi radiš?"], at: LS("k0") + 0.3 },
    { who: "senC", a: LS("s1") - 0.05, b: BE("s1", 0.08), lines: ["Brate, razgovor", "za posao u osam."], at: LS("s1") + 0.3 },
    { who: "kenS", a: LS("k2") - 0.05, b: BE("k2", 0.1), lines: ["Vala, od danas se", "zakazuješ u Chairu."], at: LS("k2") + 0.3 },
    { who: "amra", a: LS("a8") - 0.05, b: BE("a8", 0.1), lines: ["Evo ga opet.", "Senad, u sedam."], at: LS("a8") + 0.2 },
    { who: "kenB", a: LS("k3") - 0.05, b: BE("k3", 0.1), lines: ["Daj to vamo."], at: LE("k3") },
    { who: "amra", a: LS("a7") - 0.05, b: BE("a7", 0.08), lines: ["I dalje ti", "ne vjerujem."], at: LS("a7") + 0.2 },
    { who: "kenB", a: LS("k5") - 0.05, b: Math.min(BE("k5", 0.08), c.snap), lines: ["Ma i ti priviđaš."], at: LS("k5") + 0.2 },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      if (B.who === "up") { B.Tp = 230; B.Bm = B.Tp + H; continue; }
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
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2; let tx, ty;
    if (B.who === "up") { tx = 640; ty = B.Tp - 70; }
    else { const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); tx = bx + dx * m; ty = B.Bm + dy * m; }
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  /* ================= the portrait for the app (the 2D Kenan) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 235" width="360" height="470"><rect x="-10" y="10" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.kenan, "#F4E2BE"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot };
  build();
})();
