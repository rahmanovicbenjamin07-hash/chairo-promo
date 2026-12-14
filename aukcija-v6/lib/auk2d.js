/* lib/auk2d.js: "Aukcija" v6 = the v5 world re-cut to the modern arc (frame 0 on the stage at full volume, the race cross-cut,
   the micro-gags); v1 header: the drawn 2.5D world (the kviz / var-provjera engine: flat matte layers at depths, one multiplane
   camera, the people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets:
     ROOM   Haris's room (frame 0, behind his held phone): a warm wall, a window, a poster, a lamp
     STAGE  the auction hall seen from the seats: warm wood panels, "AUKCIJA · SUBOTA 17:00", red drapes, the raised honey stage
            with the gold lip + navy riser; Kenan at the lectern (gavel, his phone lying on the slanted top, a coffee cup);
            two rows of audience backs in the foreground (they raise their hands; empty seats at the end)
     HALL   the reverse angle (from the stage): four raked rows of seats facing camera, every bidder's face; the rear wall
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
  const ei = (x) => x * x * x;
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const f1 = (v) => Math.round(v * 10) / 10;
  const win = (t, a, b) => t >= a && t < b;
  const S = P2.SKIN;

  /* ================= drawing helpers (ref px) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };

  /* ================= the cast ================= */
  const GY = 600, TOP = GY - 432, SIT = 70;
  const LOOK = {
    kenan: { shirt: "#1E2226", top: "tee", acc2: "#3a3f45", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", apron: "#3A3F45", skin: S.b, pants: "#2B2B33", browC: "#1b1512" },
    haris: { shirt: "#5B7BC0", top: "hoodie", acc2: "#4A68A8", hair: "shag", hairC: "#3b2a1c", skin: S.a, pants: "#2B3A55", browC: "#3b2a1c" },
    mirza: { shirt: "#3F6FB0", top: "puffer", hair: "curly", hairC: "#2a1d15", skin: S.b, pants: "#2B3A55" },
    senad: { shirt: "#7A2E35", top: "coat", acc2: "#E9E4D8", hair: "short", hairC: "#4a3020", beard: true, beardC: "#4a3020", skin: S.a, pants: "#3a3f4a", browC: "#4a3020" },
    braco: { shirt: "#2F6B4F", top: "puffer", beanie: "#C8343B", hair: "buzz", hairC: "#2a1d15", stache: "#2a1d15", skin: S.c, pants: "#3a3f4a", scarf: "#E7C266", browC: "#2a1d15" },
    tarik: { shirt: "#6B4A2C", top: "coat", acc2: "#2B2B33", hair: "side", hairC: "#1b1512", skin: S.b, pants: "#2B2B33", browC: "#1b1512" },
    nana: { shirt: "#8C3A5A", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#BDB6AC", glasses: true, skin: S.a, pants: "#4a3c2e", browC: "#8a847c" },
    /* v4: Edina (the id stays "edin"; was Edin, a bald bearded man, but the owner's a07 take is a woman's voice, ElevenLabs Sara):
       a woman in her thirties, a warm brown shoulder-length bob with a side fringe, small gold earrings, a matte rose lip, a muted
       teal wool coat over a dusty-rose blouse; younger and unlike Nana (grey bun, glasses, plum cardigan) */
    edin: { shirt: "#4E7D74", top: "coat", acc2: "#E3C2B4", hair: "shoulder", hairC: "#6B3F24", skin: S.c, pants: "#3a3f4a", browC: "#4a2a18", browW: 4,
      lipC: "#A9454F", earrings: "#D9B45E", lashes: true },
  };
  const AUD = ["#5E6B3A", "#7A2E35", "#C9952E", "#2E7A78", "#6B7280", "#7A5234", "#3A3F4A", "#C2453F", "#5B4A8A", "#B8946A", "#3F6FB0", "#8C3A5A"];
  const audLook = (i) => ({ shirt: AUD[(i * 5 + 2) % AUD.length], top: ["puffer", "coat", "sweater", "tee", "puffer", "coat"][i % 6], acc2: "#E9E4D8",
    hair: ["short", "curly", "buzz", "side", "fade", "bun", "lady", "short"][(i * 3) % 8], hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c", "#9a948c", "#7a4a26"][(i * 7) % 6],
    skin: [S.a, S.b, S.c, S.d][(i * 3 + 1) % 4], scarf: i % 5 === 1 ? "#E7C266" : null, glasses: i % 7 === 3, beard: i % 6 === 2, pants: "#2B2B33" });

  /* ================= layer + set machinery ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div");
    el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) {
      const d = document.createElement("div");
      d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z, vf: ly.vf, dyn: ly.dyn });
      if (ly.filter) d.style.filter = ly.filter;
      el.appendChild(d);
    }
    host().appendChild(el);
    SETS[name] = { name, el, L, vis: null };
    return SETS[name];
  }

  /* the seated legs (var-provjera v6): the knees over the seat edge + the shins and shoes hanging in front of the seat front.
     Local (0,0) = the figure's centre x, the row's floor line = 600 (translated per row). */
  const lap = (id, L, gy) => { const pc = L.pants || "#1F2B48", b = L.boot || "#1c1c1c", o = gy - 600;
    let g = "";
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6;
      g += rect(x0, 512 + o, 30, 84, pc, 12) + `<ellipse cx="${x0 + 15}" cy="${520 + o}" rx="17" ry="12" fill="${pc}"/><ellipse cx="${x0 + 13}" cy="${516 + o}" rx="9" ry="5" fill="rgba(255,255,255,.14)"/>`
        + `<ellipse cx="${x0 + 15 + sx * 4}" cy="${598 + o}" rx="21" ry="10" fill="${b}"/>`; }
    return `<g id="${id}">${g}</g>`; };
  const setLap = (id, on, x) => { setA(id, "opacity", on ? 1 : 0); if (on) setA(id, "transform", `translate(${f1(x)} 0)`); };

  /* ================= palette ================= */
  const W = { wood: "#A8703E", wood2: "#9A6536", woodL: "#B98049", woodD: "#6E4425", trim: "#C99A44", gold: "#E7C266", cream: "#F2EFE6", red: "#B8333B", redD: "#8E2A30",
    ink: "#141414", navy: "#1F2C50", navy2: "#24345A", deck: "#C8935A", plank: "#B3804A", carpet: "#5A2B30", carpet2: "#4E252A", velvet: "#9E2A31", velvet2: "#84232A" };

  /* wood-panel wall: vertical planks, a cream plaster band on top, a wainscot rail */
  function woodWall(x0, x1, y0, y1) {
    let s = rect(x0, y0, x1 - x0, y1 - y0, W.wood);
    for (let x = x0, i = 0; x < x1; x += 90, i++) s += rect(x, y0, 90, y1 - y0, i % 2 ? W.wood2 : W.wood) + rect(x, y0, 4, y1 - y0, "rgba(0,0,0,.12)");
    s += rect(x0, y0, x1 - x0, 900 + (y0 > -1800 ? 0 : 0), "#E9D8B4") + rect(x0, y0 + 880, x1 - x0, 30, W.trim);   // the plaster band
    s += rect(x0, 380, x1 - x0, 26, W.woodD) + rect(x0, 372, x1 - x0, 10, W.trim);   // the rail
    return s;
  }

  /* ================= ROOM (frame 0): Haris's room, behind his phone ================= */
  function roomSet(name) {
    let wall = rect(-3000, -2400, 6000, 4000, "#E6D3AE");
    for (let x = -3000; x < 3000; x += 140) wall += rect(x, -2400, 52, 4000, "rgba(255,255,255,.16)");
    // the window: a bright daytime sky, a roof line, a cream frame
    wall += rect(-520, -760, 720, 820, "#F4F1EA", 18) + rect(-490, -730, 660, 760, "#9FD3EE", 10);
    for (let i = 0; i < 5; i++) wall += rect(-490 + i * 140, -260 + (i % 2) * 60, 120, 290 - (i % 2) * 60, ["#E0A08C", "#BFD8C8", "#EBCB98", "#D6B3C9", "#C4DAE5"][i]);
    wall += rect(-490, -370, 660, 18, "#F4F1EA") + rect(-170, -730, 18, 760, "#F4F1EA");
    // a football poster + a small mirror + a lamp
    wall += rect(360, -700, 380, 500, W.ink, 14) + rect(380, -680, 340, 460, "#2E7A78", 8) + circ(550, -470, 90, "#F2EFE6") + circ(550, -470, 34, W.ink) + rect(380, -300, 340, 60, W.gold);
    wall += rect(-1100, -640, 260, 360, W.trim, 120) + rect(-1080, -620, 220, 320, "#BFD6DA", 110);
    const floor = rect(-3000, 300, 6000, 1400, "#B98049") + [0, 1, 2, 3, 4, 5].map((k) => rect(-3000, 330 + k * 120, 6000, 6, "rgba(0,0,0,.1)")).join("");
    const bed = rect(-900, 180, 1300, 260, "#E9E4D8", 30) + rect(-900, 150, 1300, 70, "#C8343B", 26) + rect(-940, 60, 90, 420, W.woodD, 20);
    const lamp = rect(820, -40, 30, 420, "#3a3f45", 10) + `<path d="M720 -40 L950 -40 L900 -180 L770 -180Z" fill="${W.gold}"/>` + `<ellipse cx="835" cy="390" rx="90" ry="18" fill="#3a3f45"/>`;
    return makeSet(name, [
      { Z: 1500, html: svgAt(-3000, -2400, 6000, 4100, wall + floor) },
      { Z: 1200, html: svgAt(-1000, 0, 2000, 600, bed) },
      { Z: 900, html: svgAt(600, -300, 500, 800, lamp) },
    ]);
  }

  /* ================= STAGE: the hall seen from the seats ================= */
  const KX = 0, SZ = 1500, WZS = 1820;
  const LTOP = GY - 150;                         // the lectern's top surface (y)
  const AZ = [1310, 1225], AYS = [985, 1066];     // the two foreground rows of audience backs: depth + floor line
  const BSX = (i) => -1260 + i * 210;            // their seat grid
  const NB = 13;
  function stageWall() {
    let s = woodWall(-4400, 4400, -3200, 1600);
    // the sign (set dressing): a dark plate, gold letters, two chains
    s += `<path d="M-430 -720 L-300 -560 M430 -720 L300 -560" stroke="#5E676D" stroke-width="8"/>`;
    s += rect(-560, -560, 1120, 170, W.ink, 26) + rect(-540, -540, 1080, 130, "#1E2226", 18) + txt(0, -450, 62, W.gold, esc(Z.shop.sign), 'textLength="880" lengthAdjust="spacingAndGlyphs"');   // v2: fitted, 100 px padding each side
    // the red velvet drapes (matte) left + right, gold tie-backs
    for (const sd of [-1, 1]) { const x = sd * 980;
      s += `<path d="M${x - 260} -1600 L${x + 260} -1600 L${x + 200 * sd} 300 Q${x} 330 ${x - 200 * sd} 300 Z" fill="${W.velvet}"/>`;
      for (let k = -2; k <= 2; k++) s += `<path d="M${x + k * 90} -1600 Q${x + k * 70 + 20} -400 ${x + k * 60} 300" stroke="${W.velvet2}" stroke-width="22" fill="none"/>`;
      s += rect(x - 160, -120, 320, 34, W.gold, 16); }
    // two framed portraits of haircuts (posters) + wall lamps (matte, unlit)
    for (const x of [-640, 640]) s += rect(x - 120, -980, 240, 300, W.ink, 12) + rect(x - 104, -964, 208, 268, "#F4F1EA", 6) + circ(x, -850, 60, "#E4AE84") + `<path d="M${x - 62} -870 Q${x} -950 ${x + 62} -870 Q${x + 30} -900 ${x} -896 Q${x - 30} -900 ${x - 62} -870Z" fill="#1b1512"/>`;
    return s;
  }
  /* the stage floor (Z SZ): honey planks, the gold lip, the navy riser with footlights, the house carpet below */
  function stageFloor() {
    const D0 = GY - 60, D1 = GY + 200;
    let s = rect(-5000, D0, 10000, D1 - D0, W.deck);
    for (let y = D0 + 44, r = 0; y < D1; y += 44, r++) { s += rect(-5000, y, 10000, 4, W.plank); for (let x = -5000 + (r % 2) * 210; x < 5000; x += 420) s += rect(x, y - 40, 4, 40, W.plank); }
    s += rect(-5000, D0, 10000, 20, "#A06F3E");
    s += rect(-5000, D1, 10000, 18, W.gold) + rect(-5000, D1 + 18, 10000, 30, W.trim);
    const R0 = D1 + 48, R1 = GY + 620;
    s += rect(-5000, R0, 10000, R1 - R0, W.navy) + rect(-5000, R0, 10000, 14, "rgba(0,0,0,.3)");
    for (let x = -4980; x < 5000; x += 420) s += rect(x + 30, R0 + 46, 360, R1 - R0 - 110, W.navy2, 14) + rect(x + 60, R0 + 76, 300, R1 - R0 - 170, "none", 10, `stroke="${W.trim}" stroke-opacity=".55" stroke-width="5"`);
    s += rect(-5000, R1, 10000, 1400, W.carpet) + rect(-5000, R1, 10000, 40, W.carpet2);
    for (let x = -5000; x < 5000; x += 160) s += rect(x, R1 + 120, 80, 1300, "rgba(0,0,0,.05)");
    return s;
  }
  /* the lectern (Z SZ − 10): a slanted top (we see its surface: Kenan's phone + the coffee cup), a wood body, the gold plate */
  function lectern() {
    const x = KX + 20;
    let s = `<path d="M${x - 220} ${LTOP} L${x + 240} ${LTOP} L${x + 210} ${LTOP - 54} L${x - 190} ${LTOP - 54}Z" fill="${W.woodL}"/>`;   // the top surface
    s += `<path d="M${x - 200} ${LTOP} L${x + 220} ${LTOP} L${x + 180} ${GY} L${x - 160} ${GY}Z" fill="${W.wood2}"/>` + rect(x - 228, LTOP - 6, 476, 22, W.woodD, 8) + rect(x - 228, LTOP - 10, 476, 8, W.trim, 4);
    s += rect(x - 150, LTOP + 58, 320, 74, W.gold, 10) + txt(x + 10, LTOP + 107, 32, W.ink, esc(Z.shop.plate), 'textLength="260" lengthAdjust="spacingAndGlyphs"');   // v2: the text inside the plate
    s += rect(x - 150, LTOP + 40, 300, 6, "rgba(0,0,0,.15)") + rect(x - 130, LTOP + 150, 260, 6, "rgba(0,0,0,.15)");
    // the sound block (the gavel lands on it)
    s += `<g id="sblock"><ellipse cx="${x + 220}" cy="${LTOP - 16}" rx="46" ry="13" fill="${W.woodD}"/><ellipse cx="${x + 220}" cy="${LTOP - 22}" rx="46" ry="12" fill="#8A5A30"/></g>`;
    // the coffee cup (left): saucer + cup
    { const cx = x + 220; s += `<g id="cup" opacity="0"><ellipse cx="${cx}" cy="${LTOP - 18}" rx="38" ry="9" fill="#E9E4D8"/>` + rect(cx - 22, LTOP - 66, 44, 46, "#FBF8F0", 10) + `<path d="M${cx - 22} ${LTOP - 56} q-18 2 -16 16 q2 12 16 12" stroke="#FBF8F0" stroke-width="7" fill="none"/>` + rect(cx - 22, LTOP - 66, 44, 8, "#6B4A2C", 4) + `</g>`; }
    // a glass of water (left) so that side is not bare
    s += rect(x - 186, LTOP - 76, 36, 58, "rgba(191,221,232,.75)", 6) + rect(x - 186, LTOP - 50, 36, 32, "rgba(127,196,232,.55)", 4);
    // his phone lying on the slanted top, screen up (dark → lit on the buzz)
    s += `<g id="lphone"><path d="M${x - 90} ${LTOP - 8} L${x + 6} ${LTOP - 8} L${x + 14} ${LTOP - 46} L${x - 74} ${LTOP - 46}Z" fill="#141414"/><path id="lscr" d="M${x - 84} ${LTOP - 12} L${x + 2} ${LTOP - 12} L${x + 9} ${LTOP - 42} L${x - 69} ${LTOP - 42}Z" fill="#2a2f38"/><path id="lban" d="M${x - 77} ${LTOP - 26} L${x + 4} ${LTOP - 26} L${x + 7} ${LTOP - 38} L${x - 71} ${LTOP - 38}Z" fill="#FBF8F0" opacity="0"/></g>`;
    s += `<g id="lvib" opacity="0" stroke="${W.ink}" stroke-width="5" fill="none" stroke-linecap="round"><path d="M${x - 108} ${LTOP - 50} q-12 14 0 28"/><path d="M${x - 124} ${LTOP - 56} q-16 20 0 40"/><path d="M${x + 30} ${LTOP - 50} q12 14 0 28"/><path d="M${x + 46} ${LTOP - 56} q16 20 0 40"/></g>`;
    return s;
  }
  /* the gavel (a prop in front of Kenan; placed at his right hand each frame). Local: the grip at (0,0), the handle along +x */
  const gavel = () => `<g id="gav"><rect x="-12" y="-7" width="104" height="14" rx="7" fill="#7A4A26"/><rect x="74" y="-34" width="40" height="68" rx="12" fill="#6E4425"/><rect x="74" y="-34" width="40" height="12" rx="6" fill="${W.gold}"/><rect x="74" y="22" width="40" height="12" rx="6" fill="${W.gold}"/></g>`;
  /* the tink: a tiny star at the cup, + the slam burst at the sound block */
  const sparks = () => `<g id="slam" opacity="0">${[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI * (0.15 + 0.7 * i / 4); return `<path d="M${f1(40 * Math.cos(a))} ${f1(40 * Math.sin(a))} L${f1(82 * Math.cos(a))} ${f1(82 * Math.sin(a))}" stroke="${W.ink}" stroke-width="8" stroke-linecap="round"/>`; }).join("")}</g>`
    + `<g id="tinkS" opacity="0">${[0, 1, 2].map((i) => { const a = -Math.PI * (0.25 + 0.25 * i); return `<path d="M${f1(26 * Math.cos(a))} ${f1(26 * Math.sin(a))} L${f1(50 * Math.cos(a))} ${f1(50 * Math.sin(a))}" stroke="${W.ink}" stroke-width="6" stroke-linecap="round"/>`; }).join("")}</g>`;
  function stageSet(name) {
    // the audience backs (two rows) + the seat backs in front of each row (the chair backs hide them from the shoulders down)
    const rows = AZ.map((Zr, r) => {
      let ppl = "", seats = "";
      for (let i = 0; i < NB; i++) { const x = BSX(i) + (r ? 105 : 0); ppl += P2.el(`ab${r}_${i}`, audLook(i + r * 17 + 3), x, AYS[r] - (i % 3) * 8, true); }
      for (let i = -1; i < NB + 1; i++) { const x = BSX(i) + (r ? 105 : 0); seats += rect(x - 96, AYS[r] - 250, 192, 420, W.velvet, 40) + rect(x - 96, AYS[r] - 250, 192, 28, "#B03A40", 16) + rect(x - 70, AYS[r] - 222, 140, 380, W.velvet2, 30); }
      return { Zr, ppl, seats };
    });
    const L = [
      { Z: WZS, html: svgAt(-4400, -3200, 8800, 4800, stageWall()) },
      { Z: SZ, html: svgAt(-5000, GY - 80, 10000, 2200, stageFloor()) + P2.el("kenan", LOOK.kenan, KX, GY) },
      { Z: SZ - 10, html: svgAt(-600, 200, 1200, 600, lectern()) },
      { Z: SZ - 14, html: svgAt(-800, 0, 1600, 800, gavel() + sparks()) },
    ];
    rows.forEach((R, r) => { L.push({ Z: R.Zr, html: R.ppl, filter: "brightness(.9)" }); L.push({ Z: R.Zr - 14, html: svgAt(-3000, 0, 6000, 2400, R.seats), filter: "brightness(.9)" }); });
    return makeSet(name, L);
  }

  /* ================= HALL: the reverse angle, four raked rows facing camera ================= */
  const RZ = [1000, 1170, 1340, 1510], RGY = [600, 360, 120, -120];
  const SX = (i, r) => -945 + i * 210 + (r % 2 ? 0 : 0);
  const NS = 10;
  /* the named bidders: [id, row, seat] */
  const NAMED = { mirza: [0, 3], senad: [0, 6], braco: [1, 2], tarik: [1, 6], nana: [2, 3], edin: [2, 6], haris: [3, 5] };
  const SEATOF = {}; for (const [k, [r, i]] of Object.entries(NAMED)) SEATOF[`${r}_${i}`] = k;
  const PERSON = {};   // id → { r, x, gy, Zr, named }
  function hallWall() {
    let s = woodWall(-4400, 4400, -3600, 1200);
    // two tall windows (daylight), a wall clock, the exit door (right) with the IZLAZ sign
    for (const x of [-760, 120]) s += rect(x - 210, -1260, 420, 640, "#F4F1EA", 16) + rect(x - 190, -1240, 380, 600, "#9FD3EE", 10) + rect(x - 8, -1240, 16, 600, "#F4F1EA") + rect(x - 190, -950, 380, 14, "#F4F1EA");
    s += circ(-320, -1000, 80, W.ink) + circ(-320, -1000, 68, "#FBF8F0") + rect(-324, -1050, 8, 52, W.ink, 4) + rect(-324, -1004, 40, 8, W.red, 4);
    s += rect(700, -1000, 420, 760, W.woodD, 12) + rect(720, -980, 180, 720, "#8A5A30", 8) + rect(920, -980, 180, 720, "#8A5A30", 8) + rect(830, -1120, 200, 80, "#2F6B4F", 12) + txt(930, -1064, 44, W.cream, "IZLAZ", 'letter-spacing="1"');
    return s;
  }
  /* one row: the tier floor + chair backs (behind), the people, the seat fronts, front copies, laps + props, the riser face */
  function hallRow(r) {
    const gy = RGY[r], Zr = RZ[r];
    let back = rect(-3000, gy - 40, 6000, 60, "#6E3A34") + rect(-3000, gy - 44, 6000, 8, "rgba(0,0,0,.18)");
    let ppl = "", front = "", fronts = "", laps = "";
    for (let i = -2; i < NS + 2; i++) {
      const x = SX(i, r);
      back += rect(x - 92, gy - 236, 184, 190, W.velvet, 40) + rect(x - 92, gy - 236, 184, 26, "#B03A40", 16) + rect(x - 68, gy - 210, 136, 150, W.velvet2, 28);
      fronts += rect(x - 98, gy - 78, 196, 50, W.velvet, 18) + rect(x - 98, gy - 46, 196, 18, W.velvet2, 8) + rect(x - 104, gy - 120, 18, 92, "#5E3E26", 8) + rect(x + 86, gy - 120, 18, 92, "#5E3E26", 8);
      if (i < 0 || i >= NS) continue;
      if (r === 2 && i === 5) continue;   // v2: the seat in front of Haris is free (no cropped head under his phone in the focus shot)
      const nm = SEATOF[`${r}_${i}`], id = nm || `h${r}_${i}`, Lk = nm ? LOOK[nm] : audLook(i * 4 + r * 11);
      PERSON[id] = { r, x, gy, Zr, named: !!nm, i };
      ppl += P2.el(id, Lk, x, gy);
      front += P2.el(id + "F", Lk, x, gy);
      laps += lap("lap_" + id, Lk, gy);
    }
    const riser = rect(-3000, gy + 12, 6000, 300, r ? "#7A4A3C" : W.carpet) + rect(-3000, gy + 12, 6000, 14, "rgba(0,0,0,.18)") + (r ? rect(-3000, gy + 20, 6000, 8, W.trim) : "");
    return [
      { Z: Zr + 12, html: svgAt(-3000, gy - 260, 6000, 300, back) },
      { Z: Zr, html: ppl },
      { Z: Zr - 6, html: svgAt(-3000, gy - 130, 6000, 140, fronts) },
      { Z: Zr - 8, html: front },
      { Z: Zr - 10, html: svgAt(-3000, gy - 400, 6000, 420, laps + (r === 2 ? pieProp() + bagProp() : "") + (r === 1 ? keysProp() : "")) },
      { Z: Zr - 40, html: svgAt(-3000, gy, 6000, r ? 320 : 1400, r ? riser : rect(-3000, gy + 12, 6000, 1400, W.carpet) + rect(-3000, gy + 12, 6000, 14, "rgba(0,0,0,.18)")) },
    ];
  }
  /* props (world coords set per frame) */
  const pieProp = () => `<g id="pie" opacity="0"><ellipse cx="0" cy="10" rx="74" ry="22" fill="#C9CED3"/><ellipse cx="0" cy="4" rx="64" ry="18" fill="#D9A256"/><path d="M-50 2 Q0 -12 50 2" stroke="#B8813E" stroke-width="5" fill="none"/><path d="M-40 8 Q0 -2 40 8" stroke="#B8813E" stroke-width="4" fill="none"/>
      ${[0, 1, 2].map((k) => `<g id="stm${k}"><circle cx="0" cy="0" r="14" fill="#F4F1EA"/><circle cx="12" cy="-8" r="10" fill="#F4F1EA"/></g>`).join("")}</g>
      <g id="towel" opacity="0"><path d="M-80 -10 Q-40 -34 0 -30 Q40 -34 80 -10 L84 16 Q0 30 -84 16Z" fill="#F4F1EA"/>${[-60, -30, 0, 30, 60].map((x) => rect(x - 6, -30, 12, 50, "#C8343B")).join("")}<path d="M-82 2 Q0 16 82 2" stroke="#C8343B" stroke-width="8" fill="none"/></g>`;
  const bagProp = () => `<g id="bag" opacity="0"><path d="M-22 0 Q0 -40 22 0" stroke="#5E3E26" stroke-width="7" fill="none"/><rect x="-44" y="0" width="88" height="66" rx="16" fill="#7A2E35"/><rect x="-44" y="14" width="88" height="10" fill="rgba(0,0,0,.15)"/><circle cx="0" cy="22" r="6" fill="${W.gold}"/></g>`;
  const keysProp = () => `<g id="keys" opacity="0"><circle cx="0" cy="0" r="14" fill="none" stroke="#C9CED3" stroke-width="5"/>${[[-18, 26, -20], [6, 32, 8], [22, 22, 30]].map(([x, y, a]) => `<g transform="rotate(${a} 0 0)"><rect x="-4" y="12" width="9" height="30" rx="3" fill="#C9CED3"/><rect x="-8" y="36" width="16" height="10" rx="3" fill="#C9CED3"/></g>`).join("")}<rect x="-16" y="-44" width="32" height="40" rx="10" fill="#141414"/><circle cx="0" cy="-30" r="5" fill="#C8343B"/></g>`;
  /* the paddle (in a bidder's right hand, inside the arm group: it turns with the arm). Local: hand at (135, 304) */
  const paddle = (n) => `<g class="pad"><rect x="131" y="300" width="9" height="66" rx="4" fill="#6E4425"/><g transform="rotate(180 135 396)"><circle cx="135" cy="396" r="34" fill="#FBF8F0" stroke="#141414" stroke-width="5"/><text x="135" y="410" font-family="Plus Jakarta Sans" font-weight="800" font-size="36" fill="#141414" text-anchor="middle">${n}</text></g></g>`;
  /* the walker (Haris leaves past the camera, fixing his hair): a separate foreground layer */
  const WKZ = 640, WKY = 900;
  function hallSet(name) {
    let L = [{ Z: 2100, html: svgAt(-4400, -3600, 8800, 4800, hallWall()) }];
    for (let r = 3; r >= 0; r--) L = L.concat(hallRow(r));
    { let s2 = rect(-3000, 660, 6000, 900, W.deck); for (let y = 700, r = 0; y < 1560; y += 46, r++) { s2 += rect(-3000, y, 6000, 4, W.plank); for (let x = -3000 + (r % 2) * 210; x < 3000; x += 420) s2 += rect(x, y - 42, 4, 42, W.plank); }
      s2 += rect(-3000, 640, 6000, 22, W.gold) + rect(-3000, 660, 6000, 14, W.trim) + rect(-3000, 674, 6000, 16, "rgba(0,0,0,.12)");
      L.push({ Z: 800, html: svgAt(-3000, 620, 6000, 1000, s2) }); }
    L.push({ Z: WKZ, html: P2.el("walker", LOOK.haris, 0, WKY), vf: (t) => t >= c.walk - 0.05 && t < c.alone });
    return makeSet(name, L);
  }

  /* ================= build ================= */
  const PADN = {}, PADEL = {};
  function build() {
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    roomSet("room");
    stageSet("stage");
    hallSet("hall");
    // the paddles: every named bidder (not Haris, Tarik = keys) + every 3rd extra
    let n = 12;
    for (const [id, P] of Object.entries(PERSON)) {
      if (id === "haris" || id === "tarik") continue;
      if (!P.named && (P.i + P.r) % 3) continue;
      n = (n * 7 + 5) % 89 + 10; PADN[id] = n;
      PADEL[id] = [id, id + "F"].map((k) => { const a = byId(k).querySelector(".armR"); a.insertAdjacentHTML("beforeend", paddle(n)); return a.querySelector(".pad"); });
    }
    /* v6: frame 0 = hands AND paddles up in the stage shot: every audience back gets a paddle in the right hand (shown only while raised) */
    for (let r = 0; r < 2; r++) for (let i = 0; i < NB; i++) { const e = byId(`ab${r}_${i}`); if (!e) continue; const a = e.querySelector(".armR");
      n = (n * 7 + 5) % 89 + 10; a.insertAdjacentHTML("beforeend", paddle(n)); PADEL[`ab${r}_${i}`] = [a.querySelector(".pad")]; }
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }
  /* v6: no room (the chat hook is cut): the stage from frame 0; the race cross-cuts hall (Haris's phone) ↔ stage (Kenan) */
  const stageAt = (t) => (t < c.bra ? "stage" : t < c.waver ? "hall" : t < c.har ? "stage" : t < c.kIns ? "hall" : t < c.back2 ? "stage" : t < c.buzzCut ? "hall" : t < c.ko ? "stage" : t < c.alone ? "hall" : "stage");

  /* ================= the staging (pure functions of t) ================= */
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* Kenan's right hand + the gavel. θ = armR angle (− = out to his left of frame-right), φ = gavel angle */
  function kenanPose(t) {
    let aR = 0, aL = 0, mood = "grin", look = 0, lookY = 0, head = 1.2 * Math.sin(t * 1.1), bob = 1.5 * Math.sin(t * 1.8 + 3), gphi = -60, sway = 0;
    const slamAt = (t0) => { const u = t - t0; return u < -0.18 ? null : u < 0 ? lerp(-150, -150, 0) - 10 * (u + 0.18) / 0.18 : u < 0.07 ? lerp(-160, -62, eo(u / 0.07)) : u < 0.4 ? -62 : u < 0.7 ? lerp(-62, -140, e3((u - 0.4) / 0.3)) : -140; };
    if (t < c.waver) {
      // a01: up, SLAM on "Subota", then he points the gavel over the hall; the bids: the gavel follows the bidders
      /* v6: frame 0 = the gavel already coming down (lands on c.gavel0), up again, then the a01 slam on "Subota" */
      const s = t < c.gavel1 - 0.18 ? slamAt(c.gavel0) : slamAt(c.gavel1);
      aR = s == null ? -150 + 5 * Math.sin(t * 9) : s; gphi = aR > -80 ? 0 : -40;   // (raised, shaking: about to slam)
      if (t >= c.gavel0 + 0.7 && t < c.gavel1 - 0.18) { aR = -144 + 5 * Math.sin(t * 7); gphi = -38; }
      if (t >= c.gavel1 + 0.7) { aR = -128 + 8 * Math.sin(t * 5); gphi = -30; }
      mood = t < c.gavel1 + 0.2 ? "grin" : "grin"; look = 3 * Math.sin(t * 2);
    } else if (t < c.pita) {
      // the pie: hand on heart, eyes closed, he sways (tempted)
      aR = -128 + 6 * Math.sin(t * 7); gphi = -40; aL = -48; mood = "closed"; sway = 4 * Math.sin((t - c.waver) * 6); head = sway;
    } else if (t < c.buzz) { aR = -152 + 4 * Math.sin(t * 9); gphi = -50; mood = "grin"; look = 2; }
    else if (t < c.alone) {
      // the buzz: his eyes drop to the phone; "Ne mogu prodat": the gavel sinks
      const k = E(c.mstop, c.mstop + 0.9, t);
      aR = lerp(-152, -64, k); gphi = lerp(-50, -12, k);   // v2: the gavel comes down onto the lectern (it no longer hangs off the front)
      mood = "surprised"; lookY = 6; look = -4; head = -3;   // v6: the eyes drop to the buzzing phone (this line was inside the comment in v2–v5)
    } else {
      // alone in the empty hall: the gavel taps the coffee cup on "Svima"
      const u = t - c.tink;
      aR = -66; gphi = u < -0.22 ? -40 : u < 0 ? lerp(-40, -14, ei((u + 0.22) / 0.22)) : u < 0.08 ? lerp(-14, -22, u / 0.08) : lerp(-22, -40, sm(0.3, 0.7, u));
      mood = t < c.tink ? "smirk" : "smile"; look = 3; lookY = 2;
    }
    return { aR, aL, mood, look, lookY, head, bob, gphi, sway };
  }
  function poseStage(t) {
    const K = kenanPose(t);
    P2.pose(byId("kenan"), { x: 0, mood: K.mood, blink: K.mood === "closed" ? 0 : blink(t, 3.3), look: K.look, lookY: K.lookY, armL: K.aL, armR: K.aR, bob: K.bob, head: K.head, lean: K.sway * 0.4 });
    // the gavel at his right hand
    const th = K.aR * Math.PI / 180, px = KX - 80 + 132, py = TOP + 198 - K.bob;
    const hx = px - 106 * Math.sin(th), hy = py + 106 * Math.cos(th);
    setA("gav", "transform", `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(K.gphi)})`);
    const sl0 = [c.gavel0, c.gavel1].find((g) => t >= g && t < g + 0.16), slam = sl0 != null;   // v6: two slams (frame 0 + "Subota")
    setA("slam", "opacity", slam ? 1 : 0);
    if (slam) setA("slam", "transform", `translate(${KX + 240} ${LTOP - 30}) scale(${(0.7 + 0.5 * eo((t - sl0) / 0.16)).toFixed(2)})`);
    const tk = t >= c.tink && t < c.tink + 0.22;
    setA("tinkS", "opacity", tk ? 1 : 0);
    if (tk) setA("tinkS", "transform", `translate(${KX + 240} ${LTOP - 76}) scale(${(0.7 + 0.5 * eo((t - c.tink) / 0.22)).toFixed(2)})`);
    // the phone on the lectern: dark → on the buzz it lights up + vibrates (until he stops staring)
    setA("cup", "opacity", t >= c.alone ? 1 : 0); setA("sblock", "opacity", t >= c.alone ? 0 : 1);
    const lit = t >= c.buzz && t < c.alone;
    setA("lscr", "fill", lit ? "#DCD6C8" : "#2a2f38"); setA("lban", "opacity", lit ? 1 : 0);
    const vib = t >= c.buzz && t < c.buzz + 0.7;
    setA("lvib", "opacity", vib && Math.floor(t * 20) % 2 ? 1 : 0);
    setA("lphone", "transform", vib ? `translate(${f1(3 * Math.sin(t * 90))} 0)` : "translate(0 0)");
    // the audience backs: hands up on the smash; the end: the seats are empty
    for (let r = 0; r < 2; r++) for (let i = 0; i < NB; i++) {
      const e = byId(`ab${r}_${i}`); if (!e) continue;
      const on = t < c.alone;
      /* v6: from FRAME 0 the hall is already bidding: hands + paddles up and waving, bodies bouncing (until the first whip) */
      const up = t < c.bra && hash(i * 3 + r) > 0.22;
      const a = up ? -160 - 14 * Math.sin(t * 8 + i) : 0, rh = up && hash(i) > 0.3;
      P2.pose(e, { on, bob: (up ? 4 * Math.abs(Math.sin(t * 6 + i * 1.3)) : 0) + 1.5 * Math.sin(t * 1.5 + i), head: 2 * Math.sin(t * 0.9 + i * 1.7), armR: rh ? a : 0, armL: up && !rh ? -a : 0 });
      const pd = rh ? "1" : "0"; for (const pe of PADEL[`ab${r}_${i}`] || []) if (pe.__o !== pd) { pe.setAttribute("opacity", pd); pe.__o = pd; }
    }
  }
  /* the hall: who does what when */
  const isNamed = (id) => PERSON[id] && PERSON[id].named;
  function bidderPose(id, t) {
    const P = PERSON[id], h = hash(P.i * 13 + P.r * 7);
    const st = { x: 0, sit: SIT, mood: "smile", blink: blink(t, h * 3), look: 0, head: 1.4 * Math.sin(t * 1.2 + h * 6), bob: 1.2 * Math.sin(t * 1.6 + h * 5), armR: 0, armL: 0, phone: 0, stand: false, on: true };
    const bidding = win(t, c.smash, c.har);   // (v2: during the focus the bidding goes on in sound only: the rows in front stay out of frame)
    // extras: a paddle up now and then during the bidding (a bidding war)
    if (!P.named && PADN[id] && bidding && Math.sin(t * 2.3 + h * 9) > 0.55) { st.armR = -160 + 10 * Math.sin(t * 7 + h); st.mood = "grin"; }
    // reactions: the "uuu" after the kum + after the pie; the laugh at "Pet eura…?"
    if (win(t, c.gasp1, c.gasp1 + 0.8) || win(t, c.gasp2, c.gasp2 + 0.9)) { st.mood = "shock"; st.bob += 4 * E(0, 1, 0); st.head = 3 * Math.sin(t * 3 + h); st.armR = 0; }
    if (win(t, c.laugh, c.laugh + 1.1)) { st.mood = "happy"; st.bob = 5 * Math.abs(Math.sin(t * 12 + h * 4)); st.head = 4 * Math.sin(t * 6 + h); st.armR = 0; }
    // "Ne mogu prodat" → "KO?!": everyone jolts, then turns to the last row
    if (win(t, c.ko, c.toHar)) { st.mood = "shock"; st.bob = 10 * E(c.ko, c.ko + 0.1, t, eo); st.armR = 0; st.look = 0; }
    // v2: the name is on the push → every head turns to the last row at once (v3: on the word "Haris", c.koTurn)
    if (win(t, c.koTurn, c.hall2)) { const dx = PERSON.haris.x - P.x; st.mood = "surprised"; st.look = clamp(dx / 80, -5, 5); st.lookY = -5; st.head = clamp(dx / 60, -6, 6); st.armR = 0; }
    // "Čekaj… može to sam?": every bidder pulls out a phone
    if (t >= c.phones - 0.3 * h + 0.1 && t < DUR) { st.phone = 1; st.armR = 0; st.mood = "smile"; st.head = -2 + Math.sin(t * 2 + h); st.lookY = 4; }
    // the hall empties: everyone stands up and hurries out along the row to the nearer aisle, staggered
    const t0 = c.empty + 0.05 + 0.35 * h;
    if (t >= t0) { const k = clamp((t - t0) / 0.42); st.fly = k; st.stand = true; st.sit = 0; st.bob = 6 * Math.abs(Math.sin(t * 22 + h * 5)); st.head = 0; st.lookY = 0; if (k >= 1) st.on = false; }
    return st;
  }
  function namedPose(id, t, st) {
    // their own bid: the paddle up (Tarik: the keys; Nana: stands, the handbag; Edina: stands, the pie)
    /* v6: Mirza's + Senad's number bids (a02/a03) are cut */
    if (id === "braco" && win(t, c.bra - 0.05, c.tar)) { st.armL = -50; st.armR = -165; st.mood = "grin"; st.bob = 3 * Math.abs(Math.sin(t * 8)); }
    if (id === "tarik" && win(t, c.tar - 0.05, c.nan + 0.2)) { st.armR = -150 + 14 * Math.sin(t * 26); st.mood = "smirk"; }
    if (id === "nana" && win(t, c.nan - 0.05, c.har)) { st.stand = true; st.sit = 0; st.armL = 150 + 6 * Math.sin(t * 7); st.mood = t < c.edi ? "angry" : "flat"; st.bob = t < c.edi ? 2 * Math.abs(Math.sin(t * 7)) : 0; }
    if (id === "edin" && win(t, c.edi - 0.05, c.har)) { st.stand = true; st.sit = 0; st.armL = -46; st.armR = t < c.pie ? 46 : lerp(46, -150, E(c.pie, c.pie + 0.16, t, eo)); st.mood = t < c.pie ? "smile" : "grin"; }
    /* v6 MICRO-GAGS (each push lands with its own gag): Nana taps, then pops up waving the handbag; Braco taps, then the proud fist
       ("Kum ima prednost!"); Edina stands up with the steaming pie held out (until she runs out with everyone) */
    if (id === "nana" && win(t, c.g1, c.g2 + 0.2)) {
      if (t < c.pN + 0.04) { st.phone = 1; st.mood = "smile"; st.lookY = 4; st.head = -2; }
      else { st.phone = 0; st.stand = true; st.sit = 0; st.armR = 0; st.armL = 118 + 16 * Math.sin(t * 16); /* the arm out + up: the bag swings beside her head, never over her face */ st.mood = "happy"; st.bob = 3 * Math.abs(Math.sin(t * 12)); }
    }
    if (id === "braco" && win(t, c.g2, c.g3)) {
      if (t < c.pB + 0.04) { st.phone = 1; st.mood = "smirk"; st.lookY = 4; }
      else { st.phone = 0; st.armL = -50; st.armR = -165 + 5 * Math.sin(t * 10); st.mood = "grin"; st.bob = 3 * Math.abs(Math.sin(t * 9)); }
    }
    if (id === "edin" && t >= c.g3) { st.phone = 0; st.armL = -46; st.armR = 46; st.mood = t < c.pE ? "smile" : "grin";
      if (!st.fly) { st.stand = true; st.sit = 0; st.bob = 2 * Math.abs(Math.sin(t * 10)); } }
    // Haris: the last row; "Pet eura…?" a small hand; laughed at → he looks at his phone
    if (id === "haris") {
      st.mood = t < c.har ? "flat" : "sad";
      if (win(t, c.har, c.laugh)) { st.armR = -110; st.mood = "flat"; }
      if (win(t, c.laugh, c.focus)) { st.mood = "sad"; st.lookY = 3; st.head = -2; }
      // v2: the FOCUS: hunched over his phone, typing in secret, a quick sneaky glance up, then back down (a small smirk)
      if (win(t, c.focus, c.buzzCut)) {   // v6: the focus runs until the buzz cut (the Kenan insert in between is the stage)
        st.phone = 1; st.lean = 7; st.head = -5 + 1.2 * Math.sin(t * 9); st.lookY = 6; st.mood = "flat"; st.bob = 1.2 * Math.abs(Math.sin(t * 14));
        if (win(t, c.glance, c.glance + 0.34)) { st.lookY = -3; st.look = 4 * Math.sin((t - c.glance) * 12); st.head = -1; st.mood = "surprised"; }
        if (t > c.glance + 0.34) st.mood = "smirk";
      }
      if (win(t, c.buzzCut, c.ko)) { st.phone = 0; st.mood = "smirk"; st.lookY = 0; }
      if (win(t, c.ko, c.hall2)) { st.phone = 0; st.mood = t < c.toHar ? "surprised" : "smirk"; st.look = 0; st.lookY = 0; st.armR = 0; st.bob = 1.2 * Math.sin(t * 1.6); }
      if (win(t, c.toHar, c.hall2)) { st.armL = 70; st.armR = -70; }   // the shrug
      if (t >= c.hall2) { st.phone = 0; st.mood = "happy"; }
      if (t >= c.walk) st.on = false;
    }
    if (win(t, c.ko, c.toHar) && id !== "haris") { st.mood = id === "braco" ? "angry" : "shock"; }
    return st;
  }
  function poseHall(t) {
    for (const [id, P] of Object.entries(PERSON)) {
      let st = bidderPose(id, t);
      if (P.named) st = namedPose(id, t, st);
      const front = st.on && (st.stand || (st.armR || 0) < -70 || (st.armL || 0) > 70 || (st.armL || 0) < -70);   // v2: a raised arm is drawn in front of the row
      const pose = { x: st.fly ? (P.x < 0 ? -1 : 1) * 1500 * st.fly * st.fly : 0, y: 0, sit: st.sit, mood: st.mood, blink: st.blink, look: st.look, lookY: st.lookY || 0, head: st.head, bob: st.bob, armL: st.armL, armR: st.armR, phone: st.phone, lean: st.lean || 0 };
      P2.pose(byId(id), { ...pose, on: st.on && !front });
      P2.pose(byId(id + "F"), { ...pose, on: st.on && front });
      setLap("lap_" + id, st.on && !st.stand, P.x);   // (a sitter with a raised arm keeps the lap in front of the seat)
      if (PADEL[id]) { const up = (st.armR || 0) < -70 && t < c.har ? "1" : "0";   /* v6: paddles only in the bidding (no paddle in Braco's gag fist) */ for (const e of PADEL[id]) if (e.__o !== up) { e.setAttribute("opacity", up); e.__o = up; } }   // the paddle only while the hand is up (hanging down it peeked under the seat)
    }
    // Tarik's keys (jingling in his raised right hand)
    const ky = win(t, c.tar - 0.05, c.nan + 0.2);
    setA("keys", "opacity", ky ? 1 : 0);
    if (ky) { const P = PERSON.tarik, th = (-150 + 14 * Math.sin(t * 26)) * Math.PI / 180, hx = P.x - 80 + 132 - 106 * Math.sin(th), hy = P.gy - 432 + SIT + 198 + 106 * Math.cos(th);
      setA("keys", "transform", `translate(${f1(hx)} ${f1(hy - 10)}) rotate(${f1(180 + 25 * Math.sin(t * 30))}) scale(1.7)`); }
    // Nana's handbag (hangs from her raised left hand)
    const bgG = win(t, c.pN + 0.04, c.g2 + 0.2), bg = win(t, c.nan - 0.05, c.har) || bgG;   // v6: + her gag (the handbag waved)
    setA("bag", "opacity", bg ? 1 : 0);
    if (bg) { const P = PERSON.nana, a = bgG ? 118 + 16 * Math.sin(t * 16) : 150 + 6 * Math.sin(t * 7), th = a * Math.PI / 180, bb = bgG ? 3 * Math.abs(Math.sin(t * 12)) : t < c.edi ? 2 * Math.abs(Math.sin(t * 7)) : 0;
      const hx = P.x - 80 + 28 - 106 * Math.sin(th), hy = P.gy - 432 - bb + 198 + 106 * Math.cos(th);
      setA("bag", "transform", `translate(${f1(hx)} ${f1(hy + 6)}) rotate(${f1(6 * Math.sin(t * 7))} 0 0) scale(1.6)`); }
    // Edina's pie (held at her chest) + the tea towel (lifted off on "pitu") + the steam
    /* v6: her gag: the pie again (towel off, steam), at her chest; it goes with her when she runs out (her fly offset) */
    const stE = t >= c.g3 ? namedPose("edin", t, bidderPose("edin", t)) : null, peG = !!(stE && stE.on && stE.stand);
    const pe = win(t, c.edi - 0.05, c.har) || peG;
    setA("pie", "opacity", pe ? 1 : 0); setA("towel", "opacity", pe && !peG ? 1 : 0);
    if (pe) {
      const P = PERSON.edin, px = P.x + (peG && stE.fly ? (P.x < 0 ? -1 : 1) * 1500 * stE.fly * stE.fly : 0), py = P.gy - 432 + 262 - (peG ? stE.bob || 0 : 0);
      setA("pie", "transform", `translate(${f1(px)} ${f1(py)})`);
      const k = E(c.pie, c.pie + 0.16, t, eo), th = lerp(46, -150, k) * Math.PI / 180, hx = P.x - 80 + 132 - 106 * Math.sin(th), hy = P.gy - 432 + 198 + 106 * Math.cos(th);
      setA("towel", "transform", t < c.pie ? `translate(${f1(px)} ${f1(py - 8)})` : `translate(${f1(hx)} ${f1(hy + 20)}) rotate(${f1(lerp(0, 160, k))})`);
      [0, 1, 2].forEach((i) => { const u = (((t - c.pie) * 1.2 + i / 3) % 1 + 1) % 1, on = t >= c.pie || peG; setA(`stm${i}`, "opacity", on ? (1 - u).toFixed(2) : 0);
        setA(`stm${i}`, "transform", `translate(${f1((i - 1) * 30 + 10 * Math.sin(u * 6 + i))} ${f1(-20 - 120 * u)}) scale(${(0.6 + 0.8 * u).toFixed(2)})`); });
    }
    // the walker: Haris crosses in front of the camera (left → right), one hand fixing his hair
    if (t >= c.walk - 0.05 && t < c.alone) {
      const u = clamp((t - c.walk) / 0.75), x = lerp(-760, 820, u);
      P2.pose(byId("walker"), { x, mood: "happy", blink: 0, look: 4, legL: 24 * Math.sin(t * 22), legR: -24 * Math.sin(t * 22), bob: 4 * Math.abs(Math.sin(t * 22)), armL: -168 + 10 * Math.sin(t * 28), armR: 16 * Math.sin(t * 22), head: 4 });
    }
  }
  function poseRoom() {}

  /* ================= the camera ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.3) return C0; const j = 1 - (t - t0) / 0.3; return Object.assign({}, C0, { y: C0.y + 8 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.45 * a * j * Math.sin((t - t0) * 50) }); };
  const whip = (A, B, t, t0, d = 0.2) => mixC(A, B, E(t0, t0 + d, t, e3));
  const whipIn = (C0, t, t0, dir = 1, dist = 900) => { const k = clamp((t - t0) / 0.18); return k >= 1 ? C0 : Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); };
  /* a close on a bidder (seated head at screen y ≈ 820; standing a bit higher) */
  const bid = (id, dz = 625, dy = 0, dx = 0) => { const P = PERSON[id]; return cam(P.x + dx, P.gy - 168 + dy, P.Zr - dz); };
  function shot(t, st) {
    if (st === "room") return drift(mixC(cam(0, 120, 380), cam(30, 110, 520), sm(0, c.smash, t)), t, 0.4);
    if (st === "stage") {
      const WIDE = cam(0, 345, 560), CLOSE = cam(0, 360, 920);
      let C0;
      /* v6: frame 0 = a wide on the bidding hall (paddles up), creeping in; the push onto Kenan on "Počinjemo" */
      if (t < c.bra) { C0 = mixC(cam(0, 352, 500), WIDE, sm(0, c.gavel1 + 0.3, t)); C0 = mixC(C0, mixC(cam(0, 350, 700), CLOSE, sm(c.push1 + 0.4, c.bra, t)), E(c.push1, c.push1 + 0.5, t)); }
      else if (t < c.har) C0 = whipIn(mixC(cam(-20, 380, 880), cam(-30, 390, 1000), sm(c.waver, c.har, t)), t, c.waver, 1, 900);   // the pie: Kenan wavers
      /* v6 THE RACE: the Kenan insert ("Pita jednom…", the gavel up), then after the buzz cut: the push onto the buzzing lectern phone */
      else if (t < c.back2) C0 = whipIn(mixC(cam(0, 350, 820), cam(0, 362, 930), sm(c.kIns, c.back2, t)), t, c.kIns, -1, 700);
      else if (t < c.ko) C0 = mixC(cam(-20, 380, 960), mixC(cam(-50, 400, 1040), cam(-60, 410, 1090), sm(c.mstop, c.ko, t)), E(c.buzzCut, c.buzzCut + 0.32, t, eo));
      else { C0 = mixC(cam(30, 360, 560), cam(40, 352, 720), sm(c.alone, c.endCard, t)); C0 = whipIn(C0, t, c.alone, 1, 800); }
      C0 = jolt(C0, t, c.gavel0, 0.9);
      C0 = jolt(C0, t, c.gavel1, 1.2);
      C0 = jolt(C0, t, c.buzzCut, 0.5);
      C0 = jolt(C0, t, c.tink, 0.25);
      return drift(C0, t, 0.45);
    }
    /* the hall */
    const WIDEH = cam(0, 230, -120);
    let C0;
    if (t < c.waver) {
      if (t < c.tar) C0 = whipIn(mixC(bid("braco", 640), cam(PERSON.braco.x, PERSON.braco.gy - 150, PERSON.braco.Zr - 900), sm(c.gasp1, c.tar, t)), t, c.bra, 1, 600);   // v6: straight to the kum; the "uuu": a pull back
      else if (t < c.nan) C0 = whip(cam(PERSON.braco.x, PERSON.braco.gy - 150, PERSON.braco.Zr - 900), bid("tarik", 620), t, c.tar);
      else if (t < c.edi) C0 = whip(bid("tarik", 620), mixC(bid("nana", 680, -60), bid("nana", 620, -60), sm(c.nan + 0.2, c.edi, t)), t, c.nan);
      else C0 = whip(bid("nana", 620, -60), mixC(bid("edin", 680, -60), bid("edin", 560, -50), sm(c.edi + 0.2, c.waver, t)), t, c.edi);
    } else if (t < c.buzzCut) {   // v6: the laugh + the focus (the Kenan insert in between is the stage)
      C0 = whipIn(mixC(bid("haris", 720, -10), bid("haris", 640, 0), sm(c.har, c.laugh, t)), t, c.har, -1, 900);
      C0 = mixC(C0, mixC(cam(-40, 140, -60), cam(-30, 150, 40), sm(c.laugh, c.focus, t)), E(c.laugh - 0.1, c.laugh + 0.3, t, eo));   // the hall laughs: pull back wide
      // v2: the FOCUS: push in on Haris (the crowd dims around him: #focusDim); behind his phone the push keeps creeping
      if (t >= c.focus) C0 = whipIn(mixC(bid("haris", 470, -55), bid("haris", 380, -60), E(c.focus, c.buzzCut, t, eo)), t, c.focus, 1, 500);   // a cut in + a steady push
    } else {
      if (t < c.toHar) C0 = whipIn(mixC(cam(0, 220, -60), cam(0, 210, 60), sm(c.ko, c.toHar, t)), t, c.ko, 1, 900);
      else if (t < c.hall2) C0 = whip(cam(0, 210, 60), mixC(bid("haris", 680), bid("haris", 600, 10), sm(c.toHar + 0.2, c.hall2, t)), t, c.toHar, 0.24);   // v2: no second app flow
      else if (t < c.g1) C0 = whip(bid("haris", 600, 10), mixC(WIDEH, cam(0, 230, 0), sm(c.hall2, c.g1, t)), t, c.hall2, 0.26);
      /* v6 MICRO-GAGS: whip to each booker as their push lands (Nana → Braco → Edina), then wide for the dash */
      else if (t < c.g2) C0 = whip(cam(0, 230, 0), mixC(bid("nana", 640, -20), bid("nana", 590, -20), sm(c.g1, c.g2, t)), t, c.g1, 0.18);
      else if (t < c.g3) C0 = whip(bid("nana", 590, -20), mixC(bid("braco", 700, 60), bid("braco", 640, 60), sm(c.g2, c.g3, t)), t, c.g2, 0.18);   // framed high: bubble above, banners below
      else if (t < c.g4) C0 = whip(bid("braco", 640, 60), mixC(bid("edin", 720, 70), bid("edin", 660, 70), sm(c.g3, c.g4, t)), t, c.g3, 0.18);   // framed high: the pie clears the banners
      else C0 = whip(bid("edin", 660, 70), mixC(cam(0, 230, 0), cam(0, 200, -160), E(c.g4, c.alone, t)), t, c.g4, 0.22);
    }
    C0 = jolt(C0, t, c.ko, 0.8);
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
      if (s.name === "stage") poseStage(t); else if (s.name === "hall") poseHall(t); else poseRoom(t);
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

  /* ================= the SPEECH BUBBLES (kviz v8/v9 rules: centred at x 540, fixed per line, the tail turns to the speaker; every
     chunk capped at the line's end). Haris's a12 is said behind his held phone → a fixed bubble near the top, no tail. (v5: a15 cut; the end card asks on its own.) */
  const WHO = {}; for (const v of Z.vo) WHO[v.id] = v.who === "kenanS" ? "kenan" : v.who;
  const DISP = (w) => w.replace(/Čeir/g, "Chair");
  const OVR = {};
  const NOBUB = { n01: 1, n02: 1 };   // v6: the narrator is off-screen (the headline says it)   // v2: the narrator is off-screen (v5: a15 cut)
  const CH_MAX = 30, LN_MAX = 17;
  function wrap2(ws, force) {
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
  const BEND = { a13: c.g1 - 0.02, a14: c.endCard - 0.02 };   // v6: Braco's "može to sam?" leaves as the camera whips to Nana   // v5: a15 cut → "Prodano. Svima." still leaves just before the end card (= v4: a15 start − 0.07)
  const BUBS = [];
  { const ids = Z.vo.map((v) => v.id);
    ids.forEach((id, j) => { if (NOBUB[id]) return;
      const ch = chunksOf(id), nextS = j + 1 < ids.length ? LS(ids[j + 1]) - 0.07 : DUR, end = BEND[id] ?? Math.min(LE(id) + 0.3, nextS);
      ch.forEach((q, i) => { const A = (i ? q.t : Math.min(q.t, LS(id))) - 0.05, Bx = Math.min(end, i + 1 < ch.length ? ch[i + 1].t - 0.05 : end);
        if (Bx > A) BUBS.push({ id, who: WHO[id], a: A, b: Bx, a0: LS(id) - 0.05, lines: q.lines, lines2: q.lines2 }); });
    }); }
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
  function bubPath(L, T, R, Bm, side, tx, ty) {
    const r = 30, hw = 22, P = (x, y) => `${f1(x)} ${f1(y)}`;
    const top = `M${P(L + r, T)} H${f1(R - r)} Q${P(R, T)} ${P(R, T + r)}`;
    if (side === "b") { const bx = clamp(tx, L + r + hw + 6, R - r - hw - 6);
      return `${top} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(T + r)} Q${P(L, T)} ${P(L + r, T)}Z`; }
    return `${top} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(T + r)} Q${P(L, T)} ${P(L + r, T)}Z`;
  }
  /* the head top of a speaker in the current set (world) */
  function headAt(who, t, st) {
    if (st === "stage") return who === "kenan" ? { Zl: SZ, x: KX, y: TOP + 18 } : null;
    if (st !== "hall" || !PERSON[who]) return null;
    const P = PERSON[who];
    let stb = bidderPose(who, t); stb = namedPose(who, t, stb);
    if (!stb.on) return null;
    return { Zl: stb.stand ? P.Zr - 8 : P.Zr, x: P.x, y: P.gy - 432 + 18 + stb.sit - (stb.bob || 0) };
  }
  const PHONE_UP = (t) => (t >= c.phIn && t < c.kIns) || (t >= c.back2 && t < c.buzzCut) || (t >= c.lockIn && t < c.lockOut);   // v6: the race cross-cut, no stack
  const headOf = (who, t, st, C0) => {
    const at = headAt(who, t, st);
    if (!at) return null;
    if (PHONE_UP(t)) return null;
    const [hx, hy, k] = projP(at.Zl, at.x, at.y, C0), [, hc] = projP(at.Zl, at.x, at.y + 100, C0);
    if (hx < 60 || hx > 1020 || hc < 120 || hc > 1750) return null;
    return { hx, hy, k };
  };
  const LAY = {};
  const H_OF = (n) => n * BLH + 2 * BPY - 6, TOPMIN = 220, GAP = 26, RADIO_BOT = 520;
  /* v6: Kenan's "pita dvaput…" plays over Haris's phone: a fixed bubble above the phone, no tail (he is off-screen) */
  const radio = (B, t) => (B.who === "haris" || B.id === "a09") && PHONE_UP(t);
  function layoutBuild() {
    for (const B of BUBS) {
      for (let t = B.a; t < B.b; t += 1 / 30) {
        const st = stageAt(t), C0 = shot(t, st);
        if (radio(B, t)) continue;
        const h = headOf(B.who, t, st, C0); if (!h) continue;
        const key = B.id + st, L = LAY[key] || (LAY[key] = { bot: 1e9, two: false });
        L.bot = Math.min(L.bot, h.hy - GAP);
        if (B.lines.length > 1) L.two = true;
      }
    }
    for (const L of Object.values(LAY)) {
      L.one = L.two && L.bot - H_OF(2) < TOPMIN;
      L.bot = Math.max(L.bot, TOPMIN + H_OF(L.one || !L.two ? 1 : 2));
    }
  }
  const bubLast = ["", ""];
  function bubbleAt(t, st, C0) {
    const on = BUBS.filter((q) => t >= q.a && t < q.b).map((q) => {
      if (radio(q, t)) return { q, radio: true };
      const h = headOf(q.who, t, st, C0); return h && LAY[q.id + st] ? { q, ...h, lay: LAY[q.id + st] } : null; }).filter(Boolean).slice(0, 2);
    for (let n = 0; n < 2; n++) {
      const g = byId(`bubG${n}`); if (!g) return;
      const o = on[n];
      if (!o) { if (bubLast[n] !== "off") { g.setAttribute("opacity", 0); bubLast[n] = "off"; } continue; }
      const B = o.q;
      let lines, w, Bm, d, tx, ty;
      if (o.radio) {
        lines = B.lines; w = B.w; Bm = RADIO_BOT;
        const W2 = w + 2 * BPX, H = H_OF(lines.length), T2 = Bm - H, L2 = 540 - W2 / 2, R2 = 540 + W2 / 2;
        const off = B.who !== "haris";   // v6: Kenan off-screen → no tail
        d = bubPath(L2, T2, R2, Bm, off ? "n" : "b", 540, Bm + 34); tx = 540; ty = off ? Bm : Bm + 34;   // the tail points down at the phone (he is behind it)
      } else {
        const { hx, hy, lay } = o;
        lines = lay.one ? [B.lines.join(" ")] : B.lines; w = lay.one ? B.w1 : B.w;
        const W2 = w + 2 * BPX, H = H_OF(lines.length);
        Bm = lay.bot; const T2 = Bm - H, L2 = 540 - W2 / 2, R2 = 540 + W2 / 2;
        const bx = clamp(hx, L2 + 30 + 28, R2 - 30 - 28), dx = hx - bx, dy = Math.max(20, hy - 6 - Bm), len = Math.hypot(dx, dy), m = Math.min(1, 70 / len);
        tx = bx + dx * m; ty = Bm + dy * m;
        d = bubPath(L2, T2, R2, Bm, "b", tx, ty);
      }
      const H = H_OF(lines.length), T2 = Bm - H;
      const sc = backOut(clamp((t - B.a0) / 0.12));
      const key = d + sc.toFixed(3) + lines.join("|") + (o.radio ? "r" : "");
      if (key === bubLast[n]) continue; bubLast[n] = key;
      byId(`bubP${n}`).setAttribute("d", d);
      lines.concat(["", ""]).slice(0, 2).forEach((ln, i) => { const e = byId(`bubT${n}${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(T2 + BPY + BF * 0.86 + i * BLH)); });
      const ox = tx, oy = ty;
      g.setAttribute("transform", `translate(${f1(ox)} ${f1(oy)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-ox)} ${f1(-oy)})`);
      g.setAttribute("opacity", 1);
    }
  }

  /* ================= the portraits for the app + the chats (the drawn people, flat) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 225" width="360" height="450"><rect x="-10" y="10" width="180" height="225" fill="${bg}"/><circle cx="80" cy="100" r="140" fill="#DCE8E0"/>${P2.svg("pt" + look.hair, look)}</svg>`);
  const LEJLA = { shirt: "#C8343B", top: "coat", acc2: "#F4F1EA", hair: "lady", hairC: "#4a2c1a", skin: S.a, browC: "#4a2c1a" };
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { const L = img.dataset.p === "lejla" ? LEJLA : LOOK[img.dataset.p] || LOOK.kenan; img.src = portraitURL(L, "#E9E2D2"); });
    bubbleBuild();
    layoutBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, PERSON };
  build();
})();
