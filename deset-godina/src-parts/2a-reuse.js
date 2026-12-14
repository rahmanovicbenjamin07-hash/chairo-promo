  /* ---- taken from bivsa: the barber chair, the cape, the wooden chair, the scissors, the counter ---- */
  const LEATHER = "#B4533C", LEATH2 = "#96412E";
  function chairBack() {
    let s = rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6);
    return s + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  }
  function chairFront() {
    let s = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8);
    s += rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    return s + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  }
  const lap = (pc, x, y0, y1, w = 34) => [-1, 1].map((sx) => { const cx = x + sx * 23; return rect(cx - w / 2, y0, w, y1 - y0, pc, 13) + ell(cx, y0 + 9, w / 2 + 3, 15, pc) + ell(cx + sx * 4, y1, 22, 10, "#1c1c1c"); }).join("");
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    return s + `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2E5E7E"/>`;
  }
  /* the waiting chair (wood) */
  const wchairB = () => rect(HX - 92, 350, 18, 360, WOOD, 8) + rect(HX + 74, 350, 18, 360, WOOD, 8) + rect(HX - 96, 350, 192, 30, WOOD, 12) + rect(HX - 84, 420, 168, 24, WOODD, 8) + rect(HX - 84, 486, 168, 24, WOODD, 8) + ell(HX, 716, 120, 14, "rgba(0,0,0,.18)");
  const wchairF = () => rect(HX - 98, 584, 196, 30, WOOD, 12) + rect(HX - 92, 606, 184, 10, WOODD, 4) + rect(HX - 92, 610, 18, 106, WOOD, 6) + rect(HX + 74, 610, 18, 106, WOOD, 6);
  const scissG = (id) => `<g id="${id}"><g class="b1"><path d="M-5 0 L-3 -74 Q2 -80 5 -72 L6 0Z" fill="${CHROME}"/><circle cx="-13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g><g class="b2"><path d="M-6 0 L-5 -72 Q-2 -80 3 -74 L5 0Z" fill="${CHROME2}"/><circle cx="13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g></g>`;
  function counter() {
    let s = rect(-900, 0, 2900, 900, WOODD) + rect(-900, 0, 2900, 34, "#9A6B43") + rect(-900, 34, 2900, 8, "rgba(0,0,0,.2)");
    s += rect(60, -148, 84, 150, "#2E6E69", 18) + rect(60, -100, 84, 52, "#F4F1EA") + rect(84, -176, 36, 32, INK, 6) + path("M44 -206 h80 v32 h-52 l-12 24 h-12z", INK);
    s += rect(196, -96, 96, 98, "#9CCBD6", 14) + rect(188, -110, 112, 24, CHROME, 8) + rect(214, -196, 13, 110, INK, 5) + rect(240, -214, 15, 128, "#E0603F", 5) + rect(268, -184, 12, 96, GOLD, 5);
    return s + path("M852 -44 h104 l-12 46 h-80z", "#F4F1EA") + path("M876 -92 q28 -22 56 0 l-6 52 h-44z", GOLD) + rect(892, -150, 24, 62, INK, 8);
  }
