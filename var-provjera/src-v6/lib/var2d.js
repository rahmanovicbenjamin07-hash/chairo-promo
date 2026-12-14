/* lib/var2d.js: "VAR provjera" v1, the drawn 2.5D world (the kviz / ja-sam-prvi engine: flat matte layers at depths, one
   multiplane camera, the people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets:
     SHOP   Kenan's barbershop: the red barber chair, the mirror, the wall clock, the waiting bench (Braco, a whistle round his neck),
            the commentator's glass booth over the door ("UŽIVO"), a checker floor
     STOP   a tram stop, Friday 14:02: Mirza + Senad on one bench, strangers, both on their phones; a tram slides by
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
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const S = P2.SKIN;

  /* ================= drawing helpers (ref px) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* ================= the cast ================= */
  const GY = 600, TOP = GY - 432, SIT = 70;
  const MX0 = -62, SX0 = 62, KX0 = 400, KZ = 1040, BENCHX = -640, B2X = 130, B2Z = 960;
  const BOOTHX = 560, BOOTHY = -60, WZ = 1500;   // the commentator: feet line inside the booth (the booth hides him from the chest down)
  const CLX = -360, CLY = -560, CLR = 112;       // the wall clock
  const LOOK = {
    /* Kenan: the barber, a fresh fade, a short beard, a black tee under a charcoal apron */
    kenan: { shirt: "#1E2226", top: "tee", acc2: "#3a3f45", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", apron: "#3A3F45", skin: S.b, pants: "#2B2B33", browC: "#1b1512" },
    mirza: { shirt: "#3F6FB0", top: "puffer", hair: "curly", hairC: "#2a1d15", skin: S.b, pants: "#2B3A55" },
    senad: { shirt: "#7A2E35", top: "coat", acc2: "#E9E4D8", hair: "short", hairC: "#4a3020", beard: true, beardC: "#4a3020", skin: S.a, pants: "#3a3f4a", browC: "#4a3020" },
    /* Braco: the loud one (red beanie, the moustache, the green puffer) = the amateur referee */
    braco: { shirt: "#2F6B4F", top: "puffer", beanie: "#C8343B", hair: "buzz", hairC: "#2a1d15", stache: "#2a1d15", skin: S.c, pants: "#3a3f4a", scarf: "#E7C266", browC: "#2a1d15" },
    kom: { shirt: "#2C3D66", top: "suit", acc2: "#F4F1EA", hair: "side", hairC: "#6b4a2c", skin: S.a, pants: "#2B2B33", browC: "#6b4a2c" },
  };

  /* ================= layer + set machinery ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div");
    el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) {
      const d = document.createElement("div");
      d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z, vf: ly.vf });
      if (ly.filter) d.style.filter = ly.filter;
      el.appendChild(d);
    }
    host().appendChild(el);
    SETS[name] = { name, el, L, vis: null };
    return SETS[name];
  }

  /* ================= SHOP ================= */
  const SC = { wall: "#E9D8B4", wain: "#2E5B52", wainL: "#3A6E63", trim: "#C99A44", gold: "#E7C266", cream: "#F2EFE6", red: "#C8343B", ink: "#141414", wood: "#7A5234", woodD: "#5E3E26" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, SC.wall);
    // a soft vertical stripe wallpaper
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3200, "rgba(255,255,255,.18)");
    // the wainscot (dark green panels) + the gold rail
    s += rect(-4200, 60, 8400, 1400, SC.wain) + rect(-4200, 46, 8400, 22, SC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 110, 252, 420, SC.wainL, 10);
    // the sign over the mirror
    s += rect(-420, -1010, 840, 150, SC.ink, 22) + txt(0, -905, 92, SC.gold, esc(Z.shop.sign), 'letter-spacing="-2"');
    // the mirror (gold frame, pale glass, two sheen stripes) + the shelf with bottles under it
    s += rect(-330, -820, 660, 760, SC.trim, 40) + rect(-306, -796, 612, 712, "#BFD6DA", 28);
    s += `<path d="M-180 -796 L-60 -796 L-280 -84 L-306 -84 L-306 -380Z" fill="rgba(255,255,255,.35)"/><path d="M40 -796 L90 -796 L-120 -84 L-170 -84Z" fill="rgba(255,255,255,.25)"/>`;
    s += rect(-380, -40, 760, 26, SC.woodD, 8);
    [[-320, "#2E7A78", 90], [-250, "#C8343B", 70], [-190, "#E7C266", 110], [150, "#5B7BC0", 80], [210, "#2E7A78", 100], [280, "#C99A44", 76]].forEach(([x, col, h]) => { s += rect(x, -40 - h, 44, h, col, 10) + rect(x + 12, -52 - h, 20, 14, SC.ink, 4); });
    // the barber pole (left)
    s += rect(-760, -720, 90, 520, "#F4F1EA", 44) + rect(-772, -740, 114, 40, SC.trim, 18) + rect(-772, -220, 114, 40, SC.trim, 18);
    for (let i = 0; i < 6; i++) s += `<path d="M-760 ${-700 + i * 90} l90 -60 v34 l-90 60z" fill="${SC.red}"/>`;
    // the wall clock (the hands are posed per frame)
    s += circ(CLX, CLY, CLR + 16, SC.ink) + circ(CLX, CLY, CLR, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += rect(CLX + 92 * Math.sin(a) - 5, CLY - 92 * Math.cos(a) - 12, 10, 24, SC.ink, 4, `transform="rotate(${i * 30} ${f1(CLX + 92 * Math.sin(a))} ${f1(CLY - 92 * Math.cos(a))})"`); }
    s += `<g id="clkH"><rect x="${CLX - 8}" y="${CLY - 60}" width="16" height="68" rx="8" fill="${SC.ink}"/></g><g id="clkM"><rect x="${CLX - 5}" y="${CLY - 92}" width="10" height="100" rx="5" fill="${SC.red}"/></g>` + circ(CLX, CLY, 12, SC.ink);
    // the door (right), under the booth
    s += rect(BOOTHX - 190, 0, 380, 700, SC.woodD, 12) + rect(BOOTHX - 160, 30, 320, 300, "#BFDDE8", 10) + rect(BOOTHX - 160, 360, 320, 300, SC.wood, 10) + circ(BOOTHX + 128, 350, 14, SC.gold);
    // a framed price list (left of the mirror)
    s += rect(-1240, -760, 300, 420, SC.ink, 16) + rect(-1218, -738, 256, 376, "#F4F1EA", 10) + txt(-1090, -680, 40, SC.ink, "CIJENE", 'letter-spacing="-1"');
    [["Šišanje", "10 €"], ["Fade", "12 €"], ["Brada", "5 €"]].forEach(([a, b], i) => { s += `<text x="-1200" y="${-610 + i * 70}" font-family="Plus Jakarta Sans" font-weight="700" font-size="34" fill="${SC.ink}">${esc(a)}</text><text x="-980" y="${-610 + i * 70}" font-family="Plus Jakarta Sans" font-weight="800" font-size="34" fill="${SC.ink}" text-anchor="end">${esc(b)}</text>`; });
    return s;
  }
  /* the commentator's booth: a dark wood box with a big glass window, "UŽIVO" on top (the light on), the desk mic */
  function boothBack() {
    const x = BOOTHX;
    return rect(x - 230, -640, 460, 620, SC.woodD, 18) + rect(x - 200, -600, 400, 340, "#26324F", 12);
  }
  function boothFront() {
    const x = BOOTHX;
    let s = rect(x - 230, -262, 460, 240, SC.wood, 14) + rect(x - 230, -262, 460, 16, SC.trim, 6) + rect(x - 200, -200, 400, 150, SC.woodD, 12);
    s += `<g id="mic">${rect(x + 70, -330, 14, 70, "#2a2a2a", 6)}${circ(x + 77, -338, 16, "#5E676D")}</g>`;
    // the glass: a light tint + two sheen stripes OVER him
    s += rect(x - 200, -600, 400, 340, "rgba(191,221,232,.16)", 12) + `<path d="M${x - 120} -600 L${x - 70} -600 L${x - 180} -262 L${x - 200} -262 L${x - 200} -360Z" fill="rgba(255,255,255,.22)"/>`;
    s += rect(x - 210, -608, 420, 12, SC.wood, 6) + rect(x - 210, -270, 420, 12, SC.wood, 6);
    // the UŽIVO sign
    s += `<g id="live">${rect(x - 120, -720, 240, 70, "#7A1E24", 14)}<rect id="liveOn" x="${x - 120}" y="-720" width="240" height="70" rx="14" fill="${SC.red}"/>${txt(x, -670, 44, SC.cream, esc(Z.shop.live), 'letter-spacing="1"')}</g>`;
    return s;
  }
  /* the headset over the commentator's head (follows his bob; comes off on "ni mene") */
  function headset() {
    const x = BOOTHX, hy = BOOTHY - 432 + 106;
    return `<g id="hset"><path d="M${x - 64} ${hy} Q${x - 66} ${hy - 96} ${x} ${hy - 98} Q${x + 66} ${hy - 96} ${x + 64} ${hy}" fill="none" stroke="#1b1b1b" stroke-width="12" stroke-linecap="round"/>${rect(x - 82, hy - 22, 26, 48, "#1b1b1b", 10)}${rect(x + 56, hy - 22, 26, 48, "#1b1b1b", 10)}<path d="M${x + 70} ${hy + 20} Q${x + 60} ${hy + 64} ${x + 22} ${hy + 40}" fill="none" stroke="#1b1b1b" stroke-width="6" stroke-linecap="round"/>${circ(x + 20, hy + 40, 9, "#3a3f45")}</g>`;
  }
  /* the checker floor (Z 1080): black + cream tiles in perspective toward a vanishing point over the chair */
  function checker() {
    const y0 = GY - 110, y1 = GY + 1100, vx = 0, vy = -400;
    let s = rect(-4000, y0, 8000, y1 - y0, "#2B2B33");
    const rows = []; for (let r = 0, y = y0, h = 26; y < y1; r++) { rows.push([y, y + h]); y += h; h *= 1.22; }
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GY + 400 - vy);
    rows.forEach(([ya, yb], r) => { for (let i = -30; i < 30; i++) { if ((i + r) % 2) continue; const xa = i * 130, xb = (i + 1) * 130;
      s += `<path d="M${f1(X(xa, ya))} ${f1(ya)} L${f1(X(xb, ya))} ${f1(ya)} L${f1(X(xb, yb))} ${f1(yb)} L${f1(X(xa, yb))} ${f1(yb)}Z" fill="#EFE7D6"/>`; } });
    s += rect(-4000, y0, 8000, 18, "rgba(0,0,0,.25)");
    return s;
  }
  /* the barber chair: the back + headrest behind the sitters (Z 1012); armrests, the seat front, the chrome pedestal in front (Z 992) */
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31", CHROME = "#C9CED3", CHROME2 = "#8E979D";
  function chairBack() {
    let s = rect(-80, 250, 160, 64, LEATHER, 28) + rect(-20, 310, 40, 40, CHROME2, 6);   // the headrest + its post
    s += rect(-176, 340, 352, 210, LEATHER, 44) + rect(-146, 362, 292, 166, LEATH2, 32);
    for (const [x, y] of [[-90, 400], [0, 400], [90, 400], [-45, 470], [45, 470]]) s += circ(x, y, 7, "#7E2027");
    return s;
  }
  function chairFront() {
    let s = rect(-190, 524, 380, 50, LEATHER, 22) + rect(-190, 556, 380, 18, LEATH2, 8);   // the seat front (at the sitters' hips)
    s += rect(-222, 452, 46, 104, LEATHER, 18) + rect(176, 452, 46, 104, LEATHER, 18) + rect(-228, 442, 58, 20, CHROME, 10) + rect(170, 442, 58, 20, CHROME, 10);   // armrests
    s += rect(-30, 574, 60, 26, CHROME, 8) + `<ellipse cx="0" cy="612" rx="160" ry="24" fill="${CHROME2}"/><ellipse cx="0" cy="604" rx="160" ry="20" fill="${CHROME}"/>`;
    return s;
  }
  /* the waiting bench (left): back (Z 1012), the seat front (Z 992) hides the legs of whoever sits */
  const benchBack = () => rect(BENCHX - 300, 430, 600, 110, SC.wood, 18) + rect(BENCHX - 280, 448, 560, 20, "rgba(255,255,255,.12)", 10);
  const benchFront = () => rect(BENCHX - 320, 528, 640, 46, SC.wood, 16) + rect(BENCHX - 320, 560, 640, 14, SC.woodD, 6) + rect(BENCHX - 300, 574, 30, 34, SC.woodD, 6) + rect(BENCHX + 270, 574, 30, 34, SC.woodD, 6);
  /* the cape over the client in the calm ending */
  const cape = () => `<g id="cape" opacity="0"><path d="M-40 ${TOP + SIT + 180} Q-150 ${TOP + SIT + 260} -150 ${TOP + SIT + 300} L150 ${TOP + SIT + 300} Q150 ${TOP + SIT + 260} 40 ${TOP + SIT + 180} Q0 ${TOP + SIT + 196} -40 ${TOP + SIT + 180}Z" fill="#F4F1EA"/><path d="M-38 ${TOP + SIT + 182} Q0 ${TOP + SIT + 200} 38 ${TOP + SIT + 182}" stroke="#DCD6C8" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  /* the props, posed per frame: the crash burst + stars, the sweat, the whistle, the VAR box, the red card, the scissors */
  const STARC = 5;
  const starPath = (r1, r2) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; d += `${i ? "L" : "M"}${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))}`; } return d + "Z"; };
  function props() {
    let s = `<g id="burst" opacity="0"><path d="${starPath(150, 80)}" fill="#FBF8F0" stroke="${SC.ink}" stroke-width="9" stroke-linejoin="round"/><path d="${starPath(96, 52)}" fill="${SC.gold}"/></g>`;
    for (let i = 0; i < STARC; i++) s += `<path id="st${i}" d="${starPath(24, 11)}" fill="${SC.gold}" stroke="${SC.ink}" stroke-width="4" opacity="0"/>`;
    for (const k of ["L", "R"]) s += `<g id="spd${k}" opacity="0">${[0, 1, 2].map((i) => `<rect x="${k === "L" ? -170 + i * 40 : 0}" y="${-80 + i * 80}" width="${170 - i * 40}" height="20" rx="10" fill="#FBF8F0" stroke="#141414" stroke-width="5"/>`).join("")}</g>`;
    s += `<g id="sweat" opacity="0">${[0, 1].map((i) => `<path id="sw${i}" d="M0 -18 Q12 0 0 10 Q-12 0 0 -18Z" fill="#7FC4E8" stroke="#2a6f96" stroke-width="3"/>`).join("")}</g>`;
    s += `<g id="whis" opacity="0"><rect x="-26" y="-11" width="44" height="22" rx="10" fill="${CHROME}" stroke="#5E676D" stroke-width="3"/><rect x="14" y="-8" width="20" height="10" rx="3" fill="${CHROME2}"/><circle cx="-6" cy="0" r="5" fill="#5E676D"/></g>`;
    s += `<rect id="varbox" x="0" y="0" width="1" height="1" rx="18" fill="none" stroke="#FBF8F0" stroke-width="14" stroke-linejoin="round" opacity="0"/>`;
    s += `<g id="rcard" opacity="0"><rect x="-44" y="-62" width="88" height="124" rx="10" fill="${SC.red}" stroke="${SC.ink}" stroke-width="6"/><rect x="-30" y="-48" width="22" height="96" rx="6" fill="rgba(255,255,255,.18)"/></g>`;
    s += `<g id="scis2" opacity="0"><path d="M0 0 L56 -7 L56 3 Z" fill="${CHROME}"/><path d="M0 0 L56 7 L56 -3 Z" fill="${CHROME2}"/><circle cx="-14" cy="5" r="10" fill="none" stroke="${SC.ink}" stroke-width="6"/><circle cx="-14" cy="-5" r="10" fill="none" stroke="${SC.ink}" stroke-width="6"/></g>`;
    return s;
  }
  /* v6: the seated legs. P2's "sit" only lowers the upper body, so behind a seat front a sitter looked cut in half at the
     waist. A lap = the knees over the seat edge + the shins and shoes hanging in front of it, drawn on a layer in front of the
     seat fronts (Z 988) and moved under whoever sits. Local (0,0) = the figure's centre x, layer y. */
  const lap = (id, L) => { const pc = L.pants || "#1F2B48", b = L.boot || "#1c1c1c";
    let g = "";
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6;
      g += rect(x0, 512, 30, 84, pc, 12) + `<ellipse cx="${x0 + 15}" cy="${520}" rx="17" ry="12" fill="${pc}"/><ellipse cx="${x0 + 13}" cy="${516}" rx="9" ry="5" fill="rgba(255,255,255,.14)"/>`
        + `<ellipse cx="${x0 + 15 + sx * 4}" cy="598" rx="21" ry="10" fill="${b}"/>`; }
    return `<g id="${id}" opacity="0">${g}</g>`; };
  /* v6: pose a figure that has a front copy: the back one sits in the seat, the front one stands/dives in front of it */
  const poseFig = (id, st, front) => { const on = st.on !== false; P2.pose(byId(id), { ...st, on: on && !front }); P2.pose(byId(id + "F"), { ...st, on: on && front }); };
  const setLap = (id, on, x) => { setA(id, "opacity", on ? 1 : 0); if (on) setA(id, "transform", `translate(${f1(x)} 0)`); };
  /* Braco's whistle on a cord (always round his neck), drawn into his own figure's SVG after build */
  function shopSet(name) {
    const kom = P2.el("kom", LOOK.kom, BOOTHX, BOOTHY);
    const figs = P2.el("braco", LOOK.braco, BENCHX, GY) + P2.el("mirza", LOOK.mirza, MX0, GY) + P2.el("senad", LOOK.senad, SX0, GY);
    return makeSet(name, [
      { Z: WZ, html: svgAt(-4200, -3000, 8400, 4400, shopWall() + boothBack()) + kom + svgAt(-4200, -3000, 8400, 4400, boothFront() + headset()) },
      { Z: 1080, html: svgAt(-4000, GY - 110, 8000, 1300, checker()) },
      { Z: KZ, html: P2.el("kenan", LOOK.kenan, KX0, GY) },
      { Z: 1012, html: svgAt(-1200, 100, 2000, 400, chairBack() + benchBack()) },
      { Z: 1000, html: figs },
      { Z: 992, html: svgAt(-1200, 100, 2000, 600, chairFront() + benchFront()) },
      { Z: 990, html: P2.el("bracoF", LOOK.braco, BENCHX, GY) + P2.el("mirzaF", LOOK.mirza, MX0, GY) + P2.el("senadF", LOOK.senad, SX0, GY) },   // v6: whoever stands or dives is IN FRONT of the furniture
      { Z: 988, html: svgAt(-1200, 100, 2000, 600, lap("lapM", LOOK.mirza) + lap("lapS", LOOK.senad) + lap("lapB", LOOK.braco) + cape() + props()) },   // v6: laps; the cape over the knees; props on top
      { Z: B2Z, html: P2.el("braco2", LOOK.braco, B2X, GY) + svgAt(-600, 0, 1200, 700, `<g id="rcard2" opacity="0"><rect x="-44" y="-62" width="88" height="124" rx="10" fill="${SC.red}" stroke="${SC.ink}" stroke-width="6"/><rect x="-30" y="-48" width="22" height="96" rx="6" fill="rgba(255,255,255,.18)"/></g>`) },
      { Z: 760, html: svgAt(500, -200, 900, 1300, plant(860)) },
    ]);
  }
  /* a foreground plant (right edge) for depth */
  const plant = (x) => { let s = rect(x - 90, 640, 180, 200, "#C9952E", 20) + rect(x - 100, 630, 200, 30, "#B07F22", 12);
    [[-70, -200, -30], [0, -300, 0], [60, -230, 25], [-110, -110, -50], [110, -130, 45]].forEach(([dx, dy, r]) => { s += `<ellipse cx="${x + dx}" cy="${640 + dy / 2}" rx="34" ry="${f1(-dy / 2)}" fill="#3F8A5A" transform="rotate(${r} ${x + dx * 0.3} 640)"/>`; });
    return s; };

  /* ================= STOP (Friday 14:02): a tram stop, one bench, two strangers ================= */
  const SMX = -110, SSX = 110;
  function stopSet(name) {
    let sky = rect(-6000, -5000, 12000, 7000, "#9FD3EE");
    for (let i = 0; i < 18; i++) { const x = -5600 + i * 640, h = 1300 + ((i * 37) % 5) * 280, cl = ["#E0A08C", "#BFD8C8", "#EBCB98", "#D6B3C9", "#C4DAE5", "#E7D7B2"][i % 6];
      sky += rect(x, 500 - h, 600, h + 900, cl) + rect(x + 490, 500 - h, 110, h + 900, "rgba(0,0,0,.06)") + rect(x - 10, 500 - h - 24, 620, 30, "rgba(0,0,0,.12)", 6);
      for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) { const wy = 560 - h + r * 210; if (wy > 300) continue; sky += rect(x + 60 + k * 180, wy, 110, 140, "#F4F1EA", 8) + rect(x + 70 + k * 180, wy + 10, 90, 120, "#8DB7CC", 6); } }
    let road = rect(-6000, 380, 12000, 1400, "#6B7280") + rect(-6000, 380, 12000, 30, "#545A66");
    for (let x = -6000; x < 6000; x += 300) road += rect(x, 620, 160, 18, "#F2EFE6", 6);
    road += rect(-6000, 520, 12000, 12, "#8E979D") + rect(-6000, 700, 12000, 12, "#8E979D");   // the rails
    const tram = `<g id="tram">${rect(0, -40, 1500, 560, "#D9433A", 50)}${rect(0, 350, 1500, 90, "#F2EFE6", 0)}${rect(0, 440, 1500, 80, "#B8333B", 0)}${[0, 1, 2, 3, 4, 5].map((k) => rect(60 + k * 240, 40, 190, 230, "#BFDDE8", 16)).join("")}${rect(120, -110, 1260, 70, "#3a3f4a", 10)}${circ(240, 540, 56, "#2B2B33")}${circ(1260, 540, 56, "#2B2B33")}${txt(1390, 150, 110, "#FBF8F0", "3")}</g>`;
    // the shelter: a back glass panel, a roof, a timetable, the station sign
    let shel = rect(-560, -60, 1120, 470, "rgba(191,221,232,.55)", 10) + rect(-580, -90, 1160, 40, "#3a3f4a", 10) + rect(-580, -60, 24, 470, "#5E676D") + rect(556, -60, 24, 470, "#5E676D");
    shel += rect(260, 20, 220, 300, "#F4F1EA", 8) + [0, 1, 2, 3, 4, 5].map((k) => rect(280, 50 + k * 42, k % 2 ? 140 : 180, 14, "#C9C2B4", 6)).join("") + rect(-500, -200, 340, 100, "#2C3D66", 12) + txt(-330, -132, 54, "#FBF8F0", "STANICA", 'letter-spacing="1"');
    const bench = rect(-330, 380, 660, 160, "#5E676D", 14) + rect(-310, 400, 620, 20, "rgba(255,255,255,.14)", 8);
    const benchF = rect(-350, 528, 700, 46, "#8E979D", 14) + rect(-330, 574, 30, 34, "#5E676D", 6) + rect(300, 574, 30, 34, "#5E676D", 6);
    // the foreground pole with the digital clock (14:02)
    const board = rect(-150, -50, 12, 60, "#3a3f4a") + rect(138, -50, 12, 60, "#3a3f4a") + rect(-190, 0, 380, 150, "#141414", 18) + rect(-176, 14, 352, 122, "#20242C", 12) + `<text x="0" y="112" font-family="Plus Jakarta Sans" font-weight="800" font-size="104" fill="#E7C266" text-anchor="middle" letter-spacing="-2">${esc(Z.stopClock)}</text>`;
    const pole = rect(-560, -700, 46, 1900, "#3a3f4a", 12) + rect(-640, -520, 206, 206, "#2C3D66", 30) + txt(-537, -385, 120, "#FBF8F0", "3");
    const people = P2.el("mirzaS", LOOK.mirza, SMX, GY) + P2.el("senadS", LOOK.senad, SSX, GY);
    return makeSet(name, [
      { Z: 2600, html: svgAt(-6000, -5000, 12000, 7000, sky) },
      { Z: 1900, html: svgAt(-6000, 300, 12000, 1600, road) + svgAt(-3000, -300, 6000, 1000, tram) },
      { Z: 1060, html: svgAt(-600, -220, 1200, 900, rect(-3000, 360, 6000, 900, "#C9C2B4") + rect(-3000, 360, 6000, 16, "#A9A294") + shel + board) },
      { Z: 1012, html: svgAt(-400, 200, 800, 300, bench) },
      { Z: 1000, html: people },
      { Z: 992, html: svgAt(-400, 380, 800, 300, benchF) },
      { Z: 988, html: svgAt(-400, 380, 800, 300, lap("lapMs", LOOK.mirza) + lap("lapSs", LOOK.senad)) },
      { Z: 720, html: svgAt(-800, -800, 400, 2100, pole) },
    ]);
  }

  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;

  /* ================= build ================= */
  function build() {
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet("shop");
    stopSet("stop");
    // Braco's whistle on a red cord round his neck (both Braco figures)
    for (const id of ["braco", "bracoF", "braco2"]) { const up = byId(id).querySelector(".upper"); up.insertAdjacentHTML("beforeend", `<g class="cord"><path d="M56 186 Q80 236 104 186" fill="none" stroke="${SC.red}" stroke-width="5"/><rect x="70" y="226" width="26" height="14" rx="6" fill="${CHROME}" stroke="#5E676D" stroke-width="2.5"/></g>`); }
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }
  const stageAt = (t) => (t >= c.stop && t < c.lockIn ? "stop" : "shop");

  /* ================= the staging (pure functions of t) ================= */
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const calm = (t) => t >= c.calm;
  /* Mirza + Senad: the dive from both sides (frame 0: already in the air), the crash on c.bang, then squeezed on ONE chair */
  function diver(side, t) {
    const x0 = side * 240, x1 = side * 62, p = clamp(t / c.bang), q = Math.pow(p, 1.6);
    if (t < c.bang) return { x: lerp(x0, x1, q), lift: lerp(150, 30, q * q), lean: side * -26, sit: lerp(10, 40, q), run: 1 };   // v2: clearly airborne on frame 0
    const k = E(c.bang, c.bang + 0.16, t, eo);
    return { x: x1 + side * 14 * (1 - k), lift: 0, lean: side * -8 * (1 - k), sit: lerp(40, SIT, k), run: 0 };
  }
  const bracoStand = (t) => t >= c.whistle - 0.05 && t < c.grab;
  /* the bubble anchor (world): where each speaker's head top is now */
  function headAt(who, t, st) {
    if (st === "stop") return null;
    if (who === "kom") return { Zl: WZ, x: BOOTHX, y: BOOTHY - 432 + 18 };
    if (who === "kenan") return { Zl: KZ, x: KX0 + kenDX(t), y: TOP + 18 };
    if (who === "braco") return t >= c.grab && t < c.calm ? { Zl: B2Z, x: B2X, y: TOP + 18 } : { Zl: 1000, x: BENCHX + (calm(t) ? -130 : 0), y: TOP + 18 + (bracoStand(t) ? 0 : SIT) };
    if (who === "mirza") { const d = diver(-1, t); return { Zl: 1000, x: calm(t) ? 0 : d.x, y: TOP + 18 + (calm(t) ? SIT : d.sit) }; }
    if (who === "senad") { const d = diver(1, t); return { Zl: 1000, x: calm(t) ? BENCHX + 130 : d.x, y: TOP + 18 + (calm(t) ? SIT : d.sit) }; }
    return null;
  }
  const kenDX = (t) => (calm(t) ? -205 : 0);
  function poseShop(set, t) {
    const live = t < c.niMene + 0.1;
    setA("liveOn", "opacity", live ? (Math.floor(t / 0.5) % 2 ? 1 : 0.8) : 0);
    /* the wall clock: 17:00; it spins back to 14:02 on the rewind; 14:02 on Friday (Kenan's lock screen); 17:01 in the calm */
    let hA = 150, mA = 0;
    if (t >= c.spin && t < c.stop) { const k = E(c.spin, c.stop, t, (x) => x * x); mA = -360 * 6 * k + lerp(0, 12, k); hA = lerp(150, 61, k); }
    else if (t >= c.lockIn && t < c.calm) { hA = 61; mA = 12; }
    else if (calm(t)) { hA = 150.5; mA = 6; }
    setA("clkH", "transform", `rotate(${f1(hA)} ${CLX} ${CLY})`); setA("clkM", "transform", `rotate(${f1(mA)} ${CLX} ${CLY})`);
    /* the dive + the crash */
    const ph = (t2) => Math.sin(t2 * 26);
    for (const [id, side] of [["mirza", -1], ["senad", 1]]) {
      const d = diver(side, t);
      let st;
      if (!calm(t)) {
        const shoving = t >= c.shove && t < c.mir + 0.2;
        const hot = t >= c.bang && t < c.whistle;           // they glare at each other
        const myLine = id === "mirza" ? t >= c.mir && t < c.sen + 0.1 : t >= c.sen && t < c.ken;
        const phone = myLine;
        const shock = t >= c.card && t < c.clock;
        st = { x: d.x - side * 62, y: -d.lift, sit: d.sit, lean: d.lean + (shoving ? side * 5 * ph(t + (side > 0 ? 0.6 : 0)) : 0) + (myLine ? -side * 3 : 0),
          legL: d.run ? 26 * Math.sin(t * 30) : 0, legR: d.run ? -26 * Math.sin(t * 30) : 0, armL: d.run ? (side < 0 ? -60 : 70) : 0, armR: d.run ? (side < 0 ? -70 : 60) : 0,
          mood: shock ? "shock" : t < c.bang ? "grin" : myLine || shoving ? "angry" : hot ? "angry" : "flat", phone: phone ? 1 : 0, blink: blink(t, side > 0 ? 1.3 : 0.4),
          look: t < c.bang ? side * -4 : shock ? 3 : myLine ? 0 : side * -4, head: shoving ? side * 3 * ph(t) : 0, bob: 0 };
      } else if (id === "mirza") {
        st = { x: 62, sit: SIT, mood: "happy", blink: blink(t, 0.4), look: 0, head: 1.2 * Math.sin(t * 1.3) };
      } else {
        st = { x: BENCHX + 130 - SX0, sit: SIT, mood: "smile", phone: 1, blink: blink(t, 1.3), look: -2, head: 1 * Math.sin(t * 1.1 + 1) };
      }
      const diving = !calm(t) && t < c.bang;
      poseFig(id, st, diving);
      setLap(id === "mirza" ? "lapM" : "lapS", !diving, (id === "mirza" ? MX0 : SX0) + st.x);   // v6
    }
    setA("cape", "opacity", calm(t) ? 1 : 0);
    for (const [k, side] of [["L", -1], ["R", 1]]) { const d = diver(side, t), on = t < c.bang; setA(`spd${k}`, "opacity", on ? 1 : 0);
      if (on) setA(`spd${k}`, "transform", `translate(${f1(d.x + side * 72)} ${f1(TOP + 230 - d.lift)})`); }
    /* the burst + the stars over their heads */
    const bk = clamp((t - c.bang) / 0.16);
    setA("burst", "opacity", t >= c.bang && t < c.bang + 0.2 ? 1 : 0);
    setA("burst", "transform", `translate(0 ${TOP + 10}) scale(${(0.6 + 0.6 * eo(bk)).toFixed(3)}) rotate(${f1(12 * bk)})`);
    for (let i = 0; i < STARC; i++) {
      const on = t >= c.bang + 0.05 && t < c.mir - 0.1, a = (t - c.bang) * 5 + i * 2 * Math.PI / STARC;
      setA(`st${i}`, "opacity", on ? 1 : 0);
      if (on) setA(`st${i}`, "transform", `translate(${f1(150 * Math.cos(a))} ${f1(TOP + 40 + 34 * Math.sin(a))}) rotate(${f1(a * 40)})`);
    }
    /* Kenan */
    {
      const shock = t >= c.card && t < c.clock, nerv = t >= c.ken && t < c.whistle, reach = t >= c.grab && t < c.sadje + 0.6;
      const mood = shock ? "shock" : calm(t) ? "happy" : nerv ? "grin" : reach ? "angry" : t >= c.bang && t < c.ken ? "surprised" : t >= c.chatIn ? "sad" : "smile";
      const cut = calm(t);
      P2.pose(byId("kenan"), { x: kenDX(t), mood, blink: blink(t, 3.3), look: reach ? -5 : nerv ? 0 : cut ? -4 : -3, armL: reach ? 72 : nerv ? 36 : cut ? 128 + 6 * Math.sin(t * 9) : 0, armR: nerv ? -36 - 150 * sm(c.ken + 0.35, c.ken + 0.6, t) * (1 - sm(c.whistle - 0.3, c.whistle - 0.1, t)) + 6 * Math.sin(t * 22) * sm(c.ken + 0.55, c.ken + 0.7, t) : 0,   // v5: scratches his head (awkward)
        bob: nerv ? 2 * Math.sin(t * 14) : 1.5 * Math.sin(t * 1.8 + 3), head: shock ? -4 : 1.2 * Math.sin(t * 1.1), boil: shock ? sm(c.kenRed - 0.2, c.kenRed + 0.3, t) : 0, tt: t });
      // the sweat (l05) + the scissors (the calm ending)
      const sw = t >= c.sweat && t < c.whistle;
      setA("sweat", "opacity", sw ? 1 : 0);
      if (sw) [0, 1].forEach((i) => { const u = ((t - c.sweat) * 1.1 + i * 0.5) % 1; setA(`sw${i}`, "transform", `translate(${f1(KX0 + (i ? 70 : -66))} ${f1(TOP + 70 + 90 * u)}) scale(${(1 - 0.3 * u).toFixed(2)})`); });
      setA("scis2", "opacity", cut ? 1 : 0);
      if (cut) { const a = (128 + 6 * Math.sin(t * 9)) * Math.PI / 180, hx = KX0 + kenDX(t) - 80 + 28 - 106 * Math.sin(a), hy = TOP + 198 + 106 * Math.cos(a);
        setA("scis2", "transform", `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(160 + 6 * Math.sin(t * 18))})`); }
    }
    /* Braco: on the bench (the whistle cord), stands up, blows, "VAR!" + the box; then (braco2) holds the phone, the verdict, the card */
    {
      const b1 = !(t >= c.grab && t < c.calm);
      const stand = bracoStand(t);
      const boxing = t >= c.box - 0.1 && t < c.boxEnd + 0.2;
      const bk = E(c.box, c.boxEnd, t, (x) => x);
      poseFig("braco", { on: b1, x: calm(t) ? -130 : 0, sit: stand ? lerp(SIT, 0, E(c.whistle - 0.05, c.whistle + 0.15, t, eo)) : SIT,
        mood: calm(t) ? "bored" : t >= c.var - 0.05 && t < c.box + 0.3 ? "angry" : stand ? "flat" : t >= c.bang ? "grin" : "smile", blink: blink(t, 1.1),
        look: calm(t) ? 2 : stand ? 0 : 5, armL: boxing ? lerp(-35, 55, bk) : 0, armR: boxing ? lerp(35, -55, bk) : 0,
        bob: stand ? 3 * Math.abs(Math.sin(t * 10)) : 1.5 * Math.sin(t * 2.6 + 1), head: calm(t) ? -3 : 0 }, stand);
      setLap("lapB", b1 && !(stand && t >= c.whistle - 0.05), BENCHX + (calm(t) ? -130 : 0));   // v6: his shins until he stands up
      // the whistle at his mouth (the blow) + the box drawn in the air (top → around)
      const blow = (t >= c.whistle && t < c.var - 0.02), blow2 = t >= c.var2 + 0.2 && t < c.var2 + 0.75;   // v3: + a half-hearted one on the bench
      setA("whis", "opacity", blow || blow2 ? 1 : 0);
      if (blow) setA("whis", "transform", `translate(${BENCHX + 22} ${TOP + 142}) rotate(-8)`);
      if (blow2) setA("whis", "transform", `translate(${BENCHX - 108} ${TOP + SIT + 142}) rotate(-14)`);
      const bw = 330, bh = 210, bx = BENCHX - bw / 2, by = TOP + 120;
      setA("varbox", "opacity", t >= c.box && t < c.grab ? 1 : 0);
      if (t >= c.box && t < c.grab) { const per = 2 * (bw + bh); setA("varbox", "x", bx); setA("varbox", "y", by); setA("varbox", "width", bw); setA("varbox", "height", bh);
        setA("varbox", "stroke-dasharray", `${f1(per * bk)} ${per}`); setA("varbox", "stroke-dashoffset", f1(-bw / 2)); }
      // braco2: next to Kenan, holding Kenan's phone; the verdict; the red card up
      const b2 = t >= c.grab && t < c.calm;
      const cardUp = t >= c.card && t < c.clock;
      const ca = cardUp ? lerp(-20, -165, E(c.card, c.card + 0.1, t, eo)) : 0;
      P2.pose(byId("braco2"), { on: b2, mood: t >= c.verdict && t < c.card ? "flat" : cardUp ? "angry" : t >= c.sadje ? "smirk" : "grin", blink: blink(t, 2.1),
        look: t >= c.verdict ? 0 : 4, phone: b2 && t < c.card ? 1 : 0, armR: ca, bob: 1.2 * Math.sin(t * 2.2), head: t >= c.verdict && t < c.card ? 0 : 1.5 * Math.sin(t * 1.4) });
      setA("rcard2", "opacity", cardUp ? 1 : 0);
      if (cardUp) { const a = ca * Math.PI / 180, hx = B2X - 80 + 132 - 106 * Math.sin(a), hy = TOP + 198 + 106 * Math.cos(a);
        setA("rcard2", "transform", `translate(${f1(hx)} ${f1(hy - 64)}) rotate(${f1(8 + 3 * Math.sin(t * 12))})`); }
    }
    /* the commentator: bouncing in his booth; "Crveni karton!" both arms up; "ni mene": the headset off, the light off */
    {
      const loud = (t >= LS("l01") && t < LE("l01") + 0.4) || (t >= c.kom && t < LE("l11")) || (t >= LS("l09") && t < LE("l09"));
      const off = t >= c.booth;   // v3: already sad when the camera lands on him
      const bob = loud ? 7 * Math.abs(Math.sin(t * 11)) : 1.5 * Math.sin(t * 2);
      P2.pose(byId("kom"), { mood: off ? "sad" : t >= c.kom && t < LE("l11") ? "shock" : loud ? "grin" : "smile", blink: blink(t, 0.8), look: off ? 0 : -4,
        armL: t >= c.kom && t < LE("l11") ? 150 : 0, armR: t >= c.kom && t < LE("l11") ? -150 : 0, bob, head: off ? -6 : loud ? 3 * Math.sin(t * 9) : 0 });
      const ho = E(c.niMene, c.niMene + 0.35, t, e3);
      setA("hset", "transform", `translate(${f1(60 * ho)} ${f1(-bob - 160 * ho)}) rotate(${f1(-30 * ho)} ${BOOTHX} ${BOOTHY - 400})`);
      setA("hset", "opacity", (1 - clamp((t - c.niMene - 0.25) / 0.15)).toFixed(2));
    }
  }
  function poseStop(set, t) {
    const u = (t - c.stop) / Math.max(1, c.lockIn - c.stop);
    setA("tram", "transform", `translate(${f1(2600 - 5400 * u)} 0)`);
    const mDone = t >= c.done, sDone = t >= c.sDone;
    P2.pose(byId("mirzaS"), { sit: SIT, phone: 1, mood: mDone ? "happy" : "smile", blink: blink(t, 0.4), look: mDone ? 4 : 0, head: mDone ? 4 : -2, bob: 1.2 * Math.sin(t * 1.5) });
    setLap("lapMs", true, SMX); setLap("lapSs", true, SSX);   // v6
    P2.pose(byId("senadS"), { sit: SIT, phone: 1, mood: sDone ? "happy" : "flat", blink: blink(t, 1.6), look: sDone ? -4 : 0, head: sDone ? -4 : 2, bob: 1.2 * Math.sin(t * 1.3 + 1) });
  }

  /* ================= the camera ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.3) return C0; const j = 1 - (t - t0) / 0.3; return Object.assign({}, C0, { y: C0.y + 8 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.45 * a * j * Math.sin((t - t0) * 50) }); };
  const WHIP = 0.2;
  const whip = (A, B, t, t0, d = WHIP) => mixC(A, B, E(t0, t0 + d, t, e3));
  const whipIn = (C0, t, t0, dir = 1, dist = 900) => { const k = clamp((t - t0) / 0.16); return k >= 1 ? C0 : Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); };
  const whipOut = (C0, t, t1, dir = 1, dist = 900) => { const k = clamp((t - (t1 - 0.16)) / 0.16); return k <= 0 ? C0 : Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); };
  const SH = {
    hook: cam(0, 300, 380), hook2: cam(0, 318, 430), two: cam(0, 380, 470), two2: cam(0, 384, 520),
    mir: cam(MX0 - 26, 372, 640, 0, -3), sen: cam(SX0 + 26, 372, 640, 0, 3), ken: cam(KX0 - 10, 330, 560),   // v3: mir/sen tighter + opposite tilts
    braco: cam(BENCHX + 10, 350, 470), grab: cam(250, 360, 420), sadje: cam(B2X + 10, 330, 600),
    verdict: cam(B2X, 320, 660), card: cam(230, 300, 420), kom: cam(BOOTHX, -330, 1040), kenC: cam(KX0 - 30, 320, 600),
    salon: cam(60, 320, 120), clock: cam(CLX, CLY, 1190),
    calm: cam(110, 400, 420), calm2: cam(BENCHX + 10, 400, 430), boothW: cam(BOOTHX - 30, -250, 960), cta: cam(-60, 330, 120),
  };
  function shot(t, st) {
    if (st === "stop") {
      const B0 = cam(0, 80, 640), W = cam(0, 380, 340), Mz = cam(SMX, 380, 470), Sz = cam(SSX, 380, 470);
      let C0;
      if (t < c.phIn) C0 = mixC(B0, W, E(c.stop + 0.25, c.phIn, t));
      else if (t < c.toSen) C0 = mixC(W, Mz, E(c.phIn - 0.1, c.phIn + 0.4, t));
      else C0 = whip(Mz, Sz, t, c.toSen - 0.05, 0.24);
      return drift(C0, t, 0.4);
    }
    let C0;
    if (t < c.bang) C0 = mixC(SH.hook, SH.hook2, E(0, c.bang, t, (x) => x * x));
    else if (t < c.mir) C0 = mixC(SH.hook2, mixC(SH.two, SH.two2, sm(c.shove, c.mir, t)), E(c.bang + 0.1, c.bang + 0.5, t));
    else if (t < c.sen) C0 = whip(SH.two2, SH.mir, t, c.mir);
    else if (t < c.ken) C0 = whip(SH.mir, SH.sen, t, c.sen);
    else if (t < c.whistle) C0 = whip(SH.sen, mixC(SH.ken, cam(KX0 - 10, 270, 690), sm(c.ken + 0.2, c.whistle, t)), t, c.ken);
    else if (t < c.grab) C0 = whip(cam(KX0 - 10, 296, 590), mixC(SH.braco, cam(BENCHX + 10, 300, 470), sm(c.var, c.grab, t)), t, c.whistle - 0.1, 0.24);
    else if (t < c.sadje) C0 = whip(cam(BENCHX + 10, 300, 470), SH.grab, t, c.grab, 0.24);
    else if (t < c.verdict) C0 = mixC(SH.grab, SH.sadje, E(c.sadje, c.chatIn + 0.3, t));
    else if (t < c.card) { C0 = mixC(SH.verdict, cam(B2X, 296, 690), sm(c.verdict, c.faul, t)); C0 = mixC(C0, cam(B2X, 286, 740), E(c.faul, c.faul + 0.12, t, eo)); }   // v2: a punch-in on "Faul"
    else if (t < c.kom) C0 = whip(cam(B2X, 286, 740), SH.card, t, c.card, 0.22);
    else if (t < c.kenRed) C0 = whip(SH.card, SH.kom, t, c.kom);
    else if (t < c.clock) C0 = whip(SH.kom, mixC(SH.kenC, SH.salon, E(LE("l11") - 0.9, c.clock, t)), t, c.kenRed);
    else if (t < c.stop) C0 = whipOut(mixC(SH.salon, SH.clock, E(c.clock, c.spin + 0.1, t)), t, c.stop, 1, 700);
    else if (t < c.calm) C0 = mixC(SH.kenC, cam(KX0 - 30, 300, 600), sm(c.lockIn, c.calm, t));   // behind Kenan's lock screen (blurred)
    else if (t < c.var2) C0 = whip(cam(KX0, 300, 600), SH.calm, t, c.calm, 0.26);
    else if (t < c.booth) C0 = whip(SH.calm, SH.calm2, t, c.var2, 0.26);
    else if (t < c.cta) C0 = whip(SH.calm2, mixC(SH.boothW, cam(BOOTHX - 30, -260, 1000), sm(c.booth + 0.2, c.cta, t)), t, c.booth, 0.24);
    else C0 = whip(SH.boothW, SH.cta, t, c.cta, 0.3);
    C0 = jolt(C0, t, c.bang, 1.1);
    C0 = jolt(C0, t, c.card, 0.6);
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
      if (s.name === "shop") poseShop(s, t); else poseStop(s, t);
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

  /* ================= the SPEECH BUBBLES (the kviz v8 rules: centred at x 540, fixed per line, the tail turns to the speaker) =================
     The commentator speaks from his booth: when the booth is out of frame his bubble sits at a fixed spot near the top with a small
     round MIC badge instead of a tail ("on air"). l01/l02 = the frame-0 headline carries them (no bubble). */
  const WHO = {}; for (const v of Z.vo) WHO[v.id] = !v.who ? "kom" : v.who === "bracoS" ? "braco" : v.who;
  const DISP = (w) => w.replace(/Čeir/g, "Chair");
  const OVR = {};
  const NOBUB = { l01: 1 };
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
  const BEND = { l10: c.bubEnd10, l17: c.endCard };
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
    const mic = `<g id="bubMic" opacity="0"><circle r="38" fill="#C8343B" stroke="#141414" stroke-width="6"/><rect x="-10" y="-22" width="20" height="30" rx="10" fill="#FBF8F0"/><path d="M-16 0 Q-16 18 0 18 Q16 18 16 0 M0 18 V26" fill="none" stroke="#FBF8F0" stroke-width="5" stroke-linecap="round"/></g>`;
    h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">`
      + [0, 1].map((n) => `<g id="bubG${n}" opacity="0"><path id="bubP${n}" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${n}${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + (n === 0 ? mic : "") + `</g>`).join("") + `</svg>`;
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
    return `${top} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(T + r)} Q${P(L, T)} ${P(L + r, T)}Z`;   // "n": no tail
  }
  /* where the head is on screen (null = out of frame / hidden behind a held phone) */
  const PHONE_UP = (t) => (t >= c.chatIn && t < c.chatOut) || (t >= c.phIn && t < c.lockOut);
  const headOf = (who, t, st, C0) => {
    const at = headAt(who, t, st);
    if (!at) return null;
    if (PHONE_UP(t) && who !== "kom") return null;
    const [hx, hy, k] = projP(at.Zl, at.x, at.y, C0), [, hc] = projP(at.Zl, at.x, at.y + 100, C0);
    if (hx < 30 || hx > 1050 || hc < 120 || hc > 1750) return null;
    return { hx, hy, k };
  };
  const LAY = {};
  const H_OF = (n) => n * BLH + 2 * BPY - 6, TOPMIN = 220, GAP = 26, RADIO_BOT = 462;
  /* the commentator off-screen (or any time a phone is up) → the "radio" bubble */
  const radio = (B, t, st, C0) => B.who === "kom" && (PHONE_UP(t) || !headOf("kom", t, st, C0));
  function layoutBuild() {
    for (const B of BUBS) {
      for (let t = B.a; t < B.b; t += 1 / 30) {
        const st = stageAt(t), C0 = shot(t, st);
        if (radio(B, t, st, C0)) continue;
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
      if (radio(q, t, st, C0)) return { q, radio: true };
      const h = headOf(q.who, t, st, C0); return h && LAY[q.id + st] ? { q, ...h, lay: LAY[q.id + st] } : null; }).filter(Boolean).slice(0, 2);
    for (let n = 0; n < 2; n++) {
      const g = byId(`bubG${n}`); if (!g) return;
      const o = on[n];
      if (!o) { if (bubLast[n] !== "off") { g.setAttribute("opacity", 0); bubLast[n] = "off"; } continue; }
      const B = o.q;
      let lines, w, Bm, d, tx, ty;
      if (o.radio) {
        lines = B.lines; w = B.w; Bm = RADIO_BOT;
        const W = w + 2 * BPX, H = H_OF(lines.length), T = Bm - H, L = 540 - W / 2, R = 540 + W / 2;
        d = bubPath(L, T, R, Bm, "n"); tx = L; ty = T;
        if (n === 0) { setA("bubMic", "opacity", 1); setA("bubMic", "transform", `translate(${f1(L + 6)} ${f1(T + 6)})`); }
      } else {
        if (n === 0) setA("bubMic", "opacity", 0);
        const { hx, hy, lay } = o;
        lines = lay.one ? [B.lines.join(" ")] : B.lines; w = lay.one ? B.w1 : B.w;
        const W = w + 2 * BPX, H = H_OF(lines.length);
        Bm = lay.bot; const T = Bm - H, L = 540 - W / 2, R = 540 + W / 2;
        const bx = clamp(hx, L + 30 + 28, R - 30 - 28), dx = hx - bx, dy = Math.max(20, hy - 6 - Bm), len = Math.hypot(dx, dy), m = Math.min(1, 70 / len);
        tx = bx + dx * m; ty = Bm + dy * m;
        d = bubPath(L, T, R, Bm, "b", tx, ty);
      }
      const H = H_OF(lines.length), T = Bm - H;
      const sc = backOut(clamp((t - B.a0) / 0.12));
      const key = d + sc.toFixed(3) + lines.join("|") + (o.radio ? "r" : "");
      if (key === bubLast[n]) continue; bubLast[n] = key;
      byId(`bubP${n}`).setAttribute("d", d);
      lines.concat(["", ""]).slice(0, 2).forEach((ln, i) => { const e = byId(`bubT${n}${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(T + BPY + BF * 0.86 + i * BLH)); });
      const ox = o.radio ? 540 : tx, oy = o.radio ? Bm : ty;
      g.setAttribute("transform", `translate(${f1(ox)} ${f1(oy)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-ox)} ${f1(-oy)})`);
      g.setAttribute("opacity", 1);
    }
  }

  /* ================= the portraits for the app + the chats (the drawn people, flat) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 225" width="360" height="450"><rect x="-10" y="10" width="180" height="225" fill="${bg}"/><circle cx="80" cy="100" r="140" fill="#DCE8E0"/>${P2.svg("pt" + look.hair, look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { const L = LOOK[img.dataset.p] || LOOK.kenan; img.src = portraitURL(L, "#E9E2D2"); });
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
