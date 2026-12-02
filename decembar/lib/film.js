/* "147 poruka" (decembar) — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
     1. hook    the giant red badge counts 1 → 147 over the blurred living room ("Decembar." … "poruka"), then shrinks into the corner
     2. pain    the living room comes into focus; three messages in three places (couch → dinner → bedroom 00:13), the corner counter climbs
     3. line    the screen cracks to black (silence): "Radiš 8 sati." / "A odgovaraš 24." (the white stripe passes under it)
     4. how     on a dark warm bokeh the phone rises: step 1 the link in the bio is tapped · step 2 the client books (time, Zakaži, ✓)
                · step 3 Raspored fills while the badge counts 147 → 0
     5. payoff  whip back to the couch by the tree: "Ti uživaj u praznicima." / "Termini se zakazuju sami."
     6. CTA     "Napiši mi u DM:", the DM box types DECEMBAR, DM bubbles stream behind (they fade out across the text) — every line stays
   Camera ownership: #roomfocus = shot moves (x/y/scale) + focus (filter) · #roomcam = whip-pans · #rig/#yaw = the phone.
   Seek-safe: no Math.random / Date.now / setTimeout; counters are digit reels moved by baked y, everything else fromTo tweens. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const cl01 = (v) => Math.max(0, Math.min(1, v));
  const TOTAL = T.total, FPS = 30;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a) => tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a);
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps, ease) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: ease || "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function drawLogo(svg, t0, E) {
    const strokes = [...svg.querySelectorAll("path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const span = E.drawDuration - E.drawStagger * (strokes.length - 1), ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo(svg, { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
  }
  let nWave = 0;
  function stripe(el, t, d, o = {}) {
    const w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = o.width || el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2, hold = o.hold || 0;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold - 0.22);
  }
  /* digit reels: 3 places; the hidden leading places collapse to width 0 so the number stays centred (widths from Fit, not the DOM) */
  function reels(host, id, px, lineH) {
    const DW = Math.max(...[..."0123456789"].map((d) => Fit.w(d, "Plus Jakarta Sans|800", px))) * 0.98;
    host.innerHTML = [0, 1, 2].map((k) => `<span class="reel" id="${id}r${k}" style="width:${DW.toFixed(1)}px;height:${lineH}px"><span class="col" id="${id}c${k}">${[..."0123456789"].map((d) => `<span style="height:${lineH}px;line-height:${lineH}px">${d}</span>`).join("")}</span></span>`).join("");
    return (t0, t1, val) => {
      t0 = Math.round(t0 * FPS) / FPS; t1 = Math.round(t1 * FPS) / FPS;   // on the frame grid + steps: a digit never shows half-rolled
      for (let k = 0; k < 3; k++) {
        bake(`#${id}c${k}`, t0, t1, (t) => { const v = Math.max(0, Math.round(val(t))), d = [Math.floor(v / 100) % 10, Math.floor(v / 10) % 10, v % 10][k]; return { y: -d * lineH }; }, FPS, "steps(1)");
        if (k < 2) bake(`#${id}r${k}`, t0, t1, (t) => { const v = Math.max(0, Math.round(val(t))); return { width: (k === 0 ? v >= 100 : v >= 10) ? DW : 0 }; }, FPS, "steps(1)");
      }
    };
  }

  /* ================= the rooms ================= */
  // the rooms are real 3D now (lib/world3d.js renders #gl from the same clock); here only the hook's blur/dark and the whip-pans
  $("#world").setAttribute("data-layout-allow-overflow", "");
  Object.assign($("#world").style, { perspective: "2400px", perspectiveOrigin: "580px 1000px" });
  gsap.set(["#roomfocus", "#roomcam"], { transformOrigin: "540px 960px" });
  tl.fromTo("#roomfocus", { filter: "blur(16px) brightness(0.32)" }, { filter: "blur(16px) brightness(0.32)", duration: c.s1, ease: "none", immediateRender: false }, 0);
  tl.fromTo("#roomfocus", { filter: "blur(16px) brightness(0.32)" }, { filter: "blur(0px) brightness(1)", duration: 0.7, ease: "power2.out", immediateRender: false }, c.s1);
  tl.fromTo("#roomfocus", { filter: "blur(0px) brightness(1)" }, { filter: "blur(0px) brightness(0.62)", duration: 0.4, ease: "power1.inOut", immediateRender: false }, c.m1);
  tl.fromTo("#roomfocus", { filter: "blur(0px) brightness(0.62)" }, { filter: "blur(0px) brightness(1)", duration: 0.3, ease: "power1.inOut", immediateRender: false }, c.pay);
  const whip = (t, dir) => {
    tl.fromTo("#roomcam", { x: 0, filter: "blur(0px)" }, { x: -dir * 260, filter: "blur(16px)", duration: 0.13, ease: "power2.in", immediateRender: false }, t - 0.13);
    tl.fromTo("#roomcam", { x: dir * 260, filter: "blur(16px)" }, { x: 0, filter: "blur(0px)", duration: 0.2, ease: "power2.out", immediateRender: false }, t);
  };
  whip(c.cutS2, 1); whip(c.cutS3, -1); whip(c.pay, 1);

  /* ================= 1. the hook: "Decembar." + the badge 1 → 147 + "poruka" ================= */
  {
    $("#hk-dec").textContent = Z.hook.top; $("#hk-unit").textContent = Z.hook.unit;
    tl.fromTo("#hk-dec", { opacity: 0, y: -40, scale: 1.2 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, c.decIn);
    tl.fromTo("#hk-bdg", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2.2)", immediateRender: false }, c.cnt0 - 0.2);
    const setHook = reels($("#hk-num"), "hk", 190, 210);
    setHook(c.cnt0 - 0.2, c.s1 + 0.1, (t) => (t < c.cnt0 ? 1 : 1 + 146 * Math.pow(cl01((t - c.cnt0) / (c.cnt1 - c.cnt0)), 2)));
    c.countTings.forEach((t) => tl.fromTo("#hk-bdg", { scale: 1.07 }, { scale: 1, duration: 0.14, ease: "power2.out", immediateRender: false }, t));
    tl.fromTo("#hk-unit", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.porIn);
    // the badge shrinks into the corner counter; the words lift away
    tl.to("#hk-bdg", { x: 415, y: -750, scale: 0.22, duration: 0.42, ease: "power3.in" }, c.s1 - 0.1);
    tl.to("#hk-bdg", { opacity: 0, duration: 0.1 }, c.s1 + 0.27);
    tl.to(["#hk-dec", "#hk-unit"], { y: -60, opacity: 0, duration: 0.25, ease: "power2.in" }, c.s1 - 0.1);
  }

  /* ================= 2. the pain: the corner counter + three messages ================= */
  {
    const setCorner = reels($("#cn-num"), "cn", 56, 64);
    setCorner(c.s1, c.crack + 0.3, (t) => 147 + (t >= c.b1) + (t >= c.b2) + (t >= c.b3));
    tl.fromTo("#corner", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, c.s1 + 0.3);
    [c.b1, c.b2, c.b3].forEach((t) => tl.fromTo("#corner", { scale: 1.18 }, { scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, t));
    tl.set("#corner", { opacity: 0 }, c.crack + 0.25);
    const ICON = `<svg width="50" height="50" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3.5c-5 0-9 3.3-9 7.4 0 2.3 1.3 4.4 3.3 5.7-.2 1.3-.8 2.6-1.8 3.6 2 0 3.8-.7 5-1.8.8.2 1.6.3 2.5.3 5 0 9-3.3 9-7.4S17 3.5 12 3.5z"/></svg>`;
    $("#banners").innerHTML = Z.pain.map((k, i) => `<div class="bn msg" id="bn${i}"><div class="ic msg">${ICON}</div><div class="tx"><div class="h"><b>${k.who}</b><span>sada</span></div><div class="m">${k.text}</div></div></div>`).join("");
    const B = [c.b1, c.b2, c.b3], Y0 = 220, STEP = 164;
    B.forEach((t, i) => {
      gsap.set(`#bn${i}`, { y: Y0 - 200, opacity: 0 });
      tl.fromTo(`#bn${i}`, { y: Y0 - 200 }, { y: Y0, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, t);
      tl.fromTo(`#bn${i}`, { opacity: 0 }, { opacity: 1, duration: 0.04, immediateRender: false }, t);
      for (let j = i + 1; j < 3; j++) tl.fromTo(`#bn${i}`, { y: Y0 + (j - i - 1) * STEP }, { y: Y0 + (j - i) * STEP, duration: 0.25, ease: "power2.out", immediateRender: false }, B[j]);
    });
    tl.set("#banners", { opacity: 0 }, c.crack + 0.3);
  }

  /* ================= 3. the line: crack → black → the two lines ================= */
  {
    const O = [540, 900];
    let g = "";
    for (let k = 0; k < 11; k++) {
      let a = k / 11 * Math.PI * 2 + hash(k) * 0.4, x = O[0], y = O[1], d = `M${x} ${y}`;
      const len = 260 + hash(k + 20) * 900;
      for (let s = 0; s < 7; s++) { a += (hash(k * 9 + s) - 0.5) * 0.7; x += Math.cos(a) * len / 7; y += Math.sin(a) * len / 7; d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; }
      g += `<path class="ckl" d="${d}" stroke="#FFFFFF" stroke-width="${(2 + hash(k + 40) * 4).toFixed(1)}" fill="none" stroke-linejoin="round" opacity="0"/>`;
    }
    g += `<circle cx="${O[0]}" cy="${O[1]}" r="30" fill="#FFFFFF" opacity="0" id="ck-dot"/>`;
    $("#ck-lines").innerHTML = g;
    [...document.querySelectorAll(".ckl")].forEach((p, i) => {
      const L = p.getTotalLength();
      gsap.set(p, { strokeDasharray: `${L} ${L + 40}`, strokeDashoffset: L });
      tl.set(p, { opacity: 0.95 }, c.crack);
      tl.to(p, { strokeDashoffset: 0, duration: 0.12 + hash(i) * 0.06, ease: "power3.out" }, c.crack);
    });
    tl.fromTo("#ck-dot", { opacity: 0.9, scale: 0.2 }, { opacity: 0, scale: 2.4, duration: 0.3, ease: "power2.out", immediateRender: false }, c.crack);
    tl.fromTo("#ck-black", { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "power2.in", immediateRender: false }, c.crack + 0.16);
    tl.to("#ck-lines", { opacity: 0, duration: 0.15 }, c.crack + 0.22);
    $("#bg-l1").textContent = Z.lines[0]; $("#bg-l2").textContent = Z.lines[1];
    tl.fromTo("#bg-l1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, c.l1);
    tl.fromTo("#bg-l2", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.8)", immediateRender: false }, c.l2);
    { const W2 = Fit.w(Z.lines[1], "Plus Jakarta Sans|800", 124, -4) + 40; stripe($("#bg-l2"), c.l2stripe, 0.7, { w: 180, to: W2 - 110, hold: 0.1 }); }
    tl.to("#big", { opacity: 0, y: -40, duration: 0.25, ease: "power2.in" }, c.m1 - 0.2);
    tl.fromTo("#ck-black", { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "power1.inOut", immediateRender: false }, c.m1 - 0.05);
  }

  /* ================= 4. how it works: the phone with three screens ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#face"), { id: "ph", time: Z.app.clock, battery: 71 });
  const CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => `<path d="${p.getAttribute("d")}"/>`).join("");
  const chairSvg = (w, col, sw) => `<svg width="${w}" height="${w * 0.89}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR}</svg>`;
  {
    const P = Z.profile, TILES = ["#5A3A28", "#2F4A5E", "#6E3A3A", "#3A5A4A", "#7A5A3A", "#2A2A3E", "#5E4A6E", "#4A3A2A", "#3A4A5A"];
    const pf = `<div class="scr3 pf" id="scr-pf"><div class="u">${P.user}<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></div>
        <div class="row"><div class="av">${chairSvg(52, "#141414", 52)}</div><div class="st"><div><b>214</b><span>objava</span></div><div><b>4.812</b><span>pratilaca</span></div><div><b>180</b><span>prati</span></div></div></div>
        <div class="nm">${P.name}</div><div class="bio">${P.bio.join("<br>")}</div>
        <div class="lk" id="pf-link"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8FC2FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><span>${P.link}</span></div>
        <div class="btns"><div style="background:#3797F0">Prati</div><div style="background:#26262A">Poruka</div></div>
        <div class="grid">${[1, 2, 3, 4, 5, 6, 8, 7, 9].map((n) => `<div style="background:#222 url(assets/img/ig${n}.jpg) center/cover no-repeat"></div>`).join("")}</div></div>`;
    const TIMES = ["09:45", "11:00", "14:00", "15:30", "17:30", "18:30"], taken = [0, 4];
    const cb = `<div class="scr3 cb" id="scr-cb"><div class="hd"><div class="lg">${chairSvg(34, "#141414", 52)}</div><div><div class="nm">${P.name}</div><div class="sv">Fade · 15 KM</div></div></div>
        <div class="day">Ponedjeljak, 5. oktobar</div>
        <div class="grid">${TIMES.map((t, i) => `<div class="tp${taken.includes(i) ? " x" : ""}" id="tp${i}">${t}</div>`).join("")}</div>
        <div class="btn" id="cb-btn">Zakaži</div>
        <div class="ok" id="cb-ok"><div class="ck"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 L10 17.5 L19 7"/></svg></div><div class="t">Zakazano!</div><div class="s">Pon, 5. okt · 14:00</div></div></div>`;
    ph.content.innerHTML = pf + cb + `<div class="scr3" id="scr-ra">${DZ.rasp}</div><div class="tch" id="tch"></div>`;
  }
  $("#ph-isl").insertAdjacentHTML("beforeend", `<svg id="sil" viewBox="0 0 24 24" fill="none" stroke="#FF453A" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.7 3.6A6 6 0 0 1 18 8.5c0 5 1.2 7.4 2.2 8.5"/><path d="M6.2 6.6C6.1 7.2 6 7.8 6 8.5c0 5.6-2.5 8.5-2.5 8.5h13.5"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/><path d="M3 3l18 18"/></svg>`);
  document.querySelectorAll(".edge").forEach((e) => { e.style.display = "none"; });
  {
    const yaw = $("#yaw"), face = $("#face");
    for (let k = 0; k < 11; k++) {
      const s = document.createElement("div");
      Object.assign(s.style, { position: "absolute", left: "-206px", top: "-433px", width: "412px", height: "866px", borderRadius: "66px", background: k === 0 || k === 10 ? "#5a5a5f" : "#2f2f33", transform: `translateZ(${-15 + k * 3}px)` });
      yaw.insertBefore(s, face);
    }
  }
  // measure the tap targets + the count in Raspored before anything moves
  const C0 = ph.content.getBoundingClientRect(), at = (sel) => { const r = $(sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2 }; };
  const P_LINK = at("#pf-link"), P_TIME = at("#tp2"), P_BTN = at("#cb-btn");
  let cntBox;
  { const cnt = $("#dz-count"), hdr = cnt.parentElement, hr = hdr.getBoundingClientRect(), cr = cnt.getBoundingClientRect(), k = hdr.offsetWidth / (hr.width || 1); cntBox = { hdr, from: (cr.left - hr.left) * k - 40, to: (cr.right - hr.left) * k + 40 }; }
  gsap.set("#scr-cb", { x: 390 }); gsap.set("#scr-ra", { x: 390 });
  const REST = { x: 130, y: 1560, rotationX: 50, rotationY: 8, scale: 1.2 }, YAW0 = -10;
  const UP = { x: 0, y: 150, rotationX: 0, rotationY: -6, scale: 1.3 }, UP2 = { x: 0, y: 140, rotationX: 2, rotationY: -2, scale: 1.34 };
  gsap.set("#rig", REST); gsap.set("#yaw", { rotation: YAW0 });
  move("#rig", REST, UP, c.m1, 0.42, "power3.out");
  move("#yaw", { rotation: YAW0 }, { rotation: 0 }, c.m1, 0.42, "power3.out");
  move("#rig", UP, UP2, c.m1 + 0.42, c.pay - c.m1 - 0.42, "sine.inOut");
  move("#fshadow", { opacity: 0 }, { opacity: 0.5 }, c.m1 + 0.3, 0.3, "none");
  move("#glare", { opacity: 0 }, { opacity: 1 }, c.m1 + 0.3, 0.3, "none");
  move("#rig", UP2, REST, c.pay - 0.05, 0.3, "power2.in");
  tl.fromTo(["#fshadow", "#glare"], { opacity: 0.5 }, { opacity: 0, duration: 0.12, immediateRender: false }, c.pay - 0.05);
  // the step chips
  $("#steps").innerHTML = Z.steps.map((t, i) => `<div class="stp" id="stp${i}"><div class="n">${i + 1}</div><div class="t">${t}</div></div>`).join("");
  [c.step1, c.step2, c.step3].forEach((t, i) => {
    tl.fromTo(`#stp${i}`, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, t);
    tl.to(`#stp${i}`, { opacity: 0, y: -30, duration: 0.2, ease: "power2.in" }, i < 2 ? [c.step2, c.step3][i] - 0.2 : c.pay - 0.15);
  });
  // step 1: the touch goes to the link in the bio, taps it (it lights up, the stripe passes)
  const tch = "#tch";
  tl.fromTo(tch, { x: P_LINK.x + 60, y: P_LINK.y + 200, opacity: 0, scale: 1 }, { x: P_LINK.x, y: P_LINK.y, opacity: 1, duration: 0.4, ease: "power2.out", immediateRender: false }, c.tapLink - 0.45);
  tl.to(tch, { scale: 0.78, duration: 0.08, yoyo: true, repeat: 1 }, c.tapLink);
  tl.fromTo("#pf-link", { backgroundColor: "rgba(143,194,255,0)" }, { backgroundColor: "rgba(143,194,255,0.18)", duration: 0.15, immediateRender: false }, c.tapLink);
  stripe($("#pf-link"), c.tapLink + 0.05, 0.5, { w: 70 });
  tl.to(tch, { opacity: 0, duration: 0.12 }, c.m2 - 0.12);
  // step 2: the screen slides to the client's booking: a time, Zakaži, ✓
  move("#scr-pf", { x: 0 }, { x: -390 }, c.m2, 0.28, "power3.inOut");
  move("#scr-cb", { x: 390 }, { x: 0 }, c.m2, 0.28, "power3.inOut");
  tl.fromTo(tch, { x: P_TIME.x + 60, y: P_TIME.y + 160, opacity: 0 }, { x: P_TIME.x, y: P_TIME.y, opacity: 1, duration: 0.32, ease: "power2.out", immediateRender: false }, c.tapTime - 0.36);
  tl.to(tch, { scale: 0.78, duration: 0.08, yoyo: true, repeat: 1 }, c.tapTime);
  tl.fromTo("#tp2", { backgroundColor: "rgba(255,255,255,0.08)", color: "#F2EFE6" }, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.15, immediateRender: false }, c.tapTime + 0.02);
  tl.to("#cb-btn", { opacity: 1, duration: 0.15 }, c.tapTime + 0.1);
  tl.to(tch, { x: P_BTN.x, y: P_BTN.y, duration: 0.3, ease: "power2.inOut" }, c.tapTime + 0.15);
  tl.to(tch, { scale: 0.78, duration: 0.08, yoyo: true, repeat: 1 }, c.tapBook);
  tl.to("#cb-btn", { scale: 0.96, duration: 0.08, yoyo: true, repeat: 1 }, c.tapBook);
  tl.to(tch, { opacity: 0, duration: 0.12 }, c.tapBook + 0.1);
  tl.fromTo("#cb-ok", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, c.booked);
  tl.fromTo("#cb-ok .ck", { scale: 0.4 }, { scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, c.booked);
  // step 3: the screen slides to Raspored; the bookings land; the badge counts 147 → 0
  move("#scr-cb", { x: 0 }, { x: -390 }, c.m3, 0.28, "power3.inOut");
  move("#scr-ra", { x: 390 }, { x: 0 }, c.m3, 0.28, "power3.inOut");
  move("#ph-isl", { width: 126, marginLeft: -63 }, { width: 176, marginLeft: -88 }, c.m3 + 0.2, 0.4, "back.out(1.6)");
  move("#sil", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, c.m3 + 0.32, 0.3, "back.out(2)");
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
  {
    const setCd = reels($("#cd-num"), "cd", 92, 104);
    setCd(c.cd0 - 0.3, c.pay, (t) => 147 * Math.pow(1 - cl01((t - c.cd0) / (c.cd1 - c.cd0)), 2));
    tl.fromTo("#cdb", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, c.cd0 - 0.3);
    tl.fromTo("#cd-bdg", { backgroundColor: "#E5302A" }, { backgroundColor: "#F2EFE6", duration: 0.2, immediateRender: false }, c.cd1);
    tl.fromTo("#cd-num", { color: "#FFFFFF" }, { color: "#141414", duration: 0.2, immediateRender: false }, c.cd1);
    tl.fromTo("#cd-bdg", { scale: 1.2 }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: false }, c.cd1);
    tl.to("#cdb", { opacity: 0, duration: 0.2 }, c.pay - 0.15);
  }

  /* ================= 5. the payoff ================= */
  $("#py-l1").textContent = Z.payoff[0]; $("#py-l2").textContent = Z.payoff[1];
  tl.fromTo("#pay", { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, c.p1 - 0.25);
  fadeIn("#py-l1", c.p1, 0.4, 30);
  fadeIn("#py-l2", c.p2, 0.4, 30);
  tl.to("#pay", { opacity: 0, duration: 0.15 }, c.endIn - 0.12);

  /* ================= 6. the CTA end card (every line stays) + DM bubbles streaming behind ================= */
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
    tl.fromTo("#dm", { opacity: 0, y: 50, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "steps(1)", yoyo: true, repeat: 3, immediateRender: false }, c.pill + 0.2);
    tl.set("#dm-ph", { opacity: 0 }, c.keys[0]);
    c.keys.forEach((t, i) => { tl.set(`#dk${i}`, { display: "inline-block" }, t); tl.fromTo(`#dk${i}`, { y: 10 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.set("#dm-car", { opacity: 1 }, c.keys[0]);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "steps(1)", yoyo: true, repeat: 9, immediateRender: false }, c.send);
    tl.fromTo("#dm .go", { scale: 1 }, { scale: 1.12, duration: 0.32, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, c.send);
    fadeIn("#e-l1", c.ctaL1, 0.45, 24);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
  }
  {
    const NAMES = ["salon.ena", "Brko Barber", "Studio Amar", "barber_mirza", "kenan.cuts", "fade.house", "Kod Sende", "frizer.edo", "Beauty Ajla", "Damir Barber", "salon_hana", "barbershop.tz", "Salon Lana", "mirza.fade", "adnan_cuts", "Salon Nera"];
    const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
    const LANES = [{ x: 10, op: 0.75, off: 0, a: 780 }, { x: 806, op: 0.75, off: 0.45, a: 780 }, { x: 330, op: 0.1, off: 0.2, a: 330 }, { x: 560, op: 0.1, off: 0.7, a: 330 }];
    const RISE = 4.2, Y0 = 1980, Y1 = -180, GAP = 0.9, start = c.ctaL0 - 0.3, end = c.filmEnd;
    let k = 0, h = "";
    const plan = [];
    for (let n = 0; n < 12; n++) for (const L of LANES) { const t0 = start + L.off + n * GAP; if (t0 < end - 0.3) plan.push([t0, L, k++]); }
    plan.forEach(([, , i]) => { const nm = NAMES[i % NAMES.length]; h += `<div class="dmb" id="dmb${i}"><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0].toUpperCase()}</span><div><div class="n">${nm}</div><span class="w">${Z.endCard.dmWord}</span></div></div>`; });
    $("#stream").innerHTML = h;
    const band = (y, a) => { const b = 1300, e = 70; return y < a - e || y > b + e ? 1 : y < a ? (a - y) / e : y > b ? (y - b) / e : 0; };
    plan.forEach(([t0, L, i]) => {
      const el = `#dmb${i}`, x = L.x + (hash(i + 3) * 2 - 1) * 6;
      gsap.set(el, { x, y: Y0, opacity: 0 });
      bake(el, t0, Math.min(t0 + RISE, TOTAL), (t) => { const u = (t - t0) / RISE, y = lerp(Y0, Y1, u); return { y, opacity: L.op * cl01((t - t0) / 0.3) * band(y + 30, L.a) }; }, 30);
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
