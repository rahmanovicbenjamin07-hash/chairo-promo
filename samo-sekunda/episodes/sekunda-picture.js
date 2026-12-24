/* episodes/sekunda-picture.js: the picture (Z.picture), a pure function of t. Every time is a cue from the voice (timing.js ← tools/build.py).
   state: seatH(t) = the height of Tarik's seat; one block per character reads the cues; shot(t) = the camera.
   Fixed for the whole film: Kenan's clipper = his viewer-LEFT hand, his phone = his viewer-RIGHT hand; Tarik's phone = his viewer-left hand;
   Haris and Sara hold the phone with the viewer-left hand and lift the finger with the viewer-right hand. */
window.Z.picture = function (W) {
  const Z = window.Z;
  const { E, e3, eo, lerp, clamp, f1, sm, blink, setA, setT, setO, byId, rect, circ, path, line, svgAt, planks, clockG, poseClock, zArm, drawArm, shoulder, cam, mixC, LS, LE, c, DUR } = W;
  const C = W.COL, G = C.G, g = C.g, L = CAST.LOOK, H = HANDS, FY = G.FY, SIT = 60, HSIT = 44, KX0 = 212, KY = 652, HX = C.SOFA.x, SX = -290, SY = 650;
  const sm01 = (x) => x * x * (3 - 2 * x);
  const CLK = [80, 66, 34], SKY = 2600, HI = 3900, HF = 850, AX = -215, AUP = 128, DX = 212, DUP = -150, LEA = ["#8E3F33", "#74322A"];
  const skin = (n) => L[n].skin, inr = (t, a, b) => t >= a && t < b, mix2 = (A, B, q) => A.map((v, i) => lerp(v, B[i], q));
  /* kf(t, v0, [[at, dur, value, ease?], …]): one eased move after another */
  const kf = (t, v, K) => { let o = v; for (const [a, d, to, f] of K) { if (t < a) break; const q = E(a, a + d, t, f || e3); o = Array.isArray(to) ? mix2(o, to, q) : lerp(o, to, q); } return o; };
  const at = (t, v, K) => { let o = v; for (const [a, x] of K) if (t >= a) o = x; return o; };
  const nod = (t, ids) => { for (const i of ids) if (t >= LS(i) && t < LE(i)) return 1.7 * Math.sin((t - LS(i)) * 15) * Math.min(1, (LE(i) - t) * 8); return 0; };

  /* ================= the seat ================= */
  const jump = (x) => 1 - Math.pow(1 - x, 3), ride = (x) => 1 - Math.pow(1 - x, 2.1), fall = (x) => 0.35 * x + 0.65 * x * x;
  /* one small step: a quick push that runs out into a slow rise until the next one, so the climb never stands still */
  const step = (x) => 0.3 * x + 0.7 * sm(0, 0.62, x);
  const UP = c.up5 + 0.14, BIG = [[c.P0, 0.22, 44], [c.P1, 0.24, 48], [c.P2, 0.24, 50], [c.P3, c.P3e - c.P3, HF - 14, ride], [c.P4, c.P4e - c.P4, SKY - 32, ride], [c.P5, 0.24, 130], [UP, 0.42, HI - 20, (x) => x * x]];
  /* EV: every step, big and small, in order: [t, dur, from, to, curve]. The big ones are heights reached (ride, UP) or jumps on top of the climb */
  const EV = []; { let h = 0; [...BIG.map((b) => [...b, 1]), ...Z.T.steps.map(([a, d]) => [a, d, a < c.P0 ? 11 : a < c.P2 ? 9 : a < c.P3 ? 7 : a < c.P4 ? 8 : 6, step, 0])].sort((a, b) => a[0] - b[0]).forEach((e) => { const big = e[e.length - 1], f = typeof e[3] === "function" ? e[3] : jump, to = big && typeof e[3] === "function" ? e[2] : h + e[2]; EV.push([e[0], e[1], h, to, f, big]); h = to; }); }
  const climb = (t) => { let h = 0; for (const [a, d, h0, h1, f] of EV) { if (t < a) break; h = h0 + (h1 - h0) * f(clamp((t - a) / d)); } return h; }, HTOP = climb(c.drop);
  function seatH(t) {
    if (t >= c.drop) return t < c.thud ? HTOP * (1 - fall((t - c.drop) / (c.thud - c.drop))) : Math.max(0, 16 * Math.sin(Math.min(1, (t - c.thud) / 0.2) * Math.PI));
    return climb(t);
  }
  /* the foot on the pedal: [small, big] 0→1 pressed, and the lift before a big one */
  function pedal(t) { let s = 0, b = 0, w = 0; for (const [a, d, , , , big] of EV) { if (t < a - 0.3) break; const q = E(a - 0.07, a + 0.09, t) * (1 - E(a + 0.15, a + Math.max(0.3, Math.min(d, 0.6)) - 0.1, t)); if (big && a !== UP) { b = Math.max(b, q); w = Math.max(w, E(a - 0.28, a - 0.1, t) * (1 - E(a - 0.08, a + 0.03, t))); } else if (!big) s = Math.max(s, q); } return [s * (1 - w), b, w]; }
  /* when his hair reaches height y on the way up */
  const when = (y, a, b) => { for (let t = a; t < b; t += 1 / 240) if (276 - seatH(t) <= y) return t; return b; };
  const B1 = when(-6, c.P3 - 0.02, c.P3e), B1f = when(-150, c.P3, c.P3e), B2 = when(-886, c.P4, c.P4e), B2f = when(-1040, c.P4, c.P4e);
  const pass = (y) => { for (let t = c.drop; t < c.thud; t += 1 / 240) if (640 - seatH(t) >= y) return t; return c.thud; }, D2 = pass(-1080), D1 = pass(-200), DP = pass(640 - SKY - DUP - 230);

  /* plaster and bricks that fly out of a hole: a pure function of the time since it broke */
  const jit = (i, s) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
  const BURST = [["b1", B1, -4, 1, 16], ["b1f", B1f, -184, -1, 12], ["b2", B2, -884, 1, 14], ["b2f", B2f, -1066, -1, 16], ["d2", D2, -884, 1, 7], ["d1", D1, -6, 1, 9], ["th", c.thud, 640, -1, 0], ["tc", c.thud + 0.04, -10, 1, 14]];
  const bits = BURST.map(([id, , , , n], k) => g(id, Array.from({ length: n }, (_, i) => { const r = 9 + 17 * jit(i, k), q = Array.from({ length: 6 }, (_, j) => { const a = j / 6 * 6.283, m = r * (0.7 + 0.45 * jit(j + i * 7, k)); return `${j ? "L" : "M"}${f1(m * Math.cos(a))} ${f1(m * 0.75 * Math.sin(a))}`; }).join(" "); return `<g>${path(q + "Z", ["#F4EFE3", "#E4DAC6", "#B9634A"][i % 3])}</g>`; }).join("") + [0, 1, 2, 3, 4, 5].map((i) => circ(0, 0, 40, i % 2 ? "#F3ECDF" : "#E6DCCB", 'class="pf"')).join(""), 'opacity="0"')).join("");
  function burst(t) { BURST.forEach(([id, t0, y0, dir, n], k) => { const u = t - t0, on = u >= 0 && u < 1.1; setO(id, on ? 1 : 0); if (!on) return; const K = byId(id).children;
      for (let i = 0; i < n; i++) { const a = jit(i, k + 20), vx = (a - 0.5) * 760, vy = dir > 0 ? -60 + 160 * jit(i, k + 3) : -420 - 420 * jit(i, k + 3), x = (a - 0.5) * 250 + vx * u, y = y0 + vy * u + 1100 * u * u; K[i].setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(400 * (jit(i, k + 5) - 0.5) * u)})`); K[i].setAttribute("opacity", dir < 0 && vy + 2200 * u > 0 && y > y0 + 40 ? 0 : 1); }
      for (let i = 0; i < 6; i++) { const e = K[n + i], q = eo(clamp(u / 0.8)), sd = i % 2 ? 1 : -1; e.setAttribute("cx", f1(sd * (90 + 34 * i + 130 * q))); e.setAttribute("cy", f1(y0 + (id === "th" ? 26 : 0) - 18 * q * (i % 3))); e.setAttribute("r", f1((16 + 9 * (i % 3)) * (0.5 + 1.1 * q))); e.setAttribute("opacity", (0.75 * (1 - q)).toFixed(3)); } }); }

  /* ================= the set ================= */
  const box = (id, b) => `<div id="${id}" style="position:absolute;left:0;top:0;width:0;height:0">${b}</div>`;
  const client = (p, look, o) => box(`${p}G`, box(`${p}F`, svgAt(-300, 100, 600, 700, C.chairBack(o.l1, o.l2)) + P2.el(p, look, 0, FY)
    + svgAt(-300, 100, 600, 700, C.shins(look.pants) + C.chairFront(o.l1, o.l2) + zArm(`${p}L`, look.shirt, look.skin, 28) + zArm(`${p}R`, look.shirt, look.skin, 28) + C.cape(o.c1, o.c2) + (o.over || "") + g(`${p}HL`, "") + g(`${p}HR`, "")) + (o.rig ? `<div id="${p}P"></div>` : ""))
    + (o.back ? svgAt(-300, 100, 600, 700, g(`${p}Bk`, C.seatBack(o.l1, o.l2, look.hairC, o.c1), 'opacity="0"')) : ""));
  /* ---- the quake (round 6). Three drawings per man, each for its own shot: seatedQ = he sits on his pole and tips out; flyer = he falls through the hole,
     belly first, limbs out; lying = flat on his face, seen from above: the back of the head, the cape like a blanket, the shoes out */
  const ell = W.ell, SOLE = "#3A3A3E", limb = (id, d, col, w) => path(d, "none", `${id ? `id="${id}" ` : ""}stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
  const palm = (x, y, r, sk) => `<g transform="translate(${x} ${y}) rotate(${r})">${[-24, -8, 8, 24].map((a) => `<path d="M0 0 L${f1(24 * Math.cos(a / 57.3))} ${f1(24 * Math.sin(a / 57.3))}" stroke="${sk}" stroke-width="8.5" stroke-linecap="round"/>`).join("")}<path d="M0 0 L6 -19" stroke="${sk}" stroke-width="8.5" stroke-linecap="round"/><circle r="13" fill="${sk}"/></g>`;
  const seatedQ = (p, look, o) => box(`${p}W`, poleG(p + "Pole") + box(`${p}C`, svgAt(-300, 100, 600, 700, C.chairBack(o.l1, o.l2) + rect(-62, 652, 124, 12, W.CHROME2, 6) + rect(-8, 616, 16, 40, W.CHROME2) + C.chairFront(o.l1, o.l2))))
    + box(`${p}M`, svgAt(-300, 100, 600, 700, [-1, 1].map((q) => rect(q * 27 - 16, 556, 32, 84, look.pants, 12) + ell(q * 29, 644, 23, 10, "#1c1c1c")).join("")) + P2.el(p, look, 0, FY) + svgAt(-300, 100, 600, 700, zArm(`${p}L`, look.shirt, look.skin, 28) + zArm(`${p}R`, look.shirt, look.skin, 28) + C.cape(o.c1, o.c2) + (o.over || "") + g(`${p}HL`, "") + g(`${p}HR`, "")));
  /* flies to the right: the head at +x */
  const flyer = (p, look, o) => box(`${p}G`, svgAt(-320, -260, 640, 520, g(`${p}L1`, limb("", "M-84 -8 L-150 -30 L-196 -8", look.pants, 30) + `<g transform="translate(-204 -4) rotate(70)">${ell(0, 0, 22, 11, "#1c1c1c")}</g>`) + g(`${p}A1`, limb("", "M66 -14 L112 -74", look.shirt, 28) + limb("", "M112 -74 L150 -104", look.skin, 21) + palm(156, -110, -40, look.skin)))
    + svgAt(-320, -260, 640, 520, g(`${p}L2`, limb("", "M-84 26 L-148 40 L-190 74", look.pants, 32) + `<g transform="translate(-196 80) rotate(50)">${ell(0, 0, 23, 11, "#1c1c1c")}</g>`)
      + path("M104 -30 Q60 -62 6 -66 Q-54 -98 -128 -92 Q-112 -70 -132 -52 Q-112 -34 -134 -12 Q-114 6 -130 28 Q-104 34 -100 54 Q-40 62 10 56 Q66 54 104 26 Q112 -2 104 -30Z", o.c1) + line("M60 -40 Q-10 -50 -92 -66 M56 -8 Q-20 -14 -100 -12 M54 26 Q-10 32 -80 30", "rgba(0,0,0,.10)", 7) + path("M92 -34 Q114 -4 92 30 L108 30 Q128 -4 108 -34Z", o.c2)
      + g(`${p}A2`, limb("", "M62 28 L104 84", look.shirt, 28) + limb("", "M104 84 L146 104", look.skin, 21) + palm(152, 107, 25, look.skin)))
    + `<div class="flyH" id="${p}H" style="position:absolute;left:0;top:0">${P2.el(p, look, 140, 316)}</div>` + (o.beardF ? svgAt(-320, -260, 640, 520, g(`${p}B`, o.beardF)) : ""));
  /* on the floor, seen a little from above: the head at +x, 0 = the middle of the body on the floor */
  const lying = (p, look, o) => { const cy = 0.74, back = P2.svgBack(p + "hd", look), hd = back.slice(back.indexOf('<g class="head">'), back.lastIndexOf("</g></g>")) + "</g>";
    const sole = (id, x, y, r) => g(id, limb("", `M-84 ${y * 0.7} L${x + 6} ${y}`, look.pants, 31) + `<g transform="translate(${x - 12} ${y}) rotate(${r})">${rect(-15, -13, 34, 26, "#1c1c1c", 12) + rect(-17, -11, 13, 22, SOLE, 6)}</g>`);
    return box(`${p}G`, svgAt(-320, -260, 640, 520, ell(-6, 24, 206, 54, "rgba(60,35,15,.20)") + (o.beard || "")
      + sole(`${p}S1`, -160, -26, 14) + sole(`${p}S2`, -164, 26, -12)
      + limb("", "M58 -40 L98 -82", look.shirt, 27) + limb("", "M98 -82 L146 -88", look.skin, 20) + palm(152, -88, -8, look.skin) + limb("", "M58 40 L92 78", look.shirt, 27) + limb("", "M92 78 L140 86", look.skin, 20) + palm(146, 87, 10, look.skin)
      + g(`${p}Cp`, path("M88 -34 Q74 -58 34 -62 Q-30 -84 -112 -76 Q-104 -58 -126 -46 Q-112 -26 -134 -8 Q-114 10 -132 30 Q-108 40 -114 66 Q-70 78 -44 68 Q0 80 34 60 Q74 56 88 32 Q98 0 88 -34Z", o.c1) + path("M34 60 Q74 56 88 32 Q98 0 88 -34 Q70 20 -20 44 Q-80 54 -114 50 L-114 66 Q-70 78 -44 68 Q0 80 34 60Z", "rgba(0,0,0,.07)") + line("M50 -36 Q-20 -46 -98 -52 M44 -4 Q-30 -10 -110 -8 M44 28 Q-20 38 -92 36", "rgba(0,0,0,.11)", 7)
        + path("M78 -36 Q94 0 78 34 L94 32 Q110 0 94 -36Z", o.c2))
      + rect(84, -13, 30, 26, look.skin, 8) + `<g id="${p}Hd"><g transform="translate(140 -8) scale(1 ${cy + 0.14}) rotate(90) translate(-80 -100)">${hd}</g></g>`));
  };
  const fan = `<g transform="translate(130 -8) scale(1.22) translate(-130 8)">${path("M116 -8 Q150 22 142 66 Q152 60 160 74 Q168 62 178 72 Q184 56 196 62 Q198 46 210 46 Q206 34 218 26 Q200 0 176 -14Z", "#B4582A") + line("M146 14 Q160 36 158 62 M158 8 Q178 28 180 56 M168 2 Q190 16 200 38", "#97451E", 5)}</g>`;
  const beardF = path("M96 36 Q70 60 20 62 Q-34 60 -78 84 Q-58 98 -22 98 Q40 104 92 84 Q132 74 150 52Z", "#B4582A") + line("M86 58 Q30 72 -40 80 M100 68 Q50 88 0 90", "#97451E", 5);
  /* a dust puff + crumbs that jump where a body lands */
  const splat = (id) => g(id, Array.from({ length: 10 }, (_, i) => circ(0, 0, 30, i % 2 ? "#F3ECDF" : "#E3D8C4")).join("") + Array.from({ length: 7 }, (_, i) => path(`M-9 3 L-3 -8 L8 -5 L10 5 L0 9Z`, i % 3 ? "#F4EFE3" : "#B9634A")).join(""), 'opacity="0"');
  const poleG = (id) => svgAt(-100, -5000, 200, 5700, g(id, ""));
  const ADN = { l1: "#2E5D59", l2: "#264D4A", c1: "#EFE4CF", c2: "#D8C8A8" }, DIN = { l1: "#3B3F4A", l2: "#2E313A", c1: "#4F9470", c2: "#DDEBDD" }, TAR = { l1: LEA[0], l2: LEA[1], c1: "#2F62A8", c2: "#DCE7F2" };
  const CUTD = c.drop - 0.1, REV = c.cld + 0.24;
  const sky = (t) => t >= c.P4 && !shopT(t) && !flatT(t) && t < c.thud - 0.3;
  const shopT = (t) => t < B1f || inr(t, c.shopA, c.up5) || inr(t, c.split, c.app) || inr(t, c.fly, CUTD) || t >= D1, flatT = (t) => inr(t, B1f, c.P4) || inr(t, c.app, c.fly);
  const upT = (t) => t >= REV && t < D2 && !shopT(t) && !flatT(t);

  W.SET.column = () => {
    const A = [], add = (Z, html, on) => A.push({ Z, html, on });
    add(20000, C.sky(), sky);
    add(4000, C.lay(-1570, 0, 3.47, C.cityFar()), sky); add(3000, C.lay(-1545, 0, 2.47, C.cityMid()), sky); add(2200, C.lay(-1500, 0, 1.67, C.cityNear()), sky);
    add(2100, ["x1", "x2"].map((p, i) => box(`${p}W`, poleG(p + "Pole") + client(p, L[p], { l1: LEA[0], l2: LEA[1], c1: ["#E0A93A", "#C8553D"][i], c2: "#F7F3E8" }))).join(""), upT);
    add(1500, svgAt(-1200, -4600, 2400, 3200, g("cbA", C.cloud("cA", 420)) + g("cbB", C.cloud("cB", 360)) + g("cbC", C.cloud("cE", 250)) + g("cbD", C.cloud("cF", 520)) + g("bird", C.birds())), sky);
    add(1000, svgAt(-2600, -1500, 5200, 3400, C.roofArt() + C.flatWall() + C.slabArt(G.C2, C.S2) + C.shopWall() + planks(600, 1700, 640, { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58" }) + C.slabArt(G.C1, C.S1) + C.rug() + C.holes(2, G.C2) + C.holes(1, G.C1) + C.bench() + g("clkW", clockG("clk", ...CLK)) + C.flatLamp()));
    add(1130, box("adnW", poleG("adnPole") + client("adn", L.adnan, ADN)), upT);
    add(1000, svgAt(-600, -500, 700, 400, C.sofaBack()) + P2.el("har", L.haris, HX, G.F2) + svgAt(-700, -700, 900, 600, C.sofaFront() + C.lap(HX, G.F2, L.haris.pants) + zArm("harL", L.haris.shirt, L.haris.skin, 30) + zArm("harR", L.haris.shirt, L.haris.skin, 30) + g("harHL", "") + g("harHR", "")) + `<div id="harP"></div>`);
    add(1000, P2.el("sar", L.sara, SX, SY) + svgAt(-700, 0, 800, 800, zArm("sarL", L.sara.shirt, L.sara.skin, 28) + zArm("sarR", L.sara.shirt, L.sara.skin, 28) + g("sarHL", "") + g("sarHR", "")), (t) => t >= c.door);
    add(1000, flyer("adF", L.adnan, ADN) + flyer("diF", L.dino, { ...DIN, beardF }), (t) => inr(t, c.q1, c.di));
    add(1000, svgAt(-300, 0, 600, 800, C.lamp() + g("rub", C.rubble(), 'opacity="0"') + g("tuft", C.tufts(), 'opacity="0"')) + poleG("tarPole") + svgAt(-300, 500, 600, 300, C.base()));
    add(1000, client("tar", L.tarik, { ...TAR, rig: 1, back: 1 }));
    add(1000, svgAt(-1200, -2200, 2400, 3200, bits));
    add(1000, box("dinW", poleG("dinPole") + client("din", L.dino, { ...DIN, over: g("dinB", CAST.beardLap()) })), upT);
    add(1000, P2.el("ken", L.kenan, KX0, KY) + svgAt(-400, -100, 1400, 900, g("kTool", H.clipper()) + zArm("kenL", L.kenan.shirt, L.kenan.skin, 30) + zArm("kenR", L.kenan.shirt, L.kenan.skin, 30) + g("kenHL", "") + g("kenHR", "") + g("clips", Array.from({ length: 15 }, (_, i) => `<g>${line("M-9 2 Q-2 -6 10 -2 M-6 6 Q2 0 9 5", "#6A4022", 3.4)}</g>`).join(""), 'opacity="0"')) + "", (t) => shopT(t));
    add(1000, lying("adL", L.adnan, ADN) + flyer("dgF", L.dino, { ...DIN, beardF }) + lying("diL", L.dino, { ...DIN, beard: fan }) + svgAt(-1200, -200, 2400, 1300, splat("spA") + splat("spD")), (t) => t >= c.ad);
    add(1000, svgAt(-600, 400, 1200, 500, g("ringD", Array.from({ length: 16 }, (_, i) => circ(0, 0, 20, i % 2 ? "#F3ECDF" : "#E3D8C4")).join(""), 'opacity="0"')), (t) => inr(t, c.thud, c.thud + 0.7));
    /* the push itself (lib/notif.js, the real card): it leaves Haris's phone, falls through the hole and lands beside Kenan's */
    add(1000, `<div id="pushW" style="position:absolute;left:0;top:0;width:0;height:0"><div style="position:absolute;left:-157px;top:-42px;width:314px;height:84px">${ChairoNotif.html({ id: "push", title: "Novi termin", body: "Haris: Fade, pet 16.4. u 17:00", top: 0 })}</div></div>`, (t) => inr(t, c.fly, c.shelf + 0.26));
    add(990, svgAt(-1200, -3400, 2400, 2000, g("cfA", C.cloud("cC", 380)) + g("cfB", C.cloud("cD", 560))), sky);
    add(900, svgAt(-3000, -4200, 6000, 4000, g("bank", C.bank())), (t) => inr(t, c.cld, c.cld + 0.8));
    return A;
  };
  /* the high sky for the split call (his own set: the column shows the shop below at the same time) */
  W.SET.high = () => [{ Z: 20000, html: C.sky().replace(/skyG/g, "skyH") }, { Z: 1500, html: svgAt(-1200, -5000, 2400, 3200, g("hcA", C.cloud("hA", 420)) + g("hcB", C.cloud("hB", 330)) + g("hcC", C.cloud("hC", 500))) }, { Z: 1000, html: poleG("hiPole") + client("hi", { ...L.tarik, headTop: "" }, TAR) }];

  /* the same high sky again for the quake: only Adnan, Dino and the two far ones; Tarik's pole is gone */
  const QA = { x: -176, y: -SKY - AUP }, QD = { x: 172, y: -SKY - DUP - 40 };
  W.SET.quake = () => [{ Z: 20000, html: C.sky().replace(/skyG/g, "skyQ") }, { Z: 4000, html: C.lay(-1570, 0, 3.47, C.cityFar()) }, { Z: 3000, html: C.lay(-1545, 0, 2.47, C.cityMid()) }, { Z: 2200, html: C.lay(-1500, 0, 1.67, C.cityNear()) },
    { Z: 2100, html: ["y1", "y2"].map((p, i) => box(`${p}W`, poleG(p + "Pole") + client(p, L["x" + (i + 1)], { l1: LEA[0], l2: LEA[1], c1: ["#E0A93A", "#C8553D"][i], c2: "#F7F3E8" }))).join("") },
    { Z: 1500, html: svgAt(-1200, -4600, 2400, 3200, g("qcA", C.cloud("qA", 420)) + g("qcB", C.cloud("qB", 330))) },
    { Z: 1000, html: seatedQ("aq", L.adnan, ADN) }, { Z: 1000, html: seatedQ("dq", L.dino, { ...DIN, over: g("dqB", CAST.beardLap()) }) }];

  /* ================= the camera ================= */
  const headY = (t) => 276 - seatH(t);
  const CA = cam(86, 370, 2.08), CPUMP = cam(76, 306, 1.82), CP2 = cam(84, 250, 1.74), CFLAT = cam(-172, -500, 1.9), CFIN = cam(-184, -484, 2.02), CSKY = cam(-42, -2216, 2.2), CTRIO = cam(-10, -2200, 1.5), CTRIO2 = cam(52, -2196, 1.5);
  const CSHOP = cam(122, 316, 1.95), CGORE = cam(96, 214, 1.95), CFEET = cam(140, 348, 1.98), CTALK = cam(196, 322, 2.35), CAPP0 = cam(-318, -500, 1.8), CAPP = cam(-467, -540, 3.93), CCONF = cam(-438, -541, 3.0), CWIDE = cam(-258, -425, 1.5), CLAND = cam(365, 352, 1.9), CLEV = cam(146, 356, 1.95);
  const CTHUD = cam(70, 336, 1.75), CCUT = cam(246, 430, 1.34), CQ = cam(0, -2185, 1.55), CQ2 = cam(0, -2150, 1.58), CDOOR = cam(-138, 320, 1.98), COUT = cam(-32, 330, 1.5);
  function shot(t) {
    let q; const s = "column";
    if (t < c.P3) q = mixC(mixC(CA, CPUMP, E(c.P1, c.P1 + 0.5, t)), CP2, E(c.P2, c.P2 + 0.3, t));
    else if (t < c.P4) { const u = E(c.P3 - 0.02, c.P3e + 0.1, t, ride); q = mixC(CP2, CFLAT, u); q = mixC(q, CFIN, E(LS("l7") - 0.12, LS("l7") + 0.25, t)); }
    else if (t < c.cld) q = mixC(CFIN, CSKY, E(c.P4, c.P4e + 0.06, t, ride));
    else if (t < c.shopA) q = mixC(mixC(CSKY, CTRIO, E(c.cld + 0.05, c.cld + 0.5, t)), CTRIO2, E(LE("l10") - 0.1, LE("l10") + 0.35, t));
    else if (t < c.up5) q = CSHOP;
    else if (t < c.split) q = CTRIO2;
    else if (t < c.bare) return { s, C: cam(170, 396, 1.72), top: { s: "high", C: cam(14, 352 - HI, 2.0) } };
    /* after "Gore.": up to the hole, a hold, then one move back down with his look when the phone rings; a push-in as he says line 20 */
    else if (t < c.app) q = mixC(mixC(mixC(CSHOP, CGORE, E(LE("l18") + 0.06, LE("l18") + 0.6, t)), CFEET, E(c.ring2 + 0.04, c.ring2 + 0.7, t)), CTALK, E(LS("l20") - 0.12, LS("l20") + 0.5, t));
    else if (t < c.fly) q = mixC(mixC(mixC(CAPP0, CAPP, E(c.app + 0.04, c.app + 0.42, t)), CCONF, E(c.ok, c.ok + 0.32, t)), CWIDE, E(c.pull, c.fly + 0.05, t));
    else if (t < CUTD) q = mixC(mixC(CWIDE, CLAND, E(c.fly + 0.06, c.push + 0.1, t, sm01)), CLEV, E(c.shelf, c.shelf + 0.42, t));
    else if (t < c.thud) { const y = headY(t) + 100, w = E(D1 + 0.02, c.thud, t, (x) => x); q = cam(lerp(lerp(34, -96, sm(DP + 0.1, DP + 0.44, t)), CTHUD.x, w), lerp(y, CTHUD.y, w * w), lerp(1.7, 1.75, w)); if (t < c.drop + 0.12) q = cam(34, headY(t) + 100, 1.7); }
    else if (inr(t, c.q0, c.q1)) { const u = t - c.q0; return { s: "quake", C: { ...mixC(CQ, CQ2, u / 0.88), y: lerp(CQ.y, CQ2.y, u / 0.88) + 7 * Math.exp(-u * 3) * Math.sin(u * 62) } }; }
    else if (t < c.door) { q = mixC(CTHUD, CCUT, E(c.thud + 0.12, c.q0, t)); const J = (a, m, d) => { const u = t - a; return u < 0 ? 0 : m * clamp(1 - u / d) * Math.cos(u * 46); }; q = { ...q, x: q.x + J(c.thud, 7, 0.36) * Math.sin(t * 70), y: q.y - J(c.thud, 30, 0.42) - J(c.ad, 9, 0.2) - J(c.di, 11, 0.22) }; }
    else q = mixC(CDOOR, COUT, E(c.cta - 0.12, c.cta + 0.4, t));
    return { s, C: q };
  }

  /* ================= posing ================= */
  const put = (id, html) => { const e = byId(id); if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const hand = (id, p, r, html) => { if (!html) { setO(id, 0); return; } setO(id, 1); put(id, html); setA(id, "transform", `translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(r)})`); };
  const css = (id, v) => { const e = byId(id); if (e && e.__v !== v) { e.style.transform = v; e.__v = v; } }, tr = (id, x, y) => css(id, `translate(${f1(x)}px,${f1(y)}px)`);
  const rigs = {}, rig = (k, on, cx, cy, sc, r) => { const el = rigs[k].el, v = on ? "visible" : "hidden"; if (el.style.visibility !== v) el.style.visibility = v; if (on) el.style.transform = `translate(${f1(cx)}px,${f1(cy)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`; };
  /* the phone's centre for a hand at p (grip rig, scale sc, turned r; m = -1 for the viewer-right hand) */
  const phC = (p, sc, r, m = 1) => { const a = r * Math.PI / 180, x = 112 * m * sc, y = 512 * sc; return [p[0] - (x * Math.cos(a) - y * Math.sin(a)), p[1] - (x * Math.sin(a) + y * Math.cos(a))]; };
  const face = (o) => ({ look: o.look, lookY: o.lookY || 0, faceX: o.look * 0.6, faceY: (o.lookY || 0) * 0.5, head: o.head, mood: o.mood, blink: o.blink || 0 });

  /* the push on its way: keys [v, x, y, scale, turn], a smooth curve through them */
  const FLY = [[0, -498, -610, 0.5, 0], [0.2, -300, -690, 0.72, 5], [0.46, 84, -400, 0.62, 12], [0.66, 100, -40, 0.5, 8], [1, 462, 262, 1.2, 0]];
  function pushCard(t) {
    if (!inr(t, c.fly, c.shelf + 0.26)) return; const v = clamp((t - c.fly) / (c.push - c.fly)); let i = 0; while (i < 3 && v > FLY[i + 1][0]) i++;
    const A = FLY[i], B = FLY[i + 1], P0 = FLY[Math.max(0, i - 1)], N = FLY[Math.min(4, i + 2)], d = B[0] - A[0], u = (v - A[0]) / d, at4 = (k) => { const m0 = (B[k] - P0[k]) / (B[0] - P0[0]) * d, m1 = i === 3 ? (k === 2 ? 1.2 : 0.2) * (B[k] - A[k]) : (N[k] - A[k]) / (N[0] - A[0]) * d; return (2 * u ** 3 - 3 * u * u + 1) * A[k] + (u ** 3 - 2 * u * u + u) * m0 + (3 * u * u - 2 * u ** 3) * B[k] + (u ** 3 - u * u) * m1; };
    let [x, y, s, r] = [1, 2, 3, 4].map(at4); const g = Math.min(1, 0.3 + (t - c.fly) / 0.12), a = t - c.push; s *= v < 0.2 ? g : 1;
    if (a > 0) { y += 13 * Math.exp(-a * 11) * Math.sin(a * 30); x += a < 0.36 ? 1.6 * Math.sin(a * 120) : 0; }
    const o = E(c.shelf, c.shelf + 0.24, t); x = lerp(x, KX0 + 104, o); y = lerp(y, 330, o); s = lerp(s, 0.12, o);
    css("pushW", `translate(${f1(x)}px,${f1(y)}px) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`); const e = byId("pushW"), op = (1 - E(c.shelf + 0.14, c.shelf + 0.25, t)).toFixed(3); if (e.__o !== op) { e.style.opacity = op; e.__o = op; }
  }

  function tarik(t) {
    const h = seatH(t), turn = E(c.spin, c.spinE, t, (x) => 1 - (1 - x) * (1 - x)), cs = Math.cos(turn * Math.PI * 2), moving = [[c.P0, 0.45], [c.P1, 0.5], [c.P2, 0.5], [c.P3, 0.75], [c.P4, 1.0], [c.up5, 0.8]].some(([a, d]) => inr(t, a - 0.02, a + d));
    css("tarG", `translate(0px,${f1(-h)}px) scale(${(0.52 + 0.48 * Math.abs(cs)).toFixed(3)},1)`); setO("tarBk", cs < 0 ? 1 : 0); byId("tarF").style.visibility = cs < 0 ? "hidden" : "visible";
    C.pole("tarPole", 640, 620 - h);
    const mood = at(t, "dry", [[0.95, "puzzled"], [1.45, "dry"], [LS("l2"), "nervous"], [c.P0, "blank"], [c.P0 + 0.45, "puzzled"], [c.P1, "panic"], [c.P1 + 0.55, "puzzled"], [c.P2, "panic"], [c.P3 + 0.2, "panic"], [c.P3e + 0.12, "puzzled"], [LS("l6"), "cross"], [LS("l7") + 0.3, "dead"], [c.P4, "panic"], [LS("l8") + 0.05, "panic"], [c.cld + 0.15, "puzzled"], [LS("l11") + 0.7, "blank"], [LS("l12"), "cross"], [LS("l13") + 0.12, "blank"], [c.up5 + 0.1, "panic"], [c.lev, "blank"], [c.drop + 0.08, "panic"], [c.thud + 0.4, "blank"], [c.k1, "dry"], [c.spinE, "easy"], [LS("l23"), "easy"], [LS("l24"), "dead"], [c.ring3 + 0.1, "puzzled"], [LS("l25") + 0.25, "panic"]]);
    const look = kf(t, 7, [[0.95, 0.12, 4], [1.4, 0.14, 7], [LS("l2") + 0.6, 0.12, 4], [LS("l2") + 1.05, 0.14, 8], [c.P0, 0.08, 1], [c.P0 + 0.42, 0.14, 9], [c.P0 + 0.7, 0.12, 3], [c.P0 + 1.1, 0.14, 7], [c.P1, 0.08, -3], [c.P1 + 0.5, 0.15, 7], [c.P2, 0.08, 2], [c.P3, 0.1, 0], [c.P3e + 0.05, 0.16, -9], [c.P4, 0.1, 0], [c.msg + 0.02, 0.12, -9], [c.cld, 0.2, -9], [LS("l11") - 0.1, 0.18, 9], [LS("l12"), 0.18, 3], [LS("l13") + 0.1, 0.12, -7], [LS("l13") + 0.35, 0.12, 8], [c.up5, 0.1, 0], [c.lev, 0.1, 4], [c.drop, 0.1, 0], [c.q0 - 0.1, 0.1, 0], [c.q1 + 0.02, 0.1, 8], [c.k3, 0.2, 3], [c.spinE, 0.1, 0], [c.door + 0.12, 0.16, -8]]);
    const lookY = kf(t, -1, [[0.95, 0.12, 4], [1.4, 0.14, -1], [LS("l2") + 0.6, 0.12, 7], [LS("l2") + 1.05, 0.14, 0], [c.P0, 0.08, 7], [c.P0 + 0.42, 0.14, 0], [c.P0 + 0.7, 0.12, 7], [c.P0 + 1.1, 0.14, -1], [c.P1, 0.08, -4], [c.P1 + 0.5, 0.15, 0], [c.P2, 0.08, -5], [c.P3, 0.1, -6], [c.P3e, 0.2, 0], [c.P4, 0.1, -6], [c.msg, 0.15, 1], [c.cld + 0.1, 0.2, -2], [LS("l11") - 0.1, 0.18, 4], [LS("l12"), 0.18, 1], [c.drop, 0.1, 5], [c.q0 - 0.1, 0.1, -6], [c.ad - 0.02, 0.1, 6], [c.k1, 0.2, 0]]);
    const head = kf(t, 2, [[c.P1, 0.1, -3], [c.P1 + 0.45, 0.2, 2], [c.P3e, 0.2, -4], [c.P4, 0.12, 0], [c.msg, 0.15, -5], [LS("l11") - 0.1, 0.2, 4], [LS("l12"), 0.2, -4], [c.drop, 0.12, 0], [c.k1 - 0.1, 0.2, -4], [c.k4, 0.15, 0], [c.door + 0.12, 0.2, -4]]) + nod(t, ["l2", "l4", "l6", "l8", "l10", "l12", "l24"]);
    const trim = 0.34 * E(c.k1 + 0.05, c.k1 + 0.33, t, (x) => x) + 0.34 * E(c.k2 + 0.05, c.k2 + 0.33, t, (x) => x) + 0.32 * E(c.k3 + 0.05, c.k3 + 0.36, t, (x) => x);
    const bob = moving ? -5 * Math.sin(clamp((t - [c.P0, c.P1, c.P2, c.P3, c.P4, c.up5].filter((x) => x <= t + 0.02).pop()) / 0.22) * Math.PI) : inr(t, c.thud, c.thud + 0.24) ? -14 * Math.sin((t - c.thud) / 0.24 * Math.PI) : -2.4 * pedal(t)[0];
    const st = { sit: SIT, noLegs: true, noL: true, noR: true, trim, bob, ...face({ look, lookY, head, mood, blink: mood === "panic" ? 0 : blink(t, 1) }) }; P2.pose(byId("tar"), st);
    setO("tarDust", t >= D1 + 0.05 ? 1 : 0);
    /* the hands: under the cape, on the armrests when the chair moves, the phone (l8), the phone at the ear (l12) */
    const G1 = [[c.P0, c.P0 + 0.6], [c.P1, c.P1 + 0.62], [c.P2, c.P3e + 0.2], [c.P4, c.P4 + 0.5], [c.drop - 0.02, c.thud + 0.55], [LS("l25") + 0.12, 999]], gp = G1.reduce((m, [a, b]) => Math.max(m, E(a, a + 0.12, t, eo) * (1 - E(b, b + 0.18, t))), 0);
    const out = E(c.P4 + 0.45, c.P4 + 0.8, t, eo) * (1 - E(c.cld + 0.1, c.cld + 0.24, t)), ear = E(LS("l12") + 0.05, LS("l12") + 0.42, t) * (1 - E(c.drop - 0.02, c.drop + 0.12, t));
    const useOut = out > 0.02, useEar = t >= LS("l12") + 0.05 && t < c.drop + 0.1, u0 = [-128, 560], gl = mix2(u0, [-147, 480], gp), gr = mix2([128, 560], [147, 480], gp), ol = mix2([-190, 610], [-133, 462], out), el = mix2(gl, [-82, 390], ear);
    const hl = useOut ? ol : useEar ? el : gl, sq = gp > 0.9 && moving ? 1.5 * Math.sin(t * 90) : 0;
    drawArm("tarL", [-112, 566], hl, 0, { off: !(useOut || (useEar && ear > 0.1) || gp > 0.1), el: useOut ? mix2([-150, 590], [-140, 540], out) : useEar ? [-130, 500] : [-126, 524], sleeve: -0.01 });
    drawArm("tarR", [112, 566], gr, 1, { off: gp < 0.1, el: [126, 524], sleeve: -0.01 });
    hand("tarHL", [hl[0] + sq, hl[1]], useEar ? lerp(-60, 0, ear) : 4, useOut ? "" : useEar && ear > 0.1 ? H.ear(skin("tarik"), { lit: 1 }) : gp > 0.1 ? H.rest(skin("tarik")) : ""); hand("tarHR", [gr[0] + sq, gr[1]], -4, gp > 0.1 ? H.rest(skin("tarik"), { r: 1 }) : "");
    { const r = lerp(-75, -3, out) + (inr(t, c.msg, c.msg + 0.28) ? 1.6 * Math.sin((t - c.msg) * 110) : 0), q = phC(ol, 0.4, r); rig("tar", useOut, q[0], q[1], 0.4, r); const card = byId("ptC"), k = E(c.msg, c.msg + 0.16, t, eo); card.style.opacity = k.toFixed(3); card.style.transform = `translateY(${f1(-50 * (1 - k))}px)`; }
  }

  function others(t) {
    /* Adnan + Dino (and two more further off) on their own poles; they follow him with their eyes when he shoots up */
    if (upT(t)) {
      const gone = E(UP + 0.05, UP + 0.4, t), warn = t >= LS("l13") && t < c.shopA, dr = t >= CUTD;
      tr("adnW", AX, 0); tr("adnG", 0, -SKY - AUP); C.pole("adnPole", 600, 620 - SKY - AUP);
      const aL = kf(t, 8, [[LS("l11"), 0.2, 9], [UP + 0.05, 0.2, 7], [LS("l15") + 0.3, 0.2, 9]]), aY = kf(t, 2, [[UP + 0.05, 0.25, -7], [LS("l15") + 0.45, 0.3, -6]]);
      P2.pose(byId("adn"), { sit: SIT, noLegs: true, noL: true, noR: true, ...face({ look: aL, lookY: aY, head: 3 + 5 * gone + nod(t, ["l9"]) + (warn ? 3 * Math.sin((t - LS("l13")) * 22) : 0), mood: warn ? "panic" : gone > 0.5 ? "blank" : "easy", blink: blink(t, 2) }) });
      tr("dinW", dr ? 318 : DX, 0); tr("dinG", 0, -SKY - DUP); C.pole("dinPole", 600, 620 - SKY - DUP);
      const dh = -2 - 5 * gone + nod(t, ["l11", "l15"]) * 0.7 + (warn ? 3 * Math.sin((t - LS("l13")) * 20) : 0);
      P2.pose(byId("din"), { sit: SIT, noLegs: true, noL: true, noR: true, ...face({ look: kf(t, -7, [[UP + 0.1, 0.25, -5], [LS("l15") + 0.35, 0.2, 0]]), lookY: kf(t, -2, [[UP + 0.1, 0.25, -8], [LS("l15") + 0.35, 0.2, 0]]), head: dh, mood: warn ? "blank" : "dead", blink: blink(t, 3) }) }); setA("dinB", "transform", `translate(-80 ${FY - 432 + SIT}) rotate(${f1(dh * 0.5)} 80 170)`);
      ["adnL", "adnR", "dinL", "dinR", "x1L", "x1R", "x2L", "x2R"].forEach((i) => drawArm(i, [0, 0], [0, 0], 0, { off: 1 }));
      [["x1", 330, -SKY - 830], ["x2", 640, -SKY - 260]].forEach(([p, x, y], i) => { tr(p + "W", x, 0); tr(p + "G", 0, y); C.pole(p + "Pole", 1500, 620 + y); P2.pose(byId(p), { sit: SIT, noLegs: true, noL: true, noR: true, ...face({ look: gone > 0.5 ? -4 : -6, lookY: gone > 0.5 ? -6 : 3, head: i ? 3 : -4, mood: i ? "dead" : "easy", blink: blink(t, 4 + i) }) }); });
    }
    /* clouds: they hide the others until the voice beside him; then they move off */
    const m = t >= REV ? 1 : 0, dr = 5 * (t - c.P4), CL = (id, x, y, k = 1) => setA(id, "transform", `translate(${f1(x)} ${f1(y)}) scale(${k})`);
    if (sky(t)) { CL("cbA", -640 - dr, -2290); CL("cbB", 640 + dr, -2560); CL("cbC", 160 + dr, -2920); CL("cbD", m ? 1000 : 520, m ? -2240 : -2130); CL("bird", 40 + dr * 5, -2850 - dr * 2); CL("cfA", m ? -640 : -330, -1905); CL("cfB", m ? 590 : 330, m ? -1850 : -1960); CL("bank", lerp(-1500, 1560, clamp((t - c.cld) / 0.52)), -2200); }
  }

  function haris(t) {
    const appT = t >= c.app && t < c.push, thumb = t >= c.push;
    const mood = at(t, "chat", [[c.P3e - 0.3, "panic"], [LS("l5") - 0.06, "chat"], [LE("l5"), "blank"], [LS("l7") - 0.05, "easy"], [c.app, "dry"], [c.ok + 0.1, "easy"]]);
    const look = kf(t, 0, [[c.P3e - 0.35, 0.12, 9], [LS("l5") - 0.05, 0.14, -4], [LS("l6") + 0.1, 0.14, 9], [c.app, 0.01, -9], [c.ok + 0.6, 0.18, 6], [c.fly, 0.12, 9], [c.push, 0.01, 8]]), lookY = kf(t, 0, [[LS("l5") - 0.05, 0.14, -4], [LS("l6") + 0.1, 0.14, 0], [c.app, 0.01, 2], [c.ok + 0.6, 0.18, 0]]);
    const head = kf(t, 0, [[LS("l5") - 0.05, 0.15, -5], [LS("l6") + 0.1, 0.15, 3], [LS("l7"), 0.2, 5], [c.app, 0.01, -4], [c.ok + 0.6, 0.2, 2]]) + nod(t, ["l5", "l7", "l21a", "l21b", "l21c"]);
    const st = { sit: HSIT, noLegs: true, noL: true, noR: true, bob: inr(t, B1f, B1f + 0.3) ? 9 * Math.sin((t - B1f) / 0.3 * Math.PI) : 0, ...face({ look, lookY, head, mood, blink: blink(t, 5) }) }; P2.pose(byId("har"), st);
    const A = shoulder(HX, G.F2, 1, st, 0), B = shoulder(HX, G.F2, 1, st, 1), hx = HX + head * 1.1, sk = skin("haris");
    const p0 = [HX - 112, -286], lh = appT ? p0 : thumb ? [HX - 60, -262] : [hx - 78, -446];
    drawArm("harL", A, lh, 0, { el: appT ? [HX - 62, -228] : thumb ? [HX - 92, -310] : [HX - 104, -346], sleeve: 0.72 }); hand("harHL", appT ? lh : thumb ? lh : [hx - 79, -450], thumb ? -20 : 0, appT ? "" : thumb ? H.flat(sk) : H.ear(sk));
    const q = phC(p0, 0.5, 0); rig("har", appT, q[0], q[1], 0.5, 0); if (appT) AppS.pose("ap", t, c);
    const f = E(LS("l7") - 0.08, LS("l7") + 0.12, t, eo), rp = mix2([HX + 44, -258], [HX + 110, -424], thumb ? 1 : f);
    drawArm("harR", B, rp, 1, { el: mix2([HX + 78, -302], [HX + 100, -336], thumb ? 1 : f), sleeve: 0.72 }); hand("harHR", rp, thumb || f > 0.4 ? 6 : 20, appT ? H.flat(sk, { r: 1 }) : thumb ? H.thumb(sk, { r: 1 }) : f > 0.4 ? H.one(sk, { r: 1 }) : H.flat(sk, { r: 1 }));
    if (appT) { const r2 = [HX + 44, -258]; drawArm("harR", B, r2, 1, { el: [HX + 78, -302], sleeve: 0.72 }); hand("harHR", r2, 20, H.flat(sk, { r: 1 })); }
  }

  function sara(t) {
    if (t < c.door) return; const w = E(c.door, c.door + 0.34, t, eo), sx = lerp(-70, 0, w), r = E(c.ring3 + 0.08, c.ring3 + 0.4, t), f = E(LS("l25") - 0.08, LS("l25") + 0.12, t, eo), out = t > LE("l25") + 0.5, sk = skin("sara");
    const head = kf(t, 2, [[c.ring3 + 0.05, 0.15, -3], [LS("l25") - 0.05, 0.2, 4], [LE("l25") + 0.5, 0.3, -3]]) + nod(t, ["l23", "l25"]), look = kf(t, 8, [[c.ring3 + 0.04, 0.12, -6], [LS("l25") - 0.05, 0.12, 8], [LE("l25") + 0.5, 0.2, -6]]);
    const st = { x: sx, bob: 6 * Math.sin(w * Math.PI), noL: true, noR: true, legL: 9 * Math.sin(w * Math.PI), legR: -9 * Math.sin(w * Math.PI), ...face({ look, lookY: kf(t, 0, [[c.ring3 + 0.04, 0.12, 5], [c.ring3 + 0.3, 0.12, 0]]), head, mood: out ? "chat" : at(t, "easy", [[LS("l24"), "chat"], [c.ring3 + 0.1, "blank"], [LS("l25"), "easy"]]), blink: blink(t, 6) }) };
    P2.pose(byId("sar"), st); const A = shoulder(SX, SY, 1, st, 0), B = shoulder(SX, SY, 1, st, 1), hx = SX + sx + head * 1.1, lp = mix2([SX + sx - 84, 520], [hx - 78, 340], r), le = mix2([SX + sx - 88, 474], [SX - 100, 440], r);
    drawArm("sarL", A, lp, 0, { el: le, sleeve: 0.72 }); hand("sarHL", [lp[0] - 1, lp[1] - 4], lerp(-150, 0, r) + (inr(t, c.ring3, c.ring3 + 0.12) ? 5 * Math.sin(t * 100) : 0), H.ear(sk, { lit: t >= c.ring3 ? 1 : 0 }));
    const fp = mix2([SX + sx + 72, 524], [SX + 112, 356], f); drawArm("sarR", B, fp, 1, { el: mix2([SX + sx + 80, 476], [SX + 98, 446], f), sleeve: 0.72 }); hand("sarHR", fp, f > 0.4 ? 6 : 0, f > 0.4 ? H.one(sk, { r: 1 }) : H.flat(sk, { r: 1 }));
  }

  /* the clipper's way over the scalp (P2.GROW, sampled once) in seat coordinates */
  let GP = null; const grow = (k) => { if (!GP) { const e = document.createElementNS("http://www.w3.org/2000/svg", "path"); e.setAttribute("d", P2.GROW); const n = e.getTotalLength(); GP = Array.from({ length: 41 }, (_, i) => { const p = e.getPointAtLength(n * i / 40); return [p.x - 80, p.y + FY - 432 + SIT]; }); } const x = clamp(k) * 40, i = Math.min(39, Math.floor(x)); return mix2(GP[i], GP[i + 1], x - i); };
  function kenan(t) {
    if (!shopT(t)) return; const lev = c.lev;
    const X = kf(t, KX0, [[c.shelf + 0.42, 0.3, 190], [c.drop + 0.2, 0.2, KX0], [c.spin - 0.05, 0.25, 232], [LE("cta") - 3.6, 0.01, 232]]), dx = X - KX0;
    const cut = t >= c.k1 - 0.32 && t < c.spin + 0.1, after = t >= c.spin;
    const mood = at(t, "chat", [[LS("l2") + 0.3, "easy"], [LS("l3"), "chat"], [LS("l3") + 0.7, "dry"], [c.shopA, "dry"], [LS("l14"), "chat"], [c.split, "dry"], [LS("l17") - 0.04, "puzzled"], [LS("l18"), "blank"], [c.ring2 + 0.1, "dry"], [c.foot + 0.1, "dry"], [c.see, "puzzled"], [c.see + 0.36, "dry"], [LS("l20"), "cool"], [LE("l20"), "cool"], [c.fly, "dry"], [c.push - 0.25, "puzzled"], [c.push + 0.35, "easy"], [c.shelf, "cool"], [c.thud - 0.2, "dry"], [c.spinE, "easy"], [c.cta, "cool"]]);
    const look = kf(t, -7, [[LS("l3") - 0.05, 0.16, 7], [c.P1 - 0.1, 0.01, 7], [c.shopA, 0.01, 8], [LS("l17") - 0.05, 0.16, -9], [LE("l18") + 0.08, 0.3, -5], [c.ring2 + 0.06, 0.16, 5], [LS("l19") - 0.05, 0.14, 4], [c.see - 0.02, 0.12, -6], [c.see + 0.36, 0.14, 4], [LS("l20"), 0.1, 3], [c.fly, 0.01, 6], [c.push - 0.3, 0.12, 5], [c.push - 0.06, 0.12, 9], [c.shelf, 0.14, 8], [c.shelf + 0.4, 0.14, -8], [c.thud, 0.01, -8], [c.gA - 0.04, 0.1, 9], [c.k1 - 0.1, 0.12, -8], [c.door + 0.1, 0.2, -8]]);
    const lookY = kf(t, 2, [[LS("l3") - 0.05, 0.16, 0], [LS("l17") - 0.05, 0.16, 0], [LE("l18") + 0.08, 0.3, -8], [c.ring2 + 0.06, 0.16, 3], [LS("l19") - 0.05, 0.14, 0], [c.see - 0.02, 0.12, 8], [c.see + 0.36, 0.14, 0], [c.fly, 0.01, 3], [c.push - 0.3, 0.12, -8], [c.push - 0.06, 0.12, 0], [c.shelf, 0.14, -1], [c.shelf + 0.4, 0.14, 2], [lev - 0.1, 0.1, 6], [c.thud, 0.01, -2], [c.gA - 0.04, 0.1, 8], [c.k1 - 0.1, 0.12, -2], [c.spinE, 0.2, 0]]);
    const head = kf(t, -3, [[LS("l3") - 0.05, 0.18, 4], [c.shopA, 0.01, 4], [LS("l17") - 0.05, 0.18, -5], [LE("l18") + 0.08, 0.35, -9], [c.ring2 + 0.06, 0.18, 3], [c.see - 0.02, 0.14, -4], [c.see + 0.36, 0.16, 2], [c.fly, 0.01, 3], [c.shelf, 0.14, 3], [c.shelf + 0.4, 0.16, -4], [c.thud, 0.01, -4], [c.gA - 0.04, 0.12, 5], [c.k1 - 0.1, 0.14, -4], [c.spinE, 0.2, -2]]) + nod(t, ["l1", "l3", "l14", "l17", "l20", "l22"]);
    /* his foot: finds the pump by itself on line 2, presses on every "ne može", lifts once more on line 19, then the lever */
    const [ps, pb, pw] = pedal(t), lp = E(lev - 0.05, lev + 0.05, t, eo) * (1 - E(c.thud, c.thud + 0.1, t));
    const leg = kf(t, 0, [[0.04, 0.24, 33], [0.28, 0.1, 27], [LE("l18") + 0.4, 0.3, 0], [c.foot, 0.32, 32], [c.see + 0.12, 0.14, 0], [lev - 0.32, 0.18, 46], [lev - 0.05, 0.1, 40], [c.drop + 0.2, 0.2, 0]]) - 9 * ps - 13 * pb + 10 * pw;
    setT("pump", `rotate(${f1(6 * ps + 9 * pb - 2.5 * pw)} 30 640)`); setT("lever", `rotate(${f1(7 * lp)} 20 652)`);
    const st = { x: dx, bob: -1.6 * ps - 3 * pb - (inr(t, c.thud, c.thud + 0.26) ? 15 * Math.sin((t - c.thud) / 0.26 * Math.PI) : 0), noL: true, noR: true, legL: leg, legR: leg > 3 ? -2 : 0, ...face({ look, lookY, head, mood, blink: blink(t, 0.4) }) }; P2.pose(byId("ken"), st);
    const A = shoulder(KX0, KY, 1, st, 0), B = shoulder(KX0, KY, 1, st, 1), hx = X + head * 1.1, sk = skin("kenan");
    /* the clipper hand */
    let hl, el, tool, tellY = 0; const wtk = (k) => lerp(LS("l20"), LE("l20"), k);
    if (cut) { const s = [c.k1, c.k2, c.k3], w = [0, 0.34, 0.68, 1], i = t < c.k2 ? 0 : t < c.k3 ? 1 : 2, u = E(s[i] + 0.05, s[i] + 0.34, t, (x) => x), k = lerp(w[i], w[i + 1], u), off = 1 - E(s[i] - 0.05, s[i] + 0.05, t) + E(s[i] + 0.35, s[i] + 0.42, t), pt = grow(k); tool = lerp(-34, -96, k); const a = tool * Math.PI / 180;
      hl = [pt[0] - 58 * Math.sin(a) + 14 * off, pt[1] + 58 * Math.cos(a) - 6 * off]; el = mix2([134, 470], [140, 372], k); const q = 1 - E(c.k1 - 0.32, c.k1, t); hl = mix2(hl, [120, 384], q); el = mix2(el, [126, 464], q); const z = E(c.k4 - 0.02, c.spin + 0.1, t); hl = mix2(hl, [150, 420], z); el = mix2(el, [146, 474], z); tool = lerp(tool, -20, z); }
    else { const base = [116 + dx, 392], up = E(LS("l2") + 0.25, LS("l2") + 0.42, t) * (1 - E(LE("l2") - 0.12, LE("l2") + 0.05, t)); hl = mix2(base, [128, 372], up); { const q = E(wtk(0.3), wtk(0.38), t) * (1 - E(wtk(0.62), wtk(0.72), t)); if (q) tellY = q; } hl = kf(t, hl, [[LE("l18"), 0.5, [122, 440]], [c.ring2 + 0.06, 0.5, [124, 452]], [c.fly, 0.01, [126 + dx, 460]], [c.thud, 0.01, [120, 384]], [c.spin + 0.1, 0.01, [150 + dx, 440]]]); el = [hl[0] + 8, hl[1] + 78]; if (tellY) hl = [hl[0] - 6 * tellY, hl[1] - 66 * tellY]; if (hl[1] > 415) el = [hl[0] + 2, Math.max(hl[1] + 24, 482)]; tool = kf(t, -38, [[LE("l18"), 0.5, -30], [c.spin + 0.1, 0.01, -20]]); }
    const tell = inr(t, wtk(0.36), wtk(0.62)), fup = tell || t < c.P3 && E(LS("l2") + 0.25, LS("l2") + 0.42, t) * (1 - E(LE("l2") - 0.12, LE("l2") + 0.05, t)) > 0.5; void after;
    setT("kTool", `translate(${f1(hl[0])} ${f1(hl[1])}) rotate(${f1(tool)})`); drawArm("kenL", A, hl, 0, { el, sleeve: -0.75 }); hand("kenHL", hl, tool, fup ? H.gripOne(sk, { fr: tool }) : H.grip(sk));
    /* the phone hand: ear ↔ low; the push; the shelf */
    const ear = [hx + 79, 338], low = [X + 88, 470], EA = [[0, 1], [c.shopA, 0], [c.shopA + 0.2, 2], [LE("l18") + 0.1, 3], [c.ring2 + 0.12, 2]];
    let e = 1; for (const [a, k] of EA) if (t >= a) e = k === 0 ? 0 : k === 2 ? E(a, a + 0.24, t) : k === 3 ? 1 - E(a, a + 0.5, t) : k; if (t < 0.3) e = lerp(0.9, 1, E(0, 0.22, t));
    const pushT = t >= c.fly && t < c.shelf - 0.02, sh = E(c.shelf - 0.02, c.shelf + 0.34, t), away = t >= c.shelf + 0.34, lit = t < 0.5 || inr(t, c.shopA, c.shopA + 0.6) || inr(t, c.ring2, c.ring2 + 0.7);
    let rh = mix2(low, ear, e), re = mix2([X + 92, 478], [X + 106, 440], e), rr = lerp(38, 0, e), hh = H.ear(sk, { r: 1, lit });
    if (pushT) { const bz = inr(t, c.buz, c.buz + 0.36) ? 2 * Math.sin((t - c.buz) * 120) : 0; rh = [X + 100 + bz, 400]; re = [X + 104, 470]; rr = 10; hh = H.ear(sk, { r: 1, lit: t >= c.push - 0.05 }); }
    if (t >= c.shelf - 0.02) { rh = mix2([X + 100, 400], [314, 246], sh); re = mix2([X + 104, 470], [X + 112, 340], sh); rr = lerp(10, 80, sh); if (away) { const d = E(c.shelf + 0.36, c.shelf + 0.62, t); rh = mix2([314, 246], [X + 72, 520], d); re = mix2([X + 112, 340], [X + 80, 470], d); rr = 0; hh = H.flat(sk, { r: 1 }); } }
    if (cut) { const d = E(c.k1 - 0.2, c.k1, t) * (1 - E(c.k4, c.k4 + 0.2, t)); rh = mix2([X + 72, 520], [X + 86, 470], d); re = mix2([X + 80, 470], [X + 98, 452], d); }
    drawArm("kenR", B, rh, 1, { el: re, sleeve: -0.75 }); hand("kenHR", rh, rr, hh); setO("shPh", away ? 1 : 0); setA("shPh", "transform", `translate(${inr(t, c.buz2, c.buz2 + 0.36) ? f1(2 * Math.sin((t - c.buz2) * 120)) : 0} 0)`);
    /* his cut hair falls once */
    { const on = t >= c.k1 && t < c.spinE; setO("clips", on ? 1 : 0); if (on) { const K = byId("clips").children; for (let i = 0; i < 15; i++) { const s = Math.floor(i / 5), t0 = [c.k1, c.k2, c.k3][s] + 0.08 + (i % 5) * 0.055, u = t - t0, p = grow([0.1, 0.45, 0.8][s] + (i % 5) * 0.05), x = p[0] + 14 + (40 + 60 * jit(i, 2)) * Math.min(u, 0.6), y = p[1] + 900 * u * u + 30 * u; K[i].setAttribute("opacity", u > 0 && y < 716 ? 1 : 0); K[i].setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(260 * u * (jit(i, 1) - 0.5) + i * 40)})`); } } }
  }

  function column(t) {
    burst(t); C.hole(1, E(B1, B1 + 0.12, t, eo)); C.hole(2, E(B2, B2 + 0.1, t, eo));
    setO("rub", t >= B1 + 0.5 ? 1 : 0); setO("tuft", t >= c.k2 + 0.4 ? E(c.k2 + 0.4, c.k4 + 0.1, t) : 0);
    poseClock("clk", CLK[0], CLK[1], kf(t, 1171, [[c.shopA, 0.01, 1185], [c.ring2 + 0.04, 0.66, 1186], [c.fly, 0.01, 1187], [c.k1, c.spinE - c.k1, 1199, (x) => x], [c.door, 0.01, 1200]]));
    setT("lampG", `rotate(${f1(t >= c.thud ? 24 * Math.exp(-(t - c.thud) * 1.1) * Math.sin((t - c.thud) * 9) : t > c.P2 ? 11 * Math.exp(-(t - c.P2) * 1.6) * Math.sin((t - c.P2) * 9) : 0)} -122 0)`);
    quakeShop(t);
    tarik(t); pushCard(t); others(t); haris(t); sara(t); kenan(t);
  }

  /* ================= the quake ================= */
  /* everything in the shop that is not screwed down: the sign, the clock, the bottles, the rubble; the dust ring; then the two who fall in */
  const LAY = [["ad", c.ad, 402, 722], ["di", c.di, 362, 860]];
  const FALL = 0.46;
  function quakeShop(t) {
    const u = t - c.thud, on = u >= 0, k = on ? Math.exp(-u * 5) : 0, hop = (a, d, h) => { const x = (t - a) / d; return x > 0 && x < 1 ? -h * Math.sin(x * Math.PI) : 0; };
    setT("signG", on && k > 0.01 ? `rotate(${f1(6 * k * Math.sin(u * 40))} 238 20)` : ""); setT("clkW", on && k > 0.01 ? `translate(${f1(4 * k * Math.sin(u * 62))} ${f1(3 * k * Math.cos(u * 55))})` : "");
    [["btl1", 365, 0.02, 24], ["btl2", 395, 0.05, 32]].forEach(([id, x, d, h], i) => setT(id, on ? `translate(0 ${f1(hop(c.thud + d, 0.22, h) + hop(c.thud + d + 0.22, 0.12, h * 0.35))}) rotate(${f1(9 * (i ? -1 : 1) * k * Math.sin(u * 24))} ${x} 262)` : ""));
    setT("rub", `translate(0 ${f1(hop(c.thud, 0.24, 30) + hop(c.ad, 0.18, 13) + hop(c.di, 0.18, 15))})`);
    if (inr(t, c.thud, c.thud + 0.7)) { const q = eo(clamp(u / 0.6)), K = byId("ringD").children; setO("ringD", 0.85 * (1 - E(c.thud + 0.2, c.thud + 0.66, t))); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = 130 + 230 * q; K[i].setAttribute("cx", f1(r * Math.cos(a))); K[i].setAttribute("cy", f1(676 + r * 0.2 * Math.sin(a) - 22 * q * jit(i, 3))); K[i].setAttribute("r", f1((14 + 14 * jit(i, 2)) * (0.6 + 0.9 * q))); } }
    LAY.forEach(([p, t1, X, Y], n) => {
      const Lp = p + "L", v = (t - t1 + FALL) / FALL, fly = t >= c.q1 && v > 0 && v < 1, near = n && v > 0.87, F = near ? "dgF" : p + "F";   /* the last bit of Dino's fall is in front of Adnan and of Kenan's feet */
      if (n && t >= c.ad) { byId("dgFG").style.visibility = near && fly ? "visible" : "hidden"; if (!(near && fly)) P2.pose(byId("dgF"), { on: false }); } if (near && t < c.di) { byId("diFG").style.visibility = "hidden"; P2.pose(byId("diF"), { on: false }); }
      if (inr(t, c.q1, c.di)) { byId(F + "G").style.visibility = fly ? "visible" : "hidden"; P2.pose(byId(F), fly ? { noL: true, noR: true, ...face({ look: 6, lookY: 7, head: 0, mood: "shock", blink: 0 }) } : { on: false });
        if (fly) { const y = lerp(-430, Y - 34, Math.pow(v, 1.45)), q = E(-70, Y - 40, y, (x) => x), a = lerp(64, 6, E(120, Y - 40, y, (x) => x * x)); css(F + "G", `translate(${f1(lerp(14, X, q))}px,${f1(y)}px) rotate(${f1(a)}deg)`); css(F + "H", `translate(140px,-10px) rotate(${f1(-a * 0.75)}deg) translate(-140px,10px)`);
          const w = Math.sin(t * 46 + n * 2); setT(F + "A1", `rotate(${f1(13 * w)} 66 -14)`); setT(F + "A2", `rotate(${f1(-14 * w)} 62 28)`); setT(F + "L1", `rotate(${f1(-11 * w)} -84 -8)`); setT(F + "L2", `rotate(${f1(12 * w)} -84 26)`); } }
      if (t < c.ad) return; const d = t - t1, on1 = d >= 0; byId(Lp + "G").style.visibility = on1 ? "visible" : "hidden"; const sp = n ? "spD" : "spA"; setO(sp, on1 && d < 0.75 ? 1 : 0); if (!on1) return;
      /* flat at once, one small bounce, then still: a slow breath and one twitch of a foot */
      const sq = Math.exp(-d * 13) * Math.cos(d * 30), up = hop(t1 + 0.07, 0.15, 13); css(Lp + "G", `translate(${X}px,${f1(Y + up)}px) scale(${(1 + 0.1 * sq).toFixed(3)},${(1 - 0.3 * sq).toFixed(3)})`);
      const br = d > 0.5 ? 1 + 0.014 * Math.sin((d - 0.5) * 2.6) : 1; setT(Lp + "Cp", `scale(1 ${br.toFixed(4)})`); const gr = n ? c.gD : c.gA, gh = E(gr - 0.03, gr + 0.08, t, eo) * (1 - E(gr + 0.34, gr + 0.6, t)); setT(Lp + "Hd", `translate(${f1(5 * gh)} ${f1(-13 * gh)}) rotate(${f1(gh * (-7 + 2.5 * Math.sin((t - gr) * 34)))} 90 0)`); const tw = (a) => (inr(t, a, a + 0.32) ? 13 * Math.sin((t - a) / 0.32 * Math.PI * 2) : 0); setT(Lp + "S1", `rotate(${f1(hop(t1, 0.24, 26) + (n ? 0 : tw(c.k2 + 0.1)) + tw(gr + 0.02))} -84 -18)`); setT(Lp + "S2", `rotate(${f1(-hop(t1 + 0.02, 0.24, 22) + (n ? tw(c.k3 + 0.25) : 0))} -84 18)`);
      if (d < 0.75) { const K = byId(sp).children, q = eo(clamp(d / 0.6)); for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, r = (110 + 26 * i) * (0.55 + 0.75 * q); K[i].setAttribute("cx", f1(X + s * r * 0.9)); K[i].setAttribute("cy", f1(Y + 34 - 30 * q * jit(i, 6) + 10 * jit(i, 8))); K[i].setAttribute("r", f1((13 + 13 * jit(i, 7)) * (0.6 + 1.1 * q))); K[i].setAttribute("opacity", (0.8 * (1 - q)).toFixed(3)); }
        for (let i = 0; i < 7; i++) { const a = i % 2 ? 1 : -1, y = Y + 30 - (420 + 260 * jit(i, 9)) * d + 1500 * d * d; K[10 + i].setAttribute("opacity", y < Y + 56 ? 1 : 0); K[10 + i].setAttribute("transform", `translate(${f1(X + a * (170 + 60 * jit(i, 12) + 300 * d))} ${f1(y)}) rotate(${f1(700 * d * (jit(i, 4) - 0.5))})`); } }
    });
  }
  /* up there: the shock runs up the poles, the chairs shake, both look down, both tip out; the chairs stay */
  const HIT = 0.17, TIP = [0.29, 0.37], TURN = [84, 34];
  /* where man n is, u seconds into the sky shot: he leans out over his knees (bigger, lower, head first), then he falls */
  function qMove(n, u) {
    const Q = n ? QD : QA, front = 1000 * (1 - u / HIT), A = (d) => (d < front ? 0 : Math.min(1, (d - front) / 180) * 21 * Math.exp(-Math.max(0, u - HIT - 0.12) * 2.2) * Math.sin(d * 0.021 + u * 58 + n)), sx = A(0), sh = clamp((u - HIT) / 0.05) * Math.exp(-Math.max(0, u - HIT - 0.12) * 2);
    const ln = E(TIP[n] - 0.1, TIP[n] + 0.1, u, (x) => x * x * (3 - 2 * x)), v = Math.max(0, u - TIP[n] - 0.05), rot = 7 * ln + TURN[n] * v + 3.5 * sh * (1 - ln) * Math.sin(u * 47 + n + 0.6);
    return { A, sx, sh, ln, rot, sc: 1 + 0.12 * ln, x: Q.x + sx * (1 - ln), y: Q.y - 9 * sh * (1 - ln) * Math.abs(Math.sin(u * 50)) + 46 * ln + 3300 * v * v + 220 * v };
  }
  /* the top of his hair in the sky shot, for his bubble */
  const qHead = (n) => (t) => { const m = qMove(n, clamp(t - c.q0, 0, 0.88)), a = m.rot * Math.PI / 180, r = (n ? 268 : 300) * m.sc; return { Zl: 1000, x: m.x + r * Math.sin(a), y: m.y + 560 - r * Math.cos(a) }; };
  function wavePole(id, yt, u, amp) {
    const e = byId(id), top = 100 * 0, n = 46, dl = 26; let p = []; for (let i = 0; i <= n; i++) { const d = i * dl; p.push([amp(d), yt + d]); } void top;
    const D = (o) => p.map(([x, y], i) => `${i ? "L" : "M"}${f1(x + o)} ${f1(y)}`).join(" "); let s = path(D(0), "none", 'stroke="#B9C0C6" stroke-width="30" stroke-linejoin="round"') + path(D(-11), "none", 'stroke="#8E979D" stroke-width="8" stroke-linejoin="round"') + path(D(4), "none", 'stroke="#EDF1F3" stroke-width="6" stroke-linejoin="round"');
    for (let k = 1; k < 4; k++) { const q = p[Math.round(k * 300 / dl)]; s += rect(q[0] - 21, q[1] - 9, 42, 18, "#8E979D", 5) + rect(q[0] - 21, q[1] - 9, 42, 6, "#DDE2E5", 3); } e.innerHTML = s; e.__k = null;
  }
  function quake(t) {
    const u = t - c.q0; setA("qcA", "transform", "translate(-560 -2300)"); setA("qcB", "transform", "translate(520 -2660)");
    [["aq", QA, TIP[0], L.adnan], ["dq", QD, TIP[1], L.dino]].forEach(([p, Q, t1, look], n) => {
      const { A, sx, sh, ln, rot, sc, x: mx, y: my } = qMove(n, u);
      css(`${p}W`, `translate(${Q.x}px,0px)`); css(`${p}C`, `translate(${f1(sx)}px,${f1(Q.y - 7 * sh * Math.abs(Math.sin(u * 50)))}px) rotate(${f1(4.5 * sh * Math.sin(u * 47 + n))}deg)`); byId(`${p}C`).style.transformOrigin = "0px 620px"; wavePole(`${p}Pole`, 620 + Q.y, u, A);
      byId(`${p}M`).style.transformOrigin = "0px 560px"; css(`${p}M`, `translate(${f1(mx)}px,${f1(my)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`);
      const pan = u > HIT - 0.02, st = { sit: SIT, noLegs: true, noL: true, noR: true, ...face({ look: kf(u, n ? -4 : 5, [[0.02, 0.08, 0]]), lookY: kf(u, 0, [[0.02, 0.08, 8]]), head: 3 * sh * Math.sin(u * 40 + n), mood: pan ? "shock" : "blank", blink: 0 }) }; P2.pose(byId(p), st); if (n) setA("dqB", "transform", `translate(-80 ${FY - 432 + SIT}) rotate(${f1(9 * ln * Math.sin(u * 30) + st.head * 0.5)} 80 170)`);
      const gp = E(HIT - 0.06, HIT, u, eo), fl = E(t1 - 0.06, t1 + 0.06, u, eo), wv = 26 * Math.sin(u * 40 + n), sk = look.skin;
      [["L", -1], ["R", 1]].forEach(([s, m], i) => { const H0 = mix2(mix2([m * 128, 560], [m * 147, 480], gp), [m * 196, 372 + m * wv], fl), el = mix2([m * 126, 524], [m * 164, 470], fl); drawArm(p + s, [m * 104, 566], H0, i, { el, sleeve: -0.6, off: gp < 0.1 }); hand(p + "H" + s, H0, fl > 0.4 ? m * 16 + 180 : m * -4, gp < 0.1 ? "" : fl > 0.4 ? H.flat(sk, i ? { r: 1 } : {}) : H.rest(sk, i ? { r: 1 } : {})); });
    });
    [["y1", 330, -SKY - 830], ["y2", 640, -SKY - 260]].forEach(([p, x, y], i) => { const s = 5 * clamp((u - 0.1) / 0.1) * Math.exp(-u * 1.5) * Math.sin(u * 50 + i * 2); css(p + "W", `translate(${f1(x + s)}px,0px)`); tr(p + "G", 0, y); C.pole(p + "Pole", 1500, 620 + y); ["L", "R"].forEach((q) => drawArm(p + q, [0, 0], [0, 0], 0, { off: 1 })); P2.pose(byId(p), { sit: SIT, noLegs: true, noL: true, noR: true, ...face({ look: -5, lookY: 6, head: s * 0.5, mood: "panic", blink: 0 }) }); });
  }
  function high(t) {
    tr("hiG", 0, -seatH(t)); C.pole("hiPole", 600, 620 - seatH(t)); const hd = -3 + nod(t, ["l16"]); P2.pose(byId("hi"), { sit: SIT, noLegs: true, noL: true, noR: true, ...face({ look: 4, lookY: 2, head: hd, mood: "cross", blink: 0 }) });
    drawArm("hiL", [-112, 566], [-82, 390], 0, { el: [-130, 500], sleeve: -0.01 }); drawArm("hiR", [0, 0], [0, 0], 1, { off: 1 }); hand("hiHL", [-82 + hd, 386], 0, H.ear(skin("tarik"), { lit: 1 })); hand("hiHR", [0, 0], 0, "");
    setA("hcA", "transform", `translate(-420 ${-HI + 720})`); setA("hcB", "transform", `translate(400 ${-HI + 380})`); setA("hcC", "transform", `translate(330 ${-HI + 900})`);
  }

  /* the three phones that are seen from the front: a generic message (no messenger brand), Haris's booking, Kenan's lock screen with the push */
  function init() {
    const mk = (k, host, o) => { const R = HandPhone.grip(o), ph = IPhone.create(R.screenHost, { id: "ph" + k, time: o.time, battery: o.bat, glare: false }); R.el.style.zIndex = 0; byId(host).appendChild(R.el); rigs[k] = R; return ph; };
    const wall = (a) => `<div style="position:absolute;inset:0;background:${a}"></div>`, clock = (s) => `<div style="position:absolute;left:0;right:0;top:84px;text-align:center;color:#fff;font:700 104px/1 'Plus Jakarta Sans';letter-spacing:-5px">${s}</div>`;
    mk("tar", "tarP", { skin: [L.tarik.skin, "#E0AE86"], time: "19:44", bat: 61 }).content.innerHTML = wall("linear-gradient(170deg,#2F4E86,#7A5C93 55%,#D98C7C)") + clock("19:44") + `<div id="ptC" style="position:absolute;left:12px;right:12px;top:262px;height:196px;border-radius:36px;background:rgba(250,248,244,.96);color:#141414"><div style="position:absolute;left:24px;top:24px;width:64px;height:64px;border-radius:50%;background:#A8324A;color:#fff;font:800 38px/64px 'Plus Jakarta Sans';text-align:center">S</div><div style="position:absolute;left:104px;top:34px;font:800 44px/1 'Plus Jakarta Sans';letter-spacing:-1px">Sara</div><div style="position:absolute;left:24px;top:112px;font:700 50px/1.1 'Plus Jakarta Sans';letter-spacing:-1.8px;white-space:nowrap">Krenula sam</div></div>`;
    { const s = document.createElement("style"); s.textContent = AppS.css; document.head.appendChild(s); s.textContent += " .flyH .lshad,.flyH .legs,.flyH .upper>*:not(.head){display:none}"; } mk("har", "harP", { skin: [L.haris.skin, "#C98E66"], time: "19:46", bat: 74 }).content.innerHTML = AppS.html("ap");
    ChairoNotif.inject(); 
  }

  /* ================= bubbles ================= */
  const seatHead = (x, dy) => (t) => ({ Zl: 1000, x, y: 284 + dy - seatH(t) });
  const heads = {
    aq: qHead(0), dq: qHead(1), adLie: () => ({ Zl: 1000, x: LAY[0][2] + 136, y: LAY[0][3] - 78 }),
    kenan: () => ({ Zl: 1000, x: KX0, y: KY - 432 + 12 }), tarik: seatHead(0, 0), haris: () => ({ Zl: 1000, x: HX, y: G.F2 - 432 + HSIT + 24 }), below: () => ({ Zl: 1000, x: 40, y: -120 }),
    adnan: () => ({ Zl: 1130, x: AX, y: 270 - SKY - AUP }), dino: () => ({ Zl: 1000, x: DX, y: 306 - SKY - DUP }), sara: () => ({ Zl: 1000, x: SX, y: SY - 432 + 32 }), high: () => ({ scr: [512, 480 + (276 - 352 - 26) * 2.0] }), inPhone: () => ({ Zl: 1000, x: KX0 + 86, y: 262 }), kenS: () => ({ Zl: 1000, x: KX0, y: KY - 432 + 12 }),
  };
  const b = (id, who, lines, cx, o = {}) => ({ who, lines, a: o.a ?? LS(id), b: o.b ?? LE(id) + 0.04, cx, top: null, ...o }), wt = (id, k) => lerp(LS(id), LE(id), k);
  const bubbles = [
    b("l1", "kenan", ["Samo sekunda,", "brate. Halo?"], 740, { a: -1 }), b("l2", "tarik", ["Kenane, u osam", "Sara dolazi po mene!"], 420, { follow: true }),
    b("l3", "kenan", ["Sutra?"], 780, { b: wt("l3", 0.21) }), b("l3", "kenan", ["U pet ne može."], 740, { follow: true, a: wt("l3", 0.21), b: c.P1 + 0.12 }), b("l3", "kenan", ["U šest ne može."], 800, { max: 1052, follow: true, a: c.P1 + 0.12, b: Math.min(LE("l3") + 0.1, LS("l4")) }),
    b("l4", "tarik", ["Kenane?"], 330, { follow: true, b: c.P3 }), b("l4", "tarik", ["Kenane!"], 700, { a: c.P3 + 0.04, b: LE("l4") + 0.2, follow: true, slot: 1 }),
    b("l5", "haris", ["A u sedam?"], 330), b("l6", "tarik", ["Prekini, brate,", "mene šiša!"], 740, { follow: true }), b("l7", "haris", ["Samo sekunda."], 380), b("l7b", "below", ["Ne može."], 560, { top: 1340, slot: 1 }),
    b("l8", "tarik", ["Krenula je!"], 716, { follow: true, b: LE("l8") + 0.2 }), b("l9", "adnan", ["Prvi put?"], 300), b("l10", "tarik", ["Koliko vi čekate?"], 560, { follow: true }), b("l11", "dino", ["Od podne.", "Došao samo", "na frizuru."], 836, { max: 1044 }),
    b("l12", "tarik", ["Zovem ga", "da me spusti."], 560, { follow: true }), b("l13", "adnan", ["Ne zovi!"], 290), b("l13", "dino", ["Ne zovi!"], 800, { slot: 1 }), b("l14", "kenan", ["Halo?", "Samo sekunda."], 740),
    b("l15", "dino", ["Svi smo zvali."], 720), b("l16", "high", ["Kenane, Tarik je!"], 560, { top: 96 }), b("l17", "kenan", ["Tarik?", "Pa gdje si ti?"], 740), b("l18", "inPhone", ["Gore."], 850, { follow: true, b: c.ring2 - 0.1 }),
    b("l19", "inPhone", ["Kenane, a petak?"], 700), b("l20", "kenan", ["Harise, ne zovi."], 600, { b: wt("l20", 0.36) }), b("l20", "kenan", ["Otvori Chairo, vidiš", "šta je slobodno."], 590, { a: wt("l20", 0.36) }),
    b("l21a", "haris", ["Petak…"], 940, { max: 1068, b: LS("l21b") }), b("l21b", "haris", ["u pet."], 945, { max: 1068, b: c.tap }), b("l21c", "haris", ["Zakazano."], 520, { follow: true, max: 1068, b: c.fly }), b("l22", "kenan", ["Drž’ se."], 270, { follow: true, b: LE("l22") + 0.12 }),
    b("quake", "aq", ["Aaaaa!"], 440, { a: c.sA + 0.04, b: c.q1 - 0.08, follow: true, min: 60 }), b("quake", "dq", ["Aaaaa!"], 742, { a: c.sD + 0.04, b: c.q1 - 0.08, follow: true, slot: 1, max: 1040 }), b("groan", "adLie", ["Ajjj…"], 880, { a: c.gA, b: c.gD + 0.62, max: 1010 }),
    b("l23", "sara", ["Jesi dugo", "čekao?"], 250, { min: 60 }), b("l24", "tarik", ["Sekundu."], 740), b("l25", "sara", ["Samo sekunda."], 260, { min: 40, b: LE("l25") + 0.25 }),
  ];
  return { sets: [["column"], ["high"], ["quake"]], shot, pose: { column, high, quake }, bubbles, heads, sharp: [[0, 99]], init };
};
