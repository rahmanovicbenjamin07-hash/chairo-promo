/* "Odmor" v4 — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   Two halves, side by side: the problem, then the fix.
     1. the problem  POV on a sunbed, the sea, ships, gulls, a sea eagle. "Konačno odmor." → notification banners rapid-fire all
                     over the view (no phone), faster and faster, the view shakes
     2. the freeze   everything stops: grey + dark + silence (cues.hush in the mix), the headline lands with the voice
     3. the turn     "Pusti Chairo da radi za tebe.": the headline lifts, the banners drop away, the Chairo logo draws itself over the grey
     4. the fix      colour floods back, the calm beach; the phone rises, silent mode on (bell struck through), Raspored fills, no sound
     5. the CTA      dark end card: the chair draws, "Chairo", "Pošalji mi u DM:", a DM box types ODMOR and sends it,
                     "Šaljem ti besplatan link.", chairo.app
   No subtitles (the headline is the one big caption, on purpose).

   Seek-safe rules (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout, nothing that depends on the
   previous frame. Everything continuous is baked from the clock (bake()), everything else is a tl.* tween. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ, BE = window.Beach;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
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

  /* ================= the beach ================= */
  $("#room-svg").innerHTML = BE.svg;
  $("#world").setAttribute("data-layout-allow-overflow", "");
  // the eye sits at the frame centre (world 580 / 1000): one perspective for the rising phone
  Object.assign($("#world").style, { perspective: "2400px", perspectiveOrigin: "580px 1000px" });

  // the world keeps living (it is grey and dark during the freeze, but never stops: the freeze is the colour + the sound)
  const AMB = c.endIn + 0.05;
  bake("#clouds", 0, AMB, (t) => ({ x: t * 4 }));
  bake("#ferry", 0, AMB, (t) => ({ x: t * 3.4 }));
  bake("#tanker", 0, AMB, (t) => ({ x: t * 1.3 }));
  bake("#sail", 0, AMB, (t) => ({ x: -t * 5.5, y: 1.6 * Math.sin(t * 1.7) }));
  bake("#wv0", 0, AMB, (t) => ({ x: 10 * Math.sin(t * 0.55), y: 0.8 * Math.sin(t * 1.3) }));
  bake("#wv1", 0, AMB, (t) => ({ x: 16 * Math.sin(t * 0.62 + 1), y: 1.4 * Math.sin(t * 1.2 + 0.7) }));
  bake("#wv2", 0, AMB, (t) => ({ x: 26 * Math.sin(t * 0.7 + 2), y: 2.4 * Math.sin(t * 1.1 + 1.4) }));
  [0, 1, 2].forEach((i) => bake(`#gl${i}`, 0, AMB, (t) => ({ opacity: 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 3.4 + i * 2.1)) })));
  bake("#foam0", 0, AMB, (t) => ({ y: 16 * Math.sin(t * 0.95), opacity: 0.75 + 0.25 * Math.sin(t * 0.95) }));
  bake("#foam1", 0, AMB, (t) => ({ y: 12 * Math.sin(t * 0.95 - 1.3) + 4, opacity: 0.55 + 0.25 * Math.sin(t * 0.95 - 1.3) }));
  gsap.set("#fringe", { transformOrigin: "50% 0%" });
  bake("#fringe", 0, AMB, (t) => ({ x: 3 * Math.sin(t * 2.2), skewX: 2.2 * Math.sin(t * 2.2 + 0.5) }));
  {
    const g = [{ id: "gull0", cx: 250, cy: 420, rx: 120, ry: 34, w: 0.62, ph: 0, s: 1 }, { id: "gull1", cx: 400, cy: 540, rx: 90, ry: 26, w: 0.55, ph: 2.2, s: 0.8 }];
    g.forEach((b) => {
      gsap.set(`#${b.id}`, { opacity: 1 });
      gsap.set(`#${b.id}w`, { transformOrigin: "50% 50%" });
      bake(`#${b.id}`, 0, AMB, (t) => { const a = t * b.w + b.ph; return { x: b.cx + b.rx * Math.cos(a), y: b.cy + b.ry * Math.sin(a), scale: b.s * (0.92 + 0.08 * Math.sin(a)) }; });
      bake(`#${b.id}w`, 0, AMB, (t) => { const u = (t * b.w + b.ph) % (Math.PI * 2), flap = u > 1.2 && u < 2.4; return { scaleY: flap ? 0.35 + 0.65 * Math.abs(Math.cos(t * 9)) : 0.8 }; });
    });
    gsap.set("#eagle", { opacity: 1 });
    bake("#eagle", 0, AMB, (t) => { const a = t * 0.42 + 0.6; return { x: 780 + 170 * Math.cos(a), y: 380 + 48 * Math.sin(a), rotation: -8 * Math.sin(a), scale: 0.78 + 0.06 * Math.sin(a) }; });
    gsap.set("#eaglew", { transformOrigin: "50% 50%" });
    bake("#eaglew", 0, AMB, (t) => ({ scaleX: 1 - 0.08 * Math.abs(Math.sin(t * 0.42 + 0.6)) }));
  }
  // his feet: a lazy toe wiggle on "Konačno odmor." and again when the colour comes back
  {
    gsap.set(["#footL", "#footR"], { transformOrigin: "50% 100%" });
    const wig = (t, a, b) => (t > a && t < b ? Math.sin(Math.PI * (t - a) / (b - a)) : 0);
    bake("#footR", 0, AMB, (t) => ({ rotation: 4 * Math.sin(t * 5.2) * (wig(t, 0.2, 1.5) + wig(t, c.calm + 0.1, c.calm + 1.4)) }));
    bake("#footL", 0, AMB, (t) => ({ rotation: -3 * Math.sin(t * 4.6 + 1) * (wig(t, 0.35, 1.6) + wig(t, c.calm + 0.3, c.calm + 1.6)) }));
  }

  /* ================= 1. the problem: banners rapid-fire over the view ================= */
  const B = c.buzzes, BL = c.buzzLen, NB = B.length, cards = Z.cards.slice(0, NB);
  const ICON = {
    msg: `<svg width="50" height="50" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3.5c-5 0-9 3.3-9 7.4 0 2.3 1.3 4.4 3.3 5.7-.2 1.3-.8 2.6-1.8 3.6 2 0 3.8-.7 5-1.8.8.2 1.6.3 2.5.3 5 0 9-3.3 9-7.4S17 3.5 12 3.5z"/></svg>`,
    call: `<svg width="48" height="48" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`,
  };
  {
    $("#banners").innerHTML = cards.map((k, i) => `<div class="bn ${k.kind}" id="bn${i}"><div class="ic ${k.kind}">${ICON[k.kind]}</div><div class="tx"><div class="h"><b>${k.who}</b><span>sada</span></div><div class="m">${k.text}</div></div></div>`).join("");
    // scattered over the whole frame, each one a new spot (a pile, not a list): 12 rows spread top → bottom in a shuffled order
    const ROWS = 12, Y0 = 250, Y1 = 1560;
    cards.forEach((_, i) => {
      const row = (i * 5 + 2) % ROWS, y = Y0 + row * (Y1 - Y0) / (ROWS - 1);
      const x = (hash(i + 3) * 2 - 1) * 46, r = (hash(i + 17) * 2 - 1) * 4.5, s = 0.88 + 0.12 * hash(i + 29);
      const t = B[i];
      gsap.set(`#bn${i}`, { x, y, rotation: r, scale: s * 0.6, opacity: 0 });
      tl.fromTo(`#bn${i}`, { scale: s * 0.6, opacity: 0 }, { scale: s, opacity: 1, duration: 0.2, ease: "back.out(2.2)", immediateRender: false }, t);
      // the turn: they all drop away (a quick stagger, bottom ones first)
      tl.to(`#bn${i}`, { y: y + 900 + 200 * hash(i + 41), rotation: r + (hash(i + 53) * 2 - 1) * 24, duration: 0.5, ease: "power2.in" }, c.brandIn + (ROWS - 1 - row) * 0.018);
      tl.to(`#bn${i}`, { opacity: 0, duration: 0.2, ease: "power1.in" }, c.brandIn + 0.3 + (ROWS - 1 - row) * 0.018);
    });
  }
  // every buzz shakes the view (the beach and the banners together); it stops dead on the freeze
  {
    const buzzAmt = (t) => { if (t >= c.freeze) return 0; let a = 0; for (let i = 0; i < NB; i++) { const u = t - B[i]; if (u >= 0 && u < BL[i]) { const call = BL[i] > 0.8; const env = call ? (u < 0.4 || u > 0.6 ? 1 : 0.15) : 1 - u / BL[i] * 0.5; a = Math.max(a, env * (0.8 + i * 0.04)); } } return a; };
    const shake = (k) => (t) => { const n = Math.round(t * FPS), a = buzzAmt(t); return { x: a * 6 * (hash(n + k) * 2 - 1), y: a * 5 * (hash(n + k + 77) * 2 - 1) }; };
    bake("#world", B[0] - 0.05, c.freeze + 0.05, shake(0));
    bake("#banners", B[0] - 0.05, c.freeze + 0.05, shake(0));
  }

  /* ================= 2. the freeze: grey, dark, the headline ================= */
  {
    const GREY = "grayscale(1) brightness(0.48) contrast(1.05)", LIVE = "grayscale(0) brightness(1) contrast(1)";
    tl.fromTo("#sc-room", { filter: LIVE }, { filter: GREY, duration: 0.22, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#sc-room", { filter: GREY }, { filter: LIVE, duration: 0.6, ease: "power2.inOut", immediateRender: false }, c.color);
    // the banners go grey with the beach, then sink back (blurred, darker) so the headline reads clean over them
    tl.fromTo("#banners", { filter: "grayscale(0) brightness(1) blur(0px)" }, { filter: "grayscale(1) brightness(0.48) blur(0px)", duration: 0.22, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#banners", { filter: "grayscale(1) brightness(0.48) blur(0px)" }, { filter: "grayscale(1) brightness(0.3) blur(9px)", duration: 0.35, ease: "power2.inOut", immediateRender: false }, c.cap1 - 0.2);
    // a small punch-in on the freeze (the frame "stops")
    tl.fromTo("#roomcam", { scale: 1 }, { scale: 1.035, duration: 0.25, ease: "power3.out", immediateRender: false }, c.freeze);
    tl.fromTo("#roomcam", { scale: 1.035 }, { scale: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, c.color);
    const H = Z.headline;
    $("#hl0").textContent = H[0]; $("#hl1").textContent = H[1];
    tl.fromTo("#hl0", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out", immediateRender: false }, c.cap1);
    tl.fromTo("#hl1", { opacity: 0, y: 30, scale: 0.7 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.8)", immediateRender: false }, c.cap2);
    tl.to("#headline", { y: -90, opacity: 0, duration: 0.3, ease: "power2.in" }, c.brandIn);
  }

  /* ================= 3. the turn: "Zato postoji Chairo." — the logo draws over the grey ================= */
  {
    $("#mb-logo").innerHTML = $("#e-logo").innerHTML;
    $("#mb-word").textContent = Z.endCard.word;
    drawLogo($("#mb-logo"), c.brandIn + 0.12, Z.endCard);
    tl.fromTo("#mb-word", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, c.wordIn);
    $("#mb-sub").textContent = Z.turnLine || "radi za tebe.";
    tl.fromTo("#mb-sub", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, c.subIn);
    // it hands over to the colour: up and away as the beach comes back
    tl.to("#midbrand", { y: -120, scale: 0.9, opacity: 0, duration: 0.4, ease: "power2.in" }, c.color - 0.1);
  }

  /* ================= 4. the fix: the phone rises, silent, Raspored fills by itself ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#face"), { id: "ph", time: Z.app.clock, battery: 78 });
  ph.content.innerHTML = `<div id="rasp" style="visibility:visible">${DZ.rasp}</div>`;
  $("#ph-isl").insertAdjacentHTML("beforeend", `<svg id="sil" viewBox="0 0 24 24" fill="none" stroke="#FF453A" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.7 3.6A6 6 0 0 1 18 8.5c0 5 1.2 7.4 2.2 8.5"/><path d="M6.2 6.6C6.1 7.2 6 7.8 6 8.5c0 5.6-2.5 8.5-2.5 8.5h13.5"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/><path d="M3 3l18 18"/></svg>`);
  document.querySelectorAll(".edge").forEach((e) => { e.style.display = "none"; });
  {
    // the thickness: stacked rounded slices between the back (z −17) and the face (z +17)
    const yaw = $("#yaw"), face = $("#face");
    for (let k = 0; k < 11; k++) {
      const s = document.createElement("div");
      Object.assign(s.style, { position: "absolute", left: "-206px", top: "-433px", width: "412px", height: "866px", borderRadius: "66px", background: k === 0 || k === 10 ? "#5a5a5f" : "#2f2f33", transform: `translateZ(${-15 + k * 3}px)` });
      yaw.insertBefore(s, face);
    }
  }
  // the count in the Raspored header (measured before anything is transformed)
  let cntBox;
  {
    const cnt = $("#dz-count"), hdr = cnt.parentElement, hr = hdr.getBoundingClientRect(), cr = cnt.getBoundingClientRect(), k = hdr.offsetWidth / (hr.width || 1);
    cntBox = { hdr, from: (cr.left - hr.left) * k - 40, to: (cr.right - hr.left) * k + 40 };
  }
  // out of frame below, screen tilted up toward him → it rises into his face, turning square to us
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
  tl.fromTo("#roomfocus", { filter: "blur(0px) brightness(1)" }, { filter: "blur(18px) brightness(0.8)", duration: 0.9, ease: "power2.inOut", immediateRender: false }, c.focus);
  // silent mode: the island opens with the struck-through bell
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

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
