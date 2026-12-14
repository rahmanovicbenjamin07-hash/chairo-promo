/* lib/world2d.js — "Mama slijeće u dva" (mama-iz-malmoa) v1: ja-sam-prvi's drawn 2.5D multiplane world (engine, helpers, the
   figure language of lib/people2d.js) with new sets for this story: FLAT (Haris + the forehead video call), CALLS (split panels:
   Haris on speaker over three barbers), SHOP (Brko Barber: Kenan, the chair, his phone with the 03:12 push, the thought bubbles),
   AIRPORT (arrivals: the green-beep scan, Mama's phone with the real Chairo app, the forehead selfie).
   Seek-safe: renderAt(t) is a pure function of t; driven by a proxy tween on the one main GSAP timeline (and hf-seek). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const f1 = (v) => Math.round(v * 10) / 10;
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const S = P2.SKIN;

  /* ================= colour: day → dusk → night (one drawing, three palettes) ================= */
  let NK = 0, SETN = "";   // the night amount of the set being drawn (0 day, .5 dusk, 1 night)
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const toHex = (a) => "#" + a.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
  const C = (h) => h;   // the drawing is in day colours; recol() maps a whole dusk/night layer at once (lit colours are rgb() and skip it)
  const night = (h) => { if (!NK || h[0] !== "#" || h.length !== 7) return h; const [r, g, b] = hex(h), k = NK;
    return toHex([r * (1 - 0.5 * k) + 22 * k + 18 * Math.max(0, 0.6 - Math.abs(k - 0.5)) , g * (1 - 0.46 * k) + 26 * k, b * (1 - 0.26 * k) + 48 * k]); };
  const rgb = (h) => { const [r, g, b] = hex(h); return `rgb(${r},${g},${b})`; };
  const LIT = (day, nt) => (NK >= 0.45 ? (nt[0] === "#" ? rgb(nt) : nt) : day);   // lit windows, bulbs, glows: switched on at dusk
  const recol = (html) => (NK ? html.replace(/#[0-9A-Fa-f]{6}\b/g, (m) => night(m)) : html);

  /* ================= drawing helpers (ref px) ================= */
  /* v3: the shop floor: a warm oak HERRINGBONE (matte, flat; one path per tone), a dark skirting on top; replaces the checkerboard */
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
  /* a snow cap along the top of a box (deterministic bumps) */
  const snowCap = (x, y, w, th = 16, col = "#F7F9FB") => { let d = `M${x - 4} ${y + 4}`; const n = Math.max(2, Math.round(w / 46));
    for (let i = 0; i <= n; i++) { const xx = x - 4 + (w + 8) * i / n; d += ` Q${f1(xx - (w + 8) / n / 2)} ${f1(y - th - ((i * 7) % 3) * 3)} ${f1(xx)} ${f1(y - th * 0.55)}`; }
    d += ` L${x + w + 4} ${y + 4} Z`; return `<path d="${d}" fill="${col}"/><path d="M${x - 4} ${y + 4} H${x + w + 4}" stroke="#DCE3EA" stroke-width="3"/>`; };
  const mound = (x, y, w, h, col = "#F4F6F8", sh = "#DCE3EA") => `<path d="M${x} ${y} Q${x + w * 0.15} ${y - h} ${x + w * 0.4} ${y - h * 0.8} Q${x + w * 0.62} ${y - h * 1.15} ${x + w * 0.82} ${y - h * 0.7} Q${x + w * 0.95} ${y - h * 0.5} ${x + w} ${y}Z" fill="${col}"/><path d="M${x + w * 0.5} ${y} Q${x + w * 0.75} ${y - h * 0.55} ${x + w} ${y}Z" fill="${sh}"/>`;

  /* ================= layer + set machinery ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div");
    el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) {
      const d = document.createElement("div");
      if (ly.snow) { d.className = "snow"; d.style.backgroundImage = SNOWTILE[ly.snow]; L.push({ el: d, Z: ly.Z, snow: ly.snow, size: [0, 220, 340, 520, 700][ly.snow], v: [0, 70, 150, 300, 520][ly.snow], of: ly.of }); }
      else { d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z, zf: ly.zf, vf: ly.vf, of: ly.of }); }
      if (ly.id) d.id = ly.id;
      el.appendChild(d);
    }
    host().appendChild(el);
    SETS[name] = { name, el, L, alpha: -1, vis: null };
    return SETS[name];
  }
  /* the snow tiles: 3 depth layers (far: small + slow; near: big + fast) + a 4th, dense and big, for the snow whip at the turn */
  const SNOWTILE = [null];
  for (const [n, sz, r0, r1, op] of [[22, 220, 2, 3.5, 0.85], [16, 340, 4, 6.5, 0.92], [9, 520, 8, 13, 0.95], [26, 700, 12, 26, 0.97]]) {
    let b = ""; for (let i = 0; i < n; i++) b += `<circle cx="${(rnd() * sz).toFixed(1)}" cy="${(rnd() * sz).toFixed(1)}" r="${(r0 + rnd() * (r1 - r0)).toFixed(1)}" fill="#F8FAFC" fill-opacity="${op}"/>`;
    SNOWTILE.push(`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}">${b}</svg>`)}")`);
  }

  /* ================= the cast ================= */
  const GY = 600;
  const LOOK = {
    harisWild: { shirt: "#C9952E", top: "tee", acc2: "#A87A22", hair: "wild", hairC: "#2a1a12", beard: "wild", beardC: "#2a1a12", skin: S.b, pants: "#2B3A55", browC: "#2a1a12" },
    harisFade: { shirt: "#C9952E", top: "tee", acc2: "#A87A22", hair: "fade", hairC: "#2a1a12", beard: true, beardC: "#2a1a12", skin: S.b, pants: "#2B3A55", browC: "#2a1a12" },
    /* Kenan: the established portrait (lib/screens.js LOOKS.kenan): dark buzz + full beard, a dark green-grey shirt; a black apron */
    kenan: { shirt: "#2F3B36", top: "shirt", hair: "buzz", hairC: "#3A2A20", beard: true, beardC: "#3A2A20", skin: S.b, pants: "#2B2B33", browC: "#3A2A20", apron: "#1d1d1d", clipper: true },
    mama: { shirt: "#9E3B3F", top: "coat", acc2: "#E9E4D8", headscarf: "#5B4A8A", scarfDot: "#E7C266", skin: S.a, pants: "#3a3f4a", browC: "#6b625a", boot: "#3a2a20" },
    b1: { shirt: "#1b1b1b", top: "tee", hair: "side", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#2B2B33", browC: "#1b1512", clipper: true },
    b2: { shirt: "#7A2E35", top: "shirt", hair: "short", hairC: "#4a3020", stache: "#4a3020", skin: S.a, pants: "#2B2B33", browC: "#4a3020", apron: "#2B3A55", clipper: true },
    c1: { shirt: "#3F6FB0", hair: "curly", hairC: "#4a3020", skin: S.a, pants: "#2B3A55" },
    c2: { shirt: "#2E7A78", hair: "long", hairC: "#1b1512", skin: S.c, pants: "#2B3A55" },
    p0: { shirt: "#6B7280", top: "coat", hair: "short", hairC: "#2a1d15", skin: S.c, pants: "#3a3f4a" },
    p1: { shirt: "#C2453F", top: "puffer", hair: "lady", hairC: "#6b4a2c", skin: S.a, pants: "#2B3A55" },
    p2: { shirt: "#2F5E46", top: "coat", hair: "bald", hairC: "#9a948c", stache: "#9a948c", skin: S.b, pants: "#4a3c2e" },
  };
  /* a neck duster for Kenan's sweep (lives in his right arm group, swapped with the trimmer) */
  const kenanSvg = (id) => P2.svg(id, LOOK.kenan).replace('<g class="clip">',
    `<g class="dust" opacity="0"><rect x="129" y="290" width="12" height="34" rx="5" fill="#7A5234"/><path d="M124 322 Q135 318 146 322 L150 362 Q135 370 120 362Z" fill="#E9E1D0"/><path d="M128 330 V360 M135 328 V364 M142 330 V360" stroke="#CFC4AE" stroke-width="2.5"/></g><g class="clip">`);
  const fig = (id, svg, x, y) => `<div class="pp" id="${id}" style="left:${x - 80}px;top:${y - 432}px">${P2.wrap(svg)}</div>`;
  const byId = (id) => document.getElementById(id);
  const setAttr = (el, k, v) => { if (el && el["__" + k] !== v) { el.setAttribute(k, v); el["__" + k] = v; } };
  const setSt = (el, k, v) => { if (el && el["__s" + k] !== v) { el.style[k] = v; el["__s" + k] = v; } };

  /* ================= shared props ================= */
  /* ja-sam-prvi's barber chair: BEHIND the client the back, seat, pole, base; IN FRONT only the cape (one clean drape, no outline) + armrests */
  const chairBack = (CO, col = "#1E5A3C", lit = "#26805A") => rect(CO - 60, 160, 240, 300, col, 40) + rect(CO - 40, 180, 200, 40, lit, 16)
    + rect(CO - 110, 440, 340, 70, lit, 22) + rect(CO + 40, 505, 40, 100, "#8E979D") + `<ellipse cx="${CO + 60}" cy="614" rx="130" ry="16" fill="#5E676D"/>`
    + rect(CO - 30, 590, 180, 14, "#8E979D", 6) + rect(CO + 50, 576, 20, 16, "#8E979D");
  const chairFront = (CO, col = "#1E5A3C", lit = "#26805A") => rect(CO - 130, 420, 40, 110, col, 16) + rect(CO + 190, 420, 40, 110, col, 16) + rect(CO - 136, 412, 52, 18, lit, 9) + rect(CO + 184, 412, 52, 18, lit, 9);
  const cape = (CO, col = "#F7F7F3", fold = "#ECECE5") => `<g transform="translate(${CO} 0)"><path d="M-14 356 Q60 380 134 356 L196 560 Q60 584 -76 560Z" fill="${col}"/><path d="M20 380 Q10 470 -20 566 L0 568 Q30 470 34 384Z M100 380 Q110 470 140 566 L120 568 Q90 470 86 384Z" fill="${fold}"/></g>`;
  /* a rolling suitcase with a country sticker (S = Sweden) */
  const suitcase = (x, y, col = "#3F6FB0") => rect(x - 50, y - 196, 100, 186, col, 16) + rect(x + 24, y - 196, 26, 186, "rgba(0,0,0,.14)", 12)
    + rect(x - 10, y - 266, 8, 74, "#8E979D") + rect(x + 6, y - 266, 8, 74, "#8E979D") + rect(x - 16, y - 274, 36, 14, "#5E676D", 6)
    + circ(x - 32, y - 6, 10, "#2a2a2a") + circ(x + 32, y - 6, 10, "#2a2a2a")
    + rect(x - 34, y - 150, 54, 36, "#2F6BB0", 4) + rect(x - 19, y - 150, 9, 36, "#F2C94C") + rect(x - 34, y - 136.5, 54, 9, "#F2C94C")
    + `<ellipse cx="${x - 6}" cy="${y - 70}" rx="26" ry="17" fill="#F7F5EE" stroke="#1b1b1b" stroke-width="3.5"/>` + txt(x - 6, y - 62, 24, "#1b1b1b", "S")
    + `<ellipse cx="${x}" cy="${y + 2}" rx="58" ry="7" fill="rgba(0,0,0,.14)"/>`;
  /* an analog wall clock (hands set per frame through .hh / .mh) */
  const wallClock = (x, y, r, cls) => circ(x, y, r + 10, "#2B2B33") + circ(x, y, r, "#FFFDF6")
    + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<rect x="${f1(x + (r - 14) * Math.sin(a) - 3)}" y="${f1(y - (r - 14) * Math.cos(a) - 6)}" width="6" height="12" rx="2" fill="#1b2b45" transform="rotate(${i * 30} ${f1(x + (r - 14) * Math.sin(a))} ${f1(y - (r - 14) * Math.cos(a))})"/>`; }).join("")
    + `<g class="${cls}h" data-cx="${x}" data-cy="${y}"><rect x="${x - 5}" y="${y - r * 0.55}" width="10" height="${r * 0.6}" rx="5" fill="#1b2b45"/></g><g class="${cls}m" data-cx="${x}" data-cy="${y}"><rect x="${x - 3.5}" y="${y - r * 0.8}" width="7" height="${r * 0.85}" rx="3.5" fill="#C8343B"/></g>` + circ(x, y, 8, "#1b2b45");
  /* a sleeve from a shoulder to a hand + the hand (circle) — the phone hands */
  const armTo = (sx, sy, hx, hy, sh, sk, shortSleeve = true) => { const mx = sx + (hx - sx) * 0.38, my = sy + (hy - sy) * 0.38;
    return `<path d="M${f1(sx)} ${f1(sy)} L${f1(hx)} ${f1(hy)}" stroke="${sk}" stroke-width="22" stroke-linecap="round"/>`
      + `<path d="M${f1(sx)} ${f1(sy)} L${f1(shortSleeve ? mx : hx - (hx - sx) * 0.12)} ${f1(shortSleeve ? my : hy - (hy - sy) * 0.12)}" stroke="${sh}" stroke-width="27" stroke-linecap="round"/>`
      + circ(hx, hy, 15, sk); };
  const phoneHost = (id, cx, cy, s) => `<div id="${id}" class="wph" style="position:absolute;left:${cx - 195}px;top:${cy - 422}px;width:390px;height:844px;transform:scale(${s});transform-origin:50% 50%"></div>`;
  const thumb = (x, y, sk, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="16" fill="${sk}" transform="rotate(${rot} ${x} ${y})"/><ellipse cx="${x - 1}" cy="${y - 9}" rx="5" ry="5" fill="rgba(255,255,255,.18)"/>`;

  /* ================= FLAT: Haris's flat in Sarajevo, the forehead video call ================= */
  const HX = -150;                                  // Haris
  const FPX = HX + 205, FPY = 250, FPS = 0.3;        // his phone (centre, scale: 390×844 → 156×338)
  function flatSet(name) {
    let out = `<defs><linearGradient id="fsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6FB3E0"/><stop offset="1" stop-color="#DDF0F7"/></linearGradient></defs>` + rect(-8000, -6000, 16000, 9000, "url(#fsky)");
    out += `<path d="M-6000 300 Q-4200 -500 -2600 120 Q-1500 -380 -300 60 Q900 -560 2200 100 Q3600 -300 6000 160 V2000 H-6000Z" fill="#7FAF6A"/><path d="M-6000 420 Q-3000 40 -800 300 Q1400 -40 6000 360 V2000 H-6000Z" fill="#6A9C58"/>`;
    for (let i = 0; i < 16; i++) { const x = -3600 + i * 460, h = 160 + ((i * 37) % 4) * 50, w = 300;
      out += rect(x, 480 - h, w, h + 400, ["#F2E6CF", "#EBD3B0", "#F6EEDC", "#E8D9C2"][i % 4]) + `<path d="M${x - 24} ${484 - h} L${x + w / 2} ${380 - h} L${x + w + 24} ${484 - h}Z" fill="${["#B8563B", "#C26A45", "#9E4A34"][i % 3]}"/>`;
      for (let k = 0; k < 2; k++) out += rect(x + 50 + k * 130, 520 - h, 70, 80, "#BFD9E8", 3); }
    out += rect(820, -380, 46, 760, "#F6F1E4") + `<path d="M806 -380 L843 -520 L880 -380Z" fill="#7D8C93"/>` + rect(800, -260, 86, 26, "#E6DFCD", 6) + circ(843, -540, 10, "#E7C266");
    out += rect(-8000, 560, 16000, 3000, "#E7EAEC");
    const Lout = svgAt(-8000, -6000, 16000, 9600, `<g transform="translate(0 -160)">${out}</g>`);
    const W0 = { x0: -760, x1: -300, y0: -470, y1: 230 };
    let w = `<path fill-rule="evenodd" fill="#EDE3CF" d="M-4000 -3000 H4000 V700 H-4000Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>`;
    for (let i = -26; i < 26; i++) { const x = i * 120; if (x > W0.x0 - 60 && x < W0.x1 + 10) { w += rect(x, -3000, 54, W0.y0 - 26 + 3000, "#E5D8BF") + rect(x, W0.y1 + 26, 54, 700, "#E5D8BF"); continue; } w += rect(x, -3000, 54, 3700, "#E5D8BF"); }
    w += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${W0.x0 - 24} ${W0.y0 - 24} H${W0.x1 + 24} V${W0.y1 + 24} H${W0.x0 - 24}Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>` + rect((W0.x0 + W0.x1) / 2 - 8, W0.y0, 16, W0.y1 - W0.y0, "#FFFDF6") + rect(W0.x0 - 50, W0.y1 + 20, W0.x1 - W0.x0 + 100, 24, "#D9D2C0", 4);
    w += rect(-280, 90, 16, 0, "#000");
    /* the shelf: Mama's framed photo (forehead-free: the real her), a plant; the lamp */
    w += rect(360, -120, 380, 16, "#9A6B43") + rect(400, -260, 120, 140, "#C99A44", 8) + rect(412, -248, 96, 116, "#E9E2D2", 4)
      + `<g transform="translate(410 -250) scale(0.6)"><clipPath id="mph"><rect x="0" y="0" width="160" height="190"/></clipPath><g clip-path="url(#mph)">${P2.svg("mphoto", LOOK.mama)}</g></g>`
      + rect(580, -200, 70, 80, "#B86A45", 8) + circ(615, -220, 46, "#2E9147") + circ(650, -250, 34, "#3DAA55");
    w += rect(980, -520, 16, 1120, "#4E585E") + `<path d="M910 -520 Q988 -660 1066 -520Z" fill="#F2D58A"/>`;
    w += rect(-4000, GY, 8000, 3000, "#B98A58") + floorWood(-2400, 2400, GY, GY + 1300);
    const Lwall = svgAt(-4000, -3000, 8000, 7000, w);
    const sofaB = rect(180, 300, 900, 300, "#3F6F8E", 40) + rect(220, 330, 400, 200, "#4A7E9E", 30) + rect(640, 330, 400, 200, "#4A7E9E", 30) + rect(150, 480, 960, 120, "#36627E", 26);
    const Lsofa = svgAt(100, 250, 1100, 400, sofaB);
    const Lharis = fig(`har-${name}`, P2.svg(`har-${name}`, LOOK.harisWild), HX, GY);
    /* his phone, up in his right hand (the sleeve from his shoulder, the hand under the phone's lower-left corner, the thumb over the edge) */
    const sk = LOOK.harisWild.skin, hx = FPX - 52, hy = FPY + 108;
    const Lph = svgAt(HX, 200, 400, 400, armTo(HX + 52, GY - 232, hx, hy, LOOK.harisWild.shirt, sk)) + phoneHost("fpHost", FPX, FPY, FPS) + svgAt(FPX - 120, FPY, 100, 200, thumb(FPX - 60, FPY + 84, sk, 12));
    let fg = rect(-1700, 520, 900, 60, "#9A6B43", 10) + rect(-1660, 580, 40, 800, "#7A5234") + rect(-1120, 430, 110, 100, "#F4F4F0", 14);
    fg += rect(1020, 400, 150, 170, "#B86A45", 12) + circ(1060, 360, 80, "#2E9147") + circ(1140, 320, 90, "#3DAA55") + circ(1090, 260, 70, "#2E9147");
    return makeSet(name, [{ Z: 2600, html: Lout }, { Z: 1400, html: Lwall }, { Z: 1250, html: Lsofa }, { Z: 1100, html: Lharis }, { Z: 1100, html: Lph }, { Z: 620, html: svgAt(-1800, 200, 3200, 1400, fg) }]);
  }

  /* ================= CALLS: the split panels (Haris on speaker on top; barber 1 → barber 2 → the empty counter below) =================
     one layer at Z 1000, the camera fixed at (0, 0, 0): world px = screen px − (540, 960). Panels are clipped boxes. */
  const PW = 1048, PH = 900, PT = { x: -524, y: -924 }, PB = { x: -524, y: 16 };
  const shopBg = (wall, slat, floor) => rect(0, 0, PW, PH, wall) + Array.from({ length: 9 }, (_, i) => rect(i * 120 + 30, 0, 50, PH, slat)).join("")
    + rect(0, 660, PW, 240, floor) + rect(0, 660, PW, 12, "rgba(0,0,0,.12)");
  function callsSet(name) {
    const top = `<div class="pan" style="left:${PT.x}px;top:${PT.y}px;width:${PW}px;height:${PH}px"><svg width="${PW}" height="${PH}" style="position:absolute;left:0;top:0">${
      rect(0, 0, PW, PH, "#EDE3CF") + Array.from({ length: 9 }, (_, i) => rect(i * 120 + 30, 0, 54, PH, "#E5D8BF")).join("")
      + rect(70, 120, 300, 420, "#FFFDF6") + rect(92, 142, 256, 376, "#BFE0F0") + rect(212, 142, 16, 376, "#FFFDF6") + rect(0, 790, PW, 110, "#C4955F")}</svg>
      <div id="calH" class="pp" style="left:${524 - 80}px;top:${1150 - 432}px;width:160px;height:440px;transform-origin:80px 432px">${P2.wrap(P2.svg("calH-in", LOOK.harisWild))}</div></div>`;
    const sub = (k, inner) => `<div style="position:absolute;left:${k * PW}px;top:0;width:${PW}px;height:${PH}px;overflow:hidden">${inner}</div>`;
    const CO = 640 - 60;
    const b1 = `<svg width="${PW}" height="${PH}" style="position:absolute;left:0;top:0">${shopBg("#DCE6EA", "#CFDBE0", "#8E979D")}<g transform="translate(0 260) scale(1.4)">${chairBack(CO / 1.4 + 20, "#2B2B33", "#3A3F4A")}</g></svg>
      <div class="pp" id="cb1" style="left:${380 - 80}px;top:${860 - 432}px">${P2.wrap(P2.svg("cb1-in", LOOK.b1))}</div>
      <div class="pp" id="cc1" style="left:${660 - 80}px;top:${900 - 432}px">${P2.wrap(P2.svg("cc1-in", LOOK.c1))}</div>
      <svg width="${PW}" height="${PH}" style="position:absolute;left:0;top:0"><g transform="translate(0 316) scale(1.4)">${cape(CO / 1.4 + 20, "#2B3A55", "#24324A") + chairFront(CO / 1.4 + 20, "#2B2B33", "#3A3F4A")}</g>
      ${rect(820, 470, 150, 260, "#141414", 22) + rect(830, 480, 130, 240, "#2F7A4A", 16) + txt(895, 560, 26, "#fff", "Haris") + circ(895, 650, 22, "#E04848")}</svg>`;
    const b2 = `<svg width="${PW}" height="${PH}" style="position:absolute;left:0;top:0">${shopBg("#F1DCC8", "#E7CDB4", "#B98A58")}<g transform="translate(0 260) scale(1.4)">${chairBack(CO / 1.4 + 20, "#7A2E35", "#8C3A42")}</g></svg>
      <div class="pp" id="cb2" style="left:${380 - 80}px;top:${860 - 432}px">${P2.wrap(P2.svg("cb2-in", LOOK.b2))}</div>
      <div class="pp" id="cc2" style="left:${660 - 80}px;top:${900 - 432}px">${P2.wrap(P2.svg("cc2-in", LOOK.c2))}</div>
      <svg width="${PW}" height="${PH}" style="position:absolute;left:0;top:0"><g transform="translate(0 316) scale(1.4)">${cape(CO / 1.4 + 20, "#C9952E", "#B8862A") + chairFront(CO / 1.4 + 20, "#7A2E35", "#8C3A42")}</g></svg>`;
    /* panel 3: nobody: an empty chair, the counter, a phone ringing on it (it shakes, the ring arcs pulse) */
    const b3 = `<svg width="${PW}" height="${PH}" style="position:absolute;left:0;top:0">${shopBg("#E2E6D8", "#D5DAC8", "#9A8A70")}<g transform="translate(-80 200) scale(1.4)">${chairBack(560 / 1.4, "#3F6F8E", "#4A7E9E") + chairFront(560 / 1.4, "#3F6F8E", "#4A7E9E")}</g>
      ${rect(80, 560, 900, 60, "#7A5234", 10) + rect(110, 620, 840, 280, "#8A5E3A")}
      <g id="ring3">${rect(470, 548, 110, 16, "#3a3f4a", 6)}<path d="M500 552 L512 500 L538 500 L550 552Z" fill="#3a3f4a"/><g id="ring3p">${rect(470, 390, 110, 180, "#141414", 18) + rect(478, 398, 94, 164, "#2F7A4A", 12) + txt(525, 460, 20, "#fff", "Haris") + circ(525, 530, 16, "#E04848")}</g>
      <g id="ringArcs" fill="none" stroke="#141414" stroke-width="7" stroke-linecap="round"><path d="M440 420 Q420 470 440 520"/><path d="M412 400 Q384 470 412 540"/><path d="M610 420 Q630 470 610 520"/><path d="M638 400 Q666 470 638 540"/></g></g></svg>`;
    const bot = `<div class="pan" style="left:${PB.x}px;top:${PB.y}px;width:${PW}px;height:${PH}px"><div id="calStrip" style="position:absolute;left:0;top:0;width:${3 * PW}px;height:${PH}px">${sub(0, b1)}${sub(1, b2)}${sub(2, b3)}</div></div>`;
    return makeSet(name, [{ Z: 1000, html: `<div style="position:absolute;left:-560px;top:-980px;width:1120px;height:1960px;background:#141414"></div>` + top + bot }]);
  }

  /* ================= SHOP: Brko Barber (Ferhadija 12) ================= */
  const CHX = -250, KX = CHX - 200, KPX = -560, KPY = 300, KPS = 0.26, DOOR = { x0: 560, x1: 800, y0: 60 };
  /* Kenan's phone in his raised left hand (armL +105°): hand world (KX − 154, GY − 261); the phone's centre beside his head */
  const KH = { x: KX - 154, y: GY - 263 }, KPH = { x: KX - 114, y: GY - 348 };
  /* the four thought bubbles over Haris in the chair (centre x, y, w, h) */
  const TB = [{ x: CHX - 265, y: -60, w: 230, h: 180 }, { x: CHX + 265, y: -60, w: 230, h: 180 }, { x: CHX - 265, y: 150, w: 230, h: 180 }, { x: CHX + 265, y: 160, w: 240, h: 220 }];
  const cloud = (w, h) => { const rx = w / 2, ry = h / 2; let d = ""; const n = 9;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, x = rx * Math.cos(a) * 0.86, y = ry * Math.sin(a) * 0.82; d += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.min(rx, ry) * 0.42)}"/>`; }
    return `<g fill="#FBF8F0" stroke="#141414" stroke-width="10">${d}<ellipse rx="${rx * 0.86}" ry="${ry * 0.8}"/></g><g fill="#FBF8F0">${d}<ellipse rx="${rx * 0.86}" ry="${ry * 0.8}"/></g>`; };
  const angryFace = (id, L) => P2.svg(id, L).replace('class="browN"', 'class="browN" opacity="0"').replace('class="browA" opacity="0"', 'class="browA"').replace('class="mS"', 'class="mS" opacity="0"').replace('class="mD" opacity="0"', 'class="mD"');
  function bubbleArt(k) {
    if (k === 0) return rect(-62, -58, 124, 110, "#C99A44", 10) + rect(-50, -46, 100, 86, "#FFFDF6", 4) + `<path d="M0 26 C-34 2 -30 -30 -12 -30 C-4 -30 0 -22 0 -18 C0 -22 4 -30 12 -30 C30 -30 34 2 0 26Z" fill="none" stroke="#C8343B" stroke-width="5" stroke-dasharray="9 7"/>`;
    if (k === 1) return rect(-66, -62, 132, 118, "#B86A45", 6) + rect(-56, -52, 112, 98, "#BFD9E8", 3) + `<clipPath id="nbw"><rect x="-56" y="-52" width="112" height="98"/></clipPath><g clip-path="url(#nbw)"><g transform="translate(-40 -46) scale(0.5)">${angryFace("nbr", { shirt: "#6B7280", top: "sweater", hair: "bald", hairC: "#9a948c", stache: "#9a948c", skin: S.c, glasses: true })}</g></g>` + rect(-74, 44, 148, 14, "#9A6B43", 4);
    if (k === 2) return `<ellipse cx="-14" cy="34" rx="44" ry="26" fill="#8E979D"/><circle cx="-14" cy="-6" r="34" fill="#8E979D"/><path d="M-44 -24 L-40 -58 L-20 -36Z M16 -24 L12 -58 L-8 -36Z" fill="#8E979D"/>`
      + `<circle cx="-26" cy="-8" r="7" fill="#F2C94C"/><circle cx="-2" cy="-8" r="7" fill="#F2C94C"/><circle cx="-24" cy="-8" r="3" fill="#141414"/><circle cx="0" cy="-8" r="3" fill="#141414"/><path d="M-18 6 L-14 10 L-10 6" stroke="#5a2a22" stroke-width="3" fill="none"/>`
      + rect(30, -30, 36, 64, "#141414", 7) + rect(34, -25, 28, 52, "#BFD9E8", 4) + `<path d="M-44 -8 L-66 -12 M-44 0 L-68 2 M16 -8 L38 -14" stroke="#5E676D" stroke-width="2"/>`;
    /* k === 3: Mama's forehead in a video-call frame */
    return rect(-60, -92, 120, 184, "#141414", 18) + `<clipPath id="tbm"><rect x="-54" y="-86" width="108" height="172" rx="13"/></clipPath><g clip-path="url(#tbm)">${rect(-54, -86, 108, 172, "#D9D2C4")}`
      + `<ellipse cx="0" cy="104" rx="76" ry="84" fill="#5B4A8A"/><ellipse cx="0" cy="118" rx="56" ry="62" fill="${S.a}"/><path d="M-30 74 Q-18 66 -6 72 M6 72 Q18 66 30 74" stroke="#6b625a" stroke-width="5" fill="none" stroke-linecap="round"/>`
      + [[-40, 50], [-14, 36], [14, 36], [40, 50]].map(([x, y]) => circ(x, y, 3.5, "#E7C266")).join("") + `</g>` + rect(-18, -80, 36, 8, "#000", 4);
  }
  function shopSet(name) {
    let out = `<defs><linearGradient id="ssky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7FC0E6"/><stop offset="1" stop-color="#E3F2F6"/></linearGradient></defs>` + rect(-6000, -6000, 12000, 7000, "url(#ssky)");
    for (let i = 0; i < 12; i++) { const x = -3000 + i * 560, h = 1400 + ((i * 41) % 5) * 200; out += rect(x, 700 - h, 500, h + 900, ["#E0A08C", "#BFD8C8", "#EBCB98", "#D6B3C9"][i % 4]);
      for (let r = 0; r < 4; r++) out += rect(x + 80, 760 - h + r * 300, 120, 170, "#F4EFE2", 4) + rect(x + 280, 760 - h + r * 300, 120, 170, "#F4EFE2", 4); }
    out += rect(-6000, 700, 12000, 3000, "#CFC8BC");
    const Lout = svgAt(-6000, -6000, 12000, 9800, out);
    const cut = `M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z`;
    let w = `<path fill-rule="evenodd" fill="#F3EFE6" d="M-4000 -3000 H4000 V${GY} H-4000Z ${cut}"/>`;
    for (let i = 0; i < 14; i++) w += rect(-900 + i * 64, -260, 40, 760, "#D2A673");   // the oak slat panel behind the station
    w += rect(-920, -280, 900, 20, "#B98A58");
    w += `<path fill-rule="evenodd" fill="#2B2B33" d="M${DOOR.x0 - 22} ${DOOR.y0 - 22} H${DOOR.x1 + 22} V${GY} H${DOOR.x0 - 22}Z ${cut}"/>`;
    /* the sign: dark board, gold letters */
    w += `<defs><linearGradient id="gold2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3D98E"/><stop offset="1" stop-color="#C99A44"/></linearGradient></defs>`;
    w += rect(-760, -560, 760, 200, "#1d1d1d", 14) + `<rect x="-744" y="-544" width="728" height="168" rx="8" fill="none" stroke="#C99A44" stroke-width="5"/>`
      + `<text x="-380" y="-436" font-family="Plus Jakarta Sans" font-weight="800" font-size="92" fill="url(#gold2)" text-anchor="middle" textLength="620" lengthAdjust="spacingAndGlyphs">BRKO BARBER</text>`
      + txt(-380, -394, 26, "#C99A44", "FERHADIJA 12");
    /* the mirror over the station; the station counter (the phone stand at its left end) */
    w += rect(-640, -200, 540, 520, "#C99A44", 30) + rect(-622, -182, 504, 484, "#CFE3EA", 22) + `<path d="M-560 280 L-330 -170 L-280 -150 L-510 290Z" fill="rgba(255,255,255,.3)"/>`;
    w += rect(-760, 330, 760, 36, "#7A5234", 8) + rect(-740, 366, 720, 234, "#8A5E3A") + rect(-720, 386, 330, 190, "#9A6B43", 6) + rect(-370, 386, 330, 190, "#9A6B43", 6);
    w += [0, 1, 2].map((i) => rect(-330 + i * 70, 250, 44, 80 - i * 12, ["#3F6FB0", "#141414", "#E04848"][i], 9)).join("");
    w += rect(KPX - 90, KPY + 132, 180, 20, "#3a3f4a", 6) + `<path d="M${KPX - 30} ${KPY + 134} L${KPX - 10} ${KPY + 90} L${KPX + 10} ${KPY + 90} L${KPX + 30} ${KPY + 134}Z" fill="#3a3f4a"/>`;
    /* the analog clock (11:59 → 12:00) */
    w += wallClock(260, -330, 110, "sc");
    /* the price board */
    w += rect(140, -100, 340, 300, "#24302A", 10) + txt(310, -40, 40, "#F3D98E", "CIJENE");
    [["Fade", "15 KM"], ["Muško šišanje", "15 KM"], ["Brada", "8 KM"]].forEach(([n, p], i) => { const y = 20 + i * 56; w += `<text x="166" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F2EFE6">${n}</text><text x="456" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F3D98E" text-anchor="end">${p}</text>`; });
    w += rect(-4000, GY, 8000, 3000, "#B98A58") + floorWood(-2600, 2600, GY, GY + 1300);
    const Lwall = svgAt(-4000, -3000, 8000, 7000, w) + `<div class="door" id="door-${name}" style="left:${DOOR.x0}px;top:${DOOR.y0}px;width:${DOOR.x1 - DOOR.x0}px;height:${GY - DOOR.y0}px"><svg width="${DOOR.x1 - DOOR.x0}" height="${GY - DOOR.y0}">${rect(0, 0, DOOR.x1 - DOOR.x0, GY - DOOR.y0, "#2B2B33", 4) + rect(16, 16, DOOR.x1 - DOOR.x0 - 32, GY - DOOR.y0 - 120, "rgba(196,226,240,.55)", 4) + rect(DOOR.x1 - DOOR.x0 - 44, 260, 14, 70, "#C99A44", 6)}</svg></div>`;
    const Lphone = `<div class="kpw" style="position:absolute;left:0;top:0">${phoneHost("kpHost", KPX, KPY, KPS)}${svgAt(KPX - 80, KPY - 40, 120, 160, `<g class="kthumb" opacity="0">${thumb(KPX - 54, KPY + 72, S.b, 10)}</g>`)}</div>`;
    const Lkenan = fig(`ken-${name}`, kenanSvg(`ken-${name}`), KX, GY);
    const CO = CHX - 60;
    let clips = ""; for (let i = 0; i < 14; i++) clips += `<rect class="clipbit" width="12" height="5" rx="2" fill="#2a1a12"/>`;
    const Lclient = fig(`cl-${name}`, P2.svg(`cl-${name}`, LOOK.harisWild), CHX, GY) + svgAt(CO - 200, 300, 600, 400, `<g class="capeG">${cape(CO)}</g>` + chairFront(CO) + `<g class="clipG">${clips}</g>`);
    const Lharis = fig(`hs-${name}`, P2.svg(`hs-${name}`, LOOK.harisWild), 0, GY);
    let tb = ""; TB.forEach((b, k) => {
      const sg = b.x < CHX ? -1 : 1, x0 = CHX + sg * 80, y0 = 190, x1 = b.x - sg * b.w * 0.42, y1 = b.y + b.h * 0.3;
      const dots = [[0.3, 11], [0.62, 17]].map(([u, r]) => circ(lerp(x0, x1, u), lerp(y0, y1, u), r, "#FBF8F0", 'stroke="#141414" stroke-width="5"')).join("");
      tb += `<g class="tb tb${k}" opacity="0">${dots}<g class="tbi" transform="translate(${b.x} ${b.y})"><g class="tbs">${cloud(b.w, b.h)}${bubbleArt(k)}`
        + (k < 3 ? `<g stroke="#C8343B" stroke-width="13" stroke-linecap="round" fill="none"><path class="tx tx${k}a" d="M-70 -60 L70 60" stroke-dasharray="200" stroke-dashoffset="200"/><path class="tx tx${k}b" d="M70 -60 L-70 60" stroke-dasharray="200" stroke-dashoffset="200"/></g>` : "")
        + `</g></g></g>`; });
    const Lbub = svgAt(-1000, -500, 2000, 1000, tb);
    const LchairB = svgAt(CO - 200, 100, 600, 600, chairBack(CO));
    return makeSet(name, [
      { Z: 4000, html: Lout }, { Z: 1400, html: Lwall },
      { Z: 1300, html: LchairB }, { Z: 1300, html: Lkenan },
      { Z: 1396, html: Lphone, zf: (t) => lerp(1396, 1300, E(c.kenanPh, c.kenanPh + 0.3, t)) },
      { Z: 1300, html: Lclient },
      { Z: 1250, html: Lharis, zf: (t) => lerp(1390, 1250, E(c.shop + 0.15, c.shop + 0.6, t, eo)), vf: (t) => t < c.chair },
      { Z: 1290, html: Lbub, vf: (t) => t >= c.bub1 - 0.05 },
    ]);
  }

  /* ================= AIRPORT: Sarajevo arrivals ================= */
  const MX = -200, AHX = 200, MPS = 0.3;
  /* Mama's phone in her raised right hand (armR −125°: the hand at world (MX + 139, GY − 259)); the screen faces us */
  const MH = { x: MX + 139, y: GY - 259 }, MPH = { x: MX + 182, y: GY - 352 };
  function airportSet(name) {
    let out = `<defs><linearGradient id="asky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8CC6EA"/><stop offset="1" stop-color="#E8F4F8"/></linearGradient></defs>` + rect(-8000, -6000, 16000, 7000, "url(#asky)");
    out += rect(-8000, 300, 16000, 3000, "#9AA3AA") + `<path d="M-8000 360 H8000" stroke="#F2C94C" stroke-width="10" stroke-dasharray="80 60"/>`;
    out += `<g transform="translate(-600 120)"><ellipse cx="0" cy="0" rx="520" ry="70" fill="#F4F6F8"/><path d="M-120 0 L80 -260 L180 -260 L60 0Z M-160 20 L60 220 L150 220 L60 20Z" fill="#DCE3EA"/><path d="M380 -10 L520 -200 L560 -200 L520 0Z" fill="#2F6BB0"/>${Array.from({ length: 10 }, (_, i) => circ(-360 + i * 64, -14, 12, "#3E5468")).join("")}</g>`;
    const Lout = svgAt(-8000, -6000, 16000, 9600, out);
    const WN = { y0: -700, y1: 250 };
    let w = `<path fill-rule="evenodd" fill="#E9ECEE" d="M-5000 -4000 H5000 V${GY} H-5000Z M-1600 ${WN.y0} H1600 V${WN.y1} H-1600Z"/>`;
    for (let i = 0; i <= 8; i++) w += rect(-1600 + i * 400 - 10, WN.y0, 20, WN.y1 - WN.y0, "#B7BFC6");
    w += rect(-1640, WN.y0 - 40, 3280, 40, "#B7BFC6") + rect(-1640, WN.y1, 3280, 30, "#B7BFC6");
    for (let i = 0; i < 10; i++) w += rect(-2000 + i * 420, -1400, 260, 24, "#FFFBEA", 12);   // ceiling light strips
    w += rect(-5000, -1600, 10000, 160, "#D3D8DC");
    /* the arrivals board: DOLASCI · ARRIVALS, MALMÖ 14:10 · SLETIO (green) */
    const BX = -900, BY = -1080;
    w += rect(BX, BY, 980, 330, "#14181C", 14) + `<text x="${BX + 30}" y="${BY + 58}" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#F2C94C">DOLASCI · ARRIVALS</text>`;
    [["BEČ", "13:55", "SLETIO", "#3DAA55"], ["MALMÖ", "14:10", "SLETIO", "#3DAA55"], ["MINHEN", "14:40", "KASNI", "#E7C266"]].forEach(([c0, tm, st, col], i) => { const y = BY + 130 + i * 70;
      if (i === 1) w += `<rect class="brow" x="${BX + 16}" y="${y - 48}" width="948" height="64" rx="8" fill="rgba(61,170,85,.22)"/>`;
      w += `<text x="${BX + 30}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="44" fill="#F2EFE6">${c0}</text><text x="${BX + 450}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="44" fill="#F2EFE6">${tm}</text><text x="${BX + 940}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="44" fill="${col}" text-anchor="end">${st}</text>`; });
    w += rect(300, -1060, 700, 150, "#2F6BB0", 12) + txt(650, -990, 56, "#FFFFFF", "DOBRODOŠLI") + txt(650, -940, 34, "#DCE8F4", "SARAJEVO");
    w += rect(-5000, GY, 10000, 3000, "#D9DDE0"); for (let i = -40; i < 40; i++) w += rect(i * 160, GY, 4, 3000, "#C9CED2");
    const Lwall = svgAt(-5000, -4000, 10000, 8000, w);
    let crowd = ""; [[-1300, "p0"], [-900, "p1"], [900, "p2"], [1350, "p1"]].forEach(([x, l], i) => (crowd += fig(`ap${i}-${name}`, P2.svg(`ap${i}-${name}`, LOOK[l]), x, GY)));
    const Lcase = svgAt(MX - 300, 200, 300, 420, suitcase(MX - 150, GY, "#3F6FB0"));
    const Lmama = fig(`mam-${name}`, P2.svg(`mam-${name}`, LOOK.mama), MX, GY);
    const Lharis = fig(`haf-${name}`, P2.svg(`haf-${name}`, LOOK.harisFade), AHX, GY);
    /* the scan: a green bar sweeps down his head, then the green lamp + the tick */
    const scan = `<g class="scanG" opacity="0"><rect class="scanBar" x="${AHX - 110}" y="0" width="220" height="10" rx="5" fill="#3DDC6A"/><rect class="scanGlow" x="${AHX - 110}" y="0" width="220" height="60" fill="rgba(61,220,106,.22)"/></g>`
      + `<g class="tickG" opacity="0"><circle cx="${AHX}" cy="${GY - 560}" r="64" fill="#2EB85C"/><path d="M${AHX - 30} ${GY - 560} L${AHX - 8} ${GY - 536} L${AHX + 32} ${GY - 584}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const Lscan = svgAt(AHX - 200, GY - 700, 400, 500, scan);
    const sk = LOOK.mama.skin;
    const Lmph = `<div class="mpw" style="position:absolute;left:0;top:0">${svgAt(MX, 150, 400, 300, armTo(MX + 52, GY - 232, MH.x, MH.y, LOOK.mama.shirt, sk, false))}${phoneHost("mpHost", MPH.x, MPH.y, MPS)}${svgAt(MPH.x - 120, MPH.y, 120, 200, thumb(MPH.x - 56, MPH.y + 80, sk, 14))}</div>`;
    return makeSet(name, [{ Z: 5000, html: Lout }, { Z: 1500, html: Lwall }, { Z: 1450, html: crowd }, { Z: 1200, html: Lcase }, { Z: 1200, html: Lmama }, { Z: 1200, html: Lharis }, { Z: 1200, html: Lmph }, { Z: 1195, html: Lscan }]);
  }
  /* ================= talk envelopes (characters with their OWN lines; the narrator Emir never moves his mouth) ================= */
  const WORDS = {};
  for (const [id, L] of Object.entries(LINES)) {
    const w = []; let a = -1;
    for (let i = 0; i <= L.text.length; i++) { const ch = L.text[i] || " ";
      if (/[\s,.!?]/.test(ch)) { if (a >= 0) { w.push([L.times[a], (L.times[i - 1] ?? L.times[a]) + 0.07]); a = -1; } } else if (a < 0) a = i; }
    WORDS[id] = w;
  }
  const talk = (id, t) => { for (const [a, b] of WORDS[id] || []) if (t >= a - 0.02 && t <= b) return 0.35 + 0.65 * Math.abs(Math.sin((t - a) * Math.PI * 7.5)); return 0; };
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);
  /* ================= the camera per stage ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const WHIP = 0.16;
  function whipIn(C0, t, t0, dir = 1, dist = 900) { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); }
  function whipOut(C0, t, t1, dir = 1, dist = 900) { const k = clamp((t - (t1 - WHIP)) / WHIP); if (k <= 0) return C0; return Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); }
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.4) return C0; const j = 1 - (t - t0) / 0.4; return Object.assign({}, C0, { y: C0.y + 12 * a * j * Math.sin((t - t0) * 50), r: C0.r + 0.7 * a * j * Math.sin((t - t0) * 40) }); };
  /* ================= one frame ================= */
  let lastBlur = -1, lastCam = null;
  let T_NOW = 0;
  function applySet(set, C0, alpha) {
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }
    const a = alpha.toFixed(3);
    if (set.alpha !== a) { set.el.style.opacity = a; set.alpha = a; }
    const rt = `rotate(${C0.r.toFixed(3)}deg)`;
    if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      if (L.of) { const o = clamp(L.of(T_NOW)), os = o.toFixed(3); if (L.op !== os) { L.el.style.opacity = os; L.op = os; } if (o < 0.002) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; } }
      if (L.vf && !L.vf(T_NOW)) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      const Z = L.zf ? L.zf(T_NOW) : L.Z, dz = Z - C0.z;
      if (L.snow) {
        if (L.on !== true) { L.el.style.display = "block"; L.on = true; }
        const k = 1000 / Math.max(80, dz), sz = Math.round(L.size * Math.min(2.4, Math.max(0.6, k * (Z / 1000)))), fall = (T_NOW * L.v * k) % sz, side = Math.sin(T_NOW * 0.8 + L.snow) * 20 * k;
        const bx = ((-k * C0.x + side) % sz + sz) % sz, by = ((fall - k * C0.y + C0.sy) % sz + sz) % sz;
        L.el.style.backgroundSize = `${sz}px ${sz}px`; L.el.style.backgroundPosition = `${bx.toFixed(1)}px ${by.toFixed(1)}px`;
        continue;
      }
      if (dz < 60) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      if (L.on !== true) { L.el.style.display = "block"; L.on = true; }
      const k = 1000 / dz, tx = 540 + (C0.sx || 0) - k * C0.x, ty = 960 + C0.sy - k * C0.y;
      const tr = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
  }
  function hideSet(set) { if (set.vis) { set.el.style.display = "none"; set.vis = false; } }
  /* ================= build ================= */
  let LOGO_PATHS = "";
  function build() {
    LOGO_PATHS = $("#logo-src").innerHTML;
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    flatSet("flat"); callsSet("calls"); shopSet("shop"); airportSet("airport");
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }
  function stageAt(t) {
    if (t < c.calls) return "flat";
    if (t < c.shop) return "calls";
    if (t < c.arr) return "shop";
    return "airport";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  const pop = (t, t0, d = 0.16) => (t < t0 ? 0 : backOut(clamp((t - t0) / d)));
  const walk = (t, a, b, sp = 14) => (t > a && t < b ? Math.sin((t - a) * sp) : 0);

  /* ================= posing ================= */
  function poseFlat(set, t) {
    const call = t >= c.call, gasp = t >= c.gasp, turned = t >= c.turnPh;
    P2.pose(byId(`har-${set.name}`), { hideR: true, mood: t >= c.deadpan ? "flat" : gasp ? "surprised" : "smile", head: (t >= c.deadpan ? 0 : 3) + 1.5 * Math.sin(t * 1.6), look: t >= c.deadpan ? 0 : 7, lookY: t >= c.deadpan ? 0 : -2,
      blink: t >= c.deadpan ? (((t - c.deadpan) % 1.1) < 0.12 ? 1 : 0) : blink(t, 0.3), bob: 1.5 * Math.sin(t * 2.2), lean: turned && !(t >= c.deadpan) ? -3 : 0 });
    /* the call screen: the forehead wobbles (she holds the phone badly), the gasp: brows up + she leans in; his self-view = his hair */
    const fh = byId("vc-fh"), br = byId("vc-brows"), pip = byId("vc-pip"), ex = byId("vc-ex");
    if (fh) {
      const lean = E(c.gasp, c.gasp + 0.18, t, eo) * (1 - E(c.deadpan + 0.4, c.deadpan + 0.8, t));
      setSt(fh, "transform", `translate(${f1(14 * Math.sin(t * 3.1) + 6 * Math.sin(t * 7.3))}px,${f1(8 * Math.sin(t * 2.3) - 90 * lean)}px) rotate(${f1(4 * Math.sin(t * 1.9))}deg)`);
      setSt(br, "transform", `translateY(${f1(-26 * lean)}px)`);
      setSt(pip, "transform", `scale(${f1(1 + 0.9 * E(c.turnPh, c.turnPh + 0.2, t))})`);
      setSt(ex, "opacity", lean > 0.5 ? "1" : "0"); setSt(ex, "transform", `scale(${f1(pop(t, c.gasp, 0.18))})`);
    }
  }
  function poseCalls(set, t) {
    const runK = E(c.run, c.run + 0.35, t, (x) => x * x);
    P2.pose(byId("calH"), { s: 1.6, x: 640 * runK, phone: t < c.run ? 1 : 0, mood: t >= c.drop ? (t >= c.run ? "angry" : "sad") : t >= c.p2 ? "bored" : "smile",
      head: t >= c.drop && t < c.run ? -6 : 2 * Math.sin(t * 1.7), lookY: t >= c.drop && t < c.run ? 5 : 4, look: 0, blink: blink(t, 0.6), bob: t >= c.run ? 8 * Math.abs(walk(t, c.run, 99, 18)) : 1.5 * Math.sin(t * 2),
      legL: 26 * walk(t, c.run, 99, 18), legR: -26 * walk(t, c.run, 99, 18), lean: t >= c.run ? 8 : 0, armL: t >= c.run ? 30 * walk(t, c.run, 99, 18) : 0, armR: t >= c.run ? -30 * walk(t, c.run, 99, 18) : 0 });
    const k = E(c.p2, c.p2 + 0.2, t, eo) + E(c.p3, c.p3 + 0.2, t, eo);
    setSt(byId("calStrip"), "transform", `translateX(${f1(-PW * k)}px)`);
    const cut = (ph) => -118 + 10 * Math.sin(t * 22 + ph);
    P2.pose(byId("cb1"), { s: 1.4, armR: cut(0), mood: "flat", talk: talk("v04", t), look: 6, lookY: 3, head: 4 + 1.5 * Math.sin(t * 2), blink: blink(t, 0.2) });
    P2.pose(byId("cc1"), { s: 1.4, mood: "smile", blink: blink(t, 0.9), head: -2 });
    P2.pose(byId("cb2"), { s: 1.4, armR: cut(1), mood: "bored", talk: talk("v05", t), look: 6, lookY: 3, head: 4 + 1.5 * Math.sin(t * 2.3), blink: blink(t, 0.5) });
    P2.pose(byId("cc2"), { s: 1.4, mood: "closed", head: -3 });
    const rg = t >= c.p3 + 0.05 && t < c.shop ? 1 : 0, ph = (t * 18) % (Math.PI * 2);
    setAttr(byId("ring3p"), "transform", rg ? `rotate(${f1(5 * Math.sin(ph))} 525 480)` : "");
    setAttr(byId("ringArcs"), "opacity", rg ? f1(0.35 + 0.65 * Math.abs(Math.sin(t * 6))) : 0);
  }
  function poseShop(set, t) {
    const n = set.name, el = set.el, chair = t >= c.chair;
    /* the clock: 11:59 → 12:00 on "Sjedi" */
    const mins = 11 * 60 + 59 + E(c.point - 0.2, c.point + 0.1, t) + (t - c.shop) / 60;
    el.querySelectorAll(".sch,.scm").forEach((g) => { const ang = g.classList.contains("sch") ? (mins / 720) * 360 : (mins % 60) * 6; setAttr(g, "transform", `rotate(${f1(ang)} ${g.dataset.cx} ${g.dataset.cy})`); });
    /* the door: open as Haris bursts in, then it swings shut */
    const op = E(c.shop + 0.02, c.shop + 0.16, t, eo) * (1 - E(c.shop + 0.7, c.shop + 1.0, t));
    setSt(byId(`door-${n}`), "transform", `scaleX(${f1(1 - 0.85 * op)})`);
    /* Haris (standing): runs in from the door, stops; confused on v08; then he is in the chair */
    const hx = lerp(680, 170, E(c.shop + 0.12, c.shop + 0.62, t, eo)), wk = walk(t, c.shop + 0.1, c.shop + 0.6, 20);
    P2.pose(byId(`hs-${n}`), { on: !chair, x: hx, legL: 24 * wk, legR: -24 * wk, armL: 25 * wk, armR: -25 * wk, bob: 6 * Math.abs(wk), lean: t < c.shop + 0.6 ? 6 : 0,
      mood: t >= c.confused ? "shock" : "surprised", talk: talk("v08", t), look: -7, lookY: 0, head: t >= c.confused ? -5 : 0, blink: blink(t, 0.1), flip: false });
    /* Kenan: sweeping the empty chair with the duster (not looking up) → lifts his phone → cutting (the trimmer), the smirk */
    const lift = E(c.kenanPh, c.kenanPh + 0.3, t, eo) * (1 - E(c.chair - 0.25, c.chair - 0.05, t));
    const sweep = !chair ? -60 + 12 * Math.sin(t * 9) : -108 + 9 * Math.sin(t * 20) - 6 * Math.sin(t * 3.1);
    const kb = byId(`ken-${n}`), kp = P2.parts(kb);
    if (!kp.dust) { kp.dust = kb.querySelector(".dust"); kp.clip = kb.querySelector(".clip"); }
    setAttr(kp.dust, "opacity", chair ? 0 : 1); setAttr(kp.clip, "opacity", chair ? 1 : 0);
    P2.pose(kb, { armR: sweep, armL: 105 * lift, mood: chair ? (t >= c.smirk ? "smirk" : "flat") : "flat", talk: talk("v07", t) || talk("v09", t),
      lookY: chair ? 3 : lift > 0.5 ? 0 : 6, look: chair ? 7 : lift > 0.5 ? -4 : 4, head: chair ? 3 : lift > 0.5 ? -4 : 6, blink: blink(t, 0.8), bob: 1.2 * Math.sin(t * 2.4) });
    const kw = el.querySelector(".kpw"), dx = (KPH.x - KPX) * lift, dy = (KPH.y - KPY) * lift;
    setSt(kw, "transform", `translate(${f1(dx)}px,${f1(dy)}px)`);
    setAttr(el.querySelector(".kthumb"), "opacity", lift > 0.6 ? 1 : 0);
    setAttr(el.querySelector(".capeG"), "opacity", chair ? 1 : 0);
    /* Haris in the chair: the cape, the wild hair (the cut finishes off camera), the suspects */
    P2.pose(byId(`cl-${n}`), { on: chair, mood: t >= c.bub4 ? (t >= c.wave ? "smile" : "flat") : t < c.bub1 ? "shock" : "bored", talk: talk("v10", t), head: t >= c.wave && t < c.wave + 0.5 ? 9 * Math.sin((t - c.wave) * 25) : 2 * Math.sin(t * 1.5) - 3,
      lookY: -6, look: t >= c.bub1 ? 3 : 0, blink: blink(t, 0.5) });
    el.querySelectorAll(".clipbit").forEach((b, i) => { const u = ((t * 1.7 + i * 0.137) % 1), on = chair && t < c.arr;
      setAttr(b, "x", f1(CHX - 56 + (i % 2 ? 1 : -1) * (40 + 90 * u) + 12 * Math.sin(i * 2.1))); setAttr(b, "y", f1(310 + 230 * u * u + 20 * Math.sin(i))); setAttr(b, "opacity", on ? f1(1 - u) : 0); });
    const tb = [c.bub1, c.bub2, c.bub3, c.bub4], tx = [c.x1, c.x2, c.x3], fade = E(c.wave + 0.1, c.wave + 0.4, t);
    tb.forEach((t0, k) => {
      const g = el.getElementsByClassName("tb" + k)[0], s = pop(t, t0, 0.18);
      if (k === 3) { const fly = E(c.wave, c.wave + 0.35, t, (x) => x * x); setAttr(g, "opacity", t >= t0 ? f1(1 - fly) : 0);
        setAttr(g.querySelector(".tbs"), "transform", `translate(${f1(420 * fly)} ${f1(-120 * fly)}) rotate(${f1(35 * fly)}) scale(${f1(s)})`); return; }
      setAttr(g, "opacity", t >= t0 ? f1(1 - fade) : 0); setAttr(g.querySelector(".tbs"), "transform", `scale(${f1(s)})`);
      setAttr(g.getElementsByClassName("tx" + k + "a")[0], "stroke-dashoffset", f1(200 * (1 - E(tx[k], tx[k] + 0.12, t))));
      setAttr(g.getElementsByClassName("tx" + k + "b")[0], "stroke-dashoffset", f1(200 * (1 - E(tx[k] + 0.1, tx[k] + 0.22, t))));
    });
  }
  function poseAirport(set, t) {
    const n = set.name, el = set.el, selfie = t >= c.selfie - 0.1;
    const raise = E(c.phIn - 0.05, c.phIn + 0.25, t, eo) * (selfie ? 0 : 1);
    P2.pose(byId(`mam-${n}`), { hideR: raise > 0.02, mood: t >= c.beep ? (t >= c.ask && t < c.phIn ? "angry" : "happy") : "flat", talk: ["v13", "v14b", "v15", "v15b"].reduce((a, id) => a || talk(id, t), 0),
      look: selfie ? 0 : 7, lookY: t < c.beep ? -4 : 0, head: (selfie ? 8 : 0) + 2 * Math.sin(t * 1.4), blink: blink(t, 0.4), bob: 1.2 * Math.sin(t * 2.1), lean: selfie ? 5 : 0 });
    const hx = selfie ? MX + 175 : AHX;
    P2.pose(byId(`haf-${n}`), { x: hx - AHX, mood: t >= c.shock ? (t >= c.defend && t < c.phIn ? "angry" : t >= c.phIn ? "shock" : "shock") : "smile", talk: ["v14", "v14c"].reduce((a, id) => a || talk(id, t), 0),
      look: selfie ? 0 : -7, head: (selfie ? -8 : 0) + 1.5 * Math.sin(t * 1.7), blink: blink(t, 0.2), bob: 1.2 * Math.sin(t * 2.4 + 1), lean: selfie ? -5 : 0 });
    for (let i = 0; i < 4; i++) P2.pose(byId(`ap${i}-${n}`), { mood: ["bored", "smile", "flat", "smile"][i], bob: 1.5 * Math.sin(t * 2 + i), head: 2 * Math.sin(t * 1.3 + i), blink: blink(t, i * 0.7), look: i < 2 ? 4 : -4 });
    /* the scan: the bar sweeps down his head, then the beep: the green tick */
    const sg = el.querySelector(".scanG"), on = t >= c.scan + 0.35 && t < c.beep, y = lerp(GY - 520, GY - 300, E(c.scan + 0.35, c.beep, t));
    setAttr(sg, "opacity", on ? 1 : 0); setAttr(el.querySelector(".scanBar"), "y", f1(y)); setAttr(el.querySelector(".scanGlow"), "y", f1(y - 60));
    const tk = el.querySelector(".tickG"), ts = pop(t, c.beep, 0.2), toff = E(c.shock - 0.2, c.shock - 0.05, t);
    setAttr(tk, "opacity", t >= c.beep ? f1(1 - toff) : 0); setAttr(tk, "transform", `translate(${AHX} ${GY - 560}) scale(${f1(ts)}) translate(${-AHX} ${-(GY - 560)})`);
    setAttr(el.querySelector(".brow"), "opacity", f1(0.6 + 0.4 * Math.sin(t * 8)));
    /* her phone: the drawn arm swings up from her side to the raised hold (one group, rotated about the shoulder) */
    const mw = el.querySelector(".mpw");
    setSt(mw, "opacity", raise > 0.02 ? "1" : "0");
    setSt(mw, "transform", `rotate(${f1(95 * (1 - raise))}deg)`); setSt(mw, "transformOrigin", `${MX + 52}px ${GY - 232}px`);
  }

  /* ================= the camera per stage ================= */
  const SH = {
    hook: cam(-20, 290, 520), hook2: cam(-20, 286, 560), phone: cam(FPX - 20, FPY + 10, 818), face: cam(HX + 20, 270, 760),
    shop0: cam(110, 200, 70), shop1: cam(-100, 240, 300), harC: cam(170, 260, 850), ken: cam(-500, 250, 880), ban: cam(KPH.x + 4, 222, 1165),
    chair: cam(CHX, 150, 345), chair2: cam(CHX - 10, 160, 400),
    board: cam(-290, -300, 560), wide: cam(0, 300, 560), harA: cam(AHX, 270, 700), mamA: cam(MX + 20, 270, 700), mph: cam(MPH.x - 10, MPH.y + 10, 973),
    selfie: cam(MX + 87, 30, 640),
  };
  const vwhip = (C0, t, t0, dist = 700) => { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { y: C0.y + dist * (1 - eo(k)) }); };
  function shot(t, st) {
    let C0;
    if (st === "flat") {
      C0 = mixC(SH.hook, SH.hook2, sm(0, c.call, t));
      C0 = mixC(C0, SH.phone, E(c.call - 0.05, c.call + 0.3, t));
      C0 = jolt(C0, t, c.gasp, 0.8);
      C0 = mixC(C0, SH.face, E(c.deadpan - 0.05, c.deadpan + 0.22, t, eo));
      return whipOut(drift(C0, t, 0.5), t, c.calls + 0.08, 1, 700);
    }
    if (st === "calls") return whipOut(whipIn(drift(cam(0, 0, 0), t, 0.15), t, c.calls + 0.04, 1, 700), t, c.shop + 0.08, 1, 700);
    if (st === "shop") {
      if (t < c.chair) {
        C0 = mixC(SH.shop0, SH.shop1, E(c.shop + 0.5, c.confused - 0.1, t));
        C0 = mixC(C0, SH.harC, E(c.confused - 0.08, c.confused + 0.2, t, eo));
        C0 = mixC(C0, SH.ken, E(c.kenanPh - 0.12, c.kenanPh + 0.2, t, eo));
        C0 = mixC(C0, SH.ban, E(c.ban - 0.3, c.ban + 0.15, t));
        return whipOut(whipIn(drift(C0, t, 0.4), t, c.shop + 0.04, 1, 700), t, c.chair + 0.08, -1, 700);
      }
      C0 = mixC(SH.chair, SH.chair2, sm(c.chair, c.arr, t));
      C0 = jolt(C0, t, c.wave, 0.5);
      return whipOut(whipIn(drift(C0, t, 0.4), t, c.chair + 0.04, -1, 700), t, c.arr + 0.08, 1, 700);
    }
    if (t < c.selfie) {
      C0 = mixC(SH.board, SH.wide, E(c.arr + 0.2, c.arr + 0.75, t));
      C0 = jolt(C0, t, c.beep, 0.6);
      C0 = mixC(C0, SH.harA, E(c.shock - 0.08, c.shock + 0.16, t, eo));
      C0 = mixC(C0, SH.mamA, E(c.ask - 0.08, c.ask + 0.16, t, eo));
      C0 = mixC(C0, SH.harA, E(c.defend - 0.08, c.defend + 0.16, t, eo));
      C0 = mixC(C0, SH.mph, E(c.phIn, c.phIn + 0.32, t));
      C0 = mixC(C0, SH.mamA, E(c.punch - 0.06, c.punch + 0.14, t, eo));
      C0 = jolt(C0, t, c.punch + 0.1, 0.6);
      return whipIn(drift(C0, t, 0.4), t, c.arr + 0.04, 1, 700);
    }
    /* the forehead selfie: we look through her front camera; a fast tilt up */
    return vwhip(drift(SH.selfie, t, 0.6), t, c.selfie + 0.02, 600);
  }

  /* ================= one frame ================= */
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60); T_NOW = t;
    const st = stageAt(t), C0 = shot(t, st);
    for (const s of Object.values(SETS)) {
      if (s.name !== st) { hideSet(s); continue; }
      applySet(s, C0, 1);
      if (s.name === "flat") poseFlat(s, t);
      if (s.name === "calls") poseCalls(s, t);
      if (s.name === "shop") poseShop(s, t);
      if (s.name === "airport") poseAirport(s, t);
    }
    bubbleAt(t, st, C0);
    const tp = Math.max(0, t - 1 / 30), p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(tp, stageAt(tp));
    const ZF = { flat: 1100, calls: 1000, shop: 1300, airport: 1200 }[st] || 1000;
    const k = 1000 / Math.max(120, ZF - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y + (p.sy - C0.sy) / k) * k;
    const same = stageAt(tp) === st;
    const bx = same && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = same && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= the SPEECH BUBBLES (ja-sam-prvi's: white matte, dark outline, a tail at the speaker's mouth, pops in 0.12 s,
     gone when the line ends; screen-space, clamped into the safe zones). Haris (the narrator) never gets one. ================= */
  const BUBS = [
    { id: "v04", lines: ["Pun sam do petka."], st: "calls", at: () => [400, 1424, 1300], ok: (t) => t < c.p2 + 0.05 },
    { id: "v05", lines: ["Sutra javi."], st: "calls", at: () => [400, 1424, 1300] },
    { id: "v07", lines: ["Haris? Sjedi,", "imaš termin u dvanaest."], st: "shop", w: [1300, KX] },
    { id: "v13", lines: ["E, Kenan te", "lijepo sredio."], st: "airport", w: [1200, MX] },
    { id: "v14b", lines: ["A što se ti", "nisi zakazao?"], st: "airport", w: [1200, MX] },
    { id: "v15b", lines: ["Ja iz Malmöa nađem termin,", "a ti iz Sarajeva ne možeš?"], st: "airport", w: [1200, MX], from: () => c.punch - 0.02 },
  ];
  const BF = 50, BLH = 60, BPX = 34, BPY = 20;
  function bubbleBuild() {
    const h = byId("bub"); if (!h) return;
    h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`
      + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) { B.wd = Math.max(...B.lines.map((ln) => { const e = byId("bubT0"); e.textContent = ln; return e.getComputedTextLength(); })); B.a = (B.from ? B.from() : LINES[B.id].start) - 0.04; B.b = LINES[B.id].end + 0.05; }
    byId("bubT0").textContent = "";
  }
  const projP = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = (C0.sx || 0) + k * (wx - C0.x), dy = C0.sy + k * (wy - C0.y), r = C0.r * Math.PI / 180;
    return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r), k]; };
  let bubLast = "";
  function bubbleAt(t, st, C0) {
    const g = byId("bubG"); if (!g) return;
    const B = BUBS.find((q) => q.st === st && t >= q.a && t < q.b && (!q.ok || q.ok(t)) && !(st === "airport" && t >= c.selfie));
    if (!B) { if (bubLast !== "off") { g.setAttribute("opacity", 0); bubLast = "off"; } return; }
    let tx, ty, hy;
    if (B.at) [tx, ty, hy] = B.at();
    else { const [Zl, wx] = B.w; [tx, ty] = projP(Zl, wx - 30, GY - 432 + 138, C0); [, hy] = projP(Zl, wx, GY - 432 + 30, C0); }
    const n = B.lines.length, W = B.wd + 2 * BPX, H = n * BLH + 2 * BPY - 6;
    let bot = Math.min(hy - 30, ty - 110), top = bot - H;
    if (top < 220) { top = 220; bot = top + H; }
    const rMax = bot > 650 ? 868 : 1010;
    const cx = clamp(tx - 0.1 * W, 60 + W / 2, rMax - W / 2);
    const L = cx - W / 2, R = cx + W / 2, T = top, Bm = bot, r = 30;
    const bx = clamp(tx - 34, L + r + 30, R - r - 30), hw = 22;
    const d = `M${f1(L + r)} ${f1(T)} H${f1(R - r)} Q${f1(R)} ${f1(T)} ${f1(R)} ${f1(T + r)} V${f1(Bm - r)} Q${f1(R)} ${f1(Bm)} ${f1(R - r)} ${f1(Bm)} H${f1(bx + hw)} L${f1(tx)} ${f1(ty)} L${f1(bx - hw)} ${f1(Bm)} H${f1(L + r)} Q${f1(L)} ${f1(Bm)} ${f1(L)} ${f1(Bm - r)} V${f1(T + r)} Q${f1(L)} ${f1(T)} ${f1(L + r)} ${f1(T)}Z`;
    const sc = backOut(clamp((t - B.a) / 0.12));
    const key = d + sc.toFixed(3) + B.lines[0];
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    B.lines.concat(["", ""]).slice(0, 2).forEach((ln, i) => { const e = byId(`bubT${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", f1(cx)); e.setAttribute("y", f1(T + BPY + BF * 0.86 + i * BLH)); });
    g.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`);
    g.setAttribute("opacity", 1);
  }

  /* ================= the phones' screens (real lib/iphone.js frames) ================= */
  const icoS = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const chairLogo = (w, h, sw, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_PATHS}</svg>`;
  function callPhone() {
    const hostEl = byId("fpHost"); if (!hostEl) return;
    const ph = IPhone.create(hostEl, { id: "fph", time: "11:31", battery: 64, carrier: "BH Mobile", glare: false });
    const mini = P2.svg("pipH", LOOK.harisWild);
    ph.content.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#E9E3D6,#CFC6B4);overflow:hidden;font-family:Inter,sans-serif">
      <div style="position:absolute;left:150px;top:40px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#FFF8DC,#F2D58A 60%,rgba(242,213,138,0) 72%)"></div>
      <div id="vc-fh" style="position:absolute;left:-60px;top:520px;width:510px;height:520px">
        <svg width="510" height="520" viewBox="0 0 510 520"><ellipse cx="255" cy="330" rx="250" ry="300" fill="#5B4A8A"/>
          ${[[120, 140], [190, 92], [255, 78], [320, 92], [390, 140], [70, 230], [440, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#E7C266"/>`).join("")}
          <ellipse cx="255" cy="400" rx="175" ry="220" fill="${S.a}"/><ellipse cx="320" cy="300" rx="50" ry="26" fill="rgba(255,255,255,.18)"/>
          <g id="vc-brows"><path d="M150 360 Q190 336 230 352 M280 352 Q320 336 360 360" stroke="#6b625a" stroke-width="16" fill="none" stroke-linecap="round"/>
            <circle cx="190" cy="420" r="26" fill="#fff" stroke="#2a2a2a" stroke-width="3"/><circle cx="320" cy="420" r="26" fill="#fff" stroke="#2a2a2a" stroke-width="3"/><circle cx="192" cy="426" r="12" fill="#1b1b1b"/><circle cx="322" cy="426" r="12" fill="#1b1b1b"/></g></svg></div>
      <div id="vc-ex" style="position:absolute;left:290px;top:330px;width:70px;height:90px;border-radius:20px;background:#C8343B;color:#fff;font:800 64px/90px 'Plus Jakarta Sans';text-align:center;opacity:0;transform-origin:50% 100%">!</div>
      <div style="position:absolute;left:0;right:0;top:64px;text-align:center;color:#141414"><div style="font-size:30px;font-weight:700;letter-spacing:-.5px">Mama</div><div style="font-size:16px;opacity:.7;margin-top:2px">Malmö · 00:14</div></div>
      <div id="vc-pip" style="position:absolute;right:16px;top:150px;width:104px;height:150px;border-radius:18px;overflow:hidden;background:#EDE3CF;box-shadow:0 4px 14px rgba(0,0,0,.25);transform-origin:100% 0">
        <svg width="104" height="150" viewBox="-20 -60 200 290"><rect x="-20" y="-60" width="200" height="290" fill="#EDE3CF"/>${mini}</svg></div>
      <div style="position:absolute;left:0;right:0;bottom:46px;display:flex;justify-content:center;gap:34px">
        ${["rgba(20,20,20,.45)", "rgba(20,20,20,.45)", "#E5484D"].map((b, i) => `<div style="width:64px;height:64px;border-radius:50%;background:${b};display:flex;align-items:center;justify-content:center">${icoS(["<path d='M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z'/><path d='M19 10v2a7 7 0 0 1-14 0v-2'/>", "<path d='m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11'/><rect x='2' y='6' width='14' height='12' rx='2'/>", "<path d='M10.7 13.3a16 16 0 0 0 3.4 2.6l1.3-1.3a2 2 0 0 1 2.1-.5 12.8 12.8 0 0 0 2.8.7A2 2 0 0 1 22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9' transform='rotate(135 12 12)'/>"][i])}</div>`).join("")}</div></div>`;
  }
  /* Kenan's phone: the real lock screen (the owner's wallpaper, the date, 11:59) with the Chairo push that came at 03:12 */
  function kenanPhone() {
    const hostEl = byId("kpHost"); if (!hostEl) return;
    const P = Z.push;
    const ph = IPhone.create(hostEl, { id: "kph", carrier: "BH Mobile", battery: 88, glare: false });
    ph.content.innerHTML = `<div class="lock"><div class="wall"></div><div class="ld">Srijeda, 16. decembar</div><div class="lt"><span style="visibility:visible">11:59</span></div>
      <div class="pn" style="top:236px;opacity:1"><div class="ic">${chairLogo(24, 22, 60)}</div><div class="b"><div class="h"><b>${P.app}</b><span>${P.at}</span></div><div class="m">${P.title}</div><div class="s">${P.body}</div></div></div>
      <div class="sc l">${icoS('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>')}</div>
      <div class="sc r">${icoS('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>')}</div></div>`;
  }
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => (img.style.display = "none"));
    callPhone(); kenanPhone();
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, MPH };
  build();
})();
