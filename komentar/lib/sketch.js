/* Pencil drawings: the "imagined" phone (a list of strokes the pencil draws one after another),
   the pencil itself, and the three things that go away ("Bez poruka. Bez poziva. Bez sveske."). */
(function () {
  const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
  const circ = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y + 0.01} A${r} ${r} 0 1 1 ${x + r} ${y}`;
  const zig = (x0, x1, y0, y1, n) => { let d = `M${x0} ${y0}`; for (let i = 1; i <= n; i++) { const p = i / n; d += ` L${x0 + (x1 - x0) * p} ${i % 2 ? y1 : y0}`; } return d; };

  /* the imagined phone, centred on (cx, cy), the real phone's size in points (rim 412 × 866) */
  function phone(cx, cy) {
    const X = cx - 206, Y = cy - 433, sx = cx - 195, sy = cy - 422;
    const S = (x, y) => [sx + x, sy + y]; // screen point → stage
    const P = (x, y) => S(x, y).join(" ");
    const strokes = [
      { d: rr(X, Y, 412, 866, 66), w: 4.2, t: 0.95 },                         // the body
      { d: rr(sx, sy, 390, 844, 55), w: 3, t: 0.5 },                           // the screen
      { d: rr(...S(132, 11), 126, 37, 18.5), w: 3, t: 0.15 },                  // the island
      { d: circ(...S(36, 78), 14), w: 3, t: 0.12 },                            // logo
      { d: `M${P(60, 74)} L${P(170, 74)} M${P(60, 86)} L${P(130, 86)}`, w: 3, t: 0.16 },
      { d: circ(...S(354, 78), 16), w: 3, t: 0.1 },                            // bell
      { d: `M${P(20, 132)} c18 -14 30 14 48 0 s30 14 48 0 s30 14 48 0`, w: 4, t: 0.2 }, // "Ćao Dino"
      { d: rr(...S(18, 170), 354, 250, 26), w: 3.4, t: 0.32 },                  // the big card
      { d: zig(...[S(40, 0)[0], S(350, 0)[0]], S(0, 190)[1], S(0, 300)[1], 13), w: 2, t: 0.3, light: true }, // hatch
      { d: `M${P(44, 352)} l14 -10 l0 56 M${P(78, 342)} l38 0 l-22 56 M${P(130, 362)} l0 1 M${P(130, 386)} l0 1 M${P(146, 344)} c30 -8 38 22 8 26 c34 0 30 34 -6 30 M${P(214, 370)} m-18 0 a18 28 0 1 0 36 0 a18 28 0 1 0 -36 0`, w: 4.5, t: 0.42 }, // "17:30"
      ...[0, 1, 2].map((i) => ({ d: `${circ(...S(40, 470 + i * 70), 16)} M${P(70, 462 + i * 70)} L${P(210 - i * 20, 462 + i * 70)} M${P(70, 480 + i * 70)} L${P(150, 480 + i * 70)}`, w: 3, t: 0.22 })),
      { d: rr(...S(18, 760), 354, 52, 26), w: 3.4, t: 0.2 },                   // the button
    ];
    return strokes;
  }

  /* the pencil: tip at (0, 0), body up and to the right */
  const pencil = (id) => `<g id="${id}" style="opacity:0"><g transform="rotate(-58)">
      <path d="M0 0 L26 -9 L80 -19 L360 -19 Q372 -19 372 -7 L372 7 Q372 19 360 19 L80 19 L26 9 Z" fill="#000" opacity=".14" transform="translate(10 26)"/>
      <path d="M26 -9 L80 -19 L80 19 L26 9 Z" fill="#E8C9A0"/><path d="M26 -9 L80 -19 L80 -6 L26 -3 Z" fill="#F5DDBA"/>
      <path d="M0 0 L26 -9 L26 9 Z" fill="#2E2E2E"/>
      <rect x="80" y="-19" width="220" height="38" fill="#F2B33D"/><rect x="80" y="-19" width="220" height="11" fill="#FFD27A"/><rect x="80" y="7" width="220" height="12" fill="#D9961E"/>
      <rect x="300" y="-20" width="32" height="40" fill="#BFC3C7"/><rect x="300" y="-20" width="32" height="10" fill="#E3E6E9"/><path d="M308 -20 V20 M316 -20 V20 M324 -20 V20" stroke="#8F9499" stroke-width="2"/>
      <path d="M332 -19 H360 Q372 -19 372 -7 V7 Q372 19 360 19 H332 Z" fill="#E88C8C"/><path d="M332 -19 H360 Q372 -19 372 -9 H332 Z" fill="#F4AEAE"/></g></g>`;

  /* the sketch filter: a little wobble so the lines look hand-drawn */
  const filter = (id) => `<defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs>`;

  /* objects (440 × 440 viewBox), each with a darker extruded layer behind for depth */
  const objects = [
    // a chat bubble with three dots and a smaller reply behind
    `<svg viewBox="0 0 440 440" width="440" height="440" aria-hidden="true">
      <path d="M250 70 h110 a50 50 0 0 1 50 50 v40 a50 50 0 0 1 -50 50 h-30 l-30 30 v-30 h-50 a50 50 0 0 1 -50 -50 v-40 a50 50 0 0 1 50 -50z" fill="#C9D6E2" transform="translate(8 10)"/>
      <path d="M250 70 h110 a50 50 0 0 1 50 50 v40 a50 50 0 0 1 -50 50 h-30 l-30 30 v-30 h-50 a50 50 0 0 1 -50 -50 v-40 a50 50 0 0 1 50 -50z" fill="#FFFFFF"/>
      <path d="M90 150 h210 a60 60 0 0 1 60 60 v70 a60 60 0 0 1 -60 60 h-140 l-60 50 v-50 h-10 a60 60 0 0 1 -60 -60 v-70 a60 60 0 0 1 60 -60z" fill="#1F4E6B" transform="translate(12 16)"/>
      <path d="M90 150 h210 a60 60 0 0 1 60 60 v70 a60 60 0 0 1 -60 60 h-140 l-60 50 v-50 h-10 a60 60 0 0 1 -60 -60 v-70 a60 60 0 0 1 60 -60z" fill="#2F6B8F"/>
      <path d="M90 150 h210 a60 60 0 0 1 60 60 v10 h-330 v-10 a60 60 0 0 1 60 -60z" fill="#fff" opacity=".1"/>
      <circle cx="130" cy="245" r="22" fill="#F2EFE6"/><circle cx="195" cy="245" r="22" fill="#F2EFE6"/><circle cx="260" cy="245" r="22" fill="#F2EFE6"/>
      <circle cx="340" cy="160" r="34" fill="#D6453A"/><text x="340" y="172" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="34" fill="#fff">9</text></svg>`,
    // a phone call: green circle, handset, ringing arcs, missed-call badge
    `<svg viewBox="0 0 440 440" width="440" height="440" aria-hidden="true">
      <circle cx="226" cy="236" r="150" fill="#1E7F4E"/><circle cx="214" cy="222" r="150" fill="#2FA866"/><circle cx="214" cy="222" r="150" fill="url(#cg)"/>
      <defs><radialGradient id="cg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <path d="M150 160 c10 -12 30 -14 40 -2 l22 28 c8 10 6 24 -4 32 l-14 10 c10 26 30 48 56 60 l12 -14 c8 -10 22 -12 32 -4 l28 22 c12 10 10 30 -2 40 l-18 16 c-20 18 -70 6 -120 -44 s-62 -100 -44 -120z" fill="#F2EFE6"/>
      <path d="M290 120 a70 70 0 0 1 50 50 M300 80 a110 110 0 0 1 80 80" stroke="#2FA866" stroke-width="16" fill="none" stroke-linecap="round"/>
      <circle cx="340" cy="320" r="40" fill="#D6453A"/><text x="340" y="334" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#fff">3</text></svg>`,
    // a spiral notebook with the day's appointments scribbled in
    `<svg viewBox="0 0 440 440" width="440" height="440" aria-hidden="true"><g transform="rotate(-6 220 220)">
      <rect x="92" y="62" width="280" height="336" rx="18" fill="#6B4129"/>
      <rect x="80" y="50" width="280" height="336" rx="18" fill="#FFFDF6"/>
      <rect x="80" y="50" width="280" height="56" rx="18" fill="#C0533A"/><rect x="80" y="88" width="280" height="18" fill="#C0533A"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M100 ${140 + i * 40} H340" stroke="#9DB7D8" stroke-width="2"/>`).join("")}
      <path d="M118 50 V386" stroke="#E2A0A0" stroke-width="2"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${104 + i * 36}" y="38" width="12" height="30" rx="6" fill="#8F9499"/>`).join("")}
      <g fill="none" stroke="#2B3A67" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M132 132 l10 -8 v20 M152 124 h14 l-8 20 M180 136 c6 -10 14 -10 18 0 c4 10 12 10 18 0 c6 -10 14 -10 18 0"/>
        <path d="M132 172 l10 -8 v20 M152 166 c10 -6 16 4 6 10 c12 0 10 12 -4 10 M186 176 c8 -10 18 -10 24 0 c6 10 14 10 22 -2"/>
        <path d="M132 212 c10 -8 18 0 10 8 l-10 10 h16 M162 206 c10 -6 16 4 6 10 c12 0 10 12 -4 10 M196 216 h60"/>
        <path d="M134 252 l-2 16 c10 -8 18 4 8 10 M162 252 h14 l-8 20 M190 262 c8 -10 18 -10 24 0 l40 -6"/>
        <path d="M206 300 l60 -18 M210 284 l50 22" stroke="#C0533A"/></g></g></svg>`,
  ];

  window.Sketch = { phone, pencil, filter, objects, rr };
})();
