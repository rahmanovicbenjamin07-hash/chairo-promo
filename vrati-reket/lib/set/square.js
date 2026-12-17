/* lib/set/square.js: SQUARE (ep3+): a generic Bosnian town square in full daylight (no religious buildings, flags or real shop names).
   W.SET.square(opts) layers, back → front:
     Z 1600 sky, hills · Z 1400 a row of old town houses (shutters, café awnings) · Z 1250 the fountain, two lime trees, a lamp
     Z 1150 the stone paving (from y 600) · Z 1080 opts.back (the far bystanders) · Z 1000 the chair back, opts.who (the seated guy),
     the chair front, opts.sheet / shins · Z 985 opts.stand (the barber) · Z 980 opts.front (the near bystanders, seen over the shoulder)
   Feet at y 640 on Z 1000 (W.SETX.square.GROUND). opts.chairOn(t) = the kitchen chair has been set down at CHAIR.x.
   W.SETX.squareChair(x) = the same kitchen chair (back + front) as html, for carrying it in. */
(function () {
  const W = window.W2 || window.W; const { svgAt, rect, circ, ell, path, line } = W;
  const X = W.SETX.square = { GROUND: 640, CHAIR: { x: 0 }, STAND: { x: 250 }, PHONE: { x: -235, y: 640 } };
  const CH = "#B8834E", CH2 = "#94663A";
  W.SETX.squareChair = (x) => ({
    back: rect(x - 92, 300, 22, 290, CH2, 8) + rect(x + 70, 300, 22, 290, CH2, 8) + rect(x - 96, 300, 192, 40, CH, 12) + rect(x - 70, 360, 140, 18, CH, 6) + rect(x - 70, 410, 140, 18, CH, 6),
    front: rect(x - 116, 566, 232, 30, CH, 10) + rect(x - 116, 590, 232, 10, CH2, 5) + rect(x - 106, 600, 20, 44, CH2, 6) + rect(x + 86, 600, 20, 44, CH2, 6),
  });
  function houses() {
    let s = "", x = -2100;
    [["#E9C98F", 420, 900], ["#D98F6C", 380, 1020], ["#F0E2C4", 460, 860], ["#9FB7A4", 400, 980], ["#E7B7A0", 440, 900], ["#EBD39A", 400, 1040], ["#C9D3D6", 440, 880], ["#DDA277", 420, 980], ["#F0E2C4", 420, 900]].forEach(([c, w, h], i) => {
      const y = 640 - h;
      s += rect(x, y, w, h + 500, c) + path(`M${x - 24} ${y} L${x + 40} ${y - 120} H${x + w - 40} L${x + w + 24} ${y}Z`, i % 2 ? "#A8523C" : "#B86245") + rect(x - 24, y - 6, w + 48, 18, "#8E4433");
      for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { const wx = x + 40 + k * (w - 80 - 70) / 2, wy = y + 90 + r * 230;
        s += rect(wx - 22, wy, 20, 130, "#5E7F73", 3) + rect(wx + 72, wy, 20, 130, "#5E7F73", 3) + rect(wx, wy, 70, 130, "#F7F3EA", 4) + rect(wx + 6, wy + 6, 58, 118, "#8FB2C4", 3) + rect(wx + 32, wy + 6, 6, 118, "#F7F3EA"); }
      /* ground floor: a shop window under a striped awning (no sign) */
      const gy = 640 - 330; s += rect(x + 34, gy + 60, w - 68, 270, "#4A3A33", 8) + rect(x + 46, gy + 72, w - 92, 200, "#F3DFAE", 4);
      const n = 6, aw = (w - 40) / n; s += Array.from({ length: n }, (_, k) => path(`M${x + 20 + k * aw} ${gy} h${aw} v70 q${-aw / 2} 26 ${-aw} 0Z`, k % 2 ? "#F7F3EA" : i % 2 ? "#3F7F78" : "#C8503E")).join("");
      x += w + 2;
    });
    return s;
  }
  const tree = (x, s) => `<g transform="translate(${x} 640) scale(${s})">${rect(-16, -330, 32, 340, "#7A5638", 10)}${[[0, -520, 150], [-110, -430, 110], [110, -440, 115], [-20, -390, 120]].map(([a, b, r]) => circ(a, b, r, "#6E9E55")).join("")}${[[-50, -570, 70], [70, -510, 60], [-120, -460, 50]].map(([a, b, r]) => circ(a, b, r, "#83B266")).join("")}</g>`;
  const fountain = (x) => ell(x, 650, 250, 34, "#B9AE9B") + rect(x - 240, 560, 480, 90, "#CFC5B2", 18) + rect(x - 256, 548, 512, 26, "#DDD4C3", 12) + ell(x, 560, 226, 16, "#7FB6CC") + rect(x - 26, 380, 52, 180, "#CFC5B2", 8) + ell(x, 384, 110, 18, "#DDD4C3") + ell(x, 380, 92, 11, "#7FB6CC") +
    `<g id="sqWater">${line(`M${x} 372 Q${x - 4} 300 ${x - 46} 320 Q${x - 84} 350 ${x - 96} 552 M${x} 372 Q${x + 4} 300 ${x + 46} 320 Q${x + 84} 350 ${x + 96} 552`, "#CFE8F2", 9)}</g>`;
  const paving = () => { let s = rect(-5000, 600, 10000, 1600, "#D8CCB6") + rect(-5000, 600, 10000, 12, "rgba(0,0,0,.1)");
    [640, 700, 780, 880, 1010, 1180].forEach((y, r) => { s += rect(-5000, y, 10000, 4, "#C4B79F"); for (let q = -14; q < 15; q++) { const f = 1 + r * 0.22; s += line(`M${(q + (r % 2) / 2) * 170 * f} ${y} L${(q + (r % 2) / 2) * 170 * (f + 0.2)} ${[700, 780, 880, 1010, 1180, 1400][r]}`, "#C4B79F", 4); } });
    return s; };
  W.SET.square = (o) => { const ch = W.SETX.squareChair(X.CHAIR.x);
    return [
      { Z: 1600, html: svgAt(-5000, -4000, 10000, 6000, rect(-5000, -4000, 10000, 6000, "#A9D5EA") + rect(-5000, -700, 10000, 700, "#CBE6EF") + path("M-5000 300 Q-2600 -420 -900 -60 Q300 -560 1700 -120 Q3000 -460 5000 200 V2000 H-5000Z", "#9CC08A")) },
      { Z: 1400, html: svgAt(-2600, -1400, 5200, 3000, houses()) },
      { Z: 1250, html: svgAt(-1800, -800, 3600, 1800, tree(-760, 1.1) + tree(880, 1.2) + fountain(330)) },
      { Z: 1150, html: svgAt(-5000, 560, 10000, 1700, paving()) },
      { Z: 1080, html: o.back || "" },
      { Z: 1000, html: svgAt(-300, 200, 600, 500, ell(X.CHAIR.x, 644, 170, 20, "rgba(60,40,20,.18)") + ch.back), on: o.chairOn },
      { Z: 1000, html: o.who || "" },
      { Z: 1000, html: svgAt(-400, 200, 800, 600, ch.front + (o.shins || "") + (o.sheet || "")), on: o.chairOn },
      { Z: 985, html: o.stand || "" },
      { Z: 980, html: o.front || "" },
    ]; };
  W.SETX.poseSquare = (t) => W.setO("sqWater", 0.82 + 0.1 * Math.sin(t * 9));
})();
