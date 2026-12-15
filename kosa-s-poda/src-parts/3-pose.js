  /* ================= the tag: it turns over (scaleX through 0); the text changes when it is edge-on ================= */
  const flipX = (t, T0) => T0.reduce((k, t0) => (Math.abs(t - t0) < 0.1 ? Math.min(k, Math.abs(Math.sin(((t - t0) / 0.1) * Math.PI / 2))) : k), 1);
  function poseTag(id, t, o) {
    setA(id, "opacity", o.on === false ? 0 : 1); if (o.on === false) return;
    const sx = Math.max(0.02, flipX(t, o.flips || [])), hy = o.hang, sp = (o.kicks || []).reduce((q, t0) => q + 5 * spring(t, t0, 16, 4), 0), sc = o.s || 1;
    setA(id, "transform", `translate(${TGP[0] + (o.x || 0)} ${f1(TGP[1] + (o.y || 0))}) rotate(${f1(1.3 * Math.sin(t * 1.9) + sp)} 0 ${hy})`);
    setA(`${id}s`, "d", `M${-o.hw} ${hy} Q${f1(-12 * sx)} ${hy + 30} 0 ${-TH / 2 + 15} Q${f1(12 * sx)} ${hy + 30} ${o.hw} ${hy}`);
    setA(`${id}f`, "transform", `scale(${(sx * sc).toFixed(3)} ${sc.toFixed(3)})`);
    const T = byId(`${id}t`), U = byId(`${id}u`); if (T.textContent !== o.txt) T.textContent = o.txt; if (U.textContent !== "") U.textContent = "";
    setA(`${id}t`, "y", 27); setA(`${id}t`, "font-size", 62);
    /* v5: the shine: a white star flashes in the top-right corner (with the cash register) */
    const sh = (o.shine || []).reduce((m, t0) => (t >= t0 && t < t0 + 0.5 ? (t - t0) / 0.5 : m), -1);
    setA(`${id}k`, "opacity", sh >= 0 ? 1 : 0);
    if (sh >= 0) setA(`${id}k`, "transform", `translate(${TW / 2 - 26} ${-TH / 2 + 12}) rotate(${f1(70 * sh)}) scale(${Math.max(0.01, Math.sin(Math.PI * sh) * 1.15).toFixed(3)})`);
  }
  const armT = (R, ex = "") => `translate(${f1(R.W[0])} ${f1(R.W[1])}) rotate(${f1(R.a)}) ${ex}`;
  const snip = (id, t, on) => { const s = byId(id), a = on ? 9 + 9 * Math.sin(t * 16) : 7; s.querySelector(".b1").setAttribute("transform", `rotate(${f1(-a)})`); s.querySelector(".b2").setAttribute("transform", `rotate(${f1(a)})`); };
  const inM = (x, y) => [MA[0] + (x - MA[0]) * MS, MA[1] + (y - MA[1]) * MS];
  function cloth(t, A, B, len) {
    const g = byId("cloth"), [x0, y0] = A, [x1, y1] = B, w = Math.max(16, x1 - x0), n = 4, q = (i) => 5 * Math.sin(t * 2.6 + i * 1.7), yb = (i) => lerp(y0, y1, i / n) + len + q(i) + (i % 2 ? 10 : 0), X = (i) => x0 + w * i / n + (i / n - 0.5) * 18;
    let d = `M${f1(x0)} ${f1(y0)} Q${f1((x0 + x1) / 2)} ${f1((y0 + y1) / 2 + Math.min(34, w * 0.1))} ${f1(x0 + w)} ${f1(y1)} L${f1(X(n))} ${f1(yb(n))}`;
    for (let i = n; i > 0; i--) d += ` Q${f1((X(i) + X(i - 1)) / 2)} ${f1((yb(i) + yb(i - 1)) / 2 + 14)} ${f1(X(i - 1))} ${f1(yb(i - 1))}`;
    g.querySelector(".c1").setAttribute("d", d + "Z");
    g.querySelector(".c2").setAttribute("d", [1, 2, 3].map((i) => `M${f1(x0 + w * i / n)} ${f1(lerp(y0, y1, i / n) + 30)} Q${f1(X(i) + 6 * Math.sin(t * 2 + i))} ${f1((y0 + yb(i)) / 2)} ${f1(X(i))} ${f1(yb(i) - 6)}`).join(" "));
    g.querySelector(".c3").setAttribute("d", "");
  }

  /* ================= THE SHOP ================= */
  const CALL = (t) => inW(t, c.pick, c.ring2) || inW(t, c.offer - 0.02, c.sweep) || inW(t, c.back, c.nope);
  function poseShop(t) {
    const seat = SEAT(t), call = CALL(t), night = NIGHT(t), ring = inW(t, c.ring, c.pick) || inW(t, c.ring2, c.offer - 0.02), bag = t < c.town || inW(t, c.sweep, c.who);
    setA("wNig", "opacity", night ? 1 : 0); setA("dimW", "opacity", night ? 0.6 : 0);
    /* ---- the barber ---- */
    const st = { s: ZS, headS: 0.82, noL: 1, noR: 1, mood: "smile", look: 0, lookY: 0, bob: 1.6 * Math.sin(t * 1.9), head: 1.4 * Math.sin(t * 1.3), blink: blink(t, 2.1) };
    if (t < c.court) Object.assign(st, t < c.price ? { mood: "smile", lookY: 7, faceY: 5, look: -1, blink: 0 } : { mood: "grin", lookY: 0, head: 4 * Math.sin((t - c.price) * 6), bob: 4 * Math.abs(Math.sin((t - c.price) * 6)) });
    else if (t < c.town) { const k = E(c.court + 0.06, c.court + 0.2, t, eo); Object.assign(st, { mood: "fearD", wide: 1 + 0.3 * k, pupS: lerp(1, 0.55, k), lookY: 5 * k, head: 1.2 * Math.sin(t * 26), bob: 8 * k, blink: 0, sweat: clamp((t - c.court - 0.3) / 1.0) }); }
    else if (t < c.press) Object.assign(st, { look: -4, lookY: 7, faceY: 5, faceX: -2 });
    else if (t < c.ring) Object.assign(st, { mood: "stern", look: t < c.shoo ? 7 : -7 * Math.sin((t - c.shoo) * 9), faceX: t < c.shoo ? 6 : 0, head: t < c.shoo ? 5 : 4 * Math.sin((t - c.shoo) * 18) });
    else if (ring) Object.assign(st, { mood: t < c.pick ? "surprised" : "bored", look: 8, lookY: 2, faceX: 9, head: 6 });
    else if (inW(t, c.pick, c.no)) Object.assign(st, { ear: 1, mood: "surprised", wide: 1.1, look: -5, faceX: -2, head: -4 + 1.5 * Math.sin(t * 5) });
    else if (inW(t, c.no, c.ring2)) Object.assign(st, { ear: 1, mood: "stern", head: 9 * Math.sin((t - c.no) * 17) * Math.exp(-(t - c.no) * 2), faceX: 5 * Math.sin((t - c.no) * 17) * Math.exp(-(t - c.no) * 2) });
    else if (inW(t, c.offer - 0.02, c.sweep)) { const k = E(c.eyes, c.eyes + 0.14, t, eo); Object.assign(st, { ear: 1, mood: t < c.eyes ? "bored" : "shock", wide: 1 + 0.38 * k, bob: 9 * k, blink: 0, head: -4 * (1 - k) }); }
    else if (inW(t, c.sweep, c.who)) Object.assign(st, { mood: t < c.sold ? "smile" : "grin", lookY: t < c.sold ? 8 : 0, faceY: t < c.sold ? 6 : 0, look: t < c.sold ? 5 * Math.sin((t - c.sweep) * 9) : 0 });
    else if (inW(t, c.who, c.moon)) Object.assign(st, { look: -4, lookY: 7, faceY: 5 });
    else if (inW(t, c.back, c.nope)) Object.assign(st, { ear: 1, mood: "fear", wide: 1.1, look: -4, head: -4 + 1.5 * Math.sin(t * 8), sweat: ((t - c.back) / 1.1) % 1 });
    else if (inW(t, c.law, c.letter)) Object.assign(st, { mood: "surprised", look: 7, lookY: -3, faceX: 5, head: 4 });
    else if (inW(t, c.letter, c.money)) Object.assign(st, { mood: t < c.orA ? "fear" : "fearD", wide: 1.18, lookY: t < c.orA ? 6 : 8, faceY: 5, look: -5 + 10 * ((t * 1.4) % 1), blink: 0, sweat: t > c.orB ? clamp((t - c.orB) / 1.1) : 0, head: 1.2 * Math.sin(t * 14) });
    else if (inW(t, c.money, c.end1)) Object.assign(st, t < c.empty ? { mood: "flat", lookY: 8, faceY: 6 } : t < c.bills ? { mood: "sad", look: 3, lookY: -6, faceY: -2, head: -3 } : { mood: "sad", lookY: 2, head: 5 * Math.sin((t - c.bills) * 5), blink: 0 });
    else if (night) { const k = E(c.look, c.look + 0.4, t); Object.assign(st, { mood: "sad", look: lerp(0, -8, k), lookY: lerp(8, -6, k), faceX: -10 * k, faceY: lerp(6, -4, k), headY: 5 * (1 - k), head: lerp(4, -8, k), bob: -6 }); }
    P2.pose(byId("fr"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1), off = [0, 0];
    const RR = drawKenArm("kR", "hR", "fr", SR, 1, t, off, 1), RL = drawKenArm("kL", "hL", "fr", SL, 0, t, off, 1);
    ["kL", "hL"].forEach((q) => setA(q, "opacity", call ? 0 : 1));
    const cut = seat && !inW(t, c.press + 0.2, c.ring);
    setA("comb", "opacity", cut ? 1 : 0); setA("comb", "transform", armT(RR, "scale(.72) translate(3 -78)"));
    setA("sciss", "opacity", seat ? 1 : 0); setA("sciss", "transform", armT(RL, "scale(.82) translate(0 -50)")); snip("sciss", t, cut && t < c.dive);
    setA("cloth", "opacity", night ? 1 : 0); if (night) cloth(t, [RL.W[0] + 4, RL.W[1] - 16], [RR.W[0] - 4, RR.W[1] - 16], 196);
    /* ---- the bag + the hair off the floor ---- */
    setA("bag", "opacity", bag ? 1 : 0); const by = 112 + BAGY(t);
    if (bag) setA("bag", "transform", `translate(60 ${f1(by)}) rotate(${f1(1.2 * Math.sin(t * 2.4))})`);
    const grab = inW(t, c.sweep, c.who) || t < c.price, g0 = t < c.price ? c.grab : c.sweep + 0.16, gs = t < c.price ? 0.11 : 0.085;
    for (let i = 0; i < NFL; i++) {
      const [x, y, r] = FLOORL[i], u = (t - g0 - i * gs) / 0.42, t1 = c.month + 0.1 + i * 0.16;
      setA(`bl${i}`, "opacity", grab && u < 0.96 ? 0 : 1);
      const on = (t < c.price || t >= t1) && t < c.moon && !(grab && u >= 1); setA(`fl${i}`, "opacity", on ? 1 : 0); if (!on) continue;
      let X = x, Y = y, R = r;
      if (inW(t, c.town, c.ring)) { const q = clamp((t - t1) / 0.5); X = lerp(x * 0.5, x, q); Y = lerp(430, y, q * q); R = r + 200 * (1 - q); }
      if (grab && u > 0) { const g = inM(60 + BAGL[i][0], by + BAGL[i][1] - 70), q = eo(clamp(u)); X = lerp(x, g[0], q); Y = lerp(y, g[1], q) - 30 * Math.sin(Math.PI * clamp(u)); X += (x < 60 ? -70 : 70) * Math.sin(Math.PI * clamp(u)); R = r + 360 * u; }
      setA(`fl${i}`, "transform", `translate(${f1(X)} ${f1(Y)}) rotate(${f1(R)})`);
    }
    /* ---- the price ---- */
    const hk = t < c.court + 0.14, sl = t >= c.sold && t < c.who;
    poseTag("tag", t, { on: (hk && t > c.grab + 1.0) || sl, x: 64, y: -78, hang: -104, hw: 34, txt: hk && t < c.price ? "? $" : "3.000 $", flips: [c.price], kicks: [c.price, c.sold], shine: [c.price + 0.06, c.price + 0.5, c.sold + 0.16, c.sold + 0.6], s: hk && t < c.price - 0.1 ? Math.max(0.02, E(c.grab + 1.0, c.grab + 1.16, t, (x) => backO(x, 2))) : hk ? 1 + 0.16 * Math.sin(Math.PI * clamp((t - c.price) / 0.36)) : Math.max(0.02, E(c.sold, c.sold + 0.16, t, (x) => backO(x, 2))) });
    /* ---- the envelope: slams on the bag in the hook; lands + opens into the letter later ---- */
    { const A = inW(t, c.court, c.town), B = inW(t, c.law, c.letter + 0.2), k = A ? E(c.court, c.court + 0.14, t, ei) : E(c.law + 0.2, c.law + 0.62, t, eo);
      setA("env", "opacity", A || B ? 1 : 0);
      if (A) setA("env", "transform", `translate(${f1(lerp(260, 64, k))} ${f1(lerp(620, 326, k))}) rotate(${f1(lerp(30, -5, k) + 2 * spring(t, c.court + 0.14, 30, 8))}) scale(${lerp(1.7, 1, k).toFixed(3)})`);
      if (B) { const q = E(c.letter, c.letter + 0.18, t); setA("env", "transform", `translate(${f1(lerp(560, 66, k))} ${f1(lerp(-60, 300, k) + 170 * q)}) rotate(${f1(lerp(70, -4, k))}) scale(${(0.72 * (1 - 0.9 * q)).toFixed(3)})`); } }
    { const on = inW(t, c.letter, c.money + 0.3), k = E(c.letter, c.letter + 0.2, t, (x) => backO(x, 1.3)), d = E(c.money, c.money + 0.28, t, ei), pop = (t0) => 1 + 0.1 * Math.sin(Math.PI * clamp((t - t0) / 0.3));
      setA("let", "opacity", on ? 1 : 0); if (on) { setA("let", "transform", `translate(60 ${f1(192 + 2 * Math.sin(t * 2.2) + 620 * d)}) rotate(${f1(24 * d)}) scale(1.02 ${Math.max(0.03, k).toFixed(3)})`);
        setA("orT", "opacity", t >= c.orB - 0.24 ? 1 : 0); setA("optA", "opacity", t >= c.orA ? 1 : 0); setA("optB", "opacity", t >= c.orB ? 1 : 0); setA("optA", "transform", `translate(0 114) scale(${pop(c.orA).toFixed(3)}) translate(0 -114)`); setA("optB", "transform", `translate(0 276) scale(${pop(c.orB).toFixed(3)}) translate(0 -276)`); } }
    /* ---- the wallet, the moth, the bills ---- */
    { const on = inW(t, c.money + 0.06, c.end1), k = E(c.money + 0.06, c.money + 0.24, t, eo); setA("wal", "opacity", on ? 1 : 0); if (on) setA("wal", "transform", `translate(60 ${f1(176 + 2 * Math.sin(t * 3) + 60 * (1 - k))}) rotate(-3) scale(${lerp(0.5, 1, k).toFixed(3)})`);
      const u = t - c.empty, mo = on && u >= 0; setA("moth", "opacity", mo ? 1 : 0); if (mo) { setA("moth", "transform", `translate(${f1(70 + 150 * eo(clamp(u / 0.9)) + 10 * Math.sin(u * 9))} ${f1(176 - 190 * eo(clamp(u / 1.2)) + 8 * Math.sin(u * 14))}) rotate(${f1(18 * Math.sin(u * 5))}) scale(1.15)`); const w = 0.25 + 0.75 * Math.abs(Math.sin(u * 22)); setA("mwL", "transform", `scale(${w.toFixed(3)} 1)`); setA("mwR", "transform", `scale(${w.toFixed(3)} 1)`); } }
    for (let i = 0; i < NBL; i++) { const u = (t - c.bills - i * 0.07) / 0.62, on = inW(t, c.bills, c.end1) && u > 0, q = clamp(u), xs = [-150, 236, -216, 300, -100, 190][i], ye = [560, 540, 400, 396, 650, 640][i]; setA(`rb${i}`, "opacity", on ? 1 : 0); if (on) setA(`rb${i}`, "transform", `translate(${f1(xs + 14 * Math.sin(u * 6 + i) * (1 - q))} ${f1(lerp(-330, ye, q * q))}) rotate(${f1([-14, 10, 8, -9, 14, -12][i] + 50 * (1 - q))})`); }
    /* ---- the client ---- */
    if (seat) {
      const g = { sit: SIT - 10, headS: 0.8, noL: 1, noR: 1, bob: 1.2 * Math.sin(t * 2.1), head: 1.4 * Math.sin(t * 1.5), mood: "smile", blink: blink(t, 0.4), lookY: 1 };
      if (inW(t, c.press, c.ring)) { const k = E(c.press + 0.1, c.press + 0.26, t, eo) * (1 - E(c.shoo + 0.1, c.shoo + 0.4, t)); Object.assign(g, { mood: k > 0.4 ? "fear" : "smile", wide: 1 + 0.16 * k, look: 8 * Math.sin((t - c.press) * 6.5) * k, sit: SIT - 10 + 10 * k, head: 3 * Math.sin((t - c.press) * 6.5) * k, blink: k > 0.4 ? 0 : g.blink }); }
      if (t >= c.who) Object.assign(g, { mood: "smile", look: 0, lookY: 0, head: 0, bob: 0, blink: inW(t, c.who + 0.5, c.who + 0.6) ? 1 : 0 });
      P2.pose(byId("neil"), g); setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2) - 0.5 * Math.max(0, g.bob))})`);
    }
    /* ---- the press ---- */
    if (inW(t, c.press, c.ring)) {
      const P = [["m0", -232, 420, 34, -420, 0], ["m1", -150, 560, 18, -320, 0.1], ["m2", 196, 520, -24, 360, 0.05], ["tvc", 248, 300, 0, 460, 0.16]];
      for (const [id, x, y, r, dx, dl] of P) { const a = E(c.press + dl, c.press + dl + 0.2, t, (q) => backO(q, 1.5)), b = E(c.shoo + 0.08 + dl * 0.6, c.shoo + 0.36 + dl * 0.6, t, ei), o = (1 - a) + b; setA(id, "opacity", 1); setA(id, "transform", `translate(${f1(x + dx * o + 5 * Math.sin(t * 7 + x))} ${f1(y + 120 * o + 4 * Math.sin(t * 9 + x))}) rotate(${f1(r + 2 * Math.sin(t * 8 + x))})`); }
      setA("rec", "opacity", Math.floor(t * 4) % 2 ? 1 : 0.25);
    }
    /* ---- the wall ---- */
    poseCal("cs", t, t < c.town ? [["MAJ", "2004"]] : t < c.ring ? [["FEB", "2004"], ["MAR", "2004"], ["APR", "2004"], ["MAJ", "2004"]] : t < c.back ? [["MAJ", "2004"]] : [["MAJ", "2005"]], inW(t, c.town, c.ring) ? [c.month, c.month + 0.26, c.month + 0.52] : []);
    if (!inW(t, c.town, c.ring)) [0, 1, 2].forEach((i) => setA(`cs${i}`, "opacity", 0));
    const sh = ring ? 3 * Math.sin(t * 70) : 0; setA("wph", "transform", `rotate(${f1(sh)})`); setA("wphh", "opacity", call ? 0 : 1); setA("wphh", "transform", `translate(0 ${ring ? f1(-5 * Math.abs(Math.sin(t * 32))) : 0})`); setA("wrl", "opacity", ring ? 1 : 0); if (ring) setA("wrl", "transform", `scale(${(1 + 0.06 * Math.sin(t * 34)).toFixed(3)})`);
  }

  /* ================= THE MOON ================= */
  function poseMoon(t) {
    const u = t - c.moon, up = 14 * Math.abs(Math.sin(u * 1.9)), st = { sit: SIT - 10, headS: 0.8, noL: 1, noR: 1, mood: t < c.moon + 0.5 ? "smile" : "happy", head: 2.5 * Math.sin(u * 2.2), blink: 0 };
    byId("mfl").style.transform = `translate(0px,${f1(-up)}px)`;
    P2.pose(byId("neilM"), st);
    const A = shoulder(0, DY, 1, st, 0), B = shoulder(0, DY, 1, st, 1), w = E(c.moon + 0.5, c.moon + 0.8, t, (x) => backO(x, 1.3));
    drawArm("aL", [A[0] - 8, A[1] + 12], [A[0] - 46, A[1] + 112 + 4 * Math.sin(u * 2)], 0, { elbow: [A[0] - 42, A[1] + 64] });
    const hr = L2([B[0] + 46, B[1] + 112], [B[0] + 74 + 12 * Math.sin(u * 9), B[1] - 62], w); drawArm("aR", [B[0] + 8, B[1] + 12], hr, 1, { elbow: L2([B[0] + 42, B[1] + 64], [B[0] + 66, B[1] + 18], w) });
    const k = E(c.moon + 0.26, c.moon + 0.44, t, (x) => backO(x, 1.4)); setA("mname", "opacity", t >= c.moon + 0.26 ? 1 : 0); setA("mname", "transform", `scale(${Math.max(0.01, k).toFixed(3)})`);
  }

  /* ================= THE COLLECTOR ================= */
  function poseRoom(t) {
    const st = { s: ZS, headS: 0.82, noL: 1, noR: 1, mood: "smile", bob: 1.4 * Math.sin(t * 2), head: 1.4 * Math.sin(t * 1.4), blink: blink(t, 1.1), lookY: 0 };
    if (t < c.f1 - 0.06) Object.assign(st, { look: t < c.room + 0.54 ? -7 : t < c.room + 0.86 ? 0 : 7, lookY: -6, faceY: -3, faceX: t < c.room + 0.54 ? -4 : t < c.room + 0.86 ? 0 : 4 });
    else if (inW(t, c.f1 - 0.06, c.mine)) { const i = t < c.f2 - 0.06 ? -1 : t < c.f3 - 0.06 ? 0 : 1; Object.assign(st, { look: 8 * i, lookY: -6, faceX: 6 * i, faceY: -4, head: 5 * i, blink: 0 }); }
    else if (inW(t, c.mine, c.home)) Object.assign(st, { mood: "happy", head: 4 * Math.sin((t - c.mine) * 8), bob: 5 * Math.abs(Math.sin((t - c.mine) * 7)) });
    else if (inW(t, c.nope, c.law)) { const k = E(c.nope + 0.12, c.nope + 0.26, t, eo); Object.assign(st, { mood: "stern", head: 8 * Math.sin((t - c.nope) * 20) * Math.exp(-(t - c.nope) * 2.4), bob: -5 * k, blink: 0 }); }
    else if (t >= c.end1) Object.assign(st, t < c.keep ? { mood: "smile", look: t < c.pay ? 0 : 6, lookY: 4, faceX: t < c.pay ? 0 : 4 } : { mood: "smirk", look: -6, lookY: 6, faceX: -4, faceY: 3, head: -6 });
    P2.pose(byId("co"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1), off = [0, 0];
    const RR = drawKenArm("cR", "chR", "co", SR, 1, t, off, 1); drawKenArm("cL", "chL", "co", SL, 0, t, off, 1);
    [c.f1, c.f2, c.f3].forEach((q, i) => { setA(`fr${i}`, "opacity", t < c.home && t < c.room + 0.24 + i * 0.32 ? 0 : 1); const k = t < c.home ? Math.sin(Math.PI * clamp((t - q) / 0.34)) : 0; setA(`fr${i}`, "transform", `translate(${FRX[i]} ${FRY}) rotate(${f1(3 * spring(t, q, 22, 6) + (t < c.home ? 4 * spring(t, c.room + 0.4 + i * 0.32, 22, 6) : 0))}) scale(${((1 + 0.14 * k) * (t < c.home ? Math.max(0.01, E(c.room + 0.22 + i * 0.32, c.room + 0.42 + i * 0.32, t, (x) => backO(x, 1.6))) : 1)).toFixed(3)})`); });
    const on = t >= c.mine, hugs = inW(t, c.nope + 0.14, c.law) || t >= c.keep; setA("myfB", "opacity", on && hugs ? 1 : 0); setA("myfF", "opacity", on && !hugs ? 1 : 0);
    if (on) { const hug = t >= c.nope && t < c.law ? E(c.nope + 0.14, c.nope + 0.28, t) : 0, e1 = t >= c.end1, kp = e1 ? E(c.keep, c.keep + 0.16, t, (x) => backO(x, 1)) : 0, pop = t < c.home ? E(c.mine, c.mine + 0.2, t, (x) => backO(x, 1.6)) : 1;
      const x = e1 ? lerp(-84, 20, kp) : 60, y = e1 ? lerp(230, 236, kp) : (t < c.home ? 232 : 214) + 14 * hug;
      setA(hugs ? "myfB" : "myfF", "transform", `translate(${f1(x)} ${f1(y + 2 * Math.sin(t * 3) + 120 * (1 - pop))}) rotate(${f1(e1 ? -5 + 2 * kp : -4 * hug)}) scale(${(e1 ? 0.82 : 0.88).toFixed(3)})`); }
    const cq = t >= c.pay; setA("chq", "opacity", cq ? 1 : 0); if (cq) setA("chq", "transform", `translate(${f1(RR.W[0] + 8)} ${f1(RR.W[1] - 72)}) rotate(${f1(8 + 2 * Math.sin(t * 4))}) scale(${Math.max(0.01, E(c.pay, c.pay + 0.16, t, (x) => backO(x, 1.5))).toFixed(3)})`);
  }

  /* ================= ARMSTRONG AT HOME ================= */
  function poseHome(t) {
    const j = t >= c.learn, k = E(c.learn, c.learn + 0.16, t, (x) => backO(x, 1.5));
    const a = { sit: SIT, headS: 0.8, noL: 1, noR: 1, ear: 1, mood: j ? (t < c.learn + 0.45 ? "shock" : "stern") : "smile", wide: j && t < c.learn + 0.45 ? 1 + 0.26 * k : 1, bob: j ? 7 * k * (1 - E(c.learn + 0.45, c.learn + 0.7, t)) : 1.2 * Math.sin(t * 2), look: j ? 0 : -4, head: j ? 3 * Math.sin((t - c.learn) * 7) : -3, blink: j ? 0 : blink(t, 0.7) };
    P2.pose(byId("neilH"), a); const B = shoulder(0, DY, 1, a, 1), hr = L2([52, 560], [B[0] + 62, B[1] - 14 + 4 * Math.sin(t * 9)], E(c.learn + 0.5, c.learn + 0.7, t, (x) => backO(x, 1.2)));
    drawArm("nR", B, hr, 1, { need: 150, palm: t > c.learn + 0.6, sleeve: 0.84, elbow: t > c.learn + 0.5 ? L2([B[0] + 46, B[1] + 62], [B[0] + 40, B[1] + 66], 1) : undefined });
    const q = E(c.learn + 0.6, c.learn + 0.8, t, (x) => backO(x, 1.6)), on = t >= c.learn + 0.6; setA("tho", "opacity", on ? 1 : 0); if (on) setA("tho", "transform", `scale(${Math.max(0.01, q * 1.05).toFixed(3)}) rotate(${f1(2 * Math.sin(t * 4))})`);
    poseCal("ch", t, [["MAJ", "2004"], ["AVG", "2004"], ["NOV", "2004"], ["FEB", "2005"], ["MAJ", "2005"]], [0, 1, 2, 3].map((i) => c.home + 0.1 + i * 0.2));
  }
