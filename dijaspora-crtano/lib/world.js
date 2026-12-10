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
  const box = (id, x, y, w, h, html, z = 1, cls = "") => `<div ${id ? `id="${id}"` : ""} ${["prices", "kasa"].includes(id) ? "data-layout-ignore" : ""} class="wo ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`;

  /* ---------------- people ---------------- */
  const HAIR = {
    curly: (c) => `<g fill="${c}"><circle cx="40" cy="70" r="24"/><circle cx="64" cy="54" r="26"/><circle cx="94" cy="52" r="26"/><circle cx="120" cy="68" r="24"/><circle cx="80" cy="60" r="28"/><circle cx="30" cy="92" r="14"/><circle cx="130" cy="92" r="14"/></g>`,
    short: (c) => `<path d="M22 104 Q20 46 80 44 Q140 46 138 104 Q132 78 112 72 Q84 82 46 72 Q28 80 22 104Z" fill="${c}"/>`,
    side: (c) => `<path d="M21 108 Q16 44 82 42 Q142 44 139 104 Q136 84 126 76 Q102 66 70 76 Q60 62 46 70 Q28 80 21 108Z" fill="${c}"/><path d="M70 76 Q84 58 112 60" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`,
    fade: (c) => `<path d="M24 96 Q24 50 80 48 Q136 50 136 96 Q128 70 80 66 Q32 70 24 96Z" fill="${c}" opacity=".9"/>`,
    buzz: (c) => `<path d="M22 100 Q22 46 80 45 Q138 46 138 100 Q130 66 80 63 Q30 66 22 100Z" fill="${c}"/>`,
    bald: (c) => `<path d="M24 108 Q20 80 34 66 Q28 92 30 112Z M136 108 Q140 80 126 66 Q132 92 130 112Z" fill="${c}"/>`,
    /* dijaspora-crtano: the caveman mop (last winter: no haircut for months), the fresh fade with neat curls on top,
       Mama's headscarf (face open, a soft drape to the shoulders) */
    wild: (c) => `<g fill="${c}">${[[18,96,22],[10,128,18],[24,58,26],[50,30,30],[86,20,32],[122,32,30],[146,62,26],[152,98,22],[150,132,18],[64,46,26],[104,44,26],[84,40,24],[30,80,20],[134,82,20]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}<path d="M40 8 L52 30 L60 2 L72 24 L86 -6 L96 22 L114 0 L116 26 L138 8 L130 34Z"/><path d="M4 70 L22 76 L0 92 L20 98Z M156 70 L138 76 L162 92 L140 98Z"/></g><path d="M44 74 Q60 60 80 70 Q100 58 118 74" stroke="rgba(0,0,0,.18)" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    fresh: (c) => `<path d="M24 100 Q24 52 80 48 Q136 52 136 100 Q128 74 80 70 Q32 74 24 100Z" fill="${c}" opacity=".55"/><g fill="${c}">${[[46,60,15],[64,50,16],[82,46,17],[100,50,16],[116,60,14],[56,62,12],[92,60,13],[76,58,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
    scarf: (c) => `<path fill-rule="evenodd" d="M80 30 Q146 30 150 108 Q152 160 132 196 Q80 214 28 196 Q8 160 10 108 Q14 30 80 30Z M80 64 Q126 64 128 112 Q128 160 80 166 Q32 160 32 112 Q34 64 80 64Z" fill="${c}"/><path d="M36 74 Q80 52 124 74" stroke="rgba(255,255,255,.22)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M124 150 Q140 176 132 196 Q118 184 112 166Z" fill="rgba(0,0,0,.12)"/>${[[46,46],[80,40],[114,46],[24,120],[136,120],[30,170],[130,170]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="rgba(255,255,255,.55)"/>`).join("")}`,
  };
  /* jedanaest-mirzi r3 (owner: no jerseys; "more details into everything"): every client has his own everyday top
     (look.top), drawn over the same torso shape so nothing clips: tee (crew neck, chest pocket, sleeve hems), polo (collar,
     placket, two buttons), hoodie (hood round the neck, drawstrings, kangaroo pocket, ribbed cuffs), stripe (breton stripes,
     boat neck), flannel (check pattern, collar, buttons). look.acc2 = the detail colour. */
  const TORSO = "M30 218 Q30 188 60 186 L100 186 Q130 188 130 218 L128 306 L32 306Z";
  const dark = "rgba(0,0,0,.16)", lite = "rgba(255,255,255,.28)";
  const TOP = {
    tee: (id, L) => `<path d="M62 186 Q80 200 98 186" fill="none" stroke="${L.acc2 || dark}" stroke-width="7" stroke-linecap="round"/>
          <rect x="94" y="222" width="22" height="20" rx="3" fill="none" stroke="${dark}" stroke-width="3"/><path d="M94 228 H116" stroke="${dark}" stroke-width="2"/>`,
    polo: (id, L) => `<path d="M74 192 V232" stroke="${dark}" stroke-width="3"/><path d="M86 192 V232" stroke="${dark}" stroke-width="3"/>
          <circle cx="80" cy="208" r="3.2" fill="${L.acc2 || "#fff"}"/><circle cx="80" cy="224" r="3.2" fill="${L.acc2 || "#fff"}"/>
          <path d="M58 184 L80 190 L68 206Z" fill="${L.acc2 || "#fff"}"/><path d="M102 184 L80 190 L92 206Z" fill="${L.acc2 || "#fff"}"/>`,
    hoodie: (id, L) => `<path d="M50 192 Q50 174 80 176 Q110 174 110 192 Q104 200 80 200 Q56 200 50 192Z" fill="${L.acc2 || dark}"/>
          <path d="M70 198 L67 240 M90 198 L93 240" stroke="#F2F2EE" stroke-width="3.5" stroke-linecap="round"/><circle cx="67" cy="242" r="3.5" fill="#F2F2EE"/><circle cx="93" cy="242" r="3.5" fill="#F2F2EE"/>
          <path d="M48 288 L52 254 Q80 248 108 254 L112 288Z" fill="${dark}"/><path d="M52 254 Q80 248 108 254" fill="none" stroke="${lite}" stroke-width="2"/>`,
    stripe: (id, L) => `<defs><clipPath id="tc_${id}"><path d="${TORSO}"/></clipPath></defs>
          <g clip-path="url(#tc_${id})">${[204, 222, 240, 258, 276].map((y) => `<rect x="20" y="${y}" width="120" height="8" fill="${L.acc2}"/>`).join("")}</g>
          <path d="M58 187 Q80 194 102 187" fill="none" stroke="${L.acc2}" stroke-width="5" stroke-linecap="round"/>`,
    flannel: (id, L) => `<defs><clipPath id="tc_${id}"><path d="${TORSO}"/></clipPath></defs>
          <g clip-path="url(#tc_${id})" opacity=".55">${[40, 66, 92, 118].map((x) => `<rect x="${x}" y="180" width="10" height="130" fill="${L.acc2}"/>`).join("")}${[200, 226, 252, 278].map((y) => `<rect x="20" y="${y}" width="120" height="10" fill="${L.acc2}"/>`).join("")}</g>
          <path d="M80 196 V292" stroke="${dark}" stroke-width="3"/>${[212, 234, 256, 278].map((y) => `<circle cx="80" cy="${y}" r="3" fill="#F2EFE6"/>`).join("")}
          <path d="M60 184 L80 196 L66 210Z M100 184 L80 196 L94 210Z" fill="${L.sh2 || "#8E2F28"}"/>`,
  };
  TOP.puffer = (id, L) => `<defs><clipPath id="tc_${id}"><path d="${TORSO}"/></clipPath></defs><g clip-path="url(#tc_${id})">${[214, 240, 266, 292].map((y) => `<path d="M24 ${y} Q80 ${y + 7} 136 ${y}" stroke="rgba(0,0,0,.16)" stroke-width="3.5" fill="none"/>`).join("")}</g>
          <path d="M80 190 V306" stroke="rgba(0,0,0,.22)" stroke-width="3"/><path d="M54 178 Q80 190 106 178 L108 196 Q80 206 52 196Z" fill="${L.acc2 || L.shirt}"/><path d="M54 178 Q80 190 106 178" stroke="rgba(0,0,0,.14)" stroke-width="3" fill="none"/><rect x="77" y="200" width="6" height="12" rx="2" fill="#C9CED3"/>`;
  TOP.coat = (id, L) => `<path d="M60 186 L80 214 L100 186" fill="${L.acc2 || "#F2EFE6"}"/><path d="M58 186 L80 214 L70 236 L48 196Z M102 186 L80 214 L90 236 L112 196Z" fill="rgba(0,0,0,.14)"/><path d="M80 214 V306" stroke="rgba(0,0,0,.2)" stroke-width="3"/>${[236, 262, 288].map((y) => `<circle cx="88" cy="${y}" r="3.5" fill="rgba(0,0,0,.3)"/>`).join("")}<rect x="40" y="262" width="24" height="5" rx="2" fill="rgba(0,0,0,.18)"/><rect x="96" y="262" width="24" height="5" rx="2" fill="rgba(0,0,0,.18)"/>`;
  TOP.cardigan = (id, L) => `<path d="M64 186 L96 186 L92 306 L68 306Z" fill="${L.acc2 || "#F3ECDD"}"/><path d="M64 188 Q80 200 96 188" stroke="rgba(0,0,0,.1)" stroke-width="3" fill="none"/>${[214, 240, 266, 290].map((y) => `<circle cx="100" cy="${y}" r="3.5" fill="#E8D9B8"/>`).join("")}<path d="M64 186 L60 306 M96 186 L100 306" stroke="rgba(0,0,0,.18)" stroke-width="3"/>`;
  TOP.sweater = (id, L) => `<path d="M58 186 Q80 200 102 186 L102 194 Q80 208 58 194Z" fill="rgba(0,0,0,.16)"/>${[226, 236].map((y) => `<path d="M32 ${y} H128" stroke="${L.acc2 || "rgba(255,255,255,.35)"}" stroke-width="5"/>`).join("")}${[44, 62, 80, 98, 116].map((x) => `<path d="M${x - 6} 231 l6 -6 l6 6 l-6 6Z" fill="${L.acc2 || "rgba(255,255,255,.35)"}"/>`).join("")}<rect x="32" y="292" width="96" height="14" fill="rgba(0,0,0,.12)"/>`;
  const SLEEVE = {
    tee: (x) => `<rect x="${x}" y="236" width="26" height="6" rx="2" fill="${dark}"/>`,
    polo: (x) => `<rect x="${x}" y="236" width="26" height="5" rx="2" fill="${lite}"/>`,
    hoodie: (x) => `<rect x="${x + 1}" y="286" width="24" height="12" rx="5" fill="${dark}"/>`,
    stripe: (x, L) => [204, 222, 240, 258].map((y) => `<rect x="${x}" y="${y}" width="26" height="7" fill="${L.acc2}"/>`).join(""),
    puffer: (x) => [214, 240, 266].map((y) => `<path d="M${x} ${y} H${x + 26}" stroke="rgba(0,0,0,.16)" stroke-width="3.5"/>`).join("") + `<rect x="${x + 1}" y="286" width="24" height="12" rx="5" fill="rgba(0,0,0,.2)"/>`,
    coat: (x) => `<rect x="${x + 1}" y="282" width="24" height="14" rx="5" fill="rgba(0,0,0,.16)"/>`,
    cardigan: (x) => `<rect x="${x + 1}" y="284" width="24" height="12" rx="5" fill="rgba(0,0,0,.14)"/>`,
    sweater: (x) => `<rect x="${x + 1}" y="284" width="24" height="12" rx="5" fill="rgba(0,0,0,.14)"/>`,
    flannel: (x, L) => `<rect x="${x + 8}" y="190" width="8" height="104" fill="${L.acc2}" opacity=".5"/><rect x="${x}" y="226" width="26" height="8" fill="${L.acc2}" opacity=".5"/><rect x="${x + 1}" y="284" width="24" height="10" rx="4" fill="${dark}"/>`,
  };
  /* look: { shirt, skin, hair, hairC, beard, apron, pants, top, acc2, long } */
  function person(id, L) {
    const sk = L.skin || SKIN.a, sh = L.shirt, pants = L.pants || "#1F2B48", dk = "#1c1c1c";
    const shade = "rgba(0,0,0,.13)";
    const arm = (side) => {
      const x = side ? 122 : 14;
      // long sleeves (hoodie, flannel) run down to the wrist; short ones end at the elbow
      const long = ["hoodie", "flannel", "puffer", "coat", "cardigan", "sweater"].includes(L.top);
      return `<g class="arm${side ? "R" : "L"}" style="transform-origin:${side ? 132 : 28}px 198px">${long ? "" : `<rect x="${x + 2}" y="240" width="22" height="60" rx="11" fill="${sk}"/>`}<rect x="${x}" y="190" width="26" height="${long ? 108 : 60}" rx="12" fill="${sh}"/>${L.top ? SLEEVE[L.top](x, L) : ""}<circle cx="${x + 13}" cy="304" r="12" fill="${sk}"/>${L.clipper && side ? `<rect x="${x + 4}" y="296" width="18" height="40" rx="6" fill="#3d4146"/><rect x="${x + 6}" y="330" width="14" height="6" fill="#c9ced3"/>` : ""}</g>`;
    };
    const apron = L.apron ? `<path d="M40 206 L120 206 L124 318 L36 318Z" fill="${L.apron}"/><path d="M52 206 L56 186 M108 206 L104 186" stroke="${L.apron}" stroke-width="8"/>${L.apronLogo ? `<rect x="64" y="226" width="32" height="32" rx="8" fill="#141414"/><g transform="translate(66.5 229.5) scale(0.048)" fill="none" stroke="#F2EFE6" stroke-width="60" stroke-linecap="round" stroke-linejoin="round">${(window.ChairoCTA ? window.ChairoCTA.CHAIR : []).map((d) => `<path d="${d}" transform="translate(-232 -262)"/>`).join("")}</g>` : `<rect x="70" y="236" width="20" height="16" rx="3" fill="#E8C46A"/><path d="M76 244 l4 -4 l4 4" stroke="#1D3F6E" stroke-width="2.5" fill="none"/>`}` : "";
    const beard = L.beard ? `<path d="M24 104 Q24 172 80 176 Q136 172 136 104 Q128 128 112 136 Q96 128 80 130 Q64 128 48 136 Q32 128 24 104Z" fill="${L.beard}"/><path d="M58 138 Q80 128 102 138 Q96 146 80 142 Q64 146 58 138Z" fill="${L.beard}"/>` : "";
    return `<div class="person" id="${id}" style="width:160px;height:440px">
      <svg width="160" height="440" viewBox="0 0 160 440" overflow="visible">
        <ellipse cx="80" cy="432" rx="66" ry="9" fill="rgba(0,0,0,.18)"/>
        <g class="legs" style="transform-origin:80px 432px">
          <g class="legL" style="transform-origin:63px 300px"><rect x="50" y="298" width="27" height="122" rx="9" fill="${pants}"/><path d="M58 312 V414" stroke="rgba(255,255,255,.12)" stroke-width="2"/><ellipse cx="60" cy="424" rx="22" ry="10" fill="${L.shoe || dk}"/>${L.shoe ? `<path d="M39 428 H81" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` : ""}</g>
          <g class="legR" style="transform-origin:97px 300px"><rect x="83" y="298" width="27" height="122" rx="9" fill="${pants}"/><path d="M102 312 V414" stroke="rgba(255,255,255,.12)" stroke-width="2"/><ellipse cx="100" cy="424" rx="22" ry="10" fill="${L.shoe || dk}"/>${L.shoe ? `<path d="M79 428 H121" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` : ""}</g>
        </g>
        <g class="upper">
          <g class="armsDown">${arm(0)}${arm(1)}</g>
          <rect x="68" y="160" width="24" height="34" fill="${sk}"/>
          <path d="M30 218 Q30 188 60 186 L100 186 Q130 188 130 218 L128 306 L32 306Z" fill="${sh}"/>
          <path d="M112 188 Q130 192 130 218 L128 306 L108 306Z" fill="${shade}"/>
          ${L.top ? TOP[L.top](id, L) : `<path d="M66 186 L80 204 L94 186" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="4"/>
          <path d="M80 204 V250" stroke="rgba(0,0,0,.16)" stroke-width="3"/><circle cx="80" cy="218" r="3" fill="rgba(0,0,0,.22)"/><circle cx="80" cy="234" r="3" fill="rgba(0,0,0,.22)"/>`}
          ${apron}
          ${L.scarf ? `<path d="M50 186 Q80 204 110 186 L112 200 Q80 220 48 200Z" fill="${L.scarf}"/><path d="M60 202 L56 262 Q64 266 72 262 L74 206Z" fill="${L.scarf}"/><path d="M56 252 H72" stroke="rgba(0,0,0,.18)" stroke-width="3"/>` : ""}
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
            ${L.beanie ? `<path d="M22 92 Q20 34 80 32 Q140 34 138 92Z" fill="${L.beanie}"/><path d="M38 58 V88 M58 44 V88 M80 40 V88 M102 44 V88 M122 58 V88" stroke="rgba(0,0,0,.12)" stroke-width="4"/><rect x="18" y="80" width="124" height="20" rx="10" fill="${L.beanie}"/><rect x="18" y="80" width="124" height="20" rx="10" fill="rgba(255,255,255,.14)"/><circle cx="80" cy="26" r="14" fill="#F2EFE6"/>` : ""}
            ${beard}${L.mous ? `<path d="M56 130 Q68 120 80 126 Q92 120 104 130 Q92 138 80 132 Q68 138 56 130Z" fill="${L.mous}"/>` : ""}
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
            <g transform="rotate(-10 70 206)"><rect x="46" y="188" width="56" height="34" rx="4" fill="#FFFFFF"/><rect x="46" y="188" width="56" height="9" rx="3" fill="#1D3F6E"/><rect x="52" y="203" width="30" height="4" rx="2" fill="#9aa3a8"/><rect x="52" y="211" width="22" height="4" rx="2" fill="#9aa3a8"/></g>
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
  // r3: a blue day sky, so the clouds get a cool blue-grey underside
  const cloud = (x, y, s) => box("", x, y, 220 * s, 100 * s, svg(220 * s, 100 * s, "0 0 220 100", `<path d="M20 80 Q0 80 6 62 Q14 44 40 50 Q44 18 80 20 Q100 -4 132 14 Q160 6 168 36 Q200 34 206 58 Q214 80 190 80Z" fill="${Z.winter ? "#F3F5F7" : "#fff"}"/><path d="M20 80 Q60 92 190 80 Q200 86 186 90 L28 90 Q14 88 20 80Z" fill="${Z.winter ? "#CDD6DF" : "#D5E6F3"}"/><path d="M52 40 Q70 30 88 38" stroke="#EAF3FA" stroke-width="6" fill="none" stroke-linecap="round"/>`), 2, "cloud");
  /* r3 towers: brick-coloured blocks (stand apart from both the blue sky and the cream shop): framed windows with a sky
     reflection, a ledge every 4 floors, a parapet + a water tank / antenna / AC boxes on the roof, a darker shaded side. */
  const TW = [{ c: "#C7745A", s: "#A95D46", l: "#D98D74" }, { c: "#B98B6E", s: "#9C735A", l: "#CDA285" }, { c: "#9AA7B3", s: "#7F8C98", l: "#B3BEC8" }];
  const building = (x, y, w, h, v = 0, roof = 0) => {
    const T = TW[v];
    let win = "";
    for (let r = 0; r * 54 + 40 < h - 30; r++) {
      for (let k = 0; k * 46 + 30 < w - 40; k++) {
        const wx = 30 + k * 46, wy = 40 + r * 54, lit = (r * 7 + k * 3) % 11 === 0;
        win += `<rect x="${wx - 3}" y="${wy - 3}" width="30" height="36" fill="${T.l}"/><rect x="${wx}" y="${wy}" width="24" height="30" fill="${lit ? "#F7E7B5" : "#8FC3E4"}"/><path d="M${wx + 4} ${wy + 24} L${wx + 18} ${wy + 4}" stroke="#C9E5F6" stroke-width="3"/><rect x="${wx - 4}" y="${wy + 31}" width="32" height="5" fill="${T.s}"/>`;
      }
      if (r % 4 === 3) win += `<rect x="0" y="${40 + r * 54 + 42}" width="${w}" height="8" fill="${T.l}"/>`;
    }
    const top = roof === 1
      ? `<rect x="${w * 0.2}" y="-70" width="70" height="60" rx="6" fill="#8E979D"/><rect x="${w * 0.2 + 6}" y="-80" width="58" height="12" rx="4" fill="#6E777D"/><rect x="${w * 0.2 + 10}" y="-12" width="8" height="14" fill="#6E777D"/><rect x="${w * 0.2 + 52}" y="-12" width="8" height="14" fill="#6E777D"/>`
      : `<rect x="${w * 0.66}" y="-120" width="5" height="120" fill="#7F8C98"/><rect x="${w * 0.66 - 18}" y="-90" width="41" height="4" fill="#7F8C98"/><rect x="${w * 0.66 - 12}" y="-64" width="29" height="4" fill="#7F8C98"/><circle cx="${w * 0.66 + 2.5}" cy="-122" r="5" fill="#E5484D"/><rect x="${w * 0.2}" y="-34" width="60" height="34" rx="3" fill="#C8CFD3"/><circle cx="${w * 0.2 + 30}" cy="-17" r="11" fill="#9AA3A8"/>`;
    return box("", x, y - 130, w, h + 130, svg(w, h + 130, `0 -130 ${w} ${h + 130}`, `${top}<rect y="-14" width="${w}" height="16" fill="${T.s}"/>${Z.winter ? `<path d="M-4 -12 Q${w * 0.1} -30 ${w * 0.25} -20 Q${w * 0.45} -34 ${w * 0.6} -20 Q${w * 0.8} -32 ${w + 4} -14 L${w + 4} -8 L-4 -8Z" fill="#F7F9FB"/><rect x="${w * 0.2 - 2}" y="${roof === 1 ? -88 : -42}" width="${roof === 1 ? 74 : 64}" height="10" rx="5" fill="#F7F9FB"/>` : ""}<rect width="${w}" height="${h}" fill="${T.c}"/><rect x="${w - 30}" width="30" height="${h}" fill="${T.s}"/><rect width="${w}" height="10" fill="${T.l}"/>${win}`), 3);
  };
  const palm = (x, h) => box("", x - 140, FEET - h, 280, h, svg(280, h, `0 0 280 ${h}`, `
    <path d="M138 ${h} Q132 ${h * 0.6} 144 80" stroke="#8B5A33" stroke-width="18" fill="none" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M144 ${h * 0.0 + 80} q ${-120 + i * 34} ${-40 + Math.abs(3.5 - i) * 18} ${-128 + i * 36} ${30 + Math.abs(3.5 - i) * 22}" stroke="#2F9E44" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="6 3"/>`).join("")}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M144 80 q ${-120 + i * 34} ${-40 + Math.abs(3.5 - i) * 18} ${-128 + i * 36} ${30 + Math.abs(3.5 - i) * 22}" stroke="#55C266" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}`), 6);
  const fir = (x, h) => box("", x - 140, FEET - h, 280, h, svg(280, h, `0 0 280 ${h}`, `<rect x="128" y="${h - 70}" width="24" height="70" fill="#6B4527"/>
    ${[0, 1, 2, 3].map((k) => { const top = 20 + k * (h - 110) / 4.4, bot = top + (h - 110) / 2.6, half = 46 + k * 22; return `<path d="M140 ${top} L${140 + half} ${bot} L${140 - half} ${bot}Z" fill="${k % 2 ? "#2F6B4F" : "#3B7F5E"}"/><path d="M140 ${top} L${140 + half * 0.42} ${top + (bot - top) * 0.42} Q140 ${top + (bot - top) * 0.5} ${140 - half * 0.42} ${top + (bot - top) * 0.42}Z" fill="#F7F9FB"/><path d="M${140 - half} ${bot} Q${140 - half * 0.5} ${bot - 12} 140 ${bot - 4} Q${140 + half * 0.5} ${bot - 12} ${140 + half} ${bot}Z" fill="#F7F9FB"/>`; }).join("")}`), 6);
  const bush = (x, s = 1, z = 40) => box("", x - 60 * s, FEET - 70 * s, 120 * s, 76 * s, svg(120 * s, 76 * s, "0 0 120 76", `<circle cx="34" cy="46" r="30" fill="#2E9E4C"/><circle cx="70" cy="38" r="36" fill="#3DB65A"/><circle cx="96" cy="50" r="24" fill="#2E9E4C"/>${Z.winter ? `<path d="M8 40 Q14 14 40 18 Q52 2 76 4 Q104 6 108 30 Q118 32 116 44 Q100 34 86 38 Q72 24 56 34 Q40 26 26 38 Q14 34 8 40Z" fill="#F7F9FB"/>` : `<circle cx="58" cy="30" r="5" fill="#F2B84B"/><circle cx="86" cy="46" r="4" fill="#E86A6A"/>`}<rect y="70" width="120" height="6" fill="rgba(0,0,0,.08)"/>`), z);
  const lamp = (x) => box("", x - 40, FEET - 620, 120, 620, svg(120, 620, "0 0 120 620", `<rect x="34" y="20" width="10" height="600" fill="#8E979D"/><path d="M39 24 Q40 4 70 6 L96 6" stroke="#8E979D" stroke-width="8" fill="none"/><rect x="80" y="2" width="34" height="12" rx="4" fill="#5E676D"/>${Z.winter ? `<rect x="78" y="-4" width="38" height="8" rx="4" fill="#F7F9FB"/>` : ""}<rect x="26" y="600" width="26" height="20" fill="#6E777D"/>`), 6);

  /* r3 (owner: "I don't want the barbershop to be floating… I can see the sky… below"): the ground is one solid piece from
     the building line (y 1186, behind every facade's foot) down to y 6200, far past the widest shot, so no sky ever shows
     under the street. Top to bottom: a stone plinth strip, the far sidewalk (tiles, a drain grate, a manhole), curb, the
     road (dashes, a crosswalk right of the shop, a manhole, oil stains), the near curb, the near sidewalk with a planter
     line, then large paving slabs to the bottom. Same y for the old pieces (sidewalk at 1236, road 1358–1658). */
  function streetAndGround() {
    const X0 = -6000, WD = 14000, Y0 = 1186, H = 5014, o = 1236 - Y0;
    let tiles = "", dashes = "", near = "", slabs = "", cross = "", drains = "";
    const Wn = !!Z.winter;
    for (let x = 0; x < WD; x += 150) tiles += `<rect x="${x}" y="${o}" width="148" height="46" fill="${Wn ? "#F5F8FA" : "#EDEFF0"}"/><rect x="${x}" y="${o + 48}" width="148" height="44" fill="${Wn ? "#EDF2F6" : "#E7EAEC"}"/>`;
    for (let x = 0; x < WD; x += 230) dashes += `<rect x="${x}" y="${1495 - Y0}" width="128" height="14" rx="3" fill="#EDE5C6"/>`;
    for (let x = 0; x < WD; x += 180) near += `<rect x="${x}" y="${1686 - Y0}" width="178" height="60" fill="${Wn ? "#F3F7FA" : "#E4E7EA"}"/><rect x="${x}" y="${1748 - Y0}" width="178" height="58" fill="${Wn ? "#EAF0F4" : "#DDE1E4"}"/>`;
    for (let r = 0; r < 24; r++) slabs += `<rect x="0" y="${1880 - Y0 + r * 180}" width="${WD}" height="90" fill="${Wn ? "#E9F0F5" : "#79C267"}"/>`;
    if (Wn) for (let k = 0; k < 300; k++) { const fx = (k * 733) % WD, fy = 1900 - Y0 + ((k * 397) % 3800); slabs += `<ellipse cx="${fx}" cy="${fy}" rx="${60 + (k % 4) * 20}" ry="10" fill="#DCE6EE"/>`; }
    else for (let k = 0; k < 900; k++) { const fx = (k * 733) % WD, fy = 1900 - Y0 + ((k * 397) % 3800); slabs += k % 4 ? `<path d="M${fx} ${fy} l4 -12 l4 12" stroke="#5FA84F" stroke-width="3" fill="none"/>` : `<circle cx="${fx}" cy="${fy}" r="6" fill="${["#F7E27C", "#FFFFFF", "#F59AB0"][k % 3]}"/><circle cx="${fx}" cy="${fy}" r="2.5" fill="#E2A93B"/>`; }
    // r7 (owner: "at the bottom put on grass, I would put some bushes"): rounded bushes along the lawn, two rows, varied
    const lb = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="58" rx="92" ry="12" fill="rgba(0,0,0,.12)"/><circle cx="-46" cy="22" r="40" fill="#2E8F45"/><circle cx="44" cy="24" r="38" fill="#2E8F45"/><circle cx="0" cy="0" r="52" fill="#3BAA55"/>${Wn ? `<path d="M-84 14 Q-80 -22 -48 -20 Q-34 -54 0 -52 Q36 -54 46 -18 Q80 -20 82 18 Q66 2 44 8 Q24 -12 0 -4 Q-24 -14 -44 6 Q-66 -2 -84 14Z" fill="#F7F9FB"/>` : `<circle cx="-30" cy="-6" r="14" fill="#55C266" opacity=".7"/><circle cx="20" cy="30" r="5" fill="#E86A6A"/><circle cx="-14" cy="12" r="5" fill="#F2B84B"/><circle cx="40" cy="4" r="4.5" fill="#fff"/>`}</g>`;
    for (let k = 0; k < 40; k++) slabs += lb(k * 360 + (k % 3) * 40 + 80, 1950 - Y0 + (k % 2) * 30, 0.75 + (k % 4) * 0.12);
    for (let k = 0; k < 40; k++) slabs += lb(k * 360 + 260, 2210 - Y0 + (k % 3) * 20, 0.9 + (k % 3) * 0.15);
    for (let k = 0; k < 40; k++) slabs += lb(k * 360 + 140, 2480 - Y0, 1.1);
    slabs += `<rect x="0" y="${2300 - Y0}" width="${WD}" height="70" fill="${Wn ? "#D9E3EA" : "#E9DCC0"}"/><rect x="0" y="${2300 - Y0}" width="${WD}" height="6" fill="${Wn ? "#C9D5DE" : "#D7C6A2"}"/>`;
    // winter: snow banks along both curbs (round matte lumps), slush lines at the road edges
    let banks = "";
    if (Wn) for (let x = 0; x < WD; x += 90) banks += `<ellipse cx="${x + 45}" cy="${1336 - Y0}" rx="${52 + (x % 270 === 0 ? 14 : 0)}" ry="${14 + (x % 180 === 0 ? 5 : 0)}" fill="#F7F9FB"/><ellipse cx="${x + 20}" cy="${1666 - Y0}" rx="50" ry="12" fill="#F2F6F9"/><ellipse cx="${x + 60}" cy="${1244 - Y0}" rx="40" ry="8" fill="#F9FBFC"/>`;
    for (let k = 0; k < 9; k++) cross += `<rect x="${7950 + k * 52}" y="${1378 - Y0}" width="30" height="262" fill="#F1EFE6"/>`;
    for (const x of [6300, 7420, 8650]) drains += `<rect x="${x}" y="${1330 - Y0}" width="70" height="16" rx="3" fill="#5E676D"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${x + 6 + i * 13}" y="${1333 - Y0}" width="6" height="10" fill="#3B4145"/>`).join("")}`;
    return box("ground", X0, Y0, WD, H, svg(WD, H, `0 0 ${WD} ${H}`, `
      <defs><linearGradient id="rd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3F4549"/><stop offset="1" stop-color="#33383B"/></linearGradient></defs>
      <rect width="${WD}" height="${H}" fill="${Wn ? "#EEF3F7" : "#6DB85C"}"/>
      <rect width="${WD}" height="${o}" fill="#B9AFA4"/><rect width="${WD}" height="6" fill="#A39788"/><rect y="${o - 8}" width="${WD}" height="8" fill="#A39788"/>
      <rect y="${o}" width="${WD}" height="100" fill="#D9DDE0"/>${tiles}${drains}
      <ellipse cx="${6000 + 1980}" cy="${1290 - Y0}" rx="40" ry="12" fill="#9AA3A8"/><ellipse cx="${6000 + 1980}" cy="${1290 - Y0}" rx="30" ry="8" fill="none" stroke="#7F8C98" stroke-width="3"/>
      <rect y="${o + 94}" width="${WD}" height="14" fill="#F6F7F7"/><rect y="${o + 108}" width="${WD}" height="14" fill="#C2C8CC"/>
      <rect y="${o + 122}" width="${WD}" height="300" fill="url(#rd)"/>${dashes}${cross}
      <ellipse cx="${6000 + 420}" cy="${1600 - Y0}" rx="58" ry="16" fill="#2A2F32"/><ellipse cx="${6000 + 420}" cy="${1600 - Y0}" rx="46" ry="11" fill="none" stroke="#4A5155" stroke-width="3"/>
      <ellipse cx="${6000 - 640}" cy="${1430 - Y0}" rx="70" ry="10" fill="rgba(0,0,0,.14)"/><ellipse cx="${6000 + 1180}" cy="${1560 - Y0}" rx="50" ry="8" fill="rgba(0,0,0,.12)"/>
      ${banks}<rect y="${1366 - Y0}" width="${WD}" height="8" fill="rgba(200,210,218,.35)"/><rect y="${1640 - Y0}" width="${WD}" height="10" fill="rgba(200,210,218,.35)"/>
      <rect y="${1658 - Y0}" width="${WD}" height="14" fill="#9AA1A6"/><rect y="${1672 - Y0}" width="${WD}" height="14" fill="#F6F7F7"/>
      <rect y="${1686 - Y0}" width="${WD}" height="120" fill="#D2D7DA"/>${near}
      <rect y="${1806 - Y0}" width="${WD}" height="20" fill="#B7BEC3"/><rect y="${1826 - Y0}" width="${WD}" height="48" fill="${Wn ? "#F1F5F8" : "#5FAE52"}"/><rect y="${1826 - Y0}" width="${WD}" height="8" fill="${Wn ? "#DCE6EE" : "#4E9A43"}"/>
      ${Array.from({ length: 70 }, (_, k) => `<circle cx="${k * 200 + 60}" cy="${1834 - Y0}" r="${18 + (k % 3) * 5}" fill="${Wn ? (k % 2 ? "#E6EDF2" : "#F7F9FB") : k % 2 ? "#4FA246" : "#5DB453"}"/>`).join("")}
      <rect y="${1874 - Y0}" width="${WD}" height="6" fill="#A9B0B5"/>${slabs}`), 4);
  }

  /* r3 street furniture on the far sidewalk (feet on y 1290, in front of the plinth): a bench, a bin, a hydrant, a bike */
  function streetProps() {
    let h = "";
    h += box("", -235, 1196, 70, 100, svg(70, 100, "0 0 70 100", `<rect x="14" y="20" width="42" height="64" rx="8" fill="#D9363E"/><rect x="8" y="34" width="54" height="12" rx="6" fill="#B92C33"/><rect x="18" y="8" width="34" height="16" rx="8" fill="#B92C33"/><rect x="30" y="0" width="10" height="10" rx="3" fill="#8E979D"/><rect x="10" y="84" width="50" height="12" rx="3" fill="#8E979D"/><circle cx="35" cy="58" r="7" fill="#F2C94C"/>`), 7);
    h += box("", 1526, 1180, 74, 116, svg(74, 116, "0 0 74 116", `<rect x="6" y="14" width="62" height="94" rx="6" fill="#3F8C5A"/><rect x="2" y="6" width="70" height="14" rx="5" fill="#2F6F46"/>${Z.winter ? `<rect x="0" y="0" width="74" height="10" rx="5" fill="#F7F9FB"/>` : ""}${[18, 30, 42, 54].map((x) => `<rect x="${x}" y="28" width="5" height="70" rx="2" fill="#337548"/>`).join("")}<rect x="10" y="106" width="10" height="8" fill="#2A2F32"/><rect x="54" y="106" width="10" height="8" fill="#2A2F32"/>`), 7);
    h += box("", 1700, 1170, 230, 126, svg(230, 126, "0 0 230 126", `<rect x="10" y="10" width="210" height="18" rx="5" fill="#B4774A"/><rect x="10" y="34" width="210" height="18" rx="5" fill="#A56A40"/><rect x="0" y="64" width="230" height="20" rx="5" fill="#B4774A"/><rect x="0" y="80" width="230" height="6" fill="#8D5934"/>${Z.winter ? `<rect x="2" y="58" width="226" height="10" rx="5" fill="#F7F9FB"/><rect x="10" y="4" width="210" height="8" rx="4" fill="#F7F9FB"/>` : ""}
      <path d="M26 20 V120 M204 20 V120" stroke="#3B4145" stroke-width="10" stroke-linecap="round"/><path d="M14 120 H38 M192 120 H216" stroke="#3B4145" stroke-width="6" stroke-linecap="round"/>`), 7);
    h += box("", 2060, 1180, 200, 120, svg(200, 120, "0 0 200 120", `<g fill="none" stroke="#2C2F33" stroke-width="7"><circle cx="44" cy="80" r="34"/><circle cx="156" cy="80" r="34"/></g><g fill="none" stroke="#8E979D" stroke-width="2">${[0, 1, 2, 3].map((k) => `<path d="M${44 - 30 * Math.cos(k * 0.785)} ${80 - 30 * Math.sin(k * 0.785)} L${44 + 30 * Math.cos(k * 0.785)} ${80 + 30 * Math.sin(k * 0.785)}"/><path d="M${156 - 30 * Math.cos(k * 0.785)} ${80 - 30 * Math.sin(k * 0.785)} L${156 + 30 * Math.cos(k * 0.785)} ${80 + 30 * Math.sin(k * 0.785)}"/>`).join("")}</g>
      <path d="M44 80 L84 36 L136 36 L156 80 M84 36 L100 80 L136 36 M100 80 L44 80" stroke="#2F6FC4" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M80 24 H96" stroke="#2C2F33" stroke-width="8" stroke-linecap="round"/><path d="M136 36 L132 18 L148 16" stroke="#2C2F33" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="100" cy="80" r="7" fill="#2C2F33"/>`), 7);
    return h;
  }

  /* r3: the shop's floor (facade svg coords; world y = 342 + y). Owner: the sky showed between the shop's checker strip
     and the sidewalk. Now: warm wood planks from the wall foot (830, world 1172) to the feet line (886, world 1228) with a
     soft shadow under the wainscot, then a stone threshold step (886–904) that meets the sidewalk at world 1246. */
  const FLOOR = (W) => {
    let planks = "";
    for (let k = 0; k * 96 < W; k++) planks += `<rect x="${k * 96 + (k % 2) * 20}" y="830" width="94" height="56" fill="${k % 3 === 0 ? "#C99466" : k % 3 === 1 ? "#C08B5E" : "#CF9C6E"}"/><rect x="${k * 96 + 46}" y="${k % 2 ? 848 : 862}" width="2" height="12" fill="rgba(0,0,0,.12)"/>`;
    return `<rect x="0" y="830" width="${W}" height="56" fill="#B98455"/>${planks}<rect x="0" y="830" width="${W}" height="10" fill="rgba(0,0,0,.16)"/>
      <rect x="0" y="884" width="${W}" height="20" fill="#DADFE2"/><rect x="0" y="884" width="${W}" height="5" fill="#F2F4F5"/><rect x="0" y="900" width="${W}" height="4" fill="#AEB5BA"/>`;
  };
  /* r3 wall + floor details, drawn into the facade (they build with it): coat hooks with a jacket and a cap (left wall),
     two framed haircut posters (between clock and mirror), a product shelf and a hanging hair dryer (between mirror and
     pole), a skirting board, the station cabinet under the counter, a side table with magazines (left of the couch). */
  const WALLDETAIL = (W) => {
    const poster = (x, y, bg, hair) => `<rect x="${x}" y="${y}" width="78" height="96" rx="3" fill="#6B4527"/><rect x="${x + 7}" y="${y + 7}" width="64" height="82" fill="${bg}"/>
      <path d="M${x + 16} ${y + 89} Q${x + 18} ${y + 66} ${x + 39} ${y + 64} Q${x + 60} ${y + 66} ${x + 62} ${y + 89}Z" fill="#2B2F2C"/><circle cx="${x + 39}" cy="${y + 46}" r="15" fill="#E4AE84"/>
      <path d="M${x + 24} ${y + 46} Q${x + 24} ${y + 28} ${x + 39} ${y + 27} Q${x + 54} ${y + 28} ${x + 54} ${y + 46} Q${x + 50} ${y + 36} ${x + 39} ${y + 35} Q${x + 28} ${y + 36} ${x + 24} ${y + 46}Z" fill="${hair}"/>`;
    return `
      <rect x="1240" y="262" width="20" height="10" rx="3" fill="#9AA3A8"/><rect x="1240" y="446" width="20" height="10" rx="3" fill="#9AA3A8"/>
      <g><rect x="1150" y="372" width="92" height="10" rx="3" fill="#6B4527"/><path d="M1158 382 L1164 396 M1234 382 L1228 396" stroke="#6B4527" stroke-width="5"/>
        <rect x="1158" y="340" width="16" height="32" rx="4" fill="#2F6FC4"/><rect x="1178" y="348" width="14" height="24" rx="4" fill="#E7845A"/><rect x="1196" y="336" width="12" height="36" rx="4" fill="#F2EFE6"/><rect x="1196" y="330" width="12" height="8" fill="#9AA3A8"/><rect x="1212" y="352" width="22" height="20" rx="6" fill="#E2B550"/>
        <circle cx="1196" cy="410" r="5" fill="#B9C1C6"/><path d="M1196 414 Q1186 450 1200 470" stroke="#2C2F33" stroke-width="3" fill="none"/>
        <rect x="1180" y="468" width="44" height="30" rx="12" fill="#2C2F33"/><rect x="1218" y="474" width="18" height="18" rx="4" fill="#3B4145"/><rect x="1192" y="494" width="16" height="34" rx="6" fill="#2C2F33"/></g>
      <g><rect x="1166" y="664" width="142" height="222" fill="#1D3F6E"/><rect x="1166" y="664" width="142" height="8" fill="#15315A"/>
        <rect x="1176" y="684" width="122" height="54" rx="4" fill="#27548F"/><rect x="1176" y="746" width="122" height="54" rx="4" fill="#27548F"/><rect x="1176" y="808" width="122" height="60" rx="4" fill="#27548F"/>
        ${[711, 773, 838].map((y) => `<rect x="1221" y="${y - 3}" width="32" height="7" rx="3.5" fill="#B9C1C6"/>`).join("")}<rect x="1166" y="878" width="142" height="8" fill="rgba(0,0,0,.2)"/></g>
`;
  };
  function shop() {
    const W = 1364;
    // facade: pillars, cornice, wall with diamonds, gold trim, wainscot panels, checker floor
    let diamonds = "";
    for (let r = 0; r < 6; r++) for (let k = 0; k < 16; k++) diamonds += `<path d="M${30 + k * 82 + (r % 2) * 41} ${30 + r * 80} l10 -12 l10 12 l-10 12z" fill="none" stroke="#DCE3D6" stroke-width="2.5"/><circle cx="${40 + k * 82 + (r % 2) * 41}" cy="${30 + r * 80}" r="2.5" fill="#DCE3D6"/>`;
    let panels = "";
    for (let k = 0; k < 7; k++) panels += `<rect x="${30 + k * 182}" y="40" width="150" height="176" rx="6" fill="#2D65AA" stroke="#1F4F8C" stroke-width="5"/><path d="M${33 + k * 182} ${213} H${177 + k * 182}" stroke="#5B97DA" stroke-width="3"/>`;
    let checks = "";
    for (let k = 0; k < 80; k++) checks += `<rect x="${k * 18}" y="${(k % 2) * 18}" width="18" height="18" fill="#1d1d1d"/>`;
    const facade = svg(W, 830, `0 0 ${W} 830`, `
      <defs><linearGradient id="wg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F6F4EA"/><stop offset="1" stop-color="#EEEBDD"/></linearGradient>
      <linearGradient id="gn" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3A7CC6"/><stop offset="1" stop-color="#2F6BB3"/></linearGradient>
      <linearGradient id="pl" x1="0" x2="1"><stop offset="0" stop-color="#F3E8CC"/><stop offset="1" stop-color="#E0D0A8"/></linearGradient></defs>
      <rect x="46" y="93" width="${W - 92}" height="495" fill="url(#wg)"/>
      <g transform="translate(46 93)">${diamonds}</g>
      <rect x="46" y="580" width="${W - 92}" height="12" fill="#7CC8F2"/>
      <rect x="46" y="592" width="${W - 92}" height="${830 - 592}" fill="url(#gn)"/>
      <g transform="translate(46 592)">${panels}</g>
      <rect x="46" y="592" width="${W - 92}" height="8" fill="#5B97DA"/>
      <rect x="46" y="${830 - 24}" width="${W - 92}" height="24" fill="#EFE7D2"/><rect x="46" y="${830 - 24}" width="${W - 92}" height="4" fill="#FFFFFF"/>
      ${FLOOR(W)}${WALLDETAIL(W)}
      <rect x="0" y="80" width="50" height="806" fill="url(#pl)"/><rect x="${W - 50}" y="80" width="50" height="806" fill="url(#pl)"/>
      <rect x="40" y="80" width="10" height="806" fill="rgba(0,0,0,.06)"/><rect x="${W - 50}" y="80" width="10" height="806" fill="rgba(0,0,0,.06)"/>
      <rect x="-8" y="852" width="66" height="52" rx="3" fill="#E0D0A8"/><rect x="${W - 58}" y="852" width="66" height="52" rx="3" fill="#E0D0A8"/>
      <rect x="-8" y="852" width="66" height="8" fill="#F3E8CC"/><rect x="${W - 58}" y="852" width="66" height="8" fill="#F3E8CC"/>
`);
    let html = box("facade", 0, 342, W, 904, facade.replace(`height="830" viewBox="0 0 ${W} 830"`, `height="904" viewBox="0 0 ${W} 904" overflow="visible"`), 8);
    // the cornice (top trim) is its own piece: it drops onto the wall with a bounce (reference 0.2 s)
    html += box("cornice", -24, 342, W + 48, 92, svg(W + 48, 92, `0 0 ${W + 48} 92`, `<rect x="0" y="0" width="${W + 48}" height="20" fill="#F7EED6"/>
      <rect x="0" y="20" width="${W + 48}" height="58" fill="#EFE3C4"/>
      ${Array.from({ length: 28 }, (_, k) => `<rect x="${k * 50 + 20}" y="40" width="26" height="16" rx="2" fill="#DCCBA0"/>`).join("")}
      <rect x="0" y="78" width="${W + 48}" height="12" fill="#6BB8E4"/>${Z.winter ? `<path d="M-6 4 ${Array.from({ length: 24 }, (_, k) => `Q${k * 60 + 30} ${-14 - (k % 3) * 4} ${k * 60 + 60} 0`).join(" ")} L${W + 54} 8 L-6 8Z" fill="#F7F9FB"/>` + (() => { let b = ""; const sw = (W - 20) / 8; for (let k = 0; k < 8; k++) { const x0 = 34 + k * sw; b += `<path d="M${x0} 92 Q${x0 + sw / 2} 128 ${x0 + sw} 92" fill="none" stroke="#2C2F33" stroke-width="3"/>`; for (let i = 1; i < 6; i++) { const t = i / 6, x = x0 + sw * t, y = 92 + 2 * (1 - t) * t * 36 + 4; b += `<rect x="${x - 3}" y="${y - 4}" width="6" height="6" fill="#2C2F33"/><ellipse class="xb xb${(k * 5 + i) % 4}" cx="${x}" cy="${y + 8}" rx="6" ry="8" fill="${["#E5484D", "#E2B550", "#4FA3E3", "#3FB08E"][(k * 5 + i) % 4]}"/>`; } } return b; })() : ""}`).replace('viewBox="0 0 ' + (W + 48) + ' 92"', 'viewBox="0 0 ' + (W + 48) + ' 92" overflow="visible"'), 9);

    // sign: dark green box, gold border, bulbs, gold letters (front face swaps to the Chairo logo at the end)
    const bulb = (x, y, k) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#6E6343"/><g class="bl b${k % 3}"><circle cx="${x}" cy="${y}" r="11" fill="#FFE7A0" opacity=".42"/><circle cx="${x}" cy="${y}" r="6" fill="#FFF8DC"/></g>`;
    const bulbs = Array.from({ length: 15 }, (_, k) => bulb(40 + k * 47, 22, k) + bulb(40 + (14 - k) * 47, 190, k + 15)).join("");
    const signBack = svg(760, 230, "0 0 760 230", `<path d="M16 0 L760 0 L760 214 L744 230 L744 16Z" fill="#0E2648"/><path d="M0 16 L16 0 L760 0 L744 16Z" fill="#24548F"/><rect x="0" y="16" width="744" height="214" rx="6" fill="#17396A"/>${Z.winter ? `<path d="M0 18 Q60 2 130 10 Q220 -2 320 8 Q420 -4 520 8 Q620 -2 700 6 Q740 4 760 0 L760 6 L744 20 L0 20Z" fill="#F7F9FB"/>` : ""}`, 'overflow="visible"');
    html += `<div class="wo" id="sign" style="left:${682 - 380}px;top:108px;width:760px;height:262px;z-index:9">
      <div style="position:absolute;left:0;top:0">${signBack}</div>
      <div style="position:absolute;left:180px;top:228px;width:8px;height:36px;background:#9AA3A8"></div><div style="position:absolute;left:560px;top:228px;width:8px;height:36px;background:#9AA3A8"></div>
      <div id="signFace" class="signface">${svg(744, 214, "0 0 744 214", `<rect x="14" y="14" width="716" height="186" rx="8" fill="none" stroke="#7CC8F2" stroke-width="4"/>${bulbs}`)}<div class="signtxt" data-layout-allow-overflow>${Z.sign}</div></div>
      <div id="signLogo" class="signface" style="opacity:0">${svg(744, 214, "0 0 744 214", `<rect x="14" y="14" width="716" height="186" rx="8" fill="none" stroke="#7CC8F2" stroke-width="4"/>${bulbs}`)}<div class="signlogo"><span class="ic">${window.ChairoCTA.chairSvg(84, "#F2EFE6", 48)}</span><span>Chairo</span></div></div>
    </div>`;

    // wall props
    const P = Z.prices;
    html += box("prices", Z.station2 ? 252 : 140, 565, 240, 272, `<svg width="240" height="46" viewBox="0 0 240 46" style="position:absolute;left:0;top:-42px;overflow:visible"><path d="M33 46 L120 4 L207 46" fill="none" stroke="#6B4527" stroke-width="3"/><circle cx="120" cy="4" r="6" fill="#9AA3A8"/></svg><div class="board"><div class="bt">${P.title}</div><div class="bl"></div>${P.rows.map(([a, b], i) => `<div class="br${P.hi === i ? " hi" : ""}"><span>${a}</span><i></i><b class="pv"><span class="o" id="pvo${i}">${b}</span>${P.after ? `<span class="n" id="pvn${i}">${P.after[i]}</span>` : ""}</b></div>`).join("")}</div>${P.tag ? `<div class="ptag" id="ptag">${P.tag}</div>` : ""}`, 10);
    let ticks = "";
    for (let k = 0; k < 12; k++) ticks += `<rect x="-3" y="-74" width="6" height="${k % 3 ? 12 : 20}" rx="2" fill="#1b2b45" transform="rotate(${k * 30})"/>`;
    const CK = Z.station2 ? { x: 148, y: 648, d: 170 } : { x: 721, y: 640, d: 200 };
    html += box("clock", CK.x - CK.d / 2, CK.y - CK.d / 2, CK.d, CK.d, svg(CK.d, CK.d, "-100 -100 200 200", `<circle r="98" fill="rgba(0,0,0,.08)" cx="5" cy="7"/><circle r="94" fill="#7CC8F2"/><circle r="80" fill="#fff"/><circle r="94" fill="none" stroke="#4E9CCB" stroke-width="3"/>${ticks}
      <g id="hHour"><rect x="-5" y="-44" width="10" height="50" rx="5" fill="#1b2b45"/></g><g id="hMin"><rect x="-4" y="-66" width="8" height="72" rx="4" fill="#1b2b45"/></g><g id="hSec"><rect x="-1.6" y="-70" width="3.2" height="84" fill="#D9363E"/></g><circle r="7" fill="#1b2b45"/>`), 10);
    const pend = (x) => box("", x - 60, 435, 120, 140, svg(120, 140, "0 0 120 140", `<rect x="58" y="0" width="4" height="80" fill="#6b6b6b"/><path d="M8 122 Q8 76 60 74 Q112 76 112 122Z" fill="#1D3F6E"/><path d="M8 122 Q60 112 112 122" stroke="#7CC8F2" stroke-width="5" fill="none"/><ellipse cx="60" cy="126" rx="26" ry="8" fill="#FFF3C4"/>`), 11, "pend")
      + box("", x - 150, 560, 300, 380, `<div style="width:100%;height:100%;background:linear-gradient(180deg,rgba(255,240,180,.38),rgba(255,240,180,0));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)"></div>`, 9, "pend")
    html += Z.station2 ? pend(972) : pend(470) + pend(972);
    // mirror with bulbs + counter + bottles
    let mb = "";
    for (let k = 0; k < 13; k++) { const a = Math.PI * (k / 12); mb += `<circle cx="${160 - Math.cos(a) * 150}" cy="${160 - Math.sin(a) * 150}" r="6" fill="#FFF6D2"/>`; }
    html += box("mirror", 977 - 160, 590, 320, 410, svg(320, 410, "0 0 320 410", `<defs><linearGradient id="gl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#E4F1F4"/><stop offset="1" stop-color="#B9D6DD"/></linearGradient></defs>
      <path d="M10 410 L10 160 A150 150 0 0 1 310 160 L310 410Z" fill="#7CC8F2"/><path d="M28 410 L28 160 A132 132 0 0 1 292 160 L292 410Z" fill="url(#gl)"/>
      <path d="M80 120 L150 60 M70 170 L190 66" stroke="#fff" stroke-width="12" opacity=".55" stroke-linecap="round"/>${mb}`), 10);
    html += box("counter", 1172, 960, 130, 60, svg(130, 60, "0 0 130 60", `<rect x="18" y="0" width="16" height="34" rx="3" fill="#4A8BD6"/><rect x="40" y="10" width="14" height="24" rx="3" fill="#E7845A"/><rect y="32" width="130" height="16" rx="3" fill="#F5F5F0"/><rect y="46" width="130" height="6" fill="rgba(0,0,0,.08)"/>`), 11);
    if (Z.calendar) {
      const grid = (n0, days, ring) => { let g = ""; for (let d = 1; d <= days; d++) { const k = n0 + d - 1, cx = 22 + (k % 7) * 26, cy = 102 + Math.floor(k / 7) * 18; g += `<text x="${cx}" y="${cy}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="12" fill="${k % 7 === 6 ? "#D9363E" : "#1b2b45"}">${d}</text>`; if (ring && d === 31) g += `<circle id="calRing" cx="${cx}" cy="${cy - 4}" r="12" fill="none" stroke="#D9363E" stroke-width="3.5" opacity="0"/>`; } return g; };
      const page = (id, name, n0, days, ring) => `<div id="${id}" style="position:absolute;left:0;top:26px;width:200px;height:200px;transform-origin:50% 0%">${svg(200, 200, "0 0 200 200", `<rect width="200" height="200" rx="6" fill="#FFFDF6"/><rect width="200" height="56" rx="6" fill="#2F6FC4"/><rect y="46" width="200" height="10" fill="#2F6FC4"/><text x="100" y="38" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" letter-spacing="1" fill="#F2EFE6">${name}</text>${["P", "U", "S", "Č", "P", "S", "N"].map((d, i) => `<text x="${22 + i * 26}" y="80" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="11" fill="#7A8794">${d}</text>`).join("")}${grid(n0, days, ring)}`)}</div>`;
      html += `<div class="wo" id="calendar" data-layout-ignore style="left:400px;top:586px;width:200px;height:230px;z-index:10">
        <svg width="200" height="40" viewBox="0 0 200 40" style="position:absolute;left:0;top:0"><circle cx="100" cy="6" r="5" fill="#9AA3A8"/><path d="M100 6 L40 30 M100 6 L160 30" stroke="#6B4527" stroke-width="2.5"/><rect x="20" y="24" width="160" height="10" rx="3" fill="#6B4527"/></svg>
        <div style="position:absolute;left:6px;top:34px;width:200px;height:200px;border-radius:6px;background:rgba(0,0,0,.12)"></div>
        ${page("calDec", Z.calendar.to, 1, 31, true)}${page("calNov", Z.calendar.from, 6, 30, false)}</div>`;
    }
    if (Z.winter) {
      // the kasa: a front desk with a register (its display shows the price) and a card terminal, under the calendar
      html += box("kasa", 320, 1040, 300, 190, svg(300, 190, "0 0 300 190", `<rect x="14" y="-58" width="168" height="88" rx="10" fill="#2C2F33"/><rect id="kasaScr" x="24" y="-48" width="148" height="50" rx="5" fill="#9FD3B5"/><text id="kasaTx" x="164" y="-12" text-anchor="end" font-family="Plus Jakarta Sans" font-weight="800" font-size="22" letter-spacing="-0.6" fill="#173B2A">0,00 KM</text><rect x="20" y="28" width="156" height="14" rx="3" fill="#3B4145"/>
        <rect x="190" y="-6" width="34" height="48" rx="6" fill="#2C2F33"/><rect x="195" y="0" width="24" height="14" rx="2" fill="#7CCBF5"/>${[0, 1, 2].map((r) => [0, 1, 2].map((k) => `<rect x="${196 + k * 8}" y="${19 + r * 7}" width="5" height="4" rx="1" fill="#8E979D"/>`).join("")).join("")}
        <rect x="0" y="40" width="300" height="16" rx="4" fill="#7CC8F2"/><rect x="10" y="56" width="280" height="134" fill="#1D3F6E"/><rect x="26" y="72" width="118" height="102" rx="6" fill="#27548F"/><rect x="156" y="72" width="118" height="102" rx="6" fill="#27548F"/><rect x="10" y="182" width="280" height="8" fill="rgba(0,0,0,.2)"/>`, 'overflow="visible"'), 20);
      // the roller shutter (v14): a housing under the cornice and the ribbed curtain down to the floor, with a padlock
      let rib = ""; for (let y = 0; y < 790; y += 26) rib += `<rect x="0" y="${y}" width="1264" height="24" fill="${(y / 26) % 2 ? "#AEB6BC" : "#B7BFC5"}"/><rect x="0" y="${y + 22}" width="1264" height="4" fill="#8E979D"/>`;
      html += `<div class="wo" id="shutter" style="left:50px;top:440px;width:1264px;height:790px;z-index:28;opacity:0">
        <div id="shutC" style="position:absolute;left:0;top:0;width:1264px;height:790px">${svg(1264, 790, "0 0 1264 790", `${rib}<rect x="0" y="760" width="1264" height="30" fill="#7F8C98"/><rect x="600" y="766" width="64" height="12" rx="6" fill="#5E676D"/>`)}
          <div id="padlock" style="position:absolute;left:612px;top:740px;width:40px;height:50px">${svg(40, 50, "0 0 40 50", `<path id="shackle" d="M10 22 V14 Q10 4 20 4 Q30 4 30 14 V22" fill="none" stroke="#5E676D" stroke-width="5"/><rect x="4" y="20" width="32" height="28" rx="5" fill="#E2B550"/><circle cx="20" cy="32" r="4" fill="#6B4527"/>`)}</div></div>
        <div style="position:absolute;left:-10px;top:-10px;width:1284px;height:44px;border-radius:8px;background:#8E979D"></div><div style="position:absolute;left:-10px;top:26px;width:1284px;height:8px;background:#6E777D"></div></div>`;
    }
    // barber pole
    let st = "";
    for (let k = -4; k < 12; k++) st += `<path d="M0 ${k * 30} L40 ${k * 30 + 40} L40 ${k * 30 + 52} L0 ${k * 30 + 12}Z" fill="${k % 2 ? "#D9363E" : "#2F6FC4"}"/>`;
    html += box("pole", 1250, 590, 40, 220, svg(40, 220, "0 0 40 220", `<rect x="4" y="14" width="32" height="192" fill="#fff"/><clipPath id="pc"><rect x="4" y="14" width="32" height="192"/></clipPath><g clip-path="url(#pc)">${st}</g><rect x="0" y="0" width="40" height="16" rx="5" fill="#B9C1C6"/><rect x="0" y="204" width="40" height="16" rx="5" fill="#B9C1C6"/>`), 10);
    // plant
    html += box("plant", 1228 - 80, 1000, 160, 216, svg(160, 216, "0 0 160 216", `${[[-60, 30], [-35, 10], [-10, 0], [12, 2], [36, 12], [60, 32], [-48, 50], [48, 52]].map(([dx, dy]) => `<path d="M80 120 Q${80 + dx * 0.6} ${60 + dy} ${80 + dx * 1.15} ${dy + 4} Q${80 + dx * 0.3} ${80 + dy} 80 122Z" fill="${dx % 2 ? "#3DAA55" : "#2E9147"}"/>`).join("")}
      <path d="M38 116 L122 116 L112 214 L48 214Z" fill="#D2733F"/><rect x="32" y="110" width="96" height="18" rx="3" fill="#E08550"/>`), 26);
    // barber chair: back (behind the client) and front (arms + base, over the client)
    html += box("chairBack", 977 - 90, 740, 180, 450, svg(180, 450, "0 0 180 450", `<rect x="2" y="350" width="176" height="34" rx="12" fill="#1D3F6E"/><rect x="76" y="384" width="28" height="62" fill="#C8CFD3"/><rect x="82" y="384" width="8" height="62" fill="#E6EBEE"/><rect x="84" y="40" width="12" height="40" fill="#B9C1C6"/><rect x="50" y="0" width="80" height="44" rx="22" fill="#1D3F6E"/>
      <path d="M30 96 Q30 70 60 70 L120 70 Q150 70 150 96 L156 330 L24 330Z" fill="#1D3F6E"/><path d="M56 82 V320 M90 82 V320 M124 82 V320" stroke="#15315A" stroke-width="5"/>`), 14);
    html += box("chairFront", 977 - 110, 940, 220, 290, svg(220, 290, "0 0 220 290", `<rect x="0" y="20" width="44" height="18" rx="9" fill="#1D3F6E"/><rect x="176" y="20" width="44" height="18" rx="9" fill="#1D3F6E"/>
      <rect x="10" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/><rect x="188" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/>
      <path d="M40 220 L-6 236" stroke="#C8CFD3" stroke-width="9" stroke-linecap="round"/><ellipse cx="110" cy="270" rx="96" ry="18" fill="#D2D8DB"/><ellipse cx="110" cy="264" rx="96" ry="16" fill="#E9EDEF"/>`), 18);
    // couch (drops in on line 4). station2: a 3-seat couch at the left wall (x 56…482), so Amel's station fits
    if (Z.station2) html += box("couch", 56, 958, 426, 270, svg(426, 270, "0 0 426 270", `<defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6CC0EE"/><stop offset="1" stop-color="#4AA3D9"/></linearGradient></defs>
      <rect x="36" y="0" width="354" height="150" rx="34" fill="url(#cg)"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="${84 + (k % 4) * 86}" cy="${44 + Math.floor(k / 4) * 52}" r="4" fill="#3B88BF"/>`).join("")}
      <path d="M84 44 L170 96 M170 44 L84 96 M256 44 L342 96 M342 44 L256 96" stroke="#5AAEE0" stroke-width="3"/>
      <rect x="50" y="128" width="326" height="72" rx="18" fill="#5DB3E6"/>
      <rect x="0" y="80" width="72" height="158" rx="34" fill="#4DA4DA"/><rect x="354" y="80" width="72" height="158" rx="34" fill="#4DA4DA"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="13" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/><circle cx="413" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/>`).join("")}
      <rect x="36" y="196" width="354" height="42" fill="#3C8DC4"/><rect x="36" y="238" width="16" height="30" fill="#6B4527"/><rect x="374" y="238" width="16" height="30" fill="#6B4527"/>`), 12);
    else html += box("couch", 185, 958, 520, 270, svg(520, 270, "0 0 520 270", `<defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6CC0EE"/><stop offset="1" stop-color="#4AA3D9"/></linearGradient></defs>
      <rect x="40" y="0" width="440" height="150" rx="34" fill="url(#cg)"/>
      ${Array.from({ length: 12 }, (_, k) => `<circle cx="${82 + (k % 6) * 72}" cy="${44 + Math.floor(k / 6) * 52}" r="4" fill="#3B88BF"/>`).join("")}
      <path d="M82 44 L154 96 M154 44 L82 96 M226 44 L298 96 M298 44 L226 96 M370 44 L442 96 M442 44 L370 96" stroke="#5AAEE0" stroke-width="3"/>
      <rect x="54" y="128" width="412" height="72" rx="18" fill="#5DB3E6"/>
      <rect x="0" y="80" width="78" height="158" rx="36" fill="#4DA4DA"/><rect x="442" y="80" width="78" height="158" rx="36" fill="#4DA4DA"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="14" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/><circle cx="506" cy="${110 + k * 16}" r="3.5" fill="#E2B550"/>`).join("")}
      <rect x="40" y="196" width="440" height="42" fill="#3C8DC4"/><rect x="40" y="238" width="16" height="30" fill="#6B4527"/><rect x="464" y="238" width="16" height="30" fill="#6B4527"/>`), 12);
    // the barber's phone on a small stand on the counter (telefon-zvoni): screen glow + waves + a push light from lib/film.js
    if (Z.counterPhone) html += box("cphone", 1150, 860, 110, 140, svg(110, 140, "0 0 110 140", `
      <g id="cpWaves" opacity="0" fill="none" stroke="#2F6FC4" stroke-width="5" stroke-linecap="round">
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
    let html = box("", X - 60, 435, 120, 140, svg(120, 140, "0 0 120 140", `<rect x="58" y="0" width="4" height="80" fill="#6b6b6b"/><path d="M8 122 Q8 76 60 74 Q112 76 112 122Z" fill="#1D3F6E"/><path d="M8 122 Q60 112 112 122" stroke="#7CC8F2" stroke-width="5" fill="none"/><ellipse cx="60" cy="126" rx="26" ry="8" fill="#FFF3C4"/>`), 11, "pend2 pend2L")
      + box("", X - 150, 560, 300, 380, `<div style="width:100%;height:100%;background:linear-gradient(180deg,rgba(255,240,180,.38),rgba(255,240,180,0));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)"></div>`, 9, "pend2 pend2C");
    let mb = "";
    for (let k = 0; k < 13; k++) { const a = Math.PI * (k / 12); mb += `<circle cx="${160 - Math.cos(a) * 150}" cy="${160 - Math.sin(a) * 150}" r="6" fill="#FFF6D2"/>`; }
    html += box("mirror2", X - 131, 664, 262, 336, svg(262, 336, "0 0 320 410", `<defs><linearGradient id="gl2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#E4F1F4"/><stop offset="1" stop-color="#B9D6DD"/></linearGradient></defs>
      <path d="M10 410 L10 160 A150 150 0 0 1 310 160 L310 410Z" fill="#7CC8F2"/><path d="M28 410 L28 160 A132 132 0 0 1 292 160 L292 410Z" fill="url(#gl2)"/>
      <path d="M80 120 L150 60 M70 170 L190 66" stroke="#fff" stroke-width="12" opacity=".55" stroke-linecap="round"/>${mb}`), 10);
    html += box("counter2", X - 126, 962, 252, 56, svg(252, 56, "0 0 252 56", `<rect x="14" y="4" width="14" height="28" rx="3" fill="#E7845A"/><rect x="214" y="0" width="14" height="32" rx="3" fill="#4A8BD6"/><rect x="232" y="10" width="12" height="22" rx="3" fill="#E2B550"/><rect y="30" width="252" height="14" rx="3" fill="#F5F5F0"/><rect y="42" width="252" height="6" fill="rgba(0,0,0,.08)"/>`), 11);
    html += box("chairBack2", X - 90, 740, 180, 380, svg(180, 380, "0 0 180 380", `<rect x="84" y="40" width="12" height="40" fill="#B9C1C6"/><rect x="50" y="0" width="80" height="44" rx="22" fill="#1D3F6E"/>
      <path d="M30 96 Q30 70 60 70 L120 70 Q150 70 150 96 L156 330 L24 330Z" fill="#1D3F6E"/><path d="M56 82 V320 M90 82 V320 M124 82 V320" stroke="#15315A" stroke-width="5"/>`), 14);
    html += box("chairFront2", X - 110, 940, 220, 290, svg(220, 290, "0 0 220 290", `<rect x="0" y="20" width="44" height="18" rx="9" fill="#1D3F6E"/><rect x="176" y="20" width="44" height="18" rx="9" fill="#1D3F6E"/>
      <rect x="10" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/><rect x="188" y="38" width="22" height="60" rx="6" fill="#C8CFD3"/>
      <rect x="22" y="150" width="176" height="34" rx="12" fill="#1D3F6E"/><rect x="96" y="184" width="28" height="62" fill="#C8CFD3"/><rect x="102" y="184" width="8" height="62" fill="#E6EBEE"/>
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
  const card = (id, x, y) => `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 36}px;top:${y - 22}px;width:72px;height:44px;z-index:33">${svg(72, 44, "0 0 72 44", `<rect width="72" height="44" rx="5" fill="#fff"/><rect width="72" height="11" rx="4" fill="#1D3F6E"/><rect x="0" y="7" width="72" height="4" fill="#1D3F6E"/><rect x="8" y="18" width="34" height="5" rx="2.5" fill="#2a2a2a"/><rect x="8" y="28" width="26" height="4" rx="2" fill="#9aa3a8"/><path d="M52 24 q3 -3 6 0 l-1 3 q2 4 5 5 l3 -1 q3 3 0 6 q-12 -1 -13 -13Z" fill="#2F6FC4"/>`, 'style="filter:drop-shadow(0 3px 0 rgba(0,0,0,.12))"')}</div>`;
  // ring waves around a ringing phone (world space)
  const rings = (id, x, y) => `<div class="wo" id="${id}" data-layout-allow-overlap style="left:${x - 60}px;top:${y - 50}px;width:120px;height:100px;z-index:33">${svg(120, 100, "0 0 120 100", `<g fill="none" stroke="#2F6FC4" stroke-width="6" stroke-linecap="round"><path class="w1" d="M34 30 Q24 50 34 70"/><path class="w1" d="M86 30 Q96 50 86 70"/><path class="w2" d="M20 18 Q4 50 20 82"/><path class="w2" d="M100 18 Q116 50 100 82"/></g>`)}</div>`;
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
      <path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300" fill="none" stroke="#A83E33" stroke-width="12" stroke-linejoin="round"/><rect x="10" y="300" width="${W + 120}" height="18" fill="#9E3A30"/>${Z.winter ? `<path d="M0 300 L${(W + 140) / 2} 40 L${W + 140} 300 L${W + 120} 296 L${(W + 140) / 2} 64 L22 296Z" fill="#F7F9FB"/><path d="M${W - 150} -6 H${W - 60} V2 H${W - 150}Z" fill="#F7F9FB"/>` : ""}`);
    let html = box("roof", X - 70, 330, W + 140, 340, roof, 7);
    html += box("houseWall", X, 645, W, 590, svg(W, 590, `0 0 ${W} 590`, `<rect width="${W}" height="590" fill="#F7E8C8"/><rect y="0" width="${W}" height="20" fill="rgba(0,0,0,.06)"/><rect y="400" width="${W}" height="185" fill="#EED9B2"/><rect y="398" width="${W}" height="6" fill="#E2C898"/><rect y="560" width="${W}" height="30" fill="#E9D2A6"/>`), 6);
    // window with curtains, picture, lamp, side table + plant, rug
    html += box("", X + 100, 685, 290, 270, svg(290, 270, "0 0 290 270", `<rect x="30" y="20" width="230" height="230" fill="#fff"/><rect x="42" y="32" width="206" height="206" fill="${Z.winter ? "#B9CAD8" : "#6FBBEA"}"/><rect x="42" y="150" width="206" height="88" fill="${Z.winter ? "#F3F7FA" : "#5CC16A"}"/>${Z.winter ? `<path d="M60 150 L84 104 L108 150Z M150 150 L178 96 L206 150Z" fill="#3B7F5E"/><path d="M76 120 L84 104 L92 120Z M168 116 L178 96 L188 116Z" fill="#F7F9FB"/>` : ""}<path d="M80 90 Q84 70 104 74 Q114 56 134 68 Q152 64 154 84 Q160 98 140 98 L88 98 Q74 98 80 90Z" fill="#fff"/><rect x="140" y="32" width="10" height="206" fill="#fff"/><rect x="42" y="130" width="206" height="10" fill="#fff"/>
      <rect x="0" y="6" width="290" height="12" rx="6" fill="#6B4527"/><path d="M6 14 Q40 120 20 268 L0 268 L0 14Z" fill="#E06A4E"/><path d="M284 14 Q250 120 270 268 L290 268 L290 14Z" fill="#E06A4E"/>`), 8);
    html += box("", X + 640, 700, 130, 105, svg(130, 105, "0 0 130 105", `<rect width="130" height="105" fill="#7CC8F2"/><rect x="10" y="10" width="110" height="85" fill="#BFE3F2"/><circle cx="92" cy="34" r="12" fill="#F2B84B"/><path d="M10 95 L52 46 L82 80 L96 66 L120 95Z" fill="#4CAF62"/>`), 8);
    html += box("", X + 878, 815, 140, 410, svg(140, 410, "0 0 140 410", `<path d="M30 6 L110 6 L126 96 L14 96Z" fill="#2F6FC4"/><path d="M30 6 L110 6 L112 18 L28 18Z" fill="#24568F"/><rect x="12" y="90" width="116" height="10" rx="4" fill="#E2B550"/><ellipse cx="70" cy="104" rx="34" ry="7" fill="#FFF3C4" opacity=".8"/><rect x="66" y="100" width="8" height="290" fill="#9AA3A8"/><ellipse cx="70" cy="396" rx="40" ry="10" fill="#8E979D"/>`), 9);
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
    html += bush(X - 150, 1.1, 41); // r7: outside the house wall (it sat on the side table)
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
    let html = `<div class="wo" id="sky" style="left:-6000px;top:-4600px;width:14000px;height:5900px;z-index:0"></div>`;
    html += cloud(-300, -760, 0.9) + cloud(780, -1180, 1.1) + cloud(1450, -640, 1.0) + cloud(-900, -1300, 0.8) + cloud(300, -420, 0.7) + cloud(1900, -1150, 0.9) + cloud(-1500, -560, 0.75) + cloud(2500, -820, 0.85);
    // r3: birds (three small Vs, wings flap + drift, lib/film.js) — something alive in the sky
    html += [[-200, 120, 1], [-120, 80, 0.8], [-40, 140, 0.9]].map(([x, y, s], k) => `<div class="wo bird" id="bird${k}" style="left:${x}px;top:${y}px;width:${44 * s}px;height:${20 * s}px;z-index:2">${svg(44 * s, 20 * s, "0 0 44 20", `<path class="wing" d="M2 6 Q12 0 22 12 Q32 0 42 6" fill="none" stroke="#2B3A55" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`)}</div>`).join("");
    html += building(-520, -60, 480, 1300, 0, 0) + building(1380, -20, 420, 1260, 1, 1) + building(-1900, 120, 420, 1120, 2, 1);
    html += streetAndGround() + streetProps();
    html += (Z.winter ? fir(-305, 560) + fir(1507, 560) : palm(-305, 560) + palm(1507, 560)) + lamp(1640) + bush(-40, 1, 40) + bush(1400, 1, 40) + bush(1960, 0.9, 40);
    // Z.recolor (config.js): swap the house + shop palette (e.g. blue → red) without touching streets, phones or the bar
    const rc = (h) => Z.recolor ? Object.entries(Z.recolor).reduce((t, [k, v]) => t.replace(new RegExp(k, "gi"), v), h) : h;
    html += rc(house() + shop()) + (Z.notebook ? notebook() : ""); // the notebook only if config.notebook is set
    host.innerHTML = html;
  }

  window.World = { build, person, cape, FEET, SKIN, NB, ST2, tile, heart, msg, card, rings, capeHold, capeShape, CAPE_UP };
})();
