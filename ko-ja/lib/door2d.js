/* lib/door2d.js: "Ko ja?", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, a multiplane camera, people from
   lib/people2d.js, centred speech bubbles instead of mouths). NEW here: a phone call splits the picture: shot(t) returns a LIST of panels,
   each with its own set, camera and cut.
   Seek-safe: renderAt(t) is a pure function of t. GENERATED from build_parts/ by build_parts/assemble.py. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const byId = (id) => document.getElementById(id);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const ei = (x) => x * x * x;
  const lin = (x) => x;
  const backO = (x, o = 1.1) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const inW = (t, a, b) => t >= a && t < b;
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const wT = (id, w) => LINES[id].times[LINES[id].text.indexOf(w)];
  const L2 = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);
  /* a damped spring kick that starts at t0 */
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
  const INK = "#141414", CREAM = "#F2EFE6", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOOD = "#8A5A3B", WOODD = "#5E3E26";

  /* a plank floor in perspective (warm wood, never a checker) */
  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"];
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="#A87142" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="#A87142" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.28)");
  }

  /* ================= layers + sets ================= */
  const SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, zf: ly.zf, on: ly.on, scr: ly.scr }; });
    host().appendChild(el);
    return (SETS[name] = { name, el, L, vis: false });
  }

  /* the wall clock face; the hands are posed */
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) { const a = i * 30; s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`; }
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };
  /* ================= the people ================= */
  const DK = "#2B1D18", AUB = "#7A3420", NEWC = "#E0A046";
  const LOOK = {
    him: { shirt: "#3E7CB1", top: "puffer", hair: "clean", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false },
    himB: { shirt: "#3E7CB1", top: "puffer", hair: "wild", hairC: DK, beard: "wild", beardC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false },
    himH: { shirt: "#5B8C5A", top: "sweater", acc2: "#D6EDB8", hair: "clean", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 7, belt: false },
    her: { shirt: "#E7B23C", top: "sweater", acc2: "#FBF3DF", hair: "long", hairC: AUB, lashes: 1, lipC: "#B5483F", skin: S.a, pants: "#5A4A78", browC: "#5A2414", browW: 5, belt: false },
    her2: { shirt: "#E7B23C", top: "sweater", acc2: "#FBF3DF", hair: "shoulder", hairC: NEWC, lashes: 1, lipC: "#C8343B", earrings: "#E7C266", skin: S.a, pants: "#5A4A78", browC: "#9A6420", browW: 5, belt: false },
    kid: { shirt: "#E5674B", top: "hoodie", acc2: "#C44E36", hair: "bowl", hairC: DK, skin: S.a, pants: "#2B3A55", browC: DK, browW: 6, belt: false },
    bar: { shirt: "#FBF8F0", top: "tee", hair: "side", hairC: "#B5692E", skin: S.a, pants: "#2B3A55", apron: "#2E7A78", browC: "#8A4A1E", browW: 5, belt: false },
  };
  const GY = 620, XO = -142, XI = 146, XK = 240, KS = 0.64;
  const armP = (id, L, w = 27) => zArm(id, L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const portrait = (id, look, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${f1(w * 235 / 180)}" viewBox="-10 -2 180 235">${P2.svg(id, look)}</svg>`;
  /* the shopping bag: bread and leeks */
  const bagG = (id) => `<g id="${id}">${path("M-26 -70 Q-34 -128 -20 -136 Q-6 -128 -10 -70Z", "#D9964A")}${line("M-26 -120 L-14 -112 M-27 -104 L-14 -96", "#B5742E", 4)}${line("M10 -66 L22 -140", "#8FBF6A", 9)}${line("M18 -66 L34 -128", "#6FA04E", 9)}${path("M-44 -78 L44 -78 L38 34 H-38Z", "#E3C08A")}${path("M-44 -78 L44 -78 L42 -60 H-42Z", "#CFA568")}</g>`;
  /* the dog: origin at the paws */
  const dog = (id) => `<g id="${id}"><g id="${id}T">${path("M44 -46 Q78 -62 74 -92 Q62 -74 36 -64Z", "#D9CBB4")}</g>${rect(-34, -70, 80, 46, "#F6EEDF", 22)}${rect(-30, -34, 15, 36, "#F6EEDF", 6)}${rect(-8, -34, 15, 36, "#D9CBB4", 6)}${rect(26, -34, 15, 36, "#F6EEDF", 6)}<g id="${id}H">${circ(-34, -88, 33, "#F6EEDF")}${ell(-56, -78, 21, 15, "#FFFFFF")}${ell(-72, -84, 8, 6, INK)}${path("M-22 -116 Q2 -112 0 -74 Q-14 -70 -22 -88Z", "#8A5A3B")}<g id="${id}O">${circ(-44, -96, 8, "#FFFFFF")}${circ(-46, -95, 4.5, INK)}</g>${line("M-66 -70 Q-56 -64 -48 -70", INK, 3.5)}</g></g>`;

  /* ---------------------------------------------------------------- THE DOOR, CUT IN HALF ---------------------------------------------------------------- */
  function wallSection() {
    /* left: the stairwell; right: home */
    let s = rect(-3000, -2400, 3000, 3400, "#E9E4D3") + rect(-3000, 330, 3000, 670, "#7FB8A8") + rect(-3000, 322, 3000, 10, "#5E9A8A");
    s += rect(-250, -90, 120, 160, "#8A9AA0", 6) + rect(-240, -80, 100, 140, "#BFE0EA") + line("M-190 -80 V60 M-240 -12 H-140", "#8A9AA0", 6);
    s += rect(-70, 236, 34, 46, "#5E6A70", 6) + circ(-53, 254, 8, "#E7C266") + rect(-62, 268, 18, 6, "#FBF8F0", 2);
    s += rect(0, -2400, 3000, 3400, "#F2B8A0"); for (let i = 0; i < 24; i++) s += rect(14 + i * 62, -2400, 26, 3400, "#EEAB90");
    s += rect(0, 586, 3000, 60, "#FBF3DF");
    /* the photo: mum, the boy and a very hairy dad */
    s += rect(104, -82, 164, 134, "#8A5A3B", 7) + rect(113, -73, 146, 116, "#CFE6EA") + `<svg x="113" y="-73" width="146" height="116.8" viewBox="0 0 180 144">${rect(0, 104, 180, 40, "#7FB07A")}<g id="wpA">${portrait("ph1", LOOK.himB, 2, 10, 104)}</g><g id="wpB">${portrait("ph4", LOOK.him, 4, 18, 96)}</g>${portrait("ph2", LOOK.her, 84, 30, 88)}${portrait("ph3", LOOK.kid, 64, 84, 56)}</svg>`;
    return s;
  }
  const slab = () => `${rect(-17, -2400, 34, 2556, "#C9BFA8")}${rect(-21, 150, 42, 16, "#8A5A3B", 3)}`;
  function doorSet() {
    makeSet("hall", [
      { Z: 1060, html: svgAt(-3000, -2400, 6000, 3400, `<g transform="translate(0 0)">${wallSection()}</g>`) },
      { Z: 1040, html: svgAt(-3000, 590, 6000, 1500, planks(612, 2000, 640, { tones: ["#D9A066", "#CF945A", "#E0AB74", "#C98D52"] }) + rect(-3000, 612, 3000, 1500, "#C4BFB1") + line("M-3000 676 H0 M-3000 770 H0 M-3000 900 H0", "#AEA99B", 5) + [60, 150, 240, 330, 420].map((x) => line(`M${-x} 612 L${-x * 2.6} 1200`, "#AEA99B", 5)).join("")) + svgAt(-300, 600, 320, 80, ell(-120, 636, 112, 15, "#6A5A4A") + ell(-120, 632, 112, 14, "#8A7460")) },
      { Z: 1030, html: svgAt(-60, 100, 300, 560, `<g id="dPan">${rect(0, 146, 168, 476, "#A8693A", 4)}${rect(20, 196, 128, 170, "#95592E", 6)}${rect(20, 396, 128, 190, "#95592E", 6)}${circ(146, 404, 11, "#E7C266")}</g>`) },
      { Z: 1000, html: P2.el("hm", LOOK.him, 0, GY), on: (t) => t < c.day2 + 0.14 },
      { Z: 1000, html: P2.el("wf", LOOK.her, XI, GY), on: (t) => t < c.day2 + 0.14 },
      { Z: 1000, html: P2.el("h2", LOOK.himH, XI, GY), on: (t) => t >= c.day2 + 0.14 },
      { Z: 1000, html: P2.el("w2", LOOK.her2, XO, GY), on: (t) => t >= c.day2 + 0.14 },
      { Z: 996, html: svgAt(-200, 300, 500, 420, dog("dg")) },
      { Z: 990, html: svgAt(-500, 0, 1000, 800, `<g id="day1">${armP("hmL", LOOK.him) + bagG("bg") + `<g id="bgF">${fingers("bgf", S.a)}</g>` + armP("hmR", LOOK.him) + armP("wfL", LOOK.her) + armP("wfR", LOOK.her)}</g><g id="dayB">${armP("h2L", LOOK.himH) + armP("h2R", LOOK.himH) + armP("w2L", LOOK.her2) + armP("w2R", LOOK.her2)}</g>`) },
      { Z: 988, html: P2.el("kd", LOOK.kid, XK, GY) + svgAt(100, 100, 400, 600, armP("kdL", LOOK.kid, 19) + armP("kdR", LOOK.kid, 19) + `<g id="snp">${line("M0 0 L-8 -36", S.a, 12)}<g id="snpB">${line("M0 0 L8 -36", S.a, 12)}</g></g>`) },
      { Z: 985, html: svgAt(-60, -2500, 120, 3400, slab() + `<g id="dEdge">${rect(-12, 164, 24, 458, "#A8693A", 3)}${rect(-12, 164, 8, 458, "#8A5130", 3)}${rect(-34, 396, 24, 13, "#E7C266", 6)}${rect(10, 396, 24, 13, "#E7C266", 6)}${rect(-18, 258, 36, 14, "#E7C266", 4)}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- THROUGH THE PEEPHOLE ---------------------------------------------------------------- */
  const PR = 226;
  function peepSet() {
    const bend = (y, d) => `M-900 ${y} Q0 ${y + d} 900 ${y}`;
    makeSet("peep", [
      { Z: 1400, html: svgAt(-1400, -1200, 2800, 2600, rect(-1400, -1200, 2800, 2600, "#E9E4D3") + path("M-900 210 Q0 120 900 210 V1400 H-900Z", "#7FB8A8") + line(bend(210, -90), "#5E9A8A", 10) + path("M-900 430 Q0 300 900 430 V1400 H-900Z", "#B9B4A6") + path("M-330 -170 Q-240 -200 -150 -206 V90 Q-240 98 -330 120Z", "#8A9AA0") + path("M-316 -154 Q-240 -180 -164 -188 V74 Q-240 82 -316 102Z", "#BFE0EA") + line("M210 -210 Q290 -190 360 -150 V360", "#8A5A3B", 16)) },
      { Z: 1000, html: P2.el("pm", LOOK.him, 0, 520) + svgAt(-600, -300, 1200, 1300, armP("pmL", LOOK.him, 42) + bagG("pbg") + `<g id="pbF">${fingers("pbf", S.a, 1.5)}</g>` + armP("pmR", LOOK.him, 42)), on: (t) => t < c.day2 },
      { Z: 1000, html: P2.el("pw", LOOK.her2, 0, 520) + svgAt(-600, -300, 1200, 1300, armP("pwL", LOOK.her2, 42) + armP("pwR", LOOK.her2, 42)), on: (t) => t >= c.day2 },
      { Z: 990, html: svgAt(-400, -400, 800, 1100, `<g id="pph">${rect(-104, -206, 208, 412, "#16181B", 34)}${rect(-92, -194, 184, 388, "#24466A", 25)}${rect(-30, -184, 60, 16, "#0b0b0b", 8)}<g id="lck">${rect(-30, -22, 60, 48, "#FFFFFF", 10)}<path d="M-18 -22 V-42 Q-18 -62 0 -62 Q18 -62 18 -42 V-22" stroke="#FFFFFF" stroke-width="10" fill="none"/></g>${txt(0, 74, 25, "#FFFFFF", "Lice nije")}${txt(0, 104, 25, "#FFFFFF", "prepoznato")}${rect(-34, 176, 68, 6, "#FFFFFF", 3)}</g><g id="pphF">${fingers("pphf", S.a, 2)}</g>`) },
      { Z: 985, html: svgAt(-3000, -3000, 6000, 6000, `<path fill-rule="evenodd" d="M-3000 -3000 H3000 V3000 H-3000Z M${-PR} 0 a${PR} ${PR} 0 1 0 ${2 * PR} 0 a${PR} ${PR} 0 1 0 ${-2 * PR} 0Z" fill="#A8693A"/>${[-330, -110, 110, 330].map((x) => rect(x - 3, -3000, 6, 3000 - PR - 60, "#95592E") + rect(x - 3, PR + 60, 6, 3000, "#95592E")).join("")}<circle cx="0" cy="0" r="${PR + 13}" fill="none" stroke="#E7C266" stroke-width="30"/><circle cx="0" cy="0" r="${PR + 1}" fill="none" stroke="#B8923C" stroke-width="7"/>`) },
    ]);
  }
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    s += `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="${GOLD}"/>`;
    return s;
  }
  /* Zlatko's arms in the shop (white short sleeves, bare forearms): his clipper on the viewer's left, the comb on the right */
  const zArm = (id, sl, sk = S.b, w = 38) => `<g id="${id}"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2 - 1, sk)}</g><g class="fg" opacity="0">${[-13, -2, 9].map((x) => rect(x - 5, -w * 0.95, 11, w * 0.8, sk, 5.5)).join("")}</g></g>`;
  /* ================= arms ================= */
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return; g.setAttribute("opacity", o.off ? 0 : 1); if (o.off) return;
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, s = side ? 1 : -1;
    let nx = dy / len, ny = -dx / len; if (nx * s < 0 || (Math.abs(nx) < 0.12 && ny < 0)) { nx = -nx; ny = -ny; }
    if (o.down && ny < 0) { nx = -nx; ny = -ny; }
    if (o.flip) { nx = -nx; ny = -ny; }
    const ex = o.elbow ? o.elbow[0] : (S0[0] + H[0]) / 2 + nx * bend, ey = o.elbow ? o.elbow[1] : (S0[1] + H[1]) / 2 + ny * bend, p = o.sleeve ?? 0.86;
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    /* short sleeves (p < 0) stop on the upper arm */
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`);
    const an = Math.atan2(H[1] - ey, H[0] - ex) * 180 / Math.PI + 90, fg = g.querySelector(".fg");
    fg.setAttribute("opacity", o.palm || o.point ? 1 : 0); fg.setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(an + (o.rot || 0))})`);
    [...fg.children].forEach((e, i) => e.setAttribute("opacity", o.point ? (i === 1 ? 1 : 0) : 1));
  }
  /* a shoulder of a P2 figure (box feet at X, Y; scale s; state st) in layer px */
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => { const kA = 1000 / (1000 - A.z), kB = 1000 / (1000 - B.z); void kA; void kB; return { x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) }; };
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const said = (t, id) => t >= LS(id) - 0.06 && t < LE(id) + 0.08;
  function poseHall(t) {
    const d2 = t >= c.day2 + 0.14, op = d2 ? E(c.open2, c.open2 + 0.22, t) * (1 - E(c.slam - 0.62, c.slam, t, (x) => x * x)) : E(c.open, c.open + 0.22, t), shut = d2 ? 0.4 * spring(t, c.slam, 30, 9) : spring(t, c.knock, 34, 10) * 0.5 + spring(t, c.knock + 0.15, 34, 10) * 0.5 + 0;
    /* the door: edge-on when closed, it swings into the flat */
    setA("dPan", "transform", `scale(${f2(Math.max(0.001, op))} 1)`); setA("dPan", "opacity", op > 0.02 ? 1 : 0); setA("dEdge", "opacity", op > 0.5 ? 0 : 1); setA("dEdge", "transform", `translate(${f1(3 * shut)} 0)`);
    const nw = t >= c.swap; setA("wpA", "opacity", nw ? 0 : 1); setA("wpB", "opacity", nw ? 1 : 0); setA("day1", "opacity", d2 ? 0 : 1); setA("dayB", "opacity", d2 ? 1 : 0);
    /* the boy */
    const tata = t >= LS("k1") - 0.1 && !d2, go = d2 ? 0 : E(c.open + 0.1, c.open + 0.4, t), show = false;
    const k = { s: KS, x: (t >= c.test && t < c.it) || (t >= c.test2 && t < c.it2) ? 170 : lerp(0, -180, go), noL: 1, noR: 1, bob: tata ? 9 * Math.abs(fl(t, 11)) : 1.4 * fl(t, 2.4), mood: d2 ? (t >= c.him3 ? "fear" : t >= c.open2 ? "grin" : "innocent") : tata ? "grin" : t < c.open ? "innocent" : "surprised", look: d2 ? (show ? -2 : -6) : -6, faceX: -5, head: -4 + 3 * fl(t, 2.2), blink: blink(t, 0.7), wide: 1.1 };
    P2.pose(byId("kd"), k); const KA = shoulder(XK, GY, KS, k, 0), KB = shoulder(XK, GY, KS, k, 1);
    const kr = tata ? [XK + k.x + 46, GY - 250 - k.bob] : show ? [XK + 62, GY - 222 + 2 * fl(t, 5)] : [XK + k.x + 36, GY - 84], kl = tata ? [XK + k.x - 50, GY - 246 - k.bob] : [XK + k.x - 36, GY - 84];
    drawArm("kdL", KA, kl, 0, { need: 96 }); drawArm("kdR", KB, kr, 1, { need: 92 });
    setA("snp", "opacity", show ? 1 : 0); setA("snp", "transform", `translate(${f1(kr[0] - 3)} ${f1(kr[1] - 5)}) rotate(-58)`); setA("snpB", "transform", `rotate(${f1(16 + 16 * fl(t, 16))})`);
    /* the dog: it does not know him, then it does */
    const glad = !d2 && t >= c.open, up = glad ? Math.abs(fl(t, 10)) * 14 : 0; setA("dg", "transform", `translate(${f1(d2 ? 88 : lerp(90, -34, go))} ${f1(GY + 26 - up)}) rotate(${f1(glad ? 4 * fl(t, 10) : 0)}) scale(.86)`);
    setA("dgT", "transform", `rotate(${f1((glad || d2 ? 16 : 3) * fl(t, glad ? 22 : 8))} 40 -56)`); setA("dgH", "transform", `rotate(${f1(glad ? 8 * fl(t, 7) : t < c.open ? 5 + 2 * fl(t, 3) : 2 * fl(t, 2))} -20 -70)`);
    if (!d2) {
      /* him, outside */
      const bad = t >= c.him1 && t < c.test, in2 = E(c.open + 0.12, c.open + 0.5, t), s = { x: XO + lerp(0, 22, in2), noL: 1, noR: 1, bob: 1.4 * fl(t, 2.2) + (said(t, "h1") || said(t, "h2") || said(t, "h3") || said(t, "h4") ? 2.5 * Math.abs(fl(t, 9)) : 0), mood: t < c.photo ? "smile" : t >= c.open ? "grin" : bad ? "surprised" : t >= c.it ? "fear" : said(t, "h3") ? "surprised" : "innocent", look: 6, faceX: 6, head: 2 + 2 * fl(t, 1.9), wide: 1.05, blink: blink(t, 0.2), sweat: t >= c.it && t < c.open ? 0.5 : 0 };
      P2.pose(byId("hm"), s); const A = shoulder(0, GY, 1, s, 0), B = shoulder(0, GY, 1, s, 1), bx = s.x - 64, by = 520;
      drawArm("hmL", A, [bx, by], 0, { need: 138, down: 1 }); setA("bg", "transform", `translate(${f1(bx - 4)} ${f1(by + 34)}) scale(.86)`); setA("bgF", "transform", `translate(${f1(bx)} ${f1(by - 4)}) rotate(90)`); setA("bgF", "opacity", 0);
      const kn = t < 0.34, hr = kn ? [-34 + 10 * fl(t, 42), 318] : t >= c.him1 && t < c.open ? [s.x + 84, 350 + 3 * fl(t, 6)] : t >= c.open ? [s.x + 78, 300 + 10 * fl(t, 9)] : said(t, "h3") ? [s.x + 92, 334 + 5 * fl(t, 9)] : [s.x + 56, 492]; drawArm("hmR", B, hr, 1, { need: t >= 0.34 && hr[1] > 480 ? 124 : 140 });
      /* her, inside */
      const tease = t >= c.test, w = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1, 1), mood: t < c.peep ? "surprised" : t < c.prove ? "stern" : t < c.test ? "stern" : t < LS("z8") - 0.1 ? "smirk" : t < c.open ? "bored" : "happy", look: -6, faceX: -6, lookY: 0, head: -2 + 2 * fl(t, 1.7) + (said(t, "z6") ? 3 * fl(t, 7) : 0), blink: blink(t, 1.1), lean: 0 };
      if (t >= LS("z8") - 0.1 && t < c.open) { w.look = 0; w.faceX = 0; }
      P2.pose(byId("wf"), w); const C = shoulder(XI, GY, 1, w, 0), D = shoulder(XI, GY, 1, w, 1), cr = t >= c.back && t < c.open;
      drawArm("wfL", C, cr ? [XI - 60, 490] : t >= c.open ? [XI - 60, 306] : [XI - 60, 500], 0, { need: 136 }); drawArm("wfR", D, cr ? [XI + 60, 490] : t >= c.open ? [XI + 60, 306] : [XI + 62, 500], 1, { need: 136 });
    } else {
      /* the other way round: he plays her part */
      const cr = t >= c.peep2 && t < c.open2, fr = t >= c.him3, h = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.2) * (fr ? 0.3 : 1) + (said(t, "h11") ? 3 * Math.abs(fl(t, 9)) : 0), mood: t < c.peep2 ? "surprised" : t < LE("z11") - 0.5 ? "smirk" : t < c.it2 ? "shock" : t < c.open2 ? "bored" : fr ? "fear" : "grin", look: t >= c.it2 && t < c.open2 ? 0 : fr ? (t > c.slam - 0.7 ? 0 : -6) : -6, faceX: t >= c.it2 && t < c.open2 ? 0 : -6, head: -2 + 2 * fl(t, 1.8) * (fr ? 0.3 : 1), wide: fr ? 1.24 : 1, pupS: fr ? 0.7 : 1, blink: fr ? 0 : blink(t, 0.3), sweat: fr ? ((t - c.him3) / 1.2) % 1 : 0 };
      P2.pose(byId("h2"), h); const A = shoulder(XI, GY, 1, h, 0), B = shoulder(XI, GY, 1, h, 1), cl = fr ? E(c.slam - 0.95, c.slam - 0.68, t) : 0;
      drawArm("h2L", A, cl ? L2([XI - 60, 490], [XI - 128, 452], cl) : [XI - 60, 490], 0, { need: cl > 0.5 ? 120 : 132 }); drawArm("h2R", B, [XI + 60, 490], 1, { need: 136 });
      const me = t >= c.meni, w = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1), mood: t < c.peep2 ? "smile" : me ? (t >= wT("h11", "nije") ? "cheer" : t >= c.him3 ? "smirk" : "innocent") : t >= c.open2 ? "happy" : "stern", look: 6, faceX: 6, head: me ? 5 : 2 * fl(t, 2), blink: me ? 0 : blink(t, 0.8) };
      P2.pose(byId("w2"), w); const C = shoulder(XO, GY, 1, w, 0), D = shoulder(XO, GY, 1, w, 1), up = t >= c.open2 && !me;
      drawArm("w2L", C, up ? [XO - 70, 300 + 4 * fl(t, 6)] : [XO - 58, 486], 0, { need: 134 }); drawArm("w2R", D, t < c.knock2 + 0.6 ? [-34 + 10 * fl(t, 42), 318] : up ? [XO + 70, 300 + 4 * fl(t, 6, 1)] : me ? [XO + 58, 486] : [XO + 56, 490], 1, { need: 134 });
    }
  }
  function posePeep(t) {
    if (t >= c.day2) {
      const ans = t >= LS("z11") - 0.06, w = { s: 1.5, noL: 1, noR: 1, bob: (ans && t < LE("z11") ? 5 * Math.abs(fl(t, 9)) : 2 * fl(t, 2.2)), mood: t < c.test2 ? (t < LS("h8") + 0.5 ? "grin" : "flat") : ans ? (t < LE("z11") ? "stern" : "smirk") : "flat", look: 0, head: ans && t < LE("z11") ? 4 * fl(t, 9) : 2 * fl(t, 2), blink: ans ? 0 : blink(t, 0.6), wide: 1.05 };
      P2.pose(byId("pw"), w); const A = shoulder(0, 520, 1.5, w, 0), B = shoulder(0, 520, 1.5, w, 1), wv = t < LS("h8") + 0.5; drawArm("pwL", A, [-120, 350], 0, { need: 190 }); drawArm("pwR", B, wv ? [150, 24 + 12 * fl(t, 10)] : ans ? [140, 70 + 10 * fl(t, 9)] : [120, 350], 1, { need: 196, palm: wv, point: !wv && ans });
      setA("pph", "opacity", 0); setA("pphF", "opacity", 0); return;
    }
    const ph = t >= c.prove && t < c.wife1, test = t >= c.test, gone = t >= c.face, s = { s: 1.52, noL: 1, noR: 1, bob: 2 * fl(t, 2.3), mood: test ? (t < c.sweat ? "innocent" : t >= LS("h5") - 0.06 ? "fearD" : "fear") : ph ? (gone ? "fear" : "grin") : "grin", look: test && t >= c.sweat ? 7 * Math.sign(fl(t, 4.4)) : 0, lookY: test && t >= c.sweat ? -4 : 0, head: test ? 1.5 * fl(t, 2) : 4 * fl(t, 3), wide: test ? 1.2 : 1.05, pupS: test && t >= c.sweat ? 0.72 : 1, blink: test ? 0 : blink(t, 0.5), sweat: test && t >= c.sweat ? ((t - c.sweat) / 1.2) % 1 : 0 };
    P2.pose(byId("pm"), s); const A = shoulder(0, 520, 1.52, s, 0), B = shoulder(0, 520, 1.52, s, 1);
    drawArm("pmL", A, [-150, 330], 0, { need: 190, down: 1 }); setA("pbg", "transform", "translate(-156 400) scale(1.3)"); setA("pbF", "opacity", 0); setA("pbg", "opacity", test ? 0 : 1);
    const wave = !ph && !test, H = ph ? L2([130, 330], [34, 190], E(c.prove, c.prove + 0.2, t)) : wave ? [150, 20 + 12 * fl(t, 10)] : [60, 330]; drawArm("pmR", B, H, 1, { need: 200, palm: wave });
    const up = E(c.prove + 0.04, c.prove + 0.26, t, (x) => backO(x, 1.1)), sh = t >= c.face ? 13 * Math.exp(-(t - c.face) * 5) * fl(t, 46) : 0; setA("pph", "opacity", ph ? 1 : 0); setA("pphF", "opacity", ph ? 1 : 0);
    setA("pph", "transform", `translate(${f1(20 + sh)} ${f1(lerp(420, 52, up))}) rotate(${f1(4 + sh * 0.2)}) scale(.82)`); setA("pphF", "transform", `translate(${f1(102 + sh)} ${f1(lerp(500, 130, up))})`); setA("lck", "transform", `translate(${f1(sh * 1.4)} -6)`);
  }
  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    a0: cam(0, 330, 1.86), a0b: cam(0, 324, 1.98), pe: cam(0, 10, 2.28), peb: cam(0, 10, 2.44), ph: cam(186, -15, 5.1, 0, 1060), phb: cam(186, -15, 5.5, 0, 1060), w1: cam(XI - 4, 262, 2.9), w1b: cam(XI - 4, 258, 3.06), m1: cam(XO + 4, 270, 2.8), m1b: cam(XO + 6, 266, 2.95),
    tw: cam(XI - 2, 262, 2.75), twb: cam(XI - 2, 260, 2.95), tm: cam(0, 24, 2.3), tmb: cam(0, 20, 2.6), in1: cam(34, 350, 2.1), in1b: cam(38, 344, 2.22), b0: cam(0, 330, 1.86), b0b: cam(0, 324, 1.96), n1: cam(XO + 8, 270, 2.8), n1b: cam(XO + 10, 266, 2.95), n2: cam(XI - 4, 268, 2.8), n2b: cam(XI - 4, 262, 3.1), e0: cam(0, 320, 2.0), e0b: cam(0, 322, 2.12),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950, BK1 = (x) => backO(x, 0.7);
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t < t0 || t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const punch = (C, q) => Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(1.16, 1, q) });
    const inn = (A, B, a, b) => { const C = M(t, A, B, a, b), q = E(a, a + 0.2, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.55, 1, q) }); };
    if (t < c.peep) return full("hall", jolt(drift(M(t, SH.a0, SH.a0b, 0, c.peep), t, 0.3), t, c.knock, 1));
    if (t < c.photo) return full("peep", drift(inn(SH.pe, SH.peb, c.peep, c.photo), t, 0.3));
    if (t < c.back) return full("hall", drift(W(t, cam(186, 20, 3.4, 0, 1060), M(t, SH.ph, SH.phb, c.photo, c.back), c.photo, 0.2, BK1), t, 0.2));
    if (t < c.prove) return full("hall", slide(drift(M(t, SH.a0, SH.a0b, c.back, c.prove), t, 0.3), c.back));
    if (t < c.wife1) return full("peep", drift(inn(SH.pe, SH.peb, c.prove, c.wife1), t, 0.3));
    if (t < c.both) return full("hall", slide(drift(M(t, SH.w1, SH.w1b, c.wife1, c.both), t, 0.3), c.wife1));
    if (t < c.him1) return full("hall", drift(W(t, SH.w1b, M(t, SH.a0, SH.a0b, c.both, c.him1), c.both, 0.22), t, 0.3));
    if (t < c.test) return full("hall", drift(W(t, SH.a0b, M(t, SH.m1, SH.m1b, c.him1, c.test), c.him1, 0.24), t, 0.3));
    if (t < c.it) { const q = E(c.test, c.test + 0.18, t, eo), z = sm(c.sweat, c.it, t); return [{ s: "hall", C: punch(drift(mixC(SH.tw, SH.twb, z), t, 0.3), q), cy: HALF / 2, x: 0, y0: 0, y1: HALF }, { s: "peep", C: punch(drift(mixC(SH.tm, SH.tmb, z), t, 0.3), q), cy: 1445, x: 0, y0: HALF + BAR, y1: 1920 }]; }
    if (t < c.day2) return full("hall", drift(t < c.open ? M(t, SH.tw, SH.w1b, c.it, c.open) : W(t, SH.w1b, M(t, SH.in1, SH.in1b, c.open, c.day2), c.open, 0.3), t, 0.3));
    if (t < c.knock2) return full("hall", slide(drift(M(t, SH.ph, SH.phb, c.day2, c.knock2), t, 0.2), c.day2));
    if (t < c.peep2) return full("hall", jolt(drift(W(t, SH.phb, M(t, SH.b0, SH.b0b, c.knock2, c.peep2), c.knock2, 0.3), t, 0.3), t, c.knock2 + 0.26, 0.8));
    if (t < c.test2) return full("peep", drift(inn(SH.pe, SH.peb, c.peep2, c.test2), t, 0.3));
    if (t < c.it2) { const q = E(c.test2, c.test2 + 0.18, t, eo), z = sm(c.test2, c.it2, t); return [{ s: "hall", C: punch(drift(mixC(SH.tw, SH.twb, z), t, 0.3), q), cy: HALF / 2, x: 0, y0: 0, y1: HALF }, { s: "peep", C: punch(drift(mixC(SH.tm, SH.tmb, z), t, 0.3), q), cy: 1445, x: 0, y0: HALF + BAR, y1: 1920 }]; }
    if (t < c.open2) return full("hall", drift(M(t, SH.tw, SH.w1b, c.it2, c.open2), t, 0.3));
    if (t < c.meni) return full("hall", drift(W(t, SH.w1b, M(t, SH.b0, SH.b0b, c.open2, c.meni), c.open2, 0.26), t, 0.3));
    if (t < c.him3) return full("hall", drift(W(t, SH.b0b, M(t, SH.n1, SH.n1b, c.meni, c.him3), c.meni, 0.2), t, 0.3));
    if (t < c.slam - 0.62) return full("hall", drift(W(t, SH.n1b, M(t, SH.n2, SH.n2b, c.him3, c.slam - 0.6), c.him3, 0.2), t, 0.3));
    return full("hall", jolt(drift(W(t, SH.n2b, M(t, SH.e0, SH.e0b, c.slam, c.logoUp), c.slam - 0.62, 0.3), t, 0.3), t, c.slam, 0.8));
  }

  /* ================= the line between the callers + the notifications ================= */
  function barBuild() {
    const d = document.createElement("div"); d.id = "bars"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${["barA", "barB"].map((id) => `<rect id="${id}" x="-20" y="0" width="1120" height="${BAR}" fill="#FFFFFF"/>`).join("")}</svg>`;
    host().parentNode.appendChild(d);
  }
  function overAt(t, P) {
    const ys = [...new Set(P.map((p) => p.y0).filter((y) => y > 1))].sort((a, b) => a - b);
    ["barA", "barB"].forEach((id, i) => { const on = ys[i] !== undefined; setA(id, "visibility", on ? "visible" : "hidden"); if (on) setA(id, "transform", `translate(0 ${f1(ys[i] - BAR)})`); });
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    doorSet(); peepSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { hall: poseHall, peep: posePeep };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), P = shot(t); PANELS = P; camNow = P[0].C;
    for (const n in SETS) { const v = P.some((p) => p.s === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const p of P) {
      const set = SETS[p.s], C0 = p.C, one = P.length === 1, dy = p.cy - 960, rt = one ? `rotate(${C0.r.toFixed(3)}deg)` : `translate(${(p.x || 0).toFixed(1)}px,${dy.toFixed(2)}px)`, cl = one ? "none" : `inset(${(p.y0 - dy).toFixed(2)}px 0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`;
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; } if (set.__cl !== cl) { set.el.style.clipPath = cl; set.__cl = cl; }
      for (const L of set.L) {
        const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 130 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
        const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      POSE[p.s](t);
    }
    overAt(t, P); bubbleAt(t);
    const w = [c.back, c.wife1, c.day2].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { out: () => ({ s: "hall", x: XO }), in: () => ({ s: "hall", x: XI }), kd: () => ({ s: "hall", x: XK - 180 }), pm: () => ({ s: "peep", x: 0 }), off: () => ({ s: "hall", x: 186 }) };
  const BUBS = [
    { who: "in", dn: 1, bot: 590, a: -1, b: LS("h1") - 0.04, lines: ["Ko je?"] },
    { who: "out", dn: 1, bot: 590, a: LS("h1") - 0.04, b: LS("z2") - 0.05, lines: ["Ja."] },
    { who: "in", dn: 1, bot: 590, a: LS("z2") - 0.05, b: LS("h2") - 0.05, lines: ["Ko ja?"] },
    { who: "out", dn: 1, bot: 590, a: LS("h2") - 0.05, b: c.peep + 0.02, lines: ["Tvoj muž!"] },
    { who: "off", plain: 1, dn: 1, bot: 1560, a: c.photo + 0.02, b: c.back, lines: ["Moj muž je čupav."] },
    { who: "out", dn: 1, bot: 590, a: LS("h3") - 0.05, b: LS("z4") - 0.07, lines: ["Pa ošišao sam se!"] },
    { who: "in", dn: 1, bot: 590, a: LS("z4") - 0.05, b: c.prove, lines: ["Dokaži."] },
    { who: "in", dn: 1, bot: 610, a: LS("z5") - 0.05, b: LS("z6") - 0.07, lines: ["Ni telefon te", "ne prepoznaje."] },
    { who: "in", dn: 1, bot: 590, a: LS("z6") - 0.05, b: c.him1, lines: ["A moj muž nikad", "ne nađe termin."] },
    { who: "out", dn: 1, bot: 600, a: LS("h4") - 0.05, b: c.phIn + 0.04, lines: ["Našao", "na Chairu!"] },
    { who: "in", Tp2: 760, a: LS("z7") - 0.05, b: wT("z7", "Kad") - 0.05, lines: ["Dobro."] },
    { who: "in", Tp2: 760, a: wT("z7", "Kad") - 0.05, b: c.sweat + 0.5, lines: ["Kad mi je rođendan?"] },
    { who: "pm", Tp: 1700, a: LS("h5") - 0.05, b: c.it, lines: ["U proljeće?"] },
    { who: "in", dn: 1, bot: 610, a: LS("z8") - 0.05, b: c.open + 0.1, lines: ["E, on je."] },
    { who: "kd", dn: 1, bot: 590, a: LS("k1") - 0.05, b: LE("k1") + 0.5, lines: ["Tata!"] },
    { who: "in", dn: 1, bot: 590, a: LS("h6") - 0.05, b: LS("z10") - 0.05, lines: ["Ko je?"] },
    { who: "out", dn: 1, bot: 590, a: LS("z10") - 0.05, b: c.peep2 + 0.02, lines: ["Tvoja žena!"] },
    { who: "pm", plain: 1, dn: 1, bot: 420, a: LS("h8") - 0.05, b: c.test2, lines: ["Moja žena", "ima kovrdže."] },
    { who: "in", Tp2: 760, a: LS("h9") - 0.05, b: LS("z11") - 0.04, lines: ["Kad mi je rođendan?"] },
    { who: "pm", Tp: 1680, a: LS("z11") - 0.04, b: wT("z11", "osam") - 0.12, lines: ["Dvanaestog maja,"] },
    { who: "pm", Tp: 1680, a: wT("z11", "osam") - 0.12, b: c.it2, lines: ["u osam i petnaest!"] },
    { who: "in", dn: 1, bot: 610, a: LS("h10") - 0.05, b: c.open2 + 0.12, lines: ["Ona je."] },
    { who: "out", dn: 1, bot: 600, a: LS("z12") - 0.05, b: c.him3 + 0.02, lines: ["A kad je meni?"] },
    { who: "in", dn: 1, bot: 590, a: LS("h11") - 0.05, b: c.logoUp, lines: ["Znam da nije", "u proljeće!"] },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length); if (B.Tp2) { B.Tp = B.Tp2; B.dn = 0; B.Bm = B.Tp + H; } else if (B.dn) { B.Bm = B.bot; B.Tp = B.Bm - H; } else B.Bm = B.Tp + H; }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  let bubLast = "";
  function bubbleAt(t) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W2 = B.w + 2 * BPX, L = 540 - W2 / 2, R = 540 + W2 / 2, h = HEAD[B.who](t), p = PANELS.find((q) => q.s === h.s) || PANELS[0], k = 1000 / (1000 - p.C.z), hx = clamp(540 + k * (h.x - p.C.x), 90, 990);
    const bx = clamp(hx, L + 62, R - 62), tx = bx + clamp(hx - bx, -46, 46), ty = B.dn ? B.Bm + 58 : B.Tp - 58;
    const d = B.plain ? bubPath(L, B.Tp, R, B.Bm, bx, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }

  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.bar, "#F3D9A4"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
