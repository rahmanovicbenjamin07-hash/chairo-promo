/* "Šest klijenata" — the DOM layer over the 3D world, on ONE paused root timeline ("main"). Every time is a named cue (timing.js).
     1  the 3D layer's look over time: sharp gallery + shop, blur pulses that hide the swaps, soft behind the phones, dark at the turn
     2  client 1's phone (C): a photo viewer with a DRAWN footballer (nobody real); it rises from his hand and drops away
     3  Kenan's phone (A): the 23:58 lock screen with Mirza's message (it cuts in at "ponoć") → the chat opens
     4  the turn: logo + "Chairo" + Besplatno, all at once; Kenan's phone flies past into it
     5  Mirza's phone (B): Kenan's link card → the web booking (Kenan → Šišanje → 08:00 → zakazan)
     6  a rail pan to Kenan's lock screen (D): "Novi termin"; it dims away as the camera finds him asleep
     7  the end: the small logo under the grid; it fades with the last frames so the loop meets frame 0
   Seek-safe: no Math.random / Date.now / setTimeout; zero-length changes are tl.set (they revert on backwards seeks). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const bump = (m, w, t) => { const x = (t - m) / w; return Math.abs(x) >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * x); };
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
    tl.fromTo(svg, { scale: 0.86, y: 8 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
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
  const LOGO_IN = $("#e-logo").innerHTML;
  const logoSvg = (w, h, sw = 52) => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  function touchOf(ph) { const t = document.createElement("div"); t.className = "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", immediateRender: false }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const push = (from, to, t) => {
    show(to, t);
    move(to, { x: 390 }, { x: 0 }, t, 0.28, "power3.out");
    move(from, { x: 0 }, { x: -110 }, t, 0.28, "power3.out");
    hide(from, t + 0.3);
    $(to).style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
  };
  const relP = (ph) => (sel) => { const C0 = ph.content.getBoundingClientRect(), r = (typeof sel === "string" ? $(sel) : sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2 }; };
  const press = (sel, t, bg) => tl.to(sel, { backgroundColor: bg || "rgba(255,255,255,0.16)", scale: 0.985, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
  /* the phone: SC 2.05 = 800 px wide (x 140–940), 1730 px tall, centre y 1000 (rig y PY0 = 40); every phone cuts in at this size */
  const SC = Z.phone.sc, PY0 = Z.phone.y;
  const BK = ico('<path d="M15 5l-7 7 7 7"/>', 22, "#111418", 2.2), PL = ico('<path d="M12 5v14M5 12h14"/>', 22, "#111418", 2.2), SN = ico('<path d="M12 19V5M6 11l6-6 6 6"/>', 22, "#fff", 2.2);
  const COMPOSER = `<div class="mz-cmp"><div class="mz-plus">${PL}</div><div class="mz-box"><span class="mz-ph">Poruka</span></div><div class="mz-snd">${SN}</div></div>`;
  gsap.set(["#rigA", "#rigB", "#rigC", "#rigD"], { autoAlpha: 0 });

  /* ================= 1. the 3D layer's look: one baked function of t ================= */
  {
    /* v3: a small soft pulse where a zooming card hands over to the live 3D (and back): it hides the post-effects step */
    const pulses = [1, 2, 3, 4, 5, 6].flatMap((n) => [[c[`land${n}`], 5, 0.22], [c[`out${n}`], 5, 0.22]]);
    const filterAt = (t) => {
      const soft = Math.max(smooth(c.fbIn - 0.02, c.fbIn + 0.06, t) * (1 - smooth(c.fbOut - 0.06, c.fbOut, t)),
        smooth(c.lockIn - 0.02, c.lockIn + 0.06, t) * (1 - smooth(c.dim, c.dim + 0.3, t)));
      const dark = smooth(c.turn, c.turn + 0.3, t) * (1 - smooth(c.unturn - 0.1, c.unturn + 0.3, t));
      const pb = Math.max(...pulses.map(([m, a, w]) => a * bump(m, w, t)));
      const br = lerp(lerp(1, 0.62, soft), 0.4, dark), bl = lerp(16 * soft, 20, dark) + pb;
      return { filter: `brightness(${br.toFixed(3)}) blur(${bl.toFixed(2)}px)` };
    };
    /* v3: one tl.set per frame (a keyframed filter string tween gave brightness(0) for whole stretches: the old "black frame") */
    const nF = Math.ceil(TOTAL * FPS);
    for (let i = 0; i <= nF; i++) tl.set("#glwrap", filterAt(i / FPS), i / FPS);
  }

  /* ================= 2. phone C = client 1's photo viewer: the DRAWN footballer (an illustration, nobody real) ================= */
  const phC = IPhone.create($("#phC"), { id: "pc", time: Z.photo.clock, battery: 82 });
  {
    const FOOT = `<svg width="390" height="520" viewBox="0 0 390 520" aria-hidden="true">
      <defs>
        <linearGradient id="fb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14305e"/><stop offset=".62" stop-color="#2c5a8a"/><stop offset=".63" stop-color="#2f7a43"/><stop offset="1" stop-color="#1f5a30"/></linearGradient>
        <radialGradient id="fb-lamp"><stop offset="0" stop-color="#fffbe8" stop-opacity=".95"/><stop offset=".35" stop-color="#fff2c8" stop-opacity=".35"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient>
        <linearGradient id="fb-hair" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#4a2e1a"/><stop offset=".55" stop-color="#25160c"/><stop offset="1" stop-color="#120a05"/></linearGradient>
        <radialGradient id="fb-skin" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#e8b48c"/><stop offset="1" stop-color="#c98d66"/></radialGradient>
        <pattern id="fb-str" width="44" height="10" patternUnits="userSpaceOnUse"><rect width="44" height="10" fill="#f4f4f2"/><rect width="22" height="10" fill="#3b86d6"/></pattern>
        <clipPath id="fb-clip"><rect width="390" height="520" rx="0"/></clipPath>
      </defs>
      <g clip-path="url(#fb-clip)">
        <rect width="390" height="520" fill="url(#fb-sky)"/>
        <circle cx="52" cy="58" r="70" fill="url(#fb-lamp)"/><circle cx="342" cy="40" r="80" fill="url(#fb-lamp)"/>
        <g fill="#0f2547" opacity=".55">${Array.from({ length: 13 }, (_, i) => `<circle cx="${12 + i * 31}" cy="${300 + (i % 3) * 6}" r="${11 + (i % 4)}"/>`).join("")}</g>
        <path d="M18 520 C28 430 104 392 195 388 C286 392 362 430 372 520 Z" fill="url(#fb-str)"/>
        <path d="M18 520 C28 430 104 392 195 388 C286 392 362 430 372 520 Z" fill="none" stroke="#1d4f8c" stroke-width="3"/>
        <path d="M158 392 L195 440 L232 392" fill="#c98d66" stroke="#1d4f8c" stroke-width="7" stroke-linejoin="round"/>
        <rect x="170" y="318" width="50" height="86" rx="20" fill="#c3875f"/>
        <ellipse cx="133" cy="268" rx="13" ry="22" fill="#cf9470"/><ellipse cx="257" cy="268" rx="13" ry="22" fill="#cf9470"/>
        <ellipse cx="195" cy="262" rx="64" ry="80" fill="url(#fb-skin)"/>
        <path d="M134 238 C114 168 124 92 188 58 C232 34 296 42 318 82 C330 106 312 130 290 134 C304 154 288 180 264 190 L260 230 C238 206 192 200 160 214 C148 220 140 228 134 238 Z" fill="url(#fb-hair)"/>
        <path d="M156 132 C176 96 222 76 270 84" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/>
        <path d="M176 154 C198 128 236 116 276 122" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>
        <path d="M286 92 C300 98 306 108 302 118" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/>
        <path d="M150 238 C162 228 178 228 188 234" fill="none" stroke="#2a180c" stroke-width="7" stroke-linecap="round"/>
        <path d="M204 234 C214 226 232 226 242 236" fill="none" stroke="#2a180c" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="170" cy="257" rx="7" ry="8" fill="#22160e"/><ellipse cx="222" cy="257" rx="7" ry="8" fill="#22160e"/>
        <circle cx="172.5" cy="254" r="2.4" fill="#fff"/><circle cx="224.5" cy="254" r="2.4" fill="#fff"/>
        <path d="M196 262 C192 280 188 290 198 294" fill="none" stroke="#a9704d" stroke-width="4" stroke-linecap="round"/>
        <path d="M163 306 C180 326 214 326 230 304 C214 312 180 314 163 306 Z" fill="#fff" stroke="#8c4a36" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="153" cy="300" r="9" fill="#e59a7e" opacity=".35"/><circle cx="240" cy="300" r="9" fill="#e59a7e" opacity=".35"/>
      </g></svg>`;
    const thumbs = ["#3b86d6", "#6b7d52", "#a5683f", "#4d5a72", "#8a3c3c", "#c9a86a"].map((col, i) => `<div class="pv-th${i === 0 ? " on" : ""}" style="background:${col}"></div>`).join("");
    const HEART = ico('<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>', 26, "#F2EFE6", 2);
    const SHARE = ico('<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>', 26, "#F2EFE6", 2);
    const BIN = ico('<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', 26, "#F2EFE6", 2);
    phC.content.innerHTML = `<div class="lay pv" id="L-photo"><div class="pv-hd">${ico('<path d="M15 5l-7 7 7 7"/>', 24, "#F2EFE6", 2.4)}<span>${esc(Z.photo.title)}</span><i></i></div>
      <div class="pv-ph">${FOOT}</div><div class="pv-strip">${thumbs}</div><div class="pv-bar">${SHARE}${HEART}${BIN}</div></div>`;
    show("#L-photo", c.fbIn);
    show("#sc-app", c.fbIn);
    show("#rigC", c.fbIn);
    /* v3: the photo CUTS in, centred and big (a small settle), and cuts away to the bald head */
    tl.set("#rigC", { x: 0, y: PY0, rotation: 0, scale: SC * 0.965 }, c.fbIn);
    move("#rigC", { scale: SC * 0.965 }, { scale: SC }, c.fbIn, 0.22, "power2.out");
    move("#rigC", { y: PY0, scale: SC }, { y: PY0 - 8, scale: SC * 1.015 }, c.fbIn + 0.22, Math.max(0.2, c.fbOut - c.fbIn - 0.22), "sine.inOut");
    hide("#rigC", c.fbOut);
    hide("#sc-app", c.fbOut);
  }

  /* ================= 3. phone A = Kenan's phone: the 23:58 lock screen with Mirza's message → the chat ================= */
  const phA = IPhone.create($("#phA"), { id: "pa", time: Z.dm.clock, battery: 23 });
  {
    const D = Z.dm;
    const LOCK = `<div class="lock"><div class="ld">${esc(D.date)}</div><div class="lt">${esc(D.clock)}</div><div class="pn" style="opacity:1;top:240px"><div class="ic" style="background:${D.color};border-radius:50%;color:#141414;font-weight:700;font-size:18px">${esc(D.name[0])}</div><div class="b"><div class="h"><b>${esc(D.name)}</b><span>sada</span></div><div class="m">${esc(D.text)}</div></div></div></div>`;
    const CHAT = `<div class="mz"><div class="mz-hd">${BK}<div class="mz-av" style="background:${D.color}">${esc(D.name[0])}</div><b>${esc(D.name)}</b></div>
      <div class="mz-tmx" style="top:130px">Danas ${esc(D.clock)}</div><div class="mz-bin" id="ka-in" style="top:156px">${esc(D.text)}</div>${COMPOSER}</div>`;
    phA.content.innerHTML = `<div class="lay" id="L-klock">${LOCK}</div><div class="lay" id="L-kchat">${CHAT}</div>`;
    show("#L-klock", c.lockIn);
    show("#L-kchat", c.chatOpen);
    tl.fromTo("#L-kchat", { scale: 0.88, y: -140 }, { scale: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.chatOpen);
    hide("#L-klock", c.chatOpen + 0.3);
    tl.set("#pa-stb", { filter: "invert(1)" }, c.chatOpen + 0.12);
    tl.set("#pa-home", { backgroundColor: "#111" }, c.chatOpen + 0.12);
    tl.fromTo("#ka-in", { scale: 0.92, transformOrigin: "0% 100%" }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, c.chatOpen + 0.05);
    stripe("#ka-in", c.chatOpen + 0.35, 0.5, { w: 90 });

    /* v3: the lock screen CUTS in at "ponoć" (centred, big, a small settle), breathes, then flies past into the turn */
    show("#sc-app", c.lockIn);
    show("#rigA", c.lockIn);
    tl.set("#rigA", { x: 0, y: PY0, rotationX: 0, scale: SC * 0.965 }, c.lockIn);
    move("#rigA", { scale: SC * 0.965 }, { scale: SC }, c.lockIn, 0.22, "power2.out");
    move("#rigA", { y: PY0, rotationX: 0, scale: SC }, { y: PY0 - 10, rotationX: 0.5, scale: SC * 1.03 }, c.lockIn + 0.22, Math.max(0.2, c.turn - 0.52 - c.lockIn), "sine.inOut");
    tl.to("#rigA", { scale: SC * 2.3, y: PY0 + 30, duration: 0.4, ease: "power2.in" }, c.turn - 0.32);
    tl.fromTo("#pa-scr", { filter: "brightness(1)" }, { filter: "brightness(0.35)", duration: 0.3, ease: "power1.in", immediateRender: false }, c.turn - 0.3);
    tl.to("#rigA", { opacity: 0, duration: 0.2, ease: "power1.in" }, c.turn - 0.22);
    hide("#rigA", c.turn + 0.1);
  }

  /* ================= 4. the turn: logo + "Chairo" + Besplatno, all at once; it flies past into Mirza's phone ================= */
  {
    $("#mb-logo").innerHTML = LOGO_IN;
    $("#mb-word").textContent = Z.endCard.word;
    gsap.set(["#mb-logo", "#mb-word", "#mb-free"], { opacity: 0 });
    tl.fromTo(["#mb-logo", "#mb-word", "#mb-free"], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, c.turn);
    tl.fromTo("#turnbrand", { scale: 0.55 }, { scale: 1, duration: 0.55, ease: "expo.out", immediateRender: false }, c.turn - 0.04);
    tl.fromTo("#turnbrand", { scale: 1, y: 0 }, { scale: 1.07, y: -24, duration: Math.max(0.3, c.unturn - 0.38 - c.turn - 0.55), ease: "none", immediateRender: false }, c.turn + 0.55);
    tl.fromTo("#glwrap", { scale: 1, x: 0 }, { scale: 1.08, x: -36, duration: Math.max(0.3, c.unturn - c.turn), ease: "none", immediateRender: false }, c.turn);
    tl.fromTo("#glwrap", { scale: 1.08, x: -36 }, { scale: 1, x: 0, duration: 0.55, ease: "power2.out", immediateRender: false }, c.unturn);
    stripe("#mb-free", c.turn + 0.5, 0.45, { w: 60 });
    tl.fromTo("#burst .fl", { opacity: 0, scale: 0.4 }, { opacity: 0.75, scale: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, c.turn);
    tl.to("#burst .fl", { opacity: 0, duration: 0.7, ease: "power2.out" }, c.turn + 0.12);
    tl.fromTo("#burst .rg", { opacity: 0.95, scale: 0.35 }, { opacity: 0, scale: 2.6, duration: 0.75, ease: "power2.out", immediateRender: false }, c.turn);
    for (let k = 0; k < 14; k++) {
      const sp = document.createElement("div"); sp.className = "sp" + (k % 2 ? " c" : ""); $("#burst").appendChild(sp);
      const a = (k / 14) * Math.PI * 2 + 0.2, r = 280 + (k % 3) * 70, s0 = 0.6 + (k % 4) * 0.25;
      tl.fromTo(sp, { x: 0, y: 0, opacity: 1, scale: s0 }, { x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: 0, scale: s0 * 0.4, duration: 0.65, ease: "power3.out", immediateRender: false }, c.turn + 0.02);
    }
    tl.to("#turnbrand", { scale: 3.2, y: 96, duration: 0.4, ease: "power2.in" }, c.unturn - 0.38);
    tl.to("#turnbrand", { opacity: 0, duration: 0.2, ease: "power1.in" }, c.unturn - 0.22);
    hide("#turnbrand", c.unturn);
  }

  /* ================= 5. phone B = Mirza's phone: Kenan's link card → the web booking page ================= */
  const phB = IPhone.create($("#phB"), { id: "pb", time: Z.chat.clock, battery: 41 });
  {
    const C = Z.chat, Wb = Z.web;
    const CHAT = `<div class="mz"><div class="mz-hd">${BK}<div class="mz-av" style="background:${C.color}">${esc(C.name[0])}</div><b>${esc(C.name)}</b></div>
      <div class="mz-tmx" style="top:130px">${esc(C.day)}</div>
      <div class="mz-bout" style="top:156px">${esc(C.ask)}</div>
      <div class="mz-bin" id="ch-typ" style="top:230px;display:flex;gap:6px;padding:14px 16px">${[0, 1, 2].map((k) => `<i id="ch-d${k}" style="width:9px;height:9px;border-radius:50%;background:#8B9099;display:block"></i>`).join("")}</div>
      <div class="mz-bin" id="ch-in" style="top:230px;width:304px;max-width:304px">${esc(C.msg)}<div class="lk" id="ch-card"><div class="lkh">${logoSvg(64, 57, 48)}</div><div class="lkb"><div class="lkt">${esc(C.card.title)}</div><div class="lku">${esc(C.card.url)}</div></div></div></div>${COMPOSER}</div>`;

    /* the web booking page: AuthCard (the "chairo." wordmark, the card), StepHeader (back arrow, the shop, the 5-step bar), the step */
    const X0 = 40, CW = 310, PY = 272;
    const ab = (x, y, w, h, cls, html, st = "", id = "") => `<div class="ab ${cls}"${id ? ` id="${id}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
    const ARROW_L = '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', CHEV_R = '<path d="m9 18 6-6-6-6"/>', CHEV_L = '<path d="m15 18-6-6 6-6"/>', CHECK = '<path d="M20 6 9 17l-5-5"/>';
    const page = (k, step, inner, back = true) => `<div class="lay wb" id="L-w${k}"><div class="wm">chairo<i></i></div><div class="cd"></div>`
      + (back ? ab(X0 - 8, 192, 36, 36, "", ico(ARROW_L, 20, "rgba(242,239,230,.7)"), "display:flex;align-items:center;justify-content:center") : "")
      + ab(back ? X0 + 34 : X0, 200, CW - 40, 20, "sn", esc(Wb.shop))
      + ab(X0, 240, CW, 4, "trk", `<div class="fill" style="width:${(step / 5 * 100).toFixed(1)}%"></div>`) + inner + "</div>";
    const title = (t, y = PY) => ab(X0, y, CW, 31, "h1", esc(t));
    const p1 = title("Izaberi frizera") + Wb.barbers.map((b, i) => ab(X0, PY + 55 + i * 88, CW, 76, "row", `<span class="avt">${esc(b[0])}</span><span class="b16" style="flex:1">${esc(b)}</span>${ico(CHEV_R, 20, "rgba(242,239,230,.4)")}`, "", `wb-b${i}`)).join("");
    const p2 = title("Izaberi uslugu") + ab(X0, PY + 43, CW, 24, "bd", esc(Wb.barbers[0]))
      + Wb.services.map(([n, m, p], i) => ab(X0, PY + 91 + i * 86, CW, 74, "row", `<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span class="b16">${esc(n)}</span><span class="s14">${esc(m)}</span></span><span class="b16">${esc(p)}</span>`, "", `wb-s${i}`)).join("");
    /* today (Thursday, midnight) has no free time any more: its chip is dimmed; Friday is already chosen */
    const MY = PY + 91, SY = MY + 40, LY = SY + 76, GY = LY + 30;
    const p3 = title("Izaberi dan i vrijeme") + ab(X0, PY + 43, CW, 24, "bd", `${esc(Wb.barbers[0])} · ${esc(Wb.services[Wb.pickService][0])}`)
      + ab(X0, MY + 6, 200, 20, "sn", esc(Wb.month)) + ab(X0 + CW - 68, MY, 32, 32, "circ", ico(CHEV_L, 16, "#F2EFE6"), "opacity:.3") + ab(X0 + CW - 32, MY, 32, 32, "circ", ico(CHEV_R, 16, "#F2EFE6"))
      + Wb.days.map(([wd, dn, , off], i) => ab(X0 + i * 63.5, SY, 56, 64, `day${i === Wb.pickDay ? " on" : ""}`, `<span class="wd">${esc(wd)}</span><span class="dn">${esc(dn)}</span>`, off ? "opacity:.3" : "")).join("")
      + ab(X0, LY, CW, 20, "sn", esc(Wb.days[Wb.pickDay][2]), "font-weight:400")
      + Wb.times.map((t, i) => ab(X0 + (i % 3) * 106, GY + Math.floor(i / 3) * 56, 98, 48, "slot", esc(t), "", `wb-t${i}`)).join("");
    const SUY = PY + 176, rows = Wb.summary;
    const p6 = ab(X0, PY - 4, 52, 52, "", ico(CHECK, 28, "#141414", 3), "border-radius:50%;background:#F2EFE6;display:flex;align-items:center;justify-content:center", "wb-chk")
      + ab(X0, PY + 62, CW, 31, "h1", "Termin je zakazan", "", "wb-done") + ab(X0, PY + 105, CW, 48, "bd", esc(Wb.doneBody))
      + ab(X0, SUY, CW, 24 + rows.length * 50, "sum", "")
      + rows.map(([k, v], i) => ab(X0 + 18, SUY + 14 + i * 50, CW - 36, 18, "s14", esc(k), "color:rgba(242,239,230,.5);font-size:13px;line-height:18px") + ab(X0 + 18, SUY + 32 + i * 50, CW - 36, 22, "", esc(v), "font-size:16px;line-height:22px;font-weight:600", i === 0 ? "wb-when" : "")).join("")
      + ab(X0, SUY + 36 + rows.length * 50, CW, 60, "row", `<span style="width:34px;height:34px;border-radius:9px;background:#141414;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)">${logoSvg(22, 20)}</span><span class="b16" style="font-size:15px">${esc(Wb.appTitle)}</span>`);
    const LK = '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
    phB.content.innerHTML = `<div class="lay" id="L-chat">${CHAT}</div><div class="lay" id="L-br">`
      + page(1, 1, p1, false) + page(2, 2, p2) + page(3, 3, p3) + page(6, 5, p6, false)
      + `<div class="brw"><div class="bu">${ico(LK, 13, "rgba(242,239,230,.7)", 2.2)}<span>${esc(Wb.url)}</span></div><div class="bl" id="br-load"></div></div></div>`;
    $("#pb-stb").style.filter = "invert(1)";
    $("#pb-home").style.backgroundColor = "#111";
    const tap = mkTap(touchOf(phB)), P = relP(phB);

    show("#L-chat", c.unturn - 0.25);
    gsap.set(["#ch-in", "#ch-typ"], { opacity: 0, transformOrigin: "0% 100%" });
    tl.fromTo("#ch-typ", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", immediateRender: false }, c.typIn);
    [0, 1, 2].forEach((k) => bake(`#ch-d${k}`, c.typIn, c.msgIn, (t) => { const w = 0.5 + 0.5 * Math.sin((t - c.typIn) * 13 - k * 0.9); return { y: -4 * w, opacity: 0.45 + 0.55 * w }; }, 30));
    hide("#ch-typ", c.msgIn);
    tl.fromTo("#ch-in", { opacity: 0, scale: 0.6, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: false }, c.msgIn);
    tap(P("#ch-card"), c.tapLink);
    tl.to("#ch-card", { scale: 0.97, duration: 0.06, yoyo: true, repeat: 1 }, c.tapLink);
    /* the browser opens over the chat (a sheet from the bottom), the page loads; then each tap answers at once */
    show("#L-br", c.web);
    move("#L-br", { y: 844 }, { y: 0 }, c.web, 0.32, "power3.out");
    show("#L-w1", c.web);
    tl.set("#pb-stb", { filter: "invert(0)" }, c.web + 0.16);
    tl.set("#pb-home", { backgroundColor: "#fff" }, c.web + 0.16);
    hide("#L-chat", c.web + 0.34);
    tl.fromTo("#br-load", { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.3, ease: "power2.out", immediateRender: false }, c.web + 0.05);
    tl.to("#br-load", { opacity: 0, duration: 0.12 }, c.web + 0.36);
    tap(P("#wb-b0"), c.wKenan); press("#wb-b0", c.wKenan);
    push("#L-w1", "#L-w2", c.wUs);
    tap(P(`#wb-s${Wb.pickService}`), c.wSvc); press(`#wb-s${Wb.pickService}`, c.wSvc);
    push("#L-w2", "#L-w3", c.wVr);
    tap(P(`#wb-t${Wb.pickTime}`), c.wTime);
    tl.to(`#wb-t${Wb.pickTime}`, { backgroundColor: "#F2EFE6", color: "#141414", duration: 0.1, ease: "power1.inOut" }, c.wTime - 0.02);
    push("#L-w3", "#L-w6", c.done);
    tl.fromTo("#wb-chk", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.36, ease: "back.out(2.2)", immediateRender: false }, c.check);
    stripe("#wb-done", c.check + 0.05, 0.4, { w: 90 });

    /* the rig: out of the brand's depth at unturn, a slow push while he books, then the rail pan to Kenan's phone */
    tl.set("#rigB", { x: 0, y: PY0 + 30, rotationX: 0, scale: SC * 0.35 }, c.unturn - 0.25);
    show("#rigB", c.unturn - 0.25);
    tl.fromTo("#rigB", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", immediateRender: false }, c.unturn - 0.25);
    move("#rigB", { y: PY0 + 30, scale: SC * 0.35 }, { y: PY0, scale: SC }, c.unturn - 0.25, 0.6, "expo.out");
    move("#rigB", { y: PY0, rotationX: 0, scale: SC }, { y: PY0 - 8, rotationX: 0.4, scale: SC * 1.02 }, c.unturn + 0.35, Math.max(0.2, c.panK - c.unturn - 0.35), "sine.inOut");
  }

  /* ================= 6. phone D = Kenan's lock screen at 23:59: ONE push "Novi termin"; it dims, he sleeps on ================= */
  const phD = IPhone.create($("#phD"), { id: "pd", time: Z.lock.clock, battery: 22 });
  {
    const Lk = Z.lock, PAN = 0.38;
    phD.content.innerHTML = `<div class="lay" id="L-lock"><div class="lock"><div class="ld">${esc(Lk.date)}</div><div class="lt">${esc(Lk.clock)}</div>${Z.pushes.map(([ti, bo], i) => `<div class="pn" id="pn${i}"><div class="ic">${logoSvg(26, 23)}</div><div class="b"><div class="h"><b>${esc(ti)}</b><span>sada</span></div><div class="m">${esc(bo)}</div></div></div>`).join("")}</div></div>`;
    show("#L-lock", c.panK - 0.05);
    const NY = 250;
    gsap.set("#pn0", { y: NY - 30, opacity: 0, scale: 0.95 });
    tl.fromTo("#pn0", { y: NY - 30, scale: 0.95 }, { y: NY, scale: 1, duration: 0.3, ease: "back.out(1.4)", immediateRender: false }, c.push1);
    tl.fromTo("#pn0", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c.push1);
    stripe("#pn0", c.push1 + 0.2, 0.4, { w: 90 });
    /* Mirza's phone → Kenan's phone: a rail pan (a zoom-out dip in the middle), the light specks drift by */
    tl.to("#rigB", { x: -1200, duration: PAN, ease: "power3.inOut" }, c.panK);
    tl.to("#rigB", { scale: SC * 0.84, duration: PAN / 2, ease: "sine.out" }, c.panK);
    hide("#rigB", c.panK + PAN);
    show("#rigD", c.panK);
    tl.set("#rigD", { x: 1200, y: PY0 - 6, rotationX: 0.4, scale: SC * 0.84 }, c.panK);
    move("#rigD", { x: 1200 }, { x: 0 }, c.panK, PAN, "power3.inOut");
    move("#rigD", { scale: SC * 0.84 }, { scale: SC * 1.01 }, c.panK + PAN / 2, PAN / 2, "sine.inOut");
    tl.fromTo("#fx", { x: 0 }, { x: -320, duration: PAN, ease: "power3.inOut", immediateRender: false }, c.panK);
    /* the screen goes dark, the phone sinks back into the night: the camera finds Kenan asleep */
    tl.fromTo("#pd-scr", { filter: "brightness(1)" }, { filter: "brightness(0.12)", duration: 0.35, ease: "power1.in", immediateRender: false }, c.dim);
    tl.to("#rigD", { scale: SC * 0.5, y: PY0 + 260, rotationX: 14, duration: c.sleep + 0.2 - c.dim, ease: "power2.in" }, c.dim);
    tl.to("#rigD", { opacity: 0, duration: 0.28, ease: "power1.in" }, c.dim + 0.12);
    hide("#rigD", c.sleep + 0.21);
    hide("#sc-app", c.sleep + 0.22);
  }

  /* ================= 7. the end: the small logo + "Chairo" under the grid; gone with the last frames (the loop) ================= */
  {
    const E = Z.endCard;
    $("#e-word").textContent = E.word;
    show("#endmark", c.logoDraw);
    drawLogo($("#e-logo"), c.logoDraw, E);
    tl.fromTo("#e-word", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, c.logoDraw + 0.3);
    tl.to("#endmark", { opacity: 0, duration: 0.3, ease: "power1.in" }, c.filmEnd - 0.42);
  }

  /* ================= POLISH: the handheld camera (0 on the first + last frame), the drifting specks behind the phones, glass glare ================= */
  {
    const env = (t) => smooth(0, 0.9, t) * (1 - smooth(c.filmEnd - 0.9, c.filmEnd, t));
    gsap.set("#cam", { scale: 1.02, transformOrigin: "540px 960px" });
    bake("#cam", 0, TOTAL, (t) => { const e = env(t); return { x: 5 * e * Math.sin(t * 2.7), y: 5 * e * Math.sin(t * 2.3 + 1.1), rotation: 0.25 * e * Math.sin(t * 2.0 + 0.4) }; }, 15);
    const FX0 = c.lockIn, FX1 = c.sleep, FXD = FX1 - FX0;
    gsap.set("#fx", { autoAlpha: 0 });
    show("#fx", FX0);
    tl.fromTo("#fx", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, FX0);
    tl.to("#fx", { opacity: 0, duration: 0.4, ease: "power1.in" }, c.dim);
    hide("#fx", FX1);
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    for (let k = 0; k < 22; k++) {
      const el = document.createElement("div"), sz = 18 + rnd() * 70, x0 = rnd() * 1080, y0 = 200 + rnd() * 1500, o = 0.12 + rnd() * 0.3, bl = 1 + rnd() * 5;
      el.className = "pt"; el.style.width = el.style.height = `${sz}px`; el.style.filter = `blur(${bl.toFixed(1)}px)`; $("#fx").appendChild(el);
      gsap.set(el, { x: x0 - sz / 2, y: y0 - sz / 2, opacity: o });
      tl.fromTo(el, { x: x0 - sz / 2, y: y0 - sz / 2 }, { x: x0 - sz / 2 + (rnd() - 0.5) * 160, y: y0 - sz / 2 - 120 - rnd() * 220, duration: FXD, ease: "none", immediateRender: false }, FX0);
      const per = 1.2 + rnd() * 1.6; tl.fromTo(el, { opacity: o }, { opacity: o * 0.25, duration: per, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(FXD / per), immediateRender: false }, FX0 + rnd());
    }
    tl.fromTo("#halo", { scale: 0.94 }, { scale: 1.06, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(FXD / 1.6), immediateRender: false }, FX0);
    const sweep = (scr, t) => { const g = document.createElement("i"); g.className = "gsw"; $(scr).appendChild(g);
      tl.fromTo(g, { x: -260, opacity: 0 }, { x: 560, opacity: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(g, { opacity: 0, duration: 0.15 }, t + 0.48); };
    sweep("#pc-scr", c.fbIn + 0.2);
    sweep("#pa-scr", c.lockIn + 0.1);
    sweep("#pb-scr", c.unturn + 0.2);
    sweep("#pd-scr", c.panK + 0.35);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
