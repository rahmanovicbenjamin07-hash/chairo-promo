/* "Skijanje" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
     1–4   the phone camera RECORDING (canvas, lib/pov.js, drawn from the clock): REC ● timer, ski tips, the floodlit Christmas
           piste, a STRAIGHT run; three banners drop one at a time, then the storm (fast pops, one below the other, the list
           scrolls; no shaking)
     5     he looks up: the stack is swiped off, the lone pine fills the frame → the hit (branches + snow burst), the tumble,
           white-out → the phone face-up in the snow, cracked, REC stopped, one last lonely ting
     6     the turn: grey + silence, "Ne dozvoli da ti / se ovo desi." — the logo draws on "Koristi", "Chairo" on "Čero"
     7     colour whips back: the client's phone over festive bokeh, the Chairo APP: Kod koga ćeš? → Kenan → usluga → Pet 4. +
           17:30 → Zakaži → Zakazano
     8     the barber's phone over the blurred piste: Raspored (Petak, 4. decembar) fills by itself, silent bell
     9     the replay: the same recording, REC from 00:00, clean, a braking spray at the lens
    10     the CTA end card (njujork): DM box types ODMOR, bubbles stream behind; every line stays
   Ownership: #stage = the whip-pans (x + blur); #glwrap = the freeze filter on the 3D layer; scene sections = visibility.
   Seek-safe: no Math.random / Date.now / setTimeout; the canvases are pure functions of the clock (a setter tween drives them). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const cl01 = (v) => Math.max(0, Math.min(1, v));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, FPS = 30;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  // (tl.set, not a zero-length fromTo: those do not revert when the playhead seeks backwards)
  const show = (sel, a) => tl.set(sel, { autoAlpha: 1 }, a);
  const hide = (sel, a) => tl.set(sel, { autoAlpha: 0 }, a);
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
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
    const w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "sweep"; w.id = `sweep${nSweep++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = o.width || el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW) - BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.18, ease: "power1.in" }, t + d * 0.8);
  }

  /* the 3D world (lib/slope3d.js, a module) renders #gl from the same clock (hf-seek); here only the DOM overlays */

  /* ================= which scene is on screen, the whip-pans ================= */
  // v4 cold open: only the 3D (the cracked phone, then the VHS rewind) until the run starts
  gsap.set("#sc-pov", { autoAlpha: 0 }); show("#sc-pov", c.run0);   // (an initial state, not a set at 0: seek-safe)
  hide("#sc-pov", c.dropCut); show("#sc-pov", c.s8);   // v9: the recording ends at the hard cut to the outside shot
  /* v9: the slam (c.slam → c.dropCut): a crack line shoots across the RECORDED image from the hit point + snow thrown on the lens
     (soft white clumps). Deterministic (hashed), drawn on in 2 frames, gone with the recording at the cut.
     v14 (user: the crack drawn over the white snow read as a glitch / a leftover frame): OFF. The thrown phone just lands
     and cuts to the outside shot. */
  if (false) {
    const hsh = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const IX = 700, IY = 1240; let d = "";
    for (let i = 0; i < 8; i++) {
      let a = (i / 8) * Math.PI * 2 + (hsh(i * 3.3) - 0.5) * 0.6, x = IX, y = IY; const n = 7 + Math.floor(hsh(i * 1.7) * 6), st = 40 + 70 * hsh(i * 5.1);
      d += `M${IX} ${IY}`;
      for (let k = 0; k < n; k++) { a += (hsh(i * 17 + k) - 0.5) * 0.7; x += Math.cos(a) * st; y += Math.sin(a) * st; d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; }
    }
    for (let r = 0; r < 2; r++) { const R = 70 + 90 * r; d += ` M${IX + R} ${IY}`; for (let k = 1; k <= 9; k++) { const a = k / 9 * Math.PI * 2, rr = R * (0.8 + 0.4 * hsh(k * 7 + r)); d += ` L${(IX + Math.cos(a) * rr).toFixed(1)} ${(IY + Math.sin(a) * rr).toFixed(1)}`; } }
    const svg = `<svg id="lcrack" viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;pointer-events:none;opacity:0">
      <path d="${d}" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="6" stroke-linejoin="round" transform="translate(2 3)" pathLength="1" stroke-dasharray="1" class="lcp"/>
      <path d="${d}" fill="none" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" class="lcp"/>
      <circle cx="${IX}" cy="${IY}" r="14" fill="rgba(255,255,255,.85)"/></svg>`;
    const blobs = [[160, 1500, 520], [880, 1680, 600], [560, 1900, 700], [980, 360, 380], [90, 520, 300], [600, 1260, 260]]
      .map(([x, y, r], i) => `<div class="lsnow" style="position:absolute;left:${x - r / 2}px;top:${y - r / 2}px;width:${r}px;height:${r}px;border-radius:${42 + 10 * (i % 3)}% ${58 - 8 * (i % 2)}% ${50 + 6 * (i % 4)}% ${46}%;background:radial-gradient(circle at 45% 45%, rgba(246,249,255,.97) 0%, rgba(236,242,252,.9) 38%, rgba(230,238,250,0) 70%);opacity:0;pointer-events:none"></div>`).join("");
    $("#sc-pov").insertAdjacentHTML("beforeend", `<div id="lslam" style="position:absolute;inset:0;pointer-events:none" data-layout-ignore>${blobs}${svg}</div>`);
    tl.set("#lcrack", { opacity: 1 }, c.slam + 1 / 30);
    tl.fromTo("#lcrack .lcp", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2 / 30, ease: "none", immediateRender: false }, c.slam + 1 / 30);
    tl.set("#lcrack", { opacity: 0 }, c.dropCut);
    document.querySelectorAll("#lslam .lsnow").forEach((el, i) => {
      tl.fromTo(el, { opacity: 0, scale: 0.3 }, { opacity: 0.9, scale: 1, duration: 0.05 + 0.02 * (i % 3), ease: "power3.out", immediateRender: false }, c.slam + 0.01 * i);
      tl.set(el, { opacity: 0 }, c.dropCut);
    });
  }
  // v13 the PHOTO FLASH (replaces the tape rewind): one full-white frame on the phone's last frame, then the run starts under the
  // white as it fades out over 4 frames (covers the REC UI too, like a real flash)
  $("#root").insertAdjacentHTML("beforeend", '<div id="popflash" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:50" data-layout-ignore></div>');
  gsap.set("#popflash", { opacity: 0 });
  tl.set("#popflash", { opacity: 1 }, c.run0 - 1 / 30);
  tl.fromTo("#popflash", { opacity: 0.75 }, { opacity: 0, duration: 4 / 30, ease: "power2.out", immediateRender: false }, c.run0);
  show("#sc-cafe", c.color); hide("#sc-cafe", c.s8);
  show("#sc-rasp", c.s8); hide("#sc-rasp", c.replay);
  const whip = (t, dir) => {
    tl.fromTo("#stage", { x: 0, filter: "blur(0px)" }, { x: -dir * 260, filter: "blur(16px)", duration: 0.13, ease: "power2.in", immediateRender: false }, t - 0.13);
    tl.fromTo("#stage", { x: dir * 260, filter: "blur(16px)" }, { x: 0, filter: "blur(0px)", duration: 0.2, ease: "power2.out", immediateRender: false }, t);
  };
  c.whips.forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  // (scene 8: the piste behind the barber's phone is out of focus in 3D: depth of field)
  hide("#recui", c.s8); show("#recui", c.replay); hide("#sc-pov", c.endIn + 0.02);

  /* ================= the camera UI: REC ● and the running timer (digit reels set on whole seconds: never half-rolled) ================= */
  {
    const DH = 48;
    const strip = (i) => `<span class="rc-dig" data-layout-ignore data-layout-allow-overflow><span class="rc-strip" id="rcs${i}">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<span>${d}</span>`).join("")}</span></span>`;
    $("#rc-time").innerHTML = `REC&nbsp;&nbsp;${strip(0)}${strip(1)}<span>:</span>${strip(2)}${strip(3)}`;
    const setT = (sec, at) => { const m = Math.floor(sec / 60), s = sec % 60; [Math.floor(m / 10), m % 10, Math.floor(s / 10), s % 10].forEach((d, i) => tl.set(`#rcs${i}`, { y: -d * DH }, at)); };
    for (let s = 0; s <= Math.floor(c.crash - c.recStart); s++) setT(s, c.recStart + s + 0.001);
    setT(0, c.replay);
    for (let s = 1; c.replay + s < c.endIn; s++) setT(s, c.replay + s);
    // the dot blinks every half second while recording
    for (let k = 0; c.recStart + k * 0.5 < c.dropCut; k++) tl.set("#rc-dot", { opacity: k % 2 ? 0.25 : 1 }, c.recStart + k * 0.5 + 0.001);
    for (let k = 0; c.replay + k * 0.5 < c.endIn; k++) tl.set("#rc-dot", { opacity: k % 2 ? 0.25 : 1 }, c.replay + k * 0.5);
  }

  /* ================= 3–4. the banners: two one at a time, then the storm (pops, one below another, the list scrolls) ================= */
  const ICON = {
    msg: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3.5c-5 0-9 3.3-9 7.4 0 2.3 1.3 4.4 3.3 5.7-.2 1.3-.8 2.6-1.8 3.6 2 0 3.8-.7 5-1.8.8.2 1.6.3 2.5.3 5 0 9-3.3 9-7.4S17 3.5 12 3.5z"/></svg>`,
    call: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`,
  };
  {
    const times = [c.ting1, c.ting2, c.ting3, ...c.storm], cards = Z.cards.slice(0, times.length), NB = cards.length;
    $("#msgs").innerHTML = cards.map((k, i) => `<div class="msgb ${k.kind}" id="mb${i}"><div class="mi">${ICON[k.kind](50)}</div><div class="mt"><div class="mh"><b>${esc(k.who)}</b><span>sada</span></div><div class="mm">${esc(k.text)}</div></div></div>`).join("");
    const Y0 = 196, STEP = 166, VIS = 6;
    cards.forEach((_, i) => {
      const y = Y0 + i * STEP, t = times[i];
      gsap.set(`#mb${i}`, { y, opacity: 0 });
      if (i < 3) {   // v7: the call card is already up: each message drops in UNDER it, in front of an iOS stack (the older ones
                     // step back: 16 px lower each, scale 0.95 / 0.9)
        const SY = Z.safe.stackY, SS = [1, 0.95, 0.9];   // v10: below the call card (safe zones)
        gsap.set(`#mb${i}`, { zIndex: i + 1, transformOrigin: "50% 100%" });
        tl.fromTo(`#mb${i}`, { y: SY[0] - 170, scale: 0.96 }, { y: SY[0], scale: 1, duration: 0.42, ease: "power3.out", immediateRender: false }, t);   // (slides out from BEHIND the card)
        tl.fromTo(`#mb${i}`, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none", immediateRender: false }, t);
        for (let j = 0; j < i; j++) tl.to(`#mb${j}`, { y: SY[i - j], scale: SS[i - j], duration: 0.35, ease: "power3.out" }, t + 0.02);
      } else {       // the storm: pops in place, solid at once
        tl.fromTo(`#mb${i}`, { y: y + 26, scale: 0.9 }, { y, scale: 1, duration: 0.12, ease: "power3.out", immediateRender: false }, t);
        tl.fromTo(`#mb${i}`, { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none", immediateRender: false }, t);
      }
      if (i >= VIS) tl.fromTo("#msgs", { y: -(i - VIS) * STEP }, { y: -(i - VIS + 1) * STEP, duration: 0.1, ease: "power2.out", immediateRender: false }, t - 0.02);
      // v2: he looks up: the whole stack is swiped up off the frame, and the pine is RIGHT THERE, filling the frame
      tl.to(`#mb${i}`, { y: y - 1500, duration: 0.2, ease: "power2.in" }, c.cross - 0.06 + (NB - 1 - i) * 0.004);
      tl.set(`#mb${i}`, { opacity: 0 }, c.cross + 0.2 + (NB - 1 - i) * 0.004);   // (opaque all the way off the frame)
    });
  }

  /* ================= v6: the INCOMING CALL: a real iOS incoming-call card at the top (dark blurred glass, a big round avatar with a
     soft pulse, "Mirza" / "mobitel", round red decline + green accept), the banners slide down under it into an iOS stack ================= */
  {
    const PHONE = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>`;
    $("#callb .dec").innerHTML = PHONE(54); $("#callb .acc").innerHTML = PHONE(54);
    const CT = Z.safe.callTop - 40;   // v10: the card sits CT lower (out of the apps' top bar); it still enters from / leaves to the same place
    gsap.set("#callb", { top: Z.safe.callTop, y: -320 - CT, opacity: 0, scale: 0.94 });
    gsap.set(["#callb .cpulse"], { scale: 1, opacity: 0 });
    // slides down from the top edge with a soft expo ease (no bounce), solid within 0.12 s
    tl.fromTo("#callb", { y: -320 - CT, scale: 0.94 }, { y: 0, scale: 1, duration: 0.55, ease: "expo.out", immediateRender: false }, c.call);
    tl.fromTo("#callb", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, c.call);
    // every ring: two soft rings pulse out of the avatar, the avatar breathes, the green button jiggles
    c.rings.forEach((r) => {
      tl.fromTo("#cp0", { scale: 1, opacity: 0.55 }, { scale: 1.55, opacity: 0, duration: 0.75, ease: "power2.out", immediateRender: false }, r + 0.05);
      tl.fromTo("#cp1", { scale: 1, opacity: 0.4 }, { scale: 1.55, opacity: 0, duration: 0.75, ease: "power2.out", immediateRender: false }, r + 0.3);
      tl.fromTo("#callb .cface", { scale: 1 }, { scale: 1.06, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, r + 0.05);
      tl.fromTo("#callb .acc", { rotation: 0 }, { keyframes: [{ rotation: -16, duration: 0.06 }, { rotation: 14, duration: 0.08 }, { rotation: -11, duration: 0.08 }, { rotation: 8, duration: 0.07 }, { rotation: -4, duration: 0.06 }, { rotation: 0, duration: 0.06 }], ease: "none", immediateRender: false }, r + 0.12);
      tl.fromTo("#callb .acc", { scale: 1 }, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, r + 0.12);
    });
    // (v7: the messages come AFTER the call, each dropping in under the card: see the banners block)
    tl.to("#callb", { y: -420 - CT, duration: 0.22, ease: "power2.in" }, c.cross - 0.08);
    tl.set("#callb", { opacity: 0 }, c.cross + 0.2);
  }

  /* ================= 5b. the phone lying face-up in the snow (3D: lib/slope3d.js): the white-out clears, then the freeze ================= */
  {
    // (v6: no white veil: a hard cut from the fall to the phone settling in the snow)
    // the freeze: grey + darker; darker again while the logo draws (a CSS filter on the WebGL layer)
    const LIVE = "grayscale(0) brightness(1) contrast(1)", GREY = "grayscale(1) brightness(0.5) contrast(1.05)", GREY2 = "grayscale(1) brightness(0.3) contrast(1.05)";
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: GREY, duration: 0.2, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#glwrap", { filter: GREY }, { filter: GREY2, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c.brandIn);
    tl.set("#glwrap", { filter: LIVE }, c.color);
  }

  /* ================= 6. the turn: the headline, the logo, "Chairo" ================= */
  {
    $("#hl0").textContent = Z.headline[0]; $("#hl1").textContent = Z.headline[1] || "";
    tl.fromTo("#hl0", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.cap1);
    tl.fromTo("#hl1", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.cap2);
    $("#mb-logo").innerHTML = $("#e-logo").innerHTML;
    $("#mb-word").textContent = Z.endCard.word;
    drawLogo($("#mb-logo"), c.brandIn + 0.1, Z.endCard);
    tl.fromTo("#mb-word", { opacity: 0, y: 26, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.6)", immediateRender: false }, c.wordIn);
    tl.to(["#hline", "#turnbrand"], { y: -120, opacity: 0, duration: 0.2, ease: "power2.in" }, c.color - 0.24);
  }

  /* ================= 7. the client's phone: the Chairo APP, the basic booking path =================
     Kod koga ćeš? (1/3) → Kenan → Nastavi → the service (2/3, Fade + brada) → Nastavi → dan + vrijeme (3/3): the day drum rolls to
     "Pet 4.", the time drum to 17:30 → Zakaži · 20 KM → Zakazano (the real screens: dizajn.html via kako-radi, lib/dzapp.js) */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  {
    const A = Z.app, DZA = window.DZA;
    const ph = IPhone.create($("#ph7"), { id: "pa", time: Z.app.clock, battery: 72 });
    ph.content.innerHTML = `<div class="lay" id="L-fr">${DZA.frizer}</div><div class="lay" id="L-us">${DZA.usluga}</div><div class="lay" id="L-vr">${DZA.vrijeme}</div><div class="lay" id="L-zak">${DZA.zakazano}</div>`;
    const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
    // the booked day (config: the board says "Petak, 9. oktobar")
    $("#L-zak").querySelectorAll("span, div").forEach((e) => { if (e.children.length === 0 && e.textContent.trim() === "Petak, 9. oktobar") e.textContent = A.bookDate; });
    const C0 = ph.content.getBoundingClientRect();
    const P = (sel) => { const r = (typeof sel === "string" ? $(sel) : sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2 }; };
    const pKname = P("#dz-kname"), pN1 = P("#dz-n1"), pN2 = P("#dz-n2"), pBook = P("#dz-zak"), pTband = P("#dz-tband");
    const tap = (p, t) => {
      tl.set(touch, { x: p.x, y: p.y }, t - 0.2);
      tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power2.out", immediateRender: false }, t - 0.2);
      tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
      tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.08);
    };
    const swipe = (p, t, dy, d) => {
      tl.set(touch, { x: p.x, y: p.y }, t - 0.18);
      tl.fromTo(touch, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power2.out", immediateRender: false }, t - 0.18);
      tl.fromTo(touch, { y: p.y }, { y: p.y - dy, duration: d * 0.7, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(touch, { opacity: 0, duration: 0.12, ease: "power1.in" }, t + d * 0.7 - 0.04);
    };
    // iOS navigation: the new screen pushes in from the right over the old one (never a cross-fade)
    const push = (from, to, t) => {
      show(to, t);
      move(to, { x: 390 }, { x: 0 }, t, 0.3, "power3.out");
      move(from, { x: 0 }, { x: -110 }, t, 0.3, "power3.out");
      hide(from, t + 0.32);
      $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
    };
    // the drums (the board's rows: top offsets, rotateX 26° a step, scale / opacity falling off), baked per frame
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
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
      const pose = (d) => { const ad = Math.abs(d); return { y: iT(d) - TOPS[3], rotationX: clamp(-26 * d, -84, 84), scaleY: iA([1, 0.9, 0.62, 0.21, 0], ad) * (ad < 1 ? lerp(1, 0.8, ad) : 0.8), scaleX: ad < 1 ? lerp(1, 0.8, ad) : 0.8, opacity: iA([1, 0.42, 0.16, 0.06, 0], ad), transformPerspective: 500 }; };
      const subs = rows.map((r) => r.querySelector(".dsub"));
      const set = (p) => rows.forEach((r, i) => { gsap.set(r, pose(i - p)); if (subs[i]) gsap.set(subs[i], { opacity: Math.max(0, 1 - 2 * Math.abs(i - p)) * 0.7 }); });
      const roll = (p0, p1, t0, d) => {
        const e = gsap.parseEase("power3.inOut"), Pq = (t) => lerp(p0, p1, e(clamp((t - t0) / d, 0, 1)));
        rows.forEach((r, i) => bake(r, t0, t0 + d, (t) => pose(i - Pq(t))));
      };
      return { set, roll };
    }
    // the screens: 1/3 Kod koga ćeš? is up when the phone rises
    show("#L-fr", c.color);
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
      DD.roll(0, A.pickDay, c.aDay, c.roll); TD.roll(0, A.pickTime, c.aTime, c.roll);
      swipe({ x: 90, y: pTband.y + 40 }, c.aDay, 70, c.roll);
      swipe({ x: 290, y: pTband.y + 40 }, c.aTime, 70, c.roll);
      // the title sentence fills in as the picks are made: "Kenan, fade + brada," → "u petak" → "u 17:30"
      const cap = [...$("#L-vr").querySelectorAll("div")].find((d) => d.textContent.trim().startsWith("17:30 –"));
      gsap.set(["#dz-vday", "#dz-vat", cap], { opacity: 0 });
      tl.fromTo("#dz-vday", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out", immediateRender: false }, c.aDay + 0.32);
      tl.fromTo(["#dz-vat", cap], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out", immediateRender: false }, c.aTime + 0.32);
    }
    tap(pBook, c.aZakazi);
    tl.to("#dz-zak", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.aZakazi);
    push("#L-vr", "#L-zak", c.aDone);
    tl.fromTo("#dz-check", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, c.aCheck);
    {
      const zl = [...$("#L-zak").querySelectorAll("div")].find((d) => d.textContent.trim() === "Zakazano");
      if (zl) { zl.style.display = "inline-block"; zl.style.alignSelf = "flex-start"; stripe(zl, c.aStripe, 0.4, { w: 90 }); }
    }
    // the phone rises into frame with the whip, then floats; the festive bokeh drifts behind it
    // v10 safe zones: smaller + higher (Z.safe.phone): the key rows stay clear of the apps' right column + bottom band
    const SP = Z.safe.phone, SI = Z.safe.phoneIn;
    move("#rig7", { y: SI.rig7[0], rotationX: 26, rotationY: -8, scale: SI.rig7[1] }, { y: SP.y[0], rotationX: 4, rotationY: -4, scale: SP.scale[0] }, c.color, 0.62, "power3.out");
    move("#rig7", { y: SP.y[0], rotationX: 4, rotationY: -4, scale: SP.scale[0] }, { y: SP.y[1], rotationX: 1, rotationY: 4, scale: SP.scale[1] }, c.color + 0.62, c.s8 - c.color - 0.62, "sine.inOut");
  }

  /* ================= 8. the barber's phone: Raspored fills by itself, silent bell ================= */
  {
    const ph = IPhone.create($("#ph8"), { id: "ph", time: Z.app.clock, battery: 58 });
    // the booked day in December (the extract says "Ponedjeljak, 5. oktobar", Pon 5 … Sub 10)
    const A = Z.app;
    let rasp = DZ.rasp.replace(/<div class="r" style="gap:6px">[\s\S]*?<\/div><\/div><\/div>(?=<div class="r sp" id="dz-dayrow")/, () => `<div class="r" style="gap:6px">` +
      A.raspStrip.map(([d, n], i) => `<div style="flex:1;text-align:center;padding:8px 0;border-radius:16px;${i === A.raspPick ? "background:#F2EFE6;color:#141414" : "background:rgba(255,255,255,.08)"}"><div style="font-size:11px;font-weight:600;opacity:.65">${d}</div><div class="t" style="font-size:18px;font-weight:700">${n}</div></div>`).join("") + `</div>`);
    rasp = rasp.replace("Ponedjeljak, 5. oktobar", A.raspDate);
    // v4: Mirza (who called on the slope) is the new 17:30 booking (Fade + brada · do 18:15 · 20 KM, the board's "Dino" row);
    // the board's own 13:00 Mirza becomes Nedim, so Mirza appears only once, as the new booking
    rasp = rasp.replace(">Mirza<", ">Nedim<").replace(">Dino<", ">Mirza<");
    ph.content.innerHTML = `<div style="position:absolute;inset:0">${rasp}</div>`;
    $("#ph-isl").insertAdjacentHTML("beforeend", `<svg id="silb" viewBox="0 0 24 24" fill="none" stroke="#FF453A" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.7 3.6A6 6 0 0 1 18 8.5c0 5 1.2 7.4 2.2 8.5"/><path d="M6.2 6.6C6.1 7.2 6 7.8 6 8.5c0 5.6-2.5 8.5-2.5 8.5h13.5"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/><path d="M3 3l18 18"/></svg>`);
    const SP = Z.safe.phone, SI = Z.safe.phoneIn;   // v10 safe zones (as #rig7)
    move("#rig8", { y: SI.rig8[0], rotationX: 30, rotationY: 8, scale: SI.rig8[1] }, { y: SP.y[0], rotationX: 3, rotationY: 3, scale: SP.scale[0] }, c.up, c.upD, "power3.out");
    move("#rig8", { y: SP.y[0], rotationX: 3, rotationY: 3, scale: SP.scale[0] }, { y: SP.y[1], rotationX: 1, rotationY: -4, scale: SP.scale[1] }, c.up + c.upD, c.replay - c.up - c.upD, "sine.inOut");
    move("#ph-isl", { width: 126, marginLeft: -63 }, { width: 176, marginLeft: -88 }, c.silent, 0.4, "back.out(1.6)");
    move("#silb", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, c.silent + 0.12, 0.3, "back.out(2)");
    let cntBox;
    { const cnt = $("#dz-count"), hdr = cnt.parentElement, hr = hdr.getBoundingClientRect(), cr = cnt.getBoundingClientRect(), k = hdr.offsetWidth / (hr.width || 1);
      cntBox = { hdr, from: (cr.left - hr.left) * k - 40, to: (cr.right - hr.left) * k + 40 }; }
    ["dino", "faruk", "emir", "tarik", "edin"].forEach((id, k) => {
      const t = c.lands[k];
      tl.to(`#dz-fr-${id}`, { opacity: 0, duration: 0.12, ease: "power1.in" }, t - 0.12);
      move(`#dz-bk-${id}`, { opacity: 0, y: -14 }, { opacity: 1, y: 0 }, t, 0.3, "power3.out");
      move(`#dz-tf-${id}`, { opacity: 0.5 }, { opacity: 1 }, t, 0.2, "none");
      tl.to(`#dz-cn${k}`, { opacity: 0, y: -10, duration: 0.18, ease: "power1.in" }, t + 0.08);
      move(`#dz-cn${k + 1}`, { opacity: 0, y: 10 }, { opacity: 1, y: 0 }, t + 0.12, 0.22, "power2.out");
      if (k === 0) move("#dz-badge", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, t + 0.05, 0.3, "back.out(2)");
      else { tl.to(`#dz-bn${k}`, { opacity: 0, y: -8, duration: 0.15 }, t + 0.05); move(`#dz-bn${k + 1}`, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, t + 0.08, 0.2, "power2.out"); }
    });
    stripe(cntBox.hdr, c.stripe, 0.6, { w: 120, from: cntBox.from, to: cntBox.to });
    // v4: Mirza's new 17:30 lands first ("sjedne") and stays highlighted: a cream ring + a glow, a white stripe passes over it
    {
      const bk = $("#dz-bk-dino");
      bk.insertAdjacentHTML("beforeend", `<div id="mz-ring" style="position:absolute;inset:0;border-radius:16px;pointer-events:none;box-shadow:inset 0 0 0 2px #F2EFE6,0 0 22px rgba(242,239,230,.45);opacity:0"></div>`);
      if (getComputedStyle(bk).position === "static") bk.style.position = "relative";
      move("#mz-ring", { opacity: 0 }, { opacity: 1 }, c.mirza + 0.1, 0.3, "power2.out");
      tl.fromTo("#dz-bk-dino", { scale: 1 }, { scale: 1.035, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, c.mirza + 0.1);
      stripe(bk, c.mirza + 0.15, 0.5, { w: 90 });
    }
  }

  /* ================= v4: in the REPLAY, ONE quiet banner: the real Chairo push for Mirza's new booking (send-push/copy.ts, bs,
     category staff_bookings, booking_created: title "Novi termin", body "<client>: <service>, <weekday d.m.> u <H:MM>") ================= */
  {
    const P = Z.replayPush;
    $("#rpb").innerHTML = `<div class="mi"><svg width="62" height="56" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="52" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$("#e-logo").innerHTML}</svg></div><div class="mt"><div class="mh"><b>${esc(P.title)}</b><span>sada</span></div><div class="mm">${esc(P.body)}</div></div>`;
    const y = Z.safe.pushY;   // v10: below the apps' top bar (v9: 196)
    gsap.set("#rpb", { y: -34, opacity: 0 });
    tl.fromTo("#rpb", { y: -34, scale: 0.96 }, { y, scale: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, c.rpBan);
    tl.fromTo("#rpb", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c.rpBan);
    tl.to("#rpb", { y: -64, duration: 0.35, ease: "power2.in" }, c.rpBanOut);
    tl.set("#rpb", { opacity: 0 }, c.rpBanOut + 0.35);
  }

  /* ================= 10. the CTA end card (every line stays) + DM bubbles streaming behind ================= */
  {
    const E = Z.endCard;
    show("#sc-end", c.endIn);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    drawLogo($("#e-logo"), c.logoDraw, E);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.ctaL0, 0.4, 24);
    $("#dm .cam").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>`;
    $("#dm .go").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    $("#dm-ph").textContent = E.dmPlaceholder;
    $("#dm-tx").innerHTML = [...E.dmWord].map((ch, i) => `<span id="dk${i}" style="display:none">${ch}</span>`).join("");
    gsap.set("#dm", { width: Z.safe.dmW, left: 540 - Z.safe.dmW / 2 });   // v10: the DM box ends left of the apps' right column
    tl.fromTo("#dm", { opacity: 0, y: 50, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "steps(1)", yoyo: true, repeat: 3, immediateRender: false }, c.pill + 0.2);
    tl.set("#dm-ph", { opacity: 0 }, c.keys[0]);
    c.keys.forEach((t, i) => { tl.set(`#dk${i}`, { display: "inline-block" }, t); tl.fromTo(`#dk${i}`, { y: 10 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.set("#dm-car", { opacity: 1 }, c.keys[0]);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "steps(1)", yoyo: true, repeat: 9, immediateRender: false }, c.send);
    tl.fromTo("#dm .go", { scale: 1 }, { scale: 1.12, duration: 0.32, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, c.send);
    fadeIn("#e-l1", c.ctaL1, 0.45, 24);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
    // v4 LOOP: the last 0.35 s the whole card dissolves into the cold-open frame (lib/slope3d.js renders frame 0's pose from c.loop0)
    tl.fromTo("#sc-end", { opacity: 1 }, { opacity: 0, duration: c.filmEnd - 0.05 - c.loop0, ease: "power1.inOut", immediateRender: false }, c.loop0);
  }
  {
    const NAMES = ["salon.ena", "Brko Barber", "Studio Amar", "barber_mirza", "kenan.cuts", "fade.house", "Kod Sende", "frizer.edo", "Beauty Ajla", "Damir Barber", "salon_hana", "barbershop.tz", "Salon Lana", "mirza.fade", "adnan_cuts", "Salon Nera"];
    const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
    const LANES = [{ x: 124, op: 0.75, off: 0 }, { x: 750, op: 0.75, off: 0.45 }, { x: 330, op: 0.1, off: 0.2 }, { x: 560, op: 0.1, off: 0.7 }];
    const RISE = 4.2, Y0 = 1980, Y1 = -180, GAP = 0.9, start = c.ctaL0 - 0.3, end = c.filmEnd;
    let k = 0, h = "";
    const plan = [];
    for (let n = 0; n < 12; n++) for (const L of LANES) { const t0 = start + L.off + n * GAP; if (t0 < end - 0.3) plan.push([t0, L, k++]); }
    plan.forEach(([, , i]) => { const nm = NAMES[i % NAMES.length]; h += `<div class="dmb" id="dmb${i}"><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0].toUpperCase()}</span><div><div class="n">${nm}</div><span class="w">${Z.endCard.dmWord}</span></div></div>`; });
    $("#stream").innerHTML = h;
    const band = (y) => { const a = 780, b = 1300, e = 70; return y < a - e || y > b + e ? 1 : y < a ? (a - y) / e : y > b ? (y - b) / e : 0; };
    plan.forEach(([t0, L, i]) => {
      const el = `#dmb${i}`, x = L.x + (hash(i + 3) * 2 - 1) * 6;
      gsap.set(el, { x, y: Y0, opacity: 0 });
      bake(el, t0, Math.min(t0 + RISE, TOTAL), (t) => { const u = (t - t0) / RISE, y = lerp(Y0, Y1, u); return { y, opacity: L.op * cl01((t - t0) / 0.3) * band(y + 30) * cl01((y - 196) / 90) * cl01((1660 - y) / 90) }; }, 30);
    });
  }

  // v2: a subtle Christmas sparkle on the end card: a few small gold stars twinkling around the edges (never over the text)
  {
    const pts = [[170, 320], [910, 270], [150, 760], [930, 690], [230, 1520], [860, 1580], [540, 240], [330, 1680], [770, 1690], [140, 1150], [940, 1240], [720, 340]];   // v15: inside the Instagram box (x 108–972, y 192–1728)
    $("#sparkle").innerHTML = pts.map((_, i) => `<svg class="spk" id="spk${i}" viewBox="-17 -17 34 34" aria-hidden="true"><path d="M0 -16 L2.6 -2.6 L16 0 L2.6 2.6 L0 16 L-2.6 2.6 L-16 0 L-2.6 -2.6Z" fill="#F2DDA0"/></svg>`).join("");
    pts.forEach(([x, y], i) => {
      gsap.set(`#spk${i}`, { x, y, scale: 0.45 + 0.6 * hash(i + 21), opacity: 0 });
      const per = 1.3 + hash(i * 5.3) * 1.2;
      for (let t = c.endIn + 0.4 + hash(i * 3.1) * 1.2; t < c.filmEnd - per * 0.8; t += per) {
        tl.fromTo(`#spk${i}`, { opacity: 0, rotation: 0 }, { opacity: 0.6, rotation: 45, duration: per * 0.4, ease: "sine.inOut", immediateRender: false }, t);
        tl.to(`#spk${i}`, { opacity: 0, rotation: 90, duration: per * 0.4, ease: "sine.inOut" }, t + per * 0.4);
      }
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
