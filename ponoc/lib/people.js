/* People for the Chairo feature films — a detailed flat-illustration style:
   soft gradient shading, real proportions, eyes with irises + lids, nose, lips, ears,
   textured hair/beard. Every SVG id is prefixed with the person's id, so several
   people (and several copies) can live in one document.

   Animation hooks a face exposes (id = person id):
     #<id>-head   outer group: rotate it (set svgOrigin to the neck)
     #<id>-eyes   both eyes: blink with scaleY
     .<id>-iris   both irises: look around with small x / y (±6)
     #<id>-brows  both brows: raise with y                                   */
(function () {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function eye(id, side, ex, ey, iris) {
    const al = `M${ex - 13} ${ey} C${ex - 8} ${ey - 8.5} ${ex + 8} ${ey - 8.5} ${ex + 13} ${ey} C${ex + 8} ${ey + 7} ${ex - 8} ${ey + 7} ${ex - 13} ${ey} Z`;
    return `<clipPath id="${id}-ec${side}"><path d="${al}"/></clipPath>
      <path d="${al}" fill="#F7F2EA"/>
      <g clip-path="url(#${id}-ec${side})"><g class="${id}-iris">
        <circle cx="${ex}" cy="${ey + 0.5}" r="7" fill="${iris}"/><circle cx="${ex}" cy="${ey + 0.5}" r="7" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.4"/>
        <circle cx="${ex}" cy="${ey + 0.5}" r="3.3" fill="#0E0B09"/><circle cx="${ex + 2.4}" cy="${ey - 1.9}" r="1.8" fill="#fff" opacity=".92"/></g>
        <path d="M${ex - 14} ${ey - 9} L${ex + 14} ${ey - 9} L${ex + 14} ${ey - 3} C${ex + 6} ${ey - 7} ${ex - 6} ${ey - 7} ${ex - 14} ${ey - 3} Z" fill="#000" opacity=".1"/></g>
      <path d="M${ex - 14.5} ${ey + 1} C${ex - 9} ${ey - 10.5} ${ex + 9} ${ey - 10.5} ${ex + 14.5} ${ey + 1}" fill="none" stroke="#2A1E17" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M${ex - 13} ${ey - 13} C${ex - 6} ${ey - 17} ${ex + 7} ${ey - 17} ${ex + 13} ${ey - 13}" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="2.2"/>
      <path d="M${ex - 10} ${ey + 7.5} C${ex - 4} ${ey + 10} ${ex + 4} ${ey + 10} ${ex + 10} ${ey + 7.5}" fill="none" stroke="#000" stroke-opacity=".13" stroke-width="2"/>`;
  }

  const MOUTH = {
    smile: { up: "M-17 60 Q0 71 17 60", lo: "M-12 63.5 Q0 74 12 63.5 Q0 69 -12 63.5 Z" },
    neutral: { up: "M-15 63 Q0 66 15 63", lo: "M-10 65.5 Q0 72.5 10 65.5 Q0 68.5 -10 65.5 Z" },
    frown: { up: "M-15 67 Q0 60 15 67", lo: "M-10 68 Q0 73.5 10 68 Q0 70 -10 68 Z" },
  };

  /* hair styles, drawn on a head centred at 0,0 (face ±74 wide, top ≈ −82, chin 92) */
  /* Hair is one solid mass with volume above the skull (skull top ≈ −67) and a real hairline on
     the forehead (≈ −58), then layered: a soft hairline edge, a side fade, combed strands, a sheen. */
  function hair(o, id) {
    const [hl, hd] = o.hairColor, g = `url(#${id}-hairG)`;
    const strands = (list, w, col, op) => list.map((d) => `<path d="${d}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${w}" stroke-linecap="round"/>`).join("");
    const both = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/><path transform="scale(-1 1)" d="${d}" fill="${fill}" ${extra}/>`;
    // side fade: hair at the temple thinning to skin above the ear
    const fade = (d) => `<linearGradient id="${id}-sideG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hd}" stop-opacity=".95"/><stop offset=".55" stop-color="${hd}" stop-opacity=".45"/><stop offset="1" stop-color="${hd}" stop-opacity="0"/></linearGradient>${both(d, `url(#${id}-sideG)`)}`;
    const forehead = (d) => `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".07" stroke-width="7" transform="translate(0 4)"/>`;
    if (o.hair === "quiff") { // skin fade, longer top swept up and to the side
      const mass = "M-64 -44 C-72 -82 -48 -114 -6 -120 C36 -124 72 -106 75 -74 C76 -60 72 -48 68 -42 C60 -54 44 -61 24 -63 C0 -65 -26 -63 -44 -57 C-54 -53 -60 -49 -64 -44 Z";
      const line = "M68 -42 C60 -54 44 -61 24 -63 C0 -65 -26 -63 -44 -57 C-54 -53 -60 -49 -64 -44";
      return `${forehead(line)}
        ${fade("M-63 -58 C-72 -50 -77 -34 -76 -12 L-70 -10 C-68 -26 -64 -40 -56 -50 Z")}
        <path d="${mass}" fill="${g}"/>
        <path d="${line}" fill="none" stroke="${hd}" stroke-opacity=".5" stroke-width="3"/>
        ${strands(["M-40 -59 C-36 -86 -14 -106 16 -112", "M-18 -63 C-12 -90 10 -106 40 -106", "M6 -64 C14 -86 34 -100 58 -94", "M30 -62 C42 -78 56 -86 68 -76", "M-56 -52 C-62 -76 -46 -100 -22 -112"], 3.4, hl, 0.55)}
        ${strands(["M-28 -61 C-24 -88 -4 -104 24 -110", "M18 -63 C28 -84 46 -94 64 -88"], 2.4, hd, 0.5)}
        <path d="M-34 -100 C-10 -114 26 -114 50 -100 C24 -106 -8 -104 -34 -92 Z" fill="#fff" opacity=".14"/>`;
    }
    if (o.hair === "crop") { // short textured crop, sides tight, joins the beard at the sideburns
      const mass = "M-77 -6 C-82 -42 -74 -80 -48 -94 C-22 -106 22 -106 48 -94 C74 -80 82 -42 77 -6 L70 -8 C70 -30 66 -46 54 -54 C30 -62 -30 -62 -54 -54 C-66 -46 -70 -30 -70 -8 Z";
      const line = "M70 -8 C70 -30 66 -46 54 -54 C30 -62 -30 -62 -54 -54 C-66 -46 -70 -30 -70 -8";
      return `${forehead(line)}
        <path d="${mass}" fill="${g}"/>
        <linearGradient id="${id}-cropFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.skin[1]}" stop-opacity="0"/><stop offset="1" stop-color="${o.skin[1]}" stop-opacity=".55"/></linearGradient>
        ${both("M-78 -46 C-80 -30 -79 -16 -77 -6 L-70 -8 C-70 -24 -69 -36 -66 -46 Z", `url(#${id}-cropFade)`)}
        <path d="${line}" fill="none" stroke="${hd}" stroke-opacity=".55" stroke-width="3"/>
        ${strands(["M-44 -56 C-46 -72 -38 -86 -24 -96", "M-22 -60 C-20 -78 -10 -92 6 -100", "M0 -61 C4 -78 14 -90 30 -96", "M22 -60 C30 -74 42 -84 54 -86", "M42 -56 C52 -66 60 -74 66 -72", "M-60 -48 C-66 -62 -62 -76 -50 -88"], 3.2, hl, 0.6)}
        ${strands(["M-34 -58 C-34 -76 -24 -90 -10 -98", "M12 -60 C18 -76 30 -88 44 -92", "M-54 -52 C-58 -66 -52 -80 -40 -90"], 2.2, hd, 0.55)}
        <path d="M-36 -94 C-12 -104 18 -104 40 -94 C18 -98 -10 -98 -36 -88 Z" fill="#fff" opacity=".13"/>`;
    }
    if (o.hair === "curly") {
      const pts = [[-52, -44], [-62, -22], [-38, -66], [-14, -80], [12, -82], [36, -72], [56, -52], [66, -28], [-24, -58], [0, -66], [24, -62], [46, -42], [-46, -76], [44, -80], [0, -92]];
      return `<path d="M-74 -10 C-80 -70 -40 -104 0 -104 C40 -104 80 -70 74 -10 C70 -34 60 -48 44 -54 C20 -60 -20 -60 -44 -54 C-60 -48 -70 -34 -74 -10 Z" fill="${hd}"/>
        ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${20 + 5 * hash(i)}" fill="${g}"/><path d="M${x - 10} ${y - 2} q7 -10 17 -3" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="3" stroke-linecap="round"/><path d="M${x - 6} ${y + 9} q8 5 15 -2" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/>`).join("")}`;
    }
    if (o.hair === "buzz") { // even short cut: the colour of the hair over the skin, crisp hairline
      const mass = "M-76 -14 C-80 -60 -58 -92 0 -94 C58 -92 80 -60 76 -14 L70 -16 C70 -36 64 -48 52 -55 C30 -61 -30 -61 -52 -55 C-64 -48 -70 -36 -70 -16 Z";
      const line = "M70 -16 C70 -36 64 -48 52 -55 C30 -61 -30 -61 -52 -55 C-64 -48 -70 -36 -70 -16";
      return `${forehead(line)}<path d="${mass}" fill="${g}" opacity=".82"/>
        <path d="${line}" fill="none" stroke="${hd}" stroke-opacity=".45" stroke-width="2.5"/>
        <path d="M-34 -86 C-10 -94 20 -94 40 -84 C18 -88 -8 -88 -34 -80 Z" fill="#fff" opacity=".16"/>`;
    }
    return "";
  }

  function beard(o, id) {
    let tex = "";
    for (let i = 0; i < 70; i++) {
      const x = -68 + 136 * hash(i + 200), y = -2 + 104 * hash(i + 300);
      const inside = (x / 72) ** 2 + ((y - 18) / 88) ** 2 < 1 && !(y < 44 && Math.abs(x) < 46) && !(y > 52 && y < 78 && Math.abs(x) < 20);
      if (inside) tex += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(2 - 4 * hash(i)).toFixed(1)} 6" stroke="#000" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/>`;
    }
    return `<clipPath id="${id}-beardClip"><path d="M-74 -8 C-72 42 -48 100 0 108 C48 100 72 42 74 -8 C68 18 58 32 42 40 C26 48 12 42 0 42 C-12 42 -26 48 -42 40 C-58 32 -68 18 -74 -8 Z"/></clipPath><path d="M-74 -8 C-72 42 -48 100 0 108 C48 100 72 42 74 -8 C68 18 58 32 42 40 C26 48 12 42 0 42 C-12 42 -26 48 -42 40 C-58 32 -68 18 -74 -8 Z" fill="url(#${id}-beardG)"/><g clip-path="url(#${id}-beardClip)">${tex}</g><path d="M-74 -8 C-72 42 -48 100 0 108 C48 100 72 42 74 -8 C68 18 58 32 42 40 C26 48 12 42 0 42 C-12 42 -26 48 -42 40 C-58 32 -68 18 -74 -8 Z" fill="none" stroke="${o.hairColor[1]}" stroke-opacity=".5" stroke-width="2.5"/>
      <path d="M-28 56 C-14 44 14 44 28 56 C16 53 8 58 0 57 C-8 58 -16 53 -28 56 Z" fill="${o.hairColor[1]}"/>`;
  }

  /* A head (+ neck). o: { id, cx, cy, s, skin:[light,dark], hair, hairColor:[light,dark], iris, mouth, beard, neck } */
  function face(o) {
    const id = o.id, [sl, sd] = o.skin, m = MOUTH[o.mouth || "neutral"], neck = o.neck || 125;
    const ear = (k) => `<g transform="scale(${k} 1)"><path d="M-70 -12 C-90 -26 -96 18 -78 34 C-72 40 -64 38 -62 28 Z" fill="${sd}"/><path d="M-75 -2 C-84 6 -82 22 -73 28" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/></g>`;
    const brow = (k) => `<path transform="scale(${k} 1)" d="M-42 -22 C-34 -31 -16 -31 -9 -25 L-10 -19 C-19 -23 -32 -22 -41 -16 Z" fill="${o.hairColor[1]}"/>`;
    return `<g id="${id}-head"><g transform="translate(${o.cx} ${o.cy}) scale(${o.s})">
      <defs>
        <radialGradient id="${id}-skinG" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></radialGradient>
        <linearGradient id="${id}-hairG" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="${o.hairColor[0]}"/><stop offset="1" stop-color="${o.hairColor[1]}"/></linearGradient>
        <linearGradient id="${id}-fadeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.hairColor[1]}" stop-opacity=".85"/><stop offset="1" stop-color="${o.hairColor[1]}" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}-beardG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.hairColor[0]}"/><stop offset="1" stop-color="${o.hairColor[1]}"/></linearGradient>
      </defs>
      <path d="M-28 50 L-28 ${neck} Q0 ${neck + 14} 28 ${neck} L28 50 Z" fill="${sd}"/>
      <path d="M-28 70 Q0 96 28 70 L28 92 Q0 110 -28 92 Z" fill="#000" opacity=".12"/>
      ${ear(1)}${ear(-1)}
      <path d="M-74 -16 C-74 -84 74 -84 74 -16 C74 40 54 84 0 92 C-54 84 -74 40 -74 -16 Z" fill="url(#${id}-skinG)"/>
      <path d="M50 -50 C70 -20 70 40 40 78 C60 50 66 10 58 -30 Z" fill="#000" opacity=".06"/>
      ${o.beard ? beard(o, id) : ""}
      <ellipse cx="-42" cy="40" rx="15" ry="9" fill="#E0907C" opacity="${o.beard ? 0 : 0.22}"/><ellipse cx="42" cy="40" rx="15" ry="9" fill="#E0907C" opacity="${o.beard ? 0 : 0.22}"/>
      <g id="${id}-brows">${brow(1)}${brow(-1)}</g>
      <g id="${id}-eyes">${eye(id, "l", -25, 4, o.iris || "#4A3426")}${eye(id, "r", 25, 4, o.iris || "#4A3426")}</g>
      <path d="M8 6 C14 24 16 36 12 44" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="5" stroke-linecap="round"/>
      <path d="M-11 44 C-6 51 6 51 11 44" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-6" cy="45" r="2.4" fill="#000" opacity=".22"/><circle cx="6" cy="45" r="2.4" fill="#000" opacity=".22"/>
      <ellipse cx="-3" cy="36" rx="4" ry="6" fill="#fff" opacity=".18"/>
      <g id="${id}-lips"><path d="${m.lo}" fill="#B96F5E" opacity=".75"/>
      <path d="${m.up}" fill="none" stroke="#6E3E32" stroke-width="3.6" stroke-linecap="round"/></g>
      ${hair(o, id)}
    </g></g>`;
  }

  /* A standing man, full figure, ≈ 800 px tall at s = 1. o: { id, x, y (head centre), s, skin, hair, hairColor, coat:[light,dark], pants, shoes, style, mouth } */
  function standing(o) {
    const id = o.id, x = o.x, y = o.y, [cl, cd] = o.coat;
    const sh = y + 84; // shoulder line
    const side = (k) => `<g transform="translate(${x} 0) scale(${k} 1) translate(${-x} 0)">
      <path d="M${x - 106} ${sh + 40} C${x - 128} ${sh + 110} ${x - 136} ${sh + 250} ${x - 126} ${sh + 368} L${x - 92} ${sh + 368} C${x - 94} ${sh + 270} ${x - 90} ${sh + 170} ${x - 80} ${sh + 110} Z" fill="url(#${id}-coatG)"/>
      <path d="M${x - 96} ${sh + 120} C${x - 102} ${sh + 220} ${x - 102} ${sh + 300} ${x - 98} ${sh + 366}" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="5"/>
      <rect x="${x - 128}" y="${sh + 350}" width="38" height="22" rx="6" fill="${cd}"/>
      <path d="M${x - 124} ${sh + 370} C${x - 132} ${sh + 400} ${x - 120} ${sh + 428} ${x - 106} ${sh + 426} C${x - 92} ${sh + 424} ${x - 88} ${sh + 398} ${x - 92} ${sh + 370} Z" fill="${o.skin[1]}"/>
      <path d="M${x - 56} ${sh + 380} L${x - 6} ${sh + 380} L${x - 12} ${sh + 690} L${x - 54} ${sh + 690} Z" fill="${o.pants}"/>
      <path d="M${x - 30} ${sh + 400} L${x - 32} ${sh + 680}" stroke="#000" stroke-opacity=".15" stroke-width="4"/>
      <path d="M${x - 60} ${sh + 686} L${x - 8} ${sh + 686} C${x - 4} ${sh + 702} ${x - 8} ${sh + 716} ${x - 20} ${sh + 716} L${x - 74} ${sh + 716} C${x - 82} ${sh + 716} ${x - 80} ${sh + 698} ${x - 60} ${sh + 686} Z" fill="${o.shoes}"/>
      <rect x="${x - 76}" y="${sh + 710}" width="70" height="7" rx="3" fill="#fff" opacity=".7"/></g>`;
    const detail = o.style === "hoodie"
      ? `<path d="M${x - 60} ${sh - 4} C${x - 70} ${sh + 40} ${x - 30} ${sh + 70} ${x} ${sh + 72} C${x + 30} ${sh + 70} ${x + 70} ${sh + 40} ${x + 60} ${sh - 4} C${x + 40} ${sh + 30} ${x - 40} ${sh + 30} ${x - 60} ${sh - 4} Z" fill="${cd}"/>
         <path d="M${x - 14} ${sh + 64} L${x - 18} ${sh + 150} M${x + 14} ${sh + 64} L${x + 18} ${sh + 150}" stroke="#E9E4D6" stroke-width="5" stroke-linecap="round"/>
         <path d="M${x - 64} ${sh + 250} L${x + 64} ${sh + 250} L${x + 78} ${sh + 330} L${x - 78} ${sh + 330} Z" fill="#000" opacity=".12"/>
         <rect x="${x - 98}" y="${sh + 360}" width="196" height="26" rx="10" fill="${cd}"/>`
      : `<path d="M${x} ${sh + 20} L${x} ${sh + 380}" stroke="#000" stroke-opacity=".3" stroke-width="4"/>
         <path d="M${x - 46} ${sh - 2} C${x - 30} ${sh + 22} ${x + 30} ${sh + 22} ${x + 46} ${sh - 2} L${x + 50} ${sh + 16} C${x + 30} ${sh + 40} ${x - 30} ${sh + 40} ${x - 50} ${sh + 16} Z" fill="${cd}"/>
         <rect x="${x - 98}" y="${sh + 356}" width="196" height="30" rx="8" fill="${cd}"/>
         <path d="M${x - 70} ${sh + 200} L${x - 30} ${sh + 200} M${x + 30} ${sh + 200} L${x + 70} ${sh + 200}" stroke="#000" stroke-opacity=".25" stroke-width="4" stroke-linecap="round"/>`;
    return `<g id="${id}-body"><defs><linearGradient id="${id}-coatG" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="${cl}"/><stop offset="1" stop-color="${cd}"/></linearGradient></defs>
      ${side(1)}${side(-1)}
      <path d="M${x - 108} ${sh + 40} C${x - 104} ${sh + 6} ${x - 70} ${sh - 6} ${x} ${sh - 8} C${x + 70} ${sh - 6} ${x + 104} ${sh + 6} ${x + 108} ${sh + 40} L${x + 98} ${sh + 384} L${x - 98} ${sh + 384} Z" fill="url(#${id}-coatG)"/>
      <path d="M${x + 60} ${sh + 30} C${x + 84} ${sh + 120} ${x + 88} ${sh + 260} ${x + 80} ${sh + 380} L${x + 98} ${sh + 384} L${x + 108} ${sh + 40} Z" fill="#000" opacity=".1"/>
      ${detail}
      ${face(Object.assign({}, o, { cx: x, cy: y, neck: 136 }))}</g>`;
  }

  window.People = { face, standing, hash };
})();
