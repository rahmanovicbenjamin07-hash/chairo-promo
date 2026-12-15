/* lib/policajac2d.js: "Sin ili kći" v2, the drawn 2.5D world (flat matte layers at depths, one multiplane camera, the people from
   lib/people2d.js, centred speech bubbles instead of mouths). ONE situation in time order, two places.
       screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips):
     ROAD   the policeman at the window of the little red car
     GO     the same road from the side: he stops the traffic and waves Filip through
     FRONT  the car brakes in front of a building; the camera tilts up to BORIS, FRIZERSKI SALON
     SHOP   Boris's shop: Filip's chair, the next chair, the door, the cap's hook; also the counter shot with Boris's phone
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
  const wT = (id, w) => LINES[id].times[LINES[id].text.indexOf(w)];
  const L2 = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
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

  /* ================= the police things (the SAME cap, jacket, cuffs everywhere) ================= */
  const NAVY = "#27406B", NAVYD = "#1B2E50", UNI = "#5B8CC4";
  /* the cap: the origin = the middle of the band's lower edge; as wide as his head */
  const capS = () => path("M-62 -16 Q-100 -46 -76 -62 Q-40 -86 0 -86 Q40 -86 76 -62 Q100 -46 62 -16Z", NAVY) + path("M-62 -16 Q-100 -46 -76 -62 Q-62 -70 -46 -76 Q-70 -48 -44 -16Z", "rgba(255,255,255,.08)") + rect(-65, -24, 130, 26, NAVYD, 8) + rect(-65, -24, 130, 6, GOLD, 3) + path("M-58 -2 Q0 -12 58 -2 Q52 18 0 20 Q-52 18 -58 -2Z", "#10131A") + circ(0, -44, 15, GOLD) + circ(0, -44, 8, "#B8863A");
  const badgeS = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${path("M0 -34 Q18 -24 32 -26 Q36 12 0 36 Q-36 12 -32 -26 Q-18 -24 0 -34Z", "#B8863A")}${path("M0 -26 Q14 -18 25 -20 Q28 9 0 28 Q-28 9 -25 -20 Q-14 -18 0 -26Z", GOLD)}${path("M0 -15 L4.4 -5 L15 -4 L7 3 L9.4 13.5 L0 8 L-9.4 13.5 L-7 3 L-15 -4 L-4.4 -5Z", "#8A5F1E")}</g>`;
  const cuffsS = (k = 1) => `<g transform="scale(${k})"><g fill="none" stroke="#5E676D" stroke-width="11"><circle cx="-17" cy="20" r="16"/><circle cx="19" cy="24" r="16"/></g><g fill="none" stroke="#D5DADF" stroke-width="6.5"><circle cx="-17" cy="20" r="16"/><circle cx="19" cy="24" r="16"/></g>${rect(-26, 0, 18, 13, "#D5DADF", 3, 'stroke="#5E676D" stroke-width="2"')}${rect(10, 4, 18, 13, "#D5DADF", 3, 'stroke="#5E676D" stroke-width="2"')}${line("M-8 6 L10 10", "#5E676D", 6)}</g>`;
  const BELT = rect(31, 290, 98, 18, "#1B1B1F", 4) + rect(62, 287, 22, 24, GOLD, 4) + rect(67, 292, 12, 14, "#1B1B1F", 2);

  /* ================= the people ================= */
  const HAIRC = "#6E331A", MUST = "#E9B438", SLV = "#3A5A97";
  const POLJ = `${line("M80 200 V290", "rgba(0,0,0,.28)", 4)}${badgeS(104, 236, 0.5)}${rect(36, 226, 34, 12, CREAM, 3)}` + BELT;
  const POL = { skin: S.b, hair: "progC", hairC: "#1F1A1B", browC: "#17110F", browW: 14, jaw: 1, belt: false, cap: capS(), shirt: NAVY, top: "tee", acc2: UNI, pants: NAVYD, upX: POLJ };
  const FIL = { shirt: MUST, hair: "prog", hairC: HAIRC, skin: S.a, pants: "#39486B", browC: "#4A2212", browW: 6, belt: false };
  const LOOK = {
    filip: FIL, filipK: Object.assign({}, FIL, { noLegs: 1 }), pol: POL, polS: Object.assign({}, POL, { noLegs: 1 }),
    boris: { shirt: "#E2654A", top: "tee", acc2: "#B84A34", hair: "bun", hairC: "#26201E", beard: true, beardC: "#26201E", skin: S.c, apronL: "#F4E3C0", pants: "#3A3F4A", browC: "#26201E", browW: 7, belt: false },
    driver: { shirt: "#7A5AA0", top: "tee", acc2: "#5E4382", hair: "side", hairC: "#B9BEC2", stache: "#B9BEC2", skin: S.a, browC: "#8E9498", browW: 7, belt: false, noLegs: 1 },
  };

  /* ================= layers + sets ================= */
  const SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on, scr: ly.scr }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }
  const flipG = (id, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-168, -84, 336, 168, "#2A2320", 30)}${rect(-152, -68, 142, 136, "#FBF8F0", 16)}${rect(10, -68, 142, 136, "#FBF8F0", 16)}<g id="${id}H">${txt(-81, 41, 112, INK, "17", 'letter-spacing="-3"')}</g><g id="${id}M">${txt(81, 41, 112, INK, "05", 'letter-spacing="-3"')}</g>${circ(0, -24, 8, GOLD)}${circ(0, 24, 8, GOLD)}<g id="${id}f" opacity="0">${rect(-152, -68, 142, 66, "#E4DCCB", 14)}${rect(10, -68, 142, 66, "#E4DCCB", 14)}</g>${rect(-152, -3, 142, 6, "#2A2320")}${rect(10, -3, 142, 6, "#2A2320")}</g>`;
  function poseFlip(id, h, m, flap) { const a = byId(`${id}H`); if (!a) return; const A = a.firstChild, B = byId(`${id}M`).firstChild, p = (v) => String(v).padStart(2, "0"); if (A.textContent !== p(h)) A.textContent = p(h); if (B.textContent !== p(m)) B.textContent = p(m); setA(`${id}f`, "opacity", flap ? 1 : 0); }

  /* ================= small things ================= */
  /* the notepad (origin = its middle), the pen (origin = the tip), the ticket */
  const padG = (id) => `<g id="${id}" opacity="0">${rect(-40, -52, 80, 104, "#FBF8F0", 6, 'stroke="#8E979D" stroke-width="3"')}${rect(-40, -52, 80, 18, "#8E1F2E", 6)}${line("M-26 -16 H26 M-26 2 H20 M-26 20 H24", "#9AA6B4", 5)}</g>`;
  const penG = (id) => `<g id="${id}" opacity="0">${line("M0 0 L34 -44", "#E7C266", 9)}${line("M0 0 L5 -7", INK, 7)}</g>`;
  const tickG = (id) => `<g id="${id}" opacity="0">${rect(-52, -36, 104, 72, "#FBF8F0", 5, 'stroke="#8E1F2E" stroke-width="4"')}${rect(-52, -36, 104, 22, "#8E1F2E", 4)}${txt(0, -19, 17, "#fff", "KAZNA")}${txt(0, 20, 26, INK, "90 / 50")}</g>`;
  const sign50 = (x, y, r, b) => rect(x - r * 0.09, y, r * 0.18, b - y, "#8D979E", 4) + ell(x, b, r * 0.4, 8, "rgba(0,0,0,.2)") + circ(x, y, r * 1.04, "#8D979E") + circ(x, y, r, "#D8352C") + circ(x, y, r * 0.76, "#FFFFFF") + txt(x, y + r * 0.38, r * 1.08, INK, "50", 'letter-spacing="-4"');
  const put = (id, on, x, y, r = 0, k = 1) => { setA(id, "opacity", on ? 1 : 0); if (on) setA(id, "transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${k.toFixed(3)})`); };

  /* ---------------------------------------------------------------- THE ROAD ---------------------------------------------------------------- */
  const PAL = {
    road: { sky: ["#B7A3D6", "#E8B4B8", "#F8CFA0"], hill: "#8C86B8", hill2: "#7A78A6", ground: "#C9C2D2", road: "#6D6C80", roadL: "#F4EAD2", tree: 0, house: ["#D98C7A", "#8FA6C8", "#E2B56A"], win: "#FBE08F" },
  };
  function roadBack(p) {
    const s = rect(-9000, -12000, 18000, 14000, p.sky[0]) + rect(-4000, -900, 8000, 3000, p.sky[1]) + rect(-4000, -420, 8000, 2600, p.sky[2]);
    return s + (p.tree ? circ(620, -820, 130, "#FBE08F") + path("M-900 -900 q60 -90 170 -40 q80 -90 180 0 q100 -10 100 60 h-480 q-40 -10 30 -20Z", "#FDFBF2") : circ(640, -420, 150, "#F9DDA8"));
  }
  function roadMid(p) {
    let s = path("M-3000 420 Q-1800 -220 -700 160 Q100 -160 900 120 Q1800 -240 3000 300 V900 H-3000Z", p.hill) + path("M-3000 520 Q-1500 60 -300 330 Q900 60 3000 460 V900 H-3000Z", p.hill2);
    [[-880, 320, 330, 0], [560, 300, 300, 1], [940, 330, 380, 2], [-1300, 340, 360, 1]].forEach(([x, w, h, k]) => { s += rect(x, 470 - h, w, h + 60, p.house[k]) + path(`M${x - 24} ${472 - h} L${x + w / 2} ${350 - h} L${x + w + 24} ${472 - h}Z`, "#8E4A36"); for (const q of [40, w - 116]) s += rect(x + q - 6, 530 - h, 88, 100, "#FBF3DF", 6) + rect(x + q, 536 - h, 76, 88, p.win, 4) + rect(x + q + 34, 536 - h, 8, 88, "#FBF3DF"); });
    return s;
  }
  function treeS(x, y, k, p, i) { let s = `<g transform="translate(${x} ${y}) scale(${k})">` + rect(-13, -170, 26, 190, "#6B4630", 8);
    if (p.tree) s += circ(0, -240, 92, i % 2 ? "#5FA35A" : "#E0A93F") + circ(-62, -196, 62, i % 2 ? "#4F9350" : "#CF9430") + circ(62, -200, 66, i % 2 ? "#6DB064" : "#E9BA58");
    else s += line("M0 -160 L0 -300 M0 -190 L-64 -268 M0 -210 L62 -282 M-34 -232 L-70 -236 M32 -246 L70 -240 M0 -250 L-26 -300 M0 -262 L28 -312", "#6B4630", 13) + path("M-18 20 q18 -22 50 -8 q20 6 8 14 h-66z", "#FBFBFB");
    return s + `</g>`; }
  function roadFront(p) {
    let s = rect(-4000, 452, 8000, 2000, p.ground) + path("M-420 452 H420 L2300 2400 H-2300Z", p.road) + path("M-420 452 L-396 452 L-2100 2400 H-2300Z M420 452 L396 452 L2100 2400 H2300Z", p.roadL);
    s += [[490, 60, 9], [640, 110, 14], [860, 190, 24]].map(([y, h, w]) => path(`M${-w} ${y} H${w} L${w * 1.4} ${y + h} H${-w * 1.4}Z`, p.roadL)).join("");
    if (!p.tree) s += path("M-4000 452 H-440 L-620 520 Q-900 500 -4000 560Z M4000 452 H460 L650 520 Q900 500 4000 560Z", "#FBFBFB");
    return s + treeS(-560, 500, 1.1, p, 0) + treeS(620, 520, 1.25, p, 1);
  }
  /* the police VAN from the front: tall, so its roof lights stand over Filip's little car; POLICIJA across the header */
  const VC = { body: "#F4F1EA", st: "#3F6FB0", a: "#3E8FE0", b: "#1E3F70", off: "#6C8FB8" };
  const vanFront = (id) => `<g id="${id}V">${ell(0, 530, 300, 20, "rgba(0,0,0,.2)")}${rect(-250, 440, 70, 96, "#1E2226", 16)}${rect(180, 440, 70, 96, "#1E2226", 16)}${path("M-232 -150 Q-228 -196 -180 -200 H180 Q228 -196 232 -150 L270 120 V470 Q268 490 246 490 H-246 Q-268 490 -270 470 V120Z", VC.body)}${rect(-196, -182, 392, 84, VC.st, 14)}${txt(0, -117, 64, "#fff", "POLICIJA", 'textLength="344" lengthAdjust="spacingAndGlyphs"')}${path("M-214 -84 H214 L240 96 H-240Z", "#34495E")}${path("M-150 -84 h70 L-160 96 h-70z", "rgba(255,255,255,.12)")}${rect(-270, 210, 540, 60, VC.st)}${rect(-150, 300, 300, 80, "#3A444E", 14)}${circ(-206, 336, 36, "#FBF3DF")}${circ(206, 336, 36, "#FBF3DF")}${rect(-282, 410, 564, 50, "#5E676D", 16)}${rect(-160, -226, 320, 30, "#2A2D30", 10)}<rect id="${id}A" x="-152" y="-256" width="146" height="48" rx="16" fill="${VC.a}"/><rect id="${id}B" x="6" y="-256" width="146" height="48" rx="16" fill="${VC.b}"/></g>`;
  const poseLights = (id, on, t) => { const k = Math.floor(t / 0.5) % 2; setA(`${id}A`, "fill", !on ? VC.off : k ? VC.a : VC.b); setA(`${id}B`, "fill", !on ? VC.off : k ? VC.b : VC.a); };
  /* Filip's little car from the front: [back: cabin, seats] · people · [front: wheel, dash, roof frame, bonnet] */
  const CAR = { c: "#E2503F", d: "#B93B2D", l: "#EE7061" }, FXC = 96, PXC = -96;
  const carBack = (up = 0) => ell(0, 532, 290, 18, "rgba(0,0,0,.25)") + rect(-236, 430, 74, 104, "#1E2226", 18) + rect(162, 430, 74, 104, "#1E2226", 18) + path(`M-196 ${-14 - up} H196 L226 250 H-226Z`, "#3B3A4A") + rect(-150, 14, 300, 92, "#59586B", 20) + [PXC, FXC].map((x) => rect(x - 44, 44, 88, 70, "#7A4F3A", 24) + rect(x - 74, 96, 148, 170, "#8E5E45", 30)).join("");
  const carFront = (up = 0) => { const U = (y) => y - up;
    let s = rect(-236, 226, 472, 44, "#2A2A36", 10);
    s += `<path fill-rule="evenodd" d="M-178 ${U(-46)} Q0 ${U(-62)} 178 ${U(-46)} Q200 ${U(-42)} 206 ${U(-18)} L252 250 H-252 L-206 ${U(-18)} Q-200 ${U(-42)} -178 ${U(-46)}Z M-168 ${U(-8)} Q0 ${U(-20)} 168 ${U(-8)} L214 236 H-214Z" fill="${CAR.c}"/>` + path(`M-168 ${U(-8)} L-176 ${U(-8)} L-224 236 H-214Z M168 ${U(-8)} L176 ${U(-8)} L224 236 H214Z`, CAR.d);
    s += path("M-252 248 Q0 222 252 248 Q276 262 276 300 V430 Q276 462 246 462 H-246 Q-276 462 -276 430 V300 Q-276 262 -252 248Z", CAR.c) + path("M-236 262 Q0 238 236 262 L222 318 Q0 300 -222 318Z", CAR.l);
    s += [-204, 204].map((x) => circ(x, 356, 46, "#FBF3DF") + circ(x, 356, 46, "none", `stroke="${CHROME2}" stroke-width="9"`)).join("") + rect(-130, 338, 260, 40, "#3A2320", 14) + rect(-130, 354, 260, 7, CHROME);
    s += rect(-288, 416, 576, 40, CHROME, 18) + rect(-100, 404, 200, 52, "#FBF8F0", 8) + txt(0, 443, 36, INK, "K17-E-05");
    return s + rect(-292, 186, 46, 60, CAR.d, 16) + line("M-176 238 L-60 218 M40 238 L150 216", "#22262A", 7);
  };
  const wheelG = (id) => `<g id="${id}"><ellipse cx="${FXC}" cy="246" rx="66" ry="54" fill="none" stroke="#1E1E26" stroke-width="15"/></g>`;
  const PXR = 372, PYR = 566, PSR = 1.42, CY0 = 395;
  function roadSet() {
    const p = PAL.road;
    makeSet("road", [
      { Z: 4000, html: svgAt(-4000, -3000, 8000, 6000, roadBack(p)) },
      { Z: 1900, html: svgAt(-3000, -900, 6000, 2000, roadMid(p)) },
      { Z: 1260, html: svgAt(-4000, -300, 8000, 3000, roadFront(p) + sign50(424, -168, 92, 520)) },
      { Z: 1160, html: svgAt(-700, -400, 1400, 1100, `<g transform="translate(-56 0)">${vanFront("rv")}</g>`) },
      { Z: 1000, html: svgAt(-500, -200, 1000, 900, `<g id="rcb">${carBack()}</g>`) },
      { Z: 1000, html: P2.el("rF", LOOK.filipK, FXC, 0) },
      { Z: 1000, html: svgAt(-500, -200, 1000, 900, wheelG("rW") + zArm("rfL", MUST, S.a, 28) + zArm("rfR", MUST, S.a, 28)) },
      { Z: 1000, html: svgAt(-500, -200, 1000, 900, `<g id="rcf">${carFront()}</g>`) },
      { Z: 1000, html: P2.el("rP", LOOK.pol, PXR, PYR) + svgAt(-200, -300, 1200, 1100, zArm("rpL", SLV, S.b, 48) + padG("rpad") + gripG("rpG", S.b) + penG("rpen") + zArm("rpR", SLV, S.b, 48)) },
    ]);
  }

  /* ---------------------------------------------------------------- GO: the same road from the side ---------------------------------------------------------------- */
  const ground = () => rect(-9000, 520, 18000, 2000, "#6D6C80") + rect(-9000, 500, 18000, 44, "#D9D2DC") + Array.from({ length: 60 }, (_, i) => rect(-9000 + i * 260, 640, 140, 14, "#F4EAD2", 4)).join("");
  const wheelS = (id, x, y, r) => `<g transform="translate(${x} ${y})">${circ(0, 0, r, "#1E2226")}${circ(0, 0, r * 0.5, CHROME)}<g id="${id}">${rect(-r * 0.44, -4, r * 0.88, 8, CHROME2, 3)}${rect(-4, -r * 0.44, 8, r * 0.88, CHROME2, 3)}</g></g>`;
  const carSideIn = () => path("M-150 300 Q-132 124 -36 114 H40 Q112 126 140 300Z", "#3B3A4A");
  const carSide = (p, CAR) => `<path fill-rule="evenodd" d="M-196 320 Q-190 284 -150 276 Q-124 130 -44 104 H44 Q112 112 140 262 Q200 268 208 320 V420 Q206 436 190 436 H-178 Q-196 436 -196 420Z M-82 148 V290 H76 V176 Q60 136 32 136 H-50 Q-74 136 -82 148Z" fill="${CAR.c}"/>${path("M-94 290 V176 Q-104 206 -114 290Z", "#34495E")}${path("M90 290 L90 170 Q112 200 124 290Z", "#34495E")}${rect(-196, 350, 404, 12, CAR.l)}${rect(-40, 312, 40, 10, CAR.d, 5)}${circ(192, 318, 18, "#FBF3DF")}${rect(-206, 410, 424, 26, CHROME, 12)}${wheelS(p + "a", -116, 438, 46)}${wheelS(p + "b", 122, 438, 46)}`;
  const spdRow = () => { let s = rect(-4000, -6000, 8000, 8000, "#E8B4B8") + rect(-4000, -300, 8000, 2000, "#F8CFA0"); for (let i = 0; i < 10; i++) { const x = -1900 + i * 420, h = 420 + (i * 137) % 260; s += rect(x, 560 - h, 330, h, PAL.road.house[i % 3]) + path(`M${x - 20} ${562 - h} L${x + 165} ${450 - h} L${x + 350} ${562 - h}Z`, "#8E4A36"); for (let r = 0; r < 3; r++) for (const q of [44, 190]) s += rect(x + q, 600 - h + r * 120, 90, 84, (i + r) % 2 ? "#FBE08F" : "#7F8FB8", 5); } return s; };
  const BLUE = { c: "#4E8FB8", d: "#34708F", l: "#79B0D0" };
  const GPX = -52, GPY = 668, GPS = 1.34;
  function goSet() {
    makeSet("go", [
      { Z: 1500, html: svgAt(-4000, -3000, 8000, 5000, spdRow()) },
      { Z: 1120, html: svgAt(-4000, 400, 8000, 2000, ground()) },
      { Z: 1000, html: svgAt(-900, -200, 1800, 900, `<g class="gr">${carSideIn()}</g>`) + P2.el("gF", LOOK.filipK, 0, 0) + svgAt(-900, -200, 1800, 900, `<g class="gr">${carSide("gr", CAR)}</g>` + [0, 1, 2, 3].map((i) => `<circle id="gd${i}" r="28" fill="#E9DCC8" opacity="0"/>`).join("")) },
      { Z: 1000, html: svgAt(-900, -200, 1800, 900, `<g class="gb">${carSideIn()}</g>`) + P2.el("gD", LOOK.driver, 0, 0) + svgAt(-900, -200, 1800, 900, `<g class="gb">${carSide("gb", BLUE)}</g>`) },
      { Z: 1000, html: P2.el("gP", LOOK.pol, GPX, GPY) + svgAt(-600, -300, 1200, 1100, zArm("gpL", SLV, S.b, 46) + zArm("gpR", SLV, S.b, 46)) },
    ]);
  }

  /* ---------------------------------------------------------------- FRONT: the head fake ---------------------------------------------------------------- */
  const FRB = { x: -520, w: 1040 };
  function salon() {
    const { x, w } = FRB; let s = rect(x, -620, w, 1150, "#F4EDE0") + rect(x - 20, -650, w + 40, 44, "#D9744F", 8) + rect(x, 360, w, 160, "#DCD3C4");
    // the sign: BORIS / FRIZERSKI SALON
    s += rect(-392, -500, 784, 300, "#8A5A3B", 30) + rect(-378, -486, 756, 272, INK, 22) + txt(0, -338, 158, GOLD, "BORIS", 'letter-spacing="14"') + txt(0, -246, 66, CREAM, "FRIZERSKI SALON", 'textLength="660" lengthAdjust="spacingAndGlyphs"');
    // plain windows + a plain double door: it could be any building
    for (const q of [-452, 252]) s += rect(q, -60, 200, 250, "#FBF8F0", 8) + rect(q + 14, -46, 172, 222, "#9AC7DC", 4) + rect(q + 94, -46, 12, 222, "#FBF8F0");
    return s + rect(-170, -70, 340, 590, "#8E979D", 10) + rect(-152, -52, 146, 572, "#CFE3E6", 4) + rect(6, -52, 146, 572, "#CFE3E6", 4) + rect(-30, 210, 12, 90, "#5E676D", 6) + rect(18, 210, 12, 90, "#5E676D", 6);
  }
  function frontSet() {
    makeSet("front", [
      { Z: 1500, html: svgAt(-4000, -3000, 8000, 5000, spdRow()) },
      { Z: 1130, html: svgAt(-900, -900, 1800, 1600, salon()) },
      { Z: 1120, html: svgAt(-4000, 400, 8000, 2000, ground()) },
      { Z: 1000, html: svgAt(-900, -200, 1800, 900, `<g class="fr">${carSideIn()}</g>`) + P2.el("fF", LOOK.filipK, 0, 0) + svgAt(-900, -200, 1800, 900, `<g class="fr">${carSide("fr", CAR)}</g>` + [0, 1, 2, 3].map((i) => `<circle id="fd${i}" r="28" fill="#E9DCC8" opacity="0"/>`).join("")) },
    ]);
  }

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;                // Filip in the chair
  const BXX = -150, BYY = 515, BSS = 1.35;                 // Boris stands behind the chair, to the left (later: between the chairs)
  const HIP0 = [432, 520], PS = 1.4;                       // the next chair: the policeman's hip, his scale
  const FCK = { x: 112, y: 5, Z: 1200 };
  const WC = { wall: "#BFE5D8", st: "rgba(255,255,255,.26)", wain: "#D9744F", wainL: "#E38A66", trim: "#FBF3DF" };
  const SEAT = "#2F4A6B", SEAT2 = "#263D59", FILB = FIL, DPX = -452, DPS = 1.36;
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 200, 8400, 1400, WC.wain) + rect(-4200, 184, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 246, 252, 420, WC.wainL, 10);
    // the mirror + its shelf of bottles, behind Filip's chair
    s += rect(-190, -400, 360, 470, "#F4E3C0", 30) + rect(-168, -378, 316, 426, "#D6ECEA", 20) + path("M-80 -378 L0 -378 L-168 -60 L-168 -220Z M60 -378 L96 -378 L-96 48 L-134 48Z", "rgba(255,255,255,.45)");
    s += rect(-230, 88, 440, 24, WOODD, 8) + [[-206, "#2E7A78", 76], [-154, "#C8343B", 58], [60, "#5B7BC0", 84], [112, GOLD, 62], [160, "#2E7A78", 78]].map(([x, col, h]) => rect(x, 88 - h, 36, h, col, 9) + rect(x + 9, 78 - h, 18, 12, INK, 4)).join("");
    // the price list
    s += rect(-560, -320, 236, 300, INK, 14) + rect(-546, -306, 208, 272, "#FBF8F0", 8) + txt(-442, -258, 34, INK, "CIJENE");
    [["Šišanje", "10 €"], ["Brada", "5 €"], ["Dječije", "7 €"]].forEach(([a, b], i) => { s += `<text x="-530" y="${-198 + i * 58}" font-family="Plus Jakarta Sans" font-weight="700" font-size="27" fill="${INK}">${a}</text><text x="-354" y="${-198 + i * 58}" font-family="Plus Jakarta Sans" font-weight="800" font-size="27" fill="${INK}" text-anchor="end">${b}</text>`; });
    // the sign + the second mirror over the recliner
    s += rect(-230, -640, 440, 130, INK, 22) + txt(-10, -547, 86, GOLD, "BORIS", 'letter-spacing="6"');
    s += rect(430, -400, 360, 470, "#F4E3C0", 30) + rect(452, -378, 316, 426, "#D6ECEA", 20) + path("M540 -378 L620 -378 L452 -60 L452 -220Z", "rgba(255,255,255,.45)") + rect(400, 88, 440, 24, WOODD, 8) + [[430, "#C8343B", 70], [700, GOLD, 84], [752, "#2E7A78", 60]].map(([x, col, h]) => rect(x, 88 - h, 36, h, col, 9) + rect(x + 9, 78 - h, 18, 12, INK, 4)).join("");
    return s;
  }
  /* the turning barber pole (something alive on the wall) */
  const poleG = () => `<clipPath id="plC"><rect x="-322" y="-70" width="60" height="230" rx="10"/></clipPath>${rect(-334, -98, 84, 34, CHROME2, 12)}${rect(-334, 154, 84, 34, CHROME2, 12)}${rect(-322, -70, 60, 230, "#FBF8F0", 10)}<g clip-path="url(#plC)"><g id="plS">${Array.from({ length: 8 }, (_, i) => path(`M-330 ${-160 + i * 60} l80 -44 v20 l-80 44Z`, i % 2 ? "#3F6FB0" : "#D8433A")).join("")}</g></g>`;
  /* the glass door, left: the leaf swings; the street behind it */
  const DOOR = { x: -616, w: 316, y: -150, b: 520 };
  function doorFrame() { const { x, w, y, b } = DOOR; const s = rect(x - 28, y - 28, w + 56, b - y + 28, "#7A3E2A", 8) + rect(x, y, w, b - y, "#F2B98A") + rect(x, 300, w, b - 300, "#8E97A6");
    return s + rect(x + 14, 40, 110, 262, "#C98A6A") + rect(x + 176, -20, 126, 322, "#A98BB5") + [[30, 70], [78, 70], [30, 150], [78, 150], [194, 20], [250, 20], [194, 110], [250, 110], [194, 200], [250, 200]].map(([a, q]) => rect(x + a, q, 30, 46, "#FBE08F", 3)).join(""); }
  const doorLeaf = () => { const { x, w, y, b } = DOOR; return `<g id="leaf">${rect(x, y, w, b - y, "#A8553A")}${rect(x + 36, y + 38, w - 72, b - y - 200, "#CFE3E6", 4)}${path(`M${x + 60} ${b - 170} L${x + 170} ${y + 38} H${x + 120} L${x + 36} ${y + 330} V${b - 170}Z`, "rgba(255,255,255,.35)")}${rect(x + w - 26, 260, 14, 76, GOLD, 7)}${rect(x + 64, 40, 188, 66, INK, 10)}${txt(x + 158, 86, 36, GOLD, "OTVORENO", 'textLength="160" lengthAdjust="spacingAndGlyphs"')}</g>`; };
  const bellS = () => { const { x, w, y } = DOOR, m = x + w / 2; return `<g id="dbell">${path(`M${m - 26} ${y + 14} q2 -38 26 -40 q24 2 26 40Z`, GOLD)}${circ(m, y + 18, 7, "#B8863A")}</g>`; };
  const chairBack = () => rect(-156, 376, 312, 218, SEAT, 44) + rect(-128, 398, 256, 174, SEAT2, 32);
  function chairFront() {
    let s = rect(-160, 564, 320, 50, SEAT, 22) + rect(-160, 596, 320, 18, SEAT2, 8);
    s += rect(-194, 492, 46, 106, SEAT, 18) + rect(148, 492, 46, 106, SEAT, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    return s + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  }
  function lapS() { let g = ""; const pc = FILB.pants;
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  function cape(col = "#E2654A") {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#FBF6E9"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E3D9C4", 5);
    return s + `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${col}"/>`;
  }
  const zArm = (id, sl, sk = S.b, w = 38) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5)).join("")}</g></g>`;
  const clipG = (id) => `<g id="${id}" opacity="0">${rect(-19, -22, 38, 86, "#2B3036", 14)}${rect(-19, -22, 38, 20, "#3d4146", 8)}${rect(-5, 22, 10, 24, "#C8343B", 5)}<path d="M-21 -20 H21 L18 -40 H-18Z" fill="${CHROME}"/><path d="M-15 -40 v-9 M-7.5 -40 v-9 M0 -40 v-9 M7.5 -40 v-9 M15 -40 v-9" stroke="${CHROME2}" stroke-width="4.5" stroke-linecap="round"/></g>`;
  const combG = (id) => `<g id="${id}" opacity="0">${rect(-12, -70, 18, 150, "#2E7A78", 6)}${Array.from({ length: 13 }, (_, i) => rect(-30, -64 + i * 8.5, 20, 4.5, "#2E7A78", 2)).join("")}</g>`;
  const gripG = (id, sk) => `<g id="${id}" opacity="0">${[0, 1, 2].map((i) => rect(-20, -16 + i * 12, 32, 11, sk, 5)).join("")}</g>`;
  const buzzLines = (id) => `<g id="${id}" opacity="0" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-36 -40 q-12 16 0 34 M-52 -50 q-18 26 0 54"/><path d="M36 -40 q12 16 0 34 M52 -50 q18 26 0 54"/></g>`;
  const RB = () => `<g id="rcB">${rect(-104, -330, 208, 350, SEAT, 44)}${rect(-78, -300, 156, 290, SEAT2, 34)}</g>`;
  const RF = () => { const [x] = HIP0; return rect(x - 40, 600, 80, 60, CHROME2, 8) + ell(x, 676, 150, 22, CHROME2) + ell(x, 668, 150, 18, CHROME) + rect(x - 128, 548, 262, 58, SEAT, 26) + rect(x - 128, 588, 262, 18, SEAT2, 8); };
  const legG = (id) => `<g id="${id}"><path class="lg" fill="none" stroke="${NAVYD}" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><g class="sh">${path("M-24 -14 Q0 -24 24 -14 L34 10 Q36 24 18 24 H-18 Q-36 24 -34 10Z", "#16161A")}</g></g>`;
  const steamG = () => [0, 1, 2].map((i) => `<path id="stm${i}" d="M0 0 q-12 -13 0 -26 q12 -13 0 -26" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`).join("");
  function counter() {
    let s = rect(-900, 0, 2900, 900, WOODD) + rect(-900, 0, 2900, 34, "#9A6B43") + rect(-900, 34, 2900, 8, "rgba(0,0,0,.2)");
    return s + `<g id="ctI">` + rect(60, -148, 84, 150, "#D9744F", 18) + rect(60, -100, 84, 52, "#F4F1EA") + rect(84, -176, 36, 32, INK, 6) + path("M44 -206 h80 v32 h-52 l-12 24 h-12z", INK) + path("M852 -44 h104 l-12 46 h-80z", "#F4F1EA") + path("M876 -92 q28 -22 56 0 l-6 52 h-44z", "#2E7A78") + rect(892, -150, 24, 62, INK, 8) + `</g>`;
  }
  const SHELF = (t) => inW(t, c.shelf, c.shelfOut);
  const ctTop = (t) => (SHELF(t) ? 1600 : 2100);
  const HOOK = [474, -64];
  const hookS = () => rect(HOOK[0] - 60, HOOK[1] - 70, 120, 30, WOOD, 8) + line(`M${HOOK[0]} ${HOOK[1] - 52} V${HOOK[1] - 30} Q${HOOK[0]} ${HOOK[1] - 16} ${HOOK[0] + 18} ${HOOK[1] - 22}`, WOODD, 11);
  const inDoor = (t) => inW(t, c.shelfOut, c.eyes + 0.12), inSeat = (t) => t >= c.seat - 0.02;
  /* the towel: origin = the middle of the face; it hangs from the hairline to the chest */
  const twG = () => `<g id="twl" opacity="0"><path d="M-70 -50 Q-36 -66 0 -58 Q38 -66 70 -50 Q84 -10 82 40 L88 108 Q66 120 44 110 Q20 122 -4 111 Q-30 122 -50 110 Q-70 120 -88 108 L-82 40 Q-84 -10 -70 -50Z" fill="#FBF8F0"/><path d="M-12 -8 Q-16 20 0 24 Q16 20 12 -8" fill="#EFE8D8"/><path d="M-50 -40 Q-62 20 -56 84 M48 -42 Q62 16 56 84 M-26 34 Q0 46 26 34" stroke="#DDD5C4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-87 88 Q-68 100 -50 90 Q-28 102 -4 91 Q20 102 44 90 Q66 100 87 88" stroke="#E2654A" stroke-width="10" fill="none"/></g>`;
  /* Filip's hands on the armrests: a sleeve from under the cape, the fingers round the front of the rest */
  const gripA = (m) => `<g class="gpA" opacity="0"${m ? ' transform="scale(-1 1)"' : ""}>${line("M128 516 L160 484", "#C9962A", 40)}${line("M128 516 L160 484", MUST, 34)}${ell(174, 478, 21, 17, S.a, 'stroke="#C9895F" stroke-width="3"')}${[-12, -2, 8].map((x, i) => `<rect x="${174 + x}" y="${480 - i}" width="10" height="28" rx="5" fill="${S.a}" stroke="#C9895F" stroke-width="2.5"/>`).join("")}</g>`;
  const capeP = () => `<g id="capeP" opacity="0" transform="translate(${HIP0[0]} ${HIP0[1]}) scale(${PS}) translate(0 -578)">${cape()}</g>`;
  const swG = () => [0, 1, 2, 3].map((i) => `<path id="sw${i}" d="M0 -14 Q11 2 0 9 Q-11 2 0 -14Z" fill="#7FC4E0" stroke="#4E9CBD" stroke-width="2" opacity="0"/>`).join("");
  const tufG = () => Array.from({ length: 12 }, (_, i) => `<path id="tf${i}" d="M-9 0 q4 -13 14 -5 q8 8 -2 11 q-9 2 -12 -6Z" fill="${HAIRC}" opacity="0"/>`).join("");

  function shopSet() {
    const L = LOOK;
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1200, html: svgAt(-600, -600, 1400, 900, poleG() + flipG("ck", FCK.x, FCK.y, 0.86)), on: (t) => !SHELF(t) && !inDoor(t) && t < c.snap },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) + svgAt(-1000, -300, 900, 900, doorFrame()) },
      { Z: 1110, html: P2.el("polD", L.pol, DPX, 548) + svgAt(-1000, -300, 1000, 1000, zArm("pdL", SLV, S.b, 46) + zArm("pdR", SLV, S.b, 46)), on: inDoor },
      { Z: 1109, html: svgAt(-1000, -300, 900, 900, doorLeaf() + bellS()) },
      { Z: 1000, html: svgAt(100, -300, 700, 500, hookS() + `<g id="capH">${capS()}</g>`), on: (t) => !SHELF(t) },
      { Z: 1000, html: P2.el("boris", L.boris, BXX, BYY) + svgAt(-700, -300, 1400, 1000, zArm("bbR", L.boris.shirt, S.c)), on: (t) => !inDoor(t) },
      { Z: 1000, html: svgAt(100, 100, 900, 700, RB() + RF() + legG("plA") + legG("plB")), on: (t) => !SHELF(t) },
      { Z: 1000, html: P2.el("polS", L.polS, 0, 0) + svgAt(100, 100, 900, 700, capeP()), on: inSeat },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()), on: (t) => !SHELF(t) },
      { Z: 1000, html: P2.el("fil", L.filip, 0, DY), on: (t) => !SHELF(t) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront()), on: (t) => !SHELF(t) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, lapS() + zArm("fpR", MUST, S.a, 32) + gripA(0) + gripA(1) + `<g id="cape">${cape()}</g>` + tickG("tkC") + twG() + steamG() + swG() + tufG()), on: (t) => !SHELF(t) },
      { Z: 1000, html: svgAt(-500, -300, 1200, 1000, zArm("baR", L.boris.shirt, S.c) + combG("comb") + gripG("combH", S.c) + clipG("clip") + zArm("baL", L.boris.shirt, S.c) + gripG("clipH", S.c)), on: (t) => !inDoor(t) },
      { Z: 1000, html: svgAt(-200, -300, 1200, 1200, zArm("psR", SLV, S.b, 48) + zArm("psL", SLV, S.b, 48) + padG("spad") + gripG("spG", S.b) + penG("spen") + `<g id="spR" opacity="0">${circ(0, 0, 25, S.b, `stroke="#B97F57" stroke-width="2.5"`)}${line("M-17 -9 Q-25 -3 -19 6 M-9 2 Q-20 7 -12 15", "#B97F57", 3)}</g>` + tickG("tkH")), on: inSeat },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ================= arms ================= */
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    const ex = o.elbow ? o.elbow[0] : (S0[0] + H[0]) / 2 + nx * bend, ey = o.elbow ? o.elbow[1] : (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? 0.82;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(o.abs ?? an + (o.rot || 0))})`);
    [...fg.children].forEach((e, i) => e.setAttribute("opacity", o.point ? (i === 1 ? 1 : 0) : 1));
  }
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };
  const clipAt = (id, grip, H, cr, cs, on, j = 0) => { setA(id, "opacity", on ? 1 : 0); setA(grip, "opacity", on ? 1 : 0); if (!on) return; setA(id, "transform", `translate(${f1(H[0] + j)} ${f1(H[1])}) rotate(${f1(cr)}) scale(${cs}) translate(0 -26)`); setA(grip, "transform", `translate(${f1(H[0] + j)} ${f1(H[1])}) rotate(${f1(cr)})`); };

  function polLegs(hip, k, stand, t) {
    ["plA", "plB"].forEach((id, i) => { const s = i ? 1 : -1, g = byId(id);
      const lie = [[hip[0] + 8, hip[1] + 6 + 13 * s], [hip[0] + 156, hip[1] + 12 + 14 * s], [hip[0] + 262, hip[1] + 92 + 16 * s]], sit = [[hip[0] + 26 * s, hip[1] + 8], [hip[0] + 46 * s, hip[1] + 52], [hip[0] + 48 * s, 682]], std = [[hip[0] + 24 * s, hip[1]], [hip[0] + 30 * s, hip[1] + 116], [hip[0] + 30 * s, 682]];
      const P = [0, 1, 2].map((j) => L2(L2(lie[j], sit[j], k), std[j], stand)), up = Math.max(k, stand);
      g.querySelector(".lg").setAttribute("d", `M${P.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")}`); g.querySelector(".sh").setAttribute("transform", `translate(${f1(P[2][0] + lerp(16, 3 * s, up))} ${f1(P[2][1] + lerp(-6, 8, up))}) rotate(${f1(lerp(-62, 0, up))})`); });
    void t;
  }
  /* the middle of a head, world px (the cameras that push to a face use it) */
  const headC = (X, Y, s, st) => { const a = (st.lean || 0) * Math.PI / 180; return [X + (st.x || 0) + 194 * s * Math.sin(a), Y + (st.y || 0) - 132 * s - 194 * s * Math.cos(a)]; };

  /* ================= THE ROAD: one frame ================= */
  function polRoad(t) {                                    // the policeman at the window
    const p = { s: PSR, x: 0, noL: 1, noR: 1, cap: 1, lean: -21, head: 11, mood: "stern", look: -6, lookY: 3, faceX: -7, faceY: 3, bob: 1.2 * Math.sin(t * 2), blink: inW(t, 1.0, 1.08) ? 1 : 0 };
    const h = E(c.melt, c.melt + 0.22, t, eo);
    if (t >= c.melt) Object.assign(p, { mood: t < LS("p2") + 0.35 ? "shock" : "happy", wide: 1 + 0.25 * h, capY: 16 * Math.sin(Math.PI * clamp((t - c.melt) / 0.3)), lean: -21 + 7 * h, head: 11 - 5 * h, lookY: 0, bob: t > LS("p2") ? 3 * Math.abs(Math.sin(t * 9)) : 0 });
    return { p, h };
  }
  function poseRoad(t) {
    const idle = 1.1 * Math.sin(t * 34), yell = inW(t, LS("f1") - 0.04, LE("f1")), sh = yell ? 2 * Math.sin(t * 61) : 0, cy = idle * 0.6;
    ["rcb", "rcf"].forEach((id) => setA(id, "transform", `translate(${f1(sh * 0.5)} ${f1(cy)})`)); setA("rvV", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 31))})`); poseLights("rv", true, t);
    const f = { s: 0.92, x: sh, y: CY0 + cy, cutN: 0, noL: 1, noR: 1, mood: "fear", wide: 1.18, pupS: 0.75, look: 6, lookY: -2, faceX: 5, head: 1.5 * Math.sin(t * 3), blink: inW(t, 0.5, 0.58) ? 1 : 0, sweat: (t / 0.9) % 1 };
    if (yell) Object.assign(f, { mood: "shock", wide: 1.3, pupS: 0.6, head: 5 * Math.sin(t * 17), bob: 4 * Math.abs(Math.sin(t * 13)), blink: 0 });
    P2.pose(byId("rF"), f);
    const A = shoulder(FXC, 0, 0.92, f, 0), B = shoulder(FXC, 0, 0.92, f, 1);
    drawArm("rfL", A, [FXC - 52, 214], 0, { need: 84 }); drawArm("rfR", B, [FXC + 52, 214], 1, { need: 84 });
    const { p, h } = polRoad(t); P2.pose(byId("rP"), p);
    const B1 = shoulder(PXR, PYR, PSR, p, 0), B2 = shoulder(PXR, PYR, PSR, p, 1), w = t < c.lie ? 1 : 0;
    const PH = L2([210, 372], [206, 452], h), NH = L2([312 + 5 * w * Math.sin(t * 15), 376 + 3 * w * Math.sin(t * 23)], [B2[0] + 26, B2[1] + 170], h);
    drawArm("rpL", B1, PH, 0, { need: 178, down: 1 }); put("rpad", 1, PH[0] + 34, PH[1] - 22, lerp(-8, -30, h)); put("rpG", 1, PH[0] + 4, PH[1] - 4, lerp(-8, -30, h));
    put("rpen", 1, NH[0] - 26, NH[1] - 4, lerp(4, 60, h)); drawArm("rpR", B2, NH, 1, { need: 200 });
  }

  /* ================= GO: one frame ================= */
  const CLS = {}, all = (set, k, v) => (CLS[k] = CLS[k] || [...SETS[set].el.getElementsByClassName(k)]).forEach((e) => e.setAttribute("transform", v));
  const goX = (t) => { const u = Math.max(0, t - c.drive); return 252 + 260 * u * u + 60 * u + 900 * Math.max(0, u - 0.45) ** 2; };
  function poseGo(t) {
    const u = t - c.go, rx = goX(t), mv = t > c.drive, by = mv ? 4 * Math.sin(t * 44) : 0.8 * Math.sin(t * 36), rr = mv ? -3 * E(c.drive, c.drive + 0.12, t) : 0;
    all("go", "gr", `translate(${f1(rx)} ${f1(34 + by)}) rotate(${f1(rr)} -116 438)`); ["gra", "grb"].forEach((id) => setA(id, "transform", `rotate(${f1((rx - 252) * 1.2)})`));
    P2.pose(byId("gF"), { x: rx - 2, y: 540 + by, s: 0.84, cutN: 0, mood: t < c.drive ? "surprised" : "grin", wide: 1.15, look: t < c.drive + 0.2 ? -6 : 6, faceX: t < c.drive + 0.2 ? -5 : 5, head: 2 * Math.sin(t * 6), noL: 1, noR: 1 });
    for (let i = 0; i < 4; i++) { const q = ((t - c.drive) * 2.6 + i / 4) % 1; setA(`gd${i}`, "opacity", mv && q < 0.85 ? 1 : 0); if (mv) setA(`gd${i}`, "transform", `translate(${f1(rx - 190 - 120 * q)} ${f1(500 - 30 * q * (i % 2 ? 1 : 0.4))}) scale(${(0.4 + 0.8 * q).toFixed(2)})`); }
    // the traffic behind: a blue car brakes in front of his palm
    const k = E(c.go - 0.3, c.go + 0.42, t, (x) => 1 - Math.pow(1 - x, 2)), bx = lerp(-860, -392, k), dip = 3 * spring(t, c.go + 0.36, 18, 6);
    all("go", "gb", `translate(${f1(bx)} 168) rotate(${f1(dip)} 122 438)`); ["gba", "gbb"].forEach((id) => setA(id, "transform", `rotate(${f1(bx * 1.2)})`));
    P2.pose(byId("gD"), { x: bx - 2, y: 674, s: 0.84, mood: "surprised", wide: 1.2, look: 7, faceX: 6, head: -3 + dip * 2, noL: 1, noR: 1, blink: inW(t, c.go + 1, c.go + 1.1) ? 1 : 0 });
    const hop = 10 * Math.sin(Math.PI * clamp(u / 0.22)), p = { s: GPS, cap: 1, noL: 1, noR: 1, mood: "happy", look: 6, faceX: 5, bob: hop + 3 * Math.abs(Math.sin(t * 8)), lean: 3, head: 3, legL: 9, legR: -9, capR: 3 * Math.sin(t * 16) };
    P2.pose(byId("gP"), p); const A = shoulder(GPX, GPY, GPS, p, 0), B = shoulder(GPX, GPY, GPS, p, 1), wv = Math.sin(u * 13);
    drawArm("gpL", A, [A[0] - 128, A[1] - 20], 0, { elbow: [A[0] - 66, A[1] + 34], palm: 1, abs: -4 });
    drawArm("gpR", B, [B[0] + 92 + 30 * wv, B[1] - 128 - 10 * Math.abs(wv)], 1, { elbow: [B[0] + 82, B[1] - 14], palm: 1, abs: 14 + 30 * wv });
  }

  /* ================= FRONT: one frame ================= */
  const frX = (t) => { const u = clamp((t - c.front + 0.06) / (c.brake - c.front + 0.06)); return -1500 * Math.pow(1 - u, 1.7); };
  function poseFront(t) {
    const x = frX(t), mv = t < c.brake, dip = spring(t, c.brake - 0.08, 18, 6), by = mv ? 5 * Math.sin(t * 42) : 0;
    all("front", "fr", `translate(${f1(x)} ${f1(34 + by)}) rotate(${f1(2.8 * dip)} 122 438)`); ["fra", "frb"].forEach((id) => setA(id, "transform", `rotate(${f1(x * 1.1)})`));
    P2.pose(byId("fF"), { x: x - 2, y: 540 + by, s: 0.84, cutN: 0, mood: t < c.sign + 0.12 ? "fear" : "cheer", wide: 1.15, look: mv ? 6 : 1, lookY: mv ? 0 : -7, sweat: mv ? (t / 0.6) % 1 : undefined, faceX: mv ? 5 : 2, faceY: mv ? 0 : -3, head: mv ? 4 * Math.sin(t * 24) : -4, headY: 4 * dip, noL: 1, noR: 1 });
    for (let i = 0; i < 4; i++) { const q = ((t - c.front) * 2.6 + i / 4) % 1, on = t < c.brake + 0.3 && q < 0.85; setA(`fd${i}`, "opacity", on ? 1 : 0); if (on) setA(`fd${i}`, "transform", `translate(${f1(x - 190 - 120 * q)} ${f1(500 - 30 * q * (i % 2 ? 1 : 0.4))}) scale(${(0.4 + 0.8 * q).toFixed(2)})`); }
  }

  /* ================= SHOP ================= */
  const bOff = (t) => (t >= c.snap ? 352 : -130 * E(c.facing, c.facing + 0.4, t) * (1 - E(c.cut - 0.5, c.cut - 0.2, t)));   // Boris backs out of the face-to-face; in the last picture he stands between the two
  const cutN = (t) => (t < c.phIn + 0.3 ? 0 : t < c.cut - 0.1 ? 1 : 2);                    // Filip's hair: wild → half → done
  /* the policeman in the next chair */
  function polSeat(t) {
    const fin = t >= c.snap, stand = fin ? 0 : 1 - E(c.sit, c.sit + 0.3, t, (x) => x * x * (3 - 2 * x)), hip = L2(HIP0, [404, 452], stand);
    const st = { s: PS, noL: 1, noR: 1, cap: 0, cutN: fin ? 1 : 0, mood: "cheer", look: -2, lookY: 0, bob: 1.2 * Math.sin(t * 1.9), head: 1.5 * Math.sin(t * 1.4), lean: lerp(-3, 2, stand), blink: blink(t, 0.7) };
    if (t < c.sit) Object.assign(st, { mood: "smile", look: 4, lookY: -6, blink: 0 });
    else if (t < c.ask2) Object.assign(st, { mood: "happy", look: -5, faceX: -5, bob: 2.2 * Math.abs(Math.sin(t * 5)), head: -2 + 2 * Math.sin(t * 3) });
    else if (t < c.whip + 0.1) Object.assign(st, { mood: "cheer", look: -5, faceX: -5, blink: 0 });
    else if (t < c.write) { const k = E(c.facing, c.facing + 0.3, t), b = t >= c.brow; Object.assign(st, { mood: b ? "raise" : "shock", wide: b ? 1 : 1.2, look: -8, lookY: 2, faceX: -9, faceY: 3, lean: lerp(-3, -19, k), head: lerp(0, 8, k) - (b ? 5 * E(c.brow, c.brow + 0.16, t) : 0), bob: 0, blink: inW(t, c.facing + 0.62, c.facing + 0.7) ? 1 : 0 }); if (t < c.facing) Object.assign(st, { mood: "cheer", wide: 1 }); }
    else if (!fin) { const a = E(c.write, c.write + 0.24, t), dn = E(c.tear, c.stick, t), ln = t < c.tear ? lerp(-19, -5, a) : t < c.same ? lerp(-5, -20, dn) : lerp(-20, 4, E(c.same - 0.12, c.same + 0.2, t)), rd = t < c.tear && Math.floor((t - c.write) / 0.75) % 2 === 0;
      Object.assign(st, { mood: t < c.same - 0.1 ? "stern" : "happy", look: rd ? -3 : -7, lookY: rd ? 8 : 3, faceX: -6, faceY: 3, lean: ln, head: t < c.same ? 5 : -2, blink: 0 }); }
    else Object.assign(st, { mood: "grin", look: 0, lookY: -1, faceX: 0, lean: 0, head: 1.2 * Math.sin(t * 2), bob: 1.5 * Math.sin(t * 2.4) });
    Object.assign(st, { x: hip[0], y: hip[1] + 132 * PS });
    return { st, hip, stand, fin };
  }
  const polDoor = (t) => { const wk = E(c.step, c.step + 0.6, t, lin), s = wk > 0 && wk < 1 ? Math.sin((t - c.step) * 15) : 0, big = E(c.step, c.step + 0.6, t);
    return { s: DPS, x: lerp(14, 0, big), y: lerp(-22, 0, big), cap: 1, noL: 1, noR: 1, mood: "smile", look: t < c.face ? 4 : 0, faceX: t < c.face ? 3 : 0, bob: 5 * Math.abs(s) + 1.1 * Math.sin(t * 2), legL: 16 * s, legR: -16 * s, head: 1.2 * Math.sin(t * 1.6), blink: inW(t, c.step + 0.8, c.step + 0.88) ? 1 : 0 }; };
  /* Filip's state in the chair (also used by Boris's hands + the towel) */
  function filSt(t) {
    const d = { sit: SIT, noL: 1, noR: 1, cutN: cutN(t), comb: inW(t, c.stop, c.phIn + 0.3) ? 1 : 0, mood: "grin", look: -3, lookY: -4, bob: 1.6 * Math.abs(Math.sin(t * 6)), head: 2 * Math.sin(t * 3.4), blink: 0 };
    if (t >= c.stop && t < LS("f3") - 0.04) Object.assign(d, { mood: "innocent", look: -6, lookY: -6, bob: 0, head: -4, blink: inW(t, c.stop + 0.8, c.stop + 0.9) ? 1 : 0 });
    else if (t >= LS("f3") - 0.04 && t < c.why) Object.assign(d, { mood: "cheer", look: t > c.point ? 6 : 0, lookY: t > c.point ? -7 : 0, head: 3 + 1.5 * Math.sin(t * 4) });
    else if (t >= c.why && t < c.shelf) Object.assign(d, { mood: "smile", look: -5, lookY: -5, bob: 0.8 * Math.sin(t * 2), head: -2 });
    else if (t >= c.shelf && t < c.twl + 0.02) { const k = E(c.eyes + 0.06, c.eyes + 0.2, t, eo); Object.assign(d, { mood: "fear", look: -7, lookY: 0, faceX: -5, wide: 1 + 0.3 * k, pupS: lerp(1, 0.5, k), bob: 0, head: 0.7 * Math.sin(t * 24), sit: SIT + 12 * k, sweat: ((t - c.eyes) / 0.8) % 1, blink: inW(t, c.eyes + 0.02, c.eyes + 0.09) ? 1 : 0 }); if (t > LS("f5")) Object.assign(d, { look: -6, lookY: -7, mood: "shock" }); }
    else if (t >= c.twl + 0.02 && t < c.whip) Object.assign(d, { mood: "fear", bob: 0, sit: SIT + 12, head: t > c.grip ? 0.8 * Math.sin(t * 30) : 0 });
    else if (t >= c.whip && t < c.write) Object.assign(d, { mood: t > c.tiny && t < LE("f6") + 0.1 ? "innocent" : "fear", wide: 1.3, pupS: 0.5, look: 8, lookY: -3, faceX: 7, bob: 0, sit: SIT + 12, lean: -5, head: -4 + 0.6 * Math.sin(t * 24), sweat: ((t - c.whip) / 0.9) % 1, blink: inW(t, c.facing + 0.9, c.facing + 0.97) ? 1 : 0 });
    else if (t >= c.write && t < c.snap) { const st = t > c.stick && t < c.same; Object.assign(d, { mood: st && t < c.stick + 0.3 ? "shock" : t > c.same ? "surprised" : "innocent", wide: 1.12, look: st ? 2 : 7, lookY: st ? 8 : -3, faceX: st ? 0 : 6, bob: 0, sit: SIT + 4 + 6 * (t > c.stick ? Math.exp(-(t - c.stick) * 8) : 0), head: 0 }); }
    else if (t >= c.snap) Object.assign(d, { mood: t < c.us ? "innocent" : "flat", look: t < c.us ? 7 : 0, lookY: t < c.us ? -2 : 0, faceX: t < c.us ? 6 : 0, bob: 0, head: 0, sit: SIT, blink: inW(t, c.us - 0.06, c.us + 0.04) || inW(t, c.us + 0.62, c.us + 0.7) ? 1 : 0 });
    return d;
  }
  /* the towel: [x, y, sx, sy, rot, on] */
  function towelAt(t, H) {
    if (t < c.twl - 0.34 || t >= c.write) return [0, 0, 1, 1, 0, 0];
    if (t < c.twl) { const e = E(c.twl - 0.3, c.twl, t, ei); return [lerp(H[0] + 72, H[0], e), lerp(H[1] - 226, H[1], e), 1, lerp(0.8, 1, e), lerp(-5, 0, e), 1]; }
    if (t < c.whip) return [H[0], H[1], 1, 1 - 0.12 * Math.exp(-(t - c.twl) * 14), 0, 1];
    const e = E(c.whip, c.whip + 0.3, t, eo); return [lerp(H[0], -262 + bOff(t), e), lerp(H[1], 420, e) - 120 * Math.sin(Math.PI * e), lerp(1, 0.62, e), lerp(1, 0.8, e), -50 * Math.sin(Math.PI * e), 1];
  }
  function poseShop(t) {
    const shelf = SHELF(t), door = inDoor(t), snap = t >= c.snap;
    poseFlip("ck", 17, t < c.phIn + 0.35 ? 5 : 25, 0);
    setA("plS", "transform", `translate(0 ${f1((t * 70) % 120)})`);

    /* ---- the door: the same policeman ---- */
    { const o = t < c.door ? 0 : E(c.door, c.door + 0.26, t, eo) * (1 - E(c.eyes + 0.3, c.eyes + 0.6, t)), { x, w, y } = DOOR; setA("leaf", "transform", `translate(${x} 0) scale(${lerp(1, 0.16, o).toFixed(3)} 1) skewY(${f1(-5 * o)}) translate(${-x} 0)`);
      setA("dbell", "transform", `rotate(${f1(t < c.door ? 0 : 22 * Math.exp(-(t - c.door) * 2.2) * Math.sin((t - c.door) * 26))} ${x + w / 2} ${y - 26})`); }
    if (door) { const p = polDoor(t), wk = E(c.step, c.step + 0.6, t, lin), s = wk > 0 && wk < 1 ? Math.sin((t - c.step) * 15) : 0; P2.pose(byId("polD"), p);
      const A = shoulder(DPX, 548, DPS, p, 0), B = shoulder(DPX, 548, DPS, p, 1); drawArm("pdL", A, [A[0] - 26, A[1] + 168 + 10 * s], 0, { need: 200 }); drawArm("pdR", B, [B[0] + 26, B[1] + 168 - 10 * s], 1, { need: 200 }); }

    /* ---- Boris ---- */
    const bx = shelf ? -BXX : bOff(t), st = { s: BSS, x: bx, noL: 1, noR: 1, mood: "smile", look: 5, lookY: 6, faceX: 5, faceY: 5, bob: 1.6 * Math.sin(t * 2.1), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 2.1), y: 0 };
    if (shelf) { const k = E(c.push + 0.06, c.push + 0.2, t), n = t > c.nod ? Math.sin(Math.PI * clamp((t - c.nod) / 0.42)) : 0; Object.assign(st, { look: 0, lookY: t < c.nod + 0.4 ? 7 : 0, faceX: 0, faceY: lerp(2, 8, k) + 5 * n, headY: 10 * n, mood: t > c.nod ? "cheer" : k > 0.5 ? "surprised" : "smile", head: 0, blink: 0 }); }
    else if (t < c.phIn + 0.3) { if (t >= c.stop) Object.assign(st, { mood: t < LE("b1") + 0.1 ? "surprised" : t < c.why ? "smile" : "innocent", wide: t < LE("b1") ? 1.12 : 1, head: 4, lean: 5, faceX: 6 }); if (t >= c.letgo && t < c.why) Object.assign(st, { mood: "surprised", lookY: 5 }); }
    else if (t < c.seat) { Object.assign(st, { mood: "innocent", look: 6 }); if (t > LS("f5")) Object.assign(st, { mood: "surprised", lookY: 7 }); }
    else if (t < c.whip + 0.02) { Object.assign(st, { look: 6, lookY: 3, mood: "smile", faceX: 5 }); if (t > c.ask2) Object.assign(st, { mood: "grin", head: 3 }); if (t > c.look) Object.assign(st, { mood: "smirk", look: 4, lookY: 7, faceX: 3, head: 5, blink: 0 }); }
    else if (!snap) Object.assign(st, { mood: t < c.write ? "innocent" : "cheer", look: t < c.brow ? -5 : 5, lookY: 5, faceX: 0, faceY: 4 });
    else Object.assign(st, { mood: "happy", look: 0, lookY: 0, faceX: 0, faceY: 0, bob: 2.4 * Math.abs(Math.sin(t * 6)) });
    P2.pose(byId("boris"), st);
    const SL = shoulder(BXX, BYY, BSS, st, 0), SR = shoulder(BXX, BYY, BSS, st, 1), hcy = TOP + SIT + 106;
    const fs = filSt(t), HB = [0, hcy + fs.sit - SIT];      // the middle of Filip's face
    if (shelf) { ["clip", "clipH", "comb", "combH"].forEach((id) => setA(id, "opacity", 0)); drawArm("bbR", SR, SR, 1, { off: 1 }); drawArm("baL", SL, [SL[0] - 14, SL[1] + 190], 0, { need: 210, sleeve: -0.62 }); drawArm("baR", SR, [SR[0] + 14, SR[1] + 190], 1, { need: 210, sleeve: -0.62 }); return; }
    if (!door) {
      const restL = [SL[0] - 22, SL[1] + 168], restR = [SR[0] - 44, SR[1] + 150], stuck = [58, 262];
      let CL = restL, CR = restR, comb = 0, clip = 0, back = 0, cr = 14, cbr = 30, oL = { need: 232 }, oR = { need: 232 }, buz = 0;
      if (t < c.letgo + 0.02) { comb = t < c.stop ? 1 : 0; const u = (t - c.chair) * 5.2, pull = t > c.stop ? 5 * Math.sin((t - c.stop) * 24) * Math.exp(-(t - c.stop) * 2) : 0; CR = t < c.stop ? [58 - 30 * Math.abs(Math.sin(u)), 250 + 16 * Math.sin(u * 2)] : [stuck[0] + 12 + pull, stuck[1] - 34]; cbr = 24; oR = { elbow: [-10, 168] }; }
      else if (t < c.phIn + 0.3) { const k = E(c.letgo, c.letgo + 0.3, t); CR = L2([stuck[0] + 12, stuck[1] - 34], [64, 166], k); oR = { elbow: L2([-10, 168], [2, 232], k), palm: k > 0.5, abs: 14 }; }
      else if (t < c.twl - 0.34) { clip = 1; back = 1; CL = [SL[0] - 30, SL[1] + 120]; cr = -14; }
      else if (t < c.twl + 0.14) { const T = towelAt(t, HB), k = E(c.twl, c.twl + 0.13, t), e = E(c.twl - 0.3, c.twl, t, ei); CL = L2([T[0] - 66, T[1] - 40], restL, k); CR = L2([T[0] + 66, T[1] - 40], [-38, 196], k); oL = { elbow: L2([-96, 214], [-188, 322], e) }; oR = { elbow: L2(L2([64, 172], [14, 168], e), [-30, 250], k) }; if (k >= 1) { back = 1; CR = restR; } }
      else if (t >= c.look && t < c.write) { const T = towelAt(t, HB), k = E(c.look, c.look + 0.14, t); CL = L2(restL, [T[0] - 40 * T[2], T[1] - 50 * T[3]], k); oL = { need: 200 }; back = 1; }
      else if (t >= c.write && !snap) { clip = 1; back = 1; const k = E(c.cut + 0.1, c.cut + 0.5, t); CL = L2([-78, 246], [SL[0] - 40, SL[1] + 90], k); cr = lerp(60, -12, k); buz = t < c.cut + 0.1; oL = { need: 210, }; }
      else if (!snap) back = 1;
      if (snap) { CL = [SL[0] - 66, SL[1] - 40 + 5 * Math.sin(t * 9)]; CR = [SR[0] + 66, SR[1] - 40 - 5 * Math.sin(t * 9)]; oL = { palm: 1, abs: -30, elbow: [SL[0] - 70, SL[1] + 60] }; oR = { palm: 1, abs: 30, elbow: [SR[0] + 70, SR[1] + 60] }; }
      clipAt("clip", "clipH", CL, cr, 1, clip, buz ? 1.5 * Math.sin(t * 190) : 0);
      drawArm("baL", SL, CL, 0, Object.assign({ sleeve: -0.62 }, oL)); drawArm("baR", SR, CR, 1, Object.assign({ sleeve: -0.62, off: back }, oR)); drawArm("bbR", SR, restR, 1, { sleeve: -0.62, off: !back, need: 176 });
      const gr = comb || t < c.letgo; setA("comb", "opacity", comb ? 1 : 0); setA("combH", "opacity", gr ? 1 : 0); if (comb) setA("comb", "transform", `translate(${f1(CR[0])} ${f1(CR[1])}) rotate(${cbr}) translate(0 34)`); setA("combH", "transform", `translate(${f1(CR[0])} ${f1(CR[1])}) rotate(${cbr})`);
    }

    /* ---- Filip in the chair ---- */
    P2.pose(byId("fil"), fs); const cdy = fs.sit - SIT; setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2) + cdy)})`);
    { const on = inW(t, c.point - 0.14, c.phIn + 0.3), k = E(c.point - 0.14, c.point + 0.12, t, eo) * (1 - E(c.why + 0.1, c.why + 0.4, t)), j = 5 * Math.sin(t * 13) * (t < c.why ? 1 : 0); drawArm("fpR", [132, 548], L2([170, 560], [140 + j, 278 - j * 0.4], k), 1, { off: !on || k < 0.03, elbow: L2([176, 560], [206, 436], k), point: k > 0.5, abs: -78 }); }
    { const on = t > c.twl + 0.04 && t < c.write, tr = t < c.whip ? 1.6 * Math.sin(t * 40) : 0; (CLS.gpA = CLS.gpA || [...SETS.shop.el.getElementsByClassName("gpA")]).forEach((e, i) => { e.setAttribute("opacity", on ? 1 : 0); e.setAttribute("transform", `translate(${f1(tr)} 0)${i ? " scale(-1 1)" : ""}`); }); }
    /* the towel */
    { const T = towelAt(t, HB); setA("twl", "opacity", T[5]); if (T[5]) setA("twl", "transform", `translate(${f1(T[0])} ${f1(T[1])}) rotate(${f1(T[4])}) scale(${T[2].toFixed(3)} ${T[3].toFixed(3)})`);
      const hot = inW(t, c.twl, c.whip) && t < c.twl + 2.2; for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; setA(`stm${i}`, "opacity", hot && u > 0.08 && u < 0.86 ? 1 : 0); setA(`stm${i}`, "transform", `translate(${f1(-44 + 44 * i + 8 * Math.sin(u * 7 + i))} ${f1(HB[1] - 128 - 66 * u)}) scale(${f1(10 * (0.7 + 0.3 * Math.sin(Math.PI * u))) / 10})`); }
      for (let i = 0; i < 4; i++) { const u = ((Math.max(0, t - c.grip)) * 1.1 + i / 4) % 1, s = i % 2 ? 1 : -1; setA(`sw${i}`, "opacity", inW(t, c.grip, c.whip) && u < 0.8 ? 1 : 0); setA(`sw${i}`, "transform", `translate(${f1(s * (92 + 46 * u))} ${f1(HB[1] - 26 - 50 * u + 150 * u * u)}) rotate(${-s * 34}) scale(1.2)`); } }
    /* the last hair falls */
    for (let i = 0; i < 12; i++) { const u = t - (c.cut - 0.1) - i * 0.03, on = u > 0 && u < 0.7; setA(`tf${i}`, "opacity", on ? 1 : 0); if (on) setA(`tf${i}`, "transform", `translate(${f1(-96 + (i * 37) % 80 - 60 * u)} ${f1(300 - 60 * u + 700 * u * u)}) rotate(${f1(i * 40 + 400 * u)})`); }

    /* ---- the next chair ---- */
    setA("rcB", "transform", `translate(${HIP0[0]} 548) rotate(0)`);
    if (!inSeat(t)) { polLegs(HIP0, 1, 0, t); ["plA", "plB"].forEach((id) => setA(id, "opacity", 0)); setA("capH", "opacity", 0); put("tkC", 0); return; }
    const q = polSeat(t), s = q.st; P2.pose(byId("polS"), s); ["plA", "plB"].forEach((id) => setA(id, "opacity", 1)); polLegs(q.hip, 1 - q.stand, q.stand, t); setA("capeP", "opacity", snap ? 1 : 0);
    const A = shoulder(0, 0, PS, s, 0), B = shoulder(0, 0, PS, s, 1);
    /* the cap → the hook */
    { const k = E(c.seat - 0.05, c.capOn, t, eo), P = L2([470, 150], HOOK, k); setA("capH", "opacity", 1); setA("capH", "transform", t < c.capOn ? `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(-14 * (1 - k))})` : `translate(${HOOK[0]} ${HOOK[1]}) rotate(${f1(7 * spring(t, c.capOn, 24, 6))})`); }
    const kneeL = [q.hip[0] - 58, 560], kneeR = [q.hip[0] + 60, 560], on = [HOOK[0] + 34, HOOK[1] + 24]; let HL = kneeL, HR = kneeR, oL = { need: 190 }, oR = { need: 190 }, pad = 0, pen = 0, tk = 0;
    if (t < c.sit + 0.3) { const k = E(c.seat - 0.05, c.capOn, t, eo), dn = E(c.capOn + 0.06, c.sit + 0.26, t); HR = L2(L2([504, 174], on, k), kneeR, dn); HR[0] += 78 * Math.sin(Math.PI * dn); oR = { need: lerp(230, 190, dn) }; HL = L2(kneeL, [A[0] - 22, A[1] + 180], q.stand); }
    else if (t < c.ask2 && t > LS("p4") + 0.2) { const k = E(LS("p4") + 0.2, LS("p4") + 0.5, t) * (1 - E(c.ask2 - 0.4, c.ask2 - 0.1, t)); HR = L2(kneeR, [q.hip[0] + 26, 440 + 3 * Math.sin(t * 9)], k); oR = { need: 190, palm: k > 0.6, abs: -70 }; }   // a proud hand on his chest
    if (t >= c.write && t < c.tear + 0.06) { const k = E(c.write, c.write + 0.22, t), w = t > c.write + 0.2 && t < c.tear - 0.1 ? 1 : 0; HL = L2(kneeL, [326, 470], k); HR = L2(kneeR, [424 + 6 * w * Math.sin(t * 17), 452 + 4 * w * Math.sin(t * 26)], k); pad = pen = k > 0.35; oL = { need: 176, down: 1 }; oR = { need: 200 }; }
    if (t >= c.tear + 0.06 && t < c.same) { const k = E(c.tear + 0.04, c.stick, t), bk = E(c.stick + 0.12, c.stick + 0.36, t); HL = L2(L2([372, 440], [66, 548 + cdy], k), kneeL, bk); tk = t < c.stick ? 1 : 0; HR = L2([424, 452], kneeR, E(c.tear + 0.1, c.tear + 0.4, t)); }
    if (t >= c.same && !snap) { const k = E(c.same, c.same + 0.18, t, eo); HL = L2(kneeL, [176, 318 + 4 * Math.sin(t * 12)], k); oL = { need: 190, point: k > 0.5, abs: -84 }; }
    drawArm("psL", A, HL, 0, Object.assign({ off: snap }, oL)); drawArm("psR", B, HR, 1, Object.assign({ off: snap }, oR));
    put("spad", pad, HL[0] + 36, HL[1] - 26, -6); put("spG", pad, HL[0] + 4, HL[1] - 6, -6); put("spen", pen, HR[0] - 42, HR[1] + 20, 0, 1.5); put("spR", pen, HR[0] - 4, HR[1] - 4);
    put("tkH", tk, HL[0] - 44, HL[1] - 8, lerp(0, -6, E(c.tear, c.stick, t))); put("tkC", t >= c.stick, 22, 540 + cdy, -6, 1 + 0.12 * Math.exp(-Math.max(0, t - c.stick) * 12));
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const WH = 0.16, FK = 2.5;                               // FK = the same framing of the policeman's face in both places
  const faceCam = (H, k, Zr = 1000) => cam(H[0], H[1] + 40 / k, k, 0, Zr);
  const SH = {
    r1: cam(120, 62, 1.5), r1b: cam(124, 68, 1.6), rf: cam(92, 62, 2.26), rf2: cam(92, 64, 2.36),
    g1: cam(-6, 232, 1.22), g2: cam(8, 228, 1.26),
    f0: cam(0, 424, 2.0), f1: cam(0, 62, 1.18), f2: cam(0, 52, 1.22),
    ch: cam(-36, 300, 2.02), ch2: cam(-34, 296, 2.14), bo: cam(-84, 128, 2.36), bo2: cam(-82, 128, 2.46), pt: cam(54, 290, 2.24), pt2: cam(56, 286, 2.34),
    shelf: cam(0, 306, 1.95), shelf2: cam(0, 300, 2.05),
    dr: cam(-440, 210, 1.62, 0, 1110), dr2: cam(-440, 206, 1.7, 0, 1110),
    ey: cam(-44, 300, 2.2), ey2: cam(-40, 306, 2.34),
    two: cam(148, 256, 1.33), two2: cam(150, 260, 1.37), gr: cam(152, 290, 1.4), gr2: cam(154, 292, 1.46), ask: cam(140, 250, 1.4),
    fc: cam(166, 320, 1.84), fc2: cam(163, 316, 1.94), wr: cam(350, 300, 2.0), wr2: cam(346, 300, 2.24), out: cam(160, 270, 1.36), st: cam(154, 370, 1.56), sm: cam(166, 286, 1.4), sn: cam(222, 300, 1.48), sn2: cam(222, 296, 1.56),
  };
  function shot(t) {
    /* → { s: set, C: camera } */
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.go) {
      let C0 = mixC(SH.r1, SH.r1b, sm(0, c.lie, t));
      if (t >= c.lie) C0 = W(SH.r1b, mixC(SH.rf, SH.rf2, sm(c.lie, c.melt, t)), c.lie, 0.24);
      if (t >= c.melt) { const H = headC(PXR, PYR, PSR, { lean: -14 }); C0 = W(SH.rf2, mixC(faceCam(H, FK * 0.94), faceCam(H, FK), sm(c.melt, c.go, t)), c.melt, 0.26); }
      const o = clamp((t - (c.go - 0.1)) / 0.1); return { s: "road", C: Object.assign(drift(C0, t, 0.3), { x: C0.x - 380 * o * o * o }) };
    }
    if (t < c.front) { const i = 1 - clamp((t - c.go) / WH), o = clamp((t - (c.front - 0.12)) / 0.12), C0 = mixC(SH.g1, SH.g2, sm(c.go, c.front, t)); return { s: "go", C: Object.assign(drift(C0, t, 0.3), { x: C0.x + 420 * i * i * i + 460 * o * o * o }) }; }
    if (t < c.chair) {
      let C0 = Object.assign({}, SH.f0, { x: frX(t) * 0.94 }); if (t >= c.tilt) C0 = W(SH.f0, mixC(SH.f1, SH.f2, sm(c.sign, c.chair, t)), c.tilt, 0.42);
      C0 = jolt(C0, t, c.brake, 0.7); const o = clamp((t - (c.chair - 0.12)) / 0.12); return { s: "front", C: Object.assign({}, C0, { y: C0.y + 420 * o * o * o }) };
    }
    if (t < c.shelf) {
      const i = 1 - clamp((t - c.chair) / WH); let C0 = mixC(SH.ch, SH.ch2, sm(c.chair, c.stop, t)); C0.y -= 380 * i * i * i;
      if (t >= c.stop) C0 = W(SH.ch2, mixC(SH.bo, SH.bo2, sm(c.stop, LS("f3"), t)), c.stop, 0.28);
      if (t >= LS("f3") - 0.1) C0 = W(SH.bo2, mixC(SH.pt, SH.pt2, sm(LS("f3"), c.why, t)), LS("f3") - 0.1, 0.28);
      if (t >= c.why) C0 = W(SH.pt2, SH.bo, c.why, 0.28);
      const o = clamp((t - (c.shelf - 0.1)) / 0.1); return { s: "shop", C: Object.assign(drift(C0, t, 0.35), { x: C0.x - 380 * o * o * o }) };
    }
    if (t < c.shelfOut) { const i = 1 - clamp((t - c.shelf) / WH), o = clamp((t - (c.shelfOut - 0.12)) / 0.12), C0 = mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)); return { s: "shop", C: Object.assign(drift(C0, t, 0.3), { x: C0.x + 420 * i * i * i - 420 * o * o * o }) }; }
    let C0; const H = headC(DPX, 548, DPS, { lean: 0 }), kf = FK * PSR / DPS;
    if (t < c.eyes) { const i = 1 - clamp((t - c.shelfOut) / WH); C0 = mixC(SH.dr, SH.dr2, sm(c.shelfOut, c.face, t)); C0.x += 420 * i * i * i; if (t >= c.face) C0 = W(SH.dr2, mixC(faceCam(H, kf * 0.94, 1110), faceCam(H, kf, 1110), sm(c.face, c.eyes, t)), c.face, 0.34); }
    else if (t < c.seat) { C0 = W(faceCam(H, kf, 1110), mixC(SH.ey, SH.ey2, sm(c.eyes, c.seat, t)), c.eyes, 0.24); C0 = jolt(C0, t, c.twl, 0.7); }
    else if (t < c.grip) C0 = W(SH.ey2, mixC(SH.two, SH.two2, sm(c.seat, c.grip, t)), c.seat, 0.3);
    else if (t < c.ask2) C0 = W(SH.two2, mixC(SH.gr, SH.gr2, sm(c.grip, c.ask2, t)), c.grip, 0.4);
    else if (t < c.whip + 0.06) C0 = W(SH.gr2, SH.ask, c.ask2, 0.3);
    else if (t < c.write) C0 = W(SH.ask, mixC(SH.fc, SH.fc2, sm(c.facing, c.write, t)), c.whip + 0.06, 0.28);
    else if (t < c.cut - 0.06) C0 = W(SH.fc2, mixC(SH.wr, SH.wr2, sm(c.write, c.cut, t)), c.write, 0.3);
    else if (t < c.tear) C0 = W(SH.wr2, SH.out, c.cut - 0.06, 0.28);
    else if (t < c.same) C0 = W(SH.out, SH.st, c.tear + 0.02, 0.3);
    else if (t < c.snap) C0 = W(SH.st, SH.sm, c.same, 0.26);
    else C0 = mixC(SH.sn, SH.sn2, E(c.snap, c.logoUp, t, eo));
    C0 = jolt(C0, t, c.whip + 0.1, 0.8); C0 = jolt(C0, t, c.stick, 0.9); C0 = jolt(C0, t, c.snap, 0.7);
    return { s: "shop", C: drift(C0, t, 0.3) };
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    roadSet(); goSet(); frontSet(); shopSet();
    const edge = (ids, col, w) => ids.forEach((id) => byId(id).querySelectorAll(".hd, .fg").forEach((e) => { e.setAttribute("stroke", col); e.setAttribute("stroke-width", w); }));
    edge(["rfL", "rfR", "fpR"], "#C9895F", "3"); edge(["rpL", "rpR", "gpL", "gpR", "psL", "psR", "pdL", "pdR"], "#B97F57", "2.5");
  }
  let lastBlur = "", lastCam = null;
  /* no motion blur on the hits and reveals */
  const SHARP = [[c.brake - 0.1, c.chair - 0.1], [c.twl - 0.06, c.seat], [c.whip, c.whip + 0.5], [c.snap - 0.04, DUR]];
  const POSE = { shop: poseShop, road: poseRoad, go: poseGo, front: poseFront };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const Zl = L.Z, vis = (L.scr || Zl - C0.z >= 190) && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      let tr;
      if (L.scr) tr = `translate(${(-C0.x * 0.9).toFixed(2)}px,${(ctTop(t) - C0.y * 0.05).toFixed(2)}px)`;
      else { const k = 1000 / (Zl - C0.z); tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`; }
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t);
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0; const by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if ([c.go, c.front, c.shelf, c.shelfOut].some((q) => t >= q && t - q < 0.034)) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const HEAD = {                                            // the top of each head (hair / cap), layer px
    polR: () => ({ Zl: 1000, x: 262, y: -22 }), filCar: () => ({ Zl: 1000, x: FXC, y: -30 }), polGo: () => ({ Zl: 1000, x: GPX, y: GPY - 456 * GPS }),
    filip: (t) => ({ Zl: 1000, x: 0, y: TOP + SIT - (cutN(t) < 2 ? 34 : 0) }), boris: (t) => ({ Zl: 1000, x: BXX + bOff(t), y: BYY - 432 * BSS }),
    polD: () => ({ Zl: 1110, x: DPX, y: 548 - 456 * DPS }), polS: (t) => { const s = polSeat(t).st, H = headC(0, 0, PS, s); return { Zl: 1000, x: H[0], y: H[1] - 74 * PS }; },
  };
  const g = 0.07;
  const BUBS = [
    { who: "polR", a: -1, b: c.ask, lines: ["Devedeset", "kroz grad."], bot: 480, len: 150 },
    { who: "polR", a: c.ask, b: LS("f1") - g, lines: ["Gdje žurite?"], bot: 480, len: 150 },
    { who: "filCar", a: LS("f1") - 0.05, b: LS("p2") - g, lines: ["Žena mi se porađa!"], bot: 372 },
    { who: "polR", a: LS("p2") - 0.05, b: c.go, lines: ["Pa što ne kažete,"], bot: 372 },
    { who: "polGo", a: c.go + 0.06, b: c.front - 0.1, lines: ["vozite!"], bot: 430 },
    { who: "filip", a: LS("f2") - 0.05, b: wT("f2", "da") - 0.02, lines: ["Rekao sam policajcu"], bot: 766 },
    { who: "filip", a: wT("f2", "da") - 0.02, b: LS("b1") - g, lines: ["da mi se žena porađa."], bot: 766 },
    { who: "boris", a: LS("b1") - 0.04, b: LS("f3") - g, lines: ["Kakva žena, ti", "nemaš ni curu!"], bot: 470, len: 58 },
    { who: "filip", a: LS("f3") - 0.04, b: c.point, lines: ["Zato sam", "i došao,"], bot: 420 },
    { who: "filip", a: c.point, b: LS("b2") - g, lines: ["večeras mi je", "prvi dejt."], bot: 420 },
    { who: "boris", a: LS("b2") - 0.04, b: c.phIn, lines: ["A što si toliko", "jurio?"], bot: 470, len: 58 },
    { who: "polD", a: LS("p3") - 0.04, b: c.eyes, lines: ["Dobar dan, imam termin", "u pola šest."], bot: 400 },
    { who: "filip", a: LS("f5") - 0.04, b: c.twl - 0.1, lines: ["Pokrij me!"], bot: 766 },
    { who: "polS", a: LS("p4") - 0.04, b: c.grip, lines: ["Danas sam jednog", "pustio,"], bot: 530 },
    { who: "polS", a: c.grip, b: LS("b3") - g, lines: ["žena mu se porađa."], bot: 530 },
    { who: "boris", a: LS("b3") - 0.04, b: c.whip, lines: ["A je l' sin, ili kći?"], bot: 465 },
    { who: "polS", a: LS("p5") - 0.04, b: LS("f6") - g, lines: ["Sin, ili kći?"], bot: 400, len: 200 },
    { who: "filip", a: LS("f6") - 0.04, b: c.write, lines: ["Frizura."], bot: 392, len: 84 },
    { who: "polS", a: LS("p6") - 0.04, b: c.cut - 0.06, lines: ["Drugi put", "zakaži ranije,"], bot: 440 },
    { who: "polS", a: c.cut - 0.06, b: c.tear + 0.1, lines: ["pa ne moraš", "juriti."], bot: 515 },
    { who: "polS", a: LS("p7") - 0.04, b: c.snap, lines: ["Meni isto."], bot: 500 },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((s) => { e.textContent = s; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length); B.Bm = Math.max(B.bot, TMIN + H); B.Tp = B.Bm - H; }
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
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2, h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dy = Math.max(60, hy - 8 - B.Bm), dx = clamp(X - bx, -1.5 * dy, 1.5 * dy), len = Math.hypot(dx, dy), m = Math.min(1, (B.len || 96) / len), tx = bx + dx * m, ty = B.Bm + dy * m;
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), s = B.lines[i] || ""; if (e.textContent !== s) e.textContent = s; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  /* ================= the portrait for the app (Boris) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 0 180 235" width="360" height="470"><rect x="-10" y="0" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.boris, "#BFE5D8"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
