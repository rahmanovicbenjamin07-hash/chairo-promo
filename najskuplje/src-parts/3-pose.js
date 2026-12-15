  /* ================= the tag: it turns over (scaleX through 0); the text changes when it is edge-on ================= */
  const KMF = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ".")} KM`;
  const flipX = (t, T0) => T0.reduce((k, t0) => (Math.abs(t - t0) < 0.1 ? Math.min(k, Math.abs(Math.sin(((t - t0) / 0.1) * Math.PI / 2))) : k), 1);
  function poseTag(id, t, o) {
    setA(id, "opacity", o.on === false ? 0 : 1); if (o.on === false) return;
    const sx = Math.max(0.02, flipX(t, o.flips || [])), hy = o.hang, sp = (o.kicks || []).reduce((q, t0) => q + 5 * spring(t, t0, 16, 4), 0), sc = o.s || 1;
    setA(id, "transform", `translate(${TGP[0] + (o.x || 0)} ${f1(TGP[1] + (o.y || 0))}) rotate(${f1(1.3 * Math.sin(t * 1.9) + sp)} 0 ${hy})`);
    setA(`${id}s`, "d", `M${-o.hw} ${hy} Q${f1(-12 * sx)} ${hy + 30} 0 ${-TH / 2 + 15} Q${f1(12 * sx)} ${hy + 30} ${o.hw} ${hy}`);
    setA(`${id}f`, "transform", `scale(${(sx * sc).toFixed(3)} ${sc.toFixed(3)})`);
    const T = byId(`${id}t`), U = byId(`${id}u`); if (T.textContent !== o.txt) T.textContent = o.txt; if (U.textContent !== (o.sub || "")) U.textContent = o.sub || "";
    setA(`${id}t`, "y", o.sub ? 42 : 27); setA(`${id}t`, "font-size", o.sub ? (o.txt.length > 7 ? 49 : 54) : 62);
  }
  const armT = (R, ex = "") => `translate(${f1(R.W[0])} ${f1(R.W[1])}) rotate(${f1(R.a)}) ${ex}`;
  const snip = (id, t, on) => { const s = byId(id), a = on ? 9 + 9 * Math.sin(t * 16) : 7; s.querySelector(".b1").setAttribute("transform", `rotate(${f1(-a)})`); s.querySelector(".b2").setAttribute("transform", `rotate(${f1(a)})`); };

  /* ================= LONDON ================= */
  function poseLondon(t) {
    const st = { s: ZS, headS: 0.82, noL: 1, noR: 1, mood: "smile", look: -4, lookY: 7, faceY: 5, faceX: -2, bob: 1.4 * Math.sin(t * 1.9), head: -4 + 1.2 * Math.sin(t * 1.4), blink: blink(t, 2.1), stR: 1.5 * Math.sin(t * 3) };
    if (t >= c.look + 0.05) Object.assign(st, { look: 0, lookY: 0, faceY: 0, head: 3 * Math.sin(t * 2.2), mood: "cheer" });
    if (t >= c.rec) Object.assign(st, { mood: "smile", look: 7, faceX: 6, head: 5, lookY: -2, stR: 4 * Math.sin((t - c.rec) * 12) * Math.exp(-(t - c.rec) * 2) });
    P2.pose(byId("john"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1), off = [0, 0];
    const RR = drawKenArm("jR", "jhR", "john", SR, 1, t, off, 1), RL = drawKenArm("jL", "jhL", "john", SL, 0, t, off, 1);
    setA("combJ", "opacity", t < c.look + 0.1 ? 1 : 0); setA("combJ", "transform", armT(RR, "scale(.72) translate(3 -78)"));
    setA("scissJ", "transform", armT(RL, "scale(.82) translate(0 -50)")); snip("scissJ", t, t < c.look);
    /* the client: pleased, until he reads his own price */
    const g = { sit: SIT - 10, headS: 0.8, noL: 1, noR: 1, bob: 1.2 * Math.sin(t * 2.1), head: 1.4 * Math.sin(t * 1.5), mood: "smile", blink: t < c.look ? 0 : blink(t, 0.4), lookY: -2 };
    if (t >= c.look) { const k = E(c.look, c.look + 0.14, t, eo); Object.assign(g, { mood: "fear", wide: 1 + 0.3 * k, look: 0, lookY: 9 * k, faceY: 7 * k, headY: 4 * k, bob: 0, blink: 0, head: 0 }); }
    if (t >= c.look + 0.62) { const k = E(c.look + 0.62, c.look + 0.76, t, eo); Object.assign(g, { mood: "fearD", wide: 1.34, pupS: lerp(1, 0.55, k), lookY: 0, faceY: 7 * (1 - k), headY: 4 * (1 - k), head: 1.2 * Math.sin(t * 26), bob: 5 * k, sweat: clamp((t - c.look - 0.7) / 1.2) }); }
    if (t >= c.rec) Object.assign(g, { mood: "fear", look: 6, lookY: -4, wide: 1.15, pupS: 0.8, head: 4, sweat: 0 });
    P2.pose(byId("lord"), g);
    setA("capeL", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2) - 0.5 * Math.max(0, g.bob))})`);
    poseTag("tgL", t, { txt: "16.420 $", flips: [c.shop], hang: -100, hw: 42, kicks: [c.look + 0.02], s: 1 + 0.06 * Math.sin(Math.PI * clamp((t - c.look) / 0.34)) });
    { const k = E(c.rec, c.rec + 0.2, t, (x) => backO(x, 1.4)), on = t >= c.rec; setA("rec", "opacity", on ? 1 : 0); if (on) setA("rec", "transform", `rotate(${f1(-5 * (1 - k) + 3 * spring(t, c.rec + 0.16, 20, 6))}) scale(${lerp(1.5, 1, k).toFixed(3)})`); }
    for (let i = 0; i < 8; i++) { const on = t < c.look + 0.3, u = ((t * 1.1 + i / 8) % 1 + 1) % 1; setA(`lk${i}`, "opacity", on && u < 0.8 && i % 2 === 0 ? 1 : 0); if (on) setA(`lk${i}`, "transform", `translate(${f1(-84 - 66 * u * (1 + (i % 4) * 0.3))} ${f1(262 + 340 * u * u)}) rotate(${f1(i * 50 + 300 * u)})`); }
    setA("bus", "transform", `translate(${f1(((t * 62 + 250) % 560) - 110)} 458)`); setA("lcl", "transform", `translate(${f1(-t * 7)} 0)`);
  }

  /* ================= KENAN'S SHOP ================= */
  function cloth(t, A, B, len) {
    const g = byId("cloth"), [x0, y0] = A, [x1, y1] = B, w = Math.max(16, x1 - x0), n = 4, q = (i) => 5 * Math.sin(t * 2.6 + i * 1.7), yb = (i) => lerp(y0, y1, i / n) + len + q(i) + (i % 2 ? 10 : 0), X = (i) => x0 + w * i / n + (i / n - 0.5) * 18;
    let d = `M${f1(x0)} ${f1(y0)} Q${f1((x0 + x1) / 2)} ${f1((y0 + y1) / 2 + Math.min(34, w * 0.1))} ${f1(x0 + w)} ${f1(y1)} L${f1(X(n))} ${f1(yb(n))}`;
    for (let i = n; i > 0; i--) d += ` Q${f1((X(i) + X(i - 1)) / 2)} ${f1((yb(i) + yb(i - 1)) / 2 + 14)} ${f1(X(i - 1))} ${f1(yb(i - 1))}`;
    g.querySelector(".c1").setAttribute("d", d + "Z");
    g.querySelector(".c2").setAttribute("d", [1, 2, 3].map((i) => `M${f1(x0 + w * i / n)} ${f1(lerp(y0, y1, i / n) + 30)} Q${f1(X(i) + 6 * Math.sin(t * 2 + i))} ${f1((y0 + yb(i)) / 2)} ${f1(X(i))} ${f1(yb(i) - 6)}`).join(" "));
    g.querySelector(".c3").setAttribute("d", w > 60 ? `M${f1(x0 + w * 0.34)} ${f1(lerp(y0, y1, 0.34) + Math.min(34, w * 0.1) * 0.9)} Q${f1(x0 + w / 2)} ${f1((y0 + y1) / 2 + Math.min(34, w * 0.1) * 1.05)} ${f1(x0 + w * 0.66)} ${f1(lerp(y0, y1, 0.66) + Math.min(34, w * 0.1) * 0.9)}` : "");
  }
  function poseShop(t) {
    const runs = RUNS(t), seat = SEAT(t), call = inW(t, c.call, c.home), clothOn = t < c.home || runs;
    const st = { s: ZS, headS: 0.82, noL: 1, noR: 1, mood: "smile", look: -5, lookY: 0, faceX: -4, bob: 1.6 * Math.sin(t * 1.9), head: -3 + 1.2 * Math.sin(t * 1.2), blink: blink(t, 2.1) };
    if (t < c.drop) Object.assign(st, { mood: "smile", look: -7, faceX: -6 });
    else if (t < c.call) { const k = E(c.drop, c.drop + 0.3, t); Object.assign(st, { mood: "sad", look: lerp(-7, 0, k), lookY: 5 * k, faceX: 0, head: 4 * k, headY: 7 * k, bob: -8 * k }); }
    else if (call) Object.assign(st, { mood: t < LS("k1") ? "flat" : "stern", ear: 1, look: -4, lookY: -2, faceX: -2, head: -5 + (inW(t, LS("k1"), LE("k1")) ? 3 * Math.sin((t - LS("k1")) * 11) : 0), bob: 2 * Math.sin(t * 3) });
    else if (t < c.h2) {
      if (t < c.cal) Object.assign(st, { mood: "flat", look: -3, lookY: 9, faceY: 8, faceX: -3, head: 2 });
      else if (t < c.sum) Object.assign(st, { mood: "fear", wide: 1.14, look: 7, lookY: 1, faceX: 7, head: 4 + 1.6 * Math.sin(t * 18), blink: 0, sweat: clamp((t - c.run - 0.2) / 1.3) });
      else { const k = E(c.sum, c.sum + 0.14, t, eo); Object.assign(st, { mood: "fearD", wide: 1 + 0.3 * k, pupS: lerp(1, 0.5, k), look: 0, faceX: 0, head: 1.2 * Math.sin(t * 28), bob: 5 * k, blink: 0 }); }
    }
    else if (t < c.again) Object.assign(st, { mood: "cheer", look: 0, faceX: 0, head: 3 * Math.sin(t * 4) });
    else if (t < c.phM) Object.assign(st, { mood: "stern", look: t < c.again + 0.42 ? -7 : 0, faceX: t < c.again + 0.42 ? -5 : 0, head: 4 * Math.sin((t - c.again) * 5), bob: 5 * E(c.again + 0.1, c.again + 0.3, t) });
    else if (t < c.run2) Object.assign(st, { mood: "smile", look: 0, faceX: 0 });
    else if (runs) Object.assign(st, { mood: t < c.inn + 0.1 ? "smile" : "cheer", look: -8, faceX: -6, head: -5, bob: t < c.inn + 0.1 ? 0 : 6 * Math.abs(Math.sin((t - c.inn) * 8)) });
    else if (t < c.zero) Object.assign(st, { mood: "smile", look: t > c.cut + 0.6 ? 0 : -3, lookY: 6, faceY: 5, faceX: -2 });
    else Object.assign(st, { mood: "cheer", look: 0, faceX: 0, head: 3 * Math.sin(t * 5), bob: 4 * Math.abs(Math.sin((t - c.zero) * 7)) });
    P2.pose(byId("kenan"), st);
    const SL = shoulder(ZX, ZY, ZS, st, 0), SR = shoulder(ZX, ZY, ZS, st, 1), off = [0, 0];
    const RR = drawKenArm("kR", "hR", "kenan", SR, 1, t, off), RL = drawKenArm("kL", "hL", "kenan", SL, 0, t, off);
    ["kL", "hL"].forEach((q) => setA(q, "opacity", call ? 0 : 1));
    setA("comb", "opacity", seat && t < c.zero ? 1 : 0); setA("comb", "transform", armT(RR, "scale(.72) translate(3 -78)"));
    setA("sciss", "opacity", seat ? 1 : 0); setA("sciss", "transform", armT(RL, "scale(.82) translate(0 -50)")); snip("sciss", t, t < c.zero);
    setA("cloth", "opacity", clothOn ? 1 : 0);
    if (clothOn) { const up = (R, s) => [R.W[0] + s * 4, R.W[1] - 16]; let A = up(RL, 1), B = up(RR, -1); if (call) { const k = E(c.call, c.call + 0.16, t); B = [RR.W[0] + 8, RR.W[1] + 14]; A = [lerp(A[0], B[0] - 22, 1), B[1]]; void k; } cloth(t, A, B, call ? 150 : t >= c.drop && !runs ? lerp(206, 150, E(c.drop, c.drop + 0.3, t)) : 206); }

    /* ---- the tag ---- */
    const N = t < c.run ? 1 : Math.round(lerp(1, 300, E(c.run, c.sum - 0.06, t, (x) => x * x * (2 - x)))), cnt = inW(t, c.run, c.h2);
    let o = { hang: -142, hw: 24, txt: "? KM", flips: [c.shop, c.t15], kicks: [c.shop + 0.05, c.t15, c.drop + 0.1] };
    if (t >= c.t15) o.txt = "15 KM";
    if (cnt) Object.assign(o, { txt: KMF(15 * N), sub: `15 KM × ${N} ${N % 10 === 1 && N !== 11 ? "dan" : "dana"}`, s: 1 + 0.14 * E(c.run, c.run + 0.3, t) + 0.14 * Math.sin(Math.PI * clamp((t - c.sum) / 0.3)), kicks: [c.sum] });
    if (runs || t >= c.endCard) o.on = false;
    if (seat) o = { on: t < c.endCard, hang: -100, hw: 42, txt: t >= c.zero ? "0 KM" : "? KM", flips: [c.zero], kicks: [c.cut, c.zero], s: 1 + 0.16 * E(c.zero, c.zero + 0.24, t, (x) => backO(x, 2)) };
    poseTag("tgS", t, o);

    /* ---- the calendar ---- */
    if (inW(t, c.cal - 0.02, c.h2)) {
      const k = E(c.cal, c.cal + 0.2, t, (x) => backO(x, 1.6)); setA("cal", "opacity", t >= c.cal ? 1 : 0); setA("cal", "transform", `translate(${CALP[0]} ${CALP[1]}) scale(${Math.max(0.01, 0.8 * k).toFixed(3)}) rotate(${f1(1.4 * Math.sin(t * 30) * (t > c.run && t < c.sum ? 1 : 0))})`);
      const set = (id, v) => { const e = byId(id).querySelector(".n"); if (e.textContent !== String(v)) { e.textContent = v; e.setAttribute("font-size", v > 99 ? 80 : 96); } };
      set("cpB", N);
      for (let i = 0; i < NPG; i++) {
        const P = 0.62, t0 = c.run + i * P / NPG, on = t >= t0 && t < c.sum + 0.5; let u = (t - t0) / P, cyc = Math.floor(u); if (t0 + cyc * P > c.sum - 0.02) { cyc = Math.max(0, Math.ceil((c.sum - 0.02 - t0) / P) - 1); u = (t - t0) / P - cyc; } else u -= cyc;
        setA(`cp${i}`, "opacity", on && u < 1 ? 1 : 0); if (!on || u >= 1) continue;
        const s = (i * 7 + cyc * 5) % 5 - 2; set(`cp${i}`, Math.round(lerp(1, 300, E(c.run, c.sum - 0.06, t0 + cyc * P, (x) => x * x * (2 - x)))));
        setA(`cp${i}`, "transform", `translate(${f1(CALP[0] + (s * 38 + 40) * u)} ${f1(CALP[1] - 130 * u + 780 * u * u)}) rotate(${f1((s * 40 + 30) * u)}) scale(${lerp(0.8, 0.56, u).toFixed(3)} ${(lerp(0.8, 0.56, u) * Math.max(0.15, Math.abs(Math.cos(u * 5 + i)))).toFixed(3)})`);
      }
    }

    /* ---- Mirza in the chair ---- */
    if (seat) {
      const n = t >= c.zero, g = { sit: SIT - 10, headS: 0.8, noL: 1, noR: 1, bob: 1.4 * Math.sin(t * 2.3), head: 1.6 * Math.sin(t * 1.5), mood: "smile", lookY: 0, blink: blink(t, 0.4) };
      if (!n) Object.assign(g, { look: t < c.cut + 0.5 ? 0 : 0, lookY: t > c.cut + 0.45 ? 8 : 0, faceY: t > c.cut + 0.45 ? 5 : 0 }); else Object.assign(g, { mood: "happy", head: 5 * Math.sin((t - c.zero) * 6), bob: 5 * Math.abs(Math.sin((t - c.zero) * 8)) });
      P2.pose(byId("mirC"), Object.assign({}, g, { on: !n })); P2.pose(byId("mirN"), Object.assign({}, g, { on: n }));
      setA("cape", "transform", `translate(0 ${f1(0.8 * Math.sin(t * 2) - 0.6 * Math.max(0, g.bob))})`);
    }
    /* ---- Mirza runs in ---- */
    if (runs) {
      const k = E(c.run2 + 0.06, c.inn + 0.12, t, eo), X = lerp(-900, -262, k), mv = 1 - sm(c.inn - 0.04, c.inn + 0.16, t), ph = X * 0.026, a = { s: GS, x: X, y: 0, headS: 0.8, noL: 1, noR: 1, lean: 9 * mv, bob: 9 * Math.abs(Math.sin(ph)) * mv + (1 - mv) * 3 * Math.sin(t * 13), mood: mv > 0.3 ? "fear" : "happy", look: 6, faceX: 5, head: 4 * (1 - mv) * Math.sin(t * 5), blink: 0, sweat: clamp((t - c.run2) / 1.1) };
      P2.pose(byId("mirR"), a);
      const A = shoulder(0, MRY, GS, a, 0), B = shoulder(0, MRY, GS, a, 1), HY = MRY - GS * 130 - a.bob * 0.6;
      const up = E(c.inn, c.inn + 0.2, t, (x) => backO(x, 1.5)), sw = Math.sin(ph) * mv;
      const hl = L2([A[0] - 26 + 60 * sw, A[1] + 118 - 30 * Math.abs(sw)], [A[0] - 78, A[1] - 112 + 8 * Math.sin(t * 13)], up), hr = L2([B[0] + 30 - 60 * sw, B[1] + 118 - 30 * Math.abs(sw)], [B[0] + 78, B[1] - 112 + 8 * Math.sin(t * 13)], up);
      drawArm("rL", A, hl, 0, { need: 176, palm: up > 0.5 }); drawArm("rR", B, hr, 1, { need: 176, palm: up > 0.5 });
      [0, 1].forEach((i) => { const s = i ? 1 : -1, w = Math.sin(ph + (i ? Math.PI : 0)) * mv, hx = X + s * 30, fx = X + s * 34 + 92 * w, lift = Math.max(0, Math.cos(ph + (i ? Math.PI : 0))) * 62 * mv, fy = 722 - lift, kx = (hx + fx) / 2 + 30 * Math.abs(w) + 10 * mv, ky = (HY + fy) / 2 - 4; setA(`ml${i}`, "d", `M${f1(hx)} ${f1(HY)} Q${f1(kx)} ${f1(ky)} ${f1(fx)} ${f1(fy - 14)}`); setA(`mls${i}`, "transform", `translate(${f1(fx)} ${f1(fy)}) rotate(${f1(-26 * w)})`); });
    }
    /* ---- the door, the clock, the poles ---- */
    { const op = t < c.run2 ? 0 : 1, L = DR.x - DR.w / 2; setA("door", "transform", `translate(${L} ${DR.t}) scale(${lerp(1, 0.22, op)} 1)`); }
    const late = E(c.empty, c.call, t, (x) => x), mins = t < c.home ? 17 * 60 + 18 * late : t < c.phK ? 17 * 60 + 18 : t < c.again ? 19 * 60 + 24 : t < c.phM ? 17 * 60 + 18 : 16 * 60 + 59 + (seat ? 12 : 0);
    poseClock("ck", CK.x, CK.y, mins);
    { const y = f1(-((t * 46) % PLP)); setA("plA", "transform", `translate(0 ${y})`); setA("plB", "transform", `translate(0 ${y})`); }
  }

  /* ================= MIRZA'S HOME ================= */
  function poseHome(t) {
    const night = t >= c.lockA && t < c.day2, sick = SICK(t), call = t < c.back;
    setA("wNig", "opacity", night ? 1 : 0);
    const X0 = 0, sh = (st, s) => shoulder(X0, DY, 1, st, s);
    const a = { sit: SIT, headS: 0.8, noL: 1, noR: 1, mood: "smile", bob: 1.2 * Math.sin(t * 2), head: 1.5 * Math.sin(t * 1.6), blink: blink(t, 0.7) };
    const show = (o) => Object.entries(o).forEach(([k, v]) => setA(k, "opacity", v ? 1 : 0));
    if (sick) {
      const s = Object.assign(a, { mood: "sad", head: -7 + 1.1 * Math.sin(t * 34), headY: 6, lookY: 3, look: 0, blink: inW(t, c.sick + 0.4, c.sick + 0.52) ? 1 : 0, wide: 0.94 });
      P2.pose(byId("mirS"), s); show({ hPh: 0, hPad: 0, mL: 0, mR: 0, mfL: 0, mfR: 0, mhR: 0 });
      setA("therm", "transform", `translate(12 ${f1(426 - s.bob)}) rotate(${f1(-24 + s.head)})`); return;
    }
    if (call) {
      const j = E(c.joj, c.joj + 0.16, t, (x) => backO(x, 1.6)), on = t >= c.joj;
      Object.assign(a, { ear: 1, mood: on ? "fearD" : "smile", wide: on ? 1.3 : 1, look: on ? 0 : 5, lookY: on ? 0 : 5, bob: on ? 10 * j : 0, head: on ? 5 * Math.sin((t - c.joj) * 9) * Math.exp(-(t - c.joj) * 2) : 3, blink: 0, sweat: on ? clamp((t - c.joj) / 1.3) : 0 });
      P2.pose(byId("mirH"), a); const B = sh(a, 1), H0 = [40, 556], H1 = [74, 424 - a.bob * 0.6], hr = L2(H0, H1, E(c.joj + 0.02, c.joj + 0.2, t, (x) => backO(x, 1.2)));
      show({ hPh: 0, hPad: 1, mL: 0, mR: 1, mfL: 0, mfR: on ? 0 : 1, mhR: on ? 1 : 0 });
      const f = E(c.joj, c.joj + 0.34, t, ei); setA("hPad", "transform", `translate(${f1(lerp(6, -10, f))} ${f1(lerp(556, 574, f) - 46 * Math.sin(Math.PI * f))}) rotate(${f1(lerp(-4, 14, f))}) scale(.86)`);
      drawArm("mR", B, hr, 1, { elbow: on ? [B[0] + 42, B[1] + 26] : [B[0] + 24, B[1] + 62] }); setA("mfR", "transform", `translate(${f1(hr[0] + 4)} ${f1(hr[1])})`);
      setHand("mhR", "flat", hr, -28, 1); setA("mhR", "transform", `translate(${f1(hr[0])} ${f1(hr[1])}) rotate(-34) scale(-.7 .7)`);
      return;
    }
    /* with his phone */
    const bad = t >= c.phM; Object.assign(a, { mood: bad ? "fearD" : t < c.done ? "smile" : "cheer", wide: bad ? 1.25 : 1.05, lookY: bad ? 4 : 8, faceY: 5, head: bad ? 1.5 * Math.sin(t * 24) : 2 * Math.sin(t * 1.8) });
    P2.pose(byId("mirH"), a); show({ hPh: 1, hPad: 0, mL: 1, mR: 1, mfL: 1, mfR: 1, mhR: 0 });
    const A = sh(a, 0), B = sh(a, 1), P = [0, 540 + 2 * Math.sin(t * 3)]; setA("hPh", "transform", `translate(${P[0]} ${f1(P[1])})`);
    drawArm("mL", A, [P[0] - 27, P[1] + 16], 0, { elbow: [A[0] - 22, A[1] + 62] }); drawArm("mR", B, [P[0] + 27, P[1] + 16], 1, { elbow: [B[0] + 22, B[1] + 62] });
    setA("mfL", "transform", `translate(${P[0] - 27} ${f1(P[1] + 16)})`); setA("mfR", "transform", `translate(${P[0] + 27} ${f1(P[1] + 16)})`);
  }
