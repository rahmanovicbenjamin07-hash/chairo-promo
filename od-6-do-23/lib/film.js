/* "Od 6 do 23" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
     1  the 3D barbershop (lib/shop3d.js renders #gl from the same clock: 06:00 → the time-lapse → 23:00, Kenan, the clients, the
        wall clock); at night (v2) the client DMs rise out of his phone (flat on the counter) as cartoon speech clouds
     2  the grey freeze + the headline; v7: the OLD way (a messenger chat ping-pong + the paper book) → ONE cut on "Čerom":
        colour + logo + "Chairo"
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
    // v5: the phone lies on the trolley (measured: 360,1430 → 359,1461 over the shot); the cards rise in a column LEFT of Kenan's face (≈ 800,535)
    const OX = 361, OY = 1430, SLOT0 = OY - 215, STEP = 140, KEEP = 4, XS = [430, 450, 420, 455, 430, 445, 425];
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
    tl.fromTo("#dms", { x: 0, y: 0 }, { x: -2, y: 30, duration: Math.max(0.1, c.freeze - c.tl1), ease: "sine.inOut", immediateRender: false }, c.tl1);
    // the freeze: they go grey + dim behind the headline, then leave with it
    // v2: the clouds leave as the headline lands (their text competed with it). Faded per cloud + hidden: an opacity on #dms alone
    // did not reach the drop-shadowed clouds under the #overlay grayscale filter (Chrome kept drawing them at full strength)
    // v4: gone BEFORE the headline lands (round-4 audit: at cap1-0.05 they still ghosted under "Šišaš cijeli dan." for ~0.25 s)
    gsap.set("#dms", { transformOrigin: `${OX}px ${OY}px` });
    tl.fromTo("#dms", { scale: 1 }, { scale: 2.2, duration: 0.45, ease: "power2.in", immediateRender: false }, c.dive0);   // v13: the cards fly past as the camera dives
    tl.to("#dms .cl", { opacity: 0, duration: 0.22, ease: "power1.in" }, c.dive0 + 0.04);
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
    // v8 (user: "I don't like that grey screen"): no grey freeze any more
    // the colour returns with "Čero" (the shop at midday, blurred: the phone will stand in front of it)
    // v7: under the old way the grey shop goes soft (the old phone + the book stand in front of it); the colour comes from there
    const GREYB = "grayscale(0.25) brightness(0.45) blur(16px)";   // v8: the night shop, dark + soft, behind the lifted phone
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: GREYB, duration: 0.4, ease: "power2.inOut", immediateRender: false }, c.dive1 - 0.12);   // v13: the 3D phone softens as the chat phone takes over on top of it
    tl.fromTo("#glwrap", { filter: GREYB }, { filter: BOKEH, duration: 0.3, ease: "power2.out", immediateRender: false }, c.color);
    // the sitting shot (v08): the shop sharp; then blurred again behind the second client's phone
    tl.fromTo("#glwrap", { filter: BOKEH }, { filter: LIVE, duration: 0.4, ease: "power2.out", immediateRender: false }, c.sit);   // v12: the shop comes into focus as we fly through the phone
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: BOKEH, duration: 0.3, ease: "power2.in", immediateRender: false }, c.sitEnd - 0.3);   // v12: defocus BEFORE the 3D camera moves
    tl.set("#glwrap", { filter: "grayscale(0) brightness(0.62) blur(18px)" }, c.endIn + 0.4);   // v5: the blurred shop behind the messenger phone
    // v8: no headline (the old way is shown, not written)
    $("#mb-logo").innerHTML = LOGO_IN;
    $("#mb-word").textContent = Z.endCard.word;
    gsap.set("#mb-logo", { opacity: 0 });
    // v6: the logo, the word and the label arrive TOGETHER on "Čero" (no stroke draw, no staging): one pop of the whole brand block
    tl.fromTo("#mb-logo", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, c.brandIn);
    tl.fromTo("#mb-word", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, c.wordIn);
    tl.fromTo("#turnbrand", { scale: 0.55 }, { scale: 1, duration: 0.55, ease: "expo.out", immediateRender: false }, c.wordIn - 0.04);   // v12: it comes toward us out of the depth
    // the brand makes room for the phone: up + smaller, gone as the phone arrives (no titles above the phone)
    // v4: the yellow "Besplatno" label; then a smooth hand-over — the logo shrinks + glides up and fades while the phone rises under it
    tl.fromTo("#mb-free", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, c.freeTag);
    // (round-4 audit: shrinking to 0.38 at y −430 parked the wordmark ON the phone's header for ~0.4 s — now it glides up + away and
    //  is gone before the rising phone's top gets near it)
    // v12: ONE camera tilt — the brand goes up out of frame by exactly the distance the phone comes up (the same ease, the same time)
    tl.to("#turnbrand", { y: -1706, duration: 0.7, ease: "power3.inOut" }, c.phoneIn - 0.15);
    hide("#turnbrand", c.phoneIn + 0.6);
  }

  /* ================= 2b. v7 the OLD way: over the grey blurred shop, a messenger chat ping-pongs with a client (5 → 6 → pola 7
     → 7?), then the paper appointment book slides in over the phone: a time struck out, the new one handwritten. All of it drops
     away in ONE cut on "Čerom". ================= */
  {
    const O = Z.oldChat, B = Z.book, SCO = 1.3;
    const phO = IPhone.create($("#phO"), { id: "po", time: O.clock, battery: 23, homeColor: "#111" });
    $("#po-stb").style.filter = "invert(1)";
    const BK = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111418" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`;
    const PL = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111418" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
    const SN = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`;
    phO.content.innerHTML = `<div class="lay" id="L-old"><div class="mz"><div class="mz-hd">${BK}<div class="mz-av" style="background:${O.color}">${esc(O.name[0])}</div><b>${esc(O.name)}</b></div>
      <div class="mz-tmx" style="top:126px">Danas ${esc(O.clock)}</div>
      ${O.msgs.map(([w, tx], i) => `<div class="${w === "in" ? "mz-bin" : "mz-bout"}" id="ob${i}" style="top:${148 + i * 52}px">${esc(tx)}</div>`).join("")}
      <div class="mz-cmp"><div class="mz-plus">${PL}</div><div class="mz-box"><span class="mz-ph">Poruka</span></div><div class="mz-snd">${SN}</div></div></div></div>`;
    show("#sc-old", c.oldIn);
    show("#L-old", c.oldIn);   // (an inline visibility:visible on the layer showed it through the hidden section)
    hide("#sc-old", c.wordIn + 0.05);
    // v8: it lifts off the trolley (where it lay at ≈ 360,1440) up to the camera — the same phone the DMs came from
    // v13: no lift — the 3D camera dived onto the real phone on the trolley; the chat phone appears exactly on top of it
    gsap.set("#rigO", { x: 0, y: -170, rotationX: 0, rotationZ: 0, scale: SCO, opacity: 0 });
    tl.set("#rigO", { x: 0, y: -170, rotationX: 0, rotationZ: 0, scale: SCO }, c.dive1 - 0.12);
    tl.fromTo("#rigO", { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "power1.inOut", immediateRender: false }, c.dive1 - 0.12);
    move("#rigO", { y: -170, rotationX: 0, scale: SCO }, { y: -178, rotationX: 0.5, scale: SCO * 1.03 }, c.dive1, Math.max(0.2, c.oldOut - c.dive1 - 0.2), "sine.inOut");
    // the ping-pong: each message pops in fast (in = left, out = right)
    O.msgs.forEach(([w], i) => {
      gsap.set(`#ob${i}`, { opacity: 0, transformOrigin: w === "in" ? "0% 100%" : "100% 100%" });
      tl.fromTo(`#ob${i}`, { opacity: 0, scale: 0.6, y: 14 }, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "back.out(1.8)", immediateRender: false }, c.bubs[i]);
    });
    // the paper book: the day in pen; one time struck out now, the new one written in
    const LT = (i) => 74 + i * 71;
    $("#book").innerHTML = `<div class="bh">${esc(B.head)}</div>` + B.lines.map((tx, i) => `<div class="bl" style="top:${LT(i + 1) - 64}px">${esc(tx)}${B.struck.includes(i) ? '<span class="stk"></span>' : i === B.strikeNow ? '<span class="stk" id="bkS"></span>' : ""}</div>`).join("")
      + `<div class="bl new" id="bkW" style="top:${LT(B.lines.length + 1) - 64}px">${esc(B.write)}</div>`;
    tl.fromTo("#book", { opacity: 0, y: 560, rotation: 7 }, { opacity: 1, y: 0, rotation: -4, duration: 0.42, ease: "power3.out", immediateRender: false }, c.bookIn);
    gsap.set("#bkS", { scaleX: 0 });
    tl.fromTo("#bkS", { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, c.strike);
    gsap.set("#bkW", { clipPath: "inset(-30px 100% -30px 0px)" });
    tl.fromTo("#bkW", { clipPath: "inset(-30px 100% -30px 0px)" }, { clipPath: "inset(-30px 0% -30px 0px)", duration: c.writeD, ease: "none", immediateRender: false }, c.write);
    // ONE cut on "Čerom": the old things drop away
    // v12: the camera flies THROUGH the old phone (it grows past us), the book whips out of frame bottom-left
    tl.to("#rigO", { scale: SCO * 3.4, y: -60, duration: 0.38, ease: "power2.in" }, c.oldOut - 0.22);
    tl.to("#rigO", { opacity: 0, duration: 0.12, ease: "power1.in" }, c.oldOut + 0.04);
    tl.to("#book", { scale: 2.4, x: -420, y: 620, rotation: -16, duration: 0.36, ease: "power2.in" }, c.oldOut - 0.22);
    tl.to("#book", { opacity: 0, duration: 0.1, ease: "power1.in" }, c.oldOut + 0.04);
  }

  /* ================= 3. the phones ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const SC = 1.52;   // the phone: 593 px wide (x 244–836), top 319 / bottom 1601 — centred, inside the safe box
  // (v4 audit: shown at phoneIn − 0.05 the phone flashed 2 frames at full size before its rise.)
  // v5 ROOT CAUSE of the empty 25–29.5 s: in v4 that comment was appended mid-line and commented out the show at sitEnd + the
  // hide at endIn — so after the coffee shot nothing brought the app layer back. One call per line now.
  show("#sc-app", c.phoneIn - 0.15);
  hide("#sc-app", c.sit + 0.1);
  show("#sc-app", c.sitEnd - 0.06);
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
    // v8 "skinu aplikaciju": a generic home screen (no real brands): the Chairo icon installs (a ring fills), tap → the app opens
    const G = (d) => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const APPS = [["Poruke", "#4FA36B", '<path d="M4 6h16v10H9l-5 4z"/>'], ["Kamera", "#5C6470", '<rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l2-3h4l2 3"/>'],
      ["Galerija", "#D9A441", '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 16l5-5 4 4 3-3 4 4"/>'], ["Kalendar", "#C95B4E", '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'],
      ["Sat", "#22252B", '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>'], ["Mape", "#6E9BC9", '<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>'],
      ["Muzika", "#C9566A", '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>'], ["Postavke", "#8A8F98", '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'],
      ["Vrijeme", "#5E8FD6", '<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11 2 3 3 0 0 0 1 6z"/>'], null, ["Bilješke", "#E0B84E", '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>'], ["Pošta", "#4C7BD9", '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 7l9 6 9-6"/>']];
    const IX = (k) => 27 + (k % 4) * 90, IY = (k) => 76 + Math.floor(k / 4) * 104, CK = APPS.indexOf(null), ICX = IX(CK) + 30, ICY = IY(CK) + 30;
    const HS = `<div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 30% 10%,#4a5a78 0%,#26304a 45%,#121620 100%);font-family:'Inter',system-ui,sans-serif">`
      + APPS.map((a, k) => a ? `<div style="position:absolute;left:${IX(k)}px;top:${IY(k)}px;width:60px;text-align:center"><div style="width:60px;height:60px;border-radius:15px;background:${a[1]};display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.25)">${G(a[2])}</div><div style="margin-top:6px;font-size:11px;color:#fff;opacity:.92">${a[0]}</div></div>`
        : `<div id="hs-app" style="position:absolute;left:${IX(k)}px;top:${IY(k)}px;width:60px;text-align:center"><div style="position:relative;width:60px;height:60px;border-radius:15px;background:#141414;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.3),inset 0 0 0 1px rgba(255,255,255,.12)"><span id="hs-logo" style="display:block">${logoSvg(38, 34)}</span>`
          + `<div id="hs-dl" style="position:absolute;inset:0;border-radius:15px;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="3"/><circle id="hs-ring" cx="20" cy="20" r="16" fill="none" stroke="#F2EFE6" stroke-width="3" stroke-linecap="round" stroke-dasharray="100.5" stroke-dashoffset="100.5" transform="rotate(-90 20 20)"/></svg></div></div>`
          + `<div style="margin-top:6px;font-size:11px;color:#fff;opacity:.92;position:relative;height:14px"><span id="hs-l1" style="position:absolute;left:0;right:0">Učitava…</span><span id="hs-l2" style="position:absolute;left:0;right:0;opacity:0">Chairo</span></div></div>`).join("")
      + `<div style="position:absolute;left:12px;right:12px;bottom:22px;height:86px;border-radius:30px;background:rgba(255,255,255,.16)"></div></div>`;
    phA.content.innerHTML = `<div class="lay" id="L-hs">${HS}</div><div class="lay" id="L-fr">${DZA.frizer}</div><div class="lay" id="L-us">${DZA.usluga}</div><div class="lay" id="L-vr">${DZA.vrijeme}</div><div class="lay" id="L-zak">${DZA.zakazano}</div>`;
    const tap = mkTap(touchOf(phA)), swipe = mkSwipe(touchOf(phA)), P = relP(phA);
    findText($("#L-zak"), "Petak, 9. oktobar").textContent = A.bookDate;
    // the client's flow (v05)
    // v8 today, not Friday: "Kenan, fade + brada, danas u 17:30" → "Vidimo se danas u 17:30."
    findText($("#L-vr"), "u petak").textContent = "danas";
    { const pk = findText($("#L-zak"), "petak"); pk.textContent = "danas"; const pv = pk.previousSibling; if (pv && pv.textContent.trim() === "u") pv.textContent = ""; }
    // the install → tap → the app opens out of its icon
    show("#L-hs", c.phoneIn - 0.05);
    tl.fromTo("#hs-ring", { attr: { "stroke-dashoffset": 100.5 } }, { attr: { "stroke-dashoffset": 0 }, duration: c.dl1 - c.dl0, ease: "power1.inOut", immediateRender: false }, c.dl0);
    tl.to("#hs-dl", { opacity: 0, duration: 0.15, ease: "power1.out" }, c.dl1);
    tl.to("#hs-l1", { opacity: 0, duration: 0.1 }, c.dl1);
    tl.to("#hs-l2", { opacity: 1, duration: 0.1 }, c.dl1);
    tl.fromTo("#hs-app", { scale: 1 }, { scale: 1.12, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut", immediateRender: false }, c.dl1);
    tap({ x: ICX, y: ICY }, c.open);
    show("#L-fr", c.open + 0.02);
    tl.fromTo("#L-fr", { x: ICX - 195, y: ICY - 422, scale: 0.155, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.32, ease: "power3.out", immediateRender: false }, c.open + 0.02);
    hide("#L-hs", c.open + 0.36);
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
      // v8: today is already on the day drum (no day roll)
      const last = A.times.length - 1;
      TD.roll(0, last, c.free, c.scan, "sine.inOut"); swipe({ x: 146, y: pTband.y + 60 }, c.free, 120, c.scan);
      stripe("#dz-tband", c.free + 0.05, c.scan, { w: 110 });
      TD.roll(last, A.pickTime, c.aTime, c.roll); swipe({ x: 146, y: pTband.y - 20 }, c.aTime, -70, c.roll);
      const cap = findText($("#L-vr"), "17:30 –", true);
      gsap.set(["#dz-vday", "#dz-vat", cap], { opacity: 0 });
      tl.fromTo("#dz-vday", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.aVr + 0.25);
      tl.fromTo(["#dz-vat", cap], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.aTime + 0.3);
    }
    tap(pBook, c.aZakazi);
    tl.to("#dz-zak", { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1 }, c.aZakazi);
    push("#L-vr", "#L-zak", c.aDone);
    tl.fromTo("#dz-check", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, c.aCheck);
    { const zl = findText($("#L-zak"), "Zakazano"); if (zl) { zl.style.display = "inline-block"; zl.style.alignSelf = "flex-start"; stripe(zl, c.aStripe, 0.4, { w: 90 }); } }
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
    // v7: Početna is built twice: today (12:58, the rest of the day) and the next morning (07:40, the whole day + the pause)
    const mkHome = (p, HH, label, sub) => {
      const cl = HH.rows.filter((r) => r[1]), N = cl.length, EA = cl.reduce((a, r) => a + parseInt(r[3], 10), 0);
      const CUPR = ICON('<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2.5M12 3.5v2.5"/>', 16);
      return { N, EA, html: `<div class="dk"><div class="scr">
        <div class="r sp" style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:28px;font-weight:600;letter-spacing:-.7px">Početna</div><span style="position:relative;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center">${BELL}</span></div>
        <div style="font-size:14px;opacity:.6">${esc(HH.date)}</div>
        <div style="display:flex;gap:10px;align-items:flex-end"><div class="t" style="font-size:72px;font-weight:700;letter-spacing:-3.5px;line-height:.9;font-feature-settings:'tnum'">${reelHTML(p + "cntR", 10, 66)}</div><div id="${p}cntL" style="padding-bottom:6px;font-size:15px;line-height:1.3">${esc(label)}<br><span style="opacity:.6">${esc(sub)}</span></div></div>
        <div class="glass" style="padding:4px 16px">${HH.rows.map(([tm, nm, sv, pr], i) => nm ? `<div class="rw"><span class="tm">${tm}</span><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0]}</span><div class="nm"><b>${esc(nm)}</b><span>${esc(sv)}</span></div><span class="pr">${esc(pr)}</span></div>`
          : `<div class="rw" style="opacity:.7"><span class="tm">${tm}</span><span class="av" style="background:rgba(255,255,255,.1)">${CUPR}</span><div class="nm"><b>Pauza</b><span>${esc(sv.replace(/^Pauza · /, ""))}</span></div><span class="pr"></span></div>`).join("")}</div>
        <div class="glass" id="${p}earn" style="padding:16px 18px"><div style="font-size:14px;opacity:.6">Očekivana zarada</div><div style="font-size:44px;font-weight:700;letter-spacing:-1.6px;line-height:1.15;margin-top:4px;font-feature-settings:'tnum'"><span>${[...String(EA)].map((d, i, a) => reelHTML(p + "eR" + i, (i === a.length - 1 ? 10 : 0) + +d + 1, 52)).join("")}</span> KM</div><div style="font-size:13px;opacity:.6;margin-top:2px">${N} zakazanih termina</div></div>
      </div><div class="hi" style="background:#F2EFE6"></div></div>` };
    };
    const M = Z.morning, MH = mkHome("m", M, M.label, `Prvi u ${M.rows[0][0]} · ${M.rows[0][1]}`);
    const LOCK2 = `<div class="lock"><div class="ld">${esc(M.lockDate)}</div><div class="lt">${esc(M.clock)}</div></div>`;
    const HOME = `<div class="dk"><div class="scr">
        <div class="r sp" style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:28px;font-weight:600;letter-spacing:-.7px">Početna</div><span style="position:relative;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center">${BELL}<span style="position:absolute;right:-3px;top:-3px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#F2EFE6;color:#141414;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #141414">3</span></span></div>
        <div style="font-size:14px;opacity:.6">${esc(H.date)}</div>
        <div style="display:flex;gap:10px;align-items:flex-end"><div class="t" style="font-size:72px;font-weight:700;letter-spacing:-3.5px;line-height:.9;font-feature-settings:'tnum'">${reelHTML("cntR", 10, 66)}</div><div id="cntL" style="padding-bottom:6px;font-size:15px;line-height:1.3">termina još danas<br><span style="opacity:.6">Zadnji u ${esc(LAST[0])} · ${esc(LAST[1])}</span></div></div>
        <div class="glass" style="padding:4px 16px">${H.rows.map(([tm, nm, sv, pr], i) => `<div class="rw" id="hr${i}"><span class="tm">${tm}</span><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0]}</span><div class="nm"><b>${esc(nm)}</b><span>${esc(sv)}</span></div><span class="pr">${esc(pr)}</span></div>`).join("")}</div>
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
    phB.content.innerHTML = `<div class="lay" id="L-lock">${LOCK}</div><div class="lay" id="L-home">${HOME}</div><div class="lay" id="L-day">${DAY}</div>`
      + `<div class="lay" id="L-stat">${window.DZS.stat}</div><div class="lay" id="L-morn">${MH.html}</div><div class="lay" id="L-mlock">${LOCK2}</div>`;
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
    tl.to(`#pn${Z.pushes.length - 1}`, { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1 }, c.toHome - 0.02);
    show("#L-home", c.toHome + 0.02);
    tl.fromTo("#L-home", { scale: 0.88, opacity: 0, y: -140 }, { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.toHome + 0.02);
    hide("#L-lock", c.toHome + 0.34);
    // the counts roll up: 8 termina, 135 KM
    const LH = 66, EL = 52, E = String(EARN);
    tl.fromTo("#cntR", { y: 0 }, { y: -NROWS * LH, duration: 0.55, ease: "power2.out", immediateRender: false }, c.cnt);
    stripe("#cntL", c.cnt + 0.45, 0.4, { w: 90 });
    // v8: the booking that was just made (Mirza, 17:30) slides into today's list
    { const nr = `#hr${H.newRow}`; gsap.set(nr, { opacity: 0 });
      tl.fromTo(nr, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.newRow);
      stripe(nr, c.newRow + 0.22, 0.45, { w: 110 }); }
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

    // v7 the end of the day (20:14): Analitika — the week's bars grow, ZARADA counts up to 391 KM, a stripe over "↑ 12%"
    hide("#L-day", c.statIn - 0.14);   // v14: swapped BEFORE the phone reappears in the pull-back (v13 showed a ghost of the Pauza screen)
    show("#L-stat", c.statIn - 0.14);
    tl.set("#pb-stb .tm", { textContent: Z.statClock }, c.statIn - 0.14);
    for (let i = 0; i < 6; i++) {
      gsap.set(`#st-b${i}`, { scaleY: 0 });
      tl.fromTo(`#st-b${i}`, { scaleY: 0 }, { scaleY: 1, duration: 0.34, ease: "back.out(1.4)", immediateRender: false }, c.bars + i * 0.06);
    }
    { const zv = { v: 0 }, zEl = $("#st-zar"), ZAR = parseInt(zEl.textContent, 10); zEl.textContent = "0";
      tl.fromTo(zv, { v: 0 }, { v: ZAR, duration: 0.7, ease: "power2.out", immediateRender: false, onUpdate: () => { zEl.textContent = String(Math.round(zv.v)); } }, c.zar); }
    { const pf = findText($("#L-stat"), "POPUNJENO"), card = pf && pf.parentElement.parentElement.parentElement;
      if (card) { stripe(card, c.statHi, 0.5, { w: 90 }); tl.to(card, { scale: 1.06, duration: 0.16, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.statHi);
        tl.to(card, { boxShadow: "inset 0 1px 0 rgba(255,255,255,.18), inset 0 0 0 2px rgba(242,239,230,.85)", duration: 0.2, ease: "power1.out" }, c.statHi); } }
    // v7 the next morning (07:40): the lock screen → swipe up → Početna: the whole day (with the pause), counted
    show("#L-mlock", c.mornIn - 0.08);
    tl.fromTo("#L-mlock", { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "power1.inOut", immediateRender: false }, c.mornIn - 0.08);
    hide("#L-stat", c.mornIn + 0.12);
    tl.set("#pb-stb .tm", { textContent: M.clock }, c.mornIn);
    show("#L-morn", c.mOpen - 0.02);
    tl.fromTo("#L-mlock", { y: 0 }, { y: -844, duration: 0.3, ease: "power3.in", immediateRender: false }, c.mOpen);
    hide("#L-mlock", c.mOpen + 0.32);
    mkSwipe(touchOf(phB))({ x: 195, y: 800 }, c.mOpen, 320, 0.4);
    tl.fromTo("#mcntR", { y: 0 }, { y: -MH.N * 66, duration: 0.5, ease: "power2.out", immediateRender: false }, c.cnt2);
    stripe("#mcntL", c.cnt2 + 0.4, 0.4, { w: 90 });
    { const E2 = String(MH.EA); [...E2].forEach((d, i) => tl.fromTo(`#meR${i}`, { y: 0 }, { y: -((i === E2.length - 1 ? 10 : 0) + +d) * 52, duration: 0.6, ease: "power2.out", immediateRender: false }, c.cnt2 + 0.15)); }
  }

  /* (y −56: the phone sits 279–1545, its bottom button above the TikTok/IG bottom UI at 1520+) */
  /* ---- the rigs: A rises; flips to B (Kenan's phone); after the sitting shot A comes back (the second client) ---- */
  {
    gsap.set("#rigB", { autoAlpha: 0 });
    // v12 (user: "camera movement instead of cuts / popping"): every hand-over is ONE camera move
    const PAN = 0.6, P0 = c.flip1 - 0.3, P1 = c.endIn - 0.3, Z0 = c.mornIn - 0.32;
    // the tilt down from the brand (the brand leaves by the same 1706 px)
    tl.set("#rigA", { x: 0, y: 1650, rotationX: 8, rotationY: 0, scale: SC }, c.phoneIn - 0.15);
    move("#rigA", { y: 1650, rotationX: 8 }, { y: -56, rotationX: 2 }, c.phoneIn - 0.15, 0.7, "power3.inOut");
    move("#rigA", { y: -56, rotationX: 2, scale: SC }, { y: -62, rotationX: 0.5, scale: SC * 1.01 }, c.phoneIn + 0.55, Math.max(0.2, P0 - c.phoneIn - 0.55), "sine.inOut");
    // the flip: A turns away (edge-on), B turns in — reads as "now his phone"
    // the client's phone → Kenan's phone: the camera PANS along a rail (a little zoom-out dip in the middle), the shop light drifts by
    tl.to("#rigA", { x: -1200, duration: PAN, ease: "power3.inOut" }, P0);
    tl.to("#rigA", { scale: SC * 0.84, duration: PAN / 2, ease: "sine.out" }, P0);
    hide("#rigA", P0 + PAN);
    show("#rigB", P0);
    tl.set("#rigB", { x: 1200, y: -62, rotationX: 0.5, rotationY: 0, scale: SC * 0.84 }, P0);
    move("#rigB", { x: 1200 }, { x: 0 }, P0, PAN, "power3.inOut");
    move("#rigB", { scale: SC * 0.84 }, { scale: SC * 1.01 }, P0 + PAN / 2, PAN / 2, "sine.inOut");
    tl.fromTo("#fx", { x: 0 }, { x: -320, duration: PAN, ease: "power3.inOut", immediateRender: false }, P0);
    move("#rigB", { y: -62, scale: SC * 1.01 }, { y: -68, scale: SC * 1.02 }, P0 + PAN, Math.max(0.2, c.sit - 0.32 - P0 - PAN), "sine.inOut");
    // into the coffee shot: the camera flies THROUGH his phone (it grows past us) and the shop comes into focus
    tl.to("#rigB", { scale: SC * 3.3, y: -20, duration: 0.42, ease: "power2.in" }, c.sit - 0.32);
    tl.to("#rigB", { opacity: 0, duration: 0.14, ease: "power1.in" }, c.sit - 0.04);
    hide("#rigB", c.sit + 0.1);
    // v7: back from the coffee: HIS phone again, the evening (Analitika)
    // out of the coffee shot: the camera PULLS BACK — his phone comes out of the foreground into place as the shop goes soft
    show("#rigB", c.sitEnd - 0.06);
    move("#rigB", { x: 0, y: -20, rotationX: 1, rotationY: 0, scale: SC * 3.2, opacity: 0 }, { y: -56, scale: SC, opacity: 1 }, c.sitEnd - 0.06, 0.5, "power3.out");
    move("#rigB", { y: -56, rotationX: 1, scale: SC }, { y: -62, rotationX: 0.4, scale: SC * 1.01 }, c.sitEnd + 0.44, Math.max(0.2, Z0 - c.sitEnd - 0.44), "sine.inOut");
    // the next morning: a quick turn of the same phone (a new moment)
    // the evening → the next morning: the camera ZOOMS INTO the screen until it fills the frame, the screen turns into the morning lock
    // screen, the camera zooms back out (the shop behind has gone from night to dawn meanwhile)
    move("#rigB", { y: -62, scale: SC * 1.01 }, { y: 0, scale: SC * 1.95 }, Z0, 0.32, "power2.in");
    move("#rigB", { y: 0, scale: SC * 1.95 }, { y: -62, scale: SC * 1.01 }, c.mornIn + 0.12, 0.5, "power3.out");
    move("#rigB", { y: -62, scale: SC * 1.01 }, { y: -68, scale: SC * 1.02 }, c.mornIn + 0.62, Math.max(0.2, P1 - c.mornIn - 0.62), "sine.inOut");
  }

  /* ================= 4. the CTA (v2): a generic messenger — the chat list → tap "Edo frizer" → his chat, this video already attached
     → send → the video bubble lands, ✓✓ → the chair logo draws itself. Every tap answers at once (no idle holds). ================= */
  {
    const E = Z.endCard, S = Z.share, CH = S.chats, P0 = CH[S.pick];
    const P1 = c.endIn - 0.3, PAN = 0.6;
    show("#sc-end", P1);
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
    show("#L-list", P1);
    // v5: the app phone hands over (fades as the messenger phone rises — no dark card behind it any more)
    // v12: Kenan's phone → the messenger: the camera pans along the rail (a zoom-out dip in the middle)
    tl.to("#rigB", { x: -1200, duration: PAN, ease: "power3.inOut" }, P1);
    tl.to("#rigB", { scale: SC * 0.84, duration: PAN / 2, ease: "sine.out" }, P1);
    tl.fromTo("#fx", { x: -320 }, { x: -640, duration: PAN, ease: "power3.inOut", immediateRender: false }, P1);
    // the phone rises (the same rig as the app phones: centred, big)
    tl.set("#rigC", { x: 1200, y: -56, rotationX: 1.5, scale: SC * 0.84 }, P1);
    move("#rigC", { x: 1200 }, { x: 0 }, P1, PAN, "power3.inOut");
    move("#rigC", { scale: SC * 0.84 }, { scale: SC }, P1 + PAN / 2, PAN / 2, "sine.inOut");
    move("#rigC", { y: -56, rotationX: 1.5, scale: SC }, { y: -62, rotationX: 0.4, scale: SC * 1.01 }, P1 + PAN, Math.max(0.2, c.logoDraw - 0.45 - P1 - PAN), "sine.inOut");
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
    // v12: the camera PULLS BACK: the messenger recedes into the distance as the logo comes up
    tl.to("#share", { scale: 0.32, opacity: 0, duration: 0.5, ease: "power2.in", transformOrigin: "540px 900px" }, c.logoDraw - 0.45);
    tl.fromTo("#e-bg", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out", immediateRender: false }, c.logoDraw - 0.3);   // v5: dark only under the logo
    drawLogo($("#e-logo"), c.logoDraw, E);
    $("#e-word").textContent = E.word;
    tl.fromTo("#e-word", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, c.endWord);
  }

  /* ================= v11 POLISH (user: "make it look better, more interesting, catch attention") — nothing in the story changes ================= */
  {
    // 1. the hook: frame 0 punches in from a tight frame (stops the scroll)
    tl.fromTo("#glwrap", { scale: 1.22, transformOrigin: "540px 820px" }, { scale: 1, duration: 0.7, ease: "power3.out", immediateRender: true }, 0);

    // v12: a gentle handheld drift on the whole frame (the camera is never locked off)
    gsap.set("#cam", { scale: 1.03, transformOrigin: "540px 960px" });
    tl.fromTo("#cam", { rotation: -0.3 }, { rotation: 0.3, duration: 3.1, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 3.1), immediateRender: true }, 0);
    tl.fromTo("#cam", { x: -6 }, { x: 6, duration: 2.3, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 2.3), immediateRender: true }, 0);
    tl.fromTo("#cam", { y: 5 }, { y: -7, duration: 2.7, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 2.7), immediateRender: true }, 0);

    // 2. a living backdrop behind every phone: drifting warm light specks + a soft breathing glow behind the phone
    const FX0 = c.color, FXD = TOTAL - FX0;
    show("#fx", c.color); hide("#fx", c.sit + 0.1); show("#fx", c.sitEnd - 0.06);
    tl.to("#fx", { opacity: 0, duration: 0.3, ease: "power1.in" }, c.sit - 0.25);
    tl.to("#fx", { opacity: 1, duration: 0.4, ease: "power1.out" }, c.sitEnd - 0.06);
    tl.fromTo("#fx", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, c.color + 0.1);
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    for (let k = 0; k < 22; k++) {
      const el = document.createElement("div"), sz = 18 + rnd() * 70, x0 = rnd() * 1080, y0 = 200 + rnd() * 1500, o = 0.12 + rnd() * 0.3, bl = 1 + rnd() * 5;
      el.className = "pt"; el.style.width = el.style.height = `${sz}px`; el.style.filter = `blur(${bl.toFixed(1)}px)`; $("#fx").appendChild(el);
      gsap.set(el, { x: x0 - sz / 2, y: y0 - sz / 2, opacity: o });
      tl.fromTo(el, { x: x0 - sz / 2, y: y0 - sz / 2 }, { x: x0 - sz / 2 + (rnd() - 0.5) * 160, y: y0 - sz / 2 - 120 - rnd() * 220, duration: FXD, ease: "none", immediateRender: false }, FX0);
      const per = 1.2 + rnd() * 1.6; tl.fromTo(el, { opacity: o }, { opacity: o * 0.25, duration: per, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(FXD / per), immediateRender: false }, FX0 + rnd());
    }
    tl.fromTo("#halo", { scale: 0.94 }, { scale: 1.06, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(FXD / 1.6), immediateRender: false }, FX0);

    // 3. the time of day, felt: the evening (Analitika) sinks into a deep blue night; the morning glows warm with a sun beam
    tl.fromTo("#g-eve", { opacity: 0 }, { opacity: 0.55, duration: 0.35, ease: "power1.out", immediateRender: false }, c.statIn - 0.05);
    tl.to("#g-eve", { opacity: 0, duration: 0.25, ease: "power1.in" }, c.mornIn - 0.1);
    tl.fromTo("#g-morn", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, c.mornIn);
    tl.fromTo("#g-beam", { opacity: 0, x: -120 }, { opacity: 1, x: 160, duration: c.endIn - c.mornIn, ease: "sine.inOut", immediateRender: false }, c.mornIn);
    tl.to(["#g-morn", "#g-beam"], { opacity: 0.35, duration: 0.4, ease: "power1.inOut" }, c.endIn);

    // 4. a light glare sweeps over the glass every time a phone arrives
    const sweep = (scr, t) => { const g = document.createElement("i"); g.className = "gsw"; $(scr).appendChild(g);
      tl.fromTo(g, { x: -260, opacity: 0 }, { x: 560, opacity: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(g, { opacity: 0, duration: 0.15 }, t + 0.48); };
    sweep("#po-scr", c.oldIn + 0.4);
    sweep("#pa-scr", c.phoneIn + 0.3);
    sweep("#pb-scr", c.flip1 + 0.12);
    sweep("#pb-scr", c.sitEnd + 0.3);
    sweep("#pb-scr", c.mornIn + 0.15);
    sweep("#pc-scr", c.endIn + 0.35);

    // 5. the turn: a light burst on "Čerom" — a flash, a ring, sparks — and a shine over the yellow Besplatno
    tl.fromTo("#burst .fl", { opacity: 0, scale: 0.4 }, { opacity: 0.75, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, c.wordIn);
    tl.to("#burst .fl", { opacity: 0, duration: 0.7, ease: "power2.out" }, c.wordIn + 0.12);
    tl.fromTo("#burst .rg", { opacity: 0.95, scale: 0.35 }, { opacity: 0, scale: 2.6, duration: 0.75, ease: "power2.out", immediateRender: false }, c.wordIn);
    for (let k = 0; k < 14; k++) {
      const sp = document.createElement("div"); sp.className = "sp" + (k % 2 ? " c" : ""); $("#burst").appendChild(sp);
      const a = (k / 14) * Math.PI * 2 + 0.2, r = 280 + (k % 3) * 70, s0 = 0.6 + (k % 4) * 0.25;
      tl.fromTo(sp, { x: 0, y: 0, opacity: 1, scale: s0 }, { x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: 0, scale: s0 * 0.4, duration: 0.65, ease: "power3.out", immediateRender: false }, c.wordIn + 0.02);
    }
    stripe("#mb-free", c.freeTag + 0.3, 0.45, { w: 60 });

    // 6. the paper book: a pen strikes the old time out and writes the new one
    {
      const BK = $("#book"), bkW = $("#bkW"), bkS = $("#bkS");
      BK.insertAdjacentHTML("beforeend", `<svg id="pen" viewBox="0 0 230 40" aria-hidden="true"><path d="M0 20 L26 13 L26 27 Z" fill="#C9CCD2"/><circle cx="2" cy="20" r="2" fill="#1E2F6E"/><rect x="26" y="11" width="22" height="18" rx="3" fill="#9EA3AD"/><rect x="48" y="9" width="176" height="22" rx="10" fill="#1E2F6E"/><rect x="60" y="12" width="150" height="4" rx="2" fill="rgba(255,255,255,.25)"/><rect x="150" y="4" width="64" height="6" rx="3" fill="#C9CCD2"/></svg>`);
      const bx = (el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
      const sL = bx(bkS.parentElement), wL = bx(bkW);
      const SY = sL.y + sL.h * 0.52, WY = wL.y + wL.h * 0.78, ROT = -32;
      gsap.set("#pen", { x: sL.x - 10, y: SY - 40, rotation: ROT, opacity: 0 });
      tl.fromTo("#pen", { x: sL.x - 10, y: SY - 40, opacity: 0 }, { x: sL.x - 10, y: SY, opacity: 1, duration: 0.18, ease: "power2.out", immediateRender: false }, c.strike - 0.2);
      tl.to("#pen", { x: sL.x + sL.w + 8, duration: 0.2, ease: "power2.out" }, c.strike);
      tl.to("#pen", { x: wL.x, y: WY, duration: Math.max(0.12, c.write - c.strike - 0.22), ease: "power2.inOut" }, c.strike + 0.2);
      bake("#pen", c.write, c.write + c.writeD, (t) => { const u = clamp((t - c.write) / c.writeD, 0, 1); return { x: wL.x + wL.w * u, y: WY + 5 * Math.sin(u * 34) - 3 * Math.abs(Math.sin(u * 17)) }; }, 30);
      tl.to("#pen", { y: WY - 70, x: wL.x + wL.w + 30, opacity: 0, duration: 0.3, ease: "power2.in" }, c.write + c.writeD + 0.05);
    }

    // 7. the end: a soft glow breathes on the logo, a shine runs over "Chairo"
    tl.fromTo("#e-logo", { filter: "drop-shadow(0 0 0px rgba(242,239,230,0))" }, { filter: "drop-shadow(0 0 34px rgba(242,239,230,.55))", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, c.logoDraw + 0.5);
    // (a stripe on the full-width word showed as a white block beside it → a soft glow instead)
    tl.fromTo("#e-word", { textShadow: "0 0 0px rgba(242,239,230,0)" }, { textShadow: "0 0 40px rgba(242,239,230,.45)", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, c.endWord + 0.4);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
