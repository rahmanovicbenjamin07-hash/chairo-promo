/* directions/shared/flat.js — pljacka flat-illustration pieces (poziv / sletis-s-mora eye-level style: solid fills, one soft shade
   tone on the right, light from the upper left, no outlines): a robber in a hoodie + 3-hole knit balaclava, a hair dryer held like a
   pistol (front-three-quarter), a gloved pistol grip, and Senad under the cape with his hands up (People.face for his head). */
(function () {
  const f = (n) => n.toFixed(1);
  let uid = 0;

  /* knit balaclava head, centred 0,0 (dome top −104, chin 112). look: pupils offset; angry: brow wedge over the eye holes */
  function mask(o) {
    const id = "m" + uid++, k = o.knit || "#1c1c1f", rim = o.rim || "#34343a", sk = o.skin || "#C98F6C", skd = o.skinD || "#A8714C";
    const dome = "M-82 14 C-86 -66 -52 -106 0 -106 C52 -106 86 -66 82 14 C80 66 58 104 34 118 L40 160 L-40 160 L-34 118 C-58 104 -80 66 -82 14 Z";
    let ribs = ""; for (let x = -84; x <= 84; x += 11) ribs += `<path d="M${x} -110 C${x * 0.92} -40 ${x * 0.96} 60 ${x * 0.7} 170" stroke="#000" stroke-opacity=".28" stroke-width="3.2" fill="none"/>`;
    const lx = (o.lx || 0) * 5, ly = (o.ly || 0) * 3;
    const eye = (s) => { const ex = s * 29, ey = -10;
      return `<ellipse cx="${ex}" cy="${ey}" rx="27" ry="17.5" fill="${rim}"/><ellipse cx="${ex}" cy="${ey}" rx="21" ry="12.5" fill="${sk}"/>
        <path d="M${ex - 14} ${ey + 1} C${ex - 8} ${ey - 8} ${ex + 8} ${ey - 8} ${ex + 14} ${ey + 1} C${ex + 8} ${ey + 7} ${ex - 8} ${ey + 7} ${ex - 14} ${ey + 1} Z" fill="#F7F2EA"/>
        <circle cx="${ex + lx}" cy="${ey + 1 + ly}" r="6" fill="${o.iris || "#3a2518"}"/><circle cx="${ex + lx}" cy="${ey + 1 + ly}" r="2.9" fill="#0E0B09"/><circle cx="${ex + lx + 2}" cy="${ey - 1 + ly}" r="1.5" fill="#fff"/>
        ${o.angry ? `<path d="M${ex - s * 26} ${ey - 20} L${ex + s * 22} ${ey - 20} L${ex + s * 22} ${ey - 13} L${ex - s * 4} ${ey - 3} L${ex - s * 26} ${ey - 4} Z" fill="${k}"/>
          <path d="M${ex + s * 21} ${ey - 13} L${ex - s * 4} ${ey - 3} L${ex - s * 22} ${ey - 2}" stroke="${rim}" stroke-width="5" fill="none" stroke-linecap="round"/>` : ""}`; };
    const mouth = `<ellipse cx="0" cy="56" rx="26" ry="16" fill="${rim}"/><ellipse cx="0" cy="56" rx="20" ry="10.5" fill="${sk}"/>
      <path d="M-13 55 Q0 ${o.open ? 50 : 53} 13 55 Q0 ${o.open ? 68 : 60} -13 55 Z" fill="${o.open ? "#3a1414" : "#8a4a3a"}"/><path d="M-13 55 Q0 51 13 55" stroke="#6E3E32" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return `<g><clipPath id="${id}"><path d="${dome}"/></clipPath>
      <path d="${dome}" fill="${k}"/><g clip-path="url(#${id})">${ribs}
        <path d="M30 -100 C78 -70 92 0 70 80 C60 110 40 120 20 130 L90 140 L90 -110 Z" fill="#000" opacity=".22"/>
        <path d="M-60 -70 C-40 -96 0 -104 20 -100 C-10 -96 -40 -84 -58 -56 Z" fill="#fff" opacity=".10"/></g>
      ${eye(-1)}${eye(1)}${mouth}
      <path d="M-30 -2 C-24 18 -10 28 0 30" stroke="#000" stroke-opacity=".0" fill="none"/></g>`;
  }

  /* hoodie torso under a head at 0,0 (scale with the group). Shoulders ±170 at y≈200, runs off the bottom. */
  function hoodie(o) {
    const c = o.color, d = o.dark;
    const legs = `<path d="M-140 620 L-10 620 L-14 1500 L-136 1500 Z" fill="${o.pants || "#23262e"}"/><path d="M10 620 L140 620 L136 1500 L14 1500 Z" fill="${o.pants || "#23262e"}"/>
      <path d="M80 640 L140 620 L136 1500 L96 1500 Z" fill="#000" opacity=".2"/>`;
    return `<g>${legs}
      <path d="M-168 250 C-170 196 -130 172 -70 160 L70 160 C130 172 170 196 168 250 L152 650 C80 668 -80 668 -152 650 Z" fill="${c}"/><path d="M-152 620 C-80 640 80 640 152 620 L152 650 C80 668 -80 668 -152 650 Z" fill="${d}"/>
      <path d="M90 168 C140 180 168 200 168 250 L152 650 L100 660 C112 560 120 420 100 240 Z" fill="#000" opacity=".16"/>
      <path d="M-86 168 C-100 120 -60 112 0 114 C60 112 100 120 86 168 C70 196 -70 196 -86 168 Z" fill="${d}"/>
      <path d="M-50 158 C-30 176 30 176 50 158 L40 140 L-40 140 Z" fill="${o.inner || "#111"}"/>
      <path d="M-22 184 L-26 290 M22 184 L26 290" stroke="#E9E4D6" stroke-width="6" stroke-linecap="round"/>
      <circle cx="-26" cy="294" r="6" fill="#E9E4D6"/><circle cx="26" cy="294" r="6" fill="#E9E4D6"/>
      <path d="M-110 520 L110 520 L128 640 L-128 640 Z" fill="#000" opacity=".14"/></g>`;
  }

  /* gloved fist around a vertical grip, seen from the front: four stacked finger bands, thumb wrapped over the top-left.
     cx, cy = the grip centre. */
  function fist(cx, cy, o = {}) {
    const g = o.glove || "#1d1d20", hl = o.hl || "#3a3a42";
    let fingers = ""; for (let i = 0; i < 4; i++) { const y = cy - 30 + i * 19, w = i === 3 ? 52 : 62;
      fingers += `<rect x="${cx - w / 2 - 4}" y="${y}" width="${w}" height="19" rx="9.5" fill="${g}"/><path d="M${cx - w / 2 + 6} ${y + 5} L${cx + w / 2 - 14} ${y + 5}" stroke="${hl}" stroke-width="3" stroke-linecap="round"/>`; }
    return `<g><rect x="${cx - 40}" y="${cy - 38}" width="74" height="84" rx="24" fill="${g}"/>${fingers}
      <path d="M${cx - 42} ${cy - 30} C${cx - 46} ${cy - 50} ${cx - 10} ${cy - 54} ${cx + 18} ${cy - 40} C${cx + 26} ${cy - 34} ${cx + 18} ${cy - 26} ${cx + 8} ${cy - 28} C${cx - 10} ${cy - 32} ${cx - 26} ${cy - 30} ${cx - 34} ${cy - 22} Z" fill="${g}"/>
      <path d="M${cx - 30} ${cy - 40} C${cx - 14} ${cy - 46} ${cx + 4} ${cy - 44} ${cx + 14} ${cy - 38}" stroke="${hl}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  }

  /* hair dryer aimed toward the viewer and to one side. gx, gy = grip centre (inside the fist). dir = +1 nozzle to the left,
     -1 to the right. Draw order: cord, handle, barrel, nozzle (the fist goes on top, drawn by the caller). */
  function dryer(gx, gy, o = {}) {
    const s = o.dir ?? 1, c = o.color || "#1f1f22", sh = o.shade || "rgba(0,0,0,.25)", dark = "#0d0d0f", R = 56, r2 = 46;
    const by = gy - 92;                                  // barrel axis height
    const Fx = gx - s * (o.front ? 10 : 26), Bx = gx + s * (o.front ? 26 : 52);            // front (nozzle side) and back centres
    const Fy = by + 10, By = by - 14;
    const ex = (x, y, rx, ry, fill, extra = "") => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
    const cord = `<path d="M${gx + s * 4} ${gy + 70} C${gx + s * 10} ${gy + 160} ${gx - s * 60} ${gy + 200} ${gx - s * 30} ${gy + 300} S${gx + s * 40} ${gy + 420} ${gx + s * 10} ${gy + 560}" stroke="#141416" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    const handle = `<path d="M${gx + s * 8 - 20} ${by + 20} L${gx + s * 8 + 20} ${by + 20} L${gx + 21} ${gy + 74} Q${gx} ${gy + 84} ${gx - 21} ${gy + 74} Z" fill="${c}"/>
      <path d="M${gx + s * 8 + s * 10} ${by + 24} L${gx + s * 14} ${gy + 70}" stroke="${sh}" stroke-width="12"/>`;
    // barrel: back cap, body hull, front rim
    const body = `<path d="M${Bx} ${By - r2} L${Fx} ${Fy - R} L${Fx} ${Fy + R} L${Bx} ${By + r2} Z" fill="${c}"/>
      ${ex(Bx, By, 30, r2, c)}
      <path d="M${Bx} ${By + r2 * 0.25} L${Fx} ${Fy + R * 0.3} L${Fx} ${Fy + R} L${Bx} ${By + r2} Z" fill="${sh}"/>
      <path d="M${Bx - s * 6} ${By - r2 * 0.62} L${Fx + s * 10} ${Fy - R * 0.68}" stroke="#fff" stroke-opacity=".22" stroke-width="8" stroke-linecap="round"/>
      ${ex(Bx + s * 10, By, 14, r2 * 0.78, "#2a2a2e")}<path d="M${Bx + s * 10} ${By - 22} L${Bx + s * 10} ${By + 22}" stroke="#555" stroke-width="3" stroke-dasharray="4 5"/>`;
    // front: the barrel's front face, then the dark concentrator nozzle sticking out toward the viewer with its slot
    const N1x = Fx - s * (o.front ? 4 : 8), N2x = Fx - s * (o.front ? 12 : 26);
    const front = `${ex(Fx, Fy, o.front ? 46 : 36, R, c)}
      <path d="M${N1x} ${Fy - R * 0.82} L${N2x} ${Fy - R * 0.62} L${N2x} ${Fy + R * 0.62} L${N1x} ${Fy + R * 0.82} Z" fill="${dark}"/>
      ${ex(N1x, Fy, o.front ? 42 : 31, R * 0.82, dark)}${ex(N2x, Fy, o.front ? 40 : 28, R * 0.62, "#26262a")}${ex(N2x - s * 2, Fy, o.front ? 22 : 9, R * 0.46, "#000")}`;
    const btn = `<rect x="${gx + s * 8 - 7}" y="${by + 30}" width="14" height="22" rx="4" fill="${o.btn || "#d9d2c2"}"/>`;
    return `<g>${cord}${handle}${btn}${body}${front}</g>`;
  }

  /* one robber: head at x,y, scale s. arm: the aiming arm side (−1 = his right arm, on screen left). The aiming arm is a thick
     sleeve stroke shoulder → elbow (kept low, by the ribs) → fist in front of the chest; the other arm hangs at his side. */
  function robber(o) {
    const s = o.s, side = o.arm ?? -1, c = o.color, d = o.dark;
    const fx = o.fx ?? side * 96, fy = o.fy ?? 392;      // the fist (grip centre) in front of the chest
    const limb = (pts, w, col) => `<path d="M${pts.map((p) => p.join(" ")).join(" L")}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const sh = [side * 150, 232], el = [side * 178, 380], wr = [fx + side * 30, fy + 20];
    const aim = `${limb([sh, el, wr], 86, "rgba(0,0,0,.35)")}${limb([sh, el, wr], 76, c)}
      <path d="M${el[0] - side * 6} ${el[1] - 50} C${el[0] + side * 22} ${el[1] - 10} ${el[0] + side * 10} ${el[1] + 30} ${el[0] - side * 30} ${el[1] + 36}" stroke="#000" stroke-opacity=".18" stroke-width="12" fill="none" stroke-linecap="round"/>
      <ellipse cx="${wr[0]}" cy="${wr[1] + 6}" rx="26" ry="38" fill="${d}"/>`;
    const hs = [-side * 150, 232], he = [-side * 172, 470], hw = [-side * 166, 660];
    const hang = `${limb([hs, he, hw], 86, "rgba(0,0,0,.35)")}${limb([hs, he, hw], 76, c)}
      <ellipse cx="${hw[0]}" cy="${hw[1] + 24}" rx="34" ry="16" fill="${d}"/>
      <path d="M${hw[0] - 30} ${hw[1] + 30} C${hw[0] - 36} ${hw[1] + 90} ${hw[0] + 30} ${hw[1] + 100} ${hw[0] + 32} ${hw[1] + 30} Z" fill="#1d1d20"/>`;
    return `<g transform="translate(${o.x} ${o.y}) scale(${s})">
      ${hang}
      ${hoodie(o)}
      ${mask(o)}
      ${aim}
      ${dryer(fx, fy, { dir: o.dir ?? -side, color: o.dryer, btn: o.btn, front: o.front })}
      ${fist(fx, fy)}
    </g>`;
  }

  /* an open palm facing the viewer, fingers up (hands-up), wrist at 0,0, pointing up; k = +1 right hand on screen right */
  function palm(k, skin, skinD) {
    const fing = [[-22, 64, 15], [-6, 74, 15.5], [10, 70, 15], [25, 56, 13.5]].map(([x, h, w], i) =>
      `<rect x="${k * x - w / 2}" y="${-96 - h + 8 * Math.abs(i - 1.5)}" width="${w}" height="${h + 20}" rx="${w / 2}" fill="${skin}"/>`).join("");
    return `<g>${fing}<path d="M-34 -100 C-38 -60 -34 -20 -22 0 L22 0 C34 -20 38 -60 34 -100 Z" fill="${skin}"/>
      <path d="M${k * -32} -50 C${k * -54} -64 ${k * -66} -84 ${k * -60} -96 C${k * -50} -104 ${k * -40} -86 ${k * -30} -74 Z" fill="${skin}"/>
      <path d="M-24 -60 C-12 -50 12 -50 24 -60" stroke="${skinD}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M${k * 18} -96 L${k * 26} -20" stroke="#000" stroke-opacity=".1" stroke-width="10"/></g>`;
  }

  /* Senad under the cape, hands up, at head x,y, scale s */
  function senad(o) {
    const s = o.s, sk = ["#E8B894", "#C9946F"];
    const arm = (k) => `<g><path d="M${k * 118} 210 C${k * 170} 180 ${k * 200} 80 ${k * 196} -40 L${k * 150} -44 C${k * 150} 60 ${k * 130} 140 ${k * 82} 176 Z" fill="#7d93b0"/>
      <path d="M${k * 196} -40 L${k * 150} -44 L${k * 152} -64 L${k * 198} -60 Z" fill="#6a7f9c"/>
      <g transform="translate(${k * 174} -56) rotate(${k * 6})">${palm(k, sk[0], sk[1])}</g></g>`;
    const cape = `<path d="M-60 150 C-140 170 -230 260 -250 900 L250 900 C230 260 140 170 60 150 Z" fill="#17171a"/>
      <path d="M60 150 C140 170 230 260 250 900 L150 900 C160 500 130 260 60 170 Z" fill="#000" opacity=".25"/>
      <path d="M-40 260 C-60 500 -70 700 -80 900 M50 280 C70 520 80 700 90 900" stroke="#fff" stroke-opacity=".06" stroke-width="10" fill="none"/>
      <path d="M-58 146 C-30 166 30 166 58 146 L56 128 C30 146 -30 146 -56 128 Z" fill="#F2EFE6"/>`;
    const face = window.People.face({ id: "sen", cx: 0, cy: 0, s: 1, skin: sk, hair: "crop", hairColor: ["#5a4636", "#2f241c"], iris: "#4A3426", mouth: "neutral", neck: 140 }).replace(/<g id="sen-brows">[\s\S]*?<\/g>/, "");
    return `<g transform="translate(${o.x} ${o.y}) scale(${s})">${arm(-1)}${arm(1)}${cape}${face}
      <ellipse cx="0" cy="66" rx="14" ry="17" fill="#3a1414"/><path d="M-12 60 Q0 54 12 60" stroke="#6E3E32" stroke-width="3" fill="none"/>
      <path d="M-44 -34 C-34 -46 -16 -46 -9 -40 M44 -34 C34 -46 16 -46 9 -40" stroke="#2f241c" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  }

  window.Flat = { mask, hoodie, fist, dryer, robber, palm, senad };
})();
