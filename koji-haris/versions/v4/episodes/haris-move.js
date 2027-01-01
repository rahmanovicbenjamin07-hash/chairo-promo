/* episodes/haris-move.js: THE MOVE. The camera lies on the blade: a real perspective over the steel (height h above it, the cutting edge at depth z), his face above, the same face upside down in the steel; it rides to the edge, sinks until the blade is only a bright line across his throat, and below that line the Adam's apple goes up like a lift, stops at the steel and goes back down.
   MOVE(t) → svg string (screen px). Pure. */
window.MOVE = (function () {
  const D = window.DR, FA = window.FACE, { f, lerp, clamp, rect, circ, ell, path, line, g, at, mix } = D, c = window.Z.T.cues, L = window.FOLK.LOOK.haris, sin = Math.sin, FL = 1500;
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, io = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
  const rnd = (i) => { const v = sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  /* the heart: two thumps per beat */
  const beat = (t) => { const p = ((t - c.mv) / 0.62) % 1, b = (x) => Math.exp(-x * 14) * sin(Math.min(1, x * 9) * Math.PI * 0.5); return p < 0 ? 0 : b(p) + 0.7 * (p > 0.26 ? b(p - 0.26) : 0); };
  /* the Adam's apple: units below the blade */
  const LOW = 0.68, TOP = 0.215, TIPX = 1.02;
  const apple = (t) => { const a = t - c.gulp, b = c.hit - c.gulp; if (t < c.gulp) return LOW + 0.012 * sin(t * 20); if (t < c.hit) { const x = a / b; return lerp(LOW, TOP, x < 0.9 ? x * x * (3 - 2 * x) * 1.02 : Math.min(1, 1)); } if (t < c.down) return TOP + 0.012 * sin((t - c.hit) * 60) * Math.exp(-(t - c.hit) * 5); return lerp(TOP, LOW, sm(c.down, c.down + 0.5, t)); };
  /* in: high over the steel, looking down into it (the horizon yh is far above the picture) → out: level with the edge, his eyes above it, his throat below. rx / ry = how much the hollow blade blows the mirrored face up */
  const cam = (t) => { const q = io(c.ride, c.edge, t), q2 = io(c.ride + 0.25, c.edge, t); return { z: lerp(4.7, 3.5, q) - 0.16 * sm(c.edge, c.mvE, t), h: 1.15 * (1 - q2) + 0.0005, yh: lerp(-560, 1130, q2), x: 540 + 14 * (1 - q) * sin(t * 1.3), rx: lerp(1.75, 1, io(c.ride, c.edge - 0.5, t)), ry: lerp(1.72, 0.8, io(c.ride, c.edge - 0.5, t)) }; };
  const face = (t) => { const k = sm(c.gulp - 0.1, c.gulp + 0.3, t); return { foam: 1, open: 1.9 + 0.1 * sin(t * 9) + 0.28 * (t > c.hit ? Math.exp(-(t - c.hit) * 3) : 0), ps: 0.5, ly: 0.72, lx: 0.06 * sin(t * 17), by: 14, ba: 20, m: "wob", t, pale: 0.35, sweat: clamp((t - c.mv) / 2.2), jaw: -2 * k }; };
  /* neck + head; 0 0 = where the blade touches the throat; 1 unit = S px */
  function man(t, S, low) {
    const sk = mix(L.skin, "#E9EBD9", 0.1), b = beat(t), w = 0.54 + 0.012 * b, ap = apple(t), up = clamp((LOW - ap) / (LOW - TOP)), q = (v) => f(v * S);
    let s = "";
    if (low) { /* the cape and the white band round his neck */
      s += path(`M${q(-3)} ${q(3)} V${q(1.5)} Q${q(-0.9)} ${q(1.2)} ${q(-0.56)} ${q(1.02)} H${q(0.56)} Q${q(0.9)} ${q(1.2)} ${q(3)} ${q(1.5)} V${q(3)}Z`, window.FOLK.CAPE); }
    s += path(`M${q(-w)} ${q(-1.2)} Q${q(-w + 0.05)} ${q(0.1)} ${q(-w - 0.02)} ${q(1.3)} H${q(w + 0.02)} Q${q(w - 0.05)} ${q(0.1)} ${q(w)} ${q(-1.2)}Z`, sk) + path(`M${q(0.3)} ${q(-1.2)} Q${q(0.22)} ${q(0.2)} ${q(0.34)} ${q(1.3)} H${q(w + 0.02)} Q${q(w - 0.05)} ${q(0.1)} ${q(w)} ${q(-1.2)}Z`, "rgba(120,50,15,.12)");
    if (low) {
      /* two cords that tighten when he swallows, the hollow above the collar */
      s += line(`M${q(-0.33)} ${q(0.02)} Q${q(-0.25 - 0.03 * up)} ${q(0.5)} ${q(-0.13)} ${q(0.96)} M${q(0.33)} ${q(0.02)} Q${q(0.25 + 0.03 * up)} ${q(0.5)} ${q(0.13)} ${q(0.96)}`, `rgba(140,65,25,${f(0.16 + 0.22 * up)})`, 0.022 * S) + path(`M${q(-0.1)} ${q(0.9)} Q0 ${q(1.0)} ${q(0.1)} ${q(0.9)} Q0 ${q(1.14)} ${q(-0.1)} ${q(0.9)}Z`, "rgba(140,65,25,.2)");
      /* the shaft the lift runs in, then the Adam's apple itself: it is pressed flat when it meets the steel */
      const hit = t > c.hit ? Math.exp(-(t - c.hit) * 7) : 0, rx = 0.175 * (1 + 0.22 * hit), ry = 0.18 * (1 - 0.34 * hit), y = ap;
      s += path(`M${q(-rx * 1.25)} ${q(y - 0.02)} Q${q(-rx * 1.2)} ${q(y + ry * 1.25)} 0 ${q(y + ry * 1.3)} Q${q(rx * 1.2)} ${q(y + ry * 1.25)} ${q(rx * 1.25)} ${q(y - 0.02)} Q${q(rx)} ${q(y + ry * 0.7)} 0 ${q(y + ry * 0.74)} Q${q(-rx)} ${q(y + ry * 0.7)} ${q(-rx * 1.25)} ${q(y - 0.02)}Z`, "rgba(130,52,18,.42)") + path(`M${q(-rx * 1.12)} ${q(y + 0.02)} Q${q(-rx * 0.8)} ${q(y - ry * 0.95)} 0 ${q(y - ry)} Q${q(rx * 0.8)} ${q(y - ry * 0.95)} ${q(rx * 1.12)} ${q(y + 0.02)} Q${q(rx * 0.9)} ${q(y + ry * 0.8)} 0 ${q(y + ry * 0.84)} Q${q(-rx * 0.9)} ${q(y + ry * 0.8)} ${q(-rx * 1.12)} ${q(y + 0.02)}Z`, mix(sk, "#FFEBD2", 0.75));
      /* a drop of sweat runs down the side of the neck */
      const sw = clamp((t - c.mv - 0.5) / 2.6); s += g(at(-0.4 * S, lerp(-0.3, 0.85, sw) * S, 0, S / 62), path("M0 -11 C7 -1 8 3 8 6 A8 8 0 0 1 -8 6 C-8 3 -7 -1 0 -11Z", "#A9D9EE") + ell(-2.8, 5, 1.9, 3, "#fff"));
    }
    if (low) s += path(`M${q(-0.64)} ${q(0.98)} Q0 ${q(1.16)} ${q(0.64)} ${q(0.98)} L${q(0.68)} ${q(1.16)} Q0 ${q(1.36)} ${q(-0.68)} ${q(1.16)}Z`, "#F4F1E8") + line(`M${q(-0.66)} ${q(1.13)} Q0 ${q(1.32)} ${q(0.66)} ${q(1.13)}`, "rgba(0,0,0,.12)", 0.02 * S);
    s += g(at(0, -1.62 * S, 0, 1.12 * S / 60), FA.head(L, face(t)));
    /* the throat above the blade still has its foam */
    for (let r = 0; r < 3; r++) for (let i = -4; i <= 4; i++) { const v = rnd(i * 3 + r * 17); s += circ((i + (r % 2) * 0.5) * 0.118 * S, (-0.44 + r * 0.15 + 0.03 * v - (r ? 0 : 0.01 * i * i)) * S, (0.105 + 0.05 * v) * S, (i + r) % 3 === 0 ? "#F1EEE4" : "#FDFCF8"); }
    return s;
  }
  return function (t) {
    const C = cam(t), S = FL / C.z, ye = C.yh + C.h * S, b = beat(t), zn = 0.34, yn = Math.min(2400, C.yh + FL * C.h / zn), P = (x, z) => [C.x + x * FL / z, C.yh + C.h * FL / z], flat = C.h > 0.004, tr = 1.5 * sin(t * 47) * (0.4 + sm(c.gulp, c.hit, t));
    /* behind him: the shop, far out of focus: a warm dark with two soft lights */
    let s = rect(0, 0, 1080, 1920, "#6E5238") + `<defs><radialGradient id="mvL"><stop offset="0" stop-color="#F2CF8E" stop-opacity=".85"/><stop offset="1" stop-color="#F2CF8E" stop-opacity="0"/></radialGradient><linearGradient id="mvS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDF2F5"/><stop offset=".12" stop-color="#C6D0D7"/><stop offset="1" stop-color="#8E9BA6"/></linearGradient></defs>` + circ(90, 420, 420, "url(#mvL)") + circ(1010, 300, 460, "url(#mvL)");
    s += g(at(C.x, ye), man(t, S, 1));
    if (flat) {
      /* the steel: from the cutting edge (far) to under our nose */
      const A0 = P(-TIPX, C.z), A1 = P(-TIPX, zn), poly = `M${f(A0[0])} ${f(ye)} H1280 V${f(yn)} H${f(A1[0])}Z`; s += `<clipPath id="mvC"><path d="${poly}"/></clipPath><g clip-path="url(#mvC)">` + rect(-200, ye, 1480, yn - ye, "url(#mvS)");
      /* his face upside down in it: pressed together by the hollow of the blade, swimming a little */
      s += `<g opacity=".74">` + g(`translate(${f(C.x + 3 * sin(t * 5))} ${f(ye)}) scale(${(C.rx + 0.012 * sin(t * 6)).toFixed(4)} ${(-C.ry - 0.015 * sin(t * 4.3)).toFixed(4)})`, man(t, S, 0)) + `</g>` + rect(-200, ye, 1480, yn - ye, "rgba(150,172,188,.17)");
      /* the grind: fine lines that all run to one point, and marks that pass under us */
      let d = ""; for (let i = -16; i <= 16; i++) { const x = i * 0.34 + 0.1 * rnd(i + 40), A = P(x, C.z), B = P(x, zn); d += `M${f(A[0])} ${f(A[1])} L${f(B[0])} ${f(B[1])} `; } s += line(d, "rgba(255,255,255,.2)", 2.5); d = "";
      for (let i = 0; i < 26; i++) { const zz = C.z - 0.25 - i * 0.17, x = (rnd(i) - 0.5) * 2.2; if (zz < zn + 0.05) continue; const A = P(x, zz), B = P(x, Math.max(zn, zz - 0.13)); s += line(`M${f(A[0])} ${f(A[1])} L${f(B[0])} ${f(B[1])}`, i % 3 ? "rgba(255,255,255,.55)" : "rgba(70,86,98,.35)", clamp(9 / zz, 2, 16)); }
      for (let i = 0; i < 9; i++) { const zz = C.z - 0.35 - i * 0.42, x = (i % 2 ? 1 : -1) * (0.42 + 0.5 * rnd(i + 9)); if (zz < zn + 0.1) continue; const A = P(x, zz), k = FL / zz; s += ell(A[0], A[1] + 4, 0.085 * k, 0.03 * k, "rgba(50,64,76,.28)") + ell(A[0], A[1] - 0.02 * k, 0.075 * k, 0.045 * k, "#FDFCF8") + ell(A[0] - 0.02 * k, A[1] - 0.034 * k, 0.03 * k, 0.014 * k, "#fff"); }
      s += `</g>`;
    }
    /* the cutting edge: a bright line; at the end it is all we see of the blade */
    const q = io(c.edge - 0.35, c.edge, t), th = lerp(5, 30, q), y0 = ye + tr;
    const xl = C.x - TIPX * S, wl = 1100 - xl, yT = y0 - th * 0.35;
    s += rect(xl, yT, wl, th, "#8E9CA7", th * 0.3) + rect(xl, yT, wl, th * 0.62, "#D5DDE3", th * 0.25) + rect(xl + 4, yT, wl, Math.max(3, th * 0.2), "#FFFFFF", 2);
    const gl = ((t - c.mv) / 1.5) % 1, gx = lerp(xl, 1180, gl); s += path(`M${f(gx)} ${f(yT)} h60 l-12 ${f(th)} h-60Z`, "#fff", 'opacity=".9"');
    /* the foam the blade has pushed together lies on the edge, and one drop of it lets go */
    for (let i = -6; i <= 6; i++) s += circ(C.x + i * 0.085 * S, y0 - th * 0.35 - 0.02 * S - (6 - Math.abs(i)) * 0.007 * S, (0.042 + (6 - Math.abs(i)) * 0.006 + 0.022 * rnd(i + 70)) * S, i % 2 ? "#FDFCF8" : "#F3F0E6");
    { const hx = C.x + 0.93 * S, k = S / 62, KS = window.FOLK.LOOK.kenan.skin; s += line(`M${f(hx + 20)} ${f(y0 + 20)} L${f(hx + 320)} ${f(y0 + 250)}`, KS, 24 * k) + g(at(hx, y0 + 4, -88, k), window.DR.hand("fist", 0, 0, 0, 1.06, KS, { cont: 1 })); }
    const dr = (t - c.hit - 0.04) / 0.62; if (dr > -0.5 && q >= 1) { const x = C.x + 0.34 * S, a = clamp(dr + 0.5, 0, 0.5) * 2, y = y0 + th * 0.5 + (dr > 0 ? 1500 * dr * dr : 0); if (y < 1990) s += ell(x, y + 10 * a, 15 * a, (dr > 0 ? 25 : 19) * a, "#FDFCF8") + ell(x - 4, y + 6 * a, 4 * a, 6 * a, "#fff"); }
    return s;
  };
})();
window.MOVE.beat0 = 1;
