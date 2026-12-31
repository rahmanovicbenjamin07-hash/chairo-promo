/* episodes/peskir-room.js: the shop, one room for the whole film: Haris x 270, Dino x 810 (heads y 1060, scale 2.1), Kenan between and behind them (540, 850), the door on the right (x 1200 … 1600). ROOM(W, M, T) → { pose(t), st(t) }. All times are cues. */
window.ROOM = function (W, M, T) {
  const { c, LINES, LS, LE, E, eo, e3, eb, lerp, clamp, inW, f1, rect, circ, ell, path, line, txt, svgAt, setT, setO, setA, byId, poseClock, SET } = W, { fig, box, show, sv, lay, hp, bp, Q, g, sm3, KEN, HAR, HARQ, DIN, DINQ, NEI, chairBack, chairArms, legsSit, atChair, flow, body, stand, seat, talk, mv, pulse, spring, HANDS, limb, D2R } = M, sin = Math.sin, cos = Math.cos, PI = Math.PI, w = (i, n) => LINES[i].words[n];
  const S = 2.1, HX = 270, DX = 810, SY = 1060, KX = 540, KY = 850, lin = (x) => x, SK = { H: HAR.skin, D: DIN.skin, K: KEN.skin };
  /* ================= the set ================= */
  const far = (html, Z) => { const q = Z / 1000, [x, y, s] = Q.BW; return Q.wrap(html, [540 + q * (x - 540), 960 + q * (y - 960), s * q]); };   /* drawn further back, the same picture at k 1 */
  const armSet = (id, L, h0, h1) => fig(id, L, h0, h1, null, { back: 1 }).html.replace(/<div[\s\S]*$/, "");
  /* the entrance: a piece of wall that stands nearer, a wide open glass door, the street in daylight */
  const DO = { x0: 1212, x1: 1602, y0: 318, y1: 1250 };
  const entrance = () => { let s = rect(1128, -900, 1500, 2150, "#E3D0A8"); for (let x = 1144; x < 2600; x += 44) s += rect(x, -900, 24, 2150, "#D8C294"); s += rect(1128, -900, 10, 2150, "rgba(80,50,20,.18)") + rect(1128, 1206, 1500, 44, "#7C5637") + rect(1128, 1200, 1500, 8, "#A87A52");
    s += rect(DO.x0 - 26, DO.y0 - 26, DO.x1 - DO.x0 + 52, DO.y1 - DO.y0 + 26, "#5E3E26", 6) + `<clipPath id="doC"><rect x="${DO.x0}" y="${DO.y0}" width="${DO.x1 - DO.x0}" height="${DO.y1 - DO.y0}"/></clipPath><g clip-path="url(#doC)">` + rect(1200, 300, 420, 960, "#CDE7F0") + rect(1200, 470, 190, 640, "#93B5A6") + rect(1390, 420, 230, 690, "#8FA9C4") + [[1222, 520], [1302, 520], [1222, 640], [1302, 640], [1222, 760], [1302, 760], [1412, 480], [1512, 480], [1412, 620], [1512, 620], [1412, 760], [1512, 760]].map(([x, y]) => rect(x, y, 52, 78, "#5F8596", 5) + rect(x, y, 52, 8, "rgba(255,255,255,.5)", 4)).join("") + rect(1200, 1090, 420, 170, "#B9B2A6") + rect(1200, 1090, 420, 12, "#9C958A") + `</g>` + rect(DO.x0 - 4, 1238, DO.x1 - DO.x0 + 8, 18, "#8E979D", 4); return s; };
  const leaf = () => `<path d="M1602 312 L1712 268 V1330 L1602 1254Z" fill="#6E4A2E"/><path d="M1614 344 L1698 312 V1010 L1614 1000Z" fill="#CFE7EE"/><path d="M1626 520 L1690 380 V470 L1626 610Z" fill="#fff" opacity=".6"/><path d="M1614 1040 L1698 1056 V1290 L1614 1232Z" fill="#8A6040"/><rect x="1690" y="820" width="14" height="96" rx="7" fill="#C9CED3"/>`;
  const bell = `<path d="M1560 262 Q1588 236 1600 262" stroke="#8E979D" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(1560 266)"><g id="rBl"><path d="M-24 34 Q-20 0 0 -2 Q20 0 24 34Z" fill="#E7C266"/><rect x="-28" y="31" width="56" height="9" rx="4.500" fill="#C89B3C"/><circle cy="45" r="7" fill="#8A6A22"/></g></g>`;
  const wisp = (id, n) => g(id, Array.from({ length: n }, (_, i) => `<path id="${id}${i}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`).join(""));
  const keyG = `<g id="rKy" opacity="0"><g stroke="#FBF3E4" stroke-width="5" stroke-linejoin="round" fill="none"><circle cx="0" cy="0" r="12"/><rect x="-18" y="10" width="36" height="52" rx="12"/><path d="M-6 58 H6 V96 L0 103 L-6 96Z"/></g><circle cx="0" cy="0" r="12" fill="none" stroke="#B9C0C6" stroke-width="5"/><rect x="-18" y="10" width="36" height="52" rx="12" fill="#E0382C"/><circle cx="0" cy="26" r="6.500" fill="#fff"/><circle cx="0" cy="45" r="6.500" fill="#7E1F1A"/><path d="M-6 58 H6 V96 L0 103 L-6 96Z" fill="#C9CED3"/><path d="M6 72 h6 v8 h-6 M6 86 h5 v7 h-5" fill="#C9CED3"/></g>`;
  /* the bottle that is not there, but we see it: light glass, blue liquid, a thick white outline; the spray, the drops of water */
  const ghost = `<g id="rGb" opacity="0"><g id="rGc"><rect x="-13" y="-62" width="26" height="20" rx="5" fill="#F4FAFD" stroke="#fff" stroke-width="7"/><rect x="-24" y="-60" width="14" height="11" rx="4" fill="#fff"/></g><rect x="-9" y="-44" width="18" height="18" fill="#DDEFF6" stroke="#fff" stroke-width="6"/><rect x="-44" y="-26" width="88" height="108" rx="16" fill="#E6F4FA" stroke="#fff" stroke-width="9"/><path d="M-37 12 H37 V66 Q37 75 28 75 H-28 Q-37 75 -37 66Z" fill="#58B6E0"/><path d="M-37 12 Q-18 4 0 12 T37 12 V22 H-37Z" fill="#8FD2EE"/><rect x="-32" y="-14" width="9" height="66" rx="4.500" fill="#fff" opacity=".85"/></g>` + Array.from({ length: 14 }, (_, i) => `<circle id="rMs${i}" r="10" fill="#58B6E0" stroke="#fff" stroke-width="2.500" opacity="0"/>`).join("") + [0, 1, 2, 3, 4].map((i) => `<path id="rDr${i}" d="M0 -20 Q15 3 0 13 Q-15 3 0 -20Z" fill="#5FB4DA" stroke="#fff" stroke-width="4" opacity="0"/>`).join("");
  const hand = (id, h, sk) => HANDS[h][0](id, sk), putH = (id, h, H, r, k = 1, m = 1) => { if (!H) return setO(id, 0); setO(id, 1); const q = HANDS[h][1] * S * k; setT(id, `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) scale(${(m * q).toFixed(3)} ${q.toFixed(3)})`); };
  SET.room = () => [
    { Z: 1150, html: far(Q.roomBack("r", { clock: 1, lamps: false }), 1150) }, lay(Q.wrap(svgAt(-1500, 640, 3000, 1900, W.planks(640, 2500, 640, { tones: ["#C99A6B", "#BE8E60", "#D1A477", "#B78557"], ln: "#9F7248", vx: 0 })), Q.BW)),
    lay(sv(entrance()), (t) => t > c.bell - 0.2 && t < c.back + 0.6), lay(box("rN", NEI), (t) => t > c.bell && t < c.back + 0.6), lay(armSet("rNx", NEI, ["fist"], ["flat"]), (t) => t > c.bell && t < c.back + 0.6), lay(sv(leaf() + bell), (t) => t > c.bell - 0.2 && t < c.back + 0.6),
    lay(sv(ell(HX, 1700, 210, 22, "rgba(60,35,12,.2)") + ell(DX, 1700, 210, 22, "rgba(60,35,12,.2)"))),
    lay(box("rK", KEN)), lay(armSet("rKb", KEN, ["rest", "fist"], ["rest", "fist"])), lay(sv(T.html("tK"))), lay(armSet("rKc", KEN, ["fist", "open"], ["fist", "open", "point", "wave"])),
    lay(sv(atChair(HX, SY, S, chairBack()) + atChair(DX, SY, S, chairBack()))),
    lay(box("rH", HAR)), lay(box("rHq", HARQ)), lay(box("rD", DIN)), lay(box("rDq", DINQ)), lay(armSet("rHy", HAR, ["tap"], ["tap"])), lay(armSet("rDy", DIN, ["tap"], ["tap"])),
    lay(sv(atChair(HX, SY, S, legsSit(HAR.pants, HAR.boot)) + atChair(DX, SY, S, legsSit(DIN.pants, DIN.boot)) + atChair(HX, SY, S, chairArms()) + atChair(DX, SY, S, chairArms()))),
    lay(sv(T.html("tH") + wisp("wH", 3) + T.html("tD"))),
    lay(armSet("rHx", HAR, ["rest", "flat", "open", "fist"], ["rest", "flat", "point", "four", "open", "fist"])), lay(armSet("rDx", DIN, ["rest", "flat", "fist", "open"], ["rest", "flat", "point", "open", "pinch", "fist"])), lay(sv(keyG)),
    lay(sv(wisp("wD", 3))), lay(armSet("rKx", KEN, ["fist"], ["fist", "pinch"])), lay(sv(ghost + hand("rKh0", "fist", SK.K) + hand("rKh1", "fist", SK.K) + hand("rDh", "fist", SK.D))),
  ];
  /* an arm that is as long as it has to be (up to 1.5) */
  const arm = (id, L, st, side, H, o = {}) => { if (!H) return limb(id + side, st, side, [0, 0], { off: 1 }); const sh = [st.x + st.s * ((side ? 48 : -48) * cos((st.lean || 0) * D2R) + 94 * sin((st.lean || 0) * D2R)), M.FY + st.y + st.s * (300 + (side ? 48 : -48) * sin((st.lean || 0) * D2R) - 94 * cos((st.lean || 0) * D2R) - 432 - (st.bob || 0) + (st.sit || 0))], d = Math.hypot(H[0] - sh[0], H[1] - sh[1]) / (118 * st.s); return limb(id + side, st, side, H, { L, len: clamp(Math.max(o.min || 1, d), 0.4, 1.7), ...o }); };
  const steam = (id, n, x, y, t, a, h = 190, dx = 64) => { setO(id, a); if (a <= 0) return; for (let i = 0; i < n; i++) { const X = x + (i - (n - 1) / 2) * dx, p = t * 2.1 + i * 2.1, u = ((t * 0.55 + i / n) % 1 + 1) % 1, y0 = y - h * 0.65 * u, L = h * 0.55; let d = ""; for (let q = 0; q <= 8; q++) { const v = q / 8; d += `${q ? "L" : "M"}${f1(X + 13 * sin(p + v * 5) * (0.4 + v))} ${f1(y0 - L * v)} `; } setA(id + i, "d", d); setO(id + i, 0.72 * sin(PI * u)); } };

  /* ================= THE PEOPLE as functions of t ================= */
  const up = c.up, Hq = (t) => t >= c.rip - 0.02 && t < c.pho + 0.07, Dq = (t) => t >= c.rip2 - 0.02 && t < c.pho + 0.07;
  const hf = (o, x, y) => hp(o, x + 20 * (o.turn || 0), y);   /* a point of the FACE (it slides with the turn of the head) */
  const scream = (o, t, ms) => { if (t >= c.nemaN && t < LE("l19") + 0.02) { o.mood = "scream"; o.talk = 0; o.mouth = ms * (1 + 0.05 * sin((t - c.nemaN) * 55)); o.wide = 1.08; o.blink = 0; } return o; };
  /* under the blur: they stay under their towels and breathe */
  const under = (o, t, ph) => { if (t > LE("l19") + 0.2) { o.talk = 0; o.mood = "bliss"; o.head += 4.5 * sin((t - LE("l19")) * 1.9 + ph) * E(LE("l19") + 0.2, LE("l19") + 0.7, t); } return o; };
  function haris(t) {
    const calm = 1 - E(w("l4", 1) + 0.1, w("l4", 1) + 0.3, t);   /* he freezes at "veze": somebody else has answered */
    const o = body(t, 0.7, { X: HX, Y: SY, s: S, by: 4, mood: "bliss", head: (3 * sin(t * 2.9) - 1) * (t < up ? calm : 0), still: t > w("l4", 1) + 0.3 && t < up ? 1 : 0 }, [
      [up, 0.11, { Y: SY - 74, mood: "held" }, eo], [up + 0.11, 0.2, { Y: SY - 52 }, sm3], [up + 0.05, 0.16, { head: 7 }], [LS("l6") + 0.1, 0.25, { head: 2 }, sm3], [w("l6", 3) + 0.05, 0.1, { head: 15, lean: 4, Y: SY - 62 }, eo], [w("l6", 3) + 0.25, 0.25, { head: 10, lean: 2, Y: SY - 52 }, sm3], [c.sold + 0.02, 0.08, { Y: SY - 78, head: 4, lean: -2 }, eo], [c.sold + 0.12, 0.2, { Y: SY - 52, head: 9 }, sm3], [c.sold + 0.42, 0.24, { head: 3 }, sm3],
      [c.pt - 0.05, 0.18, { lean: 2, head: 6, X: HX - 14 }], [c.fix + 0.1, 0.4, { head: 10, lean: 3 }], [c.four - 0.04, 0.16, { head: 0, lean: -2 }], [w("l7", 5) + 0.35, 0.16, { head: 6 }, sm3], [c.psst - 0.2, 0.2, { head: 0, lean: 0 }], [c.psst + 0.3, 0.2, { head: -6 }, sm3], [c.sniff, 0.18, { head: 6, lean: 0 }], [c.water + 0.02, 0.12, { head: -7, lean: -3 }],
      [c.rip - 0.1, 0.12, { head: -4, lean: -4, mood: "mad", look: 6, lookY: 0 }], [c.rip, 0.16, { lean: 5, head: -2 }], [c.rip2 - 0.12, 0.14, { lean: 12, head: -8 }], [c.rip2 + 0.1, 0.2, { lean: 7, head: -5 }], [LS("l9") + 0.05, 0.16, { head: -9, lean: 9 }], [w("l9", 2), 0.12, { head: -3 }], [w("l9", 2) + 0.2, 0.16, { head: -8 }],
      [c.mus, 0.2, { lean: 5, head: -4 }], [w("l10", 2), 0.14, { look: -2, lookY: 8, head: 8, mood: "caught" }], [LE("l10") - 0.42, 0.34, { lean: -9, head: 6, look: 4, lookY: -2, mood: "gasp", Y: SY - 66 }, sm3], [c.lie - 0.03, 0.1, { lean: 22, head: -17, look: 6, lookY: 0, mood: "yellA", X: HX + 8, Y: SY - 52 }], [LE("l11"), 0.12, { mood: "mad" }],
      [c.pho, 0.2, { lean: -9, head: 0, X: HX - 6, mood: "sulk", look: 9, turn: 0.2, Y: SY - 20 }], [LS("l13") - 0.05, 0.16, { mood: "stare", head: 3 }], [c.tapH, 0.1, { head: 6 }], [LE("l13"), 0.2, { mood: "sulk", turn: -0.45, look: 6, head: -3 }],
      [c.iskr + 0.2, 0.3, { mood: "sulk", look: 3, lean: -3, X: HX, turn: -0.2, Y: SY }], [c.con - 0.55, 0.22, { look: 9, lookY: -2, turn: 0.3, mood: "really", head: 0 }], [c.slit + 0.1, 0.16, { look: 3, lookY: -8, turn: 0, mood: "peek" }], [c.slip - 0.28, 0.14, { look: 9, lookY: -3, turn: 0.35 }],
      [c.turn - 0.1, 0.5, { turn: 0.72, look: 10, lookY: -5, head: 6, mood: "stare" }, sm3], [c.bell + 0.02, 0.18, { look: 10, lookY: 0, turn: 0.75, mood: "held", head: 2 }], [c.back - 0.3, 0.1, { turn: 0, look: 0, head: 0, lean: 0, mood: "grit" }],
      [c.slaps[0] - 0.02, 0.1, { lean: -4, head: -5, Y: SY }], [c.slaps[0] + 0.12, 0.2, { lean: -2, head: -1 }], [c.nemaN - 0.02, 0.07, { lean: -5, head: 0, Y: SY - 34 }], [LE("l19"), 0.3, { lean: 0, head: 0, Y: SY }]]);
    if (t < up) talk(o, t, "l1", "l3"); talk(o, t, "l5", "l7", "l9", "l13"); if (inW(t, c.lie - 0.02, LE("l11"))) { o.talk = 0; o.mlk = 1 + 0.08 * sin((t - c.lie) * 30); }
    if (t > c.rip2 && t < c.pho) o.blink = 0; if (inW(t, c.slit - 0.1, c.bell)) o.blink = 0; o.headY = -8 * pulse(t, LS("l5"), 0.35); o.by = 4 - 7 * pulse(t, w("l15", 7) + 0.02, 0.22); return seat(under(scream(o, t, 1.95), t, 0));
  }
  function dino(t) {
    const hold = inW(t, c.laid, LS("l4") - 0.05) ? 1 : 0;
    const o = body(t, 2.2, { X: DX, Y: SY, s: S, by: 2, mood: "bliss", head: 3, still: hold || t < c.dini ? (hold ? 1 : 0) : 0 }, [
      [c.dini, 0.08, { mood: "shockO", head: 0, look: 0 }, eo], [c.dini, 0.12, { headY: -9 }, eo], [c.dini + 0.12, 0.16, { headY: 0 }], [c.dini + 0.3, 0.12, { look: -10, lookY: 1, turn: -0.4, head: -4, mood: "madT" }], [c.key + 0.05, 0.1, { mood: "madT" }],
      [c.pst - 0.12, 0.14, { look: -8, lookY: -8, turn: -0.12, head: -2, mood: "hush" }], [c.ask, 0.14, { look: -8, lookY: -7, turn: -0.12, head: 3, mood: "stare" }], [c.lay + 0.08, 0.2, { look: 0, lookY: 0, turn: 0, head: 0, mood: "stare" }],
      [LS("l4") + 0.02, 0.3, { head: 4 }, sm3], [w("l4", 2), 0.3, { head: -2 }, sm3], [up + 0.02, 0.1, { headY: 4 }], [up + 0.14, 0.2, { headY: 0 }], [LS("l6") - 0.05, 0.24, { head: 3 }], [c.sold, 0.2, { head: -8, lean: 1 }], [c.pt + 0.1, 0.2, { head: -4 }], [c.four + 0.1, 0.12, { head: 9 }, eo], [c.four + 0.32, 0.18, { head: -4 }, sm3], [c.four + 0.62, 0.18, { head: 5 }, sm3],
      [c.psst - 0.12, 0.14, { Y: SY - 52, lean: -3, head: -4, mood: "mad" }, eo], [c.psst + 0.42, 0.2, { head: 3 }, sm3], [c.sniff, 0.2, { head: -8, lean: -5 }], [c.water, 0.12, { head: 4, lean: -2 }], [c.rip2 - 0.05, 0.12, { head: 6, lean: 2, mood: "shockO", look: 7 }], [c.rip2 + 0.12, 0.2, { head: 3, lean: 2 }], [LS("l9") + 0.55, 0.14, { mood: "hurtT", lean: 3, head: 4 }], [c.mus, 0.2, { mood: "hurt", lean: -3, head: -3 }], [w("l10", 2), 0.16, { head: 5, lean: -5 }, sm3],
      [c.lie - 0.03, 0.12, { lean: -21, head: 17, X: DX - 8, mood: "grit" }], [LE("l11") - 0.1, 0.12, { mood: "mad" }], [c.pho, 0.2, { lean: 9, head: 0, X: DX + 6, mood: "madT", look: -9, turn: -0.2, Y: SY - 20 }], [LE("l12"), 0.16, { mood: "sulk" }], [c.kph - 0.05, 0.3, { lean: 1, X: DX - 14 }, sm3], [LS("l14") - 0.05, 0.14, { mood: "stare", head: -3 }], [c.tapD, 0.1, { head: -6 }], [LE("l14"), 0.2, { mood: "sulk", turn: 0.45, look: -6, head: 3 }],
      [c.iskr + 0.2, 0.3, { look: -3, lean: 3, X: DX, turn: 0.2, Y: SY }], [c.turn - 0.1, 0.5, { turn: -0.72, look: -10, lookY: -5, head: -6, mood: "held" }, sm3], [c.own - 0.05, 0.2, { turn: -0.3, look: -9 }], [LS("l16") - 0.03, 0.1, { mood: "hurtT" }], [c.bell + 0.04, 0.2, { look: 10, lookY: -1, turn: 0.7, head: 4, mood: "held" }], [c.back - 0.3, 0.1, { turn: 0, look: 0, head: 0, lean: 0, mood: "grit" }],
      [c.slaps[1] - 0.02, 0.1, { lean: 4, head: 5, Y: SY }], [c.slaps[1] + 0.12, 0.2, { lean: 2, head: 1 }], [c.nemaN, 0.07, { lean: 5, head: 0, Y: SY - 34 }], [LE("l19"), 0.3, { lean: 0, head: 0, Y: SY }]]);
    talk(o, t, "l4", "l6", "l8", "l10", "l12", "l14", "l16"); if (hold) { o.bob = 0; } if (inW(t, 0.4, c.lay)) o.blink = 0; if (inW(t, c.rip2, c.pho)) o.blink = 0; if (inW(t, c.turn, c.bell + 0.3)) o.blink = 0; return seat(under(scream(o, t, 1.75), t, 2.1));
  }
  function kenan(t) {
    const o = body(t, 1.3, { X: KX, Y: KY, s: S, mood: "small", look: -8, lookY: 5, turn: -0.35, head: -3 }, [
      [c.dini + 0.02, 0.12, { look: 8, lookY: 5, turn: 0.35, mood: "terr", head: 2 }], [c.key + 0.25, 0.12, { look: 9, lookY: 9 }], [c.pst + 0.02, 0.14, { look: 8, lookY: 5, mood: "held" }], [LS("l2") - 0.05, 0.14, { look: -8, lookY: 5, turn: -0.4, mood: "heldW", head: -4 }],
      [c.lay - 0.06, 0.32, { X: 656, Y: 806, head: -8, look: -9 }, sm3], [c.laid + 0.14, 0.4, { X: KX + 14, Y: KY, head: -2 }, sm3], [LS("l3"), 0.16, { look: -8, mood: "terr" }], [c.dive + 0.7, 0.1, { look: 8, lookY: 6, turn: 0.4, X: KX, head: 3 }],
      [w("l4", 0) + 0.05, 0.12, { mood: "terr" }], [w("l4", 2) - 0.05, 0.14, { look: -9, lookY: 5, turn: -0.4, head: -3, mood: "held" }], [c.up, 0.1, { Y: KY - 42, mood: "terr", head: 3 }, eo], [c.up + 0.12, 0.2, { Y: KY - 20 }], [LS("l6") - 0.02, 0.14, { look: 8, turn: 0.35, mood: "held", head: 2 }], [c.sold + 0.05, 0.14, { mood: "terr" }], [c.sold + 0.45, 0.14, { look: -8, turn: -0.35, head: -2 }],
      [c.pt + 0.1, 0.09, { head: 7, X: KX + 12, Y: KY - 34, mood: "dry", look: -5, lookY: 10, turn: -0.05 }, eo], [c.fix + 0.1, 0.24, { head: 2, X: KX + 6, look: 2, lookY: 10 }], [c.fix + 0.4, 0.2, { look: 8, lookY: 7, turn: 0.3 }], [c.four, 0.16, { look: -3, lookY: 10, turn: -0.1, mood: "terr", X: KX, Y: KY - 20, head: 0 }], [c.four + 0.42, 0.14, { look: 8, lookY: 7, turn: 0.3, head: 3 }], [c.psst - 0.05, 0.14, { look: 8, lookY: 8, turn: 0.35, mood: "held" }], [c.sniff, 0.14, { look: -8, lookY: 7, turn: -0.35, mood: "pity" }],
      [c.rip - 0.04, 0.12, { Y: KY - 62, mood: "terr", look: -7 }, eo], [c.rip2 + 0.1, 0.14, { look: 8, turn: 0.3 }], [c.mus + 0.05, 0.14, { look: 7, mood: "pity" }], [c.lie - 0.02, 0.1, { Y: KY - 150, X: KX + 80, lean: 9, mood: "panic", look: -8, lookY: 7, turn: -0.2, head: 5 }, eo], [c.pho - 0.08, 0.26, { Y: KY, X: KX, lean: 0, head: 0, mood: "held", look: 7, lookY: 5, turn: 0.2 }], [LS("l13"), 0.14, { look: -7, turn: -0.2 }],
      [c.n1 + 0.04, 0.1, { look: 0, lookY: 9, turn: 0, mood: "held", head: 3 }], [c.kph + 0.12, 0.2, { look: -7, lookY: 8, turn: -0.2, mood: "really", head: -3 }], [c.n2 + 0.08, 0.12, { mood: "glad" }], [c.n2 + 0.45, 0.16, { mood: "smug", look: 0, lookY: 0, turn: 0, head: 3 }], [c.kdn, 0.2, { mood: "small", head: 0, lookY: 3 }], [c.iskr + 0.5, 0.2, { look: -3, lookY: 6, head: 4, mood: "small" }],
      [w("l15", 4) - 0.08, 0.2, { look: -8, lookY: 5, turn: -0.3, mood: "small", head: -3 }], [c.slip - 0.1, 0.1, { look: 0, lookY: 0, turn: 0, mood: "heldW", head: 0 }], [c.slip + 0.12, 0.09, { head: -8, mood: "grit" }, eo], [c.slip + 0.62, 0.2, { head: -3, mood: "grit", look: -7, lookY: 6 }], [c.turn + 0.1, 0.16, { look: 7, lookY: 6, head: 2 }], [c.turn + 0.34, 0.16, { look: -7 }],
      [LS("l16") - 0.04, 0.12, { look: 8, lookY: 5, turn: 0.3, mood: "terr" }], [c.bell + 0.02, 0.12, { look: 10, lookY: -4, turn: 0.6, head: 4, mood: "shockO" }], [LS("l17") - 0.05, 0.12, { mood: "joy", head: 6, Y: KY - 16, X: KX + 24 }], [LE("l17"), 0.16, { mood: "joy", head: 3 }], [w("l18", 2), 0.1, { mood: "grit", head: 0 }], [c.back - 0.1, 0.12, { turn: 0, look: 0, lookY: 0, head: 0, X: KX, Y: KY - 20 }],
      [c.slaps[2] - 0.02, 0.08, { head: -4, Y: KY - 30 }], [c.slaps[2] + 0.12, 0.2, { head: 0 }], [c.nemaN, 0.07, { head: 3, Y: KY - 40 }, eo], [LE("l19"), 0.3, { head: 0, Y: KY }]]);
    talk(o, t, "l2", "l15", "l17"); if (inW(t, c.dini, c.lay) || inW(t, c.dive, c.sold) || inW(t, c.pt, c.psst) || inW(t, c.rip, c.pho + 0.3) || t < 0.3 || inW(t, c.turn, c.bell) || inW(t, c.con, c.turn) || inW(t, c.n1, c.kdn)) o.blink = 0; return stand(under(scream(o, t, 1.95), t, 4));
  }
  P2.MOOD.yell = ["eyesO", "browU", "mL"]; P2.MOOD.terr = ["eyesO", "browU", "mD"];
  const st = (t) => ({ H: haris(t), D: dino(t), K: kenan(t) });

  /* ================= THE TOWELS ================= */
  const say2 = (t, ...ids) => clamp(M.say(t, ...ids));
  const DRH = T.loose(58, 1352, 104, 134, 0, { wave: 8 }), DRD = T.loose(540, 1352, 112, 134, 0, { wave: 8 }), SHK = (K) => { const a = bp(K, 44, 186), q = (K.lean || 0); return T.loose(a[0], a[1] + 84, 62, 176, 2 + q, { s: 1.6, wave: 5, sag: -5 }); };
  const breath = (t, r = 3.2) => 0.5 + 0.5 * sin(t * r);
  const nemaP = (t) => (t < c.nemaN - 0.02 ? 0 : t < LE("l19") ? eb(clamp((t - c.nemaN + 0.02) / 0.09)) * (1 + 0.05 * sin((t - c.nemaN) * 70)) : lerp(1, 0, E(LE("l19") - 0.02, LE("l19") + 0.24, t, sm3)));
  const late = (t, ph) => 0.95 * (0.5 - 0.5 * cos((t - LE("l19") - 0.3) * 3.4 + ph)) * E(LE("l19") + 0.3, LE("l19") + 0.6, t);
  function towelH(t, H) {
    const sp = say2(t, "l1", "l3", "l5", "l7"), froze = inW(t, w("l4", 1) + 0.1, c.up), sn = pulse(t, c.sniff + 0.12, 0.42), gs = pulse(t, w("l6", 3) + 0.05, 0.4) + pulse(t, c.sold + 0.02, 0.36);
    const face = T.on(H, { open: sp, suck: froze ? 0.8 : inW(t, c.up, LS("l5")) ? 1 : clamp(sn + 0.9 * gs), ny: sn > 0 ? 1 : 0, puff: sp > 0 ? 0 : 0.45 * breath(t) * (froze ? 0 : 1) * (1 - clamp(sn + gs)), eyes: E(w("l4", 1) + 0.1, w("l4", 1) + 0.25, t) });
    if (t < c.rip) return face; if (t < c.slaps[0] - 0.24) { const a = E(c.rip, c.rip + 0.1, t, lin), b = E(c.rip + 0.08, c.rip + 0.3, t, eo); return T.mix(T.mix(face, T.loose(118, 990, 250, 210, -34, { sag: 18, wave: 26 }), a), DRH, b); }
    const nf = T.on(H, { blow: nemaP(t), fl: t, eyes: 0.4, puff: late(t, 0) }), a = E(c.slaps[0] - 0.24, c.slaps[0] - 0.08, t, eo), b = E(c.slaps[0] - 0.1, c.slaps[0], t, lin); return T.mix(T.mix(DRH, T.loose(96, 1080, 230, 200, -24, { sag: 16, wave: 24 }), a), nf, b);
  }
  function towelD(t, D, K) {
    const sp = say2(t, "l4", "l6", "l8"), fold = T.loose(lerp(500, 566, E(0, c.dini, t, eo)), lerp(1118, 1186, E(0, c.dini, t, eo)), 138, 96, 0, { wave: 4 }); if (t < c.lay) return fold;
    const face = T.on(D, { open: sp, suck: t < LS("l4") && t > c.laid + 0.25 ? 0.62 * E(c.laid + 0.25, c.laid + 0.45, t) : 0, puff: sp > 0 || t < LS("l4") ? 0 : inW(t, c.four, c.psst - 0.1) ? 0.9 * breath(t, 13) : 0.42 * breath(t, 2.7), eyes: E(c.laid + 0.2, c.laid + 0.4, t) * (1 - E(LS("l4"), LS("l4") + 0.3, t)) });
    if (t < c.laid + 0.02) { const a = E(c.lay, c.lay + 0.2, t, sm3), a2 = E(c.lay + 0.14, c.lay + 0.4, t, sm3), b = E(c.lay + 0.36, c.laid, t, sm3); return T.mix(T.mix(T.mix(fold, T.loose(690, 918, 210, 150, -8, { sag: 12, wave: 14 }), a), T.loose(812, 1000, 270, 196, 0, { sag: 12, wave: 14 }), a2), face, b); }
    if (t < c.rip2) return face; if (t < c.slaps[1] - 0.24) { const a = E(c.rip2, c.rip2 + 0.1, t, lin), b = E(c.rip2 + 0.08, c.rip2 + 0.32, t, eo); return T.mix(T.mix(face, T.loose(610, 1090, 250, 210, 30, { sag: 18, wave: 26 }), a), DRD, b); }
    const nf = T.on(D, { blow: nemaP(t), fl: t, eyes: 0.4, puff: late(t, 1.4) }), a = E(c.slaps[1] - 0.24, c.slaps[1] - 0.08, t, eo), b = E(c.slaps[1] - 0.1, c.slaps[1], t, lin); return T.mix(T.mix(DRD, T.loose(660, 1130, 230, 200, 24, { sag: 16, wave: 24 }), a), nf, b);
  }
  function towelK(t, K) { const sh = SHK(K); if (t < c.slaps[2] - 0.22) return sh; const nf = T.on(K, { blow: nemaP(t), fl: t, eyes: 0.4, puff: late(t, 2.9) }), a = E(c.slaps[2] - 0.22, c.slaps[2] - 0.08, t, eo), b = E(c.slaps[2] - 0.1, c.slaps[2], t, lin); return T.mix(T.mix(sh, T.loose(K.X, K.Y + 60, 250, 190, 0, { sag: 12, wave: 18 }), a), nf, b); }

  /* ================= ONE FRAME ================= */
  const tipH = (tip, r, k = 1) => [tip[0] - 108 * k * sin(r * D2R) - 14 * cos(r * D2R), tip[1] + 108 * k * cos(r * D2R) - 14 * sin(r * D2R)];   /* where the pointing hand has to be for its fingertip to be at `tip` */
  const mvp = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
  function pose(t) {
    const { H, D, K } = st(t); poseClock("rck", ...Q.CLK.slice(0, 2), 14 * 60 + 20);
    /* Kenan */
    show("rK", K); { const q = byId("rK").querySelector(".qf"), k = E(c.lie, c.lie + 0.08, t) * (1 - E(LE("l11") - 0.05, LE("l11") + 0.25, t, eb)); q.setAttribute("transform", k > 0.01 ? `translate(80 88) skewX(${f1(-(20 + 5 * sin(t * 60)) * k)}) scale(1 ${(1 + 0.16 * k).toFixed(3)}) translate(-80 -88)` : ""); }
    /* the two: the front drawing, or three quarters while they are nose to nose (they change under the towel, and in the jerk away from each other) */
    const hq = Hq(t), dq = Dq(t), back = E(c.pho, c.pho + 0.07, t, lin);
    show("rH", { ...H, on: !hq }); show("rHq", { ...H, on: hq, turn: -0.9 * back, look: H.look * 0.4 }); show("rD", { ...D, on: !dq }); show("rDq", { ...D, on: dq, flip: true, lean: -D.lean, head: -D.head, headX: 0, turn: -0.9 * back, look: 3 });
    const tH = towelH(t, H), tD = towelD(t, D, K); T.draw("tH", tH); T.draw("tD", tD); const tK = towelK(t, K); T.draw("tK", tK);
    /* steam: from the folded towel, then from the fresh one on his face; a little from Haris's */
    { const f = E(c.lay + 0.1, c.laid, t), a = t < c.dive + 0.2 ? 1 : t < c.up ? 0.7 : 1 - E(c.up, c.up + 0.2, t); steam("wD", 3, lerp((tD.p[0][0] + tD.p[4][0]) / 2, DX, f), lerp((tD.p[0][1] + tD.p[4][1]) / 2 + 40, 960, f), t, a * (t < c.still - 0.5 ? 1 : 0.8), lerp(200, 150, f), lerp(44, 70, f)); steam("wH", 3, HX, 965, t + 1.3, t < c.up ? 0.55 : 0, 130, 74); }
    armsH(t, H, D, K, tH); armsD(t, H, D, K, tD); armsK(t, H, D, K, tD, tK); key(t); spray(t, H, D); if (t > c.bell - 0.2 && t < c.back + 0.6) neighbour(t);
  }
  const O = { off: 1 }, onH = (pts, i, dx, dy) => [pts[i][0] + dx, pts[i][1] + dy];
  /* his own phone: the hand goes down beside the thigh, comes up BEHIND the thigh with the phone (layer …y), the thumb works */
  const phoneArm = (id, L, st, side, t, P, tap) => { const m = side ? 1 : -1, qu = E(c.pho + 0.06, c.pho + 0.28, t, eo), dn = E(c.iskr + 0.05, c.iskr + 0.34, t, sm3), tp = pulse(t, tap - 0.12, 0.24), q = qu * (1 - dn); arm(id, L, st, side, mvp([P[0] + m * 46, 1560], P, q), { h: "tap", abs: m * lerp(22, 5, q), m: side ? -1 : 0, hs: 1.12, el: [m, 0.9] }); const n = `${id}${side}_tap`; M.thumb(n, 0.35 + 0.65 * tp); const ok = t > tap; setO(n + "V", ok ? 1 : 0); setA(n + "Q", "fill", ok ? "#9BEFA5" : "#F2EFE6"); };
  function armsH(t, H, D, K, tH) {
    const A = (s, P, o) => arm("rHxa", HAR, H, s, P, o), aL = [120, 1294], aR = [486, 1300], kn0 = [212, 1424], kn1 = [330, 1424], fists = pulse(t, c.sold + 0.02, 0.3);
    arm("rHya", HAR, H, 0, null); arm("rHya", HAR, H, 1, null);
    /* outer arm: tells his story, then holds on to the chair, tears the towel off, his knee, the phone */
    if (t < c.up) { const go = say2(t, "l1", "l3") > 0 || inW(t, c.dive - 0.2, c.up - 1.4) ? 1 : 0.2, q = 1 - E(w("l4", 1) + 0.1, w("l4", 1) + 0.25, t); A(0, [112 + 16 * sin(t * 4.1) * q, 1252 + 26 * sin(t * 5.2) * go * q - 18 * go], { h: "open", abs: -24 + 16 * sin(t * 4.6) * q, hs: 0.95, el: [-1, 0.6] }); }
    else if (t < c.rip - 0.16) { const fi = inW(t, c.sold - 0.04, c.pt + 0.3); A(0, onH([mvp([112, 1240], aL, E(c.up, c.up + 0.14, t))], 0, 0, -26 * pulse(t, c.sold - 0.08, 0.12)), { h: t < c.up + 0.07 ? "open" : fi ? "fist" : "rest", ...(t < c.up + 0.07 || !fi ? { abs: 176 } : { abs: 90 }), el: [-1, 0.3] }); }
    else if (t < c.pho + 0.06) { const g1 = hp(H, 18, 122), q = E(c.rip - 0.16, c.rip - 0.02, t), r1 = E(c.rip, c.rip + 0.1, t, lin), r2 = E(c.rip + 0.08, c.rip + 0.3, t, eo), r3 = E(c.rip + 0.36, c.rip + 0.6, t, sm3), r4 = E(c.pho - 0.1, c.pho + 0.06, t, sm3); A(0, mvp(mvp(mvp(mvp(mvp(aL, g1, q), [96, 960], r1), [60, 1296], r2), kn0, r3), [128, 1500], r4), { h: r3 > 0.4 ? "rest" : "fist", ...(r3 > 0.4 ? { abs: 184 } : {}), el: [-1, 0.4] }); }
    else if (t < c.iskr + 0.36) { A(0, null); phoneArm("rHya", HAR, H, 0, t, [186, 1330], c.tapH); }
    else if (t < c.slaps[0] - 0.24) A(0, mvp([128, 1500], kn0, E(c.iskr + 0.36, c.iskr + 0.6, t)), { h: "rest", abs: 178, el: [-1, 0.3] });
    else { const a = E(c.slaps[0] - 0.24, c.slaps[0] - 0.08, t, eo), b = E(c.slaps[0] - 0.1, c.slaps[0], t, lin), n = nemaP(t); A(0, mvp(mvp(mvp(kn0, [70, 1010], a), hp(H, 14, 134), b), onH(tH.p, 9, 6, 8), n), { h: "fist", el: [-1, 0.4] }); }
    /* inner arm: on his belly; points; four fingers; smells his wrist; tears Dino's towel off; points at the moustache */
    const belly = bp(H, 100, 274);
    if (t < c.up) A(1, belly, { h: "rest", abs: -104, el: [1, 0.5] });
    else if (t < c.pt - 0.02) { const fi = inW(t, c.sold - 0.04, c.pt); A(1, onH([mvp(belly, aR, E(c.up, c.up + 0.08, t))], 0, 0, -26 * pulse(t, c.sold - 0.08, 0.12)), { h: fi ? "fist" : "rest", ...(fi ? { abs: -90 } : { abs: t < c.up + 0.04 ? -60 : 184 }), m: 1, el: [1, 0.3] }); }
    else if (t < c.four - 0.02) { const P = wrongFinger(t), q = E(c.pt - 0.02, c.pt + 0.12, t, eo); A(1, mvp(aR, P.H, q), { h: "point", abs: P.r, m: 0, el: [1, 0.9] }); }
    else if (t < c.sniff - 0.06) { const q = E(c.four - 0.02, c.four + 0.14, t, eo), z = E(c.psst - 0.24, c.psst - 0.03, t, sm3); A(1, mvp(mvp(wrongFinger(c.four).H, [508, 1190 - 8 * pulse(t, c.four + 0.1, 0.2)], q), aR, z), { h: z > 0.4 ? "rest" : "four", abs: z > 0.4 ? 184 : lerp(60, 4, q), hs: z > 0.4 ? 1 : 1.25, el: [1, 0.6] }); }
    else if (t < c.rip2 - 0.18) { /* the wrist lies under his nose, the hand hangs on past it */ const q = E(c.sniff - 0.06, c.sniff + 0.1, t, eo), dn = E(c.water + 0.04, c.water + 0.22, t), wr = hp(H, 52, 152); A(1, mvp(mvp(aR, wr, q), aR, dn), { h: "rest", abs: lerp(184, 262, q * (1 - dn)), el: [1, 0.9] }); }
    else if (t < c.pho + 0.24) { const g2 = hp(D, 14, 122), mu = hp(D, 20, 138), q = E(c.rip2 - 0.18, c.rip2 - 0.01, t), r1 = E(c.rip2, c.rip2 + 0.1, t, lin), r2 = E(c.rip2 + 0.08, c.rip2 + 0.32, t, eo), po = E(LS("l9") + 0.16, LS("l9") + 0.34, t, eo), ba = E(c.mus + 0.02, c.mus + 0.22, t, sm3), jab = 9 * pulse(t, w("l9", 0) + 0.28, 0.16) + 9 * pulse(t, w("l9", 2), 0.16), tp = tipH([mu[0] - 44 + jab, mu[1] + 14], 84);
      A(1, mvp(mvp(mvp(mvp(mvp(aR, g2, q), [596, 1000], r1), [494, 1280], r2), tp, po), kn1, ba), { h: po > 0.3 && ba < 0.35 ? "point" : ba > 0.35 ? "rest" : "fist", ...(po > 0.3 && ba < 0.35 ? { abs: 84 } : ba > 0.35 ? { abs: 180 } : {}), el: [0.4, 1] }); }
    else if (t < c.slaps[0] - 0.04) A(1, kn1, { h: "rest", abs: 180, el: [0.4, 1] });
    else { const n = nemaP(t); A(1, mvp(mvp(kn1, hp(H, 146, 134), E(c.slaps[0] - 0.04, c.slaps[0] + 0.06, t)), onH(tH.p, 7, -6, 8), n), { h: "fist", el: [1, 0.5] }); }
  }
  /* he points at the wrong man (up, at Kenan's face); Kenan turns the wrist until the finger looks at Dino */
  function wrongFinger(t) { const f = E(c.fix, c.fix + 0.26, t, sm3), r = lerp(9, 95, f), H0 = mvp([486, 1120], [492, 1116], f), j = 8 * pulse(t, w("l7", 1), 0.14) + 8 * pulse(t, w("l7", 1) + 0.24, 0.14) + 9 * pulse(t, c.fix + 0.38, 0.16) + 9 * pulse(t, c.fix + 0.58, 0.16); return { r, f, H: [H0[0] + j * sin(r * D2R), H0[1] - j * cos(r * D2R)] }; }
  function armsD(t, H, D, K, tD) {
    const A = (s, P, o) => arm("rDxa", DIN, D, s, P, o), belly = bp(D, 62, 276), belly1 = bp(D, 98, 280), aR = [936, 1302], keyH = [962, 1276], kn0 = [752, 1424], kn1 = [872, 1424], bot = [520, 1196];
    arm("rDya", DIN, D, 0, null); arm("rDya", DIN, D, 1, null); setO("rDh", 0);
    /* inner arm: his belly; "sold": the palm opens; the bottle; his knee */
    if (t < c.bike - 0.1) A(0, mvp(belly, [600, 1296], E(c.up, c.up + 0.1, t) * (1 - E(c.up + 0.3, c.up + 0.55, t))), { h: "rest", abs: 104, el: [-1, 0.5] });
    else if (t < c.psst - 0.2) { const q = E(c.sold - 0.04, c.sold + 0.16, t, eo) * (1 - E(c.pt, c.pt + 0.25, t)); A(0, mvp(belly, [668, 1214], q), { h: q > 0.4 ? "open" : "rest", abs: lerp(104, -38, q), el: [-1, 0.6] }); }
    else if (t < c.rip2 + 0.02) { const q = E(c.psst - 0.2, c.psst - 0.04, t, eo), ti = E(c.water - 0.06, c.water + 0.1, t, sm3), op = E(c.rip - 0.02, c.rip + 0.16, t, sm3), P = mvp(mvp(belly, bot, q), belly, op), o = { el: [-1, 0.8], abs: lerp(-8, -112, ti) }; A(0, P, { h: op > 0.1 ? "rest" : "none", ...o }); if (op <= 0.1) putH("rDh", "fist", P, lerp(-8, -112, ti), 1.05); }
    else if (t < c.slaps[1] - 0.36) A(0, mvp(belly, kn0, E(c.lie - 0.1, c.lie + 0.06, t)), { h: "rest", abs: t > c.lie - 0.02 ? 180 : 104, el: [-1, t > c.lie - 0.02 ? 1 : 0.5] });
    else { const a = E(c.slaps[1] - 0.24, c.slaps[1] - 0.08, t, eo), b = E(c.slaps[1] - 0.1, c.slaps[1], t, lin), n = nemaP(t); A(0, mvp(mvp(mvp(mvp(kn0, [548, 1290], E(c.slaps[1] - 0.36, c.slaps[1] - 0.24, t)), [636, 1050], a), hp(D, 14, 134), b), onH(tD.p, 9, 6, 8), n), { h: "fist", el: [-1, 0.5] }); }
    /* outer arm: the key; the finger on the lips; "cover me"; twirls his moustache; the phone; his own brow */
    const lips = hf(D, 80, 124), cheek = hf(D, 116, 130);
    if (t < c.pst - 0.16) A(1, onH([keyH], 0, 0, -16 * E(c.dini, c.dini + 0.08, t)), { h: t < c.key ? "fist" : "open", abs: t < c.key ? 0 : 150, m: 1, el: [1, 1] });
    else if (t < c.lay + 0.12) { const q = E(c.pst - 0.16, c.pst + 0.02, t, eo), z = E(c.ask, c.ask + 0.12, t), j = 15 * (pulse(t, c.ask + 0.12, 0.13) + pulse(t, c.ask + 0.26, 0.13)), P1 = tipH(lips, 1), P2x = tipH([cheek[0] + 22 - j, cheek[1] + 3 + 0.5 * j], -44); A(1, mvp(mvp(keyH, P1, q), P2x, z), { h: q > 0.25 ? "point" : "open", abs: lerp(lerp(60, 1, q), -44, z), m: 0, el: [1, 0.9] }); }
    else if (t < c.up) A(1, mvp(tipH([cheek[0] + 22, cheek[1] + 3], -44), belly1, E(c.lay + 0.12, c.lay + 0.34, t)), { h: "rest", abs: -104, el: [1, 0.5] });
    else if (t < c.mus - 0.04) A(1, mvp(belly1, aR, E(c.psst - 0.14, c.psst, t)), { h: "rest", abs: t < c.psst - 0.07 ? -104 : 184, m: t < c.psst - 0.07 ? 0 : 1, el: [1, 0.5] });
    else if (t < c.pho + 0.06) { const mu = hp(D, 80, 137), r = -36 + 10 * sin((t - c.mus) * 12), q = E(c.mus - 0.04, c.mus + 0.13, t, eo), z = E(c.lie - 0.08, c.lie + 0.07, t), r4 = E(c.pho - 0.1, c.pho + 0.06, t, sm3), P = [mu[0] - 82 * sin(r * D2R), mu[1] + 82 * cos(r * D2R)]; A(1, mvp(mvp(mvp(aR, P, q), kn1, z), [952, 1500], r4), { h: q > 0.3 && z < 0.5 ? "pinch" : "rest", abs: q > 0.3 && z < 0.5 ? r : 184, m: q > 0.3 && z < 0.5 ? 0 : 1, el: [1, 0.8] }); }
    else if (t < c.iskr + 0.36) { A(1, null); phoneArm("rDya", DIN, D, 1, t, [876, 1330], c.tapD); }
    else if (t < c.own - 0.12) A(1, mvp([952, 1500], kn1, E(c.iskr + 0.36, c.iskr + 0.6, t)), { h: "rest", abs: 184, m: 1, el: [1, 0.4] });
    else if (t < c.slaps[1] - 0.06) { const tip = hf(D, 103, 83), up1 = E(c.own - 0.12, c.own + 0.06, t, eo), o1 = E(c.bell - 0.02, c.bell + 0.1, t, lin), o2 = E(c.bell + 0.06, c.bell + 0.26, t, eo), q = up1 * (1 - o2), P = tipH([tip[0] + 5 + 6 * sin((t - c.own) * 15), tip[1] + 3], -30); A(1, mvp(mvp(kn1, P, up1), mvp([1030, 1110], kn1, o2), o1), { h: q > 0.3 ? "point" : "rest", abs: q > 0.3 ? -30 : 184, m: q > 0.3 ? 0 : 1, el: [1, 0.7] }); }
    else { const n = nemaP(t); A(1, mvp(mvp(kn1, hp(D, 146, 134), E(c.slaps[1] - 0.06, c.slaps[1] + 0.04, t)), onH(tD.p, 7, -6, 8), n), { h: "fist", el: [1, 0.5] }); }
  }
  const SPR = [0, 0.25], spT = (t) => SPR.reduce((a, d) => a + pulse(t, c.psst + d - 0.05, 0.15), 0);
  function spray(t, H, D) {
    const on = inW(t, c.psst - 0.16, c.rip + 0.12), q = on ? E(c.psst - 0.16, c.psst - 0.05, t) * (1 - E(c.rip - 0.08, c.rip + 0.1, t)) : 0, ti = E(c.water - 0.06, c.water + 0.1, t, sm3), r = lerp(-6, -118, ti), B = [520, 1150]; setO("rGb", q); if (q > 0) { setT("rGb", `translate(${f1(B[0] - 30 * ti)} ${f1(B[1] + spT(t) * 3 + 18 * ti)}) rotate(${f1(r)}) scale(${(1.12 * lerp(0.7, 1, E(c.psst - 0.16, c.psst - 0.05, t, eo))).toFixed(3)})`); setT("rGc", `translate(0 ${f1(12 * spT(t))})`); }
    for (let i = 0; i < 14; i++) { const t0 = c.psst + SPR[i < 7 ? 0 : 1], u = (t - t0) / 0.6, k = i % 7, on2 = u > 0 && u < 1; setO("rMs" + i, on2 ? 1 - u * u : 0); if (on2) { const e = eo(clamp(u * 1.1)), a = (-174 + (k - 3) * 11) * D2R, R = 14 + 168 * e * (0.55 + 0.13 * ((k * 3) % 7)); setT("rMs" + i, `translate(${f1(486 + cos(a) * R)} ${f1(1084 + sin(a) * R + 24 * u * u)}) scale(${(0.6 + 0.8 * e).toFixed(2)})`); } }
    for (let i = 0; i < 5; i++) { const u = (t - c.water - 0.02 - i * 0.085) / 0.44, on3 = u > 0 && u < 1; setO("rDr" + i, on3 ? 1 : 0); if (on3) setT("rDr" + i, `translate(${f1(424 + (i % 2 ? 7 : -7))} ${f1(1202 + 50 * u + 460 * u * u)}) scale(${(1 + 0.25 * (i % 2)).toFixed(2)})`); }
  }
  function key(t) {
    if (t > c.dive + 1.2 && t < c.out) return setO("rKy", 0); setO("rKy", 1); const fl = 1738, h0 = 1306, u = clamp((t - c.key) / 0.35), y = lerp(h0 - 16 * E(c.dini, c.dini + 0.08, t), fl, u * u), b = t > c.key + 0.35 ? Math.abs(sin((t - c.key - 0.35) * 15)) * 34 * Math.exp(-(t - c.key - 0.35) * 9) : 0;
    const r = t < c.key ? 7 * sin(t * 2.4) : lerp(7 * sin(c.key * 2.4), 97, E(c.key, c.key + 0.42, t, lin)); setT("rKy", `translate(${f1(966 - 40 * u)} ${f1(y - b)}) rotate(${f1(r)}) scale(1.700)`);
  }
  function armsK(t, H, D, K, tD, tK) {
    const F = (s, P, o) => arm("rKxa", KEN, K, s, P, o), B = (s, P, o) => arm("rKba", KEN, K, s, P, { h: "none", ...o }), C = (s, P, o) => arm("rKca", KEN, K, s, P, o);
    F(0); F(1); B(0); B(1); C(0); C(1); ["rKh0", "rKh1"].forEach((q) => setO(q, 0));
    const lo0 = [K.X - 112, 1290], lo1 = [K.X + 112, 1290], rest0 = () => B(0, lo0, { el: [-1, 0.4] }), rest1 = () => B(1, lo1, { el: [1, 0.4] });
    /* 1. the folded towel in both hands; up, over Dino's head from behind, down over his face: the hands hold the two upper corners all the way, the arms come over his hair */
    if (t < c.lay) { const a = [tD.p[11][0] + 6, tD.p[11][1] + 14], b = [tD.p[5][0] - 6, tD.p[5][1] + 14]; B(0, a, { el: [-1, 0.4], len: 0.9 }); B(1, b, { el: [1, 0.4], len: 0.9 }); putH("rKh0", "fist", a, 78, 0.96); putH("rKh1", "fist", b, -78, 0.96, -1); return; }
    if (t < c.laid + 0.6) { const q = E(c.lay, c.lay + 0.16, t), go = E(c.laid - 0.04, c.laid + 0.12, t, eo), z = E(c.laid + 0.1, c.laid + 0.5, t, sm3), fr = t < c.laid - 0.02, u = E(c.lay + 0.05, c.lay + 0.3, t) * (1 - z);
      const a0 = mvp([tD.p[11][0] + 6, tD.p[11][1] + 14], [tD.p[0][0] + 4, tD.p[0][1] + 8], q), b0 = mvp([tD.p[5][0] - 6, tD.p[5][1] + 14], [tD.p[4][0] - 4, tD.p[4][1] + 8], q), a = mvp([a0[0] - 34 * go, a0[1] - 46 * go], lo0, z), b = mvp([b0[0] - 10 * go, b0[1] - 74 * go], lo1, z);
      B(0, a, { el: [lerp(-1, 0.1, u), lerp(0.4, 1, u)] }); C(1, b, { el: [lerp(1, 0.35, u), lerp(0.4, -1, u)], h: fr ? "none" : "fist", abs: -16, m: 1 }); if (fr || z < 0.25) putH("rKh0", "fist", a, lerp(78, 16, q), 0.96); if (fr) putH("rKh1", "fist", b, lerp(-78, -16, q), 0.96, -1); return; }
    /* 4. he takes the wrist between two fingers and turns the finger the right way */
    if (inW(t, c.fix - 0.3, c.four + 0.1)) { const q = E(c.fix - 0.3, c.fix - 0.08, t, eo), P = wrongFinger(t), z = E(c.four - 0.14, c.four + 0.1, t, sm3), a = P.r * D2R, G = [P.H[0] - 30 * sin(a) + lerp(68, 26, P.f), P.H[1] + 30 * cos(a) + lerp(22, 76, P.f)]; F(1, mvp(mvp([664, 1270], G, q), lo1, z), { h: "pinch", abs: lerp(-74, -34, P.f), el: [1, 0.75], len: 1.36 }); rest0(); return; }
    /* 5. LAGAO SAM! blows him back: one palm up */
    if (inW(t, c.lie - 0.02, c.pho + 0.16)) { const q = E(c.lie - 0.02, c.lie + 0.1, t, eo) * (1 - E(c.pho - 0.06, c.pho + 0.16, t)); B(0, mvp(lo0, [720, 1090], q), { el: [-1, 0.4] }); C(1, mvp(lo1, [K.X + 236, K.Y + 96], q), { h: q > 0.3 ? "open" : "fist", abs: 24, m: 1, hs: 1.1, el: [1, 0.7] }); return; }
    /* 6. the phone: his arm is drawn with it, in front of the scene (peskir-picture.js); the other one rests behind the chair */
    if (inW(t, c.kph, c.kdn + 0.3)) { rest1(); return; }
    /* 7. the finger lies ON his own brow, slides outward … and shoots off the end past the temple; the hand drops at once */
    if (inW(t, c.con - 0.3, c.turn + 0.3)) { const by = 82 + (K.by || 0), a = hf(K, 92, by + 2), b = hf(K, 110, by + 2), m = hf(K, 97, by + 2), e = hp(K, 168, 58), u = E(c.con - 0.3, c.con - 0.06, t, eo), d1 = E(c.con + 0.05, c.slit + 0.1, t, sm3), re = E(c.slip - 0.36, c.slip - 0.18, t), d2 = E(c.slip - 0.14, c.slip + 0.12, t, lin), sl = E(c.slip + 0.12, c.slip + 0.18, t, lin), dn = E(c.slip + 0.22, c.slip + 0.5, t, sm3), tip = mvp(mvp(mvp(a, b, d1 * (1 - re)), hf(K, 113, by + 2), d2 * re), e, sl), r = lerp(-72, -30, sl), lo = [K.X + 128, 1250], ch = bp(K, 92, 236), z = E(c.turn, c.turn + 0.28, t, sm3); rest0(); C(1, mvp(mvp(mvp(lo, tipH([tip[0] + 6, tip[1]], r), u), ch, dn), lo1, z), { h: dn > 0.6 ? "fist" : "point", abs: lerp(r, -66, dn), el: [1, 1] }); return; }
    /* 8. saved by the bell */
    if (inW(t, LS("l17") - 0.14, c.back - 0.02)) { const q = E(LS("l17") - 0.14, LS("l17") + 0.04, t, eo), fr = E(w("l18", 2), w("l18", 2) + 0.1, t); rest0(); C(1, mvp(lo1, [K.X + 196, K.Y - 44], q), { h: "wave", abs: 14 + 14 * sin((t - LS("l17")) * 17) * (1 - fr), m: 1, el: [1, 0.6] }); return; }
    /* 9. his own towel, in his own two hands */
    if (t >= c.slaps[2] - 0.36) { const a = E(c.slaps[2] - 0.36, c.slaps[2] - 0.2, t, eo), n = nemaP(t), g0 = mvp([tK.p[0][0] + 4, tK.p[0][1] + 8], hp(K, 14, 132), E(c.slaps[2] - 0.1, c.slaps[2], t, lin)), g1 = mvp([tK.p[4][0] - 4, tK.p[4][1] + 8], hp(K, 146, 132), E(c.slaps[2] - 0.1, c.slaps[2], t, lin)), o = { h: "fist", el: [-0.8, 1], min: 0.62 }; C(0, mvp(mvp(lo0, g0, a), onH(tK.p, 9, 6, 8), n), o); C(1, mvp(mvp(lo1, g1, a), onH(tK.p, 7, -6, 8), n), { ...o, el: [0.8, 1] }); return; }
    rest0(); rest1();
  }
  function neighbour(t) {
    const q = E(c.door + 0.02, c.door + 0.4, t, eo), sp = say2(t, "l18"), o = body(t, 3.1, { X: 1452 - 52 * q, Y: 612, s: 1.96, lean: -2 - 6 * q, head: 3, look: -7, lookY: 3, turn: -0.4, mood: "glad" }, [[LS("l18") - 0.02, 0.16, { head: -7 }], [w("l18", 3), 0.16, { head: 3 }]]); o.legL = o.legR = o.lean; if (sp > 0.5) o.mood = "joy"; o.blink = inW(t, c.amra + 0.5, c.amra + 0.6) ? 1 : 0; stand(o); show("rN", o); setT("rBl", `rotate(${f1(spring(t, c.bell, 34, 26, 2.2))})`);
    /* she holds on to the door frame: the fingers come round its edge */
    arm("rNxa", NEI, o, 0, mvp([1300, 960], [1206, 886], q), { h: "fist", abs: 4, hs: 1.05, el: [-0.2, 1] }); arm("rNxa", NEI, o, 1, bp(o, 138, 300), { h: "flat", abs: 178, el: [1, 0.3] });
  }
  return { pose, st, HX, DX, SY, S };
};
