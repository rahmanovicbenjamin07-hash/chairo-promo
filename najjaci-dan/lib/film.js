/* "Najjači dan u sedmici" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   Hook (cream ground, big type, the phone with Analitika already below) → the phone grows to full frame, header first, white stripes:
   ZARADA, the week's bars resting on Petak, the page scrolls to "Kad je najviše posla": Petak 16–19 h, then Najmirnije Utorak
   → FRIZER CTA (code from komentar/ via poziv/) → brand close (logo draws) last.

   Seek-safe rules (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout,
   nothing that depends on the previous frame. Use hash(n) for "random" and tl.* for everything that moves. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const TOTAL = T.total;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a, b) => { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a); if (b !== undefined) tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b); };
  const at = (sel, vars, t) => tl.set(sel, vars, t);
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }

  /* the white stripe: a soft-edged white band BEHIND the text (z -1 in an isolated card); the text keeps its colour.
     o.from / o.to: band-centre x range in the element; o.hold: rest at the end before it dissolves; o.w: band width */
  let nWave = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2, hold = o.hold || 0;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold - 0.22);
  }

  /* ================= 1. hook: the question, then the answer, big type on the cream ground ================= */
  {
    const H = Z.hook;
    const build = (host, lines, pfx) => {
      let k = 0;
      $(host).innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="${pfx}${k++}">${w}</span>`).join("")}</div>`).join("");
      return k;
    };
    const nq = build("#hook-q", H.q, "hq"), na = build("#hook-a", H.a, "ha");
    for (let i = 0; i < nq; i++) i ? fadeIn(`#hq${i}`, c.hookWords[i], 0.3, 26) : tl.set("#hq0", { opacity: 1 }, 0); // word 1 is up on frame 0 (the thumbnail)
    for (let i = 0; i < na; i++) fadeIn(`#ha${i}`, c.v02Words[i], 0.3, 26);
    tl.to("#hook-q", { opacity: 0, duration: 0.12, ease: "power1.in" }, c.hookOut);
    tl.to("#hook-a", { opacity: 0, duration: 0.25, ease: "power1.in" }, c.zoom - 0.05);
  }

  /* ================= 2. the phone: Analitika → Posao (Sedmica) → scroll to "Kad je najviše posla" ================= */
  {
    const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
    const ph = IPhone.create($("#ph-host"), { id: "ph", time: Z.booking.statusTime, battery: 64 });
    ph.home.style.display = "none";
    ph.content.innerHTML = `<div id="posao-pg">${DZ.posao}</div><div id="skrol-pg">${DZ.skrol}</div>`;
    // the nav pill + home bar are the same on both pages: one persistent copy on top, so only the content scrolls
    const pg1 = $("#posao-pg"), pg2 = $("#skrol-pg");
    const navSel = 'div[style*="bottom:30px"]';
    const nav = pg1.querySelector(navSel), hi = pg1.querySelector(".hi");
    pg2.querySelector(navSel).remove(); pg2.querySelector(".hi").remove();
    const keep = document.createElement("div"); keep.className = "ph"; keep.style.cssText = "position:absolute;inset:0;background:none;box-shadow:none;pointer-events:none;z-index:30";
    keep.append(nav, hi); ph.content.append(keep);
    // 1.0 = the real Posao screen as the board draws it; the second page waits below the frame
    gsap.set(pg2, { y: 844 }); pg2.style.visibility = "hidden"; // no sliver of it under the first page
    show(pg2, c.scroll);

    // the phone: big under the type at frame 0 (a slow drift), then one continuous grow to the full frame
    const HOOK0 = { y: 351, scale: 1.4 }, HOOK1 = { y: 336, scale: 1.4 }, FULL = { y: -6, scale: 1.95 }, FULL2 = { y: -12, scale: 1.98 };
    move(ph.root, HOOK0, HOOK1, 0, c.zoom);
    move(ph.root, HOOK1, FULL, c.zoom, c.zoomD, "power2.inOut");
    move(ph.root, FULL, FULL2, c.zoom + c.zoomD, c.cta - c.zoom - c.zoomD);

    /* the white stripes (header first: Analitika / Posao / Ova sedmica are on screen before anything is lit) */
    // ZARADA 255 KM
    const zr = $("#zar").parentElement;
    stripe(zr, c.stripeZar, 0.8, { w: 150, hold: 0.3 });
    // the week: the band sweeps the bars and rests on Petak (the 5th column, P U S Č P S N), the rest steps back
    const bars = $("#bars"); bars.style.position = "relative";
    const pet = $("#bar4"), cx = pet.offsetLeft + pet.offsetWidth / 2;
    stripe(bars, c.stripeBars, c.barsD, { w: 96, from: 20, to: cx, hold: 0.55, ease: "power2.inOut" });
    [0, 1, 2, 3, 5, 6].forEach((i) => tl.to(`#bar${i}`, { opacity: 0.32, duration: 0.4, ease: "power1.out" }, c.stripeBars + c.barsD - 0.15));
    // the page scrolls to "Kad je najviše posla": one smooth move, the first page drifts up under it
    tl.fromTo(pg2, { y: 844 }, { y: 0, duration: c.scrollD, ease: "power2.inOut", immediateRender: false }, c.scroll);
    tl.fromTo(pg1, { y: 0 }, { y: -160, duration: c.scrollD, ease: "power2.inOut", immediateRender: false }, c.scroll);
    // Najviše posla · Petak, 16–19 h, then Najmirnije · Utorak, 9–11 h
    stripe("#rowBusy", c.stripeBusy, 0.8, { w: 150, hold: 0.1 });
    stripe("#rowQuiet", c.stripeQuiet, c.quietD, { w: 150, hold: 0.5 });
  }

  /* ================= 5. the dark ground for the CTA (straight after the payoff) ================= */
  tl.fromTo("#dark", { opacity: 0 }, { opacity: 1, duration: c.free - c.cta - 0.05, ease: "power1.inOut", immediateRender: false }, c.cta); // v8: fully dark before "Besplatno"

  /* ================= 7. brand close, LAST: the chair draws itself, "Chairo", two lines, chairo.app ================= */
  {
    const E = Z.endCard;
    show("#brand", c.brand);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.logoDraw, span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    // v8: a zero-length dash with round caps shows as a dot, so each stroke stays invisible until its dash is ≥ 60 units long
    // (then a quick 0.07 s fade-in): the first visible frame is already a short stroke, never a loose dot
    const ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.endLines, 0.45, 28);
    fadeIn("#e-l1", c.endLine2, 0.45, 28);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
  }

  /* ================= 6. the call to action (copied from komentar/lib/scenes.js §10) ================= */
  {
    const CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => p.getAttribute("d"));
    const S = {
      chair: (size, color, sw) => `<svg width="${size}" height="${size * 0.893}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`,
      av: (l, col, s) => `<span class="av" style="width:${s}px;height:${s}px;background:${col};font-size:${Math.round(s * 0.42)}px">${l}</span>`,
    };
    show("#cta", c.cta + 0.1);
    gsap.set("#k-free", { transformPerspective: 1200, transformOrigin: "50% 100%" });
    tl.fromTo("#k-free", { opacity: 0, rotationX: -80, scale: 0.7 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, c.free);
    $("#pill-av").innerHTML = S.chair(46, "#141414", 52);
    $("#pill-go").innerHTML = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    // v3: untyped letters take no room (display:none), so the caret travels with the typing
    $("#pill-tx").innerHTML = "FRIZER".split("").map((ch, i) => `<span id="pk${i}" style="display:none">${ch}</span>`).join("");
    tl.fromTo("#pill", { opacity: 0, y: 80, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#pill-car", { opacity: 1 }, { opacity: 0, duration: 0.28, yoyo: true, repeat: 3, ease: "steps(1)", immediateRender: false }, c.pill + 0.2);
    at("#pill-ph", { opacity: 0 }, c.keys[0]); // v7: same frame as the "F"
    c.keys.forEach((t, i) => { at(`#pk${i}`, { display: "inline-block" }, t); tl.fromTo(`#pk${i}`, { y: 8 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.fromTo("#pill-go", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.post - 0.05);
    tl.to("#pill", { y: -260, scale: 0.8, duration: 0.45, ease: "power3.in" }, c.post + 0.05);
    tl.to("#pill", { opacity: 0, duration: 0.3, ease: "none" }, c.final - 0.3); // v8: reaches 0 exactly as the big FRIZER starts (c.final): no dead gap, no double exposure
    tl.to("#k-free", { y: -70, opacity: 0, duration: 0.3, ease: "power2.in" }, c.post - 0.05); // fully gone before "Napiši"
    // the big FRIZER: a 3D block of letters
    {
      const N = 16; let h = "";
      for (let k = N; k >= 0; k--) { const p = k / N, col = k ? `rgb(${Math.round(lerp(220, 92, p))},${Math.round(lerp(168, 58, p))},${Math.round(lerp(78, 24, p))})` : "#F2EFE6"; h += `<div class="L" style="color:${col};transform:translateZ(${-k * 3}px)">FRIZER</div>`; }
      $("#big").innerHTML = h;
      // v8: opacity on the flat wrapper #bigw — opacity < 1 on the preserve-3d #big itself flattened the extrusion (v7 snap at the fade)
      gsap.set("#bigw", { opacity: 0 });
      tl.fromTo("#bigw", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, c.final);
      tl.fromTo("#big", { rotationX: -75, scale: 0.6 }, { rotationX: 0, scale: 1, duration: 0.65, ease: "back.out(1.5)", immediateRender: false }, c.final);
      bake("#big", c.final + 0.65, c.brand + 0.5, (t) => ({ rotationY: 13 * Math.sin((t - c.final - 0.65) * 2.1), rotationX: 5 * Math.sin((t - c.final) * 1.3) }), 30);
      [["#k-nap", c.final + 0.05], ["#k-kom", c.final + 0.18], ["#k-chip", c.chip]].forEach(([q, t]) => tl.fromTo(q, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t));
      tl.fromTo("#k-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, c.chip + 0.15);
      // the CTA hands over to the brand close: everything lifts away together (dissolve, never a pop)
      // v8: the move keeps its ease-in, but the opacity eases OUT so it really reaches 0 (an ease-in fade left ~25 % on its last frame)
      tl.to(["#big", "#k-nap", "#k-kom", "#k-chip"], { y: -110, duration: 0.45, ease: "power3.in" }, c.brand - 0.05);
      tl.to(["#bigw", "#k-nap", "#k-kom", "#k-chip"], { opacity: 0, duration: 0.45, ease: "power1.out" }, c.brand - 0.05);
      tl.to("#stream", { opacity: 0, duration: 0.4, ease: "power1.out" }, c.brand - 0.05);
    }
    // a stream of FRIZER comments rising behind
    {
      const NAMES = ["Brko Barber", "salon.ena", "Studio Amar", "barber_mirza", "salon.lejla", "Kod Sende", "fade.house", "Damir Barber", "salon_hana", "frizer.edo", "barbershop.tz", "Beauty Ajla", "kenan.cuts", "Salon Lana"];
      const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
      const WORDS = ["FRIZER", "FRIZER", "FRIZER!", "frizer", "FRIZER"];
      let h = "";
      NAMES.forEach((n, i) => { h += `<div class="cm" id="cm${i}" data-layout-ignore>${S.av(n[0].toUpperCase(), COLS[i % COLS.length], 58)}<div><div class="n">${n}</div><div class="w">${WORDS[i % WORDS.length]}</div></div></div>`; });
      $("#stream").innerHTML = h;
      /* v3: three fixed lanes across the full width (left-aligned, centred, right-aligned), each card ≤ 290 px wide so lanes never
         touch; in a lane a card starts every 0.9 s (≥ 120 px clear between cards); the lanes are offset in time. The stream rises
         only BELOW the chip (y 1960 → 1300), at full opacity until it dissolves near the top of its run. */
      const RISE = 2.4, Y0 = 1960, Y1 = 1300, GAPT = 0.9, OFF = [0, 0.3, 0.6];
      let k = 0;
      for (let n = 0; n < 6 && k < NAMES.length; n++) for (let lane = 0; lane < 3 && k < NAMES.length; lane++) {
        const t0 = c.post + 0.1 + OFF[lane] + n * GAPT;
        if (t0 > c.brand - 0.5) continue;
        const el = $(`#cm${k}`), w = el.offsetWidth, x = lane === 0 ? 40 : lane === 1 ? 540 - w / 2 : 1040 - w;
        gsap.set(el, { x, y: Y0 });
        tl.to(el, { y: Y1, duration: RISE, ease: "none" }, t0);
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, t0);
        tl.to(el, { opacity: 0, duration: 0.5 }, t0 + RISE - 0.55);
        k++;
      }
    }
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
