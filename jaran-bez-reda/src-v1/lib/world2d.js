/* lib/world2d.js — "Jaran si, al' termin nisi", drawn in 2D in ja-sam-prvi's language (solid matte fills, one soft shade, no
   outlines, chunky front-facing lib/people2d.js figures), shot with ja-sam-prvi's 2.5D MULTIPLANE camera:
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets:
     SHOP  Kenan's shop on the Miljacka (one room): the bench (left), the big back window (river + the stone bridge, sky day → dusk →
           night), the analog wall clock over it, the door (right of the window), the mirror + barber chair (right). The FANTASY is the
           same room recoloured (an arena wash, a red sky, the bench as a cheering crowd), the window shatters into cartoon shards.
     SKY   outside over the Miljacka + the bridge: the jaran sails away, smaller and smaller, into a twinkle star.
   The fight HUD, the headline, the phone rig and the CTA are DOM (lib/film.js). Speech bubbles (the jaran's + Mirza's lines only;
   Kenan's to-camera lines get none) are drawn here, anchored to the speaker's mouth every frame.
   Seek-safe: renderAt(t) is a pure function of t (no Math.random / Date.now / timers), driven by a proxy tween on the one "main"
   timeline (and by hf-seek); every attribute it touches is rewritten every frame. */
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
  const S = P2.SKIN;

  /* ================= drawing helpers (ref px) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;

  /* ================= the people ================= */
  const LOOK = {
    /* Kenan = the flat Kenan of ne-dodje-b: quiff #4A3428, skin #E3BE9E, mustard top #B98A2E */
    kenan: { shirt: "#B98A2E", top: "tee", acc2: "#8E6A22", hair: "quiff", hairC: "#4A3428", skin: "#E3BE9E", pants: "#2F2F35", browC: "#4A3428", boot: "#1A1A1A", clipper: true, props: true },
    /* the jaran: curly mop, teal tee, a gold chain, white sneakers */
    jaran: { shirt: "#1F7A6B", top: "tee", acc2: "#E7C266", hair: "curly", hairC: "#2a1d15", skin: S.b, pants: "#2B2B33", browC: "#2a1d15", boot: "#F2EFE6" },
    /* the bench, 20-somethings: Mirza (buzz, beard, black tee), Senad (side part, glasses, purple jacket), Adnan (fade, red puffer) */
    mirza: { shirt: "#2B2B33", top: "tee", acc2: "#4a4a55", hair: "buzz", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#4a3c2e", browC: "#1b1512", boot: "#1c1c1c" },
    senad: { shirt: "#5B4A8A", top: "coat", acc2: "#E9E4D8", hair: "side", hairC: "#6b4a2c", glasses: true, skin: S.a, pants: "#2B3A55", browC: "#6b4a2c", boot: "#3a2a20" },
    adnan: { shirt: "#B8333B", top: "puffer", hair: "fade", hairC: "#2a1d15", skin: S.d, pants: "#3a3f4a", browC: "#2a1d15", boot: "#F2EFE6" },
  };
  const CAPES = ["#2B3A55", "#7A2E35", "#2E7A78", "#F2F0EA"];   // Mirza, Senad, Adnan, the jaran (Wednesday): a different colour each
  const CLIENTS = ["mirza", "senad", "adnan", "jaran"];

  /* ================= layer + set machinery (ja-sam-prvi) ================= */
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

  /* ================= the story's clock + light ================= */
  const FAN = (t) => t >= c.fight0 && t < c.snap;                  // the fantasy (the genre break)
  const BROKEN = (t) => t >= c.hGlass && t < c.snap;               // the window is gone (fantasy only)
  const EVE = (t) => t >= c.eve && t < c.wed;                      // evening, lights low
  const DUSK = (t) => (t >= c.lapse && t < c.eve ? 0.85 * sm(c.swap1, c.lapseEnd, t) : 0);
  const minutesAt = (t) => {
    if (t < c.snap) return 16 * 60 + 58;
    if (t < c.chat) return 16 * 60 + 59;
    if (t < c.lapse) return 17 * 60 + 3;
    if (t < c.eve) {   // 17:05 → 17:32 (Senad sits) → 18:02 (Adnan sits) → 18:24
      if (t < c.swap1) return lerp(17 * 60 + 5, 17 * 60 + 32, sm(c.lapse, c.swap1, t));
      if (t < c.swap2) return lerp(17 * 60 + 32, 18 * 60 + 2, sm(c.swap1, c.swap2, t));
      return lerp(18 * 60 + 2, 18 * 60 + 24, sm(c.swap2, c.lapseEnd, t));
    }
    if (t < c.wed) return 20 * 60 + 41;
    return t < c.wed + 0.3 ? 9 * 60 + 59 : 10 * 60;
  };

  /* ================= SHOP ================= */
  const GY = 600;
  const WIN = { x0: -330, x1: 330, y0: -60, y1: 400 };     // the big back window (river + bridge)
  const DOOR = { x0: 380, x1: 560, y0: 40 };                // the shop door, right of the window
  const CLK = { x: -60, y: -175, r: 70 };                   // the analog wall clock over the window
  const CHX = 790, KCX = CHX - 190;                         // the barber chair; Kenan cutting beside it (in front, never behind)
  const BENCH = { x0: -790, x1: -340, seat: 462 };
  const BX = { mirza: -450, senad: -570, adnan: -690 };     // on the bench (Mirza nearest the middle)
  const KX0 = -80, JX0 = 64;                                // Kenan + the jaran in the middle of the shop
  const KF = -200, JF = 190;                                // the fight marks

  /* the view out of the window (also the SKY set): sky, Trebević, the far bank (Austro-Hungarian facades), the river, a stone
     bridge (one hump, three arches); mode = "day" | the overlays (dusk / night / fight) are separate layers with an opacity */
  function bridge(x0, x1, deck, water, col = "#D8CDB5", sh = "#BBAF96") {
    const w = x1 - x0, cx = (x0 + x1) / 2, hump = 46;
    let s = `<path d="M${x0} ${deck + 26} Q${cx} ${deck - hump} ${x1} ${deck + 26} L${x1} ${water + 30} L${x0} ${water + 30}Z" fill="${col}"/>`;
    const arch = (ax, aw, ah) => `<path d="M${ax - aw / 2} ${water + 30} L${ax - aw / 2} ${water - ah * 0.35} Q${ax} ${water - ah * 1.25} ${ax + aw / 2} ${water - ah * 0.35} L${ax + aw / 2} ${water + 30}Z" fill="#5F8E86"/>`;
    s += arch(cx, w * 0.34, (water - deck) * 0.9) + arch(cx - w * 0.31, w * 0.16, (water - deck) * 0.45) + arch(cx + w * 0.31, w * 0.16, (water - deck) * 0.45);
    s += `<path d="M${x0} ${deck + 26} Q${cx} ${deck - hump} ${x1} ${deck + 26}" stroke="${sh}" stroke-width="14" fill="none"/>`;
    s += `<path d="M${x0} ${deck + 4} Q${cx} ${deck - hump - 22} ${x1} ${deck + 4}" stroke="${col}" stroke-width="10" fill="none"/>`;
    for (let i = 0; i < 9; i++) { const u = i / 8, x = lerp(x0 + 20, x1 - 20, u), y = deck + 4 - (hump + 22) * 4 * u * (1 - u) * 0.98; s += rect(x - 4, y, 8, 22 - 0 * u, sh); }
    return s;
  }
  function outsideArt(W0, W1, base) {   // base = the river line (ref px); the far bank sits on it
    let s = `<defs><linearGradient id="skyD" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4FA6DA"/><stop offset=".7" stop-color="#9DD2EC"/><stop offset="1" stop-color="#E1F1F2"/></linearGradient></defs>`;
    s += rect(W0, base - 4000, W1 - W0, 4200, "url(#skyD)");
    s += `<path d="M${W0} ${base - 150} Q${W0 + 700} ${base - 430} ${W0 + 1500} ${base - 260} Q${W0 + 2300} ${base - 120} ${W0 + 3100} ${base - 360} Q${W0 + 3800} ${base - 470} ${W1} ${base - 220} L${W1} ${base} L${W0} ${base}Z" fill="#7FA27A"/>`;
    s += `<path d="M${W0} ${base - 90} Q${W0 + 900} ${base - 250} ${W0 + 1800} ${base - 140} Q${W0 + 2700} ${base - 60} ${W1} ${base - 190} L${W1} ${base} L${W0} ${base}Z" fill="#6A9068"/>`;
    const FC = ["#E9D8B4", "#D9A88C", "#F1E6CF", "#CFC0A0", "#E7C9A8", "#D4B98E"];
    for (let i = 0, x = W0; x < W1; i++) { const w = 150 + ((i * 37) % 70), h = 130 + ((i * 53) % 90), col = FC[i % FC.length];
      s += rect(x, base - h, w - 6, h, col) + `<path d="M${x - 8} ${base - h} L${x + (w - 6) / 2} ${base - h - 46} L${x + w + 2} ${base - h}Z" fill="${i % 3 ? "#B5523E" : "#9C4434"}"/>`;
      for (let r = 0; r < Math.floor((h - 30) / 46); r++) for (let k = 0; k < Math.floor((w - 30) / 38); k++) s += `<rect class="fw" x="${x + 16 + k * 38}" y="${base - h + 18 + r * 46}" width="20" height="26" rx="3" fill="#7E95A3"/>`;
      x += w; }
    s += rect(W0, base, W1 - W0, 30, "#BDB4A0");               // the far embankment wall
    s += rect(W0, base + 30, W1 - W0, 900, "#6F9C8E");          // the Miljacka
    for (let i = 0; i < 40; i++) s += rect(W0 + ((i * 263) % (W1 - W0)), base + 60 + ((i * 71) % 260), 70 + (i % 3) * 30, 6, "rgba(255,255,255,.22)", 3);
    return s;
  }

  /* the barber chair (ja-sam-prvi geometry: the client sits IN it: back, seat, pole, base behind him; cape + armrests in front) */
  const CO = CHX - 60;
  const chairBack = rect(CO - 60, 160, 240, 300, "#2A2A2E", 40) + rect(CO - 40, 180, 200, 40, "#3A3A40", 16)
    + rect(CO - 110, 440, 340, 70, "#3A3A40", 22) + rect(CO + 40, 505, 40, 100, "#9AA0A6") + `<ellipse cx="${CO + 60}" cy="614" rx="130" ry="16" fill="#6E747A"/>`
    + rect(CO - 30, 590, 180, 14, "#9AA0A6", 6) + rect(CO + 50, 576, 20, 16, "#9AA0A6");
  const chairFront = rect(CO - 130, 420, 40, 110, "#2A2A2E", 16) + rect(CO + 190, 420, 40, 110, "#2A2A2E", 16) + rect(CO - 136, 412, 52, 18, "#3A3A40", 9) + rect(CO + 184, 412, 52, 18, "#3A3A40", 9);
  const capeG = (k, col) => `<g class="cape${k}" opacity="0" transform="translate(${CO} 0)"><path d="M-14 390 Q60 414 134 390 L196 566 Q60 590 -76 566Z" fill="${col}"/><path d="M20 412 Q10 490 -20 570 L0 572 Q30 490 34 416Z M100 412 Q110 490 140 570 L120 572 Q90 490 86 416Z" fill="rgba(0,0,0,.08)"/><path d="M-6 386 Q60 410 126 386 L126 402 Q60 426 -6 402Z" fill="rgba(0,0,0,.1)"/></g>`;

  function shopSet(name) {
    /* outside (behind the window): far, so it parallaxes */
    const Lout = svgAt(-4000, -4400, 8000, 6000, outsideArt(-4000, 4000, 180) + bridge(-620, 420, 150, 210));
    /* the light outside: dusk (warm), night (navy + lit windows), the fantasy sky (red-orange) */
    const Ldusk = svgAt(-4000, -4400, 8000, 6000, `<defs><linearGradient id="duskG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3B3A78"/><stop offset=".55" stop-color="#D9725A"/><stop offset="1" stop-color="#F2B36A"/></linearGradient></defs>` + rect(-4000, -4400, 8000, 6000, "url(#duskG)", 0, 'opacity=".72"'));
    let ng = rect(-4000, -4400, 8000, 6000, "rgb(16,22,52)", 0, 'opacity=".86"');
    for (let i = 0; i < 70; i++) ng += rect(-1600 + ((i * 197) % 3200), -40 + ((i * 61) % 190), 20, 26, "#F6CF7A", 3);
    for (let i = 0; i < 9; i++) ng += circ(-620 + i * 130, 116 - 30 * Math.sin(Math.PI * i / 8), 7, "#FFE3A0");
    const Lnight = svgAt(-4000, -4400, 8000, 6000, ng);
    const Lfsky = svgAt(-4000, -4400, 8000, 6000, `<defs><linearGradient id="fskyG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2A0F3E"/><stop offset=".5" stop-color="#C2304A"/><stop offset="1" stop-color="#F59A3C"/></linearGradient></defs>` + rect(-4000, -4400, 8000, 6000, "url(#fskyG)", 0, 'opacity=".78"'));
    /* THE BACK WALL: plain warm wall, an oak-slat band, the window hole + the door hole, one-colour floor */
    const cut = `M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z`;
    let w = `<path fill-rule="evenodd" fill="#ECE5D6" d="M-3000 -3000 H3000 V${GY} H-3000Z ${cut}"/>`;
    w += `<path fill-rule="evenodd" fill="#C89B67" d="M-3000 300 H3000 V${GY} H-3000Z M${WIN.x0 - 30} 300 H${WIN.x1 + 30} V${GY} H${WIN.x0 - 30}Z M${DOOR.x0 - 20} 300 H${DOOR.x1 + 20} V${GY} H${DOOR.x0 - 20}Z"/>`;
    for (let x = -2990; x < 3000; x += 34) { if ((x > WIN.x0 - 34 && x < WIN.x1 + 30) || (x > DOOR.x0 - 30 && x < DOOR.x1 + 20)) continue; w += rect(x, 300, 4, GY - 300, "rgba(0,0,0,.08)"); }
    w += rect(-3000, 296, WIN.x0 - 30 + 3000, 8, "#A87E4E") + rect(WIN.x1 + 30, 296, DOOR.x0 - 20 - WIN.x1 - 30, 8, "#A87E4E") + rect(DOOR.x1 + 20, 296, 3000, 8, "#A87E4E");
    /* the window frame: black steel, one mullion, a sill */
    w += `<path fill-rule="evenodd" fill="#1F2124" d="M${WIN.x0 - 18} ${WIN.y0 - 18} H${WIN.x1 + 18} V${WIN.y1 + 18} H${WIN.x0 - 18}Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z"/>` + rect(WIN.x0 - 40, WIN.y1 + 14, WIN.x1 - WIN.x0 + 80, 20, "#D9D2C2", 4);
    /* the door frame (the leaf is its own element) */
    w += `<path fill-rule="evenodd" fill="#1F2124" d="M${DOOR.x0 - 16} ${DOOR.y0 - 16} H${DOOR.x1 + 16} V${GY} H${DOOR.x0 - 16}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>`;
    w += rect(DOOR.x0, DOOR.y0, DOOR.x1 - DOOR.x0, GY - DOOR.y0, "#CFE0E6");   // the street through the open door: pale
    /* the analog clock (memory: analog, hands) */
    w += circ(CLK.x, CLK.y, CLK.r + 8, "#1F2124") + circ(CLK.x, CLK.y, CLK.r, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r0 = i % 3 ? 56 : 50; w += `<path d="M${f1(CLK.x + r0 * Math.sin(a))} ${f1(CLK.y - r0 * Math.cos(a))} L${f1(CLK.x + 62 * Math.sin(a))} ${f1(CLK.y - 62 * Math.cos(a))}" stroke="#1F2124" stroke-width="${i % 3 ? 3 : 6}" stroke-linecap="round"/>`; }
    w += `<g class="ch-h"><rect x="${CLK.x - 4}" y="${CLK.y - 38}" width="8" height="42" rx="4" fill="#1F2124"/></g><g class="ch-m"><rect x="${CLK.x - 2.5}" y="${CLK.y - 56}" width="5" height="60" rx="2.5" fill="#B8333B"/></g>` + circ(CLK.x, CLK.y, 6, "#1F2124");
    /* the shop name over the bench, the price board, a plant, the mirror + shelf at the chair */
    w += txt(-565, -150, 70, "#1F2124", "KENAN", 'letter-spacing="10"') + rect(-760, -128, 390, 6, "#C89B67");
    w += rect(-760, -100, 390, 210, "#1F2124", 12) + txt(-565, -48, 34, "#E7C266", "CIJENE");
    [["Šišanje", "12 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].forEach(([n, p], i) => { const y = 6 + i * 38;
      w += `<text x="-730" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F2EFE6">${n}</text><text x="-400" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#E7C266" text-anchor="end">${p}</text>`; });
    w += rect(-1030, 380, 120, 220, "#3A3F4A", 16) + circ(-990, 330, 70, "#4E8A55") + circ(-930, 300, 64, "#5E9C63") + circ(-970, 250, 56, "#4E8A55");
    const MX = CHX;
    w += rect(MX - 170, -120, 340, 420, "#1F2124", 26) + rect(MX - 154, -104, 308, 388, "#CFE0E6", 18) + `<path d="M${MX - 120} 270 L${MX + 40} -90 L${MX + 90} -70 L${MX - 70} 275Z" fill="rgba(255,255,255,.28)"/>`;
    w += rect(MX - 220, 300, 440, 22, "#C89B67", 6) + rect(MX - 180, 268, 30, 32, "#3F8FD0", 6) + rect(MX - 130, 256, 22, 44, "#F2EFE6", 6) + rect(MX + 120, 276, 60, 24, "#3d4146", 6);
    w += rect(-3000, GY, 6000, 1600, "#B7A58E") + rect(-3000, GY, 6000, 10, "rgba(0,0,0,.12)");
    const Lwall = svgAt(-3000, -3000, 6000, 5200, w);
    /* the door leaf: glass in a black frame; it swings (scaleX about the hinge) */
    const Ldoor = `<div class="door" id="dl-${name}" style="left:${DOOR.x0}px;top:${DOOR.y0}px;width:${DOOR.x1 - DOOR.x0}px;height:${GY - DOOR.y0}px;transform-origin:0 50%"><svg width="${DOOR.x1 - DOOR.x0}" height="${GY - DOOR.y0}" viewBox="0 0 ${DOOR.x1 - DOOR.x0} ${GY - DOOR.y0}" overflow="visible" xmlns="http://www.w3.org/2000/svg">`
      + `<path fill-rule="evenodd" fill="#1F2124" d="M0 0 H180 V560 H0Z M16 16 H164 V470 H16Z"/>` + rect(16, 16, 148, 454, "rgba(196,226,240,.55)") + `<path d="M40 440 L140 40 L158 40 L58 446Z" fill="rgba(255,255,255,.3)"/>` + rect(144, 250, 12, 90, "#C89B67", 6)
      + rect(30, 120, 120, 50, "#FBF8F0", 8) + `<text x="90" y="155" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#2E9147" text-anchor="middle">OTVORENO</text></svg></div>`;
    /* the window glass: intact (a pale pane + glare) or broken (jagged leftovers in the frame) */
    const glass = `<g class="gIn">${rect(WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0, "rgba(196,226,240,.2)")}<path d="M${WIN.x0 + 60} ${WIN.y1} L${WIN.x0 + 260} ${WIN.y0} L${WIN.x0 + 330} ${WIN.y0} L${WIN.x0 + 130} ${WIN.y1}Z M${WIN.x0 + 400} ${WIN.y1} L${WIN.x0 + 520} ${WIN.y0} L${WIN.x0 + 550} ${WIN.y0} L${WIN.x0 + 430} ${WIN.y1}Z" fill="rgba(255,255,255,.2)"/>${rect(-9, WIN.y0, 18, WIN.y1 - WIN.y0, "#1F2124")}</g>`
      + `<g class="gOut" opacity="0" fill="rgba(206,234,246,.75)"><path d="M${WIN.x0} ${WIN.y0} L${WIN.x0 + 150} ${WIN.y0} L${WIN.x0 + 40} ${WIN.y0 + 120} L${WIN.x0 + 70} ${WIN.y0 + 190} L${WIN.x0} ${WIN.y0 + 260}Z"/><path d="M${WIN.x1} ${WIN.y0} L${WIN.x1 - 190} ${WIN.y0} L${WIN.x1 - 60} ${WIN.y0 + 90} L${WIN.x1} ${WIN.y0 + 200}Z"/><path d="M${WIN.x0} ${WIN.y1} L${WIN.x0} ${WIN.y1 - 150} L${WIN.x0 + 90} ${WIN.y1 - 60} L${WIN.x0 + 200} ${WIN.y1}Z"/><path d="M${WIN.x1} ${WIN.y1} L${WIN.x1 - 230} ${WIN.y1} L${WIN.x1 - 120} ${WIN.y1 - 80} L${WIN.x1} ${WIN.y1 - 210}Z"/>${rect(-9, WIN.y0, 18, 70, "#1F2124")}${rect(-9, WIN.y1 - 50, 18, 50, "#1F2124")}</g>`
      /* v14: the 1 s flash of the fight's K.O. on the window glass */
      + `<g class="koG" opacity="0" transform="translate(205 170)"><g class="koGi"><text x="0" y="40" font-family="Plus Jakarta Sans" font-weight="800" font-size="150" fill="#E7C266" text-anchor="middle" stroke="#141414" stroke-width="10" paint-order="stroke" letter-spacing="-4">K.O.</text></g></g>`;
    const Lglass = svgAt(WIN.x0 - 40, WIN.y0 - 40, WIN.x1 - WIN.x0 + 80, WIN.y1 - WIN.y0 + 80, glass);
    /* the FANTASY arena wash (in front of the wall, behind the people): a dark violet → hot orange grade + speed lines */
    let fw = `<defs><radialGradient id="arenaG" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#F59A3C" stop-opacity=".25"/><stop offset=".6" stop-color="#7A1F55" stop-opacity=".55"/><stop offset="1" stop-color="#1A0B2A" stop-opacity=".8"/></radialGradient></defs>` + rect(-3000, -3000, 6000, 3600, "url(#arenaG)");
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r0 = 520, r1 = 2600; fw += `<path d="M${f1(r0 * Math.cos(a))} ${f1(170 + r0 * Math.sin(a))} L${f1(r1 * Math.cos(a + 0.03))} ${f1(170 + r1 * Math.sin(a + 0.03))} L${f1(r1 * Math.cos(a - 0.03))} ${f1(170 + r1 * Math.sin(a - 0.03))}Z" fill="rgba(255,236,200,.1)"/>`; }
    fw += `<path fill-rule="evenodd" fill="#1A0B2A" fill-opacity=".001" d="M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z"/>`;
    const Larena = svgAt(-3000, -3000, 6000, 3600, fw);
    /* evening: the room dims (a veil over the wall), the window keeps its own night */
    const Leve = svgAt(-3000, -3000, 6000, 5200, `<path fill-rule="evenodd" fill="rgb(22,26,52)" d="M-3000 -3000 H3000 V2200 H-3000Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z"/>`);
    /* the bench: the backrest on the wall, the seat behind the sitters (their shins in front) */
    const Lbench = svgAt(BENCH.x0 - 20, 300, BENCH.x1 - BENCH.x0 + 40, 320, rect(BENCH.x0, 330, BENCH.x1 - BENCH.x0, 26, "#8A5E3A", 10) + rect(BENCH.x0, BENCH.seat, BENCH.x1 - BENCH.x0, 26, "#A87344", 8) + rect(BENCH.x0, BENCH.seat + 26, BENCH.x1 - BENCH.x0, 8, "rgba(0,0,0,.15)") + rect(BENCH.x0 + 20, BENCH.seat + 26, 18, GY - BENCH.seat - 26, "#2A2A2E") + rect(BENCH.x1 - 38, BENCH.seat + 26, 18, GY - BENCH.seat - 26, "#2A2A2E"));
    const Lsit = ["adnan", "senad", "mirza"].map((k) => P2.el(`b-${k}-${name}`, LOOK[k], BX[k], GY)).join("");
    /* the 10 / 10 / 10 score cards (KO): held up over the heads */
    const card = (x, k) => `<g class="sc${k}" opacity="0" transform="translate(${x} 236)"><g class="sci">${rect(-52, -44, 104, 84, "#FBF8F0", 10, 'stroke="#141414" stroke-width="6"')}${txt(0, 22, 58, "#141414", "10")}</g></g>`;
    const Lcards = svgAt(-900, 0, 700, 500, ["mirza", "senad", "adnan"].map((k, i) => card(BX[k] + 74, i)).join(""));
    /* the chair + clients + Kenan cutting */
    const LchairB = svgAt(CO - 200, 100, 600, 600, chairBack);
    const Lcl = CLIENTS.map((k, i) => P2.el(`cl${i}-${name}`, LOOK[k], CHX, GY)).join("");
    let clips = ""; for (let i = 0; i < 14; i++) clips += `<rect class="clipbit" data-k="${i}" width="10" height="5" rx="2" fill="#2a1a12"/>`;
    const Lcape = svgAt(CO - 200, 300, 600, 400, CAPES.map((col, i) => capeG(i, col)).join("") + chairFront + `<g transform="translate(${CO} 0)">${clips}</g>`);
    const LkenC = P2.el(`kenC-${name}`, LOOK.kenan, KCX, GY);
    /* the main pair: Kenan + the jaran (the jaran a hair in front: his arm goes round Kenan's neck) */
    const Lken = P2.el(`ken-${name}`, LOOK.kenan, KX0, GY);
    const Ljr = P2.el(`jr-${name}`, LOOK.jaran, JX0, GY);
    const LjrT = P2.el(`jrT-${name}`, LOOK.jaran, 0, GY);       // thrown: in front of the wall until the glass
    const LjrO = P2.el(`jrO-${name}`, LOOK.jaran, 0, GY);       // beyond the glass: behind the wall, seen through the hole
    /* the fantasy FX (in front of the fighters): the spray burst, the cape swoosh, the clipper buzz lines, the hit sparks, shards */
    let fx = `<g class="fxSpray" opacity="0">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<circle class="dr" data-k="${i}" r="${8 + (i % 3) * 4}" fill="#8CCBF0"/>`).join("")}<path class="mist" d="" fill="rgba(170,220,250,.55)"/></g>`;
    fx += `<g class="fxCape" opacity="0"><path class="cp" d="" fill="#C8343B"/><path class="cp2" d="" fill="rgba(0,0,0,.14)"/></g>`;
    fx += `<g class="fxBuzz" opacity="0">${[0, 1, 2, 3, 4].map((i) => `<path class="bz" data-k="${i}" d="" stroke="#141414" stroke-width="6" stroke-linecap="round" fill="none"/>`).join("")}</g>`;
    fx += `<g class="fxHit" opacity="0"><path d="M0 -90 L22 -30 L86 -42 L36 2 L70 62 L8 30 L-30 84 L-26 20 L-88 10 L-30 -22Z" fill="#FFD23F" stroke="#141414" stroke-width="7" stroke-linejoin="round"/><path d="M0 -44 L10 -14 L42 -20 L16 2 L32 30 L4 14 L-14 40 L-12 10 L-42 4 L-14 -10Z" fill="#FBF8F0"/></g>`;
    fx += `<g class="fxGrab" opacity="0">${[0, 1, 2].map((i) => `<path class="sw" data-k="${i}" d="" stroke="rgba(255,255,255,.75)" stroke-width="${10 - i * 2}" stroke-linecap="round" fill="none"/>`).join("")}</g>`;
    const Lfx = svgAt(-1500, -1500, 3000, 3000, fx);
    let sh = ""; for (let i = 0; i < 18; i++) sh += `<path class="shd" data-k="${i}" d="M0 -${18 + (i % 4) * 9} L${14 + (i % 3) * 8} ${10 + (i % 2) * 10} L-${12 + (i % 5) * 4} ${14}Z" fill="#CFEAF6" stroke="#FFFFFF" stroke-width="3"/>`;
    const Lshards = svgAt(-1500, -1500, 3000, 3000, `<g class="shards" opacity="0">${sh}</g>`);
    /* broken glass on the floor (fantasy, after the throw) */
    let fl = ""; for (let i = 0; i < 12; i++) fl += `<path d="M${-260 + i * 46} ${616 + (i % 3) * 8} l${12 + (i % 3) * 6} -10 l${10 + (i % 2) * 8} 12Z" fill="#CFEAF6"/>`;
    const Lfloor = svgAt(-400, 560, 800, 120, `<g class="flg" opacity="0">${fl}</g>`);
    return makeSet(name, [
      { Z: 2600, html: Lout }, { Z: 2600, html: Ldusk, of: (t) => DUSK(t) }, { Z: 2600, html: Lnight, of: (t) => (EVE(t) ? 1 : 0) }, { Z: 2600, html: Lfsky, of: (t) => (FAN(t) ? 1 : 0) },
      { Z: 2000, html: LjrO, vf: (t) => t >= c.hGlass && t < c.sky + 0.02 },
      { Z: 1400, html: Lwall + Ldoor }, { Z: 1399, html: Lglass },
      { Z: 1398, html: Leve, of: (t) => (EVE(t) ? 0.42 : 0) }, { Z: 1397, html: Larena, of: (t) => (FAN(t) ? 1 : 0) },
      { Z: 1392, html: Lshards, vf: (t) => t >= c.hGlass && t < c.hGlass + 0.75 },
      { Z: 1360, html: Lbench }, { Z: 1355, html: Lsit }, { Z: 1352, html: Lcards, vf: (t) => t >= c.ko && t < c.snap },
      { Z: 1310, html: Lfloor },
      { Z: 1302, html: LchairB }, { Z: 1301, html: Lcl }, { Z: 1300, html: Lcape }, { Z: 1290, html: LkenC },
      { Z: 1250, html: Lken }, { Z: 1240, html: Ljr }, { Z: 1240, html: LjrT, vf: (t) => t >= c.hThrow && t < c.hGlass },
      { Z: 1230, html: Lfx, vf: (t) => FAN(t) },
    ]);
  }

  /* ================= SKY: outside over the Miljacka (v06) ================= */
  function skySet(name) {
    const far = svgAt(-9000, -9000, 18000, 12000, `<defs><linearGradient id="fskyS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2A0F3E"/><stop offset=".55" stop-color="#C2304A"/><stop offset="1" stop-color="#F59A3C"/></linearGradient></defs>` + rect(-9000, -9000, 18000, 12000, "url(#fskyS)"));
    let hills = `<path d="M-6000 700 Q-3600 180 -1500 460 Q200 640 1800 300 Q3800 60 6000 520 L6000 2000 L-6000 2000Z" fill="#4E3A5E"/><path d="M-6000 820 Q-2400 520 0 700 Q2600 860 6000 620 L6000 2000 L-6000 2000Z" fill="#5E4466"/>`;
    const Lhills = svgAt(-6000, 0, 12000, 2000, hills);
    const Lbank = svgAt(-6000, -500, 12000, 2600, outsideArt(-6000, 6000, 860).replace(/url\(#skyD\)/, "none").replace('id="skyD"', 'id="skyD2"'));
    const Lbridge = svgAt(-1600, 200, 3200, 700, bridge(-900, 700, 440, 580, "#CDBFA4", "#AE9F84"));
    let near = rect(-4000, 1150, 8000, 60, "#BDB4A0") + rect(-4000, 1210, 8000, 2000, "#6F9C8E");
    for (let i = 0; i < 30; i++) near += rect(-3000 + ((i * 331) % 6000), 1260 + ((i * 97) % 500), 120, 8, "rgba(255,255,255,.25)", 4);
    const Lriver = svgAt(-4000, 1100, 8000, 2200, near);
    const Ljr = P2.el(`jrS-${name}`, LOOK.jaran, 0, 0) + `<svg class="lsvg starS" style="left:-600px;top:-600px;opacity:0" width="1200" height="1200" viewBox="-600 -600 1200 1200" overflow="visible" xmlns="http://www.w3.org/2000/svg"><g class="stI"><path d="M0 -520 Q40 -40 520 0 Q40 40 0 520 Q-40 40 -520 0 Q-40 -40 0 -520Z" fill="#FFF6D6"/><circle r="120" fill="#FFFFFF"/></g></svg>`;
    return makeSet(name, [
      { Z: 9000, html: far }, { Z: 6000, html: Lhills }, { Z: 4000, html: Lbank }, { Z: 2800, html: Lbridge }, { Z: 2500, html: Lriver },
      { Z: 1150, html: Ljr, zf: (t) => JSKY(t).Z },
    ]);
  }
  /* the jaran's flight in the SKY set: big just out of the window (bottom left) → over the river and the bridge → a star */
  const JSKY = (t) => { const u = clamp((t - c.sky) / Math.max(0.3, c.star - c.sky)), q = Math.pow(u, 1.25);
    return { u, Z: lerp(1150, 9000, q), x: lerp(-260, 300, u), y: lerp(420, -1650, Math.pow(u, 0.9)), rot: -40 + 900 * u }; };

  /* ================= talk envelopes (characters with their OWN lines) ================= */
  const WORDS = {};
  for (const [id, L] of Object.entries(LINES)) {
    const w = []; let a = -1;
    for (let i = 0; i <= L.text.length; i++) { const ch = L.text[i] || " ";
      if (/[\s,.!?…:']/.test(ch)) { if (a >= 0) { w.push([L.times[a], (L.times[i - 1] ?? L.times[a]) + 0.07]); a = -1; } } else if (a < 0) a = i; }
    WORDS[id] = w;
  }
  const talk = (id, t) => { for (const [a, b] of WORDS[id] || []) if (t >= a - 0.02 && t <= b) return 0.35 + 0.65 * Math.abs(Math.sin((t - a) * Math.PI * 7.5)); return 0; };
  const talkAny = (ids, t) => Math.max(0, ...ids.map((id) => talk(id, t)));
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);

  /* ================= build ================= */
  function build() {
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet("shop");
    skySet("sky");
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }
  const stageAt = (t) => (t >= c.sky && t < c.ko ? "sky" : "shop");
  const byId = (id) => document.getElementById(id);
  const POS = {};   // the speakers' mouths this frame: { Z, x, mouth, top } (world) → the bubbles
  const posOf = (key, Zl, x, yOff = 0, seat = false) => { const y0 = GY - 432 + (seat ? 34 : 0) + yOff; POS[key] = { Z: Zl, x, mouth: y0 + 142, top: y0 + 40 }; };

  /* ================= posing: the SHOP ================= */
  function poseShop(set, t) {
    const n = set.name, fan = FAN(t);
    /* the clock */
    const m = minutesAt(t), el = set.el;
    el.querySelectorAll(".ch-m").forEach((g) => g.setAttribute("transform", `rotate(${f1((m % 60) * 6)} ${CLK.x} ${CLK.y})`));
    el.querySelectorAll(".ch-h").forEach((g) => g.setAttribute("transform", `rotate(${f1(((m / 60) % 12) * 30)} ${CLK.x} ${CLK.y})`));
    /* the glass: intact / broken; the K.O. flash on it (v14) */
    const br = BROKEN(t);
    el.querySelector(".gIn").setAttribute("opacity", br ? 0 : 1); el.querySelector(".gOut").setAttribute("opacity", br ? 1 : 0);
    el.querySelector(".flg").setAttribute("opacity", br && t >= c.hGlass + 0.3 ? 1 : 0);
    { const on = t >= c.koFlash && t < c.koFlashEnd, k = on ? 1 + 0.5 * Math.pow(1 - clamp((t - c.koFlash) / 0.14), 2) : 1;
      el.querySelector(".koG").setAttribute("opacity", on ? f1(1 - sm(c.koFlashEnd - 0.18, c.koFlashEnd, t)) : 0); el.querySelector(".koGi").setAttribute("transform", `scale(${k.toFixed(3)})`); }
    /* the door: swinging at frame 0 (the jaran just came in: it settles), still; open as he backs out (v08) */
    { let a = 0;
      if (t < 1.4) a = 0.62 * Math.exp(-t * 2.3) * Math.cos(t * 9);
      else if (t >= c.doorOut - 0.35 && t < c.chat + 0.6) a = -0.7 * sm(c.doorOut - 0.35, c.doorOut, t);
      byId(`dl-${n}`).style.transform = `scaleX(${(1 - Math.abs(a) * 0.9).toFixed(3)})`; }
    /* the shards (fantasy): out of the frame centre, tumbling toward the room and falling */
    if (t >= c.hGlass && t < c.hGlass + 0.75) { const u = t - c.hGlass;
      el.querySelector(".shards").setAttribute("opacity", f1(1 - sm(0.5, 0.75, u)));
      el.querySelectorAll(".shd").forEach((p) => { const k = +p.dataset.k, a = (k / 18) * Math.PI * 2 + 0.3, sp = 420 + (k % 5) * 130;
        const x = Math.cos(a) * sp * u * 1.2, y = 170 + Math.sin(a) * sp * u * 0.8 + 900 * u * u, s = 1 + 1.6 * u;
        p.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(k * 40 + 720 * u * (k % 2 ? 1 : -1))}) scale(${s.toFixed(2)})`); }); }

    /* ---------- the bench (Mirza, Senad, Adnan) ---------- */
    const onB = { mirza: t < c.chat, senad: t < c.swap1, adnan: t < c.swap2 };
    const cardsUp = t >= c.cards - 0.25 && t < c.snap;
    ["mirza", "senad", "adnan"].forEach((k, i) => {
      const ph = i * 1.3, x = BX[k];
      let st = { on: onB[k], seat: true, mood: ["flat", "bored", "angry"][i], blink: blink(t, ph), head: 2 * Math.sin(t * 1.2 + ph), look: k === "mirza" ? 3 : 4, armL: -38, armR: 38, prop: null };
      if (t < c.snap && !fan) { st.look = t < c.bench ? 5 : 0; }
      if (k === "senad" && t >= c.watch - 0.1 && t < c.kenFace + 0.3 && !fan) { st.armL = 70 + 10 * Math.sin(t * 3); st.armR = 38; st.lookY = 5; st.look = -4; st.head = -6; }
      if (k === "mirza") { st.talk = talk("v03", t); if (st.talk) st.mood = "flat"; }
      if (fan) { st.mood = ["grin", "happy", "grin"][i]; st.armL = 150 + 12 * Math.sin(t * 9 + ph); st.armR = -150 - 12 * Math.sin(t * 9 + ph + 1); st.bob = 8 * Math.abs(Math.sin(t * 7 + ph)); st.look = 0; st.blink = 0;
        if (cardsUp) { st.armL = 30; st.armR = -168; st.mood = "smile"; st.bob = 0; } }
      if (t >= c.snap && t < c.chat) { st.look = t < c.jaran8 ? 4 : 6; st.mood = ["flat", "smirk", "bored"][i]; }
      P2.pose(byId(`b-${k}-${n}`), st);
      if (k === "mirza") posOf("mirza", 1355, x, 0, true);
    });
    [0, 1, 2].forEach((i) => { const g = el.querySelectorAll(".sc0, .sc1, .sc2")[i], a = c.cards + i * 0.09, k = t < a ? 0 : 1 + 0.35 * Math.pow(1 - clamp((t - a) / 0.16), 2);
      g.setAttribute("opacity", t >= a ? 1 : 0); g.querySelector(".sci").setAttribute("transform", `translate(0 ${f1(-14 * Math.abs(Math.sin((t - a) * 5)))}) scale(${k.toFixed(3)})`); });

    /* ---------- the chair: who sits, the cape colour, Kenan cutting ---------- */
    let ci = -1;
    if (t >= c.chat && t < c.eve) ci = t < c.swap1 ? 0 : t < c.swap2 ? 1 : 2;
    if (t >= c.wed) ci = 3;
    CLIENTS.forEach((k, i) => {
      const st = { on: ci === i, seat: true, mood: k === "jaran" ? (t >= c.glance ? "surprised" : "bored") : "smile", blink: blink(t, i), head: 2 * Math.sin(t * 1.4 + i), look: k === "jaran" && t >= c.glance ? -8 : -2 };
      if (k === "jaran") { st.talk = talk("v13", t); if (st.talk) st.mood = "sad"; if (t >= c.glance) st.lookY = -2; }
      if (i < 3 && t >= c.lapse) { st.mood = "smile"; st.look = 0; }
      P2.pose(byId(`cl${i}-${n}`), st);
      el.querySelectorAll(".cape0, .cape1, .cape2, .cape3")[i].setAttribute("opacity", ci === i ? 1 : 0);
    });
    posOf("jchair", 1301, CHX, 0, true);
    const cutting = (t >= c.lapse && t < c.eve) || t >= c.wed;
    { const ph = t * 7, stroke = (t >= c.lapse && t < c.eve) || t >= c.clipOn;
      P2.pose(byId(`kenC-${n}`), { on: cutting, mood: t >= c.wed ? "flat" : "smile", blink: blink(t, 2), head: 3 + 2 * Math.sin(t * 1.3), look: t >= c.wed && t < c.ken14 ? 6 : 4, lookY: 1,
        armR: stroke ? -133 + 6 * Math.sin(ph) : -60, armL: -20, prop: "clip", talk: talk("v14", t), lean: 3 });
      el.querySelectorAll(".clipbit").forEach((b) => { const k = +b.dataset.k, cyc = ((t * 1.7 + k / 14) % 1 + 1) % 1, on = (t >= c.lapse && t < c.eve) || t >= c.clipOn;
        b.setAttribute("opacity", on ? f1(1 - cyc) : 0); b.setAttribute("x", f1(30 + ((k * 37) % 70))); b.setAttribute("y", f1(390 + cyc * 170)); }); }

    /* ---------- the main pair: Kenan + the jaran ---------- */
    const K = { on: true, x: 0, y: 0, mood: "smile", blink: blink(t, 0.6), head: 2 * Math.sin(t * 1.5), look: 0, armL: 0, armR: 0, prop: null };
    const J = { on: true, x: 0, y: 0, mood: "grin", blink: blink(t, 1.7), head: 3 * Math.sin(t * 1.8), look: 0, armL: 0, armR: 0 };
    let JT = null, JO = null;
    if (!fan) {
      if (t < c.snap) {
        /* v01–v05: the hug (his arm round Kenan's neck) → v04 he points at his own head → v05 Kenan's eyes narrow */
        J.armL = 90 + 3 * Math.sin(t * 6); J.y = t < 0.5 ? -10 * Math.abs(Math.sin(t * 9)) : 0; J.talk = talkAny(["v01", "v04"], t); J.look = -6;
        if (t >= c.jaran4 - 0.2) { J.armL = 90; J.mood = "angry"; J.look = 0; }
        if (t >= c.point - 0.15) { J.armR = -150 + 6 * Math.sin(t * 8); }
        K.mood = t < c.bench ? "flat" : "bored"; K.look = t < c.bench ? 5 : 0; K.talk = talkAny(["v02", "v05"], t);
        if (t >= c.narrow) { K.mood = "smirk"; K.talk = talk("v05", t); }
      } else {
        /* the snap: back to reality: the jaran still there, arm on Kenan, chewing gum; Kenan calm; v08 hand on heart, backs out */
        K.mood = "flat"; K.talk = talk("v07", t); K.look = 5;
        J.armL = 90; J.mood = "flat"; J.look = -6;
        const chew = t < c.jaran8 && !talk("v07", t) ? (Math.sin(t * 13) > 0 ? 1 : 0) : 0; J.mood = chew ? "smirk" : "flat";
        if (t >= c.jaran8 - 0.1) { J.armL = 0; J.me = 1; J.mood = "sad"; J.talk = talk("v08", t); J.look = -6; }
        if (t >= c.backOut) { const u = E(c.backOut, c.chat + 0.4, t, (x) => x); J.x = lerp(0, DOOR.x0 + 90 - JX0, u); const ph = (t - c.backOut) * 11; J.legL = 14 * Math.sin(ph); J.legR = -14 * Math.sin(ph); J.bob = 3 * Math.abs(Math.sin(ph)); K.look = 7; }
        if (t >= c.chat) { J.on = false; }
        if (t >= c.chat) K.on = t >= c.ken12 && t < c.wed;   // POV (the phone) / at the chair: not here
        if (t >= c.ken12) { K.mood = t >= c.smirk ? "smirk" : "smile"; K.talk = talk("v12", t); K.look = 0; K.armL = 0; K.armR = t < c.pocket + 0.35 ? lerp(-120, -10, sm(c.pocket, c.pocket + 0.35, t)) : -10; K.prop = t < c.pocket + 0.3 ? "phone" : null; }
      }
    } else {
      /* ---------- THE FANTASY: the fight ---------- */
      const bobK = 6 * Math.abs(Math.sin(t * 6)), bobJ = 6 * Math.abs(Math.sin(t * 6 + 1.4));
      K.x = KF - KX0; J.x = JF - JX0; K.mood = "angry"; J.mood = "grin"; K.look = 7; J.look = -7; K.bob = bobK; J.bob = bobJ;
      K.armL = 55; K.armR = -75; K.prop = "clip"; K.lean = 4; J.armL = 50; J.armR = -50; J.lean = -4;
      /* 1. the spray bottle to the face (2 HIT) */
      if (t >= c.hSpray - 0.2 && t < c.hCape - 0.1) { const u = E(c.hSpray - 0.2, c.hSpray + 0.05, t, eo); K.x = lerp(KF, JF - 230, u) - KX0; K.armR = -92; K.prop = "spray"; K.lean = 6;
        if (t >= c.hSpray + 0.08) { J.wet = 1 - sm(c.hCape - 0.4, c.hCape - 0.1, t); J.mood = "shock"; J.x = JF + 40 * eo(clamp((t - c.hSpray - 0.08) / 0.2)) - JX0; J.blink = 1; J.lean = -10; } }
      /* 2. the cape whip: he spins (3 HIT COMBO) */
      if (t >= c.hCape - 0.1 && t < c.hClip - 0.1) { K.x = JF - 240 - KX0; K.armR = lerp(-150, -30, E(c.hCape - 0.1, c.hCape + 0.2, t)); K.prop = null; K.lean = 8;
        const u = clamp((t - c.hCape - 0.05) / 0.6); if (u > 0) { J.flip = Math.floor(u * 10) % 2 === 1; J.y = -50 * Math.sin(Math.PI * u); J.mood = "shock"; J.x = JF + 30 - JX0; J.armL = 120; J.armR = -120; } }
      /* 3. the clipper: a stripe through his curls (4 HIT) */
      if (t >= c.hClip - 0.1 && t < c.hGrab - 0.05) { const u = E(c.hClip - 0.1, c.hClip + 0.08, t, eo); K.x = lerp(JF - 240, JF - 150, u) - KX0; K.armR = -150 + 8 * Math.sin(t * 40); K.prop = "clip"; K.lean = 10; J.x = JF + 30 - JX0;
        if (t >= c.hClip + 0.25) { J.mood = "shock"; J.lookY = -6; J.armL = 140; J.armR = -40; } }
      if (t >= c.hClip + 0.25) J.stripe = 1;
      /* 4. the collar grab + spin (he orbits Kenan) */
      if (t >= c.hGrab - 0.05 && t < c.hThrow) { const u = clamp((t - c.hGrab) / (c.hThrow - c.hGrab)), th = Math.PI * 2 * 1.25 * e3(u), kx = JF - 130;
        K.x = kx - KX0; K.armR = -90; K.armL = 60; K.prop = null; K.lean = 0; K.flip = Math.cos(th) < 0;
        J.x = kx + 150 * Math.cos(th) - JX0; J.y = -60 * Math.abs(Math.sin(th)) - 20; J.rot = 25 * Math.sin(th); J.mood = "shock"; J.armL = 130; J.armR = -130; J.flip = Math.sin(th) < 0; J.legL = 30; J.legR = -30; }
      /* 5. the throw → through the window (the glass bursts) → over the river (the SKY set) */
      if (t >= c.hThrow) { J.on = false; K.x = JF - 130 - KX0; K.armR = -140; K.armL = 40; K.prop = null; K.lean = -6; K.mood = "angry"; K.look = -4;
        const u = clamp((t - c.hThrow) / Math.max(0.1, c.hGlass - c.hThrow)), sp = { mood: "shock", armL: 150, armR: -150, legL: 30, legR: -30, blink: 0, stripe: 1 };
        JT = Object.assign({ x: lerp(JF - 20, 0, u), y: lerp(-30, -230, u), rot: 400 * u }, sp);
        if (t >= c.hGlass) { const v = clamp((t - c.hGlass) / Math.max(0.2, c.sky - c.hGlass)); JO = Object.assign({ x: lerp(0, 60, v), y: lerp(-230, -330, v), rot: 400 + 500 * v }, sp); } }
      /* the KO: Kenan's victory pose, the jaran gone */
      if (t >= c.ko) { K.x = KF - KX0; K.armR = -165; K.armL = 20; K.prop = "clip"; K.mood = "happy"; K.look = 0; K.lean = 0; K.flip = false; K.bob = 4 * Math.abs(Math.sin(t * 4)); J.on = false; }
    }
    P2.pose(byId(`ken-${n}`), K);
    P2.pose(byId(`jr-${n}`), J);
    posOf("jr", 1240, JX0 + J.x, J.y || 0);
    P2.pose(byId(`jrT-${n}`), JT ? Object.assign({ on: true }, JT) : { on: false });
    P2.pose(byId(`jrO-${n}`), JO ? Object.assign({ on: true }, JO) : { on: false });

    /* ---------- the fantasy FX ---------- */
    if (fan) {
      const kx = KX0 + K.x, jx = JX0 + J.x;
      /* the spray: a fan of drops from the nozzle to his face + a mist puff */
      { const on = t >= c.hSpray && t < c.hSpray + 0.55, u = clamp((t - c.hSpray) / 0.35), g = el.querySelector(".fxSpray");
        g.setAttribute("opacity", on ? f1(1 - sm(0.35, 0.55, t - c.hSpray)) : 0);
        if (on) { const nx = kx + 92, ny = GY - 432 + 200, tx = JF + 10, ty = GY - 432 + 110;
          g.querySelectorAll(".dr").forEach((d) => { const k = +d.dataset.k, v = clamp(u * 1.4 - k * 0.05); d.setAttribute("cx", f1(lerp(nx, tx, v) + (k % 3 - 1) * 20 * v)); d.setAttribute("cy", f1(lerp(ny, ty, v) + ((k * 7) % 5 - 2) * 18 * v)); });
          const r = 40 + 90 * u; g.querySelector(".mist").setAttribute("d", `M${tx - r} ${ty} a${r} ${r * 0.8} 0 1 0 ${2 * r} 0 a${r} ${r * 0.8} 0 1 0 ${-2 * r} 0Z`); } }
      /* the cape: a red cloth swooshing from his hand round the jaran */
      { const on = t >= c.hCape - 0.1 && t < c.hCape + 0.7, u = E(c.hCape - 0.1, c.hCape + 0.5, t), g = el.querySelector(".fxCape");
        g.setAttribute("opacity", on ? f1(1 - sm(c.hCape + 0.5, c.hCape + 0.7, t)) : 0);
        if (on) { const hx = kx + 100, hy = GY - 432 + 230, a0 = -2.4 + 3.6 * u, len = 330, w = 120;
          const p1 = [hx + len * Math.cos(a0), hy + len * 0.55 * Math.sin(a0)], p2 = [hx + len * Math.cos(a0 - 0.7), hy + len * 0.55 * Math.sin(a0 - 0.7) + w];
          const d = `M${f1(hx)} ${f1(hy)} Q${f1((hx + p1[0]) / 2 + 40)} ${f1(hy - 120)} ${f1(p1[0])} ${f1(p1[1])} L${f1(p2[0])} ${f1(p2[1])} Q${f1((hx + p2[0]) / 2)} ${f1(hy + 80)} ${f1(hx)} ${f1(hy + 20)}Z`;
          g.querySelector(".cp").setAttribute("d", d); g.querySelector(".cp2").setAttribute("d", `M${f1(hx)} ${f1(hy + 20)} Q${f1((hx + p2[0]) / 2)} ${f1(hy + 80)} ${f1(p2[0])} ${f1(p2[1])} L${f1(p2[0] - 20)} ${f1(p2[1] - 30)}Z`); } }
      /* the clipper buzz: zig lines over his head */
      { const on = t >= c.hClip && t < c.hClip + 0.6, g = el.querySelector(".fxBuzz");
        g.setAttribute("opacity", on ? 1 : 0);
        if (on) g.querySelectorAll(".bz").forEach((p) => { const k = +p.dataset.k, cx = jx + 20 + (k - 2) * 34, cy = GY - 432 + 10 - (k % 2) * 20, j = (Math.floor(t * 30) + k) % 2 ? 6 : -6;
          p.setAttribute("d", `M${cx - 14} ${cy + j} L${cx - 4} ${cy - 16 - j} L${cx + 6} ${cy + j} L${cx + 14} ${cy - 16 - j}`); }); }
      /* the hit spark on every hit (a star burst at the contact point) */
      { const hit = c.hits.find((h) => t >= h + 0.06 && t < h + 0.34), g = el.querySelector(".fxHit");
        if (hit !== undefined) { const u = (t - hit - 0.06) / 0.28, hx = hit === c.hThrow ? 0 : hit === c.hClip ? jx + 70 : jx - 95, hy = hit === c.hThrow ? 170 : GY - 432 + (hit === c.hClip ? 0 : 170);
          g.setAttribute("opacity", f1(1 - sm(0.6, 1, u))); g.setAttribute("transform", `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(20 * u)}) scale(${(0.35 + 0.45 * eo(Math.min(1, u * 2))).toFixed(3)})`); }
        else g.setAttribute("opacity", 0); }
      /* the grab spin: motion arcs round Kenan */
      { const on = t >= c.hGrab && t < c.hThrow, g = el.querySelector(".fxGrab"); g.setAttribute("opacity", on ? 0.9 : 0);
        if (on) { const u = clamp((t - c.hGrab) / (c.hThrow - c.hGrab)), th = Math.PI * 2 * 1.25 * e3(u), cx = JF - 130, cy = GY - 432 + 180;
          g.querySelectorAll(".sw").forEach((p) => { const k = +p.dataset.k, r = 170 + k * 26, a1 = th - 1.4 - k * 0.2;
            p.setAttribute("d", `M${f1(cx + r * Math.cos(a1))} ${f1(cy + r * 0.35 * Math.sin(a1))} A${r} ${f1(r * 0.35)} 0 0 1 ${f1(cx + r * Math.cos(th - 0.2))} ${f1(cy + r * 0.35 * Math.sin(th - 0.2))}`); }); } }
    }
  }

  /* ================= posing: the SKY ================= */
  function poseSky(set, t) {
    const j = JSKY(t), done = t >= c.star - 0.04;
    P2.pose(byId(`jrS-${set.name}`), { on: !done, x: j.x, y: j.y, rot: j.rot, mood: "shock", armL: 150 + 10 * Math.sin(t * 20), armR: -150, legL: 30, legR: -30, talk: talk("v06", t), stripe: 1, blink: 0 });
    POS.jsky = { Z: j.Z, x: j.x, mouth: j.y - 432 + 142, top: j.y - 432 + 40 };
    const st = set.el.querySelector(".starS"), u = clamp((t - (c.star - 0.04)) / 0.5);
    st.style.opacity = done ? f1(1 - sm(0.75, 1, u)) : 0;
    st.style.transform = `translate(${f1(j.x)}px, ${f1(j.y - 220)}px)`;
    st.querySelector(".stI").setAttribute("transform", `rotate(${f1(90 * u)}) scale(${(done ? 0.3 + 0.9 * Math.sin(Math.PI * Math.min(1, u * 1.3)) : 0.01).toFixed(3)})`);
  }

  /* ================= the camera per shot ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  /* aim: world point (wx, wy) on depth Zs at screen (540 + sx, 960 + sy) with scale k */
  const aim = (wx, wy, Zs, k, sx = 0, sy = 0) => cam(wx - sx / k, wy - sy / k, Zs - 1000 / k);
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.2 * a * Math.sin(t * 0.6) });
  const WHIP = 0.16;
  function whipIn(C0, t, t0, dir = 1, dist = 900) { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); }
  function whipOut(C0, t, t1, dir = 1, dist = 900) { const k = clamp((t - (t1 - WHIP)) / WHIP); if (k <= 0) return C0; return Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); }
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.4) return C0; const j = 1 - (t - t0) / 0.4; return Object.assign({}, C0, { y: C0.y + 12 * a * j * Math.sin((t - t0) * 50), r: C0.r + 0.8 * a * j * Math.sin((t - t0) * 40) }); };
  const HEAD = GY - 432 + 106, HEADS = HEAD + 34;   // standing / seated head centre (world y)
  const SH = {
    two: aim(-100, HEAD, 1245, 1.2, 0, -110), two2: aim(-100, HEAD, 1245, 1.26, 0, -110),
    jr1: aim(JX0, HEAD, 1240, 1.9, 0, -200),
    bench: aim(-400, HEADS, 1355, 1.25, 0, -80), bench2: aim(-400, HEADS, 1355, 1.32, 0, -84),
    kface: aim(KX0, HEAD, 1250, 2.2, 0, -150), kface2: aim(KX0, HEAD, 1250, 2.32, 0, -150),
    mirza: aim(BX.mirza, HEADS, 1355, 2.2, 0, -150), mirza2: aim(BX.mirza, HEADS, 1355, 2.32, 0, -150),
    jr4: aim(JX0 - 10, HEAD, 1240, 1.75, 0, -150), jr4b: aim(JX0 - 10, HEAD, 1240, 1.85, 0, -150),
    k5: aim(KX0, HEAD, 1250, 2.2, 0, -150), k5b: aim(KX0, HEAD + 6, 1250, 2.8, 0, -160),
    fight: aim(40, 330, 1245, 1.15, 0, 80), ko: aim(-200, 330, 1300, 1.0, 0, 60),
    snap: aim(-100, HEAD, 1245, 1.2, 0, -110), snapK: aim(KX0, HEAD, 1250, 2.0, 0, -160),
    jr8: aim(JX0, HEAD, 1240, 1.8, 0, -160),
    chat: aim(380, 300, 1300, 0.9, 0, -380),
    lapse: aim(450, HEADS, 1300, 1.0, 0, -60), lapse2: aim(450, HEADS, 1300, 1.06, 0, -60),
    eve: aim(-60, 300, 1250, 0.9, 0, -380),
    k12: aim(KX0, HEAD, 1250, 2.2, 0, -150), k12b: aim(KX0, HEAD, 1250, 2.32, 0, -150),
    wed: aim(CHX - 90, HEADS, 1300, 1.7, 0, -150), end: aim(520, HEADS, 1300, 1.2, 0, -90),
  };

  function shot(t, st) {
    let C0;
    if (st === "sky") {
      const j = JSKY(t);
      C0 = mixC(cam(-80, 260, -60), cam(120, 40, 120), E(c.sky, c.ko, t, (x) => x));
      C0 = mixC(C0, cam(j.x * 0.3, j.y * 0.12 + 200, C0.z), 0.3);
      return whipIn(C0, t, c.sky, 1, 500);
    }
    if (t < c.bench) {   // v01: the hug, a punch in on the jaran on "jarani"
      C0 = mixC(SH.two, SH.two2, sm(0, c.punch1, t));
      C0 = mixC(C0, SH.jr1, E(c.punch1, c.punch1 + 0.16, t, eo));
      return whipOut(drift(C0, t, 0.4), t, c.bench + 0.06, -1, 700);
    }
    if (t < c.kenFace) { C0 = mixC(SH.bench, SH.bench2, sm(c.bench, c.kenFace, t)); return whipOut(whipIn(drift(C0, t, 0.4), t, c.bench + 0.04, -1, 700), t, c.kenFace + 0.06, 1, 700); }
    if (t < c.mirza) { C0 = mixC(SH.kface, SH.kface2, sm(c.kenFace, c.mirza, t)); return whipOut(whipIn(drift(C0, t, 0.3), t, c.kenFace + 0.04, 1, 700), t, c.mirza + 0.06, -1, 700); }
    if (t < c.jaran4) { C0 = mixC(SH.mirza, SH.mirza2, sm(c.mirza, c.jaran4, t)); return whipOut(whipIn(drift(C0, t, 0.3), t, c.mirza + 0.04, -1, 700), t, c.jaran4 + 0.06, 1, 700); }
    if (t < c.ken5) { C0 = jolt(mixC(SH.jr4, SH.jr4b, sm(c.jaran4, c.ken5, t)), t, c.point, 0.6); return whipOut(whipIn(drift(C0, t, 0.3), t, c.jaran4 + 0.04, 1, 700), t, c.ken5 + 0.06, -1, 700); }
    if (t < c.fight0) { C0 = mixC(SH.k5, SH.k5b, E(c.ken5 + 0.1, c.fight0, t, (x) => x * x)); return whipIn(C0, t, c.ken5 + 0.04, -1, 700); }
    if (t < c.ko) {   // THE FIGHT: wide, a punch on every hit, a shake on every impact; then after him to the window
      C0 = mixC(aim(40, 330, 1245, 1.25, 0, 80), SH.fight, E(c.fight0, c.fight0 + 0.3, t, eo));
      for (const h of [c.hSpray, c.hCape, c.hClip, c.hGrab]) { const k = E(h - 0.05, h + 0.12, t, eo) * (1 - E(h + 0.55, h + 0.8, t)); if (k > 0) C0 = mixC(C0, aim(lerp(KF, JF, 0.78), 300, 1245, 1.5, 0, 40), k); }
      if (t >= c.hThrow - 0.05) C0 = mixC(C0, aim(0, 170, 1400, 1.35, 0, -60), E(c.hThrow - 0.05, c.sky, t));
      for (const h of c.hits) C0 = jolt(C0, t, h + 0.06, h === c.hThrow ? 0.6 : 1);
      C0 = jolt(C0, t, c.hGlass, 1.2);
      return C0;
    }
    if (t < c.snap) { C0 = mixC(SH.ko, aim(-200, 330, 1300, 1.06, 0, 60), sm(c.ko, c.snap, t)); return jolt(C0, t, c.ko + 0.04, 1); }
    if (t < c.jaran8) { C0 = mixC(SH.snap, SH.snapK, E(c.calm - 0.1, c.calm + 0.25, t, eo)); return whipOut(jolt(drift(C0, t, 0.3), t, c.snap, 0.7), t, c.jaran8 + 0.06, 1, 600); }
    if (t < c.chat) { const jx = (POS.jr && POS.jr.x) || JX0; C0 = mixC(SH.jr8, aim(jx, HEAD, 1240, 1.45, 0, -130), E(c.backOut, c.chat, t)); return whipOut(whipIn(drift(C0, t, 0.3), t, c.jaran8 + 0.04, 1, 600), t, c.chat + 0.06, 1, 700); }
    if (t < c.lapse) { C0 = SH.chat; C0 = Object.assign({}, C0, { z: C0.z + 20 * sm(c.chat, c.lapse, t) }); return whipOut(whipIn(drift(C0, t, 0.2), t, c.chat + 0.04, 1, 700), t, c.lapse + 0.06, 1, 700); }
    if (t < c.eve) { C0 = mixC(SH.lapse, SH.lapse2, sm(c.lapse, c.eve, t)); return whipOut(whipIn(C0, t, c.lapse + 0.04, 1, 700), t, c.eve + 0.06, -1, 700); }
    if (t < c.ken12) { C0 = SH.eve; return whipIn(drift(C0, t, 0.2), t, c.eve + 0.04, -1, 700); }
    if (t < c.wed) { C0 = mixC(SH.k12, SH.k12b, sm(c.ken12, c.wed, t)); return whipOut(drift(C0, t, 0.3), t, c.wed + 0.06, 1, 700); }
    if (t < c.ken14) { C0 = mixC(SH.wed, aim(CHX - 90, HEADS, 1300, 1.8, 0, -150), sm(c.wed, c.ken14, t)); return whipIn(drift(C0, t, 0.3), t, c.wed + 0.04, 1, 700); }
    C0 = mixC(SH.wed, SH.end, E(c.ken14, c.ken14 + 0.35, t));
    C0 = mixC(C0, aim(570, HEADS, 1300, 1.12, 0, -90), sm(c.glance, DUR, t));
    return drift(C0, t, 0.3);
  }

  /* ================= one frame (ja-sam-prvi) ================= */
  let lastBlur = -1, lastCam = null, T_NOW = 0;
  function applySet(set, C0) {
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }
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
    const st = stageAt(t);
    for (const s of Object.values(SETS)) {
      if (s.name !== st) { hideSet(s); continue; }
      if (s.name === "shop") poseShop(s, t); else poseSky(s, t);
    }
    const C0 = shot(t, st);
    applySet(SETS[st], C0);
    /* the fantasy look: punchier colour on the whole world */
    const flt = FAN(t) ? "saturate(1.35) contrast(1.08)" : "none";
    bubbleAt(t, st, C0);
    const tp = Math.max(0, t - 1 / 30), p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(tp, stageAt(tp));
    const ZF = st === "sky" ? 1500 : 1300;
    const k = 1000 / Math.max(120, ZF - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y + (p.sy - C0.sy) / k) * k;
    const same = stageAt(tp) === st;
    const bx = same && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = same && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    const want = (bx + by > 0.4 ? "url(#mblur) " : "") + (flt === "none" ? "" : flt);
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); lastBlur = bl; }
    if (host().__ff !== want) { host().style.filter = want || "none"; host().__ff = want; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= the SPEECH BUBBLES (the jaran + Mirza; Kenan talks to the camera: none) =================
     ja-sam-prvi look: white matte, a dark outline, a tail at the speaker's mouth, PJS 800, pops in from the tail tip (0.12 s) and is
     gone when the line ends; screen-space, clamped into the safe zones (top ≥ 220, off the right button column) */
  const BUBS = [
    { a: () => c.bub1a, b: () => Math.min(c.bub1b, c.bench), lines: ["Brate, ubaci me,", "jarani smo!"], who: "jr", st: "shop", pop: false },
    { a: () => c.bub3a, b: () => Math.min(c.bub3b, c.jaran4), lines: ["Ja sam u pet, brate."], who: "mirza", st: "shop" },
    { a: () => c.bub4a, b: () => Math.min(c.bub4b, c.ken5), lines: ["Ja sam ti prvi dao glavu", "kad si šišo u kupatilu!"], who: "jr", st: "shop" },
    { a: () => c.bub6a, b: () => Math.min(c.bub6b, c.ko), lines: ["Jarani smooo!"], who: "jsky", st: "sky" },
    { a: () => c.bub8a, b: () => Math.min(c.bub8b, c.chat), lines: ["Promijenio si se", "otkad imaš salon."], who: "jr", st: "shop" },
    { a: () => c.bub13a, b: () => Math.min(c.bub13b, c.ken14), lines: ["A popust za jarana?"], who: "jchair", st: "shop" },
  ];
  const BF = 50, BLH = 60, BPX = 34, BPY = 20;
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubbleBuild() {
    const h = byId("bub"); if (!h) return;
    h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`
      + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) B.w = Math.max(...B.lines.map((ln) => { const e = byId("bubT0"); e.textContent = ln; return e.getComputedTextLength(); }));
    byId("bubT0").textContent = "";
  }
  const projP = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = (C0.sx || 0) + k * (wx - C0.x), dy = C0.sy + k * (wy - C0.y), r = C0.r * Math.PI / 180;
    return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r), k]; };
  let bubLast = "";
  function bubbleAt(t, st, C0) {
    const g = byId("bubG"); if (!g) return;
    const B = BUBS.find((q) => q.st === st && t >= q.a() && t < q.b());
    const P = B && POS[B.who];
    if (!B || !P) { if (bubLast !== "off") { g.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const [mx0, my0, kk] = projP(P.Z, P.x, P.mouth, C0), [, hy] = projP(P.Z, P.x, P.top, C0);
    const tx = mx0 - 40 * Math.min(1.6, kk), ty = my0 - 10 * Math.min(1.6, kk);
    const n = B.lines.length, W = B.w + 2 * BPX, H = n * BLH + 2 * BPY - 6;
    let bot = Math.min(hy - 30, ty - 90), top = bot - H;
    if (top < 230) { top = 230; bot = top + H; }
    const rMax = bot > 640 ? 880 : 1020;
    const cx = clamp(tx - 0.1 * W, 70 + W / 2, rMax - W / 2);
    const L = cx - W / 2, R = cx + W / 2, Tt = top, Bm = bot, r = 30;
    const tipY = Math.max(ty, Bm + 30), bx = clamp(tx, L + r + 30, R - r - 30), hw = 22;
    const d = `M${f1(L + r)} ${f1(Tt)} H${f1(R - r)} Q${f1(R)} ${f1(Tt)} ${f1(R)} ${f1(Tt + r)} V${f1(Bm - r)} Q${f1(R)} ${f1(Bm)} ${f1(R - r)} ${f1(Bm)} H${f1(bx + hw)} L${f1(tx)} ${f1(tipY)} L${f1(bx - hw)} ${f1(Bm)} H${f1(L + r)} Q${f1(L)} ${f1(Bm)} ${f1(L)} ${f1(Bm - r)} V${f1(Tt + r)} Q${f1(L)} ${f1(Tt)} ${f1(L + r)} ${f1(Tt)}Z`;
    const sc = B.pop === false ? 1 : backOut(clamp((t - B.a()) / 0.12));
    const key = d + sc.toFixed(3) + B.lines[0];
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    B.lines.concat(["", ""]).slice(0, 2).forEach((ln, i) => { const e = byId(`bubT${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", f1(cx)); e.setAttribute("y", f1(Tt + BPY + BF * 0.86 + i * BLH)); });
    g.setAttribute("transform", `translate(${f1(tx)} ${f1(tipY)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-tipY)})`);
    g.setAttribute("opacity", 1);
  }

  function finish() {
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, POS };
  build();
})();
