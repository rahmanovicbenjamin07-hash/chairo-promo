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
  };
  /* look: { shirt, skin, hair, hairC, beard, apron, pants } */
  function person(id, L) {
    const sk = L.skin || SKIN.a, sh = L.shirt, pants = L.pants || "#1F2B48", dk = "#1c1c1c";
    const shade = "rgba(0,0,0,.13)";
    const arm = (side) => {
      const x = side ? 122 : 14;
      return `<g class="arm${side ? "R" : "L"}" style="transform-origin:${side ? 132 : 28}px 198px"><rect x="${x}" y="190" width="26" height="60" rx="12" fill="${sh}"/><rect x="${x + 2}" y="240" width="22" height="60" rx="11" fill="${sk}"/><circle cx="${x + 13}" cy="304" r="12" fill="${sk}"/>${L.clipper && side ? `<rect x="${x + 4}" y="296" width="18" height="40" rx="6" fill="#3d4146"/><rect x="${x + 6}" y="330" width="14" height="6" fill="#c9ced3"/>` : ""}</g>`;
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
          <g class="armsDown">${arm(0)}${arm(1)}</g>
          <rect x="68" y="160" width="24" height="34" fill="${sk}"/>
          <path d="M30 218 Q30 188 60 186 L100 186 Q130 188 130 218 L128 306 L32 306Z" fill="${sh}"/>
          <path d="M112 188 Q130 192 130 218 L128 306 L108 306Z" fill="${shade}"/>
          <path d="M66 186 L80 204 L94 186" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="4"/>
          <path d="M80 204 V250" stroke="rgba(0,0,0,.16)" stroke-width="3"/><circle cx="80" cy="218" r="3" fill="rgba(0,0,0,.22)"/><circle cx="80" cy="234" r="3" fill="rgba(0,0,0,.22)"/>
          ${apron}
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
          <g class="head" style="transform-origin:80px 170px">
            <circle cx="22" cy="110" r="12" fill="${sk}"/><circle cx="138" cy="110" r="12" fill="${sk}"/>
            <circle cx="80" cy="106" r="60" fill="${sk}"/>
            <defs><linearGradient id="fl_${id}" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#E2392E" stop-opacity=".85"/><stop offset=".7" stop-color="#E2392E" stop-opacity=".35"/><stop offset="1" stop-color="#E2392E" stop-opacity="0"/></linearGradient></defs>
            <circle class="flush" cx="80" cy="106" r="60" fill="url(#fl_${id})" opacity="0"/>
            <path d="M110 56 Q140 80 138 118 Q132 150 104 162 Q128 128 110 56Z" fill="rgba(0,0,0,.07)"/>
            ${HAIR[L.hair](L.hairC || "#2a1d15")}
            ${beard}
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
          ${POSES(sk, sh)}
        </g>
      </svg></div>`;
  }
  /* cekam-tebe poses (each hidden until the film shows it; hide the matching armsDown arm with it):
     earP   phone at the ear, left hand (telefon-zvoni)           → hide armL
     chinP  chin on the fist, left hand (bored)                   → hide armL
     crossP arms crossed over the chest (smug)                    → hide armsDown
     outP   right arm stretched out to the right, phone in hand  → hide armR
     thumbP right thumb up at the shoulder (posing for a photo)  → hide armR
     cardP  left hand up in front of the chest holding a small card (reading it) → hide armL */
  const POSES = (sk, sh) => `
          <g class="earP" opacity="0">
            <path d="M27 202 L10 258" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/>
            <path d="M10 258 L22 150" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <rect x="6" y="88" width="26" height="54" rx="6" fill="#141414" transform="rotate(-8 19 115)"/>
            <rect class="earGlow" x="9" y="92" width="20" height="44" rx="4" fill="#3a3a3a" transform="rotate(-8 19 115)"/>
            <circle cx="22" cy="142" r="13" fill="${sk}"/>
          </g>
          <g class="chinP" opacity="0">
            <path d="M27 204 L40 266" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/>
            <path d="M40 266 L68 188" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <circle cx="70" cy="179" r="15" fill="${sk}"/>
          </g>
          <g class="crossP" opacity="0">
            <path d="M28 204 L32 258" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/>
            <path d="M132 204 L128 258" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/>
            <path d="M32 262 L112 242" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <path d="M32 262 L112 242" stroke="rgba(0,0,0,.12)" stroke-width="22" stroke-linecap="round" fill="none"/>
            <circle cx="116" cy="240" r="12" fill="${sk}"/><circle cx="116" cy="240" r="12" fill="rgba(0,0,0,.12)"/>
            <path d="M128 262 L48 244" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <circle cx="44" cy="242" r="12" fill="${sk}"/>
          </g>
          <g class="outP" opacity="0">
            <path d="M132 204 L182 224" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/>
            <path d="M182 224 L238 214" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <rect x="231" y="168" width="28" height="50" rx="6" fill="#141414"/>
            <rect class="outGlow" x="234" y="172" width="22" height="42" rx="4" fill="#3a3a3a"/>
            <circle cx="244" cy="214" r="13" fill="${sk}"/>
          </g>
          <g class="thumbP" opacity="0">
            <path d="M132 204 L160 252" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/>
            <path d="M160 252 L166 196" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <rect x="158" y="160" width="13" height="30" rx="6.5" fill="${sk}"/>
            <circle cx="166" cy="192" r="15" fill="${sk}"/>
          </g>
          <g class="cardP" opacity="0">
            <path d="M27 204 L38 262" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/>
            <path d="M38 262 L62 222" stroke="${sk}" stroke-width="22" stroke-linecap="round" fill="none"/>
            <g transform="rotate(-10 70 206)"><rect x="46" y="188" width="56" height="34" rx="4" fill="#FFFFFF"/><rect x="46" y="188" width="56" height="9" rx="3" fill="#1E5A3C"/><rect x="52" y="203" width="30" height="4" rx="2" fill="#9aa3a8"/><rect x="52" y="211" width="22" height="4" rx="2" fill="#9aa3a8"/></g>
            <circle cx="62" cy="220" r="12" fill="${sk}"/>
          </g>`;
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
    return box("ground", -3000, 1236, 7200, 1430, svg(7200, 1430, "0 0 7200 1430", `
      <defs><linearGradient id="rd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3F4549"/><stop offset="1" stop-color="#33383B"/></linearGradient></defs>
      <rect width="7200" height="100" fill="#D9DDE0"/>${tiles}
      <rect y="94" width="7200" height="14" fill="#F6F7F7"/><rect y="108" width="7200" height="14" fill="#C2C8CC"/>
      <rect y="122" width="7200" height="300" fill="url(#rd)"/>${dashes}
      <rect y="422" width="7200" height="1008" fill="#2F3437"/><rect y="422" width="7200" height="6" fill="#262a2c"/>`), 4);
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
    html += box("prices", Z.station2 ? 252 : 187, 565, 212, 272, `<div class="board"><div class="bt">${P.title}</div><div class="bl"></div>${P.rows.map(([a, b]) => `<div class="br"><span>${a}</span><i></i><b>${b}</b></div>`).join("")}</div>`, 10);
    let ticks = "";
    for (let k = 0; k < 12; k++) ticks += `<rect x="-3" y="-74" width="6" height="${k % 3 ? 12 : 20}" rx="2" fill="#1d3b2e" transform="rotate(${k * 30})"/>`;
    const CK = Z.station2 ? { x: 148, y: 648, d: 170 } : { x: 587, y: 640, d: 200 };
    html += box("clock", CK.x - CK.d / 2, CK.y - CK.d / 2, CK.d, CK.d, svg(CK.d, CK.d, "-100 -100 200 200", `<circle r="98" fill="rgba(0,0,0,.08)" cx="5" cy="7"/><circle r="94" fill="#D9B45E"/><circle r="80" fill="#fff"/><circle r="94" fill="none" stroke="#B88E35" stroke-width="3"/>${ticks}
      <g id="hHour"><rect x="-5" y="-44" width="10" height="50" rx="5" fill="#1d3b2e"/></g><g id="hMin"><rect x="-4" y="-66" width="8" height="72" rx="4" fill="#1d3b2e"/></g><g id="hSec"><rect x="-1.6" y="-70" width="3.2" height="84" fill="#D9363E"/></g><circle r="7" fill="#1d3b2e"/>`), 10);
    const pend = (x) => box("", x - 60, 435, 120, 140, svg(120, 140, "0 0 120 140", `<rect x="58" y="0" width="4" height="80" fill="#6b6b6b"/><path d="M8 122 Q8 76 60 74 Q112 76 112 122Z" fill="#1F6B47"/><path d="M8 122 Q60 112 112 122" stroke="#D9B45E" stroke-width="5" fill="none"/><ellipse cx="60" cy="126" rx="26" ry="8" fill="#FFF3C4"/>`), 11, "pend")
      + box("", x - 150, 560, 300, 380, `<div style="width:100%;height:100%;background:linear-gradient(180deg,rgba(255,240,180,.38),rgba(255,240,180,0));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)"></div>`, 9, "pend")
    html += Z.station2 ? pend(972) : pend(470) + pend(972);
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
    // couch (drops in on line 4). station2: a 3-seat couch at the left wall (x 56…482), so Amel's station fits
    if (Z.station2) html += box("couch", 56, 958, 426, 270, svg(426, 270, "0 0 426 270", `<defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#36A06A"/><stop offset="1" stop-color="#26805A"/></linearGradient></defs>
      <rect x="36" y="0" width="354" height="150" rx="34" fill="url(#cg)"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="${84 + (k % 4) * 86}" cy="${44 + Math.floor(k / 4) * 52}" r="4" fill="#1d6b47"/>`).join("")}
      <path d="M84 44 L170 96 M170 44 L84 96 M256 44 L342 96 M342 44 L256 96" stroke="#2c8f5d" stroke-width="3"/>
      <rect x="50" y="128" width="326" height="72" rx="18" fill="#2E9563"/>
      <rect x="0" y="80" width="72" height="158" rx="34" fill="#2A8A5B"/><rect x="354" y="80" width="72" height="158" rx="34" fill="#2A8A5B"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="13" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/><circle cx="413" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/>`).join("")}
      <rect x="36" y="196" width="354" height="42" fill="#24764F"/><rect x="36" y="238" width="16" height="30" fill="#6B4527"/><rect x="374" y="238" width="16" height="30" fill="#6B4527"/>`), 12);
    else html += box("couch", 245, 958, 520, 270, svg(520, 270, "0 0 520 270", `<defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#36A06A"/><stop offset="1" stop-color="#26805A"/></linearGradient></defs>
      <rect x="40" y="0" width="440" height="150" rx="34" fill="url(#cg)"/>
      ${Array.from({ length: 12 }, (_, k) => `<circle cx="${82 + (k % 6) * 72}" cy="${44 + Math.floor(k / 6) * 52}" r="4" fill="#1d6b47"/>`).join("")}
      <path d="M82 44 L154 96 M154 44 L82 96 M226 44 L298 96 M298 44 L226 96 M370 44 L442 96 M442 44 L370 96" stroke="#2c8f5d" stroke-width="3"/>
      <rect x="54" y="128" width="412" height="72" rx="18" fill="#2E9563"/>
      <rect x="0" y="80" width="78" height="158" rx="36" fill="#2A8A5B"/><rect x="442" y="80" width="78" height="158" rx="36" fill="#2A8A5B"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="14" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/><circle cx="506" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/>`).join("")}
      <rect x="40" y="196" width="440" height="42" fill="#24764F"/><rect x="40" y="238" width="16" height="30" fill="#6B4527"/><rect x="464" y="238" width="16" height="30" fill="#6B4527"/>`), 12);
    // the barber's phone on a small stand on the counter (telefon-zvoni): screen glow + waves + a push light from lib/film.js
    if (Z.counterPhone) html += box("cphone", 1150, 860, 110, 140, svg(110, 140, "0 0 110 140", `
      <g id="cpWaves" opacity="0" fill="none" stroke="#2E9E5C" stroke-width="5" stroke-linecap="round">
        <path class="w1" d="M24 42 Q14 62 24 82"/><path class="w1" d="M86 42 Q96 62 86 82"/>
        <path class="w2" d="M12 32 Q-2 62 12 92"/><path class="w2" d="M98 32 Q112 62 98 92"/></g>
      <path d="M38 132 L72 132 L66 118 L44 118Z" fill="#8E979D"/>
      <g id="cpBody"><rect x="36" y="44" width="38" height="78" rx="8" fill="#141414"/>
        <rect x="39" y="49" width="32" height="68" rx="5" fill="#3a3a3a"/>
        <g id="cpGlow" opacity="0"><rect x="39" y="49" width="32" height="68" rx="5" fill="#1d2433"/><rect x="42" y="58" width="26" height="12" rx="3" fill="#F2EFE6" opacity=".85"/><rect x="42" y="74" width="26" height="12" rx="3" fill="#F2EFE6" opacity=".85"/><rect x="42" y="90" width="26" height="12" rx="3" fill="#F2EFE6" opacity=".85"/></g></g>`), 12);
    if (Z.station2) html += station2();
    return html;
  }

  /* cekam-tebe: Amel's station, the same flat language as Kenan's (solid fills, one soft shade, no outlines): his own pendant
     lamp, a smaller gold arched mirror with bulbs (Kenan's 320-wide mirror starts at x 817, so this one is 262 wide), a
     bottle shelf, and the green chair as back + front halves (a client sits between them, z 14 / 18). Chair centre x 670,
     Amel stands at x 555 (left of his chair, like Kenan at 862 / 977). Everything starts hidden; lib/film.js pops it in on
     "Amela" with the measured opening curves. The training head (#manq) sits in the chair on a clamp pole. */
  const ST2 = { chairX: 670, amelX: 555 };
  function station2() {
    const X = ST2.chairX;
    let html = box("", X - 60, 435, 120, 140, svg(120, 140, "0 0 120 140", `<rect x="58" y="0" width="4" height="80" fill="#6b6b6b"/><path d="M8 122 Q8 76 60 74 Q112 76 112 122Z" fill="#1F6B47"/><path d="M8 122 Q60 112 112 122" stroke="#D9B45E" stroke-width="5" fill="none"/><ellipse cx="60" cy="126" rx="26" ry="8" fill="#FFF3C4"/>`), 11, "pend2 pend2L")
      + box("", X - 150, 560, 300, 380, `<div style="width:100%;height:100%;background:linear-gradient(180deg,rgba(255,240,180,.38),rgba(255,240,180,0));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)"></div>`, 9, "pend2 pend2C");
    let mb = "";
    for (let k = 0; k < 13; k++) { const a = Math.PI * (k / 12); mb += `<circle cx="${160 - Math.cos(a) * 150}" cy="${160 - Math.sin(a) * 150}" r="6" fill="#FFF6D2"/>`; }
    html += box("mirror2", X - 131, 664, 262, 336, svg(262, 336, "0 0 320 410", `<defs><linearGradient id="gl2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#E4F1F4"/><stop offset="1" stop-color="#B9D6DD"/></linearGradient></defs>
      <path d="M10 410 L10 160 A150 150 0 0 1 310 160 L310 410Z" fill="#D9B45E"/><path d="M28 410 L28 160 A132 132 0 0 1 292 160 L292 410Z" fill="url(#gl2)"/>
      <path d="M80 120 L150 60 M70 170 L190 66" stroke="#fff" stroke-width="12" opacity=".55" stroke-linecap="round"/>${mb}`), 10);
    html += box("counter2", X - 126, 962, 252, 56, svg(252, 56, "0 0 252 56", `<rect x="14" y="4" width="14" height="28" rx="3" fill="#E7845A"/><rect x="214" y="0" width="14" height="32" rx="3" fill="#4A8BD6"/><rect x="232" y="10" width="12" height="22" rx="3" fill="#E2B550"/><rect y="30" width="252" height="14" rx="3" fill="#F5F5F0"/><rect y="42" width="252" height="6" fill="rgba(0,0,0,.08)"/>`), 11);
    html += box("chairBack2", X - 90, 740, 180, 380, svg(180, 380, "0 0 180 380", `<rect x="84" y="40" width="12" height="40" fill="#B9C1C6"/><rect x="50" y="0" width="80" height="44" rx="22" fill="#1E5A3C"/>
      <path d="M30 96 Q30 70 60 70 L120 70 Q150 70 150 96 L156 330 L24 330Z" fill="#1E5A3C"/><path d="M56 82 V320 M90 82 V320 M124 82 V320" stroke="#174A31" stroke-width="5"/>`), 14);
    html += box("chairFront2", X - 110, 940, 220, 290, svg(220, 290, "0 0 220 290", `<rect x="0" y="20" width="44" height="18" rx="9" fill="#1E5A3C"/><rect x="176" y="20" width="44" height="18" rx="9" fill="#1E5A3C"/>
      <rect x="10" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/><rect x="188" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/>
      <rect x="22" y="150" width="176" height="34" rx="12" fill="#1E5A3C"/><rect x="96" y="184" width="28" height="62" fill="#C8CFD3"/><rect x="102" y="184" width="8" height="62" fill="#E6EBEE"/>
      <path d="M180 220 L226 236" stroke="#C8CFD3" stroke-width="9" stroke-linecap="round"/><ellipse cx="110" cy="270" rx="96" ry="18" fill="#D2D8DB"/><ellipse cx="110" cy="264" rx="96" ry="16" fill="#E9EDEF"/>`), 18);
    // the training head (mannequin) on a barber's tripod stand in front of the chair, seated-client head height (head centre
    // world ≈ (670, 910)). r2 (owner: "a bodiless head floating in the chair reads like a cut-off head"): a visible short neck,
    // a clamp collar with a knob, the grey pole and a tripod on the floor (z 19, in front of the chair front), and a paler,
    // greyer skin than the people. Two hair layers: .mqA = grown-out mop (before), .mqB = the fresh fade (after).
    const MQ = { skin: "#E3D6CC", neck: "#D7C8BC", line: "#A8978B", pole: "#9AA3A8", dark: "#6E777D", foot: "#5E676D" };
    html += `<div class="wo" id="manq" style="left:${X - 80}px;top:${FEET - 432 + 6}px;width:160px;height:440px;z-index:19">${svg(160, 440, "0 0 160 440", `
      <defs><linearGradient id="mqF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a1d15"/><stop offset=".55" stroke-opacity="1" stop-color="#2a1d15"/><stop offset=".78" stop-color="#2a1d15" stop-opacity=".45"/><stop offset="1" stop-color="#2a1d15" stop-opacity="0"/></linearGradient></defs>
      <ellipse cx="80" cy="424" rx="64" ry="7" fill="rgba(0,0,0,.14)"/>
      <g fill="none" stroke="${MQ.pole}" stroke-width="9" stroke-linecap="round"><path d="M80 352 L26 418"/><path d="M80 352 L134 418"/></g>
      <path d="M80 352 L80 410" stroke="${MQ.dark}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="25" cy="420" rx="11" ry="5" fill="${MQ.foot}"/><ellipse cx="135" cy="420" rx="11" ry="5" fill="${MQ.foot}"/><ellipse cx="80" cy="412" rx="9" ry="4" fill="${MQ.foot}"/>
      <rect x="75" y="196" width="10" height="160" fill="${MQ.pole}"/><rect x="81" y="196" width="4" height="160" fill="${MQ.dark}" opacity=".35"/>
      <rect x="66" y="344" width="28" height="16" rx="5" fill="${MQ.dark}"/>
      <rect x="70" y="262" width="20" height="10" rx="3" fill="${MQ.dark}"/><rect x="88" y="264" width="16" height="6" rx="3" fill="${MQ.foot}"/>
      <path d="M64 146 L96 146 L99 188 L61 188Z" fill="${MQ.neck}"/>
      <rect x="58" y="184" width="44" height="16" rx="6" fill="${MQ.dark}"/><rect x="100" y="187" width="16" height="10" rx="3" fill="${MQ.foot}"/>
      <circle cx="80" cy="108" r="54" fill="${MQ.skin}"/>
      <path d="M108 62 Q134 84 132 118 Q126 146 102 158 Q122 126 108 62Z" fill="rgba(0,0,0,.06)"/>
      <circle cx="28" cy="112" r="10" fill="${MQ.skin}"/><circle cx="132" cy="112" r="10" fill="${MQ.skin}"/>
      <g fill="none" stroke="${MQ.line}" stroke-width="3.5" stroke-linecap="round"><path d="M56 112 Q64 118 72 112"/><path d="M88 112 Q96 118 104 112"/><path d="M72 140 Q80 144 88 140"/></g>
      <path d="M78 116 Q80 126 84 120" fill="none" stroke="rgba(0,0,0,.14)" stroke-width="3" stroke-linecap="round"/>
      <g class="mqA"><path d="M24 112 Q14 54 52 44 Q60 26 84 34 Q104 22 118 40 Q146 52 136 112 Q132 86 118 76 Q122 92 108 84 Q96 72 86 86 Q78 70 64 82 Q58 70 46 80 Q36 86 34 100 Q28 98 24 112Z" fill="#4A3324"/>
        <path d="M40 60 Q32 40 46 30 M96 30 Q110 16 122 30 M70 34 Q74 18 88 22" stroke="#4A3324" stroke-width="9" stroke-linecap="round" fill="none"/></g>
      <g class="mqB" opacity="0"><path d="M27 116 Q24 52 80 50 Q136 52 133 116 L127 116 Q124 74 80 70 Q36 74 33 116Z" fill="url(#mqF)"/>
        <path d="M34 78 Q40 52 80 50 Q120 52 126 78 Q110 64 80 64 Q50 64 34 78Z" fill="#2a1d15"/><path d="M52 58 Q78 46 112 58" stroke="#3b2a1d" stroke-width="6" stroke-linecap="round" fill="none"/></g>`, 'overflow="visible"')}</div>`;
    return html;
  }

  /* cekam-tebe small props (world space, built by lib/film.js where it needs them) */
  // a square "photo" tile for the profile grid (no app logo): white border, an illustration of a fade
  const TILE_BG = ["#CFE3EA", "#EADBC2", "#D6E8D0"];
  function tile(id, k, x, y, d) {
    const head = (bg, skin, hair) => `<rect width="100" height="100" fill="${bg}"/><path d="M14 100 Q16 76 50 74 Q84 76 86 100Z" fill="${hair === 2 ? "#1E6B47" : "#F4F4F0"}"/>
      <rect x="43" y="58" width="14" height="18" fill="${skin}"/><circle cx="50" cy="44" r="23" fill="${skin}"/>
      <path d="M27 46 Q26 20 50 19 Q74 20 73 46 Q69 33 50 31 Q31 33 27 46Z" fill="#2a1d15"/><path d="M27 46 Q27 36 31 32 L31 52Z M73 46 Q73 36 69 32 L69 52Z" fill="#2a1d15" opacity=".35"/>`;
    const art = k === 1
      ? head(TILE_BG[1], "#E4AE84", 2) + `<g fill="none" stroke="#1b1b1b" stroke-width="2.6" stroke-linecap="round"><path d="M40 45 Q44 41 48 45 M52 45 Q56 41 60 45"/><path d="M42 53 Q50 60 58 53"/></g><rect x="74" y="58" width="8" height="18" rx="4" fill="#E4AE84"/><circle cx="78" cy="78" r="9" fill="#E4AE84"/>`
      : head(TILE_BG[k], k ? "#C98B62" : "#EED6BF", 0).replace('<path d="M14 100', k ? '<path d="M14 100' : '<path opacity="0" d="M14 100') + (k ? "" : `<rect x="46" y="66" width="8" height="34" fill="#9AA3A8"/>`);
    return `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;z-index:34">${svg(d, d, "-6 -6 112 112", `<rect x="-6" y="-6" width="112" height="112" rx="8" fill="#fff"/><clipPath id="tc${k}"><rect width="100" height="100" rx="4"/></clipPath><g clip-path="url(#tc${k})">${art}</g>`, 'style="filter:drop-shadow(0 5px 0 rgba(0,0,0,.12))"')}</div>`;
  }
  // z: r2 puts the floating hearts just under their client (they rise out from behind his head, never across his face)
  const heart = (id, x, y, s = 40, z = 33) => `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;z-index:${z}">${svg(s, s, "0 0 24 24", `<path d="M12 21 C5 15.5 2 12.2 2 8.4 C2 5.4 4.3 3 7.2 3 C9.2 3 10.9 4.1 12 5.8 C13.1 4.1 14.8 3 16.8 3 C19.7 3 22 5.4 22 8.4 C22 12.2 19 15.5 12 21Z" fill="#E5484D"/>`)}</div>`;
  // a small message bubble (three dots) that flies to Kenan's phone
  const msg = (id, x, y) => `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 40}px;top:${y - 28}px;width:80px;height:56px;z-index:33">${svg(80, 56, "0 0 80 56", `<path d="M10 2 H70 Q78 2 78 10 V34 Q78 42 70 42 H30 L16 54 L18 42 H10 Q2 42 2 34 V10 Q2 2 10 2Z" fill="#fff"/><circle cx="24" cy="22" r="5" fill="#9aa3a8"/><circle cx="40" cy="22" r="5" fill="#9aa3a8"/><circle cx="56" cy="22" r="5" fill="#9aa3a8"/>`, 'style="filter:drop-shadow(0 4px 0 rgba(0,0,0,.12))"')}</div>`;
  // Amel's business card (flies from Kenan's hand to each client)
  const card = (id, x, y) => `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 36}px;top:${y - 22}px;width:72px;height:44px;z-index:33">${svg(72, 44, "0 0 72 44", `<rect width="72" height="44" rx="5" fill="#fff"/><rect width="72" height="11" rx="4" fill="#1E5A3C"/><rect x="0" y="7" width="72" height="4" fill="#1E5A3C"/><rect x="8" y="18" width="34" height="5" rx="2.5" fill="#2a2a2a"/><rect x="8" y="28" width="26" height="4" rx="2" fill="#9aa3a8"/><path d="M52 24 q3 -3 6 0 l-1 3 q2 4 5 5 l3 -1 q3 3 0 6 q-12 -1 -13 -13Z" fill="#2E9E5C"/>`, 'style="filter:drop-shadow(0 3px 0 rgba(0,0,0,.12))"')}</div>`;
  // ring waves around a ringing phone (world space)
  const rings = (id, x, y) => `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 60}px;top:${y - 50}px;width:120px;height:100px;z-index:33">${svg(120, 100, "0 0 120 100", `<g fill="none" stroke="#2E9E5C" stroke-width="6" stroke-linecap="round"><path class="w1" d="M34 30 Q24 50 34 70"/><path class="w1" d="M86 30 Q96 50 86 70"/><path class="w2" d="M20 18 Q4 50 20 82"/><path class="w2" d="M100 18 Q116 50 100 82"/></g>`)}</div>`;
  // the cape Amel holds out, ready (r2, owner: the old one "reads as a strange white cone" standing on the floor): a cloth held
  // open in both hands, arms out to the sides at chest height, so it is wider than he is and plainly held, hanging in front of
  // him to knee height (v5 cape colours: #F7F7F3, two soft folds #ECECE5, the rolled top edge #E8E8E0, no outline). Same
  // 160 × 440 box as a person (lib/film.js puts it at his x and hides his own arms while it shows). One pose = { e: left elbow,
  // h: left hand, sag: the top edge's dip, hem: hem y, f: hem flare }, mirrored about x 80; capeShape(pose) gives every
  // path/line, so lib/film.js can bake any pose → pose move frame by frame (hands and cloth always together).
  const CAPE_UP = { e: [2, 234], h: [-6, 198], sag: 6, hem: 362, f: 10 };
  function capeShape(p) {
    const r = (v) => Math.round(v * 10) / 10, m = (x) => 160 - x;
    const L = { x: p.h[0], y: p.h[1] }, R = { x: m(p.h[0]), y: p.h[1] }, cy = L.y + 2 * p.sag, hem = p.hem, f = p.f;
    const top = (u) => ({ x: (1 - u) * (1 - u) * L.x + 2 * u * (1 - u) * 80 + u * u * R.x, y: (1 - u) * (1 - u) * L.y + 2 * u * (1 - u) * cy + u * u * R.y });
    const main = `M${r(L.x)} ${r(L.y)} Q80 ${r(cy)} ${r(R.x)} ${r(R.y)} L${r(R.x + f)} ${r(hem)} Q${r((R.x + 80) / 2)} ${r(hem + 8)} 80 ${r(hem + 2)} Q${r((L.x + 80) / 2)} ${r(hem + 8)} ${r(L.x - f)} ${r(hem)}Z`;
    const a = top(0.3), ya = a.y + 8, mid = (ya + hem) / 2, g = f * 0.8; // a soft fold a third of the way in (and its mirror)
    const pts = [[a.x - 4, ya], [a.x - 6 - g * 0.4, mid], [a.x - 4 - g, hem + 4], [a.x + 8 - g, hem + 5], [a.x + 5 - g * 0.4, mid], [a.x + 4, ya]];
    const fold = (P) => `M${r(P[0][0])} ${r(P[0][1])} Q${r(P[1][0])} ${r(P[1][1])} ${r(P[2][0])} ${r(P[2][1])} L${r(P[3][0])} ${r(P[3][1])} Q${r(P[4][0])} ${r(P[4][1])} ${r(P[5][0])} ${r(P[5][1])}Z`;
    return {
      main, f1: fold(pts), f2: fold(pts.map(([x, y]) => [m(x), y])), band: `M${r(L.x)} ${r(L.y)} Q80 ${r(cy)} ${r(R.x)} ${r(R.y)}`,
      sL: { x2: p.e[0], y2: p.e[1] }, sR: { x2: m(p.e[0]), y2: p.e[1] },
      fL: { x1: p.e[0], y1: p.e[1], x2: p.h[0], y2: p.h[1] }, fR: { x1: m(p.e[0]), y1: p.e[1], x2: m(p.h[0]), y2: p.h[1] },
      hL: { cx: p.h[0], cy: p.h[1] }, hR: { cx: m(p.h[0]), cy: p.h[1] },
    };
  }
  const capeHold = (id, sh, sk) => {
    const S = capeShape(CAPE_UP), A = (o) => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(" ");
    return `<div class="wo" id="${id}" data-layout-allow-overlap style="left:0;top:${FEET - 432}px;width:160px;height:440px;z-index:20">${svg(160, 440, "0 0 160 440", `
    <g class="chArm"><line class="chSL" x1="27" y1="202" ${A(S.sL)} stroke="${sh}" stroke-width="26" stroke-linecap="round"/><line class="chSR" x1="133" y1="202" ${A(S.sR)} stroke="${sh}" stroke-width="26" stroke-linecap="round"/>
      <line class="chFL" ${A(S.fL)} stroke="${sk}" stroke-width="22" stroke-linecap="round"/><line class="chFR" ${A(S.fR)} stroke="${sk}" stroke-width="22" stroke-linecap="round"/></g>
    <g class="chC"><path class="chM" d="${S.main}" fill="#F7F7F3"/><path class="chF1" d="${S.f1}" fill="#ECECE5"/><path class="chF2" d="${S.f2}" fill="#ECECE5"/>
      <path class="chB" d="${S.band}" fill="none" stroke="#E8E8E0" stroke-width="12" stroke-linecap="round"/></g>
    <g class="chArm"><circle class="chHL" ${A(S.hL)} r="13" fill="${sk}"/><circle class="chHR" ${A(S.hR)} r="13" fill="${sk}"/></g>`, 'overflow="visible"')}</div>`;
  };

  function house() {
    const X = -1430, W = 1035;
    let scales = "";
    for (let r = 0; r < 6; r++) scales += `<path d="M0 ${70 + r * 40} ${Array.from({ length: 30 }, (_, k) => `q 20 14 40 0`).join(" ")}" fill="none" stroke="#B6463B" stroke-width="3"/>`;
    const roof = svg(W + 140, 340, `0 0 ${W + 140} 340`, `<rect x="${W - 140}" y="0" width="70" height="140" fill="#B84A3E"/><rect x="${W - 150}" y="-6" width="90" height="22" fill="#A23F34"/>
      <path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300 L${W + 120} 316 L20 316Z" fill="#D25A4B"/><clipPath id="rc"><path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300Z"/></clipPath><g clip-path="url(#rc)">${scales}</g>
      <path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300" fill="none" stroke="#A83E33" stroke-width="12" stroke-linejoin="round"/><rect x="10" y="300" width="${W + 120}" height="18" fill="#9E3A30"/>`);
    let html = box("roof", X - 70, 330, W + 140, 340, roof, 7);
    html += box("houseWall", X, 645, W, 590, svg(W, 590, `0 0 ${W} 590`, `<rect width="${W}" height="590" fill="#F7E8C8"/><rect y="0" width="${W}" height="20" fill="rgba(0,0,0,.06)"/><rect y="400" width="${W}" height="185" fill="#EED9B2"/><rect y="398" width="${W}" height="6" fill="#E2C898"/><rect y="560" width="${W}" height="30" fill="#E9D2A6"/>`), 6);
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

  function build(host) {
    let html = `<div class="wo" id="sky" style="left:-4000px;top:-2600px;width:9000px;height:3900px;z-index:0"></div>`;
    html += cloud(-300, -760, 0.9) + cloud(780, -1180, 1.1) + cloud(1450, -640, 1.0) + cloud(-900, -1300, 0.8) + cloud(300, -420, 0.7) + cloud(1900, -1150, 0.9);
    html += building(-520, -60, 480, 1300) + building(1380, -20, 420, 1260) + building(-1900, 120, 420, 1120);
    html += streetAndGround();
    html += palm(-305, 560) + palm(1507, 560) + lamp(1640) + bush(-40, 1, 40) + bush(1400, 1, 40) + bush(1760, 0.9, 40);
    html += house() + shop() + (Z.notebook ? notebook() : ""); // the notebook only if config.notebook is set
    host.innerHTML = html;
  }

  window.World = { build, person, cape, FEET, SKIN, NB, ST2, tile, heart, msg, card, rings, capeHold, capeShape, CAPE_UP };
})();
