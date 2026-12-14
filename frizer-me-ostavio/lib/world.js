/* lib/world.js — "Frizer me ostavio": the drawn 2D world (ja-sam-prvi's flat language: solid matte fills, one soft shade, no
   outlines, lib/people2d.js figures), shot with ja-sam-prvi's 2.5D MULTIPLANE camera (engine copied from ja-sam-prvi/lib/world2d.js:
   helpers, makeSet, applySet/renderAt + motion blur, cam/mixC/drift/whip/jolt, talk/blink from the words, the speech bubbles).
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets:
     ROOM  Emir's bedroom at night (dark blue, the bed against the wall, Emir SITTING UP lit by his phone, the analog clock 02:47 →
           03:12, the door Tarik opens, a desk with the lamp off, the window with the moon). The phone shots (lib/film.js #rig) play
           over it: the room behind the phone, soft.
     SHOP  Leo's (ja-sam-prvi's back wall, mirror, clock, price board, station phone + the real lock screen + the shared ChairoNotif
           banner; the green chair + cape): closing time (v12) → 08:30 next morning (v13–v14).
     SPOT  Kemo's music-video set: backdrop, softbox on a stand, LED panel, camera on a tripod; Kemo performs, Emir (fresh fade) in
           the back; Kemo glances at the fade.
   Seek-safe: renderAt(t) is a pure function of t, driven by a proxy tween on the one "main" timeline (and hf-seek). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const $ = (s) => document.querySelector(s);
  const byId = (id) => document.getElementById(id);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const f1 = (v) => Math.round(v * 10) / 10;
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  const S = P2.SKIN;

  /* ================= drawing helpers (ref px; from world2d.js) ================= */
  function floorWood(x0, x1, y0, y1, cw = 80, ph = 40) {
    const tones = ["#D2A673", "#C4955F", "#DDB485"], d = ["", "", ""], sl = cw * 0.5;
    for (let j = 0, x = x0; x < x1; j++, x += cw) {
      const up = j % 2 ? 1 : -1;
      for (let r = -1, y = y0 - ph; y < y1; r++, y += ph) {
        const yA = y + (up > 0 ? 0 : sl), yB = y + (up > 0 ? sl : 0), k = ((j * 2 + r * 3) % 3 + 3) % 3;
        d[k] += `M${x} ${yA}L${x + cw} ${yB}L${x + cw} ${yB + ph}L${x} ${yA + ph}Z`;
      }
    }
    let out = `<svg x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" overflow="hidden">`;
    out += rect(x0, y0, x1 - x0, y1 - y0, "#B98A58");
    d.forEach((p, k) => (out += `<path d="${p}" fill="${tones[k]}" stroke="#A97A4C" stroke-width="2.5" stroke-linejoin="round"/>`));
    return out + `</svg>` + rect(x0, y0, x1 - x0, 14, "#6B4527") + rect(x0, y0 + 14, x1 - x0, 6, "rgba(0,0,0,.10)");
  }
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const snowCap = (x, y, w, th = 16, col = "#F7F9FB") => { let d = `M${x - 4} ${y + 4}`; const n = Math.max(2, Math.round(w / 46));
    for (let i = 0; i <= n; i++) { const xx = x - 4 + (w + 8) * i / n; d += ` Q${f1(xx - (w + 8) / n / 2)} ${f1(y - th - ((i * 7) % 3) * 3)} ${f1(xx)} ${f1(y - th * 0.55)}`; }
    d += ` L${x + w + 4} ${y + 4} Z`; return `<path d="${d}" fill="${col}"/><path d="M${x - 4} ${y + 4} H${x + w + 4}" stroke="#DCE3EA" stroke-width="3"/>`; };
  /* an analog clock: face + 12 ticks + hands (classes ck-h / ck-m rotated per frame about cx, cy) */
  const clockSvg = (cx, cy, r, rim, face, hand, cls) => circ(cx, cy, r + 10, rim) + circ(cx, cy, r, face)
    + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, q = i % 3 === 0; return rect(cx + (r - 12) * Math.sin(a) - (q ? 4 : 2.5), cy - (r - 12) * Math.cos(a) - (q ? 4 : 2.5), q ? 8 : 5, q ? 8 : 5, hand, 2); }).join("")
    + `<g class="${cls}-h"><rect x="${cx - 4.5}" y="${cy - r * 0.52}" width="9" height="${r * 0.52 + 6}" rx="4.5" fill="${hand}"/></g><g class="${cls}-m"><rect x="${cx - 3}" y="${cy - r * 0.8}" width="6" height="${r * 0.8 + 6}" rx="3" fill="${hand}"/></g>` + circ(cx, cy, 6, hand);
  const setClock = (el, cls, cx, cy, mins) => {
    el.querySelectorAll("." + cls + "-m").forEach((g) => g.setAttribute("transform", `rotate(${((mins % 60) * 6).toFixed(1)} ${cx} ${cy})`));
    el.querySelectorAll("." + cls + "-h").forEach((g) => g.setAttribute("transform", `rotate(${(((mins / 60) % 12) * 30).toFixed(1)} ${cx} ${cy})`));
  };

  /* ================= the figures ================= */
  const LOOK = {
    /* Emir: three weeks since the last fade: shaggy (one layer of hair ON the scalp), a navy hoodie with the hood (up at 03:12) */
    emir: { phoneScr: "story", shirt: "#34466E", top: "hoodie", hood: true, acc2: "#D9DEE8", hair: "long", hairC: "#2a1a12", skin: S.b, pants: "#2B2B33", browC: "#2a1a12" },
    /* Emir in Leo's chair (still shaggy) and at the spot (the fresh fade, a dark jacket) */
    emirChair: { shirt: "#34466E", top: "hoodie", acc2: "#D9DEE8", hair: "long", hairC: "#2a1a12", skin: S.b, pants: "#2B2B33", browC: "#2a1a12" },
    emirFade: { shirt: "#34466E", top: "hoodie", acc2: "#D9DEE8", hair: "fade", hairC: "#2a1a12", skin: S.b, pants: "#2B2B33", browC: "#2a1a12" },
    /* Tarik: the jaran: a red cap, an olive puffer */
    tarik: { shirt: "#56683E", top: "puffer", cap: "#B8333B", capB: "#7E1F25", hair: "buzz", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#2B3A55", browC: "#1b1512" },
    /* Leo: IDENTICAL to ja-sam-prvi (recurring character) */
    leo: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310" },
    leoClip: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310", clipper: true },
    /* Kemo (reper): sunglasses, a gold chain over a black tee, a buzz */
    kemo: { shirt: "#141414", top: "tee", acc2: "#2a2a2a", chain: true, shades: true, hair: "buzz", hairC: "#141414", skin: S.c, pants: "#3a3f4a", browC: "#141414", beltC: "#141414" },
  };
  /* a figure box + a prop in the same box (they move together): the döner bag hangs from Tarik's right hand (hand at 135, 304) */
  const withProp = (id, L, x, y, body) => P2.el(id, L, x, y).replace(/<\/div>$/, `<svg width="160" height="440" viewBox="0 0 160 440" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${body}</svg></div>`);
  const donerBag = `<g><path d="M118 312 L160 312 L166 392 L112 392Z" fill="#C9A06A"/><path d="M118 312 L124 302 L154 302 L160 312Z" fill="#B48850"/><rect x="120" y="340" width="40" height="22" rx="4" fill="#B8333B"/><text x="140" y="356" font-family="Plus Jakarta Sans" font-weight="800" font-size="11" fill="#F2EFE6" text-anchor="middle" textLength="34" lengthAdjust="spacingAndGlyphs">DÖNER</text><path d="M150 312 L152 392" stroke="rgba(0,0,0,.12)" stroke-width="6"/>${circ(135, 304, 12, S.c)}</g>`;

  /* ================= layer + set machinery (world2d.js) ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div");
    el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) {
      const d = document.createElement("div");
      d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z, zf: ly.zf, vf: ly.vf, of: ly.of });
      if (ly.id) d.id = ly.id;
      el.appendChild(d);
    }
    host().appendChild(el);
    SETS[name] = { name, el, L, alpha: -1, vis: null };
    return SETS[name];
  }

  /* ================= ROOM (Emir's bedroom, night) =================  people plane Z 1000 (k = 1 at cz 0) */
  const RG = 600;                                   // the floor line
  const RDOOR = { x0: 180, x1: 380, y0: -100 };     // the door in the back wall (Tarik opens it)
  const RCLK = { x: -190, y: 30, r: 46 };           // the wall clock (02:47 → 03:12)
  const EMX = -40, EMF = 572;                       // Emir on the bed: x, feet (belt at y 440 = the mattress top)
  const TKX = 280;                                  // Tarik in the doorway
  function roomSet() {
    let w = rect(-3000, -3000, 6000, 3000 + RG, "#1D2742");
    for (let i = -20; i < 20; i++) w += rect(i * 120, -3000, 4, 3000 + RG, "rgba(255,255,255,.025)");   // faint wall panels
    /* the window (night, the moon, half-closed blind) */
    w += rect(-700, -330, 260, 330, "#2C3756", 10) + rect(-684, -314, 228, 298, "#0E1428", 6) + circ(-520, -230, 30, "#E9E2C8") + circ(-506, -240, 26, "#0E1428")
      + rect(-684, -314, 228, 120, "#3A4668") + [0, 1, 2, 3, 4].map((i) => rect(-684, -306 + i * 22, 228, 4, "rgba(0,0,0,.18)")).join("") + rect(-712, 0, 284, 18, "#2C3756", 6);
    /* a poster (a generic music poster) + a shelf with a speaker */
    w += rect(-420, -330, 150, 210, "#B8333B", 6) + rect(-406, -316, 122, 120, "#141414", 4) + circ(-345, -256, 36, "#E7C266") + rect(-406, -186, 122, 14, "#F2EFE6", 3) + rect(-406, -164, 80, 10, "#F2EFE6", 3);
    w += rect(-170, -260, 260, 14, "#4A3A2E", 4) + rect(-150, -330, 60, 70, "#2B2B33", 8) + circ(-120, -300, 16, "#141414") + rect(-60, -316, 90, 56, "#5A4A8A", 6);
    /* the clock */
    w += clockSvg(RCLK.x, RCLK.y, RCLK.r, "#2B2B33", "#F2EFE6", "#1b2b45", "rck");
    /* the door frame + the lit hall behind it (the hole is cut; the hall is a layer behind) */
    w = `<path fill-rule="evenodd" fill="#1D2742" d="M-3000 -3000 H3000 V${RG} H-3000Z M${RDOOR.x0} ${RDOOR.y0} H${RDOOR.x1} V${RG} H${RDOOR.x0}Z"/>` + w.replace(rect(-3000, -3000, 6000, 3000 + RG, "#1D2742"), "");
    w += `<path fill-rule="evenodd" fill="#2C3756" d="M${RDOOR.x0 - 18} ${RDOOR.y0 - 18} H${RDOOR.x1 + 18} V${RG} H${RDOOR.x0 - 18}Z M${RDOOR.x0} ${RDOOR.y0} H${RDOOR.x1} V${RG} H${RDOOR.x0}Z"/>`;
    w += rect(-3000, RG - 26, RDOOR.x0 - 18 + 3000, 26, "#26304D") + rect(RDOOR.x1 + 18, RG - 26, 3000, 26, "#26304D");   // skirting
    w += rect(-3000, RG, 6000, 1400, "#161C30") + `<ellipse cx="-40" cy="${RG + 150}" rx="420" ry="60" fill="#2A2440"/>`;  // floor + the rug
    const hall = rect(RDOOR.x0 - 40, RDOOR.y0 - 40, RDOOR.x1 - RDOOR.x0 + 80, RG - RDOOR.y0 + 80, "#E3B26E") + rect(RDOOR.x0 - 40, RG - 40, RDOOR.x1 - RDOOR.x0 + 80, 80, "#B98448")
      + rect(RDOOR.x0 + 120, RDOOR.y0 + 60, 90, 120, "#F2D7A0", 6);
    /* the bed against the wall: headboard + pillow behind Emir; the duvet over his legs is a layer in front of him */
    let bed = rect(-360, 250, 600, 230, "#3B3456", 26) + rect(-360, 250, 600, 22, "#4A4268", 14) + rect(-300, 330, 170, 100, "#D9D4E6", 30) + rect(40, 336, 150, 92, "#CFC9DE", 30);
    bed += rect(-370, 440, 620, 120, "#E6E1D3", 16);
    const duvet = `<path d="M-380 452 Q-120 420 120 446 Q200 452 262 470 L262 ${RG - 6} Q-60 ${RG + 12} -380 ${RG - 6}Z" fill="#5F72A0"/><path d="M-380 452 Q-120 420 120 446 Q200 452 262 470 L262 492 Q-60 470 -380 486Z" fill="#7488B8"/><path d="M-120 470 Q-90 530 -130 ${RG - 4}" stroke="rgba(0,0,0,.12)" stroke-width="10" fill="none" stroke-linecap="round"/>`
      + rect(-372, RG - 8, 24, 30, "#2A2440", 4) + rect(232, RG - 8, 24, 30, "#2A2440", 4);
    /* the soft phone light on his face (a pale ellipse, no glow sprite) */
    const lightE = `<ellipse class="plite" cx="${EMX}" cy="${EMF - 432 + 128}" rx="74" ry="62" fill="#CFE0FF" opacity="0"/>`;
    /* the desk + the lamp (off), left */
    let desk = rect(-760, 400, 300, 22, "#4A3A2E", 6) + rect(-744, 422, 20, 178, "#3A2C22") + rect(-496, 422, 20, 178, "#3A2C22") + rect(-700, 300, 12, 100, "#2B2B33") + `<path d="M-740 300 L-648 300 L-668 250 L-720 250Z" fill="#3a3f4a"/>` + rect(-600, 360, 90, 40, "#2B2B33", 6);
    /* the door leaf (hinged on its right edge, opens INTO the room = scaleX toward the hinge) */
    const leaf = `<div class="door" id="rdoor" style="left:${RDOOR.x0}px;top:${RDOOR.y0}px;width:${RDOOR.x1 - RDOOR.x0}px;height:${RG - RDOOR.y0}px;transform-origin:100% 50%"><svg width="${RDOOR.x1 - RDOOR.x0}" height="${RG - RDOOR.y0}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${rect(0, 0, RDOOR.x1 - RDOOR.x0, RG - RDOOR.y0, "#B79A76")}${rect(24, 30, RDOOR.x1 - RDOOR.x0 - 48, 270, "#A88B68", 6)}${rect(24, 330, RDOOR.x1 - RDOOR.x0 - 48, 330, "#A88B68", 6)}${circ(26, 380, 10, "#D9B45E")}</svg></div>`;
    return makeSet("room", [
      { Z: 1040, html: svgAt(RDOOR.x0 - 60, RDOOR.y0 - 60, 400, 900, hall) },
      { Z: 1030, html: svgAt(-3000, -3000, 6000, 4400, w) },
      { Z: 1012, html: svgAt(-800, 200, 1100, 500, desk + bed) },
      { Z: 1008, html: withProp("tarikR", LOOK.tarik, TKX, RG, donerBag), vf: (t) => t >= c.door },
      { Z: 1004, html: leaf },
      { Z: 1000, html: P2.el("emirR", LOOK.emir, EMX, EMF) },
      { Z: 999, html: svgAt(-400, 380, 700, 300, duvet + lightE) },
    ]);
  }

  /* ================= SHOP (Leo's; the back wall of ja-sam-prvi's shopSet) ================= */
  const GY = 600, SD = { x0: -200, x1: 200, y0: 60 }, SW = { x0: -1560, x1: -1280, y0: 40, y1: 420 };
  const MIR = -950, CHX = -950, LEOCX = CHX - 198, LEOPX = -470;
  const PHX = -660, PHY = 252, PHS = 0.34;
  const SIT = 50;                                   // fix-1: Emir sits in the chair (the upper body drops this much)
  function leaf(id, side) {
    const w = 200, h = 540;
    let b = `<path fill-rule="evenodd" fill="#1E6B47" d="M0 0 H${w} V${h} H0Z M18 18 H${w - 18} V${h - 92} H18Z"/>`
      + rect(18, 18, w - 36, h - 110, "rgba(196,226,240,.24)") + `<path d="M${side ? 40 : 30} ${h - 110} L${w - 40} 30 L${w - 20} 30 L${side ? 60 : 50} ${h - 100}Z" fill="rgba(255,255,255,.18)"/>`
      + rect(0, h - 92, w, 92, "#1A6142") + rect(0, h - 92, w, 8, "#D9B45E") + rect(10, h - 74, w - 20, 56, "#145338", 4)
      + rect(side ? 18 : w - 34, 230, 16, 120, "#D9B45E", 8);
    if (!side) b += `<g class="dsign"><path d="M${w / 2 - 44} 40 L${w / 2} 14 L${w / 2 + 44} 40" stroke="#3a3a3a" stroke-width="2.5" fill="none"/>${circ(w / 2, 12, 5, "#cfd6da")}`
      + `<g class="dsZ">${rect(w / 2 - 80, 40, 160, 60, "#F7F5EE", 8)}${rect(w / 2 - 80, 40, 160, 60, "none", 8, 'stroke="#C8343B" stroke-width="5"')}<text x="${w / 2}" y="81" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="#C8343B" text-anchor="middle" textLength="134" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g>`
      + `<g class="dsO" opacity="0">${rect(w / 2 - 80, 40, 160, 60, "#F7F5EE", 8)}${rect(w / 2 - 80, 40, 160, 60, "none", 8, 'stroke="#2E9147" stroke-width="5"')}<text x="${w / 2}" y="81" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="#2E9147" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs">OTVORENO</text></g></g>`;
    return `<div class="door" id="${id}" style="left:${side ? 0 : SD.x0}px;top:${SD.y0}px;width:${w}px;height:${h}px;transform-origin:${side ? "100%" : "0"} 50%"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${b}</svg></div>`;
  }
  function shopSet() {
    let out = `<defs><linearGradient id="osky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3F9FD6"/><stop offset=".6" stop-color="#8CCBEA"/><stop offset="1" stop-color="#DCEFF3"/></linearGradient></defs>` + rect(-9000, -6000, 18000, 7000, "url(#osky)");
    for (let i = 0; i < 16; i++) { const x = -5200 + i * 680, h = 1500 + ((i * 41) % 5) * 260, cl = ["#E0A08C", "#BFD8C8", "#EBCB98", "#D6B3C9", "#C4DAE5", "#E7D7B2"][i % 6];
      out += rect(x, 700 - h, 620, h + 900, cl) + rect(x + 500, 700 - h, 120, h + 900, "rgba(0,0,0,.06)") + snowCap(x, 700 - h, 620, 34);
      for (let r = 0; r < Math.floor(h / 300); r++) for (let k = 0; k < 2; k++) out += rect(x + 100 + k * 260, 780 - h + r * 300, 150, 190, "#F4EFE2", 4) + rect(x + 114 + k * 260, 794 - h + r * 300, 122, 162, "#BFD9E8", 3); }
    out += rect(-9000, 700, 18000, 3000, "#E7EAEC");
    const Lout = svgAt(-9000, -6000, 18000, 9800, out);
    /* closing time: the street outside is night (a veil over the outside only; the shop lights stay on) */
    const Lveil = svgAt(-9000, -6000, 18000, 9800, rect(-9000, -6000, 18000, 9800, "rgb(22,28,62)") + rect(-9000, -6000, 18000, 9800, "rgba(255,214,140,.0)"));
    const cut = `M${SD.x0} ${SD.y0} H${SD.x1} V${GY} H${SD.x0}Z M${SW.x0} ${SW.y0} H${SW.x1} V${SW.y1} H${SW.x0}Z`;
    let w = `<path fill-rule="evenodd" fill="#F3EFE0" d="M-4000 -3000 H4000 V${GY} H-4000Z ${cut}"/>`;
    for (let i = -24; i < 26; i++) for (let j = 0; j < 9; j++) { const x = i * 150 + 75 * (j % 2), y = -1000 + j * 130; if (x > SD.x0 - 40 && x < SD.x1 + 40 && y > SD.y0 - 60) continue; if (x > SW.x0 - 30 && x < SW.x1 + 30 && y > SW.y0 - 40 && y < SW.y1 + 20) continue; w += `<path d="M${x} ${y} l14 14 l-14 14 l-14 -14Z" fill="#E2E6D8"/>`; }
    w += `<path fill-rule="evenodd" fill="#22764F" d="M-4000 430 H4000 V${GY} H-4000Z M${SD.x0 - 24} 430 H${SD.x1 + 24} V${GY} H${SD.x0 - 24}Z"/>` + rect(-4000, 430, SD.x0 - 24 + 4000, 12, "#D9B45E") + rect(SD.x1 + 24, 430, 4000, 12, "#D9B45E");
    for (let i = -26; i < 26; i++) { const x = i * 160 + 20; if (x + 130 > SD.x0 - 30 && x < SD.x1 + 30) continue; w += rect(x, 462, 130, 110, "#1A6142", 6); }
    w += `<path fill-rule="evenodd" fill="#1A6142" d="M${SD.x0 - 26} ${SD.y0 - 26} H${SD.x1 + 26} V${GY} H${SD.x0 - 26}Z M${SD.x0} ${SD.y0} H${SD.x1} V${GY} H${SD.x0}Z"/>` + rect(SD.x0 - 26, SD.y0 - 26, SD.x1 - SD.x0 + 52, 8, "#D9B45E");
    w += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${SW.x0 - 22} ${SW.y0 - 22} H${SW.x1 + 22} V${SW.y1 + 22} H${SW.x0 - 22}Z M${SW.x0} ${SW.y0} H${SW.x1} V${SW.y1} H${SW.x0}Z"/>` + rect((SW.x0 + SW.x1) / 2 - 7, SW.y0, 14, SW.y1 - SW.y0, "#FFFDF6") + rect(SW.x0 - 40, SW.y1 + 18, SW.x1 - SW.x0 + 80, 22, "#E9E1D0", 4) + rect(SW.x0, SW.y0, SW.x1 - SW.x0, SW.y1 - SW.y0, "rgba(196,226,240,.18)");
    w += rect(-500, -420, 1000, 200, "#0B4A30", 12) + rect(-492, -412, 984, 184, "#135E3E", 10) + `<rect x="-480" y="-400" width="960" height="160" rx="8" fill="none" stroke="#D9B45E" stroke-width="7"/>`;
    w += `<defs><linearGradient id="goldS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3D98E"/><stop offset="1" stop-color="#C99A44"/></linearGradient></defs>`;
    w += `<text x="0" y="-286" font-family="Plus Jakarta Sans" font-weight="800" font-size="104" fill="url(#goldS)" text-anchor="middle" textLength="880" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text>`;
    for (let i = 0; i < 18; i++) for (const by of [-410, -230]) { const bx = -470 + i * 55.3; w += circ(bx, by, 6, "#6E6343") + circ(bx, by, 9, "#FFE7A0", 'opacity=".45"') + circ(bx, by, 5.5, "#FFF8DC"); }
    w += rect(-372, 70, 64, 20, "#D9B45E", 8) + rect(-372, 380, 64, 20, "#D9B45E", 8) + rect(-364, 90, 48, 290, "#F7F7F3", 4);
    w += `<defs><clipPath id="poleclipS"><rect x="-364" y="90" width="48" height="290" rx="4"/></clipPath></defs><g clip-path="url(#poleclipS)"><g class="polest">${Array.from({ length: 12 }, (_, i) => `<path d="M-364 ${50 + i * 40} L-316 ${26 + i * 40} L-316 ${42 + i * 40} L-364 ${66 + i * 40}Z" fill="${i % 2 ? "#2B4DA0" : "#C8343B"}"/>`).join("")}</g></g>`;
    w += rect(-364, 90, 14, 290, "rgba(255,255,255,.22)") + circ(-340, 62, 16, "#D9B45E");
    w += `<path d="M${MIR - 170} 420 V110 Q${MIR - 170} -60 ${MIR} -60 Q${MIR + 170} -60 ${MIR + 170} 110 V420Z" fill="#D9B45E"/><path d="M${MIR - 146} 410 V114 Q${MIR - 146} -36 ${MIR} -36 Q${MIR + 146} -36 ${MIR + 146} 114 V410Z" fill="#CFE3EA"/><path d="M${MIR - 120} 400 L${MIR + 50} -30 L${MIR + 100} -10 L${MIR - 70} 405Z" fill="rgba(255,255,255,.28)"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - i / 8); w += circ(MIR + 158 * Math.cos(a), 100 - 150 * Math.sin(a), 8, "#FFF3C4"); }
    w += rect(MIR - 210, 410, 420, 30, "#9A6B43", 4) + rect(MIR - 190, 440, 380, 160, "#7A5234") + rect(MIR - 175, 455, 170, 130, "#8A5E3A", 4) + rect(MIR + 5, 455, 170, 130, "#8A5E3A", 4);
    /* the analog clock (ja-sam-prvi's, at MIR + 330, −250) */
    w += circ(MIR + 330, -250, 74, "#C8343B") + circ(MIR + 330, -250, 62, "#FFFDF6");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; w += rect(MIR + 330 + 50 * Math.sin(a) - 3, -250 - 50 * Math.cos(a) - 3, 6, 6, "#1b2b45", 2); }
    w += `<g class="ch-h"><rect x="${MIR + 326}" y="-288" width="8" height="42" rx="4" fill="#1b2b45"/></g><g class="ch-m"><rect x="${MIR + 327.5}" y="-304" width="5" height="58" rx="2.5" fill="#C8343B"/></g>` + circ(MIR + 330, -250, 7, "#1b2b45");
    w += rect(-560, 160, 240, 14, "#9A6B43") + [0, 1, 2, 3].map((i) => rect(-550 + i * 56, 96 + (i % 2) * 12, 34, 64 - (i % 2) * 12, ["#3F6FB0", "#E04848", "#F2C230", "#2E9147"][i], 7)).join("");
    w += rect(-700, -20, 240, 14, "#9A6B43") + rect(-680, -110, 90, 90, "#B86A45", 8) + circ(-650, -130, 42, "#2E9147") + circ(-610, -150, 36, "#3DAA55") + rect(-570, -70, 80, 50, "#F4F4F0", 6);
    w += rect(740, -80, 360, 300, "#6B4527", 10) + rect(752, -68, 336, 276, "#24302A", 6) + txt(920, -18, 40, "#F3D98E", "CIJENE");
    [["Muško šišanje", "15 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].forEach(([n, p], i) => { const y = 42 + i * 56;
      w += `<text x="768" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F2EFE6">${n}</text><text x="1076" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F3D98E" text-anchor="end">${p}</text>`; });
    w += rect(-4000, GY, 8000, 3000, "#B98A58") + floorWood(-2600, 2600, GY, GY + 1300);
    const Lwall = svgAt(-4000, -3000, 8000, 7000, w) + leaf("dl-shop", 0) + leaf("dr-shop", 1);
    /* the phone on the station: a REAL iPhone (lib/iphone.js, created in finish()) propped on a little wooden stand */
    const ph = rect(PHX - 128, PHY + 150, 256, 22, "#9A6B43", 6) + rect(PHX - 112, PHY + 172, 18, 40, "#7A5234", 4) + rect(PHX + 94, PHY + 172, 18, 40, "#7A5234", 4)
      + `<path d="M${PHX - 36} ${PHY + 150} L${PHX - 12} ${PHY + 96} L${PHX + 12} ${PHY + 96} L${PHX + 36} ${PHY + 150}Z" fill="#3a3f4a"/>` + rect(PHX - 82, PHY + 138, 164, 14, "#3a3f4a", 5);
    const Lphone = svgAt(PHX - 140, PHY - 200, 280, 420, ph) + `<div id="spHost" style="position:absolute;left:${PHX - 195}px;top:${PHY - 422}px;width:390px;height:844px;transform:scale(${PHS});transform-origin:50% 50%"></div>`;
    /* the chair: BEHIND the client the back, seat, pole, base, footrest; IN FRONT only the cape + the two armrests (world2d v5) */
    const CO = CHX - 60;
    const chairBack = rect(CO - 60, 160, 240, 300, "#1E5A3C", 40) + rect(CO - 40, 180, 200, 40, "#26805A", 16)
      + rect(CO - 110, 440, 340, 70, "#26805A", 22) + rect(CO + 40, 505, 40, 100, "#8E979D") + `<ellipse cx="${CO + 60}" cy="614" rx="130" ry="16" fill="#5E676D"/>`
      + rect(CO - 30, 590, 180, 14, "#8E979D", 6) + rect(CO + 50, 576, 20, 16, "#8E979D");
    const chairFront = rect(CO - 130, 420, 40, 110, "#1E5A3C", 16) + rect(CO + 190, 420, 40, 110, "#1E5A3C", 16) + rect(CO - 136, 412, 52, 18, "#26805A", 9) + rect(CO + 184, 412, 52, 18, "#26805A", 9);
    /* the cape: one clean drape from the neck, no outlines (memory) */
    /* fix-1: he SITS: the upper body drops by SIT (the head now sits against the backrest), the cape hangs from the neck over the
       lap and stops at the seat front; his shins + shoes show below it, on the footrest */
    const capeSvg = `<g class="cape" transform="translate(${CO} 0)"><path d="M-8 ${356 + SIT} Q60 ${380 + SIT} 128 ${356 + SIT} L214 532 Q60 552 -94 532Z" fill="#F7F7F3"/><path d="M22 ${384 + SIT} Q8 470 -30 538 L-10 540 Q26 470 36 ${388 + SIT}Z M98 ${384 + SIT} Q112 470 150 538 L130 540 Q94 470 84 ${388 + SIT}Z" fill="#ECECE5"/><path d="M0 ${352 + SIT} Q60 ${376 + SIT} 120 ${352 + SIT} L120 ${368 + SIT} Q60 ${392 + SIT} 0 ${368 + SIT}Z" fill="#E8E8E0"/></g>`;
    const LchairB = svgAt(CO - 200, 100, 600, 600, chairBack);
    const Lchair = P2.el("emirC", LOOK.emirChair, CHX, GY) + svgAt(CO - 200, 300, 600, 400, capeSvg + chairFront);
    const Lleo = P2.el("leoS", LOOK.leo, LEOPX, GY) + P2.el("leoC", LOOK.leo, LEOCX, GY);
    let fg = rect(-1500, 440, 520, 50, "#9A6B43", 14) + rect(-1480, 490, 30, 130, "#6B4527") + rect(-1030, 490, 30, 130, "#6B4527") + rect(-1500, 300, 520, 60, "#7A5234", 14);
    fg += rect(1420, 420, 170, 200, "#B86A45", 14) + circ(1460, 380, 90, "#2E9147") + circ(1550, 340, 100, "#3DAA55") + circ(1490, 270, 80, "#2E9147");
    const Lfg = svgAt(-1600, -1000, 3400, 1700, fg);
    let nr = ""; for (const lx of [-1500, -600, 300, 1200]) nr += rect(lx - 3, -2200, 6, 1500, "#6b6b6b") + `<path d="M${lx - 110} -640 Q${lx - 110} -740 ${lx} -744 Q${lx + 110} -740 ${lx + 110} -640Z" fill="#1D3F6E"/><ellipse cx="${lx}" cy="-634" rx="54" ry="14" fill="#FFF3C4"/>`;
    const Lnear = svgAt(-1700, -2300, 3400, 1800, nr);
    return makeSet("shop", [
      { Z: 9000, html: Lout }, { Z: 2000, html: Lveil, of: (t) => (t < c.chair ? 0.82 : 0) },
      { Z: 1400, html: Lwall }, { Z: 1396, html: Lphone },
      { Z: 1302, html: LchairB }, { Z: 1301, html: Lleo }, { Z: 1300, html: Lchair, vf: (t) => t >= c.chair },
    ]);
  }

  /* ================= SPOT (Kemo's music video) =================  people plane Z 1000. fix-1: it reads as a SHOOT: the painted
     "KEMO" backdrop, a softbox (left) + an LED panel (right) on stands, the cinema camera on a tripod (front left, REC on, a little
     monitor) aimed at Kemo; Kemo front (shades, chain) performing; EMIR (same face, same navy hoodie, now the sharp fade) behind
     him on the right. Camera cam(0, 300, 380) → cam(12, 292, 440); layer positions are chosen for that framing. */
  const KMX = -74, KMY = 672, EFX = 175, EFY = 640;
  function spotSet() {
    let b = rect(-3000, -3000, 6000, 3500, "#2A2140") + `<path d="M-760 -3000 H760 V470 Q0 520 -760 470Z" fill="#3A2D58"/>` + rect(-3000, 500, 6000, 1600, "#1C1828");
    b += `<ellipse cx="0" cy="590" rx="820" ry="80" fill="#4A3A6E"/>`;
    for (let i = 0; i < 7; i++) b += rect(-700 + i * 210, -300, 110, 22, ["#E7C266", "#B8333B", "#F2EFE6"][i % 3], 11);   // tape strips on the backdrop
    b += txt(0, -46, 200, "#E7C266", "KEMO", 'letter-spacing="10" opacity=".9"') + rect(-250, -20, 500, 12, "#B8333B", 6);
    const back = svgAt(-3000, -3000, 6000, 5100, b);
    /* the softbox on a stand (left) + the LED panel on a stand (right): both aimed at the stage */
    let rig = rect(-334, 150, 10, 436, "#5E676D") + `<path d="M-329 586 L-400 630 M-329 586 L-258 630 M-329 586 L-329 636" stroke="#5E676D" stroke-width="8" stroke-linecap="round"/>`
      + `<path d="M-440 -60 L-214 -60 L-236 176 L-418 176Z" fill="#141414"/>` + rect(-424, -40, 194, 200, "#FBF8F0", 6) + rect(-424, -40, 194, 200, "rgba(0,0,0,.05)", 6);
    rig += rect(296, 150, 10, 436, "#5E676D") + `<path d="M301 586 L230 630 M301 586 L372 630 M301 586 L301 636" stroke="#5E676D" stroke-width="8" stroke-linecap="round"/>`
      + rect(206, 2, 190, 156, "#141414", 8) + rect(218, 14, 166, 132, "#FFE6B0", 4) + rect(290, 156, 22, 16, "#3a3f4a", 3);
    const rigL = svgAt(-500, -100, 1000, 800, rig);
    /* the cinema camera on its tripod, front left, the lens toward Kemo; REC dot; a small monitor on top */
    const cx = -200;
    let cm = `<path d="M${cx} 440 L${cx - 90} 760 M${cx} 440 L${cx + 80} 760 M${cx} 440 L${cx - 6} 760" stroke="#2B2B33" stroke-width="12" stroke-linecap="round"/>` + rect(cx - 26, 426, 52, 22, "#3a3f4a", 6)
      + rect(cx - 70, 362, 130, 70, "#2B2B33", 12) + rect(cx + 56, 372, 40, 50, "#3a3f4a", 8) + circ(cx + 104, 397, 26, "#141414") + circ(cx + 104, 397, 13, "#5A4A8A")
      + rect(cx - 52, 326, 64, 40, "#141414", 5) + rect(cx - 48, 330, 56, 32, "#4A3A6E", 3) + circ(cx - 52, 388, 6, "#E04848") + txt(cx - 24, 416, 13, "#F2EFE6", "REC");
    const camL = svgAt(cx - 140, 300, 300, 500, cm);
    return makeSet("spot", [
      { Z: 1300, html: back }, { Z: 1220, html: rigL }, { Z: 1180, html: P2.el("emirF", LOOK.emirFade, EFX, EFY) },
      { Z: 1000, html: P2.el("kemo", LOOK.kemo, KMX, KMY) }, { Z: 840, html: camL },
    ]);
  }

  /* ================= talking / blinking from the words (world2d.js) ================= */
  const WORDS = {};
  for (const [id, L] of Object.entries(LINES)) {
    const w = []; let a = -1;
    for (let i = 0; i <= L.text.length; i++) { const ch = L.text[i] || " ";
      if (/[\s,.!?]/.test(ch)) { if (a >= 0) { w.push([L.times[a], (L.times[i - 1] ?? L.times[a]) + 0.07]); a = -1; } } else if (a < 0) a = i; }
    WORDS[id] = w;
  }
  const talk = (id, t) => { for (const [a, b] of WORDS[id] || []) if (t >= a - 0.02 && t <= b) return 0.35 + 0.65 * Math.abs(Math.sin((t - a) * Math.PI * 7.5)); return 0; };
  const talkAny = (ids, t) => Math.max(0, ...ids.map((id) => talk(id, t)));
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);

  /* ================= the phone windows (lib/film.js shows #rig over the world in these; the world goes soft behind) ================= */
  const PV = { inA: c.turnPhone + 0.9, outA: c.badge + 1.1 };   // Leo's inbox over Emir's shoulder
  const POV = [[c.storyIn, c.wounded], [c.dm, c.faceN], [c.kemo, c.faceK], [c.others, c.face9], [c.back, c.face10], [c.phoneBack, c.shop], [PV.inA, PV.outA]];
  const inPOV = (t) => POV.some(([a, b]) => t >= a && t < b);

  function stageAt(t) {
    if (t < c.shop) return "room";
    if (t < c.spot) return "shop";
    return "spot";
  }

  /* ================= posing ================= */
  const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}`;
  function poseRoom(set, t) {
    const el = set.el;
    /* the clock: 02:47 → 03:12 (the minute hand sweeps on clock312) */
    /* fix-1: the TIME JUMP. 02:47 → 03:12 (an earlier night); on Tarik's whip the clock spins forward in one smooth spin to 21:40
       (tonight), then creeps to 21:47 by the booking. (An analog dial: 21:40 = 9:40 on the face.) */
    const qio = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    let m;
    if (t < c.jump0) m = 2 * 60 + 47 + 25 * E(c.clock312, c.clock312 + 0.3, t, eo) + t / 60;
    else if (t < c.jump1) m = lerp(3 * 60 + 12 + c.jump0 / 60, 9 * 60 + 40, E(c.jump0, c.jump1, t, qio));
    else m = 9 * 60 + 40 + 7 * clamp((t - c.jump1) / (c.done - c.jump1));
    setClock(el, "rck", RCLK.x, RCLK.y, m);
    /* Emir: sitting up on the bed, the phone in both hands (armsPhone), the light on his face */
    const hood = t >= c.clock312 - 0.05 && t < c.door + 0.1;
    const sulk = t < c.wounded ? "sad" : "sad";
    let st = { y: 0, phone: 1, hood, mood: sulk, head: 5 + 2 * Math.sin(t * 1.4), lookY: 6, look: 0, blink: blink(t, 0.7), bob: 1.5 * Math.sin(t * 1.8) };
    if (t >= c.wounded && t < c.dm) Object.assign(st, { mood: "sad", head: -4 + 3 * Math.sin((t - c.wounded) * 5) * (1 - sm(c.wounded, c.wounded + 0.8, t)), lookY: 2, look: -3 });
    if (t >= c.faceN && t < c.clock312) Object.assign(st, { mood: "angry", head: -3 + 5 * Math.sin((t - c.faceN) * 6) * (1 - sm(c.faceN, c.faceN + 0.8, t)), look: -2, lookY: 4 });   // "nijednu odgovorio"
    if (t >= c.clock312 && t < c.door) Object.assign(st, { mood: "sad", head: 9, headY: 6, lookY: 7, talk: talk("v04", t) });   // he talks into the phone (his own voice message)
    if (t >= c.door && t < c.kemo) { const lk = E(c.door + 0.05, c.door + 0.3, t, eo); Object.assign(st, { mood: t < c.door + 0.5 ? "surprised" : "flat", head: lerp(5, -6, lk), look: 8 * lk, lookY: lerp(6, -2, lk) }); }
    /* fix-1: "Keminom spotu": he looks up from the phone, shocked (tomorrow, with THIS hair) */
    if (t >= c.faceK && t < c.others) { const j = E(c.faceK, c.faceK + 0.22, t, eo); Object.assign(st, { mood: "shock", head: lerp(5, -6, j) + 3 * Math.sin((t - c.faceK) * 16) * (1 - sm(c.faceK, c.faceK + 0.6, t)), headY: -5 * j, look: 0, lookY: lerp(6, -4, j) }); }
    /* "Od kad to stoji?": stunned (fix-1: no smile before the line) */
    if (t >= c.face9 && t < c.back) Object.assign(st, { mood: "shock", head: -5, look: 7, lookY: -3, talk: talk("v09", t), phone: 0, armL: 0, armR: 0 });
    /* fix-1: the burn ("tekst ko uslove korištenja"): Emir sheepish in the two-shot, takes the phone back halfway */
    const hand10 = (c.face10 + c.phoneBack) / 2;
    if (t >= c.face10 && t < c.phoneBack) Object.assign(st, { mood: "sad", head: -7 + 1.5 * Math.sin(t * 2), look: t < hand10 ? 6 : 0, lookY: t < hand10 ? -2 : 7, blink: blink(t, 0.4) });
    if (t >= c.grab && t < hand10) st.phone = 0;   // Tarik has the phone now
    P2.pose(byId("emirR"), st);
    const pl = el.querySelector(".plite"); pl.setAttribute("opacity", 0);
    /* the door opens (Tarik's hand on it), he stands in the doorway, then steps in */
    const open = E(c.door, c.door + 0.28, t, eo), dr = byId("rdoor");
    const tr = `scaleX(${(1 - 0.86 * open).toFixed(3)}) skewY(${(6 * open).toFixed(2)}deg)`;
    if (dr.__tr !== tr) { dr.style.transform = tr; dr.__tr = tr; }
    const stepIn = E(c.door + 0.45, c.door + 1.05, t), wk = stepIn > 0 && stepIn < 1;
    P2.pose(byId("tarikR"), { x: lerp(0, -40, stepIn), y: lerp(0, 40, stepIn), s: lerp(1.32, 1.46, stepIn), legL: wk ? 14 * Math.sin(t * 13) : 0, legR: wk ? -14 * Math.sin(t * 13) : 0, bob: wk ? 4 * Math.abs(Math.sin(t * 13)) : 1.2 * Math.sin(t * 2),
      armL: t < c.door + 0.35 ? 70 * (1 - open) + 30 : 0, mood: "flat", look: -6, lookY: 3, head: -3 + 1.5 * Math.sin(t * 1.6), blink: blink(t, 1.3), talk: talkAny(["v05", "v08", "v10"], t) });
  }
  function poseShop(set, t) {
    const el = set.el, morn = t >= c.chair;
    el.querySelectorAll(".polest").forEach((g) => g.setAttribute("transform", `translate(0 ${((t * 60) % 80).toFixed(1)})`));
    const m = morn ? 8 * 60 + 30 + (t - c.chair) / 60 : 21 * 60 + 47 + (t - c.shop) / 60;
    setClock(el, "ch", MIR + 330, -250, m);
    el.querySelectorAll(".ch-m").forEach((g) => g.setAttribute("transform", `rotate(${((m % 60) * 6).toFixed(1)} ${MIR + 330} -250)`));
    el.querySelectorAll(".ch-h").forEach((g) => g.setAttribute("transform", `rotate(${(((m / 60) % 12) * 30).toFixed(1)} ${MIR + 330} -250)`));
    const dl = byId("dl-shop"); dl.querySelector(".dsZ").setAttribute("opacity", morn ? 0 : 1); dl.querySelector(".dsO").setAttribute("opacity", morn ? 1 : 0);
    /* closing time: Leo by the station, the push wakes the phone, he glances, smiles ("Eto ga.") */
    const gl = sm(c.push + 0.15, c.push + 0.4, t);
    P2.pose(byId("leoS"), { on: !morn, armL: -8, armR: 8, mood: t > c.push + 0.35 ? (t > c.bub12a ? "grin" : "smirk") : "flat", look: -7 * gl, lookY: 3 * gl, head: -6 * gl + 1.5 * Math.sin(t * 1.5), blink: blink(t, 1.7), bob: 1.5 * Math.sin(t * 2), talk: talk("v12", t) });
    /* morning: Emir in the chair; Leo beside it (never behind it) with the comb, then holding his phone out to Emir */
    const lp = t >= c.turnPhone - 0.1;
    const shock = t >= c.badge && t < PV.outA + 2;
    P2.pose(byId("emirC"), { on: morn, y: 6, sit: SIT, head: shock ? 3 * Math.sin((t - c.badge) * 9) * (1 - sm(c.badge, c.badge + 0.6, t)) : 2 * Math.sin(t * 1.3), mood: shock ? "shock" : t < c.turnPhone ? "angry" : "flat", blink: blink(t, 3), look: -6, lookY: lp ? 2 : 0, talk: talk("v13", t) });
    P2.pose(byId("leoC"), { on: morn, phone: lp ? 1 : 0, armR: lp ? 0 : -20, armL: lp ? 0 : 6, mood: t < c.turnPhone ? "smile" : "smirk", look: 7, lookY: 0, blink: blink(t, 1.7), head: 3 + 1.5 * Math.sin(t * 1.2), lean: 3, bob: 1.5 * Math.sin(t * 2), talk: talk("v14", t) });
    /* the station phone: dark until the push; on the push the lock screen wakes + the shared banner slides in */
    /* fix-1: the morning: the station phone is dark (never 21:47 at 08:30), and gone once Leo holds it */
    if (SP) { const hv = morn && t >= c.turnPhone - 0.1 ? "0" : "1"; if (SP.host.__v !== hv) { SP.host.style.opacity = hv; SP.host.__v = hv; } }
    if (SP) { const on = t >= c.push && !morn, bk = E(c.push, c.push + 0.45, t, (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2));
      const o = t >= c.shop && !morn ? "0" : "1"; if (SP.off.__o !== o) { SP.off.style.opacity = o; SP.off.__o = o; }
      const tr = `translateY(${(-90 * (1 - bk)).toFixed(2)}px) scale(${(0.96 + 0.04 * clamp(bk)).toFixed(3)})`, op = on ? clamp((t - c.push) / 0.12).toFixed(2) : "0";
      if (SP.pn.__tr !== tr) { SP.pn.style.transform = tr; SP.pn.__tr = tr; } if (SP.pn.__o !== op) { SP.pn.style.opacity = op; SP.pn.__o = op; } }
  }
  function poseSpot(set, t) {
    /* Kemo performs on the beat; on "opet" he slows, TURNS back over his shoulder to Emir's fade (head + eyes + lean toward him),
       then grins at the lens again; Emir (behind, right) nods on the beat and grins when Kemo looks */
    const beat = 60 / 92, ph = (t - c.spot) / beat * Math.PI * 2, gl = sm(c.glance - 0.05, c.glance + 0.2, t) * (1 - sm(c.glance + 1.3, c.glance + 1.6, t)), slow = 1 - 0.7 * gl;
    P2.pose(byId("kemo"), { s: 1.22, bob: 7 * slow * Math.abs(Math.sin(ph / 2)), lean: 4 * slow * Math.sin(ph / 2) + 7 * gl, armR: -140 + 18 * slow * Math.sin(ph), armL: 12 + 8 * slow * Math.abs(Math.sin(ph / 2 + 1)), head: lerp(4 * Math.sin(ph / 2), 14, gl), headX: 8 * gl,
      look: lerp(0, 11, gl), lookY: lerp(0, 2, gl), mood: gl > 0.5 ? "surprised" : "grin", blink: 0, legL: 6 * slow * Math.sin(ph / 2), legR: -6 * slow * Math.sin(ph / 2) });
    P2.pose(byId("emirF"), { s: 1.22, mood: t > c.glance + 0.15 ? "grin" : "smile", look: -6, lookY: 1, head: -3 * gl + 3 * Math.sin(ph / 2), bob: 3 * Math.abs(Math.sin(ph / 2)), blink: blink(t, 0.9), armL: 10, armR: -10 });
  }

  /* ================= the camera (world2d.js) ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const WHIP = 0.16;
  function whipIn(C0, t, t0, dir = 1, dist = 900) { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); }
  function whipOut(C0, t, t1, dir = 1, dist = 900) { const k = clamp((t - (t1 - WHIP)) / WHIP); if (k <= 0) return C0; return Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); }
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.4) return C0; const j = 1 - (t - t0) / 0.4; return Object.assign({}, C0, { y: C0.y + 12 * a * j * Math.sin((t - t0) * 50), r: C0.r + 0.7 * a * j * Math.sin((t - t0) * 40) }); };

  const RC = {
    wide0: cam(0, 250, 560), wide1: cam(-30, 250, 660),           // frame 0: Emir on the bed, the clock, the headline above
    pov: cam(170, 120, 330),                                       // behind the phone: the door wall, soft
    face: cam(-40, 270, 700), face2: cam(-38, 266, 740),            // close on Emir
    faceN: cam(-40, 250, 770), faceC: cam(-40, 236, 770),            // fix-1 punch-ins: "nijednu odgovorio" · "Keminom spotu"
    clock2: cam(-60, 170, 640),                                     // 03:12: the poster + the clock + Emir with the hood up (no empty wall)
    door: cam(80, 150, 380), door2: cam(88, 156, 415),              // the clock (spinning to 21:40) + Emir + the door (Tarik enters)
    two: cam(110, 250, 480), two2: cam(104, 246, 515),              // fix-1: Tarik deadpan + Emir sheepish
  };
  const SC = {
    phone0: cam(PHX, PHY, 1130), phone: cam(PHX, PHY - 51, 1250), leo: cam(-540, 300, 840),   // fix-1: a gentle push-in on the banner       // the push close on the station phone → Leo + the phone
    chair: cam(-870, 120, 700), chair2: cam(-880, 116, 735),        // 08:30: Emir in the chair, Leo beside, the clock
    leoPh: cam(-1100, 260, 860), leoFace: cam(-1148, 420, 930), two: cam(-1060, 300, 820),
  };
  function shot(t, st) {
    let C0;
    if (st === "room") {
      /* frame 0 already moves: a push-in that starts at full speed (ease-out), never a static first second */
      if (t < c.storyIn) return drift(mixC(RC.wide0, RC.wide1, E(0, c.storyIn + 0.4, t, (x) => 1 - (1 - x) * (1 - x))), t, 0.4);
      if (inPOV(t)) return t >= c.phoneBack ? whipOut(drift(RC.pov, t, 0.5), t, c.shop + 0.08, 1, 700) : drift(RC.pov, t, 0.5);
      if (t < c.dm) return drift(mixC(RC.face, RC.face2, sm(c.wounded, c.dm, t)), t, 0.3);
      if (t < c.clock312) return drift(mixC(RC.face2, RC.faceN, E(c.faceN, c.faceN + 0.3, t, eo)), t, 0.3);
      if (t < c.door) { C0 = mixC(RC.faceN, RC.clock2, E(c.clock312, c.clock312 + 0.5, t)); C0.z += 30 * sm(c.clock312 + 0.5, c.door, t); return drift(C0, t, 0.3); }
      if (t < c.kemo) { C0 = whipIn(mixC(RC.door, RC.door2, sm(c.door, c.kemo, t)), t, c.door, 1, 500); return drift(C0, t, 0.3); }
      if (t < c.others) return drift(mixC(RC.face, RC.faceC, E(c.faceK, c.faceK + 0.3, t, eo)), t, 0.3);
      if (t < c.back) return drift(mixC(RC.face, RC.face2, sm(c.face9, c.back, t)), t, 0.3);
      return drift(mixC(RC.two, RC.two2, sm(c.face10, c.phoneBack, t)), t, 0.3);
    }
    if (st === "shop") {
      if (t < c.chair) {
        const P0 = mixC(SC.phone0, SC.phone, E(c.shop, c.leoMove, t, (x) => Math.sin(x * Math.PI / 2)));
        C0 = whipIn(mixC(P0, SC.leo, E(c.leoMove, c.leoMove + 0.28, t)), t, c.shop + 0.02, 1, 90);
        return whipOut(drift(C0, t, 0.3), t, c.chair + 0.08, -1, 600);
      }
      if (t < c.turnPhone) return whipIn(drift(mixC(SC.chair, SC.chair2, sm(c.chair, c.turnPhone, t)), t, 0.3), t, c.chair + 0.04, -1, 600);
      if (t < PV.inA) return drift(mixC(SC.chair2, SC.leoPh, E(c.turnPhone, c.turnPhone + 0.6, t)), t, 0.3);
      if (t < PV.outA) return drift(SC.leoFace, t, 0.4);
      C0 = mixC(SC.leoFace, SC.two, E(PV.outA - 0.05, PV.outA + 0.5, t));
      return whipOut(drift(C0, t, 0.3), t, c.spot + 0.08, 1, 700);
    }
    C0 = mixC(cam(0, 300, 380), cam(12, 292, 440), E(c.spot, c.filmEnd, t, (x) => Math.sin(x * Math.PI / 2)));
    return whipIn(drift(C0, t, 0.4), t, c.spot + 0.04, 1, 260);
  }

  /* ================= one frame (world2d.js) ================= */
  let lastBlur = -1, lastCam = null, T_NOW = 0;
  function applySet(set, C0, alpha) {
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }
    const a = alpha.toFixed(3);
    if (set.alpha !== a) { set.el.style.opacity = a; set.alpha = a; }
    const rt = `rotate(${C0.r.toFixed(3)}deg)`;
    if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      if (L.of) { const o = clamp(L.of(T_NOW)), os = o.toFixed(3); if (L.op !== os) { L.el.style.opacity = os; L.op = os; } if (o < 0.002) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; } }
      if (L.vf && !L.vf(T_NOW)) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      const Zl = L.zf ? L.zf(T_NOW) : L.Z, dz = Zl - C0.z;
      if (dz < 60) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      if (L.on !== true) { L.el.style.display = "block"; L.on = true; }
      const k = 1000 / dz, tx = 540 + (C0.sx || 0) - k * C0.x, ty = 960 + C0.sy - k * C0.y;
      const tr = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
  }
  function hideSet(set) { if (set.vis) { set.el.style.display = "none"; set.vis = false; } }
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60); T_NOW = t;
    const st = stageAt(t), C0 = shot(t, st);
    for (const s of Object.values(SETS)) {
      if (s.name !== st) { hideSet(s); continue; }
      applySet(s, C0, 1);
      if (s.name === "room") poseRoom(s, t);
      if (s.name === "shop") poseShop(s, t);
      if (s.name === "spot") poseSpot(s, t);
    }
    bubbleAt(t, st, C0);
    const tp = Math.max(0, t - 1 / 30), p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(tp, stageAt(tp));
    const ZF = { room: 1000, shop: 1350, spot: 1000 }[st] || 1000;
    const k = 1000 / Math.max(120, ZF - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y + (p.sy - C0.sy) / k) * k;
    const same = stageAt(tp) === st && inPOV(tp) === inPOV(t);
    const bx = same && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = same && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= the SPEECH BUBBLES (in-scene dialogue only; the narrator's VO gets none) =================
     white matte, a dark outline, a tail at the talker's mouth, PJS 800; pops in (0.12 s from the tail tip), gone when the line ends;
     screen-space, clamped into the safe zones (top ≥ 220, off the right button column). anchor: a person (layer Z, box x, feet y,
     scale, set) or a fixed screen point (the talker is off the edge of a phone shot) */
  /* the tail tip sits at the SIDE of the talker's face (mouth height), so the tail never crosses the face; side +1 = right */
  const mouth = (Zl, x, feet, s, side = 1) => (C0) => { const [tx, ty] = projP(Zl, x + side * 70 * s, feet - (432 - 128) * s, C0), [, hy] = projP(Zl, x, feet - (432 - 10) * s, C0); return [tx, ty, hy, side]; };
  const BUBS = [
    { a: c.bub5a, b: Math.min(c.bub5b, c.kemo), lines: ["Brate, to je frizer,", "nije Amina."], st: "room", at: (C0, t) => mouth(1008, TKX - 40 * E(c.door + 0.45, c.door + 1.05, t), RG + 40 * E(c.door + 0.45, c.door + 1.05, t), lerp(1.32, 1.46, E(c.door + 0.45, c.door + 1.05, t)), -1)(C0) },
    { a: c.bub8a, b: Math.min(c.bub8b, c.face9), lines: ["Daj to. Čitaj ovo."], st: "room", screen: [120, 700] },
    { a: Math.max(c.bub9a, c.face9), b: Math.min(c.bub9b, c.back), lines: ["Od kad to stoji?"], st: "room", at: (C0) => mouth(1000, EMX, EMF, 1, 1)(C0) },
    { a: Math.max(c.bub10a, c.back), b: c.face10, lines: ["Od oktobra. Ti preskačeš", "tekst ko uslove", "korištenja."], st: "room", screen: [110, 760] },
    { a: c.face10, b: Math.min(c.bub10b, c.phoneBack), noPop: true, lines: ["Od oktobra. Ti preskačeš", "tekst ko uslove", "korištenja."], st: "room", at: (C0) => mouth(1008, TKX - 40, RG + 40, 1.46, -1)(C0) },
    { a: c.bub12a, b: c.bub12b, lines: ["Eto ga."], st: "shop", at: (C0) => mouth(1301, LEOPX, GY, 1, -1)(C0) },
    { a: c.bub13a, b: c.bub13b, lines: ["Tri sedmice, Leo."], st: "shop", at: (C0) => mouth(1300, CHX, GY + 6, 1, 1)(C0) },
    { a: c.bub14a, b: c.bub14m, lines: ["Nisam te ja ostavio,", "brate."], st: "shop", at: (C0) => mouth(1301, LEOCX, GY, 1, 1)(C0) },
    { a: c.bub14m, b: c.bub14b, lines: ["Imaš još 400 ljudi", "ispred sebe u inboxu."], st: "shop", at: (C0) => mouth(1301, LEOCX, GY, 1, 1)(C0) },
  ];
  const BF = 50, BLH = 60, BPX = 34, BPY = 20, NL = 3;
  function bubbleBuild() {
    const h = byId("bub"); if (!h) return;
    h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`
      + Array.from({ length: NL }, (_, i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) B.w = Math.max(...B.lines.map((ln) => { const e = byId("bubT0"); e.textContent = ln; return e.getComputedTextLength(); }));
    byId("bubT0").textContent = "";
  }
  const projP = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = (C0.sx || 0) + k * (wx - C0.x), dy = C0.sy + k * (wy - C0.y), r = C0.r * Math.PI / 180;
    return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r), k]; };
  let bubLast = "";
  function bubbleAt(t, st, C0) {
    const g = byId("bubG"); if (!g) return;
    const B = BUBS.find((q) => q.st === st && t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { g.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const n = B.lines.length, W = B.w + 2 * BPX, H = n * BLH + 2 * BPY - 6;
    let tx, ty, top, bot;
    if (B.screen) { [tx, ty] = B.screen; top = 250; bot = top + H; }
    let side = 1;
    if (!B.screen) { let hy; [tx, ty, hy, side] = B.at(C0, t); bot = Math.min(hy + 20, ty - 110); top = bot - H; if (top < 230) { top = 230; bot = top + H; } }
    const rMax = bot > 650 ? 868 : 1010;
    const cx = clamp(B.screen ? tx + 0.32 * W : tx + side * (0.5 * W - 60), 70 + W / 2, rMax - W / 2);
    const L = cx - W / 2, R = cx + W / 2, Tt = top, Bm = bot, r = 30;
    const bx = clamp(tx + (B.screen ? 40 : side * 30), L + r + 30, R - r - 30), hw = 22;
    const d = `M${f1(L + r)} ${f1(Tt)} H${f1(R - r)} Q${f1(R)} ${f1(Tt)} ${f1(R)} ${f1(Tt + r)} V${f1(Bm - r)} Q${f1(R)} ${f1(Bm)} ${f1(R - r)} ${f1(Bm)} H${f1(bx + hw)} L${f1(tx)} ${f1(ty)} L${f1(bx - hw)} ${f1(Bm)} H${f1(L + r)} Q${f1(L)} ${f1(Bm)} ${f1(L)} ${f1(Bm - r)} V${f1(Tt + r)} Q${f1(L)} ${f1(Tt)} ${f1(L + r)} ${f1(Tt)}Z`;
    const sc = B.noPop ? 1 : backOut(clamp((t - B.a) / 0.12));
    const key = d + sc.toFixed(3) + B.lines[0];
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    B.lines.concat(["", "", ""]).slice(0, NL).forEach((ln, i) => { const e = byId(`bubT${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", f1(cx)); e.setAttribute("y", f1(Tt + BPY + BF * 0.86 + i * BLH)); });
    g.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`);
    g.setAttribute("opacity", 1);
  }

  /* ================= Leo's station phone: the real iPhone + the real lock screen + the shared Chairo banner (lib/notif.js) ================= */
  let SP = null;
  function stationPhone() {
    const hst = byId("spHost"); if (!hst || !window.IPhone) return null;
    const ph = IPhone.create(hst, { id: "sph", carrier: "BH Mobile", battery: 64, glare: false });
    const ico = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
    ChairoNotif.inject();
    const P = Z.push;
    ph.content.innerHTML = `<div class="lock"><div class="wall"></div><div class="ld">${P.lockDate}</div><div class="lt"><span style="visibility:visible">${P.lockTime}</span></div>
      ${ChairoNotif.html({ id: "sp-pn", title: P.title, body: P.body, top: 236 })}
      <div class="sc l">${ico('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>')}</div>
      <div class="sc r">${ico('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>')}</div></div>
      <div class="sp-off" style="position:absolute;inset:0;background:#050506;z-index:44"></div>`;
    const pn = byId("sp-pn"); pn.style.opacity = "0";
    return { pn, off: hst.querySelector(".sp-off"), host: hst };
  }

  function build() {
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    roomSet(); shopSet(); spotSet();
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }
  function finish() {
    SP = stationPhone();
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World = { build, renderAt, finish, SETS, LOOK, POV, PV, inPOV, stageAt };
  build();
})();
