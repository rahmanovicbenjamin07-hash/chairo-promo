/* lib/face.js: the faces of "Koji Haris?": one rig for very big expressions. 0 0 = the middle of the skull, radius 60 (the units of people2d: its head is 80, 106), so the series' hair fits as it is.
   FACE.head(L, st): L = { skin, hair (name in P2.HAIR), hairC, browC, browW, ears, add(st, X) }
   st: turn −1…1 (to the viewer's left … right), up −1…1 (the face tips back: everything moves up), eyes: open 0 (shut) … 1 … 2 (terror), openR, ps = pupil size, lx ly = look −1…1, lid / low = upper / lower lid over the eye 0…1, shut = "calm" | "tight"
   brows: by = up, ba = + worried (inner ends up) / − angry, byR, bc = arch; mouth: m = flat smile frown wob grit open oh howl, mo 0…1 open, mw width, my down, mx; jaw = the chin drops; flush, pale 0…1; sweat 0…1 (slides), tear 0…1; foam 0 | 1, strips [4 × 0…1 shaved]; wob = shakes */
window.FACE = (function () {
  const D = window.DR, { f, clamp, lerp, rect, circ, ell, path, line, g, at, mix, dk, uid } = D, sin = Math.sin, PI = Math.PI;
  const BASE = { turn: 0, up: 0, open: 1, openR: null, ps: 1, lx: 0, ly: 0, lid: 0, low: 0, shut: "calm", by: 0, byR: null, ba: 0, baR: null, bc: 0, m: "flat", mo: 0, mw: 1, my: 0, mx: 0, jaw: 0, flush: 0, pale: 0, sweat: 0, tear: 0, well: 0, foam: 0, strips: null, t: 0, cheek: 1 };
  const WHITE = "#FFFEFA", MOUTH = "#5E1A1C", TONGUE = "#D8604F", FOAM = "#FDFCF8", FOAM2 = "#E2DFD2";
  const STRIPX = [[-72, -30], [-30, 0], [0, 30], [30, 72]];
  const jawOf = (o) => (o.jaw || 0) + (["open", "oh", "howl"].includes(o.m) ? (o.mo || 0) * (o.m === "howl" ? 30 : 17) : 0);

  function eye(x, y, o, side, far, L) {
    const op = side ? (o.openR ?? o.open) : o.open, big = Math.max(0, op - 1), nar = 1 - 0.34 * far;
    if (op < 0.1) { const w = 14 * nar; return o.shut === "tight" ? line(`M${f(x - w * (side ? 1 : -1))} ${f(y - 8)} L${f(x + w * 0.5 * (side ? 1 : -1) * -1 + 0)} ${f(y)} L${f(x - w * (side ? 1 : -1))} ${f(y + 8)}`.replace("L" + f(x + w * 0.5 * (side ? 1 : -1) * -1 + 0), "L" + f(x + w * 0.7 * (side ? -1 : 1) * -1)), "#3A1E12", 4.6) : line(`M${f(x - w)} ${f(y - 1)} Q${f(x)} ${f(y + 10)} ${f(x + w)} ${f(y - 1)}`, "#3A1E12", 4.4); }
    const rx = 15 * (1 + big * 0.3) * nar, ry = 15.5 * (op < 1 ? op : 1 + big * 0.68), id = uid("e"), r = 6.8 * o.ps, lk = Math.max(1, Math.hypot(o.lx, o.ly) / 0.94), px = x + o.lx / lk * Math.max(0, rx - r * 0.75), py = y + o.ly / lk * Math.max(0, ry - r * 0.75);
    const S = o.skinN, lidC = mix(S, "#8A4A2C", 0.16), up = o.lid > 0 ? rect(x - rx - 3, y - ry - 4, rx * 2 + 6, ry * 2 * o.lid + 4, lidC) + line(`M${f(x - rx)} ${f(y - ry + ry * 2 * o.lid)} H${f(x + rx)}`, "#3A1E12", 3.4) : "", lo = o.low > 0 ? path(`M${f(x - rx - 3)} ${f(y + ry + 4)} V${f(y + ry - ry * 1.5 * o.low)} Q${f(x)} ${f(y + ry - ry * 2.3 * o.low)} ${f(x + rx + 3)} ${f(y + ry - ry * 1.5 * o.low)} V${f(y + ry + 4)}Z`, lidC) : "";
    return `<clipPath id="${id}"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"/></clipPath>` + (big > 0.1 ? ell(x, y + 1.5, rx + 3, ry + 2.5, "rgba(120,45,25,.16)") : "") + `<g clip-path="url(#${id})">` + ell(x, y, rx, ry, WHITE) + (big > 0.45 && o.vein ? line(`M${f(x - rx)} ${f(y + 3)} q5 1 7 5 M${f(x + rx)} ${f(y - 4)} q-5 1 -7 -3 M${f(x + rx - 2)} ${f(y + 10)} q-4 -2 -7 0`, "#DE6B5A", 1.5) : "")
      + (o.well > 0 ? ell(x, y + ry, rx, ry * 0.7 * o.well, "#BFE4F3") : "") + circ(px, py, r, "#17110E") + circ(px - r * 0.34, py - r * 0.38, r * 0.3, "#fff") + up + lo + `</g>` + (big > 0.1 ? "" : line(`M${f(x - rx)} ${f(y - ry * 0.35)} Q${f(x)} ${f(y - ry * 1.5 + ry * 2 * o.lid * 0)} ${f(x + rx)} ${f(y - ry * 0.35)}`, "rgba(70,30,14,.0)", 1));
  }
  const teeth = (x, y, w, h, n) => { let s = rect(x - w, y, w * 2, h, "#FFFDF6", 2); for (let i = 1; i < n; i++) s += rect(x - w + i * 2 * w / n - 0.7, y, 1.4, h, "#CDBFAE"); return s; };
  function mouth(x, y, o, j) {
    const w = 17 * o.mw, m = o.m, q = o.mo, INK = "#5A2418", wb = o.tm ? o.t * 24 : 1.2;
    if (m === "flat") return line(`M${f(x - w)} ${f(y)} H${f(x + w)}`, INK, 4.4);
    if (m === "smile") return line(`M${f(x - w)} ${f(y - 3)} Q${f(x)} ${f(y + 12)} ${f(x + w)} ${f(y - 3)}`, INK, 4.4);
    if (m === "frown") return line(`M${f(x - w)} ${f(y + 5)} Q${f(x)} ${f(y - 8)} ${f(x + w)} ${f(y + 5)}`, INK, 4.4);
    if (m === "small") return line(`M${f(x - 7)} ${f(y + 1)} Q${f(x)} ${f(y - 3)} ${f(x + 7)} ${f(y + 1)}`, INK, 4.6);
    if (m === "wob") { let d = `M${f(x - w)} ${f(y + 2)}`; for (let i = 1; i <= 12; i++) d += ` L${f(x - w + i * w / 6)} ${f(y + 2 + (i < 12 ? 3 * sin(i * 1.55 + wb) : 0) - 3 * sin(i / 12 * PI))}`; return line(d, INK, 4.2); }
    const id = uid("m");
    if (m === "grit") { const h = 7.5 + 4 * q, wv = (k) => 1.1 * sin(wb * 1.3 + k); const d = `M${f(x - w)} ${f(y - h * 0.5)} Q${f(x)} ${f(y - h * 1.15 + wv(0))} ${f(x + w)} ${f(y - h * 0.5)} Q${f(x + w + 5)} ${f(y)} ${f(x + w)} ${f(y + h * 0.75)} Q${f(x)} ${f(y + h * 1.25 + wv(2))} ${f(x - w)} ${f(y + h * 0.75)} Q${f(x - w - 5)} ${f(y)} ${f(x - w)} ${f(y - h * 0.5)}Z`;
      let s = `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#FFFDF6"/><g clip-path="url(#${id})">`; for (let i = -4; i <= 4; i++) s += rect(x + i * w / 4 - 0.8, y - 20, 1.6, 40, "#C9B9A6"); return s + rect(x - 40, y - 0.6, 80, 2.2, "#A98F7C") + `</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>`; }
    /* the open ones: a top lip line, a deep bag below */
    const top = m === "howl" ? y - 9 - 6 * q : y - 7, bot = y + (m === "howl" ? 12 + 42 * q : 6 + 24 * q), W = m === "oh" ? w * 0.56 : m === "howl" ? w * (1.1 + 0.15 * q) : w, c = m === "oh" ? 0.5 : m === "howl" ? (top + bot) / 2 - y - 8 : o.sad ? 6 : -3;
    const d = m === "oh" ? `M${f(x - W)} ${f((top + bot) / 2)} C${f(x - W)} ${f(top - 2)} ${f(x + W)} ${f(top - 2)} ${f(x + W)} ${f((top + bot) / 2)} C${f(x + W)} ${f(bot + 3)} ${f(x - W)} ${f(bot + 3)} ${f(x - W)} ${f((top + bot) / 2)}Z`
      : `M${f(x - W)} ${f(y + c)} Q${f(x - W * 0.9)} ${f(top)} ${f(x)} ${f(top)} Q${f(x + W * 0.9)} ${f(top)} ${f(x + W)} ${f(y + c)} Q${f(x + W * 0.98)} ${f(bot)} ${f(x)} ${f(bot)} Q${f(x - W * 0.98)} ${f(bot)} ${f(x - W)} ${f(y + c)}Z`;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${MOUTH}"/><g clip-path="url(#${id})">` + ell(x, bot + 2, W * 0.72, (bot - top) * 0.34, TONGUE) + (m === "oh" ? "" : teeth(x, top - 1, W * 0.86, 3 + 5 * Math.min(1, q + 0.3), 6)) + (m === "howl" ? rect(x - W * 0.5, bot - 5, W, 7, "#FFFDF6", 3) : "") + `</g>`;
  }
  function beard(o, j) {
    const st = o.strips, id = uid("b"), d = `M-58 -4 C-64 28 -48 ${f(66 + j)} 0 ${f(70 + j)} C48 ${f(66 + j)} 64 28 58 -4 C52 10 44 15 34 15 C22 13 12 21 0 21 C-12 21 -22 13 -34 15 C-44 15 -52 10 -58 -4Z`;
    const P = [[-56, 14, 10], [-52, 32, 12], [-41, 48 + j * 0.6, 13], [-24, 60 + j * 0.9, 13], [-4, 66 + j, 14], [17, 63 + j, 13], [36, 53 + j * 0.7, 13], [50, 36, 12], [56, 16, 10]], sh = P.map(([x, y, r], i) => circ(x + 2, y + 3.5, r, FOAM2)).join(""), pf = P.map(([x, y, r]) => circ(x, y, r, FOAM)).join("");
    const body = sh + pf + path(d, FOAM) + line(`M-44 30 q5 9 14 8 M22 48 q9 1 15 -7 M-20 25 q-8 1 -12 6 M-8 54 q8 5 16 1`, FOAM2, 3.4) + circ(-30, 20, 9, FOAM) + circ(28, 20, 9, FOAM) + circ(-12, 24, 8, FOAM) + circ(13, 24, 8, FOAM);
    if (!st || !st.some((v) => v > 0)) return body;
    let m = rect(-90, -40, 180, 200, "#fff"); st.forEach((v, i) => { if (v > 0) { const [a, b] = STRIPX[i], y1 = 84 + j; m += v >= 1 ? rect(a, -30, b - a, 140 + j, "#000") : rect(a, -30 - 8, b - a, 38 + (y1 - 0) * v, "#000", 3); } });
    return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-90" y="-40" width="180" height="220">${m}</mask><g mask="url(#${id})">${body}</g>`;
  }
  const drop = (x, y, s) => g(at(x, y, 0, s), path("M0 -11 C7 -1 8 3 8 6 A8 8 0 0 1 -8 6 C-8 3 -7 -1 0 -11Z", "#A9D9EE") + ell(-2.8, 5, 1.9, 3, "#fff"));

  function head(L, st) {
    const o = Object.assign({}, BASE, st), j = jawOf(o), tn = o.turn, a = Math.abs(tn), up = o.up; let sk = L.skin; if (o.flush) sk = mix(sk, "#D2492F", 0.42 * o.flush); if (o.pale) sk = mix(sk, "#E9EBD9", 0.55 * o.pale); o.skinN = sk;
    const X = (x, d = 1) => x * (1 - 0.1 * a) + tn * 21 * d * (1 - (x / 74) * (x / 74) * 0.35), dark = "rgba(90,35,10,.16)";
    const out = `M-59 -8 C-59 -42 -34 -62 0 -62 C34 -62 59 -42 59 -8 C59 ${f(22 + j * 0.35)} ${f(41 - j * 0.12)} ${f(57 + j)} 0 ${f(60 + j)} C${f(-41 + j * 0.12)} ${f(57 + j)} -59 ${f(22 + j * 0.35)} -59 -8Z`;
    const ear = (s) => { const x = s * (67 - 3 * a) + tn * (s * tn < 0 ? 24 : 10), R = L.ear || 15; return circ(x, 4 + up * -4, R, sk) + circ(x - s * -1, 5 + up * -4, R * 0.5, "rgba(110,45,15,.18)"); };
    const near = tn > 0.25 ? -1 : tn < -0.25 ? 1 : 0, id = uid("h"), ey = -3 - up * 11, lx = X(-22), rx = X(22), far = (s) => (s * tn > 0 ? a : 0);
    const brow = (s) => { const by = s > 0 && o.byR != null ? o.byR : o.by, ba = s > 0 && o.baR != null ? o.baR : o.ba, op = s > 0 && o.openR != null ? o.openR : o.open, w = 15 * (1 - 0.3 * far(s)); return g(at(X(s * 23), ey - 24 - by - Math.max(0, op - 1) * 11, s * ba), line(`M${f(-w)} 3 Q0 ${f(-5 - o.bc)} ${f(w)} 3`, L.browC, L.browW || 7)); };
    const mx = X(0) + o.mx, my = 33 + o.my - up * 8, nx = X(0, 1.35), ny = 12 - up * 11, ns = tn < -0.1 ? -1 : 1;
    let s = "";
    if (L.back) s += L.back(o, sk);
    s += (near === -1 ? ear(1) : near === 1 ? ear(-1) : ear(-1) + ear(1));
    s += path(out, sk) + `<clipPath id="${id}"><path d="${out}"/></clipPath><g clip-path="url(#${id})">` + path(`M30 -66 Q52 -10 22 ${f(66 + j)} H70 V-66Z`, "rgba(90,30,0,.07)") + (o.foam ? "" : "") + (o.cheek ? circ(X(-37), 17 - up * 9, 12, "rgba(232,96,74,.26)") + circ(X(37), 17 - up * 9, 12, "rgba(232,96,74,.26)") : "") + (L.stub ? path(`M-62 10 C-44 30 -30 ${f(26)} 0 26 C30 26 44 30 62 10 V${f(80 + j)} H-62Z`, L.stub, 'opacity=".16"') : "") + `</g>`;
    if (near) s += ear(near);
    if (o.foam) { s += beard(o, j); const w = 17 * o.mw + 6, hh = o.m === "grit" ? 13 : 9; if (o.m !== "open" && o.m !== "howl") s += ell(mx, my + 1, w, hh, sk); else s += ell(mx, my + (o.m === "howl" ? 20 * o.mo : 9 * o.mo), w + 2, 14 + (o.m === "howl" ? 26 : 13) * o.mo, sk); }
    s += mouth(mx, my, o, j);
    if (L.add) s += L.add(o, X, my, sk);
    s += path(`M${f(nx - 4 * ns)} ${f(ny - 9)} Q${f(nx + 12 * ns)} ${f(ny + 3)} ${f(nx + 5 * ns)} ${f(ny + 8)} Q${f(nx - 2 * ns)} ${f(ny + 10)} ${f(nx - 7 * ns)} ${f(ny + 6)}Z`, mix(sk, "#B5603A", 0.16)) + line(`M${f(nx + 8 * ns)} ${f(ny + 2)} Q${f(nx + 8 * ns)} ${f(ny + 9)} ${f(nx - 4 * ns)} ${f(ny + 8)}`, mix(sk, "#8A3F1E", 0.5), 3);
    s += eye(lx, ey, o, 0, far(-1), L) + eye(rx, ey, o, 1, far(1), L);
    const hs = L.hairFn ? L.hairFn(o, sk) : L.hair ? window.P2.HAIR[L.hair](L.hairC, L) : ""; s += g(`translate(${f(-80 + tn * 5)} ${f(-106 + up * 5 - Math.max(0, o.by - 2) * 0.55 - Math.max(0, o.open - 1) * 4)})`, hs);
    s += brow(-1) + brow(1);
    if (L.glasses) s += `<g fill="rgba(255,255,255,.16)" stroke="#2A2D33" stroke-width="4.5"><circle cx="${f(lx)}" cy="${f(ey)}" r="19"/><circle cx="${f(rx)}" cy="${f(ey)}" r="19"/></g>` + line(`M${f(lx + 19)} ${f(ey)} Q${f((lx + rx) / 2)} ${f(ey - 5)} ${f(rx - 19)} ${f(ey)}`, "#2A2D33", 4);
    if (o.sweat > 0) { const q = o.sweat; s += drop(-47 + q * -6, -28 + q * 34, 0.9) + drop(40 + ((q * 1.7) % 1) * 12, -34 + ((q * 1.7) % 1) * 30, 0.75) + (q > 0.3 ? drop(-14, -40 + (q - 0.3) * 14, 0.7) : ""); }
    if (o.tear > 0) { const q = o.tear; s += drop(rx + 7 + 3 * q, ey + 16 + 34 * Math.min(1, q), 0.85 * Math.min(1, q * 4)); }
    return s;
  }
  return { head, jawOf, drop, STRIPX, FOAM, FOAM2 };
})();
