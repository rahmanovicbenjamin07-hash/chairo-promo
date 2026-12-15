  /* ================= SHOP: one frame ================= */
  function poseShop(t) {
    const zm = ZOOM(t), X = XX(t), xs = PX0(t), shelf = SHELF(t), bossOn = BOSS_ON(t), w = (x) => Math.sin(t * x);
    /* the tints of a split-screen phone call */
    const k = 1000 / (1000 - camNow.z), sx = t < c.split ? 1080 : 540 + k * (SEAM(t) - camNow.x), op = shelf || inW(t, c.bed, c.shelfOut) ? 0 : (1 - zm) * 0.8;
    { const L = byId("tnL"), R = byId("tnR"); L.style.width = `${f1(sx + 200)}px`; R.style.left = `${f1(sx)}px`; R.style.width = `${f1(Math.max(0, 1280 - sx))}px`; L.style.opacity = R.style.opacity = op.toFixed(3); }
    /* ---- Tarik ---- */
    const st = { s: TS, noR: 1, mood: "smile", bob: 1.5 * w(2), head: 1.4 * w(1.4), blink: blink(t, 2.1) };
    if (shelf) { const q = E(c.push + 0.06, c.push + 0.24, t); Object.assign(st, { s: 2.2, y: 300, noR: 0, look: 0, lookY: lerp(-1, 6, q), faceY: lerp(0, 8, q), mood: q > 0.5 ? "cheer" : "smile", head: lerp(3 * w(5), 0, q), blink: 0 }); }
    else if (t < c.turn) { const pop = E(c.zoom, c.zoom + 0.3, t, (x) => backO(x, 1.2)); Object.assign(st, { x: 420 * (1 - pop) - 66 * pop * (1 - E(c.pull + 0.25, c.pull + 0.6, t)), bob: 4 * Math.abs(Math.sin(t * 12)) * (1 - E(c.pull + 0.5, c.pull + 0.7, t)), mood: "cheer", head: 5 * Math.sin((t - c.zoom) * 8) }); }
    else if (t < c.phIn) Object.assign(st, { x: 760 * E(c.turn + 0.3, c.turn + 0.8, t, (x) => x * x), bob: t > c.turn + 0.3 ? 12 * Math.abs(Math.sin(t * 15)) : 0, mood: t > c.turn + 0.15 ? "fear" : "innocent", look: 6 * Math.sign(Math.sin((t - c.turn) * 3.4)), head: 3 * Math.sin((t - c.turn) * 3.4), blink: 0 });
        else Object.assign(st, { x: 900 });
    P2.pose(byId("tarik"), st);
    /* his free hand rolls the partition away / back */
    const SR = shoulder(0, TY, TS, st, 1), hold = t < c.turn - 0.2 ? 1 - E(c.pull + 0.1, c.pull + 0.3, t) : E(c.back - 0.12, c.back + 0.1, t);
    const kz = (960 - camNow.z) / (TZ - camNow.z), hp = [camNow.x + (xs - camNow.x) / kz, camNow.y + (170 - camNow.y) / kz], rest = [SR[0] + 24, SR[1] + 170];
    drawArm("tR", SR, L2(rest, [Math.min(hp[0], SR[0] + 190), hp[1]], hold), 1, { need: 190, sleeve: -0.6, off: shelf, palm: inW(t, c.pull + 0.08, c.pull + 0.5) ? 1 : 0 });
    setA("partH", "opacity", inW(t, c.hand, c.pull + 0.1) || t >= c.back + 0.2 ? 1 : 0);
    { const q = t < c.split + 0.3 ? 0 : t < c.back ? E(c.pull + 0.08, c.pull + 0.4, t) : 1 - E(c.back + 0.04, c.back + 0.34, t); setA("panel", "transform", `scale(${Math.max(0.001, q).toFixed(3)} 1)`); setA("panel", "opacity", q > 0.02 ? 1 : 0); }
    if (t >= c.turn + 0.3) byId("tR").setAttribute("opacity", (st.x || 0) < 700 ? 1 : 0);
    setA("part", "transform", `translate(${f1(xs)} 0) rotate(${f1(inW(t, c.split, c.split + 0.6) ? 1.2 * spring(t, c.split + 0.2, 34, 9) : inW(t, c.hand, c.pull) ? 0.5 * w(26) * Math.exp(-(t - c.hand) * 4) : 0)} 0 680)`);
    setA("partH", "transform", `translate(${f1(t < c.zoom ? 26 * (1 - E(c.hand, c.hand + 0.16, t, eo)) : 0)} 170)`);

    /* ---- Emir ---- */
    const bz = inW(t, c.buzz, c.blow);
    const a = { sit: SIT, noL: 1, noR: 1, ear: 1, mood: "bored", look: 2, lookY: 0, bob: 1.2 * w(2.1), head: 2 * w(1.5), blink: blink(t, 0.9) };
    if (t < c.split) Object.assign(a, { mood: "sad", head: -7 + 2 * w(5), headY: 4, look: inW(t, 0.7, 1.5) ? 7 : 0, lookY: -1, blink: inW(t, 1.6, 1.68) ? 1 : 0, bob: 1 + 1.5 * w(7) });
    else if (t < LE("e2") + 0.1) Object.assign(a, { mood: "sad", head: -8 + 2 * w(6), look: -3, bob: inW(t, LS("e2"), LE("e2")) ? 2.5 * w(9) : 0 });
    else if (t < c.buzz) Object.assign(a, { mood: "innocent", head: -3, look: 4 });
    else if (t < c.inh) { const q = E(c.buzz, c.buzz + 0.12, t); Object.assign(a, { mood: "fear", wide: 1 + 0.22 * q, look: 7, head: -8 * q + 0.8 * w(46), blink: 0, sweat: clamp((t - c.buzz - 0.2) / 1.2) }); }
    else if (t < c.blow) Object.assign(a, { mood: "innocent", head: -4 + 3 * w(8), look: -5, lookY: -4, blink: 0 });
    else if (t < c.hand) Object.assign(a, { mood: t < c.klima ? "smirk" : "innocent", head: 5, look: 5 });
    else if (t < c.turn) Object.assign(a, { mood: "fear", wide: 1.18, look: t < c.pull ? lerp(0, 7, E(c.hand, c.hand + 0.2, t)) : 5, blink: 0, lookY: t < c.pull ? -2 : 0 });
    else if (t < c.phIn) { const q = E(c.turn, c.turn + 0.55, t), sp = t < LS("e5") - 0.05; Object.assign(a, { mood: sp ? "fear" : "stern", turn: 0.62 * q, look: 5 * q, wide: sp ? 1.24 : 1.05, pupS: sp ? 0.6 : 1, head: 4 * q, blink: inW(t, c.turn + 0.8, c.turn + 0.87) ? 1 : 0, sweat: clamp((t - c.turn - 0.4) / 1.1) }); }
    else { const q = t < c.deal ? 1 : 1 - E(LE("s7") - 0.1, LE("s7") + 0.16, t); Object.assign(a, { ear: t >= c.back - 0.1 ? 1 : 0, turn: 0.62 * q, look: 5 * q, mood: t < c.deal ? "innocent" : t < LS("e7") ? "smile" : t < c.back ? "smirk" : "innocent", head: 4 * q, lookY: t >= c.back ? -5 : 0, blink: t < c.back && inW(t, LE("e7") - 0.3, LE("e7") - 0.2) ? 1 : 0 }); }
    P2.pose(byId("emir"), a);
    /* ---- the boss (mirrored: his phone is on the outer side) ---- */
    if (bossOn) {
      const b = { flip: 1, sit: SIT, noL: 1, noR: 1, ear: 1, mood: "smile", look: 1, bob: 1.1 * w(1.8), head: 1.6 * w(1.3), blink: blink(t, 0.2) };
      if (t < LE("s1") + 0.2) Object.assign(b, { mood: "stern", look: 3, head: 2, blink: 0 });
      else if (t < LS("s2")) Object.assign(b, { mood: "innocent", head: 4 * w(5), look: 2 });
      else if (t < c.buzz) Object.assign(b, t >= c.lie2 ? { mood: "innocent", look: -6, lookY: -4, head: -5, blink: 0 } : { mood: "smile", head: 4 * w(7) });
      else if (t < c.blow) Object.assign(b, { mood: t < c.inh + 0.5 ? "stern" : "innocent", look: 5, head: -6, wide: 1.1, blink: 0 });
      else if (t < c.hand) { const q = E(c.blow, c.blow + 0.12, t), p = t < c.klima; Object.assign(b, { mood: p ? "fear" : "innocent", wide: 1 + 0.2 * q, look: p ? 6 : -5, lookY: p ? 0 : -4, head: -7 * q + 1.2 * w(40), blink: 0, sweat: clamp((t - c.blow - 0.2) / 1.2) }); }
      else if (t < c.turn) Object.assign(b, { mood: "fear", wide: 1.18, look: t < c.pull ? 6 : 4, blink: 0, lookY: t < c.pull ? -2 : 0 });
      else if (t < c.phIn) { const q = E(c.turn, c.turn + 0.55, t); Object.assign(b, { mood: t < LS("e5") + 0.2 ? "stern" : "fear", turn: 0.62 * q, look: 5 * q, wide: 1.12, head: 4 * q, blink: inW(t, c.turn + 0.66, c.turn + 0.73) ? 1 : 0, sweat: clamp((t - LS("e5") - 0.1) / 1.0) }); }
      else { const q = t < c.deal ? 1 : 1 - E(LE("s7") - 0.1, LE("s7") + 0.16, t); Object.assign(b, { ear: t >= c.back - 0.1 ? 1 : 0, turn: 0.62 * q, look: 5 * q, mood: t < c.deal ? (t > LS("s6") + 0.7 ? "smirk" : "stern") : t < LE("s7") ? "stern" : t < c.back ? "smirk" : "innocent", head: 4 * q, lookY: t >= c.back ? -5 : 0, blink: inW(t, LE("s7") + 0.3, LE("s7") + 0.4) ? 1 : 0 }); }
      P2.pose(byId("boss"), b);
    }
    ["capeemir", "capeboss"].forEach((id, i) => setA(id, "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2 + i))})`));

    /* ---- the clipper (left half) + the dryer (right half): both arms come out from behind the line ---- */
    if (t < c.hand) {
      const near = t < c.split ? 0.55 + 0.45 * w(2.6) : bz ? 1 : 0.35 + 0.3 * w(3.1), away = E(c.hand - 0.24, c.hand, t, (x) => x * x), j = bz ? 1.2 * w(190) : 0;
      const H = [-X + lerp(98, 74, near) + j + (t > c.blow ? 150 * E(c.blow, c.blow + 0.3, t) : 0), lerp(336, 322, near) + 6 * w(bz ? 5 : 2)];
      setA("clip", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(-64) scale(.92) translate(0 -22)`); setA("clipH", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(-64)`);
      drawArm("kL", [t < c.split ? 96 : 26 + (t < c.split + 0.3 ? PX0(t) : 0) + (t > c.blow ? 150 * E(c.blow, c.blow + 0.3, t) : 0), 420], H, 1, { need: 130, sleeve: -0.75 });
      setA("buzL", "opacity", bz && Math.floor(t / 0.06) % 2 === 0 ? 1 : 0); setA("buzL", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(-64) translate(0 -10) scale(.9)`);
      for (let i = 0; i < 12; i++) { const u = t - c.buzz - 0.1 - i * 0.12, on = u >= 0 && u < 0.6 && t < c.blow + 0.3; setA(`fh${i}`, "opacity", on ? 1 : 0); if (on) { const q = -1.75 + (i % 5) * 0.26, v = 170 + (i * 67) % 110; setA(`fh${i}`, "transform", `translate(${f1(-X + 46 + Math.cos(q) * v * u)} ${f1(316 + Math.sin(q) * v * u + 560 * u * u)}) rotate(${f1(i * 50 + 400 * u)}) scale(.8)`); } }
      if (t >= c.blow - 0.3) {
        const q = E(c.blow - 0.3, c.blow, t, eo) * (1 - away), D = [lerp(-150, 44, q), 262 + 8 * w(6)];
        setA("dry", "transform", `translate(${f1(D[0])} ${f1(D[1])}) rotate(${f1(30 + 5 * w(6))}) scale(.8)`); setA("dryH", "transform", `translate(${f1(D[0])} ${f1(D[1] + 22)}) scale(.9)`);
        setA("air", "transform", `translate(${f1(D[0])} ${f1(D[1])}) rotate(30) scale(.62)`); setA("airG", "opacity", t >= c.blow ? 0.95 : 0); setA("airG", "transform", `translate(${f1(8 * w(50))} 0)`);
        drawArm("kR", [-26 - 110 * away, 440], [D[0], D[1] + 22], 0, { need: 130, sleeve: -0.75 });
      }
    }
    poseClock("sc", 230, -250, shelf ? 452 : 606 + t / 20);
  }

  /* ================= THIS MORNING, in bed: he books ================= */
  function poseBed(t) {
    const a = { sit: 0, noL: 1, noR: 1, mood: t < c.tapZ ? "innocent" : "cheer", look: 0, lookY: 6, faceY: 4, wide: 1.08, bob: 1.2 * Math.sin(t * 2), head: 3 * Math.sin(t * 1.6) };
    P2.pose(byId("emB"), a); const A = shoulder(0, 700, 1, a, 0), B = shoulder(0, 700, 1, a, 1), P = [0, 574 + 2 * Math.sin(t * 3)];
    setA("bPh", "transform", `translate(${P[0]} ${f1(P[1])})`); setA("bF", "transform", `translate(${P[0]} ${f1(P[1] + 18)})`);
    drawArm("bL", A, [P[0] - 40, P[1] + 22], 0, { need: 140 }); drawArm("bR", B, [P[0] + 40, P[1] + 22], 1, { need: 140 });
    poseClock("bc", 330, -230, 451); ["bPh", "bF"].forEach((q) => setA(q, "opacity", t < c.phIn + 0.3 ? 1 : 0));
  }

  /* ================= THE OFFICE: one frame ================= */
  function poseOffice(t) {
    const w = (x) => Math.sin(t * x);
    const s = { s: OS, noL: 1, noR: 1, mood: "smile", look: 5, faceX: 5, bob: 1.3 * w(2), head: 1.5 * w(1.6), blink: blink(t, 1.6) };
    if (t < c.short) Object.assign(s, { mood: "smile", head: 4 + 2 * w(6) });
    else if (t < c.side) Object.assign(s, { mood: "innocent", look: 6, head: 3 });
    else if (t < c.stare) Object.assign(s, { mood: "innocent", look: 7, lookY: -2, faceX: 8, head: 5, wide: 1.1, blink: 0 });
    else { const q = t - c.stare, l = q < 0.22 ? 4 : q < 0.46 ? 8 : 0, z = q < 0.46; Object.assign(s, { mood: z ? "innocent" : "dead", look: l, lookY: z ? -3 : 0, faceX: z ? 6 : 0, head: z ? 4 : -4, blink: inW(q, 0.46, 0.53) ? 1 : 0 }); }
    P2.pose(byId("sara"), s);
    const b = { s: OS, mood: "smile", look: -6, faceX: -6, bob: 1.2 * w(1.8), head: -2, blink: blink(t, 0.3), armL: 4, armR: -4 };
    if (inW(t, c.short - 0.06, c.side)) Object.assign(b, { mood: "innocent", head: -2 + 5 * E(c.short, c.short + 0.2, t), bob: 5 * Math.sin(Math.PI * clamp((t - c.short) / 0.3)), lookY: -2 });
    if (t >= c.side) { const q = t > c.stare; Object.assign(b, { mood: q ? "fear" : "stern", look: q ? 0 : 7, faceX: q ? 0 : 7, head: 3, blink: 0, wide: 1.1, sweat: clamp((t - c.stare) / 1) }); }
    P2.pose(byId("bossO"), b);
    const e = { s: OS, noL: 1, noR: 1, mood: "smile", look: -6, faceX: -5, bob: 1.3 * w(2.2), head: 2 * w(1.5), blink: blink(t, 0.7), armL: 4 }, rs = E(c.side - 0.1, c.side + 0.14, t);
    if (t >= c.side - 0.1) Object.assign(e, { mood: t < c.stare + 0.3 ? "cheer" : "innocent", head: -9 * rs, look: t < c.stare + 0.3 ? -5 : 0, blink: 0 });
    P2.pose(byId("emirO"), e);
    const R = shoulder(OX.emir, OY, OS, e, 1), up = [OX.emir + 64, OY - 330 * OS + 14 * w(10)], dn = [OX.emir + 66, OY - 128 * OS];
    drawArm("eL", shoulder(OX.emir, OY, OS, e, 0), [OX.emir - 66, OY - 128 * OS], 0, { need: 150 }); drawArm("eR", R, L2(dn, up, rs), 1, { need: 150, palm: rs > 0.5 ? 1 : 0 });
    const A = shoulder(OX.sara, OY, OS, s, 0), B = shoulder(OX.sara, OY, OS, s, 1), F = [OX.sara + 4, OY - 176 * OS + 3 * w(2)];
    setA("fold", "transform", `translate(${f1(F[0])} ${f1(F[1])}) rotate(${f1(-4 + 2 * w(1.7))})`);
    drawArm("saL", A, [F[0] - 40, F[1] + 34], 0, { need: 130 }); drawArm("saR", B, [F[0] + 40, F[1] + 30], 1, { need: 130 });
  }
