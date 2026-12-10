/* lib/world2d.js — "Dijaspora nova" drawn in 2D (the flat illustrated "ulica" language of zaradi-vise: solid matte fills, one soft
   shade, no outlines, chunky front-facing figures), shot with a 2.5D MULTIPLANE camera.

   The camera: every set is a stack of flat drawn layers, each at its own depth Z (ref px; the reference plane is Z 1000). Everything
   is drawn at its true size in ref units; one pinhole maps a layer point to the screen:
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   so a pan (cx, cy) moves near layers faster than far ones (parallax), a dolly (cz) scales near layers faster, and a layer the
   camera passes (Z − cz < 60) has swept past the lens and is hidden. sx/sy = a lens shift, r = a roll.
   Stages mirror dijaspora-nova/lib/world3d.js stageAt(t) + shot(t): the same places, from the same cues.
   Seek-safe: renderAt(t) is a pure function of t (no Math.random / Date.now / timers): it is driven by a proxy tween on the one
   "main" GSAP timeline (and by hf-seek), and every attribute it touches is rewritten every frame. */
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
    emir: { shirt: "#24365E", top: "puffer", scarf: "#C8343B", hair: "curly", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", boot: "#4A3524", browC: "#2a1a12" },
    emirLong: { shirt: "#24365E", top: "puffer", scarf: "#C8343B", hair: "long", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", boot: "#4A3524", browC: "#2a1a12" },
    emirCave: { shirt: "#2F6B4F", top: "sweater", acc2: "#E8D9B8", hair: "wild", hairC: "#2a1a12", beard: "wild", beardC: "#2a1a12", skin: S.b, browC: "#2a1a12" },
    emirFresh: { shirt: "#2F6B4F", top: "sweater", acc2: "#E8D9B8", hair: "fade", hairC: "#2a1a12", skin: S.b, browC: "#2a1a12" },
    emirHome: { shirt: "#7C8BA3", top: "sweater", acc2: "#C9D2DE", hair: "curly", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", browC: "#2a1a12" },
    emirChair: { shirt: "#24365E", hair: "long", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", boot: "#4A3524", browC: "#2a1a12" },
    emirCut: { shirt: "#24365E", hair: "fade", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", boot: "#4A3524", browC: "#2a1a12" },
    leo: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310" },
    leoClip: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310", clipper: true },
    mama: { shirt: "#7B4BA0", top: "cardigan", acc2: "#F4EEE2", headscarf: "#A8323A", scarfDot: "#E7C266", skin: S.a, browC: "#6b4a2c", pants: "#3a3040", belt: false },
    tata: { shirt: "#9A7040", top: "sweater", acc2: "#EFE2C4", hair: "bald", hairC: "#9A9A9A", stache: "#8a8a8a", glasses: true, skin: S.b, browC: "#7a7a7a" },
  };
  /* the queue: winter jackets, beanies, scarves (deterministic) */
  const JK = ["#5E6B3A", "#7A2E35", "#C9952E", "#2E7A78", "#6B7280", "#7A5234", "#3A3F4A", "#C2453F", "#2F5E46", "#5B4A8A", "#B8946A", "#3F6FB0", "#8C3A5A", "#4E6E8E"];
  const BN = [null, "#C8343B", "#6B7280", "#2B3A55", "#D9A33A", null, "#2E7A78", "#E9E4D8", null, "#7A2E35"];
  const SC = [null, "#E7C266", null, "#2F6B4F", "#C8343B", null, "#F2EFE6", null];
  const HR = ["short", "side", "buzz", "curly", "short", "bald", "side", "buzz"];
  const SKS = [S.a, S.b, S.c, S.a, S.d, S.b];
  const qLook = (i) => ({ shirt: JK[(i * 5 + 2) % JK.length], top: i % 4 === 3 ? "coat" : "puffer", acc2: "#E9E4D8", beanie: BN[(i * 3) % BN.length], scarf: SC[(i * 5) % SC.length],
    hair: HR[i % HR.length], hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c"][i % 4], skin: SKS[(i * 7) % SKS.length], pants: ["#2B3A55", "#3a3f4a", "#4a3c2e"][i % 3], beard: i % 5 === 2, beardC: "#2a1d15", boot: "#3a2a20" });
  const SHOUTER = 9;
  const shouterLook = { shirt: "#2F5E46", top: "puffer", beanie: "#C8343B", hair: "buzz", hairC: "#1b1512", skin: S.c, pants: "#3a3f4a", beard: true, beardC: "#1b1512", boot: "#3a2a20" };

  /* the suitcase / the duffel next to someone in the queue */
  const suitcase = (x, y, k) => { const col = ["#2A2F3A", "#B8333B", "#E2B04A", "#3F6FB0", "#2F6B4F"][k % 5];
    return rect(x - 46, y - 190, 92, 180, C(col), 14) + rect(x - 46, y - 190, 92, 180, "rgba(0,0,0,.0)") + rect(x + 22, y - 190, 24, 180, "rgba(0,0,0,.14)", 10)
      + `<path d="M${x - 28} ${y - 160} V${y - 40} M${x} ${y - 160} V${y - 40}" stroke="rgba(0,0,0,.16)" stroke-width="5" stroke-linecap="round"/>`
      + rect(x - 8, y - 260, 8, 74, C("#8E979D")) + rect(x + 8, y - 260, 8, 74, C("#8E979D")) + rect(x - 14, y - 268, 36, 14, C("#5E676D"), 6)
      + circ(x - 30, y - 6, 10, C("#2a2a2a")) + circ(x + 30, y - 6, 10, C("#2a2a2a")) + rect(x - 30, y - 120, 60, 10, "rgba(255,255,255,.22)", 5)
      + `<ellipse cx="${x}" cy="${y + 2}" rx="56" ry="7" fill="rgba(0,0,0,.14)"/>` + (k % 2 ? snowCap(x - 46, y - 190, 92, 10) : ""); };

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
  const SETS = {}, ACTORS = [], ANIMS = [];
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div");
    el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) {
      const d = document.createElement("div");
      if (ly.snow) { d.className = "snow"; d.style.backgroundImage = SNOWTILE[ly.snow]; L.push({ el: d, Z: ly.Z, snow: ly.snow, size: [0, 220, 340, 520][ly.snow], v: [0, 70, 150, 300][ly.snow] }); }
      else { d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z }); }
      if (ly.id) d.id = ly.id;
      el.appendChild(d);
    }
    host().appendChild(el);
    SETS[name] = { name, el, L, alpha: -1, vis: null };
    return SETS[name];
  }
  /* the snow tiles: 3 depth layers (far: small + slow; near: big + fast), flat off-white dots */
  const SNOWTILE = [null];
  for (const [n, sz, r0, r1, op] of [[22, 220, 2, 3.5, 0.85], [16, 340, 4, 6.5, 0.92], [9, 520, 8, 13, 0.95]]) {
    let b = ""; for (let i = 0; i < n; i++) b += `<circle cx="${(rnd() * sz).toFixed(1)}" cy="${(rnd() * sz).toFixed(1)}" r="${(r0 + rnd() * (r1 - r0)).toFixed(1)}" fill="#F8FAFC" fill-opacity="${op}"/>`;
    SNOWTILE.push(`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}">${b}</svg>`)}")`);
  }
  /* autumn leaves for Munich (October): the same mechanism, orange/gold flakes */
  { let b = ""; for (let i = 0; i < 7; i++) { const x = rnd() * 520, y = rnd() * 520, a = rnd() * 180; b += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="6" transform="rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${["#E58A3A", "#D9A33A", "#C8563B"][i % 3]}"/>`; }
    SNOWTILE.push(`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520">${b}</svg>`)}")`); }

  /* ================= STREET (Leo's Barbershop, Sarajevo): built for a night amount nk ================= */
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
  function streetSet(name, nk, opt = {}) {
    NK = nk; SETN = name;
    const PE = (...a) => recol(P2.el(...a));
    const full = !opt.near;   // the far tail of the queue + the hook cars only in the day street
    /* sky */
    const sky = nk >= 0.9 ? ["rgb(34,52,104)", "rgb(48,74,136)", "rgb(80,108,170)"] : nk >= 0.4 ? ["rgb(62,90,158)", "rgb(140,134,184)", "rgb(239,174,126)"] : ["#3F9FD6", "#8CCBEA", "#DCEFF3"];
    let skyH = `<defs><linearGradient id="sky${name}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs>`
      + rect(-40000, -26000, 80000, 30000, `url(#sky${name})`) + rect(-40000, 4000, 80000, 20000, sky[2]);
    if (nk >= 0.9) { for (let i = 0; i < 90; i++) skyH += circ(-14000 + rnd() * 28000, -9000 + rnd() * 9000, 14 + rnd() * 16, "rgb(233,238,248)", `opacity="${(0.4 + rnd() * 0.5).toFixed(2)}"`); }
    else for (let i = 0; i < 14; i++) { const x = -15000 + i * 2300 + rnd() * 900, y = -6200 + rnd() * 3600, s = 9 + rnd() * 6; skyH += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(1)})"><path d="M20 80 Q0 80 6 62 Q14 44 40 50 Q44 18 80 20 Q100 -4 132 14 Q160 6 168 36 Q200 34 206 58 Q214 80 190 80Z" fill="${nk ? "rgb(217,198,214)" : "#F7FAFC"}"/><path d="M20 80 Q60 92 190 80 Q200 86 186 90 L28 90 Q14 88 20 80Z" fill="${nk ? "rgb(180,155,182)" : "#CFE0EC"}"/></g>`; }
    const L0 = svgAt(-40000, -26000, 80000, 50000, skyH);
    /* the fireworks (night only; positions rewritten per frame) */
    let fwH = "";
    if (nk >= 0.9) FW_STREET.forEach((B, bi) => { fwH += `<g class="fw" data-b="${bi}">${B.parts.map(() => `<circle r="${B.r}" fill="${B.col}"/>`).join("")}</g>`; });
    const LFW = svgAt(-8000, -8000, 16000, 12000, fwH, "", `fw-${name}`);
    /* far: snowy mountains + pale towers */
    let far = "";
    far += `<path d="M-30000 ${GY} L-30000 -1200 Q-22000 -2400 -16000 -1700 Q-11000 -3300 -6200 -2000 Q-2600 -3700 1400 -2300 Q5200 -3400 9200 -1900 Q14000 -3000 19000 -1600 Q25000 -2500 30000 -1300 L30000 ${GY}Z" fill="${C("#8FAFC6")}"/>`;
    far += `<path d="M-16000 -1700 Q-11000 -3300 -6200 -2000 Q-8200 -2300 -9800 -2050 Q-11000 -2600 -12600 -2000Z M-6200 -2000 Q-2600 -3700 1400 -2300 Q-600 -2700 -2600 -2500 Q-3800 -3000 -4800 -2350Z M1400 -2300 Q5200 -3400 9200 -1900 Q7200 -2300 5600 -2250 Q4400 -2800 3200 -2300Z M9200 -1900 Q14000 -3000 19000 -1600 Q16400 -2000 14600 -2100 Q13200 -2400 11600 -1950Z" fill="${C("#F2F5F8")}"/>`;
    for (let i = 0; i < 26; i++) { const x = -14000 + i * 1100 + ((i * 37) % 7) * 60, h = 1200 + ((i * 53) % 9) * 260, w = 600 + ((i * 29) % 5) * 90, cl = ["#C4DAE5", "#D6CBB8", "#C9D3C0"][i % 3];
      far += rect(x, GY - h, w, h + 200, C(cl)) + rect(x + w - 120, GY - h, 120, h + 200, "rgba(0,0,0,.06)") + snowCap(x, GY - h, w, 40);
      for (let r = 0; r < Math.floor(h / 220); r++) for (let k = 0; k < 3; k++) far += rect(x + 80 + k * (w - 160) / 3, GY - h + 120 + r * 220, 90, 110, C(LIT("#EEF5F8", ((r + k + i) % 3) ? "#F6C76A" : "#5E7298"))); }
    const L1 = svgAt(-30000, -4000, 60000, 6000, far);
    /* the facade row */
    let fac = "";
    for (const [x0, x1, top0, wall, acc, kind] of BLD) { const top = nk >= 0.9 && kind === "leo" ? -560 : top0;   /* night: the end-card shot looks over the shop roof into the fireworks */
      fac += upperFloors(x0, x1, top, wall, acc); fac += kind === "leo" ? "" : groundFloor(x0, x1, wall, acc, kind); }
    fac = `<path fill-rule="evenodd" fill="${C("#E4D6BC")}" d="M-12000 0 H12000 V${GY} H-12000Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>` + fac + leoFront();
    fac += rect(-40000, GY, 80000, 4000, C("#E7EAEC"));
    for (let i = -60; i < 60; i++) fac += rect(i * 160, GY + 4, 4, 160, C("#D5DADD"));
    fac += rect(-40000, GY - 6, 80000, 14, C("#F4F6F8"));
    const L2 = svgAt(-12000, -2000, 24000, 6000, fac) + doorPanel(`door-${name}`);
    /* the interior behind the glass + Leo inside */
    const L2i = svgAt(-1400, -400, 2900, 1300, shopInside(true));
    /* the queue: people + suitcases (actors fill .pp boxes) */
    let qH = "";
    const nQ = full ? 31 : 16;
    for (let i = 0; i < nQ; i++) qH += PE(`q${i}-${name}`, i === SHOUTER ? shouterLook : qLook(i), 0, GY);
    qH += PE(`emir1-${name}`, LOOK.emir, 0, GY);
    let sc = "";
    for (let k = 1; k < nQ + 2; k++) if (k % 3 === 1 || k % 5 === 3) sc += suitcase(slotX(k) + 74, GY + 18, k);
    const L3s = svgAt(-4500, 0, 5000, 800, sc, "", `cases-${name}`);
    /* the walk layer: Emir this year (walking, then his back at the door) */
    const L4 = PE(`emir2-${name}`, LOOK.emir, 0, GY) + PE(`emir2b-${name}`, LOOK.emir, 0, GY, true) + PE(`emir1b-${name}`, LOOK.emir, 0, GY, true);
    /* the road + the curb + the snow banks */
    let rd = rect(-40000, GY, 80000, RY - GY, C("#C2C8CC")) + rect(-40000, GY - 4, 80000, 12, C("#F6F7F7")) + rect(-40000, RY, 80000, 5000, C("#4A5055"));
    for (let i = -50; i < 50; i++) rd += mound(i * 700 + ((i * 131) % 200), GY + 10, 300 + ((i * 71) % 160), 60 + ((i * 17) % 30));
    for (let i = -60; i < 60; i++) rd += rect(i * 420, RY + 520, 200, 26, C("#EDE5C6"), 6);
    rd += rect(-40000, RY + 40, 80000, 60, C("#5A6066")) + rect(-40000, RY + 200, 80000, 40, C("#5A6066"));
    const L5 = svgAt(-40000, GY - 200, 80000, 5400, rd);
    /* the cars (rear view; the hook row on the left + two at the shop for the night shot) */
    let cars = "";
    const CARX = full ? [-4520, -3880, -3240, -2600, -1960, -1320, -680, -40, 600, 1240] : [-680, -40, 600, 1240];
    CARX.forEach((x, k) => (cars += carRear(x, RY + 60, full ? (k + 8) % 9 : k + 4)));
    let puffs = ""; CARX.forEach((x, k) => { for (let j = 0; j < 3; j++) puffs += `<circle class="puff" data-x="${x - 235}" data-y="${RY + 10}" data-k="${k * 3 + j}" r="30" fill="${C("#EEF1F4")}"/>`; });
    const L6 = svgAt(-6000, -500, 12000, 2000, cars + puffs, "", `cars-${name}`);
    /* the near layer: lamp posts, bollards, snow mounds (they sweep past the lens) */
    let nr = "";
    for (const x of [-4000, -2900, -1700, -500, 700, 1900]) {
      nr += rect(x - 14, -1400, 28, 2040, C("#4E585E")) + rect(x - 30, 560, 60, 80, C("#3E474C"), 6) + `<path d="M${x} -1390 Q${x} -1500 ${x + 120} -1500 L${x + 190} -1500" stroke="${C("#4E585E")}" stroke-width="22" fill="none"/>`;
      nr += rect(x + 150, -1520, 110, 40, C("#2E3440"), 10) + rect(x + 160, -1484, 90, 16, LIT("#F7F2DC", "#FFE7A0"), 6) + snowCap(x + 150, -1520, 110, 16);
      nr += rect(x - 20, -900, 40, 20, C("#C8343B"), 6) + `<path d="M${x + 14} -980 h120 v160 h-120z" fill="${C("#C8343B")}"/><path d="M${x + 30} -950 h88 M${x + 30} -920 h70 M${x + 30} -890 h80" stroke="#F3D98E" stroke-width="10" stroke-linecap="round"/>`;
    }
    for (let i = -14; i < 14; i++) nr += mound(i * 520 + ((i * 97) % 180), 760, 380, 120 + ((i * 13) % 50));
    const L7 = svgAt(-8000, -1600, 16000, 2600, nr);
    const set = makeSet(name, [
      { Z: 12000, html: L0 }, { Z: 3800, html: recol(L1) }, { Z: 3000, html: nk >= 0.9 ? LFW : "" }, { snow: 1, Z: 2400 },
      { Z: 1300, html: recol(L2i) }, { Z: 1100, html: PE(`leo-${name}`, LOOK.leo, 520, GY) + PE(`gone-${name}`, qLook(0), 520, GY) },
      { Z: 1000, html: recol(L2) }, { Z: 935, html: recol(L3s) }, { Z: 940, html: qH }, { snow: 2, Z: 900 }, { Z: 840, html: L4 },
      { Z: 700, html: recol(L5) }, { Z: 520, html: recol(L6), id: `carL-${name}` }, { Z: 340, html: recol(L7), id: `nearL-${name}` }, { snow: 3, Z: 420 },
    ]);
    set.night = nk;
    NK = 0;
    return set;
  }
  /* figures in a dusk/night set get the same palette shift as the drawing (their skin and clothes are in the HTML) */
  function recolPeople(html) { return NK ? html.replace(/(<div class="pp"[\s\S]*?<\/svg><\/div>)/g, (m) => recol(m)) : html; }

  /* the fireworks (street at night + the window at the second dinner): deterministic bursts */
  const mkFW = (n, area) => Array.from({ length: n }, (_, i) => ({ cx: area[0] + rnd() * area[2], cy: area[1] + rnd() * area[3], t0: i * 0.55 + rnd() * 0.3, per: 2.2 + rnd() * 0.8, R: 260 + rnd() * 220,
    col: ["rgb(242,201,76)", "rgb(224,72,72)", "rgb(124,227,164)", "rgb(242,239,230)", "rgb(229,138,216)", "rgb(111,184,240)"][i % 6], r: 14 + rnd() * 6, parts: Array.from({ length: 16 }, (_, j) => ({ a: (j / 16) * Math.PI * 2 + rnd() * 0.2, v: 0.75 + rnd() * 0.35 })) }));
  const FW_STREET = mkFW(8, [-1400, -2750, 3200, 650]).map((B) => Object.assign(B, { R: 300 + B.R * 0.8, r: 38 }));   // over the roofs, in front of the far mountains (Z 3000)
  const FW_WIN = mkFW(5, [-650, -520, 560, 420]).map((B) => Object.assign(B, { R: 110 + B.R * 0.25, r: 7 }));

  /* ================= DINNER (doček): back wall + window (night, fireworks in D2), the table, Tata · Emir · Mama ================= */
  function dinnerSet(name, v) {
    NK = 0;
    let out = `<defs><linearGradient id="nsky${name}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#22346B"/><stop offset="1" stop-color="#4A66A3"/></linearGradient></defs>` + rect(-6000, -4000, 12000, 8000, `url(#nsky${name})`);
    for (let i = 0; i < 40; i++) out += circ(-3000 + rnd() * 6000, -2600 + rnd() * 1800, 6 + rnd() * 6, "#E9EEF8", `opacity="${(0.4 + rnd() * 0.5).toFixed(2)}"`);
    for (let i = 0; i < 18; i++) { const x = -3000 + i * 340, h = 500 + ((i * 53) % 7) * 120; out += rect(x, 600 - h, 300, h + 400, ["#2F3F6E", "#394A7C", "#33446F"][i % 3]) + snowCap(x, 600 - h, 300, 22, "#D7E0F0");
      for (let r = 0; r < Math.floor(h / 120); r++) for (let k = 0; k < 3; k++) if ((r + k + i) % 3) out += rect(x + 40 + k * 90, 640 - h + r * 120, 44, 56, (r + k * 2 + i) % 4 ? "#F6C76A" : "#E9A55A"); }
    out += `<g id="fwin-${name}">${v === 2 ? FW_WIN.map((B, bi) => `<g class="fw" data-b="${bi}">${B.parts.map(() => `<circle r="${B.r}" fill="${B.col}"/>`).join("")}</g>`).join("") : ""}</g>`;
    const Lout = svgAt(-6000, -4000, 12000, 8000, out);
    /* the wall: warm wallpaper, the window cut out, curtains, garland lights, a picture, the sideboard + TV */
    const W0 = { x0: -640, x1: -40, y0: -560, y1: 120 };
    let wall = `<path fill-rule="evenodd" fill="#F1DFC0" d="M-4000 -3000 H4000 V700 H-4000Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>`;
    for (let i = -30; i < 30; i++) { const x = i * 90; if (x > W0.x0 - 40 && x < W0.x1 + 40) continue; wall += rect(x, -3000, 26, 3700, "#E8D2AC"); }
    wall += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${W0.x0 - 26} ${W0.y0 - 26} H${W0.x1 + 26} V${W0.y1 + 26} H${W0.x0 - 26}Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>` + rect((W0.x0 + W0.x1) / 2 - 8, W0.y0, 16, W0.y1 - W0.y0, "#FFFDF6") + rect(W0.x0, -230, W0.x1 - W0.x0, 14, "#FFFDF6");
    wall += rect(W0.x0 - 60, W0.y1 + 20, W0.x1 - W0.x0 + 120, 26, "#E9E1D0", 4);
    wall += `<path d="M${W0.x0 - 150} ${W0.y0 - 70} Q${W0.x0 - 60} ${W0.y0 + 200} ${W0.x0 - 120} ${W0.y1 + 200} L${W0.x0 - 20} ${W0.y1 + 200} Q${W0.x0 + 30} ${W0.y0 + 200} ${W0.x0 + 40} ${W0.y0 - 70}Z" fill="#B8333B"/><path d="M${W0.x1 + 150} ${W0.y0 - 70} Q${W0.x1 + 60} ${W0.y0 + 200} ${W0.x1 + 120} ${W0.y1 + 200} L${W0.x1 + 20} ${W0.y1 + 200} Q${W0.x1 - 30} ${W0.y0 + 200} ${W0.x1 - 40} ${W0.y0 - 70}Z" fill="#B8333B"/>`;
    wall += `<path d="M${W0.x0 - 90} ${W0.y0 - 50} Q${W0.x0 - 40} ${W0.y0 + 300} ${W0.x0 - 70} ${W0.y1 + 200}" stroke="rgba(0,0,0,.14)" stroke-width="16" fill="none"/>` + rect(W0.x0 - 180, W0.y0 - 90, W0.x1 - W0.x0 + 360, 26, "#9A6B43", 8);
    /* the garland along the top of the wall */
    for (let seg = 0; seg < 8; seg++) { const a = -1400 + seg * 360, b = a + 360; wall += `<path d="M${a} -720 Q${(a + b) / 2} -640 ${b} -720" stroke="#2E7A4A" stroke-width="10" fill="none"/>`;
      for (let j = 1; j < 5; j++) { const u = j / 5; wall += `<g class="sl s${(seg + j) % 3}">${circ(lerp(a, b, u), -720 + 4 * u * (1 - u) * 80 + 8, 10, ["#E04848", "#F2C94C", "#F2EFE6"][(seg + j) % 3])}</g>`; } }
    wall += rect(260, -560, 300, 220, "#9A6B43", 6) + rect(274, -546, 272, 192, "#8CCBEA") + `<path d="M274 -354 L360 -470 L430 -400 L480 -450 L546 -354Z" fill="#3DAA55"/>` + circ(500, -500, 22, "#F2C94C");
    /* the sideboard + the TV (DOČEK 2026 / 2027) + a lamp */
    wall += rect(240, 120, 640, 300, "#9A6B43", 10) + rect(260, 150, 290, 240, "#8A5E3A", 6) + rect(570, 150, 290, 240, "#8A5E3A", 6) + circ(530, 270, 7, "#E7C266") + circ(590, 270, 7, "#E7C266");
    wall += rect(330, -170, 440, 270, "#1c1f24", 14) + rect(346, -156, 408, 238, "#22346B", 6) + txt(550, -86, 52, "#F2EFE6", "DOČEK") + txt(550, -6, 84, "#E7C266", v === 1 ? "2026" : "2027") + rect(530, 100, 40, 24, "#2a2a2a");
    wall += rect(-1100, -240, 16, 860, "#6B4527") + `<path d="M-1160 -240 Q-1092 -360 -1024 -240Z" fill="#F2D58A"/>` + `<ellipse cx="-1092" cy="-236" rx="70" ry="10" fill="#FFF3C4"/>`;
    wall += rect(-4000, 560, 8000, 3000, "#B97A4A");
    for (let i = -30; i < 30; i++) wall += rect(i * 170, 560, 6, 3000, "#A86A3E");
    const Lwall = svgAt(-4000, -3000, 8000, 7000, wall);
    /* the family (seated behind the table) */
    const emirL = v === 1 ? LOOK.emirCave : LOOK.emirFresh;
    const Lfam = P2.el(`tata-${name}`, LOOK.tata, -260, GY) + P2.el(`mama-${name}`, LOOK.mama, 260, GY) + P2.el(`emirD-${name}`, emirL, 0, GY);
    /* the table: a white cloth, a red runner, food, candles (their flames flicker: .flame) */
    let tb = `<path d="M-760 400 Q0 360 760 400 L800 470 Q0 500 -800 470Z" fill="#FBF8F1"/>` + `<path d="M-800 470 Q0 500 800 470 L820 760 L-820 760Z" fill="#F2EEE4"/>` + `<path d="M-820 740 Q-700 770 -600 742 Q-480 772 -360 744 Q-240 772 -120 744 Q0 772 120 744 Q240 772 360 744 Q480 772 600 744 Q700 770 820 740 L820 800 L-820 800Z" fill="#E8E2D4"/>`;
    tb += `<path d="M-120 380 L120 380 L150 480 L170 760 L-170 760 L-150 480Z" fill="#B8333B"/><path d="M-170 740 H170 V770 H-170Z" fill="#E7C266"/>`;
    const plate = (x, y, food) => `<ellipse cx="${x}" cy="${y}" rx="62" ry="18" fill="#FFFFFF"/><ellipse cx="${x}" cy="${y - 2}" rx="44" ry="12" fill="#EFEBE2"/>${food || ""}`;
    tb += plate(-260, 432, `<ellipse cx="-260" cy="426" rx="26" ry="9" fill="#7A9A4A"/>`) + plate(0, 436, `<ellipse cx="0" cy="430" rx="28" ry="9" fill="#C8873E"/>`) + plate(260, 432, `<ellipse cx="260" cy="426" rx="24" ry="9" fill="#C8563B"/>`);
    /* the pita (spiral), the sarma pot, salad, bread, juice, glasses */
    tb += `<ellipse cx="-470" cy="420" rx="110" ry="30" fill="#D9A55A"/><path d="M-560 420 Q-470 396 -380 420 M-530 424 Q-470 406 -410 424 M-500 426 Q-470 416 -440 426" stroke="#B8853E" stroke-width="5" fill="none"/>`;
    tb += rect(380, 360, 150, 70, "#C8343B", 18) + `<ellipse cx="455" cy="362" rx="80" ry="16" fill="#A82A30"/><ellipse cx="455" cy="360" rx="62" ry="10" fill="#7A9A4A"/>` + rect(360, 372, 20, 14, "#A82A30", 6) + rect(530, 372, 20, 14, "#A82A30", 6);
    tb += `<ellipse cx="620" cy="420" rx="70" ry="22" fill="#F4F4F0"/><circle cx="600" cy="408" r="14" fill="#E04848"/><circle cx="630" cy="404" r="12" fill="#3DAA55"/><circle cx="650" cy="412" r="11" fill="#F2C94C"/>`;
    tb += `<ellipse cx="-650" cy="418" rx="60" ry="18" fill="#C8873E"/><ellipse cx="-650" cy="410" rx="44" ry="14" fill="#E0A85A"/>`;
    for (const gx of [-170, 110, 360]) tb += rect(gx - 14, 380, 28, 50, "rgba(214,234,242,.8)", 6) + rect(gx - 12, 400, 24, 28, "#F2A93B", 4);
    tb += rect(-360, 330, 34, 100, "#2E7A4A", 8) + rect(-352, 312, 18, 26, "#2E7A4A", 4) + rect(-358, 360, 30, 30, "#F2EFE6", 3);
    for (const cx of [-90, 90]) tb += rect(cx - 12, 330, 24, 90, "#F4EEE2", 4) + `<ellipse cx="${cx}" cy="424" rx="34" ry="10" fill="#E7C266"/>` + `<g class="flame" data-x="${cx}" data-y="326"><path d="M${cx} 290 Q${cx + 13} 312 ${cx} 328 Q${cx - 13} 312 ${cx} 290Z" fill="#F2B84B"/><path d="M${cx} 304 Q${cx + 6} 316 ${cx} 326 Q${cx - 6} 316 ${cx} 304Z" fill="#FFF3C4"/></g>`;
    const Ltab = svgAt(-900, 330, 1800, 560, `<g transform="translate(0 50)">${tb}</g>`);
    /* the foreground: the near edge of the table with a plate + glass, the chair backs */
    let fg = `<path d="M-1600 760 Q0 720 1600 760 L1600 1600 L-1600 1600Z" fill="#FBF8F1"/>` + `<path d="M-300 740 L300 740 L330 1600 L-330 1600Z" fill="#B8333B"/>`;
    fg += `<ellipse cx="-560" cy="800" rx="130" ry="36" fill="#FFFFFF"/><ellipse cx="-560" cy="796" rx="92" ry="24" fill="#EFEBE2"/><ellipse cx="-560" cy="790" rx="60" ry="16" fill="#C8873E"/>`;
    fg += rect(470, 660, 70, 130, "rgba(214,234,242,.85)", 10) + rect(476, 700, 58, 84, "#E04848", 8) + `<ellipse cx="0" cy="790" rx="110" ry="30" fill="#7A9A4A"/><ellipse cx="0" cy="780" rx="84" ry="20" fill="#9CC06A"/>`;
    fg += rect(-1200, 300, 120, 900, "#7A5234", 30) + rect(1080, 300, 120, 900, "#7A5234", 30) + rect(-1240, 280, 200, 60, "#8A5E3A", 20) + rect(1040, 280, 200, 60, "#8A5E3A", 20);
    const Lfg = svgAt(-1600, 260, 3200, 1400, fg);
    const set = makeSet(name, [{ Z: 6000, html: Lout }, { snow: 1, Z: 4000, id: `dsnow-${name}` }, { Z: 1500, html: Lwall }, { Z: 1130, html: Lfam }, { Z: 1040, html: Ltab }, { Z: 640, html: Lfg }]);
    return set;
  }

  /* ================= MUNICH: his flat in October (evening): the roofline + the TV tower, OKTOBAR on the wall ================= */
  function flatSet(name) {
    NK = 0;
    let out = `<defs><linearGradient id="msky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2F4E8C"/><stop offset=".6" stop-color="#6E8FC6"/><stop offset="1" stop-color="#E9B48A"/></linearGradient></defs>` + rect(-8000, -6000, 16000, 9000, "url(#msky)");
    /* the Olympiaturm (the TV tower) + steep Bavarian roofs with dormers + chimneys + autumn trees */
    out += rect(940, -2400, 70, 2600, "#C9D1DC") + `<ellipse cx="975" cy="-1900" rx="150" ry="44" fill="#AEB8C6"/><rect x="890" y="-1950" width="170" height="50" rx="20" fill="#C9D1DC"/>` + rect(965, -2700, 20, 320, "#9AA3B0") + circ(975, -2710, 12, "#E04848");
    for (let i = 0; i < 12; i++) { const x = -3000 + i * 520, h = 380 + ((i * 47) % 5) * 70, w = 480;
      out += rect(x, 420 - h, w, h + 600, ["#E8D6B8", "#D9C3A0", "#EADFC9", "#CDB894"][i % 4]);
      out += `<path d="M${x - 30} ${430 - h} L${x + w / 2} ${150 - h} L${x + w + 30} ${430 - h}Z" fill="${["#B8563B", "#9E4A34", "#C26A45"][i % 3]}"/>`;
      out += rect(x + w / 2 - 40, 300 - h, 80, 90, "#EADFC9") + `<path d="M${x + w / 2 - 54} ${304 - h} L${x + w / 2} ${250 - h} L${x + w / 2 + 54} ${304 - h}Z" fill="#9E4A34"/>` + rect(x + w / 2 - 24, 320 - h, 48, 50, (i % 3) ? "#F6C76A" : "#5E7298");
      out += rect(x + 60 + (i % 3) * 90, 180 - h, 40, 130, "#8A4A36");
      for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) out += rect(x + 50 + k * 150, 500 - h + r * 170, 80, 110, (r + k + i) % 3 ? "#F6C76A" : "#7A8FB8"); }
    for (let i = 0; i < 9; i++) { const x = -2600 + i * 700; out += rect(x - 12, 200, 24, 400, "#6B4527") + circ(x, 150, 120, ["#E58A3A", "#D9A33A", "#C8563B"][i % 3]) + circ(x - 70, 210, 80, ["#D9A33A", "#C8563B", "#E58A3A"][i % 3]) + circ(x + 80, 200, 90, ["#C8563B", "#E58A3A", "#D9A33A"][i % 3]); }
    const Lout = svgAt(-8000, -6000, 16000, 9000, out);
    const W0 = { x0: -600, x1: 140, y0: -620, y1: 160 };
    let wall = `<path fill-rule="evenodd" fill="#E8E1CF" d="M-4000 -3000 H4000 V700 H-4000Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>`;
    wall += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${W0.x0 - 24} ${W0.y0 - 24} H${W0.x1 + 24} V${W0.y1 + 24} H${W0.x0 - 24}Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>` + rect((W0.x0 + W0.x1) / 2 - 8, W0.y0, 16, W0.y1 - W0.y0, "#FFFDF6") + rect(W0.x0 - 50, W0.y1 + 20, W0.x1 - W0.x0 + 100, 24, "#D9D2C0", 4);
    wall += rect(W0.x0 - 20, W0.y1 + 70, W0.x1 - W0.x0 + 40, 150, "#F4F4F0", 8); for (let i = 0; i < 12; i++) wall += rect(W0.x0 + i * 64, W0.y1 + 80, 12, 130, "#DCDCD6", 4);
    /* the calendar: OKTOBAR 2026 (31 days, the month starts on a Thursday) */
    const CX = 230, CY = -600, CW = 380;
    wall += rect(CX + CW / 2 - 6, CY - 30, 12, 30, "#8E979D") + rect(CX, CY, CW, 470, "#FFFDF6", 8) + rect(CX, CY, CW, 110, "#C8343B", 8) + rect(CX, CY + 90, CW, 20, "#C8343B");
    wall += txt(CX + CW / 2, CY + 74, 58, "#F2EFE6", "OKTOBAR") + txt(CX + CW / 2, CY + 150, 30, "#7A8794", "2026");
    ["P", "U", "S", "Č", "P", "S", "N"].forEach((d, i) => (wall += txt(CX + 34 + i * 52, CY + 196, 22, "#7A8794", d)));
    for (let d = 1; d <= 31; d++) { const k = d + 2, x = CX + 34 + (k % 7) * 52, y = CY + 240 + Math.floor(k / 7) * 46; wall += `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="${k % 7 === 6 ? "#C8343B" : "#1b2b45"}" text-anchor="middle">${d}</text>`; }
    /* a shelf, a plant, a coat hook with the red scarf, a floor lamp */
    wall += rect(-1300, -300, 420, 16, "#9A6B43") + rect(-1280, -380, 70, 80, "#B86A45", 8) + circ(-1245, -410, 46, "#2E9147") + rect(-1180, -400, 40, 100, "#3F6FB0", 6) + rect(-1130, -390, 36, 90, "#F2C230", 6) + rect(-1080, -360, 140, 60, "#FFFDF6", 6) + rect(-1070, -352, 120, 44, "#8CCBEA", 4);
    wall += rect(760, -300, 140, 14, "#8E979D") + `<path d="M800 -286 Q790 -100 820 60 L860 60 Q880 -100 860 -286Z" fill="#C8343B"/>` + `<path d="M810 40 h50 M812 50 h46" stroke="rgba(255,255,255,.4)" stroke-width="4"/>`;
    wall += rect(-1500, -500, 16, 1100, "#4E585E") + `<path d="M-1570 -500 Q-1492 -640 -1414 -500Z" fill="#F2D58A"/>`;
    wall += rect(-4000, 560, 8000, 3000, "#C9A27A"); for (let i = -30; i < 30; i++) wall += rect(i * 160, 560, 6, 3000, "#B98F66");
    const Lwall = svgAt(-4000, -3000, 8000, 7000, wall);
    const Lemir = P2.el(`emirH-${name}`, LOOK.emirHome, -60, GY);
    let fg = rect(-1700, 520, 900, 60, "#9A6B43", 10) + rect(-1660, 580, 40, 800, "#7A5234") + rect(-1120, 430, 110, 100, "#F4F4F0", 14) + rect(-1012, 456, 30, 50, "none", 12, 'stroke="#F4F4F0" stroke-width="12"') + rect(-1110, 440, 90, 16, "#7A5234", 6);
    fg += rect(-1500, 380, 280, 150, "#2B2F36", 8) + rect(-1488, 392, 256, 126, "#3F6FB0", 4);
    fg += rect(1020, 400, 150, 170, "#B86A45", 12) + circ(1060, 360, 80, "#2E9147") + circ(1140, 320, 90, "#3DAA55") + circ(1090, 260, 70, "#2E9147");
    const Lfg = svgAt(-1800, 200, 3200, 1400, fg);
    return makeSet(name, [{ Z: 5000, html: Lout }, { snow: 4, Z: 3000 }, { Z: 1400, html: Lwall }, { Z: 1100, html: Lemir }, { Z: 620, html: Lfg }]);
  }

  /* ================= THE CHAIR (inside Leo's): the mirror shot; the queue's faces pressed to the window behind ================= */
  function salonSet(name) {
    NK = 0;
    let out = `<defs><linearGradient id="ssky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5FB0DE"/><stop offset="1" stop-color="#DCEFF3"/></linearGradient></defs>` + rect(-6000, -5000, 12000, 8000, "url(#ssky)");
    for (let i = 0; i < 12; i++) { const x = -3000 + i * 520, h = 900 + ((i * 41) % 5) * 160; out += rect(x, 700 - h, 480, h + 600, ["#E0A08C", "#BFD8C8", "#EBCB98", "#D6B3C9", "#C4DAE5"][i % 5]) + snowCap(x, 700 - h, 480, 30);
      for (let r = 0; r < Math.floor(h / 260); r++) for (let k = 0; k < 2; k++) out += rect(x + 70 + k * 200, 800 - h + r * 260, 130, 170, "#BFD9E8"); }
    out += rect(-6000, 700, 12000, 3000, "#E7EAEC");
    const Lout = svgAt(-6000, -5000, 12000, 8000, out);
    /* the faces at the glass (front views: they look in; hands on the glass, breath fog) */
    let faces = "";
    const FX = [-560, -330, -90, 160, 400, 620];
    FX.forEach((x, i) => { faces += P2.el(`face${i}-${name}`, qLook(i + 3), x, 280 + (i % 2) * 30); });
    let fog = ""; FX.forEach((x, i) => { fog += `<ellipse cx="${x}" cy="${280 + (i % 2) * 30 - 290}" rx="46" ry="30" fill="rgba(255,255,255,.35)"/>`;
      fog += circ(x - 82, 280 + (i % 2) * 30 - 330, 18, ["#E4AE84", "#F2C6A0", "#C98B62"][i % 3]) + circ(x + 82, 280 + (i % 2) * 30 - 330, 18, ["#E4AE84", "#F2C6A0", "#C98B62"][i % 3]); });
    const Lfog = svgAt(-1000, -400, 2000, 1200, fog);
    /* the front wall from inside: the big window (cut out), the frame, reversed gold lettering, the door, coats, a plant */
    const W0 = { x0: -760, x1: 760, y0: -520, y1: 400 };
    let wall = `<path fill-rule="evenodd" fill="#F3EFE0" d="M-4000 -3000 H4000 V700 H-4000Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>`;
    wall += rect(W0.x0, W0.y0, W0.x1 - W0.x0, W0.y1 - W0.y0, "rgba(196,226,240,.18)") + `<path d="M${W0.x0 + 120} ${W0.y1} L${W0.x0 + 520} ${W0.y0} L${W0.x0 + 620} ${W0.y0} L${W0.x0 + 220} ${W0.y1}Z" fill="rgba(255,255,255,.14)"/>`;
    wall += `<path fill-rule="evenodd" fill="#1A6142" d="M${W0.x0 - 26} ${W0.y0 - 26} H${W0.x1 + 26} V${W0.y1 + 20} H${W0.x0 - 26}Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>` + rect(-9, W0.y0, 18, W0.y1 - W0.y0, "#1A6142");
    wall += `<text x="0" y="${W0.y0 + 70}" font-family="Plus Jakarta Sans" font-weight="800" font-size="62" fill="#D9B45E" text-anchor="middle" transform="scale(-1 1)" opacity=".85">LEO'S BARBERSHOP</text>`;
    wall += rect(-4000, W0.y1 + 20, 8000, 300, "#22764F") + rect(-4000, W0.y1 + 20, 8000, 12, "#D9B45E");
    for (let i = -20; i < 20; i++) wall += rect(i * 180 + 20, W0.y1 + 70, 140, 180, "#1A6142", 6);
    wall += rect(-4000, 640, 8000, 3000, "#EDE8DA"); for (let r = 0; r < 12; r++) for (let i = -30; i < 30; i++) if ((i + r) % 2) wall += rect(i * 90, 640 + r * 60, 90, 60, "#2B2F36");
    wall += rect(-1250, -260, 300, 16, "#9A6B43") + [0, 1, 2].map((k) => `<path d="M${-1220 + k * 100} -244 q-40 200 0 360 h70 q40 -160 0 -360z" fill="${["#2B3A55", "#7A2E35", "#C9952E"][k]}"/>`).join("");
    wall += rect(1000, 300, 140, 160, "#B86A45", 12) + circ(1030, 270, 70, "#2E9147") + circ(1110, 240, 80, "#3DAA55") + circ(1060, 180, 60, "#2E9147");
    for (const lx of [-560, 0, 560]) wall += rect(lx - 2, -3000, 4, 2350, "#6b6b6b") + `<path d="M${lx - 70} -620 Q${lx - 70} -680 ${lx} -682 Q${lx + 70} -680 ${lx + 70} -620Z" fill="#1D3F6E"/><ellipse cx="${lx}" cy="-616" rx="34" ry="10" fill="#FFF3C4"/>`;
    const Lwall = svgAt(-4000, -3000, 8000, 7000, wall);
    /* the chair (back half behind him), Emir (before/after the cut) under the cape, Leo with the clipper */
    const chairBack = rect(-60, 160, 240, 300, "#1E5A3C", 40) + rect(-40, 180, 200, 40, "#26805A", 16);
    const chairFront = rect(-110, 440, 340, 70, "#26805A", 22) + rect(-130, 420, 40, 110, "#1E5A3C", 16) + rect(190, 420, 40, 110, "#1E5A3C", 16) + rect(40, 510, 40, 100, "#8E979D") + `<ellipse cx="60" cy="612" rx="130" ry="18" fill="#5E676D"/>` + rect(-10, 560, 140, 16, "#8E979D", 6);
    const cape = `<path d="M${60 - 20} ${174 + 184} Q60 ${174 + 192} ${60 + 20} ${174 + 184} L${60 + 70} ${174 + 392} Q60 ${174 + 404} ${60 - 70} ${174 + 392}Z" fill="#F7F7F3"/>`;
    const capeSvg = `<path d="M-14 356 Q60 380 134 356 L196 560 Q60 584 -76 560Z" fill="#F7F7F3"/><path d="M20 380 Q10 470 -20 566 L0 568 Q30 470 34 384Z M100 380 Q110 470 140 566 L120 568 Q90 470 86 384Z" fill="#ECECE5"/><path d="M-6 352 Q60 376 126 352 L126 368 Q60 392 -6 368Z" fill="#E8E8E0"/>`;
    let clips = ""; for (let i = 0; i < 14; i++) clips += `<rect class="clipbit" data-k="${i}" width="10" height="5" rx="2" fill="#2a1a12"/>`;
    const Lchair = svgAt(-200, 100, 600, 600, chairBack) + P2.el(`emirS-${name}`, LOOK.emirChair, 60, GY) + P2.el(`emirF-${name}`, LOOK.emirCut, 60, GY) + svgAt(-200, 300, 600, 400, capeSvg + chairFront + clips, "", `cape-${name}`);
    const Lleo = P2.el(`leoS-${name}`, LOOK.leoClip, -190, GY);
    /* the foreground: the mirror counter (bottles, the blue comb jar, a spray, the dryer) + the mirror's gold frame edges */
    let fg = rect(-1400, 640, 2800, 60, "#F4F1EA", 8) + rect(-1400, 700, 2800, 900, "#7A5234") + rect(-1400, 700, 2800, 16, "#5E3E26");
    fg += rect(-560, 520, 70, 120, "#3F6FB0", 14) + rect(-550, 500, 50, 30, "#2B4DA0", 6) + rect(-560, 560, 70, 10, "rgba(255,255,255,.4)");
    fg += rect(-420, 470, 90, 170, "rgba(90,180,200,.75)", 16) + rect(-430, 460, 110, 20, "#2B2F36", 6) + [0, 1, 2, 3].map((k) => rect(-410 + k * 18, 420, 8, 60, "#2B2F36", 3)).join("");
    fg += rect(380, 500, 56, 140, "#E04848", 14) + rect(392, 470, 32, 36, "#F2EFE6", 6) + rect(470, 540, 60, 100, "#F2C230", 12) + rect(560, 560, 120, 70, "#2B2F36", 20) + rect(640, 580, 40, 110, "#2B2F36", 10);
    fg += `<path d="M-1400 -2000 H-1160 V700 H-1400Z" fill="#D9B45E"/><path d="M-1160 -2000 H-1120 V700 H-1160Z" fill="#B98A34"/><path d="M1160 -2000 H1400 V700 H1160Z" fill="#D9B45E"/><path d="M1120 -2000 H1160 V700 H1120Z" fill="#B98A34"/>`;
    for (let i = 0; i < 8; i++) fg += circ(-1280, -700 + i * 180, 18, "#FFF3C4") + circ(1280, -700 + i * 180, 18, "#FFF3C4");
    const Lfg = svgAt(-1400, -2200, 2800, 3600, `<g transform="translate(0 -170)">${fg}</g>`);
    return makeSet(name, [{ Z: 4000, html: Lout }, { snow: 2, Z: 2600 }, { Z: 1760, html: faces }, { Z: 1740, html: Lfog }, { Z: 1650, html: Lwall }, { Z: 1080, html: Lleo }, { Z: 1000, html: Lchair }, { Z: 640, html: Lfg }]);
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

  /* ================= build ================= */
  function build() {
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    streetSet("day", 0);
    streetSet("dusk", 0.55, { near: true });
    streetSet("night", 1, { near: true });
    dinnerSet("d1", 1);
    dinnerSet("d2", 2);
    flatSet("flat");
    salonSet("salon");
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }

  /* ================= what is on screen when (mirrors world3d.js stageAt) ================= */
  function stageAt(t) {
    if (t < c.wait) return "hook";
    if (t < c.dinner1) return "lapse";
    if (t < c.munich) return "d1";
    if (t < c.ext2) return "flat";
    if (t < c.chairIn) return "e2";
    if (t < c.dinner2) return "salon";
    if (t < c.endIn) return "d2";
    return "e3";
  }

  /* ---------- the queue (last year: the men ahead go in one by one through the time-lapse) ---------- */
  const EMIR_SLOT = 4;
  /* the shift (0…4) with a fast snap per man (the time-lapse feel): each step slides in 0.14 s */
  const shiftAt = (t) => { if (t < c.lapse0) return 0; const u = clamp((t - c.lapse0) / (c.lapse1 - c.lapse0 - 0.12)) * 4; const i = Math.floor(u), f = u - i; return Math.min(4, i + E(0, 0.55, f, eo)); };
  const Q2 = [2, 5, 0, 7, 3, 11, 1, 10, 6, SHOUTER, 4, 8, 12, 13, 14, 15];
  /* Emir this year: he walks in from the left along the pavement (in front of the queue) to the door */
  const W2 = { t0: c.ext2 - 0.1, t1: c.doorOpen - 0.15, x0: -1250, x1: 400 };
  const emir2X = (t) => lerp(W2.x0, W2.x1, E(W2.t0, W2.t1, t, (x) => (x < 0.85 ? x / 0.85 * 0.93 : 0.93 + 0.07 * eo((x - 0.85) / 0.15))));

  function poseQueue(set, t, st) {
    const last = st === "hook" || st === "lapse", night = st === "e3";
    const sh = last ? shiftAt(t) : 0, nQ = set.name === "day" ? 31 : 16;
    for (let i = 0; i < nQ; i++) {
      const box = document.getElementById(`q${i}-${set.name}`); if (!box) continue;
      let k = last ? (i < EMIR_SLOT ? i : i + 1) - sh : Q2.indexOf(i) >= 0 ? Q2.indexOf(i) : i;
      let on = k > -0.98;
      let x = slotX(k), y = 0, s = 1;
      if (last && k < 0) { on = false; }
      const ph = i * 0.77, idle = Math.sin(t * 1.6 + ph);
      const stP = { on, x: x + (i % 3) * 6 - 6 + (last ? 0 : 0), y, s, bob: 2 * idle, head: 2.5 * Math.sin(t * 0.7 + ph * 2), blink: blink(t, ph), mood: i % 4 === 1 ? "bored" : i % 5 === 2 ? "flat" : "smile",
        look: 4 * Math.sin(t * 0.4 + ph), armL: 0, armR: 0, legL: 0, legR: 0, snow: night ? 1 : last ? 0.35 * sm(c.lapse0, c.lapse1, t) : 0 };
      /* stamping against the cold: a small step now and then */
      const stp = Math.pow(Math.max(0, Math.sin(t * 2.2 + i * 1.7)), 8); stP.legL = -6 * stp * (i % 2); stP.legR = 6 * stp * (1 - (i % 2)); stP.bob += 4 * stp;
      if (i % 4 === 2) { stP.armL = 14; stP.armR = -14; }   // hands at the hips (cold)
      if (st === "e2") {
        const ex = emir2X(t), dx = ex - x;
        const watch = sm(c.ext2 + 0.3, c.ext2 + 0.9, t) * clamp(1 - Math.abs(dx) / 1400);
        stP.look = clamp(dx / 30, -8, 8) * (0.4 + watch); stP.head = lerp(stP.head, clamp(dx / 90, -10, 10), watch);
        if (i === SHOUTER) {
          const pt = sm(c.shout - 0.15, c.shout + 0.2, t) * (1 - sm(c.doorOpen + 0.3, c.doorOpen + 0.7, t));
          stP.armR = -95 * pt + 18 * pt * Math.sin(t * 9) * (talk("v09", t) > 0 ? 1 : 0); stP.mood = pt > 0.3 ? "angry" : "smile"; stP.talk = talk("v09", t); stP.lean = 5 * pt; stP.bob += 6 * pt;
          stP.look = 8; stP.head = 6 * pt;
        }
        const awe = sm(c.doorOpen, c.doorOpen + 0.5, t) * (k < 6 ? 1 : 0.6);
        if (i !== SHOUTER && awe > 0) { stP.mood = awe > 0.5 ? "shock" : stP.mood; stP.look = 8; stP.head = lerp(stP.head, 8, awe); stP.lean = 4 * awe; }
      }
      if (night) { stP.mood = i % 3 === 1 ? "sad" : i % 3 === 2 ? "bored" : "flat"; stP.head = 3 * Math.sin(t * 0.8 + ph); stP.bob = 1.5 * idle; }
      P2.pose(box, stP);
    }
    /* the man who goes in (time-lapse): he walks from slot 0 into the doorway and is gone */
    const gone = document.getElementById(`gone-${set.name}`);
    if (gone) {
      let on = false, gx = 520, gs = 1;
      if (last && t >= c.lapse0) { const u = clamp((t - c.lapse0) / (c.lapse1 - c.lapse0 - 0.12)) * 4, f = u - Math.floor(u); if (u < 4) { on = f < 0.6; gx = lerp(slotX(0) + 60, 520, E(0, 0.6, f)); } }
      P2.pose(gone, { on, x: gx - 520, s: gs, legL: 18 * Math.sin(t * 22), legR: -18 * Math.sin(t * 22), bob: 4 * Math.abs(Math.sin(t * 22)) });
    }
  }
  function poseEmir1(set, t, st) {
    const box = document.getElementById(`emir1-${set.name}`), back = document.getElementById(`emir1b-${set.name}`); if (!box) return;
    const last = st === "hook" || st === "lapse";
    const sh = shiftAt(t), door = sm(c.atDoor - 0.12, c.atDoor + 0.12, t);
    const x = slotX(EMIR_SLOT - sh), dusk = sm(c.lapse0, c.lapse1, t);
    const mood = t < c.wait + 0.8 ? "smile" : t < c.lapse0 ? "bored" : "sad";
    P2.pose(box, { on: last && door < 0.5, x, bob: 2 * Math.sin(t * 1.6), head: -3 * dusk + 2 * Math.sin(t * 0.9), blink: blink(t, 0.4), mood, look: 6, lookY: 2 * dusk,
      snow: last ? clamp(dusk * 1.1) : 0, lean: 3 * dusk, armL: 10, armR: -10 });
    /* at the door: his back (over the shoulder), the shock on the lock, the slump */
    const shock = sm(c.lock + 0.05, c.lock + 0.25, t), slump = sm(c.lock + 0.45, c.lock + 0.9, t);
    P2.pose(back, { on: last && door >= 0.5, x: 400, y: 0, headY: -8 * shock + 16 * slump, head: -4 * slump, bob: 6 * shock - 10 * slump, snow: 1, lean: -3 * slump });
  }
  function poseLeoStreet(set, t, st) {
    const box = document.getElementById(`leo-${set.name}`); if (!box) return;
    const door = set.name === "day" || set.name === "dusk";
    let on = false, x = 0, armR = 0, armL = 0, mood = "flat", tk = 0, head = 0, look = 0, lean = 0;
    if (st === "lapse" && t > c.atDoor - 0.3) {
      on = true; x = -10; mood = "flat"; look = -4;
      const key = sm(c.lock - 0.1, c.lock + 0.15, t) * (1 - sm(c.lock + 0.6, c.lock + 0.9, t));
      armR = -18 * key; armL = 0; head = 4 * Math.sin(t * 2) - 6 * key; look = 6 * key;
    }
    if (st === "e2" && t > c.doorOpen - 0.8) {
      on = true; x = -28; mood = "happy";
      const wv = sm(c.doorOpen + 0.2, c.doorOpen + 0.45, t);
      armR = -168 * wv + 14 * wv * Math.sin(t * 10); tk = talk("v10", t); mood = tk > 0 ? "smile" : "happy"; look = -6; lean = 3 * wv;
      if (t > c.enter) { armL = 60 * sm(c.enter - 0.1, c.enter + 0.2, t); }
    }
    P2.pose(box, { on: on && door || (on && set.name === "day"), x, armR, armL, mood, talk: tk, head, look, blink: blink(t, 2.1), lean, bob: 1.5 * Math.sin(t * 1.5) });
  }
  function poseEmir2(set, t, st) {
    const box = document.getElementById(`emir2-${set.name}`), back = document.getElementById(`emir2b-${set.name}`); if (!box) return;
    const on = st === "e2";
    const x = emir2X(t), walking = t < W2.t1 + 0.05 ? 1 - sm(W2.t1 - 0.25, W2.t1, t) : 0;
    const ph = (t - W2.t0) * 6.2;
    const turn = sm(c.doorOpen + 0.05, c.doorOpen + 0.2, t);
    P2.pose(box, { on: on && turn < 0.5, x, legL: 24 * Math.sin(ph) * walking, legR: -24 * Math.sin(ph) * walking, bob: 9 * Math.abs(Math.sin(ph)) * walking, lean: 4 * walking,
      armL: -16 * Math.sin(ph) * walking, armR: -16 * Math.sin(ph) * walking, look: 8, mood: t > c.shout + 0.4 ? "grin" : "smile", head: 3 * walking + 2 * Math.sin(t), blink: blink(t, 0.9) });
    const enter = sm(c.enter - 0.05, c.enter + 0.25, t);
    P2.pose(back, { on: on && turn >= 0.5, x: W2.x1 + 120 * enter, y: -40 * enter, s: 1 - 0.12 * enter, bob: 1.5 * Math.sin(t * 2), head: 2 * Math.sin(t * 1.3) });
  }
  /* the door: the sign squash-flips to ZATVORENO + the key turns (last year); it swings open (this year) */
  function poseDoor(set, t, st) {
    const d = document.getElementById(`door-${set.name}`); if (!d) return;
    const flipT = c.lock - 0.32, f = clamp((t - flipT) / 0.24), sx = (st === "lapse" || st === "hook") ? Math.abs(Math.cos(f * Math.PI)) : 1;
    const zat = st === "lapse" && f >= 0.5;
    const sign = d.querySelector(".dsign"), so = d.querySelector(".dsO"), sz = d.querySelector(".dsZ"), key = d.querySelector(".key");
    const w = DOOR.x1 - DOOR.x0;
    sign.setAttribute("transform", `translate(${w / 2} 81) scale(${(Math.max(0.04, sx)).toFixed(3)} ${(1 + 0.12 * Math.sin(f * Math.PI)).toFixed(3)}) translate(${-w / 2} -81)`);
    so.setAttribute("opacity", zat ? 0 : 1); sz.setAttribute("opacity", zat ? 1 : 0);
    const kr = st === "lapse" ? 90 * E(c.lock - 0.02, c.lock + 0.22, t, eo) : 0;
    key.setAttribute("transform", `rotate(${kr.toFixed(1)} ${w - 27} 330)`);
    const open = st === "e2" ? E(c.doorOpen, c.doorOpen + 0.45, t, eo) : 0;
    const tr = `scaleX(${(1 - 0.86 * open).toFixed(3)}) skewY(${(-6 * open).toFixed(2)}deg)`;
    if (d.__tr !== tr) { d.style.transform = tr; d.__tr = tr; }
  }
  function streetAnims(set, t) {
    const el = set.el;
    /* the bulbs chase (3 phases, a step every 0.16 s), the string lights twinkle, the pole scrolls, the exhaust puffs, the clock races */
    const ph = Math.floor(t / 0.16) % 3;
    el.querySelectorAll(".bl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`b${ph}`) ? 0.25 : 1));
    const tw = Math.floor(t / 0.5) % 3;
    el.querySelectorAll(".sl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`s${tw}`) ? 0.55 : 1));
    el.querySelectorAll(".polest").forEach((g) => g.setAttribute("transform", `translate(0 ${((t * 60) % 80).toFixed(1)})`));
    el.querySelectorAll(".puff").forEach((p) => { const k = +p.dataset.k, per = 1.4, u = (((t + k * 0.47) % per) + per) % per / per;
      p.setAttribute("cx", (+p.dataset.x - 30 * u - 10 * Math.sin(k)).toFixed(1)); p.setAttribute("cy", (+p.dataset.y - 60 * u).toFixed(1)); p.setAttribute("r", (18 + 46 * u).toFixed(1)); p.setAttribute("opacity", (0.75 * (1 - u)).toFixed(2)); });
    /* the clock: normal time, then racing through the time-lapse (hours go round) */
    const race = t < c.lapse0 ? 0 : t < c.lapse1 ? (t - c.lapse0) : (c.lapse1 - c.lapse0);
    const mins = 15 * 60 + 10 + t * 2 + race * 300;
    el.querySelectorAll(".ch-m").forEach((g) => g.setAttribute("transform", `rotate(${((mins % 60) * 6).toFixed(1)} 80 40)`));
    el.querySelectorAll(".ch-h").forEach((g) => g.setAttribute("transform", `rotate(${(((mins / 60) % 12) * 30).toFixed(1)} 80 40)`));
    if (set.night >= 0.9) fireworks(document.getElementById("fw-" + set.name), FW_STREET, t, 1);
  }
  function fireworks(g, BS, t, big) {
    if (!g) return;
    g.querySelectorAll(".fw").forEach((G) => {
      const B = BS[+G.dataset.b], u = (((t - B.t0) % B.per) + B.per) % B.per, k = u / 1.3, on = u < 1.3;
      [...G.children].forEach((p, j) => { const P = B.parts[j], r = B.R * P.v * Math.sqrt(Math.min(1, k)); p.setAttribute("cx", (B.cx + Math.cos(P.a) * r).toFixed(1)); p.setAttribute("cy", (B.cy + Math.sin(P.a) * r + 60 * k * k).toFixed(1)); p.setAttribute("opacity", on ? (0.95 * (1 - k)).toFixed(2) : 0); });
    });
  }

  /* ---------- the dinners ---------- */
  function poseDinner(set, t, v) {
    const n = set.name, tata = document.getElementById(`tata-${n}`), mama = document.getElementById(`mama-${n}`), emir = document.getElementById(`emirD-${n}`);
    const SIT = 30;   // seated behind the table: the body sits lower (the table hides the legs)
    if (v === 1) {
      const pose = sm(c.pose1 - 0.1, c.pose1 + 0.25, t);
      const mt = talk("v05", t), wag = sm(c.momLine - 0.1, c.momLine + 0.3, t) * (1 - pose);
      P2.pose(mama, { x: -30 * pose, y: SIT, lean: -4 * pose + 2 * Math.sin(t * 1.3), head: -5 * wag * Math.sin(t * 2.2) - 6 * pose, talk: mt, mood: pose > 0.5 ? "happy" : "angry", look: -8 * (1 - pose), blink: blink(t, 1.1),
        armL: wag * (70 + 18 * Math.sin(t * 7.5)) + 26 * pose, armR: 0, bob: 2 * Math.sin(t * 1.7) });
      P2.pose(tata, { x: 30 * pose, y: SIT, lean: 4 * pose + 3 * Math.sin(t * 5) * (1 - pose) * sm(c.momLine + 1.5, c.momLine + 2, t), mood: t > c.momLine + 1.4 ? "happy" : "smile", look: 6 * (1 - pose), armR: -26 * pose, blink: blink(t, 2.3), head: 3 * Math.sin(t * 1.1) });
      P2.pose(emir, { y: SIT, mood: pose > 0.5 ? "flat" : "bored", look: 6 * (1 - pose), lookY: 0, head: -4 + 2 * Math.sin(t * 0.9), blink: blink(t, 0.5), bob: 1.5 * Math.sin(t * 1.2), lean: -2 });
    } else {
      const pin = sm(c.pinch - 0.25, c.pinch + 0.05, t) * (1 - sm(c.pinch + 0.55, c.pinch + 0.8, t));
      const hud = sm(c.pinch + 0.75, c.snap2 - 0.3, t);
      const mt = talk("v13", t);
      P2.pose(mama, { x: -70 * pin - 34 * hud, y: SIT, lean: -10 * pin - 5 * hud, armL: 84 * pin + 30 * hud, head: -6 * hud, talk: mt, mood: mt > 0 ? "smile" : "happy", look: -8 * (1 - hud), blink: blink(t, 1.1), bob: 2 * Math.sin(t * 1.7) });
      P2.pose(tata, { x: 34 * hud, y: SIT, lean: 5 * hud, armR: -30 * hud, mood: "happy", look: 6 * (1 - hud), blink: blink(t, 2.3), head: 3 * Math.sin(t * 1.1) + 5 * hud });
      P2.pose(emir, { y: SIT, mood: pin > 0.3 ? "closed" : "grin", headX: 0, head: 7 * pin + 2 * Math.sin(t * 0.9), look: 0, blink: blink(t, 0.5), bob: 1.5 * Math.sin(t * 1.2) });
      fireworks(document.getElementById("fwin-" + n), FW_WIN, t, 0);
    }
    set.el.querySelectorAll(".flame").forEach((f, i) => { const x = +f.dataset.x, y = +f.dataset.y, k = 1 + 0.12 * Math.sin(t * 17 + i * 2) + 0.06 * Math.sin(t * 31 + i);
      f.setAttribute("transform", `translate(${x} ${y}) scale(${(1 + 0.05 * Math.sin(t * 13 + i)).toFixed(3)} ${k.toFixed(3)}) translate(${-x} ${-y})`); });
    const tw = Math.floor(t / 0.45) % 3; set.el.querySelectorAll(".sl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`s${tw}`) ? 0.5 : 1));
  }
  function poseFlat(set, t) {
    const e = document.getElementById(`emirH-${set.name}`);
    P2.pose(e, { on: t < c.pov + 0.2, phone: 1, head: 8 + 2 * Math.sin(t * 1.4), lookY: 6, look: 0, mood: t < c.flowIn ? "smile" : "grin", blink: blink(t, 0.7), bob: 2 * Math.sin(t * 1.8) });
  }
  function poseSalon(set, t) {
    const n = set.name, before = document.getElementById(`emirS-${n}`), after = document.getElementById(`emirF-${n}`), leo = document.getElementById(`leoS-${n}`);
    const done = t >= c.cutDone;
    const st = { y: 6, head: 2 * Math.sin(t * 1.1), blink: blink(t, 0.3), armL: 0, armR: 0, look: 0 };
    P2.pose(before, Object.assign({}, st, { on: !done, mood: "flat", head: -4 + 3 * Math.sin(t * 2) }));
    P2.pose(after, Object.assign({}, st, { on: done, mood: "grin", head: 3 * Math.sin(t * 1.4), bob: 3 * sm(c.cutDone, c.cutDone + 0.2, t) * (1 - sm(c.cutDone + 0.3, c.cutDone + 0.6, t)) }));
    const cut = !done ? 1 : 1 - sm(c.cutDone, c.cutDone + 0.25, t);
    P2.pose(leo, { armR: -100 * cut - 18 * cut * Math.sin(t * 9) + (done ? -40 * sm(c.cutDone + 0.2, c.cutDone + 0.5, t) : 0), armL: done ? 0 : -14, mood: done ? "happy" : "smile", look: 7, blink: blink(t, 1.7), head: 4 * Math.sin(t * 1.2), lean: 3 });
    /* hair clippings fall down the cape while he cuts */
    set.el.querySelectorAll(".clipbit").forEach((b) => { const k = +b.dataset.k, per = 0.7, u = (((t + k * 0.23) % per) + per) % per / per;
      const on = !done && t > c.chairIn + 0.1; b.setAttribute("x", (20 + ((k * 37) % 90)).toFixed(1)); b.setAttribute("y", (370 + 190 * u).toFixed(1)); b.setAttribute("opacity", on ? (1 - u).toFixed(2) : 0);
      b.setAttribute("transform", `rotate(${(k * 40 + u * 200).toFixed(0)} ${20 + ((k * 37) % 90)} ${370 + 190 * u})`); });
    FACES.forEach((i) => { const f = document.getElementById(`face${i}-${n}`); P2.pose(f, { mood: i % 2 ? "shock" : "surprised", look: (i < 3 ? 6 : -6), head: 3 * Math.sin(t * 1.3 + i), blink: blink(t, i * 0.9), armL: 0, armR: 0, s: 1, bob: 2 * Math.sin(t * 2 + i) }); });
  }
  const FACES = [0, 1, 2, 3, 4, 5];

  /* ================= the camera per stage (ref px; mirrors world3d.js shot(t)) ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  /* a whip: the camera slings sideways off a stage (out) / lands on it (in) */
  const WHIP = 0.16;
  function whipIn(C0, t, t0, dir = 1, dist = 900) { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { x: C0.x - dir * dist * Math.pow(1 - eo(k), 1.0) }); }
  function whipOut(C0, t, t1, dir = 1, dist = 900) { const k = clamp((t - (t1 - WHIP)) / WHIP); if (k <= 0) return C0; return Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); }

  const SH = {
    hook0: cam(-3690, 40, -240, -260), hookD: cam(-2900, 40, -240, -260),
    hook1: cam(180, -560, -230, -560),
    queue: (ex) => cam(ex + 40, 262, 640, -150),
    door: cam(540, -139, 560, -1084),
    lockPull: cam(530, -130, 520, -1040),
  };
  function shot(t, st) {
    if (st === "hook") {
      /* the low dolly along the car rears (plates), then on "ovo je" the crane up over the roofs + the pan to LEO'S BARBERSHOP */
      const D = mixC(SH.hook0, SH.hookD, t / c.reveal);
      const kR = E(c.reveal - 0.05, c.sign + 0.1, t);
      let C0 = kR > 0 ? mixC(D, SH.hook1, kR) : D;
      C0.y += -120 * Math.sin(Math.PI * kR);   // the crane arcs up through the layers
      C0 = mixC(C0, SH.queue(slotX(EMIR_SLOT)), E(c.wait - 0.25, c.wait + 0.9, t) * 0.0);
      return drift(C0, t, 0.6);
    }
    if (st === "lapse") {
      /* down to Emir in the queue (from the shop sign), framed on him through the time-lapse; at the door: over his shoulder */
      const ex = slotX(EMIR_SLOT - shiftAt(t));
      let C0 = mixC(SH.hook1, SH.queue(ex), E(c.wait - 0.05, c.wait + 0.85, t));
      C0 = mixC(C0, SH.door, E(c.atDoor - 0.15, c.atDoor + 0.2, t));
      C0 = mixC(C0, SH.lockPull, sm(c.lock + 0.2, c.dinner1, t));
      return whipOut(drift(C0, t, 0.8), t, c.dinner1, 1, 700);
    }
    if (st === "d1") {
      const wide = cam(0, 420, 40, 60), mom = cam(250, 330, 700, 40), momIn = cam(240, 320, 780, 30), snap = cam(0, 380, 230, 40);
      let C0 = drift(wide, t, 0.7);
      const mk = E(c.momLook - 0.1, c.momLook + 0.45, t) * (1 - E(LINES.v05.end - 0.25, c.pose1 + 0.15, t));
      const M = mixC(mom, momIn, sm(c.momLook, LINES.v05.end, t)); M.x += 30 * Math.sin((t - c.momLook) * 0.9); M.r += 0.6 * Math.sin((t - c.momLook) * 0.8);
      C0 = mixC(C0, M, mk);
      C0 = mixC(C0, snap, E(c.pose1 - 0.05, c.snap1 - 0.05, t));
      if (t > c.snap1) C0 = mixC(C0, cam(0, 370, 300, 40), sm(c.snap1, c.munich, t));
      return whipOut(whipIn(C0, t, c.dinner1, 1, 900), t, c.munich, -1, 700);
    }
    if (st === "flat") {
      /* the flat: on Emir with the phone, then the camera flies over the phone INTO it (through him) and drifts on the room behind */
      const W0 = cam(-60, 330, 230, 20), ph = cam(-60, 422, 1035, 0), room = cam(60, -120, 900, 40);
      let C0 = drift(mixC(W0, cam(-60, 345, 340, 20), sm(c.munich, c.flowIn, t)), t, 0.6);
      C0 = mixC(C0, ph, E(c.flowIn, c.pov, t, (x) => x * x * x));
      if (t > c.pov) C0 = mixC(ph, Object.assign(room, { x: room.x + 140 * sm(c.pov, c.ext2, t) }), E(c.pov, c.pov + 0.6, t, eo));
      return whipOut(whipIn(C0, t, c.munich, -1, 700), t, c.ext2, 1, 700);
    }
    if (st === "e2") {
      /* tracking Emir along the queue (parallax: the queue + the shop slide by slower than he does), then onto the door */
      const ex = emir2X(t);
      const TR = cam(ex + 120, 230, 200, 0);
      const DO = cam(560, -139, 560, -1084);
      let C0 = mixC(TR, DO, E(c.doorOpen - 0.7, c.doorOpen + 0.15, t));
      C0 = drift(C0, t, 0.5);
      /* "enter": the fly-through: the camera pushes through the doorway into the shop */
      const k = E(c.enter, c.chairIn + 0.02, t, (x) => x * x);
      if (k > 0) C0 = mixC(C0, cam(520, -139, 1150, -1084), k);
      return whipIn(C0, t, c.ext2, 1, 900);
    }
    if (st === "salon") {
      const A = cam(-40, 250, 300, 30), B = cam(-20, 260, 380, 30);
      let C0 = drift(mixC(A, B, sm(c.chairIn, c.dinner2, t)), t, 0.6);
      C0 = mixC(cam(-40, 260, 700, 20), C0, E(c.chairIn, c.chairIn + 0.35, t, eo));   // landing from the fly-through
      return whipOut(C0, t, c.dinner2, 1, 700);
    }
    if (st === "d2") {
      const wide = cam(0, 420, 160, 50), pin = cam(120, 380, 420, 40), snap = cam(0, 380, 240, 40);
      let C0 = drift(mixC(wide, pin, E(c.dinner2 + 0.2, c.pinch, t) * (1 - E(c.pinch + 0.6, c.snap2 - 0.2, t))), t, 0.6);
      C0 = mixC(C0, snap, E(c.snap2 - 0.6, c.snap2 - 0.05, t));
      if (t > c.snap2) C0 = mixC(C0, cam(0, 370, 300, 40), sm(c.snap2, c.night, t));
      return whipOut(whipIn(C0, t, c.dinner2, 1, 900), t, c.night, -1, 700);
    }
    /* e3: the night street, low between two parked cars, looking up at the snowed-in queue under the sign; a slow push */
    const N0 = cam(200, 100, -150, 60), N1 = cam(200, 110, -60, 60);
    return whipIn(drift(mixC(N0, N1, sm(c.night, DUR, t)), t, 0.5), t, c.night, -1, 900);
  }

  /* ================= one frame ================= */
  let lastBlur = -1, lastCam = null, lastSet = null;
  function applySet(set, C0, alpha) {
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }   // display, not visibility: a layer set visible inside would show through
    const a = alpha.toFixed(3);
    if (set.alpha !== a) { set.el.style.opacity = a; set.alpha = a; }
    const rt = `rotate(${C0.r.toFixed(3)}deg)`;
    if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const dz = L.Z - C0.z;
      if (L.snow) {
        const k = 1000 / Math.max(80, dz), sz = Math.round(L.size * Math.min(2.4, Math.max(0.6, k * (L.Z / 1000)))), fall = (T_NOW * L.v * k) % sz, side = Math.sin(T_NOW * 0.8 + L.snow) * 20 * k;
        const bx = ((-k * C0.x + side) % sz + sz) % sz, by = ((fall - k * C0.y + C0.sy) % sz + sz) % sz;
        L.el.style.backgroundSize = `${sz}px ${sz}px`; L.el.style.backgroundPosition = `${bx.toFixed(1)}px ${by.toFixed(1)}px`;
        continue;
      }
      if (dz < 60) { if (L.on !== false) { L.el.style.visibility = "hidden"; L.on = false; } continue; }
      if (L.on !== true) { L.el.style.visibility = "visible"; L.on = true; }
      const k = 1000 / dz, tx = 540 + (C0.sx || 0) - k * C0.x, ty = 960 + C0.sy - k * C0.y;
      const tr = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
  }
  function hideSet(set) { if (set.vis) { set.el.style.display = "none"; set.vis = false; } }
  let T_NOW = 0;
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60); T_NOW = t;
    const st = stageAt(t), C0 = shot(t, st);
    const show = {};
    if (st === "hook" || st === "lapse") {
      const dusk = st === "lapse" ? sm(c.lapse0, c.lapse1, t) : 0;
      show.day = 1; if (dusk > 0) show.dusk = dusk;
    } else if (st === "e2") show.day = 1;
    else if (st === "e3") show.night = 1;
    else if (st === "d1") show.d1 = 1;
    else if (st === "d2") show.d2 = 1;
    else if (st === "flat") show.flat = 1;
    else if (st === "salon") show.salon = 1;
    for (const s of Object.values(SETS)) {
      if (!(s.name in show)) { hideSet(s); continue; }
      applySet(s, C0, show[s.name]);
      if (s.name === "day" || s.name === "dusk" || s.name === "night") {
        poseQueue(s, t, st); poseEmir1(s, t, st); poseLeoStreet(s, t, st); poseEmir2(s, t, st); poseDoor(s, t, st); streetAnims(s, t);
        /* the hook cars only belong to the hook + the night shot; the near lamp posts only outdoors on the move */
        const carsOn = st === "hook" || st === "e3"; const cl = document.getElementById(`carL-${s.name}`); if (cl && cl.__on !== carsOn) { cl.style.display = carsOn ? "" : "none"; cl.__on = carsOn; }
      }
      if (s.name === "d1") poseDinner(s, t, 1);
      if (s.name === "d2") poseDinner(s, t, 2);
      if (s.name === "flat") poseFlat(s, t);
      if (s.name === "salon") poseSalon(s, t);
    }
    /* motion blur on the whips and the fast moves: the screen speed of the reference plane */
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(Math.max(0, t - 1 / 30), stageAt(Math.max(0, t - 1 / 30)));
    const k = 1000 / Math.max(120, 1000 - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y + (p.sy - C0.sy) / k) * k;
    const bx = stageAt(Math.max(0, t - 1 / 30)) === st && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = stageAt(Math.max(0, t - 1 / 30)) === st && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= the prints (the frozen dinner frame) + Leo's portrait for the app ================= */
  function freezeInto(box, setName, t, w, h) {
    renderAt(t);
    const src = SETS[setName].el, cl = src.cloneNode(true);
    let html = cl.outerHTML.replace(/\sid="([^"]+)"/g, ` id="$1-pr${freezeInto.n}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-pr${freezeInto.n})`);
    freezeInto.n++;
    html = html.replace(/visibility:\s*visible/g, "visibility: inherit");   // a hidden phone/print must hide its frozen frame too
    const k = w / 1080, top = -(1920 * k - h) / 2;
    box.innerHTML = `<div class="w2s" style="position:absolute;left:0;top:${top.toFixed(1)}px;width:1080px;height:1920px;transform:scale(${k.toFixed(5)});transform-origin:0 0;overflow:hidden">${html}</div>`;
    box.firstChild.firstChild.style.visibility = "inherit"; box.firstChild.firstChild.style.display = "block"; box.firstChild.firstChild.style.opacity = "1";
  }
  freezeInto.n = 0;
  function portraitURL() {
    const body = P2.svg("pt", LOOK.leo);
    return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 225" width="360" height="450"><rect x="-10" y="10" width="180" height="225" fill="#E9E2D2"/><circle cx="80" cy="100" r="140" fill="#DCE8E0"/>${body}</svg>`);
  }
  function finish() {
    /* the polaroids: the frame at the flash, frozen */
    document.querySelectorAll("img[data-p]").forEach((img) => {
      const p = img.dataset.p;
      if (p === "Kemal") { img.src = portraitURL(); return; }
      const box = document.createElement("div"), w = img.parentElement.clientWidth || parseFloat(img.parentElement.style.width) || 600, h = img.parentElement.clientHeight || parseFloat(img.parentElement.style.height) || 750;
      box.style.cssText = "position:relative;width:100%;height:100%;overflow:hidden;background:#F1DFC0";
      img.replaceWith(box);
      freezeInto(box, p === "Fam1" ? "d1" : "d2", p === "Fam1" ? c.snap1 : c.snap2, w, h);
    });
    /* the clock: a proxy property on the main timeline drives the world (seek-safe, any direction) */
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK };
  build();
})();
