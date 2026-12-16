/* lib/world2d.js: "Frizer me ostavio B", the drawn 2.5D world on the kod-njenih engine (lib/njenih2d.js, copied whole: flat matte
   layers at depths, one multiplane camera, the people from lib/people2d.js, centred speech bubbles instead of mouths, whips with a
   motion blur, no slideshow cuts).
       screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Sets (one visible at a time; the swaps sit inside whips):
     ROOM   Emir's room at night: the bed (he sits up against the headboard), the clock above it, the door Tarik opens
     BARB   two other barbers, one room each, side by side (one pan)
     SHOP   Leo's shop: 21:47 at the mirror station (the phone on the counter), 08:30 the chair
     SPOT   Kemo's music-video set: the KEMO backdrop, the lights, the camera
   Seek-safe: renderAt(t) is a pure function of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const byId = (id) => document.getElementById(id);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const lin = (x) => x;
  const backO = (x, o = 1.1) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const inW = (t, a, b) => t >= a && t < b;
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const wT = (id, w) => LINES[id].times[LINES[id].text.indexOf(w)];
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
  const spring = (t, t0, f = 26, d = 7) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));

  /* ================= drawing helpers (ref px) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const ell = (x, y, rx, ry, f, ex = "") => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const path = (d, f, ex = "") => `<path d="${d}" fill="${f}" ${ex}/>`;
  const line = (d, col, w, ex = "") => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const INK = "#141414", CREAM = "#F2EFE6", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOODD = "#5E3E26";

  /* a plank floor in perspective (warm wood, never a checker) */
  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"], ln = o.ln || "#A87142";
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="${ln}" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="${ln}" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.28)");
  }
  /* the wall clock face; the hands are posed (mins = minutes since 00:00) */
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * 30; s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`; }
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };
  /* a chat bubble out of a phone (grey, the messenger's), big: the reply that lands */
  const msgB = (id, x, y, name, text, w) => `<g id="${id}" opacity="0"><g transform="translate(${x} ${y})">${rect(-w / 2, -64, w, 112, "#26262B", 40)}${path(`M${-w / 2 + 30} 40 l-26 26 l52 -18z`, "#26262B")}<text x="${-w / 2 + 34}" y="-28" font-family="Inter" font-weight="600" font-size="24" fill="rgba(245,245,247,.6)">${name}</text><text x="${-w / 2 + 34}" y="20" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#F5F5F7">${text}</text></g></g>`;

  /* ================= the people ================= */
  const EHAIR = "#2a1a12";
  const LOOK = {
    emir: { phoneScr: 1, shirt: "#34466E", top: "hoodie", hood: true, acc2: "#D9DEE8", hair: "long", hairC: EHAIR, skin: S.b, pants: "#2B2B33", browC: EHAIR, belt: false },
    emirC: { shirt: "#34466E", top: "hoodie", acc2: "#D9DEE8", hair: "long", hairC: EHAIR, skin: S.b, pants: "#2B2B33", browC: EHAIR, belt: false },
    emirF: { shirt: "#34466E", top: "hoodie", acc2: "#D9DEE8", hair: "fade", hairC: EHAIR, skin: S.b, pants: "#2B2B33", browC: EHAIR, belt: false },
    tarik: { shirt: "#56683E", top: "puffer", cap: "#B8333B", capB: "#7E1F25", hair: "buzz", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#2B3A55", browC: "#1b1512", belt: false },
    leo: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310", belt: false },
    kemo: { shirt: "#141414", top: "tee", acc2: "#2a2a2a", chain: true, shades: true, hair: "buzz", hairC: "#141414", skin: S.c, pants: "#3a3f4a", browC: "#141414", belt: false },
    b1: { shirt: "#2B3A55", top: "tee", acc2: "#1c2a44", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#2B2B33", apron: "#C8573B", browC: "#1b1512", belt: false },
    b2: { shirt: "#E7C266", top: "hoodie", acc2: "#C99A44", hair: "curly", hairC: "#C4602C", skin: S.a, pants: "#5A3F78", browC: "#A04A20", belt: false },
    c1: { shirt: "#D8573F", top: "hoodie", hair: "short", hairC: "#3a2418", skin: S.a, pants: "#2B3A55", belt: false },
    c2: { shirt: "#3F6FB0", top: "puffer", hair: "fade", hairC: "#1b1512", skin: S.c, pants: "#2B2B33", belt: false },
    c3: { shirt: "#7A5A96", top: "tee", hair: "curly", hairC: "#6B3F22", skin: S.b, pants: "#3a3f4a", belt: false },
  };

  /* ================= layers + sets ================= */
  const SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on, scr: ly.scr }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }

  /* ---------------------------------------------------------------- ROOM ---------------------------------------------------------------- */
  const EX = 0, EY = 600;                                       // Emir in bed (box feet; the blanket hides everything under the hips)
  const RCLK = { x: 0, y: 64, r: 66 };                          // the clock right above the headboard: every Emir shot shows the time
  const DR = { x: 300, w: 230, y: 116 };                        // the door (to the right of the bed)
  const TKX0 = DR.x + DR.w / 2, TKY = 612;                      // Tarik in the doorway → into the room
  function roomWall() {
    const { x, w, y } = DR;
    let s = `<path fill-rule="evenodd" d="M-4000 -3000 H4000 V700 H-4000Z M${x} ${y} V604 H${x + w} V${y}Z" fill="#EDB57E"/>`;
    for (let q = -3960; q < 3900; q += 120) if (q + 44 < x - 30 || q > x + w + 30) s += rect(q, -3000, 44, 3600, "rgba(255,255,255,.16)");
    s += rect(-4000, 560, 4000 + x - 26, 60, "#D9955E") + rect(x + w + 26, 560, 4000, 60, "#D9955E");
    // the window (left): the night outside, a moon, a few stars (matte)
    s += rect(-640, -130, 300, 360, "#FBF3DF", 16) + rect(-622, -112, 264, 324, "#2E4373", 10) + circ(-430, -40, 34, "#F6E3A8") + circ(-416, -50, 30, "#2E4373");
    [[-590, -70], [-520, 10], [-560, 120], [-470, 90], [-600, 170]].forEach(([a, b]) => (s += circ(a, b, 5, "#F6E3A8")));
    s += rect(-494, -112, 12, 324, "#FBF3DF") + rect(-622, 44, 264, 12, "#FBF3DF") + rect(-660, 226, 340, 20, "#FBF3DF", 6);
    // posters (a football club scarf would be politics: a plain record + a sneaker poster instead)
    s += rect(-290, -180, 150, 200, "#2F7A55", 8) + circ(-215, -100, 46, INK) + circ(-215, -100, 16, GOLD) + rect(-268, -10, 106, 14, "#F2EFE6", 4);
    s += rect(640, -170, 170, 220, "#D8573F", 8) + path("M670 20 Q690 -30 740 -36 L790 -20 L796 20Z", "#F2EFE6") + rect(664, 20, 140, 10, INK, 4);
    // the door frame + the hall behind
    s += `<path fill-rule="evenodd" d="M${x - 26} ${y - 26} H${x + w + 26} V606 H${x - 26}Z M${x} ${y} V606 H${x + w} V${y}Z" fill="#FBF3DF"/>`;
    s += clockG("rc", RCLK.x, RCLK.y, RCLK.r, "#2F5E73");
    return s;
  }
  const hall = () => rect(DR.x - 10, DR.y - 10, DR.w + 20, 520, "#F6D69A") + rect(DR.x - 10, 470, DR.w + 20, 140, "#C48B54") + rect(DR.x + 40, 200, 60, 90, "#E7A46B", 6);
  const doorLeaf = () => `<g id="leaf">${rect(0, 0, DR.w, 490, "#8E4A36", 4)}${[[26], [128]].map(([q]) => rect(q, 34, 76, 180, "#A35A43", 10) + rect(q, 250, 76, 200, "#A35A43", 10)).join("")}${circ(22, 260, 11, GOLD)}</g>`;
  function bedBack() {
    let s = rect(-250, 190, 500, 300, "#8A5A3B", 34) + rect(-226, 214, 452, 252, "#A06A45", 24);   // the headboard
    s += rect(-200, 380, 160, 90, "#F4EEE2", 30) + rect(40, 380, 160, 90, "#F4EEE2", 30);           // the pillows behind his back
    // the nightstand + the lamp (warm, matte)
    s += rect(-460, 430, 170, 180, "#A06A45", 10) + rect(-450, 470, 150, 6, "rgba(0,0,0,.16)") + circ(-375, 530, 8, GOLD);
    s += rect(-384, 360, 18, 70, WOODD, 4) + path("M-428 360 L-410 290 H-340 L-322 360Z", "#F6C453") + ell(-375, 432, 44, 8, WOODD);
    return s;
  }
  function blanket() {
    let s = path("M-300 486 Q-210 452 -110 470 Q-40 444 0 452 Q60 440 130 468 Q220 452 300 480 L310 640 L-310 640Z", "#5B8FC4");
    s += line("M-220 500 Q-150 520 -90 504 M80 500 Q150 520 230 500", "#4C7DB0", 6) + rect(-330, 600, 660, 80, "#3F6FA0", 16) + rect(-330, 600, 660, 14, "rgba(0,0,0,.12)");
    return s;
  }
  /* the voice-message pill over the lap phone (recording): a red dot, the waveform, the time */
  const recPill = () => `<g id="recP" opacity="0"><g transform="translate(0 520)">${rect(-150, -40, 300, 80, "#26262B", 40)}${circ(-108, 0, 14, "#F0433A")}${Array.from({ length: 11 }, (_, i) => `<rect id="rw${i}" x="${-80 + i * 14}" y="-14" width="8" height="28" rx="4" fill="#F5F5F7"/>`).join("")}<text id="recT" x="116" y="9" font-family="Inter" font-weight="600" font-size="24" fill="#F5F5F7" text-anchor="middle">0:01</text></g></g>`;
  const donerBag = () => `<g id="bagG">${path("M-34 -6 Q0 -40 34 -6", "none", 'stroke="#A87142" stroke-width="7"')}${rect(-46, -6, 92, 112, "#F4EEE2", 10)}${rect(-46, 30, 92, 26, "#C8343B")}${txt(0, 50, 19, "#F2EFE6", "DÖNER")}</g>`;
  /* Round 4 (owner: "the hands of the guy talking bout app are non existent… we only see shoulders"): in the two-shot Tarik's
     own arms are hidden and drawn with kod-njenih's arm (zArm, as Leo's): the viewer-left hand holds up the phone he took (screen
     to Emir), the right hand flicks out on "preskačeš"; sleeves from the shoulders, the phone in front of nothing but the room */
  const tkPhone = () => `<g id="tkPh">${rect(-17, -76, 34, 66, "#141414", 7)}${rect(-13, -72, 26, 58, "#2E4D3E", 5)}${rect(-10, -66, 20, 22, "#4E7C63", 3)}${rect(-10, -40, 20, 6, "#F2EFE6", 3)}${rect(-10, -30, 14, 5, "#F2EFE6", 2.5)}</g>`;
  const tkArms = () => `<g id="tkA" opacity="0">${tkPhone()}${zArm("tkL", LOOK.tarik.shirt, S.c, 32)}${zArm("tkR", LOOK.tarik.shirt, S.c, 32)}</g>`;
  function roomSet() {
    makeSet("room", [
      { Z: 1500, html: svgAt(DR.x - 20, DR.y - 20, DR.w + 40, 640, hall()) },
      { Z: 1060, html: svgAt(-4000, -3000, 8000, 3700, roomWall()) },
      { Z: 1040, html: svgAt(-5000, 600, 10000, 1300, planks(600, 1900, 640, { tones: ["#C98F5A", "#BF854F", "#D09A64", "#B97E4A"] })) },
      { Z: 1030, html: svgAt(DR.x - 400, DR.y - 100, 900, 700, `<g id="leafW">${doorLeaf()}</g>`) },
      { Z: 1000, html: svgAt(-600, 100, 1200, 600, bedBack()) },
      { Z: 1000, html: P2.el("emir", LOOK.emir, EX, EY) },
      { Z: 1000, html: svgAt(-400, 380, 800, 400, blanket()) + svgAt(-300, 100, 600, 400, recPill()) },
      { Z: 990, html: P2.el("tarik", LOOK.tarik, TKX0, TKY) + svgAt(-200, 0, 1000, 800, `<g id="bagW">${donerBag()}</g>`) + svgAt(-200, 0, 1000, 800, tkArms()), on: (t) => t >= c.door },
    ]);
  }

  /* ---------------------------------------------------------------- TWO BARBERS ---------------------------------------------------------------- */
  const RW = 1000, BX = [0, RW], GYB = 600;
  function barbWall() {
    let s = "";
    [["#F0A860", "#E29448", "#B8682A"], ["#8CC49A", "#76B086", "#4C8A60"]].forEach(([w, d, tr], i) => { const x0 = BX[i] - RW / 2, ex = i === 0 ? -2500 : 0, ew = i === 1 ? 2500 : 0;
      s += rect(x0 + ex, -3000, RW - ex + ew, 3700, w); for (let x = x0 + ex; x < x0 + RW + ew; x += 100) s += rect(x, -3000, 40, 3300, d, 0, 'opacity=".45"'); s += rect(x0 + ex, 300, RW - ex + ew, 400, d) + rect(x0 + ex, 288, RW - ex + ew, 20, tr); });
    // room 1 (Studio Fade, still open at 21:42): the sign, a mirror, a full waiting bench
    s += rect(-300, -420, 600, 120, INK, 18) + txt(0, -338, 62, GOLD, "STUDIO FADE", 'letter-spacing="2"');
    s += rect(-420, -250, 200, 300, "#B8682A", 20) + rect(-404, -234, 168, 268, "#C6DDE2", 14) + rect(230, -250, 200, 300, "#B8682A", 20) + rect(246, -234, 168, 268, "#C6DDE2", 14);
    // room 2 (Barber Dino, home): a sofa, a lamp, a plant
    s += rect(BX[1] + 260, -60, 12, 380, WOODD) + path(`M${BX[1] + 210} -60 L${BX[1] + 232} -150 H${BX[1] + 300} L${BX[1] + 322} -60Z`, "#F6C453");
    s += rect(BX[1] - 400, -200, 220, 160, "#FBF3DF", 10) + rect(BX[1] - 388, -188, 196, 136, "#6A9FD0", 6) + path(`M${BX[1] - 388} -52 L${BX[1] - 320} -120 L${BX[1] - 270} -80 L${BX[1] - 230} -110 L${BX[1] - 192} -52Z`, "#4E9E54");
    return s;
  }
  function bench() {
    let s = rect(-470, 470, 420, 34, WOODD, 10) + rect(-460, 504, 20, 110, WOODD) + rect(-80, 504, 20, 110, WOODD);
    return s;
  }
  function sofa() {
    const x = BX[1] - 20;
    return rect(x - 300, 330, 600, 200, "#3C7FA8", 50) + rect(x - 320, 440, 640, 140, "#4A90BC", 40) + rect(x - 340, 400, 80, 200, "#3C7FA8", 30) + rect(x + 260, 400, 80, 200, "#3C7FA8", 30) + rect(x - 300, 580, 30, 40, WOODD) + rect(x + 270, 580, 30, 40, WOODD);
  }
  /* Dino on his sofa, feet up: "Javi se sutra." (Round 3: the cucumber slices removed) */
  function barbSet() {
    makeSet("barb", [
      { Z: 1300, html: svgAt(-3000, -3000, 7000, 3800, barbWall()) },
      { Z: 1140, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640, { vx: 500 })) },
      { Z: 1030, html: svgAt(RW / 2 - 30, -1400, 60, 2100, rect(RW / 2 - 24, -1400, 48, 2100, "#FBF3DF") + rect(RW / 2 + 10, -1400, 14, 2100, "rgba(0,0,0,.12)")) },
      { Z: 1010, html: svgAt(-600, 300, 800, 400, bench()) + P2.el("c1", LOOK.c1, -400, 640) + P2.el("c2", LOOK.c2, -260, 640) + P2.el("c3", LOOK.c3, -120, 640) },
      { Z: 1010, html: svgAt(BX[1] - 500, 200, 1000, 500, sofa()) },
      { Z: 1000, html: P2.el("b1", LOOK.b1, 140, GYB + 40) + svgAt(-400, -400, 900, 900, msgB("rep1", 70, 40, Z.others[0].name, Z.others[0].reply, 470)) },
      { Z: 1000, html: P2.el("b2", LOOK.b2, BX[1] - 20, 560) + svgAt(BX[1] - 400, -400, 900, 1000, msgB("rep2", BX[1], 20, Z.others[1].name, Z.others[1].reply, 400)) },
    ]);
  }

  /* ---------------------------------------------------------------- SHOP ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;                   // Emir in the chair (kod-njenih geometry)
  const LX = 270, LY = 640;                                    // Leo beside the chair (never behind it)
  const LEX = -660, LEY = 600;                                 // Leo at the mirror station, 21:47
  const SCLK = { x: -250, y: -250, r: 76 };
  const WC = { wall: "#F4E2BE", st: "rgba(255,255,255,.22)", wain: "#2E7A62", wainL: "#3A8A70", trim: "#C99A44" };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 120) s += rect(x, -3000, 44, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    // the mirror station (left) with its shelf
    s += rect(-840, -440, 360, 560, WC.trim, 30) + rect(-820, -420, 320, 520, "#C6DDE2", 20) + path("M-740 -420 L-670 -420 L-820 -60 L-820 -220Z M-620 -420 L-590 -420 L-760 100 L-792 100Z", "rgba(255,255,255,.38)");
    s += rect(-880, 130, 440, 22, WOODD, 8) + [[-850, "#2E7A78", 74], [-798, "#C8343B", 56], [-750, GOLD, 86], [-560, "#5B7BC0", 66], [-506, "#2E7A78", 80]].map(([x, col, h]) => rect(x, 130 - h, 36, h, col, 9) + rect(x + 9, 120 - h, 18, 12, INK, 4)).join("");
    // the price list (KM)
    s += rect(330, -330, 240, 290, INK, 14) + rect(344, -316, 212, 262, "#FBF8F0", 8) + txt(450, -274, 32, INK, "CIJENE");
    [["Šišanje", "12 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].forEach(([a, b], i) => { s += `<text x="360" y="${-218 + i * 54}" font-family="Plus Jakarta Sans" font-weight="700" font-size="25" fill="${INK}">${a}</text><text x="540" y="${-218 + i * 54}" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="${INK}" text-anchor="end">${b}</text>`; });
    s += clockG("sc", SCLK.x, SCLK.y, SCLK.r);
    // the sign, high
    s += rect(-160, -760, 320, 140, INK, 20) + txt(0, -660, 96, GOLD, Z.shop.sign, 'letter-spacing="10"');
    // a plant + the window light (morning)
    s += rect(640, -80, 120, 160, "#D8573F", 12) + path("M700 -80 Q660 -200 620 -230 Q700 -210 700 -120 Q720 -240 790 -250 Q740 -170 712 -80Z", "#4E9E54");
    return s;
  }
  const LEATHER = "#B8333B", LEATH2 = "#9E2A31";
  const chairBack = () => rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  function chairFront() {
    let s = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8);
    s += rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    s += rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
    return s;
  }
  function lapS() { let g = ""; const pc = LOOK.emirC.pants;
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -36 : 6; g += rect(x0, 552, 30, 84, pc, 12) + ell(x0 + 15, 560, 17, 12, pc) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); } return g; }
  /* the cape: one clean drape from the neck (no outlines, kod-njenih) */
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    s += `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#1E6B47"/>`;
    return s;
  }
  /* the station counter (screen-anchored, closes the frame at the bottom while the phone lies on it) */
  function counter() {
    let s = rect(-900, 0, 2900, 900, WOODD) + rect(-900, 0, 2900, 34, "#9A6B43") + rect(-900, 34, 2900, 8, "rgba(0,0,0,.2)");
    s += rect(60, -148, 84, 150, "#2E7A78", 18) + rect(60, -100, 84, 52, "#F4F1EA") + rect(84, -176, 36, 32, INK, 6);
    s += rect(196, -96, 96, 98, "#9CCBD6", 14) + rect(188, -110, 112, 24, CHROME, 8) + rect(214, -196, 13, 110, INK, 5) + rect(240, -214, 15, 128, "#C8343B", 5) + rect(268, -184, 12, 96, GOLD, 5);
    s += path("M852 -44 h104 l-12 46 h-80z", "#F4F1EA") + path("M876 -92 q28 -22 56 0 l-6 52 h-44z", GOLD) + rect(892, -150, 24, 62, INK, 8);
    return s;
  }
  const ctOn = (t) => inW(t, c.shop, c.leo + 0.3);
  const ctTop = (t) => (ctOn(t) ? lerp(1560, 1600, sm(c.shop, c.leo, t)) + 500 * E(c.leo, c.leo + 0.3, t) : 2100);
  const MORN = (t) => t >= c.morn;
  /* Leo's free arm holds a towel (evening) / the comb (morning): kod-njenih's arm */
  const zArm = (id, sl, sk = S.b, w = 34) => `<g id="${id}"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-12, -2, 8].map((x) => rect(x - 5, -w * 0.95, 10, w * 0.8, sk, 5)).join("")}</g></g>`;
  const towelG = `<g id="towel">${path("M-52 -14 Q-30 -30 0 -24 Q34 -32 54 -12 Q62 14 40 22 Q0 32 -42 20 Q-60 10 -52 -14Z", "#F7F3E8")}${line("M-34 -8 Q0 -16 36 -6 M-30 8 Q0 2 34 10", "#D8D0BE", 4)}</g>`;
  const combG = `<g id="comb">${rect(-10, -60, 16, 128, "#D8573F", 6)}${Array.from({ length: 11 }, (_, i) => rect(-26, -54 + i * 9, 18, 4.5, "#D8573F", 2)).join("")}</g>`;
  function shopSet() {
    makeSet("shop", [
      { Z: 1500, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: 1120, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: P2.el("leoE", LOOK.leo, LEX, LEY) + svgAt(-1200, -200, 1000, 1000, zArm("leA", LOOK.leo.skin, S.b) + towelG), on: (t) => !MORN(t) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, chairBack()), on: MORN },
      { Z: 1000, html: P2.el("emirC", LOOK.emirC, 0, DY), on: MORN },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, chairFront() + lapS() + `<g id="cape">${cape()}</g>`), on: MORN },
      { Z: 1000, html: P2.el("leoM", LOOK.leo, LX, LY) + svgAt(-200, -200, 900, 1000, zArm("lmA", LOOK.leo.skin, S.b) + combG), on: MORN },
      { scr: 1, html: svgAt(-900, -300, 2900, 1300, counter()), on: (t) => ctTop(t) < 1950 },
    ]);
  }

  /* ---------------------------------------------------------------- SPOT ---------------------------------------------------------------- */
  const KMX = -70, KMY = 660, EFX = 230, EFY = 600;
  function spotBack() {
    let s = rect(-4000, -3000, 8000, 4000, "#F6C453");
    for (let x = -4000; x < 4000; x += 140) s += rect(x, -3000, 60, 4000, "rgba(255,255,255,.18)");
    // the painted backdrop: KEMO, big, a red line, tape strips
    s += rect(-560, -520, 1120, 760, "#2F5E9E", 10) + rect(-560, -520, 1120, 760, "none", 10, 'stroke="#F2EFE6" stroke-width="14"');
    s += txt(0, -170, 300, "#F2EFE6", "KEMO", 'letter-spacing="12"') + rect(-420, -110, 840, 26, "#D8573F", 13) + txt(0, 0, 54, GOLD, "NOVI SPOT", 'letter-spacing="6"');
    s += [[-560, -520, -20], [530, -520, 20], [-560, 210, 20], [530, 210, -20]].map(([x, y, r]) => rect(x - 10, y - 14, 70, 28, "#E9DFC6", 4, `transform="rotate(${r} ${x + 25} ${y})"`)).join("");
    /* Round 3: a tad darker (a flat matte dim over the wall + backdrop), and three soft stage beams from above that sweep slowly
       (posed in poseSpot); they live on the wall layer, so they pass BEHIND both men and never over a face */
    s += rect(-4000, -3000, 8000, 4000, "rgba(22,14,34,.36)");
    s += `<defs><linearGradient id="spG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4DA" stop-opacity=".34"/><stop offset=".7" stop-color="#FFF4DA" stop-opacity=".12"/><stop offset="1" stop-color="#FFF4DA" stop-opacity="0"/></linearGradient></defs>`;
    s += SPOTS.map(([sx, sy], i) => `<g id="spB${i}"><path d="M${sx - 18} ${sy} L${sx + 18} ${sy} L${sx + 300} ${sy + 1700} L${sx - 300} ${sy + 1700}Z" fill="url(#spG)"/></g>`).join("");
    return s;
  }
  /* the beams: [source x, source y (top, out of frame), base angle, swing amplitude (deg), speed, phase] */
  const SPOTS = [[-620, -900, 16, 14, 0.85, 0.0], [120, -1000, 0, 20, 0.7, 2.1], [760, -900, -16, 14, 0.95, 4.0]];
  const spotPools = () => `<defs><radialGradient id="spR"><stop offset="0" stop-color="#FFF4DA" stop-opacity=".30"/><stop offset=".6" stop-color="#FFF4DA" stop-opacity=".14"/><stop offset="1" stop-color="#FFF4DA" stop-opacity="0"/></radialGradient></defs>` +
    SPOTS.map((_, i) => `<ellipse id="spP${i}" cx="0" cy="640" rx="240" ry="58" fill="url(#spR)"/>`).join("");
  const poseSpots = (t) => SPOTS.forEach(([sx, sy, a0, amp, w, ph], i) => {
    const a = a0 + amp * Math.sin((t - c.spot) * w + ph);
    setA(`spB${i}`, "transform", `rotate(${f1(-a)} ${sx} ${sy})`);
    setA(`spP${i}`, "cx", f1(sx * 0.8 + 1450 * Math.sin(a * Math.PI / 180)));
  });
  function lights() {
    // v2 (Round 1b): placed where the wide spot framing sees them. Right: a softbox on a stand (behind Emir, right of him);
    // left: an LED panel on a stand at the frame edge, left of Kemo, under the backdrop's text. Layer Z 1100 = behind both men.
    const D = "#2A2D30", legs = (x, y0, y1, w) => line(`M${x} ${y0} L${x - w} ${y1} M${x} ${y0} L${x + w} ${y1} M${x} ${y0} L${x} ${y1}`, D, 7);
    let s = rect(417, 40, 7, 525, D) + legs(420, 560, 604, 46);
    s += path("M364 -86 L476 -86 L458 34 L382 34Z", "#3A3F44") + rect(406, 24, 28, 26, D, 6);
    s += rect(352, -100, 136, 130, "#FBF8F0", 14, `stroke="${D}" stroke-width="10"`) + rect(366, -86, 108, 102, "#FFFDF6", 8);
    s += rect(-302, 236, 7, 330, D) + legs(-298, 562, 604, 40);
    s += rect(-312, 228, 28, 18, D, 4) + rect(-378, 96, 156, 138, D, 10) + rect(-368, 106, 136, 118, "#FBF3DF", 6);
    for (let i = 1; i < 4; i++) s += rect(-368 + i * 34, 106, 2, 118, "rgba(42,45,48,.18)") + rect(-368, 106 + i * 29.5, 136, 2, "rgba(42,45,48,.18)");
    return s;
  }
  function cineCam() {
    // v2 (Round 1b): a cinema camera on a tripod, front right, lens toward Kemo, a small red REC light on top (Z 950: in front of
    // Emir's floor line, right of his legs, below his feet in the close-ups)
    const D = "#2A2D30";
    let s = line("M310 612 L258 800 M310 612 L310 800 M310 612 L362 800", D, 9) + rect(296, 600, 28, 14, D, 3);
    s += rect(265, 540, 90, 60, D, 10) + rect(277, 524, 56, 8, D, 4) + rect(281, 524, 6, 18, D) + rect(323, 524, 6, 18, D);
    s += rect(229, 552, 38, 36, "#1F2326", 6) + rect(224, 548, 10, 44, "#1F2326", 3) + ell(229, 570, 4, 16, "#5A7FA8");
    s += rect(355, 548, 16, 22, "#1F2326", 4) + rect(277, 552, 40, 24, "#3A3F44", 4);
    s += circ(343, 532, 9, "rgba(240,67,58,.3)") + circ(343, 532, 5.5, "#F0433A");
    return s;
  }
  /* Round 4 (new e10 "Kemo me pito gdje se šišam, poslao sam mu link"): the message that lands on Kemo's phone, over him: a plain
     messenger bubble with a link preview (title + chairo.app link), small and readable */
  const kmCard = () => `<g id="kmCard" opacity="0">${rect(-200, -62, 400, 124, "#2C2C31", 26)}${rect(-186, -48, 372, 96, "#1B1B1F", 16)}${rect(-174, -36, 72, 72, "#1E6B47", 12)}${txt(-138, 15, 40, "#F2EFE6", "L")}` +
    `<text x="-88" y="-6" font-family="Plus Jakarta Sans" font-weight="800" font-size="23" fill="#F5F5F7">Leo · Zakaži termin</text><text x="-88" y="25" font-family="Inter" font-weight="600" font-size="20" fill="#8FB0FF">chairo.app/book/leo</text></g>`;
  function spotSet() {
    makeSet("spot", [
      { Z: 1500, html: svgAt(-4000, -3000, 8000, 4000, spotBack()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640, { tones: ["#8E979D", "#858E94", "#979FA5", "#7F888E"], ln: "#6E767C" }) + rect(-5000, 520, 10000, 1300, "rgba(22,14,34,.32)") + spotPools()) },
      { Z: 1100, html: svgAt(-1000, -400, 2000, 1200, lights()) },
      { Z: 1090, html: P2.el("emirF", LOOK.emirF, EFX, EFY) },
      { Z: 1000, html: P2.el("kemo", LOOK.kemo, KMX, KMY) + svgAt(-400, -100, 800, 500, kmCard()) },
      { Z: 950, html: svgAt(162, 492, 300, 400, `<g transform="translate(12 12)">${cineCam()}</g>`) },
    ]);
  }

  /* ================= arms (kod-njenih) ================= */
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    const ex = (S0[0] + H[0]) / 2 + nx * bend, ey = (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? 0.86;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    g.querySelector(".fg").setAttribute("opacity", 0);
  }
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };

  /* ================= ROOM: one frame ================= */
  const NIGHT = 2 * 60 + 47, REC = 3 * 60 + 12, TONIGHT = 21 * 60 + 40;
  function poseRoom(t) {
    /* the clock: 02:47 → (on the cut to 03:12) a quick turn → 03:12 → one smooth spin forward to 21:40 → creeping to 21:46 */
    const q = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    let mins = NIGHT + 0.4 * t;
    if (t >= c.v312) mins = lerp(NIGHT + 0.4 * c.v312, REC, E(c.v312, c.v312 + 0.4, t, q)) + 0.3 * Math.max(0, t - c.v312 - 0.4);
    if (t >= c.jump0) mins = lerp(REC + 0.6, TONIGHT + 24 * 60, E(c.jump0, c.jump1, t, q)) + 6 * sm(c.jump1, c.phOut, t);
    poseClock("rc", RCLK.x, RCLK.y, mins);
    /* Emir */
    /* Round 3: the hood is pulled up over 0.5 s (centred on the old pop at v312 + 0.12) and pushed back over 0.5 s (centred on
       jump0 + 0.3); a small shoulder lift while his hands do it */
    const HU0 = c.v312 - 0.13, HD0 = c.jump0 + 0.05, HL = 0.5;
    const tonight = t >= c.jump0, hood = E(HU0, HU0 + HL, t, lin) * (1 - E(HD0, HD0 + HL, t, lin));
    const lift = 5 * (Math.sin(Math.PI * E(HU0, HU0 + HL, t, lin)) + Math.sin(Math.PI * E(HD0, HD0 + HL, t, lin)));
    const st = { phone: 1, pscr: inW(t, c.dm, c.jump0) ? 1 : 0, hood, mood: "flat", look: 0, lookY: 4, faceY: 3, bob: 1.4 * Math.sin(t * 2) + lift, head: 1.5 * Math.sin(t * 1.3), blink: blink(t, 0.7) };
    if (t < c.meni) Object.assign(st, { mood: t < c.povS ? "sad" : "flat", lookY: 5, faceY: 4 });
    else if (t < c.dm) { const k = E(c.meni, c.meni + 0.2, t, eo); Object.assign(st, { mood: "sad", look: 0, lookY: lerp(5, -1, k), faceY: lerp(4, 0, k), head: -4 * k + 1.2 * Math.sin(t * 1.6), headY: 4 * k, blink: inW(t, c.meni + 0.7, c.meni + 0.8) ? 1 : 0 }); }
    else if (t < c.v312) { Object.assign(st, { mood: "angry", lookY: 3, head: t < c.faceN ? 1.5 * Math.sin(t * 1.3) : 3 * Math.sin((t - c.faceN) * 9) * Math.exp(-(t - c.faceN) * 3) }); }   /* Round 3: before faceN exp() grew ~100× → the head swung behind the phone */
    else if (t < c.jump0) { const rec = inW(t, c.rec, c.recEnd); Object.assign(st, { mood: rec ? "sad" : "flat", lookY: 4, faceY: 4, head: rec ? -3 + 2 * Math.sin(t * 4) : 0, bob: 1.2 * Math.sin(t * 2.4) }); }
    else if (t < c.kemo) { const k = E(c.door, c.door + 0.25, t, eo); Object.assign(st, { mood: "surprised", look: 7 * k, lookY: -1, faceX: 5 * k, head: 4 * k, pscr: 0 }); }
    else if (t < c.grab) Object.assign(st, { mood: "shock", lookY: 4, faceY: 3, pscr: 0 });
    else if (t < c.two) { const k = E(c.grab, c.grab + 0.2, t, eo); Object.assign(st, { phone: t < c.grab + 0.05 ? 1 : 0, mood: t < c.face7 ? "surprised" : "shock", look: 7 * k, faceX: 5 * k, lookY: -2, head: 3 * k }); }
    else if (t < c.povL) { Object.assign(st, { phone: t >= c.povL - 0.35 ? 1 : 0, mood: t < c.sheep ? "surprised" : "innocent", look: t < c.sheep ? 7 : 3, faceX: 4, lookY: t < c.sheep ? -2 : 3, head: t < c.sheep ? 3 : -4 + 1.5 * Math.sin(t * 3) }); }
    else Object.assign(st, { mood: "smile", lookY: 4, faceY: 3, pscr: 0 });
    P2.pose(byId("emir"), st);
    /* the voice-message pill: the waveform moves while he talks; the time counts */
    const rp = inW(t, c.rec - 0.06, c.recEnd + 0.2); setA("recP", "opacity", rp ? 1 : 0);
    if (rp) { const s0 = backO(E(c.rec - 0.06, c.rec + 0.1, t, lin), 2); setA("recP", "transform", `translate(0 ${f1(-30 * (1 - s0))}) scale(${Math.max(0.01, s0).toFixed(3)})`);
      for (let i = 0; i < 11; i++) { const on = inW(t, LS("e4"), LE("e4")), h = on ? 10 + 26 * Math.abs(Math.sin(t * 11 + i * 1.7)) * Math.abs(Math.sin(t * 5.3 + i)) : 6; setA(`rw${i}`, "height", f1(h)); setA(`rw${i}`, "y", f1(-h / 2)); }
      const sec = Math.min(2, Math.floor((t - c.rec) * 1.4) + 1); const e = byId("recT"); if (e && e.textContent !== `0:0${sec}`) e.textContent = `0:0${sec}`; }
    /* the door swings open (hinged on the right), Tarik steps in with the bag */
    const op = E(c.door, c.door + 0.26, t, eo); setA("leafW", "transform", `translate(${f1(DR.x + DR.w)} ${DR.y}) scale(${lerp(1, 0.14, op).toFixed(3)} 1) skewY(${f1(4 * op)}) translate(${-DR.w} 0)`);
    if (t >= c.door) {
      const wk = E(c.tIn, c.tIn + 0.6, t), walking = wk > 0 && wk < 1, w = walking ? Math.sin((t - c.tIn) * 13) : 0;
      const k2 = E(c.grab - 0.4, c.grab, t);   // he moves to the bed before he grabs the phone
      const tx = lerp(lerp(0, -40, wk), -40, k2), ty = lerp(0, 22, wk);
      const tst = { x: tx, y: ty, s: lerp(1, 1.05, wk), legL: 14 * w, legR: -14 * w, bob: walking ? 4 * Math.abs(w) : 1.2 * Math.sin(t * 2.1), mood: t < c.kemo ? "flat" : t < c.grab ? "bored" : t < c.two ? "flat" : "dead", look: -7, faceX: -5, lookY: 1, head: 1.5 * Math.sin(t * 1.4), blink: blink(t, 1.9), armR: t >= c.kemo ? -4 : 0 };
      const two = inW(t, c.two, c.povL);
      if (two) Object.assign(tst, { mood: t < c.sheep ? "flat" : "smirk", head: -2 + 1.5 * Math.sin(t * 2), noL: 1, noR: 1 });
      P2.pose(byId("tarik"), tst);
      setA("tkA", "opacity", two ? 1 : 0);
      if (two) {
        /* the phone hand: raised beside him toward Emir, a small shake on "preskačeš", held out to Emir before he takes it back */
        const SL = shoulder(TKX0, TKY, tst.s, tst, 0), SR = shoulder(TKX0, TKY, tst.s, tst, 1);
        const up = E(c.two, c.two + 0.28, t, eo), sh = E(c.sheep, c.sheep + 0.12, t) * (1 - E(c.sheep + 0.35, c.sheep + 0.5, t));
        /* before the cut to Emir's hands he tosses the phone back: a short arc into Emir's hands (his lap phone shows from povL − 0.35) */
        const fk = Math.sin(Math.PI * E(c.povL - 0.7, c.povL - 0.45, t)), q = E(c.povL - 0.6, c.povL - 0.36, t, lin);
        const HL = [lerp(SL[0] - 30, SL[0] - 66, up) - 22 * fk + 4 * Math.sin((t - c.sheep) * 30) * sh, lerp(SL[1] + 100, SL[1] + 2, up) - 12 * fk + 2 * Math.sin(t * 2.2)];
        drawArm("tkL", SL, HL, 0, { down: 1 });
        const px = lerp(HL[0], EX + 4, q), py = lerp(HL[1] + 10, EY - 432 + 296, q) - 110 * Math.sin(Math.PI * q);
        setA("tkPh", "transform", `translate(${f1(px)} ${f1(py)}) rotate(${f1(-6 - 354 * q)})`);
        setA("tkPh", "opacity", t < c.povL - 0.36 ? 1 : 0);
        /* the free hand: down by his side, then out, palm up, on "preskačeš… ko uslove korišćenja" */
        const fl = E(c.sheep - 0.08, c.sheep + 0.2, t, eo);
        const HR = [SR[0] + lerp(16, 40, fl) + 3 * Math.sin(t * 2.6) * fl, SR[1] + lerp(106, 56, fl)];
        drawArm("tkR", SR, HR, 1, { down: 1 });
      }
      /* the bag hangs from his viewer-left hand; after the door he holds it up a little (the joke: dinner first) */
      const hx = TKX0 + tx - 80 * tst.s + 13 * tst.s + 14, hy = TKY + ty - (432 - 304) * tst.s + 16;
      setA("bagW", "transform", `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(4 * Math.sin(t * 3) + (walking ? 8 * w : 0))}) scale(.9)`);
      setA("bagW", "opacity", t < c.two ? 1 : 0);
    }
  }

  /* ================= BARBERS: one frame ================= */
  function poseBarb(t) {
    /* 1: Studio Fade: three clients asleep on the bench behind him; he types without looking up: "Puno do ponedjeljka." */
    { const st = { phone: 1, mood: "bored", lookY: 5, faceY: 4, head: 2 * Math.sin(t * 2), bob: 1.4 * Math.sin(t * 2.4), blink: blink(t, 0.4) }; if (t >= c.rep1) Object.assign(st, { mood: "dead", lookY: -1, faceY: 0, head: -3 });
      P2.pose(byId("b1"), st);
      ["c1", "c2", "c3"].forEach((id, i) => P2.pose(byId(id), { mood: "closed", head: [-12, 10, -8][i] + 2 * Math.sin(t * 1.3 + i), headY: 6, bob: 1.6 * Math.sin(t * 1.1 + i * 2), sit: 64, lean: [-4, 3, -2][i], blink: 1 }));
      const p = backO(E(c.rep1, c.rep1 + 0.2, t, lin), 2); setA("rep1", "opacity", t >= c.rep1 ? 1 : 0); setA("rep1", "transform", `translate(70 40) scale(${Math.max(0.01, p).toFixed(3)}) translate(-70 -40)`); }
    /* 2: Barber Dino at home: on the sofa, a cucumber face mask, he answers with one thumb: "Javi se sutra." */
    { const st = { phone: 1, sit: 60, mood: t >= c.rep2 ? "smirk" : "closed", lookY: 4, head: 6 + 2 * Math.sin(t * 1.5), bob: 1.2 * Math.sin(t * 1.8), lean: 5, blink: 0 };
      P2.pose(byId("b2"), st);
      /* Round 3: no cucumber slices (owner: "looks like 2 pickles on his face") */
      const p = backO(E(c.rep2, c.rep2 + 0.2, t, lin), 2); setA("rep2", "opacity", t >= c.rep2 ? 1 : 0); setA("rep2", "transform", `translate(${BX[1]} 20) scale(${Math.max(0.01, p).toFixed(3)}) translate(${-BX[1]} -20)`); }
  }

  /* ================= SHOP: one frame ================= */
  const EVE = 21 * 60 + 47, AM = 8 * 60 + 30;
  function poseShop(t) {
    poseClock("sc", SCLK.x, SCLK.y, MORN(t) ? AM + 0.5 * (t - c.morn) : EVE + 0.3 * (t - c.shop));
    if (!MORN(t)) {
      /* 21:47: Leo wipes the station; the phone on the counter lights up; he leans in and smiles */
      const k = E(c.push + 0.1, c.push + 0.3, t), sp = E(LS("l1") - 0.1, LS("l1") + 0.1, t);
      const st = { mood: t < c.push + 0.2 ? "flat" : sp > 0 ? "happy" : "smile", look: lerp(-4, 0, sp), lookY: lerp(6, 2, sp), faceY: lerp(5, 1, sp), head: lerp(3 * Math.sin(t * 5), 4 * sp, k), bob: 1.4 * Math.sin(t * 2), blink: blink(t, 1.3), noR: 1 };
      P2.pose(byId("leoE"), st);
      const SR = shoulder(LEX, LEY, 1, st, 1), wipe = t < c.push + 0.1 ? 1 : 0.15;
      const H = [LEX + 70 + 34 * Math.sin(t * 9) * wipe, LEY - 150 + 8 * Math.cos(t * 9) * wipe];
      drawArm("leA", SR, H, 1, { need: 150, sleeve: -0.55 }); setA("towel", "transform", `translate(${f1(H[0])} ${f1(H[1] + 6)}) rotate(${f1(8 * Math.sin(t * 9))})`);
      return;
    }
    /* 08:30: Emir in the chair (cape on), Leo beside it with the comb */
    const turn = t >= c.turn, bd = t >= c.badge;
    const e = { sit: SIT, noL: 1, noR: 1, mood: t < LE("e9") ? "angry" : turn ? (bd ? "stunned" : "surprised") : "sad", look: 5, faceX: 3, lookY: -2, bob: 1.1 * Math.sin(t * 2), head: -2 + 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.7) };
    if (bd) Object.assign(e, { wide: 1 + 0.2 * E(c.badge, c.badge + 0.12, t, eo), pupS: 0.6, head: 2 * Math.sin((t - c.badge) * 20) * Math.exp(-(t - c.badge) * 4) });
    P2.pose(byId("emirC"), e);
    setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2))})`);
    const l = { noR: 1, mood: t < LS("l2") ? "flat" : turn ? "smirk" : "smile", look: -6, faceX: -4, lookY: 2, bob: 1.3 * Math.sin(t * 1.9 + 1), head: -2 + 1.4 * Math.sin(t * 1.4), blink: blink(t, 2.1), lean: -2 };
    if (inW(t, LS("e9"), LE("e9") + 0.2)) Object.assign(l, { mood: "surprised", lookY: 0 });
    P2.pose(byId("leoM"), l);
    const SR = shoulder(LX, LY, 1, l, 1), H = [LX + 60, LY - 230 + 6 * Math.sin(t * 2.2)];
    drawArm("lmA", SR, H, 1, { need: 150, sleeve: -0.55 }); setA("comb", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(-20 + 3 * Math.sin(t * 2))}) translate(0 -30)`);
  }

  /* ================= SPOT: one frame ================= */
  function poseSpot(t) {
    poseSpots(t);
    /* Round 4: Kemo stops waving and turns to Emir on "pito" (asks), his phone tings on "mu" and he looks down at it (the link
       card pops over him); Emir, the same raised-brow smirk, lifts his phone on "poslao" and taps; to us at the end */
    const ph = (t - c.spot) * 8.6, gl = E(c.glance, c.glance + 0.18, t, eo) * (1 - E(c.ting + 0.06, c.ting + 0.22, t)), dn = E(c.glance, c.glance + 0.35, t, eo), kp = t >= c.ting + 0.06;
    const rd = E(c.ting + 0.06, c.ting + 0.26, t, eo);
    P2.pose(byId("kemo"), { s: 1.08, mood: kp ? "grin" : gl > 0.5 ? "surprised" : "grin", bob: lerp(7, 2, dn) * Math.abs(Math.sin(ph / 2)), lean: lerp(4 * Math.sin(ph / 2), 0, dn) + 6 * gl, armR: lerp(-140 + 18 * Math.sin(ph), -8, dn), armL: lerp(12 + 8 * Math.abs(Math.sin(ph / 2 + 1)), 6, dn), head: lerp(lerp(4 * Math.sin(ph / 2), 14, gl), 3, rd), look: lerp(lerp(0, 8, gl), 2, rd), lookY: 5 * rd, faceX: 8 * gl, faceY: 4 * rd, blink: 0, phone: kp ? 1 : 0 });
    const cd = E(c.ting, c.ting + 0.22, t, (x) => backO(x, 1.6));
    setA("kmCard", "opacity", t >= c.ting ? 1 : 0);
    if (t >= c.ting) setA("kmCard", "transform", `translate(${f1(KMX + 110)} ${f1(70 - 2 * Math.sin((t - c.ting) * 2))}) scale(${Math.max(0.01, 0.85 * lerp(0.5, 1, cd)).toFixed(3)})`);
    const us = t >= c.lookA, tap = inW(t, c.ting - 0.14, c.ting - 0.02);
    P2.pose(byId("emirF"), { s: 1.02, mood: "smirk", look: us ? 0 : -6, lookY: us ? 0 : tap ? 5 : 1, faceX: us ? 0 : -3, head: (us ? 0 : -3) + 3 * Math.sin(ph / 2), bob: 3 * Math.abs(Math.sin(ph / 2)), blink: us ? (inW(t, c.lookB + 0.2, c.lookB + 0.28) ? 1 : 0) : blink(t, 0.9), armL: 10, armR: -10, phone: t >= c.send ? 1 : 0 });
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  const SH = {
    hook: cam(0, 346, 2.75), hook2: cam(0, 392, 3.3), face: cam(0, 280, 3.4), face2: cam(4, 276, 3.7),
    clk: cam(0, 222, 2.0), clk2: cam(0, 230, 2.15), wide: cam(280, 390, 1.36), wide2: cam(270, 392, 1.4),
    two: cam(190, 300, 1.8), two2: cam(185, 298, 1.88), e7: cam(0, 286, 3.2), e7b: cam(0, 284, 3.4),
    b1: cam(40, 250, 1.62), b1b: cam(60, 246, 1.72), b2: cam(BX[1] - 20, 230, 1.74), b2b: cam(BX[1] - 20, 224, 1.84),
    eve: cam(LEX + 175, 250, 1.95), eve2: cam(LEX + 170, 240, 2.05), leo: cam(LEX + 6, 270, 2.7), leo2: cam(LEX + 6, 262, 2.85),
    morn: cam(110, 300, 1.62), morn2: cam(100, 290, 1.72), em: cam(-10, 290, 2.5), lo: cam(190, 270, 2.3),
    spot: cam(60, 270, 1.55), spot2: cam(70, 268, 1.66), spotTwo: cam(80, 250, 1.9), emF: cam(EFX - 20, 250, 2.4), spotEnd: cam(100, 248, 2.02),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  const whipIn = (C0, t, t0, dir = 1, amp = 480) => { const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C0, { x: C0.x - dir * amp * i * i * i }); };
  const whipOut = (C0, t, t1, dir = 1, amp = 480) => { const o = clamp((t - (t1 - WH)) / WH); return Object.assign({}, C0, { x: C0.x + dir * amp * o * o * o }); };
  function shot(t) {
    const W = (A, B, t0, d = 0.24, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.b1) {
      let C0;
      if (t < c.meni) C0 = mixC(SH.hook, SH.hook2, E(0, c.povS + 0.3, t, (x) => 1 - Math.pow(1 - x, 2)));
      else if (t < c.faceN) C0 = whipIn(mixC(SH.face, SH.face2, sm(c.meni, c.faceN, t)), t, c.meni, -1, 260);
      else if (t < c.v312) C0 = W(SH.face2, SH.clk, c.faceN, 0.3);
      else if (t < c.jump0) C0 = mixC(SH.clk, SH.clk2, sm(c.v312, c.jump0, t));
      else C0 = W(SH.clk2, mixC(SH.wide, SH.wide2, sm(c.jump0, c.b1, t)), c.jump0, 0.34);
      C0 = jolt(C0, t, c.door, 0.7);
      return { s: "room", C: whipOut(drift(C0, t, 0.35), t, c.b1, 1, 520) };
    }
    if (t < c.grab) {
      let C0 = t < c.b2 ? mixC(SH.b1, SH.b1b, sm(c.b1, c.b2, t)) : W(SH.b1b, mixC(SH.b2, SH.b2b, sm(c.b2, c.grab, t)), c.b2, 0.26);
      C0 = jolt(C0, t, c.rep1, 0.5); C0 = jolt(C0, t, c.rep2, 0.5);
      return { s: "barb", C: whipOut(whipIn(drift(C0, t, 0.25), t, c.b1, 1, 420), t, c.grab, 1, 460) };
    }
    if (t < c.shop) {
      let C0;
      if (t < c.face7) C0 = whipIn(SH.two, t, c.grab, 1, 400);
      else if (t < c.two) C0 = whipIn(mixC(SH.e7, SH.e7b, sm(c.face7, c.two, t)), t, c.face7, -1, 260);
      else C0 = W(SH.e7b, mixC(SH.two, SH.two2, sm(c.two, c.povL, t)), c.two, 0.3);
      if (t >= c.povL) C0 = mixC(SH.two2, SH.hook, sm(c.povL, c.phOut, t));
      return { s: "room", C: whipOut(drift(C0, t, 0.3), t, c.shop, 1, 520) };
    }
    if (t < c.spot) {
      let C0;
      if (t < c.morn) { C0 = t < c.leo ? mixC(SH.eve, SH.eve2, sm(c.shop, c.leo, t)) : W(SH.eve2, mixC(SH.leo, SH.leo2, sm(c.leo, c.morn, t)), c.leo, 0.3); C0 = whipIn(C0, t, c.shop, 1, 420); }
      else {
        C0 = whipIn(mixC(SH.morn, SH.morn2, sm(c.morn, LS("e9") + 0.4, t)), t, c.morn, -1, 420);
        if (t >= LS("e9") + 0.2) C0 = W(C0, SH.em, LS("e9") + 0.2, 0.3);
        if (t >= LS("l2") - 0.1) C0 = W(SH.em, mixC(SH.lo, Object.assign({}, SH.lo, { z: SH.lo.z + 30 }), sm(LS("l2"), c.turn, t)), LS("l2") - 0.1, 0.3);
        C0 = jolt(C0, t, c.badge, 0.9);
      }
      return { s: "shop", C: whipOut(drift(C0, t, 0.3), t, c.spot, 1, 520) };
    }
    {
      let C0 = whipIn(mixC(SH.spot, SH.spot2, sm(c.spot, c.glance, t)), t, c.spot, 1, 420);
      if (t >= c.glance - 0.2) C0 = W(SH.spot2, SH.spotTwo, c.glance - 0.2, 0.3);
      /* Round 4: the end push stays on both (was the close-up on Emir), so the link card over Kemo reads up to the CTA */
      if (t >= c.lookA - 0.15) C0 = W(SH.spotTwo, SH.spotEnd, c.lookA - 0.15, 0.35);
      return { s: "spot", C: drift(C0, t, 0.35) };
    }
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    roomSet(); barbSet(); shopSet(); spotSet();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.door - 0.02, c.door + 0.3], [c.badge - 0.04, c.badge + 0.3]];
  const POSE = { room: poseRoom, barb: poseBarb, shop: poseShop, spot: poseSpot };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C; camNow = C0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const Zl = L.zf ? L.zf(t) : L.Z; const vis = (L.scr || Zl - C0.z >= 190) && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      let tr;
      if (L.scr) tr = `translate(${(-(C0.x - LEX) * 0.9).toFixed(2)}px,${(ctTop(t) - (C0.y - 250) * 0.05).toFixed(2)}px)`;
      else { const k = 1000 / (Zl - C0.z); tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`; }
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t);
    (window.__frameHooks || []).forEach((f) => f(t));
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; dialogue only ================= */
  const tkPos = (t) => { const wk = E(c.tIn, c.tIn + 0.6, t), k2 = E(c.grab - 0.4, c.grab, t); return [TKX0 + lerp(lerp(0, -40, wk), -40, k2), TKY + lerp(0, 22, wk), lerp(1, 1.05, wk)]; };
  const HEAD = {
    emir: () => ({ Zl: 1000, x: EX, y: EY - 392 }), tarik: (t) => { const [x, y, s] = tkPos(t); return { Zl: 990, x, y: y - 392 * s }; },
    emirC: () => ({ Zl: 1000, x: -4, y: DY - 392 + SIT }), kemo: () => ({ Zl: 1000, x: KMX, y: KMY - 392 * 1.08 }), leoE: () => ({ Zl: 1000, x: LEX, y: LEY - 392 }), leoM: () => ({ Zl: 1000, x: LX, y: LY - 392 }),
  };
  const BUBS = [
    { who: "tarik", a: LS("t1") - 0.05, b: Math.min(LE("t1") + 0.14, c.kemo), lines: ["Brate, to je frizer,", "nije Amina."], at: LS("t1") + 0.5 },
    { who: "up", a: LS("t2") - 0.05, b: c.zoom - 0.02, lines: ["Daj to,"] },
    { who: "up", a: c.zoom - 0.02, b: Math.min(LE("t2") + 0.1, c.face7), lines: ["čitaj ovo."] },
    { who: "emir", a: LS("e7") - 0.05, b: LE("e7") + 0.06, lines: ["Otkad to stoji?"], at: LS("e7") + 0.2, bot: 470 },
    { who: "tarik", a: LS("t3") - 0.05, b: wT("t3", "ti") - 0.05, lines: ["Od oktobra."], at: wT("t3", "ti") - 0.3 },
    { who: "tarik", a: wT("t3", "ti") - 0.05, b: LE("t3") + 0.12, lines: ["Ti preskačeš tekst", "ko uslove korišćenja."], at: wT("t3", "tekst") },
    { who: "leoE", a: LS("l1") - 0.05, b: Math.min(LE("l1") + 0.3, c.morn), lines: ["Eto ga."], at: LS("l1") + 0.2 },
    { who: "emirC", a: LS("e9") - 0.05, b: Math.min(LE("e9") + 0.1, LS("l2") - 0.07), lines: ["Tri sedmice, Leo."], at: LS("e9") + 0.3 },
    { who: "leoM", a: LS("l2") - 0.05, b: c.turn + 0.06, lines: ["Nisam te ja ostavio,", "brate."], at: wT("l2", "ostavio") },
    { who: "up", a: c.turn + 0.06, b: Math.min(LE("l2") + 0.12, c.spot), lines: ["Imaš još 400 ljudi", "ispred sebe u inboxu."] },
    { who: "kemo", a: c.glance + 0.04, b: c.ting - 0.04, lines: ["Gdje se šišaš?"], at: c.glance + 0.4 },   /* Round 4 */
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r)]; };
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      if (B.who === "up") { B.Tp = 230; B.Bm = B.Tp + H; continue; }
      if (!B.bot) { const at = B.at ?? (B.a + B.b) / 2, h = HEAD[B.who](at); B.Bm = proj(h.Zl, h.x, h.y, shot(at).C)[1] - GAP; } else B.Bm = B.bot;
      B.Bm = Math.max(B.Bm, TMIN + H); B.Tp = B.Bm - H; }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  let bubLast = "";
  function bubbleAt(t, C0) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W = B.w + 2 * BPX, L = 540 - W / 2, R = 540 + W / 2; let tx, ty;
    if (B.who === "up") { tx = 640; ty = B.Tp - 70; }
    else { const h = HEAD[B.who](t), [hx, hy] = proj(h.Zl, h.x, h.y, C0), X = clamp(hx, 60, 1020), bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = Math.max(46, hy - 6 - B.Bm), len = Math.hypot(dx, dy), m = Math.min(1, 76 / len); tx = bx + dx * m; ty = B.Bm + dy * m; }
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  /* ================= the portrait for the app (Leo) ================= */
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 235" width="360" height="470"><rect x="-10" y="10" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.leo, "#F4E2BE"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
