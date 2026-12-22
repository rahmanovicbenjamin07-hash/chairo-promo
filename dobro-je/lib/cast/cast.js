/* lib/cast/cast.js: Kenan (as in kao-prosli-put) + Edin (24, new): copper textured crop, freckles, big ears, brick T-shirt. His hair is computed on the head as a
   sphere, so the head can really turn: CAST.hairEd(a, o)  a = degrees turned (0 = facing us) · o.grow 0…1 = three weeks grown · o.step 1…0 = the crooked step behind the ear
   (at az 104…180 on the viewer-right side the line runs straight, then climbs a step). */
(function () {
  const S = P2.SKIN, COP = "#A34C25", COPD = "#7E3818";
  Object.assign(P2.MOOD, { nervous: ["eyesO", "browS", "mW"], uneasy: ["eyesO", "browS", "mF"], cool: ["eyesO", "lidK", "browK", "mK"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], flat2: ["eyesO", "lidK", "browN", "mF"], half: ["eyesO", "lidK", "browN", "mS"], stunnedS: ["eyesO", "browU", "mT"],
    brow1: ["eyesO", "browK", "mF"], cross: ["eyesO", "browA", "mF"], teeth: ["eyesO", "browS", "mG"], inhale: ["eyesO", "browA", "mT"], shh: ["eyesO", "browA", "mP"] });
  const DR = Math.PI / 180, n1 = (v) => Math.round(v * 10) / 10, m360 = (x) => ((x % 360) + 360) % 360, norm = (x) => ((x % 360) + 540) % 360 - 180, sst = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const STEP_AZ = 149;
  function hairEd(a, o = {}) {
    /* o.trim = the azimuth the clipper has reached, coming from the neck towards the ear: from there to 262 the hair is short and the step is gone (999 = not yet) */
    const trim = o.trim ?? 999, G = (az) => { const m = m360(az); return m > trim && m < 262 ? 0 : o.grow || 0; }, st = (az) => (m360(az) > trim ? 0 : o.step ?? 1);
    const lk = (az, m) => { const u = az / m, f = u - Math.floor(u); return f < 0.5 ? f / 0.5 : (1 - f) / 0.5; };
    /* the lower edge: over the ear, down behind it, straight along the neck; the crooked step climbs at STEP_AZ */
    const low = (az) => { const q = Math.abs(norm(az)), base = 106 - 9 * sst(82, 93, q) + 48 * sst(95, 106, q); return base + G(az) * (q < 104 ? 12 : 9) - st(az) * 13 * sst(STEP_AZ - 1, STEP_AZ + 1, m360(az)) * (1 - sst(205, 235, m360(az))); };
    const solidL = (az) => { const q = Math.abs(norm(az)), g = G(az); return (86 + 14 * sst(100, 125, q)) * (1 - g) + low(az) * g; };
    const line = (az, f) => { const q = Math.abs(norm(az)), fringe = 74 + 8 * lk(az + 4, 13) + 7 * G(az), side = low(az) * (1 - f) + solidL(az) * f; return fringe + (side - fringe) * sst(46, 57, q); };
    const bulk = (ph, f) => { const q = Math.abs(ph), g = G(ph - a), tp = 13 + 5 * g + 4.5 * (lk(ph + a * 0.5 + 200, 17) - 0.4), sd = 0.8 + 0.4 * f + (5 + f) * g; return tp + (sd - tp) * sst(44, 74, q); };
    const mass = (f) => { const lo = [], up = [], eR = bulk(90, f), eL = bulk(-90, f); for (let v = 90; v >= -90; v -= 1) { const sn = Math.sin(v * DR), e = (v > 0 ? eR : eL) * Math.pow(Math.abs(sn), 8); lo.push([80 + (60 + e) * sn, line(v - a, f)]); }
      const phi = (y, e) => Math.acos(Math.max(-1, Math.min(1, (106 - y) / (60 + e)))) / DR, pR = phi(lo[0][1], eR), pL = phi(lo[lo.length - 1][1], eL); for (let p = -pL; p <= pR; p += 2) { const r = 60 + bulk(p, f); up.push([80 + r * Math.sin(p * DR), 106 - r * Math.cos(p * DR)]); }
      return "M" + lo.concat(up).map((q) => `${n1(q[0])} ${n1(q[1])}`).join(" L") + "Z"; };
    let h = `<path d="${mass(0)}" fill="${COP}" opacity=".66"/><path d="${mass(0.35)}" fill="${COP}" opacity=".34"/><path d="${mass(0.7)}" fill="${COP}" opacity=".5"/><path d="${mass(1)}" fill="${COP}" stroke="${COP}" stroke-width="2" stroke-linejoin="round"/>`;
    const vis = (az) => Math.cos((az + a) * DR), X = (az, r) => n1(80 + r * Math.sin((az + a) * DR));
    for (const [az, y] of [[-38, 56], [-8, 50], [24, 53], [120, 60], [165, 56], [215, 60]]) if (vis(az) > 0.3) h += `<path d="M${X(az - 9, 48)} ${y + 10} Q${X(az, 52)} ${y - 3} ${X(az + 10, 50)} ${y - 6}" stroke="rgba(255,225,190,.22)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    return h;
  }
  P2.HAIR.edin = () => `<g class="edHair">${hairEd(0)}</g>`;
  const FRECK = `<g fill="#C27A4E" opacity=".55">${[[44, 122], [52, 126], [60, 122], [100, 122], [108, 126], [116, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>`;
  const K = { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" };
  const ED = { hair: "edin", hairC: COP, skin: S.a, browC: COPD, browW: 6, faceAdd: FRECK, belt: false, shirt: "#5C6FA8", top: "tee", acc2: "#46578A", pants: "#3A3A44" };
  window.CAST = { hairEd, STEP_AZ, LOOK: { kenan: K, edin: ED } };
})();
