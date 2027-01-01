/* lib/people2d.js — the drawn figures (ported from zaradi-vise/lib/world.js World.person, the "ulica" figure language): chunky,
   front-facing, 160 × 440 box, feet at y 432, big round head, dot eyes with a highlight, solid matte fills, one soft shade, no
   outlines. New for the winter film: the puffer jacket (quilted, high collar), the wool coat, Mama's cardigan + blouse + pearls,
   the sweater, the headscarf, the wild "caveman" mop + scruffy beard, the moustache, glasses, and a BACK view (over-the-shoulder).
   P2.svg(id, look) → the figure's inner SVG; P2.el(id, look) → a positioned box; P2.pose(box, state) sets one frame (seek-safe:
   a pure function of the state, every attribute rewritten each frame). */
(function () {
  const SKIN = { a: "#F2C6A0", b: "#E4AE84", c: "#C98B62", d: "#A86E4A" };
  const dark = "rgba(0,0,0,.16)", lite = "rgba(255,255,255,.28)", shade = "rgba(0,0,0,.13)";
  const TORSO = "M30 218 Q30 188 60 186 L100 186 Q130 188 130 218 L128 306 L32 306Z";

  /* ---------- hair (front) ---------- */
  const HAIR = {
    /* jaran-bez-reda: Kenan's quiff: short tight sides, a tall front swept up and back */
    quiff: (c) => `<path d="M22 108 Q18 74 30 62 L36 98Z M138 108 Q142 74 130 62 L124 98Z" fill="${c}" opacity=".55"/><path d="M26 92 Q20 56 44 40 Q58 16 98 14 Q134 12 150 32 Q154 46 140 54 Q142 70 135 90 Q126 72 110 68 Q84 64 58 70 Q40 74 26 92Z" fill="${c}"/><path d="M60 34 Q96 18 138 30 M66 50 Q100 38 136 48" stroke="rgba(255,255,255,.16)" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    curly: (c) => `<g fill="${c}"><circle cx="40" cy="70" r="24"/><circle cx="64" cy="54" r="26"/><circle cx="94" cy="52" r="26"/><circle cx="120" cy="68" r="24"/><circle cx="80" cy="60" r="28"/><circle cx="30" cy="92" r="14"/><circle cx="130" cy="92" r="14"/></g>`,
    /* overgrown curly (a year without a cut): taller, wider, over the ears */
    long: (c) => `<g fill="${c}"><circle cx="34" cy="74" r="28"/><circle cx="58" cy="46" r="30"/><circle cx="94" cy="42" r="31"/><circle cx="124" cy="66" r="28"/><circle cx="80" cy="50" r="32"/><circle cx="24" cy="104" r="18"/><circle cx="136" cy="104" r="18"/><circle cx="22" cy="128" r="12"/><circle cx="138" cy="128" r="12"/><circle cx="50" cy="28" r="18"/><circle cx="110" cy="26" r="18"/></g>`,
    /* the caveman mop: huge, wild, strands sticking out (deterministic) */
    wild: (c) => {
      let g = "";
      const pts = [[80, 30, 44], [36, 50, 38], [124, 50, 38], [14, 92, 30], [146, 92, 30], [6, 136, 24], [154, 136, 24], [56, 14, 30], [106, 12, 30], [80, 2, 24], [28, 22, 22], [132, 22, 22], [10, 170, 16], [150, 170, 16]];
      for (const [x, y, r] of pts) g += `<circle cx="${x}" cy="${y}" r="${r}"/>`;
      const sp = [[-6, 60, -34, 40], [166, 60, 194, 40], [40, -10, 26, -34], [120, -10, 136, -36], [80, -20, 84, -48], [-4, 120, -30, 122], [164, 120, 190, 124]];
      for (const [x1, y1, x2, y2] of sp) g += `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2 - 8} ${x2} ${y2}" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>`;
      return `<g fill="${c}">${g}</g>`;
    },
    short: (c) => `<path d="M22 104 Q20 46 80 44 Q140 46 138 104 Q132 78 112 72 Q84 82 46 72 Q28 80 22 104Z" fill="${c}"/>`,
    side: (c) => `<path d="M21 108 Q16 44 82 42 Q142 44 139 104 Q136 84 126 76 Q102 66 70 76 Q60 62 46 70 Q28 80 21 108Z" fill="${c}"/><path d="M70 76 Q84 58 112 60" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`,
    /* the fresh fade: a neat top, short sides that fade into skin, a crisp line-up */
    fade: (c) => `<path d="M26 100 Q24 48 80 44 Q136 48 134 100 Q128 74 112 70 Q80 62 48 70 Q32 74 26 100Z" fill="${c}"/><path d="M22 104 Q20 84 28 74 L30 104Z M138 104 Q140 84 132 74 L130 104Z" fill="${c}" opacity=".45"/><path d="M48 70 Q80 58 112 70" stroke="rgba(255,255,255,.14)" stroke-width="4" fill="none"/>`,
    buzz: (c) => `<path d="M22 100 Q22 46 80 45 Q138 46 138 100 Q130 66 80 63 Q30 66 22 100Z" fill="${c}"/>`,
    bald: (c) => `<path d="M24 108 Q20 80 34 66 Q28 92 30 112Z M136 108 Q140 80 126 66 Q132 92 130 112Z" fill="${c}"/>`,
    /* v2: the bride's long hair (a cap + two long curtains) and Mama's bun */
    lady: (c) => `<path d="M16 124 Q12 38 80 36 Q148 38 144 124 L152 206 Q140 218 122 208 L118 116 Q112 78 80 70 Q48 78 42 116 L38 208 Q20 218 8 206Z" fill="${c}"/>`,
    bun: (c) => `<circle cx="80" cy="30" r="24" fill="${c}"/><path d="M22 100 Q22 44 80 43 Q138 44 138 100 Q130 66 80 62 Q30 66 22 100Z" fill="${c}"/>`,
    none: () => "",
    /* kod-njenih: Dino after ten hours on a coach. Screen LEFT = slept flat: a dead-straight wall with pillow creases; screen RIGHT =
       a fan of big locks standing up. Three parts the pose moves on their own: .hflat, .hwild (pivot 96,66), so the head can "turn". */
    slept: (c) => {
      const lock = (deg, len, w, bend, col) => { const a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, ox = 94 + 14 * ux, oy = 66 + 14 * uy, tx = 94 + len * ux, ty = 66 + len * uy, m = 0.56 * len;
        const P = (q, k) => `${(94 + q * ux + k * nx).toFixed(1)} ${(66 + q * uy + k * ny).toFixed(1)}`;
        return `<path d="M${(ox - w * nx).toFixed(1)} ${(oy - w * ny).toFixed(1)} Q${P(m, -w * 0.95 + bend)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${P(m, w * 0.95 + bend)} ${(ox + w * nx).toFixed(1)} ${(oy + w * ny).toFixed(1)}Z" fill="${col}"/>`; };
      const dk = "#54301A", lt = "#80502E";
      const back = [[-112, 92, 20, -10], [-88, 122, 24, 12], [-58, 138, 24, -12], [-30, 132, 24, 12], [-4, 112, 22, -12], [20, 84, 18, 8]].map((q) => lock(...q, dk)).join("");
      const front = [[-100, 106, 22, 12], [-74, 128, 25, -14], [-45, 134, 26, 14], [-17, 124, 25, -12], [8, 96, 22, 12], [32, 66, 18, -6]].map((q) => lock(...q, c)).join("");
      const hi = [[-74, 104, -14], [-45, 110, 14], [-17, 100, -12]].map(([d, l, b]) => { const a = d * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a); return `<path d="M${(94 + 46 * ux).toFixed(1)} ${(66 + 46 * uy).toFixed(1)} Q${(94 + 78 * ux - uy * b * 0.7).toFixed(1)} ${(66 + 78 * uy + ux * b * 0.7).toFixed(1)} ${(94 + l * ux).toFixed(1)} ${(66 + l * uy).toFixed(1)}" stroke="${lt}" stroke-width="6" stroke-linecap="round" fill="none"/>`; }).join("");
      return `<g class="hwild">${back}${front}<circle cx="104" cy="66" r="38" fill="${c}"/><path d="M128 70 Q146 84 142 122 L130 122 Q132 96 118 82Z" fill="${c}"/>${hi}</g>
        <g class="hflat"><path d="M9 132 L9 50 L20 38 L76 27 L100 40 L128 72 Q112 82 92 78 Q66 84 48 80 Q38 84 35 96 L32 132Z" fill="${c}"/><path d="M9 132 L9 50 L20 38 L32 36 L24 62 L22 132Z" fill="${dk}"/><path d="M19 74 L34 70 M18 88 L32 85 M18 102 L30 100 M34 52 L66 43 M40 63 L74 54" stroke="${lt}" stroke-width="4" stroke-linecap="round"/></g>`; },
    /* the same man after Zlatko: a crisp side part, a combed-over top, tight faded sides */
    clean: (c) => `<path d="M22 108 Q18 78 30 62 L38 92Z M138 108 Q142 78 130 62 L122 92Z" fill="${c}" opacity=".5"/><path d="M27 84 Q22 52 46 42 Q60 20 98 24 Q136 28 136 62 Q138 76 132 86 Q126 72 114 70 Q84 74 54 62 Q40 64 36 74 Q30 78 27 84Z" fill="${c}"/><path d="M54 62 Q50 50 56 38" stroke="#54301A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M66 52 Q94 60 124 58 M72 40 Q98 46 126 46" stroke="#80502E" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    /* Zlatko: a bald dome, a grey horseshoe over the ears */
    dome: (c) => `<path d="M18 112 Q12 84 24 68 Q32 78 30 112Z M142 112 Q148 84 136 68 Q128 78 130 112Z" fill="${c}"/><path d="M54 66 Q80 58 106 66 M62 76 Q80 71 98 76" stroke="rgba(0,0,0,.13)" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    /* Lana: long dark hair, a side part, one lock over the shoulder */
    lana: (c) => `<path d="M14 128 Q8 34 82 32 Q152 36 146 128 L152 204 Q138 216 122 206 L120 116 Q118 84 96 66 Q70 88 44 92 Q40 104 41 118 L38 206 Q20 216 8 204Z" fill="${c}"/><path d="M96 66 Q104 50 98 36" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 118 Q22 160 24 196 M134 118 Q138 160 136 196" stroke="rgba(255,255,255,.12)" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    /* ne-javljaj-se (Senad in the chair): HALF DONE, not botched. The viewer-right side (Kenan's side) is already the clean finished
       fade; the viewer-left side is still the overgrown hair he came in with; a neat straight section line between the two. */
    half: (c) => `<path d="M80 44 Q136 48 134 100 Q128 74 112 70 Q98 66 80 66Z" fill="${c}"/><path d="M138 104 Q140 84 132 74 L130 104Z" fill="${c}" opacity=".45"/><path d="M84 65 Q100 64 112 70" stroke="rgba(255,255,255,.14)" stroke-width="4" fill="none"/>
        <g fill="${c}"><path d="M86 8 L86 72 L60 84 L30 90 L20 70 L30 30 L60 8Z"/><circle cx="66" cy="24" r="20"/><circle cx="42" cy="36" r="24"/><circle cx="26" cy="64" r="22"/><circle cx="17" cy="94" r="17"/><circle cx="16" cy="120" r="13"/><circle cx="52" cy="62" r="26"/><circle cx="40" cy="82" r="12"/><circle cx="60" cy="80" r="11"/></g>
        <path d="M86 6 V72" stroke="rgba(255,255,255,.22)" stroke-width="3" stroke-linecap="round"/><path d="M34 34 Q46 22 62 24 M22 66 Q24 52 34 46" stroke="rgba(255,255,255,.14)" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    /* aukcija v4 (Edina): shoulder-length bob, a side part on her left and a fringe swept across to the right temple; the length
       is the back mass (HAIRBK.shoulder, behind the head + ears), so the ears + earrings show */
    shoulder: (c) => `<path d="M20 104 Q14 38 80 36 Q146 38 140 104 Q138 84 128 70 Q104 68 82 62 Q64 58 56 50 Q50 62 38 68 Q26 80 20 104Z" fill="${c}"/><path d="M58 52 Q92 62 128 70" stroke="rgba(0,0,0,.12)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M66 46 Q98 40 124 56" stroke="rgba(255,255,255,.14)" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    /* aukcija: Haris's overgrown mop (months without a cut): a big shaggy mass, a heavy fringe down to the brows, tufts over the ears */
    shag: (c) => `<g fill="${c}"><circle cx="80" cy="50" r="46"/><circle cx="36" cy="66" r="32"/><circle cx="124" cy="66" r="32"/><circle cx="20" cy="104" r="20"/><circle cx="140" cy="104" r="20"/><circle cx="18" cy="130" r="13"/><circle cx="142" cy="130" r="13"/><circle cx="54" cy="24" r="24"/><circle cx="108" cy="22" r="24"/></g><path d="M30 78 Q40 104 52 84 Q60 102 72 82 Q80 100 90 82 Q100 102 110 84 Q120 104 132 78 Z" fill="${c}"/><path d="M60 8 Q50 -14 34 -10 M100 6 Q112 -18 128 -10 M80 2 Q82 -22 72 -30" stroke="${c}" stroke-width="10" stroke-linecap="round" fill="none"/>`,
    /* kviz: dedo's home cut (the pot): a round cap with a dead-straight fringe across the brow and straight sides, a bite out of
       the right side (the one snip that went wrong) */
    /* vrati-reket r4: Tarik's 8th-grade SELF-cut (must read as terrible in a glance): a crooked bowl, the fringe hacked on a steep
       slant in jagged teeth, the viewer-left side long over the ear, the viewer-right side buzzed to stubble, a bald gouge on top
       (bare scalp), two tufts sticking up */
    botched: (c) => `<path d="M14 136 Q8 40 80 36 Q140 38 144 62 L130 60 L124 74 L114 64 L104 82 L94 72 L84 88 L74 80 L64 94 L54 86 L44 102 L36 96 L32 138Z" fill="${c}"/>`
      + `<path d="M144 62 Q150 90 142 116 L128 112 Q132 88 130 64Z" fill="${c}" opacity=".32"/>`
      + `<path d="M74 40 Q92 34 106 44 Q112 58 100 66 Q86 72 76 62 Q66 50 74 40Z" fill="#F4CFAE"/><path d="M80 46 Q90 42 98 48" stroke="rgba(255,255,255,.5)" stroke-width="4" fill="none" stroke-linecap="round"/>`
      + `<path d="M40 44 Q26 22 34 4 M54 38 Q52 14 66 6" stroke="${c}" stroke-width="10" stroke-linecap="round" fill="none"/>`,
    bowl: (c) => `<path d="M18 126 Q12 40 80 38 Q148 40 142 104 L124 112 L124 90 L110 90 L103 74 L96 90 L36 90 L36 126Z" fill="${c}"/><path d="M36 90 H96 M110 90 H124" stroke="rgba(0,0,0,.12)" stroke-width="4"/><path d="M50 48 Q80 40 112 50" stroke="rgba(255,255,255,.2)" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  };
  /* ---------- hair (back view: the head seen from behind) ---------- */
  const HAIRB = {
    shag: (c) => `<g fill="${c}"><circle cx="80" cy="64" r="52"/><circle cx="30" cy="92" r="34"/><circle cx="130" cy="92" r="34"/><circle cx="56" cy="30" r="28"/><circle cx="106" cy="28" r="28"/><circle cx="80" cy="140" r="28"/><circle cx="40" cy="134" r="22"/><circle cx="120" cy="134" r="22"/></g>`,
    curly: (c) => `<g fill="${c}"><circle cx="40" cy="74" r="28"/><circle cx="64" cy="54" r="28"/><circle cx="96" cy="52" r="28"/><circle cx="120" cy="72" r="28"/><circle cx="80" cy="70" r="40"/><circle cx="34" cy="108" r="22"/><circle cx="126" cy="108" r="22"/><circle cx="58" cy="126" r="24"/><circle cx="102" cy="126" r="24"/><circle cx="80" cy="134" r="24"/></g>`,
    fade: (c) => `<path d="M22 112 Q18 46 80 44 Q142 46 138 112 Q128 132 80 132 Q32 132 22 112Z" fill="${c}"/><path d="M26 118 Q80 150 134 118 L132 140 Q80 166 28 140Z" fill="${c}" opacity=".4"/>`,
    buzz: (c) => `<path d="M22 112 Q18 46 80 44 Q142 46 138 112 Q128 150 80 152 Q32 150 22 112Z" fill="${c}"/>`,
  };
  HAIRB.long = HAIRB.curly; HAIRB.lady = (c) => `<path d="M14 120 Q10 38 80 36 Q150 38 146 120 L152 214 Q80 232 8 214Z" fill="${c}"/>`; HAIRB.bun = (c) => `<circle cx="80" cy="34" r="24" fill="${c}"/>` + HAIRB.buzz(c);
  /* ja-sam-prvi: the wild mop from behind (they waited all day): a big mop + strands sticking out */
  HAIRB.wild = (c) => `<g fill="${c}"><circle cx="80" cy="64" r="50"/><circle cx="30" cy="92" r="34"/><circle cx="130" cy="92" r="34"/><circle cx="22" cy="138" r="26"/><circle cx="138" cy="138" r="26"/><circle cx="56" cy="28" r="28"/><circle cx="106" cy="26" r="28"/><circle cx="80" cy="150" r="30"/><circle cx="46" cy="160" r="22"/><circle cx="114" cy="160" r="22"/></g>`
    + [[-6, 60, -34, 40], [166, 60, 194, 40], [40, -6, 26, -34], [120, -6, 136, -36], [80, -16, 84, -46], [-4, 130, -30, 132], [164, 130, 190, 134]].map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2 - 8} ${x2} ${y2}" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>`).join(""); HAIRB.short = HAIRB.buzz; HAIRB.side = HAIRB.buzz;

  /* aukcija v4: hair that hangs BEHIND the head (drawn first in the head group, under the ears): Edina's bob down to her shoulders,
     the ends flipped out; open in the middle so it never covers the neck */
  /* aukcija v4: hair that hangs BEHIND the head: Edina's bob down to her shoulders, the ends flipped out; open in the middle so it
     never covers the neck. Two parts: HAIRBK = the top (inside the head group, under the ears: it turns with the head) and
     HAIRLO = the two locks below the ears (in the upper group BEFORE the arms, so a raised arm stays in front of the hair:
     with the locks in the head group the hair hid her arm under the tea towel). They overlap at y 120–160 (near the head pivot). */
  const HAIRBK = {
    shoulder: (c) => `<path d="M8 118 Q4 34 80 30 Q156 34 152 118 L153 160 L114 160 L114 150 L46 150 L46 160 L7 160Z" fill="${c}"/>`,
  };
  const HAIRLO = {
    shoulder: (c) => `<path d="M8 120 L4 174 Q0 198 20 198 Q36 198 42 184 L46 150 L46 120Z M152 120 L156 174 Q160 198 140 198 Q124 198 118 184 L114 150 L114 120Z" fill="${c}"/><path d="M14 150 Q12 176 20 190 M146 150 Q148 176 140 190" stroke="rgba(0,0,0,.12)" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  };
  HAIRB.dome = (c) => `<path d="M16 96 Q14 140 38 154 Q80 170 122 154 Q146 140 144 96 Q138 118 120 126 Q80 138 40 126 Q22 118 16 96Z" fill="${c}"/><path d="M52 140 V154 M80 144 V160 M108 140 V154" stroke="rgba(0,0,0,.10)" stroke-width="4" stroke-linecap="round"/>`;
  HAIRB.shoulder = (c) => `<path d="M10 118 Q6 36 80 32 Q154 36 150 118 L156 176 Q158 200 136 200 L24 200 Q2 200 4 176Z" fill="${c}"/>`;

  /* ---------- tops (over the torso) ---------- */
  const quilt = (c) => [212, 236, 260, 284].map((y) => `<path d="M32 ${y} Q80 ${y + 7} 128 ${y}" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join("");
  const TOP = {
    tee: (id, L) => `<path d="M62 186 Q80 200 98 186" fill="none" stroke="${L.acc2 || dark}" stroke-width="7" stroke-linecap="round"/>`,
    /* the puffer: quilted, a zip, a high collar */
    puffer: (id, L) => `${quilt("rgba(0,0,0,.14)")}<path d="M80 196 V306" stroke="rgba(0,0,0,.2)" stroke-width="3"/>
          <path d="M50 196 Q50 176 80 176 Q110 176 110 196 L106 204 Q80 196 54 204Z" fill="${L.shirt}"/><path d="M54 204 Q80 196 106 204" stroke="rgba(0,0,0,.14)" stroke-width="3" fill="none"/>`,
    /* the wool coat: lapels, two buttons, longer hem */
    coat: (id, L) => `<path d="M60 186 L80 226 L100 186" fill="${L.acc2 || "#E9E4D8"}"/><path d="M60 186 L72 240 L80 226Z M100 186 L88 240 L80 226Z" fill="rgba(0,0,0,.14)"/>
          <circle cx="80" cy="258" r="4" fill="rgba(0,0,0,.3)"/><circle cx="80" cy="282" r="4" fill="rgba(0,0,0,.3)"/>`,
    /* Mama: an open cardigan over a cream blouse, pearls */
    cardigan: (id, L) => `<path d="M64 186 Q80 194 96 186 L94 306 L66 306Z" fill="${L.acc2 || "#F4EEE2"}"/>
          <path d="M64 186 L66 306 M96 186 L94 306" stroke="rgba(0,0,0,.14)" stroke-width="3"/>
          ${[214, 240, 266, 292].map((y) => `<circle cx="61" cy="${y}" r="3.2" fill="rgba(255,255,255,.55)"/>`).join("")}
          <g fill="#FBF6EC">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => { const a = Math.PI * (0.15 + 0.7 * k / 8); return `<circle cx="${(80 - 22 * Math.cos(a)).toFixed(1)}" cy="${(188 + 16 * Math.sin(a)).toFixed(1)}" r="4"/>`; }).join("")}</g>`,
    /* Tata: a knit sweater with a band of zigzag */
    sweater: (id, L) => `<path d="M58 186 Q80 200 102 186" fill="none" stroke="${L.acc2 || dark}" stroke-width="9" stroke-linecap="round"/>
          <path d="M33 232 L43 242 L53 232 L63 242 L73 232 L83 242 L93 232 L103 242 L113 232 L123 242 L128 236" stroke="${L.acc2 || "#E8D9B8"}" stroke-width="5" fill="none" stroke-linejoin="round"/>
          <path d="M32 296 H128" stroke="rgba(0,0,0,.14)" stroke-width="8"/>`,
    /* kod-njenih: Zlatko at home: an open cardigan over a cream shirt, wooden buttons, no pearls */
    cardiganM: (id, L) => `<path d="M62 186 Q80 194 98 186 L94 306 L66 306Z" fill="${L.acc2 || "#F4EEE2"}"/><path d="M62 186 L80 206 L98 186" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="4"/><path d="M62 186 L66 306 M98 186 L94 306" stroke="rgba(0,0,0,.18)" stroke-width="4"/>${[222, 250, 278].map((y) => `<circle cx="59" cy="${y}" r="4" fill="#E7C266"/>`).join("")}<path d="M34 262 H52 M108 262 H126" stroke="rgba(0,0,0,.16)" stroke-width="4"/>`,
    shirt: (id, L) => `<path d="M66 186 L80 204 L94 186" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="4"/><path d="M80 204 V250" stroke="rgba(0,0,0,.16)" stroke-width="3"/><circle cx="80" cy="218" r="3" fill="rgba(0,0,0,.22)"/><circle cx="80" cy="234" r="3" fill="rgba(0,0,0,.22)"/>`,
  };
  /* v2: the wedding: a dark suit with a bow tie + a white flower; the bride's dress (the skirt covers the legs) */
  TOP.suit = (id, L) => TOP.coat(id, L) + `<path d="M66 184 L80 192 L66 200Z M94 184 L80 192 L94 200Z" fill="#141414"/><circle cx="80" cy="192" r="4.5" fill="#141414"/><circle cx="104" cy="214" r="7" fill="#F2EFE6"/><circle cx="104" cy="214" r="3" fill="#E7C266"/>`;
  TOP.dress = (id, L) => `<path d="M34 282 Q80 292 126 282 L150 428 Q80 444 10 428Z" fill="${L.shirt}"/><path d="M110 286 L150 428 Q136 432 122 434 L102 290Z" fill="rgba(0,0,0,.06)"/><path d="M36 282 Q80 294 124 282" stroke="${L.acc2 || "#E7C266"}" stroke-width="6" fill="none"/>`;
  /* aukcija: the hoodie (Haris): the hood folded behind the neck, two drawstrings, the kangaroo pocket, a ribbed hem */
  TOP.hoodie = (id, L) => `<path class="hoodCol" d="M44 196 Q46 170 80 170 Q114 170 116 196 Q100 186 80 186 Q60 186 44 196Z" fill="${L.acc2 || "rgba(0,0,0,.18)"}"/><path d="M70 190 V232 M90 190 V232" stroke="#F2EFE6" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="234" r="4" fill="#F2EFE6"/><circle cx="90" cy="234" r="4" fill="#F2EFE6"/>
          <path d="M48 256 H112 L120 292 H40Z" fill="rgba(0,0,0,.12)"/><path d="M32 294 H128" stroke="rgba(0,0,0,.16)" stroke-width="10"/>`;
  /* frizer-me-ostavio-b: Kemo's gold chain (L.chain) over a tee */
  const teeTop = TOP.tee;
  TOP.tee = (id, L) => teeTop(id, L) + (L.chain ? `<path d="M58 188 Q80 236 102 188" fill="none" stroke="#E7C266" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="226" r="7" fill="#E7C266"/>` : "");
  /* frizer-me-ostavio-b: the lap phone's screen in miniature: Leo's storiju (the shop, Leo laughing in his green apron, the client
     in the cape) or the dark DM thread (blue bubbles); st.pscr 0/1 picks one */
  const PSCR = {
    story: `<rect x="60" y="220" width="40" height="68" rx="6" fill="#F3EFE0"/><rect x="62" y="223" width="36" height="2" rx="1" fill="#9a958a"/><rect x="62" y="223" width="24" height="2" rx="1" fill="#fff"/><path d="M80 268 V240 Q80 230 90 230 Q100 230 100 240 V268Z" fill="#D9B45E"/><path d="M83 268 V241 Q83 233 90 233 Q97 233 97 241 V268Z" fill="#CFE3EA"/><rect x="60" y="276" width="40" height="12" fill="#C4955F"/><path d="M80 262 Q90 258 99 262 L101 282 Q90 286 79 282Z" fill="#F7F7F3"/><circle cx="90" cy="254" r="5.5" fill="#E4AE84"/><circle cx="90" cy="250" r="5" fill="#4a3020"/><rect x="64" y="258" width="14" height="22" rx="4" fill="#F4F4F0"/><rect x="66" y="263" width="10" height="17" rx="2" fill="#1E6B47"/><circle cx="71" cy="250" r="7" fill="#E4AE84"/><path d="M64.5 251 Q71 261 77.5 251 Q77 257 71 259 Q65 257 64.5 251Z" fill="#1a1310"/><path d="M68 252 Q71 255 74 252" stroke="#fff" stroke-width="1.4" fill="none"/><rect x="83" y="276" width="15" height="7" rx="2" fill="#FBF8F0"/>`,
    dm: `<rect x="60" y="220" width="40" height="68" rx="6" fill="#0b0b0d"/><rect x="60" y="220" width="40" height="10" rx="4" fill="#1c1c20"/>${[234, 242, 250, 258, 266].map((y, i) => `<rect x="${i % 2 ? 76 : 72}" y="${y}" width="${i % 2 ? 20 : 24}" height="5.5" rx="2.7" fill="#4C5BD4"/>`).join("")}<rect x="62" y="278" width="36" height="7" rx="3.5" fill="#26262B"/>`,
  };
  const LONG = { jackN: 1, roll: 1, work: 1, knit: 1, checkS: 1, woolJ: 1, senW: 1, cardiganM: 1, puffer: 1, coat: 1, cardigan: 1, sweater: 1, hoodie: 1, suit: 1 };
  const SLEEVE = {
    puffer: (x) => `<path d="M${x} 222 H${x + 26} M${x} 252 H${x + 26} M${x} 280 H${x + 26}" stroke="rgba(0,0,0,.14)" stroke-width="3.5"/><rect x="${x + 1}" y="286" width="24" height="12" rx="5" fill="rgba(0,0,0,.18)"/>`,
    coat: (x) => `<rect x="${x + 1}" y="282" width="24" height="10" rx="4" fill="rgba(0,0,0,.14)"/>`,
    cardigan: (x) => `<rect x="${x + 1}" y="286" width="24" height="10" rx="4" fill="rgba(255,255,255,.2)"/>`,
    cardiganM: (x) => `<rect x="${x + 1}" y="284" width="24" height="12" rx="4" fill="rgba(0,0,0,.16)"/>`,
    sweater: (x) => `<rect x="${x + 1}" y="284" width="24" height="12" rx="4" fill="rgba(0,0,0,.14)"/>`,
    tee: (x) => `<rect x="${x}" y="236" width="26" height="6" rx="2" fill="${dark}"/>`,
    shirt: () => "",
    hoodie: (x) => `<rect x="${x + 1}" y="284" width="24" height="12" rx="5" fill="rgba(0,0,0,.16)"/>`,
    suit: (x) => `<rect x="${x + 1}" y="282" width="24" height="10" rx="4" fill="rgba(255,255,255,.85)"/>`,
  };

  /* look: { shirt, skin, hair, hairC, beard, beardC, stache, apron, pants, top, acc2, scarf, beanie, headscarf, glasses, clipper } */
  function arm(L, side, sk) {
    const x = side ? 122 : 14, sh = L.shirt, long = LONG[L.top];
    return `<g class="arm${side ? "R" : "L"}">${long ? "" : `<rect x="${x + 2}" y="240" width="22" height="60" rx="11" fill="${sk}"/>`}<rect x="${x}" y="190" width="26" height="${long ? 108 : 60}" rx="12" fill="${sh}"/>${L.top && SLEEVE[L.top] ? SLEEVE[L.top](x, L) : ""}<circle cx="${x + 13}" cy="304" r="12" fill="${sk}"/>${L.clipper && (L.clipper === "L" ? !side : side) ? `<g class="clip"><rect x="${x + 2}" y="292" width="22" height="46" rx="8" fill="#3d4146"/><rect x="${x + 6}" y="300" width="5" height="16" rx="2.5" fill="#C8343B"/><path d="M${x + 1} 336 H${x + 25} L${x + 23} 346 H${x + 3}Z" fill="#c9ced3"/><path d="M${x + 5} 346 v4 M${x + 10} 346 v4 M${x + 15} 346 v4 M${x + 20} 346 v4" stroke="#8E979D" stroke-width="2.5"/><circle cx="${x + 13}" cy="304" r="12" fill="${sk}"/></g>` : ""}${L.mitten ? `<circle cx="${x + 13}" cy="304" r="13" fill="${L.mitten}"/>` : ""}</g>`;
  }
  function legs(L) {
    const pants = L.pants || "#1F2B48", dk = "#1c1c1c", boot = L.boot || dk;
    return `<ellipse class="lshad" cx="80" cy="432" rx="66" ry="9" fill="rgba(0,0,0,.16)"/>
        <g class="legs">
          <g class="legL"><rect x="50" y="298" width="27" height="122" rx="9" fill="${pants}"/><path d="M58 312 V414" stroke="rgba(255,255,255,.12)" stroke-width="2"/><ellipse cx="60" cy="424" rx="22" ry="10" fill="${boot}"/></g>
          <g class="legR"><rect x="83" y="298" width="27" height="122" rx="9" fill="${pants}"/><path d="M102 312 V414" stroke="rgba(255,255,255,.12)" stroke-width="2"/><ellipse cx="100" cy="424" rx="22" ry="10" fill="${boot}"/></g>
        </g>`;
  }
  const scarfF = (c) => `<path d="M48 184 Q80 206 112 184 L114 202 Q80 224 46 202Z" fill="${c}"/><path d="M60 204 L54 266 Q64 270 74 266 L76 208Z" fill="${c}"/><path d="M54 254 H74 M55 260 H73" stroke="rgba(255,255,255,.35)" stroke-width="2.5"/><path d="M48 184 Q80 206 112 184" stroke="rgba(0,0,0,.12)" stroke-width="3" fill="none"/>`;
  const beanieF = (c) => `<path d="M22 92 Q20 34 80 32 Q140 34 138 92Z" fill="${c}"/><path d="M38 58 V88 M58 44 V88 M80 40 V88 M102 44 V88 M122 58 V88" stroke="rgba(0,0,0,.12)" stroke-width="4"/><rect x="18" y="80" width="124" height="22" rx="11" fill="${c}"/><rect x="18" y="80" width="124" height="22" rx="11" fill="rgba(255,255,255,.16)"/><circle cx="80" cy="26" r="14" fill="#F2EFE6"/>`;
  const headscarfBack = (c) => `<path d="M12 110 Q8 30 80 26 Q152 30 148 110 L156 214 Q80 236 4 214Z" fill="${c}"/>`;
  const headscarfFront = (c, d) => `<path fill-rule="evenodd" d="M10 112 Q8 28 80 24 Q152 28 150 112 Q150 160 120 178 L40 178 Q10 160 10 112Z M80 52 Q36 54 34 108 Q36 160 80 168 Q124 160 126 108 Q124 54 80 52Z" fill="${c}"/>
        <g fill="${d}">${[[40, 40], [64, 32], [96, 32], [120, 40], [22, 80], [138, 80], [20, 124], [140, 124], [80, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join("")}</g>
        <path d="M34 108 Q36 54 80 52 Q124 54 126 108" stroke="${d}" stroke-width="5" fill="none"/>`;

  /* brojim-glave: the eyes. L.eyeR = radius (12), L.iris = colour round the pupil, L.eyeY = lower eyes (a child). The pupil is CUT by the edge of the white, so it can go right into the corner; st.lid 0..1 = the upper lid comes down over it */
  const pupil = (x, y, L, k) => `<g class="${k}">${L.iris ? `<circle cx="${x}" cy="${y}" r="${L.pupR ? L.pupR + 2.4 : 8.6}" fill="${L.iris}"/>` : ""}<circle cx="${x}" cy="${y}" r="${L.pupR || 6.5}" fill="#1b1b1b"/><circle cx="${x + 2}" cy="${y - 3}" r="2.1" fill="#fff"/></g>`;
  const eye1 = (id, n, x, y, rx, ry, L, k, pc) => `<clipPath id="ey${n}_${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff"/><g clip-path="url(#ey${n}_${id})"><g class="${pc}">${pupil(x + 1, y + 1.5, L, k)}</g><g class="lidM" transform="translate(0 -40)"><rect x="${x - rx - 4}" y="${y - ry - 40}" width="${2 * rx + 8}" height="40" fill="${L.lidC || L.skin || SKIN.a}"/><rect x="${x - rx - 4}" y="${y - ry - 40}" width="${2 * rx + 8}" height="40" fill="rgba(120,50,20,.13)"/><rect x="${x - rx - 4}" y="${y - ry - 3.6}" width="${2 * rx + 8}" height="3.8" fill="#1b1b1b"/></g></g><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#2a2a2a" stroke-width="${L.eyeR ? 2 : 1.5}"/>`;
  const eyesF = (id, L) => { const r = L.eyeR || 12, y = 106; return eye1(id, "L", 60, y, r, r, L, "pupL", "pup") + eye1(id, "R", 100, y, r, r, L, "pupR", "pup2"); };
  /* view "q" = the head turned three quarters to the viewer's RIGHT: near eye at x 92, far eye (narrower) at x 126, a nose that sticks out, the mouth at x 112. Every mood of the front face exists here too */
  const QX = [92, 126], KID = [0.8, 0.7];   /* a child: head as it is, everything below the neck smaller (feet at box y 356 instead of 432) */
  function faceQ(id, L) {
    const bc = L.browC || "#2a1d15", bw = L.browW || 5, r = L.eyeR || 12, sk = L.skin || SKIN.a, mc = "#5a2a22", br = (k, a, b, w = bw) => `<g class="${k}" opacity="0" fill="none" stroke="${bc}" stroke-width="${w}" stroke-linecap="round"><path d="${a}"/><path d="${b}" stroke-width="${w * 0.92}"/></g>`;
    return `<g class="facemv"><g class="cheeks"><ellipse cx="80" cy="131" rx="11" ry="7" fill="#F08F7D" opacity="${L.cheekO ?? .45}"/><ellipse cx="133" cy="129" rx="6" ry="6.5" fill="#F08F7D" opacity="${L.cheekO ?? .4}"/></g>
      <g class="eyesO">${eye1(id, "L", QX[0], 106, r, r, L, "pq", "pup")}${eye1(id, "R", QX[1], 106, r * 0.74, r * 0.97, L, "pq", "pup2")}</g>
      <g class="eyesH" opacity="0" fill="none" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"><path d="M80 110 Q92 97 104 110"/><path d="M118 110 Q126 98 135 109"/></g><g class="eyesC" opacity="0" fill="none" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"><path d="M80 108 H104"/><path d="M118 108 H135"/></g>
      ${br("browN", "M78 85 Q92 77 106 85", "M118 85 Q127 78 136 85")}${br("browU", "M78 78 Q92 68 106 77", "M118 77 Q127 69 136 77")}${br("browS", "M78 88 L105 80", "M118 79 L136 87")}${br("browA", "M78 81 L105 90", "M118 90 L136 82")}${br("browF", "M77 80 L106 93", "M117 93 L136 81", bw + 1)}${br("browK", "M77 77 Q92 64 107 75", "M117 87 L136 88")}
      <g class="lidK" opacity="0"><path d="M75 106 Q92 78 109 106Z M115 106 Q126 80 138 106Z" fill="${sk}"/><path d="M78 105.5 H107 M116 105.5 H136" stroke="#1b1b1b" stroke-width="4" stroke-linecap="round"/></g>
      ${L.faceAddQ || ""}
      <path d="M110 108 Q129 111 131.5 121 Q131 130 118 129.5 Q109 129 107 123" fill="${sk}"/><path d="M118 110 Q130 113 131.5 121 Q131 130 118 129.5 Q111 129 108 124" fill="none" stroke="rgba(110,45,15,.42)" stroke-width="3" stroke-linecap="round"/><ellipse cx="123" cy="118" rx="4.4" ry="3" fill="#fff" opacity=".28"/>
      <g class="mouths" transform="translate(40.5 1) scale(.9 1)">${mouths(mc, 4.8)}</g></g>`;
  }
  const mouths = (mc, mw) => `<path class="mS" d="M64 138 Q80 152 96 138" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/><path class="mK" opacity="0" d="M66 144 Q82 148 96 134" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/><g class="mG" opacity="0"><path d="M60 134 Q80 164 100 134Z" fill="#4a1f1a"/><path d="M63 135 L97 135 L95 141 L65 141Z" fill="#fff"/></g><path class="mP" opacity="0" d="M70 145 Q80 141 90 145" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/><path class="mF" opacity="0" d="M68 144 H92" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/><path class="mD" opacity="0" d="M66 148 Q80 136 94 148" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/><path class="mW" opacity="0" d="M64 145 Q70 139 76 145 Q82 151 88 145 Q93 140 97 144" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="mN" opacity="0"><path d="M80 125 Q99 125 107 156 Q110 169 97 166 Q80 160 63 166 Q50 169 53 156 Q61 125 80 125Z" fill="#4a1f1a"/><path d="M62 160 Q80 143 98 160 Q80 155 62 160Z" fill="#D9675A"/><path d="M68 131 Q80 125 92 131 L90 136 Q80 131 70 136Z" fill="#fff"/></g><g class="mL" opacity="0"><path d="M54 128 Q80 121 106 128 Q104 168 80 169 Q56 168 54 128Z" fill="#4a1f1a"/><path d="M58 129 Q80 123 102 129 L100 137 Q80 132 60 137Z" fill="#fff"/><path d="M64 157 Q80 147 96 157 Q90 167 80 167 Q70 167 64 157Z" fill="#D9675A"/></g><g class="mT" opacity="0"><ellipse cx="80" cy="144" rx="12" ry="10" fill="#4a1f1a"/><ellipse cx="80" cy="150" rx="7" ry="3.5" fill="#D9675A"/></g>${whistle}`;
  const whistle = `<g class="mO" opacity="0"><ellipse cx="80" cy="143" rx="9.5" ry="8.5" fill="#D98272"/><ellipse cx="80" cy="143" rx="4.6" ry="4.2" fill="#4a1f1a"/></g>`;
  function svg(id, L) {
    const sk = L.skin || SKIN.a, sh = L.shirt;
    const bc = L.beardC || L.hairC || "#2a1d15";
    const beard = L.beard === "wild"
      ? `<path d="M18 100 Q14 196 80 204 Q146 196 142 100 Q132 130 112 140 Q96 132 80 134 Q64 132 48 140 Q28 130 18 100Z" fill="${bc}"/><g fill="${bc}"><circle cx="40" cy="176" r="14"/><circle cx="80" cy="200" r="14"/><circle cx="120" cy="176" r="14"/></g><path d="M56 140 Q80 128 104 140 Q96 150 80 146 Q64 150 56 140Z" fill="${bc}"/>`
      : L.beard ? `<path d="M24 104 Q24 172 80 176 Q136 172 136 104 Q128 128 112 136 Q96 128 80 130 Q64 128 48 136 Q32 128 24 104Z" fill="${bc}"/><path d="M58 138 Q80 128 102 138 Q96 146 80 142 Q64 146 58 138Z" fill="${bc}"/>` : "";
    const walrus = L.walrus ? `<g class="stG"><path d="M80 122 Q62 112 40 122 Q18 132 8 158 Q8 170 22 168 Q36 164 46 156 Q64 164 80 150 Q96 164 114 156 Q124 164 138 168 Q152 170 152 158 Q142 132 120 122 Q98 112 80 122Z" fill="${L.walrus}"/><path d="M80 126 V148 M62 126 Q50 136 40 150 M98 126 Q110 136 120 150 M46 128 Q32 138 22 156 M114 128 Q128 138 138 156" stroke="rgba(0,0,0,.14)" stroke-width="3.5" fill="none" stroke-linecap="round"/></g><ellipse cx="80" cy="119" rx="15" ry="12" fill="${L.noseC || sk}"/><path d="M70 126 Q80 132 90 126" stroke="rgba(0,0,0,.18)" stroke-width="3" fill="none" stroke-linecap="round"/>` : "";
    const stache = walrus ? walrus : L.stache ? `<path d="M54 136 Q66 124 80 132 Q94 124 106 136 Q94 142 80 138 Q66 142 54 136Z" fill="${L.stache}"/>` : "";
    const apron = L.apronL ? `<path d="M42 208 L118 208 L132 300 L130 404 Q80 414 30 404 L28 300Z" fill="${L.apronL}"/><path d="M50 208 L56 186 M110 208 L104 186" stroke="${L.apronL}" stroke-width="9"/><path d="M28 296 Q80 306 132 296" stroke="rgba(0,0,0,.18)" stroke-width="5" fill="none"/><rect x="62" y="232" width="36" height="24" rx="4" fill="rgba(0,0,0,.16)"/><path d="M70 232 V222 M80 232 V216 M90 232 V222" stroke="#c9ced3" stroke-width="4"/><path d="M34 330 H62 V366 H36Z M98 330 H126 L124 366 H98Z" fill="rgba(0,0,0,.10)"/>` : L.apron ? `<path d="M40 206 L120 206 L124 318 L36 318Z" fill="${L.apron}"/><path d="M52 206 L56 186 M108 206 L104 186" stroke="${L.apron}" stroke-width="8"/><rect x="66" y="236" width="28" height="18" rx="3" fill="rgba(0,0,0,.14)"/><path d="M72 236 V230 M80 236 V226 M88 236 V230" stroke="#c9ced3" stroke-width="3"/>` : "";
    /* aukcija v4 (Edina): a matte lip colour on the mouth lines, lashes at the outer eye corners, thinner brows, small gold earrings */
    const mc = L.lipC || "#5a2a22", mw = L.lipC ? 6 : 4.5, bw = L.browW || 5;
    const lash = L.lashes ? `<path d="M48 101 L40 95 M50 97 L44 89 M112 101 L120 95 M110 97 L116 89" stroke="#1b1b1b" stroke-width="3.5" stroke-linecap="round" fill="none"/>` : "";
    const ear = L.earrings ? `<g fill="${L.earrings}"><circle cx="20" cy="123" r="4"/><circle cx="20" cy="135" r="6.5"/><circle cx="140" cy="123" r="4"/><circle cx="140" cy="135" r="6.5"/></g>` : "";
    const glasses = L.glasses ? `<g fill="none" stroke="#3a2a22" stroke-width="4"><circle cx="60" cy="106" r="17"/><circle cx="100" cy="106" r="17"/><path d="M77 104 Q80 100 83 104 M43 102 L26 98 M117 102 L134 98"/></g>` : "";
    const KB = L.kid ? [`<g transform="translate(80 178) scale(${KID[0]} ${KID[1]}) translate(-80 -178)">`, "</g>"] : ["", ""];
    return `<ellipse class="shad" cx="80" cy="432" rx="0" ry="0"/>${KB[0]}${legs(L)}${KB[1]}
        <g class="upper">${KB[0]}${L.back || ""}
          ${L.headscarf ? headscarfBack(L.headscarf) : ""}
          ${!L.headscarf && HAIRLO[L.hair] ? HAIRLO[L.hair](L.hairC || "#2a1d15") : ""}
          <g class="armsDown">${arm(L, 0, sk)}${arm(L, 1, sk)}</g>
          <rect x="68" y="160" width="24" height="34" fill="${sk}"/>
          <path d="${TORSO}" fill="${sh}"/>
          <path d="M112 188 Q130 192 130 218 L128 306 L108 306Z" fill="${shade}"/>
          ${L.hood ? `<clipPath id="hcB-${id}" clipPathUnits="userSpaceOnUse"><rect x="-40" y="-120" width="240" height="360"/></clipPath><clipPath id="hcF-${id}" clipPathUnits="userSpaceOnUse"><path class="hoodFR" d="M0 0Z"/></clipPath><clipPath id="hcH-${id}" clipPathUnits="userSpaceOnUse"><path class="hoodHR" d="M-200 -200 H360 V500 H-200Z"/></clipPath><g clip-path="url(#hcB-${id})"><g class="hoodB" opacity="0"><path d="M34 214 Q18 198 10 162 Q0 120 6 84 Q16 22 80 14 Q144 22 154 84 Q160 120 150 162 Q142 198 126 214 Q80 228 34 214Z" fill="${L.shirt}"/><path d="M126 34 Q154 62 154 112 Q154 172 126 214 L114 216 Q140 172 141 112 Q140 64 126 34Z" fill="${shade}"/></g></g>` : ""}
          ${L.top ? TOP[L.top](id, L) : TOP.shirt(id, L)}
          ${apron}
          ${L.pillow ? `<path d="M40 170 Q38 214 80 218 Q122 214 120 170" stroke="${L.pillow}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M48 184 Q50 206 80 209 Q110 206 112 184" stroke="rgba(255,255,255,.22)" stroke-width="5" fill="none" stroke-linecap="round"/>` : ""}
          ${L.tie ? `<path d="M72 188 L88 188 L84 198 L76 198Z" fill="${L.tie}"/><path d="M76 198 L84 198 L90 262 L80 274 L70 262Z" fill="${L.tie}"/><path d="M66 186 L80 196 L94 186" fill="none" stroke="#fff" stroke-width="5"/>` : ""}
          ${L.scarf ? scarfF(L.scarf) : ""}
          ${L.belt === false ? "" : `<rect x="32" y="294" width="96" height="14" fill="${L.beltC || "#4A3020"}"/>`}
          <g class="snowS" opacity="0"><path d="M34 204 Q40 186 60 186 L62 192 Q44 194 38 210Z M126 204 Q120 186 100 186 L98 192 Q116 194 122 210Z" fill="#F7F9FB"/></g>
          <g class="armMe" opacity="0"><rect x="122" y="190" width="26" height="72" rx="12" fill="${sh}"/><path d="M136 256 Q124 236 100 226" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/><circle cx="96" cy="224" r="13" fill="${sk}"/><rect x="74" y="216" width="22" height="9" rx="4.5" fill="${sk}"/></g>
          <g class="armsPhone" opacity="0">
            <rect x="14" y="190" width="26" height="56" rx="12" fill="${sh}"/><rect x="120" y="190" width="26" height="56" rx="12" fill="${sh}"/>
            <path d="M27 240 Q30 268 62 266" stroke="${sh}" stroke-width="24" stroke-linecap="round" fill="none"/>
            <path d="M133 240 Q130 268 98 266" stroke="${sh}" stroke-width="24" stroke-linecap="round" fill="none"/>
            <rect x="56" y="214" width="48" height="80" rx="9" fill="#141414"/>
            <rect class="pscr" x="60" y="220" width="40" height="68" rx="6" fill="#F2EFE6"/>
            ${L.phoneScr ? `<g class="pS1">${PSCR.story}</g><g class="pS2" opacity="0">${PSCR.dm}</g>` : `<rect x="64" y="226" width="32" height="8" rx="3" fill="#2f7a4a"/><rect x="64" y="240" width="22" height="6" rx="3" fill="#cfc8bb"/><rect x="70" y="252" width="26" height="6" rx="3" fill="#cfc8bb"/><rect x="64" y="264" width="18" height="6" rx="3" fill="#cfc8bb"/>`}
            <circle cx="62" cy="266" r="12" fill="${sk}"/><circle cx="98" cy="266" r="12" fill="${sk}"/>
          </g>
          ${KB[1]}${L.view === "q" ? `<g class="head">${L.headBack || ""}${L.ear === false ? "" : ""}<circle cx="80" cy="106" r="60" fill="${sk}"/><path d="M30 136 Q52 168 96 164 Q60 150 44 118Z" fill="rgba(0,0,0,.07)"/>${L.earQ ? `<g class="ears"><circle cx="42" cy="114" r="12.5" fill="${sk}"/><path d="M38 108 Q47 108 46 117 Q44 122 40 121" stroke="rgba(110,45,15,.35)" stroke-width="3" fill="none" stroke-linecap="round"/></g>` : ""}<circle class="flush" cx="86" cy="112" r="54" fill="#E0503F" opacity="0"/>${L.hairUnder || ""}${faceQ(id, L)}${L.headTop || ""}</g>` : `<g class="head">
            ${L.headBack || ""}${!L.headscarf && HAIRBK[L.hair] ? HAIRBK[L.hair](L.hairC || "#2a1d15", L) : ""}
            ${L.hood ? `<path class="hoodIn" opacity="0" d="M80 50 Q34 52 32 112 Q34 168 80 176 Q126 168 128 112 Q126 52 80 50Z" fill="rgba(0,0,0,.38)"/>` : ""}
            <g class="ears"><circle cx="22" cy="110" r="12" fill="${sk}"/><circle cx="138" cy="110" r="12" fill="${sk}"/><circle cx="20" cy="111" r="6" fill="rgba(0,0,0,.10)"/><circle cx="140" cy="111" r="6" fill="rgba(0,0,0,.10)"/></g>
            <circle cx="80" cy="106" r="60" fill="${sk}"/>
            ${ear}
            <circle class="flush" cx="80" cy="112" r="56" fill="#E0503F" opacity="0"/>
            <path d="M110 56 Q140 80 138 118 Q132 150 104 162 Q128 128 110 56Z" fill="rgba(0,0,0,.07)"/>
            ${L.headscarf ? "" : L.hood ? `<g class="hairF" clip-path="url(#hcH-${id})">${HAIR[L.hair || "short"](L.hairC || "#2a1d15", L)}</g>` : HAIR[L.hair || "short"](L.hairC || "#2a1d15", L)}
            ${L.hood ? `<g class="hoodF" opacity="0" clip-path="url(#hcF-${id})"><g fill="${L.hairC || "#2a1d15"}"><circle cx="50" cy="66" r="13"/><circle cx="66" cy="58" r="14"/><circle cx="84" cy="56" r="14"/><circle cx="101" cy="59" r="13"/><circle cx="114" cy="68" r="11"/></g><path d="M80 50 Q34 52 32 112 Q34 168 80 176 Q126 168 128 112 Q126 52 80 50Z" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="14"/><path fill-rule="evenodd" d="M14 124 Q10 28 80 22 Q150 28 146 124 Q144 176 122 200 L38 200 Q16 176 14 124Z M80 50 Q34 52 32 112 Q34 168 80 176 Q126 168 128 112 Q126 52 80 50Z" fill="${L.shirt}"/><path d="M108 32 Q146 52 146 124 Q144 176 122 200 L112 200 Q134 172 134 118 Q132 66 108 32Z" fill="rgba(0,0,0,.10)"/><path d="M80 23 V49" stroke="rgba(0,0,0,.14)" stroke-width="3" stroke-linecap="round"/></g>` : ""}
            ${L.cap ? `<path d="M24 90 Q22 40 80 38 Q138 40 136 90Z" fill="${L.cap}"/><path d="M24 90 Q80 78 136 90 L150 98 Q80 84 18 96Z" fill="${L.capB || "#141414"}"/><circle cx="80" cy="40" r="6" fill="${L.capB || "#141414"}"/>` : ""}
            ${L.beanie ? (L.noPom ? beanieF(L.beanie).replace(/<circle[^>]*\/>/g, "") : beanieF(L.beanie)) : ""}
            ${L.helmet ? `<path d="M14 104 Q10 22 80 18 Q150 22 146 104 L146 118 Q80 108 14 118Z" fill="${L.helmet}"/><path d="M34 54 Q80 30 126 54" stroke="rgba(255,255,255,.3)" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 112 Q80 100 146 112" stroke="rgba(0,0,0,.18)" stroke-width="6" fill="none"/>` : ""}
            <g class="cutS" opacity="0"><path d="M64 98 Q63 40 67 16 Q80 8 93 16 Q97 40 96 98 Q80 92 64 98Z" fill="${L.cutC || "#D8A27E"}"/><path d="M70 90 V24 M80 92 V16 M90 90 V24" stroke="rgba(60,35,20,.16)" stroke-width="3" stroke-dasharray="2 7" fill="none"/></g>
            ${beard}
            <g class="facemv"><g class="cheeks"><ellipse cx="46" cy="130" rx="11" ry="7" fill="#F08F7D" opacity="${L.cheekO ?? .45}"/><ellipse cx="114" cy="130" rx="11" ry="7" fill="#F08F7D" opacity="${L.cheekO ?? .45}"/></g>
            ${L.bags ? `<g class="bags" opacity="0"><path d="M47 119 Q60 129 73 119 M87 119 Q100 129 113 119" stroke="#7A5A8C" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M50 124 Q60 131 70 124 M90 124 Q100 131 110 124" stroke="#7A5A8C" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/></g>` : ""}
            <g class="eyesO">${lash}${eyesF(id, L)}</g>
            <g class="eyesH" opacity="0" fill="none" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round">${lash}<path d="M49 110 Q60 98 71 110"/><path d="M89 110 Q100 98 111 110"/></g>
            <g class="eyesC" opacity="0" fill="none" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"><path d="M49 108 H71"/><path d="M89 108 H111"/></g>
            <g class="browN" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="${bw}" stroke-linecap="round"><path d="M48 86 Q60 80 72 85"/><path d="M88 85 Q100 80 112 86"/></g>
            <g class="browA" opacity="0" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="${bw + 0.5}" stroke-linecap="round"><path d="M48 84 L72 93"/><path d="M88 93 L112 84"/></g>
            <g class="browS" opacity="0" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="${bw}" stroke-linecap="round"><path d="M48 90 L72 82"/><path d="M88 82 L112 90"/></g>
            <g class="browU" opacity="0" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="${bw}" stroke-linecap="round"><path d="M48 80 Q60 72 72 79"/><path d="M88 79 Q100 72 112 80"/></g>
            <g class="lidK" opacity="0"><path d="M44 105 Q60 78 76 105Z M84 105 Q100 78 116 105Z" fill="${sk}"/><path d="M47 105 H73 M87 105 H113" stroke="#1b1b1b" stroke-width="4" stroke-linecap="round"/></g>
            <g class="lidT" opacity="0"><path d="M44 107 Q45 86 60 87 Q75 86 76 107Z" fill="${sk}"/><path d="M46 121 Q60 100 75 121 Q60 127 46 121Z" fill="${sk}"/><path d="M47 106 Q60 101 73 106" stroke="#1b1b1b" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M50 117 Q60 111 71 116" stroke="rgba(120,60,30,.55)" stroke-width="3" fill="none" stroke-linecap="round"/></g><g class="browF" opacity="0" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="${bw + 1}" stroke-linecap="round"><path d="M47 83 L73 96"/><path d="M87 96 L113 83"/></g>
            <g class="browK" opacity="0" fill="none" stroke="${L.browC || "#2a1d15"}" stroke-width="${bw}" stroke-linecap="round"><path d="M48 88 L72 88"/><path d="M88 80 Q100 70 112 78"/></g>
            <path d="M76 112 Q80 124 84 114" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3" stroke-linecap="round"/>
            ${glasses}
            ${L.faceAdd || ""}
            ${L.shades ? `<g class="shades"><path d="M38 96 H76 Q76 122 58 122 Q40 122 38 96Z M84 96 H122 Q120 122 102 122 Q84 122 84 96Z" fill="#141414"/><path d="M36 96 H124" stroke="#141414" stroke-width="5"/><path d="M46 102 L56 100" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-linecap="round"/></g>` : ""}
            ${L.walrus ? `<g display="none">` : ""}<path class="mS" d="M64 138 Q80 152 96 138" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/>
            <path class="mK" opacity="0" d="M66 144 Q82 148 96 134" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/>
            <g class="mG" opacity="0"><path d="M60 134 Q80 164 100 134Z" fill="#4a1f1a"${L.lipC ? ` stroke="${mc}" stroke-width="5" stroke-linejoin="round"` : ""}/><path d="M63 135 L97 135 L95 141 L65 141Z" fill="#fff"/></g>
            <path class="mP" opacity="0" d="M70 145 Q80 141 90 145" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/>
            <path class="mF" opacity="0" d="M68 144 H92" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/>
            <path class="mD" opacity="0" d="M66 148 Q80 136 94 148" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round"/>
            <path class="mW" opacity="0" d="M64 145 Q70 139 76 145 Q82 151 88 145 Q93 140 97 144" fill="none" stroke="${mc}" stroke-width="${mw}" stroke-linecap="round" stroke-linejoin="round"/>
            <g class="mE" opacity="0"><rect x="61" y="134" width="38" height="19" rx="8" fill="#fff" stroke="${mc}" stroke-width="4.5"/><path d="M62 143.5 H98 M70.5 135 V152 M80 135 V152 M89.5 135 V152" stroke="${mc}" stroke-width="2.4"/></g>
            <g class="mZ" opacity="0"><g transform="translate(80 143) scale(.8 .74) translate(-80 -143)"><path d="M52 131 Q80 139 108 131 Q104 160 80 161 Q56 160 52 131Z" fill="#fff" stroke="${mc}" stroke-width="4.5" stroke-linejoin="round"/><path d="M56 145 Q80 150 104 145 M67 136 L69 157 M80 137 V160 M93 136 L91 157" stroke="${mc}" stroke-width="2" fill="none" opacity=".55"/><path d="M45 128 Q49 126 53 130 M115 128 Q111 126 107 130" stroke="${mc}" stroke-width="3.6" fill="none" stroke-linecap="round"/></g></g><g class="mN" opacity="0"><path d="M80 125 Q99 125 107 156 Q110 169 97 166 Q80 160 63 166 Q50 169 53 156 Q61 125 80 125Z" fill="#4a1f1a"/><path d="M62 160 Q80 143 98 160 Q80 155 62 160Z" fill="#D9675A"/><path d="M68 131 Q80 125 92 131 L90 136 Q80 131 70 136Z" fill="#fff"/></g><g class="mL" opacity="0"><path d="M54 128 Q80 121 106 128 Q104 168 80 169 Q56 168 54 128Z" fill="#4a1f1a"${L.lipC ? ` stroke="${mc}" stroke-width="5" stroke-linejoin="round"` : ""}/><path d="M58 129 Q80 123 102 129 L100 138 Q80 134 60 138Z" fill="#fff"/><path d="M65 159 Q80 146 95 159 Q88 167 80 167 Q72 167 65 159Z" fill="#D9675A"/></g>
            <g class="mT" opacity="0"><ellipse cx="80" cy="144" rx="12" ry="10" fill="#4a1f1a"/><ellipse cx="80" cy="150" rx="7" ry="3.5" fill="#D9675A"/></g>${whistle}${L.walrus ? "</g>" : ""}
            ${stache}
            </g>
            ${L.hair === "slept" ? `<path class="creaseP" d="M30 128 Q42 130 48 142 M27 138 Q36 141 41 150" stroke="#D9826A" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".75"/>` : ""}
            ${L.bags ? `<g class="glow" opacity="0"><ellipse cx="80" cy="128" rx="52" ry="40" fill="#BFE0FF" opacity=".28"/><ellipse cx="80" cy="140" rx="36" ry="24" fill="#DDF0FF" opacity=".22"/></g>` : ""}
            <g class="drool" opacity="0"><path d="M90 146 Q96 150 95 164 Q94 172 90 172 Q86 172 86 164 Q86 154 90 146Z" fill="#BFE3F2" stroke="#7FB8D0" stroke-width="2"/></g><g class="zz" opacity="0"><text x="150" y="40" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#F2EFE6">z</text><text x="172" y="10" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#F2EFE6">Z</text></g><g class="sweat" opacity="0"><path d="M0 -14 Q11 2 0 9 Q-11 2 0 -14Z" fill="#7FC4E0" stroke="#4E9CBD" stroke-width="2"/></g>
            ${L.headscarf ? headscarfFront(L.headscarf, L.scarfDot || "#E7C266") : ""}
            ${L.headTop || ""}
            <g class="snowH" opacity="0"><path d="M30 70 Q40 36 80 34 Q120 36 130 70 Q118 58 104 62 Q92 50 80 56 Q66 48 56 60 Q42 56 30 70Z" fill="#F7F9FB"/></g>
            <g class="smush" opacity="0"><ellipse cx="80" cy="120" rx="15" ry="11" fill="#FBE3D2"/><ellipse cx="80" cy="146" rx="30" ry="12" fill="rgba(255,255,255,.55)"/><ellipse cx="46" cy="128" rx="14" ry="9" fill="#F7B4A0" opacity=".7"/><ellipse cx="114" cy="128" rx="14" ry="9" fill="#F7B4A0" opacity=".7"/></g>
            <g class="flake" opacity="0"><circle cx="80" cy="118" r="7" fill="#FFFFFF"/><path d="M73 118 H87 M80 111 V125 M75 113 L85 123 M85 113 L75 123" stroke="#E6EEF5" stroke-width="2" stroke-linecap="round"/></g>
          </g>`}
          <g class="armEar" opacity="0"><path d="M27 206 Q-20 244 -8 192 L4 142" stroke="${sh}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="-1" y="78" width="20" height="70" rx="7" fill="#141414" transform="rotate(8 9 113)"/><circle cx="3" cy="122" r="13" fill="${sk}"/><rect x="2" y="104" width="17" height="8" rx="4" fill="${sk}"/><rect x="3" y="116" width="17" height="8" rx="4" fill="${sk}"/></g>
          <g class="steam" opacity="0">${[0, 1, 2].map((k) => `<g class="st${k}"><circle cx="0" cy="0" r="13" fill="#F4F6F8"/><circle cx="12" cy="-8" r="10" fill="#F4F6F8"/><circle cx="-10" cy="-6" r="9" fill="#F4F6F8"/></g>`).join("")}</g>
          <g class="pose"></g>
        </g>`;
  }
  /* the back of the person (over-the-shoulder shots): no face, the hair covers the head, the scarf + collar */
  function svgBack(id, L) {
    const sk = L.skin || SKIN.a, sh = L.shirt;
    return `${legs(L)}<g class="upper">
          <g class="armsDown">${arm(L, 0, sk)}${arm(L, 1, sk)}</g>
          <rect x="68" y="160" width="24" height="34" fill="${sk}"/>
          <path d="${TORSO}" fill="${sh}"/><path d="M30 218 Q30 192 48 188 L52 306 L32 306Z" fill="${shade}"/>
          ${L.top === "puffer" ? quilt("rgba(0,0,0,.14)") + `<path d="M48 198 Q48 172 80 172 Q112 172 112 198 Q80 206 48 198Z" fill="${sh}"/>` : ""}
          ${L.top === "cardiganM" ? `<path d="M56 190 Q80 202 104 190" stroke="rgba(0,0,0,.16)" stroke-width="5" fill="none"/><path d="M32 296 H128" stroke="rgba(0,0,0,.14)" stroke-width="10"/>` : ""}${L.scarf ? `<path d="M46 186 Q80 170 114 186 L112 204 Q80 190 48 204Z" fill="${L.scarf}"/>` : ""}
          <g class="snowS" opacity="0"><path d="M34 204 Q40 186 60 186 L62 192 Q44 194 38 210Z M126 204 Q120 186 100 186 L98 192 Q116 194 122 210Z" fill="#F7F9FB"/></g>
          <g class="head">
            <circle cx="20" cy="112" r="12" fill="${sk}"/><circle cx="140" cy="112" r="12" fill="${sk}"/>
            <circle cx="80" cy="106" r="60" fill="${sk}"/>
            ${solidBack((HAIRB[L.hair] || HAIRB.buzz)(L.hairC || "#2a1d15"), L.hairC || "#2a1d15")}
          </g></g>`;
  }
  /* vrati-reket r11: the back hair as ONE clean solid shape. The circle-built styles (curly/long, shag, wild) left anti-aliasing
     specks of skin where three circle edges meet inside the mass (the head circle shows through), and they flickered as the figure
     moved ("dots on the hair"). Under the circles goes a solid polygon (the convex hull of their centres) in the hair colour, so
     every inner seam sits on hair, not skin. The outline is unchanged (the hull lies inside the union of the circles). */
  function solidBack(hair, col) {
    const pts = [...hair.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="[\d.]+"\/>/g)].map((m) => [+m[1], +m[2]]);
    if (pts.length < 3) return hair;
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (arr) => { const h = []; for (const q of arr) { while (h.length >= 2 && cr(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
    const hull = half(pts).concat(half(pts.slice().reverse()));
    return `<polygon points="${hull.map((q) => q.join(",")).join(" ")}" fill="${col}"/>` + hair;
  }
  const wrap = (body, w = 160, h = 440) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  /* a positioned figure box (feet at layer point x, y); returns the HTML */
  const el = (id, L, x, y, back) => `<div class="pp" id="${id}" style="left:${x - 80}px;top:${y - 432}px">${wrap(back ? svgBack(id, L) : svg(id, L))}</div>`;

  /* ---------- per-frame pose ---------- */
  const FACE = ["eyesO", "eyesH", "eyesC", "browN", "browA", "browS", "browU", "mS", "mG", "mF", "mD", "mT", "lidK", "browK", "mK", "browF", "mP", "mW", "mE", "mL", "mZ", "mO", "mN"];   /* mN = wailing: open, corners down (mL open = laughing) */   /* vrati-reket r3: mW = the wobbly nervous mouth (CAST moods) */
  const MOOD = {
    smile: ["eyesO", "browN", "mS"], happy: ["eyesH", "browN", "mG"], grin: ["eyesO", "browN", "mG"], bored: ["eyesO", "browS", "mF"],
    angry: ["eyesO", "browA", "mD"], sad: ["eyesO", "browS", "mD"], shock: ["eyesO", "browU", "mT"], flat: ["eyesO", "browN", "mF"],
    surprised: ["eyesO", "browU", "mS"], closed: ["eyesC", "browN", "mS"], smirk: ["eyesO", "lidK", "browK", "mK"],
    dead: ["eyesO", "lidK", "browN", "mF"], cheer: ["eyesH", "browN", "mS"], fear: ["eyesO", "browU", "mF"], fearD: ["eyesO", "browU", "mD"], menace: ["eyesO", "lidK", "browA", "mF"], stern: ["eyesO", "browA", "mF"], innocent: ["eyesO", "browU", "mF"],
    stunned: ["eyesO", "browU", "mF"],
    /* jesi-budan v5: yell = angry and loud (no smile) · menaceX = the stare, a bit angrier (steeper brows, a tight pressed mouth) · furious = the snap */
    scared: ["eyesO", "browU", "mP"],   /* vrati-reket r2: wide eyes, brows up, the mouth pressed tight (Tarik after the trimmer pass) */
    yell: ["eyesO", "browA", "mT"], menaceX: ["eyesO", "lidK", "browF", "mP"], furious: ["eyesO", "browF", "mT"],   /* frizer-me-ostavio-b r2: stunned while someone ELSE talks: wide eyes + brows up, the mouth shut */
  };
  const cache = new WeakMap();
  function parts(box) {
    let p = cache.get(box);
    if (p) return p;
    const q = (c) => box.querySelector("." + c);
    p = { box, legL: q("legL"), legR: q("legR"), legs: q("legs"), lshad: q("lshad"), upper: q("upper"), head: q("head"), armL: q("armL"), armR: q("armR"), armsDown: q("armsDown"),
      armsPhone: q("armsPhone"), pup: q("pup"), pup2: q("pup2"), lids: [...box.querySelectorAll(".lidM")], mo: q("mouths"), pupL: q("pupL"), pupR: q("pupR"), snowH: q("snowH"), snowS: q("snowS"), armMe: q("armMe"), armEar: q("armEar"), facemv: q("facemv"), clip: q("clip"), flush: q("flush"), smush: q("smush"),
      steam: q("steam"), cutS: q("cutS"), st: [q("st0"), q("st1"), q("st2")], hwild: q("hwild"), hflat: q("hflat"), stG: q("stG"), ears: q("ears"), sweat: q("sweat"), drool: q("drool"), zz: q("zz"), creaseP: q("creaseP"), hoodB: q("hoodB"), hoodF: q("hoodF"), hoodIn: q("hoodIn"), hoodCol: q("hoodCol"), hoodFR: q("hoodFR"), hoodHR: q("hoodHR"), hairF: q("hairF"), flake: q("flake"), bags: q("bags"), glow: q("glow"), face: {} };
    FACE.forEach((f) => (p.face[f] = q(f)));
    cache.set(box, p);
    return p;
  }
  const f2 = (v) => (Math.round(v * 100) / 100).toString();
  const setT = (e, v) => { if (e && e.__t !== v) { e.setAttribute("transform", v); e.__t = v; } };
  const setO = (e, v) => { if (e && e.__o !== v) { e.setAttribute("opacity", v); e.__o = v; } };
  /* st: { x, y (box offset in layer px), s (scale), on, legL, legR (deg), bob (px up), lean (deg), head (deg), headY, armL, armR (deg; + = outwards… see
     the shoulder pivots), mood, talk (0..1: the mouth opens), blink (0/1), look (px pupils dx), phone (0/1), snow (0..1), flip (mirror) } */
  function pose(box, st) {
    const p = parts(box);
    const tr = `translate(${f2(st.x || 0)}px,${f2(st.y || 0)}px) scale(${f2((st.flip ? -1 : 1) * (st.s || 1) * (st.sx || 1))},${f2((st.s || 1) * (st.sy || 1))})`;
    if (box.__tr !== tr) { box.style.transform = tr; box.__tr = tr; }
    const vis = st.on === false ? "hidden" : "visible";
    if (box.__v !== vis) { box.style.visibility = vis; box.__v = vis; }
    if (st.on === false) return;
    /* vrati-reket r11: noLegs (seated on the sofa / a chair / the scooter, where the scene draws its own shins) now really hides the
       standing legs + their floor shadow. It was passed by the episodes but never read, so a second pair of legs hung under the sofa. */
    setO(p.legs, st.noLegs ? 0 : 1); setO(p.lshad, st.noLegs ? 0 : 1);
    setT(p.legL, `rotate(${f2(st.legL || 0)} 63 300)`);
    setT(p.legR, `rotate(${f2(st.legR || 0)} 97 300)`);
    setT(p.upper, `translate(0 ${f2(-(st.bob || 0) + (st.sit || 0))}) rotate(${f2(st.lean || 0)} 80 300)`);
    setT(p.head, `translate(${f2(st.headX || 0)} ${f2(st.headY || 0)}) rotate(${f2(st.head || 0)} 80 170)`);
    setT(p.armL, `rotate(${f2(st.armL || 0)} 28 198)`);
    setT(p.armR, `rotate(${f2(st.armR || 0)} 132 198)`);
    if (p.armsPhone) { setO(p.armsPhone, st.phone ? 1 : 0); setO(p.armsDown, st.phone ? 0 : 1); }
    if (p.snowH) { setO(p.snowH, f2(st.snow || 0)); setT(p.snowH, `translate(0 ${f2(14 * (1 - (st.snow || 0)))})`); }
    if (p.snowS) setO(p.snowS, f2(Math.min(1, (st.snow || 0) * 1.4)));
    if (p.pup) { setT(p.pup, `translate(${f2(st.look || 0)} ${f2(st.lookY || 0)})`); if (p.pup2) setT(p.pup2, `translate(${f2((st.look || 0) * (p.mo ? 0.8 : 1))} ${f2(st.lookY || 0)})`); }
    p.lids.forEach((e) => setT(e, `translate(0 ${f2(-3 + 30 * (st.lid || 0))})`));
    /* ja-sam-prvi: cross-eyes (the flake on his nose), the "me!" arm, the red flush + steam (boil), the face squashed on the glass, the nose flake */
    if (p.pupL && p.pupR) { const ps = st.pupS ?? 1, q = (x, cr) => `translate(${f2(x * (1 - ps) + cr)} ${f2(108 * (1 - ps) + 0.4 * Math.abs(cr))}) scale(${f2(ps)})`; setT(p.pupL, q(61, st.cross || 0)); setT(p.pupR, q(101, -(st.cross || 0))); }
    if (p.face.eyesO) { const w = st.wide || 1; setT(p.face.eyesO, `translate(${f2((p.mo ? 109 : 80) * (1 - w))} ${f2(106 * (1 - w))}) scale(${f2(w)})`); }
    if (p.armMe) { setO(p.armMe, st.me ? 1 : 0); if (st.me) setO(p.armR, 0); else setO(p.armR, 1); }
    /* ne-javljaj-se: the phone at the ear (viewer-left), hidden arms (the film draws them itself), the clippers, the face shift */
    setO(p.armL, st.ear || st.noL ? 0 : 1); if (st.noR) setO(p.armR, 0); else if (!p.armMe) setO(p.armR, 1);   /* Round 4: noR is undone again (seek-safe) */
    if (p.armEar) setO(p.armEar, st.ear ? 1 : 0);
    if (p.clip) setO(p.clip, st.clip ? 1 : 0);
    if (p.facemv && !st.turn) setT(p.facemv, `translate(${f2(st.faceX || 0)} ${f2(st.faceY || 0)})`);
    /* kod-njenih: turn (-1 … 1): the head turns on its axis: + = towards the viewer's right (shows the flat side), - = the wild side.
       wr / wsx / wsy: the wild locks' own rotation + squash; stR / stY: the moustache; sweat: 0 … 1 = a drop running down the temple */
    const tn = st.turn || 0;
    if (p.ears) setT(p.ears, `translate(${f2(-9 * tn)} 0)`);
    if (p.hflat) { setT(p.hflat, `translate(13 0) scale(${f2(1 + 0.34 * Math.max(0, tn) - 0.3 * Math.max(0, -tn))} 1) translate(-13 0)`); if (p.creaseP) setO(p.creaseP, tn < -0.3 ? 0 : 0.75);
      setT(p.hwild, `translate(${f2(96 - 26 * Math.max(0, tn) - 6 * Math.max(0, -tn))} 66) rotate(${f2(st.wr || 0)}) scale(${f2((st.wsx ?? 1) * (1 - 0.8 * Math.max(0, tn) + 0.12 * Math.max(0, -tn)))} ${f2((st.wsy ?? 1) * (1 - 0.62 * Math.max(0, tn) + 0.06 * Math.max(0, -tn)))}) translate(-96 -66)`); }
    if (tn && p.facemv) setT(p.facemv, `translate(${f2((st.faceX || 0) + 20 * tn)} ${f2(st.faceY || 0)})`);
    if (p.hflat) { const ck = p.facemv.querySelector(".cheeks").children; setO(ck[0], tn < -0.3 ? 0 : 0.45); setO(ck[1], tn > 0.3 ? 0 : 0.45); }
    if (p.stG) setT(p.stG, `translate(0 ${f2(st.stY || 0)}) rotate(${f2(st.stR || 0)} 80 130) translate(80 130) scale(${f2(st.stS ?? 1)}) translate(-80 -130)`);
    if (p.sweat) { const sw = st.sweat || 0; setO(p.sweat, sw > 0 && sw < 1 ? 1 : 0); if (sw > 0) setT(p.sweat, `translate(${f2(132 - 4 * sw)} ${f2(84 + 66 * sw * sw)})`); }
    { const a = p.box.querySelector(".pS1"); if (a) { setO(a, st.pscr ? 0 : 1); setO(p.box.querySelector(".pS2"), st.pscr ? 1 : 0); } }
    /* Round 3: the hood is pulled up (st.hood 0 → 1, eased by the caller over ~0.4 s) and pushed back the same way: first the hood
       body rises from behind the shoulders (clipped at the neckline, behind the head), then its rim comes over the top of the head
       and down the cheeks (a clip that grows downward), the curls and ears fade under it. h = 1 → exactly the Round 2 look. */
    if (p.hoodB) { const h = st.hood === true ? 1 : +st.hood || 0, sstep = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
      const A = sstep(0, 0.55, h), B = sstep(0.4, 1, h);
      setO(p.hoodB, A > 0 ? 1 : 0); setT(p.hoodB, `translate(0 ${f2(190 * (1 - A))})`);
      setO(p.hoodF, B > 0 ? 1 : 0);
      /* the hood's leading edge = an arch (like the face opening's top) sliding down over the head: the rim shows above it, the
         curls only below it (no straight cut, no see-through hair) */
      const y = f2(-40 + 380 * B), yc = f2(-40 + 380 * B - 200), d1 = `M-200 -300 H360 V500 H180 V${y} Q80 ${yc} -20 ${y} V500 H-200Z`, d2 = B <= 0 ? "M-200 -200 H360 V500 H-200Z" : B >= 1 ? "M0 0Z" : `M-20 ${y} Q80 ${yc} 180 ${y} V500 H-20Z`;
      if (p.hoodFR && p.hoodFR.__d !== d1) { p.hoodFR.setAttribute("d", d1); p.hoodFR.__d = d1; }
      if (p.hoodHR && p.hoodHR.__d !== d2) { p.hoodHR.setAttribute("d", d2); p.hoodHR.__d = d2; }
      setO(p.hoodIn, f2(B)); setO(p.hoodCol, f2(1 - A)); setO(p.hairF, B >= 1 ? 0 : 1); setO(p.ears, f2(1 - sstep(0.55, 0.9, h))); }
    if (p.drool) { const d = st.drool || 0; setO(p.drool, d > 0 ? 1 : 0); if (d > 0) setT(p.drool, `translate(90 146) scale(1 ${f2(0.4 + 0.8 * d)}) translate(-90 -146)`); }
    if (p.zz) { setO(p.zz, st.zz ? f2(st.zz) : 0); }
    if (p.bags) setO(p.bags, f2(st.bags || 0));   /* vrati-reket ep2: eye bags (looks with bags: 1) grow over the sleepless nights */
    if (p.glow) setO(p.glow, f2(st.glow || 0));   /* … and the cold phone light on the face */
    if (p.flush) setO(p.flush, f2(Math.max(0.5 * (st.boil || 0), 0.42 * (st.flush || 0))));
    /* vrati-reket: the trimmer channel through the middle of the hair (0 … 1: it grows from the brow up over the crown) */
    if (p.cutS) { const k = st.cut || 0; setO(p.cutS, k > 0 ? 1 : 0); if (k > 0) setT(p.cutS, `translate(0 ${f2(98 * (1 - k))}) scale(1 ${f2(Math.max(0.01, k))})`); }
    if (p.steam) { const b = st.boil || 0; setO(p.steam, b > 0.05 ? 1 : 0);
      if (b > 0.05) p.st.forEach((g, k) => { const u = (((st.tt || 0) * 1.6 + k / 3) % 1 + 1) % 1, x = [24, 80, 136][k] + (k - 1) * 30 * u, y = 40 - 70 * u;
        setT(g, `translate(${f2(x)} ${f2(y)}) scale(${f2(0.5 + 0.9 * u)})`); g.setAttribute("opacity", f2(b * (1 - u) * 0.95)); }); }
    if (p.smush) { setO(p.smush, f2(st.squash || 0)); setT(p.head, `translate(${f2(st.headX || 0)} ${f2(st.headY || 0)}) rotate(${f2(st.head || 0)} 80 170) translate(80 106) scale(${f2(1 + 0.24 * (st.squash || 0))} ${f2(1 - 0.1 * (st.squash || 0))}) translate(-80 -106)`); }
    if (p.flake) { const k = st.flake || 0; setO(p.flake, k > 0 ? 1 : 0); setT(p.flake, `translate(${f2((st.flakeX || 0) * (1 - k))} ${f2(-260 * (1 - k))}) rotate(${f2(200 * (1 - k))} 80 118)`); }
    /* kolika-je-plata: by = the brows higher (-) or lower, mlk = how far the shouting mouth is open, mz = the forced smile gets tighter (wider and flatter) */
    { const by = f2(st.by || 0); ["browN", "browA", "browS", "browU", "browK"].forEach((b) => { if (p.face[b]) setT(p.face[b], `translate(0 ${by})`); });
      const k = st.mlk ?? 1, z = st.mz || 0; if (p.face.mL) setT(p.face.mL, `translate(80 ${f2(130 + (st.mly || 0))}) scale(${f2(0.9 + 0.1 * k)} ${f2(k)}) translate(-80 -130)`); if (p.face.mZ) setT(p.face.mZ, `translate(80 141) scale(${f2(1 + 0.16 * z)} ${f2(1 - 0.14 * z)}) translate(-80 -141)`); }
    { const lt = p.lidT === undefined ? (p.lidT = p.box.querySelector(".lidT")) : p.lidT; setO(lt, st.tw ? 1 : 0); }
    const m = MOOD[st.mood || "smile"], talk = st.talk || 0;
    FACE.forEach((f) => {
      let on = m.includes(f) ? 1 : 0;
      if (talk > 0.02 && f[0] === "m") on = f === "mT" ? 1 : 0;
      if (st.blink && f === "eyesO") on = 0;
      if (st.blink && f === "eyesC") on = 1;
      setO(p.face[f], on);
    });
    { const ms = st.mouth || 1; setT(p.face.mT, `translate(80 ${f2(140 + 5 * (ms - 1))}) scale(${f2(ms)} ${f2((talk > 0.02 ? 0.35 + 0.85 * talk : 1) * ms)}) translate(-80 -140)`); }   /* v10: always set, or a silent open mouth keeps the last talking size and flutters */
  }
  window.P2 = { KID, HAIR, HAIRB, HAIRBK, TOP, LONG, SKIN, svg, svgBack, wrap, el, pose, parts, MOOD };   /* vrati-reket r3: MOOD exported so lib/cast adds the series moods */
})();
