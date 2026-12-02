/* "Od 6 do 23" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
     1  the 3D barbershop (lib/shop3d.js renders #gl from the same clock: 06:00 → the time-lapse → 23:00, Kenan, the clients, the
        wall clock); at night (v2) the client DMs rise out of his phone (flat on the counter) as cartoon speech clouds
     2  the turn: grey freeze, "Šišaš cijeli dan. / Dopisuješ se cijelu noć.", then the logo + "Chairo" on "Čero", colour back
     3  the app, phone centred + big, the shop blurred behind: A = the client (Mirza) books himself → flip → B = Kenan's phone
        (lock screen pushes → Početna counts → Kako izgleda dan? + Dodaj pauzu) → the 3D shop: he sits down with a coffee → A again
        (Senad): 17:30 just got taken → 18:00 → Zakazano
     4  the CTA (v2): a generic messenger: tap "Edo frizer" → this video is sent in his chat (✓✓) → the chair logo draws itself
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set (they revert on backwards seeks). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ, DZA = window.DZA;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, FPS = 30;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a) => tl.set(sel, { autoAlpha: 1 }, a);
  const hide = (sel, a) => tl.set(sel, { autoAlpha: 0 }, a);
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function drawLogo(svg, t0, E) {
    const strokes = [...svg.querySelectorAll("path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; const ease = gsap.parseEase("power3.inOut"); while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo(svg, { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
  }
  let nSweep = 0;
  function stripe(el, t, d, o = {}) {
    if (typeof el === "string") el = $(el);
    const w = document.createElement("span"), BW = o.w || 120;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "sweep"; w.id = `sweep${nSweep++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = o.width || el.offsetWidth, x0 = -BW, x1 = W + BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  // a rolling digit reel: n stacked digits (0..n-1 mod 10), line height LH; roll(idx, t, d) moves it to show digit index idx
  const reelHTML = (id, n, LH) => `<span style="display:inline-block;height:${LH}px;overflow:hidden;vertical-align:top"><span id="${id}" style="display:flex;flex-direction:column">${Array.from({ length: n }, (_, d) => `<span style="display:block;height:${LH}px;line-height:${LH}px">${d % 10}</span>`).join("")}</span></span>`;
  const LOGO_IN = $("#e-logo").innerHTML;
  const logoSvg = (w, h, sw = 52) => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;

  /* ================= 1. the night DMs (v2): cartoon speech CLOUDS rise out of his phone (flat on the counter) and stack up — each new one
     pops out of the phone into the lowest slot, the older ones move up one slot, the oldest fade at the top. No shake. ================= */
  {
    const D = Z.dms.slice(0, c.dms.length);
    // v4 (user: "I meant FLOATING over the phone, they don't have to look like clouds"): clean message cards (a neutral messenger look:
    // white, an initial avatar, the name, the text) rise out of the phone and HOVER over it, bobbing gently, the newest lowest (lit by
    // the screen glow), the older ones pushed up a slot, the oldest fading at the top. Fast pops, no shake.
    const COLS = ["#7E8CA8", "#A98C6E", "#6F9A8B", "#9C7FA8", "#B07F6A", "#6E86A3", "#8F9A6E"];
    $("#dms").innerHTML = D.map(([nm, tx], i) => `<div class="cl" id="dm${i}"><div class="bob" id="dmb${i}"><div class="av" style="background:${COLS[i % COLS.length]}">${esc(nm[0])}</div><div class="bd"><b>${esc(nm)}</b><span>${esc(tx)}</span></div></div></div>`).join("");
    // the phone on screen (lib/shop3d.js info().phone): ≈ (386, 1408) when the night shot starts, (361, 1476) at the freeze
    const OX = 386, OY = 1408, SLOT0 = OY - 215, STEP = 150, KEEP = 4, XS = [500, 520, 490, 525, 500, 515, 495];
    c.dms.forEach((t, i) => {
      const el = `#dm${i}`;
      gsap.set(el, { xPercent: -50, yPercent: -50, x: OX + 20, y: OY - 20, opacity: 0, scale: 0.25 });
      tl.fromTo(el, { x: OX + 20, y: OY - 20, scale: 0.25 }, { x: XS[i], y: SLOT0, scale: 1, duration: 0.34, ease: "back.out(1.4)", immediateRender: false }, t);
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, t);
      for (let k = i + 1; k < c.dms.length; k++) {
        tl.to(el, { y: SLOT0 - (k - i) * STEP, duration: 0.26, ease: "power3.out" }, c.dms[k]);
        if (k - i === KEEP) tl.to(el, { opacity: 0, duration: 0.2, ease: "power1.in" }, c.dms[k]);
      }
      // hovering: a slow bob (each its own phase), from its pop until the freeze (the world stops there)
      const ph = i * 1.7;
      bake(`#dmb${i}`, t, c.freeze, (tt) => ({ y: 7 * Math.sin((tt - t) * 3.1 + ph) * Math.min(1, (tt - t) / 0.3), rotation: 0.6 * Math.sin((tt - t) * 2.3 + ph) }), 15);
    });
    // the clouds stay with the phone while the camera dollies in (the same ease as the shot)
    tl.fromTo("#dms", { x: 0, y: 0 }, { x: -25, y: 68, duration: Math.max(0.1, c.freeze - c.tl1), ease: "sine.inOut", immediateRender: false }, c.tl1);
    // the freeze: they go grey + dim behind the headline, then leave with it
    // v2: the clouds leave as the headline lands (their text competed with it). Faded per cloud + hidden: an opacity on #dms alone
    // did not reach the drop-shadowed clouds under the #overlay grayscale filter (Chrome kept drawing them at full strength)
    // v4: gone BEFORE the headline lands (round-4 audit: at cap1-0.05 they still ghosted under "Šišaš cijeli dan." for ~0.25 s)
    tl.to("#dms .cl", { opacity: 0, duration: 0.18, ease: "power2.in" }, c.cap1 - 0.17);
    tl.set("#dms", { autoAlpha: 0 }, c.cap1 + 0.02);
  }

  /* ================= 2. the freeze: grey; the headline; the logo + "Chairo"; the colour comes back ================= */
  {
    const LIVE = "grayscale(0) brightness(1) blur(0px)", GREY = "grayscale(1) brightness(0.5) blur(0px)", GREY2 = "grayscale(1) brightness(0.34) blur(0px)";
    const BOKEH = "grayscale(0) brightness(0.74) blur(18px)";
    gsap.set("#glwrap", { filter: LIVE });
    // v3: each client swap in the time-lapse lands on an exposure flash (a time-lapse frame jump), so it reads as "next client", not a glitch
    const FLASH = "grayscale(0) brightness(1.5) blur(0px)";
    (c.swaps || []).forEach((sw) => { tl.fromTo("#glwrap", { filter: LIVE }, { filter: FLASH, duration: 0.05, ease: "power1.in", immediateRender: false }, sw - 0.05); tl.fromTo("#glwrap", { filter: FLASH }, { filter: LIVE, duration: 0.16, ease: "power2.out", immediateRender: false }, sw); });
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: GREY, duration: 0.2, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#overlay", { filter: "grayscale(0)" }, { filter: "grayscale(1)", duration: 0.2, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#glwrap", { filter: GREY }, { filter: GREY2, duration: 0.45, ease: "power2.inOut", immediateRender: false }, c.brandIn - 0.2);
    // the colour returns with "Čero" (the shop at midday, blurred: the phone will stand in front of it)
    tl.fromTo("#glwrap", { filter: GREY2 }, { filter: BOKEH, duration: 0.45, ease: "power2.out", immediateRender: false }, c.color);
    // the sitting shot (v08): the shop sharp; then blurred again behind the second client's phone
    tl.fromTo("#glwrap", { filter: BOKEH }, { filter: LIVE, duration: 0.12, ease: "none", immediateRender: false }, c.sit);
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: BOKEH, duration: 0.35, ease: "power2.out", immediateRender: false }, c.sitEnd);
    tl.set("#glwrap", { filter: "grayscale(0) brightness(0.62) blur(18px)" }, c.endIn + 0.4);   // v5: the blurred shop behind the messenger phone
    $("#hl0").textContent = Z.headline[0]; $("#hl1").textContent = Z.headline[1];
    tl.fromTo("#hl0", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.cap1);
    tl.fromTo("#hl1", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.cap2);
    tl.to("#hline", { y: -60, opacity: 0, duration: 0.28, ease: "power2.in" }, c.hlOut);
    $("#mb-logo").innerHTML = LOGO_IN;
    $("#mb-word").textContent = Z.endCard.word;
    drawLogo($("#mb-logo"), c.brandIn, Z.endCard);
    tl.fromTo("#mb-word", { opacity: 0, y: 26, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.6)", immediateRender: false }, c.wordIn);
    // the brand makes room for the phone: up + smaller, gone as the phone arrives (no titles above the phone)
    // v4: the yellow "Besplatno" label; then a smooth hand-over — the logo shrinks + glides up and fades while the phone rises under it
    tl.fromTo("#mb-free", { opacity: 0, y: 18, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: "back.out(2)", immediateRender: false }, c.freeTag);
    // (round-4 audit: shrinking to 0.38 at y −430 parked the wordmark ON the phone's header for ~0.4 s — now it glides up + away and
    //  is gone before the rising phone's top gets near it)
    tl.to("#turnbrand", { y: -560, scale: 0.5, duration: 0.55, ease: "power2.inOut" }, c.phoneIn - 0.2);
    tl.to("#turnbrand", { opacity: 0, duration: 0.26, ease: "power1.in" }, c.phoneIn - 0.08);
  }

  /* ================= 3. the phones ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const SC = 1.52;   // the phone: 593 px wide (x 244–836), top 319 / bottom 1601 — centred, inside the safe box
  // (v4 audit: shown at phoneIn − 0.05 the phone flashed 2 frames at full size before its rise.)
  // v5 ROOT CAUSE of the empty 25–29.5 s: in v4 that comment was appended mid-line and commented out the show at sitEnd + the
  // hide at endIn — so after the coffee shot nothing brought the app layer back. One call per line now.
  show("#sc-app", c.phoneIn);
  hide("#sc-app", c.sit);
  show("#sc-app", c.sitEnd - 0.02);
  hide("#sc-app", c.endIn + 0.3);
  function touchOf(ph) { const t = document.createElement("div"); t.className = "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.16);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, t - 0.16);
    tl.to(touch, { scale: 0.8, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.1);
  };
  const mkSwipe = (touch) => (p, t, dy, d) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.16);
    tl.fromTo(touch, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, t - 0.16);
    tl.fromTo(touch, { y: p.y }, { y: p.y - dy, duration: d * 0.7, ease: "power2.inOut", immediateRender: false }, t);
    tl.to(touch, { opacity: 0, duration: 0.1, ease: "power1.in" }, t + d * 0.7 - 0.04);
  };
  const push = (from, to, t) => {   // a clean slide (the next screen from the right, a shadow on its edge)
    show(to, t);
    move(to, { x: 390 }, { x: 0 }, t, 0.28, "power3.out");
    move(from, { x: 0 }, { x: -110 }, t, 0.28, "power3.out");
    hide(from, t + 0.3);
    $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
  };
  function drum(host, items, o) {
    const rows = items.map((it) => {
      const r = document.createElement("div");
      r.style.cssText = `position:absolute;left:${o.left}px;right:${o.right}px;top:${o.tops[3]}px;transform-origin:${o.align === "right" ? "100%" : "0%"} 50%`;
      r.innerHTML = `<div class="t" style="font-size:${o.fs}px;font-weight:700;letter-spacing:${o.ls}px;line-height:1;white-space:nowrap;text-align:${o.align}">${esc(Array.isArray(it) ? it[0] : it)}</div>` +
        (o.sub && Array.isArray(it) && it[2] ? `<div class="dsub" style="font-size:14px;opacity:.7;margin-top:6px;text-align:left">${esc(it[2])}</div>` : "");
      host.appendChild(r); return r;
    });
    const TOPS = o.tops, iT = (d) => { const k = clamp(d + 3, 0, 6), i = Math.min(5, Math.floor(k)); return lerp(TOPS[i], TOPS[i + 1], k - i); };
    const iA = (arr, ad) => { const k = clamp(ad, 0, arr.length - 1), i = Math.min(arr.length - 2, Math.floor(k)); return lerp(arr[i], arr[i + 1], k - i); };
    const pose = (d) => { const ad = Math.abs(d); return { y: iT(d) - TOPS[3], rotationX: clamp(-16 * d, -50, 50), scaleY: iA([1, 0.94, 0.84, 0.74, 0.7], ad) * (ad < 1 ? lerp(1, 0.82, ad) : 0.82), scaleX: ad < 1 ? lerp(1, 0.82, ad) : 0.82, opacity: iA([1, 0.4, 0.1, 0, 0], ad), transformPerspective: 700 }; };
    const subs = rows.map((r) => r.querySelector(".dsub"));
    const set = (p) => rows.forEach((r, i) => { gsap.set(r, pose(i - p)); if (subs[i]) gsap.set(subs[i], { opacity: Math.max(0, 1 - 2 * Math.abs(i - p)) * 0.7 }); });
    const roll = (p0, p1, t0, d, ez, gone) => {
      const e = gsap.parseEase(ez || "power3.inOut"), Pq = (t) => lerp(p0, p1, e(clamp((t - t0) / d, 0, 1)));
      rows.forEach((r, i) => bake(r, t0, t0 + d, (t) => { const ps = pose(i - Pq(t)); if ([].concat(gone).includes(i)) ps.opacity *= 1 - clamp((t - t0) / (d * 0.45), 0, 1); return ps; }));
    };
    return { set, roll, rows };
  }
  const relP = (ph) => (sel) => { const C0 = ph.content.getBoundingClientRect(), r = (typeof sel === "string" ? $(sel) : sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2 }; };
  const findText = (root, txt, starts) => [...root.querySelectorAll("span, div, button")].find((e) => e.children.length === 0 && (starts ? e.textContent.trim().startsWith(txt) : e.textContent.trim() === txt));
  const A = Z.app;

  /* ---- A: the client's phone (Mirza) — the real booking screens (dizajn.html via lib/dzapp.js) ---- */
  const phA = IPhone.create($("#phA"), { id: "pa", time: A.clock, battery: 64 });
  {
    const ren = (html, k) => html.replace(/id="dz-/g, `id="dz${k}-`);
    phA.content.innerHTML = `<div class="lay" id="L-fr">${DZA.frizer}</div><div class="lay" id="L-us">${DZA.usluga}</div><div class="lay" id="L-vr">${DZA.vrijeme}</div><div class="lay" id="L-zak">${DZA.zakazano}</div>`
      + `<div class="lay" id="L-vr2">${ren(DZA.vrijeme, 2)}</div><div class="lay" id="L-zak2">${ren(DZA.zakazano, 2)}</div>`
      + `<div class="toast" id="toast"><i>!</i><span>Termin je upravo zauzet, izaberi drugi</span></div>`;
    const tap = mkTap(touchOf(phA)), swipe = mkSwipe(touchOf(phA)), P = relP(phA);
    findText($("#L-zak"), "Petak, 9. oktobar").textContent = A.bookDate;
    // the client's flow (v05)
    show("#L-fr", c.phoneIn - 0.05);
    const pKname = P("#dz-kname"), pN1 = P("#dz-n1"), pN2 = P("#dz-n2"), pBook = P("#dz-zak"), pTband = P("#dz-tband");
    tap(pKname, c.aBarber);
    tl.to("#dz-kenan", { scale: 0.96, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.aBarber);
    tap(pN1, c.aN1);
    push("#L-fr", "#L-us", c.aUs);
    {
      const sv = A.services;
      const D = drum($("#dz-sdrum"), sv, { left: 34, right: 120, align: "left", fs: 32, ls: -1.4, sub: true, tops: [254, 279, 325, 379, 439, 485, 510] });
      D.set(A.pickService);
      $("#dz-sdrum").insertAdjacentHTML("beforeend", `<div style="position:absolute;right:36px;top:377px"><span class="t" style="font-size:24px;font-weight:700">${esc(sv[A.pickService][1])}</span></div>`);
    }
    tap(pN2, c.aN2);
    push("#L-us", "#L-vr", c.aVr);
    {
      const DD = drum($("#dz-ddrum"), A.days, { left: 32, right: 230, align: "left", fs: 24, ls: -1.1, tops: [345, 368, 409, 458, 512, 553, 580] });
      const TD = drum($("#dz-tdrum"), A.times, { left: 150, right: 34, align: "right", fs: 62, ls: -2.8, tops: [290, 323, 377, 439, 513, 568, 600] });
      DD.set(0); TD.set(0);
      DD.roll(0, A.pickDay, c.aDay, c.roll); swipe({ x: 90, y: pTband.y + 40 }, c.aDay, 70, c.roll);
      const last = A.times.length - 1;
      TD.roll(0, last, c.free, c.scan, "sine.inOut"); swipe({ x: 146, y: pTband.y + 60 }, c.free, 120, c.scan);
      stripe("#dz-tband", c.free + 0.05, c.scan, { w: 110 });
      TD.roll(last, A.pickTime, c.aTime, c.roll); swipe({ x: 146, y: pTband.y - 20 }, c.aTime, -70, c.roll);
      const cap = findText($("#L-vr"), "17:30 –", true);
      gsap.set(["#dz-vday", "#dz-vat", cap], { opacity: 0 });
      tl.fromTo("#dz-vday", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.aDay + 0.3);
      tl.fromTo(["#dz-vat", cap], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.aTime + 0.3);
    }
    tap(pBook, c.aZakazi);
    tl.to("#dz-zak", { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1 }, c.aZakazi);
    push("#L-vr", "#L-zak", c.aDone);
    tl.fromTo("#dz-check", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, c.aCheck);
    { const zl = findText($("#L-zak"), "Zakazano"); if (zl) { zl.style.display = "inline-block"; zl.style.alignSelf = "flex-start"; stripe(zl, c.aStripe, 0.4, { w: 90 }); } }
    hide("#L-zak", c.cl2 - 0.05);

    /* the second client (Senad, v09): he had 17:30 open — Mirza just took it */
    const V2 = $("#L-vr2"), Z2 = $("#L-zak2");
    // his booking: Kenan, fade, u petak u 17:30 → 18:00 · 15 KM
    findText(V2, "fade + brada").textContent = "fade";
    findText(V2, "Zakaži · 20 KM").textContent = "Zakaži · 15 KM";
    const at0 = V2.querySelector("#dz2-vat span"); at0.innerHTML = `<span class="tA">17:30</span><span class="tB" style="display:none">${A.book2[0]}</span>`;
    const cap2 = findText(V2, "17:30 –", true); cap2.innerHTML = `<span class="tA">17:30 – 18:00 · samo slobodna vremena</span><span class="tB" style="display:none">${A.book2[1]} · samo slobodna vremena</span>`;
    findText(Z2, "Petak, 9. oktobar").textContent = A.bookDate;
    findText(Z2, "Fade + brada · 45 min").textContent = "Fade · 30 min";
    findText(Z2, "20 KM").textContent = "15 KM";
    findText(Z2, "17:30 – 18:15").textContent = A.book2[1];
    { const t = findText(Z2, "17:30"); if (t) t.textContent = A.book2[0]; }
    show("#L-vr2", c.cl2 - 0.05);
    const DD2 = drum($("#dz2-ddrum"), A.days, { left: 32, right: 230, align: "left", fs: 24, ls: -1.1, tops: [345, 368, 409, 458, 512, 553, 580] });
    const TD2 = drum($("#dz2-tdrum"), A.times2, { left: 150, right: 34, align: "right", fs: 62, ls: -2.8, tops: [290, 323, 377, 439, 513, 568, 600] });
    DD2.set(A.pickDay); TD2.set(A.pick2a);
    // the second client opens his phone after Kenan sat down: its clock matches the wall (13:06)
    tl.set("#pa-stb .tm", { textContent: Z.app.clock2 }, c.cl2 - 0.05);
    const pBook2 = P("#dz2-zak"), pT2 = P("#dz2-tband");
    tap(pBook2, c.bTap1);
    tl.to("#dz2-zak", { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1 }, c.bTap1);
    // the error (the real bookings.errors.slot_taken), the times that are no longer free disappear, the drum rolls on to the next free one
    tl.fromTo("#toast", { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.28, ease: "back.out(1.6)", immediateRender: false }, c.bErr);
    tl.to("#toast", { opacity: 0, y: -16, duration: 0.2, ease: "power2.in" }, c.bTap2 - 0.05);
    tl.to("#dz2-tband", { x: 6, duration: 0.05, yoyo: true, repeat: 3, ease: "sine.inOut" }, c.bErr);
    TD2.roll(A.pick2a, A.pick2b, c.bRoll, c.roll + 0.1, "power3.inOut", A.gone2);   // v2: 17:30 AND 18:00 go (Mirza holds 17:30–18:15) → 18:30 swipe({ x: 146, y: pT2.y + 20 }, c.bRoll, 70, c.roll);
    tl.set(V2.querySelectorAll(".tA"), { display: "none" }, c.bRoll + 0.3); tl.set(V2.querySelectorAll(".tB"), { display: "inline" }, c.bRoll + 0.3);
    tap(pBook2, c.bTap2);
    tl.to("#dz2-zak", { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1 }, c.bTap2);
    push("#L-vr2", "#L-zak2", c.bDone);
    tl.fromTo("#dz2-check", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, c.bCheck);
    { const zl = findText(Z2, "Zakazano"); if (zl) { zl.style.display = "inline-block"; zl.style.alignSelf = "flex-start"; stripe(zl, c.bCheck + 0.22, 0.4, { w: 90 }); } }
  }

  /* ---- B: Kenan's phone — the lock screen pushes, Početna, Kako izgleda dan? ---- */
  const phB = IPhone.create($("#phB"), { id: "pb", time: A.clock, battery: 81 });
  {
    const H = Z.home, DH = Z.dayHours;
    // v2: the numbers come FROM the rows on screen: the count = the rows, the KM = their exact sum, "Zadnji u" = the last row
    const NROWS = H.rows.length, EARN = H.rows.reduce((a, r) => a + parseInt(r[3], 10), 0), LAST = H.rows[NROWS - 1];
    const COLS = ["#C9B8A6", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0"];
    const ICON = (d, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" style="display:block;flex-shrink:0"><g fill="none" stroke="#F2EFE6" style="stroke-width:2px;stroke-linecap:round;stroke-linejoin:round">${d}</g></svg>`;
    const BELL = ICON('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>', 20), BACK = ICON('<path d="M5 12 H19 M13 6 L19 12 L13 18"/>'), PLUS = ICON('<path d="M12 5v14M5 12h14"/>', 18), CUP = ICON('<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2.5M12 3.5v2.5"/>', 18);
    const LOCK = `<div class="lock"><div class="ld">${esc(A.lockDate)}</div><div class="lt">${esc(A.clock)}</div>${Z.pushes.map(([ti, bo], i) => `<div class="pn" id="pn${i}"><div class="ic">${logoSvg(26, 23)}</div><div class="b"><div class="h"><b>${esc(ti)}</b><span>sada</span></div><div class="m">${esc(bo)}</div></div></div>`).join("")}</div>`;
    const HOME = `<div class="dk"><div class="scr">
        <div class="r sp" style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:28px;font-weight:600;letter-spacing:-.7px">Početna</div><span style="position:relative;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center">${BELL}<span style="position:absolute;right:-3px;top:-3px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#F2EFE6;color:#141414;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #141414">3</span></span></div>
        <div style="font-size:14px;opacity:.6">${esc(H.date)}</div>
        <div style="display:flex;gap:10px;align-items:flex-end"><div class="t" style="font-size:72px;font-weight:700;letter-spacing:-3.5px;line-height:.9;font-feature-settings:'tnum'">${reelHTML("cntR", 10, 66)}</div><div id="cntL" style="padding-bottom:6px;font-size:15px;line-height:1.3">termina još danas<br><span style="opacity:.6">Zadnji u ${esc(LAST[0])} · ${esc(LAST[1])}</span></div></div>
        <div class="glass" style="padding:4px 16px">${H.rows.map(([tm, nm, sv, pr], i) => `<div class="rw"><span class="tm">${tm}</span><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0]}</span><div class="nm"><b>${esc(nm)}</b><span>${esc(sv)}</span></div><span class="pr">${esc(pr)}</span></div>`).join("")}</div>
        <div class="glass" id="earn" style="padding:16px 18px"><div style="font-size:14px;opacity:.6">Očekivana zarada</div><div style="font-size:44px;font-weight:700;letter-spacing:-1.6px;line-height:1.15;margin-top:4px;font-feature-settings:'tnum'"><span id="earnV">${[...String(EARN)].map((d, i, a) => reelHTML("eR" + i, (i === a.length - 1 ? 10 : 0) + +d + 1, 52)).join("")}</span> KM</div><div style="font-size:13px;opacity:.6;margin-top:2px">${NROWS} zakazanih termina</div></div>
      </div><div class="hi" style="background:#F2EFE6"></div></div>`;
    // the day bar: 09:00 → 20:00, the pause 13:00–13:30 drops into it
    const hx = (h) => ((h - 9) / 11 * 100).toFixed(2);
    const DAY = `<div class="dk"><div class="scr">
        <div style="display:flex;justify-content:space-between;align-items:center"><span style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;transform:scaleX(-1)">${BACK}</span></div>
        <div style="font-size:28px;font-weight:600;letter-spacing:-.7px;line-height:1.3">Kako izgleda dan?</div>
        <div class="glass" style="padding:16px 18px"><div style="display:flex;justify-content:space-between;font-size:15px;font-weight:600"><span>Radno vrijeme</span><span style="font-feature-settings:'tnum'">${DH.from} – ${DH.to}</span></div>
          <div style="position:relative;height:34px;margin-top:14px;border-radius:12px;background:#F2EFE6;overflow:hidden"><div id="pbar" style="position:absolute;top:0;bottom:0;left:${hx(13)}%;width:${(0.5 / 11 * 100).toFixed(2)}%;background:#141414;box-shadow:inset 0 0 0 2px rgba(242,239,230,.2)"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:12px;opacity:.55;margin-top:6px;font-feature-settings:'tnum'"><span>09</span><span>12</span><span>15</span><span>18</span><span>20</span></div></div>
        <div style="font-size:17px;font-weight:600;margin-top:4px">Pauze</div>
        <div style="position:relative;height:64px"><div id="noP" style="position:absolute;inset:0;font-size:14px;opacity:.6;line-height:1.4">Nema pauze. Dodaj je ako ti treba, npr. za ručak.</div>
          <div id="pRow" class="glass" style="position:absolute;left:0;right:0;top:0;height:60px;display:flex;align-items:center;gap:12px;padding:0 16px;opacity:0"><span style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center">${CUP}</span><span id="pTxt" style="font-size:16px;font-weight:600;font-feature-settings:'tnum'">${esc(DH.pause)}</span></div></div>
        <div class="btn dim" id="addP">${PLUS}Dodaj pauzu</div>
      </div><div class="hi" style="background:#F2EFE6"></div></div>`;
    phB.content.innerHTML = `<div class="lay" id="L-lock">${LOCK}</div><div class="lay" id="L-home">${HOME}</div><div class="lay" id="L-day">${DAY}</div>`;
    const tap = mkTap(touchOf(phB)), P = relP(phB);
    show("#L-lock", c.flip1 - 0.05);
    // the pushes: newest on top, the older ones slide down one slot (they stack, quietly)
    const PY = 250, PS = 88;
    c.pushes.forEach((t, i) => {
      const el = `#pn${i}`;
      gsap.set(el, { y: PY - 30, opacity: 0, scale: 0.95 });
      tl.fromTo(el, { y: PY - 30, scale: 0.95 }, { y: PY, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, t);
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, t);
      for (let k = i + 1; k < c.pushes.length; k++) tl.to(el, { y: PY + (k - i) * PS, duration: 0.26, ease: "power3.out" }, c.pushes[k]);
    });
    // he opens the newest push → Početna
    tap({ x: 195, y: PY + 37 }, c.toHome - 0.02);
    tl.to("#pn2", { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1 }, c.toHome - 0.02);
    show("#L-home", c.toHome + 0.02);
    tl.fromTo("#L-home", { scale: 0.88, opacity: 0, y: -140 }, { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.toHome + 0.02);
    hide("#L-lock", c.toHome + 0.34);
    // the counts roll up: 8 termina, 135 KM
    const LH = 66, EL = 52, E = String(EARN);
    tl.fromTo("#cntR", { y: 0 }, { y: -NROWS * LH, duration: 0.55, ease: "power2.out", immediateRender: false }, c.cnt);
    stripe("#cntL", c.cnt + 0.45, 0.4, { w: 90 });
    gsap.set("#earn", { opacity: 0 });
    tl.fromTo("#earn", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.earn - 0.25);
    [...E].forEach((d, i) => tl.fromTo(`#eR${i}`, { y: 0 }, { y: -((i === E.length - 1 ? 10 : 0) + +d) * EL, duration: 0.7, ease: "power2.out", immediateRender: false }, c.earn));
    stripe("#earn", c.earn + 0.6, 0.45, { w: 120 });
    // Kako izgleda dan? → Dodaj pauzu → "Pauza 13:00–13:30" + its block in the day bar
    push("#L-home", "#L-day", c.toDay);
    tap(P("#addP"), c.addP);
    tl.to("#addP", { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1 }, c.addP);
    gsap.set("#pbar", { scaleY: 0, transformOrigin: "50% 0%" });
    tl.to("#noP", { opacity: 0, duration: 0.12, ease: "none" }, c.pIn);
    tl.fromTo("#pRow", { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: false }, c.pIn);
    tl.fromTo("#pbar", { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "back.out(1.6)", immediateRender: false }, c.pIn + 0.05);
    stripe("#pTxt", c.pIn + 0.28, 0.35, { w: 80 });
  }

  /* (y −56: the phone sits 279–1545, its bottom button above the TikTok/IG bottom UI at 1520+) */
  /* ---- the rigs: A rises; flips to B (Kenan's phone); after the sitting shot A comes back (the second client) ---- */
  {
    gsap.set("#rigB", { autoAlpha: 0 });
    tl.set("#rigA", { y: 1250, rotationX: 24, rotationY: 0, scale: SC * 0.92 }, c.phoneIn - 0.1);
    move("#rigA", { y: 1250, rotationX: 24, rotationY: 0, scale: SC * 0.92 }, { y: -56, rotationX: 2, rotationY: 0, scale: SC }, c.phoneIn, 0.6, "power3.out");
    move("#rigA", { y: -56, rotationX: 2, scale: SC }, { y: -62, rotationX: 0.5, scale: SC * 1.01 }, c.phoneIn + 0.6, Math.max(0.2, c.flip1 - c.phoneIn - 0.6), "sine.inOut");
    // the flip: A turns away (edge-on), B turns in — reads as "now his phone"
    tl.to("#rigA", { rotationY: 90, duration: 0.16, ease: "power2.in" }, c.flip1 - 0.16);
    hide("#rigA", c.flip1);
    show("#rigB", c.flip1);
    move("#rigB", { y: -62, rotationY: -90, rotationX: 0.5, scale: SC * 1.01 }, { y: -62, rotationY: 0, rotationX: 0.5, scale: SC * 1.01 }, c.flip1, 0.22, "power2.out");
    move("#rigB", { y: -62, scale: SC * 1.01 }, { y: -68, scale: SC * 1.02 }, c.flip1 + 0.22, Math.max(0.2, c.sit - c.flip1 - 0.22), "sine.inOut");
    hide("#rigB", c.sit);
    // back from the sitting shot: the second client's phone rises fast
    show("#rigA", c.sitEnd - 0.02);
    move("#rigA", { y: 900, rotationX: 18, rotationY: 0, scale: SC * 0.95 }, { y: -56, rotationX: 1, rotationY: 0, scale: SC }, c.sitEnd, 0.42, "power3.out");
    move("#rigA", { y: -56, rotationX: 1, scale: SC }, { y: -64, rotationX: 0.3, scale: SC * 1.01 }, c.sitEnd + 0.42, Math.max(0.2, c.endIn - c.sitEnd - 0.42), "sine.inOut");
  }

  /* ================= 4. the CTA (v2): a generic messenger — the chat list → tap "Edo frizer" → his chat, this video already attached
     → send → the video bubble lands, ✓✓ → the chair logo draws itself. Every tap answers at once (no idle holds). ================= */
  {
    const E = Z.endCard, S = Z.share, CH = S.chats, P0 = CH[S.pick];
    show("#sc-end", c.endIn);
    tl.fromTo("#sc-end", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, c.endIn);
    const phC = IPhone.create($("#phC"), { id: "pc", time: S.clock, battery: 58, homeColor: "#111" });
    $("#pc-stb").style.filter = "invert(1)";   // dark status-bar icons on the light app
    const CHK = (col) => `<svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 6.5 4.5 10 11 2.5"/><path d="M8.5 9.6 9 10 15.5 2.5"/></svg>`;
    const PLAY = `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="#141414"/></svg>`;
    const SEND = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`;
    const PLAY_S = `<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="#141414"/></svg>`;
    const PLUS = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111418" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
    const BACK = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111418" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`;
    const LIST = `<div class="mz"><div class="mz-ttl">Poruke</div><div class="mz-srch">Pretraži</div>${CH.map(([ini, nm, pv, tm, col], i) => `<div class="mz-row" id="ms-r${i}" style="top:${166 + i * 76}px"><div class="mz-av" style="background:${col}">${esc(ini)}</div><div class="mz-bd"><div class="mz-l1">${esc(nm)}<span>${esc(tm)}</span></div><div class="mz-l2">${esc(pv)}</div></div></div>`).join("")}</div>`;
    const CHAT = `<div class="mz"><div class="mz-hd">${BACK}<div class="mz-av" style="background:${P0[4]}">${esc(P0[0])}</div><b>${esc(P0[1])}</b></div>
      <div class="mz-tmx" style="top:132px">Danas ${esc(P0[3])}</div><div class="mz-bin" style="top:156px">${esc(P0[2])}</div>
      <div class="mz-vb" id="ms-vb" style="top:358px"><div class="mz-th"><div class="mz-pl">${PLAY}</div><div class="mz-du">${esc(S.videoLen)}</div></div></div>
      <div class="mz-st" id="ms-st" style="top:700px">Dostavljeno ${CHK("#8B9099")}</div>
      <div class="mz-tray" id="ms-tray"><div class="mz-att" id="ms-att"><div class="mz-pl2">${PLAY_S}</div><div class="mz-du2">${esc(S.videoLen)}</div></div></div>
      <div class="mz-cmp"><div class="mz-plus" id="ms-plus">${PLUS}</div><div class="mz-box"><span class="mz-ph">Poruka</span></div><div class="mz-snd" id="ms-snd">${SEND}</div></div></div>`;
    phC.content.innerHTML = `<div class="lay" id="L-list">${LIST}</div><div class="lay" id="L-chat">${CHAT}</div>`;
    const tap = mkTap(touchOf(phC));
    show("#L-list", c.endIn);
    // v5: the app phone hands over (fades as the messenger phone rises — no dark card behind it any more)
    tl.to("#rigA", { opacity: 0, scale: SC * 0.96, duration: 0.22, ease: "power2.in" }, c.endIn - 0.08);
    // the phone rises (the same rig as the app phones: centred, big)
    move("#rigC", { y: 1250, rotationX: 22, scale: SC * 0.92 }, { y: -56, rotationX: 1.5, scale: SC }, c.endIn, 0.5, "power3.out");
    move("#rigC", { y: -56, rotationX: 1.5, scale: SC }, { y: -62, rotationX: 0.4, scale: SC * 1.01 }, c.endIn + 0.5, Math.max(0.2, c.logoDraw - c.endIn - 0.8), "sine.inOut");
    // tap the barber's chat (on "frizera")
    tap({ x: 195, y: 166 + 38 + 76 * S.pick }, c.pick);
    tl.fromTo(`#ms-r${S.pick}`, { backgroundColor: "rgba(17,20,24,0)" }, { backgroundColor: "rgba(17,20,24,0.07)", duration: 0.08, ease: "none", immediateRender: false }, c.pick - 0.04);
    push("#L-list", "#L-chat", c.chatIn);
    // v5 (user: "the whole video is in the input field"): like a real messenger — tap (+) → the video waits as a small chip with
    // play + 0:36 in a tray ABOVE the one-line input bar → send (on "Pošalji") → the chip leaves, a video bubble lands; ✓✓
    gsap.set(["#ms-vb", "#ms-st", "#ms-tray"], { opacity: 0 });
    tap({ x: 30, y: 787 }, c.plus);
    tl.to("#ms-plus", { scale: 0.88, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.plus);
    tl.fromTo("#ms-tray", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, c.attach);
    tl.fromTo("#ms-att", { scale: 0.4 }, { scale: 1, duration: 0.32, ease: "back.out(1.8)", immediateRender: false }, c.attach);
    tap({ x: 357, y: 787 }, c.send);
    tl.to("#ms-snd", { scale: 0.9, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.send);
    tl.to("#ms-att", { scale: 0.5, y: -60, duration: 0.2, ease: "power2.in" }, c.sentIn);
    tl.to("#ms-tray", { opacity: 0, duration: 0.2, ease: "power2.in" }, c.sentIn);
    tl.fromTo("#ms-vb", { opacity: 0, y: 300, scale: 0.35, transformOrigin: "100% 100%" }, { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.3)", immediateRender: false }, c.sentIn);
    tl.fromTo("#ms-st", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, c.sent);
    // the phone goes; the chair logo draws; "Chairo"
    tl.to("#share", { opacity: 0, y: 120, duration: 0.32, ease: "power2.in" }, c.logoDraw - 0.3);
    tl.fromTo("#e-bg", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out", immediateRender: false }, c.logoDraw - 0.3);   // v5: dark only under the logo
    drawLogo($("#e-logo"), c.logoDraw, E);
    $("#e-word").textContent = E.word;
    tl.fromTo("#e-word", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, c.endWord);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
