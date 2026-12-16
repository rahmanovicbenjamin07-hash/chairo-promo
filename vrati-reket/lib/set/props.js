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
  P.teddy = () => {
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
    return s;
  };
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
