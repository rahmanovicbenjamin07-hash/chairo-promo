/* Anime-style faces for the Chairo films: thick ink outlines, hard cel shading, sharp eyes, spiky hair.
   Replaces People.face() with the same signature and the same animation hooks:
     #<id>-head (rotate), #<id>-eyes (blink: scaleY), .<id>-iris (look), #<id>-brows (raise)
   plus extra expression hooks: #<id>-mouth (default), #<id>-oh (shock, hidden), #<id>-sweat (hidden). */
(function () {
  const INK = "#16101c";
  const SW = 4.2;
  // closed smooth path through points (Catmull-Rom → cubic Bézier)
  function cr(pts, closed = true) {
    const n = pts.length; let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      const a = closed || i > 0 ? p0 : p1, b = closed || i < n - 2 ? p3 : p2;
      d += ` C${(p1[0] + (p2[0] - a[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - a[1]) / 6).toFixed(1)} ${(p2[0] - (b[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (b[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + (closed ? " Z" : "");
  }
  const mirror = (half) => [...half, ...half.slice().reverse().map(([x, y]) => [-x, y])];
  const poly = (pts) => "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";

  function spikyHair(o, id) {
    const [hl, hd] = o.hairColor, quiff = o.hair === "quiff";
    // spiky crown: alternating valleys and tips along an arc over the skull
    const pts = [];
    const N = quiff ? 15 : 13;
    for (let i = 0; i <= N * 2; i++) {
      const u = i / (N * 2), a = Math.PI * (1.06 + 0.88 * u), tip = i % 2 === 1;
      const lean = quiff ? 0.34 : 0.18, r = tip ? (quiff ? 114 : 104) + 7 * Math.sin(i * 1.7) : 90;
      const x = Math.cos(a) * r * 0.86 + (tip ? (u - 0.5) * 20 + lean * 30 : 0), y = -34 + Math.sin(a) * r;
      pts.push([x, y]);
    }
    // down the right side, the fringe over the forehead, up the left side
    const fringe = quiff
      ? [[78, -6], [70, -40], [52, -52], [44, -30], [30, -58], [14, -34], [2, -62], [-14, -40], [-26, -64], [-40, -42], [-52, -60], [-70, -38], [-78, -6]]
      : [[74, -8], [68, -46], [50, -60], [36, -52], [22, -64], [6, -56], [-10, -66], [-26, -56], [-42, -64], [-58, -52], [-70, -44], [-74, -8]];
    const all = [...pts, ...fringe];
    return `<path d="${poly(all)}" fill="${hd}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-40 -86 L-10 -104 L22 -100 L-4 -92 L-30 -78 Z" fill="${hl}" opacity=".8"/>
      <path d="M-58 -70 L-44 -80 L-36 -70 Z M10 -94 L34 -98 L20 -86 Z" fill="${hl}" opacity=".7"/>`;
  }
  function beard(o) {
    const hd = o.hairColor[1];
    const outer = [[68, -14], [72, 22], [62, 58], [40, 88], [14, 104], [0, 106], [-14, 104], [-40, 88], [-62, 58], [-72, 22], [-68, -14]];
    const inner = [[-60, -12], [-58, 24], [-44, 48], [-22, 58], [0, 56], [22, 58], [44, 48], [58, 24], [60, -12]];
    return `<path d="${poly([...outer, ...inner])}" fill="${hd}" stroke="${INK}" stroke-width="${SW * 0.85}" stroke-linejoin="round"/>
      <path d="M-30 74 L-10 90 L-24 86 Z M30 74 L12 90 L24 86 Z M-56 34 L-44 52 L-56 46 Z" fill="${o.hairColor[0]}" opacity=".55"/>
      <path d="${cr([[-22, 55], [-8, 50], [0, 52], [8, 50], [22, 55], [14, 59], [0, 57], [-14, 59]])}" fill="${hd}" stroke="${INK}" stroke-width="${SW * 0.7}"/>`;
  }
  function face(o) {
    const id = o.id, [sl, sd] = o.skin, neck = o.neck || 125, iris = o.iris || "#4a3426";
    const faceD = cr(mirror([[0, -80], [48, -76], [70, -44], [74, -6], [70, 30], [56, 62], [32, 86], [12, 96]]));
    const eye = (k) => {
      const white = cr([[k * 11, 6], [k * 19, -4], [k * 36, -6], [k * 45, 1], [k * 30, 11]]);
      return `<clipPath id="${id}-ec${k > 0 ? "r" : "l"}"><path d="${white}"/></clipPath>
        <path d="${white}" fill="#fbf8f2"/>
        <g clip-path="url(#${id}-ec${k > 0 ? "r" : "l"})"><g class="${id}-iris">
          <ellipse cx="${k * 27}" cy="2.5" rx="7.2" ry="8.6" fill="${iris}"/><ellipse cx="${k * 27}" cy="4" rx="7.2" ry="4.2" fill="#000" opacity=".25"/>
          <ellipse cx="${k * 27}" cy="2.5" rx="3.2" ry="4.6" fill="${INK}"/><circle cx="${k * 24.5}" cy="-1" r="2.2" fill="#fff"/></g>
          <path d="M${k * 8} -8 L${k * 48} -8 L${k * 48} -1 Q${k * 28} -5 ${k * 8} 2 Z" fill="#000" opacity=".12"/></g>
        <path d="M${k * 8} 5 Q${k * 21} -9 ${k * 38} -7.5 L${k * 48} -1.5" fill="none" stroke="${INK}" stroke-width="${SW * 1.15}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M${k * 20} 11.5 Q${k * 30} 13.5 ${k * 39} 8" fill="none" stroke="${INK}" stroke-width="${SW * 0.45}" stroke-linecap="round"/>`;
    };
    const brow = (k) => `<path d="${poly([[k * 8, -15], [k * 47, -25], [k * 49, -18], [k * 12, -8]])}" fill="${o.hairColor[1]}" stroke="${INK}" stroke-width="${SW * 0.4}" stroke-linejoin="round"/>`;
    const mouths = {
      neutral: `<path d="M-13 63 Q0 65 13 62" fill="none" stroke="${INK}" stroke-width="${SW * 0.8}" stroke-linecap="round"/>`,
      smile: `<path d="M-17 58 Q0 74 17 58 Q0 64 -17 58 Z" fill="#6e2128" stroke="${INK}" stroke-width="${SW * 0.7}" stroke-linejoin="round"/><path d="M-13 59.5 Q0 63.5 13 59.5 L12 62 Q0 65 -12 62 Z" fill="#fff"/>`,
      frown: `<path d="M-13 65 Q0 59 13 65" fill="none" stroke="${INK}" stroke-width="${SW * 0.8}" stroke-linecap="round"/>`,
    };
    return `<g id="${id}-head"><g transform="translate(${o.cx} ${o.cy}) scale(${o.s})">
      <clipPath id="${id}-fc"><path d="${faceD}"/></clipPath>
      <path d="M-27 40 L27 40 L31 ${neck} L-31 ${neck} Z" fill="${sd}"/>
      <path d="M-27 40 L-31 ${neck} M27 40 L31 ${neck}" stroke="${INK}" stroke-width="${SW}" fill="none"/>
      <path d="M-10 ${60 + (neck - 60) * 0.55} L0 ${70 + (neck - 60) * 0.6} L10 ${60 + (neck - 60) * 0.55}" stroke="${INK}" stroke-width="${SW * 0.5}" fill="none" opacity=".6"/>
      ${[-1, 1].map((k) => `<ellipse cx="${k * 72}" cy="6" rx="9.5" ry="17" fill="${sl}" stroke="${INK}" stroke-width="${SW}"/><path d="M${k * 72} -4 Q${k * 76} 6 ${k * 71} 16" fill="none" stroke="${INK}" stroke-width="${SW * 0.5}"/>`).join("")}
      <path d="${faceD}" fill="${sl}"/>
      <g clip-path="url(#${id}-fc)">
        <path d="${poly([[36, -80], [80, -80], [80, 110], [8, 110], [30, 64], [46, 16], [44, -36]])}" fill="${sd}"/>
        <ellipse cx="0" cy="-62" rx="84" ry="20" fill="${sd}" opacity=".8"/>
        <path d="M-48 18 L-38 14 L-44 24 Z" fill="#fff" opacity=".25"/>
      </g>
      <path d="${faceD}" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
      ${o.beard ? beard(o) : ""}
      <g id="${id}-brows">${brow(1)}${brow(-1)}</g>
      <g id="${id}-eyes">${eye(-1)}${eye(1)}</g>
      <path d="M3 19 L8 35 L0 38" fill="none" stroke="${INK}" stroke-width="${SW * 0.6}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M3 19 L8 35 L12 29 Z" fill="${sd}"/>
      <g id="${id}-mouth">${mouths[o.mouth || "neutral"] || mouths.neutral}</g>
      <g id="${id}-oh" opacity="0"><ellipse cx="0" cy="64" rx="7.5" ry="9.5" fill="#5a1820" stroke="${INK}" stroke-width="${SW * 0.7}"/></g>
      ${spikyHair(o, id)}
      <g id="${id}-sweat" opacity="0"><path d="M60 -40 Q70 -22 64 -12 Q56 -6 52 -16 Q52 -26 60 -40 Z" fill="#a9dcff" stroke="${INK}" stroke-width="${SW * 0.7}"/><path d="M58 -24 Q57 -18 60 -15" stroke="#fff" stroke-width="2.4" fill="none"/></g>
    </g></g>`;
  }
  window.Anime = { face, cr, poly, INK };
  if (window.People) window.People.face = face;
})();
