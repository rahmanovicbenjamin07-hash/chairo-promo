/* "Zima" — the winter twin of "Odmor": the whole film on ONE paused root timeline ("main"). Every time comes from timing.js.
     1. the problem  v2: NIGHT — a big chalet window: starry sky, moon, moonlit peaks, a floodlit ski slope, a chairlift, A-frame chalets
                     with string lights, snow falling; a Christmas tree in the corner, tea on a small table. "Konačno odmor. Planine,
                     snijeg, topli čaj…" → notifications pop fast one below another, the list scrolls (no shaking)
     2. the freeze   grey + dark + silence (cues.hush in the mix), the headline lands with the voice
     3. the turn     "Pusti Chairo da radi za tebe.": the headline lifts, the banners drop, the logo draws over the grey
     4. the fix      colour floods back; the phone rises, silent mode on, Raspored fills, no sound
     4b. back home   a 3-way split: a tram, a café, a couch — three clients book on their phones (no people drawn);
                     then the barber's phone flips the week Pon → Sub, every day full
     5. the CTA      dark end card (DM bubbles with the keyword stream up behind): the chair draws, "Chairo", "Pošalji mi u DM:", a DM box types ODMOR and sends it,
                     "Šaljem ti besplatan link.", chairo.app — every line stays on screen

   Seek-safe rules (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout, nothing that depends on the
   previous frame. Everything continuous is baked from the clock (bake()), everything else is a tl.* tween. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ, SC = window.Scene;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const TOTAL = T.total, FPS = 30;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a) => tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a);
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  // the chair logo draws itself (end-card house style), stroke by stroke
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

  /* ================= the chalet window ================= */
  $("#room-svg").innerHTML = SC.svg;
  $("#salon-svg").innerHTML = window.Split.home;
  $("#world").setAttribute("data-layout-allow-overflow", "");
  Object.assign($("#world").style, { perspective: "2400px", perspectiveOrigin: "580px 1000px" });

  // the world keeps living the whole time (grey during the freeze, but never stopped)
  const AMB = c.endIn + 0.05;
  bake("#clouds", 0, AMB, (t) => ({ x: t * 3 }));
  // falling snow: three layers, each a seamless tile sliding down (far slow → near fast), a little sideways drift
  [[36, 0], [62, 1], [104, 2]].forEach(([v, L]) => bake(`#snow${L}`, 0, AMB, (t) => ({ y: (v * t) % SC.TILE, x: (8 + L * 6) * Math.sin(t * 0.55 + L * 1.7) })));
  // skiers carving down the piste (they fade in at the top and out at the bottom, then start again)
  SC.SKIERS.forEach((k) => {
    bake(`#${k.id}`, 0, AMB, (t) => {
      const u = (t * k.speed + k.off) % 1, [px, py] = SC.PISTE(u), w = (22 + u * 70) * 0.75;
      const sw = Math.sin(u * Math.PI * 9 + k.ph), x = px + k.carve * w * sw;
      const op = u < 0.05 ? u / 0.05 : u > 0.93 ? Math.max(0, (1 - u) / 0.07) : 1;
      return { x, y: py, scale: 0.75 + u * 1.0, rotation: 14 * Math.cos(u * Math.PI * 9 + k.ph), opacity: op };
    });
  });
  // the chairlift: chairs up one cable, empty chairs down the other
  {
    const [ax, ay] = SC.LIFT.a, [bx, by] = SC.LIFT.b, N = 9, V = 0.035;
    for (let k = 0; k < N; k++) {
      bake(`#cu${k}`, 0, AMB, (t) => { const p = (t * V + k / N) % 1; return { x: lerp(ax, bx, p) - 4, y: lerp(ay, by, p) + 1 }; });
      bake(`#cd${k}`, 0, AMB, (t) => { const p = (t * V + k / N + 0.055) % 1; return { x: lerp(bx, ax, p) + 8, y: lerp(by, ay, p) + 3 }; });
    }
  }
  // chimney smoke: soft puffs rise, swell and fade
  SC.CHIMNEYS.forEach(([cx, cy, s], ci) => {
    for (let j = 0; j < 4; j++) bake(`#sm${ci}_${j}`, 0, AMB, (t) => {
      const p = (t * 0.28 + j / 4 + ci * 0.13) % 1;
      return { x: cx + p * 46 * s + 6 * Math.sin(t * 1.1 + j), y: cy - p * 160 * s, scale: (0.7 + p * 2.4) * s, opacity: 0.6 * Math.min(1, p * 6) * (1 - p) };
    });
  });
  // the tea steams, the fairy lights twinkle, the candle flickers
  [0, 1, 2].forEach((i) => bake(`#st${i}`, 0, AMB, (t) => { const p = (t * 0.33 + i / 3) % 1; return { y: -p * 70, x: 10 * Math.sin(t * 1.3 + i * 2), opacity: 0.5 * Math.sin(Math.PI * p) }; }));
  [0, 1, 2].forEach((i) => bake(`#fl${i}`, 0, AMB, (t) => ({ opacity: 0.72 + 0.28 * Math.sin(t * 2.2 + i * 2.1) })));
  [0, 1, 2].forEach((i) => bake(`#sg${i}`, 0, AMB, (t) => ({ opacity: 0.55 + 0.45 * Math.sin(t * 1.7 + i * 2.1) })));
  [0, 1, 2].forEach((i) => bake(`#cl${i}`, 0, AMB, (t) => ({ opacity: 0.6 + 0.4 * Math.sin(t * 3.1 + i * 2.1) })));
  [0, 1, 2].forEach((i) => bake(`#ct${i}`, 0, AMB, (t) => ({ opacity: 0.55 + 0.45 * Math.sin(t * 2.6 + i * 2.1) })));
  bake("#tstar", 0, AMB, (t) => ({ opacity: 0.45 + 0.2 * Math.sin(t * 2.3) }));
  gsap.set("#flame", { transformOrigin: "50% 100%" });
  bake("#flame", 0, AMB, (t) => ({ scaleY: 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 23 + 1), scaleX: 1 - 0.05 * Math.sin(t * 17) }));
  bake("#lglow", 0, AMB, (t) => ({ opacity: 0.82 + 0.18 * Math.sin(t * 9) * Math.sin(t * 3.3) }));

  /* ================= 1. the problem: banners rapid-fire over the view ================= */
  const B = c.buzzes, BL = c.buzzLen, NB = B.length, cards = Z.cards.slice(0, NB);
  const ICON = {
    msg: `<svg width="50" height="50" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3.5c-5 0-9 3.3-9 7.4 0 2.3 1.3 4.4 3.3 5.7-.2 1.3-.8 2.6-1.8 3.6 2 0 3.8-.7 5-1.8.8.2 1.6.3 2.5.3 5 0 9-3.3 9-7.4S17 3.5 12 3.5z"/></svg>`,
    call: `<svg width="48" height="48" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`,
  };
  {
    $("#banners").innerHTML = cards.map((k, i) => `<div class="bn ${k.kind}" id="bn${i}"><div class="ic ${k.kind}">${ICON[k.kind]}</div><div class="tx"><div class="h"><b>${k.who}</b><span>sada</span></div><div class="m">${k.text}</div></div></div>`).join("");
    const Y0 = 190, STEP = 162, VIS = 9;
    cards.forEach((_, i) => {
      const y = Y0 + i * STEP;
      gsap.set(`#bn${i}`, { y, opacity: 0, scale: 0.9 });
      tl.fromTo(`#bn${i}`, { y: y + 26, opacity: 0, scale: 0.9 }, { y, opacity: 1, scale: 1, duration: 0.13, ease: "power3.out", immediateRender: false }, B[i]);
      // the list scrolls up one row for every banner past the bottom
      if (i >= VIS) tl.fromTo("#banners", { y: -(i - VIS) * STEP }, { y: -(i - VIS + 1) * STEP, duration: 0.16, ease: "power2.out", immediateRender: false }, B[i] - 0.02);
      // the turn: they all drop away (a quick stagger)
      tl.to(`#bn${i}`, { y: y + 1100, rotation: (hash(i + 53) * 2 - 1) * 18, duration: 0.5, ease: "power2.in" }, c.brandIn + (NB - 1 - i) * 0.015);
      tl.to(`#bn${i}`, { opacity: 0, duration: 0.2, ease: "power1.in" }, c.brandIn + 0.3 + (NB - 1 - i) * 0.015);
    });
  }

  /* ================= 2. the freeze: grey, dark, the headline ================= */
  {
    const GREY = "grayscale(1) brightness(0.48) contrast(1.05)", LIVE = "grayscale(0) brightness(1) contrast(1)";
    tl.fromTo("#sc-room", { filter: LIVE }, { filter: GREY, duration: 0.22, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#sc-room", { filter: GREY }, { filter: LIVE, duration: 0.6, ease: "power2.inOut", immediateRender: false }, c.color);
    tl.fromTo("#banners", { filter: "grayscale(0) brightness(1) blur(0px)" }, { filter: "grayscale(1) brightness(0.48) blur(0px)", duration: 0.22, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#banners", { filter: "grayscale(1) brightness(0.48) blur(0px)" }, { filter: "grayscale(1) brightness(0.3) blur(9px)", duration: 0.35, ease: "power2.inOut", immediateRender: false }, c.cap1 - 0.2);
    tl.fromTo("#roomcam", { scale: 1 }, { scale: 1.035, duration: 0.25, ease: "power3.out", immediateRender: false }, c.freeze);
    tl.fromTo("#roomcam", { scale: 1.035 }, { scale: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, c.color);
    const H = Z.headline;
    $("#hl0").textContent = H[0]; $("#hl1").textContent = H[1];
    tl.fromTo("#hl0", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out", immediateRender: false }, c.cap1);
    tl.fromTo("#hl1", { opacity: 0, y: 30, scale: 0.7 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.8)", immediateRender: false }, c.cap2);
    tl.to("#headline", { y: -90, opacity: 0, duration: 0.3, ease: "power2.in" }, c.brandIn);
  }

  /* ================= 3. the turn: "Pusti Chairo da radi za tebe." ================= */
  {
    $("#mb-logo").innerHTML = $("#e-logo").innerHTML;
    $("#mb-word").textContent = Z.endCard.word;
    drawLogo($("#mb-logo"), c.brandIn + 0.12, Z.endCard);
    tl.fromTo("#mb-word", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, c.wordIn);
    $("#mb-sub").textContent = Z.turnLine || "radi za tebe.";
    tl.fromTo("#mb-sub", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, c.subIn);
    tl.to("#midbrand", { y: -120, scale: 0.9, opacity: 0, duration: 0.4, ease: "power2.in" }, c.color - 0.1);
  }

  /* ================= 4. the fix: the phone rises, silent, Raspored fills by itself ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#face"), { id: "ph", time: Z.app.clock, battery: 78 });
  ph.content.innerHTML = `<div id="rasp" style="visibility:visible">${DZ.rasp}</div>`;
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
  let cntBox;
  {
    const cnt = $("#dz-count"), hdr = cnt.parentElement, hr = hdr.getBoundingClientRect(), cr = cnt.getBoundingClientRect(), k = hdr.offsetWidth / (hr.width || 1);
    cntBox = { hdr, from: (cr.left - hr.left) * k - 40, to: (cr.right - hr.left) * k + 40 };
  }
  const REST = { x: 150, y: 1500, rotationX: 52, rotationY: 8, rotation: 0, scale: 1.25 }, YAW0 = -12;
  const FLOAT = { x: 0, y: 46, rotationX: 0, rotationY: -7, rotation: 0, scale: 1.6 };
  const FLOAT2 = { x: 0, y: 36, rotationX: 2, rotationY: -2, rotation: 0, scale: 1.68 };
  gsap.set("#rig", REST);
  gsap.set("#yaw", { rotation: YAW0 });
  move("#rig", { x: REST.x, y: REST.y, scale: REST.scale }, { x: FLOAT.x, y: FLOAT.y, scale: FLOAT.scale }, c.up, c.upD, "power3.out");
  move("#rig", { rotationX: REST.rotationX, rotationY: REST.rotationY }, { rotationX: FLOAT.rotationX, rotationY: FLOAT.rotationY }, c.up, c.upD, "power2.out");
  move("#yaw", { rotation: YAW0 }, { rotation: 0 }, c.up, c.upD, "power2.out");
  move("#fshadow", { opacity: 0 }, { opacity: 0.5 }, c.up + c.upD - 0.4, 0.6, "power1.inOut");
  move("#glare", { opacity: 0 }, { opacity: 1 }, c.up + c.upD - 0.4, 0.6, "power1.inOut");
  move("#rig", FLOAT, FLOAT2, c.landed, c.endIn - c.landed, "sine.inOut");
  // back home: the 3-way split (three places, three clients booking), then the barber's phone flips through a full week
  {
    const SP = window.Split, CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => `<path d="${p.getAttribute("d")}"/>`).join("");
    const BANDS = [
      { svc: "Klasično · 12 KM", pick: 2, taken: [0, 4], x: 730, rot: 4, when: "Pon, 5. okt · 14:00" },
      { svc: "Fade · 15 KM", pick: 3, taken: [1, 5], x: 350, rot: -4, when: "Pon, 5. okt · 15:30" },
      { svc: "Fade + brada · 20 KM", pick: 4, taken: [0, 2], x: 730, rot: 3, when: "Pon, 5. okt · 17:30" },
    ];
    const TIMES = ["09:45", "11:00", "14:00", "15:30", "17:30", "18:30"];
    const pts = [];
    BANDS.forEach((b, k) => {
      $(`#place${k}`).innerHTML = SP.places[k];
      const host = $(`#bph${k}`);
      const p = IPhone.create(host, { id: `cp${k}`, time: Z.app.clock, battery: 40 + k * 21 });
      p.content.innerHTML = `<div class="cb"><div class="hd"><div class="lg"><svg width="34" height="30" viewBox="232 262 560 500" fill="none" stroke="#141414" stroke-width="52" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR}</svg></div><div><div class="nm">Kenan Barber</div><div class="sv">${b.svc}</div></div></div>
        <div class="day">Ponedjeljak, 5. oktobar</div>
        <div class="grid">${TIMES.map((t, i) => `<div class="tp${b.taken.includes(i) ? " x" : ""}" id="tp${k}_${i}">${t}</div>`).join("")}</div>
        <div class="btn" id="btn${k}">Zakaži</div>
        <div class="ok" id="ok${k}"><div class="ck"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path id="ckp${k}" d="M5 12.5 L10 17.5 L19 7"/></svg></div><div class="t">Zakazano!</div><div class="s">${b.when}</div></div>
        <div class="tch" id="tch${k}"></div></div>`;
      // measure the tap targets inside the screen before anything is transformed
      const C0 = p.content.getBoundingClientRect(), at = (sel) => { const r = $(sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2 }; };
      pts.push({ pill: at(`#tp${k}_${b.pick}`), btn: at(`#btn${k}`) });
      Object.assign(host.style, { left: `${b.x}px`, top: "372px" });
      gsap.set(p.root, { scale: 0.78, rotation: b.rot });
    });
    show("#sc-split", c.split);
    tl.set("#sc-split", { autoAlpha: 0 }, c.unsplit + 0.62);
    [0, 1, 2].forEach((k) => {
      const dir = k % 2 ? 1 : -1;
      tl.fromTo(`#band${k}`, { x: dir * 1080 }, { x: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.split + k * 0.1);
      tl.to(`#band${k}`, { x: -dir * 1080, duration: 0.45, ease: "power3.in" }, c.unsplit + k * 0.08);
      bake(`#bph${k}`, c.split, c.unsplit + 0.6, (t) => ({ y: 8 * Math.sin((t - c.split) * 1.6 + k * 2) }));
    });
    bake("#tr-city", c.split, c.unsplit + 0.6, (t) => ({ x: -(t - c.split) * 150 }));
    // each client: tap a free time (it turns cream), tap Zakaži, ✓ Zakazano
    BANDS.forEach((b, k) => {
      const T = c.bk[k], P = pts[k], tch = `#tch${k}`;
      tl.set(tch, { x: P.pill.x + 50, y: P.pill.y + 120 }, T - 0.45);
      tl.fromTo(tch, { x: P.pill.x + 50, y: P.pill.y + 120, opacity: 0 }, { x: P.pill.x, y: P.pill.y, opacity: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, T - 0.4);
      tl.to(tch, { scale: 0.78, duration: 0.08, yoyo: true, repeat: 1 }, T);
      tl.fromTo(`#tp${k}_${b.pick}`, { backgroundColor: "rgba(255,255,255,0.08)", color: "#F2EFE6" }, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.15, immediateRender: false }, T + 0.02);
      tl.to(`#btn${k}`, { opacity: 1, duration: 0.15 }, T + 0.1);
      tl.to(tch, { x: P.btn.x, y: P.btn.y, duration: 0.3, ease: "power2.inOut" }, T + 0.22);
      tl.to(tch, { scale: 0.78, duration: 0.08, yoyo: true, repeat: 1 }, T + 0.6);
      tl.to(`#btn${k}`, { scale: 0.96, duration: 0.08, yoyo: true, repeat: 1 }, T + 0.6);
      tl.to(tch, { opacity: 0, duration: 0.12 }, T + 0.7);
      tl.fromTo(`#ok${k}`, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, T + 0.72);
      tl.fromTo(`#ok${k} .ck`, { scale: 0.4 }, { scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, T + 0.72);
    });
    // behind the barber's phone now: a dark, warm bokeh (swapped in while the bands cover the frame)
    tl.set("#salon-svg", { opacity: 1 }, c.split + 0.7);
    // the week: Pon → Sub, every day full (the chip moves, the date changes, the list slides in)
    const DAYS = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub"], DATES = ["Ponedjeljak, 5. oktobar", "Utorak, 6. oktobar", "Srijeda, 7. oktobar", "Četvrtak, 8. oktobar", "Petak, 9. oktobar", "Subota, 10. oktobar"];
    const chips = DAYS.map((d) => [...document.querySelectorAll("#rasp div")].find((el) => el.children.length === 2 && el.children[0].textContent.trim() === d));
    const date = $("#dz-date");
    date.style.position = "relative"; date.style.display = "inline-block";
    date.innerHTML = DATES.map((d, i) => `<span id="dd${i}" style="${i ? "position:absolute;left:0;top:0;white-space:nowrap;opacity:0" : "white-space:nowrap"}">${d}</span>`).join("");
    const rows = $("#dz-row-dino").parentElement;
    const ON = { backgroundColor: "#F2EFE6", color: "#141414" }, OFF = { backgroundColor: "rgba(255,255,255,0.08)", color: "#F2EFE6" };
    c.days.forEach((t, k) => {
      if (!chips[k] || !chips[k + 1]) return;
      tl.fromTo(chips[k], ON, Object.assign({}, OFF, { duration: 0.18, ease: "power1.inOut", immediateRender: false }), t);
      tl.fromTo(chips[k + 1], OFF, Object.assign({}, ON, { duration: 0.18, ease: "power1.inOut", immediateRender: false }), t);
      tl.to(`#dd${k}`, { opacity: 0, duration: 0.12 }, t);
      tl.fromTo(`#dd${k + 1}`, { opacity: 0 }, { opacity: 1, duration: 0.18, immediateRender: false }, t + 0.06);
      tl.fromTo(rows, { x: 70, opacity: 0.15 }, { x: 0, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, t);
    });
  }
  tl.fromTo("#roomfocus", { filter: "blur(0px) brightness(1)" }, { filter: "blur(18px) brightness(0.8)", duration: 0.9, ease: "power2.inOut", immediateRender: false }, c.focus);
  move("#ph-isl", { width: 126, marginLeft: -63 }, { width: 176, marginLeft: -88 }, c.silent, 0.4, "back.out(1.6)");
  move("#sil", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, c.silent + 0.12, 0.3, "back.out(2)");

  /* the white stripe (house rule): a soft-edged white band that passes across, behind the text */
  let nWave = 0;
  function stripe(el, t, d, o = {}) {
    const w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2, hold = o.hold || 0;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold - 0.22);
  }
  {
    const ORDER = ["dino", "faruk", "emir", "tarik", "edin"];
    ORDER.forEach((id, k) => {
      const t = c.lands[k];
      tl.to(`#dz-fr-${id}`, { opacity: 0, duration: 0.12, ease: "power1.in" }, t - 0.12);
      move(`#dz-bk-${id}`, { opacity: 0, y: -14 }, { opacity: 1, y: 0 }, t, 0.32, "power3.out");
      move(`#dz-tf-${id}`, { opacity: 0.5 }, { opacity: 1 }, t, 0.2, "none");
      tl.to(`#dz-cn${k}`, { opacity: 0, y: -10, duration: 0.2, ease: "power1.in" }, t + 0.08);
      move(`#dz-cn${k + 1}`, { opacity: 0, y: 10 }, { opacity: 1, y: 0 }, t + 0.12, 0.25, "power2.out");
      if (k === 0) move("#dz-badge", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, t + 0.05, 0.3, "back.out(2)");
      else { tl.to(`#dz-bn${k}`, { opacity: 0, y: -8, duration: 0.15 }, t + 0.05); move(`#dz-bn${k + 1}`, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, t + 0.08, 0.2, "power2.out"); }
    });
    stripe(cntBox.hdr, c.stripe, 0.6, { w: 120, from: cntBox.from, to: cntBox.to });
  }

  /* ================= 5. the CTA end card: Chairo, "Pošalji mi u DM:", the DM box types ODMOR and sends it ================= */
  {
    const E = Z.endCard;
    show("#sc-end", c.endIn);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    drawLogo($("#e-logo"), c.logoDraw, E);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.ctaL0, 0.4, 24);
    // the DM box: camera icon, placeholder, then the word types in letter by letter with the caret
    $("#dm .cam").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>`;
    $("#dm .go").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    $("#dm-ph").textContent = E.dmPlaceholder;
    $("#dm-tx").innerHTML = [...E.dmWord].map((ch, i) => `<span id="dk${i}" style="display:none">${ch}</span>`).join("");
    $("#sent").textContent = E.dmWord;
    tl.fromTo("#dm", { opacity: 0, y: 50, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "steps(1)", yoyo: true, repeat: 5, immediateRender: false }, c.pill + 0.2);
    tl.set("#dm-ph", { opacity: 0 }, c.keys[0]);
    c.keys.forEach((t, i) => { tl.set(`#dk${i}`, { display: "inline-block" }, t); tl.fromTo(`#dk${i}`, { y: 10 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.set("#dm-car", { opacity: 1 }, c.keys[0]);
    // nothing leaves (user note): the word stays typed in the box, the caret blinks, the send arrow pulses, the last line comes in below
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "steps(1)", yoyo: true, repeat: 9, immediateRender: false }, c.send);
    tl.fromTo("#dm .go", { scale: 1 }, { scale: 1.12, duration: 0.32, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, c.send);
    fadeIn("#e-l1", c.ctaL1, 0.45, 24);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
  }
  // behind the card: DM bubbles with the keyword stream up (two clear side lanes, two faint centre lanes behind the text)
  {
    const NAMES = ["salon.ena", "Brko Barber", "Studio Amar", "barber_mirza", "kenan.cuts", "fade.house", "Kod Sende", "frizer.edo", "Beauty Ajla", "Damir Barber", "salon_hana", "barbershop.tz", "Salon Lana", "mirza.fade", "adnan_cuts", "Salon Nera"];
    const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
    const LANES = [{ x: 12, op: 0.8, off: 0 }, { x: 808, op: 0.8, off: 0.45 }, { x: 300, op: 0.13, off: 0.2 }, { x: 560, op: 0.13, off: 0.7 }];
    const RISE = 4.4, Y0 = 1980, Y1 = -180, GAP = 0.95, start = c.ctaL0 - 0.3, end = c.filmEnd;
    let k = 0, h = "";
    const plan = [];
    for (let n = 0; n < 12; n++) for (const L of LANES) { const t0 = start + L.off + n * GAP; if (t0 < end - 0.3) plan.push([t0, L, k++]); }
    plan.forEach(([, , i]) => { const nm = NAMES[i % NAMES.length]; h += `<div class="dmb" id="dmb${i}"><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0].toUpperCase()}</span><div><div class="n">${nm}</div><span class="w">${Z.endCard.dmWord}</span></div></div>`; });
    $("#stream").innerHTML = h;
    plan.forEach(([t0, L, i]) => {
      const el = `#dmb${i}`, x = L.x + (hash(i + 3) * 2 - 1) * 12;
      gsap.set(el, { x, y: Y0 });
      tl.fromTo(el, { y: Y0 }, { y: Y1, duration: RISE, ease: "none", immediateRender: false }, t0);
      tl.fromTo(el, { opacity: 0 }, { opacity: L.op, duration: 0.3, immediateRender: false }, t0);
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
