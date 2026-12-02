/* "Glasovna poruka" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
     1–2   the 3D barbershop (lib/shop3d.js renders #gl from the same clock); over it the voice-message cards: Mirza · 4:37 pops up,
           plays (the timer runs, the progress dot barely moves), 6:03 and 2:51 arrive under it; z z z rise as he dozes off
     3     the turn: the cards are swiped off, grey + silence, "Ne moraš ih / slušati." — the logo on "koristi", "Chairo" on "Čero"
     4     colour whips back: the client's phone over warm bokeh, the Chairo APP: Kenan → Fade + brada → the free times scroll by
           → 17:30 → Zakaži → Zakazano
     5     the payoff: the shop, Kenan awake; ONE quiet push "Novi termin · Mirza: Fade + brada, pet 4.12. u 17:30"
     6     the CTA end card (DM PORUKA, bubbles stream behind; every line stays), dissolving into frame 0 (a loop)
   Ownership: #stage = the whip-pans (x + blur); #glwrap = the freeze filter on the 3D layer; scene sections = visibility.
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set (they revert on backwards seeks). */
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
  const ICON = {
    play: (s, col) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${col}" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>`,
    pause: (s, col) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${col}" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.2"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.2"/></svg>`,
    mic: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>`,
  };

  /* ================= which scene is on screen, the whip-pans ================= */
  show("#sc-cafe", c.color); hide("#sc-cafe", c.pay);
  const whip = (t, dir) => {
    // v11: the stage scales up while it slides (×1.55 at the peak) so its edge never uncovers the black page (a dark band at the side)
    tl.fromTo("#stage", { x: 0, scale: 1, filter: "blur(0px)" }, { x: -dir * 260, scale: 1.55, filter: "blur(16px)", duration: 0.13, ease: "power2.in", immediateRender: false }, t - 0.13);
    tl.fromTo("#stage", { x: dir * 260, scale: 1.55, filter: "blur(16px)" }, { x: 0, scale: 1, filter: "blur(0px)", duration: 0.2, ease: "power2.out", immediateRender: false }, t);
  };
  c.whips.forEach((t, i) => whip(t, i % 2 ? -1 : 1));

  /* ================= 0. the HOOK (v2): "Mirza snima glasovnu poruku…" — on frame 0 already; the timer races 0:00 → 4:37 ================= */
  if (c.v) gsap.set("#hook", { visibility: "hidden" });   // v14: no hook card (the joke opens the film)
  else {
    const LH = 250, digits = (id, n) => `<span class="hk-reel" id="${id}"><span class="hk-col" id="${id}c">${Array.from({ length: n }, (_, d) => `<span>${d}</span>`).join("")}</span></span>`;
    $("#hk-time").innerHTML = `${digits("hkm", 10)}<span class="hk-colon">:</span>${digits("hks1", 6)}${digits("hks2", 10)}`;
    $("#hk-bars").innerHTML = Array.from({ length: 30 }, (_, i) => `<i id="hb${i}"></i>`).join("");
    const T0 = c.rec0, T1 = c.hookLand, SECS = Z.notes[0].secs;
    const val = (t) => Math.round(SECS * Math.pow(cl01((t - T0) / (T1 - T0)), 2.2));
    const setT = (v, at) => { const m = Math.floor(v / 60), s = v % 60; tl.set("#hkmc", { y: -m * LH }, at); tl.set("#hks1c", { y: -Math.floor(s / 10) * LH }, at); tl.set("#hks2c", { y: -(s % 10) * LH }, at); };
    let last = -1;
    for (let f = Math.ceil(T0 * FPS); f / FPS <= T1 + 1 / FPS; f++) { const v = val(f / FPS); if (v !== last) { setT(v, f / FPS); last = v; } }
    // the live waveform while he records (stops when the message is sent)
    const barH = (t, i) => ({ height: 14 + 92 * Math.abs(Math.sin(t * 9.1 + i * 1.3) * Math.sin(t * 5.3 + i * 0.7 + 1)) });
    for (let i = 0; i < 30; i++) { gsap.set(`#hb${i}`, barH(0, i)); bake(`#hb${i}`, 0, T1, (t) => barH(t, i), 15); }
    for (let i = 0; i < 30; i++) tl.to(`#hb${i}`, { height: 14, duration: 0.25, ease: "power2.out" }, T1);
    tl.fromTo("#hk-dot", { opacity: 1 }, { opacity: 0.25, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor((T1 - 0.05) / 0.4) - 1), immediateRender: false }, 0.05);
    // the landing: a punch on 4:37, "snima…" → "glasovna poruka · 4:37"
    tl.fromTo("#hk-time", { scale: 1.1 }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, T1);
    tl.set("#hk-st1", { display: "none" }, T1); tl.set("#hk-st2", { display: "inline" }, T1);
    // the shop behind: blurred + dark under the hook, into focus as the card shrinks into the message card at the top
    gsap.set("#glwrap", { filter: "blur(16px) brightness(0.42)" });   // (frame 0 itself is already blurred)
    tl.fromTo("#glwrap", { filter: "blur(16px) brightness(0.42)" }, { filter: "blur(16px) brightness(0.42)", duration: c.hookOut, ease: "none", immediateRender: false }, 0);
    tl.fromTo("#glwrap", { filter: "blur(16px) brightness(0.42)" }, { filter: "blur(0px) brightness(1)", duration: 0.6, ease: "power2.out", immediateRender: false }, c.hookOut);
    tl.to("#hook", { y: Z.safe.notesY[0] + 98 - 960, scale: 0.42, opacity: 0, duration: 0.4, ease: "power3.in" }, c.hookOut);
    tl.set("#hook", { visibility: "hidden" }, c.hookOut + 0.42);
  }

  /* ================= v15: the POV line (no voice on the opening): on frame 0, white boxes, left (off the right-hand buttons) ================= */
  if (Z.povBig) {
    /* v16: the POV, BIG and centred (x 200–880: off the right-hand buttons) over the blurred shop; "4:37" huge in red; 2 s; then it
       fades, the blur clears and the story starts (the card lands at s0 + 0.35) */
    const P = Z.povBig, L = P.length - 1;
    $("#overlay").insertAdjacentHTML("beforeend", `<div id="pov" data-layout-ignore style="position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;font-family:'Plus Jakarta Sans',sans-serif;color:#fff;text-shadow:0 8px 34px rgba(0,0,0,.6)">
      <span style="font-weight:700;font-size:64px;letter-spacing:-1px;opacity:.85;margin-bottom:10px">POV:</span>
      ${P.slice(0, L).map((l) => `<span style="font-weight:800;font-size:96px;letter-spacing:-3.5px;line-height:1.04;white-space:nowrap">${esc(l)}</span>`).join("")}
      <span id="pov47" style="display:inline-block;font-weight:800;font-size:230px;letter-spacing:-8px;line-height:1;margin-top:8px;color:#FF5A3C;font-feature-settings:'tnum'">${esc(P[L])}</span></div>`);
    gsap.set("#glwrap", { filter: "blur(18px) brightness(0.5)" });
    tl.fromTo("#glwrap", { filter: "blur(18px) brightness(0.5)" }, { filter: "blur(18px) brightness(0.5)", duration: c.s0 - 0.25, ease: "none", immediateRender: false }, 0);
    tl.fromTo("#glwrap", { filter: "blur(18px) brightness(0.5)" }, { filter: "blur(0px) brightness(1)", duration: 0.5, ease: "power2.out", immediateRender: false }, c.s0 - 0.25);
    tl.fromTo("#pov", { scale: 1 }, { scale: 1.04, duration: c.s0, ease: "none", immediateRender: false }, 0);
    tl.fromTo("#pov47", { scale: 1 }, { scale: 1.08, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, 0.55);
    tl.to("#pov", { opacity: 0, y: -40, duration: 0.3, ease: "power2.in" }, c.s0 - 0.3);
    tl.set("#pov", { visibility: "hidden" }, c.s0 + 0.02);
    // the loop: the end card dissolves back into this frame
    const LD = c.filmEnd - 0.05 - c.loop0;
    tl.set("#pov", { visibility: "visible", y: 0, scale: 1, opacity: 0 }, c.loop0);
    tl.to("#pov", { opacity: 1, duration: LD, ease: "power1.inOut" }, c.loop0);
    tl.fromTo("#glwrap", { filter: "blur(0px) brightness(1)" }, { filter: "blur(18px) brightness(0.5)", duration: LD, ease: "power1.inOut", immediateRender: false }, c.loop0);
  } else if (Z.pov) {
    $("#overlay").insertAdjacentHTML("beforeend", `<div id="pov" data-layout-ignore style="position:absolute;left:84px;top:1330px;display:flex;flex-direction:column;align-items:flex-start;gap:10px;pointer-events:none">${Z.pov.map((l, i) => `<span id="pov${i}" style="background:#fff;color:#111;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:56px;letter-spacing:-1.4px;line-height:1.15;padding:8px 24px 12px;border-radius:18px;white-space:nowrap;box-shadow:0 10px 30px rgba(0,0,0,.28)">${esc(l)}</span>`).join("")}</div>`);
    const out = c.msg0 + 1.0;
    tl.to("#pov", { opacity: 0, y: 30, duration: 0.3, ease: "power2.in" }, out);
    tl.set("#pov", { visibility: "hidden" }, out + 0.32);
    tl.set("#pov", { visibility: "visible", y: 0, opacity: 0 }, c.loop0);   // the loop: back on frame 0
    tl.to("#pov", { opacity: 1, duration: c.filmEnd - 0.05 - c.loop0, ease: "power1.inOut" }, c.loop0);
  }

  /* ================= 1–2. the voice-message cards ================= */
  {
    const N = Z.notes, NB = 33;   // v4: the cards keep 120 px from the screen edges (TikTok)
    const reel = (id, n) => `<span class="vreel"><span class="vcol" id="${id}">${Array.from({ length: n }, (_, d) => `<span>${d}</span>`).join("")}</span></span>`;
    const bars = (seed, played) => Array.from({ length: NB }, (_, i) => { const h = 14 + 46 * Math.abs(Math.sin(i * 0.83 + seed) * Math.cos(i * 0.31 + seed * 2)); return `<i style="height:${h.toFixed(0)}px"></i>`; }).join("");
    $("#notes").innerHTML = N.map((n, k) => `<div class="vn${k ? " small" : ""}" id="vn${k}">
        <div class="vav">${esc(n.who[0])}<span class="vmic">${ICON.mic(26)}</span></div>
        <div class="vb"><div class="vh"><b>${esc(n.who)}</b><span>sada</span></div>
          <div class="vrow"><div class="vpl" id="vpl${k}">${ICON.play(46, "#fff")}</div>
            <div class="vwave" id="vw${k}"><div class="vbars">${bars(k * 2.1 + 1)}</div>${k ? "" : `<div class="vplayed" id="vplayed"><div class="vbars on">${bars(1)}</div></div><div class="vdot" id="vdot"></div>`}</div>
            <div class="vtm">${k ? esc(n.len) : `<span class="vcur">${reel("vrm", 5)}:${reel("vrs1", 6)}${reel("vrs2", 10)}</span><span class="vlen"> / ${esc(n.len)}</span>`}</div></div></div></div>`).join("");
    const Y = Z.safe.notesY, ins = [c.hookOut + 0.2, c.ting2, c.ting3];
    N.forEach((_, k) => {
      gsap.set(`#vn${k}`, { y: Y[k] - 60, opacity: 0, scale: 0.94, transformOrigin: "50% 0%" });
      if (k === 0 && c.v) {   // v14: the message LANDS on the opening close-up: it drops in, then "4:37" punches
        tl.fromTo("#vn0", { y: Y[0] - 70, scale: 0.92 }, { y: Y[0], scale: 1, duration: 0.42, ease: "back.out(1.7)", immediateRender: false }, c.msgIn);
        tl.fromTo("#vn0", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c.msgIn);
        const vl = document.querySelector("#vn0 .vlen"); vl.style.display = "inline-block"; vl.style.transformOrigin = "0% 60%";
        tl.fromTo(vl, { scale: 1, color: "rgba(20,24,28,.7)" }, { scale: 1.45, color: "#F0502E", duration: 0.16, ease: "power2.out", immediateRender: false }, c.msgIn + 0.35);
        tl.to(vl, { scale: 1, color: "rgba(20,24,28,.7)", duration: 0.4, ease: "power2.inOut" }, c.msgIn + 0.9);
      } else if (k === 0) {   // v2: the hook card shrinks INTO this one (no drop-in: it is already the same message)
        gsap.set("#vn0", { y: Y[0] });
        tl.fromTo("#vn0", { scale: 1.06 }, { scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, ins[0]);
        tl.fromTo("#vn0", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, ins[0]);
      } else {
        tl.fromTo(`#vn${k}`, { y: Y[k] - 60, scale: 0.94 }, { y: Y[k], scale: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, ins[k]);
        tl.fromTo(`#vn${k}`, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, ins[k]);
      }
      // the turn: the whole stack is swiped up off the frame as the grey comes in
      tl.to(`#vn${k}`, { y: Y[k] - 900, duration: 0.24, ease: "power2.in" }, c.freeze - 0.02 + (2 - k) * 0.03);
      tl.set(`#vn${k}`, { opacity: 0 }, c.freeze + 0.3);
    });
    // he taps play: a touch on the play button, the icon turns to pause; the timer counts the seconds, the dot barely moves
    const touch = document.createElement("div"); touch.className = "touch big"; $("#notes").append(touch);
    const pb = { x: 120 + 30 + 112 + 26 + 37, y: Y[0] + 132 };
    tl.set(touch, { x: pb.x, y: pb.y }, c.play - 0.22);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power2.out", immediateRender: false }, c.play - 0.22);
    tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, c.play);
    tl.to(touch, { opacity: 0, duration: 0.1, ease: "power1.in" }, c.play + 0.1);
    tl.to("#vpl0", { scale: 0.9, duration: 0.08, yoyo: true, repeat: 1 }, c.play);
    $("#vpl0").insertAdjacentHTML("beforeend", `<span class="vpause" id="vpause">${ICON.pause(46, "#fff")}</span>`);
    gsap.set("#vpause", { opacity: 0 });
    tl.set("#vpause", { opacity: 1 }, c.play + 0.02); tl.set("#vpl0 > svg", { opacity: 0 }, c.play + 0.02);
    // v9 (user: "the sun rises and sets, and back at the message only 4 seconds have gone by"): the timer = THE message clock
    // (config Z.msgSecs): real time for the first second, then it RACES (fast-forward) to 4:31 at the freeze, in step with the day
    const secs = N[0].secs, wv = 396, VL = 56;   // the wave's width (CSS), the reel's line height
    const prog = (t) => cl01(Z.msgSecs(t, c) / secs);
    bake("#vplayed", c.msg0, c.freeze, (t) => ({ width: Math.max(0, prog(t) * wv) }), 30);
    bake("#vdot", c.msg0, c.freeze, (t) => ({ x: prog(t) * wv }), 30);
    { let last = -1;
      for (let f = Math.ceil(c.msg0 * FPS); f / FPS <= c.freeze; f++) {
        const t = f / FPS, v = Math.floor(Z.msgSecs(t, c)); if (v === last) continue; last = v;
        const m = Math.floor(v / 60), s1 = Math.floor((v % 60) / 10), s2 = v % 10;
        tl.set("#vrm", { y: -m * VL }, t); tl.set("#vrs1", { y: -s1 * VL }, t); tl.set("#vrs2", { y: -s2 * VL }, t);
      } }
    // the fast-forward reads on the card too: the waveform's bars shimmer (the audio rushes) and the card gives a little kick at ff0
    tl.fromTo("#vn0", { scale: 1 }, { scale: 1.035, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, c.ff0);
  }

  /* ================= 2b. z z z: rising while they sleep (until the freeze) =================
     v10 (user: "add the sleeping effect to the barber too — only the client has it"): two emitters — Kenan's (over his head, he
     falls asleep first) and the client's (a beat later); both drift up and to the LEFT (away from the right-hand UI buttons) */
  {
    const EM = [{ at: Z.safe.zzzK, t0: c.zzz - 0.35, n: 4, dx: -55 }, { at: Z.safe.zzz, t0: c.zzz + 0.15, n: 3, dx: -50 }];
    let html = "", k = 0; EM.forEach((e) => { e.k0 = k; for (let i = 0; i < e.n; i++) html += `<span class="zz" id="zz${k++}">z</span>`; });
    $("#zzz").innerHTML = html;
    EM.forEach((e) => {
      const [fx, fy] = e.at;
      for (let i = 0; i < e.n; i++) {
        const id = `#zz${e.k0 + i}`, t0 = e.t0 + i * 0.34; if (t0 > c.freeze - 0.1) { gsap.set(id, { opacity: 0 }); continue; }
        const sz = 0.62 + 0.2 * (i % 3);
        gsap.set(id, { x: fx, y: fy, opacity: 0, scale: sz * 0.6 });
        bake(id, t0, Math.min(t0 + 1.4, c.freeze), (t) => { const u = (t - t0) / 1.4; return { x: fx + e.dx * u + 12 * Math.sin(u * 6 + i), y: fy - 160 * u, opacity: Math.min(1, u * 5) * (1 - Math.max(0, (u - 0.7) / 0.3)), scale: sz * (0.6 + 0.5 * u), rotation: -12 + 18 * u }; }, 30);
      }
    });
    tl.fromTo("#zzz", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "power1.out", immediateRender: false }, c.freeze);   // v11: fade (was a 1-frame cut)
  }

  /* ================= v14.2: the COLD OPEN — the card at 4:11 over the two sleepers, z z z; then the REWIND (the timer runs back to
     0:00, a ◀◀, tape lines) into the story's start ================= */
  if (Z.variant === "14.2") {
    const P0 = 251, secs = Z.notes[0].secs, wv = 396;
    const el = document.querySelector("#vn0").cloneNode(true); el.id = "vnP";
    el.querySelectorAll("[id]").forEach((n) => (n.id = n.id + "P"));
    document.querySelector("#notes").append(el);
    gsap.set(el, { y: Z.safe.notesY[0], opacity: 1, scale: 1, x: 0 });
    gsap.set("#vpauseP", { opacity: 1 }); gsap.set("#vpl0P > svg", { opacity: 0 });
    const setClock = (v, at) => { const m = Math.floor(v / 60), s1 = Math.floor((v % 60) / 10), s2 = v % 10;
      if (at == null) { gsap.set("#vrmP", { y: -m * 56 }); gsap.set("#vrs1P", { y: -s1 * 56 }); gsap.set("#vrs2P", { y: -s2 * 56 }); return; }
      tl.set("#vrmP", { y: -m * 56 }, at); tl.set("#vrs1P", { y: -s1 * 56 }, at); tl.set("#vrs2P", { y: -s2 * 56 }, at); };
    // the hold: 4:08 → 4:11 (time crawls while they sleep)
    const hold = (t) => Math.round(P0 - 3 + 3 * cl01(t / c.rw0));
    setClock(hold(0)); gsap.set("#vplayedP", { width: hold(0) / secs * wv }); gsap.set("#vdotP", { x: hold(0) / secs * wv });   // (frame 0 itself)
    bake("#vplayedP", 0, c.rw0, (t) => ({ width: hold(t) / secs * wv }), 15); bake("#vdotP", 0, c.rw0, (t) => ({ x: hold(t) / secs * wv }), 15);
    { let last = hold(0); for (let f = 1; f / FPS <= c.rw0; f++) { const v = hold(f / FPS); if (v !== last) { setClock(v, f / FPS); last = v; } } }
    // the rewind: everything runs back to 0:00
    const RW = c.s0 - c.rw0, back = (t) => { const u = cl01((t - c.rw0) / RW), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); return Math.round(P0 * (1 - e)); };
    bake("#vplayedP", c.rw0, c.s0, (t) => ({ width: back(t) / secs * wv }), 30); bake("#vdotP", c.rw0, c.s0, (t) => ({ x: back(t) / secs * wv }), 30);
    { let last = -1; for (let f = Math.ceil(c.rw0 * FPS); f / FPS <= c.s0; f++) { const v = back(f / FPS); if (v !== last) { setClock(v, f / FPS); last = v; } } }
    tl.to(el, { opacity: 0, y: Z.safe.notesY[0] - 40, duration: 0.12, ease: "power1.in" }, c.s0 - 0.12);
    tl.set(el, { visibility: "hidden" }, c.s0);
    // z z z over both of them during the hold (same emitters as the real doze)
    const EM = [{ at: Z.safe.zzzK, n: 3, dx: -55, t0: 0.0 }, { at: Z.safe.zzz, n: 3, dx: -50, t0: 0.3 }];
    let h = "", k = 0; EM.forEach((e) => { e.k0 = k; for (let i = 0; i < e.n; i++) h += `<span class="zz" id="zzP${k++}">z</span>`; });
    document.querySelector("#zzz").insertAdjacentHTML("beforeend", h);
    EM.forEach((e) => { const [fx, fy] = e.at; for (let i = 0; i < e.n; i++) {
      const id = `#zzP${e.k0 + i}`, t0 = e.t0 + i * 0.42 - 0.5, sz = 0.62 + 0.2 * (i % 3), t1 = Math.min(t0 + 1.4, c.rw0);
      const zf = (t) => { const u = (t - t0) / 1.4; return { x: fx + e.dx * u + 12 * Math.sin(u * 6 + i), y: fy - 160 * u, opacity: Math.min(1, u * 5) * (1 - Math.max(0, (u - 0.7) / 0.3)), scale: sz * (0.6 + 0.5 * u), rotation: -12 + 18 * u }; };
      gsap.set(id, zf(Math.max(0, t0))); bake(id, Math.max(0, t0), t1, zf, 30); tl.to(id, { opacity: 0, duration: 0.1 }, c.rw0);
    } });
    // the rewind look: a big ◀◀, tape lines, the picture a little smeared
    document.querySelector("#overlay").insertAdjacentHTML("beforeend", `<div id="rwfx" data-layout-ignore style="position:absolute;inset:0;pointer-events:none;opacity:0;
      background:repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 2px,rgba(0,0,0,0) 2px 7px)"><div id="rwic" style="position:absolute;left:50%;top:50%;width:300px;height:190px;margin:-95px 0 0 -150px;border-radius:44px;background:rgba(10,12,16,.55);display:flex;align-items:center;justify-content:center">
      <svg width="190" height="110" viewBox="0 0 38 22" aria-hidden="true"><path d="M18 1v20L1 11zM37 1v20L20 11z" fill="#fff"/></svg></div></div>`);
    tl.fromTo("#rwfx", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c.rw0);
    tl.fromTo("#rwic", { scale: 0.7 }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, c.rw0);
    tl.to("#rwfx", { opacity: 0, duration: 0.12, ease: "power1.in" }, c.s0 - 0.1);
    tl.fromTo("#glwrap", { filter: "contrast(1) saturate(1) blur(0px)" }, { filter: "contrast(1.18) saturate(1.35) blur(1.5px)", duration: 0.1, ease: "none", immediateRender: false }, c.rw0);
    tl.to("#glwrap", { filter: "contrast(1) saturate(1) blur(0px)", duration: 0.12, ease: "none" }, c.s0 - 0.1);
    // the loop: the end card dissolves back into this frame (the card at 4:08 over the sleepers)
    const LD = c.filmEnd - 0.05 - c.loop0;
    tl.set(el, { visibility: "visible", y: Z.safe.notesY[0], opacity: 0 }, c.loop0);
    tl.to(el, { opacity: 1, duration: LD, ease: "power1.inOut" }, c.loop0);
    tl.set("#vplayedP", { width: (P0 - 3) / secs * wv }, c.loop0); tl.set("#vdotP", { x: (P0 - 3) / secs * wv }, c.loop0);
    { const v = P0 - 3, m = Math.floor(v / 60); tl.set("#vrmP", { y: -m * 56 }, c.loop0); tl.set("#vrs1P", { y: -Math.floor((v % 60) / 10) * 56 }, c.loop0); tl.set("#vrs2P", { y: -(v % 10) * 56 }, c.loop0); }
  }

  /* ================= 3. the freeze: grey + darker; the headline, the logo, "Chairo" ================= */
  {
    const LIVE = "grayscale(0) brightness(1) contrast(1)", GREY = "grayscale(1) brightness(0.5) contrast(1.05)", GREY2 = "grayscale(1) brightness(0.3) contrast(1.05)";
    tl.fromTo("#glwrap", { filter: LIVE }, { filter: GREY, duration: 0.2, ease: "power2.out", immediateRender: false }, c.freeze);
    // v20 (user: "show everything at once, the fade-ins make the scene too long"): Z.turnAtOnce = no fades in the turn —
    // the whole headline on v02's first word, the whole brand block (logo, Chairo, Besplatno) on "Pređi", the darkening as a cut
    const AT_ONCE = !!Z.turnAtOnce;
    if (AT_ONCE) tl.fromTo("#glwrap", { filter: GREY }, { filter: GREY2, duration: 0.7, ease: "power2.out", immediateRender: false }, c.brandIn);
    else tl.fromTo("#glwrap", { filter: GREY }, { filter: GREY2, duration: 0.5, ease: "power2.inOut", immediateRender: false }, c.brandIn);
    tl.set("#glwrap", { filter: "grayscale(0) brightness(0.72) contrast(1) blur(18px)" }, c.color);   // v8: depth of field behind the centred phone
    tl.set("#glwrap", { filter: LIVE }, c.pay);
    $("#hl0").textContent = Z.headline[0]; $("#hl1").textContent = Z.headline[1] || "";
    if (!AT_ONCE) {
      tl.fromTo("#hl0", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.cap1);
      tl.fromTo("#hl1", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.cap2);
    }
    $("#mb-logo").innerHTML = $("#e-logo").innerHTML;
    $("#mb-word").textContent = Z.endCard.word;
    if (AT_ONCE) {
      // v21 (user: "everything at the same time — a slow animation is fine, but not sentence, then logo, then the rest"):
      // headline + logo + Chairo + Besplatno rise in TOGETHER, one shared slow move (c.brandIn = c.cap1 in config)
      gsap.set("#mb-logo", { opacity: 0 });
      tl.fromTo(["#hl0", "#hl1", "#mb-logo", "#mb-word", "#mb-sub"], { opacity: 0, y: 34, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out", immediateRender: false }, c.brandIn);
    } else {
      drawLogo($("#mb-logo"), c.brandIn + 0.1, Z.endCard);
      tl.fromTo("#mb-word", { opacity: 0, y: 26, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.6)", immediateRender: false }, c.wordIn);
    }
    // v9: what Chairo IS ("automatsko zakazivanje"), on the word, a white stripe passes over it
    $("#mb-sub").textContent = Z.brandSub || "";
    if (+Z.variant >= 15) Object.assign($("#mb-sub").style, { background: "#F2C94C", color: "#141414", padding: "12px 34px 16px", borderRadius: "44px", fontWeight: "800", fontSize: "60px", boxShadow: "0 12px 34px rgba(0,0,0,.35)" });   // v15: FREE, in the middle
    if (Z.brandSub && !AT_ONCE) tl.fromTo("#mb-sub", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, c.subIn);
    if (Z.brandSub && !AT_ONCE) stripe("#mb-sub", c.subIn + 0.3, 0.5, { w: 120 });
    tl.to(["#hline", "#turnbrand"], { y: -120, opacity: 0, duration: 0.2, ease: "power2.in" }, c.color - 0.24);
  }

  /* ================= 4. the client's phone: the Chairo APP =================
     Kod koga ćeš? (1/3) → Kenan → Nastavi → the service (2/3, Fade + brada) → Nastavi → dan + vrijeme (3/3): the day drum rolls to
     "Pet 4.", the time drum scrolls through the FREE times (the app shows only free ones: "samo slobodna vremena"), then back to
     17:30 → Zakaži · 20 KM → Zakazano (the real screens: dizajn.html via kako-radi, lib/dzapp.js) */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  {
    const A = Z.app, DZA = window.DZA;
    const ph = IPhone.create($("#ph7"), { id: "pa", time: A.clock, battery: 72 });
    // v6 (#4): the chat first (a generic messenger): Mirza's own 4:37 (sent) and Kenan's reply, a 0:02 voice note
    const cbars = (n, seed) => Array.from({ length: n }, (_, i) => `<i style="height:${(8 + 28 * Math.abs(Math.sin(i * 0.83 + seed) * Math.cos(i * 0.31 + seed * 2))).toFixed(0)}px"></i>`).join("");
    const PLAY = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>`;
    const SH = Z.shop || { name: "Kenan Barber", code: null }, LINK = SH.code ? `chairo.app/book/${SH.code}` : "chairo.app";
    const CHAT = `<div class="ch"><div class="ch-top"><span class="ch-back">‹</span><div class="ch-av">${esc(SH.name[0])}</div><div class="ch-nm"><b>${esc(SH.name)}</b><small>na mreži</small></div></div>`
      + `<div class="ch-body"><div class="ch-day">Danas</div>`
      + `<div class="ch-vn out"><span class="ch-pl">${PLAY}</span><span class="ch-bars">${cbars(22, 1)}</span><span class="ch-len">4:37</span><span class="ch-t">09:12 ✓✓</span></div>`
      + `<div class="ch-vn in" id="ch-in"><span class="ch-pl">${PLAY}</span><span class="ch-bars"><span class="ch-b0">${cbars(14, 3)}</span><span class="ch-prog" id="ch-prog"><span class="ch-b0">${cbars(14, 3)}</span></span></span><span class="ch-len">0:02</span><span class="ch-t">17:52</span></div>`
      + `<div class="ch-link" id="ch-link"><div class="ch-lk-img"><svg width="44" height="40" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="52" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$("#e-logo").innerHTML}</svg></div><div class="ch-lk-t"><b>Zakaži termin</b><span>${esc(LINK)}</span></div></div>`
      + `</div><div class="ch-bar"><span>Poruka…</span></div></div>`;
    ph.content.innerHTML = `<div class="lay" id="L-chat">${CHAT}</div><div class="lay" id="L-fr">${DZA.frizer}</div><div class="lay" id="L-us">${DZA.usluga}</div><div class="lay" id="L-vr">${DZA.vrijeme}</div><div class="lay" id="L-zak">${DZA.zakazano}</div>`;
    const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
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
    const push = (from, to, t) => {
      show(to, t);
      move(to, { x: 390 }, { x: 0 }, t, 0.3, "power3.out");
      move(from, { x: 0 }, { x: -110 }, t, 0.3, "power3.out");
      hide(from, t + 0.32);
      $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
    };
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
      const pose = (d) => { const ad = Math.abs(d); return { y: iT(d) - TOPS[3], rotationX: clamp(-16 * d, -50, 50), scaleY: iA([1, 0.94, 0.84, 0.74, 0.7], ad) * (ad < 1 ? lerp(1, 0.82, ad) : 0.82), scaleX: ad < 1 ? lerp(1, 0.82, ad) : 0.82, opacity: iA([1, 0.4, 0.1, 0, 0], ad), transformPerspective: 700 }; };   // v8: no squashed ghost rows
      const subs = rows.map((r) => r.querySelector(".dsub"));
      const set = (p) => rows.forEach((r, i) => { gsap.set(r, pose(i - p)); if (subs[i]) gsap.set(subs[i], { opacity: Math.max(0, 1 - 2 * Math.abs(i - p)) * 0.7 }); });
      const roll = (p0, p1, t0, d, ez) => {
        const e = gsap.parseEase(ez || "power3.inOut"), Pq = (t) => lerp(p0, p1, e(clamp((t - t0) / d, 0, 1)));
        rows.forEach((r, i) => bake(r, t0, t0 + d, (t) => pose(i - Pq(t))));
      };
      return { set, roll };
    }
    // the chat is up as the phone rises; Kenan's 0:02 drops in and plays (its progress fills), then Mirza opens Chairo
    show("#L-chat", c.color);
    if (+Z.variant >= 16) gsap.set("#ch-in", { display: "none" });   // v16: no voice reply — he just sends the link
    gsap.set("#ch-in", { opacity: 0, y: 30, scale: 0.9, transformOrigin: "0% 100%" });
    tl.fromTo("#ch-in", { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.6)", immediateRender: false }, c.reply - 0.25);
    tl.fromTo("#ch-prog", { width: 0 }, { width: 140, duration: c.replyEnd - c.reply, ease: "none", immediateRender: false }, c.reply);
    gsap.set("#ch-link", { opacity: 0, y: 24 });
    tl.fromTo("#ch-link", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.replyEnd - 0.45);
    { const lk = P("#ch-link"); tap(lk, c.toApp - 0.04); tl.to("#ch-link", { scale: 0.96, duration: 0.08, yoyo: true, repeat: 1 }, c.toApp - 0.04); }
    push("#L-chat", "#L-fr", c.toApp);   // v8: a clean slide (the v7 cross-fade showed the chat through the app)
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
      // "vidi koji su termini slobodni": the time drum scrolls through every FREE time of that day (a stripe over the band),
      // then he picks 17:30 ("izabere vrijeme")
      const last = A.times.length - 1;
      TD.roll(0, last, c.free, c.scan, "sine.inOut"); swipe({ x: 146, y: pTband.y + 60 }, c.free, 120, c.scan);
      stripe("#dz-tband", c.free + 0.1, c.scan, { w: 120 });
      TD.roll(last, A.pickTime, c.aTime, c.roll); swipe({ x: 146, y: pTband.y - 20 }, c.aTime, -70, c.roll);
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
    const SP = Z.safe.phone, SI = Z.safe.phoneIn;
    const PX = Z.safe.phoneX || 0;
    // v8 (user: "the phone isn't in the centre"): centred, level (no yaw), a gentle float only; the shop behind it blurred + dimmed
    move("#rig7", { x: PX, y: SI.rig7[0], rotationX: 22, rotationY: 0, scale: SI.rig7[1] }, { x: PX, y: SP.y[0], rotationX: 2, rotationY: 0, scale: SP.scale[0] }, c.color, 0.62, "power3.out");
    move("#rig7", { x: PX, y: SP.y[0], rotationX: 2, rotationY: 0, scale: SP.scale[0] }, { x: PX, y: SP.y[1], rotationX: 0.5, rotationY: 0, scale: SP.scale[1] }, c.color + 0.62, c.pay - c.color - 0.62, "sine.inOut");
  }

  /* ================= v6 (#5): the STOPWATCH over the client's phone — it runs from opening Chairo to "Zakazano": 0:09 (vs his 4:37) ===== */
  {
    const LH = 124;   // v9: the big stopwatch
    $("#sw").innerHTML = `<svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 2.8h4M18.3 6.2l1.4-1.4"/></svg><span class="sw-t">0:0<span class="sw-reel"><span class="sw-col" id="swcol">${Array.from({ length: 10 }, (_, d) => `<span>${d}</span>`).join("")}</span></span></span><span class="sw-ok" id="swok">✓</span>`;
    gsap.set("#sw", { top: Z.safe.swY, x: Z.safe.phoneX || 0, opacity: 0, y: -20 });
    tl.fromTo("#sw", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.sw0 - 0.15);
    for (let d = 1; d <= 9; d++) tl.set("#swcol", { y: -d * LH }, c.sw0 + (c.sw1 - c.sw0) * d / 9);
    gsap.set("#swok", { opacity: 0, scale: 0.4 });
    tl.fromTo("#swok", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, c.sw1);
    tl.fromTo("#sw", { scale: 1.12 }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: false }, c.sw1);
    tl.to("#sw", { opacity: 0, y: -20, duration: 0.2, ease: "power2.in" }, c.pay - 0.2);
    if (Number.isFinite(c.cmp)) {
      /* v16: "Devet sekundi, umjesto četiri minute": the stopwatch slides right, the old 4:37 voice note comes in on the left and is
         struck through (left → right: 4:37 → 0:09) */
      $("#overlay").insertAdjacentHTML("beforeend", `<div id="cmp" data-layout-ignore style="position:absolute;left:50%;width:420px;margin-left:-210px;height:150px;border-radius:75px;background:#F2F4F7;box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;gap:20px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:92px;letter-spacing:-3px;color:#14181C;font-feature-settings:'tnum'">
        <span style="width:84px;height:84px;border-radius:50%;background:#F0502E;display:flex;align-items:center;justify-content:center;flex:none">${ICON.mic(46)}</span>
        <span style="position:relative;display:inline-block">4:37<i id="cmpS" style="position:absolute;left:-8px;right:-8px;top:50%;height:11px;margin-top:-2px;border-radius:6px;background:#F0502E;transform-origin:0 50%;display:block"></i></span></div>
        <div id="cmpA" data-layout-ignore style="position:absolute;left:50%;width:70px;margin-left:-35px;height:70px;display:flex;align-items:center;justify-content:center"><svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>`);
      const Y = Z.safe.swY;
      gsap.set("#cmp", { top: Y, x: -232, scale: 0.8, opacity: 0 }); gsap.set("#cmpS", { scaleX: 0 }); gsap.set("#cmpA", { top: Y + 40, x: 0, opacity: 0 });
      tl.to("#sw", { x: 232, scale: 0.8, duration: 0.4, ease: "power3.inOut" }, c.cmp - 0.05);
      tl.fromTo("#cmp", { opacity: 0, x: -300 }, { opacity: 1, x: -232, duration: 0.4, ease: "power3.out", immediateRender: false }, c.cmp);
      tl.fromTo("#cmpA", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, c.cmp + 0.2);
      tl.fromTo("#cmpS", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.inOut", immediateRender: false }, c.strike);
      tl.fromTo("#sw", { scale: 0.8 }, { scale: 0.9, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, c.strike + 0.35);
      tl.to(["#cmp", "#cmpA"], { opacity: 0, y: -20, duration: 0.2, ease: "power2.in" }, c.pay - 0.2);
    }
  }

  /* ================= 5. the payoff (v3: the BENEFITS): he cuts in peace while three bookings land SILENTLY — the real Chairo push
     "Novi termin · <client>: <service>, <day d.m.> u <H:MM>" (send-push/copy.ts), stacking one below the other; every one stays ================= */
  {
    const LOGO = `<svg width="62" height="56" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="52" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$("#e-logo").innerHTML}</svg>`;
    $("#rpb").outerHTML = Z.pushes.map(([ti, bo], i) => `<div class="msgb" id="rpb${i}" data-layout-ignore><div class="mi">${LOGO}</div><div class="mt"><div class="mh"><b>${esc(ti)}</b><span>sada</span></div><div class="mm">${esc(bo)}</div></div></div>`).join("");
    const Y0 = Z.safe.pushY, STEP = 148;   // v8: the 3rd one ends at 648 (above the apps' button column)
    c.pushes.forEach((t, i) => {
      const y = Y0 + i * STEP, el = `#rpb${i}`;
      gsap.set(el, { y: y - 40, opacity: 0 });
      tl.fromTo(el, { y: y - 40, scale: 0.96 }, { y, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, t);
      tl.set(el, { opacity: 0 }, c.endIn + 0.3);   // v7: gone under the end card (the loop dissolve must show frame 0 only)
    });
  }

  /* ================= 6. the CTA end card (every line stays) + DM bubbles streaming behind ================= */
  {
    const E = Z.endCard;
    show("#sc-end", c.endIn);
    // v11: the end card DISSOLVES in over the shop (was a hard cut to an empty black frame before the logo began drawing)
    tl.fromTo("#sc-end", { opacity: 0 }, { opacity: 1, duration: 0.28, ease: "power1.out", immediateRender: false }, c.endIn);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1];
    $("#e-url").textContent = Z.shop && Z.shop.code ? `chairo.app/book/${Z.shop.code}` : E.url;   // v7 (#7)
    drawLogo($("#e-logo"), c.logoDraw, E);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.ctaL0, 0.4, 24);
    $("#dm .cam").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>`;
    $("#dm .go").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    $("#dm-ph").textContent = E.dmPlaceholder;
    $("#dm-tx").innerHTML = [...E.dmWord].map((ch, i) => `<span id="dk${i}" style="display:none">${ch}</span>`).join("");
    gsap.set("#dm", { width: Z.safe.dmW, left: 540 - Z.safe.dmW / 2 });
    tl.fromTo("#dm", { opacity: 0, y: 50, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "steps(1)", yoyo: true, repeat: 3, immediateRender: false }, c.pill + 0.2);
    tl.set("#dm-ph", { opacity: 0 }, c.keys[0]);
    c.keys.forEach((t, i) => { tl.set(`#dk${i}`, { display: "inline-block" }, t); tl.fromTo(`#dk${i}`, { y: 10 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.set("#dm-car", { opacity: 1 }, c.keys[0]);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "steps(1)", yoyo: true, repeat: 5, immediateRender: false }, c.send);
    tl.fromTo("#dm .go", { scale: 1 }, { scale: 1.12, duration: 0.32, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, c.send);
    fadeIn("#e-l1", c.ctaL1, 0.45, 24);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
    // v6 (#7) the comment hook (every line stays)
    $("#e-ask0").textContent = E.ask[0]; $("#e-ask1").textContent = E.ask[1];
    if (!E.ask[0]) gsap.set(["#e-ask0", "#e-ask1"], { display: "none" });   // v14: no comment question
    { const ak = Math.min(c.endUrl + 0.15, c.ctaL1 + 0.35); fadeIn("#e-ask0", ak, 0.45, 20); fadeIn("#e-ask1", ak + 0.15, 0.45, 20); }   // v11: earlier (≥ 2 s on screen)
    tl.fromTo("#sc-end", { opacity: 1 }, { opacity: 0, duration: c.filmEnd - 0.05 - c.loop0, ease: "power1.inOut", immediateRender: false }, c.loop0);
  }
  {
    const NAMES = ["salon.ena", "Brko Barber", "Studio Amar", "barber_mirza", "kenan.cuts", "fade.house", "Kod Sende", "frizer.edo", "Beauty Ajla", "Damir Barber", "salon_hana", "barbershop.tz", "Salon Lana", "mirza.fade", "adnan_cuts", "Salon Nera"];
    const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
    const LANES = [{ x: 124, op: 0.75, off: 0 }, { x: 670, op: 0.75, off: 0.45 }, { x: 330, op: 0.1, off: 0.2 }, { x: 540, op: 0.1, off: 0.7 }];   // v8: ≥ 120 px from the edges
    const RISE = 4.2, Y0 = 1980, Y1 = -180, GAP = 0.9, start = c.ctaL0 - 0.3, end = c.filmEnd;
    let k = 0, h = "";
    const plan = [];
    for (let n = 0; n < 12; n++) for (const L of LANES) { const t0 = start + L.off + n * GAP; if (t0 < end - 0.3) plan.push([t0, L, k++]); }
    plan.forEach(([, , i]) => { const nm = NAMES[i % NAMES.length]; h += `<div class="dmb" id="dmb${i}"><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0].toUpperCase()}</span><div><div class="n">${nm}</div><span class="w">${esc(Z.endCard.streamWord || Z.endCard.dmWord)}</span></div></div>`; });
    $("#stream").innerHTML = h;
    const band = (y) => { const a = 340, b = 1530, e = 70;   // v9: the bubbles also stay off the comment question (y 1392–1490)
      return y < a - e || y > b + e ? 1 : y < a ? (a - y) / e : y > b ? (y - b) / e : 0; };
    plan.forEach(([t0, L, i]) => {
      const el = `#dmb${i}`, x = L.x + (hash(i + 3) * 2 - 1) * 6;
      gsap.set(el, { x, y: Y0, opacity: 0 });
      bake(el, t0, Math.min(t0 + RISE, TOTAL), (t) => { const u = (t - t0) / RISE, y = lerp(Y0, Y1, u); return { y, opacity: L.op * cl01((t - t0) / 0.3) * band(y + 30) }; }, 30);
    });
  }
  {
    const pts = [[170, 300], [900, 280], [150, 760], [920, 600], [210, 1480], [860, 1500], [540, 240], [330, 1660], [740, 1680], [140, 1150], [930, 1180], [720, 330]];   // v8: inside the padding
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


  /* ================= v7 (#2): the client's payback — HIS phone gets a long voice message: "Mama · 6:12" ================= */
  if (c.mama < TOTAL) {
    $("#overlay").insertAdjacentHTML("beforeend", `<div class="vn small" id="vnmama" data-layout-ignore><div class="vav" style="background:linear-gradient(180deg,#E9B08A,#C4775A)">M</div><div class="vb"><div class="vh"><b>Mama</b><span>sada</span></div><div class="vrow"><div class="vpl">${ICON.play(36, "#fff")}</div><div class="vwave"><div class="vbars">${Array.from({ length: 33 }, (_, i) => `<i style="height:${(14 + 40 * Math.abs(Math.sin(i * 0.9 + 4) * Math.cos(i * 0.35 + 1))).toFixed(0)}px"></i>`).join("")}</div></div><div class="vtm">6:12</div></div></div></div>`);
    const y = Z.safe.mamaY;
    gsap.set("#vnmama", { y: y - 50, opacity: 0, scale: 0.94 });
    tl.fromTo("#vnmama", { y: y - 50, scale: 0.94 }, { y, scale: 1, duration: 0.4, ease: "back.out(1.5)", immediateRender: false }, c.mama);
    tl.fromTo("#vnmama", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c.mama);
    tl.to("#vnmama", { x: -1100, duration: 0.3, ease: "power2.in" }, c.mamaOut - 0.3);   // swiped away
    tl.set("#vnmama", { opacity: 0 }, c.mamaOut + 0.02);
  }

  /* ================= v7 (#6): a SEAMLESS LOOP — the last 0.35 s dissolve into frame 0 exactly: the blurred shop + the
     "snima glasovnu poruku…" card at 0:00 (lib/shop3d.js already renders the 3D at t = 0 from c.loop0) ================= */
  if (!c.v) {   // (v14: the openings loop by themselves: shop3d renders frame 0's world, 14.2 brings its card back above)
    const LD = c.filmEnd - 0.05 - c.loop0;
    tl.set("#hook", { visibility: "visible", x: 0, y: 0, scale: 1, opacity: 0 }, c.loop0);
    tl.to("#hook", { opacity: 1, duration: LD, ease: "power1.inOut" }, c.loop0);
    ["#hkmc", "#hks1c", "#hks2c"].forEach((id) => tl.set(id, { y: 0 }, c.loop0));
    tl.set("#hk-st1", { display: "inline" }, c.loop0); tl.set("#hk-st2", { display: "none" }, c.loop0);
    tl.fromTo("#glwrap", { filter: "blur(0px) brightness(1)" }, { filter: "blur(16px) brightness(0.42)", duration: LD, ease: "power1.inOut", immediateRender: false }, c.loop0);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
