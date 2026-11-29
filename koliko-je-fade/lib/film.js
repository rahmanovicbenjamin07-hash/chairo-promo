/* "Koliko je fade?" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   Same flat illustrated shop as poziv/. Kenan mid-cut on Mirza, question bubbles pile up around him → push into the phone →
   what the client sees (salon home with "Usluge i cijene", service step with the KM price, "Zakazano") → the barber's push
   "Novi termin" → pull back, the shop is calm → FRIZER CTA → brand close (logo draws) last.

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

  /* ================= the shop (flat illustration, direction A) ================= */
  const KEN = { skin: ["#E3BE9E", "#BF9373"] };
  const MIRZA = { skin: ["#EBC7A8", "#C99B7A"], hair: "crop", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true };
  {
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    let s = `<rect width="1080" height="1920" fill="#AFC4A3"/>`;
    for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="0" width="60" height="1920" fill="#fff" opacity=".045"/>`;
    s += `<rect x="150" y="90" width="580" height="980" rx="290" fill="#7A5236"/><rect x="168" y="108" width="544" height="944" rx="272" fill="#C9D6CC"/>
      <path d="M250 260 L420 140 M250 360 L520 170" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="780" y="380" width="300" height="18" rx="4" fill="#7A5236"/><rect x="780" y="398" width="300" height="8" fill="#000" opacity=".15"/>
      ${bottle(810, 380, "#2F6FA8", 110)}${bottle(870, 380, "#C8402F", 84)}${bottle(990, 380, "#E8C46A", 96)}`;
    // the counter on the right (wood), the sveska lies open on it with a pen
    s += `<rect x="820" y="1180" width="300" height="130" fill="#C49A6C"/><rect x="820" y="1180" width="300" height="10" fill="#fff" opacity=".18"/>
      <rect x="820" y="1310" width="300" height="22" fill="#7A5236"/><rect x="820" y="1332" width="300" height="600" fill="#9A6B45"/><rect x="820" y="1332" width="300" height="14" fill="#000" opacity=".15"/>`;
    // the chair + Mirza under the cape, white neck strip, head mid-fade
    s += `<rect x="190" y="980" width="500" height="64" rx="32" fill="#2A2A2A"/><rect x="190" y="980" width="500" height="14" rx="7" fill="#fff" opacity=".12"/>
      <rect x="150" y="1060" width="120" height="40" rx="20" fill="#B9B9B9"/><rect x="610" y="1060" width="120" height="40" rx="20" fill="#B9B9B9"/>`;
    const HX = 440, HY = 470, HS = 1.45;
    s += `<path d="M${HX - 70} ${HY + 165} C${HX - 230} ${HY + 200} ${HX - 330} ${HY + 330} ${HX - 360} ${HY + 1500} L${HX + 360} ${HY + 1500} C${HX + 330} ${HY + 330} ${HX + 230} ${HY + 200} ${HX + 70} ${HY + 165} Z" fill="#141414"/>
      <path d="M${HX - 150} ${HY + 260} C${HX - 190} ${HY + 500} ${HX - 200} ${HY + 700} ${HX - 210} ${HY + 1400} M${HX + 120} ${HY + 280} C${HX + 150} ${HY + 520} ${HX + 170} ${HY + 760} ${HX + 190} ${HY + 1400} M${HX - 20} ${HY + 300} C${HX - 30} ${HY + 600} ${HX - 20} ${HY + 900} ${HX - 10} ${HY + 1400}" stroke="#000" stroke-opacity=".5" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M${HX - 260} ${HY + 260} C${HX - 300} ${HY + 380} ${HX - 320} ${HY + 600} ${HX - 330} ${HY + 1400}" stroke="#fff" stroke-opacity=".08" stroke-width="24" fill="none"/>`;
    s += People.face(Object.assign({ id: "mz", cx: HX, cy: HY, s: HS, mouth: "neutral", neck: 120 }, MIRZA));
    s += `<path d="M${HX - 74} ${HY + 150} Q${HX} ${HY + 190} ${HX + 74} ${HY + 150} L${HX + 78} ${HY + 178} Q${HX} ${HY + 222} ${HX - 78} ${HY + 178} Z" fill="#F7F4EC"/>`;
    // Kenan's right arm with the clippers at Mirza's temple (mustard shirt)
    s += `<g id="clip-arm">
        <path d="M1130 700 C1000 660 860 600 760 530" stroke="#B98A2E" stroke-width="100" fill="none" stroke-linecap="round"/>
        <path d="M1130 735 C1000 695 870 640 780 575" stroke="#000" stroke-opacity=".12" stroke-width="18" fill="none" stroke-linecap="round"/>
        <g transform="translate(640 440) rotate(-52)">
          <rect x="-34" y="-104" width="68" height="196" rx="30" fill="#1E1E1E"/><rect x="-24" y="-96" width="14" height="176" rx="7" fill="#fff" opacity=".13"/>
          <rect x="-38" y="-128" width="76" height="30" rx="8" fill="#C9C9C9"/><path d="M-30 -128 V-138 M-18 -128 V-138 M-6 -128 V-138 M6 -128 V-138 M18 -128 V-138 M30 -128 V-138" stroke="#9A9A9A" stroke-width="5"/>
        </g>
        <path d="M770 470 C730 450 690 470 680 500 C670 540 700 580 750 590 C790 598 820 570 820 535 C820 500 800 480 770 470 Z" fill="${KEN.skin[1]}"/>
        <path d="M700 470 C670 470 652 492 662 512" stroke="${KEN.skin[0]}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M688 500 C662 506 652 530 668 548" stroke="${KEN.skin[0]}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M700 532 C680 544 678 566 698 578" stroke="${KEN.skin[0]}" stroke-width="26" fill="none" stroke-linecap="round"/>
        <path d="M748 474 C720 440 690 424 664 426" stroke="${KEN.skin[0]}" stroke-width="30" fill="none" stroke-linecap="round"/></g>`;
    $("#shop-svg").innerHTML = s;
  }

  /* ================= the phone in Kenan's left hand: Raspored (barber) → client screens → barber's lock screen ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#ph-host"), { id: "ph", time: Z.app.clock, battery: 64 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  const CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => p.getAttribute("d"));
  const chairSvg = (size, color, sw) => `<svg width="${size}" height="${size * 0.893}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const lockHTML = `<div class="ph" style="background:#0b0b0b;color:#F2EFE6;font-family:'Inter',system-ui,sans-serif"><div style="position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 0%,#2a2a2e,transparent 70%),linear-gradient(180deg,#141414,#0b0b0b)"></div>
    <div style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:92px;font-weight:700;letter-spacing:-2px;color:rgba(242,239,230,.92);font-feature-settings:'tnum'">${Z.app.clock}</div>
    <div id="nf-card" style="position:absolute;left:9px;right:9px;top:300px;height:84px;border-radius:24px;display:flex;align-items:center;gap:12px;padding:0 16px 0 12px;background:rgba(72,72,84,.5);box-shadow:inset 0 .5px 0 rgba(255,255,255,.16)">
      <span style="width:44px;height:44px;border-radius:11px;background:#141414;box-shadow:inset 0 0 0 1px rgba(242,239,230,.2);display:flex;align-items:center;justify-content:center;flex:none">${chairSvg(30, "#F2EFE6", 52)}</span>
      <div style="flex:1;min-width:0"><div style="font-size:16px;font-weight:700">${Z.push.title}</div><div style="font-size:15px;margin-top:2px;white-space:nowrap">${Z.push.body}</div></div></div>
    <div class="hi" style="background:#F2EFE6"></div></div>`;
  const lay = (id, html) => `<div class="lay" id="${id}" style="position:absolute;inset:0;overflow:hidden;z-index:${id === "L-sleep" ? 60 : 10}">${html}</div>`;
  ph.content.innerHTML = DZ.raspored + lay("L-home", DZ.home) + lay("L-svc", DZ.service) + lay("L-done", DZ.done) + lay("L-lock", lockHTML) + lay("L-sleep", `<div style="position:absolute;inset:0;background:#000"></div>`);
  ph.status.querySelector(".tm").innerHTML = `<span id="tm-plain">${Z.app.clock}</span>`;
  const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
  {
    const [sl, sd] = KEN.skin;
    /* v11 (user v10 note): the phone is in Kenan's LEFT hand, seen over his shoulder (his right arm holds the clippers, top right).
       Rig units (phone screen x ±195, y ±422, outer rim ±206 / ±433). Back layer (under the phone): mustard sleeve + forearm from the
       bottom LEFT → wrist under the phone's lower-left → palm behind the phone (thenar bulge left of the phone, heel below it, ulnar
       edge running up to the finger bases behind the right edge). Front layer (over the bezel): the thumb up the LEFT edge, tip on the
       bezel; four fingertips curled over the RIGHT edge, knuckles getting smaller down to the little finger near the bottom. */
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 }; // wrist, forearm direction (down-left), normal
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    $("#hand-back").innerHTML = `<defs><linearGradient id="hb-sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm"><path id="hb-palm-p" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="#B98A2E"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="#8E6A22" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p" fill="url(#hb-sk)"/>
      <g clip-path="url(#hb-palm)"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`;
    // fingers: [centre y, thickness, reach] — index → little, each a little smaller, the little finger low on the edge
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    $("#hand-front").innerHTML = `<defs><linearGradient id="hf-sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, h, w], i) => `<rect x="${182 + i * 1.5}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#hf-sk)"/><path d="M${190 + i} ${y - h / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + h / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + h / 2 - 2} L${178 + w - i * 2} ${y + h / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`;
  }

  // positions inside the screen (phone points), measured before anything is transformed
  const C0 = ph.content.getBoundingClientRect();
  const P = (sel) => { const r = $(sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2, w: r.width, h: r.height }; };
  const pZakazi = P("#dz-zakazi-btn"), pNastavi = P("#dz-nastavi");
  ["L-home", "L-svc", "L-done", "L-lock"].forEach((id) => gsap.set(`#${id}`, { x: 390 }));
  gsap.set("#L-sleep", { opacity: 0 }); gsap.set("#nf-card", { opacity: 0, y: -120 });
  function tap(p, t, lead, fast) {
    if (lead) { // v3: the thumb glides in from below-right first, so the eye is led to the target before the tap
      tl.fromTo(touch, { x: p.x + 60, y: p.y + 150 }, { x: p.x, y: p.y, duration: lead - 0.1, ease: "power2.inOut", immediateRender: false }, t - lead);
      tl.fromTo(touch, { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, t - lead);
    } else {
      tl.set(touch, { x: p.x, y: p.y }, t - 0.26);
      tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }, t - 0.26);
    }
    tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
    if (fast) tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.out" }, t + 0.08); // v8 accept: gone before the banner leaves
    else tl.to(touch, { opacity: 0, duration: 0.14, ease: "power1.in" }, t + 0.14); // v7: gone before the next screen (sheet) moves in
  }
  /* the white stripe (v3): a clearly visible soft-edged white band, full row height, ≈ 140 phone px (≈ 280 px on screen at 2×),
     BEHIND the text (z −1 inside an isolated card), so the text keeps its colour. o.from / o.to: band-centre x range in the card;
     o.hold: seconds it rests at the end before it dissolves; o.ease. */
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

  /* ================= camera: ONE continuous move (framings from poziv) ================= */
  const MED0 = { x: 40, y: 470, rotation: -2, scale: 1.22 }, MED1 = { x: 36, y: 456, rotation: -2.3, scale: 1.25 },
    FULL = { x: -27, y: -86, rotation: -3.2, scale: 1.571 }, FULL2 = { x: -27, y: -89, rotation: -3.7, scale: 1.589 },
    PULL = { x: 70, y: 470, rotation: -4.6, scale: 1.12 }, PULL2 = { x: 64, y: 456, rotation: -4.2, scale: 1.15 };
  const pushD = c.pushD, pullD = c.pullD;
  move("#rig", MED0, MED1, 0, c.phoneIn);
  move("#rig", MED1, FULL, c.phoneIn, pushD, "power2.inOut");
  move("#rig", FULL, FULL2, c.phoneIn + pushD, c.pullBack - c.phoneIn - pushD);
  move("#rig", FULL2, PULL, c.pullBack, pullD, "power2.inOut");
  move("#rig", PULL, PULL2, c.pullBack + pullD, c.cta - c.pullBack - pullD);
  move("#cam", { scale: 1, y: 0 }, { scale: 1.03, y: 0 }, 0, c.phoneIn);
  move("#cam", { scale: 1.03, y: 0 }, { scale: 1.12, y: 0 }, c.phoneIn, pushD, "power2.inOut");
  move("#cam", { scale: 1.12, y: 0 }, { scale: 1.0, y: 0 }, c.pullBack, pullD, "power2.inOut");

  // the clippers keep working (mid-cut): through the hook, again after the pull-back
  const buzz = (a, b) => { const n = Math.max(1, Math.floor((b - a) / 0.26)); tl.fromTo("#clip-arm", { x: 0, y: 0 }, { x: -6, y: 10, duration: (b - a) / n, ease: "sine.inOut", yoyo: true, repeat: n - 1, immediateRender: false }, a); };
  buzz(0, c.phoneIn + 0.5); buzz(c.pullBack + 0.3, c.cta + 0.4);
  // Mirza's eyes follow the bubbles a little, then settle; calm again at the end
  move(".mz-iris", { x: 0, y: 0 }, { x: 5, y: -2 }, 0.6, 0.3, "power2.out");
  move(".mz-iris", { x: 5, y: -2 }, { x: -4, y: -3 }, 1.7, 0.3, "power2.inOut");
  move(".mz-iris", { x: -4, y: -3 }, { x: 0, y: 0 }, c.pullBack, 0.5, "power2.inOut");

  /* ================= 1. hook box (the spoken line, word by word) ================= */
  {
    const lines = Z.hook.lines; let k = 0;
    $("#hook-bx").innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="hw${k++}">${w}</span>`).join(" ")}</div>`).join("");
    for (let i = 0; i < k; i++) (i ? fadeIn(`#hw${i}`, c.hookWords[Math.min(i, c.hookWords.length - 1)], 0.3, 18) : tl.set("#hw0", { opacity: 1 }, 0));
    tl.to("#hookbox", { opacity: 0, duration: 0.12, ease: "power1.out" }, c.hookOut);
  }

  /* ================= 1b. the question bubbles pile up around Kenan and the phone ================= */
  {
    // slots in screen px: [centre x, centre y, rotation, dark?]
    const SLOTS = [[330, 340, -3, 0], [800, 360, 3, 1], [190, 540, -4, 1], [880, 560, -2, 0], [560, 235, 2, 0], [190, 1010, 3, 0], [890, 1050, -3, 1],
      [190, 1300, -3, 1], [890, 1330, 3, 0], [190, 1580, -2, 0], [890, 1600, 2, 1], [560, 1850, 0, 0]];
    const n = Math.min(c.bubbles.length, Z.bubbles.length, SLOTS.length - 1);
    let h = "";
    for (let i = 0; i < n; i++) h += `<div class="bub${SLOTS[i][3] ? " dk" : ""}" id="bub${i}"><span>${Z.bubbles[i]}</span></div>`;
    $("#bubbles").innerHTML = h;
    for (let i = 0; i < n; i++) {
      const el = $(`#bub${i}`), [x, y, r] = SLOTS[i], t0 = c.bubbles[i];
      gsap.set(el, { xPercent: -50, yPercent: -50, x, y, rotation: r });
      if (t0 <= 0.01) tl.fromTo(el, { opacity: 1, scale: 0.92, y: y + 12 }, { opacity: 1, scale: 1, y, duration: 0.3, ease: "power3.out", immediateRender: false }, 0); // already on screen at frame 0
      else tl.fromTo(el, { opacity: 0, scale: 0.6, y: y + 40 }, { opacity: 1, scale: 1, y, duration: 0.34, ease: "power3.out", immediateRender: false }, t0);
      bake(el, t0 + 0.34, c.phoneIn - 0.25, (t) => ({ y: y + 7 * Math.sin((t - t0) * 2.4 + i), rotation: r + 1.2 * Math.sin((t - t0) * 1.7 + i * 2) }), 30);
      // lifts away with the push (dissolves, never a pop)
      tl.to(el, { y: y - 60, opacity: 0, duration: 0.3, ease: "power2.in" }, c.phoneIn - 0.25 + 0.02 * i);
    }
  }

  /* ================= 2. the phone: client side, as the client sees it ================= */
  const slideIn = (id, t, d) => tl.fromTo(id, { x: 390 }, { x: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t);
  slideIn("#L-home", c.home);
  {
    const par = $("#dz-usl-sub").parentElement; // "Usluge i cijene" + "Šišanje od 12 KM · brada od 8 KM"
    stripe(par, c.homeStripe, 0.9);
  }
  tap(pZakazi, c.tapZakazi, 0.4);
  tl.to("#dz-zakazi-btn", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapZakazi);
  slideIn("#L-svc", c.service);
  {
    const card = [...$("#L-svc").querySelectorAll("div")].find((d) => d.style.top === "341px" && d.style.height === "108px");
    stripe(card, c.svcStripe, 0.85, { w: 170 });
  }
  tap(pNastavi, c.tapNastavi, 0.4);
  tl.to("#dz-nastavi", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.tapNastavi);
  slideIn("#L-done", c.done);
  stripe("#dz-dhead", c.doneStripe, 0.7, { w: 150 });
  // the barber's lock screen: the push lands ("Novi termin"), band over it
  slideIn("#L-lock", c.lock, 0.4);
  tl.to("#tm-plain", { opacity: 1, duration: 0.01 }, 0);
  tl.fromTo("#nf-card", { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.notif);
  stripe("#nf-card", c.notifStripe, 0.75, { w: 150 });
  // the phone falls asleep when we pull back (calm)
  tl.to("#L-sleep", { opacity: 1, duration: 0.5, ease: "sine.inOut" }, c.sleep);

  /* ================= 5. the dark ground for the CTA (straight after the payoff) ================= */
  tl.fromTo("#dark", { opacity: 0 }, { opacity: 1, duration: c.free - c.cta - 0.05, ease: "power1.inOut", immediateRender: false }, c.cta);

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

  /* ================= subtitles (v02 + v05 only: the app does the talking in between) ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a0, b, text, id], i) => {
      let a = a0;
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      w.style.top = `${660 - 1070}px`; w.setAttribute("data-layout-allow-overflow", "");
      if (id === "v02") a = Math.max(a, c.hookOut + 0.12);
      if (id === "v05") a = Math.max(a, c.capV05);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
