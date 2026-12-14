  /* ---------------------------------------------------------------- THE DATE (seen from the bush again) ---------------------------------------------------------------- */
  const DX = 108, DGY = 600, DTY = 456;
  function dateTable() {
    let s = `<g>${rect(-262, DTY, 524, 250, "#FBF8F0", 10)}`;
    for (let i = 0; i < 11; i++) if (i % 2 === 0) s += rect(-262 + i * 47.6, DTY, 47.6, 250, "#E7A39A");
    s += rect(-262, DTY + 112, 524, 8, "rgba(120,60,50,.16)") + rect(-274, DTY - 12, 548, 24, "#FBF8F0", 12) + rect(-274, DTY + 6, 548, 6, "#E3D8C6", 3) + "</g>";
    return s;
  }
  const cupG = (x) => ell(x, DTY - 4, 34, 8, "#E3D8C6") + path(`M${x - 22} ${DTY - 40} H${x + 22} L${x + 15} ${DTY - 6} H${x - 15}Z`, "#2F7FA8") + ell(x, DTY - 40, 22, 5, "#6A452E");
  const glassG = () => `<g transform="translate(0 ${DTY - 58})">${rose("rsd")}</g>` + path(`M-19 ${DTY - 56} H19 L14 ${DTY - 2} H-14Z`, "#CFE6EA", 'opacity=".9"');
  const garland = () => line("M-900 -60 Q-600 70 -300 -40 Q0 80 300 -40 Q600 70 900 -60", "#3A3F4A", 5) + [-760, -640, -520, -400, -200, -100, 0, 100, 200, 400, 520, 640, 760].map((x, i) => { const u = ((x + 900) % 600) / 600, y = -50 + 4 * 60 * u * (1 - u); return rect(x - 5, y - 2, 10, 12, "#3A3F4A", 2) + circ(x, y + 22, 15, ["#F6D77A", "#F2A68C", "#8FC7BD"][i % 3]); }).join("");
  function dateSet() {
    makeSet("date", [
      { Z: 1700, html: svgAt(-4000, -3000, 8000, 4600, housesB("#9CB4DE", "#C4C6E6")) },
      { Z: 1300, html: svgAt(-1100, 200, 2200, 1200, bush(400, 9, "#4A8F63", "#3B7A54", "#5FA477")) },
      { Z: 1250, html: svgAt(-1000, -200, 2000, 500, garland()) },
      { Z: 1190, html: svgAt(-5000, 590, 10000, 1410, paveF()) },
      { Z: 1040, html: svgAt(-400, 200, 800, 460, [-DX, DX].map((x) => rect(x - 84, 300, 168, 170, "#8A5A3B", 22) + rect(x - 66, 318, 132, 120, "#A87142", 14)).join("")) },
      { Z: 1000, html: P2.el("ds", LOOK.samC, -DX, DGY) + P2.el("dl", LOOK.lej, DX, DGY) },
      { Z: 985, html: svgAt(-500, 100, 1000, 700, dateTable() + cupG(-176) + cupG(176) + armP("dsL", LOOK.samC) + armP("dlR", LOOK.lej) + glassG() + armP("dsR", LOOK.samC) + armP("dlL", LOOK.lej)) },
    ]);
  }
  /* ---------- the bush at the date: he is shaved, the pigeon is still there ---------- */
  function bush2Set() {
    makeSet("bush2", [
      { Z: 1700, html: svgAt(-4000, -3000, 8000, 4600, housesB("#9CB4DE", "#C4C6E6")) },
      { Z: 1250, html: svgAt(-1000, -200, 2000, 500, garland()) },
      { Z: 1090, html: svgAt(-1100, 200, 2200, 1200, bush(HB - 70, 5, "#3B7A54", "#2F6746", "#4E9468")) },
      { Z: 1000, html: P2.el("tn", LOOK.tarC, TX, TY) + svgAt(-400, -300, 900, 1000, pigeon("pgn")) },
      { Z: 985, html: svgAt(-400, -300, 900, 1100, armP("tnL", LOOK.tarC) + armP("tnR", LOOK.tarC)) },
      { Z: 960, html: svgAt(-1100, 300, 2200, 1300, bush(HB, 31, "#4A8F63", "#3B7A54", "#63AB7C")) },
    ]);
  }
  function poseBush2(t) {
    const u = E(c.bush2, c.bush2 + 0.26, t, (x) => backO(x, 1.4)), lz = t >= cut("t5", "Mužjak");
    const s = { noL: 1, noR: 1, y: lerp(110, 0, u), bob: 1.2 * fl(t, 2), mood: lz ? "smirk" : "innocent", look: lz ? (inW(t, cut("t5", "Mužjak"), cut("t5", "Mužjak") + 0.42) ? -6 : 0) : 0, wide: lz ? 1 : 1.15, head: 1.6 * fl(t, 2), blink: 0 };
    P2.pose(byId("tn"), s); const A = shoulder(TX, TY, 1, s, 0), B = shoulder(TX, TY, 1, s, 1);
    drawArm("tnL", A, [TX - 70, TY - 84 + s.y], 0, { need: 128 }); drawArm("tnR", B, [TX + 150, TY - 130 + s.y], 1, { need: 132 });
    const ph = Math.floor(t * 2.6) % 3 === 0 ? 9 : 0; setA("pgn", "transform", `translate(${f1(TX + 2 + s.head * 2.4)} ${f1(TY - 432 + 2 + s.y - s.bob)})`); setA("pgnH", "transform", `translate(${ph} ${ph ? 3 : 0})`);
  }
  function poseDate(t) {
    const ca = t >= c.caught, de = t >= c.deny, away = t >= c.deny + 0.62;
    const l = { noL: 1, noR: 1, mood: ca ? (de ? "innocent" : "flat") : t > c.caught - 0.35 ? "flat" : "smile", look: ca ? (de ? -6 : 0) : t > c.caught - 0.35 ? -3 : -6, lookY: ca && !de ? 1 : 0, faceX: ca ? (de ? -4 : 0) : -5, wide: ca ? 1.22 : 1, pupS: ca ? 0.8 : 1, head: ca ? 2 : -3 + 2.4 * fl(t, 3), bob: 1.2 * fl(t, 2.3) + 5 * spring(t, c.caught, 22, 6), blink: ca ? 0 : blink(t, 0.4) };
    const s = { noL: 1, noR: 1, mood: de ? (away ? "innocent" : "flat") : ca ? "fear" : "grin", look: de ? (away ? 6 : 0) : ca ? 6 : 6, faceX: de && !away ? 0 : 5, wide: ca && !de ? 1.15 : 1, head: de ? (away ? 3 : 0) : 3 + 2 * fl(t, 2.6, 1), bob: 1.2 * fl(t, 2), blink: de ? (inW(t, c.deny + 0.16, c.deny + 0.24) ? 1 : 0) : blink(t, 0.1) };
    P2.pose(byId("dl"), l); P2.pose(byId("ds"), s);
    const A = shoulder(-DX, DGY, 1, s, 0), B = shoulder(-DX, DGY, 1, s, 1), C = shoulder(DX, DGY, 1, l, 0), D = shoulder(DX, DGY, 1, l, 1);
    drawArm("dsL", A, [-206, DTY - 26], 0, { need: 130 }); drawArm("dsR", B, [-50, DTY - 14], 1, { need: 120, down: 1 });
    drawArm("dlR", D, [206, DTY - 26], 1, { need: 130 }); drawArm("dlL", C, [50, DTY - 14], 0, { need: 120, down: 1 });
    setA("rsdT", "transform", `rotate(${f1(8 + 3 * fl(t, 2))} 0 -26)`);
  }
