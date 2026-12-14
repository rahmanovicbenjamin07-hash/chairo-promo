  const LEATHER = "#2F6F73", LEATH2 = "#255B5F";
  function chairBack(a = LEATHER, b = LEATH2) {
    return rect(-56, 330, 112, 60, a, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, a, 44) + rect(-128, 398, 256, 174, b, 32);
  }
  function chairFront(a = LEATHER, b = LEATH2) {
    let s = rect(-160, 564, 320, 50, a, 22) + rect(-160, 596, 320, 18, b, 8);
    s += rect(-194, 492, 46, 106, a, 18) + rect(148, 492, 46, 106, a, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    return s + `<g class="shoes">` + [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, "#2E4468", 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("") + "</g>" + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  }
