/* lib/world.js — the "ulica" world: the flat illustrated street of napravio-si-chairo (rebuilt from its source/reference.mp4).
   Pieces: sky + clouds, pale towers, palms, lamp, bushes, sidewalk + road; the green shop (facade, cornice, sign with marquee
   bulbs, price board, analog clock, pendant lamps, gold mirror, counter, pole, chair back/front, plant, couch); the house to the
   left (red roof, window, picture, floor lamp, blue sofa, rug); the optional notebook. Copy comes from config.js (sign, prices, notebook).
   One world in world pixels (1 world px = 1 screen px at the medium shop shot). Floor line (checker top) y = 1200,
   feet at y = 1228. The shop spans x 0…1364, the house x −1430…−395. Everything is inline SVG/HTML; nothing random.
   World.build(host) fills #world; World.person(id, look) returns one character (parts addressable for GSAP). */
(function () {
  const Z = window.Z;
  const FEET = 1228;
  const NB = { x: 300, y: 536 }; // the notebook's place (raised 24 px in v3: the seated clients sit higher)
  const SKIN = { a: "#F2C6A0", b: "#E4AE84", c: "#C98B62", d: "#A86E4A" };
  const svg = (w, h, vb, body, extra = "") => `<svg width="${w}" height="${h}" viewBox="${vb}" ${extra} xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const box = (id, x, y, w, h, html, z = 1, cls = "") => `<div ${id ? `id="${id}"` : ""} class="wo ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`;

  /* ---------------- people ---------------- */
  const HAIR = {
    curly: (c) => `<g fill="${c}"><circle cx="40" cy="70" r="24"/><circle cx="64" cy="54" r="26"/><circle cx="94" cy="52" r="26"/><circle cx="120" cy="68" r="24"/><circle cx="80" cy="60" r="28"/><circle cx="30" cy="92" r="14"/><circle cx="130" cy="92" r="14"/></g>`,
    short: (c) => `<path d="M22 104 Q20 46 80 44 Q140 46 138 104 Q132 78 112 72 Q84 82 46 72 Q28 80 22 104Z" fill="${c}"/>`,
    side: (c) => `<path d="M21 108 Q16 44 82 42 Q142 44 139 104 Q136 84 126 76 Q102 66 70 76 Q60 62 46 70 Q28 80 21 108Z" fill="${c}"/><path d="M70 76 Q84 58 112 60" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`,
    fade: (c) => `<path d="M24 96 Q24 50 80 48 Q136 50 136 96 Q128 70 80 66 Q32 70 24 96Z" fill="${c}" opacity=".9"/>`,
    buzz: (c) => `<path d="M22 100 Q22 46 80 45 Q138 46 138 100 Q130 66 80 63 Q30 66 22 100Z" fill="${c}"/>`,
    bald: (c) => `<path d="M24 108 Q20 80 34 66 Q28 92 30 112Z M136 108 Q140 80 126 66 Q132 92 130 112Z" fill="${c}"/>`,
    // preko-puta v2 (owner: "Mirza, koji je haos čupav"): a wild overgrown mop (spikes out on every side, a ragged fringe that
    // stops above the brows so his face still reads) + stray strands; his fresh cut after the chair (the fade) waits inside,
    // hidden (.hFresh): film.js swaps .hMessy → .hFresh in v10
    messy: (c) => `<g class="hMessy"><g fill="${c}"><circle cx="80" cy="44" r="42"/><circle cx="42" cy="62" r="28"/><circle cx="118" cy="62" r="28"/>
      <path d="M14 122 L-8 106 L14 96 L-12 74 L18 68 L2 38 L36 46 L28 10 L58 30 L64 -6 L84 24 L104 -8 L108 28 L134 4 L128 42 L162 32 L142 66 L172 74 L146 94 L168 110 L146 122 L138 98 Q128 78 110 82 L102 70 L92 86 L80 72 L68 86 L58 70 L50 84 Q32 78 22 98Z"/></g>
      <g fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"><path d="M30 26 Q12 8 22 -12"/><path d="M128 22 Q152 4 142 -16"/><path d="M84 0 Q94 -20 78 -32"/><path d="M-4 92 Q-22 86 -24 70"/><path d="M164 92 Q182 86 184 70"/></g></g>
      <g class="hFresh" opacity="0"><path d="M24 96 Q24 50 80 48 Q136 50 136 96 Q128 70 80 66 Q32 70 24 96Z" fill="${c}" opacity=".9"/></g>`,
    // od-kupatila: mom's bob (down to the chin, the face clear) and the inspector's peaked cap
    bob: (c) => `<path d="M16 126 Q10 38 80 38 Q150 38 144 126 L144 172 Q130 180 118 170 L118 98 Q104 74 80 72 Q56 74 42 98 L42 170 Q30 180 16 172Z" fill="${c}"/>`,
    cap: (c) => `<path d="M22 84 Q24 28 80 26 Q136 28 138 84Z" fill="${c}"/><rect x="20" y="72" width="120" height="14" rx="6" fill="rgba(0,0,0,.25)"/><path d="M44 84 Q80 96 116 84 L122 92 Q80 108 38 92Z" fill="#1a2436"/><circle cx="80" cy="52" r="9" fill="#E2B550"/>`,
  };
  /* look: { shirt, skin, hair, hairC, beard, apron, pants } */
  function person(id, L) {
    const sk = L.skin || SKIN.a, sh = L.shirt, pants = L.pants || "#1F2B48", dk = "#1c1c1c";
    const shade = "rgba(0,0,0,.13)";
    const arm = (side) => {
      const x = side ? 122 : 14;
      return `<g class="arm${side ? "R" : "L"}" style="transform-origin:${side ? 132 : 28}px 198px"><rect x="${x}" y="190" width="26" height="60" rx="12" fill="${sh}"/><rect x="${x + 2}" y="240" width="22" height="60" rx="11" fill="${sk}"/>${L.board && !side ? `<rect x="-26" y="258" width="58" height="74" rx="5" fill="#B98557"/><rect x="-19" y="268" width="44" height="58" fill="#fff"/><rect x="-8" y="253" width="22" height="11" rx="3" fill="#9AA3A8"/><path d="M-13 282 H19 M-13 294 H19 M-13 306 H10" stroke="#9AA3A8" stroke-width="3"/>` : ""}<circle cx="${x + 13}" cy="304" r="12" fill="${sk}"/>${L.clipper && side ? `<g class="clipr"><rect x="${x + 4}" y="296" width="18" height="40" rx="6" fill="#3d4146"/><rect x="${x + 6}" y="330" width="14" height="6" fill="#c9ced3"/></g><g class="tongs" opacity="0"><path d="M${x + 8} 298 L${x + 30} 382 M${x + 18} 298 L${x + 38} 378" stroke="#9AA3A8" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="${x + 4}" y="292" width="20" height="18" rx="5" fill="#2B2E35"/></g>` : ""}</g>`;
    };
    const apron = L.apron ? `<path d="M40 206 L120 206 L124 318 L36 318Z" fill="${L.apron}"/><path d="M52 206 L56 186 M108 206 L104 186" stroke="${L.apron}" stroke-width="8"/><rect x="70" y="236" width="20" height="16" rx="3" fill="#E8C46A"/><path d="M76 244 l4 -4 l4 4" stroke="#1E5A3C" stroke-width="2.5" fill="none"/>` : "";
    const beard = L.beard ? `<path d="M24 104 Q24 172 80 176 Q136 172 136 104 Q128 128 112 136 Q96 128 80 130 Q64 128 48 136 Q32 128 24 104Z" fill="${L.beard}"/><path d="M58 138 Q80 128 102 138 Q96 146 80 142 Q64 146 58 138Z" fill="${L.beard}"/>` : "";
    return `<div class="person" id="${id}" style="width:160px;height:440px">
      <svg width="160" height="440" viewBox="0 0 160 440" overflow="visible">
        <ellipse cx="80" cy="432" rx="66" ry="9" fill="rgba(0,0,0,.18)"/>
        <g class="legs" style="transform-origin:80px 432px">
          <g class="legL" style="transform-origin:63px 300px"><rect x="50" y="298" width="27" height="122" rx="9" fill="${pants}"/><ellipse cx="60" cy="424" rx="22" ry="10" fill="${dk}"/></g>
          <g class="legR" style="transform-origin:97px 300px"><rect x="83" y="298" width="27" height="122" rx="9" fill="${pants}"/><ellipse cx="100" cy="424" rx="22" ry="10" fill="${dk}"/></g>
        </g>
        <g class="upper">
          ${L.pack ? `<rect x="18" y="194" width="124" height="108" rx="24" fill="${L.pack}"/><rect x="18" y="250" width="124" height="52" rx="20" fill="rgba(0,0,0,.12)"/>` : ""}
          <g class="armsDown">${arm(0)}${arm(1)}</g>
          <rect x="68" y="160" width="24" height="34" fill="${sk}"/>
          <path d="M30 218 Q30 188 60 186 L100 186 Q130 188 130 218 L128 306 L32 306Z" fill="${sh}"/>
          <path d="M112 188 Q130 192 130 218 L128 306 L108 306Z" fill="${shade}"/>
          <path d="M66 186 L80 204 L94 186" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="4"/>
          <path d="M80 204 V250" stroke="rgba(0,0,0,.16)" stroke-width="3"/><circle cx="80" cy="218" r="3" fill="rgba(0,0,0,.22)"/><circle cx="80" cy="234" r="3" fill="rgba(0,0,0,.22)"/>
          ${apron}
          ${L.pack ? `<path d="M50 188 L54 294 M110 188 L106 294" stroke="${L.pack}" stroke-width="11" stroke-linecap="round"/>` : ""}
          ${L.tie ? `<path d="M74 190 L86 190 L84 200 L90 252 L80 264 L70 252 L76 200Z" fill="${L.tie}"/>` : ""}
          <rect x="32" y="294" width="96" height="14" fill="#4A3020"/><rect x="71" y="293" width="18" height="16" rx="2" fill="none" stroke="#E2B550" stroke-width="3.5"/>
          <g class="armsPhone" opacity="0">
            <path d="M28 200 L30 262 L66 270" stroke="${sh}" stroke-width="0" fill="none"/>
            <rect x="14" y="190" width="26" height="56" rx="12" fill="${sh}"/><rect x="120" y="190" width="26" height="56" rx="12" fill="${sh}"/>
            <path d="M27 240 Q30 268 62 266" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <path d="M133 240 Q130 268 98 266" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <rect x="58" y="220" width="44" height="74" rx="9" fill="#141414"/>
            <rect class="pscr" x="62" y="226" width="36" height="62" rx="6" fill="#3a3a3a"/>
            <rect class="pglow" x="62" y="226" width="36" height="62" rx="6" fill="#F2EFE6" opacity="0"/>
            <circle cx="62" cy="266" r="12" fill="${sk}"/><circle cx="98" cy="266" r="12" fill="${sk}"/>
          </g>
          <g class="armsPad" opacity="0">
            <rect x="14" y="190" width="26" height="56" rx="12" fill="${sh}"/><rect x="120" y="190" width="26" height="56" rx="12" fill="${sh}"/>
            <path d="M27 240 Q30 270 54 274" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <path d="M133 240 Q130 270 106 274" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <path d="M42 256 Q42 240 58 240 H102 Q118 240 118 256 L124 288 Q126 300 112 298 L100 286 H60 L48 298 Q34 300 36 288Z" fill="#2B2E35"/>
            <circle cx="64" cy="258" r="6.5" fill="#4a4e57"/><circle cx="96" cy="252" r="4" fill="#E86870"/><circle cx="104" cy="262" r="4" fill="#74E3A8"/>
            <circle cx="54" cy="276" r="12" fill="${sk}"/><circle cx="106" cy="276" r="12" fill="${sk}"/>
          </g>
          <g class="head" style="transform-origin:80px 170px">
            <circle cx="22" cy="110" r="12" fill="${sk}"/><circle cx="138" cy="110" r="12" fill="${sk}"/>
            <circle cx="80" cy="106" r="60" fill="${sk}"/>
            <defs><linearGradient id="fl_${id}" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#E2392E" stop-opacity=".85"/><stop offset=".7" stop-color="#E2392E" stop-opacity=".35"/><stop offset="1" stop-color="#E2392E" stop-opacity="0"/></linearGradient></defs>
            <circle class="flush" cx="80" cy="106" r="60" fill="url(#fl_${id})" opacity="0"/>
            <path d="M110 56 Q140 80 138 118 Q132 150 104 162 Q128 128 110 56Z" fill="rgba(0,0,0,.07)"/>
            ${HAIR[L.hair](L.hairC || "#2a1d15")}
            ${beard}
            ${L.stache ? `<path d="M56 130 Q68 118 80 127 Q92 118 104 130 Q94 138 80 133 Q66 138 56 130Z" fill="${L.stache}"/>` : ""}
            <g class="cheeks"><ellipse cx="46" cy="130" rx="11" ry="7" fill="#F08F7D" opacity=".45"/><ellipse cx="114" cy="130" rx="11" ry="7" fill="#F08F7D" opacity=".45"/></g>
            <g class="eyesO"><circle cx="60" cy="106" r="12" fill="#fff" stroke="#2a2a2a" stroke-width="1.5"/><circle cx="100" cy="106" r="12" fill="#fff" stroke="#2a2a2a" stroke-width="1.5"/><circle cx="61" cy="108" r="6.5" fill="#1b1b1b"/><circle cx="101" cy="108" r="6.5" fill="#1b1b1b"/><circle cx="63" cy="105" r="2" fill="#fff"/><circle cx="103" cy="105" r="2" fill="#fff"/></g>
            <g class="eyesH" opacity="0" fill="none" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"><path d="M49 110 Q60 98 71 110"/><path d="M89 110 Q100 98 111 110"/></g>
            <g class="eyesB" opacity="0"><path d="M48 104 H72" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"/><path d="M88 104 H112" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"/><circle cx="61" cy="109" r="5" fill="#1b1b1b"/><circle cx="101" cy="109" r="5" fill="#1b1b1b"/></g>
            <g class="browN" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="5" stroke-linecap="round"><path d="M48 86 Q60 80 72 85"/><path d="M88 85 Q100 80 112 86"/></g>
            <g class="browA" opacity="0" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="5.5" stroke-linecap="round"><path d="M48 84 L72 93"/><path d="M88 93 L112 84"/></g>
            <g class="browS" opacity="0" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="5" stroke-linecap="round"><path d="M48 90 L72 82"/><path d="M88 82 L112 90"/></g>
            <path d="M76 112 Q80 124 84 114" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3" stroke-linecap="round"/>
            <path class="mS" d="M64 138 Q80 152 96 138" fill="none" stroke="#5a2a22" stroke-width="4.5" stroke-linecap="round"/>
            <g class="mG" opacity="0"><path d="M60 134 Q80 164 100 134Z" fill="#4a1f1a"/><path d="M63 135 L97 135 L95 141 L65 141Z" fill="#fff"/></g>
            <path class="mF" opacity="0" d="M68 144 H92" stroke="#5a2a22" stroke-width="4.5" stroke-linecap="round"/>
            <path class="mD" opacity="0" d="M66 148 Q80 136 94 148" fill="none" stroke="#5a2a22" stroke-width="4.5" stroke-linecap="round"/>
            <ellipse class="mO" opacity="0" cx="80" cy="145" rx="7" ry="9" fill="#4a1f1a"/>
            ${[[24, 40], [136, 40], [80, 14]].map(([x, y], k) => `<g class="puff p${k}" opacity="0" style="transform-origin:${x}px ${y}px"><g fill="#fff" stroke="#c4cfd5" stroke-width="4"><circle cx="${x}" cy="${y}" r="26"/><circle cx="${x - 22}" cy="${y + 12}" r="18"/><circle cx="${x + 22}" cy="${y + 12}" r="18"/></g><g fill="#fff"><circle cx="${x}" cy="${y + 4}" r="23"/><circle cx="${x - 20}" cy="${y + 13}" r="15"/><circle cx="${x + 20}" cy="${y + 13}" r="15"/></g></g>`).join("")}
          </g>
          <g class="armUpR" opacity="0"><path d="M132 206 L158 112" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M158 112 L170 40" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="171" cy="32" r="13" fill="${sk}"/></g>
          <g class="armHairR" opacity="0" style="transform-origin:132px 206px"><path d="M132 206 L178 122" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M178 122 L128 40" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="125" cy="35" r="14" fill="${sk}"/></g>
          <g class="armUpL" opacity="0"><path d="M28 206 L2 112" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M2 112 L-10 40" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="-11" cy="32" r="13" fill="${sk}"/></g>
        </g>
      </svg></div>`;
  }
  // a barber cape laid over a seated client, same box as the person. v4: the v1 cape again (owner: "make it the same as version
  // one"; v3's collar + shoulders read like a shirt): one clean off-white drape flaring down past the seat, the same soft
  // band. Only its top moved up from the chest (v1 y 228) to the base of the neck, since the client now sits taller.
  // v5 (owner: "remove the black lines from the cape, they look dirty"): no outline stroke and no dark hair bits; the shape
  // and colour stay, and the drape gets its definition from two soft folds in a slightly darker off-white (no dark lines).
  const cape = (id) => `<div class="person cape" id="${id}" style="width:160px;height:440px"><svg width="160" height="440" viewBox="0 0 160 440" overflow="visible">
    <path d="M60 184 Q80 192 100 184 L150 392 Q80 404 10 392Z" fill="#F7F7F3"/>
    <path d="M66 200 Q58 300 40 394 Q52 397 62 398 Q70 300 72 202Z" fill="#ECECE5"/>
    <path d="M94 202 Q102 300 120 397 Q110 398 100 399 Q92 300 88 202Z" fill="#ECECE5"/>
    <path d="M58 182 Q80 196 102 182 L100 192 Q80 204 60 192Z" fill="#E8E8E0"/></svg></div>`;

  // od-kupatila: a bath towel tied on as the cape (the bathroom haircut): the cape's drape, blue, two white stripes, no outline
  const towel = (id) => `<div class="person cape" id="${id}" style="width:160px;height:440px"><svg width="160" height="440" viewBox="0 0 160 440" overflow="visible">
    <path d="M58 184 Q80 194 102 184 L146 380 Q80 392 14 380Z" fill="#5DADE2"/>
    <path d="M24 336 Q80 346 136 336 L139 350 Q80 360 21 350Z" fill="#F4F8FA"/><path d="M19 358 Q80 368 141 358 L143 366 Q80 376 17 366Z" fill="#F4F8FA"/>
    <path d="M94 200 Q102 290 116 382 Q108 384 100 384 Q92 290 88 200Z" fill="#4E9BCF"/>
    <path d="M56 182 Q80 198 104 182 L102 194 Q80 208 58 194Z" fill="#4E9BCF"/></svg></div>`;

  /* ---------------- scenery ---------------- */
  const cloud = (x, y, s) => box("", x, y, 220 * s, 100 * s, svg(220 * s, 100 * s, "0 0 220 100", `<path d="M20 80 Q0 80 6 62 Q14 44 40 50 Q44 18 80 20 Q100 -4 132 14 Q160 6 168 36 Q200 34 206 58 Q214 80 190 80Z" fill="#fff"/><path d="M20 80 Q60 92 190 80 Q200 86 186 90 L28 90 Q14 88 20 80Z" fill="#D8E6EE"/>`), 2);
  const building = (x, y, w, h) => {
    let win = "";
    for (let r = 0; r * 54 + 40 < h - 30; r++) for (let k = 0; k * 46 + 30 < w - 20; k++) win += `<rect x="${30 + k * 46}" y="${40 + r * 54}" width="24" height="30" fill="#EEF5F8"/>`;
    return box("", x, y, w, h, svg(w, h, `0 0 ${w} ${h}`, `<rect width="${w}" height="${h}" fill="#C4DAE5"/><rect x="${w - 30}" width="30" height="${h}" fill="#B3CDDA"/>${win}`), 3);
  };
  const palm = (x, h) => box("", x - 140, FEET - h, 280, h, svg(280, h, `0 0 280 ${h}`, `
    <path d="M138 ${h} Q132 ${h * 0.6} 144 80" stroke="#8B5A33" stroke-width="18" fill="none" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M144 ${h * 0.0 + 80} q ${-120 + i * 34} ${-40 + Math.abs(3.5 - i) * 18} ${-128 + i * 36} ${30 + Math.abs(3.5 - i) * 22}" stroke="#2F9E44" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="6 3"/>`).join("")}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M144 80 q ${-120 + i * 34} ${-40 + Math.abs(3.5 - i) * 18} ${-128 + i * 36} ${30 + Math.abs(3.5 - i) * 22}" stroke="#55C266" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}`), 6);
  const bush = (x, s = 1, z = 40) => box("", x - 60 * s, FEET - 70 * s, 120 * s, 76 * s, svg(120 * s, 76 * s, "0 0 120 76", `<circle cx="34" cy="46" r="30" fill="#2E9E4C"/><circle cx="70" cy="38" r="36" fill="#3DB65A"/><circle cx="96" cy="50" r="24" fill="#2E9E4C"/><circle cx="58" cy="30" r="5" fill="#F2B84B"/><circle cx="86" cy="46" r="4" fill="#E86A6A"/><rect y="70" width="120" height="6" fill="rgba(0,0,0,.08)"/>`), z);
  const lamp = (x) => box("", x - 40, FEET - 620, 120, 620, svg(120, 620, "0 0 120 620", `<rect x="34" y="20" width="10" height="600" fill="#8E979D"/><path d="M39 24 Q40 4 70 6 L96 6" stroke="#8E979D" stroke-width="8" fill="none"/><rect x="80" y="2" width="34" height="12" rx="4" fill="#5E676D"/><rect x="26" y="600" width="26" height="20" fill="#6E777D"/>`), 6);

  function streetAndGround() {
    // sidewalk tiles, curb, road with dashes, lower asphalt
    let tiles = "", dashes = "";
    for (let x = -3000; x < 4200; x += 150) tiles += `<rect x="${x + 3000}" y="0" width="148" height="46" fill="#EDEFF0"/><rect x="${x + 3000}" y="48" width="148" height="44" fill="#E7EAEC"/>`;
    for (let x = -3000; x < 4200; x += 230) dashes += `<rect x="${x + 3000}" y="${1495 - 1236}" width="128" height="14" rx="3" fill="#EDE5C6"/>`;
    return box("ground", -3000, 1236, 7200, 3600, svg(7200, 3600, "0 0 7200 3600", `
      <defs><linearGradient id="rd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3F4549"/><stop offset="1" stop-color="#33383B"/></linearGradient></defs>
      <rect width="7200" height="100" fill="#D9DDE0"/>${tiles}
      <rect y="94" width="7200" height="14" fill="#F6F7F7"/><rect y="108" width="7200" height="14" fill="#C2C8CC"/>
      <rect y="122" width="7200" height="300" fill="url(#rd)"/>${dashes}
      <rect y="422" width="7200" height="3178" fill="#2F3437"/><rect y="422" width="7200" height="6" fill="#262a2c"/>`), 4);
  }

  function shop() {
    const W = 1364;
    // facade: pillars, cornice, wall with diamonds, gold trim, wainscot panels, checker floor
    let diamonds = "";
    for (let r = 0; r < 6; r++) for (let k = 0; k < 16; k++) diamonds += `<path d="M${30 + k * 82 + (r % 2) * 41} ${30 + r * 80} l10 -12 l10 12 l-10 12z" fill="none" stroke="#DCE3D6" stroke-width="2.5"/><circle cx="${40 + k * 82 + (r % 2) * 41}" cy="${30 + r * 80}" r="2.5" fill="#DCE3D6"/>`;
    let panels = "";
    for (let k = 0; k < 7; k++) panels += `<rect x="${30 + k * 182}" y="40" width="150" height="196" rx="4" fill="none" stroke="#165536" stroke-width="5"/>`;
    let checks = "";
    for (let k = 0; k < 80; k++) checks += `<rect x="${k * 18}" y="${(k % 2) * 18}" width="18" height="18" fill="#1d1d1d"/>`;
    const facade = svg(W, 830, `0 0 ${W} 830`, `
      <defs><linearGradient id="wg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F6F4EA"/><stop offset="1" stop-color="#EEEBDD"/></linearGradient>
      <linearGradient id="gn" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#22764F"/><stop offset="1" stop-color="#1A6142"/></linearGradient>
      <linearGradient id="pl" x1="0" x2="1"><stop offset="0" stop-color="#F3E8CC"/><stop offset="1" stop-color="#E0D0A8"/></linearGradient></defs>
      <rect x="46" y="93" width="${W - 92}" height="495" fill="url(#wg)"/>
      <g transform="translate(46 93)">${diamonds}</g>
      <rect x="46" y="580" width="${W - 92}" height="12" fill="#D9B45E"/>
      <rect x="46" y="592" width="${W - 92}" height="${830 - 592 - 36}" fill="url(#gn)"/>
      <g transform="translate(46 592)">${panels}</g>
      <rect x="46" y="592" width="${W - 92}" height="8" fill="#2C8A5E"/>
      <g transform="translate(46 ${830 - 36})">${checks}</g><rect x="46" y="${830 - 18}" width="${W - 92}" height="18" fill="none"/>
      <rect x="0" y="80" width="50" height="750" fill="url(#pl)"/><rect x="${W - 50}" y="80" width="50" height="750" fill="url(#pl)"/>
`);
    let html = box("facade", 0, 342, W, 830 + 36, facade, 8);
    // the cornice (top trim) is its own piece: it drops onto the wall with a bounce (reference 0.2 s)
    html += box("cornice", -24, 342, W + 48, 92, svg(W + 48, 92, `0 0 ${W + 48} 92`, `<rect x="0" y="0" width="${W + 48}" height="20" fill="#F7EED6"/>
      <rect x="0" y="20" width="${W + 48}" height="58" fill="#EFE3C4"/>
      ${Array.from({ length: 28 }, (_, k) => `<rect x="${k * 50 + 20}" y="40" width="26" height="16" rx="2" fill="#DCCBA0"/>`).join("")}
      <rect x="0" y="78" width="${W + 48}" height="12" fill="#D4AC52"/>`), 9);

    // sign: dark green box, gold border, bulbs, gold letters (front face swaps to the Chairo logo at the end)
    const bulb = (x, y, k) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#6E6343"/><g class="bl b${k % 3}"><circle cx="${x}" cy="${y}" r="11" fill="#FFE7A0" opacity=".42"/><circle cx="${x}" cy="${y}" r="6" fill="#FFF8DC"/></g>`;
    const bulbs = Array.from({ length: 15 }, (_, k) => bulb(40 + k * 47, 22, k) + bulb(40 + (14 - k) * 47, 190, k + 15)).join("");
    const signBack = svg(760, 230, "0 0 760 230", `<path d="M16 0 L760 0 L760 214 L744 230 L744 16Z" fill="#0B4A30"/><path d="M0 16 L16 0 L760 0 L744 16Z" fill="#1E7A52"/><rect x="0" y="16" width="744" height="214" rx="6" fill="#135E3E"/>`);
    html += `<div class="wo" id="sign" style="left:${682 - 380}px;top:108px;width:760px;height:262px;z-index:9">
      <div style="position:absolute;left:0;top:0">${signBack}</div>
      <div style="position:absolute;left:180px;top:228px;width:8px;height:36px;background:#9AA3A8"></div><div style="position:absolute;left:560px;top:228px;width:8px;height:36px;background:#9AA3A8"></div>
      <div id="signFace" class="signface">${svg(744, 214, "0 0 744 214", `<rect x="14" y="14" width="716" height="186" rx="8" fill="none" stroke="#D9B45E" stroke-width="4"/>${bulbs}`)}<div class="signtxt" data-layout-allow-overflow>${Z.sign}</div></div>
      <div id="signLogo" class="signface" style="opacity:0">${svg(744, 214, "0 0 744 214", `<rect x="14" y="14" width="716" height="186" rx="8" fill="none" stroke="#D9B45E" stroke-width="4"/>${bulbs}`)}<div class="signlogo"><span class="ic">${window.ChairoCTA.chairSvg(84, "#F2EFE6", 48)}</span><span>Chairo</span></div></div>
    </div>`;

    // wall props
    const P = Z.prices;
    html += box("prices", 187, 565, 212, 272, `<div class="board"><div class="bt">${P.title}</div><div class="bl"></div>${P.rows.map(([a, b]) => `<div class="br"><span>${a}</span><i></i><b>${b}</b></div>`).join("")}</div>`, 10);
    let ticks = "";
    for (let k = 0; k < 12; k++) ticks += `<rect x="-3" y="-74" width="6" height="${k % 3 ? 12 : 20}" rx="2" fill="#1d3b2e" transform="rotate(${k * 30})"/>`;
    html += box("clock", 587 - 100, 640 - 100, 200, 200, svg(200, 200, "-100 -100 200 200", `<circle r="98" fill="rgba(0,0,0,.08)" cx="5" cy="7"/><circle r="94" fill="#D9B45E"/><circle r="80" fill="#fff"/><circle r="94" fill="none" stroke="#B88E35" stroke-width="3"/>${ticks}
      <g id="hHour"><rect x="-5" y="-44" width="10" height="50" rx="5" fill="#1d3b2e"/></g><g id="hMin"><rect x="-4" y="-66" width="8" height="72" rx="4" fill="#1d3b2e"/></g><g id="hSec"><rect x="-1.6" y="-70" width="3.2" height="84" fill="#D9363E"/></g><circle r="7" fill="#1d3b2e"/>`), 10);
    const pend = (x) => box("", x - 60, 435, 120, 140, svg(120, 140, "0 0 120 140", `<rect x="58" y="0" width="4" height="80" fill="#6b6b6b"/><path d="M8 122 Q8 76 60 74 Q112 76 112 122Z" fill="#1F6B47"/><path d="M8 122 Q60 112 112 122" stroke="#D9B45E" stroke-width="5" fill="none"/><ellipse cx="60" cy="126" rx="26" ry="8" fill="#FFF3C4"/>`), 11, "pend")
      + box("", x - 150, 560, 300, 380, `<div style="width:100%;height:100%;background:linear-gradient(180deg,rgba(255,240,180,.38),rgba(255,240,180,0));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)"></div>`, 9, "pend")
    html += pend(470) + pend(972);
    // mirror with bulbs + counter + bottles
    let mb = "";
    for (let k = 0; k < 13; k++) { const a = Math.PI * (k / 12); mb += `<circle cx="${160 - Math.cos(a) * 150}" cy="${160 - Math.sin(a) * 150}" r="6" fill="#FFF6D2"/>`; }
    html += box("mirror", 977 - 160, 590, 320, 410, svg(320, 410, "0 0 320 410", `<defs><linearGradient id="gl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#E4F1F4"/><stop offset="1" stop-color="#B9D6DD"/></linearGradient></defs>
      <path d="M10 410 L10 160 A150 150 0 0 1 310 160 L310 410Z" fill="#D9B45E"/><path d="M28 410 L28 160 A132 132 0 0 1 292 160 L292 410Z" fill="url(#gl)"/>
      <path d="M80 120 L150 60 M70 170 L190 66" stroke="#fff" stroke-width="12" opacity=".55" stroke-linecap="round"/>${mb}`), 10);
    html += box("counter", 1110, 960, 130, 60, svg(130, 60, "0 0 130 60", `<rect x="18" y="0" width="16" height="34" rx="3" fill="#4A8BD6"/><rect x="40" y="10" width="14" height="24" rx="3" fill="#E7845A"/><rect y="32" width="130" height="16" rx="3" fill="#F5F5F0"/><rect y="46" width="130" height="6" fill="rgba(0,0,0,.08)"/>`), 11);
    // barber pole
    let st = "";
    for (let k = -4; k < 12; k++) st += `<path d="M0 ${k * 30} L40 ${k * 30 + 40} L40 ${k * 30 + 52} L0 ${k * 30 + 12}Z" fill="${k % 2 ? "#D9363E" : "#2E9E5C"}"/>`;
    html += box("pole", 1250, 590, 40, 220, svg(40, 220, "0 0 40 220", `<rect x="4" y="14" width="32" height="192" fill="#fff"/><clipPath id="pc"><rect x="4" y="14" width="32" height="192"/></clipPath><g clip-path="url(#pc)">${st}</g><rect x="0" y="0" width="40" height="16" rx="5" fill="#B9C1C6"/><rect x="0" y="204" width="40" height="16" rx="5" fill="#B9C1C6"/>`), 10);
    // plant
    html += box("plant", 1228 - 80, 1000, 160, 216, svg(160, 216, "0 0 160 216", `${[[-60, 30], [-35, 10], [-10, 0], [12, 2], [36, 12], [60, 32], [-48, 50], [48, 52]].map(([dx, dy]) => `<path d="M80 120 Q${80 + dx * 0.6} ${60 + dy} ${80 + dx * 1.15} ${dy + 4} Q${80 + dx * 0.3} ${80 + dy} 80 122Z" fill="${dx % 2 ? "#3DAA55" : "#2E9147"}"/>`).join("")}
      <path d="M38 116 L122 116 L112 214 L48 214Z" fill="#D2733F"/><rect x="32" y="110" width="96" height="18" rx="3" fill="#E08550"/>`), 26);
    // barber chair: back (behind the client) and front (arms + base, over the client)
    html += box("chairBack", 977 - 90, 740, 180, 380, svg(180, 380, "0 0 180 380", `<rect x="84" y="40" width="12" height="40" fill="#B9C1C6"/><rect x="50" y="0" width="80" height="44" rx="22" fill="#1E5A3C"/>
      <path d="M30 96 Q30 70 60 70 L120 70 Q150 70 150 96 L156 330 L24 330Z" fill="#1E5A3C"/><path d="M56 82 V320 M90 82 V320 M124 82 V320" stroke="#174A31" stroke-width="5"/>`), 14);
    html += box("chairFront", 977 - 110, 940, 220, 290, svg(220, 290, "0 0 220 290", `<rect x="0" y="20" width="44" height="18" rx="9" fill="#1E5A3C"/><rect x="176" y="20" width="44" height="18" rx="9" fill="#1E5A3C"/>
      <rect x="10" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/><rect x="188" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/>
      <rect x="22" y="150" width="176" height="34" rx="12" fill="#1E5A3C"/><rect x="96" y="184" width="28" height="62" fill="#C8CFD3"/><rect x="102" y="184" width="8" height="62" fill="#E6EBEE"/>
      <path d="M40 220 L-6 236" stroke="#C8CFD3" stroke-width="9" stroke-linecap="round"/><ellipse cx="110" cy="270" rx="96" ry="18" fill="#D2D8DB"/><ellipse cx="110" cy="264" rx="96" ry="16" fill="#E9EDEF"/>`), 18);
    // couch (drops in on line 4)
    html += box("couch", 245, 958, 520, 270, svg(520, 270, "0 0 520 270", `<defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#36A06A"/><stop offset="1" stop-color="#26805A"/></linearGradient></defs>
      <rect x="40" y="0" width="440" height="150" rx="34" fill="url(#cg)"/>
      ${Array.from({ length: 12 }, (_, k) => `<circle cx="${82 + (k % 6) * 72}" cy="${44 + Math.floor(k / 6) * 52}" r="4" fill="#1d6b47"/>`).join("")}
      <path d="M82 44 L154 96 M154 44 L82 96 M226 44 L298 96 M298 44 L226 96 M370 44 L442 96 M442 44 L370 96" stroke="#2c8f5d" stroke-width="3"/>
      <rect x="54" y="128" width="412" height="72" rx="18" fill="#2E9563"/>
      <rect x="0" y="80" width="78" height="158" rx="36" fill="#2A8A5B"/><rect x="442" y="80" width="78" height="158" rx="36" fill="#2A8A5B"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="14" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/><circle cx="506" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/>`).join("")}
      <rect x="40" y="196" width="440" height="42" fill="#24764F"/><rect x="40" y="238" width="16" height="30" fill="#6B4527"/><rect x="464" y="238" width="16" height="30" fill="#6B4527"/>`), 12);
    return html;
  }

  function house() {
    const X = -1430, W = 1035;
    let scales = "";
    for (let r = 0; r < 6; r++) scales += `<path d="M0 ${70 + r * 40} ${Array.from({ length: 30 }, (_, k) => `q 20 14 40 0`).join(" ")}" fill="none" stroke="#B6463B" stroke-width="3"/>`;
    const roof = svg(W + 140, 340, `0 0 ${W + 140} 340`, `<rect x="${W - 140}" y="0" width="70" height="140" fill="#B84A3E"/><rect x="${W - 150}" y="-6" width="90" height="22" fill="#A23F34"/>
      <path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300 L${W + 120} 316 L20 316Z" fill="#D25A4B"/><clipPath id="rc"><path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300Z"/></clipPath><g clip-path="url(#rc)">${scales}</g>
      <path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300" fill="none" stroke="#A83E33" stroke-width="12" stroke-linejoin="round"/><rect x="10" y="300" width="${W + 120}" height="18" fill="#9E3A30"/>`);
    let html = box("roof", X - 70, 330, W + 140, 340, roof, 7);
    html += box("houseWall", X, 645, W, 590, svg(W, 590, `0 0 ${W} 590`, `<rect width="${W}" height="590" fill="#F7E8C8"/><rect y="0" width="${W}" height="20" fill="rgba(0,0,0,.06)"/><rect y="400" width="${W}" height="185" fill="#EED9B2"/><rect y="398" width="${W}" height="6" fill="#E2C898"/><rect y="560" width="${W}" height="30" fill="#E9D2A6"/>`), 6);
    if (Z.bathroom) return html + bathroom(X, W);
    // window with curtains, picture, lamp, side table + plant, rug
    html += box("", X + 100, 685, 290, 270, svg(290, 270, "0 0 290 270", `<rect x="30" y="20" width="230" height="230" fill="#fff"/><rect x="42" y="32" width="206" height="206" fill="#6FBBEA"/><rect x="42" y="150" width="206" height="88" fill="#5CC16A"/><path d="M80 90 Q84 70 104 74 Q114 56 134 68 Q152 64 154 84 Q160 98 140 98 L88 98 Q74 98 80 90Z" fill="#fff"/><rect x="140" y="32" width="10" height="206" fill="#fff"/><rect x="42" y="130" width="206" height="10" fill="#fff"/>
      <rect x="0" y="6" width="290" height="12" rx="6" fill="#6B4527"/><path d="M6 14 Q40 120 20 268 L0 268 L0 14Z" fill="#E06A4E"/><path d="M284 14 Q250 120 270 268 L290 268 L290 14Z" fill="#E06A4E"/>`), 8);
    html += box("", X + 640, 700, 130, 105, svg(130, 105, "0 0 130 105", `<rect width="130" height="105" fill="#D9B45E"/><rect x="10" y="10" width="110" height="85" fill="#BFE3F2"/><circle cx="92" cy="34" r="12" fill="#F2B84B"/><path d="M10 95 L52 46 L82 80 L96 66 L120 95Z" fill="#4CAF62"/>`), 8);
    html += box("", X + 830, 815, 140, 410, svg(140, 410, "0 0 140 410", `<path d="M30 0 L110 0 L130 100 L10 100Z" fill="#F6E3A6"/><rect x="66" y="100" width="8" height="290" fill="#9AA3A8"/><ellipse cx="70" cy="396" rx="40" ry="10" fill="#8E979D"/>`), 9);
    html += box("", X + 30, 945, 120, 290, svg(120, 290, "0 0 120 290", `<path d="M60 90 Q40 30 20 20 Q56 40 60 86 Q66 20 96 4 Q70 40 64 90 Q90 40 110 40 Q80 60 66 96Z" fill="#3DAA55"/><path d="M38 90 L82 90 L76 140 L44 140Z" fill="#D2733F"/><rect x="10" y="140" width="100" height="14" fill="#6B4527"/><rect x="20" y="154" width="10" height="130" fill="#6B4527"/><rect x="90" y="154" width="10" height="130" fill="#6B4527"/>`), 9);
    html += box("", X + 220, 1196, 640, 40, svg(640, 40, "0 0 640 40", `<ellipse cx="320" cy="20" rx="318" ry="18" fill="#E58A4E"/><ellipse cx="320" cy="20" rx="290" ry="12" fill="none" stroke="#F3B37A" stroke-width="3" stroke-dasharray="8 6"/>`), 9);
    // blue tufted sofa
    html += box("sofa", X + 240, 905, 600, 325, svg(600, 325, "0 0 600 325", `<defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4C7BD0"/><stop offset="1" stop-color="#3A64B4"/></linearGradient></defs>
      <rect x="40" y="0" width="520" height="190" rx="40" fill="url(#sg)"/>
      <path d="M100 40 L180 110 M180 40 L100 110 M250 40 L330 110 M330 40 L250 110 M400 40 L480 110 M480 40 L400 110" stroke="#3459A4" stroke-width="3"/>
      ${[[140, 75], [290, 75], [440, 75], [215, 40], [365, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#2A4A8C"/>`).join("")}
      <rect x="60" y="160" width="480" height="80" rx="20" fill="#4470C4"/><path d="M70 200 H530" stroke="#5f8ad6" stroke-width="3" stroke-dasharray="10 8"/>
      <rect x="0" y="100" width="90" height="180" rx="40" fill="#3E68BA"/><rect x="510" y="100" width="90" height="180" rx="40" fill="#3E68BA"/>
      <rect x="40" y="240" width="520" height="50" fill="#355DA8"/><rect x="50" y="290" width="16" height="32" fill="#6B4527"/><rect x="534" y="290" width="16" height="32" fill="#6B4527"/>`), 10);
    html += bush(X - 10, 1.1, 41);
    return html;
  }

  /* od-kupatila: the family flat with the BATHROOM on the left (x −1430…−930): tiled wall, bathtub, sink + mirror, a
     high little window; the bathroom door (front-facing, in the partition, x −930…−820); the hallway to the right with the
     picture and the floor lamp, where the queue stands. Flat fills, one soft shade, no outlines. */
  function bathroom(X, W) {
    const BX = X, BW = 500; // bathroom x −1430…−930
    let tiles = "";
    for (let x = 0; x <= BW; x += 50) tiles += `<rect x="${x}" y="0" width="3" height="550" fill="#C3E1E8"/>`;
    for (let y = 0; y <= 550; y += 50) tiles += `<rect x="0" y="${y}" width="${BW}" height="3" fill="#C3E1E8"/>`;
    let floor = "";
    for (let x = 0; x <= BW; x += 40) floor += `<rect x="${x}" y="550" width="2" height="40" fill="#8DB3BD"/>`;
    let html = box("bathWall", BX, 645, BW, 590, svg(BW, 590, `0 0 ${BW} 590`, `<rect width="${BW}" height="590" fill="#DDF0F3"/>${tiles}
      <rect y="0" width="${BW}" height="20" fill="rgba(0,0,0,.05)"/><rect y="548" width="${BW}" height="42" fill="#A7C9D1"/>${floor}`), 7);
    // the little high window
    html += box("", BX + 150, 690, 120, 80, svg(120, 80, "0 0 120 80", `<rect width="120" height="80" rx="6" fill="#fff"/><rect x="8" y="8" width="104" height="64" rx="3" fill="#9FD3EC"/><rect x="56" y="8" width="8" height="64" fill="#fff"/>`), 8);
    // towel on a hook
    html += box("", BX + 24, 760, 70, 170, svg(70, 170, "0 0 70 170", `<rect x="25" y="0" width="20" height="10" rx="4" fill="#9AA3A8"/><path d="M8 10 H62 L60 160 Q35 168 10 160Z" fill="#F2A65A"/><rect x="10" y="128" width="50" height="9" fill="#F8E3C8"/>`), 8);
    // the bathtub, in front of the mate who sits in it (z 21: over him, under kid Kenan)
    html += box("tub", BX + 90, 1090, 300, 140, svg(300, 140, "0 0 300 140", `<rect x="250" y="-60" width="12" height="62" rx="5" fill="#B9C1C6"/><rect x="232" y="-66" width="40" height="12" rx="6" fill="#B9C1C6"/>
      <rect x="0" y="22" width="300" height="104" rx="26" fill="#F4F7F8"/><rect x="0" y="80" width="300" height="46" rx="22" fill="#E2E9EC"/>
      <rect x="-6" y="14" width="312" height="22" rx="11" fill="#FFFFFF"/><rect x="26" y="122" width="22" height="16" rx="6" fill="#B9C1C6"/><rect x="252" y="122" width="22" height="16" rx="6" fill="#B9C1C6"/>`),21);
    // sink + mirror (right wall of the bathroom)
    html += box("", BX + 380, 800, 100, 120, svg(100, 120, "0 0 100 120", `<rect width="100" height="120" rx="14" fill="#B9C1C6"/><rect x="8" y="8" width="84" height="104" rx="10" fill="#CDE8EF"/><path d="M26 34 L48 16 M24 58 L64 22" stroke="#fff" stroke-width="7" opacity=".6" stroke-linecap="round"/>`), 8);
    html += box("", BX + 370, 960, 120, 270, svg(120, 270, "0 0 120 270", `<rect x="52" y="-14" width="10" height="22" rx="3" fill="#9AA3A8"/><rect x="40" y="-18" width="30" height="8" rx="4" fill="#9AA3A8"/>
      <path d="M0 10 H120 Q118 60 60 64 Q2 60 0 10Z" fill="#FFFFFF"/><rect x="0" y="4" width="120" height="14" rx="7" fill="#F4F7F8"/><rect x="44" y="60" width="32" height="200" fill="#F4F7F8"/><rect x="62" y="60" width="14" height="200" fill="#E2E9EC"/><rect x="34" y="252" width="52" height="14" rx="6" fill="#E2E9EC"/>`), 8);
    // the partition with the bathroom door (front-facing, closed; mom bangs on it)
    html += box("", BX + BW, 645, 110, 590, svg(110, 590, "0 0 110 590", `<rect width="110" height="590" fill="#EED9B2"/><rect y="0" width="110" height="20" fill="rgba(0,0,0,.06)"/>`), 8);
    html += box("bathDoor", BX + BW + 8, 905, 94, 300, svg(94, 300, "0 0 94 300", `<rect width="94" height="300" fill="#8B5A33"/><rect x="8" y="8" width="78" height="292" fill="#B98557"/><rect x="18" y="24" width="58" height="96" rx="4" fill="#A9774B"/><rect x="18" y="140" width="58" height="140" rx="4" fill="#A9774B"/><circle cx="72" cy="160" r="6" fill="#E2B550"/>
      <rect x="27" y="58" width="40" height="28" rx="5" fill="#fff"/><text x="47" y="79" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="19" fill="#4A8BD6">WC</text>`), 9);
    // hallway: the picture, the floor lamp, a coat rack; the front door frame at the right edge
    html += box("", X + 640, 700, 130, 105, svg(130, 105, "0 0 130 105", `<rect width="130" height="105" fill="#D9B45E"/><rect x="10" y="10" width="110" height="85" fill="#BFE3F2"/><circle cx="92" cy="34" r="12" fill="#F2B84B"/><path d="M10 95 L52 46 L82 80 L96 66 L120 95Z" fill="#4CAF62"/>`), 8);
    html += box("", X + 830, 815, 140, 410, svg(140, 410, "0 0 140 410", `<path d="M30 0 L110 0 L130 100 L10 100Z" fill="#F6E3A6"/><rect x="66" y="100" width="8" height="290" fill="#9AA3A8"/><ellipse cx="70" cy="396" rx="40" ry="10" fill="#8E979D"/>`), 8);
    html += box("", X + 1000, 820, 34, 415, svg(34, 415, "0 0 34 415", `<rect width="34" height="415" fill="#D9C39A"/>`), 8);
    html += bush(X - 10, 1.1, 41);
    return html;
  }

  /* od-kupatila: the shop's game corner (hidden until line 6; lib/film.js drops them in): two wall speakers (left of the
     price board, right of the clock) and the TV on a low cabinet at the shop's left end (x 30…250) with a generic console
     (no brand marks) on the shelf. The screen holds the football game: a green pitch, two teams of dots, the ball. */
  function gameCorner() {
    const spk = (id, x, y) => box(id, x, y, 92, 150, svg(92, 150, "0 0 92 150", `<rect x="4" y="6" width="92" height="150" rx="12" fill="rgba(0,0,0,.12)"/><rect width="92" height="150" rx="12" fill="#2B2E35"/><rect x="70" width="22" height="150" rx="10" fill="#23262C"/>
      <circle cx="40" cy="38" r="15" fill="#4a4e57"/><circle cx="40" cy="38" r="6" fill="#1b1d22"/>
      <g class="woof" style="transform-origin:40px 100px"><circle cx="40" cy="100" r="30" fill="#4a4e57"/><circle cx="40" cy="100" r="18" fill="#3a3d45"/><circle cx="40" cy="100" r="8" fill="#1b1d22"/></g>`), 11);
    let html = spk("spkL", 66, 610) + spk("spkR", 702, 590);
    let stripes = "";
    for (let k = 0; k < 6; k++) stripes += `<rect x="${k * 34}" y="0" width="17" height="120" fill="#4DB259"/>`;
    const dots = [["#E04848", 50, 40], ["#E04848", 70, 84], ["#E04848", 120, 58], ["#4A8BD6", 140, 34], ["#4A8BD6", 96, 92], ["#4A8BD6", 160, 76]]
      .map(([c, x, y], i) => `<g class="pl p${i}"><circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y - 2}" r="2.5" fill="#fff" opacity=".7"/></g>`).join("");
    html += box("tvset", 26, 990, 228, 240, svg(228, 240, "0 0 228 240", `
      <rect x="10" y="150" width="208" height="84" rx="8" fill="#8B5A33"/><rect x="10" y="150" width="208" height="14" rx="6" fill="#A06A3E"/><rect x="24" y="234" width="14" height="6" fill="#5C3A1E"/><rect x="190" y="234" width="14" height="6" fill="#5C3A1E"/>
      <rect x="24" y="176" width="180" height="46" rx="6" fill="#6E4527"/>
      <g id="console"><rect x="58" y="190" width="112" height="22" rx="6" fill="#EDEFF2"/><rect x="58" y="204" width="112" height="8" rx="4" fill="#D3D8DD"/><rect x="74" y="198" width="44" height="3" rx="1.5" fill="#4A8BD6" class="led"/><circle cx="154" cy="200" r="3" fill="#74E3A8" class="led"/></g>
      <rect x="98" y="128" width="32" height="24" fill="#2B2E35"/><rect x="74" y="146" width="80" height="8" rx="4" fill="#2B2E35"/>
      <rect x="0" y="0" width="228" height="134" rx="10" fill="#1b1d22"/>
      <svg x="10" y="8" width="208" height="118" viewBox="0 0 208 120" preserveAspectRatio="none"><g id="tvPitch"><rect width="208" height="120" fill="#3FA34D"/>${stripes}
        <rect x="6" y="6" width="196" height="108" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><path d="M104 6 V114" stroke="#fff" stroke-width="2.5" opacity=".85"/><circle cx="104" cy="60" r="16" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        <rect x="6" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/><rect x="182" y="38" width="20" height="44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
        <rect x="200" y="48" width="6" height="24" fill="#fff"/><rect x="2" y="48" width="6" height="24" fill="#fff"/>
        ${dots}<g id="tvBall"><circle cx="104" cy="60" r="5" fill="#fff"/><circle cx="104" cy="60" r="5" fill="none" stroke="#1b1d22" stroke-width="1"/></g>
        <g id="tvGoal" opacity="0"><rect x="52" y="36" width="104" height="44" rx="10" fill="#141414" opacity=".8"/><text x="104" y="68" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#FFD23F">GOL!</text></g></g>
        <rect id="tvOff" width="208" height="120" fill="#24272D"/></svg>`), 12);
    return html;
  }

  /* the open notebook (sveska): spiral top, ruled page, red margin; four handwritten rows (each row flies off on line 8) */
  function notebook() {
    let rings = "";
    for (let k = 0; k < 11; k++) rings += `<rect x="${28 + k * 40}" y="-14" width="10" height="34" rx="5" fill="#8E979D"/><circle cx="${33 + k * 40}" cy="18" r="6" fill="#2a2a2a"/>`;
    let rules = "";
    for (let k = 0; k < 5; k++) rules += `<rect x="0" y="${70 + k * 54}" width="460" height="3" fill="#A9C6E8"/>`;
    const rows = Z.notebook.map(([n, t], i) => `<div class="nbrow" id="nbr${i}" style="top:${24 + i * 54}px"><span class="nbn">${n}</span><span class="nbt" id="nbt${i}"><span class="o">${t}</span><span class="n">${(Z.booked || [])[i] ?? t}</span></span></div>`).join("");
    return `<div class="wo" id="notebook" style="left:${NB.x}px;top:${NB.y}px;width:460px;height:320px;z-index:30">
      ${svg(460, 320, "0 -20 460 340", `<rect x="8" y="8" width="460" height="320" rx="10" fill="rgba(0,0,0,.18)"/><rect width="460" height="320" rx="10" fill="#FFFDF4"/>${rules}<rect x="66" y="0" width="3" height="320" fill="#E58B8B"/>${rings}`, 'style="position:absolute;left:0;top:-20px;overflow:visible"')}
      ${rows}</div>`;
  }


  /* ======================== preko-puta: the rival across the street + the price-war props ========================
     Dino's shop x 1900…3264 (same floor line, its own palette: pale blue pinstripe wall, red wainscot, a navy sign with
     white letters), the price banners hung on both facades (right of each sign), the ćevapi grill and the lamb on the spit
     in front of Kenan's shop, Dino's free-coffee table, the accordion, the bed + night window at Mirza's. Flat fills, one soft
     shade, no outlines. Halal: coffee, ćevapi and lamb only (no bottles, no pig). */
  const DX = 1900;
  function banner(id, x, A, B) {
    // B may be { t, o, n } (preko-puta v3: Dino's ćevapi face, the middle line not struck)
    const face = (cls, o, n, t, plain) => `<div class="bx ${cls}"><div class="bf">${t || "FADE"}</div>${o ? `<div class="bo"${plain ? ' style="text-decoration:none;color:#515151"' : ""}>${o}</div>` : `<div class="bo" style="visibility:hidden">.</div>`}<div class="bn">${n}</div></div>`;
    return `<div class="wo ban" id="${id}" style="left:${x}px;top:96px;width:250px;height:250px;z-index:10">
      <div class="ch" style="left:46px"></div><div class="ch" style="right:46px"></div>
      <div id="${id}A" class="bface">${face("", A[0], A[1])}</div>
      <div id="${id}B" class="bface" style="opacity:0">${Array.isArray(B) ? face("", B[0], B[1]) : face("", B.o, B.n, B.t, true)}</div></div>`;
  }
  function dinoShop() {
    const W = 1364, X = DX;
    let pins = "";
    for (let k = 0; k < 40; k++) pins += `<rect x="${46 + k * 32}" y="93" width="3" height="487" fill="#D3DEEA"/>`;
    let panels = "";
    for (let k = 0; k < 7; k++) panels += `<rect x="${30 + k * 182}" y="40" width="150" height="196" rx="4" fill="none" stroke="#F1D5D5" stroke-width="4" opacity=".55"/>`;
    let checks = "";
    for (let k = 0; k < 80; k++) checks += `<rect x="${k * 18}" y="${(k % 2) * 18}" width="18" height="18" fill="#1d1d1d"/>`;
    const facade = svg(W, 830, `0 0 ${W} 830`, `
      <defs><linearGradient id="dwg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#EEF3F8"/><stop offset="1" stop-color="#E2EAF2"/></linearGradient>
      <linearGradient id="drd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#C0413F"/><stop offset="1" stop-color="#9C302F"/></linearGradient></defs>
      <rect x="46" y="93" width="${W - 92}" height="495" fill="url(#dwg)"/>${pins}
      <rect x="46" y="580" width="${W - 92}" height="12" fill="#2E3E63"/>
      <rect x="46" y="592" width="${W - 92}" height="${830 - 592 - 36}" fill="url(#drd)"/>
      <g transform="translate(46 592)">${panels}</g>
      <g transform="translate(46 ${830 - 36})">${checks}</g>
      <rect x="0" y="80" width="50" height="750" fill="#D5DBE2"/><rect x="${W - 50}" y="80" width="50" height="750" fill="#D5DBE2"/><rect x="36" y="80" width="14" height="750" fill="#C3CAD3"/><rect x="${W - 14}" y="80" width="14" height="750" fill="#C3CAD3"/>`);
    let html = box("dFacade", X, 342, W, 866, facade, 8);
    html += box("dCornice", X - 24, 342, W + 48, 92, svg(W + 48, 92, `0 0 ${W + 48} 92`, `<rect width="${W + 48}" height="22" fill="#E9EDF2"/><rect y="22" width="${W + 48}" height="56" fill="#DDE3EA"/>
      ${Array.from({ length: 28 }, (_, k) => `<rect x="${k * 50 + 20}" y="40" width="26" height="16" rx="2" fill="#C6CFDA"/>`).join("")}<rect y="78" width="${W + 48}" height="12" fill="#2E3E63"/>`), 9);
    // the sign: navy box, red border, white letters (no bulbs: it is not Kenan's)
    html += `<div class="wo" id="dSign" style="left:${X + 682 - 380}px;top:108px;width:760px;height:262px;z-index:9">
      ${svg(760, 262, "0 0 760 262", `<path d="M16 0 L760 0 L760 214 L744 230 L744 16Z" fill="#16233F"/><path d="M0 16 L16 0 L760 0 L744 16Z" fill="#3A4E7A"/><rect x="0" y="16" width="744" height="214" rx="6" fill="#22325A"/>
        <rect x="14" y="30" width="716" height="186" rx="8" fill="none" stroke="#E04848" stroke-width="6"/><rect x="180" y="228" width="8" height="34" fill="#9AA3A8"/><rect x="560" y="228" width="8" height="34" fill="#9AA3A8"/>`)}
      <div class="signtxt dtxt" id="dSignA" data-layout-allow-overflow>${Z.dSign}</div>
      ${Z.dSign2 ? `<div id="dSignB" style="position:absolute;left:0;top:16px;width:744px;height:214px;opacity:0">${svg(744, 214, "0 0 744 214", `<rect x="0" y="0" width="744" height="214" rx="6" fill="#22325A"/><rect x="14" y="14" width="716" height="186" rx="8" fill="none" stroke="#E04848" stroke-width="6"/>`, 'style="position:absolute;left:0;top:0"')}
        <div class="d2txt" data-layout-allow-overflow><span class="a">${Z.dSign2[0]}</span><span class="b">${Z.dSign2[1]}</span></div></div>` : ""}</div>`;
    // mirror (plain silver rectangle), Dino's red chair (back + front), his clock (1 a.m. in v12), the party bench
    const CX = X + 380;
    html += box("dMirror", CX - 140, 600, 280, 390, svg(280, 390, "0 0 280 390", `<rect width="280" height="390" rx="14" fill="#9AA3AD"/><rect x="14" y="14" width="252" height="362" rx="8" fill="#D8E8EE"/><path d="M60 110 L150 40 M50 170 L200 50" stroke="#fff" stroke-width="12" opacity=".55" stroke-linecap="round"/>`), 10);
    html += box("dChairBack", CX - 90, 740, 180, 380, svg(180, 380, "0 0 180 380", `<rect x="84" y="40" width="12" height="40" fill="#B9C1C6"/><rect x="50" y="0" width="80" height="44" rx="22" fill="#A23434"/>
      <path d="M30 96 Q30 70 60 70 L120 70 Q150 70 150 96 L156 330 L24 330Z" fill="#A23434"/><path d="M56 82 V320 M90 82 V320 M124 82 V320" stroke="#862A2A" stroke-width="5"/>`), 14);
    html += box("dChairFront", CX - 110, 940, 220, 290, svg(220, 290, "0 0 220 290", `<rect x="0" y="20" width="44" height="18" rx="9" fill="#A23434"/><rect x="176" y="20" width="44" height="18" rx="9" fill="#A23434"/>
      <rect x="10" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/><rect x="188" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/>
      <rect x="22" y="150" width="176" height="34" rx="12" fill="#A23434"/><rect x="96" y="184" width="28" height="62" fill="#C8CFD3"/>
      <ellipse cx="110" cy="270" rx="96" ry="18" fill="#D2D8DB"/><ellipse cx="110" cy="264" rx="96" ry="16" fill="#E9EDF0"/>`), 18);
    let ticks = "";
    for (let k = 0; k < 12; k++) ticks += `<rect x="-3" y="-60" width="6" height="${k % 3 ? 10 : 16}" rx="2" fill="#22325A" transform="rotate(${k * 30})"/>`;
    html += box("dClock", X + 760 - 80, 790, 160, 160, svg(160, 160, "-80 -80 160 160", `<circle r="78" fill="#22325A"/><circle r="66" fill="#fff"/>${ticks}
      <g id="dhHour"><rect x="-4.5" y="-36" width="9" height="42" rx="4.5" fill="#22325A"/></g><g id="dhMin"><rect x="-3.5" y="-54" width="7" height="60" rx="3.5" fill="#22325A"/></g><circle r="6" fill="#E04848"/>`), 10);
    html += box("dBench", X + 640, 1010, 560, 220, svg(560, 220, "0 0 560 220", `<rect x="20" y="0" width="520" height="110" rx="26" fill="#2E3E63"/><rect x="0" y="92" width="560" height="64" rx="20" fill="#3A4E7A"/><rect x="20" y="150" width="520" height="30" fill="#26355A"/><rect x="34" y="180" width="16" height="40" fill="#6B4527"/><rect x="510" y="180" width="16" height="40" fill="#6B4527"/>`), 12);
    html += banner("banD", X + 1090, ["15 KM", "5 KM"], Z.dBan2 || ["5 KM", "3 KM"]); // v3: B = the ćevapi price (flips with the sign in v12)
    return html;
  }
  // preko-puta v2, v12: Dino's ćevabdžinica: a table with two plates of ćevapi where his barber chair stood, and his own grill
  // (no sign: his shop sign says it). Halal: ćevapi + somun only.
  function dTable() {
    const plate = (x) => `<ellipse cx="${x}" cy="22" rx="46" ry="11" fill="#fff"/><ellipse cx="${x}" cy="20" rx="36" ry="7" fill="#EDEDE6"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${x - 26 + k * 11}" y="${6 + (k % 2) * 3}" width="9" height="20" rx="4.5" fill="${k % 2 ? "#8A4A24" : "#9A5530"}"/>`).join("")}<ellipse cx="${x + 24}" cy="14" rx="16" ry="9" fill="#E8C88E"/>`;
    return box("dTable", DX + 380 - 170, 1040, 340, 190, svg(340, 190, "0 0 340 190", `${plate(90)}${plate(250)}
      <rect x="0" y="30" width="340" height="24" rx="8" fill="#8B5A33"/><rect x="0" y="30" width="340" height="8" rx="4" fill="#A06A3E"/>
      <path d="M20 54 H320 L306 92 H34Z" fill="#FFF8E6"/><path d="M20 54 H320" stroke="#E04848" stroke-width="6" stroke-dasharray="20 14"/>
      <rect x="30" y="54" width="16" height="136" fill="#6B4527"/><rect x="294" y="54" width="16" height="136" fill="#6B4527"/>`), 20);
  }
  function grillAt(id, x, sign) {
    const cev = Array.from({ length: 9 }, (_, k) => `<rect class="cev" x="${22 + (k % 9) * 19}" y="${18 + (k % 2) * 4}" width="15" height="34" rx="7.5" fill="${k % 2 ? "#8A4A24" : "#9A5530"}"/>`).join("");
    const smoke = [0, 1, 2].map((k) => `<g class="smk" id="${id}smk${k}" opacity="0"><circle cx="${70 + k * 40}" cy="10" r="20" fill="#EEF1F3"/><circle cx="${84 + k * 40}" cy="-2" r="15" fill="#EEF1F3"/></g>`).join("");
    return box(id, x - 110, 1000, 220, 300, svg(220, 300, "0 -60 220 360", `${smoke}
      <rect x="6" y="50" width="208" height="70" rx="12" fill="#2B2E35"/><rect x="6" y="50" width="208" height="14" rx="6" fill="#3A3E47"/>
      <rect x="10" y="40" width="200" height="16" rx="4" fill="#6E747C"/>${cev}
      <rect x="30" y="120" width="12" height="170" fill="#4A4E57"/><rect x="178" y="120" width="12" height="170" fill="#4A4E57"/><rect x="30" y="230" width="160" height="10" fill="#4A4E57"/>${sign || ""}`), 36);
  }
  // the ćevapi grill in front, between the shops (Kenan's: "ĆEVAPI GRATIS"); smoke puffs .smk rise in a loop (film.js)
  function grill() {
    const cev = Array.from({ length: 9 }, (_, k) => `<rect class="cev" x="${22 + (k % 9) * 19}" y="${18 + (k % 2) * 4}" width="15" height="34" rx="7.5" fill="${k % 2 ? "#8A4A24" : "#9A5530"}"/>`).join("");
    const smoke = [0, 1, 2].map((k) => `<g class="smk" id="smk${k}" opacity="0"><circle cx="${70 + k * 40}" cy="10" r="20" fill="#EEF1F3"/><circle cx="${84 + k * 40}" cy="-2" r="15" fill="#EEF1F3"/></g>`).join("");
    return box("grill", 1420, 1000, 220, 300, svg(220, 300, "0 -60 220 360", `${smoke}
      <rect x="6" y="50" width="208" height="70" rx="12" fill="#2B2E35"/><rect x="6" y="50" width="208" height="14" rx="6" fill="#3A3E47"/>
      <rect x="10" y="40" width="200" height="16" rx="4" fill="#6E747C"/>${cev}
      <rect x="30" y="120" width="12" height="170" fill="#4A4E57"/><rect x="178" y="120" width="12" height="170" fill="#4A4E57"/><rect x="30" y="230" width="160" height="10" fill="#4A4E57"/>
      <rect x="20" y="132" width="180" height="70" rx="8" fill="#FFF8E6"/><text x="110" y="161" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="#9C302F">ĆEVAPI</text><text x="110" y="190" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="#1E6B47">GRATIS</text>`), 36);
  }
  // the lamb on the spit in front of Kenan's shop: two stands, the rod + crank (#crank turns), the lamb (#lamb rolls), the fire
  function spit() {
    const fl = [0, 1, 2, 3, 4].map((k) => `<path class="fl" d="M${46 + k * 44} 250 Q${36 + k * 44} 214 ${56 + k * 44} 186 Q${62 + k * 44} 214 ${78 + k * 44} 204 Q${84 + k * 44} 232 ${70 + k * 44} 250Z" fill="${k % 2 ? "#F2A33A" : "#E8603C"}" style="transform-origin:${60 + k * 44}px 250px"/>`).join("");
    return box("spit", 1080, 1000, 300, 300, svg(300, 300, "0 0 300 300", `
      <rect x="20" y="250" width="260" height="22" rx="8" fill="#6B4527"/><rect x="34" y="244" width="232" height="10" rx="5" fill="#8B5A33"/>${fl}
      <path d="M30 290 L44 120 L58 290" stroke="#5E676D" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M242 290 L256 120 L270 290" stroke="#5E676D" stroke-width="10" fill="none" stroke-linejoin="round"/>
      <rect x="20" y="116" width="262" height="9" rx="4" fill="#9AA3A8"/>
      <g id="lamb" style="transform-origin:150px 120px"><ellipse cx="150" cy="120" rx="96" ry="46" fill="#B8713C"/><ellipse cx="150" cy="104" rx="86" ry="22" fill="#CC8650" opacity=".8"/>
        <path d="M62 112 Q44 96 34 104 M62 128 Q44 144 34 136 M238 112 Q256 96 266 104 M238 128 Q256 144 266 136" stroke="#A9653A" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path id="lambHi" d="M90 100 Q150 86 210 100" stroke="#E0A06A" stroke-width="7" stroke-linecap="round" fill="none"/></g>
      <g id="crank" style="transform-origin:282px 120px"><rect x="278" y="116" width="8" height="44" rx="4" fill="#5E676D"/><rect x="276" y="152" width="12" height="18" rx="5" fill="#6B4527"/></g>`), 36);
  }
  // Dino's free-coffee table on the sidewalk in front of his shop
  function coffee() {
    const cup = (x) => `<g><rect x="${x}" y="40" width="26" height="24" rx="5" fill="#fff"/><path d="M${x + 26} 46 q10 0 10 8 q0 8 -10 8" stroke="#fff" stroke-width="4" fill="none"/><ellipse cx="${x + 13}" cy="66" rx="20" ry="5" fill="#E8EAEC"/><rect x="${x + 3}" y="42" width="20" height="6" rx="2" fill="#6B4527"/></g>`;
    return box("coffee", DX + 700, 1030, 260, 270, svg(260, 270, "0 0 260 270", `
      <path d="M150 0 L182 0 L194 40 L140 40Z" fill="#C9A24A"/><rect x="140" y="38" width="56" height="34" rx="6" fill="#B98A34"/><path d="M196 50 q16 2 14 16" stroke="#B98A34" stroke-width="6" fill="none"/>
      ${cup(20)}${cup(76)}
      <rect x="0" y="72" width="260" height="20" rx="6" fill="#8B5A33"/><rect x="20" y="92" width="14" height="178" fill="#6B4527"/><rect x="226" y="92" width="14" height="178" fill="#6B4527"/>
      <rect x="40" y="104" width="180" height="72" rx="8" fill="#FFF8E6"/><text x="130" y="134" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="32" fill="#22325A">KAFA</text><text x="130" y="168" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="32" fill="#E04848">GRATIS</text>`), 36);
  }
  // Mirza's bed (night, line 9): headboard + pillow behind him, the blanket over his legs; the night window
  function bedroom() {
    const X = -1430;
    let html = box("bedBack", -1200, 880, 620, 350, svg(620, 350, "0 0 620 350", `<rect x="0" y="0" width="620" height="350" rx="40" fill="#6B4527"/><rect x="20" y="20" width="580" height="300" rx="30" fill="#8B5A33"/>
      <rect x="150" y="70" width="320" height="110" rx="46" fill="#F4F2EC"/><rect x="150" y="150" width="320" height="30" rx="14" fill="#E4E1D8"/>`), 10);
    html += box("bedFront", -1215, 1098, 650, 140, svg(650, 140, "0 0 650 140", `<rect x="0" y="0" width="650" height="112" rx="30" fill="#4C7BD0"/><path d="M30 40 H620 M30 76 H620" stroke="#5f8ad6" stroke-width="4" stroke-dasharray="14 10"/>
      <rect x="0" y="96" width="650" height="30" rx="12" fill="#6B4527"/><rect x="20" y="124" width="18" height="16" fill="#5C3A1E"/><rect x="612" y="124" width="18" height="16" fill="#5C3A1E"/>`), 12);
    html += box("nightWin", X + 142, 717, 206, 206, svg(206, 206, "0 0 206 206", `<rect width="206" height="206" fill="#1B2550"/><circle cx="140" cy="60" r="26" fill="#F6E7BE"/><circle cx="152" cy="52" r="24" fill="#1B2550"/>
      ${[[30, 40], [70, 90], [40, 150], [170, 140], [110, 30], [100, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#F6E7BE"/>`).join("")}<rect x="98" width="10" height="206" fill="#fff"/><rect y="98" width="206" height="10" fill="#fff"/>`), 9);
    return html;
  }
  // a held accordion (in front of the player's chest; the bellows #accB breathe in film.js)
  const accordion = (id, x) => box(id, x - 110, 1000, 220, 170, svg(220, 170, "0 0 220 170", `
    <rect x="0" y="20" width="56" height="130" rx="10" fill="#C0413F"/><rect x="8" y="30" width="40" height="110" rx="6" fill="#fff"/>${Array.from({ length: 6 }, (_, k) => `<rect x="8" y="${34 + k * 18}" width="22" height="10" fill="#1d1d1d"/>`).join("")}
    <g class="accB" style="transform-origin:110px 85px"><path d="M56 26 ${Array.from({ length: 6 }, (_, k) => `L${66 + k * 18} ${k % 2 ? 26 : 18} L${74 + k * 18} ${k % 2 ? 18 : 26}`).join(" ")} L164 26 L164 144 ${Array.from({ length: 6 }, (_, k) => `L${156 - k * 18} ${k % 2 ? 144 : 152} L${148 - k * 18} ${k % 2 ? 152 : 144}`).join(" ")} L56 144Z" fill="#2B2E35"/>
    ${Array.from({ length: 6 }, (_, k) => `<rect x="${62 + k * 18}" y="26" width="4" height="118" fill="#E2B550"/>`).join("")}</g>
    <rect x="164" y="20" width="56" height="130" rx="10" fill="#C0413F"/>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${180 + (k % 2) * 18}" cy="${46 + k * 20}" r="6" fill="#fff"/>`).join("")}
    <circle cx="28" cy="100" r="16" fill="${SKIN.b}"/><circle cx="192" cy="100" r="16" fill="${SKIN.b}"/>`), 25);

  /* klupa: the waiting bench (x 120…730): wooden seat + backrest slats on dark metal legs; seat top at world y 1090
     (the couch sit: belt meets the seat at 24 px). One piece behind the people (z 12). */
  function klupa() {
    const W = 610, H = 250;
    const slat = (y, h, c) => `<rect x="10" y="${y}" width="${W - 20}" height="${h}" rx="7" fill="${c}"/>`;
    return box("klupa", 120, 980, W, H, svg(W, H, `0 0 ${W} ${H}`, `
      <rect x="40" y="20" width="16" height="110" fill="#3B3F44"/><rect x="${W - 56}" y="20" width="16" height="110" fill="#3B3F44"/>
      ${slat(10, 26, "#C07F45")}${slat(42, 26, "#B5743C")}${slat(72, 22, "#A9692F")}
      ${slat(108, 20, "#C88A4E")}${slat(126, 16, "#A9692F")}
      <rect x="10" y="140" width="${W - 20}" height="8" fill="rgba(0,0,0,.12)"/>
      <path d="M44 142 L30 ${H - 6} M60 142 L74 ${H - 6} M${W - 44} 142 L${W - 30} ${H - 6} M${W - 60} 142 L${W - 74} ${H - 6}" stroke="#3B3F44" stroke-width="12" stroke-linecap="round"/>
      <rect x="36" y="186" width="${W - 72}" height="8" rx="4" fill="#4A4F55"/>`), 12);
  }
  /* the paper list (v03): a sheet taped over the price board, "RED:" and five handwritten names (revealed in film.js) */
  function paperList() {
    const names = (Z.list || []).map((n, i) => `<div class="pln" id="pln${i}" style="top:${92 + i * 42}px"><span>${i + 1}.</span> ${n}</div>`).join("");
    return `<div class="wo" id="plist" style="left:170px;top:540px;width:250px;height:330px;z-index:11">
      <div style="position:absolute;inset:0;background:#FBFAF5;border-radius:4px;box-shadow:4px 8px 0 rgba(0,0,0,.14);transform:rotate(-2deg)">
        <div style="position:absolute;left:85px;top:-14px;width:80px;height:28px;background:rgba(230,220,170,.85);transform:rotate(3deg)"></div>
        ${Array.from({ length: 7 }, (_, k) => `<div style="position:absolute;left:18px;right:18px;top:${84 + k * 42}px;height:2px;background:#DDE6F0"></div>`).join("")}
        <div class="pln" style="top:30px;color:#B23A3A">RED:</div>${names}
      </div></div>`;
  }

  function build(host) {
    let html = `<div class="wo" id="sky" style="left:-4000px;top:-2600px;width:9000px;height:3900px;z-index:0"></div>`;
    html += cloud(-300, -760, 0.9) + cloud(780, -1180, 1.1) + cloud(1450, -640, 1.0) + cloud(-900, -1300, 0.8) + cloud(300, -420, 0.7) + cloud(1900, -1150, 0.9);
    // preko-puta: Dino's shop across the street at x 1900…3264 (the palm/lamp/bushes between the shops make room for the grill)
    html += cloud(2600, -900, 1.0) + cloud(3300, -1250, 0.9);
    html += building(-520, -60, 480, 1300) + building(1420, -20, 420, 1260) + building(-1900, 120, 420, 1120) + building(3330, 40, 460, 1200);
    html += streetAndGround();
    html += palm(-305, 560) + bush(-40, 1, 40) + palm(3420, 560) + bush(3330, 1, 40);
    html += house() + shop() + (Z.notebook ? notebook() : "") + (Z.gameCorner ? gameCorner() : ""); // the notebook only if config.notebook is set
    html += klupa() + paperList();
    host.innerHTML = html;
  }

  window.World = { build, person, cape, towel, FEET, SKIN, NB, DX };
})();
