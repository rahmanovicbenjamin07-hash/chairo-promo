/* lib/set/props.js: series props as SVG strings (flat matte, no outlines, no logos). Local coords, origin noted per prop.
   W2.PROP.car()      the rented white sedan (generic, NO badge), origin = the middle of the ground line, ~620 wide
   W2.PROP.teddy()    the giant teddy bear, origin = feet centre, ~520 tall
   W2.PROP.sushi()    a wooden sushi board with rolls + nigiri, origin = centre, ~200 wide
   W2.PROP.scooter(c) the delivery scooter + the box ("SUSHI"), origin = the ground under the seat
   W2.PROP.chain()    the chunky gold chain, origin = the neck centre
   W2.PROP.trimmer()  the cordless trimmer (black body, red switch, chrome blade up), origin = the grip centre
   W2.PROP.pad()      a game controller, origin = centre */
(function () {
  const W = window.W2, { rect, circ, ell, path, line, txt, INK, GOLD, CHROME, CHROME2 } = W;
  const P = {};
  P.car = (body = "#F4F4F2") => {
    let s = ell(0, 6, 330, 18, "rgba(0,0,0,.18)");
    s += path("M-320 -40 Q-322 -96 -268 -104 L-170 -112 Q-120 -190 -40 -196 L110 -196 Q170 -192 214 -120 L292 -108 Q330 -100 330 -52 L326 -20 Q324 -4 306 -4 L-304 -4 Q-320 -6 -320 -40Z", body);
    s += path("M-150 -114 Q-108 -178 -44 -182 L30 -182 L30 -114Z", "#8FB7CF") + path("M48 -182 L106 -182 Q156 -178 192 -114 L48 -114Z", "#8FB7CF");
    s += path("M-100 -168 L-70 -176 L-118 -120 L-136 -118Z", "rgba(255,255,255,.4)");
    s += rect(-322, -46, 652, 10, "rgba(0,0,0,.06)", 5) + rect(-12, -100, 26, 6, "rgba(0,0,0,.16)", 3) + rect(150, -96, 26, 6, "rgba(0,0,0,.16)", 3);
    s += rect(296, -80, 30, 18, "#F6E3A8", 6) + rect(-322, -82, 22, 16, "#D9534A", 5);                     // lights (flat, no glow)
    s += rect(-210, -14, 420, 10, "rgba(0,0,0,.12)", 5);
    for (const x of [-200, 200]) s += circ(x, -8, 56, "#232327") + circ(x, -8, 32, "#C9CED3") + circ(x, -8, 12, "#8E979D");
    return s;
  };
  /* ep2: the teddy as the practice head. P.teddy() is ep1's bear (unchanged); P.teddy({ id }) adds two hair states on its head the episode
     fades between: #<id>Shag (a shaggy dark tuft, "before") and #<id>Fade (a short flat top, sides fading into the fur, a crisp line-up) */
  P.teddyHair = (id) => {
    const H = "#4A2A14";
    let shag = ""; [[-80, -520, 34], [-40, -548, 38], [0, -556, 40], [40, -548, 38], [80, -520, 34], [-100, -488, 24], [100, -488, 24], [-20, -530, 30], [24, -532, 30]].forEach(([x, y, r]) => { shag += circ(x, y, r, H); });
    shag += [[-60, -566, -90, -600], [10, -590, 18, -628], [70, -566, 100, -598]].map(([a, b, c2, d]) => line(`M${a} ${b} Q${(a + c2) / 2 + 8} ${(b + d) / 2 - 6} ${c2} ${d}`, H, 12)).join("");
    const fade = path("M-96 -486 Q-100 -560 0 -566 Q100 -560 96 -486 Q80 -510 40 -514 Q0 -520 -40 -514 Q-80 -510 -96 -486Z", H) +
      path("M-108 -470 Q-112 -500 -98 -514 L-94 -478Z M108 -470 Q112 -500 98 -514 L94 -478Z", H, 'opacity=".4"') +
      line("M-60 -514 Q0 -526 60 -514", "rgba(255,255,255,.16)", 4) + line("M-96 -486 Q-80 -508 -40 -514 M96 -486 Q80 -508 40 -514", "#2B170A", 3);
    return `<g id="${id}Shag">${shag}</g><g id="${id}Fade" opacity="0">${fade}</g>`;
  };
  P.teddy = (o) => {
    const B = "#B9773F", D = "#9A5E2E", L = "#E6C095";
    let s = ell(0, 0, 170, 18, "rgba(0,0,0,.16)");
    s += ell(-92, -50, 74, 56, B) + ell(92, -50, 74, 56, B) + ell(-92, -40, 40, 30, L) + ell(92, -40, 40, 30, L);   // feet
    s += ell(0, -200, 150, 170, B) + ell(0, -180, 96, 110, L);                                                     // body + belly
    s += ell(-150, -240, 50, 96, B, 'transform="rotate(24 -150 -240)"') + ell(150, -240, 50, 96, B, 'transform="rotate(-24 150 -240)"');
    s += circ(-104, -500, 50, B) + circ(104, -500, 50, B) + circ(-104, -500, 26, L) + circ(104, -500, 26, L);       // ears
    s += circ(0, -420, 128, B) + ell(0, -384, 62, 48, L) + ell(0, -404, 22, 16, "#3B2416");
    s += circ(-46, -446, 13, "#1b1b1b") + circ(46, -446, 13, "#1b1b1b") + circ(-42, -450, 4, "#fff") + circ(50, -450, 4, "#fff");
    s += line("M-14 -372 Q0 -362 14 -372", "#3B2416", 5);
    s += path("M-60 -300 L-10 -282 L-60 -262Z M60 -300 L10 -282 L60 -262Z", "#D8463C") + circ(0, -282, 14, "#B83A31");   // a red bow
    if (o && o.id) s += P.teddyHair(o.id);
    return s;
  };
  /* ---- ep2 props ----
     P.clippers()  the NEW pro clippers (chrome body, gold trim, wide blade up), origin = the grip centre (bigger than the trimmer)
     P.can(c)      an energy can (no brand, no alcohol), origin = the bottom centre
     P.bin()       a small grey bin, origin = the bottom centre
     P.box()       the clippers' box (a drawn clipper on the lid), origin = the bottom centre
     P.towel()     a folded white towel, origin = its bottom centre
     P.mirror()    the bathroom mirror propped up (leaning), origin = the bottom centre
     P.jar(id, n)  the BAKŠIŠ glass jar with n coins inside (#<id>c<i>, posed visible one by one), origin = the bottom centre
     P.coin(i)     one KM coin (gold or silver by i), origin = centre
     P.note10()    a 10 KM note, origin = centre
     P.phone(id)   a phone lying on a table, its screen lit (an incoming call: #<id>Scr), origin = the centre */
  P.clippers = () => `${rect(-19, -22, 38, 84, CHROME, 14)}${rect(-19, 30, 38, 30, "#2B3036", 12)}${rect(-20, -6, 40, 8, GOLD, 3)}${rect(-5, 6, 10, 14, "#C8343B", 4)}` +
    `<path d="M-22 -20 H22 L20 -36 H-20Z" fill="${CHROME2}"/><path d="M-18 -36 v-9 M-11 -36 v-9 M-4 -36 v-9 M4 -36 v-9 M11 -36 v-9 M18 -36 v-9" stroke="#5E666C" stroke-width="3.5" stroke-linecap="round"/>` + rect(-12, -16, 6, 40, "rgba(255,255,255,.45)", 3);
  P.can = (c = "#2F8A4E") => rect(-17, -62, 34, 62, c, 7) + rect(-17, -62, 34, 8, CHROME, 4) + rect(-17, -6, 34, 6, CHROME2, 3) + path("M2 -48 L-8 -30 L0 -30 L-4 -16 L8 -36 L0 -36Z", "#F2C230") + rect(-13, -54, 5, 44, "rgba(255,255,255,.25)", 2);
  /* ep2 r2 (owner: the energy cans "feel bad"): P.mug(c) = a plain coffee mug (coloured, a white rim, the handle on the right, a dark coffee ring
     inside), origin = the bottom centre. Empty mugs pile up on the table over the sleepless nights. */
  P.mug = (c = "#E8742E") => path("M14 -36 Q34 -36 34 -20 Q34 -6 14 -8", "none", `stroke="${c}" stroke-width="7"`) +
    rect(-22, -46, 40, 46, c, 7) + ell(-2, -45, 20, 5, "#F7F2E6") + ell(-2, -44, 15, 3.2, "#4A2C1A") + rect(-17, -38, 6, 30, "rgba(255,255,255,.28)", 3) + rect(-22, -8, 40, 8, "rgba(0,0,0,.14)", 4);
  P.bin = () => path("M-46 -120 L46 -120 L38 0 L-38 0Z", "#8E979D") + rect(-52, -130, 104, 16, "#6F777D", 6) + line("M-22 -104 L-18 -14 M0 -104 V-14 M22 -104 L18 -14", "rgba(0,0,0,.14)", 5);
  P.box = () => rect(-80, -70, 160, 70, "#D8B47E", 6) + rect(-84, -78, 168, 16, "#C9A26A", 5) + rect(-60, -54, 120, 40, "#F2EFE6", 5) + `<g transform="translate(-20 -34) rotate(-90) scale(0.42)">${P.clippers()}</g>` + txt(26, -27, 15, "#141414", "PRO");
  P.towel = () => rect(-90, -30, 180, 30, "#F7F5EF", 8) + rect(-90, -18, 180, 5, "#D9D3C5") + rect(-90, -30, 180, 6, "rgba(255,255,255,.6)", 3);
  P.mirror = () => `<g transform="rotate(-8)">${rect(-56, -170, 112, 170, "#D9D3C5", 10)}${rect(-46, -160, 92, 150, "#BFE0EA", 6)}${path("M-36 -150 L-10 -150 L-36 -100Z", "rgba(255,255,255,.55)")}</g>` + line("M20 -10 L52 -2", "#8A5A3B", 8);
  P.coin = (i = 0) => (i % 3 === 1 ? ell(0, 0, 17, 6, "#C9CED3") + ell(0, -2, 13, 4, "#E6EAEE") : ell(0, 0, 17, 6, "#D9A82E") + ell(0, -2, 13, 4, GOLD));
  P.jar = (id, n = 26) => {
    let coins = "";
    for (let i = 0; i < n; i++) { const row = Math.floor(i / 5), col = i % 5; coins += `<g id="${id}c${i}" opacity="0" transform="translate(${-48 + col * 24 + (row % 2) * 10} ${-14 - row * 11})">${P.coin(i)}</g>`; }
    return ell(0, 2, 82, 10, "rgba(0,0,0,.16)") + path("M-70 -150 Q-78 -150 -78 -140 L-78 -16 Q-78 0 -62 0 L62 0 Q78 0 78 -16 L78 -140 Q78 -150 70 -150Z", "rgba(214,236,244,.55)") +
      coins + path("M-70 -150 Q-78 -150 -78 -140 L-78 -16 Q-78 0 -62 0 L62 0 Q78 0 78 -16 L78 -140 Q78 -150 70 -150Z", "none", 'stroke="#9CC3D3" stroke-width="5"') +
      rect(-82, -168, 164, 22, "#9CC3D3", 8) + rect(-60, -110, 120, 46, "#F2EFE6", 6) + txt(0, -78, 26, "#141414", "BAKŠIŠ", 'letter-spacing="1"') + rect(-62, -146, 12, 120, "rgba(255,255,255,.5)", 6);
  };
  P.note10 = () => rect(-70, -34, 140, 68, "#B58BC4", 6) + rect(-62, -26, 124, 52, "none", 4, 'stroke="rgba(255,255,255,.5)" stroke-width="3"') + circ(-30, 0, 16, "rgba(255,255,255,.35)") + txt(32, 12, 30, "#3E2350", "10 KM");
  P.phone = (id) => `<g id="${id}">${rect(-34, -64, 68, 128, "#141414", 12)}<g id="${id}Scr">${rect(-28, -56, 56, 112, "#2A6FDB", 7)}${circ(0, -16, 12, "#F2EFE6")}${circ(0, 30, 10, "#3FBF6A")}</g></g>`;
  P.sushi = () => {
    let s = rect(-110, -18, 220, 36, "#B98A52", 8) + rect(-110, 10, 220, 8, "rgba(0,0,0,.14)", 4) + rect(-96, 18, 24, 12, "#8E6634", 3) + rect(72, 18, 24, 12, "#8E6634", 3);
    for (const x of [-80, -46, -12]) s += circ(x, -34, 17, "#1F2A22") + circ(x, -34, 12, "#FBF8F0") + circ(x, -34, 6, "#E8744A");
    for (const x of [30, 72]) s += ell(x, -30, 22, 12, "#FBF8F0") + ell(x, -38, 22, 9, "#F08A5D") + path(`M${x - 14} -40 L${x + 14} -36`, "none", 'stroke="rgba(255,255,255,.5)" stroke-width="3"');
    return s;
  };
  P.scooter = (col = "#D8463C") => {
    let s = ell(0, 4, 200, 14, "rgba(0,0,0,.18)");
    for (const x of [-140, 150]) s += circ(x, -36, 40, "#232327") + circ(x, -36, 18, "#8E979D");
    s += path("M-170 -60 Q-176 -120 -120 -126 L40 -126 Q70 -126 84 -100 L170 -70 Q190 -62 186 -48 L120 -46 Q60 -60 -40 -54 L-150 -50Z", col);
    s += path("M120 -96 L150 -250 L172 -250 L146 -90Z", "#3B3F45") + rect(128, -262, 70, 16, "#3B3F45", 8);   // the steering column + bar
    s += rect(-110, -146, 140, 26, "#232327", 12);                                                          // the seat
    s += rect(-236, -300, 140, 130, "#F2EFE6", 12) + rect(-236, -300, 140, 26, col, 12) + rect(-236, -286, 140, 12, col);   // the box (behind the seat)
    /* (the box text is drawn by the caller, so a mirrored scooter keeps it readable) */
    return s;
  };
  P.chain = () => {
    let s = "";
    for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.06 + 0.88 * i / 14), x = -44 * Math.cos(a), y = 40 * Math.sin(a) - 6; s += ell(x, y, 8, 6, i % 2 ? "#D9A82E" : GOLD); }
    return s + rect(-14, 32, 28, 30, GOLD, 6) + rect(-8, 38, 16, 18, "#D9A82E", 4);
  };
  P.trimmer = () => `${rect(-15, -16, 30, 70, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  P.pad = () => path("M-56 -10 Q-58 -30 -36 -30 L36 -30 Q58 -30 56 -10 L64 22 Q68 40 50 40 Q38 40 30 24 L-30 24 Q-38 40 -50 40 Q-68 40 -64 22Z", "#2B2E36") +
    circ(-30, -6, 9, "#4A4F5A") + circ(32, -12, 5, "#D9534A") + circ(42, -2, 5, "#4E9E54") + circ(22, -2, 5, "#4C7FC9") + circ(32, 8, 5, GOLD) + rect(-8, -14, 16, 6, "#4A4F5A", 3);
  W.PROP = P;
})();
