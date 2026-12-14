/* lib/studio2d.js: "Kviz" v1, the drawn 2.5D world (the ja-sam-prvi engine: flat matte layers at depths, one multiplane camera,
   the same people language from lib/people2d.js).
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets:
     STUDIO   the TV quiz "KO ZNA, ZNA?": the host's desk, three podiums with a big red button (Braco, Nana, Kenan), the question
              board, the audience row (Mirza in it), confetti for the win
     KITCHEN  Nana's kitchen: dedo on a chair with a pot on his head, Nana snipping around it → the bowl cut with a bite out of it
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
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const S = P2.SKIN;

  /* ================= drawing helpers (ref px) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* ================= the cast ================= */
  const GY = 600, TOP = GY - 432;                     // feet line; the figure box top
  const HOSTX = -560, BX = -140, NX = 220, KX = 580;  // the desk + the three podiums
  const MX = 330, AY = 1150;                          // Mirza in the front row of the audience (Z 720), feet line of the audience
  const LOOK = {
    host: { shirt: "#7A2E35", top: "suit", acc2: "#F4F1EA", hair: "side", hairC: "#2a1d15", skin: S.a, pants: "#2B2B33", browC: "#2a1d15" },
    /* Braco: the loud one from ja-sam-prvi (red beanie, the moustache, the green puffer) */
    braco: { shirt: "#2F6B4F", top: "puffer", beanie: "#C8343B", hair: "buzz", hairC: "#2a1d15", stache: "#2a1d15", skin: S.c, pants: "#3a3f4a", scarf: "#E7C266", browC: "#2a1d15" },
    /* Nana: grey bun, glasses, a plum cardigan + pearls */
    nana: { shirt: "#8C3A5A", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#BDB6AC", glasses: true, skin: S.a, pants: "#4a3c2e", browC: "#8a847c" },
    /* Kenan: the barber, a fresh fade, a short beard, a black tee under a charcoal apron */
    kenan: { shirt: "#1E2226", top: "tee", acc2: "#3a3f45", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", apron: "#3A3F45", skin: S.b, pants: "#2B2B33", browC: "#1b1512" },
    mirza: { shirt: "#3F6FB0", top: "puffer", hair: "curly", hairC: "#2a1d15", skin: S.b, pants: "#2B3A55" },
    dedo: { shirt: "#6B7280", top: "sweater", acc2: "#C9D2DE", hair: "bowl", hairC: "#D9D4CB", stache: "#CFC9BF", skin: S.b, pants: "#3a3f4a", browC: "#BDB6AC" },
  };
  const AUD = ["#5E6B3A", "#7A2E35", "#C9952E", "#2E7A78", "#6B7280", "#7A5234", "#3A3F4A", "#C2453F", "#5B4A8A", "#B8946A"];
  const audLook = (i) => ({ shirt: AUD[(i * 3 + 1) % AUD.length], top: i % 3 ? "puffer" : "coat", hair: ["short", "curly", "buzz", "side", "fade", "bun"][i % 6], hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c", "#9a948c"][i % 5], skin: [S.a, S.b, S.c, S.d][i % 4], scarf: i % 4 === 1 ? "#E7C266" : null });

  /* ================= layer + set machinery (from ja-sam-prvi) ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div");
    el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) {
      const d = document.createElement("div");
      d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z, vf: ly.vf, of: ly.of });
      if (ly.id) d.id = ly.id;
      if (ly.filter) d.style.filter = ly.filter;
      el.appendChild(d);
    }
    host().appendChild(el);
    SETS[name] = { name, el, L, alpha: -1, vis: null };
    return SETS[name];
  }

  /* ================= STUDIO ================= */
  const SHOWC = { wall: "#1E2A47", panel: "#24345A", trim: "#C99A44", gold: "#E7C266", cream: "#F2EFE6", red: "#C8343B", ink: "#141414", green: "#3F8A5A" };
  const LIGHT_OFF = "#3A3F4A", LIGHT_ON = SHOWC.gold;
  /* the back wall (Z 2400): navy panels, a big arch of marquee bulbs, the show name over the board */
  function backWall() {
    let s = rect(-5200, -4200, 10400, 7000, SHOWC.wall);
    for (let i = -14; i <= 14; i++) s += rect(i * 340 - 120, -4200, 240, 7000, i % 2 ? SHOWC.panel : "#21305200");
    // the stage arch (two gold columns + the top) with bulbs
    s += rect(-1500, -1900, 140, 2600, "#2C3D66") + rect(1360, -1900, 140, 2600, "#2C3D66") + rect(-1500, -2040, 3000, 160, "#2C3D66");
    for (let i = 0; i < 16; i++) { const y = -1800 + i * 160; s += circ(-1430, y, 22, SHOWC.gold, `class="bl b${i % 3}"`) + circ(1430, y, 22, SHOWC.gold, `class="bl b${(i + 1) % 3}"`); }
    for (let i = 0; i < 19; i++) s += circ(-1430 + i * 159, -1960, 22, SHOWC.gold, `class="bl b${i % 3}"`);
    // the show logo on the top of the arch
    s += txt(0, -2160, 230, SHOWC.gold, esc(Z.show.name), `letter-spacing="-6" stroke="${SHOWC.ink}" stroke-width="14" paint-order="stroke"`);
    return s;
  }
  /* the question board (Z 1900): a gold frame, a dark matte screen; one group per state (opacity set per frame) */
  const BW = 720, BT = -980, BB = -160;
  function board() {
    const B = Z.board;
    let s = rect(-BW - 40, BT - 40, 2 * BW + 80, BB - BT + 80, SHOWC.trim, 34) + rect(-BW, BT, 2 * BW, BB - BT, "#101A30", 20);
    for (let i = 0; i < 22; i++) s += circ(-BW - 20 + i * (2 * BW + 40) / 21, BT - 20, 9, SHOWC.cream, `class="bl b${i % 3}"`) + circ(-BW - 20 + i * (2 * BW + 40) / 21, BB + 20, 9, SHOWC.cream, `class="bl b${(i + 2) % 3}"`);
    const cy = (BT + BB) / 2;
    s += `<g id="bP0"></g>`;
    s += `<g id="bP1" opacity="0">${txt(0, cy - 110, 110, SHOWC.cream, "PITANJE ZA", 'letter-spacing="-2"')}${txt(0, cy + 150, 270, SHOWC.gold, esc(B.prize1), 'letter-spacing="-8"')}</g>`;
    s += `<g id="bQ1" opacity="0">${B.q1.map((ln, i) => txt(0, cy - 230 + i * 150, 132, SHOWC.cream, esc(ln), 'letter-spacing="-3"')).join("")}</g>`;
    s += `<g id="bA1" opacity="0">${txt(-150, cy + 150, 380, SHOWC.gold, esc(B.a1), 'letter-spacing="-10"')}<path d="M170 ${cy - 10} l80 90 l170 -200" stroke="#6BC48A" stroke-width="56" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${txt(0, cy - 200, 110, SHOWC.cream, esc(B.ok), 'letter-spacing="-2"')}</g>`;
    s += `<g id="bQ2" opacity="0">${txt(0, cy - 230, 104, SHOWC.gold, "PITANJE ZA " + esc(B.prize2), 'letter-spacing="-3"')}${B.q2.map((ln, i) => txt(0, cy - 60 + i * 150, 118, SHOWC.cream, esc(ln), 'letter-spacing="-3"')).join("")}</g>`;
    s += `<g id="bA2" opacity="0">${txt(0, cy + 190, 560, SHOWC.gold, esc(B.a2))}</g>`;
    s += `<g id="bW" opacity="0">${txt(0, cy - 60, 200, SHOWC.gold, esc(B.prize2), 'letter-spacing="-6"')}${txt(0, cy + 170, 150, SHOWC.cream, esc(Z.names.kenan), 'letter-spacing="-3"')}</g>`;
    return s;
  }
  /* the lighting truss (Z 1600) */
  function truss() {
    let s = rect(-3000, -1520, 6000, 46, "#2B2F3A") + rect(-3000, -1470, 6000, 14, "#3A3F4A");
    for (let i = -8; i <= 8; i++) { const x = i * 340; s += rect(x - 30, -1470, 60, 40, "#2B2F3A") + `<path d="M${x - 50} -1430 h100 l-16 110 h-68z" fill="#3A3F4A"/>` + rect(x - 34, -1330, 68, 16, i % 2 ? SHOWC.cream : SHOWC.gold, 6); }
    return s;
  }
  /* the stage (Z 1000, under the figures). v7 (the owner: "I can't see the difference between the stage and the crowd level"):
     a RAISED platform in its own colour. Warm matte honey planks on top (nothing else in the set is that colour) with a navy + gold
     inlay ring under the podiums; a thick gold lip with chasing bulbs; a tall panelled riser face with a row of footlights; then
     the drop to the dark house floor the audience sits on (their rows are dimmed too: house lights down, stage lit). */
  const DECK = "#C8935A", PLANK = "#B3804A", RISER = "#16203B", RPANEL = "#1F2C50", HOUSE = "#0D1222";
  function floor() {
    const D0 = GY - 40, D1 = GY + 250;   // the deck: back edge → the lip
    let s = rect(-5000, D0, 10000, D1 - D0, DECK);
    for (let y = D0 + 46, r = 0; y < D1; y += 46, r++) { s += rect(-5000, y, 10000, 4, PLANK); for (let x = -5000 + (r % 2) * 210; x < 5000; x += 420) s += rect(x, y - 42, 4, 42, PLANK); }
    s += rect(-5000, D0, 10000, 22, "#A06F3E");   // where the deck meets the back wall
    // the inlay ring (navy + gold) under the contestants
    s += `<ellipse cx="160" cy="${GY + 112}" rx="1500" ry="118" fill="none" stroke="#24345A" stroke-width="34"/><ellipse cx="160" cy="${GY + 112}" rx="1500" ry="118" fill="none" stroke="${SHOWC.gold}" stroke-width="10"/>`;
    s += `<ellipse cx="160" cy="${GY + 112}" rx="1120" ry="80" fill="none" stroke="#24345A" stroke-width="14"/>`;
    // the lip: a thick gold nosing + chasing bulbs
    s += rect(-5000, D1, 10000, 18, "#E7C266") + rect(-5000, D1 + 18, 10000, 30, SHOWC.trim);
    for (let i = 0; i < 50; i++) s += circ(-4900 + i * 200, D1 + 33, 11, SHOWC.cream, `class="bl b${i % 3}"`);
    // the riser face: dark navy, framed panels, footlights along the bottom
    const R0 = D1 + 48, R1 = GY + 640;
    s += rect(-5000, R0, 10000, R1 - R0, RISER) + rect(-5000, R0, 10000, 14, "rgba(0,0,0,.35)");
    for (let x = -4980; x < 5000; x += 420) s += rect(x + 30, R0 + 46, 360, R1 - R0 - 120, RPANEL, 14) + rect(x + 60, R0 + 76, 300, R1 - R0 - 180, "none", 10, `stroke="${SHOWC.trim}" stroke-opacity=".55" stroke-width="5"`);
    for (let i = 0; i < 50; i++) s += rect(-4960 + i * 200, R1 - 50, 70, 24, "#2B2F3A", 6) + rect(-4950 + i * 200, R1 - 46, 50, 12, SHOWC.gold, 6);
    // the house floor below (the audience level): much darker, the stage casts a strip of shadow onto it
    s += rect(-5000, R1, 10000, 1000, HOUSE) + rect(-5000, R1, 10000, 40, "#070A14");
    return s;
  }
  /* a contestant's podium (Z 990): the body in his colour, the name plate, the light strip, the big red button, the X / ✓ */
  function podium(x, col, name, key) {
    let s = rect(x - 150, 428, 300, 20, "#2B2F3A", 8) + rect(x - 140, 446, 280, GY - 446, col) + rect(x + 104, 446, 36, GY - 446, "rgba(0,0,0,.16)");
    s += rect(x - 112, 466, 224, 64, SHOWC.cream, 12) + txt(x, 514, 46, SHOWC.ink, esc(name), 'letter-spacing="-1"');
    s += rect(x - 112, 552, 224, 20, LIGHT_OFF, 10, `id="lt-${key}"`);
    s += `<ellipse cx="${x}" cy="430" rx="54" ry="13" fill="#1b1b1b"/>`;
    s += `<g id="dome-${key}"><path d="M${x - 40} 430 Q${x - 40} 392 ${x} 392 Q${x + 40} 392 ${x + 40} 430Z" fill="${SHOWC.red}"/><path d="M${x - 24} 410 Q${x - 14} 400 ${x} 399" stroke="rgba(255,255,255,.35)" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
    s += `<g id="mx-${key}" opacity="0"><path d="M${x - 46} 452 l92 92 M${x + 46} 452 l-92 92" stroke="${SHOWC.red}" stroke-width="22" stroke-linecap="round"/></g>`;
    s += `<g id="mk-${key}" opacity="0"><path d="M${x - 52} 500 l36 38 l70 -76" stroke="${SHOWC.green}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return s;
  }
  /* the slamming hands over a button: a sleeve from the shoulder + a fist (left + right, they alternate) */
  function hands(x, look, key) {
    const sk = look.skin, sh = look.shirt;
    const one = (side) => `<g id="hd-${key}-${side}" opacity="0"><path d="M${x + side * 86} 352 Q${x + side * 60} 380 ${x + side * 18} 392" stroke="${sh}" stroke-width="34" fill="none" stroke-linecap="round"/>${circ(x + side * 12, 396, 22, sk)}<path d="M${x + side * 2} 384 v10 M${x + side * 12} 382 v12 M${x + side * 22} 384 v10" stroke="rgba(0,0,0,.16)" stroke-width="3" stroke-linecap="round"/></g>`;
    return one(-1) + one(1);
  }
  /* the host's desk (Z 990): a gold-trimmed front with the show name; his cue cards + the mic in front of him */
  function hostDesk() {
    const x = HOSTX;
    let s = `<path d="M${x - 170} 430 H${x + 170} L${x + 150} ${GY} H${x - 150}Z" fill="#2C3D66"/>` + rect(x - 180, 420, 360, 22, SHOWC.trim, 8);
    s += txt(x, 520, 40, SHOWC.gold, esc(Z.show.name), 'letter-spacing="-1"') + rect(x - 130, 548, 260, 8, SHOWC.trim, 4);
    // the cue cards (in his left hand) + the hand-held mic (right)
    s += `<g id="hostCards"><rect x="${x - 112}" y="356" width="74" height="96" rx="8" fill="${SHOWC.cream}" transform="rotate(-10 ${x - 75} 404)"/><path d="M${x - 100} 380 h46 M${x - 102} 396 h40 M${x - 104} 412 h44" stroke="#C9C2B4" stroke-width="5" stroke-linecap="round" transform="rotate(-10 ${x - 75} 404)"/>${circ(x - 72, 448, 18, LOOK.host.skin)}</g>`;
    s += `<g id="hostMic">${rect(x + 54, 334, 14, 92, "#2a2a2a", 6)}${circ(x + 61, 330, 17, "#5E676D")}<path d="M${x + 48} 324 h26 M${x + 46} 332 h30" stroke="#3a3f45" stroke-width="3"/>${circ(x + 61, 420, 19, LOOK.host.skin)}</g>`;
    return s;
  }
  /* the Chairo sticker (the same as ja-sam-prvi's shop sticker): it slaps onto Kenan's podium on "besplatan" */
  let LOGO_PATHS = "";
  const sticker = (x, y) => `<g id="stk" opacity="0" transform="translate(${x} ${y})"><g id="stkI"><rect x="-74" y="-62" width="148" height="132" rx="22" fill="#F2EFE6"/><g transform="translate(-27 -54) scale(0.098)"><g fill="none" stroke="#141414" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" transform="translate(-232 -262)">${LOGO_PATHS}</g></g><text x="0" y="28" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#141414" text-anchor="middle" letter-spacing="-1">Chairo</text><rect x="-58" y="38" width="116" height="24" rx="12" fill="#E7C266"/><text x="0" y="56" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#141414" text-anchor="middle">Besplatno</text></g></g>`;
  /* the audience row (front of the stage, seen from behind): people's backs + the seat backs in front of them */
  const SEATX = (i) => -1990 + i * 290;   // v2: one grid for the people AND the seats (v1 had them half a seat apart)
  function audience() {
    let ppl = "";
    for (let i = 0; i < 14; i++) { const x = SEATX(i); if (Math.abs(x - MX) < 150) continue; ppl += P2.el(`aud${i}`, audLook(i), x, AY - (i % 3) * 10, true); }
    ppl += P2.el("mirza", LOOK.mirza, MX, AY, true);
    let seats = "";
    for (let i = -1; i < 15; i++) { const x = SEATX(i); seats += rect(x - 120, 890, 240, 360, "#6E2A3C", 40) + rect(x - 120, 890, 240, 30, "#7E3448", 16); }
    return { ppl, seats };
  }
  /* the confetti (Z 940): matte paper bits; one <rect> each, placed per frame */
  const NCF = 70, CF = [];
  for (let i = 0; i < NCF; i++) CF.push({ x: -1100 + rnd() * 2600, v: 560 + rnd() * 420, sw: 20 + rnd() * 60, ph: rnd() * 6.28, rot: rnd() * 360, rs: (rnd() - 0.5) * 900, d: rnd() * 0.5,
    col: ["#E7C266", "#C8343B", "#F2EFE6", "#2E7A78", "#5B7BC0", "#E7C266"][i % 6], w: 22 + rnd() * 16, h: 12 + rnd() * 8 });
  function studioSet(name) {
    const A = audience();
    const figs = P2.el("host", LOOK.host, HOSTX, GY) + P2.el("braco", LOOK.braco, BX, GY) + P2.el("nana", LOOK.nana, NX, GY) + P2.el("kenan", LOOK.kenan, KX, GY);
    const front = svgAt(-2000, 0, 4000, 900, hostDesk() + podium(BX, "#B8333B", Z.names.braco, "b") + podium(NX, "#2E7A78", Z.names.nana, "n") + podium(KX, "#C9952E", Z.names.kenan, "k")
      + hands(BX, LOOK.braco, "b") + hands(NX, LOOK.nana, "n") + hands(KX, LOOK.kenan, "k") + sticker(KX + 70, 538));
    const conf = svgAt(-2000, -1600, 4000, 3600, CF.map((p, i) => `<rect id="cf${i}" x="${f1(-p.w / 2)}" y="${f1(-p.h / 2)}" width="${f1(p.w)}" height="${f1(p.h)}" rx="3" fill="${p.col}" opacity="0"/>`).join(""));
    return makeSet(name, [
      { Z: 2400, html: svgAt(-5200, -4200, 10400, 7000, backWall()) },
      { Z: 1900, html: svgAt(-BW - 60, BT - 60, 2 * BW + 120, BB - BT + 120, board()) },
      { Z: 1600, html: svgAt(-3000, -1600, 6000, 400, truss()) },
      { Z: 1000, html: svgAt(-5000, GY - 60, 10000, 1700, floor()) + figs },
      { Z: 990, html: front },
      { Z: 940, html: conf, vf: (t) => t >= c.win - 0.05 },
      { Z: 720, html: A.ppl, filter: "brightness(.74) saturate(.85)" },   // v7: house lights down (the stage is the lit level)
      { Z: 706, html: svgAt(-2200, 850, 4800, 500, A.seats), filter: "brightness(.74) saturate(.85)" },
    ]);
  }

  /* ================= KITCHEN (Nana's): dedo on a chair, a towel cape, a POT on his head; Nana snips around it ================= */
  const DX = -60, NKX = 230;
  function kitchenSet(name) {
    // the wall: cream tiles below, a pale yellow wall above, a window with lace curtains, a wall clock, a shelf with pots
    let wall = rect(-2400, -1600, 4800, 3400, "#EFE2B8") + rect(-2400, 260, 4800, 700, "#F4F1EA");
    for (let x = -2400; x < 2400; x += 90) wall += rect(x, 260, 3, 700, "#DCD6C8");
    for (let y = 260; y < 960; y += 90) wall += rect(-2400, y, 4800, 3, "#DCD6C8");
    wall += rect(-2400, 250, 4800, 16, "#C9B98E");
    wall += rect(-760, -420, 520, 560, "#7A5234", 10) + rect(-736, -396, 472, 512, "#BFDDE8") + rect(-503, -396, 6, 512, "#7A5234") + rect(-736, -143, 472, 6, "#7A5234");
    wall += `<path d="M-770 -430 Q-660 -260 -700 140 L-780 140Z M-230 -430 Q-340 -260 -300 140 L-220 140Z" fill="#F7F3EA"/><path d="M-780 -440 H-220" stroke="#7A5234" stroke-width="14" stroke-linecap="round"/>`;
    wall += circ(420, -300, 92, "#F7F3EA") + `<circle cx="420" cy="-300" r="92" fill="none" stroke="#7A2E35" stroke-width="14"/><path d="M420 -300 V-360 M420 -300 L458 -282" stroke="#141414" stroke-width="10" stroke-linecap="round"/>`;
    wall += rect(260, -60, 520, 18, "#7A5234", 6) + rect(300, -150, 120, 90, "#8E979D", 14) + rect(470, -130, 90, 70, "#B8333B", 12) + rect(600, -170, 140, 110, "#2E7A78", 16);
    // the floor
    let fl = rect(-2400, GY - 30, 4800, 1200, "#C98F5E");
    for (let x = -2400; x < 2400; x += 120) fl += rect(x, GY - 30, 4, 1200, "rgba(0,0,0,.08)");
    // the chair (front), dedo's cape, the POT, Nana's scissors (placed per frame)
    const cape = `<path d="M${DX - 34} 410 Q${DX - 150} 470 ${DX - 140} 610 L${DX + 140} 610 Q${DX + 150} 470 ${DX + 34} 410 Q${DX} 428 ${DX - 34} 410Z" fill="#F4F1EA"/><path d="M${DX - 30} 412 Q${DX} 430 ${DX + 30} 412" stroke="#DCD6C8" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    const chairBack = rect(DX - 104, 300, 22, 320, "#6B4527", 8) + rect(DX + 82, 300, 22, 320, "#6B4527", 8) + rect(DX - 110, 290, 220, 26, "#7A5234", 10);   // behind dedo
    const chair = rect(DX - 110, 590, 24, 180, "#6B4527") + rect(DX + 86, 590, 24, 180, "#6B4527");
    const pot = `<g id="pot"><path d="M${DX - 82} 300 H${DX + 82} L${DX + 70} 214 Q${DX} 200 ${DX - 70} 214Z" fill="#8E979D"/><rect x="${DX - 92}" y="292" width="184" height="18" rx="9" fill="#6E767C"/><path d="M${DX - 70} 236 H${DX + 70}" stroke="rgba(255,255,255,.25)" stroke-width="6"/>${rect(DX - 112, 246, 30, 14, "#3a3f45", 7)}${rect(DX + 82, 246, 30, 14, "#3a3f45", 7)}</g>`;
    const scis = `<g id="scis"><g id="scA"><path d="M0 0 L66 -8 L66 4 Z" fill="#C9CED3"/><circle cx="-16" cy="6" r="12" fill="none" stroke="#C8343B" stroke-width="7"/></g><g id="scB"><path d="M0 0 L66 8 L66 -4 Z" fill="#AEB4BA"/><circle cx="-16" cy="-6" r="12" fill="none" stroke="#C8343B" stroke-width="7"/></g><circle cx="0" cy="0" r="4" fill="#3a3f45"/></g>`;
    const nana = P2.el("knana", Object.assign({}, LOOK.nana, { top: "cardigan" }), NKX, GY);
    const dedo = P2.el("dedo", LOOK.dedo, DX, GY + 60);
    return makeSet(name, [
      { Z: 1500, html: svgAt(-2400, -1600, 4800, 2600, wall) },
      { Z: 1100, html: svgAt(-2400, GY - 30, 4800, 1200, fl) + nana + svgAt(-400, -200, 800, 1000, scis) },
      { Z: 1050, html: svgAt(-600, 100, 1200, 900, chairBack) + dedo + svgAt(-600, 100, 1200, 900, chair + cape + pot) },
    ]);
  }

  /* ================= v7: NO moving mouths (the owner): every spoken line is a speech bubble over the speaker instead ================= */
  const talkOf = () => 0;
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;

  /* ================= build ================= */
  function build() {
    LOGO_PATHS = $("#logo-src").innerHTML;
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    studioSet("studio");
    kitchenSet("kitchen");
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }
  const stageAt = (t) => (t >= c.kitchen && t < c.host3 ? "kitchen" : "studio");

  /* ================= posing: the STUDIO ================= */
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const near = (arr, t, a, b) => arr.some((p) => t >= p - a && t <= p + b);
  /* one slam: the fist rises (−50) and comes down on the button at time p (0) */
  const slamY = (arr, t) => { let y = -60, hit = 0; for (const p of arr) { if (t < p - 0.12 || t > p + 0.16) continue; const k = t < p ? 1 - (p - t) / 0.12 : 0; y = Math.max(y, -60 + 60 * (t < p ? k * k : 1 - Math.max(0, (t - p - 0.05) / 0.11))); if (t >= p && t < p + 0.08) hit = 1; } return { y, hit }; };
  const ANSW = { b: [[c.x1, "x"], [c.x3, "x"]], n: [[c.x2, "x"], [c.x4, "x"]] };
  function podiumState(key, presses, t) {
    // the hands: alternating left/right fist per press, visible around the storm
    const L = presses.filter((_, i) => i % 2 === 1), R = presses.filter((_, i) => i % 2 === 0);
    for (const [side, arr] of [[-1, L], [1, R]]) {
      let on = near(arr, t, 0.2, 0.22), { y } = slamY(arr, t);
      // frame 0: Braco can't wait: his right fist already hovers over the button, twitching
      if (key === "b" && side === 1 && t < c.spam1 - 0.12) { on = true; y = -46 + 7 * Math.sin(t * 15); }
      // v5: while he reads the question again, both hold back: fists hovering, twitching, over the buttons
      if ((key === "b" || key === "n") && t >= c.redo && t < c.spam2 - 0.12) { on = true; y = -48 + 8 * Math.sin(t * (key === "b" ? 17 : 13) + side * 1.3); }
      setA(`hd-${key}-${side}`, "opacity", on ? 1 : 0);
      if (on) setA(`hd-${key}-${side}`, "transform", `translate(0 ${f1(y)})`);
    }
    const hit = presses.some((p) => t >= p && t < p + 0.09);
    setA(`dome-${key}`, "transform", hit ? `translate(0 430) scale(1 0.62) translate(0 -430)` : "");
    // the light: gold on a press, red under an X, green under a ✓
    let col = LIGHT_OFF;
    if (near(presses, t, 0, 0.18)) col = LIGHT_ON;
    const xs = ANSW[key] || [];
    let showX = 0;
    if (xs.length) { if (t >= xs[0][0] && t < c.dvije) showX = 1; if (t >= xs[1][0]) showX = 1; }
    if (showX) col = SHOWC.red;
    const showK = key === "k" && ((t >= c.tacno && t < c.dvije) || t >= c.win);
    if (showK) col = SHOWC.green;
    setA(`lt-${key}`, "fill", col);
    setA(`mx-${key}`, "opacity", showX);
    setA(`mk-${key}`, "opacity", showK ? 1 : 0);
  }
  function poseStudio(set, t) {
    const el = set.el, ph = Math.floor(t / 0.16) % 3;
    el.querySelectorAll(".bl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`b${ph}`) ? 0.35 : 1));
    // the board
    const st = t >= c.endCard ? "P0" : t < c.hookOff ? "P0" : t < c.board1 ? "P1" : t < c.tacno ? "Q1" : t < c.dvije ? "A1" : t < c.nula ? "Q2" : t < c.win ? "A2" : "W";
    ["P0", "P1", "Q1", "A1", "Q2", "A2", "W"].forEach((k) => setA(`b${k}`, "opacity", k === st ? 1 : 0));
    podiumState("b", c.pB, t); podiumState("n", c.pN, t); podiumState("k", c.pK, t);
    const lookAt = (fromX, toX) => clamp((toX - fromX) / 60, -5, 5);
    const shock = t >= c.nula + 0.25 && t < c.mirza;
    const won = t >= c.win;
    // who is talking → where the others look
    const speaker = t < c.spam1 ? HOSTX : t < c.host2 ? HOSTX : t < LS("l04") - 0.1 ? HOSTX : t < LE("l04") + 0.2 ? BX : t < c.host3 ? NX : t < c.toKen ? HOSTX
      : t < c.tacno ? KX : t < c.spam3 ? HOSTX : t < LS("l11") - 0.05 ? BX : t < c.nula ? NX : t < c.win ? KX : t < c.late ? HOSTX : t < c.cta ? BX : HOSTX;
    /* the host */
    {
      const hostLines = ["l01", "l02", "l03", "l03b", "l06", "l09", "l15", "l17"], angry = t >= c.host2 && t < LE("l03") + 0.15;
      const mood = angry ? "angry" : shock ? "shock" : won ? "happy" : t >= c.spam1 && t < c.host2 ? "surprised" : "smile";   // v2: he keeps talking (talk) under the storm
      const up = won && t < c.late ? 1 : angry ? 0.7 : 0;
      // v10 (the owner): he goes RED when they interrupt him: it builds over 0.5 s, holds through the complaint, fades as he starts again
      const red = E(c.host2, c.host2 + 0.5, t) * (1 - E(LE("l03") + 0.15, LE("l03") + 0.55, t));
      P2.pose(byId("host"), { mood, red, talk: talkOf(hostLines, t), blink: blink(t, 0.3), look: lookAt(HOSTX, speaker), armL: 0, armR: 0,
        bob: up ? 6 * Math.abs(Math.sin(t * 9)) : 2 * Math.sin(t * 2.2), lean: angry ? -3 : 0, head: angry ? 2 * Math.sin(t * 14) : 1.5 * Math.sin(t * 1.3) });
    }
    /* Braco */
    {
      const spam = near(c.pB, t, 0.2, 0.25), wrong = (t >= c.x1 && t < c.nana) || (t >= c.x3 && t < c.x3 + 1.0);
      const mood = shock ? "shock" : won && t < c.late ? "angry" : wrong ? "sad" : spam || t >= c.late ? "grin" : "smile";
      P2.pose(byId("braco"), { mood, talk: talkOf(["l04", "l10"], t), blink: blink(t, 1.1), look: lookAt(BX, speaker),
        bob: spam ? 10 * Math.abs(Math.sin(t * 22)) : 2 * Math.sin(t * 2.6 + 1), lean: spam ? 4 * Math.sin(t * 22) : 0, head: spam ? 5 * Math.sin(t * 20) : 0 });
    }
    /* Nana */
    {
      const spam = near(c.pN, t, 0.2, 0.25), wrong = (t >= c.x2 && t < c.host3 + 0.8) || (t >= c.x4 && t < c.x4 + 0.8);
      const mood = shock ? "shock" : wrong ? "sad" : spam ? "grin" : won ? "happy" : "smile";
      P2.pose(byId("nana"), { mood, talk: talkOf(["l05", "l11"], t), blink: blink(t, 2.2), look: lookAt(NX, speaker),
        bob: spam ? 8 * Math.abs(Math.sin(t * 20 + 1)) : 2 * Math.sin(t * 2.1 + 2), lean: spam ? -4 * Math.sin(t * 20) : 0, head: spam ? -5 * Math.sin(t * 19) : 0 });
    }
    /* Kenan: calm the whole time; he presses once; a proud smile at the win */
    {
      const mood = won ? "happy" : t >= c.nula - 0.1 && t < c.mirza ? "smirk" : t >= c.spam1 && t < c.ken1 ? "flat" : "smile";
      P2.pose(byId("kenan"), { mood, talk: talkOf(["l07", "l08", "l12", "l13", "l14"], t), blink: blink(t, 3.3), look: lookAt(KX, speaker),
        bob: won ? 5 * Math.abs(Math.sin(t * 8)) : 1.5 * Math.sin(t * 1.8 + 3), head: 1.2 * Math.sin(t * 1.1) });
    }
    /* the audience: still backs, small bobs; at the win they bounce */
    for (let i = 0; i < 14; i++) { const e = byId(`aud${i}`); if (!e) continue; P2.pose(e, { bob: won ? 8 * Math.abs(Math.sin(t * 7 + i)) : 1.5 * Math.sin(t * 1.5 + i), head: 2 * Math.sin(t * 0.9 + i * 1.7) }); }
    P2.pose(byId("mirza"), { bob: 1.2 * Math.sin(t * 1.4), head: t >= c.mirza && t < c.lockIn ? 6 : 2 * Math.sin(t * 0.9) });
    /* the sticker slaps on */
    const ks = clamp((t - c.free) / 0.16);
    setA("stk", "opacity", t >= c.free ? 1 : 0);
    setA("stkI", "transform", `rotate(${f1(-8 + 2 * (1 - ks))}) scale(${(0.82 * (1 + 0.6 * (1 - eo(ks)))).toFixed(3)})`);
    /* the confetti */
    if (t >= c.win - 0.05) {
      const u = t - c.win;
      CF.forEach((p, i) => { const uu = u - p.d; const e = byId(`cf${i}`); if (uu < 0) { e.setAttribute("opacity", 0); return; }
        const y = -700 + p.v * uu + 40 * uu * uu, x = p.x + p.sw * Math.sin(uu * 3 + p.ph);
        e.setAttribute("opacity", 1); e.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(p.rot + p.rs * uu)}) scale(1 ${Math.abs(Math.cos(uu * 5 + p.ph)).toFixed(2)})`); });
    }
  }
  /* ================= posing: the KITCHEN ================= */
  function poseKitchen(set, t) {
    const off = E(c.bowl, c.bowl + 0.28, t, eo);
    setA("pot", "transform", `translate(${f1(160 * off)} ${f1(-420 * off)}) rotate(${f1(28 * off)} ${DX} 260)`);
    const snipping = t < c.bowl;
    const happy = t >= c.bowl;
    P2.pose(byId("dedo"), { mood: happy ? "sad" : "flat", blink: blink(t, 0.7), look: snipping ? 3 : -2, sit: 0, head: snipping ? 1.5 * Math.sin(t * 9) : -3 });
    const th = snipping ? 118 + 8 * Math.sin(t * 16) : 60 - 40 * off;
    P2.pose(byId("knana"), { mood: happy ? "happy" : "grin", talk: talkOf(["l05"], t), blink: blink(t, 1.9), look: -4, armL: th, lean: -3 });
    // the scissors in her raised LEFT hand (the arm on dedo's side; it swings out, never behind her own body): shoulder (28,198) → world
    const a = th * Math.PI / 180, hx = NKX - 80 + 28 - 106 * Math.sin(a), hy = TOP + 198 + 106 * Math.cos(a);
    const open = snipping ? 10 + 12 * Math.abs(Math.sin(t * 16)) : 4;
    setA("scis", "transform", `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(snipping ? 200 : 160)})`);
    setA("scA", "transform", `rotate(${f1(-open)})`); setA("scB", "transform", `rotate(${f1(open)})`);
  }

  /* ================= the camera ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.3) return C0; const j = 1 - (t - t0) / 0.3; return Object.assign({}, C0, { y: C0.y + 8 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.45 * a * j * Math.sin((t - t0) * 50) }); };
  const shake = (C0, t, arr, a = 1) => { let out = C0; for (const p of arr) if (t >= p && t < p + 0.3) out = jolt(out, t, p, a); return out; };
  const WHIP = 0.2;
  /* a whip into / out of a set (the cut sits inside the blur) */
  const whipIn = (C0, t, t0, dir = 1, dist = 900) => { const k = clamp((t - t0) / 0.16); return k >= 1 ? C0 : Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); };
  const whipOut = (C0, t, t1, dir = 1, dist = 900) => { const k = clamp((t - (t1 - 0.16)) / 0.16); return k <= 0 ? C0 : Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); };
  /* a whip pan: from shot A to shot B over WHIP s (the motion blur comes from the camera speed) */
  const whip = (A, B, t, t0, d = WHIP) => mixC(A, B, E(t0, t0 + d, t, e3));
  const SH = {
    hook: cam(HOSTX + 220, 380, 230), hostC: cam(HOSTX + 40, 356, 460), hook2: cam(HOSTX + 220, 376, 290),
    wide3: cam(230, 390, -176), hostB: cam(-300, 330, 250), board: cam(0, -420, 345),
    two: cam((BX + NX) / 2, 395, 60), braco: cam(BX, 404, 350), nana: cam(NX, 404, 350), ken: cam(KX, 404, 350),
    kenC: cam(KX, 895, -111), nula: cam(KX, 330, 520), mirza: cam(KX - 140, 470, 180), win: cam(KX - 200, 380, 0), kenPod: cam(KX + 40, 470, 430),
    wideAll: cam(-10, 290, -610), cta: cam(-10, 300, -700),
  };
  const ALLP = [...c.pB, ...c.pN];
  function shot(t, st) {
    if (st === "kitchen") {
      const C0 = mixC(cam(90, 300, 360), cam(80, 296, 450), sm(c.kitchen, c.host3, t));
      return whipOut(whipIn(drift(C0, t, 0.4), t, c.kitchen, 1, 800), t, c.host3, 1, 800);
    }
    let C0;
    if (t < c.spam1) C0 = mixC(SH.hook, SH.hook2, sm(0, c.spam1, t));
    else if (t < c.host2) C0 = whip(SH.hook2, mixC(SH.two, cam((BX + NX) / 2, 396, 120), sm(c.spam1 + 0.2, c.host2, t)), t, c.spam1);
    else if (t < c.redo) C0 = whip(cam((BX + NX) / 2, 396, 120), mixC(SH.hostC, cam(HOSTX + 40, 352, 540), sm(c.host2 + 0.3, c.redo, t)), t, c.host2, 0.28);   // v5: push in on the fed-up host
    else if (t < c.spam2) C0 = whip(cam(HOSTX + 40, 352, 540), mixC(SH.two, cam((BX + NX) / 2, 398, 150), sm(c.redo + 0.3, c.spam2, t)), t, c.redo, 0.28);   // v5: the two hold back while he re-reads
    else if (t < c.nana) { C0 = mixC(cam((BX + NX) / 2, 398, 150), SH.two, E(c.spam2, c.spam2 + 0.3, t)); C0 = mixC(C0, mixC(SH.braco, cam(BX, 400, 400), sm(c.braco + 0.3, c.nana, t)), E(c.braco, c.braco + 0.35, t)); }
    else if (t < c.kitchen) C0 = whipOut(whip(cam(BX, 400, 400), mixC(SH.nana, cam(NX, 400, 410), sm(c.nana + 0.2, c.kitchen, t)), t, c.nana), t, c.kitchen, 1, 800);
    else if (t < c.ken1) { C0 = whipIn(mixC(SH.wide3, SH.ken, E(c.toKen, c.toKen + 0.45, t)), t, c.host3, 1, 800); }
    else if (t < c.proof) C0 = mixC(SH.ken, cam(KX, 404, 390), sm(c.ken1, c.proof, t));
    else if (t < c.tacno) C0 = mixC(cam(KX, 404, 390), SH.kenC, E(c.proof, c.proof + 0.4, t));
    else if (t < c.spam3) C0 = whip(SH.kenC, mixC(SH.hostB, cam(-300, 334, 290), sm(c.tacno + 0.2, c.spam3, t)), t, c.tacno);
    else if (t < c.nula) C0 = whip(cam(-300, 334, 290), mixC(SH.two, cam((BX + NX) / 2 + 40, 398, 110), sm(c.spam3, c.nula, t)), t, c.spam3);
    else if (t < c.mirza) { C0 = whip(SH.two, SH.nula, t, c.nula); C0 = mixC(C0, SH.wide3, E(c.shock - 0.1, c.mirza + 0.05, t)); }
    else if (t < c.lockIn) C0 = whip(SH.wide3, mixC(SH.mirza, cam(KX - 140, 474, 215), sm(c.mirza + 0.3, c.lockIn, t)), t, c.mirza, 0.28);
    else if (t < c.free) C0 = whip(SH.mirza, mixC(SH.kenC, cam(KX, 890, -100), sm(c.lockIn + 0.3, c.free, t)), t, c.lockIn);
    else if (t < c.win) C0 = whip(SH.kenC, mixC(SH.kenPod, cam(KX + 40, 476, 470), sm(c.free + 0.2, c.win, t)), t, c.free);
    else if (t < c.late) C0 = whip(SH.kenPod, mixC(SH.win, cam(KX - 220, 384, 60), sm(c.win + 0.2, c.late, t)), t, c.win, 0.3);
    else C0 = mixC(cam(KX - 220, 384, 60), SH.cta, E(c.cta, c.endCard + 0.1, t));
    C0 = shake(C0, t, ALLP, 0.15);   // v10 (the owner: "the screen is shaking too much"): was 0.6
    C0 = jolt(C0, t, c.nula, 0.5);
    return drift(C0, t, 0.45);
  }

  /* ================= one frame ================= */
  let lastBlur = -1, lastCam = null, T_NOW = 0;
  function applySet(set, C0) {
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }
    const rt = `rotate(${C0.r.toFixed(3)}deg)`;
    if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      if (L.vf && !L.vf(T_NOW)) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      const dz = L.Z - C0.z;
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
      applySet(s, C0);
      if (s.name === "studio") poseStudio(s, t); else poseKitchen(s, t);
    }
    bubbleAt(t, st, C0);
    const tp = Math.max(0, t - 1 / 30), p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(tp, stageAt(tp));
    const k = 1000 / Math.max(120, 1000 - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y) * k;
    const same = stageAt(tp) === st;
    const bx = same && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = same && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= the SPEECH BUBBLES (v7: EVERY speaker, the host too; the mouths stay closed) =================
     Every voice line becomes a bubble over its speaker's head. A long line is cut into chunks of 1–2 short lines that swap in place,
     each on its first word, so the text follows the voice. White matte, a dark outline, PJS 800, the tail points at the head (never
     over the face). It pops in once per line (0.12 s from the tail tip); chunk swaps are instant. A bubble shows only while its
     speaker's head is in frame (off-screen speakers: the picture carries the line). Above the head when there is room (top ≥ 210),
     otherwise beside it. Safe zones: off the right button column (x > 880) below y 650. l01 = the frame-0 headline (it says the same). */
  const WHO = {}; for (const v of Z.vo) WHO[v.id] = v.who === "hostMad" || !v.who ? "host" : v.who;
  const SPK = { host: HOSTX, braco: BX, nana: NX, kenan: KX };
  const DISP = (w) => w.replace(/Čeir/g, "Chair");
  const OVR = { l04: [["Jedna!", "„Brate, imaš li danas?”"]] };          // Braco quotes the client's DM
  const NOBUB = { l01: 1 };
  const CH_MAX = 30, LN_MAX = 17;
  function wrap2(ws, force) {   // one chunk (words) → 1 or 2 balanced lines, preferring a break after a comma (force: always 2 if it can)
    const s = ws.join(" "); if ((!force && s.length <= LN_MAX) || ws.length < 2) return [s];
    let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(" "), b = ws.slice(i).join(" "), sc = Math.max(a.length, b.length) - (/,$/.test(ws[i - 1]) ? 4 : 0);
      if (!best || sc < best.sc) best = { sc, l: [a, b] }; }
    return best.l;
  }
  function chunksOf(id) {
    const L = LINES[id], words = []; let a = -1;
    for (let i = 0; i <= L.text.length; i++) { const ch = L.text[i] || " "; if (ch === " ") { if (a >= 0) { words.push({ w: DISP(L.text.slice(a, i)), t: L.times[a] }); a = -1; } } else if (a < 0) a = i; }
    if (OVR[id]) return OVR[id].map((lines) => ({ t: words[0].t, lines, lines2: lines }));
    // sentences (. ! ? : …), merged while they stay short; a long one is cut into near-equal parts, preferring a comma
    const sents = []; let cur = [];
    words.forEach((w, i) => { cur.push(w); if (/[.!?:…]$/.test(w.w) && i < words.length - 1) { sents.push(cur); cur = []; } });
    if (cur.length) sents.push(cur);
    const len = (ws) => ws.map((w) => w.w).join(" ").length;
    const merged = [];
    for (const s of sents) { const last = merged[merged.length - 1]; if (last && len(last) + 1 + len(s) <= CH_MAX && len(last) <= 8) last.push(...s); else merged.push(s.slice()); }
    const out = [];
    for (const s of merged) {
      const n = Math.ceil(len(s) / CH_MAX); if (n <= 1) { out.push(s); continue; }
      let rest = s.slice();
      for (let k = n; k > 1; k--) {
        const target = len(rest) / k; let bi = 1, bs = 1e9;
        for (let i = 1; i < rest.length; i++) { const sc = Math.abs(len(rest.slice(0, i)) - target) - (/,$/.test(rest[i - 1].w) ? 6 : 0); if (sc < bs) { bs = sc; bi = i; } }
        out.push(rest.slice(0, bi)); rest = rest.slice(bi);
      }
      out.push(rest);
    }
    return out.map((ws) => ({ t: ws[0].t, lines: wrap2(ws.map((w) => w.w)), lines2: wrap2(ws.map((w) => w.w), true) }));
  }
  /* special ends: Nana's "Nijedna" bubble rides into the kitchen with her; "Nula." hangs in the silence; the CTA stops at the end card */
  const BEND = { l05: c.host3, l12: c.bubEnd12, l17: c.endCard };
  const BUBS = [];
  { const ids = Z.vo.map((v) => v.id);
    ids.forEach((id, j) => { if (NOBUB[id]) return;
      const ch = chunksOf(id), nextS = j + 1 < ids.length ? LS(ids[j + 1]) - 0.03 : DUR, end = BEND[id] ?? Math.min(LE(id) + 0.3, nextS);
      ch.forEach((q, i) => { const A = (i ? q.t : Math.min(q.t, LS(id))) - 0.05, Bx = Math.min(end, i + 1 < ch.length ? ch[i + 1].t - 0.05 : end);   // v8b: EVERY chunk stops at the line's end (the CTA chunks ran over the end card)
        if (Bx > A) BUBS.push({ id, who: WHO[id], a: A, b: Bx, a0: LS(id) - 0.05, lines: q.lines, lines2: q.lines2 }); });
    }); }
  /* speakers hidden behind a held phone: Kenan while Mirza's app is up */
  const hiddenWho = (who, t) => who === "kenan" && t >= c.mirza && t < c.lockIn;
  const BF = 52, BLH = 62, BPX = 34, BPY = 20;
  function bubbleBuild() {
    const h = byId("bub"); if (!h) return;
    h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">`
      + [0, 1].map((n) => `<g id="bubG${n}" opacity="0"><path id="bubP${n}" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${n}${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g>`).join("") + `</svg>`;
    const wOf = (ls) => Math.max(...ls.map((ln) => { const e = byId("bubT00"); e.textContent = ln; return e.getComputedTextLength(); }));
    for (const B of BUBS) { B.w = wOf(B.lines); B.w1 = wOf([B.lines.join(" ")]); }
    byId("bubT00").textContent = "";
  }
  const projP = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = (C0.sx || 0) + k * (wx - C0.x), dy = C0.sy + k * (wy - C0.y), r = C0.r * Math.PI / 180;
    return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r), k]; };
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  /* a rounded box with a tail from its bottom ("b"), left ("l") or right ("r") edge to (tx, ty) */
  function bubPath(L, T, R, Bm, side, tx, ty) {
    const r = 30, hw = 22, P = (x, y) => `${f1(x)} ${f1(y)}`;
    const top = `M${P(L + r, T)} H${f1(R - r)} Q${P(R, T)} ${P(R, T + r)}`;
    if (side === "b") { const bx = clamp(tx, L + r + hw + 6, R - r - hw - 6);
      return `${top} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(T + r)} Q${P(L, T)} ${P(L + r, T)}Z`; }
    const by = clamp(ty, T + r + hw + 6, Bm - r - hw - 6);
    if (side === "r") return `${top} V${f1(by - hw)} L${P(tx, ty)} L${P(R, by + hw)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(T + r)} Q${P(L, T)} ${P(L + r, T)}Z`;
    return `${top} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(by + hw)} L${P(tx, ty)} L${P(L, by - hw)} V${f1(T + r)} Q${P(L, T)} ${P(L + r, T)}Z`;
  }
  /* v7b (the owner: "the captions are moving from right to left, make them stay at the center"): the box is CENTRED (x 540) and does
     not move during a line. Its bottom is fixed per line (and per set): above the HIGHEST point the speaker's head reaches while the
     bubble is up (sampled from shot() once, at build), so a push-in never runs the head into it. Only the short tail turns to the
     speaker. A 2-line chunk falls back to one line when there is no room for two. */
  const headOf = (who, st, C0) => {
    const at = st === "studio" ? { Zl: 1000, x: SPK[who] } : who === "nana" ? { Zl: 1100, x: NKX } : null;
    if (!at) return null;
    const [hx, hy, k] = projP(at.Zl, at.x, TOP + 18, C0), [, hc] = projP(at.Zl, at.x, TOP + 120, C0);
    if (hx < 30 || hx > 1050 || hc < 120 || hc > 1750) return null;   // the head is out of frame: no bubble
    return { hx, hy, k };
  };
  const LAY = {};
  const H_OF = (n) => n * BLH + 2 * BPY - 6, TOPMIN = 200, GAP = 26;
  function layoutBuild() {
    for (const B of BUBS) {
      for (let t = B.a; t < B.b; t += 1 / 30) {
        if (hiddenWho(B.who, t)) continue;
        const st = stageAt(t), h = headOf(B.who, st, shot(t, st)); if (!h) continue;
        const key = B.id + st, L = LAY[key] || (LAY[key] = { bot: 1e9, two: false });
        L.bot = Math.min(L.bot, h.hy - GAP);
        if (B.lines.length > 1) L.two = true;
      }
    }
    for (const L of Object.values(LAY)) {
      L.one = L.two && L.bot - H_OF(2) < TOPMIN;          // no room for two lines → one line
      L.bot = Math.max(L.bot, TOPMIN + H_OF(L.one || !L.two ? 1 : 2));
    }
  }
  const bubLast = ["", ""];
  function bubbleAt(t, st, C0) {
    const on = BUBS.filter((q) => t >= q.a && t < q.b && !hiddenWho(q.who, t)).map((q) => { const h = headOf(q.who, st, C0); return h && LAY[q.id + st] ? { q, ...h, lay: LAY[q.id + st] } : null; }).filter(Boolean).slice(0, 2);
    for (let n = 0; n < 2; n++) {
      const g = byId(`bubG${n}`); if (!g) return;
      const o = on[n];
      if (!o) { if (bubLast[n] !== "off") { g.setAttribute("opacity", 0); bubLast[n] = "off"; } continue; }
      const { q: B, hx, hy, lay } = o;
      const lines = lay.one ? [B.lines.join(" ")] : B.lines, w = lay.one ? B.w1 : B.w;
      const W = w + 2 * BPX, H = H_OF(lines.length);
      const Bm = lay.bot, T = Bm - H, L = 540 - W / 2, R = 540 + W / 2;
      // the tail: from the box's bottom edge toward the head top, at most 70 px long
      const bx = clamp(hx, L + 30 + 28, R - 30 - 28), dx = hx - bx, dy = Math.max(20, hy - 6 - Bm), len = Math.hypot(dx, dy), m = Math.min(1, 70 / len);
      const tx = bx + dx * m, ty = Bm + dy * m;
      const d = bubPath(L, T, R, Bm, "b", tx, ty);
      const sc = backOut(clamp((t - B.a0) / 0.12));
      const key = d + sc.toFixed(3) + lines.join("|");
      if (key === bubLast[n]) continue; bubLast[n] = key;
      byId(`bubP${n}`).setAttribute("d", d);
      lines.concat(["", ""]).slice(0, 2).forEach((ln, i) => { const e = byId(`bubT${n}${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(T + BPY + BF * 0.86 + i * BLH)); });
      g.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`);
      g.setAttribute("opacity", 1);
    }
  }

  /* ================= the portraits for the app + the chat (the drawn Kenan / Mirza, flat) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 225" width="360" height="450"><rect x="-10" y="10" width="180" height="225" fill="${bg}"/><circle cx="80" cy="100" r="140" fill="#DCE8E0"/>${P2.svg("pt" + look.hair, look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = img.dataset.p === "Mirza" ? portraitURL(LOOK.mirza, "#E9E2D2") : portraitURL(LOOK.kenan, "#E9E2D2"); });
    bubbleBuild();
    layoutBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK };
  build();
})();
