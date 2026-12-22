/* lib/cast/cast.js: Kenan (as in platio-na-maturi) + Emir (22, new): overgrown hair (three bulks over the fresh cut: left side, right side, top) → the cut itself. */
(function () {
  const S = P2.SKIN;
  Object.assign(P2.MOOD, { nervous: ["eyesO", "browS", "mW"], uneasy: ["eyesO", "browS", "mF"], cool: ["eyesO", "lidK", "browK", "mK"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], flat2: ["eyesO", "lidK", "browN", "mF"], half: ["eyesO", "lidK", "browN", "mS"], stunnedS: ["eyesO", "browU", "mT"] });
  const shine = (d) => `<path d="${d}" stroke="rgba(255,255,255,.16)" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  /* v4: Emir's hair is computed on the head as a sphere, so the head can really turn (no squash). az = degrees round the head (0 = nose, 90 = the side
     towards Kenan, 180 = back); a = how far he is turned; done(az) 0…1 = that part of the sides is clipped; top 0…1 = scissors on top are done. */
  const DR = Math.PI / 180, n1 = (v) => Math.round(v * 10) / 10, norm = (x) => ((x % 360) + 540) % 360 - 180, sst = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  function hairAt(a, done, top, col) {
    const lk = (az, m) => { const u = az / m, f = u - Math.floor(u); return f < 0.68 ? f / 0.68 : (1 - f) / 0.32; };       // locks: slanted teeth
    const line = (az, solid) => { const q = Math.abs(norm(az)), d = done(((az % 360) + 360) % 360);
      const fringe = 84 + 9 * lk(az + 7, 15) - 5 * sst(0, 40, norm(az)), long = q < 104 ? 104 + 9 * lk(az, 14) : 104 + 26 * sst(104, 150, q) + 9 * lk(az, 14), topl = 76 + 8 * sst(100, 170, q) + 2 * lk(az, 12), fade = q < 104 ? 112 : 112 + 24 * sst(104, 150, q);
      const side = solid ? long + (topl - long) * d : fade; return fringe + (side - fringe) * sst(44, 56, q); };
    const bulk = (ph, solid) => { const q = Math.abs(ph), az = (ph > 0 ? 90 : -90) - a, d = done(((az % 360) + 360) % 360), tp = (17 - 5 * top) + (6 - 3.4 * top) * (lk(ph + a * 0.5 + 200, 21) - 0.4), sd = solid ? 9 - 8.4 * d + 3 * (1 - d) * (lk(ph + 200, 16) - 0.4) : 0.8; return tp + (sd - tp) * sst(46, 78, q); };
    const mass = (solid) => { const lo = [], up = []; const eR = bulk(90, solid), eL = bulk(-90, solid);
      for (let v = 90; v >= -90; v -= 2) { const sn = Math.sin(v * DR), e = (v > 0 ? eR : eL) * Math.pow(Math.abs(sn), 8); lo.push([80 + (60 + e) * sn, line(v - a, solid)]); }
      const phi = (y, e) => Math.acos(Math.max(-1, Math.min(1, (106 - y) / (60 + e)))) / DR, pR = phi(lo[0][1], eR), pL = phi(lo[lo.length - 1][1], eL);
      for (let p = -pL; p <= pR; p += 2) { const r = 60 + bulk(p, solid); up.push([80 + r * Math.sin(p * DR), 106 - r * Math.cos(p * DR)]); }
      return "M" + lo.concat(up).map((q) => `${n1(q[0])} ${n1(q[1])}`).join(" L") + "Z"; };
    const vis = (az) => Math.cos((az + a) * DR), X = (az, r) => n1(80 + r * Math.sin((az + a) * DR));
    let h = `<path d="${mass(false)}" fill="${col}" opacity=".5"/><path d="${mass(true)}" fill="${col}" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
    for (const [az, y] of [[-34, 50], [12, 44], [150, 58], [196, 52], [250, 60]]) if (vis(az) > 0.3) h += `<path d="M${X(az - 14, 48)} ${y + 9} Q${X(az, 52)} ${y - 4} ${X(az + 18, 48)} ${y + 2}" stroke="rgba(255,255,255,.15)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    return h;
  }
  P2.HAIR.emO = (c) => `<g id="emHair">${hairAt(0, () => 0, 0, c)}</g>`;
  P2.HAIR.emF = (c) => hairAt(0, () => 1, 1, c);
  const STUB = `<path d="M23 118 Q28 165 80 166 Q132 165 137 118 Q128 134 112 134 Q100 126 80 127 Q60 126 48 134 Q32 134 23 118Z M68 136 H92 Q98 142 92 148 H68 Q62 142 68 136Z" fill-rule="evenodd" fill="#4A2D18" opacity=".2"/>`;
  const K = { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" };
  const EM = { hairC: "#5B3A22", skin: S.a, browC: "#4A2D18", browW: 9, faceAdd: STUB, belt: false, shirt: "#6E8B5B", top: "hoodie", acc2: "#556E45", pants: "#33405E" };
  window.CAST = { hairAt, EMC: "#5B3A22", LOOK: { kenan: K, emir: { ...EM, hair: "emO" }, emirB: { ...EM, hair: "emF" }, foto: { ...K, hair: "fade", hairC: "#1b1512", shirt: "#5A6472", top: "tee", acc2: "#46505c" } } };
})();
