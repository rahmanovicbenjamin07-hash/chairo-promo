/* episodes/haris-room.js: Brko Barber as one flat world, px at camera k = 1 (540, 960 in the middle): the wall, the floor (the line at y 1150), the sign, the clock, the shelf, the bench wall on the left, the door on the right. ROOM.html = the still part, ROOM.live(t) = the clock's hands and the door. */
window.ROOM = (function () {
  const D = window.DR, { f, rect, circ, ell, path, line, g, at, lerp } = D, W = window.W2, FL = 1150, GOLD = "#E7C266", INK = "#141414", CREAM = "#F2EFE6", WOOD = "#8E6A45", WOOD2 = "#6E5134";
  const txt = (x, y, s, c, b, ls = 0) => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${c}" text-anchor="middle" letter-spacing="${ls}">${b}</text>`;
  let s = rect(-2200, -900, 5200, FL + 900, "#EAD9B8"); for (let x = -2200; x < 3000; x += 54) s += rect(x, -900, 30, 1900, (x / 54) % 2 ? "#E6D3AE" : "#DFC99F");
  s += rect(-2200, 938, 5200, 212, "#9C6F49") + rect(-2200, 926, 5200, 17, "#B98A5E"); for (let x = -2200; x < 3000; x += 112) s += rect(x, 964, 90, 150, "#A87A52", 5) + rect(x, 964, 90, 6, "rgba(60,30,10,.22)"); s += rect(-2200, 1122, 5200, 34, "#7C5637");
  s += W.planks(FL, 2700, FL, { tones: ["#C99A6B", "#BE8E60", "#D1A477", "#B78557"], ln: "#9F7248", vx: 540, vy: -200, w: 190 });
  const sign = (x, y, k = 1) => g(at(x, y, 0, k), rect(-130, -56, 260, 118, INK, 18) + rect(-122, -48, 244, 102, "none", 13, `stroke="${GOLD}" stroke-width="4"`) + txt(0, -1, 48, GOLD, "BRKO", 5) + txt(0, 40, 32, CREAM, "BARBER", 5));
  const bottle = (x, h, w, a, b) => rect(x, -h, w, h, a, 8) + rect(x + w * 0.3, -h - 16, w * 0.4, 18, b, 3) + rect(x, -h * 0.62, w, h * 0.3, "rgba(255,255,255,.55)") + rect(x + 5, -h + 7, 6, h - 16, "rgba(255,255,255,.28)", 2);
  const shelf = (x, y, k = 1) => g(at(x, y, 0, k), rect(-155, 0, 310, 16, WOOD, 4) + rect(-155, 13, 310, 6, WOOD2) + bottle(-136, 72, 37, "#2E7A78", INK) + bottle(-86, 57, 42, "#C8343B", INK) + bottle(-32, 82, 31, "#E0A93A", INK) + bottle(12, 54, 42, "#6B4FA0", INK) + rect(66, -44, 60, 44, "#F4F1E8", 6) + rect(66, -30, 60, 10, "#5B8FB9") + rect(73, -56, 46, 16, "#E9E4D6", 5));
  const CLK = [720, 222, 84]; s += sign(250, 222) + shelf(-120, 262) + shelf(1640, 330) + W.clockG("ck", ...CLK);
  /* the door: the frame, the street behind it */
  const DX = 1130, DW = 300, DT = 560, DB = FL + 6; s += rect(DX - 24, DT - 26, DW + 48, DB - DT + 26, "#6E4A2C", 8) + rect(DX, DT, DW, DB - DT, "#BFE0EE") + rect(DX, 900, DW, 260, "#C9C2B4") + rect(DX + 14, 690, 120, 300, "#E3B98C") + rect(DX + 150, 640, 140, 350, "#D9CFC0") + [0, 1, 2, 3].map((i) => rect(DX + 32 + (i % 2) * 48, 715 + Math.floor(i / 2) * 80, 30, 46, "#8DB4C6", 3) + rect(DX + 170 + (i % 2) * 54, 670 + Math.floor(i / 2) * 84, 34, 50, "#8DB4C6", 3)).join("") + rect(DX, 985, DW, 175, "#A9A39A") + rect(DX, 985, DW, 10, "#8B857B");
  const html = s;
  /* the leaf of the door: q 0 shut … 1 open (it swings in, its hinge is on the right) */
  function door(q) { const w = DW * (1 - 0.86 * q), x0 = DX + DW - w, sk = 46 * q, y = DT; const P = (a, b) => `${f(x0 + a * w)} ${f(y + b * (DB - y) + (1 - a) * (b < 0.5 ? -sk : sk))}`; const q4 = (a0, b0, a1, b1, c) => path(`M${P(a0, b0)} L${P(a1, b0)} L${P(a1, b1)} L${P(a0, b1)}Z`, c); return q4(0, 0, 1, 1, "#8A5D38") + q4(0.1, 0.05, 0.9, 0.68, "#CFE6EE") + path(`M${P(0.2, 0.07)} L${P(0.42, 0.07)} L${P(0.12, 0.5)} L${P(0.12, 0.3)}Z`, "#fff", 'opacity=".5"') + q4(0.1, 0.74, 0.9, 0.94, "#7A5030") + circ(x0 + 0.07 * w, y + 0.56 * (DB - y), 9, "#E7C266"); }
  const bell = (r) => g(at(DX + 40, DT - 34, r), line("M0 0 q8 -22 24 -20", "#7A6A50", 5) + path("M-17 34 Q-13 6 0 6 Q13 6 17 34Z", GOLD) + circ(0, 36, 5, "#B08A34"));
  return { html, door, bell, FL, CLK, DX, DW, DT };
})();
