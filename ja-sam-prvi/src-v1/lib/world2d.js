/* lib/world2d.js — "Ja sam prvi", drawn in 2D (the flat illustrated "ulica" language of zaradi-vise: solid matte fills, one soft
   shade, no outlines, chunky front-facing figures), shot with a 2.5D MULTIPLANE camera (engine from dijaspora-nova-2d).

   The camera: every set is a stack of flat drawn layers, each at its own depth Z (ref px; the reference plane is Z 1000):
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   so a pan moves near layers faster than far ones (parallax), a dolly scales near layers faster, and a layer the camera passes
   (Z − cz < 60) has swept past the lens and is hidden. New here: a layer may have a MOVING depth (zf(t): the men walking out of the
   door, the banknotes blowing down the street), a visibility (vf(t)) and an opacity (of(t)).
   Sets: SHOP (Leo's shop from inside: the glass door in the back wall, the street seen through it; every interior beat happens
   here, last year and this year), FLAT (Emir in Munich), STREET (Leo's shop from outside, this year: the calm street, the loud one).
   Seek-safe: renderAt(t) is a pure function of t (no Math.random / Date.now / timers); it is driven by a proxy tween on the one
   "main" GSAP timeline (and by hf-seek); every attribute it touches is rewritten every frame. */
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
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  /* a snow cap along the top of a box (deterministic bumps) */
  const snowCap = (x, y, w, th = 16, col = "#F7F9FB") => { let d = `M${x - 4} ${y + 4}`; const n = Math.max(2, Math.round(w / 46));
    for (let i = 0; i <= n; i++) { const xx = x - 4 + (w + 8) * i / n; d += ` Q${f1(xx - (w + 8) / n / 2)} ${f1(y - th - ((i * 7) % 3) * 3)} ${f1(xx)} ${f1(y - th * 0.55)}`; }
    d += ` L${x + w + 4} ${y + 4} Z`; return `<path d="${d}" fill="${col}"/><path d="M${x - 4} ${y + 4} H${x + w + 4}" stroke="#DCE3EA" stroke-width="3"/>`; };
  const mound = (x, y, w, h, col = "#F4F6F8", sh = "#DCE3EA") => `<path d="M${x} ${y} Q${x + w * 0.15} ${y - h} ${x + w * 0.4} ${y - h * 0.8} Q${x + w * 0.62} ${y - h * 1.15} ${x + w * 0.82} ${y - h * 0.7} Q${x + w * 0.95} ${y - h * 0.5} ${x + w} ${y}Z" fill="${col}"/><path d="M${x + w * 0.5} ${y} Q${x + w * 0.75} ${y - h * 0.55} ${x + w} ${y}Z" fill="${sh}"/>`;


  /* ================= the figures ================= */
  const LOOK = {
    emirHome: { shirt: "#7C8BA3", top: "sweater", acc2: "#C9D2DE", hair: "curly", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", browC: "#2a1a12" },
    leo: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310" },
    leoClip: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310", clipper: true },
    /* the loud one: red beanie, a big moustache, a green puffer */
    loud: { shirt: "#2F6B4F", top: "puffer", beanie: "#C8343B", hair: "buzz", hairC: "#2a1d15", stache: "#2a1d15", skin: S.c, pants: "#3a3f4a", boot: "#3a2a20", scarf: "#E7C266", browC: "#2a1d15" },
  };
  /* the crowd: winter jackets, beanies, scarves (deterministic) */
  const JK = ["#5E6B3A", "#7A2E35", "#C9952E", "#2E7A78", "#6B7280", "#7A5234", "#3A3F4A", "#C2453F", "#2F5E46", "#5B4A8A", "#B8946A", "#3F6FB0", "#8C3A5A", "#4E6E8E"];
  const BN = [null, "#C8343B", "#6B7280", "#2B3A55", "#D9A33A", null, "#2E7A78", "#E9E4D8", null, "#7A2E35"];
  const SC = [null, "#E7C266", null, "#2F6B4F", "#C8343B", null, "#F2EFE6", null];
  const HR = ["short", "side", "buzz", "curly", "short", "bald", "side", "buzz"];
  const SKS = [S.a, S.b, S.c, S.a, S.d, S.b];
  const qLook = (i) => ({ shirt: JK[(i * 5 + 2) % JK.length], top: i % 4 === 3 ? "coat" : "puffer", acc2: "#E9E4D8", beanie: BN[(i * 3) % BN.length], scarf: SC[(i * 5) % SC.length],
    hair: HR[i % HR.length], hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c"][i % 4], skin: SKS[(i * 7) % SKS.length], pants: ["#2B3A55", "#3a3f4a", "#4a3c2e"][i % 3], beard: i % 5 === 2, beardC: "#2a1d15", boot: "#3a2a20" });
  /* the men who go home unshaved: the same jackets, no beanie, the wild mop */
  const wLook = (i) => Object.assign(qLook(i + 2), { beanie: null, hair: "wild", hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c"][i % 4] });
  /* the clients in Leo's chair (the time-lapse + this year's turnover): under the cape only the head shows */
  const cLook = (i) => ({ shirt: JK[(i * 3 + 1) % JK.length], hair: ["long", "curly", "side", "short", "fade", "buzz"][i % 6], hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c"][i % 4], skin: SKS[(i * 5 + 1) % SKS.length], beard: i % 4 === 1, beardC: "#2a1d15", pants: "#2B3A55" });

  /* the suitcase (now with the diaspora stickers: D / A / CH ovals and flags) */
  const FLAG = {
    D: (x, y) => rect(x, y, 54, 12, "#1b1b1b") + rect(x, y + 12, 54, 12, "#C8343B") + rect(x, y + 24, 54, 12, "#E7C266"),
    A: (x, y) => rect(x, y, 54, 12, "#C8343B") + rect(x, y + 12, 54, 12, "#F7F5EE") + rect(x, y + 24, 54, 12, "#C8343B"),
    CH: (x, y) => rect(x + 6, y, 40, 36, "#C8343B", 4) + rect(x + 22, y + 6, 8, 24, "#F7F5EE") + rect(x + 14, y + 14, 24, 8, "#F7F5EE"),
  };
  const oval = (x, y, cc) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="19" fill="#F7F5EE"/><ellipse cx="${x}" cy="${y}" rx="30" ry="19" fill="none" stroke="#1b1b1b" stroke-width="3.5"/>` + txt(x, y + 9, cc.length > 1 ? 22 : 26, "#1b1b1b", cc);
  const CC = ["D", "A", "CH", "D", "A", "D", "CH"];
  const suitcase = (x, y, k) => { const col = ["#2A2F3A", "#B8333B", "#E2B04A", "#3F6FB0", "#2F6B4F", "#7A5234"][k % 6], cc = CC[k % CC.length];
    return rect(x - 46, y - 190, 92, 180, col, 14) + rect(x + 22, y - 190, 24, 180, "rgba(0,0,0,.14)", 10)
      + `<path d="M${x - 28} ${y - 160} V${y - 40}" stroke="rgba(0,0,0,.16)" stroke-width="5" stroke-linecap="round"/>`
      + rect(x - 8, y - 260, 8, 74, "#8E979D") + rect(x + 8, y - 260, 8, 74, "#8E979D") + rect(x - 14, y - 268, 36, 14, "#5E676D", 6)
      + circ(x - 30, y - 6, 10, "#2a2a2a") + circ(x + 30, y - 6, 10, "#2a2a2a")
      + FLAG[cc](x - 30, y - 170) + oval(x - 2, y - 92, cc)
      + `<ellipse cx="${x}" cy="${y + 2}" rx="56" ry="7" fill="rgba(0,0,0,.14)"/>`; };
  /* a figure box + (optional) its suitcase standing next to it, in ONE positioned box (they move together) */
  const withCase = (id, L, x, y, k, side = 1, back = false) => P2.el(id, L, x, y, back).replace(/<\/div>$/, `<svg width="140" height="300" viewBox="0 0 140 300" style="position:absolute;left:${side > 0 ? 128 : -110}px;top:${432 - 290}px;overflow:visible" xmlns="http://www.w3.org/2000/svg">${suitcase(70, 290, k)}</svg></div>`);

  /* ================= the CARS (rear view): snowy, tail lights, a big readable foreign plate, exhaust ================= */
  const PLATES = [["CH", "ZH 52 918"], ["D", "HH · DB 1971"], ["S", "KAF 387"], ["A", "W 41.207 K"], ["D", "M · EK 2612"], ["A", "G 7 BIH"], ["D", "S · BH 387"], ["CH", "SG 19 387"], ["D", "F · AS 1990"]];
  const CARC = ["#2E3440", "#8E2F34", "#D9D4C7", "#2F5E8E", "#5C6670", "#1F4A3A", "#B7B9BC", "#6E2A3C", "#C9A04A"];
  function carRear(x, yb, k, w = 620) {
    const h = 400, col = C(CARC[k % CARC.length]), [cc, num] = PLATES[k % PLATES.length], x0 = x - w / 2;
    const glass = C(LIT("#3E5468", "#2C3B52"));
    let s = `<ellipse cx="${x}" cy="${yb + 6}" rx="${w * 0.52}" ry="16" fill="rgba(0,0,0,.2)"/>`;
    s += rect(x0 + 40, yb - 70, 96, 74, C("#1c1f24"), 16) + rect(x0 + w - 136, yb - 70, 96, 74, C("#1c1f24"), 16);   // tyres
    s += `<path d="M${x0 + 70} ${yb - 250} Q${x0 + 96} ${yb - h} ${x0 + 170} ${yb - h} L${x0 + w - 170} ${yb - h} Q${x0 + w - 96} ${yb - h} ${x0 + w - 70} ${yb - 250}Z" fill="${col}"/>`;   // the cabin
    s += `<path d="M${x0 + 96} ${yb - 258} Q${x0 + 116} ${yb - h + 24} ${x0 + 180} ${yb - h + 24} L${x0 + w - 180} ${yb - h + 24} Q${x0 + w - 116} ${yb - h + 24} ${x0 + w - 96} ${yb - 258}Z" fill="${glass}"/>`;
    s += `<path d="M${x0 + 150} ${yb - h + 40} L${x0 + 196} ${yb - h + 40} L${x0 + 150} ${yb - 270}Z" fill="rgba(255,255,255,.14)"/>`;
    s += rect(x0 + 10, yb - 262, w - 20, 210, col, 34);   // the body
    s += rect(x0 + 10, yb - 262, w - 20, 30, "rgba(255,255,255,.1)", 20);
    s += rect(x0 + w - 70, yb - 262, 60, 210, "rgba(0,0,0,.12)", 30);
    s += rect(x0 + 24, yb - 228, 104, 52, C("#B8262E"), 14) + rect(x0 + 34, yb - 220, 48, 22, C(LIT("#E2545A", "#FF8A80")), 8);   // tail lights
    s += rect(x0 + w - 128, yb - 228, 104, 52, C("#B8262E"), 14) + rect(x0 + w - 82, yb - 220, 48, 22, C(LIT("#E2545A", "#FF8A80")), 8);
    s += rect(x0 + 4, yb - 110, w - 8, 64, C("#24272c"), 20);   // the bumper
    /* the plate (EU band; the Swiss one is plain white with a red shield) — big and matte */
    const pw = 270, ph = 66, px = x - pw / 2, py = yb - 196;
    s += rect(px - 6, py - 6, pw + 12, ph + 12, C("#2a2a2a"), 10) + rect(px, py, pw, ph, C("#F7F5EE"), 7);
    if (cc === "CH") s += rect(px + 8, py + 12, 30, 40, C("#C8343B"), 6);
    else s += rect(px, py, 38, ph, C("#2B4DA0"), 7) + rect(px + 30, py, 8, ph, C("#2B4DA0")) + txt(px + 19, py + 56, 22, C("#F7F5EE"), cc) + `<g fill="${C("#F2CF4A")}">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => circ(px + 19 + 11 * Math.cos(i * 0.785), py + 22 + 11 * Math.sin(i * 0.785), 2.2, C("#F2CF4A"))).join("")}</g>`;
    s += `<text x="${px + 42 + (pw - 46) / 2}" y="${py + 50}" font-family="Plus Jakarta Sans" font-weight="800" font-size="44" fill="${C("#141414")}" text-anchor="middle" textLength="${pw - 66}" lengthAdjust="spacingAndGlyphs">${num}</text>`;
    s += snowCap(x0 + 90, yb - h + 4, w - 180, 26) + snowCap(x0 + 20, yb - 262, w - 40, 14);
    s += rect(x0 + 60, yb - 50, 30, 16, C("#5E676D"), 6);   // the exhaust pipe
    return s;
  }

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

  /* ================= the STREET pieces (Leo's Barbershop from outside, Sarajevo) ================= */
  const GY = 600;          // the pavement (ground) line, ref px
  const RY = 640;          // the road (a curb lower)
  const DOOR = { x0: 430, x1: 610, y0: 100 }, WIN = { x0: -380, x1: 380, y0: 90, y1: 450 };
  const slotX = (k) => 330 - 125 * k;
  const BLD = [   // [x0, x1, top, wall, accent, kind]
    [-5600, -4300, -980, "#9AB8C9", "#6F8FA3", "flats"], [-4300, -2900, -900, "#B9C7A5", "#7F9A6A", "flats"], [-2900, -1600, -1240, "#E0A08C", "#B86A55", "kiosk"],
    [-1600, -420, -860, "#EBCB98", "#C8963E", "pekara"], [-420, 820, -1060, "#EFD3AE", "#C99A6A", "leo"], [820, 2000, -960, "#BFD8C8", "#6FA287", "flats"],
    [2000, 3300, -1220, "#E7D7B2", "#B89A5E", "flats"], [3300, 4600, -900, "#D6B3C9", "#A07A92", "flats"],
  ];
  function upperFloors(x0, x1, top, wall, acc) {
    let s = rect(x0, top, x1 - x0, 10 - top + 4, C(wall));
    s += rect(x1 - 70, top, 70, 10 - top, "rgba(0,0,0,.06)");
    s += rect(x0 - 16, top - 30, x1 - x0 + 32, 44, C(acc), 4) + snowCap(x0 - 16, top - 30, x1 - x0 + 32, 26);
    s += rect(x0, -40, x1 - x0, 50, C(acc));   // the band over the ground floor
    const n = Math.max(2, Math.floor((x1 - x0) / 300)), ww = 140, wh = 200;
    for (let r = 0; r < 3; r++) {
      const wy = -300 - r * 300; if (wy - 40 < top + 60) break;
      for (let i = 0; i < n; i++) {
        const wx = x0 + (x1 - x0) * (i + 0.5) / n - ww / 2, lit = ((r * 3 + i * 5 + Math.round(x0)) % 4 === 0);
        s += rect(wx - 12, wy - 12, ww + 24, wh + 24, C("#F4EFE2"), 6) + rect(wx, wy, ww, wh, C(LIT("#BFD9E8", lit ? "#F6C76A" : "#5E7298")), 3);
        s += `<path d="M${wx} ${wy + wh} L${wx + ww} ${wy} L${wx + ww} ${wy + 60} L${wx + 60} ${wy + wh}Z" fill="rgba(255,255,255,${NK > 0.45 ? 0.06 : 0.22})"/>`;
        s += rect(wx + ww / 2 - 4, wy, 8, wh, C("#F4EFE2")) + (lit && NK > 0.45 ? rect(wx + 6, wy + 6, 34, wh - 12, C("#E0884A"), 3) : rect(wx + 6, wy + 6, 30, wh - 12, C("#E9E1D0"), 3));
        s += rect(wx - 20, wy + wh + 10, ww + 40, 16, C("#E4DCCB"), 3) + snowCap(wx - 20, wy + wh + 10, ww + 40, 12);
      }
    }
    return s;
  }
  function groundFloor(x0, x1, wall, acc, kind) {
    let s = rect(x0, 0, x1 - x0, GY, C(wall)) + rect(x0, GY - 30, x1 - x0, 30, "rgba(0,0,0,.08)");
    const w = x1 - x0;
    if (kind === "pekara") {
      s += rect(x0 + 60, 120, w - 300, 330, C("#2B2F36"), 8) + rect(x0 + 74, 134, w - 328, 302, C(LIT("#F3D9A8", "#F6C76A")), 4);
      for (let i = 0; i < 7; i++) s += `<ellipse cx="${x0 + 150 + i * 120}" cy="${380 - (i % 2) * 40}" rx="48" ry="26" fill="${C("#C8873E")}"/><path d="M${x0 + 120 + i * 120} ${372 - (i % 2) * 40} q12 -10 24 0 m10 0 q12 -10 24 0" stroke="${C("#E8B46A")}" stroke-width="5" fill="none"/>`;
      s += rect(x0 + 74, 300, w - 328, 12, C("#9A6B43"));
      s += rect(x1 - 210, 130, 150, GY - 130, C("#6B4527"), 6) + rect(x1 - 196, 146, 122, 250, C(LIT("#BFD9E8", "#F6C76A")), 4) + circ(x1 - 84, 420, 8, C("#E2B550"));
      /* the awning (red + cream stripes) and the PEKARA sign */
      let aw = ""; for (let i = 0; i < 12; i++) aw += rect(x0 + 30 + i * (w - 60) / 12, 40, (w - 60) / 12, 70, C(i % 2 ? "#F4EFE2" : "#C8343B"));
      s += aw + `<path d="M${x0 + 30} 110 ${Array.from({ length: 12 }, (_, i) => `Q${x0 + 30 + (i + 0.5) * (w - 60) / 12} 134 ${x0 + 30 + (i + 1) * (w - 60) / 12} 110`).join(" ")}Z" fill="${C("#C8343B")}"/>` + snowCap(x0 + 30, 40, w - 60, 16);
      s += rect(x0 + 200, -30, w - 400, 64, C("#7A2E35"), 8) + txt(x0 + w / 2, 20, 50, C("#F3D98E"), "PEKARA");
    } else if (kind === "kiosk") {
      s += rect(x0 + 80, 140, w - 160, 300, C("#2B2F36"), 6) + rect(x0 + 94, 154, w - 188, 272, C(LIT("#CFE3EA", "#F6C76A")), 4);
      for (let i = 0; i < 6; i++) s += rect(x0 + 120 + i * 170, 190, 120, 160, C(["#E04848", "#3F6FB0", "#F2C230", "#2E9147", "#8E5BD0", "#F08A3C"][i]), 4) + rect(x0 + 130 + i * 170, 210, 100, 18, "rgba(255,255,255,.5)", 4);
      s += rect(x0 + 60, 40, w - 120, 70, C("#2E7A78"), 8) + txt(x0 + w / 2, 92, 46, C("#F2EFE6"), "TRAFIKA");
      s += snowCap(x0 + 60, 40, w - 120, 14);
    } else {
      /* an apartment entrance + a closed shop */
      s += rect(x0 + 120, 170, 220, GY - 170, C("#6B4527"), 8) + rect(x0 + 140, 190, 80, 180, C(LIT("#BFD9E8", "#F6C76A")), 4) + rect(x0 + 240, 190, 80, 180, C(LIT("#BFD9E8", "#F6C76A")), 4);
      s += rect(x0 + 110, 140, 240, 30, C(acc), 4) + snowCap(x0 + 110, 140, 240, 12);
      s += rect(x0 + 440, 140, w - 560, 300, C("#8E979D"), 6);
      for (let y = 150; y < 440; y += 22) s += rect(x0 + 440, y, w - 560, 4, C("#7A8389"));
      s += rect(x0 + 440, 440, w - 560, 30, C("#5E676D"));
    }
    s += rect(x0, 450, x1 - x0, 6, "rgba(0,0,0,.05)");
    return s;
  }
  /* Leo's shop front: the facade with the window + doorway cut out (the interior shows through), the sign + bulbs, the pole */
  function leoFront() {
    const x0 = -420, x1 = 820;
    let s = `<path fill-rule="evenodd" fill="${C("#F6F4EA")}" d="M${x0} 0 H${x1} V${GY} H${x0}Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>`;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const dx = x0 + 60 + i * 140, dy = 40 + j * 0; if (dx > WIN.x0 - 30 && dx < DOOR.x1 + 30) continue; s += `<path d="M${dx} ${dy + 20} l18 18 l-18 18 l-18 -18Z" fill="${C("#DCE3D6")}"/>`; }
    s += rect(x0, WIN.y1, DOOR.x0 - x0, GY - WIN.y1, C("#22764F")) + rect(x0, WIN.y1, DOOR.x0 - x0, 14, C("#D9B45E"));
    for (let i = 0; i < 5; i++) s += rect(x0 + 30 + i * 160, WIN.y1 + 36, 130, 90, C("#1A6142"), 6);
    s += rect(DOOR.x1, WIN.y1, x1 - DOOR.x1, GY - WIN.y1, C("#22764F")) + rect(DOOR.x1, WIN.y1, x1 - DOOR.x1, 14, C("#D9B45E"));
    /* the window frame (green + gold), mullion, glass, the lettering on the glass */
    s += `<path fill-rule="evenodd" fill="${C("#1A6142")}" d="M${WIN.x0 - 18} ${WIN.y0 - 18} H${WIN.x1 + 18} V${WIN.y1 + 6} H${WIN.x0 - 18}Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z"/>`;
    s += rect(WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0, LIT("rgba(196,226,240,.26)", "rgba(255,214,150,.12)"));
    s += `<path d="M${WIN.x0 + 60} ${WIN.y1} L${WIN.x0 + 260} ${WIN.y0} L${WIN.x0 + 330} ${WIN.y0} L${WIN.x0 + 130} ${WIN.y1}Z M${WIN.x0 + 400} ${WIN.y1} L${WIN.x0 + 560} ${WIN.y0} L${WIN.x0 + 590} ${WIN.y0} L${WIN.x0 + 430} ${WIN.y1}Z" fill="rgba(255,255,255,.16)"/>`;
    s += rect(-9, WIN.y0, 18, WIN.y1 - WIN.y0, C("#1A6142"));
    s += `<text x="${(WIN.x0 + WIN.x1) / 2}" y="${WIN.y0 + 56}" font-family="Plus Jakarta Sans" font-weight="800" font-size="34" fill="${C("#D9B45E")}" text-anchor="middle" letter-spacing="3">FADE · BRADA · STYLING</text>`;
    s += rect(WIN.x0 - 26, WIN.y1, WIN.x1 - WIN.x0 + 52, 18, C("#E9E4D8"), 3) + snowCap(WIN.x0 - 26, WIN.y1, WIN.x1 - WIN.x0 + 52, 12);
    /* the doorway frame */
    s += `<path fill-rule="evenodd" fill="${C("#1A6142")}" d="M${DOOR.x0 - 20} ${DOOR.y0 - 20} H${DOOR.x1 + 20} V${GY} H${DOOR.x0 - 20}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>`;
    s += rect(DOOR.x0 - 20, DOOR.y0 - 20, DOOR.x1 - DOOR.x0 + 40, 8, C("#D9B45E"));
    /* the barber pole (its stripes scroll: #pole-st) */
    s += rect(668, 120, 64, 20, C("#D9B45E"), 8) + rect(668, 430, 64, 20, C("#D9B45E"), 8) + rect(676, 140, 48, 290, C("#F7F7F3"), 4);
    s += `<defs><clipPath id="poleclip${SETN}"><rect x="676" y="140" width="48" height="290" rx="4"/></clipPath></defs><g clip-path="url(#poleclip${SETN})"><g class="polest">${Array.from({ length: 12 }, (_, i) => `<path d="M676 ${100 + i * 40} L724 ${76 + i * 40} L724 ${92 + i * 40} L676 ${116 + i * 40}Z" fill="${C(i % 2 ? "#2B4DA0" : "#C8343B")}"/>`).join("")}</g></g>`;
    s += rect(676, 140, 14, 290, "rgba(255,255,255,.22)") + circ(700, 112, 16, C("#D9B45E")) + rect(640, 268, 36, 10, C("#8E979D"));
    /* the sign: a green box, a gold rim, gold letters, marquee bulbs (they chase: .bl.b0/1/2) */
    s += rect(-400, -210, 1220, 196, C("#0B4A30"), 10) + rect(-392, -204, 1204, 182, C("#135E3E"), 8) + `<rect x="-380" y="-192" width="1180" height="158" rx="6" fill="none" stroke="${C("#D9B45E")}" stroke-width="7"/>`;
    s += `<defs><linearGradient id="gold${SETN}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${C("#F3D98E")}"/><stop offset="1" stop-color="${C("#C99A44")}"/></linearGradient></defs>`;
    s += `<text x="210" y="-76" font-family="Plus Jakarta Sans" font-weight="800" font-size="112" fill="url(#gold${SETN})" text-anchor="middle" textLength="1060" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text>`;
    for (let i = 0; i < 22; i++) for (const by of [-200, -26]) { const bx = -370 + i * 55, k = (i + (by > -100 ? 1 : 0)) % 3; s += circ(bx, by, 6, C("#6E6343")) + `<g class="bl b${k}">${circ(bx, by, 9, LIT("#FFE7A0", "#FFE7A0"), 'opacity=".45"')}${circ(bx, by, 5.5, LIT("#FFF8DC", "#FFFBEA"))}</g>`; }
    s += snowCap(-400, -210, 1220, 22);
    /* the string lights under the sign (a sag between hooks; bulbs red/gold/green twinkle) */
    for (let seg = 0; seg < 6; seg++) {
      const a = -420 + seg * 206.7, b = a + 206.7, my = 40;
      s += `<path d="M${a} 14 Q${(a + b) / 2} ${my + 30} ${b} 14" stroke="${C("#3a3a3a")}" stroke-width="3" fill="none"/>`;
      for (let j = 1; j < 6; j++) { const u = j / 6, bx = lerp(a, b, u), by2 = 14 + 2 * u * (1 - u) * (my + 30 - 14) * 2 * 0.5 + 4; s += `<g class="sl s${(seg + j) % 3}">${circ(bx, by2 + 8, 8, ["#E04848", "#F2C94C", "#3DAA55"][(seg + j) % 3])}</g>`; }
    }
    /* the wall lamp */
    s += rect(770, 90, 12, 40, C("#3a3a3a")) + `<path d="M752 130 H800 L792 170 H760Z" fill="${C("#2B2F36")}"/>` + rect(764, 150, 24, 16, LIT("#FFF3C4", "#FFE7A0"), 3);
    return s;
  }
  /* the glass door (hinged on its left, x 430): frame, glass, the hanging OTVORENO/ZATVORENO sign, the handle, the lock + key */
  function doorPanel(id) {
    const w = DOOR.x1 - DOOR.x0, h = GY - DOOR.y0;
    const body = `<path fill-rule="evenodd" fill="${C("#1E6B47")}" d="M0 0 H${w} V${h} H0Z M16 16 H${w - 16} V${h - 90} H16Z"/>`
      + rect(16, 16, w - 32, h - 106, LIT("rgba(196,226,240,.28)", "rgba(255,214,150,.14)")) + `<path d="M30 ${h - 100} L${w - 50} 20 L${w - 26} 20 L40 ${h - 80}Z" fill="rgba(255,255,255,.17)"/>`
      + rect(0, h - 90, w, 90, C("#1A6142")) + rect(0, h - 90, w, 8, C("#D9B45E")) + rect(10, h - 70, w - 20, 54, C("#145338"), 4)
      + `<path d="M${w / 2 - 50} 150 L${w / 2} 172 M${w / 2 + 50} 150 L${w / 2} 172" stroke="${C("#3a3a3a")}" stroke-width="2.5" fill="none"/>` + circ(w / 2, 148, 6, C("#cfd6da"))
      + `<g transform="translate(0 122)"><g class="dsign"><g class="dsO">${rect(w / 2 - 78, 48, 156, 66, C("#F7F5EE"), 8)}${rect(w / 2 - 78, 48, 156, 66, "none", 8, `stroke="${C("#2E9147")}" stroke-width="5"`)}<text x="${w / 2}" y="94" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="${C("#2E9147")}" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs">OTVORENO</text></g>`
      + `<g class="dsZ" opacity="0">${rect(w / 2 - 78, 48, 156, 66, C("#F7F5EE"), 8)}${rect(w / 2 - 78, 48, 156, 66, "none", 8, `stroke="${C("#C8343B")}" stroke-width="5"`)}<text x="${w / 2}" y="94" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="${C("#C8343B")}" text-anchor="middle" textLength="134" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g></g></g>`
      + rect(w - 34, 200, 14, 110, C("#D9B45E"), 7) + rect(w - 40, 196, 26, 10, C("#B98A34"), 4) + rect(w - 40, 304, 26, 10, C("#B98A34"), 4)
      + circ(w - 27, 344, 14, C("#B98A34")) + circ(w - 27, 344, 9, C("#8E979D")) + `<g class="key">${rect(w - 30, 330, 6, 28, C("#E7C266"), 2)}${circ(w - 27, 324, 10, C("#E7C266"))}${circ(w - 27, 324, 4, C("#B98A34"))}</g>`;
    return `<div class="door" id="${id}" style="left:${DOOR.x0}px;top:${DOOR.y0}px;width:${w}px;height:${h}px">${`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`}</div>`;
  }
  /* the shop interior (seen through the window + the doorway): mirror, chair, price board, wall clock, lamps, checker floor */
  function shopInside(forStreet) {
    let s = rect(-1400, -400, 2900, 1300, C("#F3EFE0")) + rect(-1400, 420, 2900, 140, C("#22764F")) + rect(-1400, 420, 2900, 10, C("#D9B45E"));
    for (let i = -9; i < 11; i++) for (let j = 0; j < 4; j++) s += `<path d="M${i * 140 + 70 * (j % 2)} ${-60 + j * 110} l16 16 l-16 16 l-16 -16Z" fill="${C("#E2E6D8")}"/>`;
    for (let i = -20; i < 24; i++) s += rect(i * 70, 560, 70, 400, C(i % 2 ? "#2B2F36" : "#EDE8DA"));
    /* the gold arched mirror with bulbs + the counter + the green chair */
    const mx = -150;
    s += `<path d="M${mx - 150} 400 V120 Q${mx - 150} -30 ${mx} -30 Q${mx + 150} -30 ${mx + 150} 120 V400Z" fill="${C("#D9B45E")}"/><path d="M${mx - 128} 392 V124 Q${mx - 128} -8 ${mx} -8 Q${mx + 128} -8 ${mx + 128} 124 V392Z" fill="${C("#CFE3EA")}"/><path d="M${mx - 100} 380 L${mx + 60} -4 L${mx + 100} 10 L${mx - 60} 390Z" fill="rgba(255,255,255,.3)"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - i / 8); s += circ(mx + 140 * Math.cos(a), 110 - 130 * Math.sin(a), 8, LIT("#FFF3C4", "#FFF8DC")); }
    s += rect(mx - 190, 400, 380, 30, C("#9A6B43"), 4) + rect(mx - 170, 430, 340, 130, C("#7A5234"));
    s += rect(mx - 70, 250, 140, 190, C("#1E5A3C"), 30) + rect(mx - 90, 420, 180, 50, C("#26805A"), 14) + rect(mx - 10, 470, 20, 90, C("#8E979D")) + rect(mx - 60, 550, 120, 14, C("#5E676D"), 6);
    /* the price board */
    const P = [["Fade", "15 KM"], ["Šišanje", "15 KM"], ["Brada", "8 KM"]];
    s += rect(150, 20, 260, 250, C("#6B4527"), 8) + rect(162, 32, 236, 226, C("#24302A"), 4) + txt(280, 86, 40, C("#F3D98E"), "CIJENE");
    P.forEach(([n, p], i) => { s += `<text x="180" y="${136 + i * 44}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="${C("#F2EFE6")}">${n}</text><text x="384" y="${136 + i * 44}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="${C("#F3D98E")}" text-anchor="end">${p}</text>`; });
    /* the wall clock (its hands turn: .ch-h / .ch-m) */
    s += circ(80, 40, 74, C("#C8343B")) + circ(80, 40, 62, C("#FFFDF6"));
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += rect(80 + 50 * Math.sin(a) - 3, 40 - 50 * Math.cos(a) - 3, 6, 6, C("#1b2b45"), 2); }
    s += `<g class="ch-h"><rect x="76" y="2" width="8" height="42" rx="4" fill="${C("#1b2b45")}"/></g><g class="ch-m"><rect x="77.5" y="-14" width="5" height="58" rx="2.5" fill="${C("#C8343B")}"/></g>` + circ(80, 40, 7, C("#1b2b45"));
    /* lamps + a plant + a shelf */
    for (const lx of [-150, 300, 700]) s += rect(lx - 2, -400, 4, 330, C("#6b6b6b")) + `<path d="M${lx - 56} -26 Q${lx - 56} -76 ${lx} -78 Q${lx + 56} -76 ${lx + 56} -26Z" fill="${C("#1D3F6E")}"/>` + `<ellipse cx="${lx}" cy="-22" rx="26" ry="8" fill="${LIT("#FFF3C4", "#FFF8DC")}"/>`;
    s += rect(760, 380, 90, 110, C("#B86A45"), 8) + circ(780, 360, 40, C("#2E9147")) + circ(830, 340, 46, C("#3DAA55")) + circ(800, 300, 40, C("#2E9147"));
    s += rect(-560, 120, 260, 14, C("#9A6B43")) + [0, 1, 2, 3, 4].map((i) => rect(-550 + i * 50, 60 + (i % 2) * 10, 30, 60 - (i % 2) * 10, C(["#3F6FB0", "#E04848", "#F2C230", "#2E9147", "#8E5BD0"][i]), 6)).join("");
    return s;
  }

  /* ================= SHOP: Leo's shop from INSIDE (the back wall holds the glass door; the street shows through it) ================= */
  const SD = { x0: -200, x1: 200, y0: 60 };   // the double glass door in the back wall
  const SW = { x0: -1560, x1: -1280, y0: 40, y1: 420 };   // a small window left of the mirror (the light: day → dusk)
  const MIR = -950, CHX = -950, REGX = 910, LEOW = 290;    // the mirror + chair, the register, Leo's spot by the door
  const CAL = { x: 390, y: -90, w: 290, h: 430 };
  const NQ = 12, LOUD = 7;   // the crowd inside; the loud one's index
  const QX = [-540, -400, -250, -110, 40, 190, 330, 470, 610, 750, 880, 1010].map((x, i) => x + (i % 2 ? 14 : -10));   // their spots on the floor
  QX[LOUD] = 360;
  const NOUT = 8;   // the men who walk out (unshaved) and the banknotes
  const NNOTE = 10;
  /* one leaf of the glass door (hinged on its outer edge): frame, glass, the push bar, the sign (left) / the sticker (right) */
  function leaf(id, side) {
    const w = 200, h = 540;
    let b = `<path fill-rule="evenodd" fill="#1E6B47" d="M0 0 H${w} V${h} H0Z M18 18 H${w - 18} V${h - 92} H18Z"/>`
      + rect(18, 18, w - 36, h - 110, "rgba(196,226,240,.24)") + `<path d="M${side ? 40 : 30} ${h - 110} L${w - 40} 30 L${w - 20} 30 L${side ? 60 : 50} ${h - 100}Z" fill="rgba(255,255,255,.18)"/>`
      + rect(0, h - 92, w, 92, "#1A6142") + rect(0, h - 92, w, 8, "#D9B45E") + rect(10, h - 74, w - 20, 56, "#145338", 4)
      + rect(side ? 18 : w - 34, 230, 16, 120, "#D9B45E", 8);
    if (!side) b += `<g class="dsign"><path d="M${w / 2 - 44} 40 L${w / 2} 14 L${w / 2 + 44} 40" stroke="#3a3a3a" stroke-width="2.5" fill="none"/>${circ(w / 2, 12, 5, "#cfd6da")}`
      + `<g class="dsZ">${rect(w / 2 - 80, 40, 160, 60, "#F7F5EE", 8)}${rect(w / 2 - 80, 40, 160, 60, "none", 8, 'stroke="#C8343B" stroke-width="5"')}<text x="${w / 2}" y="81" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="#C8343B" text-anchor="middle" textLength="134" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g>`
      + `<g class="dsO" opacity="0">${rect(w / 2 - 80, 40, 160, 60, "#F7F5EE", 8)}${rect(w / 2 - 80, 40, 160, 60, "none", 8, 'stroke="#2E9147" stroke-width="5"')}<text x="${w / 2}" y="81" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="#2E9147" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs">OTVORENO</text></g></g>`;
    /* this year: the Chairo sticker on the glass (the chair mark + the word + the Besplatno pill), matte, small, in the world */
    else b += `<g class="stk" opacity="0" transform="translate(${w / 2} 170)"><g class="stkIn"><rect x="-74" y="-62" width="148" height="132" rx="22" fill="#F2EFE6"/>`
      + `<g transform="translate(-27 -54) scale(0.098)"><g fill="none" stroke="#141414" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" transform="translate(-232 -262)">${LOGO_PATHS}</g></g>`
      + `<text x="0" y="28" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#141414" text-anchor="middle" letter-spacing="-1">Chairo</text>`
      + `<rect x="-58" y="38" width="116" height="24" rx="12" fill="#E7C266"/><text x="0" y="56" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#141414" text-anchor="middle">Besplatno</text></g></g>`;
    return `<div class="door" id="${id}" style="left:${side ? 0 : SD.x0}px;top:${SD.y0}px;width:${w}px;height:${h}px;transform-origin:${side ? "100%" : "0"} 50%"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${b}</svg></div>`;
  }
  function shopSet(name) {
    NK = 0; SETN = name;
    /* far outside: the sky + the houses across the street (seen through the door + the window) */
    let out = `<defs><linearGradient id="osky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3F9FD6"/><stop offset=".6" stop-color="#8CCBEA"/><stop offset="1" stop-color="#DCEFF3"/></linearGradient></defs>` + rect(-9000, -6000, 18000, 7000, "url(#osky)");
    for (let i = 0; i < 16; i++) { const x = -5200 + i * 680, h = 1500 + ((i * 41) % 5) * 260, cl = ["#E0A08C", "#BFD8C8", "#EBCB98", "#D6B3C9", "#C4DAE5", "#E7D7B2"][i % 6];
      out += rect(x, 700 - h, 620, h + 900, cl) + rect(x + 500, 700 - h, 120, h + 900, "rgba(0,0,0,.06)") + snowCap(x, 700 - h, 620, 34);
      for (let r = 0; r < Math.floor(h / 300); r++) for (let k = 0; k < 2; k++) out += rect(x + 100 + k * 260, 780 - h + r * 300, 150, 190, "#F4EFE2", 4) + rect(x + 114 + k * 260, 794 - h + r * 300, 122, 162, "#BFD9E8", 3); }
    out += rect(-9000, 700, 18000, 3000, "#E7EAEC");
    const Lout = svgAt(-9000, -6000, 18000, 9800, out);
    /* the street right outside: the road, parked cars (foreign plates), the snow banks, a lamp post */
    let st = rect(-6000, 560, 12000, 140, "#4A5055") + rect(-6000, 690, 12000, 40, "#F6F7F7") + rect(-6000, 726, 12000, 2000, "#E7EAEC");
    for (let i = -12; i < 12; i++) st += rect(i * 420, 620, 200, 22, "#EDE5C6", 6);
    st += carRear(-1150, 600, 2, 600) + carRear(-420, 600, 4, 600) + carRear(1200, 600, 6, 600) + carRear(1900, 600, 0, 600);
    for (let i = -10; i < 10; i++) st += mound(i * 560 + ((i * 97) % 160), 740, 360, 80 + ((i * 13) % 40));
    st += rect(560, -900, 30, 1640, "#4E585E") + rect(520, -940, 110, 44, "#2E3440", 10) + snowCap(520, -940, 110, 16);
    const Lst = svgAt(-6000, -1200, 12000, 4000, st);
    /* the crowd outside (front: they face the door = us), far row + near row, with suitcases; at the hook only */
    let far = ""; for (let i = 0; i < 11; i++) far += withCase(`of${i}-${name}`, qLook(i + 11), -760 + i * 150, 600, i + 3, i % 2 ? 1 : -1);
    let nearO = ""; for (let i = 0; i < 7; i++) nearO += withCase(`on${i}-${name}`, qLook(i + 4), -430 + i * 140, 600, i, i % 2 ? -1 : 1);
    /* the faces squashed on the glass (right behind it) */
    let faces = ""; for (let i = 0; i < 3; i++) faces += P2.el(`fg${i}-${name}`, qLook([0, 7, 9][i]), [-112, 4, 116][i], 560);
    /* the men who walk out (back view) and the banknotes: each its own layer, with a moving depth; an OUTSIDE copy (behind the wall)
       and an INSIDE copy (in front of it) */
    const leaverHTML = (i, side) => P2.el(`lv${side}${i}-${name}`, wLook(i), 0, 600, true);
    const NOTEC = [["#7FB07A", "#4E7F4A"], ["#E0A24A", "#A86E26"], ["#8FA6D6", "#56689E"], ["#D88A9A", "#9E5462"]];
    const noteHTML = (i, side) => { const [a, b] = NOTEC[i % 4]; return svgAt(-60, -40, 120, 80, `<g class="note" id="nt${side}${i}-${name}">${rect(-48, -24, 96, 48, a, 6)}${rect(-40, -17, 80, 34, "none", 4, `stroke="${b}" stroke-width="3"`)}${circ(-20, 0, 11, b)}<text x="18" y="9" font-family="Plus Jakarta Sans" font-weight="800" font-size="22" fill="${b}" text-anchor="middle">50</text></g>`); };
    const LV = (side) => Array.from({ length: NOUT }, (_, i) => ({ Z: 1500, html: leaverHTML(i, side), zf: (t) => LVZ(i, t), vf: (t) => LVON(i, t, side) }));
    const NT = (side) => Array.from({ length: NNOTE }, (_, i) => ({ Z: 1500, html: noteHTML(i, side), zf: (t) => NTZ(i, t), vf: (t) => NTON(i, t, side) }));
    /* the dusk veil over the outside (the time-lapse: day → dusk), only seen through the door + the window */
    const Lveil = svgAt(-9000, -6000, 18000, 9800, rect(-9000, -6000, 18000, 9800, "rgb(44,52,112)"));
    /* THE BACK WALL: cream wall, green wainscot, the door + the window cut out, the sign, the clock, the pole, the mirror, the
       price board, the calendar, the shelves; the checker floor */
    const cut = `M${SD.x0} ${SD.y0} H${SD.x1} V${GY} H${SD.x0}Z M${SW.x0} ${SW.y0} H${SW.x1} V${SW.y1} H${SW.x0}Z`;
    let w = `<path fill-rule="evenodd" fill="#F3EFE0" d="M-4000 -3000 H4000 V${GY} H-4000Z ${cut}"/>`;
    for (let i = -24; i < 26; i++) for (let j = 0; j < 9; j++) { const x = i * 150 + 75 * (j % 2), y = -1000 + j * 130; if (x > SD.x0 - 40 && x < SD.x1 + 40 && y > SD.y0 - 60) continue; if (x > SW.x0 - 30 && x < SW.x1 + 30 && y > SW.y0 - 40 && y < SW.y1 + 20) continue; w += `<path d="M${x} ${y} l14 14 l-14 14 l-14 -14Z" fill="#E2E6D8"/>`; }
    /* the wainscot (green panels, gold rail), around the door */
    w += `<path fill-rule="evenodd" fill="#22764F" d="M-4000 430 H4000 V${GY} H-4000Z M${SD.x0 - 24} 420 H${SD.x1 + 24} V${GY} H${SD.x0 - 24}Z"/>` + rect(-4000, 430, SD.x0 - 24 + 4000, 12, "#D9B45E") + rect(SD.x1 + 24, 430, 4000, 12, "#D9B45E");
    for (let i = -26; i < 26; i++) { const x = i * 160 + 20; if (x + 130 > SD.x0 - 30 && x < SD.x1 + 30) continue; w += rect(x, 462, 130, 110, "#1A6142", 6); }
    /* the door frame (green + gold) */
    w += `<path fill-rule="evenodd" fill="#1A6142" d="M${SD.x0 - 26} ${SD.y0 - 26} H${SD.x1 + 26} V${GY} H${SD.x0 - 26}Z M${SD.x0} ${SD.y0} H${SD.x1} V${GY} H${SD.x0}Z"/>` + rect(SD.x0 - 26, SD.y0 - 26, SD.x1 - SD.x0 + 52, 8, "#D9B45E");
    /* the window (left): frame, mullion */
    w += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${SW.x0 - 22} ${SW.y0 - 22} H${SW.x1 + 22} V${SW.y1 + 22} H${SW.x0 - 22}Z M${SW.x0} ${SW.y0} H${SW.x1} V${SW.y1} H${SW.x0}Z"/>` + rect((SW.x0 + SW.x1) / 2 - 7, SW.y0, 14, SW.y1 - SW.y0, "#FFFDF6") + rect(SW.x0 - 40, SW.y1 + 18, SW.x1 - SW.x0 + 80, 22, "#E9E1D0", 4) + rect(SW.x0, SW.y0, SW.x1 - SW.x0, SW.y1 - SW.y0, "rgba(196,226,240,.18)");
    /* the digital clock over the door (07:59 → 08:00 at the hook; it races through the time-lapse) */
    w += rect(-150, -86, 300, 112, "#1b2420", 16) + rect(-138, -74, 276, 88, "#0f1513", 10) + `<text class="dclk" x="0" y="-6" font-family="Plus Jakarta Sans" font-weight="800" font-size="76" fill="#E86870" text-anchor="middle" letter-spacing="2">07:59</text>`;
    /* the sign inside, over the door: LEO'S BARBERSHOP (green box, gold rim, gold letters, chasing bulbs) */
    w += rect(-500, -420, 1000, 200, "#0B4A30", 12) + rect(-492, -412, 984, 184, "#135E3E", 10) + `<rect x="-480" y="-400" width="960" height="160" rx="8" fill="none" stroke="#D9B45E" stroke-width="7"/>`;
    w += `<defs><linearGradient id="goldS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3D98E"/><stop offset="1" stop-color="#C99A44"/></linearGradient></defs>`;
    w += `<text x="0" y="-286" font-family="Plus Jakarta Sans" font-weight="800" font-size="104" fill="url(#goldS)" text-anchor="middle" textLength="880" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text>`;
    for (let i = 0; i < 18; i++) for (const by of [-410, -230]) { const bx = -470 + i * 55.3, k = (i + (by > -300 ? 1 : 0)) % 3; w += circ(bx, by, 6, "#6E6343") + `<g class="bl b${k}">${circ(bx, by, 9, "#FFE7A0", 'opacity=".45"')}${circ(bx, by, 5.5, "#FFF8DC")}</g>`; }
    /* the string lights along the top */
    for (let seg = 0; seg < 14; seg++) { const a = -2400 + seg * 350, b = a + 350; w += `<path d="M${a} -560 Q${(a + b) / 2} -500 ${b} -560" stroke="#3a3a3a" stroke-width="3" fill="none"/>`;
      for (let j = 1; j < 5; j++) { const u = j / 5; w += `<g class="sl s${(seg + j) % 3}">${circ(lerp(a, b, u), -560 + 4 * u * (1 - u) * 60 + 6, 9, ["#E04848", "#F2C94C", "#3DAA55"][(seg + j) % 3])}</g>`; } }
    /* the barber pole left of the door (its stripes scroll) */
    w += rect(-372, 70, 64, 20, "#D9B45E", 8) + rect(-372, 380, 64, 20, "#D9B45E", 8) + rect(-364, 90, 48, 290, "#F7F7F3", 4);
    w += `<defs><clipPath id="poleclipS"><rect x="-364" y="90" width="48" height="290" rx="4"/></clipPath></defs><g clip-path="url(#poleclipS)"><g class="polest">${Array.from({ length: 12 }, (_, i) => `<path d="M-364 ${50 + i * 40} L-316 ${26 + i * 40} L-316 ${42 + i * 40} L-364 ${66 + i * 40}Z" fill="${i % 2 ? "#2B4DA0" : "#C8343B"}"/>`).join("")}</g></g>`;
    w += rect(-364, 90, 14, 290, "rgba(255,255,255,.22)") + circ(-340, 62, 16, "#D9B45E");
    /* the mirror (gold arch, bulbs) over the chair + the counter under it; the TALLY marker strokes on the glass */
    w += `<path d="M${MIR - 170} 420 V110 Q${MIR - 170} -60 ${MIR} -60 Q${MIR + 170} -60 ${MIR + 170} 110 V420Z" fill="#D9B45E"/><path d="M${MIR - 146} 410 V114 Q${MIR - 146} -36 ${MIR} -36 Q${MIR + 146} -36 ${MIR + 146} 114 V410Z" fill="#CFE3EA"/><path d="M${MIR - 120} 400 L${MIR + 50} -30 L${MIR + 100} -10 L${MIR - 70} 405Z" fill="rgba(255,255,255,.28)"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - i / 8); w += circ(MIR + 158 * Math.cos(a), 100 - 150 * Math.sin(a), 8, "#FFF3C4"); }
    for (let g = 0; g < 4; g++) { const gx = MIR - 118 + g * 62, gy = 12;
      for (let k = 0; k < 4; k++) w += `<path class="tally" data-i="${g * 5 + k}" d="M${gx + k * 11} ${gy} L${gx + k * 11 + 2} ${gy + 56}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0"/>`;
      w += `<path class="tally" data-i="${g * 5 + 4}" d="M${gx - 8} ${gy + 46} L${gx + 44} ${gy + 10}" stroke="#E86870" stroke-width="6" stroke-linecap="round" opacity="0"/>`; }
    w += rect(MIR - 210, 410, 420, 30, "#9A6B43", 4) + rect(MIR - 190, 440, 380, 160, "#7A5234") + rect(MIR - 175, 455, 170, 130, "#8A5E3A", 4) + rect(MIR + 5, 455, 170, 130, "#8A5E3A", 4);
    /* the wall clock over the mirror (its hands race through the time-lapse) */
    w += circ(MIR + 330, -250, 74, "#C8343B") + circ(MIR + 330, -250, 62, "#FFFDF6");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; w += rect(MIR + 330 + 50 * Math.sin(a) - 3, -250 - 50 * Math.cos(a) - 3, 6, 6, "#1b2b45", 2); }
    w += `<g class="ch-h"><rect x="${MIR + 326}" y="-288" width="8" height="42" rx="4" fill="#1b2b45"/></g><g class="ch-m"><rect x="${MIR + 327.5}" y="-304" width="5" height="58" rx="2.5" fill="#C8343B"/></g>` + circ(MIR + 330, -250, 7, "#1b2b45");
    /* the shelf (products) between the mirror and the pole */
    w += rect(-700, 160, 240, 14, "#9A6B43") + [0, 1, 2, 3].map((i) => rect(-690 + i * 56, 96 + (i % 2) * 12, 34, 64 - (i % 2) * 12, ["#3F6FB0", "#E04848", "#F2C230", "#2E9147"][i], 7)).join("");
    w += rect(-700, -20, 240, 14, "#9A6B43") + rect(-680, -110, 90, 90, "#B86A45", 8) + circ(-650, -130, 42, "#2E9147") + circ(-610, -150, 36, "#3DAA55") + rect(-570, -70, 80, 50, "#F4F4F0", 6);
    /* the calendar right of Leo's spot: two pages (DECEMBAR 2025 / 2026), the 2026 page carries the ✓ marks for 23–30 */
    const page = (yr, first, cls, op) => {
      let s = `<g class="${cls}" opacity="${op}">` + rect(CAL.x, CAL.y, CAL.w, CAL.h, "#FFFDF6", 10) + rect(CAL.x, CAL.y, CAL.w, 86, "#C8343B", 10) + rect(CAL.x, CAL.y + 70, CAL.w, 16, "#C8343B");
      s += txt(CAL.x + CAL.w / 2, CAL.y + 50, 40, "#F2EFE6", "DECEMBAR") + txt(CAL.x + CAL.w / 2, CAL.y + 78, 20, "#F3D98E", yr);
      ["P", "U", "S", "Č", "P", "S", "N"].forEach((d, i) => (s += txt(CAL.x + 30 + i * 38.5, CAL.y + 116, 18, "#7A8794", d)));
      for (let d = 1; d <= 31; d++) { const k = d - 1 + first, x = CAL.x + 30 + (k % 7) * 38.5, y = CAL.y + 152 + Math.floor(k / 7) * 46, hot = d >= 23 && d <= 30;
        if (hot) s += rect(x - 17, y - 24, 34, 32, cls === "cal26" ? "rgba(46,145,71,.12)" : "rgba(200,52,59,.12)", 6);
        s += `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="20" fill="${d === 23 ? "#C8343B" : "#1b2b45"}" text-anchor="middle">${d}</text>`;
        if (hot && cls === "cal26") s += `<path class="chk" data-i="${d - 23}" d="M${x - 13} ${y - 10} L${x - 3} ${y} L${x + 15} ${y - 22}" stroke="#2E9147" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0"/>`; }
      return s + "</g>"; };
    w += rect(CAL.x + CAL.w / 2 - 6, CAL.y - 26, 12, 30, "#8E979D") + `<g class="calpg">${page("2025", 0, "cal25", 1)}${page("2026", 1, "cal26", 0)}</g>`;
    /* the price board over the register: the one price that matters */
    w += rect(740, -80, 360, 300, "#6B4527", 10) + rect(752, -68, 336, 276, "#24302A", 6) + txt(920, -18, 40, "#F3D98E", "CIJENE");
    [["Muško šišanje", "15 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].forEach(([n, p], i) => { const y = 42 + i * 56;
      if (!i) w += rect(758, y - 36, 324, 48, "rgba(231,194,102,.16)", 6);
      w += `<text x="768" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F2EFE6">${n}</text><text x="1076" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F3D98E" text-anchor="end">${p}</text>`; });
    /* a coat hook (scarves) + a plant on the far right */
    w += rect(1180, -150, 200, 14, "#9A6B43") + [0, 1].map((k) => `<path d="M${1210 + k * 90} -136 q-36 180 0 320 h64 q36 -140 0 -320z" fill="${["#2B3A55", "#C9952E"][k]}"/>`).join("");
    /* the floor */
    w += rect(-4000, GY, 8000, 3000, "#EDE8DA"); for (let r = 0; r < 14; r++) for (let i = -40; i < 40; i++) if ((i + r) % 2) w += rect(i * 90, GY + r * 60, 90, 60, "#2B2F36");
    const Lwall = svgAt(-4000, -3000, 8000, 7000, w) + leaf(`dl-${name}`, 0) + leaf(`dr-${name}`, 1);
    /* Leo by the door (the hook: the keys → pressed flat on the wall; the turn: calm with his phone) */
    const Lleo = P2.el(`leoW-${name}`, LOOK.leo, LEOW, GY) + P2.el(`leoT-${name}`, LOOK.leo, LEOW, GY);
    /* the chair (+ the client under the cape) and Leo cutting */
    const CO = CHX - 60;
    const chairBack = rect(CO - 60, 160, 240, 300, "#1E5A3C", 40) + rect(CO - 40, 180, 200, 40, "#26805A", 16);
    const chairFront = rect(CO - 110, 440, 340, 70, "#26805A", 22) + rect(CO - 130, 420, 40, 110, "#1E5A3C", 16) + rect(CO + 190, 420, 40, 110, "#1E5A3C", 16) + rect(CO + 40, 510, 40, 100, "#8E979D") + `<ellipse cx="${CO + 60}" cy="612" rx="130" ry="18" fill="#5E676D"/>` + rect(CO - 10, 560, 140, 16, "#8E979D", 6);
    const capeSvg = `<g transform="translate(${CO} 0)"><path d="M-14 356 Q60 380 134 356 L196 560 Q60 584 -76 560Z" fill="#F7F7F3"/><path d="M20 380 Q10 470 -20 566 L0 568 Q30 470 34 384Z M100 380 Q110 470 140 566 L120 568 Q90 470 86 384Z" fill="#ECECE5"/><path d="M-6 352 Q60 376 126 352 L126 368 Q60 392 -6 368Z" fill="#E8E8E0"/></g>`;
    let clips = ""; for (let i = 0; i < 14; i++) clips += `<rect class="clipbit" data-k="${i}" width="10" height="5" rx="2" fill="#2a1a12"/>`;
    let clients = ""; for (let i = 0; i < 8; i++) clients += P2.el(`cl${i}-${name}`, cLook(i), CHX, GY);
    const Lchair = svgAt(CO - 200, 100, 600, 600, chairBack) + clients + svgAt(CO - 200, 300, 600, 400, capeSvg + chairFront + `<g transform="translate(${CO} 0)">${clips}</g>`);
    const LleoC = P2.el(`leoC-${name}`, LOOK.leoClip, CHX - 230, GY);
    /* the crowd inside (each with his suitcase) */
    let crowd = ""; for (let i = 0; i < NQ; i++) crowd += withCase(`q${i}-${name}`, i === LOUD ? LOOK.loud : qLook(i), 0, GY, i, i % 3 === 0 ? -1 : 1);
    /* the counter + the register (its display: −750,00 KM last year, +750,00 KM this year; 50 × 15 KM on the small line) */
    let ct = rect(REGX - 260, 420, 520, 40, "#9A6B43", 8) + rect(REGX - 240, 460, 480, 200, "#C8343B", 6) + rect(REGX - 220, 480, 210, 160, "#B02E35", 6) + rect(REGX + 10, 480, 210, 160, "#B02E35", 6);
    ct += rect(REGX - 130, 300, 260, 124, "#2B2F36", 14) + rect(REGX - 116, 312, 232, 76, "#17201C", 8) + rect(REGX - 150, 392, 300, 34, "#3A3F4A", 8) + rect(REGX - 60, 404, 120, 12, "#1b1b1b", 4);
    ct += `<text class="regS" x="${REGX}" y="334" font-family="Plus Jakarta Sans" font-weight="700" font-size="18" fill="#9fb3a8" text-anchor="middle"></text><text class="regT" x="${REGX}" y="378" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#E86870" text-anchor="middle" letter-spacing="-1">0,00 KM</text>`;
    ct += rect(REGX + 150, 330, 60, 94, "#3A3F4A", 8) + [0, 1, 2].map((r) => [0, 1].map((k) => rect(REGX + 158 + k * 24, 340 + r * 24, 18, 16, "#8E979D", 3)).join("")).join("");
    const Lcount = svgAt(REGX - 300, 280, 600, 400, ct);
    /* the foreground (passes the lens): a coat stand, the waiting bench, a big plant; the hanging lamps up top */
    let fg = rect(-1750, -120, 22, 740, "#3a3a3a") + `<path d="M-1739 -100 q-80 160 -10 420 h40 q60 -260 -30 -420z" fill="#7A2E35"/><path d="M-1730 -80 q70 120 30 380 h-36 q-40 -220 6 -380z" fill="#2B3A55"/>` + rect(-1810, 600, 160, 24, "#3a3a3a", 10);
    fg += rect(-1500, 440, 520, 50, "#9A6B43", 14) + rect(-1480, 490, 30, 130, "#6B4527") + rect(-1030, 490, 30, 130, "#6B4527") + rect(-1500, 300, 520, 60, "#7A5234", 14);
    fg += rect(1420, 420, 170, 200, "#B86A45", 14) + circ(1460, 380, 90, "#2E9147") + circ(1550, 340, 100, "#3DAA55") + circ(1490, 270, 80, "#2E9147");
    const Lfg = svgAt(-1600, -1000, 3400, 1700, fg);
    let nr = ""; for (const lx of [-1500, -600, 300, 1200]) nr += rect(lx - 3, -2200, 6, 1500, "#6b6b6b") + `<path d="M${lx - 110} -640 Q${lx - 110} -740 ${lx} -744 Q${lx + 110} -740 ${lx + 110} -640Z" fill="#1D3F6E"/><ellipse cx="${lx}" cy="-634" rx="54" ry="14" fill="#FFF3C4"/>`;
    const Lnear = svgAt(-1700, -2300, 3400, 1800, nr);
    const set = makeSet(name, [
      { Z: 9000, html: Lout }, { snow: 1, Z: 3200 }, { Z: 2300, html: Lst }, { snow: 2, Z: 2000 },
      { Z: 1900, html: far, id: `ofar-${name}` }, ...LV("o"), ...NT("o"), { Z: 1560, html: nearO, id: `onear-${name}` }, { Z: 1470, html: faces, id: `ofaces-${name}` },
      { Z: 1405, html: Lveil, of: (t) => 0.42 * DUSK(t) },
      { Z: 1400, html: Lwall }, { Z: 1392, html: Lleo }, { Z: 1320, html: LleoC }, { Z: 1300, html: Lchair },
      { Z: 1230, html: crowd }, ...LV("i"), { Z: 1100, html: Lcount }, ...NT("i"),
      { Z: 880, html: Lfg }, { snow: 4, Z: 760, of: (t) => WHIRL(t) }, { Z: 560, html: Lnear }, { snow: 3, Z: 420, of: (t) => 0.55 * WHIRL(t) },
    ]);
    return set;
  }

  /* ================= FLAT: Emir in Munich, December evening: the roofline + the TV tower, the suitcase, DECEMBAR 2026 ================= */
  function flatSet(name) {
    NK = 0;
    let out = `<defs><linearGradient id="msky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2F4E8C"/><stop offset=".6" stop-color="#6E8FC6"/><stop offset="1" stop-color="#E9B48A"/></linearGradient></defs>` + rect(-8000, -6000, 16000, 9000, "url(#msky)");
    out += rect(940, -2400, 70, 2600, "#C9D1DC") + `<ellipse cx="975" cy="-1900" rx="150" ry="44" fill="#AEB8C6"/><rect x="890" y="-1950" width="170" height="50" rx="20" fill="#C9D1DC"/>` + rect(965, -2700, 20, 320, "#9AA3B0") + circ(975, -2710, 12, "#E04848");
    for (let i = 0; i < 12; i++) { const x = -3000 + i * 520, h = 380 + ((i * 47) % 5) * 70, w = 480;
      out += rect(x, 420 - h, w, h + 600, ["#E8D6B8", "#D9C3A0", "#EADFC9", "#CDB894"][i % 4]);
      out += `<path d="M${x - 30} ${430 - h} L${x + w / 2} ${150 - h} L${x + w + 30} ${430 - h}Z" fill="${["#B8563B", "#9E4A34", "#C26A45"][i % 3]}"/><path d="M${x - 30} ${430 - h} L${x + w / 2} ${150 - h} L${x + w / 2} ${190 - h} L${x + 10} ${420 - h}Z" fill="#F4F6F8"/><path d="M${x + w / 2} ${150 - h} L${x + w + 30} ${430 - h} L${x + w - 10} ${420 - h} L${x + w / 2} ${190 - h}Z" fill="#DCE3EA"/>`;
      out += rect(x + w / 2 - 40, 300 - h, 80, 90, "#EADFC9") + `<path d="M${x + w / 2 - 54} ${304 - h} L${x + w / 2} ${250 - h} L${x + w / 2 + 54} ${304 - h}Z" fill="#F4F6F8"/>` + rect(x + w / 2 - 24, 320 - h, 48, 50, (i % 3) ? "#F6C76A" : "#5E7298");
      out += rect(x + 60 + (i % 3) * 90, 180 - h, 40, 130, "#8A4A36") + snowCap(x + 60 + (i % 3) * 90, 180 - h, 40, 12);
      for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) out += rect(x + 50 + k * 150, 500 - h + r * 170, 80, 110, (r + k + i) % 3 ? "#F6C76A" : "#7A8FB8"); }
    for (let i = 0; i < 9; i++) { const x = -2600 + i * 700; out += rect(x - 12, 200, 24, 400, "#6B4527") + circ(x, 150, 120, "#E6EDF2") + circ(x - 70, 210, 80, "#D3DEE7") + circ(x + 80, 200, 90, "#F4F6F8"); }
    out += rect(-8000, 560, 16000, 3000, "#E7EAEC");
    const Lout = svgAt(-8000, -6000, 16000, 9600, `<g transform="translate(0 -200)">${out}</g>`);
    const W0 = { x0: -600, x1: 140, y0: -620, y1: 160 };
    let wall = `<path fill-rule="evenodd" fill="#E8E1CF" d="M-4000 -3000 H4000 V700 H-4000Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>`;
    wall += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${W0.x0 - 24} ${W0.y0 - 24} H${W0.x1 + 24} V${W0.y1 + 24} H${W0.x0 - 24}Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>` + rect((W0.x0 + W0.x1) / 2 - 8, W0.y0, 16, W0.y1 - W0.y0, "#FFFDF6") + rect(W0.x0 - 50, W0.y1 + 20, W0.x1 - W0.x0 + 100, 24, "#D9D2C0", 4);
    wall += rect(W0.x0 - 20, W0.y1 + 70, W0.x1 - W0.x0 + 40, 150, "#F4F4F0", 8); for (let i = 0; i < 12; i++) wall += rect(W0.x0 + i * 64, W0.y1 + 80, 12, 130, "#DCDCD6", 4);
    /* the calendar: DECEMBAR 2026 (starts on a Tuesday), the 23rd circled */
    const CX = 230, CY = -600, CW = 380;
    wall += rect(CX + CW / 2 - 6, CY - 30, 12, 30, "#8E979D") + rect(CX, CY, CW, 470, "#FFFDF6", 8) + rect(CX, CY, CW, 110, "#C8343B", 8) + rect(CX, CY + 90, CW, 20, "#C8343B");
    wall += txt(CX + CW / 2, CY + 74, 52, "#F2EFE6", "DECEMBAR") + txt(CX + CW / 2, CY + 150, 30, "#7A8794", "2026");
    ["P", "U", "S", "Č", "P", "S", "N"].forEach((d, i) => (wall += txt(CX + 34 + i * 52, CY + 196, 22, "#7A8794", d)));
    for (let d = 1; d <= 31; d++) { const k = d, x = CX + 34 + (k % 7) * 52, y = CY + 240 + Math.floor(k / 7) * 46; if (d === 23) wall += `<circle cx="${x}" cy="${y - 8}" r="22" fill="none" stroke="#C8343B" stroke-width="5"/>`; wall += `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="${k % 7 === 6 ? "#C8343B" : "#1b2b45"}" text-anchor="middle">${d}</text>`; }
    wall += rect(-1300, -300, 420, 16, "#9A6B43") + rect(-1280, -380, 70, 80, "#B86A45", 8) + circ(-1245, -410, 46, "#2E9147") + rect(-1180, -400, 40, 100, "#3F6FB0", 6) + rect(-1130, -390, 36, 90, "#F2C230", 6) + rect(-1080, -360, 140, 60, "#FFFDF6", 6) + rect(-1070, -352, 120, 44, "#8CCBEA", 4);
    wall += rect(760, -300, 140, 14, "#8E979D") + `<path d="M800 -286 Q790 -100 820 60 L860 60 Q880 -100 860 -286Z" fill="#C8343B"/>`;
    wall += rect(-1500, -500, 16, 1100, "#4E585E") + `<path d="M-1570 -500 Q-1492 -640 -1414 -500Z" fill="#F2D58A"/>`;
    wall += rect(-4000, 560, 8000, 3000, "#C9A27A"); for (let i = -30; i < 30; i++) wall += rect(i * 160, 560, 6, 3000, "#B98F66");
    const Lwall = svgAt(-4000, -3000, 8000, 7000, wall);
    const Lemir = P2.el(`emirH-${name}`, LOOK.emirHome, -60, GY);
    /* the packed suitcase (D sticker) on the floor next to him + a duffel */
    const Lcase = svgAt(-500, 200, 1000, 500, suitcase(170, 600, 3) + `<path d="M-330 600 Q-340 500 -230 500 L-90 500 Q20 500 10 600Z" fill="#2B3A55"/><path d="M-250 500 Q-160 430 -70 500" stroke="#1b2b45" stroke-width="12" fill="none"/>`);
    let fg = rect(-1700, 520, 900, 60, "#9A6B43", 10) + rect(-1660, 580, 40, 800, "#7A5234") + rect(-1120, 430, 110, 100, "#F4F4F0", 14) + rect(-1012, 456, 30, 50, "none", 12, 'stroke="#F4F4F0" stroke-width="12"') + rect(-1110, 440, 90, 16, "#7A5234", 6);
    fg += rect(-1500, 380, 280, 150, "#2B2F36", 8) + rect(-1488, 392, 256, 126, "#3F6FB0", 4);
    fg += rect(1020, 400, 150, 170, "#B86A45", 12) + circ(1060, 360, 80, "#2E9147") + circ(1140, 320, 90, "#3DAA55") + circ(1090, 260, 70, "#2E9147");
    const Lfg = svgAt(-1800, 200, 3200, 1400, fg);
    return makeSet(name, [{ Z: 2600, html: Lout }, { snow: 1, Z: 3600 }, { snow: 2, Z: 2400 }, { Z: 1400, html: Lwall }, { Z: 1150, html: Lcase }, { Z: 1100, html: Lemir }, { Z: 620, html: Lfg }]);
  }

  /* ================= STREET: Leo's shop from outside, THIS year (calm; the loud one alone at the door) ================= */
  function streetSet(name) {
    NK = 0; SETN = name;
    const sky = ["#3F9FD6", "#8CCBEA", "#DCEFF3"];
    let skyH = `<defs><linearGradient id="sky${name}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs>`
      + rect(-40000, -26000, 80000, 30000, `url(#sky${name})`) + rect(-40000, 4000, 80000, 20000, sky[2]);
    for (let i = 0; i < 14; i++) { const x = -15000 + i * 2300 + rnd() * 900, y = -6200 + rnd() * 3600, s = 9 + rnd() * 6; skyH += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(1)})"><path d="M20 80 Q0 80 6 62 Q14 44 40 50 Q44 18 80 20 Q100 -4 132 14 Q160 6 168 36 Q200 34 206 58 Q214 80 190 80Z" fill="#F7FAFC"/><path d="M20 80 Q60 92 190 80 Q200 86 186 90 L28 90 Q14 88 20 80Z" fill="#CFE0EC"/></g>`; }
    const L0 = svgAt(-40000, -26000, 80000, 50000, skyH);
    let far = "";
    far += `<path d="M-30000 ${GY} L-30000 -1200 Q-22000 -2400 -16000 -1700 Q-11000 -3300 -6200 -2000 Q-2600 -3700 1400 -2300 Q5200 -3400 9200 -1900 Q14000 -3000 19000 -1600 Q25000 -2500 30000 -1300 L30000 ${GY}Z" fill="#8FAFC6"/>`;
    for (let i = 0; i < 26; i++) { const x = -14000 + i * 1100 + ((i * 37) % 7) * 60, h = 1200 + ((i * 53) % 9) * 260, w = 600 + ((i * 29) % 5) * 90, cl = ["#C4DAE5", "#D6CBB8", "#C9D3C0"][i % 3];
      far += rect(x, GY - h, w, h + 200, cl) + rect(x + w - 120, GY - h, 120, h + 200, "rgba(0,0,0,.06)") + snowCap(x, GY - h, w, 40);
      for (let r = 0; r < Math.floor(h / 220); r++) for (let k = 0; k < 3; k++) far += rect(x + 80 + k * (w - 160) / 3, GY - h + 120 + r * 220, 90, 110, "#EEF5F8"); }
    const L1 = svgAt(-30000, -4000, 60000, 6000, far);
    let fac = "";
    for (const [x0, x1, top0, wall, acc, kind] of BLD) { fac += upperFloors(x0, x1, top0, wall, acc); fac += kind === "leo" ? "" : groundFloor(x0, x1, wall, acc, kind); }
    fac = `<path fill-rule="evenodd" fill="#E4D6BC" d="M-12000 0 H12000 V${GY} H-12000Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>` + fac + leoFront();
    /* this year: the Chairo sticker on the shop window too (small, matte) */
    fac += `<g transform="translate(90 300)"><rect x="-74" y="-62" width="148" height="132" rx="22" fill="#F2EFE6"/><g transform="translate(-27 -54) scale(0.098)"><g fill="none" stroke="#141414" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" transform="translate(-232 -262)">${LOGO_PATHS}</g></g><text x="0" y="28" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#141414" text-anchor="middle" letter-spacing="-1">Chairo</text><rect x="-58" y="38" width="116" height="24" rx="12" fill="#E7C266"/><text x="0" y="56" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#141414" text-anchor="middle">Besplatno</text></g>`;
    fac += rect(-40000, GY, 80000, 4000, "#E7EAEC");
    for (let i = -60; i < 60; i++) fac += rect(i * 160, GY + 4, 4, 160, "#D5DADD");
    fac += rect(-40000, GY - 6, 80000, 14, "#F4F6F8");
    const L2 = svgAt(-12000, -2000, 24000, 6000, fac) + doorPanel(`door-${name}`);
    const L2i = svgAt(-1400, -400, 2900, 1300, shopInside(true));
    /* the people: the guy who arrives (checks his phone, goes in), the loud one alone at the door */
    const Lppl = P2.el(`arr-${name}`, qLook(5), 0, GY) + P2.el(`arrB-${name}`, qLook(5), 0, GY, true) + P2.el(`loudS-${name}`, LOOK.loud, 0, GY);
    let rd = rect(-40000, GY, 80000, RY - GY, "#C2C8CC") + rect(-40000, GY - 4, 80000, 12, "#F6F7F7") + rect(-40000, RY, 80000, 5000, "#4A5055");
    for (let i = -50; i < 50; i++) rd += mound(i * 700 + ((i * 131) % 200), GY + 10, 300 + ((i * 71) % 160), 60 + ((i * 17) % 30));
    for (let i = -60; i < 60; i++) rd += rect(i * 420, RY + 520, 200, 26, "#EDE5C6", 6);
    const L5 = svgAt(-40000, GY - 200, 80000, 5400, rd);
    let cars = ""; [-1320, -680, 1240, 1880].forEach((x, k) => (cars += carRear(x, RY + 60, k + 2)));
    const L6 = svgAt(-6000, -500, 12000, 2000, cars);
    let nr = "";
    for (const x of [-2900, -1700, -500, 1500, 2700]) {
      nr += rect(x - 14, -1400, 28, 2040, "#4E585E") + rect(x - 30, 560, 60, 80, "#3E474C", 6) + `<path d="M${x} -1390 Q${x} -1500 ${x + 120} -1500 L${x + 190} -1500" stroke="#4E585E" stroke-width="22" fill="none"/>`;
      nr += rect(x + 150, -1520, 110, 40, "#2E3440", 10) + rect(x + 160, -1484, 90, 16, "#F7F2DC", 6) + snowCap(x + 150, -1520, 110, 16);
    }
    for (let i = -14; i < 14; i++) nr += mound(i * 520 + ((i * 97) % 180), 760, 380, 120 + ((i * 13) % 50));
    const L7 = svgAt(-8000, -1600, 16000, 2600, nr);
    return makeSet(name, [
      { Z: 12000, html: L0 }, { Z: 3800, html: L1 }, { snow: 1, Z: 2400 },
      { Z: 1300, html: L2i }, { Z: 1100, html: P2.el(`leo-${name}`, LOOK.leo, 520, GY) }, { Z: 1000, html: L2 }, { snow: 2, Z: 900 }, { Z: 930, html: Lppl },
      { Z: 700, html: L5 }, { Z: 520, html: L6 }, { Z: 340, html: L7 }, { snow: 3, Z: 420 },
    ]);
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

  /* ================= the clocks of the story ================= */
  const NY = (t) => t >= c.turn + 0.12;                       // this year (after the snow whip)
  const DUSK = (t) => (NY(t) ? 0 : sm(c.cut0, c.out0 + 0.2, t));
  const WHIRL = (t) => sm(c.turn - 0.12, c.turn + 0.06, t) * (1 - sm(c.turn + 0.2, c.turn + 0.55, t));
  /* the shop's minutes: 07:59 → 08:00 on "dvadeset"; the time-lapse races to 19:40; this year 08:52 …; the v10 day races 09:00 → 18:00 */
  const minutesAt = (t) => {
    if (!NY(t)) { if (t < c.clock8) return 7 * 60 + 59; if (t < c.cut0) return 8 * 60 + (t - c.clock8) * 2; return 8 * 60 + 4 + 11.6 * 60 * sm(c.cut0, c.out0, t) + (t > c.out0 ? (t - c.out0) * 3 : 0); }
    if (t < c.next) return 8 * 60 + 52 + (t - c.turn) * 2;
    return 9 * 60 + 9 * 60 * sm(c.next, c.street, t);
  };
  const hhmm = (m) => { m = Math.floor(m); return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };

  /* the leavers: man i stands at his crowd spot, walks to the door, through it, and down the street (to the right) */
  const LV0 = (i) => c.out0 + 0.05 + i * 0.22;
  const lvPath = (i, t) => {
    const t0 = LV0(i), x0 = QX[(i * 5 + 1) % NQ] * 0.9, tDoor = t0 + 0.75;
    if (t < tDoor) { const u = E(t0, tDoor, t, (x) => x); return { z: lerp(1240, 1400, u), x: lerp(x0, -40 + (i % 3) * 40, u), walk: t > t0 ? 1 : 0 }; }
    const u = clamp((t - tDoor) / 3.2); return { z: 1400 + 1300 * u, x: -40 + (i % 3) * 40 + 1500 * u * u + 200 * u, walk: 1 };
  };
  const LVZ = (i, t) => lvPath(i, t).z;
  const LVON = (i, t, side) => !NY(t) && t >= c.out0 - 0.05 && (side === "i" ? lvPath(i, t).z < 1400 : lvPath(i, t).z >= 1400);
  /* the banknotes: out of the drawer, up, to the door, out and down the street */
  const NT0 = (i) => c.notes + i * 0.09;
  const ntPath = (i, t) => {
    const t0 = NT0(i), u = clamp((t - t0) / 0.9), v = clamp((t - t0 - 0.9) / 2.2);
    if (u < 1) return { z: lerp(1100, 1400, E(0, 1, u)), x: lerp(REGX - 20 + (i % 4) * 14, -60 + (i % 5) * 30, E(0, 1, u)), y: lerp(380, 120 + (i % 3) * 60, u) - 240 * Math.sin(Math.PI * u), r: 400 * u + i * 40 };
    return { z: 1400 + 1100 * v, x: -60 + (i % 5) * 30 + 1300 * v + 60 * Math.sin(v * 9 + i), y: 120 + (i % 3) * 60 + 380 * v + 30 * Math.sin(v * 7 + i), r: 400 + 700 * v + i * 40 };
  };
  const NTZ = (i, t) => ntPath(i, t).z;
  const NTON = (i, t, side) => !NY(t) && t >= NT0(i) && (side === "i" ? ntPath(i, t).z < 1400 : ntPath(i, t).z >= 1400);

  /* ================= build ================= */
  let LOGO_PATHS = "";
  function build() {
    LOGO_PATHS = $("#logo-src").innerHTML;
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet("shop");
    flatSet("flat");
    streetSet("street");
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }

  /* ================= what is on screen when ================= */
  function stageAt(t) {
    if (t < c.munich) return "shop";
    if (t < c.lockL) return "flat";
    if (t < c.lockE) return "shop";
    if (t < c.next) return "flat";
    if (t < c.street) return "shop";
    return "street";
  }

  /* ================= posing: the SHOP ================= */
  const RUN0 = (i) => c.doorOpen + 0.08 + [0, 1, 2, 4, 5, 3, 6, 7, 8, 10, 9, 11][i] * 0.065;
  function poseShop(set, t) {
    const n = set.name, ny = NY(t), el = set.el;
    /* the outside crowd + the faces on the glass: until the door bursts */
    const pre = !ny && t < c.doorOpen + 0.12;
    for (let i = 0; i < 11; i++) { const b = document.getElementById(`of${i}-${n}`), ph = i * 0.9;
      P2.pose(b, { on: !ny && t < c.doorOpen + 0.5 + i * 0.03, bob: 3 * Math.sin(t * 3 + ph), lean: 3 * Math.sin(t * 2.1 + ph), head: 4 * Math.sin(t * 1.7 + ph), mood: ["grin", "shock", "angry", "surprised"][i % 4], look: 3 * Math.sin(t + i), blink: blink(t, ph), snow: 0.5,
        armR: i % 3 === 0 ? -150 + 10 * Math.sin(t * 6 + i) : 0, y: -10 * Math.abs(Math.sin(t * 4 + ph)) }); }
    for (let i = 0; i < 7; i++) { const b = document.getElementById(`on${i}-${n}`), ph = i * 1.3 + 0.4;
      P2.pose(b, { on: !ny && t < c.doorOpen + 0.25 + i * 0.02, bob: 4 * Math.sin(t * 3.4 + ph), lean: 4 * Math.sin(t * 2.4 + ph), head: 5 * Math.sin(t * 1.9 + ph), mood: ["shock", "grin", "angry", "grin"][i % 4], look: 4 * Math.sin(t * 0.8 + i), blink: blink(t, ph), snow: 0.6,
        armL: i % 2 ? 150 : 0, armR: i % 2 ? 0 : -150, y: -14 * Math.abs(Math.sin(t * 3.6 + ph)) }); }
    for (let i = 0; i < 3; i++) { const b = document.getElementById(`fg${i}-${n}`), ph = i * 1.1;
      P2.pose(b, { on: pre, squash: 0.85 + 0.15 * Math.sin(t * 5 + ph), x: 6 * Math.sin(t * 2.3 + ph), y: 4 * Math.sin(t * 3 + ph), armL: 150, armR: -150, mood: ["shock", "grin", "shock"][i], look: [5, -3, -6][i], lookY: -2, blink: 0, head: [4, -3, -5][i] }); }
    /* the door: shut (ZATVORENO, 07:59) → the sign flips to OTVORENO at 08:00 → the leaves burst open; this year: shut, the sticker */
    const open = !ny ? E(c.doorOpen, c.doorOpen + 0.16, t, eo) * (1 - sm(c.out1 + 0.2, c.out1 + 0.5, t)) : 0;
    const dl = document.getElementById(`dl-${n}`), dr = document.getElementById(`dr-${n}`);
    const shake = !ny && t > c.doorOpen + 0.14 && t < c.doorOpen + 0.5 ? 2 * Math.sin((t - c.doorOpen) * 60) * (1 - (t - c.doorOpen) / 0.5) : 0;
    const trL = `scaleX(${(1 - 0.84 * open).toFixed(3)}) skewY(${(-7 * open + shake).toFixed(2)}deg)`, trR = `scaleX(${(1 - 0.84 * open).toFixed(3)}) skewY(${(7 * open - shake).toFixed(2)}deg)`;
    if (dl.__tr !== trL) { dl.style.transform = trL; dl.__tr = trL; } if (dr.__tr !== trR) { dr.style.transform = trR; dr.__tr = trR; }
    const fl = clamp((t - (c.clock8 + 0.05)) / 0.22), sx = ny ? 1 : Math.abs(Math.cos(fl * Math.PI)), opn = ny || fl >= 0.5;
    dl.querySelector(".dsign").setAttribute("transform", `translate(100 70) scale(${Math.max(0.04, sx).toFixed(3)} 1) translate(-100 -70)`);
    dl.querySelector(".dsZ").setAttribute("opacity", opn ? 0 : 1); dl.querySelector(".dsO").setAttribute("opacity", opn ? 1 : 0);
    const stk = ny ? E(c.sticker, c.sticker + 0.22, t, (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2)) : 0;
    const sg = dr.querySelector(".stk"); sg.setAttribute("opacity", ny && t >= c.sticker ? 1 : 0); dr.querySelector(".stkIn").setAttribute("transform", `scale(${Math.max(0.01, stk).toFixed(3)})`);
    /* the clocks, the bulbs, the lights, the pole */
    const m = minutesAt(t); el.querySelector(".dclk").textContent = hhmm(m);
    el.querySelectorAll(".ch-m").forEach((g) => g.setAttribute("transform", `rotate(${((m % 60) * 6).toFixed(1)} ${MIR + 330} -250)`));
    el.querySelectorAll(".ch-h").forEach((g) => g.setAttribute("transform", `rotate(${(((m / 60) % 12) * 30).toFixed(1)} ${MIR + 330} -250)`));
    const ph = Math.floor(t / 0.16) % 3; el.querySelectorAll(".bl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`b${ph}`) ? 0.25 : 1));
    const tw = Math.floor(t / 0.5) % 3; el.querySelectorAll(".sl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`s${tw}`) ? 0.55 : 1));
    el.querySelectorAll(".polest").forEach((g) => g.setAttribute("transform", `translate(0 ${((t * 60) % 80).toFixed(1)})`));
    /* the tally on the mirror (last year only) */
    el.querySelectorAll(".tally").forEach((p) => { const i = +p.dataset.i; p.setAttribute("opacity", !ny && t >= c.ticks[i] ? 1 : 0); });
    /* the calendar: the page flips 2025 → 2026 on "godine"; the ✓ marks this year */
    const pf = clamp((t - c.flip) / 0.28), psy = ny ? Math.abs(Math.cos(pf * Math.PI)) : 1, p26 = ny && pf >= 0.5;
    el.querySelector(".calpg").setAttribute("transform", `translate(0 ${CAL.y}) scale(1 ${Math.max(0.04, psy).toFixed(3)}) translate(0 ${-CAL.y})`);
    el.querySelector(".cal25").setAttribute("opacity", p26 ? 0 : 1); el.querySelector(".cal26").setAttribute("opacity", p26 ? 1 : 0);
    el.querySelectorAll(".chk").forEach((p) => { const i = +p.dataset.i; p.setAttribute("opacity", ny && t >= c.checks[i] ? 1 : 0); });
    /* the register */
    const rT = el.querySelector(".regT"), rS = el.querySelector(".regS");
    let val = 0, sub = "", col = "#9fb3a8";
    if (!ny && t >= c.reg) { val = -750 * E(c.minus - 0.3, c.minus, t, (x) => x); sub = "50 × 15 KM"; col = t >= c.minus - 0.3 ? "#E86870" : col; }
    if (ny && t >= c.cal0) { val = 750 * E(c.cal0, c.cal1, t, (x) => x); sub = "50 × 15 KM"; col = "#74E3A8"; }
    const vs = `${val > 0 ? "+" : val < 0 ? "−" : ""}${Math.abs(Math.round(val)).toLocaleString("de-DE")},00 KM`;
    if (rT.textContent !== vs) rT.textContent = vs; if (rT.getAttribute("fill") !== col) rT.setAttribute("fill", col); if (rS.textContent !== sub) rS.textContent = sub;
    /* Leo by the door: last year with the keys at the door, then slammed flat on the wall by the crowd */
    const lw = document.getElementById(`leoW-${n}`), lt = document.getElementById(`leoT-${n}`);
    const slam = E(c.doorOpen + 0.06, c.doorOpen + 0.16, t, eo);
    P2.pose(lw, { on: !ny && t < c.lapse0, x: lerp(-60, 30, slam), sx: 1 + 0.16 * slam, sy: 1 - 0.1 * slam, armL: lerp(0, 155, slam) + 4 * Math.sin(t * 9) * slam, armR: lerp(t > c.clock8 - 0.3 ? -40 : -10, -155, slam),
      mood: slam > 0.5 ? "shock" : t > c.reveal ? "surprised" : "smile", look: slam > 0.5 ? -6 : -8, head: slam > 0.5 ? 8 + 2 * Math.sin(t * 7) : 2 * Math.sin(t * 2), blink: blink(t, 2.1), bob: slam > 0.5 ? 0 : 1.5 * Math.sin(t * 2) });
    /* this year: Leo calm by the door with his phone (the turn) */
    P2.pose(lt, { on: ny && t < c.munich, phone: 1, mood: t > c.sticker ? "happy" : "smile", head: 6 + 2 * Math.sin(t * 1.4), lookY: 5, blink: blink(t, 0.7), bob: 2 * Math.sin(t * 1.8), lean: 1.5 * Math.sin(t * 0.9) });
    /* the chair: the clients (time-lapse: a new one per tally mark; this year: one while he cuts in v08, then the day's turnover) */
    let ci = -1;
    if (!ny && t >= c.lapse0 && t < c.out0 + 0.4) ci = t < c.cut0 ? 0 : Math.min(7, 1 + (c.ticks.filter((x) => x <= t).length % 7));
    if (ny && t >= c.lockL && t < c.lockE) ci = 3;
    if (ny && t >= c.next) ci = Math.min(7, Math.floor((t - c.next) / 0.18) % 8);
    for (let i = 0; i < 8; i++) P2.pose(document.getElementById(`cl${i}-${n}`), { on: i === ci, y: 6, head: 2 * Math.sin(t * 1.3 + i), mood: ny ? "smile" : i % 2 ? "bored" : "flat", blink: blink(t, i), look: 4, bob: 2 * Math.sin(t * 9) * (ci >= 0 ? 1 : 0) });
    const cutting = ci >= 0, fast = !ny ? 1.8 : 1;
    P2.pose(document.getElementById(`leoC-${n}`), { on: t >= c.lapse0 && (!ny || t >= c.lockL), armR: cutting ? -100 - 20 * Math.sin(t * 9 * fast) : -10, armL: cutting ? -14 : 0, mood: ny ? "happy" : (t > c.cut1 ? "bored" : "smile"), look: 7, blink: blink(t, 1.7), head: 4 * Math.sin(t * 1.2 * fast), lean: 3, bob: 2 * Math.sin(t * 6 * fast) });
    el.querySelectorAll(".clipbit").forEach((b) => { const k = +b.dataset.k, per = 0.6, u = (((t + k * 0.23) % per) + per) % per / per, x0 = 20 + ((k * 37) % 90);
      b.setAttribute("x", x0.toFixed(1)); b.setAttribute("y", (370 + 190 * u).toFixed(1)); b.setAttribute("opacity", cutting ? (1 - u).toFixed(2) : 0); b.setAttribute("transform", `rotate(${(k * 40 + u * 200).toFixed(0)} ${x0} ${370 + 190 * u})`); });
    /* the crowd inside: they pour in through the door on 08:00, then each points at himself ("ja sam prvi") as the camera passes */
    for (let i = 0; i < NQ; i++) {
      const b = document.getElementById(`q${i}-${n}`), r0 = RUN0(i), u = E(r0, r0 + 0.42, t, eo), ph = i * 0.77;
      const on = !ny && t >= r0 && t < c.out0 - 0.02;
      const xd = -60 + (i % 3) * 60;
      const x = lerp(xd * 0.87, QX[i], u), y = lerp(-70, 0, u), s = lerp(0.8, 1, u), run = 1 - sm(r0 + 0.3, r0 + 0.5, t);
      const pt = sm(c.pan0 + 0.15 + (QX[i] + 560) / 1700 * 1.7, c.pan0 + 0.3 + (QX[i] + 560) / 1700 * 1.7, t);
      const st = { on, x, y, s, legL: 22 * Math.sin(t * 24 + i) * run, legR: -22 * Math.sin(t * 24 + i) * run, bob: 2 * Math.sin(t * 1.6 + ph) + 6 * Math.abs(Math.sin(t * 24 + i)) * run, lean: 3 * run,
        head: 3 * Math.sin(t * 1.1 + ph), look: 3 * Math.sin(t * 0.6 + ph), blink: blink(t, ph), me: pt > 0.5 ? 1 : 0, mood: pt > 0.5 ? ["grin", "angry", "grin", "smile"][i % 4] : "surprised", snow: 0.3 };
      if (pt > 0.5) { st.bob += 4 * Math.abs(Math.sin(t * 7 + ph)); st.armL = i % 2 ? 40 + 10 * Math.sin(t * 8 + ph) : 0; }
      if (i === LOUD) {
        const pu = sm(c.punch - 0.1, c.punch + 0.15, t), tk = talk("v03", t);
        st.boil = Math.max(sm(c.punch - 0.2, c.punch + 0.2, t), 0.25 * pt); st.tt = t; st.talk = tk; st.mood = tk > 0 ? "angry" : pt > 0.5 ? "angry" : "surprised";
        st.head = 3 * Math.sin(t * 2) + 6 * pu * Math.sin(t * 13) * (tk > 0 ? 1 : 0.3); st.bob += 8 * pu * Math.abs(Math.sin(t * 9)); st.me = pt > 0.5 || pu > 0.3 ? 1 : 0; st.look = -3; st.armL = pu > 0.3 ? 30 + 20 * Math.sin(t * 11) : st.armL || 0;
      }
      P2.pose(b, st);
    }
    /* the leavers: back view, wild hair, a slow sad walk */
    for (const side of ["i", "o"]) for (let i = 0; i < NOUT; i++) { const b = document.getElementById(`lv${side}${i}-${n}`), p = lvPath(i, t), ph = (t - LV0(i)) * 5.2;
      P2.pose(b, { x: p.x, legL: 16 * Math.sin(ph) * p.walk, legR: -16 * Math.sin(ph) * p.walk, bob: 5 * Math.abs(Math.sin(ph)) * p.walk, lean: -2, head: -6 + 2 * Math.sin(ph * 0.5), snow: p.z > 1400 ? 0.4 : 0 }); }
    /* the banknotes: the flutter */
    for (const side of ["i", "o"]) for (let i = 0; i < NNOTE; i++) { const g = document.getElementById(`nt${side}${i}-${n}`), p = ntPath(i, t);
      g.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.r.toFixed(1)}) scale(1 ${Math.cos(p.r * 0.05).toFixed(2)})`); }
  }

  /* ================= posing: the FLAT + the STREET ================= */
  function poseFlat(set, t) {
    const e = document.getElementById(`emirH-${set.name}`);
    P2.pose(e, { phone: 1, head: 8 + 2 * Math.sin(t * 1.4), lookY: 6, look: 0, mood: t > c.done ? "grin" : "smile", blink: blink(t, 0.7), bob: 2 * Math.sin(t * 1.8) });
  }
  const ARR = { t0: c.street - 0.1, t1: c.street + 0.85, x0: -900, x1: 330 };
  const LOUDX = 330;
  function poseStreet(set, t) {
    const n = set.name, el = set.el;
    /* the arriving man: he walks in from the left with his phone, checks it, walks in through the door (back view) */
    const a = document.getElementById(`arr-${n}`), ab = document.getElementById(`arrB-${n}`);
    const u = E(ARR.t0, ARR.t1, t, (x) => x), walking = t < ARR.t1 ? 1 : 0, ph = (t - ARR.t0) * 6;
    P2.pose(a, { on: t < ARR.t1 + 0.05, x: lerp(ARR.x0, 500, u) - 0, phone: 1, legL: 20 * Math.sin(ph) * walking, legR: -20 * Math.sin(ph) * walking, bob: 7 * Math.abs(Math.sin(ph)) * walking, head: 6, lookY: 5, mood: "smile", blink: blink(t, 0.3) });
    const ent = E(ARR.t1, ARR.t1 + 0.5, t, (x) => x);
    P2.pose(ab, { on: t >= ARR.t1 + 0.05 && t < ARR.t1 + 0.55, x: 520, y: -40 * ent, s: 1 - 0.12 * ent, bob: 2 * Math.sin(t * 5) });
    /* the door swings for him, then shuts */
    const d = document.getElementById(`door-${n}`), op = E(ARR.t1 - 0.2, ARR.t1 + 0.05, t, eo) * (1 - sm(ARR.t1 + 0.55, ARR.t1 + 0.8, t));
    const tr = `scaleX(${(1 - 0.86 * op).toFixed(3)}) skewY(${(-6 * op).toFixed(2)}deg)`; if (d.__tr !== tr) { d.style.transform = tr; d.__tr = tr; }
    d.querySelector(".dsZ").setAttribute("opacity", 0); d.querySelector(".dsO").setAttribute("opacity", 1); d.querySelector(".key").setAttribute("transform", "");
    /* Leo inside (behind the window), calm, cutting */
    P2.pose(document.getElementById(`leo-${n}`), { on: true, x: -420, mood: "happy", armR: -90 - 14 * Math.sin(t * 8), look: -6, blink: blink(t, 1.5), head: 3 * Math.sin(t * 1.2) });
    /* the loud one, alone at the door: still yelling (silent, steam), then "Ja sam prvi!" to nobody; the flake lands on his nose */
    const tk = talk("v12", t), fk = E(c.flake0, c.flake1, t, (x) => x), cross = 7 * sm(c.flake1, c.flake1 + 0.25, t);
    const yell = sm(c.alone - 0.1, c.alone + 0.2, t) * (1 - sm(c.flake1 + 0.05, c.flake1 + 0.3, t));
    P2.pose(document.getElementById(`loudS-${n}`), { x: LOUDX - 520 + 520, me: t < c.flake1 + 0.1 ? 1 : 0, armL: yell * (40 + 25 * Math.sin(t * 10)), talk: tk, boil: 0.7 * yell + 0.3 * (tk > 0 ? 1 : 0), tt: t,
      mood: t > c.flake1 + 0.15 ? "surprised" : tk > 0 || yell > 0.3 ? "angry" : "flat", head: 5 * Math.sin(t * (yell > 0.3 ? 9 : 1.2)) * (yell > 0.3 ? 0.7 : 1), bob: 6 * yell * Math.abs(Math.sin(t * 8)),
      blink: t > c.flake1 ? 0 : blink(t, 0.6), look: cross ? 0 : 4, cross, lookY: cross ? 4 : 0, flake: t >= c.flake0 ? fk : 0, flakeX: 60, snow: 0.6 });
    const ph2 = Math.floor(t / 0.16) % 3; el.querySelectorAll(".bl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`b${ph2}`) ? 0.25 : 1));
    const tw = Math.floor(t / 0.5) % 3; el.querySelectorAll(".sl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`s${tw}`) ? 0.55 : 1));
    el.querySelectorAll(".polest").forEach((g) => g.setAttribute("transform", `translate(0 ${((t * 60) % 80).toFixed(1)})`));
    const mins = 9 * 60 + 40 + t * 2;
    el.querySelectorAll(".ch-m").forEach((g) => g.setAttribute("transform", `rotate(${((mins % 60) * 6).toFixed(1)} 80 40)`));
    el.querySelectorAll(".ch-h").forEach((g) => g.setAttribute("transform", `rotate(${(((mins / 60) % 12) * 30).toFixed(1)} 80 40)`));
  }

  /* ================= the camera per stage ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const WHIP = 0.16;
  function whipIn(C0, t, t0, dir = 1, dist = 900) { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { x: C0.x - dir * dist * Math.pow(1 - eo(k), 1.0) }); }
  function whipOut(C0, t, t1, dir = 1, dist = 900) { const k = clamp((t - (t1 - WHIP)) / WHIP); if (k <= 0) return C0; return Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); }
  /* the framings (ref px; z = the dolly; sy = a lens shift) */
  const SH = {
    door0: cam(0, 150, 900, 0), door0b: cam(0, 156, 935, 0),           // frame 0: the glass door close, the faces, 07:59
    crane: cam(40, -20, 90, 0),                                       // back + up: the sign, the pole, Leo with the keys, the door
    flood: cam(40, 60, 180, 20),
    panA: cam(-470, 250, 540, 0), panB: cam(820, 250, 540, 0),          // across the crowd
    loud: cam(QX[LOUD], 300, 960, 40),                                   // the loud one
    chair: cam(CHX - 90, 200, 640, 0), chairIn: cam(CHX - 90, 210, 720, 0),
    doorOut: cam(40, 250, 520, 0), doorOutIn: cam(40, 260, 700, 0),
    reg: cam(REGX, 230, 700, 0), regIn: cam(REGX, 260, 800, 0),
    turn: cam(330, 120, 520, 0), turnIn: cam(170, 240, 800, 0),
    calReg: cam(800, 120, 420, 0), calRegIn: cam(820, 130, 470, 0),
  };
  function shot(t, st) {
    if (st === "shop") {
      let C0;
      if (t < c.pan0) {
        /* frame 0 → a slow push on the glass; "ovo je" → the crane back + up; 08:00 → the door bursts (a jolt), the flood */
        C0 = mixC(SH.door0, SH.door0b, sm(0, c.reveal, t));
        const kR = E(c.reveal - 0.04, c.craneEnd, t, (x) => 1 - Math.pow(1 - x, 3));
        if (kR > 0) { C0 = mixC(C0, SH.crane, kR); C0.y -= 140 * Math.sin(Math.PI * kR) * 0.5; }
        C0 = mixC(C0, SH.flood, E(c.doorOpen + 0.05, c.pan0, t));
        if (t > c.doorOpen + 0.1) { const j = Math.max(0, 1 - (t - c.doorOpen - 0.1) / 0.35); C0.y += 10 * j * Math.sin((t - c.doorOpen) * 50); C0.r += 0.6 * j * Math.sin((t - c.doorOpen) * 40); }
        return drift(C0, t, 0.5);
      }
      if (t < c.punch) { C0 = mixC(SH.flood, SH.panA, E(c.pan0, c.pan0 + 0.35, t)); C0 = mixC(C0, SH.panB, E(c.pan0 + 0.2, c.punch + 0.1, t, (x) => x * (2 - x) * 0.9 + 0.1 * x)); return drift(C0, t, 0.4); }
      if (t < c.lapse0) { C0 = mixC(SH.panB, SH.loud, E(c.punch, c.punch + 0.28, t, eo)); C0.z += 40 * sm(c.punch + 0.3, c.lapse0, t); return whipOut(drift(C0, t, 0.5), t, c.lapse0 + 0.08, -1, 600); }
      if (t < c.out0) { C0 = whipIn(mixC(SH.chair, SH.chairIn, sm(c.lapse0, c.out0, t)), t, c.lapse0 + 0.08, -1, 700); return drift(C0, t, 0.4); }
      if (t < c.reg) { C0 = mixC(SH.chair, SH.doorOut, E(c.out0, c.out0 + 0.35, t)); C0 = mixC(C0, SH.doorOutIn, sm(c.out0 + 0.4, c.reg, t)); return whipOut(drift(C0, t, 0.4), t, c.reg + 0.08, 1, 700); }
      if (t < c.notes) { C0 = whipIn(mixC(SH.reg, SH.regIn, sm(c.reg, c.notes, t)), t, c.reg + 0.08, 1, 700); return drift(C0, t, 0.4); }
      if (t < c.turn) {
        /* follow the notes: back off the register, pan to the door, then push toward the door (the street behind it) */
        C0 = mixC(SH.regIn, SH.doorOut, E(c.notes + 0.1, c.notes + 0.9, t));
        C0 = mixC(C0, SH.doorOutIn, sm(c.notes + 0.9, c.turn, t));
        return drift(C0, t, 0.4);
      }
      if (t < c.munich) {
        /* the snow whip into this year: a fast slide right (snow + blur), landing on Leo + the door + the calendar */
        const k = E(c.turn - 0.1, c.turn + 0.3, t, (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
        C0 = mixC(SH.doorOutIn, SH.turn, k);
        C0 = mixC(C0, SH.turnIn, E(c.sticker - 0.35, c.munich + 0.1, t));
        return whipOut(drift(C0, t, 0.4), t, c.munich + 0.08, 1, 700);
      }
      if (t < c.lockE) { C0 = whipIn(mixC(SH.chair, SH.chairIn, sm(c.lockL, c.lockE, t)), t, c.lockL + 0.04, -1, 700); return whipOut(drift(C0, t, 0.5), t, c.lockE + 0.08, -1, 700); }
      /* this year's 23rd: the chair turning over, then the calendar ✓ + the register +750, then out through the door */
      C0 = whipIn(mixC(SH.chair, SH.chairIn, sm(c.next, c.cal0, t)), t, c.next + 0.08, 1, 700);
      C0 = mixC(C0, SH.calReg, E(c.cal0 - 0.25, c.cal0 + 0.15, t));
      C0 = mixC(C0, SH.calRegIn, sm(c.cal0 + 0.15, c.street, t));
      C0 = mixC(C0, cam(30, 240, 1380, 0), E(c.street - 0.35, c.street + 0.02, t, (x) => x * x * x));   // through the door
      return drift(C0, t, 0.4);
    }
    if (st === "flat") {
      const v7 = t < c.lockL;
      const W0 = cam(-110, 290, 540, 0), W1 = cam(-110, 320, 700, 0);
      let C0 = drift(mixC(W0, W1, sm(v7 ? c.munich : c.lockE, v7 ? c.lockL : c.next, t)), t, 0.6);
      return whipOut(whipIn(C0, t, (v7 ? c.munich : c.lockE) + 0.08, 1, 700), t, (v7 ? c.lockL : c.next) + 0.08, 1, 700);
    }
    /* the street: from the doorway out (landing), tracking the man who arrives, then on the loud one; the punch-in for his line */
    const T0 = cam(-200, 260, 200, 0), T1 = cam(380, 250, 260, 0), LD = cam(LOUDX + 20, 260, 420, 140), LDin = cam(LOUDX + 10, 250, 640, 260);
    let C0 = mixC(cam(-400, 240, 620, 0), T0, E(c.street, c.street + 0.35, t, eo));
    C0 = mixC(C0, T1, E(c.street + 0.2, c.alone, t));
    C0 = mixC(C0, LD, E(c.alone - 0.1, c.alone + 0.5, t));
    C0 = mixC(C0, LDin, E(c.shout2 - 0.15, c.shout2 + 0.2, t, eo));
    C0.z += 40 * sm(c.shout2 + 0.2, c.filmEnd, t);
    return drift(C0, t, 0.4);
  }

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
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60); T_NOW = t;
    const st = stageAt(t), C0 = shot(t, st);
    for (const s of Object.values(SETS)) {
      if (s.name !== st) { hideSet(s); continue; }
      applySet(s, C0, 1);
      if (s.name === "shop") poseShop(s, t);
      if (s.name === "flat") poseFlat(s, t);
      if (s.name === "street") poseStreet(s, t);
    }
    /* motion blur on the whips and the fast moves: the screen speed of the reference plane */
    const tp = Math.max(0, t - 1 / 30), p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(tp, stageAt(tp));
    const k = 1000 / Math.max(120, 1000 - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y + (p.sy - C0.sy) / k) * k;
    const same = stageAt(tp) === st;
    const bx = same && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = same && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= Leo's portrait for the app (the drawn Leo, flat) ================= */
  function portraitURL() {
    const body = P2.svg("pt", LOOK.leo);
    return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 225" width="360" height="450"><rect x="-10" y="10" width="180" height="225" fill="#E9E2D2"/><circle cx="80" cy="100" r="140" fill="#DCE8E0"/>${body}</svg>`);
  }
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { if (img.dataset.p === "Kemal") img.src = portraitURL(); });
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK };
  build();
})();
